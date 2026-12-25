// Run with node demo/render.cjs APP_ROOT WORK_DIR [--preview] from the submission checkout.
const fs=require('node:fs'), path=require('node:path'), {spawn}=require('node:child_process')
const {once}=require('node:events')
const app=path.resolve(process.argv[2]), out=path.resolve(process.argv[3])
const {createCanvas,loadImage,GlobalFonts}=require(require.resolve('@napi-rs/canvas',{paths:[app]}))
const read=f=>fs.readFileSync(path.join(out,f),'utf8')
const shots=JSON.parse(read('shots.json'))
const report=read('report.txt').split(/\r?\n/)
const titles=[
 [
  "cover",
  "BidToSite",
  "Cầu An Phú",
  "An Phú Bridge"
 ],
 [
  "docs",
  "3",
  "Tài liệu đầu vào",
  "Source files"
 ],
 [
  "pass",
  "6 / 6",
  "Tiêu chí đạt",
  "Checks passed"
 ],
 [
  "flag",
  "5",
  "Cảnh báo",
  "Review flags"
 ],
 [
  "source",
  "02",
  "Trang cần sửa",
  "Page to correct"
 ],
 [
  "missing",
  "BOQ",
  "Khe co giãn",
  "Expansion joint"
 ],
 [
  "ask",
  "VT-07",
  "Ai trả phí?",
  "Who pays?"
 ],
 [
  "gate",
  "15 t",
  "Cổng Đông",
  "East gate"
 ],
 [
  "quote",
  "800 t",
  "Đúng chặng giao",
  "Same delivery leg"
 ],
 [
  "cost",
  "3,8%",
  "Biên lợi nhuận",
  "Profit margin"
 ],
 [
  "nights",
  "TC-03",
  "Thiếu 2 đêm",
  "Two nights short"
 ],
 [
  "hold",
  "VT-07",
  "Chờ xác minh",
  "On hold"
 ],
 [
  "included",
  "BG-02",
  "Báo giá mới",
  "Revised quote"
 ],
 [
  "zero",
  "0 đ",
  "Phí cộng thêm",
  "Additional charge"
 ],
 [
  "reopen",
  "31 h",
  "Rà lại ca đêm",
  "Recheck nights"
 ],
 [
  "report",
  "XL-01",
  "Báo cáo rà soát",
  "Review report"
 ],
 [
  "close",
  "BidToSite",
  "Trước khi nộp",
  "Before submission"
 ]
]
const chapters=[
  ["01","SÀNG LỌC","SCREENING"],
  ["02","RÀ HỒ SƠ","BID REVIEW"],
  ["03","KHẢO SÁT","SITE SURVEY"],
  ["04","CHỐT GIÁ","PRICING"],
  ["05","DUYỆT LẠI","REVIEW"],
  ["06","BÁO CÁO","REPORT"]
]
const cues=fs.readFileSync(path.join(__dirname,'../BidToSite-Demo-VI-EN.srt'),'utf8').trim().split(/\r?\n\r?\n/).map((s,i)=>{
  let [n,t,vi,en]=s.split(/\r?\n/), [a,b]=t.split(' --> ').map(v=>v.split(',')[0].split(':').reduce((sum,d)=>sum*60+Number(d),0))
  return {a,b,vi,en,t:titles[i],chapter:chapters[i<3?0:i<6?1:i<8?2:i<11?3:i<15?4:5]}
})
if(cues.length!==17 || cues.at(-1).b!==100 || cues.some(({a},i)=>a!==(cues[i-1]?.b??0))) throw Error('Check caption timing')
const W=1920,H=1080,FPS=30,paper='#f1f7f5',navy='#063e37',teal='#007b66',mint='#8aebcb',amber='#a04416'
const canvas=createCanvas(W,H),g=canvas.getContext('2d')
const clamp=v=>Math.max(0,Math.min(1,v))
const ease=v=>1-Math.pow(1-clamp(v),3)
const smooth=v=>clamp(v)**2*(3-2*clamp(v))
const images={}
const family=GlobalFonts.has('Segoe UI')?'"Segoe UI"':'"Arial"'
function rect(x,y,w,h,c,r=0){
 g.fillStyle=c; g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
}
function label(s,x,y,size,color,weight=400,max=1760,align='left'){
 const font=()=>g.font=weight+' '+size+'px '+family
 font()
 while(g.measureText(s).width>max && size>16){size--;font()}
 if(g.measureText(s).width>max)throw Error('Overflow '+s)
 g.fillStyle=color;g.textAlign=align;g.textBaseline='alphabetic';g.fillText(s,x,y)
 return size
}
function timecode(t){return String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0')}
function header(c,t,hero){
 let fg=hero?'#ffffff':navy
 if(!hero){
  g.drawImage(images.logo,72,46,56,56)
  label('BidToSite',142,90,43,fg,700)
  label('Cầu An Phú   /   An Phú Bridge',420,86,29,'#47716c',500)
 }else label('VNPT AI HACKATHON 2026     /     TRACK 1     /     06',82,84,28,mint,700)
 if(hero)rect(1348,31,534,80,'#003c33ef',16)
 label('Dữ liệu giả lập   /   Simulated data',1840,85,29,hero?'#c2ede1':'#42645e',500,680,'right')
 if(!hero)rect(80,132,1760,2,'#d6e5e0')
}
function footer(c,t){
 rect(0,817,W,263,'#043930')
 const a=clamp(t/.24)
 g.save();g.globalAlpha=a
 const vi=label(c.vi,960,919+10*(1-a),44,'white',700,1784,'center')
 const en=label(c.en,960,993+10*(1-a),38,'#b6e8d9',400,1784,'center')
 if(vi<33||en<29)throw Error('Caption too small: '+vi+' / '+en)
 g.restore()
 rect(0,1071,W,9,'#15594e')
 rect(0,1071,W*(c.a+t)/100,9,'#46ddae')
}
function hero(c,t){
 const end=c.a>0
 rect(0,0,W,820,'#024638')
 const scale=1.16+.012*t
 let w=2172*scale,h=724*scale
 g.drawImage(images.bridge,1918-w*.91,400-h/2,w,h)
 const shade=g.createLinearGradient(0,0,1590,0)
 shade.addColorStop(0,'#003d33');shade.addColorStop(.36,'#003d33ed');shade.addColorStop(.8,'#003d3322');shade.addColorStop(1,'#003d3300')
 rect(0,0,W,820,shade)
 header(c,t,true)
 g.save();g.translate(0,32*(1-ease(t/.65)))
 label("BidToSite",76,349,150,'white',700)
 rect(85,410,144*ease(t/.8),7,'#60e2b5')
 label(end?"Kỹ sư quyết định khi nào nộp":"Rà hồ sơ dự thầu cầu An Phú",82,540,58,'white',700,920)
 label(end?"The engineer makes the final call":"Bid review for An Phú Bridge",84,610,43,mint,400,900)
 g.restore()
}
function reportCard(){
 const card=createCanvas(1260,554),ctx=card.getContext('2d')
 ctx.fillStyle='white';ctx.fillRect(0,0,1260,554)
 function line(txt,x,y,font,col){ctx.fillStyle=col;ctx.font=font+' '+family;if(ctx.measureText(txt).width>1150)throw Error(txt);ctx.fillText(txt,x,y)}
 line('TRÍCH BÁO CÁO   /   REPORT EXCERPT',50,72,'bold 25px',teal)
 line(report[1],50,136,'bold 42px',navy)
 const get=(prefix)=>report.find(l=>l.startsWith(prefix))
 const lines=[get('Tình huống mô phỏng').split(' — ')[0],get('Cổng Đông').split(' | ').slice(0,2).join('   •   '),
 get('VT-07 •').split(' • ').slice(0,5).join('  •  '),get('TC-03 •').split(' • ').slice(0,3).join('  •  '),get('TC-03 •').split(' • ').at(-1)]
 for(let i=0;i<lines.length;i++){
  let y=217+i*68
  if(i===2||i===3){ctx.fillStyle=i===2?'#e6f7f0':'#fff0e5';ctx.fillRect(34,y-43,1192,63)}
  line(lines[i],50,y,(i>=2?'bold 29px':'30px'),i>=3?amber:navy)
 }
 images.report=card;shots.report=[1260,554,[[45,322,1090,49],[45,390,1025,46]]]
}
function panel(key,sec,alpha,shift){
 const [w,h,points]=shots[key],pic=images[key]
 const k=Math.min(1260/w,624/h),sw=w*k,sh=h*k
 const x=1210-sw/2+shift,y=474-sh/2
 g.save();g.globalAlpha=alpha
 g.shadowBlur=32;g.shadowOffsetY=13;g.shadowColor='#00332b1d'
 rect(x-8,y-8,sw+16,sh+16,'#ffffff',21)
 g.shadowColor='transparent'
 g.save();g.beginPath();g.roundRect(x,y,sw,sh,15);g.clip();g.drawImage(pic,x,y,sw,sh);g.restore()
 // The focus frame is editorial and tracks the actual control bounds.
 const seq=key==='gate'?[0,1,2]:key==='included'?[1]:key==='quote'?[0,2]:key==='match'?[0,1]:points.map((_,i)=>i)
 const pace=({docs:1.5,gate:1.1,match:1.0,source:2,work:1,quote:2.1,nights:1.5,report:2.1})[key]||1.9
 const u=Math.max(0,sec-.28)/pace
 const n=Math.min(seq.length-1,Math.floor(u))
 const start=points[seq[Math.max(0,n-1)]],target=points[seq[n]]
 const [a,b,c,d]=target.map((v,i)=>(start[i]+(v-start[i])*smooth((u-n)*4))*k)
 const pulse=ease((sec-.26)/.35)
 g.globalAlpha=alpha*pulse
 g.lineWidth=4
 g.strokeStyle=['flag','hold','nights','reopen','missing'].includes(key)?'#ec782d':key==='ask'||key==='follow'?'#8aebcb':'#0ca782'
 g.beginPath();g.roundRect(x+a-6,y+b-5,c+12,d+10,10);g.stroke()
 g.restore()
}
function draw(i,t){
 const cue=cues[i], [key,big,vi,en]=cue.t
 const dark=key==='cover'||key==='close'
 g.resetTransform();g.globalAlpha=1
 if(dark){hero(cue,t);footer(cue,t);return}
 rect(0,0,W,H,paper)
 header(cue,t,false)
 const [n,v,e]=cue.chapter
 label(n+'   /   '+v,76,248,29,teal,700,456)
 label(e,76,288,24,'#537871',600)
 const warm=['flag','nights','hold','reopen','cost'].includes(key)
 const rise=1-ease(t/.54)
 g.save();g.translate(-18*rise,0);g.globalAlpha=1-.6*rise
 label(big,68,477,126,warm?amber:teal,700,472)
 label(vi,75,574,48,navy,700,483)
 label(en,76,633,37,'#44655f',400,485)
 if(key==='cost')label('5%  →  3.8%',76,703,37,amber,600)
 if(key==='nights')label('10 − 8 = 2',76,703,37,amber,600)
 if(key==='reopen')label('11 − 8 = 3',76,703,37,amber,600)
 g.restore()
 label(timecode(cue.a+t)+'   /   01:40',78,763,25,'#51736e',500)
 let plan=({
  source:[[0,'source'],[3.2,'note']],
  ask:[[0,'ask'],[3.55,'follow']],
  gate:[[0,'gate'],[4.1,'photo']],
  nights:[[0,'nights'],[4.05,'signed']],
  included:[[0,'match'],[2.68,'unchecked'],[4.38,'included']],
  zero:[[0,'zero'],[4.55,'signed2']],
  reopen:[[0,'work'],[2.3,'reopen']]
 })[key]||[[0,key]]
 const idx=plan.findLastIndex(([when])=>when<=t)
 const [when,shot]=plan[idx],dt=t-when,prog=ease(dt/.34)
 if(idx>0&&prog<1)panel(plan[idx-1][1],t-plan[idx-1][0],1-prog,0)
 panel(shot,dt,idx===0 ? .68+.32*prog : prog,idx===0?28*(1-prog):0)
 footer(cue,t)
}
async function main(){
 for(const name of Object.keys(shots))images[name]=await loadImage(path.join(out,name+'.png'))
 images.logo=await loadImage(fs.readFileSync(path.join(app,'public/logo.svg')))
 images.bridge=await loadImage(path.join(app,'public/bridge.png'))
 reportCard()
 const preview=process.argv.includes('--preview')
 if(preview){
  const sheet=createCanvas(1600,5*225),sg=sheet.getContext('2d')
  for(let i=0;i<cues.length;i++){
   draw(i,i===14?3.1:1.6)
   sg.drawImage(canvas,i%4*400,Math.floor(i/4)*225,400,225)
   fs.writeFileSync(path.join(out,'scene'+i+'.png'),canvas.toBuffer('image/png'))
  }
  for(const [j,i,t] of [[17,7,5],[18,4,4],[19,12,5]]){
   draw(i,t);sg.drawImage(canvas,j%4*400,Math.floor(j/4)*225,400,225)
  }
  fs.writeFileSync(path.join(out,'sheet.png'),sheet.toBuffer('image/png'))
  return
 }
 const enc=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','pipe:0','-an','-vf','scale=out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','15','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-metadata','title=BidToSite | Cầu An Phú • An Phú Bridge','-movflags','+faststart',path.join(out,'BidToSite-Demo-VI-EN.mp4')],{stdio:['pipe','inherit','inherit']})
 const done=once(enc,'close')
 for(const [i,c] of cues.entries()){
  for(let f=0;f<(c.b-c.a)*FPS;f++){
   draw(i,f/FPS)
   if(!enc.stdin.write(canvas.data()))await once(enc.stdin,'drain')
  }
  console.log(c.b,c.t[0])
 }
 enc.stdin.end()
 if((await done)[0])throw Error('Encoder failed')
}
main().catch(e=>{console.error(e);process.exit(1)})

