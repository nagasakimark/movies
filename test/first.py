from ui import *
with P() as p:
    br,g=start(p); g.wait_for_selector('.start .btn.huge'); g.wait_for_timeout(2500); S=lambda n:g.screenshot(path=f'shots/{n}.png'); S('a1'); tap(g,'.start .btn.huge',0,1200); S('a2'); tap(g,'.grade.red',0,4000); S('a3'); tap(g,'.btn.go',0,3000); S('a4'); tap(g,'.spot.film',0,3000); S('a5'); tap(g,'.rq',0,3000); S('a6'); print(g.evaluate('__a.G.st.lv'))
    br.close()
