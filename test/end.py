from ui import *
with P() as p:
    br,g=start(p); g.wait_for_selector('.start .btn.huge'); g.wait_for_timeout(800); S=lambda n:g.screenshot(path=f'shots/{n}.png')
    g.evaluate("()=>{const s=__a.S();s.grade=6;s.name=['blue','penguin'];s.pats={}}")
    g.evaluate("""()=>{const f={type:'big',star:'luna',lines:[{p:'went',o:'at beach'},{p:'saw',o:'shark',adj:'red'},{p:'ate',s:'shark',o:'me'},{p:'was',w:'scary'}]};__a.make(f)}"""); g.wait_for_timeout(3000); S('c1')
    g.evaluate("document.querySelectorAll('.cell')[2].click()"); g.wait_for_timeout(500); S('c2'); tap(g,'.linemenu .btn.teal',0,300); g.wait_for_timeout(9000)
    for i in range(4):
        g.evaluate("(i)=>document.querySelectorAll('.cell')[i].click()",i); g.wait_for_timeout(300); tap(g,'.linemenu .btn.teal',0,300); g.wait_for_function("!document.querySelector('.fin').disabled",timeout=90000)
    tap(g,'.fin',0,2500); S('c3'); tap(g,'.fin',0,2600); S('c4'); g.wait_for_selector('.tcard.on',timeout=30000); g.wait_for_timeout(1500); S('c5')
    g.wait_for_selector('.subs.on',timeout=30000); g.wait_for_timeout(1500); S('c6'); g.wait_for_selector('.tcard.end',timeout=90000); g.wait_for_timeout(4200); S('c7'); g.wait_for_selector('.pctl .fin',timeout=30000); tap(g,'.pctl .fin',0,3000); S('c8'); g.wait_for_selector('.report .bar:not(.hid)',timeout=60000); g.wait_for_timeout(500); S('c9'); tap(g,'.report .btn.white',0,800); S('c10'); tap(g,'.x',0,500); tap(g,'.report .fin',0,2500); S('c11'); tap(g,'.pbox',0,800); S('c12'); g.wait_for_selector('.hub',timeout=9000); g.wait_for_timeout(2500); S('c13')
    print(g.evaluate("JSON.stringify(__a.S()).length"), g.errs); br.close()
