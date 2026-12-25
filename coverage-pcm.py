"""Compare the exact same six labels with the same six passages per variant."""
from pathlib import Path
import sys, json, subprocess
import pandas as pd
repo=Path(sys.argv[1]).resolve()
assert subprocess.check_output(['git','-C',str(repo),'rev-parse','HEAD'],text=True).strip()=='0f7e329e7d858f84f5c1414dac494f7e3deda209'
sys.path.insert(0,str(repo))
from src.matcher import run_full_match
df=pd.read_json(sys.argv[2])
for key,group in df.groupby('variant',sort=False):
    req=pd.DataFrame({'requirement_text':group.item.tolist()})
    docs=pd.DataFrame({'section_id':group.source.tolist(),'section_title':group.item.tolist(),'content_summary':group.passage.tolist()})
    results=run_full_match(req,docs)
    print(key,results.compliance_status.value_counts().to_dict(), 'same item',sum(results.matched_section_id==group.source.reset_index(drop=True)))

