import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
const root=path.resolve(process.argv[2])
const require=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {seed}=await server.ssrLoadModule('/src/model.ts')
 const {rank}=await server.ssrLoadModule('/src/evidence.ts')
 const b=seed().bids[0], {pages,q}=JSON.parse(fs.readFileSync(process.argv[3],'utf8'))
 b.docs.bptc.pages=pages
 const out=[true,false].map(on=>q.map(query=>rank(b,query,on).map(x=>x.ref.page-1)))
 fs.writeFileSync(process.argv[4],JSON.stringify(out))
}finally{await server.close()}
