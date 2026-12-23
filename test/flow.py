from ui import *
with P() as p:
    br,g=start(p); g.wait_for_selector('.start .btn.huge'); S=lambda n:g.screenshot(path=f'shots/{n}.png')
    g.evaluate("()=>{const s=__a.S();s.grade=6;s.name=['pink','dinosaur'];s.stars=['max','luna','zoe','betty','robo'];s.pats={saw:{card:3},went:{card:2}};s.n=3}")
    g.evaluate("__a.make({type:'big',star:'robo',lines:[{p:'saw',o:'shark'},{p:'ate',s:'shark',o:'me'},{p:'was',w:'scary'}]})"); g.wait_for_timeout(2500)
    # delete line 1 : the shark must still work
    g.evaluate("document.querySelectorAll('.cell')[0].click()"); g.wait_for_timeout(300); tap(g,'.linemenu .btn.white',0,900); print(g.evaluate("JSON.stringify(__a.G.C.film.lines)")); g.evaluate("document.querySelectorAll('.cell')[0].click()"); g.wait_for_timeout(300); tap(g,'.linemenu .btn.teal',0,2500); S('e1'); g.wait_for_timeout(4000)
    # edit line 2
    g.evaluate("document.querySelectorAll('.cell')[1].click()"); g.wait_for_timeout(300); tap(g,'.linemenu .btn.blue',0,900); S('e2'); tap(g,'.round',0,500); S('e3'); 
    # write a block line
    g.evaluate("document.querySelectorAll('.cell')[1].click()"); g.wait_for_timeout(300); tap(g,'.linemenu .btn.blue',0,500); g.evaluate("document.body.dataset.x=1"); 
    while g.evaluate("document.querySelector('.comp').dataset.step")!='pat': tap(g,'.round',0,300)
    tap(g,'.pats .card',1,600); tap(g,'.words .card',4,600); S('e4'); tap(g,'.btn.go',0,600); S('e5')
    for i in range(3):
        for k in range(2): tap(g,'.pool button',0,120)
        tap(g,'.btn.go',0,1300)
    S('e6'); print(g.evaluate("document.querySelector('.tip')?.textContent")); tap(g,'.bar .btn.white',0,600); S('e7')
    # sequel, lost script to the end, code round trip
    r=g.evaluate("""()=>{const s=__a.S();const f=__a.randomFilm('big',5);f.title={t:'an',a:'red',b:'shark'};f.genre='horror';s.films.push({...f,stars:4,id:'q'});return 1}"""); g.evaluate("__a.lost()")
    for i in range(4):
        g.wait_for_selector('.pool',timeout=60000); g.wait_for_timeout(400)
        for b in g.evaluate("__a.G.C.answer()"): g.evaluate("(b)=>{const e=[...document.querySelectorAll('.pool button')].find(x=>x.textContent===b);e?e.click():console.warn('no block '+b)}",b)
        if i==1: S('e8')
        tap(g,'.btn.go',0,1000)
    g.wait_for_selector('.full',timeout=30000); g.wait_for_timeout(500); S('e9'); print(g.evaluate("__a.S().tickets"))
    g.evaluate("__a.make({type:'big',star:'robo',lines:[]})"); g.wait_for_timeout(700); g.evaluate("__a.choose()"); g.wait_for_timeout(1500); S('e10')
    print(g.errs); br.close()
