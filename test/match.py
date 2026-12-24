# How well does Pal find each symbol in a photo? Draws what it found, for a person to check.
import json,sys,os;sys.path.insert(0,os.path.dirname(__file__));from browser import *;from PIL import Image
D=json.load(open('test/out/pages.json'))
with P() as p:
    b=launch(p);g=page(b,1280,860);g.goto(URL+'#test');g.reload();g.wait_for_timeout(800);tiles=[];bad=0;n=0
    for t in D:
        for e,bx in zip(t['eq'],t['box']):
            r=g.evaluate('''async([f,e,b])=>{const i=await T.load('/'+f),c=document.createElement('canvas');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);
             const q=T.guessBox(c,[b[0]+b[2]/2,b[1]+b[3]/2])||{x:b[0],y:b[1],w:b[2],h:b[3]};const l=T.Solver.lesson(e).v[0].lines[0];const m=T.findMine(c,q,l);
             const o=document.createElement('canvas');o.width=520;o.height=190;const x=o.getContext('2d');const[px,py,pw,ph]=m.page;x.drawImage(c,px-20,py+2,pw,ph);const col=['#e11','#06c','#0a0','#c0c','#e80','#088'];Object.entries(m.ink).forEach(([k,r],j)=>{x.strokeStyle=col[j%6];x.lineWidth=2;x.strokeRect(r.x0-20,r.y0+2,r.x1-r.x0,r.y1-r.y0);x.fillStyle=col[j%6];x.font='bold 14px sans-serif';x.fillText(r.s||'/',(r.x0+r.x1)/2-24,r.y0-1)});x.fillStyle='#000';x.fillText(e+(m.sure?'':'  APPROX'),6,185);return[o.toDataURL('image/png'),m.sure]}''',['test/out/'+os.path.basename(t['file']),e,bx])
            import base64,io;tiles.append(Image.open(io.BytesIO(base64.b64decode(r[0].split(',')[1]))).convert('RGB'));n+=1;bad+=not r[1]
    M=Image.new('RGB',(520*5,190*-(-len(tiles)//5)),'white')
    for k,i in enumerate(tiles):M.paste(i,(k%5*520,k//5*190))
    M.save('/tmp/match.png');print(n,'equations,',bad,'only approximate',g.errs)
