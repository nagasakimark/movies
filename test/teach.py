from ui import *
with P() as p:
    br,g=start(p,q='?teacher'); g.wait_for_selector('.start .btn.huge'); S=lambda n:g.screenshot(path=f'shots/{n}.png')
    tap(g,'.start .btn.huge',0,600); tap(g,'.grade',2,900); tap(g,'.btn.go',0,1500); tap(g,'.tch',0,600)
    ls=g.evaluate("[0,1].map(i=>{const f=__a.randomFilm(['big','travel'][i],3);f.title={t:'st'};f.genre='comedy';f.studio=['red','cat'];return __a.show.linkOf(f)}).join('\\n')"); g.fill('.code',ls); tap(g,'.panel .btn.white',0,700); S('h1'); tap(g,'.x',0,400); tap(g,'.panel .btn.red',0,9000); S('h2'); g.wait_for_selector('.tcard.end',timeout=90000); g.wait_for_timeout(9000); S('h3'); g.wait_for_selector('.tcard.end',timeout=90000); g.wait_for_function("document.body.dataset.s=='teacher'",timeout=60000)
    # read-aloud
    g.evaluate("__a.show.premiere(Object.assign(__a.randomFilm('nature',3),{title:{t:'st'},genre:'love',studio:['red','cat']}),{read:true,done:()=>__a.hub()})"); g.wait_for_selector('.subs.wait',timeout=30000); g.wait_for_timeout(700); S('h4'); g.mouse.click(600,300); g.wait_for_timeout(1500); S('h5'); g.wait_for_selector('.subs.wait',timeout=30000); g.wait_for_timeout(300); S('h6'); print(g.errs); br.close()
