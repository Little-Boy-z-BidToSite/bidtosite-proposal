import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
const root=path.resolve(process.argv[2])
const require=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {priceCheck}=await server.ssrLoadModule('/src/planning.ts')
 const rows=JSON.parse(fs.readFileSync(0,'utf8'))
 const app=rows.map(({raw,edited,changes})=>{
    const before=priceCheck(raw),after=priceCheck(edited)
    const ids=new Set(after.warnings.map(s=>Number(s.split(" · ")[1])))
    const found=changes.filter(x=>ids.has(x)).length
    return {originalWarnings:before.warnings.length,originalManual:before.missing.length,
      detected:found,missed:changes.length-found,falseAlarms:after.warnings.length-found,editedManual:after.missing.length}
 })
 const times=[]
 for(let i=-10;i<100;i++){
    const t=performance.now()
    for(const row of rows)priceCheck(row.raw)
    if(i>=0)times.push(performance.now()-t)
 }
 times.sort((a,b)=>a-b)
 console.log(JSON.stringify({app,node:process.version,batchMedianMs:(times[49]+times[50])/2,batchP95Ms:times[94]}))
}finally{await server.close()}
