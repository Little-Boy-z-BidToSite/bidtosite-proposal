"""python bridge38.py APP_6831864 WSDOT.pdf > results.json"""
import sys,subprocess,hashlib,re,json,fitz
from decimal import Decimal as D,ROUND_HALF_UP
from pathlib import Path
root,pdf=map(Path,sys.argv[1:])
assert subprocess.check_output(['git','-C',root,'rev-parse','HEAD']).decode().strip()=='683186491dc236f3af80b6dd20f1dba4ac4889d9'
assert hashlib.sha256(pdf.read_bytes()).hexdigest()=='28b1e4b99662bad0cd7fa5c69e22559bb892cd18ea2ddf8684c01c6212b46301'
tables=[{} for _ in range(6)]
totals=[None]*6
def num(x):return D(x.strip('$').replace(',',''))
for page in fitz.open(pdf):
    words=[(x,792-y,t) for x,y,a,b,t,*_ in page.get_text('words')]
    markers=sorted((x,int(t)) for x,y,t in words if x>180 and y<24 and t.isdigit())
    for j,col in enumerate([388,525,665]):
        k=page.number//11*3+j
        for top,item in markers:
            end=min([x for x,i in markers if x>top]+[580])
            def values(right,decimals):
                return [num(t) for x,y,t in words if top-1<=x<end-1 and abs(y-right)<2 and re.fullmatch(r'-?[\d,]+\.\d{'+str(decimals)+'}',t)]
            q,unit,v=values(113,4),values(col,4),values(col,2)
            assert len(v)==1 and len(q)<=1 and len(unit)<=1,(page.number+1,item,j,q,unit,v)
            assert item not in tables[k]
            tables[k][item]=(q[0] if q else None,unit[0] if unit else None,v[0])
        if page.number%11==10:
            sums={num(t) for x,y,t in words if abs(y-col)<2 and t.startswith('$')}
            assert len(sums)==1
            totals[k]=sums.pop()
schedules=[]
stats=[]
for table,total in zip(tables,totals):
    assert set(table)==set(range(1,109))
    gap=sum(t[2] for t in table.values())-total
    computed_total=sum(q*u if q is not None and u is not None else v for q,u,v in table.values())
    assert computed_total.quantize(D('.01'),rounding=ROUND_HALF_UP)==total
    exact=[]
    raw=[]
    rounded=bad=0
    for key,(q,unit,v) in sorted(table.items()):
        if q is None or unit is None:continue
        if q*unit==v:exact.append(key)
        elif (q*unit).quantize(D('.01'),rounding=ROUND_HALF_UP)==v:rounded+=1
        else:bad+=1
        raw.append((key,str(q).replace('.',','),int(unit*10000),int(v*10000)))
    changes={code:(100 if i%2==0 else -100) for i,code in enumerate(exact[:len(exact)//2*2])}
    assert sum(changes.values())==0
    def csv(data):return '\n'.join(';'.join(map(str,row)) for row in data)
    edited=[(i,q,u,v+changes.get(i,0)) for i,q,u,v in raw if i in exact]
    assert all(v>=0 for i,q,u,v in edited)
    formula=[i for i,q,u,v in edited if D(q.replace(',','.'))*u!=v]
    assert formula==list(changes)
    schedules.append(dict(raw=csv(raw),edited=csv(edited),changes=list(changes)))
    stats.append(dict(gapPrintedCents=int(100*gap),covered=len(raw),unpriced_or_lump=108-len(raw),exact=len(exact),rounding=rounded,original_discrepancies=bad,net_change=sum(changes.values()),injected=len(changes),formula=len(formula)))
job=subprocess.run(['node',Path(__file__).with_suffix('.mjs'),root],text=True,input=json.dumps(schedules),capture_output=True)
if job.returncode:raise RuntimeError(job.stderr)
result=json.loads(job.stdout)
for row,app in zip(stats,result.pop('app')):row.update(app)
print(json.dumps(dict(schedules=stats,totals={k:sum(x[k] for x in stats) for k in stats[0]},timing=result),indent=2))



