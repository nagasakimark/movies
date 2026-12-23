# the alphabet lesson link: a new student, then the sign shop, with mistakes
from robot import *
W,H=int(sys.argv[1]),int(sys.argv[2])
with P() as p:
    br,g=start(p,W,H,touch=True,q='?u=lt2-u6'); g.wait_for_selector('#boot',state='detached'); g.evaluate("window.__fast=3"); b=Bot(g,'let',3); g.wait_for_timeout(600)
    b.tap('.btn.huge',0,900)
    for _ in range(40):
        s=b.scr(); print(s,end=' ')
        if s=='signs': break
        if s=='talk': b.talk()
        elif s=='setup': b.tap('.setup .grades button, .setup .gr, .grade button',0,500) if b.n('.setup .grades button, .setup .gr, .grade button') else b.tap('.setup .btn.red, .setup .btn.huge',0,800)
        elif s=='hub': b.shot('hub'); b.tap('.today',0,600)
        else: b.tap('.btn.red',0,600)
    b.shot('start'); b.tap('.smode',0,500); n=0
    while b.scr()=='signs' and n<300:
        n+=1; w=g.evaluate("__a.G.sg")
        if not w: g.wait_for_timeout(150); continue
        if n%7==0: g.evaluate("(w)=>[...document.querySelectorAll('.tile:not(.gone)')].find(x=>x.dataset.l!==w)?.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))",w); g.wait_for_timeout(60); b.shot('wrong')
        if n==30: b.shot('mid')
        g.keyboard.press(w) if n%2 else g.evaluate("(w)=>[...document.querySelectorAll('.tile:not(.gone)')].find(x=>x.dataset.l===w)?.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))",w); g.wait_for_timeout(50)
    b.check(); g.wait_for_timeout(500); b.shot('end'); print(n,b.scr(),g.evaluate("JSON.stringify([__a.S().tickets,__a.S().sg,__a.S().lt])")); b.tap('.rend .btn.red',0,800); print(b.scr(),g.errs,b.kanji); br.close()
