// Checks lesson data against independent arithmetic, that every line of algebra is true, and that every picture draws.
const fs=require('fs');const src=['shapes','equation','data','solver','why','draw','app'].map(f=>fs.readFileSync(__dirname+'/../src/'+f+'.js','utf8')).join('\n').replace(/if\(typeof document!=='undefined'\)\{[\s\S]*$/,'')+'\n'+fs.readFileSync(__dirname+'/../src/ink.js','utf8');eval(src);
const y=x=>Math.sqrt(100-x*x);
const want=[[[3-1,1,8/4,8-2,3*4,1],[12-12/3,8-8/4],[12-4-2]],[[8+7,30/(8+7),8*30/15],[30/15],[8*2]],[[y(6),0,2*6*1,0,12/(2*y(6))],[y(6),y(6)-y(7)],[y(6)]],[[1,20*5/100,10*5/100,1,20*Math.exp(-1)],[20-20/20,19-19/20],[20/2,20/4]],[[1,0,1,0,0,0,1,3/Math.exp(0),1],[1,0,3-0,0],[0]],[[1,32-5,27/3,1],[32-5,27/3],[9-5]]];
let bad=0,n=0,words=0,nl=0;const B=(...a)=>{bad++;console.log(...a)};
/* turn a line of work into numbers and test both sides */
function side(items,e){let sum=0,sign=1,prod=null;const flush=()=>{if(prod!==null)sum+=sign*prod;prod=null};
 for(let i=0;i<items.length;i++){const t=items[i];let v;
  if(t.n)v=side(t.n,e)/side(t.d,e);else if(t.s==='+'||t.s==='−'){flush();sign=t.s==='+'?1:-1;continue}else if(t.s==='·'||t.s==='∫'||t.s==='±')continue;
  else if(t.s==='√'){v=Math.sqrt(side([items[++i]],e))}
  else if(t.s==='ln'){v=Math.log(Math.abs(e.y));i+=3}else if(t.s==='|')continue;else v=t.s in e?e[t.s]:+t.s;
  if(items[i+1]?.u){v=v**side(items[++i].u,e)}if(Number.isNaN(v))throw'token '+t.s;prod=(prod??1)*v}flush();return sum}
const holds=(line,e)=>{const p=parseLine(line),k=p.findIndex(t=>t.s==='='),a=side(p.slice(0,k),e),b=side(p.slice(k+1),e);return Math.abs(a-b)<1e-6};
PROBLEMS[4].v.concat(PROBLEMS[5].v).forEach((v,j)=>v.lines.forEach((l,i)=>{nl++;for(const x of j<3?[-.9,.3,.8]:[1]){let e;
  if(j===0){const at0=/^3#d1/.test(l),X=at0?0:x,Y=3*Math.exp(X*X);e={x:X,y:Y,dx:1e-3,dy:2*X*Y*1e-3,e:Math.E,C:Math.log(3),A:3}}
  else if(j<3){const X=/^3#dy/.test(l)?0:x;if(/^(∫|dy)/.test(l)||/dx/.test(l)){e={x,y:x*x+3,dx:1e-3,dy:2*x*1e-3}}else e={x:X,y:X*X+3,C:3}}
  else e={x:[3,9,4][j-3]};
  if(!holds(l,e))B('LINE',j,i,l);if(j===3&&!/±/.test(l)&&!holds(l,{x:-3}))B('LINE -3',i,l)}}));
{const S=t=>20*Math.exp(-t/20),h=1e-5;for(const t of[0,5,20])if(Math.abs((S(t+h)-S(t-h))/(2*h)+S(t)/20)>1e-6)throw'ode';if(Math.abs(20*Math.log(2)-13.863)>.001)throw'half-life'}
if(Math.abs((1-1/3)*(1-1/4)-1/2)>1e-9||PROBLEMS[0].v[0].steps[5].opts[1]!=='1/2')throw'half';
console.log('ladder speed measured from the geometry:',((y(6)-y(6.0001))/.0001).toFixed(4));
PROBLEMS.forEach((p,i)=>p.v.forEach((v,j)=>{const ids=v.text.filter(Array.isArray).map(t=>t[1]);let s={...v.start};if(v.steps.length!==want[i][j].length)B('count',i,j);let end=0;
 v.steps.forEach((q,k)=>{n++;words+=q.say.split(' ').length;const w=want[i][j][k];if(Math.abs(q.a-w)>.006)B('ANSWER',p.name,j,k,q.a,w);if(q.say.split(' ').filter(w=>w!=='−').length>4)B('wordy',q.say);
  for(const m in q.marks)if(!ids.includes(m))B('mark',p.name,j,k,m);
  for(const w in q.no)if(!q.opts&&Math.abs(w-q.a)<.02||q.opts&&(+w===q.a||!q.opts[w]))B('no',p.name,j,k,w);
  if(v.lines){if(q.from!==end||!v.lines[q.to])B('range',i,j,k);end=q.to;const inn=l=>{const o=[];const walk=a=>a.forEach(t=>t.s?o.push(t.i):t.u?walk(t.u):(walk(t.n),walk(t.d)));walk(parseLine(v.lines[l]));if(new Set(o).size!==o.length)B('dup',i,j,l,o.join());return o};
   for(const m of q.ann){for(const e of[...m.ids,...(m.to?[m.to]:[])])if(!inn(m.l).includes(e))B('ann',i,j,k,m.l,e);for(const e of m.down||[])if(!inn(m.l+1).includes(e))B('down',i,j,k,e);if(m.by!=='k'&&![...q.pre,...q.go].some(g=>m.by in g))B('never shown',i,j,k,m.type,m.by);if(m.l<q.from||m.l>q.to)B('line range',i,j,k)}
   const K=Math.max(0,...[...q.pre,...q.go].map(g=>g.k||0));if(K!==q.to-q.from)B('k',i,j,k,K);s={...s,k:0,u:0,w:0,x1:0,x2:0,st:0,sq:0}}
  if(!v.lines)for(const g of[...q.pre,...q.go])for(const f in g)if(!['d','fx','hide','tq'].includes(f)&&g[f]!==0){const L=LOOK[p.scene][f];if(!L)B('pal has nowhere to look',p.name,f);else for(const e of[0,.5,1]){const t=L({...s,...g},e);if(!t.slice(0,2).every(Number.isFinite))B('look',f,t)}}
  if(!q.t||q.pal.length!==2)B('missing',p.name,j,k);
  for(const g of[...q.pre,...q.go]){const{d,fx,...to}=g;for(const f in to)if(!(f in s))B('state',f);for(const e of[.3,1]){const m={...s,scan:0,scanO:0};for(const f in to)m[f]=s[f]+(to[f]-s[f])*e;const h=DRAW[p.scene](m,q,v),x=h.match(/NaN|undefined/);if(x)B('draw',p.name,j,k,h.slice(x.index-60,x.index+20))}Object.assign(s,to)}});if(v.lines&&end!==v.lines.length-1)B('unfinished',i,j)}));
console.log(n+' steps, '+nl+' lines of algebra, '+bad+' problems, '+(words/n).toFixed(1)+' words per step');
