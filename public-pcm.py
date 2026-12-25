"""Run PCM's original matcher on the stated 3-year means. No training."""
from pathlib import Path
import sys, json, subprocess
import pandas as pd
repo=Path(sys.argv[1]).resolve()
assert subprocess.check_output(['git','-C',str(repo),'rev-parse','HEAD'],text=True).strip()=='0f7e329e7d858f84f5c1414dac494f7e3deda209'
sys.path.insert(0,str(repo))
from src.matcher import run_full_match
rows=json.loads(Path(sys.argv[2]).read_text(encoding='utf8'))
for row in rows:
    req=pd.DataFrame({'requirement_text':[row['rule']]})
    documents=pd.DataFrame({'section_id':['REV','STAFF','WORK'],
        'section_title':['Doanh thu','Nhân sự','Tiến độ'],
        'content_summary':[row['summary'],'Danh sách cán bộ kỹ thuật tại công trường.','Biểu đồ tiến độ thi công theo tuần.']})
    r=run_full_match(req,documents).iloc[0]
    print(row['minimum'],row['delta'],r.matched_section_id,r.similarity_score,r.compliance_status)

