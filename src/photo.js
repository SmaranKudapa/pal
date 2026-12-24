/* ---------- your own homework: photo -> box -> read -> lesson ---------- */
const MINE=PROBLEMS.length;
/* Pixels that are clearly darker than the paper around them. A local average copes with shadows; the cut-off is set by the darkest marks, so faint ruled lines drop out. */
function inkMask(d,W,H){const lum=new Float32Array(W*H),I=new Float64Array((W+1)*(H+1));for(let i=0;i<W*H;i++)lum[i]=.3*d[i*4]+.6*d[i*4+1]+.1*d[i*4+2];
 for(let y=0;y<H;y++){let r=0;for(let x=0;x<W;x++){r+=lum[y*W+x];I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+r}}
 const R=Math.max(12,Math.round(Math.min(W,H)/5)),bg=new Float32Array(W*H),dk=new Float32Array(W*H),hist=new Uint32Array(101);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=Math.max(0,x-R),b=Math.min(W,x+R+1),c=Math.max(0,y-R),e=Math.min(H,y+R+1),m=(I[e*(W+1)+b]-I[c*(W+1)+b]-I[e*(W+1)+a]+I[c*(W+1)+a])/((b-a)*(e-c)),p=y*W+x;bg[p]=m;dk[p]=Math.max(0,1-lum[p]/m);hist[Math.min(100,Math.round(dk[p]*100))]++}
 let n=0,top=100;while(top>0&&(n+=hist[top])<W*H*.006)top--;const cut=Math.max(.11,top/100*.5),on=new Uint8Array(W*H);for(let i=0;i<W*H;i++)on[i]=dk[i]>cut?1:0;return{on,dk,bg,cut}}
function blobsOf(on,W,H,min){const id=new Int32Array(W*H),out=[];let n=0;for(let p=0;p<W*H;p++){if(!on[p]||id[p])continue;n++;const b={n,x0:W,x1:0,y0:H,y1:0,a:0},q=[p];id[p]=n;while(q.length){const e=q.pop(),x=e%W,y=(e-x)/W;b.a++;if(x<b.x0)b.x0=x;if(x>b.x1)b.x1=x;if(y<b.y0)b.y0=y;if(y>b.y1)b.y1=y;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=x+i,Y=y+j,r=Y*W+X;if(X>=0&&Y>=0&&X<W&&Y<H&&on[r]&&!id[r]){id[r]=n;q.push(r)}}}if(b.a>=min)out.push(b)}return{id,blobs:out}}
/* ---------- match ink to symbols ----------
 Blobs that sit above each other become one column (a fraction is one column). Then the columns, left to right, are paired with the symbols of the equation in the way that costs least: right width, right height, right place. Fractions are split at their bar and matched again inside. */
