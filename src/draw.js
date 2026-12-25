const DRAW={
 brownie(s){const z=s.z||0;let o='<defs><pattern id="ck" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="var(--cloth)"/><rect width="28" height="28" fill="var(--cloth2)"/><rect x="28" y="28" width="28" height="28" fill="var(--cloth2)"/></pattern></defs>'+X(-900,-200,2400,800,'url(#ck)');
  const px=160,py=74,cw=80,rh=58,plate=(x)=>`<ellipse cx="${x}" cy="246" rx="62" ry="62" fill="#fff" ${OUT}/><ellipse cx="${x}" cy="246" rx="45" ry="45" fill="none" stroke="#c8d2ea" stroke-width="3"/>`;
  o+=plate(56)+plate(504)+X(px-20,py-15,280,266,'var(--tray)',22,1,OUT)+X(px-7,py-5,254,246,'var(--trayin)',10);
  o+=face(56,112,{shirt:'var(--orange)',skin:'#b97a4d',back:'<circle cx="-24" cy="-22" r="13" fill="#2b1a14"/><circle cx="24" cy="-22" r="13" fill="#2b1a14"/>',hair:'<path d="M-29-1Q-28-31 0-31 28-31 29-1 14-14 0-15-14-14-29-1Z" fill="#2b1a14"/>',chew:s.m,z:s.z})+face(504,112,{shirt:'var(--blue)',skin:'#b97a4d',hair:'<path d="M-29-3Q-30-33 0-32L6-41 10-31Q30-26 29-3 20-17 0-16-20-17-29-3Z" fill="#2b1a14"/>',chew:s.b,z:s.z});
  if(s.g>.02)for(let c=0;c<3;c++)for(let r=0;r<4;r++)o+=G(s.g,`<rect x="${px+c*cw+5}" y="${py+r*rh+5}" width="${cw-10}" height="${rh-10}" rx="6" fill="none" stroke="var(--soft)" stroke-width="2.500" stroke-dasharray="6 6"/>`);
  let top='',num='',i=0;
  for(let r=0;r<4;r++)for(let c=0;c<3;c++){const own=c===0,e=own?s.m:r===0?s.b:0,cut=own?s.r:s.r,ix=2.5*s.c,iy=2.5*cut;
   let x=px+c*cw,y=py+r*rh,k=1;const hx=c===1&&r===1?[0,2]:c===2&&r===1?[0,3]:null;
   if(hx&&s.h>0){x=mix(x,px+hx[0]*cw,s.h);y=mix(y,py+hx[1]*rh,s.h)-Math.sin(s.h*Math.PI)*24}
   if(e>0){k=mix(1,own?.4:.56,e);const tx=own?56-16:c===1?504-46:504+1,ty=own?246-46+r*23.2:246-16;x=mix(x,tx,e);y=mix(y,ty,e)-Math.sin(e*Math.PI)*46}
   const w=cw-ix*2,h=rh-iy*2,rx=7*Math.min(s.c,cut),fill=cut>.1?0:.7;
   const p=`<g transform="translate(${q3(x+ix*k)} ${q3(y+iy*k)}) scale(${q3(k)})">${X(0,6*Math.min(1,r===3?1:cut),w,h,'#4a230f',rx)}${X(0,0,w+(s.c>.1?0:.7),h-5*(r===3?1:cut)+fill,'#8b4a24',rx)}<path d="M7 ${rx>3||r===0?6:-1}H${q3(w-9)}" stroke="#b9744a" stroke-width="${rx>3||r===0?4:0}" stroke-linecap="round"/><path d="M14 24l12-6 10 8 14-9M34 42l10-6 12 4" fill="none" stroke="#6b3517" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="33" r="4.500" fill="#3d1c0b"/><circle cx="20" cy="39" r="4" fill="#3d1c0b"/></g>`;
   if(e>0)top+=p;else o+=p;
   const cx=x+cw/2,cy=y+rh/2+8,gx=px+c*cw+cw/2,gy=py+r*rh+rh/2+8;
   if(e<.5&&s.n>.02)num+=T(cx,cy,++i,Math.max(0,Math.min(1,s.n*9-i+1)),'#fff',28);
   if(s.w>.02){const j=r*3+c+1;num+=T(e>.5?gx:cx,e>.5?gy:cy,j,Math.max(0,Math.min(1,s.w*13-j+1)),e>.5?'var(--ink)':'#fff',28)}}
  if(z)for(let i=0;i<5;i++){const f=(z*.22+i*.2)%1,x=205+(i*67)%150+Math.sin(z*1.5+i)*7,y=290-f*230;if((x>240||s.m<.5)&&s.hl<.5)o+=`<path d="M${q3(x)} ${q3(y)}q9-10 0-20t0-20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${q3(Math.sin(f*Math.PI)*.4)}"/>`}
  o+=num+top;const ring=(x,y,w,h,k)=>k<.02?'':`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="none" stroke="#fff" stroke-width="10" opacity="${k}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="none" stroke="var(--go)" stroke-width="${q3(6+Math.sin(z*5)*1.6)}" stroke-dasharray="16 9" stroke-dashoffset="${q3(-z*26)}" stroke-linecap="round" opacity="${k}"/>`;
  if(s.ks>.02)o+=T(280,204,1,s.ks,'#fff',62)+T(360,204,2,s.ks,'#fff',62);
  o+=ring(px+cw,py,cw*2,rh*4,s.foc)+ring(px+cw,py,cw*2,rh,s.rf)+ring(px,py+rh*2,cw*3,rh*2,s.hl);
  if(s.hl>.02)o+=G(s.hl,`<text x="280" y="268" text-anchor="middle" style="fill:#fff;font-size:70px;stroke:#4a230f;stroke-width:10;paint-order:stroke;stroke-linejoin:round">1/2</text>`);
  return o},
 bikes(s){const z=s.z||0,P=m=>60+m*14.6667,a=s.va*s.t,b=30-s.vb*s.t,ry=208;
  const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${X(-5,-20,10,22,'#8a5a34')}<g transform="rotate(${q3(Math.sin(z*1.4+x)*3)})"><circle cy="-44" r="26" fill="#3fa35a" ${OUT}/><circle cx="-8" cy="-50" r="8" fill="#6cc781"/></g></g>`,
   house=(x,c)=>`<g transform="translate(${x} 190)">${X(-31,-44,62,46,'#fff6e2',3,1,OUT)}<path d="M-40-42 0-76 40-42Z" fill="${c}" ${OUT} stroke-linejoin="round"/>${X(-8,-24,16,26,c,3,1,'stroke="var(--line)" stroke-width="3"')}${X(13,-32,12,12,'#9ad8ff',2,1,'stroke="var(--line)" stroke-width="2.500"')}</g>`,
   rider=(x,f,c,dist,o,hair)=>{const w=dist*2.6,ft=(k)=>[Math.cos(w+k)*7,-14+Math.sin(w+k)*7],[f1,g1]=ft(0),[f2,g2]=ft(Math.PI),wh=cx=>`<g transform="translate(${cx} -14) rotate(${q3(w*57)})"><circle r="13" fill="#fff" fill-opacity=".35" stroke="#1d2340" stroke-width="4"/><path d="M-12 0H12M0-12V12" stroke="#1d2340" stroke-width="1.500"/></g>`;
    return G(o,`<g transform="translate(${q3(x)} ${q3(ry+8-Math.abs(Math.sin(w))*1.2-Math.abs(Math.sin(z*2.4+x*.01))*1.8)}) scale(${f} 1)">${wh(-21)}${wh(21)}<path d="M-21-14-8-36H14L0-14ZM14-36 21-14M12-44h8" fill="none" stroke="${c}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9-40 5-28 ${q3(f2)} ${q3(g2)}" fill="none" stroke="#141a33" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><path d="M-9-40Q-9-62 3-66L18-46" fill="none" stroke="#1d2340" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9-40Q-9-62 3-66L18-46" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9-40 7-29 ${q3(f1)} ${q3(g1)}" fill="none" stroke="#1d2340" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${hair}<circle cx="7" cy="-80" r="13.500" fill="#c98a5b" ${OUT}/><path d="M-8-82Q-6-98 8-98 22-97 22-83Z" fill="${c}" ${OUT}/><circle cx="13" cy="-77" r="2.600" fill="#1d2340"/><path d="M11-71q4 2 7-1" fill="none" stroke="#1d2340" stroke-width="2.500" stroke-linecap="round"/></g>`)};
  let o=X(-900,-200,2400,800,'var(--sky)')+`<g transform="rotate(${q3(z*14)} 478 46)" stroke="var(--sun)" stroke-width="6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M478 12v-9" transform="rotate(${a} 478 46)"/>`).join('')}</g><circle cx="478" cy="46" r="24" fill="var(--sun)" ${OUT}/>`+cloud(90,38,.9,z)+cloud(-190,74,1.1,z)+cloud(690,60,1.1,z)+cloud(1000,40,.9,z)+`<path d="M-900 190Q-700 90-470 160T-60 150 130 130 330 158 560 128 800 160 1500 110V400H-900Z" fill="var(--hill)"/>`+X(-900,184,2400,300,'var(--grass)');
  for(const [x,k]of[[-250,1.1],[-120,.8],[150,.62],[222,.5],[352,.55],[424,.66],[690,.9],[820,1.2]])o+=tree(x,190,k);
  o+=house(26,'var(--orange)')+G(s.ben*(1-s.foc*.6),house(534,'var(--blue)'))+X(-900,196,2400,30,'var(--road)',0,1,'stroke="var(--line)" stroke-width="3"');{let d='';for(let x=-880;x<1500;x+=44)d+=X(x,209,22,4,'#fff',2,.85);o+=`<g>${d}</g>`}
  /* the hour clock */
  const h=s.t,an=h*Math.PI*2-Math.PI/2;o+=`<circle cx="262" cy="42" r="25" fill="#fff" ${OUT}/>`+(h>.01&&Math.abs(h-Math.round(h))<.02?`<circle cx="262" cy="42" r="22" fill="#ffd23f"/>`:h>.01?`<path d="M262 42V20A22 22 0 ${h%1>.5?1:0} 1 ${q3(262+22*Math.cos(an))} ${q3(42+22*Math.sin(an))}Z" fill="#ffd23f"/>`:'')+L(262,42,262+17*Math.cos(an),42+17*Math.sin(an),'#1d2340',4)+T(296,50,`${h<.95?0:h<1.95?1:2} ${h>=.95&&h<1.95?'hour':'hours'}`,1,'var(--ink)',23,'start');
  /* the 30 mile strip, one block per hour */
  o+=X(60,250,440,38,'var(--paper)',10,1,OUT);
  const seg=(m0,m1,c,v,full,oo)=>G(oo,X(P(m0)+1.5,252,(m1-m0)*14.6667-3,34,c,7)+(full?T((P(m0)+P(m1))/2,278,v,1,'#fff',24):''));
  for(let i=0;i<2;i++){const f=Math.min(1,Math.max(0,s.t-i));if(f>0){o+=seg(s.va*i,s.va*(i+f),'var(--orange)',s.va,f>.97,1);if(s.vb)o+=seg(30-s.vb*(i+f),30-s.vb*i,'var(--blue)',s.vb,f>.97,1-s.foc*.65)}}
  const gap=b-a;if(s.ben>.5&&gap>4)o+=T(P((a+b)/2),277,s.t<.05?'30 miles':`${Math.round(gap)} to go`,1,'var(--ink)',21);
  o+=T(60,318,0,1,'var(--ink)',20)+T(P(15),318,15,1-s.br,'var(--ink)',20)+T(500,318,30,1,'var(--ink)',20);
  const met=s.ben>.5&&gap<1.2,off=met?Math.min(1,(1.2-gap)/1.2)*30:0;
  o+=rider(P(a)-off,1,'var(--orange)',a,1,'<path d="M-6-80Q-22-78-20-62" fill="none" stroke="#2b1a14" stroke-width="7" stroke-linecap="round"/>')+rider(P(b)+(s.vb?off:off*.2+4),-1,'var(--blue)',s.vb*s.t,s.ben*(1-s.foc*.6),'');
  if(s.sum>.02)o+=pill(280,234,'8 + 7 = 15','var(--go)',s.sum,150);
  if(s.met>.02){const mx=P(a),k=pop(s.met);o+=G(s.met*(1-s.foc),`<g transform="translate(${q3(Math.min(mx,470))} 98) scale(${q3(k)})"><path d="M0-24 7-8 24-7 11 5 15 22 0 13-15 22-11 5-24-7-7-8Z" fill="#ffd23f" ${OUT} stroke-linejoin="round"/></g>`)}
  if(s.br>.02)o+=G(s.br,`<path d="M62 296v10H${q3(P(a)-2)}v-10" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`+pill((60+P(a))/2,316,`${Math.round(a)} miles`,'var(--orange)',1,112));
  return o},
 ladder(s){const z=s.z||0,W=92,F=290,u=22,x=s.x,y=Math.sqrt(100-x*x),bx=W+x*u,ty=F-y*u,ln=Math.hypot(bx-W,F-ty),nx=(F-ty)/ln*6.5,ny=(bx-W)/ln*6.5;
  let o=X(-900,-200,2400,800,'var(--sky)')+cloud(200,40,.8,z)+cloud(620,70,1,z)+cloud(-150,30,.9,z)+[0,1,2].map(i=>{const x=((z*26+i*240)%1300)-300,f=Math.sin(z*9+i)*7;return`<path d="M${q3(x-12)} ${q3(128+i*9-f)}Q${q3(x-5)} ${128+i*9-6} ${q3(x)} ${128+i*9}Q${q3(x+5)} ${128+i*9-6} ${q3(x+12)} ${q3(128+i*9-f)}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`}).join('')+`<path d="M-900 290V240Q300 200 560 246T1500 220V290Z" fill="var(--hill)"/>`+X(-900,F,2400,300,'var(--grass)')+X(-900,-200,900+W,F+200,'var(--wall)');
  let bricks='';for(let r=0;r<11;r++)for(let c=0;c<16;c++){const wx=W-46*c-(r%2?23:0)-44;if(wx<W-2)bricks+=X(wx,r*30-34,Math.min(40,W-wx-2),24,'var(--wall2)',4,.42)}o+=`<g>${bricks}</g>`;
  o+=L(W,-200,W,F,'var(--line)',4)+L(-900,F,1500,F,'var(--line)',4);
  if(s.gh>.02){const g=W+6*u,h=F-8*u;o+=G(s.gh,`<path d="M${g} ${F}L${W} ${h}" stroke="var(--ink)" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>`)}
  const sd=Math.max(s.tri,s.bar);if(s.tri>.02)o+=G(s.tri*.55,`<path d="M${W} ${F}H${q3(bx)}L${W} ${q3(ty)}Z" fill="#fff"/>`)+G(s.tri,`<path d="M${W+18} ${F}v-18h-18" fill="none" stroke="var(--line)" stroke-width="3.500"/>`);
  if(sd>.02)o+=L(W,F,bx,F,'var(--blue)',9,sd)+L(W,F,W,ty,'var(--rose)',9,sd);
  for(const d of[-1,1])o+=L(bx+nx*d,F-ny*-d*-1,W+nx*d,ty-ny*-d*-1,'#1d2340',11);
  for(const d of[-1,1])o+=L(bx+nx*d,F+ny*-d,W+nx*d,ty+ny*-d,'#f08a35',6);
  for(let i=1;i<10;i++){const cx=mix(bx,W,i/10),cy=mix(F,ty,i/10);o+=L(cx-nx,cy+ny,cx+nx,cy-ny,'#f08a35',5)}
  const mx=(bx+W)/2,my=(F+ty)/2;o+=pill(mx+34,my-22,'10','var(--orange)',1)+pill(mx,F+24,`${q3(+x.toFixed(1))}`,'var(--blue)',1);
  o+=pill(W-40,s.gh>.5?ty+4:my,s.gh>.5?(x<6.05?8:y.toFixed(2)):s.hy<.5?'?':x===6?8:y.toFixed(1),'var(--rose)',Math.max(s.tri,s.hy,s.gh));
  if(s.gh>.5&&x>6.3)o+=pill(W-40,F-8*u-38,'was 8','#5a6282',1,82);
  if(s.bar<.5&&s.gh<.5&&Math.max(s.tri,s.hy)>.02)o+=G(Math.max(s.tri,s.hy),pill(322,60,'6²','var(--blue)',1,58)+T(366,68,'+')+pill(414,60,s.hy>.5?'8²':'?²','var(--rose)',1,62)+T(458,68,'=')+pill(506,60,'10²','var(--orange)',1,66));
  if(s.sp>.02)o+=pill(W-52,ty-34,'↓ 0.75','var(--rose)',s.sp*pop(s.sp),98);
  /* blue + pink bar: always 100 */
  if(s.bar>.02){const bw=232,k=x*x/100;o+=G(s.bar,X(304,24,bw,40,'var(--rose)',10,1,OUT)+`<path d="M314 25.700H${q3(304+bw*k)}V62.300H314Q305.700 62.300 305.700 53V35Q305.700 25.700 314 25.700Z" fill="var(--blue)"/>`+T(304+bw*k/2,52,Math.round(x*x),1,'#fff',24)+T(304+bw*(1+k)/2,52,100-Math.round(x*x),1,'#fff',24))+G(s.tot,`<path d="M306 72v9H534v-9" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`+T(420,106,'always 100',1,'var(--ink)',24))}
  if(s.s1>.02){const q=72,e=15*s.e1,sx=306,sy=246;o+=G(s.s1,X(sx,sy-q-e,q+e,q+e,'#fff',3,1,OUT)+X(sx,sy-q,q,q,'var(--blue)')+X(sx+q,sy-q,e,q,'#8db6ff')+X(sx,sy-q-e,q,e,'#8db6ff')+X(sx+q,sy-q-e,e,e,'#dbe8ff')+T(sx+q/2,sy-q/2+9,'6²',1,'#fff',30)+T(sx+q/2,sy-q-e-8,6,s.p1)+T(sx+q+e+13,sy-q/2+8,6,s.p1))+pill(sx+q/2,sy+26,'+ 12','var(--blue)',s.p1,74)}
  if(s.s2>.02){const q=96,e=13*s.e2,sx=438,sy=246;o+=G(s.s2,X(sx,sy-q,q,q,'#fff',3,1,OUT)+X(sx,sy-q+e,q-e,q-e,'var(--rose)')+(e>1?`<path d="M${sx} ${sy-q+e}h${q-e}v${q-e}M${sx+q-e} ${sy-q+e}v${-e}" fill="none" stroke="var(--rose)" stroke-width="2.500" stroke-dasharray="4 4"/>`:'')+T(sx+(q-e)/2,sy-(q-e)/2+9,'8²',1,'#fff',30)+T(sx+q/2,sy-q-9,8,s.p2)+T(sx+q+14,sy-q/2+8,8,s.p2))+pill(sx+q/2,sy+26,'− 12','var(--rose)',s.e2,74)}
  return o},
 tank(s){const z=s.z||0,S=20*Math.exp(-s.t/20),x0=44,y0=96,w=176,h=186,wy=118,gx=318,gy=274,ux=5.4,uy=9.6,GX=t=>gx+t*ux,GY=v=>gy-v*uy,cur=v=>20*Math.exp(-v/20);
  let o=X(-900,-200,2400,800,'var(--lab)')+X(-900,296,2400,300,'var(--lab2)')+L(-900,296,1500,296,'var(--line)',4);
  {let d='';for(let x=-880;x<1500;x+=80)d+=L(x,300,x-30,420,'var(--line)',2,.12);o+=`<g>${d}</g>`}
  /* pipes, tank, water */
  const pipe=(d)=>`<path d="${d}" fill="none" stroke="var(--line)" stroke-width="27"/><path d="${d}" fill="none" stroke="#8fa0c4" stroke-width="20"/>`,wob=Math.sin(s.t*3+z*2.6)*5;
  o+=pipe('M-900 58H92V76')+X(84,74,16,wy-70,'#7cc9ff',4)+[0,1,2].map(i=>{const f=(z*1.7+i/3)%1;return X(88+i*3,76+f*34,4,10,'#fff',2,.75)}).join('')+[0,1,2,3].map(i=>{const f=(z*.7+i/4)%1;return G((1-f)*.8,`<ellipse cx="92" cy="${wy+2}" rx="${q3(8+f*40)}" ry="${q3(1+f*4)}" fill="none" stroke="#fff" stroke-width="2.500"/>`)}).join('')+[0,1,2,3,4,5].map(i=>{const f=(z*.35+i/6)%1;return X(-60+f*150,52,26,5,'#dff1ff',2,f>.96?0:.55)}).join('')+pipe('M210 262H262V280')+X(254,278,16,20,'#5fb2ef',4)+[0,1].map(i=>X(257+i*6,279+((z*1.7+i/2)%1)*10,4,8,'#fff',2,.75)).join('');
  o+=X(x0,y0,w,h,'var(--paper)',14,1,OUT)+`<path d="M${x0+3} ${wy}q22 ${q3(-6+wob)} 44 0t44 0 44 0 38 0V${y0+h-14}q0 11-11 11H${x0+14}q-11 0-11-11Z" fill="#7cc9ff"/><path d="M${x0+3} ${wy}q22 ${q3(-6+wob)} 44 0t44 0 44 0 38 0V${y0+h-14}q0 11-11 11H${x0+14}q-11 0-11-11Z" fill="#2f7fd0" opacity="${q3(S/20*.55)}"/>`;
  const N=40,show=S/20*N;for(let i=0;i<N;i++){const a=Math.min(1,Math.max(0,show-i));if(a<=0)continue;const px=x0+18+((i*61.8+(s.t*4+z*3.5)*(i%3-1))%(w-44)+(w-44))%(w-44),py=wy+18+(i*37.3+Math.sin(s.t*.8+z*1.1+i)*6)%(h-70);o+=`<rect x="${q3(px)}" y="${q3(py)}" width="10" height="10" rx="2.500" fill="#fff" stroke="#1d2340" stroke-width="2" opacity="${q3(a)}" transform="rotate(${(i*47+s.t*6+z*12)%90|0} ${q3(px+5)} ${q3(py+5)})"/>`}
  if(s.sl>.02)o+=G(s.sl,X(x0+4,y0+h-15,w-8,11,'#ffd23f',5,1,'stroke="var(--line)" stroke-width="3"')+pill(x0+w/2,y0+h-40,'5 L of 100','#5a6282',1,136));
  o+=T(128,82,'5 L in',1,'var(--ink)',21,'start')+T(286,236,'5 L out',1-s.ax,'var(--ink)',21,'start');
  o+=pill(x0+w/2,wy+34,s.hide>.5?'? kg':`${+S.toFixed(1)} kg`,'var(--go)',1,98)+T(x0+w/2,322,`${+s.t.toFixed(0)} min`,1,'var(--ink)',23);
  if(s.ax<.03)return o;
  /* salt over time */
  let g=X(286,66,264,222,'var(--paper)',14,1,OUT);for(let v=5;v<=20;v+=5)g+=L(gx,GY(v),GX(40),GY(v),'var(--soft)',1.500,.35);
  g+=L(gx,GY(21),gx,gy,'var(--ink)',4)+L(gx,gy,GX(41),gy,'var(--ink)',4)+T(gx-9,GY(20)+7,20,1,'var(--ink)',18,'end')+T(gx-9,GY(10)+7,10,1,'var(--ink)',18,'end')+T(304,318,'0',1,'var(--ink)',19)+T(GX(20),318,20,1,'var(--ink)',19)+T(GX(40)-8,318,'40 min',1,'var(--ink)',19);
  if(s.ln>.02)g+=L(GX(0),GY(20),GX(20),gy,'var(--soft)',4,s.ln,'4 10');
  const path=(a,b)=>{let d='';for(let i=0;i<=40;i++){const t=a+(b-a)*i/40;d+=(i?'L':'M')+q3(GX(t))+' '+q3(GY(cur(t)))}return d};
  if(s.cv>.02)g+=`<path d="${path(0,40*s.cv)}" fill="none" stroke="var(--blue)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>`;
  if(s.t>.05)g+=`<path d="${path(0,s.t)}" fill="none" stroke="var(--blue)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(s.val>.02)g+=L(GX(s.t),GY(S),GX(s.t),gy,'var(--go)',4,s.val,'2 9')+pill(GX(s.t)+52,GY(S)-26,'7.4 kg','var(--go)',s.val,100);
  if(s.tan>.02){const m=-S/20,a=Math.max(0,s.t-7),b=s.t+9;g+=L(GX(a),GY(S+m*(a-s.t)),GX(b),GY(S+m*(b-s.t)),'var(--orange)',6,s.tan)+pill(Math.min(464,GX(s.t)+90),GY(S)-(s.t<1?-6:34),s.tq>.5?'? per min':`−${+(-m).toFixed(2)} per min`,'var(--orange)',s.tan,146)}
  if(s.rule>.02)g+=G(s.rule,X(352,88,186,50,'var(--orange)',12,1,OUT)+T(445,122,'dS/dt = −S/20',1,'#fff',24));
  g+=`<circle cx="${q3(GX(s.t))}" cy="${q3(GY(S))}" r="9" fill="#fff" stroke="var(--line)" stroke-width="4"/>`;
  return o+G(s.ax,g)},
 eq(s,q,v){const z=s.z||0,k=v.skin,hand=k==='hand',Z=SIZE[k],Y0=92,DY=134,CX=280,ink=v.photo&&INKS[v.photo],PG=v.page||PAGE,HL=hand?v.paper||'#fbf8ee':'var(--paper)',GO='#15803d',RG=hand?GO:'var(--pen)',PN=hand?'#11602f':'var(--pen)',IK=hand?INK:'var(--ink)';
  /* camera: the whole page first, then close up on the line being worked on */
  const c=s.cam,s0=v.page?Math.min(.9,560/PG[2]*.96,340/PG[3]*.94):.45,vx=v.page?PG[0]+PG[2]/2:CX,vy=v.page?PG[1]+PG[3]/2:105,sc=s0**(1-c),f=(sc-s0)/(1-s0),off=q.from-s.r+Math.max(0,s.k-1),tx=mix(CX-vx*s0,-112*s.gr,f),ty=mix(170-vy*s0,14-DY*off,f),near=i=>i*DY*sc+ty>-190&&i*DY*sc+ty<330;
  let w='',o=v.photo?'':X(-900,-300,2400,1000,'var(--desk2)');DRAW.at=[tx,ty,sc];DRAW.cam=`translate(${q3(tx)} ${q3(ty)}) scale(${sc.toFixed(4)})`;
  if(hand){w+=v.photo?'':`<g>${X(-900,-900,2400,3200,'#faf6ea')}${[...Array(60)].map((_,i)=>L(-900,108-900+i*DY/3+4.5,1500,108-900+i*DY/3+4.5,'#bad0e8',1.500)).join('')}${L(-215,-900,-215,2300,'#eea0a0',2)}</g>`}
  else{const a=1-f;w+=X(PAGE[0]+8,PAGE[1]+10,PAGE[2],2700,'#000',6,.2)+X(PAGE[0],PAGE[1],PAGE[2],2700,'var(--paper)',6)+`<g>${[...Array(96)].map((_,i)=>L(PAGE[0]+4,PAGE[1]+i*28,PAGE[0]+PAGE[2]-4,PAGE[1]+i*28,'var(--grid)',1.200)).join('')}${[...Array(43)].map((_,i)=>L(PAGE[0]+18+i*28,PAGE[1]+4,PAGE[0]+18+i*28,2436,'var(--grid)',1.200)).join('')}</g>`;
   if(v.sheet&&a>.02)w+=G(a,T(-250,-170,v.sheet[0],1,'var(--ink)',46,'start')+T(810,-170,v.sheet[1],1,'var(--soft)',32,'end')+L(-250,-138,810,-138,'var(--ink)',4)+T(-250,-46,v.sheet[2],1,'var(--ink)',40,'start'))}
  /* on a real page there may be more writing below, so Pal works on a clean slip of the same paper */
  if(v.page&&f>.8)w+=G(Math.min(1,(f-.8)*5),X(-146,v.bottom+20,860,3200,'#000',10,.16)+X(-150,v.bottom+16,860,3200,v.paper,10));
  const at={},line=i=>at[i]??=lineAt(v,i,CX,Y0+DY*i,Z),done=i=>Math.max(0,Math.min(1,s.k-(i-q.from-1)));
  /* marks */
  const COL={y:'var(--ey)',x:hand?'#c44d08':'var(--ex)',c:'var(--ec)',g:GO};let under='',over='',notes='';
  const N=(x,y,t,g,zz)=>T(x,y,t,g,`${PN};stroke:${HL};stroke-width:7px;paint-order:stroke;stroke-linejoin:round`,zz);
  const box=(ts,ids)=>{const h=ts.filter(t=>!t.bar&&ids.includes(t.i)).map(edge);if(!h.length)return null;const x0=Math.min(...h.map(t=>t.x0)),x1=Math.max(...h.map(t=>t.x1)),y0=Math.min(...h.map(t=>t.y0)),y1=Math.max(...h.map(t=>t.y1));return{x0,x1,y0,y1,cx:(x0+x1)/2,cy:(y0+y1)/2}};
  const trace=(d,len,g,col=RG,wd=5)=>`<path d="${d}" fill="none" stroke="${HL}" stroke-width="${wd+5}" stroke-linecap="round" stroke-dasharray="${q3(len)}" stroke-dashoffset="${q3(len*(1-g))}" opacity=".7"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" stroke-dasharray="${q3(len)}" stroke-dashoffset="${q3(len*(1-g))}"/>`,
   tip=(x,y,a,col=RG)=>`<path d="M-10-10 0 0 10-10" transform="translate(${q3(x)} ${q3(y)}) rotate(${a})" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const halo=(b,g)=>{const rx=(b.x1-b.x0)/2+11+Math.sin(z*4)*1.2,ry=(b.y1-b.y0)/2+10+Math.sin(z*4+1)*1.2,p=Math.PI*(rx+ry)*1.06;return`<ellipse cx="${q3(b.cx)}" cy="${q3(b.cy)}" rx="${q3(rx)}" ry="${q3(ry)}" fill="none" stroke="${RG}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${q3(p)}" stroke-dashoffset="${q3(p*(1-g))}" transform="rotate(-6 ${q3(b.cx)} ${q3(b.cy)})"/>`;};
  for(const m of q.ann||[]){const g=m.by==='k'?done(m.l):s[m.by];if(g<.02||m.l>q.from&&!done(m.l))continue;const ts=line(m.l);
   if(m.type==='hl'){for(const ids of Array.isArray(m.each)?m.each:m.each?m.ids.map(e=>[e]):[m.ids].flatMap(e=>m.by==='u'&&(m.c==='y'||m.c==='x')&&m.l===0?e.map(h=>[h]):[e])){const b=box(ts,ids);if(b)under+=X(b.x0-6,b.y0-5,(b.x1-b.x0+12)*g,b.y1-b.y0+10,COL[m.c],9,.24+Math.sin(z*3)*.06)}continue}
   if(m.type==='ring'&&Array.isArray(m.each)){m.each.forEach(ids=>{const b=box(ts,ids);if(b)over+=halo(b,g)});continue}
   const b=box(ts,m.ids);if(!b)continue;
   if(m.type==='ring'){over+=halo(b,g);if(m.note)notes+=N(b.cx,b.y0-17,m.note,g,26)}
   else if(m.type==='under'){const x1=mix(b.x0,b.x1,g),y=b.y1+9;over+=`<path d="M${q3(b.x0)} ${q3(y)}q${q3((x1-b.x0)/4)} 6 ${q3((x1-b.x0)/2)} 1t${q3((x1-b.x0)/2)}-1" fill="none" stroke="${RG}" stroke-width="5" stroke-linecap="round"/>`;if(m.note)notes+=N(b.cx,y+30,m.note,g,27)}
   else if(m.type==='strike'){const x0=b.x0-6,y0=b.y1+5,x1=b.x1+6,y1=b.y0-5;over+=L(x0,y0,mix(x0,x1,g),mix(y0,y1,g),'#d6336c',6)}
   else if(m.type==='arc'){const t=box(ts,[m.to]),e=box(ts,['=']),sd=m.below?1:-1,ya=m.below?b.y1+9:b.y0-9,yb=m.below?t.y1+12:t.y0-12,xb=t.cx,top=(m.below?Math.max(ya,yb)+58:Math.min(ya,yb)-36),d=`M${q3(b.cx)} ${q3(ya)}C${q3(b.cx)} ${q3(top)} ${q3(xb)} ${q3(top)} ${q3(xb)} ${q3(yb)}`,len=Math.abs(b.cx-xb)+190;over+=trace(d,len,g)+(g>.8?tip(xb,yb,m.below?180:0):'')+'';
    /* a ghost of the symbol rides along the arrow */
    const u=(z*.45)%1,h=1-u,px=h**3*b.cx+3*h*h*u*b.cx+3*h*u*u*xb+u**3*xb,py=h**3*ya+3*h*h*u*top+3*h*u*u*top+u**3*yb,tk=ts.find(e=>e.i===m.ids[0]);if(g>.95)notes+=`<circle cx="${q3(px)}" cy="${q3(py)}" r="20" fill="${HL}" stroke="${RG}" stroke-width="3" opacity="${q3(Math.sin(u*Math.PI))}"/>`+sym({...tk,x:px,y:py+9,z:27,h:20},k,Math.sin(u*Math.PI))}
   else if(m.type==='flow'){const y=b.y1+9,t=m.l<v.lines.length-1?box(line(m.l+1),m.down):null;over+=L(b.x0,y,mix(b.x0,b.x1,g),y,COL[m.c],6);if(t){const x1=t.cx,y1=t.y0-10,len=Math.abs(b.cx-x1)+Math.abs(y1-y)+20;over+=trace(`M${q3(b.cx)} ${q3(y)}C${q3(b.cx)} ${q3((y+y1)/2)} ${q3(x1)} ${q3((y+y1)/2-6)} ${q3(x1)} ${q3(y1)}`,len,g,COL[m.c])+(g>.8?tip(x1,y1,0,COL[m.c]):'')}}}
  /* the lines themselves */
  const glyph=(t,i,o=1)=>t.bar?L(t.x-t.w/2,t.y,t.x+t.w/2,t.y,IK,hand?5:3.500,o):sym(t,k,o,t.ink),alive=(t,i)=>t.ink?t:{...t,y:t.y+Math.sin(z*1.8+i*.7)*1.1};
  let work='';for(let i=0;i<=q.from;i++)if(near(i)&&!(i===0&&v.photo))work+=line(i).map((t,j)=>glyph(alive(t,j),j,i<off-.02?Math.max(.3,1-(off-i)*.7):1)).join('');
  for(let i=q.from+1;i<=q.to;i++){const g=done(i);if(g<=0)break;const A=line(i-1),b=line(i),n=b.length;work+=b.map((t,j)=>{const a=A.find(e=>e.i===t.i&&!e.bar===!t.bar),k0=Math.max(0,Math.min(1,g*1.7-.7*j/n)),kk=k0*k0*(3-2*k0);
    if(!a)return glyph(alive(t.bar?{...t,w:t.w*kk}:{...t,z:t.z*pop(kk),h:t.h*pop(kk)},j),j,Math.min(1,kk*1.6));
    if(k0<=0)return'';const m={...t,x:mix(a.x,t.x,kk),y:mix(a.y,t.y,kk)+(Math.abs(a.x-t.x)>70?Math.sin(kk*Math.PI)*-22:0),z:mix(a.z,t.z,kk),w:mix(a.w,t.w,kk),h:mix(a.h,t.h,kk)};if(!t.bar&&a.s!==t.s&&kk<.55){m.s=a.s;m.m=a.m;m.ink=a.ink}return glyph(alive(m,j),j)}).join('')}
  w+=under+work+over+notes;
  /* symbols being found on the page, one box each */
  if(s.scan>0){const L0=line(0).filter(t=>!t.bar||ink).slice().sort((a,b)=>edge(a).x0-edge(b).x0);L0.forEach((t,i)=>{const g=Math.max(0,Math.min(1,s.scan-i));if(g<=0)return;const e=edge(t),p=(1-g)*16+5;w+=X(e.x0-p,e.y0-p,e.x1-e.x0+p*2,e.y1-e.y0+p*2,GO,9,.14*g*s.scanO)+`<rect x="${q3(e.x0-p)}" y="${q3(e.y0-p)}" width="${q3(e.x1-e.x0+p*2)}" height="${q3(e.y1-e.y0+p*2)}" rx="9" fill="none" stroke="${GO}" stroke-width="3.500" opacity="${q3(g*s.scanO)}"/>`})}
  o+=`<g transform="translate(${q3(tx)} ${q3(ty)}) scale(${sc.toFixed(4)})">${w}</g>`;
  /* tiny pieces pile up into the whole thing */
  if(s.st>.02){const n=9,x=486,b=262;let g='';for(let i=0;i<n;i++){const p=Math.max(0,Math.min(1,s.st*n-i));if(p>0)g+=X(x,b-(i+1)*19-(1-p)*(150-i*10),44,17,'#3478f0',4,Math.min(1,p*2),OUT)}const h=Math.min(n,s.st*n)*19;g+=T(x+22,b+26,'dy',1,'var(--ey)',24).replace('<text ','<text class="math" ')+`<path d="M${x+54} ${b}h8V${q3(b-h)}h-8" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`+T(x+78,b-h/2+8,'y',Math.max(0,s.st*3-2),'var(--ey)',32).replace('<text ','<text class="math" ');o+=G(Math.min(1,s.st*4),X(x-18,60,116,240,'var(--paper)',14,1,OUT)+g)}
  /* nine dots make a 3 by 3 square */
  if(s.sq>.02){const x=442,y=92;let g='';for(let i=0;i<9;i++){const p=Math.max(0,Math.min(1,s.sq*9-i)),e=p*p*(3-2*p);g+=`<circle cx="${q3(mix(x+45,x+18+(i%3)*28,e))}" cy="${q3(mix(y+190,y+18+(i/3|0)*28,e))}" r="10" fill="#3478f0" stroke="#1d2340" stroke-width="3" opacity="${q3(Math.min(1,p*3))}"/>`}const e=Math.max(0,s.sq*4-3);o+=G(Math.min(1,s.sq*4),X(x-18,y-34,130,150,'var(--paper)',14,1,OUT)+g+T(x+46,y-6,'3',e,'var(--pen)',25)+T(x+97,y+55,'3',e,'var(--pen)',25))}
  if(q.hunt)o+=huntPic(q.hunt,s);if(s.fm>.02)o+=G(s.fm,X(60,168,440,130,'var(--paper)',14,1,OUT)+WHY.formula(280,226,1,v.letter,36));
  if(s.gr>.02){const x0=330,y0=36,wd=214,h=286,U=x=>x0+wd/2+x*88,V=y=>y0+h-16-y*31;let g=X(x0,y0,wd,h,'var(--paper)',14,1,OUT);
   for(let i=-4;i<=4;i++)for(let j=0;j<=8;j++){const x=i*.27,y=j+.25,m=Math.atan2(2*x*y*31,88),a=8+Math.sin(z*2+i+j);g+=L(U(x)-Math.cos(m)*a,V(y)+Math.sin(m)*a,U(x)+Math.cos(m)*a,V(y)-Math.sin(m)*a,'var(--soft)',2.500,.4)}
   g+=L(U(-1.15),V(0),U(1.15),V(0),'var(--ink)',3)+L(U(0),V(0),U(0),V(8.4),'var(--ink)',3);
   const curve=(a,kk,col,wdt,op)=>{let d='',pn=0;for(let i=0;i<=60;i++){const x=(-1.15+2.3*i/60)*kk,y=a*Math.exp(x*x);if(y>8.4||y<0){pn=0;continue}d+=(pn?'L':'M')+q3(U(x))+' '+q3(V(y));pn=1}return`<path d="${d}" fill="none" stroke="${col}" stroke-width="${wdt}" stroke-linecap="round" opacity="${q3(op)}"/>`};
   if(s.fam>.02){for(const a of[.5,1,2,3,4.5,6])g+=curve(a,s.fam,'var(--ec)',3,mix(.4,.2,s.cur));const A=mix(3.2+2.6*Math.sin(z*1.1),3,s.cur);g+=curve(A,s.fam,s.cur>.5?'var(--ey)':'var(--ec)',7,1)+pill(U(0),V(0)-16,`A = ${s.cur>.98?3:A.toFixed(1)}`,s.cur>.98?GO:'var(--rose)',s.fam*(1-s.tn),104)}
   if(s.cur>.02)g+=`<circle cx="${U(0)}" cy="${V(3)}" r="${q3(10*pop(s.cur))}" fill="${GO}" stroke="var(--line)" stroke-width="3.500"/>`;
   if(s.tn>.02){const x=Math.sin(z*.9)*.84,y=3*Math.exp(x*x),m=Math.atan2(2*x*y*31,88);g+=L(U(x)-Math.cos(m)*42,V(y)+Math.sin(m)*42,U(x)+Math.cos(m)*42,V(y)-Math.sin(m)*42,'var(--orange)',6,s.tn)+`<circle cx="${q3(U(x))}" cy="${q3(V(y))}" r="8" fill="#fff" stroke="var(--line)" stroke-width="3.500"/>`}
   o+=G(s.gr,g)}
  return o}
};
