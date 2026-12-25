/* ---------- what Pal points at ----------
 For each moving part of a picture: where the tip of his pencil goes, as (state, progress) -> [x, y, side]. Side -1 puts him on the right. Equations need no list; the marks themselves say where to go. */
const TX=(a,b,g)=>a+(b-a)*g,LOOK={
 brownie:{c:(s,g)=>[g<.5?240:320,TX(84,300,g*2%1||g)],m:(s,g)=>[TX(200,96,g),240,-1],ks:(s,g)=>[TX(262,342,g),218],foc:(s,g)=>[240,TX(110,250,g)],r:(s,g)=>[TX(240,400,g),138],rf:()=>[240,112],b:(s,g)=>[TX(360,450,g),TX(150,262,g)],n:(s,g)=>[238,TX(150,290,g)],g:(s,g)=>[160,TX(100,270,g)],w:(s,g)=>[160,TX(100,290,g)],h:(s,g)=>[TX(240,160,g),215],hl:()=>[158,262]},
 bikes:{t:s=>[60+s.va*s.t*14.6667-24,122],sum:()=>[204,224],met:s=>[60+s.va*s.t*14.6667-28,96],foc:s=>[60+s.va*s.t*14.6667-52,128],br:()=>[62,298]},
 ladder:{x:s=>[92+s.x*22+12,262,-1],tri:(s,g)=>[92+s.x*22*(1-g)+16,290-Math.sqrt(100-s.x*s.x)*22*g+4,-1],hy:()=>[402,82],bar:()=>[304,48],tot:()=>[304,84],s1:()=>[304,205],e1:(s,g)=>[304,TX(205,162,g)],p1:()=>[304,268],s2:()=>[438,200],e2:(s,g)=>[438,TX(200,158,g)],p2:()=>[438,150],sp:s=>[92,256-Math.sqrt(100-s.x*s.x)*22,-1],gh:()=>[96,114,-1]},
 tank:(()=>{const X=t=>318+t*5.4,Y=t=>274-192*Math.exp(-t/20)+13;return{sl:()=>[46,262],ax:(s,g)=>[288,TX(90,190,g)],t:s=>[X(s.t)-2,Y(s.t)],tan:s=>[X(s.t)+4,Y(s.t)+3],ln:(s,g)=>[X(20*g),TX(92,274,g)],rule:()=>[352,120],cv:(s,g)=>[X(28*g),Y(28*g)],val:()=>[X(20),Y(20)+4]}})(),
 eq(s,g,q,v,key,to){const W=(x,y)=>[x*DRAW.at[2]+DRAW.at[0],y*DRAW.at[2]+DRAW.at[1]],ln=l=>lineAt(v,l,280,92+134*l,SIZE[v.skin]),bb=(l,ids)=>{const e=ln(l).filter(t=>!ids||!t.bar&&ids.includes(t.i)).map(edge);return[Math.min(...e.map(t=>t.x0)),Math.max(...e.map(t=>t.x1)),Math.max(...e.map(t=>t.y1))]};
  if(key==='k'){const b=bb(q.from+to.k);return W(TX(b[0],b[1],g)+6,b[2]+9)}
  if(key==='ht'||key==='hs'){const d=q.hunt,n=d?.rows.length||1,c=d&&d.i>=0&&key==='hs'&&g>.8?d.i:Math.min(n-1,Math.floor(g*n));return[34+138+(340/n)*(c+.5),278]}if(key==='fm')return[TX(180,430,g),296];
  if(key==='st')return[466,TX(255,120,g)];if(key==='sq')return[422,150];if(key==='gr'||key==='fam')return[330,130];if(key==='cur')return[434,220];if(key==='tn')return[330,190];
  const m=q.ann.filter(a=>a.by===key&&!(a.type==='arc'&&!a.below)).flatMap(a=>Array.isArray(a.each)?a.each.filter(i=>i.length).map(i=>({...a,ids:i})):a.each||a.type==='hl'?a.ids.map(i=>({...a,ids:[i]})):[a]);if(!m.length)return null;
  const j=Math.min(m.length-1,Math.floor(g*m.length)),f=g*m.length-j,a=m[j],b=bb(a.l,a.ids);let x=(b[0]+b[1])/2;if(a.type==='arc'){const t=bb(a.l,[a.to]);x=TX(x,(t[0]+t[1])/2,g);return W(x,b[2]+TX(12,64,Math.min(1,g*2)))}if(a.type==='strike')return W(TX(b[0],b[1],Math.min(1,f)),b[2]+8);return W(x+(a.type==='hl'?6:0),b[2]+(a.type==='flow'?18:12))}};
