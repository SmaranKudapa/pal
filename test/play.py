# Plays Pal like a person would: every sample and a spread of homework equations, wrong answer first, then right, at phone size.
import sys,os,json;sys.path.insert(0,os.path.dirname(__file__));from browser import *
EQS=['(3x^2+5)/4=8','3(x+2)=21','5x-7=2x+8','x^2+5x+6=0','2x^2-4x-3=0','12/(x+1)=4','(x+3)^2=16','x/2+x/3=5','sqrt(x+1)=4','|x-2|=5','2(x-3)+4x=5(x+1)','3/x=2/(x+1)','-x+4=9','2^x=16','6x^2+x-2=0','1.5x+2=5','x^2+1=0','7=2x+1']
SL="v=>{const s=document.querySelector('#slide');s.value=v;s.dispatchEvent(new Event('input'))}"
with P() as p:
    b=launch(p);g=page(b,390,844,sp=14);n=0
    ready=lambda:g.wait_for_selector('#deck:not([hidden]) #slide',timeout=40000)
    nx=lambda:g.locator('.next:not(.lock)')
    def play(i):
        global n
        g.click('[data-m=try]')
        for v in range(g.evaluate(f'PROBLEMS[{i}].v.length')):
            if v:g.get_by_role('button',name='Back',exact=True).click();g.click('#simpler')
            m=g.evaluate(f'PROBLEMS[{i}].v[{v}].steps.length')
            for k in range(m):
                s=g.evaluate(f'(()=>{{const s=PROBLEMS[{i}].v[{v}].steps[{k}];return{{a:s.a,o:!!s.opts,no:Object.keys(s.no)}}}})()');t=g.evaluate("document.querySelector('#bub').textContent");g.wait_for_timeout(60)
                bad=s['no'][0] if s['no'] else '987'
                (g.locator('.opt').nth(int(bad)).click() if s['o'] else (g.fill('#ans',bad),g.click('#ask .go')));assert g.is_visible('#hint'),(i,v,k)
                g.evaluate(SL,300);assert nx().count()==0
                (g.locator('.opt').nth(s['a']).click() if s['o'] else (g.fill('#ans',str(s['a'])),g.click('#ask .go')))
                nx().wait_for(timeout=20000);assert g.evaluate("document.querySelector('#bub').textContent")==t,(i,v,k,'words changed');assert g.evaluate('document.documentElement.scrollWidth')<=390,(i,v,k);nx().click();n+=1
    if 'photos' in sys.argv:EQS=[]
    for i in range(0 if 'photos' in sys.argv else 6):g.locator(f'#samples button').nth(i).click();g.click('#start');ready();play(i)
    print('samples:',n,'steps',g.errs,flush=True);n=0
    for e in EQS:
        g.click('#mine');g.fill('#quick',e);g.click('#typed button');ready();play(6)
    print('typed homework:',len(EQS),'equations,',n,'steps',g.errs,flush=True)
    # friendly refusals
    for e,w in(('y=2x+1','one letter'),('3x+1','one ='),('sin(x)=1','trig'),('3x+1=3x+2','No answer'),('2(x+1=4','bracket')):
        g.click('#mine');g.fill('#quick',e);g.click('#typed button');assert w in g.inner_text('#oops'),(e,g.inner_text('#oops'))
    # photo flow, with the reader's reply stood in for
    D=json.load(open('test/out/pages.json'));c=0
    for dark,w in((False,390),(True,1280)):
        for t in D[2:9:3]:
            for e,bx in zip(t['eq'],t['box']):
                q=page(b,w,860,dark=dark,sp=14);q.route('**/api/read',(lambda e:lambda r:r.fulfill(json={'equation':e}))(e));q.set_input_files('#file',t['file']);q.wait_for_selector('#crop:not([hidden])');q.wait_for_timeout(350);r=q.locator('#frame').bounding_box()
                q.mouse.click(r['x']+r['width']*(bx[0]+bx[2]/2)/1500,r['y']+r['height']*(bx[1]+bx[3]/2)/1900);q.wait_for_timeout(300);q.click('#read');q.wait_for_function("!document.querySelector('#check').classList.contains('busy')&&!document.querySelector('#sure').disabled");q.click('#sure');q.wait_for_selector('#deck:not([hidden]) #slide',timeout=40000)
                while q.locator('.next').count():q.evaluate(SL,1000);q.locator('.next:not(.lock)').click()
                assert not q.errs,q.errs;assert q.evaluate('document.documentElement.scrollWidth')<=w;c+=1;q.context.close()
    print('photos:',c,'played to the end')
