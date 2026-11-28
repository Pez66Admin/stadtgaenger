import numpy as np, colorsys, sys
from PIL import Image, ImageOps, ImageFilter
rng=np.random.default_rng(11)
im=ImageOps.exif_transpose(Image.open(sys.argv[1])).convert('RGB')
W,H=1200,900; im=im.resize((W,H)).filter(ImageFilter.GaussianBlur(5)); a=np.asarray(im).astype(float)
R=int(sys.argv[2]) if len(sys.argv)>2 else 44
pts=[]; tries=0
while tries<60000:
    tries+=1; p=rng.uniform([0,0],[W,H])
    if all((p[0]-q[0])**2+(p[1]-q[1])**2>R*R for q in pts): pts.append(p)
P=np.array(pts); N=len(P)
yy,xx=np.mgrid[0:H,0:W]
lab=np.zeros((H,W),int); best=np.full((H,W),1e18)
for i,(px,py) in enumerate(P):
    d=(xx-px)**2+(yy-py)**2; m=d<best; best[m]=d[m]; lab[m]=i
cols=np.zeros((N,3))
for i in range(N): cols[i]=a[lab==i].mean(0)
out=[]
for c in cols/255:
    h,l,s=colorsys.rgb_to_hls(*c); s=min(1,s*1.45+0.05); l=0.12+0.8*l
    out.append(colorsys.hls_to_rgb(h,l,s))
out=np.array(out)*255
img=out[lab]
img=img*(1.06-0.14*np.sqrt(best)/R)[...,None]
edge=(lab!=np.roll(lab,1,0))|(lab!=np.roll(lab,1,1))
img[edge]=img[edge]*0.35+np.array([255,248,232])*0.65
Image.fromarray(img.clip(0,255).astype(np.uint8)).save(sys.argv[3],quality=84,optimize=True,progressive=True)
print(N)
