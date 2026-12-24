# a robot student.  knows every screen and plays the whole story
from ui import *
import random
VIS="(s)=>[...document.querySelectorAll(s)].filter(x=>!x.disabled&&x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden').length"
class Bot:
    def __init__(s,g,tag,seed=1,shots=True,good=.8): s.g=g; s.tag=tag; s.r=random.Random(seed); s.on=shots; s.k=0; s.good=good; s.seen=set(); s.kanji=set()
    def shot(s,n,once=True):
        if not s.on or (once and n in s.seen): return
        s.seen.add(n); s.g.screenshot(path=f'shots/{s.tag}_{n}.png')
    def n(s,q): return s.g.evaluate(VIS,q)
    def tap(s,q,i=0,ms=300): return tap(s.g,q,i,ms)
    def scr(s): return s.g.evaluate("document.body.dataset.s")
    def check(s):
        for t in s.g.evaluate("""()=>{const o=new Set();document.querySelectorAll('#ui *').forEach(e=>{for(const n of e.childNodes)if(n.nodeType===3&&/[\\u4e00-\\u9fff]/.test(n.data))o.add(n.data)});return [...o]}"""): s.kanji.add(t)
    def talk(s):
        for _ in range(60):
            if s.scr()!='talk' or s.n('.qpan'): return
            if s.n('.asks .ans'): s.shot('ask'); s.tap('.asks .ans',s.r.randrange(2),500)
            elif s.n('.dlg'): s.g.evaluate("document.querySelector('.dlg')?.click()"); s.g.wait_for_timeout(450)
            else: s.g.wait_for_timeout(300)
    def write(s,lines=5):
        g=s.g; guard=0
        while guard<300:
            guard+=1; st=g.evaluate("document.querySelector('.comp')?.dataset.step||''"); C='.ans8 .card'
            if st=='full': break
            if st=='roll': g.wait_for_timeout(250); continue
            s.check(); ty=g.evaluate("__a.G.C?.film?.type")
            if st=='star':
                if s.n('.maps .card'): s.shot('maps'); s.tap('.maps .card',s.r.randrange(s.n('.maps .card')),700)
                elif s.n('.faces .card'): s.shot('star'); s.tap('.faces .card',s.r.randrange(s.n('.faces .card')),300); s.tap('.btn.go',0,700)
                else:
                    s.shot('hide'); q=g.evaluate("[...document.querySelectorAll('.ans8 .card')].findIndex(x=>{const t=document.querySelector('.wb p').textContent;return t.toLowerCase().includes(x.querySelector('.en').textContent.slice(0,-1))})"); s.tap(C,q if q>=0 and s.r.random()<s.good else s.r.randrange(s.n(C)),700)
            elif st=='pat': s.shot('pat'); s.route()
            elif st=='slot' and s.n('.words button.card'): s.tap('.words button.card',s.r.randrange(s.n('.words button.card')),200)
            elif st=='slot':
                s.shot('slot'); s.shot('slot_'+ty)
                if s.r.random()<.1 and s.n('.lrow .btn.mini'): s.tap('.lrow .btn.mini',0,300); s.shot('more')
                j=g.evaluate("(()=>{const C=__a.G.C,w=C.wish;if(!w||!w.k.includes(C.step))return -1;return [...document.querySelectorAll('.ans8 .card')].findIndex(x=>__a.pickOf(x,w.v[C.step]))})()"); s.tap(C,j if j>=0 and s.r.random()<s.good else s.r.randrange(s.n(C)),250)
            elif st in('more','read'):
                if s.n('.mini .card') and s.r.random()<.5: s.tap('.mini .card',s.r.randrange(s.n('.mini .card')),150)
                if s.n('.ex') and s.r.random()<.5: s.tap('.ex',s.r.randrange(s.n('.ex')),150)
                s.shot('read')
                if s.n('.read .chip'): g.evaluate("document.querySelectorAll('.read .chip').forEach(c=>c.click())"); g.wait_for_timeout(450)
                else: s.tap('.btn.go',0,300)
            elif st=='key':
                s.shot('key'); a=g.evaluate("__a.G.C.answer().join(' ')")
                if s.r.random()>s.good: g.fill('.type',a.replace('a ','',1)[:-3]); s.tap('.btn.go',0,600); s.shot('keycut')
                if g.evaluate("document.querySelector('.comp')?.dataset.step")=='key': g.fill('.type',a); g.wait_for_timeout(120); s.tap('.btn.go',0,400)
            elif st=='build':
                if s.n('.ex') and s.r.random()<.4: s.tap('.ex',s.r.randrange(s.n('.ex')),150)
                if s.r.random()>s.good: s.tap('.pool button',0,60); s.tap('.pool button',0,60) if s.n('.pool button') else 0; s.tap('.btn.go',0,500) if s.n('.btn.go') else 0; s.shot('cut')
                g.wait_for_timeout(100)
                if g.evaluate("document.querySelector('.comp')?.dataset.step!=='build'"): continue
                while s.n('.rail button'): s.tap('.rail button',0,40)
                s.shot('build'); s.blocks("__a.G.C.answer()",'.comp .pool button'); s.tap('.btn.go',0,300) if s.n('.btn.go') else 0
            else: g.wait_for_timeout(200)
        print('   ',g.evaluate("__a.G.C.film.type"),guard,g.evaluate("JSON.stringify(__a.G.C.film.lines.map(l=>[l.p,l.s,l.o,l.x,l.w,l.adj,l.q,l.by].filter(Boolean).join(' ')))"))
    def route(s):
        g=s.g; i=g.evaluate("(()=>{const f=__a.G.C.film,w=__a.walk(f);if(w.on)return 'hby';const m=__a.route2(f);return m[0]?m[0].p+(m[0].w?' '+m[0].w:''):'go'})()"); names={'go':0,'turn':1,'here':2,'hby':3}; p=i.split(' ')[0]; s.g.evaluate("(p)=>{const c=[...document.querySelectorAll('.pats .card')];const en={go:'Go straight.',turn:'Turn',here:'This is the',hby:\"It's by\"}[p];c.find(x=>x.textContent.includes(en))?.click()}",p); g.wait_for_timeout(250)
        if p=='turn': g.evaluate("(w)=>[...document.querySelectorAll('.words .card')].find(x=>__a.pickOf(x,w))?.click()",i.split(' ')[1]); g.wait_for_timeout(250)
        if p=='go' and ' ' in i and s.n('.mini .card'): s.tap('.mini .card',0 if 'two' in i else 1,150)
        if p=='hby': w=g.evaluate("__a.byT(__a.G.C.film)"); g.evaluate("(w)=>[...document.querySelectorAll('.words .card')].find(x=>__a.pickOf(x,w))?.click()",w); g.wait_for_timeout(250)
    def blocks(s,expr,q):
        for b in s.g.evaluate(expr): s.g.evaluate("([b,q])=>{const e=[...document.querySelectorAll(q)].find(x=>x.textContent===b);e?e.click():console.warn('no block '+b)}",[b,q])
        s.g.wait_for_timeout(250)
    def interview(s):
        g=s.g
        for _ in range(120):
            if s.scr()!='talk' or not g.evaluate("!!document.querySelector('.iv')"): return
            s.check()
            if s.n('.qpan .bline .pool button'): s.shot('ivblock'); a=g.evaluate("__a.iv?.a"); s.blocks("__a.blocks(__a.iv.a)",'.qpan .pool button'); g.wait_for_timeout(500)
            elif s.n('.anss .ans'):
                s.shot('iv'); a=g.evaluate("__a.iv.a"); L=g.evaluate("[...document.querySelectorAll('.anss .ans')].map(x=>x.disabled?'':x.textContent)"); j=L.index(a) if s.r.random()<s.good else s.r.choice([i for i,x in enumerate(L) if x]); g.evaluate("(j)=>document.querySelectorAll('.anss .ans')[j].click()",j); g.wait_for_timeout(500); s.shot('ivok')
            else: g.wait_for_timeout(300)
    def premiere(s):
        g=s.g; g.wait_for_timeout(1500); s.shot('prem'); g.evaluate("document.querySelector('.pctl .seg button')?.click()")
        for _ in range(400):
            if s.scr()!='premiere': return
            if s.n('.guess .card'): s.shot('guess'); s.tap('.guess .card',s.r.randrange(3),500)
            if s.n('.pctl .fin'): s.shot('end'); s.tap('.pctl .fin',0,500); return
            g.wait_for_timeout(300)
    def film(s,lines=5):
        g=s.g; g.evaluate("__a.S().read=false"); s.write(); g.wait_for_selector('.full .fin',timeout=60000); s.shot('ready'); s.tap('.full .fin',0,900); s.shot('posters'); s.tap('.pick',s.r.randrange(s.n('.pick')),1100); s.premiere(); s.interview(); g.wait_for_selector('.result .bar:not(.hid)',timeout=60000); g.wait_for_timeout(300); s.check(); s.shot('result'); s.shot('result%d'%g.evaluate("document.querySelectorAll('.result .wlist .ok').length")); s.tap('.result .fin',0,600)
    def after(s):
        g=s.g
        for _ in range(80):
            c=s.scr(); s.check()
            if c=='hub': return
            if c=='prize': s.shot('prize'); s.tap('.pbox',s.r.randrange(s.n('.pbox')),1500)
            elif c=='rankup': g.wait_for_timeout(300); s.shot('rank',False); s.tap('.rankup .huge',0,800)
            elif c=='talk': s.talk()
            elif c=='ending': g.wait_for_timeout(2500); s.shot('credits'); s.tap('.skipb',0,600)
            else: g.wait_for_timeout(300)
