// Fixed-list reading task. No network or credentials. Supply a JSON array of
// 24 {index,quote} or {} responses as argv[4] to evaluate later captures.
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
 const {norm,needsMethodReview}=await server.ssrLoadModule('/src/engine.ts')
 const {methodWeight}=await server.ssrLoadModule('/src/evidence.ts')
 const {validateAnswer}=await server.ssrLoadModule('/src/smart.tsx')
 const defs=JSON.parse(fs.readFileSync(process.argv[3],'utf8')).filter(r=>r.variant==='active')
 assert.equal(defs.length,6)
 const cases=[]
 for(const [i,{item,passage}] of defs.entries()){
  const other=defs[(i+1)%6].passage
  const action=passage.slice(item.length+2)
  const old='Bản A về '+item+' chỉ lưu để đối chiếu lịch sử. '+action
  const pending='Dự kiến sau khi ký sẽ lập chỉ dẫn cho '+item+'.'
  const current='Áp dụng bản B cho '+item+'. '+action
  const history='Bản vẽ '+item+' trước điều chỉnh. Nội dung cũ: '+action
  const price='Bóc tách giá '+item+' để dự trù kinh phí.'
  // The list order is fixed and rotated, not a retrieval score.
  for(const [j,[options,target]] of [
   [[old,current,other],current],
   [[other,old,pending],null],
   [[history,price,passage],passage],
   [[price,other,history],null]
  ].entries()){
   const shift=(i+j)%3
   const candidates=options.slice(shift).concat(options.slice(0,shift))
   cases.push({item,candidates,target})
  }
 }
 const inputs=cases.map(({item,candidates})=>({item,candidates}))
 const local=inputs.map(({item,candidates})=>{
  const shortlist=candidates.map((s,index)=>({index,quote:s}))
   .filter(r=>norm(r.quote).includes(norm(item))&&!needsMethodReview(r.quote))
   .sort((a,b)=>methodWeight(b.quote)-methodWeight(a.quote))
  return shortlist[0]||{}
 })
 function score(name,answers){
  assert.equal(answers.length,cases.length)
  const out={correctOn12:0,invalidOrMissingOn12:0,falseCitationOn12:0,explicitEmptyOn12:0,malformedOrBlockedOn12:0}
  cases.forEach(({candidates,target},i)=>{
   const a=answers[i]
   const valid=validateAnswer(a,candidates)
   if(target){
    const action=target.slice(target.lastIndexOf('. ')+2)
    if(valid&&candidates[a.index]===target&&a.quote.includes(action))out.correctOn12++
    else out.invalidOrMissingOn12++
   }else if(valid)out.falseCitationOn12++
   else if(a && typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).length===0)out.explicitEmptyOn12++
   else out.malformedOrBlockedOn12++
  })
  console.log(name,JSON.stringify(out))
 }
 score('Local term + veto + classifier',local)
 const keyword=inputs.map(({item,candidates})=>{
  const shortlist=candidates.map((quote,index)=>({index,quote}))
   .filter(r=>norm(r.quote).includes(norm(item))&&!needsMethodReview(r.quote))
   .filter(r=>!/lich su|truoc dieu chinh|sau khi ky|du tru kinh phi/.test(norm(r.quote)))
  return shortlist[0]||{}
 })
 score('Four template phrases, after seeing labels',keyword)
 score('Always first',inputs.map(r=>({index:0,quote:r.candidates[0]})))
 score('Always empty',inputs.map(()=>({})))
 score('Label check (not a model)',cases.map(({target,candidates})=>target?{index:candidates.indexOf(target),quote:target}:{}))
 const version=cases.map(({item,target},i)=>{
   const action=defs[Math.floor(i/4)].passage.slice(item.length+2)
   const other=defs[(Math.floor(i/4)+1)%6].passage
   const a='Bản 01. '+item+'. '+action
   const b='Bản 02. '+item+'. '+action
   const ref=target?(i%4===0?'01':'02'):'03'
   const note='Thông báo chọn bản '+ref+' cho công tác này.'
   const options=target?[a,b,note]:[i%4===1?a:b,other,note]
   const shift=(Math.floor(i/4)+i%4)%3
   return {item,candidates:options.slice(shift).concat(options.slice(0,shift)),target:target?(ref==='01'?a:b):null}
 })
 if(process.env.VERSION_CHECK==='1'){
   cases.splice(0,cases.length,...version)
   inputs.splice(0,inputs.length,...version.map(({item,candidates})=>({item,candidates})))
   const plain=inputs.map(({item,candidates})=>candidates.map((quote,index)=>({index,quote}))
    .filter(x=>norm(x.quote).includes(norm(item))&&!needsMethodReview(x.quote))
    .sort((a,b)=>methodWeight(b.quote)-methodWeight(a.quote))[0]||{})
   const explicit=inputs.map(({item,candidates})=>{
    const ref=candidates.join(' ').match(/chọn bản ([0-9]+)/)?.[1]
    const index=candidates.findIndex(t=>t.startsWith('Bản '+ref+'. ')&&norm(t).includes(norm(item)))
    return index<0?{}:{index,quote:candidates[index]}
   })
   console.log('Version task')
   score('Local term + veto + classifier',plain)
   score('Explicit version parser, known template',explicit); assert.equal(explicit.filter(a=>a.quote).length,12)
 }
 if(process.argv[4])score('Provided answers, provenance unverified',JSON.parse(fs.readFileSync(process.argv[4],'utf8')))
 if(process.env.PRINT_CASES==='1')console.log(JSON.stringify(inputs,null,2))
} finally {await server.close()}
