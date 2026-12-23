from ui import *
with P() as p:
    br,g=start(p,q='?teacher'); g.wait_for_selector('.start .btn.huge'); g.wait_for_timeout(500); S=lambda n:g.screenshot(path=f'shots/{n}.png')
    g.evaluate("""()=>{const s=__a.S();s.grade=6;s.name=['blue','penguin'];s.tickets=140;s.decor=['fountain','flowers','dino','wheel'];s.n=6;s.fans=8200;for(const w of ['shark','at beach','me','red','pizza','dog','cat','at space','soccer'])s.words[w]=2;s.pats={went:{n:2,card:1,block:2},saw:{n:1,card:1},ate:{n:3,card:1,block:3,key:1}};
      for(let i=0;i<6;i++){const t=['big','big','travel','nature','day','star'][i],f=__a.randomFilm(t,5);f.title={t:'st'};f.genre=['horror','comedy','adventure','love','action','scifi'][i];f.stars=3+i%3;f.id='x'+i;s.films.push(f)}s.awards=[{s:'The shark ate me.',t:'The Red Shark',n:5}]}""")
    g.evaluate("__a.records()"); g.wait_for_timeout(2500); S('d4'); tap(g,'.topbar .tab',1,700); S('d5'); tap(g,'.topbar .tab',2,700); S('d6')
    g.evaluate("__a.shop()"); g.wait_for_timeout(2500); S('d7'); g.evaluate("__a.teacherPage()"); g.wait_for_timeout(600); S('d9')
    g.evaluate("__a.lost()"); g.wait_for_selector('.pool',timeout=60000); g.wait_for_timeout(700); S('d10')
    g.evaluate("__a.make({type:'big',star:'finn',lines:[]})"); g.wait_for_timeout(1500); tap(g,'.mode',2,700); S('d11'); g.fill('.type','I saw a gian shrk'); g.wait_for_timeout(300); g.evaluate("document.querySelector('.type').dispatchEvent(new Event('input'))"); tap(g,'.btn.go',0,1000); S('d13'); g.fill('.type','I saw a scary dra'); g.wait_for_timeout(900); S('d12'); g.fill('.type','I saw a scary dragon.'); tap(g,'.btn.go',0,3500); S('d14'); 
    g.evaluate("__a.show.awardsShow({done:()=>__a.hub()})"); g.wait_for_timeout(2500); S('d15')
    c=g.evaluate("__a.show.linkOf({type:'big',star:'luna',title:{t:'an',a:'red',b:'shark'},genre:'horror',studio:['blue','penguin'],lines:[{p:'went',o:'at beach'},{p:'saw',o:'shark',adj:'red'}]})"); g.goto('about:blank'); g.goto(c); g.wait_for_selector('.gst',timeout=60000); g.wait_for_timeout(1500); S('d16'); tap(g,'.gst .btn',0,2800); S('d17'); g.wait_for_selector('.subs.on',timeout=40000); g.wait_for_timeout(2500); S('d18'); g.wait_for_selector('.tcard.end',timeout=60000); g.wait_for_timeout(1500); S('d19'); g.wait_for_selector('.pctl .fin',timeout=30000); tap(g,'.pctl .fin',0,2500); S('d20')
    print(g.errs); br.close()
