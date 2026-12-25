"""Run the unmodified matcher in a local checkout against exported challenge pairs."""
import json, sys, subprocess
from pathlib import Path
import pandas as pd
repo = Path(sys.argv[1]).resolve()
rev = subprocess.check_output(['git','-C',str(repo),'rev-parse','HEAD'],text=True).strip()
assert rev == '0f7e329e7d858f84f5c1414dac494f7e3deda209'
sys.path.insert(0,str(repo))
from src.matcher import run_full_match
pairs=json.loads(Path(sys.argv[2]).read_text(encoding='utf8'))
rfp=pd.DataFrame({'requirement_text':[p[0] for p in pairs]})
for edit in [None,0,1,2]:
    proposal=pd.DataFrame([{'section_id':str(i),'section_title':str(i),
        'content_summary':p[2 if edit==i else 1]} for i,p in enumerate(pairs)])
    results=run_full_match(rfp,proposal)
    print('Changed row',edit)
    print(results[['matched_section_id','similarity_score','compliance_status']].to_string(index=False))
