"""Usage: python external37.py app_root radar_root parquet_folder result.json"""
import os,sys,hashlib,json,re,unicodedata,subprocess,tempfile
from pathlib import Path
os.environ.update(OPENBLAS_NUM_THREADS='1',HF_HUB_OFFLINE='1')
import pandas as pd,numpy as np
from rank_bm25 import BM25Okapi
app,radar,data,out=map(Path,sys.argv[1:])
for path,rev in [(app,'a5a60a26d0045d64909a393471ba6193e37a705b'),(radar,'3ca3328f7204279439117fd978314bcde27f07d9')]:
    assert subprocess.check_output(['git','-C',path,'rev-parse','HEAD']).decode().strip()==rev
sys.path.insert(0,str(radar/'src'))
from tender_radar.match import Bm25,Matcher,DocChunk,TenderClause
from tender_radar.embedder import HashTfidfEmbedder
def read(f):return pd.read_parquet(data/(f+'.parquet'))
def clean(s):return ' '.join(s.split())
def norm(s):
    s=unicodedata.normalize('NFD',s.lower().replace('đ','d'))
    return ' '.join(re.findall('[a-z0-9]+',''.join(c for c in s if not unicodedata.combining(c))))
c=read('corpus').set_index('_id').text.map(clean).to_dict()
q=read('queries').set_index('_id').text.to_dict()
labels=read('qrels')
assert labels['query-id'].is_unique and (labels.score>0).all()
pages=sorted(set(c.values()),key=lambda s:hashlib.sha256(s.encode()).digest())
qs=[q[i] for i in labels['query-id']]
g=np.array([pages.index(c[i]) for i in labels['corpus-id']])
assert len(qs)==359 and len(pages)==351
test=g>=100
def order(s):return np.argsort(-s,axis=1,kind='stable')
bm=BM25Okapi([norm(p).split() for p in pages])
scores=np.array([bm.get_scores(norm(t).split()) for t in qs])
idx=order(scores)
base=idx[:,0]==g
res={'groups':len(pages),'calibration':sum(~test),'test':sum(test),'methods':{},'selective':{}}
def measure(name,rows):
    assert len(rows)==len(g) and all(all(0<=i<len(pages) for i in row) for row in rows)
    one=np.array([len(r)>0 and r[0]==v for r,v in zip(rows,g)])
    three=np.array([v in r[:3] for r,v in zip(rows,g)])
    vals=[sum(z&test) for z in (one,three,one&~base,~one&base)]
    res['methods'][name]=dict(zip(['top1','top3','fixed_vs_bm25','lost_vs_bm25'],vals))
measure('BM25',idx)
with tempfile.TemporaryDirectory() as tmp:
    x,y=Path(tmp)/'in.json',Path(tmp)/'pred.json'
    x.write_text(json.dumps(dict(pages=pages,q=qs)),encoding='utf8')
    subprocess.run(['node',Path(__file__).with_name('rank37.mjs'),app,x,y],check=True)
    for name,rows in zip(['BidToSite','BidToSite_noNB'],json.loads(y.read_text())):
        measure(name,rows)
for title,fn in [('TenderRadar',lambda x:x),('TenderRadar_norm',norm)]:
    corpus=list(map(fn,pages))
    chunks=[DocChunk(str(i),str(i),'','other',p) for i,p in enumerate(corpus)]
    emb=HashTfidfEmbedder()
    emb.fit(corpus)
    mat=emb.embed(corpus)
    m=Matcher(None,emb,use_llm=False)
    lexical=Bm25(chunks)
    def radar_result(t):
        clause=TenderClause(clause_id='q',tender_id='t',clause_type='other',text=fn(t))
        return [int(o.doc_id) for o in m.candidates_for_clause(clause,mat,chunks,lexical)]
    measure(title,list(map(radar_result,qs)))
print('Local ranking finished',flush=True)
import torch
from transformers import AutoModel,AutoModelForSequenceClassification,AutoTokenizer
torch.set_num_threads(4)
@torch.inference_mode()
def predict(folder,sha,texts,pair=False):
    path=Path.home()/'.cache/huggingface/hub'/('models--'+folder)/'snapshots'/sha
    tok=AutoTokenizer.from_pretrained(path)
    model=(AutoModelForSequenceClassification if pair else AutoModel).from_pretrained(path).eval()
    result=[]
    for i in range(0,len(texts),12):
        inputs=tok(texts[i:i+12],padding=True,truncation=True,max_length=256 if pair else 128,return_tensors='pt')
        z=model(**inputs)
        if pair:r=z.logits.flatten()
        else:
            mask=inputs.attention_mask.unsqueeze(-1)
            r=torch.nn.functional.normalize((z.last_hidden_state*mask).sum(1)/mask.sum(1))
        result.append(r.numpy())
    return np.concatenate(result)
dense=predict('sentence-transformers--paraphrase-multilingual-MiniLM-L12-v2','e8f8c211226b894fcb81acc59f3b34ba3efd5f42',pages+qs)
di=order(dense[len(pages):]@dense[:len(pages)].T)
measure('MiniLM',di)
measure('RRF',order(1/(61+idx.argsort(1))+1/(61+di.argsort(1))))
print('Dense ranking finished',flush=True)
four=idx[:,:4]
pair_scores=predict('cross-encoder--mmarco-mMiniLMv2-L12-H384-v1','1427fd652930e4ba29e8149678df786c240d8825',[(t,pages[j]) for t,row in zip(qs,four) for j in row],True).reshape(-1,4)
def take(a,b):return np.take_along_axis(a,b,axis=1)
measure('BM25_CE',take(four,order(pair_scores[:,:3])))
missing=np.array([[i for i,j in enumerate(row) if j!=v][:3] for row,v in zip(four,g)])
for key,s in [('BM25',take(scores,four)),('BM25_CE',pair_scores)]:
    neg=take(s,missing).max(1)
    threshold=float(np.quantile(neg[~test],.95,method='higher'))
    accept=s[:,:3].max(1)>threshold
    ok=take(four,order(s[:,:3]))[:,0]==g
    res['selective'][key]=dict(threshold=threshold,correct=sum(test&accept&ok),wrong=sum(test&accept&~ok),
                               withheld=sum(test&~accept),missing_accepted=sum(test&(neg>threshold)))
out.write_text(json.dumps(res,indent=2,default=int)+'\n',encoding='utf8')
print(out.read_text())
