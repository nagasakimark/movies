# one picture of every important screen:  look.py W H tag
from robot import *
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
O="const P=__a.plot,O=t=>P.makeOrder(t,{ok:()=>1,known:()=>0,g:9});"
L=[('result',O+"const f=__a.randomFilm('star',5);f.title={t:'st'};f.genre='comedy';f.order=O('star');__a.show.result(f,document.createElement('canvas'),{done(){}})",7000),('choose',"__a.choose()",1500),('last',"__a.S().story.last=1;__a.S().ch=5;__a.hub();setTimeout(()=>document.querySelector('.cta')?.click(),400)",2500),('shop',"__a.S().ch=1;__a.shop()",2500),('records',"__a.records()",1500),('notes',"__a.records(2)",1500),('lost',"__a.lost()",2500),('theater',"__a.theater()",1500),('one',"document.querySelector('.pst').click()",900),('prize',"__a.show.prizeScreen({done(){}})",1500),('rank',"0",1),('write',O+"__a.make({type:'travel',star:'max',order:O('travel'),lines:[{p:'welcome',o:'at Japan'}]})",3000),('party',O+"__a.make({type:'party',star:'max',order:O('party'),lines:[]})",2500),('rush',"__a.rush(()=>{})",1500),('teacher',"__a.teacherPage()",1200)]
with P() as p:
    br,g=start(p,W,H,touch=True); g.wait_for_selector('#boot',state='detached'); g.evaluate("()=>{const S=__a.S();S.grade=5;S.name=['pink','panda'];S.story={pro:1};S.n=6;S.tickets=300;for(let i=0;i<5;i++){const f=__a.randomFilm('star',5);f.title={t:'st'};f.stars=3+i%3;f.aud=999;S.films.push(f)};window.__fast=3}")
    for n,js,ms in L:
        if len(sys.argv)>4 and n not in sys.argv[4:]: continue
        try: g.evaluate("()=>{"+js+"}"); g.wait_for_timeout(ms); g.screenshot(path=f'shots/{tag}_{n}.png'); print(n,g.evaluate("""()=>{const o=[];document.querySelectorAll('#ui *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>innerWidth+3||r.left<-3)&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('.live,.spots,.strip,.stage,.rays,.tabs'))o.push(e.className||e.tagName)});return [...new Set(o)].slice(0,6)}"""))
        except Exception as e: print(n,'ERR',str(e)[:200])
    print(g.errs); br.close()