const span=b=>({x0:Math.min(...b.map(e=>e.x0)),x1:Math.max(...b.map(e=>e.x1)),y0:Math.min(...b.map(e=>e.y0)),y1:Math.max(...b.map(e=>e.y1))});
function columns(bs){const c=bs.map(b=>({b:[b],...span([b])})).sort((a,b)=>a.x0-b.x0);for(let again=true;again;){again=false;for(let i=0;i<c.length&&!again;i++)for(let j=i+1;j<c.length;j++){const o=Math.min(c[i].x1,c[j].x1)-Math.max(c[i].x0,c[j].x0),w=Math.min(c[i].x1-c[i].x0,c[j].x1-c[j].x0)+1;if(o>w*.55){const b=[...c[i].b,...c[j].b];c.splice(j,1);c[i]={b,...span(b)};again=true;break}}}return c.sort((a,b)=>a.x0+a.x1-b.x0-b.x1)}
function match(items,bs){
 /* what the equation would look like, one box per item */
 const flat=[];for(const t of items){if(t.u){flat.push(...t.u.map(u=>({t:u,up:1})))}else flat.push({t})}
 const all=[];lay(items,60,'hand',0,0,all);const by={};all.forEach(e=>by[e.i]=edge(e));const inside=t=>t.n?[t.i,...t.n.flatMap(inside),...t.d.flatMap(inside)]:t.u?t.u.flatMap(inside):[t.i];
 const want=flat.map(({t})=>({t,ids:inside(t),e:span(inside(t).map(i=>by[i]))})),cols=columns(bs),N=want.length,M=cols.length;if(!M||!N)return null;
 const W=span(want.map(w=>w.e)),B=span(cols),mid=a=>{const s=a.slice().sort((p,q)=>p-q);return s[s.length>>1]};let best=null;
 for(const k of[.6,.75,.9,1,1.15,1.35]){const s=(B.x1-B.x0)/(W.x1-W.x0)*k,oy=mid(cols.map(c=>(c.y0+c.y1)/2))-mid(want.map(w=>(w.e.y0+w.e.y1)/2))*s,lg=(a,b)=>Math.min(2.2,Math.abs(Math.log((a+9*s)/(b+9*s))));
  const cost=(c,e)=>lg(c.x1-c.x0,(e.x1-e.x0)*s)*1.1+lg(c.y1-c.y0,(e.y1-e.y0)*s)*1.4+Math.min(2,Math.abs((c.y0+c.y1)/2-oy-(e.y0+e.y1)/2*s)/(26*s));
  const F=Array.from({length:M+1},()=>Array(N+1).fill(null));F[0][0]={c:0};const put=(i,j,c,f,m)=>{if(!F[i][j]||c<F[i][j].c)F[i][j]={c,f,m}};
  for(let i=0;i<=M;i++)for(let j=0;j<=N;j++){const h=F[i][j];if(!h)continue;
   if(i<M){const c=cols[i];put(i+1,j,h.c+.9+Math.min(3,(c.y1-c.y0)/(22*s)+(c.x1-c.x0)/(40*s)),[i,j],'skip')}
   if(j<N&&/^[()·]$/.test(want[j].t.s))put(i,j+1,h.c+1.3,[i,j],'none');
   if(i<M&&j<N){for(let a=1;a<=9&&i+a<=M;a++){const t=want[j].t;if(a>1&&!t.n&&a>String(t.s).length+1)break;const g=cols.slice(i,i+a),u=span(g);let gap=0;for(let q=1;q<a;q++)gap+=Math.max(0,(g[q].x0-g[q-1].x1)/s-14)*.03;put(i+a,j+1,h.c+cost(u,want[j].e)+gap+(a>1&&!t.n&&String(t.s).length<a?.5:0),[i,j],'take')}
    for(let b=2;b<=7&&j+b<=N;b++){const g=want.slice(j,j+b);if(g.some(w=>w.t.n))break;put(i+1,j+b,h.c+cost(cols[i],span(g.map(w=>w.e)))+.8*(b-1),[i,j],'share')}}}
  const z=F[M][N];if(z&&(!best||z.c<best.c))best={c:z.c,F}}
 if(!best)return null;const got={};let i=M,j=N,total=best.c;while(i||j){const h=best.F[i][j],[a,b]=h.f;
  if(h.m==='take'){const g=cols.slice(a,i).flatMap(c=>c.b),t=want[b].t;if(t.n){const w=span(g),bar=g.filter(q=>q.x1-q.x0>(w.x1-w.x0)*.5&&q.y1-q.y0<(w.y1-w.y0)*.3).sort((p,q)=>q.x1-q.x0-p.x1+p.x0)[0];if(!bar)return null;const y=(bar.y0+bar.y1)/2,up=match(t.n,g.filter(q=>q!==bar&&(q.y0+q.y1)/2<y)),dn=match(t.d,g.filter(q=>q!==bar&&(q.y0+q.y1)/2>=y));if(!up||!dn)return null;Object.assign(got,up.got,dn.got,{[t.i]:{b:[bar],...span([bar])}});total+=(up.c+dn.c)*.8}
   else got[t.i]={b:g,...span(g)}}
  else if(h.m==='share'){const c=cols[a],g=want.slice(b,j),e=span(g.map(w=>w.e)),f=x=>c.x0+(x-e.x0)/(e.x1-e.x0)*(c.x1-c.x0);g.forEach((w,q)=>{const x0=q?f((g[q-1].e.x1+w.e.x0)/2):c.x0,x1=q<g.length-1?f((w.e.x1+g[q+1].e.x0)/2):c.x1;got[w.t.i]={b:c.b,x0,x1,y0:c.y0,y1:c.y1,cut:1}})}
  i=a;j=b}
 return{got,c:total}}
