from robot import *
import sys,time
w,h,grade,films,seed,tag=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),sys.argv[6]; fast=float(sys.argv[7]) if len(sys.argv)>7 else 4
with P() as p:
    br,g=start(p,w,h,touch=True); g.wait_for_selector('.start .btn.huge'); g.evaluate(f"window.__fast={fast}"); b=Bot(g,tag,seed); t0=time.time(); g.wait_for_timeout(700); b.shot('start'); b.tap('.start .btn.huge',0,600); b.shot('grade'); b.tap('.grade',grade,900); b.shot('name'); b.tap('.btn.go',0,900); b.shot('talk'); b.talk(); g.wait_for_timeout(900); b.shot('hub0')
    for i in range(films):
        if g.evaluate("!!document.querySelector('.cta')") :
            b.shot('hubcta'); fin=g.evaluate("__a.S().ch>=5"); b.tap('.cta',0,900)
            if fin: b.talk(); b.shot('last'); b.tap('.fincho .ft',b.r.randrange(3),900); b.film(6); b.after(); print('ENDING done',g.evaluate("__a.S().done")); g.wait_for_timeout(600); b.shot('hubend'); break
            for _ in range(3):
                b.talk(); g.wait_for_timeout(300); b.premiere(); b.interview(); g.wait_for_selector('.judge .bar:not(.hid) .btn',timeout=60000); b.shot('judge',False)
                if b.n('.judge .fin'): b.tap('.judge .fin',0,700); break
                print('  lost the battle, again'); b.shot('lost'); b.tap('.judge .btn.teal' if _<2 else '.judge .btn.red',0,700)
            b.after(); print('chapter',g.evaluate("__a.S().ch"),'films',g.evaluate("__a.S().n"),f'{time.time()-t0:.0f}s'); g.wait_for_timeout(500); continue
        b.shot(f"hub{g.evaluate('__a.S().ch')}"); b.tap('.spot.film',0,900); b.check(); b.shot(f"choose{i}" if i<3 else 'choose'); b.tap('.rq',b.r.randrange(3),700); b.shot('cast'); b.tap('.cast .btn.huge',0,900); b.film(b.r.choice([4,5,6])); b.after(); print(i,g.evaluate("JSON.stringify([__a.S().ch,__a.S().cs,__a.S().n,__a.S().tickets,__a.S().fans,__a.S().qa])"),f'{time.time()-t0:.0f}s')
    print('kanji',b.kanji,'errs',g.errs); print(g.evaluate("JSON.stringify(__a.S()).length")); br.close()
