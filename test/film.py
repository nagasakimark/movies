from ui import *
import json,sys
with P() as p:
    br,g=start(p); g.wait_for_selector('.start .btn.huge'); g.wait_for_timeout(800); S=lambda n:g.screenshot(path=f'shots/{n}.png')
    g.evaluate("()=>{const s=__a.S();s.grade=6;s.name=['blue','penguin'];s.pats={}}"); g.evaluate("__a.make({type:'big',star:'luna',lines:[]})"); g.wait_for_timeout(4000); S('b1')
    def wait_done():
        g.wait_for_function("document.querySelector('.comp')?.dataset.step==='pat'&&!document.querySelector('.rolling')",timeout=90000); g.wait_for_timeout(500)
    tap(g,'.pats .card',0,2500); S('b2'); tap(g,'.words .card',0,1200); S('b3'); tap(g,'.btn.go',0,2600); S('b4'); wait_done(); S('b5')
    tap(g,'.pats .card',1,2000); tap(g,'.words .card',7,1500); S('b6'); tap(g,'.mini .card',2,600); tap(g,'.btn.go',0,500); wait_done()
    tap(g,'.pats .card',1,1500); S('b7'); tap(g,'.tab',2,600);tap(g,'.words .card',1,1500); tap(g,'.btn.go',0,800); S('b8')
    # wrong order on purpose
    n=g.evaluate("document.querySelectorAll('.pool button').length"); 
    for i in range(n): tap(g,'.pool button',0,150)
    S('b9'); tap(g,'.btn.go',0,1100); S('b10')
    br.close()
