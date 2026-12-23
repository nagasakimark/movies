from robot import *
import sys
# jump straight to a screen: dbg.py W H "js to run" name [wait ms] [query]
w,h,js,name=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]; ms=int(sys.argv[5]) if len(sys.argv)>5 else 2500; q=sys.argv[6] if len(sys.argv)>6 else ''
with P() as p:
    br,g=start(p,w,h,q); g.wait_for_selector('#boot',state='detached',timeout=60000); g.evaluate("()=>{const S=__a.S();S.grade=6;S.name=['blue','penguin'];S.story={pro:1};S.sound=false}"); g.evaluate("async()=>{"+js+"}"); g.wait_for_timeout(ms); g.screenshot(path=f'shots/{name}.png'); print(g.errs); br.close()
