# Turns film.mjs's recording into the page's demo video: cursor drawn, waiting shortened, camera closer on the thumbnail.
import json,os,sys,subprocess,bisect
from PIL import Image,ImageDraw
from concurrent.futures import ProcessPoolExecutor
os.chdir(os.environ['WORK']);lang=sys.argv[1];d=json.load(open(f'film-{lang}/log.json'));M=d['marks'];S=M['start']
F=[(t-S,n) for t,n in d['frames']];ts=[t for t,_ in F];mo=[(t-S,x,y,c) for t,x,y,c in d['mouse']];mt=[m[0] for m in mo]
send,ready,play,end=[M[k]-S for k in('send','ready','play','end')]
W,H,FPS=1600,1000,30
seek=M['seek']-S
SEG=[(0,send+.8,1),(send+.8,ready-.2,max(1,(ready-send-1)/3.2)),(ready-.2,play+.35,1),(play+.35,seek-.7,2.6),(seek-.7,end,1)]
def src(o):
    for a,b,f in SEG:
        if o<(b-a)/f:return a+o*f
        o-=(b-a)/f
    return end
dur=sum((b-a)/f for a,b,f in SEG)
def ease(k):k=max(0,min(1,k));return k*k*(3-2*k)
def cam(o,s):
    z=1+1.05*ease((o-.7)/1.1);z-= (z-1)*ease((s-(play-.15))/.55);return z
CUR=[(0,0),(0,17),(4,13.4),(6.6,19.4),(9.4,18.2),(6.8,12.4),(12,12)]
def draw(i):
    o=i/FPS;s=src(o);sf=play+.23 if play+.06<s<play+.23 else s;im=Image.open(F[max(0,bisect.bisect(ts,sf)-1)][1]).convert('RGB')
    z=cam(o,s);w,h=2560/z,1600/z;fx,fy=(250*2),(200*2);x0=min(max(0,fx-w*.42),2560-w)*min(1,(z-1)/.35);y0=min(max(0,fy-h*.5),1600-h)*min(1,(z-1)/.35)
    im=im.resize((W,H),Image.LANCZOS,box=(x0,y0,x0+w,y0+h));k=W/w
    j=max(0,bisect.bisect(mt,s)-1);_,mx,my,_=mo[j];cx,cy=(mx*2-x0)*k,(my*2-y0)*k
    A=4;R=130;lay=Image.new('RGBA',(R*A,R*A));g=ImageDraw.Draw(lay)
    for t,_,_,c in mo:
        if c and 0<=s-t<.45:
            q=(s-t)/.45;r=(8+30*q)*A;m=R*A/2;g.ellipse((m-r,m-r,m+r,m+r),outline=(255,255,255,int(230*(1-q))),width=4*A)
    u=1.9*A;P=[(R*A/2+x*u,R*A/2+y*u) for x,y in CUR];g.polygon(P,fill=(20,20,20,255));g.line(P+[P[0],P[1]],fill=(255,255,255,255),width=int(1.5*u),joint='curve')
    lay=lay.resize((R,R),Image.LANCZOS);im.paste(lay,(round(cx-R/2),round(cy-R/2)),lay);return im.tobytes()
if __name__=='__main__':
    n=int(dur*FPS);out=f'out/{lang}-demo'
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','slow','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart','-an',out+'.mp4'],stdin=subprocess.PIPE)
    with ProcessPoolExecutor(2) as e:
        for b in e.map(draw,range(n),chunksize=6):p.stdin.write(b)
    p.stdin.close();p.wait();print(lang,n/FPS,'s')
