# Every problem on every sample homework photo: tap it, read it, find its symbols, open every "I'm confused" picture, answer wrong then right, reach the answer.
# The reader's reply is stood in for here. Run it against the live reader by opening the site itself.
import sys,os,json,base64,io;sys.path.insert(0,os.path.dirname(__file__));from browser import *;from PIL import Image,ImageDraw
HW={'algebra':[('3(x+2)=21',.473,.270,'x = 5'),('5x-7=2x+8',.46,.417,'x = 5'),('(3x^2+5)/(4) = 8',.40,.55,'x = 3 or −3'),('x^2+5x+6=0',.407,.715,'x = −2 or −3')],
'fractions':[('(x/2) + (x/3) = 5',.383,.280,'x = 6'),('(x+4)/(3)=5',.374,.426,'x = 11'),('12/(x+1)=4',.374,.578,'x = 2'),('(3/x)=(2/(x+1))',.386,.73,'x = −3')],
'squares-and-roots':[('2(x-3)^2=18',.414,.28,'x = 6 or 0'),('sqrt(x+1)=4',.38,.428,'x = 15'),('x^2-9x+20=0',.45,.573,'x = 4 or 5'),('(x+3)^2=16',.423,.724,'x = 1 or −7')],
'mixed-review':[('-4x+9=33',.43,.28,'x = −6'),('1.5x+2=5',.43,.428,'x = 2'),('|x-2|=5',.40,.573,'x = 7 or −3'),('2^x=16',.35,.722,'x = 4')]}
SL="v=>{const s=document.querySelector('#slide');s.value=v;s.dispatchEvent(new Event('input'))}"
if __name__=='__main__':
  with P() as p:
    b=launch(p);tiles=[];bad=0;n=0;pics=0
    for w,h in((1280,860),(390,844)):
        for f,L in HW.items():
            for e,fx,fy,ans in L:
                g=page(b,w,h,sp=16);sent=[]
                def rd(r,*,e=e):sent.append(r.request.post_data_json['image']);r.fulfill(json={'equation':e})
                g.route('**/api/read',rd);g.click(f'#tray [data-f={f}]');g.wait_for_selector('#crop:not([hidden])');g.wait_for_timeout(350);r=g.locator('#frame').bounding_box();g.mouse.click(r['x']+r['width']*fx,r['y']+r['height']*fy);g.wait_for_timeout(300)
                if g.locator('#read').bounding_box()['y']>h:g.locator('#read').scroll_into_view_if_needed()
                g.click('#read');g.wait_for_function("!document.querySelector('#check').classList.contains('busy')&&!document.querySelector('#sure').disabled");g.click('#sure');g.wait_for_selector('#deck:not([hidden]) #slide',timeout=60000)
                v=g.evaluate('(()=>{const v=PROBLEMS[6].v[0];return[v.sure,v.ans]})()');n+=1
                if not v[0] or v[1]!=ans:bad+=1;print('CHECK',w,f,e,v)
                if w==1280:
                    i=Image.open(io.BytesIO(base64.b64decode(sent[0].split(',')[1]))).convert('RGB');i.thumbnail((300,130));T=Image.new('RGB',(620,360),'white');T.paste(i,(5,5));ImageDraw.Draw(T).text((320,10),f'{e}  sure={v[0]}  {v[1]}'.replace('−','-').encode('latin1','replace').decode('latin1'),fill='black')
                    g.evaluate(SL,1000);g.wait_for_timeout(120);q=Image.open(io.BytesIO(g.locator('#stage').screenshot())).convert('RGB');q.thumbnail((310,215));T.paste(q,(305,140));tiles.append(T)
                # every version: open the picture, wrong answer, right answer
                g.click('[data-m=try]')
                for k in range(g.evaluate('PROBLEMS[6].v.length')):
                    if k:g.get_by_role('button',name='Back',exact=True).click();g.click('#simpler')
                    for s in range(g.evaluate(f'PROBLEMS[6].v[{k}].steps.length')):
                        q=g.evaluate(f'(()=>{{const s=PROBLEMS[6].v[{k}].steps[{s}];return{{a:s.a,o:!!s.opts,no:Object.keys(s.no)}}}})()');g.click('#confused');g.wait_for_function("document.querySelector('#why svg').childElementCount>0");g.wait_for_timeout(330);t=g.inner_text('#why');assert '~' not in t and g.locator('#why').is_visible(),t;pics+=1;g.click('#confused');assert not g.locator('#why').is_visible()
                        x=q['no'][0] if q['no'] else '987';(g.locator('.opt').nth(int(x)).click() if q['o'] else (g.fill('#ans',x),g.click('#ask .go')));assert g.is_visible('#hint')
                        (g.locator('.opt').nth(q['a']).click() if q['o'] else (g.fill('#ans',str(q['a'])),g.click('#ask .go')));g.locator('.next:not(.lock)').wait_for(timeout=20000);assert g.evaluate('document.documentElement.scrollWidth')<=w;g.locator('.next:not(.lock)').click()
                    assert ans.split(' (')[0] in g.inner_text('#bub'),g.inner_text('#bub')
                assert not g.errs,(e,g.errs);g.context.close()
    M=Image.new('RGB',(620*3,360*6),'grey')
    for k,t in enumerate(tiles):M.paste(t,(k%3*620,k//3*360))
    M.save('/tmp/hw.png');print(n,'problems played to the end,',pics,'help pictures opened,',bad,'problems')