/* Pal finds the equation's symbols in the photo, and cuts them out so they can move */
function findMine(pic,box,line0){const k=Math.min(2,900/box.w),W=Math.round(box.w*k),H=Math.round(box.h*k),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(pic,box.x,box.y,box.w,box.h,0,0,W,H);const d=g.getImageData(0,0,W,H).data,{on,dk,bg,cut}=inkMask(d,W,H),{id,blobs}=blobsOf(on,W,H,Math.max(10,W*H*.00005));
 /* leave out page edges and long ruled lines */
 const keep=blobs.filter(b=>!((b.x1-b.x0)>W*.8&&(b.y1-b.y0)<H*.12)&&!((b.x0<2||b.x1>W-3||b.y0<2||b.y1>H-3)&&b.a<W*H*.002)&&!((b.y1-b.y0)>H*.9&&(b.x1-b.x0)<W*.03));if(!keep.length)return null;
 const items=parseLine(line0),lay0=place(line0,280,92,60,'hand'),E=span(lay0.map(edge));const cs=columns(keep),n=lay0.length;let m=null;/* a page number or "4)" in front is not part of the equation: also try without the first few marks */for(let i=0;i<=4&&i<cs.length;i++){const q=match(items,cs.slice(i).flatMap(c=>c.b));if(q&&(!m||q.c+i*.35<m.c)){q.c+=i*.35;m=q}}if(m&&m.c/n>1.7)m=null;
 const B=m?span(Object.values(m.got)):span(keep),bw=(B.x1-B.x0)/k,bh=(B.y1-B.y0)/k,f=Math.min(500/bw,150/bh,Math.sqrt((E.x1-E.x0)/bw*(E.y1-E.y0)/bh)),px=(E.x0+E.x1)/2-(box.x+(B.x0+B.x1)/2/k)*f,py=(E.y0+E.y1)/2-(box.y+(B.y0+B.y1)/2/k)*f,X=x=>px+(box.x+x/k)*f,Y=y=>py+(box.y+y/k)*f;
 let ir=0,ig=0,ib=0,iw=0;for(let p=0;p<W*H;p++)if(dk[p]>cut*1.4){ir+=d[p*4];ig+=d[p*4+1];ib+=d[p*4+2];iw++}const col=iw?[ir/iw,ig/iw,ib/iw].map(v=>v*.8):[28,42,92],ink={};
 for(const t of lay0){const q=m?.got[t.i];if(!q){const e=edge(t),r=m?null:{x0:B.x0+(e.x0-E.x0)/(E.x1-E.x0)*(B.x1-B.x0),x1:B.x0+(e.x1-E.x0)/(E.x1-E.x0)*(B.x1-B.x0),y0:B.y0+(e.y0-E.y0)/(E.y1-E.y0)*(B.y1-B.y0),y1:B.y0+(e.y1-E.y0)/(E.y1-E.y0)*(B.y1-B.y0)};ink[t.i]=r?{x0:X(r.x0),x1:X(r.x1),y0:Y(r.y0),y1:Y(r.y1),s:t.s}:null;continue}
  const x0=Math.max(0,Math.floor(q.x0)-2),x1=Math.min(W,Math.ceil(q.x1)+3),y0=Math.max(0,q.y0-2),y1=Math.min(H,q.y1+3),cw=x1-x0,ch=y1-y0,s=document.createElement('canvas');s.width=cw;s.height=ch;const sg=s.getContext('2d'),im=sg.createImageData(cw,ch),mine=new Set(q.b.map(b=>b.n));for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){let near=0;for(let j=-1;j<2&&!near;j++)for(let i=-1;i<2;i++){const a=x+x0+i,b=y+y0+j;if(a>=0&&b>=0&&a<W&&b<H&&mine.has(id[b*W+a])){near=1;break}}if(near){const o=(y*cw+x)*4,p=(y+y0)*W+x+x0;im.data[o]=col[0];im.data[o+1]=col[1];im.data[o+2]=col[2];im.data[o+3]=255*Math.min(1,dk[p]/cut*.62)}}sg.putImageData(im,0,0);
  ink[t.i]={x0:X(x0),x1:X(x1),y0:Y(y0),y1:Y(y1),w:cw,h:ch,url:s.toDataURL(),s:t.s}}
 for(const t of lay0)if(!ink[t.i])delete ink[t.i];
 let pr=0,pg=0,pb=0,pn=0;for(let p=0;p<W*H;p+=7)if(dk[p]<.05){pr+=d[p*4];pg+=d[p*4+1];pb+=d[p*4+2];pn++}
 return{ink,sure:!!m,page:[px,py,pic.width*f,pic.height*f],paper:pn?`rgb(${[pr,pg,pb].map(v=>Math.round(v/pn)).join()})`:'#faf6ea',bottom:Y(B.y1)}}
