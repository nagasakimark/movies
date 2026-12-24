# shared film (quiz + guess + class quiz), lost script, prop room, unit link, draft, shop order
from robot import *
import sys
w,h=int(sys.argv[1]),int(sys.argv[2]); tag=sys.argv[3]
def setup(g): g.evaluate("()=>{const S=__a.S();S.grade=6;S.name=['blue','penguin'];S.story={pro:1,trush:1,tshop:1,tscripts:1};S.n=6;S.ch=2;S.tickets=300;window.__fast=6}")
with P() as p:
    br,g=start(p,w,h,touch=True); g.wait_for_selector('#boot',state='detached'); setup(g); b=Bot(g,tag,3)
    code=g.evaluate("(()=>{const f=__a.randomFilm('riddle',5);f.star='zoe';f.genre='comedy';f.title={t:'fx',a:'who'};f.studio=['red','cat'];return __a.enc(f)})()"); br2,g2=start(p,w,h,'#f='+code,touch=True); g2.wait_for_selector('.gst .btn.huge'); g2.evaluate("window.__fast=6"); c=Bot(g2,tag+'g',4); g2.wait_for_timeout(600); c.shot('guest'); c.tap('.gst .btn.huge',0,500); c.premiere(); g2.wait_for_timeout(700); print('guest ->',c.scr()); c.shot('vote'); c.tap('.votes .card',1,200); c.tap('.topbar .btn.gold',0,800); c.interview(); g2.wait_for_timeout(700); print('quiz ->',c.scr(),g2.errs); br2.close()
    g.evaluate("__a.lost()"); 
    for _ in range(140):
        g.wait_for_timeout(300)
        if b.n('.full .btn.gold'): break
        if b.n('.pool button'): b.shot('lost'); b.blocks("__a.G.C.answer()",'.pool button'); b.tap('.btn.go',0,300) if b.n('.btn.go') else 0
    b.shot('lostend'); print('lost', g.evaluate("__a.S().lost")); b.check()
    g.evaluate("__a.rush(()=>__a.hub())"); g.wait_for_timeout(500); g.evaluate("window.__fast=1"); b.shot('rush0'); b.tap('.ready .btn',0,300)
    for _ in range(220):
        r=g.evaluate("()=>{const t=document.querySelector('.order p')?.textContent;return document.querySelector('.rend')?'end':t}")
        if r=='end': break
        g.evaluate("()=>{const w=__a.rushWant?.();const it=[...document.querySelectorAll('.item')].find(x=>x.dataset.k===w&&x.getBoundingClientRect().left<innerWidth-60);it?.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}"); g.wait_for_timeout(260); b.shot('rush1') if _==14 else 0
    b.shot('rushend'); print('rush',g.evaluate("__a.S().rush")); b.tap('.rend .btn.red',0,900); print(b.scr()); g.evaluate("window.__fast=6")
    g.evaluate("__a.shop()"); g.wait_for_timeout(700); b.tap('.shopg .card',3,700); b.shot('order'); a=g.evaluate("[...document.querySelectorAll('.ordr .pool .chip')].map(x=>x.textContent)"); sen=next(["I'd","like",x,y,'please.'] for x in a for y in a if x in('a','an') and y not in("I'd",'like','please.',x)) if any(x in('a','an') for x in a) else ["I'd",'like']+[x for x in a if x not in("I'd",'like','please.')]+['please.']
    for t in sen: g.evaluate("(t)=>[...document.querySelectorAll('.ordr .pool button')].find(x=>x.textContent===t)?.click()",t)
    g.wait_for_timeout(1500); print('decor',g.evaluate("JSON.stringify([__a.S().decor,__a.S().tickets])")); b.shot('shop'); b.check(); print('kanji',b.kanji,g.errs); br.close()
    # lesson links: a new student goes straight to customers for that unit, and a half-made film can be opened again
    for u in ('nh6-u3','lt1-u7','nh5-u4'):
        br,g=start(p,w,h,'?u='+u,touch=True); g.wait_for_selector('.start .btn.huge'); g.evaluate("window.__fast=6"); b=Bot(g,tag+u,5); b.tap('.start .btn.huge',0,600); b.tap('.grade',0,700) if b.n('.grade') else 0; b.tap('.btn.go',0,900); b.talk(); g.wait_for_timeout(700); b.shot('unit'); print(u,b.scr(),g.evaluate("[...document.querySelectorAll('.och .en')].map(x=>x.textContent).join()")); b.tap('button.oc' if b.n('button.oc') else '.oc.one .btn.red',0,900)
        for _ in range(2):
            b.tap('.faces .card',1,300) if b.n('.faces .card') else 0; b.tap('.faces ~ .bar .btn, .bar .btn.go',0,700) if b.n('.bar .btn.go') else 0
        g.wait_for_timeout(500); g.evaluate("(()=>{const f=__a.G.C.film,o=f.order;const l=__a.plot;})()"); st=g.evaluate("document.querySelector('.comp').dataset.step")
        for _ in range(60):
            if g.evaluate("__a.G.C.film.lines.length")>=2: break
            st=g.evaluate("document.querySelector('.comp').dataset.step")
            if st=='slot': b.tap('.ans8 .card',b.r.randrange(b.n('.ans8 .card')),250)
            elif st=='read': g.evaluate("document.querySelectorAll('.read .chip').forEach(c=>c.click())"); g.wait_for_timeout(400)
            else: g.wait_for_timeout(300)
        n=g.evaluate("__a.G.C.film.lines.length"); w0=g.evaluate("JSON.stringify(__a.G.C.film.order.w)"); g.evaluate("__a.hub()"); g.wait_for_timeout(500); g.evaluate("__a.choose()"); g.wait_for_timeout(500); print('  draft button',b.n('.topbar .btn.gold')); b.tap('.topbar .btn.gold',0,900); b.shot('draft'); print('  ',b.scr(),n,'->',g.evaluate("__a.G.C.film.lines.length"),'same wishes',w0==g.evaluate("JSON.stringify(__a.G.C.film.order.w)"),g.errs); br.close()