globalThis.LOOK=LOOK;globalThis.DRAW=DRAW;globalThis.parseLine=parseLine;
if(typeof document!=='undefined'){
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)'),SPEED=window.palSpeed||1;
let st={p:0,v:0,at:[0,0,0],far:[0,0,0],on:false,mode:'watch',won:false,tries:0,end:false,muted:false},S={},job=0,clock=0,pos=null;
const Pr=()=>PROBLEMS[st.p],V=()=>Pr().v[st.v],I=()=>st.at[st.v],step=()=>V().steps[I()];
/* ---------- sounds: made in the browser, no files ---------- */
Object.defineProperty($('tail'),'hidden',{set:v=>$('tail').toggleAttribute('hidden',!!v)});
let ac;const hear=()=>{if(st.muted)return null;try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume();return ac}catch{return null}};
function tone(f,at=0,d=.14,type='triangle',g=.16,to){const c=hear();if(!c)return;const o=c.createOscillator(),v=c.createGain(),t=c.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.008);v.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(v).connect(c.destination);o.start(t);o.stop(t+d+.03)}
function hiss(at,d,f,g,to){const c=hear();if(!c)return;const n=c.createBufferSource(),b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),a=b.getChannelData(0),t=c.currentTime+at;for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;n.buffer=b;const q=c.createBiquadFilter(),v=c.createGain();q.type='bandpass';q.Q.value=1.1;q.frequency.setValueAtTime(f,t);if(to)q.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(q).connect(v).connect(c.destination);n.start(t)}
const scale=[523,587,659,784,880,1047,1175],FX={pop:()=>tone(420,0,.12,'sine',.22,900),fly:()=>tone(330,0,.32,'sine',.05,620),tick:()=>tone(760,0,.05,'sine',.07),find:()=>tone(900,0,.09,'sine',.1,1350),cut:()=>[0,.12,.24].forEach(t=>hiss(t,.07,2600,.25)),munch:()=>[.1,.32,.54,.76].forEach(t=>hiss(t,.09,900,.4,500)),whoosh:()=>hiss(0,.5,400,.22,1700),ride:()=>{for(let i=0;i<9;i++)tone(1500,i*.26,.025,'square',.025)},bell:()=>[0,.16].forEach(t=>{tone(1568,t,.5,'sine',.16);tone(2349,t,.35,'sine',.07)}),count:()=>scale.slice(0,6).forEach((f,i)=>tone(f,i*.09,.1,'sine',.12)),yes:()=>{const f=scale[Math.min(I(),6)];tone(f,0,.16);tone(f*1.5,.11,.28)},no:()=>tone(210,0,.26,'sine',.16,160),win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.12,i>4?.6:.16)),tap:()=>tone(680,0,.05,'sine',.09)};
const fx=n=>{if(n)FX[n]()};
/* ---------- animation clock ---------- */
{let was=0;const beat=n=>{clock+=Math.min(60,n-was)*SPEED;was=n;requestAnimationFrame(beat)};requestAnimationFrame(beat)}
const until=(id,at,each)=>new Promise(ok=>{const f=()=>{if(id!==job)return;each?.();clock>=at?ok():requestAnimationFrame(f)};f()}),
 rest=(id,ms)=>until(id,clock+ms);
