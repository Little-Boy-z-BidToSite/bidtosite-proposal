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

app = checkout(sys.argv[1], "a5a60a26d0045d64909a393471ba6193e37a705b" if len(sys.argv)>6 else "bbad7c62b980d6b0680ed918e457801e5a5675b8" if len(sys.argv)>5 else "17ce48b300d4905f47b178d7169b618916897eef")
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
baseline=dict(PCM_pdf=pdf,runs=results)
if len(sys.argv)==5:
    print(json.dumps(baseline,ensure_ascii=False,indent=2))
else:
    assert baseline == json.loads(Path(__file__).with_name("results32.json").read_text(encoding="utf-8-sig"))
    from datetime import datetime
    parse=lambda x:datetime.strptime(x,"%d/%m/%Y").date()
    output=[]
    for case in json.loads(Path(sys.argv[5]).read_text(encoding="utf8")):
        dates=[row.split(";") for row in case["calendar"]]
        prices=[row.split(";") for row in case["prices"]]
        assert dates[0][0]==dates[1][0]=="M01"
        text=["Lịch máy M01 của XL-01 và XD-03 không được trùng ngày.",
              "Thành tiền A01 bằng khối lượng nhân đơn giá.",
              "Thành tiền B02 bằng khối lượng nhân đơn giá."]
        ev=["Lịch máy M01 của XL-01 và XD-03. "+" / ".join(case["calendar"])]
        ev.extend(f"Thành tiền {k} là {v}, khối lượng {q}, đơn giá {p}." for k,q,p,v in prices)
        req=pd.DataFrame({"requirement_text":text})
        prop=pd.DataFrame([dict(section_id=str(i),section_title=str(i),content_summary=t) for i,t in enumerate(ev)])
        m=run_full_match(req,prop)
        assert list(m["matched_section_id"])==["0","1","2"]
        labels=m[["matched_section_id","similarity_score","compliance_status"]].values.tolist()
        # Structured raw inputs, exact matching keys. No precomputed answers.
        keys=["M01","A01 amount","B02 amount"]
        base=[Requirement(str(i),t,k) for i,(t,k) in enumerate(zip(text,keys))]
        facts=[VendorFact("M01",ev[0])]
        for code,(_,start,end) in zip(["XL-01","XD-03"],dates):
            facts.extend([VendorFact(code+" start",start,parse(start).toordinal()),
                          VendorFact(code+" end",end,parse(end).toordinal())])
        for k,q,p,v in prices:
            facts.extend([VendorFact(k+" quantity",q,int(q)),VendorFact(k+" price",p,int(p)),
                          VendorFact(k+" amount",v,int(v))])
        raw=check(base,facts)
        # Controls: an outside calculation supplies the answer in the comparator's native units.
        overlap=max(0,(min(parse(x[2]) for x in dates)-max(parse(x[1]) for x in dates)).days+1)
        targets=[0]+[int(q)*int(p) for _,q,p,v in prices]
        prepared=[Requirement(str(i),t,k,"=",v) for i,(t,k,v) in enumerate(zip(text,keys,targets))]
        ready=check(prepared,[VendorFact("M01",str(overlap),overlap)]+facts[1:])
        deltas=[int(v)-int(q)*int(p) for _,q,p,v in prices]
        assert ready==["DEVIATION" if n else "PASS" for n in [overlap,*deltas]]
        assert len(case["BidToSite"]["schedule"])==overlap
        assert len(case["BidToSite"]["prices"])==sum(bool(x) for x in deltas)
        output.append({**case,"PCM":labels,"bidlint":raw,"externalDays":overlap,
                       "externalDeltas":deltas,"bidlintWithExternalCalculation":ready})
    assert len(output)==4
    if len(sys.argv)==6:
        print(json.dumps(output,ensure_ascii=False,indent=2))
        sys.exit(0)
    assert output==json.loads(Path(__file__).with_name("results34.json").read_text(encoding="utf-8-sig"))
    from datetime import date, timedelta
    from itertools import combinations
    cases=[]
    for x in json.loads(Path(sys.argv[6]).read_text(encoding="utf8")):
        close,start,end=[date.fromisoformat(x[k]) for k in ["close","start","end"]]
        days,budget,inputs=x["days"],x["budget"],x["inputs"]
        descriptions=["Bảo lãnh dự thầu đủ số ngày yêu cầu từ hạn nộp.",
                      "Chọn nhóm hồ sơ có tổng điểm ưu tiên lớn nhất trong quỹ giờ."]
        evidence=[f"Bảo lãnh dự thầu từ {start} đến {end}. Yêu cầu {days} ngày từ hạn nộp {close}.",
                  f"Nhóm hồ sơ có điểm ưu tiên, quỹ giờ {budget}. "+" / ".join(
                      "{code} cần {hours} giờ, {points} điểm".format(**r) for r in inputs)]
        prop=pd.DataFrame([dict(section_id=str(i),section_title=str(i),content_summary=t) for i,t in enumerate(evidence)])
        m=run_full_match(pd.DataFrame({"requirement_text":descriptions}),prop)
        labels=m[["matched_section_id","similarity_score","compliance_status"]].values.tolist()
        assert [v[0] for v in labels]==["0","1"]
        # Give the parameter comparator directly expressible constraints, including the budget.
        criteria=[Requirement("start","Letter covers close","start","<=",close.toordinal()),
                  Requirement("end","Letter still in force at close","end",">=",close.toordinal())]
        raw=[VendorFact(k,str(v),v.toordinal()) for k,v in zip(["start","end","close"],[start,end,close])]
        raw.extend([VendorFact("term",str(days),days),VendorFact("capacity",str(budget),budget)])
        for r in inputs:
            code=r["code"]
            criteria.append(Requirement(code,"Individually fits",code+" hours","<=",budget))
            raw.extend(VendorFact(code+" "+k,str(r[k]),r[k]) for k in ("hours","points"))
        individual=check(criteria,raw)
        due=close+timedelta(days=days-1)
        missing=days-max(0,(min(end,due)-max(start,close)).days+1)
        options=[]
        for n in range(len(inputs)+1):
            for subset in combinations(inputs,n):
                h=sum(t["hours"] for t in subset)
                if h<=budget:
                    options.append((sum(t["points"] for t in subset),n,-h,sorted(t["code"] for t in subset)))
        score,_,neg_hours,codes=max(options)
        assert x["BidToSite"]==dict(due=due.strftime("%d/%m/%Y"),missing=missing,
                                      selected=codes,hours=-neg_hours,score=score)
        prepared=check([Requirement("expiry","Computed last day","end",">=",due.toordinal()),
                        Requirement("total","Computed total hours","hours","<=",budget),
                        Requirement("score","Externally optimized score","score","=",score)],
                       raw+[VendorFact("hours",str(-neg_hours),-neg_hours),VendorFact("score",str(score),score)])
        assert prepared==["DEVIATION" if missing else "PASS","PASS","PASS"]
        cases.append({**x,"PCM":labels,"bidlintSingleConstraints":individual,
                      "bidlintWithExternalCalculation":prepared})
    assert len(cases)==4
    # Conditional arithmetic only. The membership of this set is a human judgment.
    common=["07","08+09","10","13","14","15","16"]
    stress=[dict(removed=list(pair),retained=[i for i in common if i not in pair]) for pair in combinations(common,2)]
    assert len(stress)==21 and all(len(r["retained"])==5 for r in stress)
    print(json.dumps(dict(trials=cases,denominator=15,pairSensitivity=stress),ensure_ascii=False,indent=2))
