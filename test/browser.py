import http.server,threading,functools,glob,re,os
from playwright.sync_api import sync_playwright as P
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory='/home/claude/pal-repo'));threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/public/index.html'
F='/home/claude/fonts/node_modules/@fontsource/'
def css():
    o=''
    for fam,d,ws in(('Caveat','caveat',['700-normal']),('Andika','andika',['400-normal','700-normal']),('Grandstander','grandstander',['600-normal','700-normal','800-normal']),('STIX Two Text','stix-two-text',['500-normal','500-italic'])):
        for w in ws:
            for f in glob.glob(f'{F}{d}/files/{d}-latin-{w}.woff2')+glob.glob(f'{F}{d}/files/{d}-greek-{w}.woff2')+glob.glob(f'{F}{d}/files/{d}-math*-{w}.woff2'):
                n,st=w.split('-');o+=f"@font-face{{font-family:'{fam}';font-weight:{n};font-style:{st};src:url(https://fonts.gstatic.com{f})}}"
    return o
C=css()
def route(r):
    u=r.request.url
    if 'googleapis' in u: r.fulfill(body=C,content_type='text/css',headers={'access-control-allow-origin':'*'})
    else: r.fulfill(path=u.split('gstatic.com')[1],content_type='font/woff2',headers={'access-control-allow-origin':'*'})
def page(b,w,h,dark=False,rm=False,sp=1):
    c=b.new_context(viewport={'width':w,'height':h},color_scheme='dark' if dark else 'light',reduced_motion='reduce' if rm else 'no-preference')
    c.route(re.compile('fonts\\.(googleapis|gstatic)\\.com'),route)
    c.add_init_script(f'window.palSpeed={sp}');g=c.new_page();g.errs=[];g.on('pageerror',lambda e:g.errs.append(str(e)));g.on('console',lambda m:m.type=='error' and g.errs.append(m.text));g.goto(URL);g.wait_for_timeout(900);return g
def launch(p):return p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
