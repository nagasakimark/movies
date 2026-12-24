# near.py OUT cols full mood id id ...
from ui import *
import subprocess
out,cols,full,mood,*ids=sys.argv[1:]
subprocess.run(['node','build.mjs','test/near.js','shots/near.js'],check=True); open('shots/near.html','w').write('<!doctype html><body><script src="near.js"></script>')
with P() as p:
    br,g=start(p,1600,960,'shots/near.html'); print(g.evaluate("([i,c,f,m])=>near(i,c,f,m)",[ids,int(cols),int(full),mood])); g.screenshot(path=f'shots/{out}.png'); br.close()
