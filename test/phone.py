from robot import *
import sys
w,h,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
J={
'hub':"S.ch=1;S.cs=30;S.n=5;S.trend={g:'love',n:2};S.today='New Horizon 6 Unit 7';S.films.push(__a.randomFilm('me',4));__a.hub()",
'choose':"S.n=3;S.ch=1;__a.choose()",'write':"__a.make({type:'big',star:'zoe',req:null,goals:['n:5','a:1'],lines:[]})",'treasure':"__a.make({type:'treasure',star:'zoe',map:1,goals:['n:4','v:2'],lines:[]})",'riddle':"__a.make({type:'riddle',star:'zoe',hide:'fox',goals:['n:4','v:2'],lines:[]})",
'iv':"const f=__a.randomFilm('big',5);__a.interview(f,{done(){}})",'talk':"__a.talk([['meow','I am good at movies. I am the best!','わたしは えいがが とくい。','cool']],{cast:['biff','me','meow']})",'rush':"__a.rush(()=>{});setTimeout(()=>document.querySelector('.ready .btn').click(),500)",
'cast':"S.n=3;__a.choose();setTimeout(()=>document.querySelector('.rq').click(),500)",'box':"const f=__a.randomFilm('big',5);f.title={t:'st'};f.aud=2000;f.id='q';__a.show.boxScreen(f,()=>{})",'credits':"for(let i=0;i<4;i++){const f=__a.randomFilm('big',5);f.title={t:'st'};S.films.push(f)}window.__fast=2;__a.story.credits(()=>{})",'notes':"for(let i=0;i<4;i++){const f=__a.randomFilm('big',5);f.title={t:'st'};f.stars=3;S.films.push(f)}__a.records(2)",'order':"S.tickets=300;__a.shop();setTimeout(()=>document.querySelectorAll('.shopg .card')[5].click(),500)"}
only=sys.argv[4].split(',') if len(sys.argv)>4 else list(J)
with P() as p:
    for k in only:
        br,g=start(p,w,h,touch=True); g.wait_for_selector('#boot',state='detached',timeout=60000); g.evaluate("async()=>{const S=__a.S();S.grade=6;S.name=['blue','penguin'];S.story={pro:1,trush:1,tshop:1,tscripts:1,b1:1};"+J[k]+"}"); g.wait_for_timeout(7000 if k=='credits' else 4200 if k in('rush','box') else 3000); g.screenshot(path=f'shots/{tag}_{k}.png')
        o=g.evaluate("()=>[...document.querySelectorAll('#ui button, #ui .panel, #ui .card')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+2||r.left<-2)&&!e.closest('.belt,.strip,.shopg,.subj')}).map(e=>e.className).slice(0,5)"); print(k,'outside:',o,g.errs); br.close()
