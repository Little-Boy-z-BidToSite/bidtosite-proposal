// Published durations only. Reference date is a synthetic test anchor, not a real deadline.
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
const root=path.resolve(process.argv[2])
assert.equal(execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),'142ca506cde2afcb583c9a62d12eb96a7d9514ef')
const req=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(req.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {inspect,demoSite:d,clauses}=await server.ssrLoadModule('/src/site.ts')
 const tests=[
 ['baseline',{},60000000,2],['included',{quote:'Đã bao gồm phí trung chuyển',scope:'included'},0,2],
 ['owner',{clause:'Chủ đầu tư chịu chi phí trung chuyển vật tư vào công trình.'},0,2],
 ['direct',{access:'direct',depot:''},0,2],['ambiguous',{quote:'Giao theo thỏa thuận'},null,2],
 ['unchecked',{verified:false},null,2],['different leg',{leg:'Đá C–Đông'},null,2],
 ['expired',{current:'BG-02'},null,2],['different unit',{unit:'đ/m³'},null,2],
 ['conflict',{scope:'included'},null,2],['no stop',{depot:''},null,2],
 ['extra hour',{hours:'31'},60000000,3],['longer night',{limit:'4'},60000000,0],
 ['no permit',{permit:''},60000000,null],['unconfirmed',{hoursChecked:false},60000000,null],
 ['missing payer',{clause:'Chưa rõ trách nhiệm trung chuyển.'},null,2]]
 const rows=tests.map(([name,patch,fee,gap])=>{
 const input={...d,...patch}
 const output=inspect(input)
 assert.equal(output.fee,fee);assert.equal(output.gap,gap)
 return {name,input,output}
 })
 assert.notEqual(rows[0].output.question,rows[2].output.question)
 assert.ok(!rows[3].output.question.includes("Sang tải tại đâu"))
 if(process.argv[3]){
 const {readFileSync}=await import("node:fs")
 const c=clauses({name:"HSYC",pages:[...Array(91).fill(""),readFileSync(process.argv[3],"utf8")]}).find(x=>inspect({...d,...x}).actor==="Nhà thầu")
 assert.ok(c)
 console.error(inspect({...d,...c}).question)
 }
 console.log(JSON.stringify(rows))
}finally{await server.close()}
