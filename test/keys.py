# typing mode, every film type
from robot import *
with P() as p:
    br,g=start(p,1366,598,touch=True); g.wait_for_selector('#boot',state='detached'); g.evaluate("()=>{const S=__a.S();S.grade=6;S.name=['blue','penguin'];S.story={pro:1};S.n=6;S.ch=5;S.done=1;S.help='key';window.__fast=8}"); b=Bot(g,'key',5,good=.7)
    for t in ['big','riddle','party','me','cm','mem','test','star','travel','day','nature']:
        g.evaluate("(t)=>{__a.make({type:t,star:'zoe',...(t==='riddle'?{hide:'bear'}:{}),goals:['n:4','k:2'],lines:[]})}",t); g.wait_for_timeout(700); b.write(4)
    g.evaluate("()=>{const S=__a.S();S.help='';for(const p in {went:1,saw:1,ate:1,was:1,had:1,made:1,played:1,enjoyed:1,watched:1,wasw:1,dream:1,stunt:1})S.pats[p]={card:3,block:3};__a.make({type:'big',star:'max',lines:[]})}"); g.wait_for_timeout(700); b.seen.discard('key'); b.tag='autokey'; b.write(4); print(g.errs,b.kanji); br.close()
