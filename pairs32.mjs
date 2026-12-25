// Export only synthetic input and actual BidToSite outputs. Run against the frozen checkout.
import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const root=path.resolve(process.argv[2])
assert.equal(execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),'17ce48b300d4905f47b178d7169b618916897eef')
const require=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {seed}=await server.ssrLoadModule('/src/model.ts')
 const {assess,audit}=await server.ssrLoadModule('/src/engine.ts')
 const rows=[]
 for(const change of [0,7,8,9,10]){
  const db=seed(),b=db.bids[0]
  const values=[85,change===7?59:62,40]
  const name=change===8?'Xây dựng cầu Bình An':b.name
  const edition=change===9?1995:2023
  const item='Lắp đặt khe co giãn'
  const passage=(change===10?'Phương án đã hủy: ':'')+item+'. Định vị, kiểm tra cao độ và siết bu lông neo.'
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
  assert.deepEqual(outputs,[change===7?1:2,change===8?[2,1]:null,change===9?[4,'TCVN 2737:2023']:null,change===10?null:3])
  assert.equal(decision.result,change===7?'Cần liên danh':'Đạt')
  const counts=[]
  for (const x of values) for (const y of values) if(x!==y){
   const z=values.find(v=>v!==x && v!==y)
   const a=assess(b,{...db.sampleProfile,contracts:[x,y,z].join('\n')})
   counts.push(Number(a.checks.find(c=>c.label.startsWith('Số hợp đồng')).actual))
  }
  assert.deepEqual(counts,Array(6).fill(change===7?1:2))
  rows.push({change,criteria,evidence,values,edition,outputs,counts})
 }
 fs.writeFileSync(process.argv[3],JSON.stringify(rows,null,2))
 console.log(rows.map(({change,outputs})=>[change,outputs]))
}finally{await server.close()}
