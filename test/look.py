from ui import *
with P() as p:
    br,g=start(p); g.wait_for_selector('.start .btn.huge'); g.wait_for_timeout(800); S=lambda n:g.screenshot(path=f'shots/q{n}.png')
    g.evaluate("()=>{const s=__a.S();s.grade=6;s.name=['blue','penguin'];s.pats={}}"); g.evaluate("__a.choose()"); g.wait_for_timeout(2500); S(1); tap(g,'.rq',0,2500); S(2)
    g.evaluate("__a.make({type:'big',star:'luna',lines:[]})"); g.wait_for_timeout(3500); S(3); tap(g,'.pats .card',2,1800); S(4); tap(g,'.words .card',3,1300); S(5); tap(g,'.btn.go',0,3800); S(6)
    g.evaluate("""()=>{const f={type:'big',star:'luna',lines:[{p:'went',o:'at beach'},{p:'saw',o:'shark',adj:'red'},{p:'ate',s:'shark',o:'me'},{p:'was',w:'scary'}]};__a.make(f)}"""); g.wait_for_timeout(2500); S(7)
    br.close()
