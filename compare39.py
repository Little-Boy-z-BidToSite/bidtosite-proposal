"""Run pinned, unmodified comparison functions. No cloud or model calls."""
from pathlib import Path
from itertools import permutations
import subprocess, sys, json
import pandas as pd

def checkout(arg, sha):
    repo = Path(arg).resolve()
    if subprocess.check_output(["git", "-C", str(repo), "rev-parse", "HEAD"], text=True).strip() != sha:
        raise SystemExit("Unexpected commit")
    subprocess.run(["git", "-C", str(repo), "diff", "--quiet", "HEAD", "--"], check=True)
    return repo

app = checkout(sys.argv[1], "cb737f4277c752a69dc32d2cbd0beb9e955de597")
pcm = checkout(sys.argv[2], "0f7e329e7d858f84f5c1414dac494f7e3deda209")
lint = checkout(sys.argv[3], "6e1b9592c0020283e356f1ae787ecd83343ba714")
sys.path[:0] = [str(pcm), str(lint/"src")]
from src.matcher import run_full_match
from src.data_loader import load_rfp_requirements
from src.matrix_builder import build_matrix, get_gap_report
from bidlint.models import Requirement, VendorFact
from bidlint.compare import compare

from itertools import combinations
rows = json.loads(subprocess.check_output(["node",str(Path(__file__).with_name("site39.mjs")),str(app)]).decode())
for row in rows:
    s,r = row["input"],row["output"]
    params = [
        ("20","Từ điều khoản trung chuyển và đường vào, tạo câu hỏi theo bên chịu phí và vị trí nguồn.",list(s)[:10]),
        ("21","Chỉ tính phụ phí trung chuyển nhà thầu phải trả khi đúng chặng và ngoài báo giá.",list(s)[:21]),
        ("22","Kiểm tra số đêm thi công thiếu theo số giờ hữu ích mỗi đêm và tổng giờ.",["permit","hours","limit","nights","hoursChecked"])]
    req = pd.DataFrame([dict(req_id=i,section=i,volume="I",requirement_type="Mandatory",requirement_text=q) for i,q,_ in params])
    prop = pd.DataFrame([dict(section_id=i,section_title=i,volume="I",content_summary=" ".join(k+"="+str(s[k]) for k in keys)) for i,q,keys in params])
    match=run_full_match(req,prop)
    row["PCM"]=match[["matched_section_id","similarity_score","compliance_status"]].values.tolist()
    def check(q,f):
        return [x.status.value for x in compare(q,f,"HSMT","HSDT").findings]
    # Grouped evidence under exact keys, then each structured field separately.
    row["bidlint"]=check([Requirement(i,q,i) for i,q,k in params],[VendorFact(i,t) for (i,q,k),t in zip(params,prop.content_summary)])
    facts=[VendorFact(k,str(v),int(v) if str(v).isdigit() else None) for k,v in s.items()]
    row["structured"]=check([Requirement(k,k,k) for k in s],facts)
    row["precomputed"]={k:check([Requirement(k,k,k,"<=",0)],[VendorFact(k,str(r[k]),r[k])]) for k in ["fee","gap"] if r[k] is not None}
old=["07","08+09","10","13","14","15","16"]
full=old+["20","21","22"]
def pairs(group,before=False):
    pool=full if before else sorted(set(full)-set(group))+["+".join(group)]
    return [{"reject":[a,b],"left":len(set(full)-set(group)-{a,b})+int(not ("+".join(group) in (a,b) or set(group)&{a,b}))} for a,b in combinations(pool,2)]
tests={"after":pairs(["13","15"]),"before":pairs(["13","15"],True),"allTime":pairs(["13","15","22"])}
assert [min(r["left"] for r in t) for t in tests.values()]==[7,7,6]
Path(__file__).with_name("results39.json").write_text(json.dumps(dict(cases=rows,stress=tests),ensure_ascii=False,indent=2)+"\n",encoding="utf8")
print(len(rows),rows[0]["PCM"],rows[0]["bidlint"],rows[0]["precomputed"])
print({k:(len(t),min(r["left"] for r in t)) for k,t in tests.items()})
