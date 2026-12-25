// Diagnostic for a future SmartBot adapter. No network calls. All passages invented.
import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const root=path.resolve(process.argv[2])
const require=createRequire(path.join(root,'package.json'))
const {createServer}=await import(pathToFileURL(require.resolve('vite')).href)
const server=await createServer({configFile:false,root,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
try{
 const {seed}=await server.ssrLoadModule('/src/model.ts')
 const {rank}=await server.ssrLoadModule('/src/evidence.ts')
 const {validateAnswer,withDirective}=await server.ssrLoadModule('/src/smart.tsx')
 const {lines}=await server.ssrLoadModule('/src/engine.ts')
 const item='Lắp khe co giãn'
 const a='Bản 01. Lắp khe co giãn bằng bu lông neo.'
 const b='Bản 02. Lắp khe co giãn bằng thanh neo.'
 const cases=[]
 for(const ref of ['01','02','03']){
   const other=ref==='01'?'02':'01'
   for(const note of ['Thông báo chọn bản '+ref+' cho công tác này.',
    'Hồ sơ thi công căn cứ vào lần phát hành '+ref+'.',
    'Bản '+other+' chỉ dùng để đối chiếu. Thi công theo bản '+ref+'.']){
     for(const candidates of [[a,b,note],[a,note,b],[b,a,note],[b,note,a],[note,a,b],[note,b,a]]){
       cases.push({item,candidates,target:ref==='03'?null:candidates.indexOf(ref==='01'?a:b)})
     }
   }
 }
 const inputs=cases.map(({item,candidates})=>({item,candidates}))
 const score=(label,answers)=>{
   assert.equal(answers.length,cases.length)
   const result={correct:0,wrong:0,withheld:0,missingAccepted:0,missingWithheld:0}
   cases.forEach(({candidates,target},i)=>{
     const v=validateAnswer(answers[i],candidates)
     const good=v && v.index===target && v.quote.includes(target===candidates.indexOf(a)?'bu lông neo':'thanh neo')
     result[target===null?v?'missingAccepted':'missingWithheld':!v?'withheld':good?'correct':'wrong']++
   })
   console.log(label,JSON.stringify(result))
   return result
 }
 const answer=(candidates,index)=>index<0?null:{index,quote:candidates[index]}
 const bid=seed().bids[0]
 const lists=inputs.map(({item,candidates})=>{
    bid.docs.bptc.pages=candidates
    return rank(bid,item).map(r=>r.ref.page-1)
 })
 console.log('Three pages retrieved',lists.filter(x=>new Set(x).size===3).length,'/',cases.length)
 let complete=0
 for(const {item,candidates} of inputs){
   bid.docs.bptc.pages=candidates
   const note=lines(bid,'bptc').find(r=>r.text!==a&&r.text!==b)
   const result=withDirective(rank(bid,item),note)
   if(new Set(result.map(x=>x.ref.page)).size===3 && result.at(-1).ref===note) complete++
 }
 console.log('Three pages with the correct notice pinned by reviewer',complete)
 assert.equal(complete,54)
 score('App first candidate',inputs.map(({candidates},i)=>answer(candidates,lists[i][0])))
 const parse=(candidates,pattern)=>{
   const ref=candidates.join(' ').match(pattern)?.[1]
   return answer(candidates,candidates.findIndex(t=>t.startsWith('Bản '+ref+'. Lắp')))
 }
 score('Known phrase',inputs.map(({candidates})=>parse(candidates,/chọn bản (\d+)/)))
 const broad=score('Handwritten after seeing all formats',inputs.map(({candidates})=>parse(candidates,/(?:chọn bản|phát hành|theo bản) (\d+)/)))
 assert.equal(broad.correct,36)
 assert.equal(broad.missingWithheld,18)
 if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(inputs,null,2))
 if(process.argv[4])score('Externally supplied answers, provenance unverified',JSON.parse(fs.readFileSync(process.argv[4],'utf8').replace(/^\uFEFF/,'')))
}finally{await server.close()}