/* Which bit of the page to look at first: the group of ink nearest a point */
function guessBox(pic,at){const W=420,k=W/pic.width,H=Math.round(pic.height*k),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(pic,0,0,W,H);const{on}=inkMask(g.getImageData(0,0,W,H).data,W,H),fat=new Uint8Array(W*H),rx=13,ry=5;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(on[y*W+x])for(let j=-ry;j<=ry;j++){const Y=y+j;if(Y<0||Y>=H)continue;fat.fill(1,Y*W+Math.max(0,x-rx),Y*W+Math.min(W-1,x+rx)+1)}
 const b=blobsOf(fat,W,H,400).blobs.filter(b=>b.x1-b.x0<W*.97||b.y1-b.y0<H*.5).map(b=>({x0:b.x0+rx,x1:b.x1-rx,y0:b.y0+ry,y1:b.y1-ry})).filter(b=>b.x1-b.x0>W*.09&&b.y1-b.y0>6);const[px,py]=at?[at[0]*k,at[1]*k]:[W/2,H*.4],far=b=>Math.hypot(Math.max(b.x0-px,0,px-b.x1),Math.max(b.y0-py,0,py-b.y1));const q=b.sort((a,b)=>far(a)-far(b))[0];
 if(!q||at&&far(q)>60)return null;
 /* a fraction bar with nothing under it (or over it) means the rest of the fraction is a little further away */
 for(const u of blobsOf(on,W,H,8).blobs){if(u.x1-u.x0<W*.045||u.x1-u.x0<(u.y1-u.y0)*5||u.x0<q.x0-3||u.x1>q.x1+3||u.y0<q.y0-3||u.y1>q.y1+3)continue;for(const d of[1,-1]){if(d>0?u.y1<q.y1-7:u.y0>q.y0+7)continue;const n=b.filter(e=>e!==q&&e.x1>u.x0&&e.x0<u.x1&&(d>0?e.y0-u.y1:u.y0-e.y1)>=-2&&(d>0?e.y0-u.y1:u.y0-e.y1)<34).sort((a,b)=>d*(a.y0-b.y0))[0]||blobsOf(fat,W,H,60).blobs.map(e=>({x0:e.x0+rx,x1:e.x1-rx,y0:e.y0+ry,y1:e.y1-ry})).filter(e=>e.x0>=u.x0-6&&e.x1<=u.x1+6&&e.y1-e.y0>5&&(d>0?e.y0-u.y1:u.y0-e.y1)>=-2&&(d>0?e.y0-u.y1:u.y0-e.y1)<34)[0];if(n){q.x0=Math.min(q.x0,n.x0);q.x1=Math.max(q.x1,n.x1);q.y0=Math.min(q.y0,n.y0);q.y1=Math.max(q.y1,n.y1)}}}
 const pd=9,x=Math.max(0,q.x0-pd)/k,y=Math.max(0,q.y0-pd)/k;return{x,y,w:Math.min(W,q.x1+pd)/k-x,h:Math.min(H,q.y1+pd)/k-y}}
/* ---------- the screens ---------- */
let pic=null,box=null,reading=0;const show2=s=>{for(const e of['ask1','crop','check'])$(e).hidden=e!==s;$('oops').hidden=true},oops=t=>{$('oops').hidden=!t;$('oops').textContent=t||''};
function home(){job++;opening=false;st.on=false;$('page').hidden=true;$('add').hidden=false;show2('ask1');st.p=-1;tabs();scrollTo({top:0})}
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function gotPhoto(src){let i;try{i=await load(src)}catch{return oops('I couldn’t open that picture. Try a JPG or PNG.')}const k=Math.min(1,1700/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);pic=c;const w=c.width,h=c.height;box=guessBox(c)||{x:w*.08,y:h*.3,w:w*.84,h:h*.3};show2('crop');$('shot').src=c.toDataURL('image/jpeg',.86);$('frame').style.aspectRatio=`${w}/${h}`;$('frame').style.maxWidth=`min(100%,calc(50vh*${w/h}))`;drawBox();fx('pop')}
function drawBox(){const s=$('box').style,w=pic.width,h=pic.height;s.left=box.x/w*100+'%';s.top=box.y/h*100+'%';s.width=box.w/w*100+'%';s.height=box.h/h*100+'%'}
{let drag=null;const P=e=>{const r=$('frame').getBoundingClientRect();return[(e.clientX-r.left)/r.width*pic.width,(e.clientY-r.top)/r.height*pic.height]};
 $('frame').onpointerdown=e=>{const[x,y]=P(e),h=e.target.dataset?.h,inn=x>box.x&&x<box.x+box.w&&y>box.y&&y<box.y+box.h;drag={x,y,h:h||(inn?'m':''),b:{...box},t:0};$('frame').setPointerCapture(e.pointerId);e.preventDefault()};
 $('frame').onpointermove=e=>{if(!drag)return;const[x,y]=P(e),dx=x-drag.x,dy=y-drag.y,b=drag.b,W=pic.width,H=pic.height,m=30;if(Math.hypot(dx,dy)>pic.width*.012)drag.t=1;if(!drag.t)return;if(!drag.h){box={x:Math.max(0,Math.min(x,drag.x)),y:Math.max(0,Math.min(y,drag.y)),w:Math.max(m,Math.abs(dx)),h:Math.max(m,Math.abs(dy))}}else if(drag.h==='m')box={...b,x:Math.max(0,Math.min(W-b.w,b.x+dx)),y:Math.max(0,Math.min(H-b.h,b.y+dy))};else{let x0=b.x,y0=b.y,x1=b.x+b.w,y1=b.y+b.h;if(drag.h.includes('w'))x0=Math.min(x1-m,Math.max(0,x0+dx));if(drag.h.includes('e'))x1=Math.max(x0+m,Math.min(W,x1+dx));if(drag.h.includes('n'))y0=Math.min(y1-m,Math.max(0,y0+dy));if(drag.h.includes('s'))y1=Math.max(y0+m,Math.min(H,y1+dy));box={x:x0,y:y0,w:x1-x0,h:y1-y0}}drawBox()};
 $('frame').onpointerup=e=>{if(drag&&!drag.t){const b=guessBox(pic,P(e));if(b){box=b;drawBox();fx('pop')}}drag=null}}
