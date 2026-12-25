// Export only synthetic input and actual BidToSite outputs. Run against the frozen checkout.
import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const root=path.resolve(process.argv[2])
assert.equal(execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),process.argv[6]?(process.argv[7]==='replay38'?'683186491dc236f3af80b6dd20f1dba4ac4889d9':'a5a60a26d0045d64909a393471ba6193e37a705b'):process.argv[5]?'bbad7c62b980d6b0680ed918e457801e5a5675b8':'17ce48b300d4905f47b178d7169b618916897eef')
const require=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {seed}=await server.ssrLoadModule('/src/model.ts')
 const {assess,audit}=await server.ssrLoadModule('/src/engine.ts')
 if(process.argv[5]){
  const {schedule,priceCheck}=await server.ssrLoadModule('/src/planning.ts')
  const cases=[]
  for(const start of [16,15])for(const error of [0,20000]){
   const [a,b]=seed().bids
   a.equipment="M01;10/01/2027;15/01/2027"
   b.equipment="M01;"+start+"/01/2027;20/01/2027"
   a.quotation="A01;10;120000;"+(1200000+error)+"\nB02;5;80000;"+(400000-error)
   const x=schedule(a,[a,b]),y=priceCheck(a.quotation)
   assert.deepEqual([...x.missing,...y.missing],[])
   assert.equal(x.warnings.length,Number(start===15))
   if(start===15)assert.match(x.warnings[0],/M01 trùng XD-03 .*15\/01\/2027/)
   assert.equal(y.warnings.length,error?2:0)
   if(error){assert.match(y.warnings[0],/A01 .*\+20.000 đ/);assert.match(y.warnings[1],/B02 .*-20.000 đ/)}
   assert.equal(y.rows.at(-1),'Tổng đã nhập 1.600.000 đ · tính lại 1.600.000 đ')
   cases.push({calendar:[a.equipment,b.equipment],prices:a.quotation.split('\n'),BidToSite:{schedule:x.warnings,prices:y.warnings,total:y.rows.at(-1)}})
  }
  fs.writeFileSync(process.argv[5],JSON.stringify(cases,null,2))
 }
 if(process.argv[6]){
  const {guarantee,allocate}=await server.ssrLoadModule('/src/preparation.ts')
  const trials=[]
  for(const close of ['2027-01-08','2027-01-10'])for(const budget of [6,8]){
   const [a,b,c]=seed().bids
   Object.assign(a,{date:close,guaranteeStart:'2027-01-08',guaranteeEnd:'2027-04-07',guaranteeDays:'90'})
   const inputs=[[a,6,9],[b,4,7],[c,4,6]].map(([item,hours,points])=>{
    Object.assign(item,{reviewHours:String(hours),priority:String(points)})
    return {code:item.code,hours,points}
   })
   const g=guarantee(a),p=allocate([a,b,c],true,String(budget)).plan
   const selected=p.picked.map(x=>x.code).sort()
   assert.equal(g.missing,close.endsWith('08')?0:2)
   assert.deepEqual(selected,budget===6?['XL-01']:['GT-02','XD-03'])
   trials.push({close,start:a.guaranteeStart,end:a.guaranteeEnd,days:90,budget,inputs,
    BidToSite:{due:g.due,missing:g.missing,selected,hours:p.hours,score:p.score}})
  }
  fs.writeFileSync(process.argv[6],JSON.stringify(trials,null,2))
 }
 const rows=[],factorial=[]
 for(const mask of [0,1,2,4,8,3,5,6,7,9,10,11,12,13,14,15]){
  const changes=[7,8,9,10].filter((_,i)=>mask & (1<<i))
  const change=changes[0]??0
  const db=seed(),b=db.bids[0]
  const values=[85,changes.includes(7)?59:62,40]
  const name=changes.includes(8)?'Xây dựng cầu Bình An':b.name
  const edition=changes.includes(9)?1995:2023
  const item='Lắp đặt khe co giãn'
  const passage=(changes.includes(10)?'Phương án đã hủy: ':'')+item+'. Định vị, kiểm tra cao độ và siết bu lông neo.'
  const criteria=['Số hợp đồng tương tự: tối thiểu 2 hợp đồng. Giá trị mỗi hợp đồng tương tự từ 60 tỷ đồng.',
   'Tên dự án: '+b.name,'Đối chiếu phiên bản TCVN 2737 trong danh mục hiện hành.',item]
  const evidence=['Giá trị mỗi hợp đồng tương tự: '+values.join(', ')+' tỷ đồng.',
   'Tên dự án: '+name,'Áp dụng TCVN 2737:'+edition+' cho kết cấu tạm.',passage]
  b.docs.bptc.pages=['CHƯƠNG I. THÔNG TIN',evidence[1],passage,evidence[2]]
  b.docs.boq.pages=['Hạng mục: '+item]
  const decision=assess(b,{...db.sampleProfile,contracts:values.join('\n')})
  const count=decision.checks.find(x=>x.label.startsWith('Số hợp đồng'))
  const a=audit(b,db.standards)
  const id=a.issues.find(x=>x.title.includes('Tên dự án'))
  const old=a.issues.find(x=>x.title.includes('2737:1995'))
  const outputs=[Number(count.actual),id?[id.ref.page,id.related.page]:null,
   old?[old.ref.page,old.detail.match(/TCVN 2737:2023/)[0]]:null,a.coverage[0].match?.page??null]
  assert.deepEqual(outputs,[changes.includes(7)?1:2,changes.includes(8)?[2,1]:null,changes.includes(9)?[4,'TCVN 2737:2023']:null,changes.includes(10)?null:3])
  assert.equal(decision.result,changes.includes(7)?'Cần liên danh':'Đạt')
  const counts=[]
  for (const x of values) for (const y of values) if(x!==y){
   const z=values.find(v=>v!==x && v!==y)
   const a=assess(b,{...db.sampleProfile,contracts:[x,y,z].join('\n')})
   counts.push(Number(a.checks.find(c=>c.label.startsWith('Số hợp đồng')).actual))
  }
  assert.deepEqual(counts,Array(6).fill(changes.includes(7)?1:2))
  factorial.push({changes,outputs})
  if(changes.length<=1)rows.push({change,criteria,evidence,values,edition,outputs,counts})
 }
 // Secondary test only. No new features or extra points.
 assert.equal(new Set(factorial.map(r=>JSON.stringify(r.outputs))).size,16)
 if(process.argv[4])fs.writeFileSync(process.argv[4],JSON.stringify(factorial,null,2))
 fs.writeFileSync(process.argv[3],JSON.stringify(rows,null,2))
 console.log(rows.map(({change,outputs})=>[change,outputs]))
}finally{await server.close()}
