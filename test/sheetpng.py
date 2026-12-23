import sys
from PIL import Image
out=sys.argv[1]; names=sys.argv[2:]; w=900; cols=2
ims=[Image.open(f'shots/{n}.png').convert('RGB') for n in names]; h=int(ims[0].height*w/ims[0].width); r=(len(ims)+cols-1)//cols
if ims[0].height>ims[0].width: w=440; cols=4; h=int(ims[0].height*w/ims[0].width); r=(len(ims)+cols-1)//cols
s=Image.new('RGB',(w*cols+8*(cols-1),(h+8)*r),'#000')
for i,m in enumerate(ims): s.paste(m.resize((w,h),Image.LANCZOS),((i%cols)*(w+8),(i//cols)*(h+8)))
s.save(f'shots/{out}.png')
