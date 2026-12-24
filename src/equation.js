/* ---------- equation layout: text -> symbols with places ---------- */
const lineCache={};
function parseLine(str){if(lineCache[str])return lineCache[str];const w=str.split(' '),seen={};let i=0;const id=t=>{seen[t]=(seen[t]||0)+1;return seen[t]>1?t+seen[t]:t};
 const seq=stop=>{const o=[];while(i<w.length&&w[i]!==stop){const t=w[i++];if(t==='{'){const n=seq('/');i++;const d=seq('}');i++;o.push({n,d,i:'bar:'+d.at(-1).i})}else if(t==='^('){const u=seq(')');i++;o.push({u})}else{const[a,k]=t.split('#');o.push({s:a,i:k||id(a)})}}return o};return lineCache[str]=seq()}
const pen2=typeof document!=='undefined'?document.createElement('canvas').getContext('2d',{willReadFrequently:true}):null,INK='#1c2a5c';let sizes={};
const upright=(s,k)=>k==='hand'||!/^(d?[a-zA-Z])$/.test(s),fam=k=>k==='hand'?'Caveat,"Segoe Print","Bradley Hand",cursive':'"STIX Two Text","Cambria Math",Cambria,"Times New Roman",serif';
/* width, height above and below the baseline, for one symbol at size 1 */
const met=(s,k)=>sizes[k+s]??=pen2?(()=>{pen2.font=`${upright(s,k)?'':'italic '}${k==='hand'?700:500} 100px ${fam(k)}`;const m=pen2.measureText(s);return{w:m.width/100,a:m.actualBoundingBoxAscent/100,d:m.actualBoundingBoxDescent/100}})():{w:s.length*.5,a:.64,d:.02};
const tint=(s,i,k)=>k==='hand'?INK:/y$/.test(s)||/^d\d?$/.test(i)&&/^\d/.test(s)&&i[0]==='d'||i==='new'||i==='dy'?'var(--ey)':/x$/.test(s)||i==='x'||i==='p'?'var(--ex)':/^[CA]$/.test(s)?'var(--ec)':'var(--ink)';
function lay(items,z,k,X0=0,Y=0,out=[]){let x=X0;for(const t of items){
  if(t.n){const a=[],b=[],wa=lay(t.n,z*.84,k,0,0,a),wb=lay(t.d,z*.84,k,0,0,b),w=Math.max(wa,wb)+z*.24;for(const e of a)out.push({...e,x:e.x+x+(w-wa)/2,y:e.y+Y-z*.5});for(const e of b)out.push({...e,x:e.x+x+(w-wb)/2,y:e.y+Y+z*.52});out.push({bar:1,i:t.i,x:x+w/2,y:Y-z*.27,w,z:0,h:0});x+=w+z*.14}
  else if(t.u)x+=lay(t.u,z*.64,k,x+z*.02,Y-z*.44,out)+z*.06;
  else{const op=/^([=+−×·]|or)$/.test(t.s),big=t.s==='∫',zz=big?z*1.5:z,m=met(t.s,k),w=m.w*zz,pad=op?z*(t.s==='·'?.14:.3):0,dd=/^d[xy]$/.test(t.s);x+=pad+(dd&&x>X0?z*.13:0);out.push({s:t.s,i:t.i,x:x+w/2,y:Y+(big?z*.16:0),w,z:zz,h:(m.a+m.d)*zz,m});x+=w+pad+(t.s==='ln'||big?z*.1:dd?z*.08:z*.03)}}
 return x-X0}
const place=(str,cx,y,z,k)=>{const o=[],w=lay(parseLine(str),z,k,0,0,o);return o.map(t=>({...t,x:t.x+cx-w/2,y:t.y+y}))};
const edge=t=>t.bx||(t.bar?{x0:t.x-t.w/2,x1:t.x+t.w/2,y0:t.y-3,y1:t.y+3}:{x0:t.x-t.w/2,x1:t.x+t.w/2,y0:t.y-t.m.a*t.z,y1:t.y+t.m.d*t.z});
/* ink = a cut-out of the real handwriting; it is used whenever a symbol came from the photo */
const sym=(t,k,o=1,ink)=>{if(o<.02)return'';if(ink){const h=t.h,w=h*ink.w/ink.h,cy=t.y-(t.m.a-t.m.d)/2*t.z;return`<image href="${ink.url}" x="${q3(t.x-w/2)}" y="${q3(cy-h/2)}" width="${q3(w)}" height="${q3(h)}" opacity="${q3(o)}" preserveAspectRatio="none"/>`}
 const hand=k==='hand',r=hand?((t.i.charCodeAt(0)*7+t.s.charCodeAt(0)*3)%7)-3:0;return`<text class="${hand?'pen':'math'}" x="${q3(t.x)}" y="${q3(t.y)}" text-anchor="middle" opacity="${q3(o)}" ${r?`transform="rotate(${r} ${q3(t.x)} ${q3(t.y)})"`:''} style="font-size:${q3(t.z)}px;fill:${tint(t.s,t.i,k)};${upright(t.s,k)?'':'font-style:italic'}">${t.s}</text>`};
const SIZE={type:46,hand:60};
const lineSvg=(str,k)=>{const z=k==='hand'?29:25,o=[],w=lay(parseLine(str),z,k,0,0,o),E=o.map(edge),y0=Math.min(-z*.9,...E.map(e=>e.y0))-4,h=Math.max(z*.35,...E.map(e=>e.y1))+4-y0;/* as tall as what is in it, so powers and deep fractions are never cut off */return`<svg width="${q3(w+8)}" height="${q3(h)}" viewBox="-4 ${q3(y0)} ${q3(w+8)} ${q3(h)}" aria-hidden="true">${o.map(t=>t.bar?L(t.x-t.w/2,t.y,t.x+t.w/2,t.y,'var(--ink)',2):sym(t,k).replace(INK,'var(--ink)')).join('')}</svg>`};
