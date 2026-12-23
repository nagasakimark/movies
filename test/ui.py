# drives the real page. usage: ui.py WxH script.py-ish steps file
import sys, re
from playwright.sync_api import sync_playwright as P
import http.server, threading, functools, os
ROOT=os.environ.get('ROOT','/home/claude/movies'); os.chdir(ROOT) 
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q); threading.Thread(target=srv.serve_forever,daemon=True).start(); URL=f'http://127.0.0.1:{srv.server_port}/'
def start(p,w=1366,h=598,q='',touch=False):
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
    g=br.new_page(viewport=dict(width=w,height=h),has_touch=touch); g.set_default_timeout(60000); g.errs=[]
    g.on('pageerror',lambda e:(g.errs.append(str(e)),print('ERR',str(e)[:600]))); g.on('console',lambda m:print('LOG',m.text[:300]) if m.type in('error','warning') and 'GL Driver' not in m.text and 'texImage3D' not in m.text else None)
    g.goto(URL+q); return br,g
def tap(g,sel,n=0,ms=700):
    ok=g.evaluate("([s,n])=>{const e=[...document.querySelectorAll(s)].filter(x=>!x.disabled&&x.getClientRects().length)[n];if(!e)return 0;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);if(t&&!e.contains(t)&&!t.contains(e))console.warn('covered:',s,'by',t.className||t.tagName);e.click();return 1}",[sel,n])
    if not ok: print('MISSING',sel,n)
    g.wait_for_timeout(ms); return ok
