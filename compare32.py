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

app = checkout(sys.argv[1], "17ce48b300d4905f47b178d7169b618916897eef")
pcm = checkout(sys.argv[2], "0f7e329e7d858f84f5c1414dac494f7e3deda209")
lint = checkout(sys.argv[3], "6e1b9592c0020283e356f1ae787ecd83343ba714")
sys.path[:0] = [str(pcm), str(lint/"src")]
from src.matcher import run_full_match
from src.data_loader import load_rfp_requirements
from src.matrix_builder import build_matrix, get_gap_report
from bidlint.models import Requirement, VendorFact
from bidlint.compare import compare

rows = json.loads(Path(sys.argv[4]).read_text(encoding="utf8"))
assert [r["change"] for r in rows] == [0,7,8,9,10]
results = []
for row in rows:
    change = row["change"]
    text, ev = row["criteria"], row["evidence"]
    assert text == rows[0]["criteria"]
    assert [i+7 for i,t in enumerate(ev) if t != rows[0]["evidence"][i]] == ([change] if change else [])
    req = pd.DataFrame([dict(req_id=str(i), section=str(i), volume="I", requirement_type="Mandatory",
                             requirement_text=t) for i,t in enumerate(text,7)])
    prop = pd.DataFrame([dict(section_id=str(i), section_title=str(i), volume="I",
                              content_summary=t) for i,t in enumerate(ev,7)])
    matched = run_full_match(req,prop)
    matrix = build_matrix(matched)
    labels = matched[["matched_section_id","similarity_score","compliance_status"]].values.tolist()
    assert [x[0] for x in labels] == ["7","8","9","10"]
    # Give bidlint exact parameter keys and structured numbers, bypassing all extraction errors.
    keys = ["contract value", "project name", "TCVN 2737", text[3]]
    requirements = [Requirement(str(i+7), t, keys[i]) for i,t in enumerate(text)]
    requirements[0].operator, requirements[0].value = ">=", 60
    facts = [VendorFact(keys[0], str(x), x) for x in row["values"]]
    facts.extend([VendorFact(keys[1],ev[1]),VendorFact(keys[2],ev[2],row["edition"]),VendorFact(keys[3],ev[3])])
    def check(req,facts):
        return [x.status.value for x in compare(req,facts,"HSMT","HSDT").findings]
    status = check(requirements,facts)
    orders = [check(requirements[:1],list(order))[0] for order in permutations(facts[:3])]
    # Rescue controls: score each contract separately, supply the external count and exact year.
    individual = [check(requirements[:1],[v])[0] for v in facts[:3]]
    count = individual.count("PASS")
    assert count == row["outputs"][0]
    count_check = check([Requirement("7c","Two qualifying contracts","qualified count",">=",2)],
                        [VendorFact("qualified count",str(count),count)])[0]
    year_check = check([Requirement("9c","Exact edition required",keys[2],"=",2023)],[facts[4]])[0]
    results.append(dict(change=change, BidToSite=row["outputs"], counts07=row["counts"], PCM=labels,
                        PCM_gap_columns=list(get_gap_report(matrix).columns), bidlint=status,
                        orders07=orders, each07=individual, suppliedCount07=count_check, explicitYear09=year_check))
try:
    load_rfp_requirements(app/"samples"/"HSMT.pdf")
    pdf="loaded"
except (ValueError, UnicodeError, pd.errors.ParserError) as exc:
    pdf=type(exc).__name__
print(json.dumps(dict(PCM_pdf=pdf, runs=results),ensure_ascii=False,indent=2))
