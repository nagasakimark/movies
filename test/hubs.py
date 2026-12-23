from ui import *
import sys
with P() as p:
    for w,h,t in [(1366,598,'a'),(1366,768,'b'),(390,844,'c')]:
        br,g=start(p,w,h); g.wait_for_selector('.start .btn.huge'); g.wait_for_timeout(1500); S=lambda n:g.screenshot(path=f'shots/k{t}{n}.png'); S(0)
        g.evaluate("()=>{const s=__a.S();s.grade=6;s.name=['blue','penguin'];s.tickets=300;s.fans=5210;s.stars=['max','luna','zoe','betty','robo','finn'];s.decor=[]}"); g.evaluate("__a.hub()"); g.wait_for_timeout(4500); S(1); print(g.evaluate('[__a.G.mode,__a.G.cv.style.cssText,__a.G.st.R.info.render.frame,__a.G.lot.t]'))
        g.evaluate("__a.S().decor=['flowers','camera','shark','wheel','coaster','castle','haunted','dino']"); g.evaluate("__a.hub(0,1)"); g.wait_for_timeout(5000); S(2); g.evaluate("__a.shop()"); g.wait_for_timeout(2500); S(3); print(g.errs); br.close()
