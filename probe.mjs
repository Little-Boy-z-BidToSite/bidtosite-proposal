// From the proposal folder, run node probe.mjs <path-to-bidtosite-app>.
// Use the app's installed dependencies. No model calls, downloads or app edits.
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const root=path.resolve(process.argv[2] || '..')
const require=createRequire(path.join(root,'package.json'))
const ts=require('typescript')
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const src=fs.readFileSync(path.join(root,'tests/retrieval.test.ts'),'utf8')
const syntax=ts.createSourceFile('retrieval.test.ts',src,ts.ScriptTarget.Latest)
const array=syntax.statements.find(st=>ts.isVariableStatement(st)&&st.declarationList.declarations[0].name.getText(syntax)==='cases').declarationList.declarations[0].initializer
const cases=array.elements.map(tuple=>tuple.elements.map(cell=>{assert(ts.isStringLiteral(cell));return cell.text}))
assert.equal(cases.length,12)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {seed}=await server.ssrLoadModule('/src/model.ts')
 const {rank}=await server.ssrLoadModule('/src/evidence.ts')
 const {norm}=await server.ssrLoadModule('/src/engine.ts')
 const {assess,audit}=await server.ssrLoadModule('/src/engine.ts')
 const db=seed(), sample=db.bids[0]
 const orig=assess(sample,db.sampleProfile)
 assert.equal(orig.passed,6)
 assert.equal(assess(sample,{...db.sampleProfile,contracts:'85\n59\n40'}).result,'Cần liên danh')
 const review=audit(sample,db.standards)
 assert.deepEqual(review.pending.map(i=>i.ref.page),[2,2,4,4,1])
 assert.match(review.pending[0].title,/Tên dự án/)
 assert.match(review.pending[1].title,/Địa điểm/)
 assert.match(review.pending[2].title,/Cấp công trình/)
 assert.match(review.pending[3].title,/2737:1995/)
 assert.equal(review.pending[4].ref.kind,'boq')
 assert.equal(review.coverage.filter(x=>x.match).length,2)
 assert.match(review.pending[4].title,/khe co giãn/)
 console.log('PASS: qualifying contracts, project identity, standard version, BOQ coverage')
 const b=seed().bids[0]
 const all=cases.flatMap(([_,decoy,answer],i)=>i%2?[answer,decoy]:[decoy,answer])
 for(const mode of ['pair','all','reverse','missing']){
  const sum={firstExact:0,keywordsTop1:0,modelTop1:0,modelTop3:0,returned:0}
  console.log('\n'+mode)
  for(const [i,[item,decoy,answer]] of cases.entries()){
   const pages=mode==='pair'?all.slice(i*2,i*2+2):mode==='all'?all:mode==='reverse'?[...all].reverse():all.filter(t=>t!==answer)
   b.docs.bptc.pages=pages
   const plain=rank(b,item,false)
   const ranked=rank(b,item)
   for(const r of ranked)assert.equal(pages[r.ref.page-1],r.text)
   sum.firstExact+=Number(pages.find(p=>norm(p).includes(norm(item)))===answer)
   sum.keywordsTop1+=Number(plain[0]?.text===answer)
   sum.modelTop1+=Number(ranked[0]?.text===answer)
   sum.modelTop3+=Number(ranked.some(r=>r.text===answer))
   sum.returned+=Number(ranked.length>0)
   const pos=ranked.findIndex(r=>r.text===answer)
   console.log(item, 'target page',pages.indexOf(answer)+1||'-','returned pages',ranked.map(r=>r.ref.page).join(','),'target rank',pos+1||'-')
  }
  console.log(mode,JSON.stringify(sum))
 }
}finally{await server.close()}


