# Makes fake photos of handwritten homework, for the sample page and for tests. Not a real student's page.
import numpy as np, cv2, random, sys, json
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
import glob, os
B='/home/claude/fonts/node_modules/@fontsource/'
def font(n):
    o=f'/tmp/{n}.ttf'
    if not os.path.exists(o):
        w=sorted(glob.glob(f'{B}{n}/files/{n}-latin-*-normal.woff'))[0]; f=TTFont(w); f.flavor=None; f.save(o)
    return o
def page(fn,items,hand='kalam',seed=1,W=1500,H=1900,lines=True,ink=(34,40,60),shade=.16,rot=.8,tilt=.02,wt=5,photo=78):
    random.seed(seed); rng=np.random.default_rng(seed); im=Image.new('L',(W,H),0); D=ImageDraw.Draw(im); P=font(hand); boxes=[]
    def st(p,w=wt):
        q=[(a+random.uniform(-1.5,1.5),b+random.uniform(-1.5,1.5)) for a,b in p]
        for a,b in zip(q,q[1:]): D.line([a,b],fill=255,width=int(w))
        for a in q: D.ellipse([a[0]-w/2,a[1]-w/2,a[0]+w/2,a[1]+w/2],fill=255)
    def run(ts,x,y,z):
        """x, baseline y, size z. returns end x"""
        for t in ts:
            if isinstance(t,str):
                for c in t:
                    if c==' ': x+=z*.16; continue
                    m=y-z*.24
                    if c in'+-=':
                        w=z*.32; x+=z*.12
                        if c!='=': st([(x,m),(x+w,m-1)])
                        else: st([(x,m-z*.09),(x+w,m-z*.1)]); st([(x,m+z*.09),(x+w,m+z*.08)])
                        if c=='+': st([(x+w/2,m-w/2),(x+w/2,m+w/2)])
                        x+=w+z*.14; continue
                    s=z*random.uniform(.94,1.06); f=ImageFont.truetype(P,int(s)); g=Image.new('L',(int(s*2),int(s*2.4)),0); ImageDraw.Draw(g).text((s*.5,s*1.6),c,font=f,fill=255,anchor='ls',stroke_width=1)
                    g=g.rotate(random.uniform(-4,4),Image.BICUBIC,center=(s*.7,s*1.3)); im.paste(255,(int(x-s*.5),int(y-s*1.6+random.uniform(-2,2))),g); x+=f.getlength(c)+z*.05
            elif t[0]=='^': x=run([t[1]],x+z*.02,y-z*.42,z*.62)
            elif t[0]=='/':
                a=run(t[1],0,-9e4,z*.9); b=run(t[2],0,-9e4,z*.9); w=max(a,b)+z*.2; run(t[1],x+(w-a)/2,y-z*.46,z*.9); run(t[2],x+(w-b)/2,y+z*.62,z*.9); st([(x,y-z*.24),(x+w*.5,y-z*.26),(x+w,y-z*.23)]); x+=w+z*.1
            elif t[0]=='r':
                x+=z*.08; a=x; e=run(t[1],x+z*.42,y,z); st([(a,y-z*.25),(a+z*.1,y-z*.3),(a+z*.22,y+z*.05),(a+z*.38,y-z*.78),(e+z*.06,y-z*.8)]); x=e+z*.12
        return x
    for it in items:
        x0,y0,z=it['at']; e=run(it['ink'],x0,y0,z); boxes.append([x0,y0-z*1.4,e-x0,z*2.4])
    a=np.asarray(im).astype(np.float32); n=lambda s,k:cv2.resize(rng.normal(0,1,(H//s,W//s)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*k
    gx,gy=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32)); a=cv2.remap(a,gx+n(40,2.2),gy+n(40,2.2),cv2.INTER_LINEAR); a=np.clip(cv2.GaussianBlur(a,(0,0),1.1)/255*(1+n(12,.13)),0,1)[...,None]
    p=np.full((H,W,3),(249,247,240),np.float32)
    if lines:
        for y in range(170,H,62): p[y:y+2]=(180,204,232)
        p[:,150:153]=(238,160,160)
    p+=n(3,1.5)[...,None]+n(130,2.5)[...,None]; p=p*(1-a*.9)+np.array(ink,np.float32)*a*.9
    p*=(1.02-.12*(gx/W)-shade*np.exp(-(((gx-W)/(W*.45))**2+((gy-H*.05)/(H*.3))**2)))[...,None]
    s=np.float32([[0,0],[W,0],[W,H],[0,H]]); d=s+np.float32([[W*tilt,H*tilt*.6],[-W*tilt*.5,0],[0,0],[0,-H*tilt*.3]]); M=cv2.getPerspectiveTransform(s,d); R=np.vstack([cv2.getRotationMatrix2D((W/2,H/2),rot,1.03),[0,0,1]]); M=R@M
    p=cv2.warpPerspective(p,M,(W,H),borderMode=cv2.BORDER_REPLICATE)+rng.normal(0,2.2,(H,W,1)); cv2.imwrite(fn,np.clip(p,0,255).astype(np.uint8)[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,photo])
    o=[]
    for x,y,w,h in boxes:
        q=cv2.perspectiveTransform(np.float32([[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]]),M)[0]; o.append([float(q[:,0].min()),float(q[:,1].min()),float(np.ptp(q[:,0])),float(np.ptp(q[:,1]))])
    return o
S=lambda *a:list(a)
EQ={'3(x+2)=21':['3(x + 2) = 21'],'5x-7=2x+8':['5x - 7 = 2x + 8'],'x^2+5x+6=0':['x',('^','2'),' + 5x + 6 = 0'],'(x+4)/3=5':[('/',['x + 4'],['3']),' = 5'],'(3x^2+5)/4=8':[('/',['3x',('^','2'),' + 5'],['4']),' = 8'],'sqrt(x+1)=4':[('r',['x + 1']),' = 4'],'x/2+x/3=5':[('/',['x'],['2']),' + ',('/',['x'],['3']),' = 5'],'2(x-3)^2=18':['2(x - 3)',('^','2'),' = 18'],'12/(x+1)=4':[('/',['12'],['x + 1']),' = 4'],'-4x+9=33':['-4x + 9 = 33']}
if __name__=='__main__':
    os.makedirs('test/out',exist_ok=True)
    k=['3(x+2)=21','5x-7=2x+8','(3x^2+5)/4=8','x^2+5x+6=0']
    it=[{'at':(210,150,82),'ink':['Math  p. 48']},{'at':(990,150,64),'ink':['Dec 18']}]+[y for i,e in enumerate(k) for y in({'at':(180,400+i*385,82),'ink':[f'{i+1})']},{'at':(330,400+i*385,112),'ink':EQ[e]})]
    page('src/sample-page.jpg',it,'kalam',3,wt=6,photo=66)
    t=[]
    for h in['kalam','indie-flower','patrick-hand','nanum-pen-script','shadows-into-light','gochi-hand','reenie-beanie']:
        for i in range(2):
            es=list(EQ)[i*5:i*5+5]; b=page(f'test/out/{h}-{i}.jpg',[{'at':(230,330+j*330,125),'ink':EQ[e]} for j,e in enumerate(es)],h,10+i,lines=i==0,ink=[(34,40,60),(70,70,76)][i],wt=[6,5][i],rot=random.uniform(-2,2)); t.append({'file':f'test/out/{h}-{i}.jpg','eq':es,'box':b})
    json.dump(t,open('test/out/pages.json','w'))
