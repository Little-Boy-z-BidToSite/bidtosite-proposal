// Published durations only. Reference date is a synthetic test anchor, not a real deadline.
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
const root=path.resolve(process.argv[2])
assert.equal(execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),'a55d6d77c75bc51f3f0c3ec3544b5d6a88bc2947')
const req=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(req.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {guarantee}=await server.ssrLoadModule('/src/preparation.ts')
 for (const [id,days,actual] of [['QN-3',120,90],['QNg-10',150,120]]){
   for (const n of [actual,days,days+1]){
    const date='2026-01-01'
    const end=new Date(Date.UTC(2026,0,n)).toISOString().slice(0,10)
    const result=guarantee({date,guaranteeDays:String(days),guaranteeStart:date,guaranteeEnd:end})
    assert.equal(result.missing,Math.max(0,days-n))
    console.log(id,n,days,result.missing,n===actual?'reported durations':'constructed control')
   }
 }
}finally{await server.close()}
const charge=490000,rate=80000,volume=20
const saved=(222-90)/60
console.log('Screening-only scenario, VND:',Math.round(volume*saved/60*rate),'break-even bids',Math.ceil(charge/(saved/60*rate)))
console.log('Minimum additional minutes per bid at volume 20:',charge/rate*60/volume-saved)

