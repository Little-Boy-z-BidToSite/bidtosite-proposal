"""python decisions38.py RADAR pairs.json plan.json prep.json"""
import json,sys,unicodedata,subprocess
from pathlib import Path
from datetime import date,timedelta,datetime
from itertools import combinations
from collections import Counter
radar=Path(sys.argv[1])
assert subprocess.check_output(['git','-C',radar,'rev-parse','HEAD']).decode().strip()=='3ca3328f7204279439117fd978314bcde27f07d9'
subprocess.run(['git','-C',radar,'diff','--quiet','HEAD','--'],check=True)
sys.path.insert(0,str(radar/'src'))
from tender_radar.match import Matcher,TenderClause,Firm,DocChunk
from tender_radar.embedder import HashTfidfEmbedder
def fold(t):return ''.join(c for c in unicodedata.normalize('NFD',t.lower().replace('đ','d')) if not unicodedata.combining(c))
def run(q,d):
    e=HashTfidfEmbedder()
    e.fit([d])
    m=Matcher(None,e,use_llm=False)
    f=Firm(firm_id='x',name='Test',city='Test',state='Test')
    c=TenderClause(clause_id='q',tender_id='t',text=q,clause_type='other')
    result=m.build_evidence([c],f,[DocChunk('x','x','','other',d)],e.embed([d]),{})[0]
    return dict(status=result.status,quoted=bool(result.quote) and result.quote in d)
pairs,plan,prep=[json.loads(Path(x).read_text(encoding='utf8')) for x in sys.argv[2:]]
rows=[]
def record(task,q,d,app,rule):
    assert app==rule,(app,rule)
    rows.append(dict(task=task,q=q,passage=d,app=app,rule=rule,original=run(q,d),normalized=run(fold(q),fold(d))))
for i in range(4):
    for r in [pairs[0],pairs[i+1]]:
        q,d=r['criteria'][i],r['evidence'][i]
        rule=[sum(x>=60 for x in r['values']),r['criteria'][1]!=r['evidence'][1],r['edition']!=2023,'đã hủy' not in r['evidence'][3]][i]
        record([7,8,8,10][i],q,d,r['outputs'][i] if not i else bool(r['outputs'][i]),rule)
for r in [plan[0],plan[2]]:
    x,y=r['calendar']
    dates=lambda line:[datetime.strptime(s,'%d/%m/%Y') for s in line.split(';')[1:]]
    a,b=dates(x),dates(y)
    record(13,'Tìm ngày trùng lịch máy M01 giữa hai gói.','Lịch máy M01 giữa hai gói '+x+' và '+y,bool(r['BidToSite']['schedule']),max(a[0],b[0])<=min(a[1],b[1]))
for r in plan[:2]:
    wrong=sum(int(q)*int(u)!=int(v) for k,q,u,v in [x.split(';') for x in r['prices']])
    record(14,'Kiểm tra giá từng dòng theo khối lượng và đơn giá.','Bảng giá theo khối lượng và đơn giá '+' '.join(r['prices']),len(r['BidToSite']['prices']),wrong)
for r in [prep[0],prep[2]]:
    covered=lambda t:date.fromisoformat(r['start'])<=t<=date.fromisoformat(r['end'])
    missing=sum(not covered(date.fromisoformat(r['close'])+timedelta(days=i)) for i in range(r['days']))
    record(15,'Kiểm tra số ngày thiếu của bảo lãnh từ hạn nộp.',f"Bảo lãnh {r['start']} đến {r['end']}. Hạn nộp {r['close']}. Yêu cầu {r['days']} ngày.",r['BidToSite']['missing'],missing)
for r in prep[:2]:
    parts=[g for i in range(4) for g in combinations(r['inputs'],i) if sum(x['hours'] for x in g)<=r['budget']]
    best=max(parts,key=lambda g:sum(x['points'] for x in g))
    data=', '.join(f"{x['code']} {x['hours']} giờ {x['points']} điểm" for x in r['inputs'])
    record(16,'Chọn nhóm gói có tổng điểm cao nhất trong quỹ giờ.',f"Quỹ giờ {r['budget']}. Danh sách gói "+data,r['BidToSite']['selected'],sorted(x['code'] for x in best))
summary={k:dict(Counter(r[k]['status'] for r in rows)) for k in ['original','normalized']}
print(json.dumps(dict(summary=summary,trials=rows),ensure_ascii=False,indent=2))

