# contact sheet: cs.py OUT tag name name ...
from PIL import Image
import sys,os
out,tag,*fs=sys.argv[1:]; ims=[f'shots/{tag}_{f}.png' for f in fs]; ims=[i for i in ims if os.path.exists(i)]
a=Image.open(ims[0]).size; W=683 if a[0]>a[1] else 340; H=round(W*a[1]/a[0]); C=2 if a[0]>a[1] else 5
cv=Image.new('RGB',((W+6)*C,(H+6)*((len(ims)+C-1)//C)),'white')
for i,f in enumerate(ims): cv.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),((i%C)*(W+6),(i//C)*(H+6)))
cv.save(f'shots/{out}.png'); print([i.split('_',1)[1] for i in ims])
