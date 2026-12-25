// Normalized labels, not original client files. All surrounding prose is synthetic.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
const root=path.resolve(process.argv[2]||'..')
const require=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
const items=[
 ['1078217/10','Ván khuôn thép mặt đường bê tông','Đặt khuôn theo dây căng và chốt chân khuôn.'],
 ['1078217/11','Rải vải ni lông lớp cách ly','Trải cuộn, miết phẳng và giữ mép bằng vật chèn.'],
 ['1084911/22','Ván khuôn tấm đan rãnh','Lắp thành khuôn rồi đo lại hai đường chéo.'],
 ['1084911/24','Lắp đặt tấm đan rãnh','Hạ tấm xuống gối rồi chỉnh mặt tiếp xúc.'],
 ['1075466/11','Đào đất rãnh cáp chôn','Đào theo mốc và đo chiều sâu đáy rãnh.'],
 ['1075466/12','Lấp đất rãnh cáp chôn','Đắp đất theo lớp và kiểm tra độ chặt.']
]
const rows=[]
try{
 const {seed}=await server.ssrLoadModule('/src/model.ts')
 const {audit}=await server.ssrLoadModule('/src/engine.ts')
 const db=seed(),b=db.bids[0]
 b.docs.boq.pages=['STT,Tên công tác,Đơn vị\n'+items.map(([,item],i)=>(i+1)+','+item+',m').join('\n')]
 for(const variant of ['active','excluded','withdrawn','price']){
  const passages=items.map(([,item,action])=>({
   active:item+'. '+action,
   excluded:'Không thực hiện '+item+' trong gói này.',
   withdrawn:'Phương án đã hủy: '+item+'. '+action,
   price:item+' chỉ được nêu trong bảng đơn giá.'
  })[variant])
  b.docs.bptc.pages=passages
  const a=audit(b,db.standards)
  assert.deepEqual(a.coverage.map(c=>c.name),items.map(i=>i[1]))
  console.log(variant,'covered',a.coverage.filter(c=>c.match).length,'/6')
  for(const [i,[source,item]] of items.entries()){
   const hit=a.coverage[i].match
   if(hit)assert.equal(hit.page,i+1)
   rows.push({variant,source,item,passage:passages[i],covered:!!hit})
  }
 }
 if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(rows,null,2))
}finally{await server.close()}

