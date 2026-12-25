// Use a local app checkout. Only factual numeric fields come from public notices.
// All sentence templates and bidder records below are synthetic. No network calls.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
const root=path.resolve(process.argv[2]||'..')
const require=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
const data=JSON.parse(fs.readFileSync(new URL('./public-tenders.json',import.meta.url),'utf8').replace(/^\uFEFF/,''))
const show=x=>x.toLocaleString('vi-VN')
const billion=x=>(x/1e9).toFixed(9).replace('.',',')
const rows=[]
try{
 const {seed}=await server.ssrLoadModule('/src/model.ts')
 const {assess}=await server.ssrLoadModule('/src/engine.ts')
 const db=seed(),bid=db.bids[0]
 for(const {minimumVND:m,source,years} of data){
   assert.equal(years,3)
   assert(Number.isSafeInteger(m))
   const rule='Doanh thu bình quân '+years+' năm tối thiểu '+show(m)+' VND.'
   bid.docs.hsmt.pages=['Phần I. Mời thầu',rule]
   for(const d of [-1,0,1,null]){
     // Expected status uses only the sum in integer VND. Vary all three years.
     const amounts=[m-100000000,m+100000000,d===null?null:m+3*d]
     const revenue=amounts.map(v=>v===null?'':billion(v))
     const expected=amounts.includes(null)?null:amounts.reduce((a,b)=>a+b,0)>=3*m
     const result=assess(bid,{...db.sampleProfile,revenue})
     assert.equal(result.checks.length,1)
     assert.equal(result.checks[0].ref.page,2)
     assert.equal(result.checks[0].pass,expected)
     const expectedStatus=expected===null?'Cần kiểm tra':expected?'Đạt':'Cần liên danh'
     assert.equal(result.result,expectedStatus)
     console.log(source.split('-').at(-1),m,d,expectedStatus)
     if(d!==null)rows.push({minimum:m,delta:d,rule,summary:'Doanh thu bình quân 3 năm là '+show(m+d)+' VND.'})
   }
 }
 console.log('PASS',data.length*4,'eligibility cases. Only one financial criterion per case.')
 if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(rows,null,2))
}finally{await server.close()}

