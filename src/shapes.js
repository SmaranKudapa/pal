/* ---------- pictures ---------- */
const mix=(a,b,k)=>a+(b-a)*k,q3=n=>+n.toFixed(2),
 T=(x,y,s,o=1,c='var(--ink)',z=23,a='middle')=>o<.03?'':`<text x="${q3(x)}" y="${q3(y)}" text-anchor="${a}" opacity="${q3(o)}" style="fill:${c};font-size:${z}px">${s}</text>`,
 L=(x1,y1,x2,y2,c='#1d2340',w=3,o=1,d='')=>o<.03?'':`<path d="M${q3(x1)} ${q3(y1)}L${q3(x2)} ${q3(y2)}" stroke="${c}" stroke-width="${w}" opacity="${q3(o)}" stroke-linecap="round" stroke-dasharray="${d}"/>`,
 X=(x,y,w,h,f,r=0,o=1,s='')=>o<.02||w<=0||h<=0?'':`<rect x="${q3(x)}" y="${q3(y)}" width="${q3(w)}" height="${q3(h)}" rx="${r}" fill="${f}" opacity="${q3(o)}" ${s}/>`,
 G=(o,s)=>o<.02?'':`<g opacity="${q3(o)}">${s}</g>`,
 OUT='stroke="var(--line)" stroke-width="3.500"',
 pill=(x,y,s,f,o=1,w=String(s).length*13+20)=>G(o,X(x-w/2,y-17,w,34,f,11,1,OUT)+T(x,y+8.5,s,1,'#fff',22)),
 pop=k=>k<1?1+Math.sin(k*Math.PI)*.18:1,
 blink=(z,o=0)=>((z+o)%3.7)<.13?.5:3.6,
 cloud=(x,y,k,z)=>`<g transform="translate(${q3(((x+z*7+400)%1500+1500)%1500-400)} ${y}) scale(${k})" fill="#fff" opacity=".9"><circle r="16"/><circle cx="20" cy="-8" r="20"/><circle cx="42" r="16"/><rect width="42" height="16"/></g>`,
 face=(x,y,f)=>`<g transform="translate(${q3(x)} ${q3(y+Math.sin((f.z||0)*2.2+x)*2.2)}) rotate(${q3(Math.sin((f.z||0)*1.3+x)*2.5)})">${f.back||''}<path d="M-34 52Q-34 24 0 24 34 24 34 52Z" fill="${f.shirt}" ${OUT}/><circle r="29" fill="${f.skin}" ${OUT}/>${f.hair}${[-10,10].map(e=>`<ellipse cx="${e}" cy="2" rx="3.600" ry="${blink(f.z||0,x)}" fill="#1d2340"/>`).join('')}<circle cx="-17" cy="10" r="4.500" fill="#e8745a" opacity=".45"/><circle cx="17" cy="10" r="4.500" fill="#e8745a" opacity=".45"/>${f.chew>.02&&f.chew<.98?`<ellipse cy="13" rx="7" ry="${q3(3+4*Math.abs(Math.sin(f.chew*14)))}" fill="#5b1d1d"/>`:'<path d="M-8 11Q0 19 8 11" fill="none" stroke="#1d2340" stroke-width="3.500" stroke-linecap="round"/>'}</g>`;