const cutOut=max=>{const k=Math.min(2,max/box.w),c=document.createElement('canvas');c.width=Math.round(box.w*k);c.height=Math.round(box.h*k);c.getContext('2d').drawImage(pic,box.x,box.y,box.w,box.h,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.88)};
/* Only the part inside the box is sent, and nothing is kept. */
async function readIt(){const me=++reading,img=cutOut(768);fx('tap');show2('check');$('bit').src=img;$('bit').hidden=false;$('eqn').value='';see();$('heard').textContent='Reading…';$('check').classList.add('busy');let q='';try{const r=await fetch('/api/read',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({image:img}),signal:AbortSignal.timeout(25000)}),j=await r.json();q=j.equation||''}catch{}if(me!==reading)return;$('check').classList.remove('busy');$('eqn').value=q;$('heard').textContent=q?'Did I read this right?':'I couldn’t read it. Type what you see.';fx(q?'yes':'no');see();if(!q)$('eqn').focus()}
/* live picture of what is typed, or what is wrong with it */
function see(){const t=$('eqn').value.trim();let e='';$('look').innerHTML='';if(t){try{$('look').innerHTML=lineSvg(Solver.preview(t),'hand')}catch(x){e=x instanceof Unsolved?x.message:'I can’t read part of that.'}}$('sure').disabled=!t||!!e;oops(t&&!$('check').classList.contains('busy')?e:'')}
async function begin(){let P;const t=$('eqn').value.trim();try{P=Solver.lesson(t)}catch(x){fx('no');return oops(x instanceof Unsolved?x.message:'That one is too tricky for me right now.')}
 await document.fonts.load('700 100px Caveat','3x²+4=8').catch(()=>{});sizes={};const v=P.v[0];if(pic&&!$('bit').hidden){try{const f=findMine(pic,box,v.lines[0]);if(f){v.photo=$('shot').src;INKS[v.photo]=f.ink;v.sure=f.sure;v.page=f.page;v.paper=f.paper;v.bottom=f.bottom}}catch(e){console.warn(e)}}
 PROBLEMS[MINE]=P;open(MINE);intro()}
$('cam').onchange=$('file').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)gotPhoto(URL.createObjectURL(f))};
$('demo').onclick=()=>{fx('tap');gotPhoto(PAGEPIC)};$('read').onclick=readIt;$('again').onclick=$('back1').onclick=()=>{reading++;fx('tap');show2('ask1')};
$('typed').onsubmit=e=>{e.preventDefault();pic=null;reading++;$('bit').hidden=true;$('eqn').value=$('quick').value;$('check').classList.remove('busy');$('heard').textContent='';show2('check');see();begin()};
$('eqn').oninput=see;$('sureform').onsubmit=e=>{e.preventDefault();if(!$('sure').disabled)begin()};
addEventListener('paste',e=>{const f=[...e.clipboardData?.files||[]].find(f=>f.type.startsWith('image/'));if(f&&!$('add').hidden)gotPhoto(URL.createObjectURL(f))});
$('add').ondragover=e=>e.preventDefault();$('add').ondrop=e=>{e.preventDefault();const f=[...e.dataTransfer.files].find(f=>f.type.startsWith('image/'));if(f)gotPhoto(URL.createObjectURL(f))};
if(location.hash==='#test')globalThis.T={get S(){return S},get plan(){return plan},st,show(i,k){open(i);st.on=true;st.at[0]=st.far[0]=k;pos=[400,300];look();run()},findMine,guessBox,load,Solver,parseLine,place};
