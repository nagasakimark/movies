from ui import *
import random,sys
w,h,types,seed=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3].split(','),int(sys.argv[4]); tag=sys.argv[5]; random.seed(seed)
with P() as p:
    br,g=start(p,w,h,touch=True); g.wait_for_selector('.start .btn.huge'); S=lambda n:g.screenshot(path=f'shots/{tag}{n}.png'); g.wait_for_timeout(500); S('0'); tap(g,'.start .btn.huge'); S('1'); tap(g,'.grade',int(sys.argv[6]) if len(sys.argv)>6 else 2,1500); S('2'); tap(g,'.btn.go',0,1500); S('3'); tap(g,'.spot.film',0,1500); S('4'); tap(g,'.rq',1,1500); S('5'); tap(g,'.cast .btn.huge',0,1500); S('6')
    vis="(s)=>[...document.querySelectorAll(s)].filter(x=>!x.disabled&&x.getClientRects().length).length"
    for k,t in enumerate(types):
        if k: g.evaluate("(t)=>{__a.S().help='';__a.make({type:t,star:['max','luna','zoe','betty'][Math.random()*4|0],lines:[]})}",t); g.wait_for_timeout(1500)
        n=0; shots=0
        while g.evaluate("__a.G.C.film.lines.length")<5 and n<140:
            n+=1; st=g.evaluate("document.querySelector('.comp')?.dataset.step+(document.querySelector('.rolling')?'R':'')")
            if st.endswith('R') or st=='undefined': g.wait_for_timeout(400); continue
            if st=='pat': c=g.evaluate(vis,'.pats .card'); tap(g,'.pats .card',random.randrange(c),350)
            elif st=='slot':
                q=g.evaluate(vis,'.whob'); 
                if q and random.random()<.4: tap(g,'.whob',random.randrange(q),200)
                q=g.evaluate(vis,'.comp .tab'); 
                if q: tap(g,'.comp .tab',random.randrange(q),250)
                if shots<2: S(f'{t}s{shots}'); shots+=1
                c=g.evaluate(vis,'.words button.card'); tap(g,'.words button.card',random.randrange(c),350)
            elif st=='more':
                c=g.evaluate(vis,'.mini .card'); 
                if c and random.random()<.6: tap(g,'.mini .card',random.randrange(c),250)
                tap(g,'.btn.go',0,500)
            elif st=='build':
                if random.random()<.25: tap(g,'.pool button',0,150); tap(g,'.pool button',0,150); tap(g,'.btn.go',0,900) if g.evaluate(vis,'.btn.go') else 0
                while g.evaluate(vis,'.rail button'): tap(g,'.rail button',0,60)
                for b in g.evaluate("__a.G.C.answer()"): g.evaluate("(b)=>{const e=[...document.querySelectorAll('.pool button')].find(x=>x.textContent===b);e?e.click():console.warn('no block '+b)}",b)
                g.wait_for_timeout(200); tap(g,'.btn.go',0,500)
        g.wait_for_function("document.querySelector('.fin')&&!document.querySelector('.fin').disabled",timeout=90000); print(t,n,g.evaluate("JSON.stringify(__a.G.C.film.lines.map(l=>[l.p,l.s,l.o||l.w,l.adj,l.by].join(' ')))")); S(t+'w'); tap(g,'.fin',0,1500); S(t+'t'); tap(g,'.genre',random.randrange(6),200); tap(g,'.fin',0,9500); S(t+'p'); g.evaluate("document.querySelector('.pctl .seg button').click()"); g.wait_for_selector('.pctl .fin',timeout=150000); S(t+'e'); tap(g,'.pctl .fin',0,1000); g.wait_for_selector('.report .bar:not(.hid)',timeout=60000); g.wait_for_timeout(400); S(t+'r'); tap(g,'.report .fin',0,1000); S(t+'z'); tap(g,'.pbox',random.randrange(3),2600); print(g.evaluate("document.body.dataset.s"))
    miss=g.evaluate("""()=>{const o=new Set();document.querySelectorAll('*').forEach(e=>{for(const n of e.childNodes)if(n.nodeType===3&&/[\\u4e00-\\u9fff]/.test(n.data))o.add(n.data)});return [...o]}""")
    print('kanji',miss,'errs',g.errs); br.close()
