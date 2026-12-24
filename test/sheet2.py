# props.py / set pictures: sheet2.py props|sets OUT
from ui import *
import subprocess
kind,out=sys.argv[1:3]
subprocess.run(['node','build.mjs',f'test/{kind}.js',f'shots/{kind}.js'],check=True); open(f'shots/{kind}.html','w').write(f'<!doctype html><body style="margin:0"><script src="{kind}.js"></script>')
with P() as p:
    br,g=start(p,1600,900,f'shots/{kind}.html'); print(g.evaluate("(a)=>show(a)",sys.argv[3] if len(sys.argv)>3 else None)); g.screenshot(path=f'shots/{out}.png'); br.close()