const paint=()=>{S.z=still.matches?0:performance.now()/1000;S.scan??=0;S.scanO??=0;$('scene').innerHTML=DRAW[Pr().scene](S,step(),V());backing();if(build<1)assemble()};
/* a photo stays one element underneath, so it never flickers; only the camera moves it */
let build=1,photoOn='';
function backing(){const PG=V().page||PAGE,p=Pr().scene==='eq'&&V().photo||'',u=$('under');if(p+PG!==photoOn){photoOn=p+PG;u.innerHTML=p?`<rect x="-900" y="-300" width="2400" height="1000" fill="var(--desk2)"/><g><rect x="${PG[0]+8}" y="${PG[1]+10}" width="${PG[2]}" height="${PG[3]}" opacity=".25"/><image href="${p}" x="${PG[0]}" y="${PG[1]}" width="${PG[2]}" height="${PG[3]}"/></g>`:''}if(p)u.lastChild.setAttribute('transform',DRAW.cam)}
/* the opening: pieces of the picture drop in one at a time, in the order they are drawn */
function assemble(){const k=[...$('scene').children].filter(e=>e.tagName!=='defs'),n=k.length;k.forEach((e,i)=>{const g=Math.max(0,Math.min(1,(build*(n+3)-i)/3));if(g<1){e.style.opacity=g*(+e.getAttribute('opacity')||1);if(i)e.style.translate=`0 ${-(1-g)*34}px`}})}
/* nothing on the stage ever sits completely still */
{let was=0;const idle=n=>{if(st.p>=0&&(st.on||Pr().scene==='eq')&&(plan||opening)&&!still.matches&&!document.hidden&&n-was>45){was=n;paint()}requestAnimationFrame(idle)};requestAnimationFrame(idle)}
function settle(){const s={...V().start};V().steps.slice(0,I()).forEach(q=>[...q.pre,...q.go].forEach(({d,fx,...to})=>Object.assign(s,to)));if(Pr().scene==='eq'){const p=V().steps[I()-1];Object.assign(s,{k:0,u:0,w:0,x1:0,x2:0,st:0,sq:0,ht:0,hs:0,fm:0,r:p&&p.to>p.from?1:0})}return s}
/* ---------- Pal ---------- */
const mood=m=>$('pal').dataset.mood=m;
const TIP=[.985,.17],put=(x,y,r=0,f=1)=>$('pal').style.transform=`translate(${q3(x)}px,${q3(y)}px) rotate(${q3(r)}deg) scaleX(${q3(f)})`;
function tail(x){const st=$('stage').getBoundingClientRect(),pg=$('page').getBoundingClientRect(),b=$('bub').getBoundingClientRect(),c=x+$('pal').offsetWidth/2+pg.left+3;$('tail').style.left=Math.max(b.left+22,Math.min(b.right-46,c-12))-st.left-3+'px'}
/* aim: an element on the page, or null for "whatever is moving in the picture" */
let aim=null,face1=1;
function look1(){const q=step(),p=plan;let hit=null,t=null;if(!p)return null;if(p.scan){const L=lineAt(V(),0,280,92,SIZE[V().skin]).filter(t=>!t.bar||V().photo&&INKS[V().photo]).map(edge).sort((a,b)=>a.x0-b.x0),e=L[Math.min(L.length-1,Math.floor(S.scan))],[tx,ty,z]=DRAW.at;return[(e.x0+e.x1)/2*z+tx,(e.y1+10)*z+ty]}
 for(const g of p.L){if(tp<p.go-450&&g.a>=p.go)break;if(hit&&g.a-250>tp)break;const k=Math.max(0,Math.min(1,(tp-g.a)/(g.b-g.a))),sc=Pr().scene;for(const key in g.to){const c=sc==='eq'?LOOK.eq(S,ease(k),q,V(),key,g.to):LOOK[sc][key]?.(S,ease(k));if(c&&g.to[key]!==0){hit=g;t=c}}}
 return t||[q.pal[0][0],q.pal[0][1]-30]}
function goal(){const pg=$('page').getBoundingClientRect(),e=$('pal'),w=e.offsetWidth,h=e.offsetHeight;let x,y,f=1,low=1e9;
 if(aim?.isConnected){const b=aim.getBoundingClientRect();f=aim.matches('.k')?1:-1;x=f>0?b.left+b.width*.5:b.right+3;y=f>0?b.bottom+2:b.top+b.height*.45}
 else{const t=look1(),m=$('scene').getScreenCTM();if(!t||!m)return null;x=m.a*t[0]+m.e;y=m.d*t[1]+m.f;f=t[2]||1;low=$('stage').getBoundingClientRect().bottom-pg.top-h-6;if(f>0&&x-w*TIP[0]<Math.max(pg.left,$('stage').getBoundingClientRect().left)+4)f=-1}
 x-=pg.left+3;y-=pg.top+3;return[Math.max(4,Math.min(pg.width-w-10,x-w*(f>0?TIP[0]:1-TIP[0]))),Math.min(low,y-h*TIP[1]),f]}
