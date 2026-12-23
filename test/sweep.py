import sys
from playwright.sync_api import sync_playwright as P
a,b=int(sys.argv[1]),int(sys.argv[2])
with P() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=br.new_page(viewport=dict(width=320,height=200));g.set_default_timeout(590000)
    g.on('pageerror',lambda e:print('ERR',e));g.set_content('<body></body>');g.add_script_tag(path='shots/sweep.js')
    r=g.evaluate(f'sweep({a},{b})');print(g.evaluate('total'),len(r));print('\n'.join(r[:40]))
