// New synthetic checks against the frozen app. No API calls, training or tuning.
import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const root=path.resolve(process.argv[2]||'..')
const require=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {seed}=await server.ssrLoadModule('/src/model.ts')
 const {rank}=await server.ssrLoadModule('/src/evidence.ts')
 const {assess,audit}=await server.ssrLoadModule('/src/engine.ts')
 const db=seed(),b=db.bids[0]
 const pairs=[
 ['Số hợp đồng tương tự: tối thiểu 2 hợp đồng. Giá trị mỗi hợp đồng tương tự từ 60 tỷ đồng.', 'Giá trị mỗi hợp đồng tương tự: 85, 62, 40 tỷ đồng.', 'Giá trị mỗi hợp đồng tương tự: 85, 59, 40 tỷ đồng.'],
 ['Tên dự án: Xây dựng cầu An Phú','Tên dự án: Xây dựng cầu An Phú','Tên dự án: Xây dựng cầu Bình An'],
 ['Áp dụng TCVN 2737:2023 cho kết cấu tạm.', 'Áp dụng TCVN 2737:2023 cho kết cấu tạm.', 'Áp dụng TCVN 2737:1995 cho kết cấu tạm.']
 ]
 const decisions=[]
 for(const edit of [-1,0,1,2]){
  const contracts=pairs[0][edit===0?2:1].match(/\d+/g).join('\n')
  b.docs.bptc.pages[1]=b.docs.bptc.pages[1].replace(/Tên dự án:.*/,pairs[1][edit===1?2:1])
  b.docs.bptc.pages[3]=b.docs.bptc.pages[3].replace(/Áp dụng TCVN.*/,pairs[2][edit===2?2:1])
  const issues=audit(b,db.standards).pending
  const result=[assess(b,{...db.sampleProfile,contracts}).result,issues.some(x=>x.title.includes('Tên dự án')),issues.some(x=>x.title.includes('2737:1995'))]
  decisions.push(result)
 }
 console.log('BidToSite: decision, name conflict, old edition', decisions)
 assert.deepEqual(decisions,[['Đạt',false,false],['Cần liên danh',false,false],['Đạt',true,false],['Đạt',false,true]])
 if(process.argv[3]) fs.writeFileSync(process.argv[3],JSON.stringify(pairs))
 const items=JSON.parse(fs.readFileSync(new URL('./holdout.json',import.meta.url)))
 const cases=items.map(([item,answer],i)=>{
  const negative=['Không thực hiện công tác '+item+' trong gói này.',
    'Đã bỏ yêu cầu lắp đặt '+item+' theo phương án cũ.',
    'Chưa có biện pháp cho '+item+'. Sẽ lập sau khi ký hợp đồng.'][i%3]
  const price=item+' chỉ được nêu tại bảng đơn giá.'
  const pages=[price,negative]
  pages.splice(Math.floor(i/3)%3,0,answer)
  return {item,answer,pages}
 })
 for(const mode of ['pool','reversed','absent','long','withdrawn','withdrawn-absent']){
  const sum={first:0,secondOrThird:0,outside:0,returned:0,filterCorrect:0,filterEmpty:0}
  const pool=cases.flatMap(({pages,item})=>mode.startsWith('withdrawn')?pages.map(p=>p.endsWith('đơn giá.')?'Đã hủy phương án sau, không dùng cho gói này. Định vị '+item+', kiểm tra cao độ trước khi lắp đặt và cố định bu lông neo.':p):pages)
  if(mode==='reversed')pool.reverse()
  if(mode==='long')for(let i=0;i<246;i++)pool.splice(i,0,'Báo cáo tuần số '+i+' về lịch họp và tình hình giải ngân.')
  for(const {item,answer} of cases){
   const pages=mode.endsWith('absent')?pool.filter(t=>t!==answer):pool
   b.docs.bptc.pages=pages
   const results=rank(b,item)
   for(const r of results)assert.equal(pages[r.ref.page-1],r.text)
   const afterFilter=results.find(r=>!/(đã hủy|chưa có biện pháp|không thực hiện|đã bỏ yêu cầu|bảng đơn giá)/i.test(r.text))
   sum.filterEmpty+=Number(!afterFilter)
   sum.filterCorrect+=Number(afterFilter?.text===answer)
   const pos=results.findIndex(r=>r.text===answer)
   sum[pos===0?'first':pos>0?'secondOrThird':'outside']++
   sum.returned+=Number(results.length>0)
   console.log(mode,item,'gold',pages.indexOf(answer)+1,'candidates',results.map(r=>r.ref.page))
  }
  console.log(mode,pool.length-(mode.endsWith('absent')?1:0),JSON.stringify(sum))
 }
}finally{await server.close()}