/* he glides after his goal all the time, so dragging, resizing and new steps all just work */
{let was=0,far=false;const fly=n=>{const dt=Math.min(50,n-was);was=n;if(st.on&&pos&&!document.hidden&&$('page').offsetWidth){const g=goal();if(g){const dx=g[0]-pos[0],dy=g[1]-pos[1],d=Math.hypot(dx,dy),k=still.matches?1:1-Math.exp(-dt*.0052*SPEED);if(d>130&&!far){far=true;fx('fly')}if(d<30)far=false;
  pos=[pos[0]+dx*k,pos[1]+(dy-Math.min(60,Math.abs(dx)*.22))*k];face1+=(g[2]-face1)*Math.min(1,k*1.8);if(still.matches)pos=[g[0],g[1]];put(...pos,still.matches?0:Math.max(-16,Math.min(16,dx*.07)),Math.abs(face1)<.08?.08:face1);if(!$('tail').hasAttribute('hidden'))tail(pos[0])}}requestAnimationFrame(fly)};requestAnimationFrame(fly)}
function confetti(){if(still.matches)return;const r=$('stage');for(let i=0;i<46;i++){const c=document.createElement('i');c.className='conf';c.style.cssText=`left:${50+(Math.random()-.5)*20}%;top:55%;background:${['#3478f0','#ea6a14','#cc3d7f','#15803d','#ffd23f'][i%5]}`;r.append(c);const x=(Math.random()-.5)*r.clientWidth*.9,u=-120-Math.random()*220;c.animate([{transform:'none'},{transform:`translate(${x*.6}px,${u}px) rotate(200deg)`,offset:.35,easing:'ease-in'},{transform:`translate(${x}px,${r.clientHeight}px) rotate(${500+Math.random()*400}deg)`}],{duration:1500+Math.random()*900,easing:'ease-out'}).onfinish=()=>c.remove()}}
/* ---------- page parts ---------- */
const rich=(e,t)=>{e.replaceChildren(...String(t).split(/\^\(([^)]*)\)/).map((x,i)=>{if(!(i%2))return x;const u=document.createElement('sup');u.textContent=x;return u}));return e};
const btn=(c,t,f)=>{const b=document.createElement('button');b.className=c;rich(b,t);b.onclick=f;return b};
/* Pal's words: inside a step, lines are only ever added */
const line=(c,t)=>rich(Object.assign(document.createElement('p'),{className:c}),t);
function speak(q){$('bub').replaceChildren(line('',q.say),...(st.mode==='try'?[line('q',q.q)]:[]));settleTail()}
const settleTail=()=>{if(pos)tail(pos[0])};
function past(done){const eq=Pr().scene==='eq';$('work').classList.toggle('eq',eq);if(!eq)return;$('past').hidden=opening;$('work').classList.toggle('side',!opening);const q=step(),top=st.end||done?q.to:q.from;$('past').querySelector('ol').replaceChildren(...V().lines.slice(0,top+1).map((l,i)=>{const e=document.createElement('li'),b=btn('','',()=>{fx('tap');jump(Math.max(0,V().steps.findIndex(s=>i>s.from&&i<=s.to)))});b.innerHTML=`<i>${i+1}</i>${lineSvg(l,V().skin)}`;b.setAttribute('aria-label','Line '+(i+1)+': '+l.replace(/#\w+/g,''));if(i===top)b.setAttribute('aria-current','true');e.append(b);return e}));const o=$('past');o.scrollTop=o.scrollHeight}
function text(m={}){$('level').textContent=st.v?`Simpler version ${st.v} of ${Pr().v.length-1}`:Pr().level;
 $('text').replaceChildren(...V().text.map(t=>{if(typeof t==='string')return t;if(!st.on)return t[0];const r=document.createElement('ruby'),s=document.createElement('span'),n=document.createElement('rt');s.className='k';rich(s,t[0]);n.textContent=m[t[1]]||'';r.append(s,n);if(t[1]in m)s.classList.add('lit');if(t[1]in m)requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add('on')));return r}))}
let shown={};
function track(done){past(done);const top=Math.max(st.far[st.v],I()),key=[st.p,st.v,st.mode].join(),old=shown.key===key?shown.top:top;shown={key,top};$('track').classList.toggle('many',V().steps.length>6);$('track').replaceChildren(...V().steps.map((q,i)=>{const l=document.createElement('li'),did=st.end||i<I()||(i===I()&&done);l.className=did?'did':i===I()?'now':'';const b=btn('','',()=>{fx('tap');jump(i)}),n=document.createElement('i'),t=document.createElement('span');n.textContent=i+1;rich(t,did?q.t:'');b.append(n,t);b.setAttribute('aria-label',`Step ${i+1}${did?': '+q.t:''}`);if(i===I()&&!st.end)b.setAttribute('aria-current','step');b.disabled=st.mode==='try'&&i>st.far[st.v];if(i>top)l.className='wait';else if(i>old){l.classList.add('come');fx('pop')}l.append(b);return l}))}
const hint=t=>{$('hint').hidden=!t;$('hint').dataset.t=t||'';$('hint').classList.remove('old');rich($('hint'),t||'')};
const parse=s=>{s=s.replace(/[−–]/g,'-').replace(/,/g,'').trim();const m=s.match(/^(-?\d*\.?\d+)\s*\/\s*(\d*\.?\d+)/);if(m)return m[1]/m[2];const n=s.match(/^-?\d*\.?\d+/);return n?+n[0]:NaN};
const row=(...k)=>{const r=document.createElement('div');r.className='row';r.append(...k);return r};
const nav=d=>{fx('tap');d>0?next():jump(st.end?I():I()-1);$('ask').querySelector('.go')?.focus({preventScroll:true})};
const backBtn=()=>{const b=btn('sec','Back',()=>nav(-1));b.disabled=!I()&&!st.end;return b},
 nextBtn=(c='go')=>btn(c+' next'+(st.mode==='watch'&&!st.won&&st.far[st.v]<=I()?' lock':''),I()+1<V().steps.length?'Next':'See the answer',()=>nav(1));
function deck(kind){const a=$('ask'),q=step();a.replaceChildren();
 if(kind==='end'){const main=st.v?btn('go','Try the harder one',()=>level(-1)):st.mode==='watch'?btn('go','Now you try',()=>setMode('try')):st.p>=MINE-1?btn('go','New problem',home):btn('go','Next problem',()=>open(st.p+1));a.append(row(backBtn(),btn('sec','Start over',()=>setMode(st.mode)),main))}
 else if(kind==='next'||st.mode==='watch')a.append(row(backBtn(),nextBtn()));
 else{if(q.opts)a.append(row(...q.opts.map((o,i)=>btn('opt',o,()=>i===q.a?right():wrong(i)))));
  else{const f=document.createElement('form');f.className='row';f.innerHTML='<input id="ans" autocomplete="off" aria-label="Your answer"><button class="go">Check</button>';f.onsubmit=e=>{e.preventDefault();const n=parse($('ans').value);[q.a,...(q.alt||[])].some(x=>Math.abs(x-n)<.006)?right():wrong(n)};a.append(f);if(matchMedia('(hover:hover)').matches)$('ans').focus({preventScroll:true})}
  if(st.far[st.v]){const g=row(backBtn());if(I()<st.far[st.v])g.append(nextBtn('sec'));a.append(g)}}
 $('help').hidden=$('scrub').hidden=kind==='end';$('confused').hidden=false;$('simpler').hidden=st.v>=Pr().v.length-1;$('simpler').textContent=st.v?'Even simpler':'Make it simpler';$('harder').hidden=!st.v;
 document.querySelectorAll('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===st.mode))}
/* ---------- running a step: one timeline that can be played or dragged ---------- */
const ease=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2;
let plan=null,tp=0,opening=false,acted=0;
function timeline(){const q=step(),base=settle(),L=[];let t=0;const add=({d=800,fx,...to})=>{L.push({a:t,b:t+d,fx,to});t+=d+200};
 if(base.r)add({r:0,d:800,fx:'whoosh'});t+=200;q.pre.forEach(add);const mid=t;t+=450;const go=t;q.go.forEach(add);return{base,L,mid,go,end:Math.max(t,go+500)}}
function stateAt(t){const s={...plan.base};for(const g of plan.L){if(t<=g.a)break;const e=ease(Math.min(1,(t-g.a)/(g.b-g.a)));for(const k in g.to)s[k]=s[k]+(g.to[k]-s[k])*e}return s}
const limit=()=>st.mode==='try'&&!st.won?plan.mid:plan.end;
function seek(t){const was=tp;tp=t;S=stateAt(t);paint();const p=t/limit()*1000||0;$('slide').value=p;$('slide').style.setProperty('--p',p/10+'%');aim=null;acted=performance.now()}
async function roll(id,to,rate=1){if(still.matches){seek(to);return rest(id,400)}let c=clock;await new Promise(ok=>{const f=()=>{if(id!==job)return;const n=Math.min(to,tp+(clock-c)*rate);c=clock;for(const g of plan.L)if(g.fx&&g.a>=tp&&g.a<n)fx(g.fx);seek(n);n>=to?ok():requestAnimationFrame(f)};f()})}
async function run(open){whyOff();pos??=[40,200];if(opening){opening=false;build=1;$('mode').classList.remove('wait');look()}const id=++job,q=step();plan=timeline();tp=0;Object.assign(st,{won:false,tries:0,end:false});seek(0);mood('talk');
 if(!open){hint();speak(q);track();deck(st.mode==='try'?'ask':'');text(q.marks);aim=$('text').querySelector('.k.lit');await rest(id,aim?1300:500);aim=null}
 await roll(id,plan.mid);if(st.mode==='watch'){await roll(id,plan.end);finish()}}
/* everything a finished step leaves behind */
function finish(){acted=performance.now();if(st.won&&st.mode==='watch')return;st.far[st.v]=Math.max(st.far[st.v],I()+1);track(true);if(st.mode==='watch'){st.won=true;fx('yes');const b=$('ask').querySelector('.lock');if(b){b.classList.remove('lock');b.classList.add('come')}}else if(!$('ask').querySelector('.nav')){mood('talk');const n=nextBtn(),r=row(backBtn(),n);r.classList.add('nav');$('ask').append(r);n.focus({preventScroll:true})}}
async function right(){whyOff();const id=++job,q=step(),a=$('ask');st.won=true;$('hint').classList.add('old');if(!q.no||!Object.values(q.no).includes($('hint').dataset.t))hint();fx('yes');mood('yay');$('confused').hidden=true;
 a.querySelectorAll('.opt').forEach((b,i)=>{b.disabled=true;b.classList.toggle('ok',i===q.a)});const n=$('ans');if(n){n.readOnly=true;n.classList.add('ok');n.form.querySelector('.go').hidden=true}[...a.children].slice(1).forEach(e=>e.remove());
 seek(plan.mid);await rest(id,350);await roll(id,plan.end);finish()}
$('slide').oninput=e=>{job++;seek(e.target.value/1000*limit());if(tp>=limit()-1&&(st.mode==='watch'||st.won)||st.mode==='try'&&st.won)finish()};
$('slide').onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();e.target.value=+e.target.value+d*40;e.target.oninput(e)}};
$('replay').onclick=async()=>{const id=++job;fx('tap');seek(0);await roll(id,limit());if(st.won||st.mode==='watch')finish()};
/* ---------- the slow opening ---------- */
async function unfold(id,e,ms=900){e.hidden=false;if(!still.matches){const h=e.offsetHeight;e.animate([{height:'0px',minHeight:'0px',paddingBlock:'0px',opacity:0,overflow:'clip'},{height:h+'px',opacity:1,overflow:'clip'}],{duration:ms/SPEED,easing:'cubic-bezier(.22,1,.36,1)'})}await rest(id,ms+150);const r=$('page').getBoundingClientRect();if(r.bottom>innerHeight&&Math.abs(r.top-8)>4)scrollTo({top:scrollY+r.top-8,behavior:still.matches?'auto':'smooth'})}
const sweep=(id,ms,each)=>{const a=clock;return until(id,a+ms,()=>each(Math.min(1,(clock-a)/ms)))};
async function words(id,p){const w=[];const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(x=>{if(!x.trim())return f.append(x);const e=document.createElement('span');e.className='wd';e.textContent=x;w.push(e);f.append(e)});c.replaceWith(f)}else walk(c)});walk(p);return async()=>{for(const e of w){e.classList.add('in');fx('tick');await rest(id,420)}}}
async function intro(){const id=++job,q=step(),eq=Pr().scene==='eq';opening=true;st.on=true;st.won=false;aim=null;const p=$('pal').getBoundingClientRect();for(const e of['bar','cap','tail','deck'])$(e).hidden=true;if(!eq)$('work').hidden=true;look();const g=$('page').getBoundingClientRect();plan=null;pos=[p.left-g.left-3,Math.min(p.top-g.top-3,g.height-p.height-12)];face1=1;put(...pos);
 plan=null;const pl=timeline();S={...pl.base};tp=0;if(eq)S.cam=0;else build=0;paint();text();fx('pop');mood('yay');await rest(id,1100);mood('talk');
 if(!eq){await unfold(id,$('work'),1100);const n=$('scene').children.length;let last=0;await sweep(id,still.matches?1:Math.min(8000,2600+n*90),k=>{build=k;const i=Math.floor(k*14);if(i!==last){last=i;fx('tick')}paint()});build=1;paint();await rest(id,300);plan=pl;await rest(id,1200)}
 else{await rest(id,600);fx('whoosh');await sweep(id,still.matches?1:3400,k=>{S.cam=ease(k);paint()});S.cam=1;await rest(id,300);
  const n=parseCount(V());S.scanO=1;let last=-1;plan={...pl,L:[],scan:1};await sweep(id,n*430,k=>{S.scan=k*n;const i=Math.floor(S.scan);if(i!==last&&i<n){last=i;fx('find')}paint()});await rest(id,900);await sweep(id,600,k=>{S.scanO=1-k;paint()});S.scan=0;plan=pl}
 track();$('mode').classList.add('wait');const li=[...$('track').children].filter(e=>!e.classList.contains('wait'));li.forEach(e=>e.classList.add('wait'));deck(st.mode==='try'?'ask':'');await unfold(id,$('bar'));$('mode').classList.remove('wait');fx('pop');await rest(id,500);
 for(const e of li){aim=e.querySelector('i');await rest(id,900);e.classList.remove('wait');e.classList.add('come');fx('pop')}await rest(id,700);aim=null;
 if(eq){$('past').hidden=false;$('work').classList.add('side');fx('whoosh');await rest(id,1300)}
 speak(q);const type=await words(id,$('bub'));$('tail').hidden=false;await unfold(id,$('cap'),700);settleTail();await type();await rest(id,700);
 text(q.marks);fx('pop');aim=$('text').querySelector('.k.lit');await rest(id,1600);aim=null;opening=false;await unfold(id,$('deck'),700);run(true)}
const parseCount=v=>lineAt(v,0,280,92,SIZE[v.skin]).filter(t=>!t.bar||v.photo&&INKS[v.photo]).length;
function wrong(k){const q=step();st.tries++;fx('no');mood('think');const near=q.opts?q.no[k]:Object.entries(q.no).find(([n])=>Math.abs(n-k)<.011)?.[1];hint(near||(isNaN(k)?'Type a number, like 12 or 3/4.':'Not quite. Look again!'));if(st.tries===3)$('ask').append(row(btn('lite','Show me',()=>right())));setTimeout(()=>{if(!st.won)mood('talk')},1400)}
function next(){if(I()+1<V().steps.length){st.at[st.v]++;st.far[st.v]=Math.max(st.far[st.v],I());run()}else finale()}
async function finale(){whyOff();++job;st.at[st.v]=V().steps.length-1;plan=timeline();st.won=true;seek(plan.end);st.end=true;hint();text(step().marks);track(true);deck('end');$('bub').replaceChildren(line('q',V().ans));settleTail();mood('yay');fx('win');confetti()}
function jump(i){st.at[st.v]=i;run()}
function setMode(m){fx('tap');st.mode=m;st.at[st.v]=st.far[st.v]=0;run()}
function level(d){fx('whoosh');st.v+=d;look();if(d>0||st.at[st.v]>=V().steps.length)st.at[st.v]=st.far[st.v]=0;run()}
const tabs=()=>document.querySelectorAll('#pick .tab').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===(st.p===MINE?-1:st.p)));
function look(){tabs();const eq=Pr().scene==='eq';$('page').classList.toggle('eqp',eq);$('page').classList.toggle('idle',!st.on);$('work').classList.toggle('eq',eq);if(!opening){for(const e of['bar','cap','tail','deck'])$(e).hidden=!st.on;$('work').hidden=false;if(!st.on){$('past').hidden=true;$('work').classList.remove('side')}}$('page').classList.toggle('top',!st.v);$('live').hidden=!st.on&&!eq;$('start').hidden=st.on;$('scene').setAttribute('aria-label',Pr().alt);$('snd').textContent=st.muted?'Sound off':'Sound on';$('snd').setAttribute('aria-pressed',!st.muted)}
function open(i){job++;opening=false;build=1;Object.assign(st,{p:i,v:0,at:[0,0,0],far:[0,0,0],on:false,mode:'watch',end:false});pos=aim=null;$('pal').style.transform='';mood('talk');look();text();rest0();$('page').hidden=false;$('add').hidden=true;rest0();scrollTo({top:0})}
/* an equation problem rests as the whole homework page */
function rest0(){if(Pr().scene!=='eq')return;plan=timeline();S=stateAt(0);S.cam=0;paint()}
$('start').onclick=intro;
/* a picture of why this step works; the answer itself stays hidden while it is still being asked for */
let whyJob=0;const whyOff=()=>{whyJob++;$('why').hidden=true;$('confused').textContent='I’m confused';$('confused').setAttribute('aria-expanded',false)};
async function whyPlay(){const me=++whyJob,[kind,d,say]=step().w,hide=st.mode==='try'&&!st.won,A=t=>String(t).replace(/~([^\s=]+(?:\s*√\S+)?)/g,(m,x)=>hide?'?':x),svg=$('why').querySelector('svg'),draw=g=>svg.innerHTML=WHY[kind](d,g,A);$('why').querySelector('p').textContent=say;svg.setAttribute('aria-label',say);if(still.matches)return draw(1);const t0=clock,ms=4600;let was=-1;await new Promise(ok=>{const f=()=>{if(me!==whyJob)return;const g=Math.min(1,(clock-t0)/ms),b=Math.floor(g*4);if(b!==was&&b<4){was=b;fx('pop')}draw(g);g<1?requestAnimationFrame(f):ok()};f()})}
$('why').onclick=()=>{fx('tap');whyPlay()};
/* the step waits while the picture is open, and carries on afterwards */
$('confused').onclick=async()=>{fx('tap');const id=++job;if(!$('why').hidden){whyOff();mood('talk');aim=null;await roll(id,limit());if(st.won||st.mode==='watch')finish();return}mood('think');$('why').hidden=false;$('confused').textContent='Got it';$('confused').setAttribute('aria-expanded',true);aim=$('why').querySelector('svg');$('why').scrollIntoView({block:'nearest',behavior:still.matches?'auto':'smooth'});await whyPlay();if(id===job)mood('talk')};
$('simpler').onclick=()=>level(1);$('harder').onclick=()=>level(-1);
document.querySelectorAll('#mode button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
addEventListener('keydown',e=>{if(!st.on||opening||e.target.tagName==='INPUT'||e.altKey||e.ctrlKey||e.metaKey)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const b=[...$('ask').querySelectorAll('button')].find(b=>d>0?b.matches('.next:not(.lock)'):b.textContent==='Back');if(b&&!b.disabled){e.preventDefault();b.click()}});
/* Next waits a few seconds, then shakes, and Pal flies over to it */
addEventListener('pointerdown',()=>acted=performance.now());addEventListener('keydown',()=>acted=performance.now());
setInterval(()=>{const b=$('ask').querySelector('.next:not(.lock)');if(!b||!st.on||opening||st.end||document.hidden||performance.now()-acted<4000)return;acted=performance.now();aim=b;b.classList.remove('come','shake');void b.offsetWidth;b.classList.add('shake');fx('tick')},250);
$('snd').onclick=()=>{st.muted=!st.muted;look();fx('pop')};
PROBLEMS.forEach((p,i)=>{const b=btn('tab',p.name,()=>{fx('tap');open(i)});b.dataset.i=i;$('samples').append(b)});$('mine').onclick=()=>{fx('tap');home()};$('greet').innerHTML=$('pal').innerHTML;
/*PHOTO*/
for(const v of PROBLEMS.flatMap(p=>p.v))if(v.photo){const im=new Image();im.onload=()=>{const go=()=>{try{INKS[v.photo]=findInk(im,v)}catch{INKS[v.photo]=null}};document.fonts.load('700 100px Caveat','3x²+4=8').catch(()=>{}).then(()=>{sizes={};go()})};im.src=v.photo}
const boot=d=>{if(d&&PROBLEMS[d.p]?.v[d.v]?.steps[d.at?.[d.v]]){Object.assign(st,d);$('page').hidden=false;$('add').hidden=true;return look(),text(),st.on?run():rest0()}home()};
document.fonts?.ready.then(()=>{sizes={};if(st.on&&!opening)past(st.won||st.end)});
window.claude?.hot?.snapshot(()=>st);window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
