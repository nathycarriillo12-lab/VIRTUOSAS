"""Escenas (src/scenes.json) + música instrumental original sintetizada + SFX + mezcla final con ducking."""
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR=48000; rng=np.random.default_rng(7)
tl=json.load(open('src/timeline.json')); L={l['id']:l for l in tl['lines']}; DUR=tl['duration']
S=lambda i:L[i]['start']; E=lambda i:L[i]['end']
cuts=[("hook",0),("room",S('a2')-.1),("temporal",S('b1')-.1),("face",S('b2')-.05),("vajilla",S('c1')-.1),
 ("viaje",S('c2')-.08),("caja",S('c3')-.08),("pausa",S('d1')-.08),("dios",S('e1')),("biblia",S('f1')-.05),
 ("completa",S('f2')-.05),("deseo",S('g1')-.1),("proposito",S('g2')-.05),("abre",S('h1')-.08),("cuadro",S('h2')-.05),
 ("taza",S('h3')-.05),("chat",S('h4')-.05),("final",S('i1')-.1),("logo",E('i2')+.45)]
FPS=30; total=int(round(DUR*FPS))
scenes=[]
for i,(n,t) in enumerate(cuts):
    t2=cuts[i+1][1] if i+1<len(cuts) else DUR
    scenes.append({"name":n,"from":int(round(t*FPS)),"dur":int(round(t2*FPS))-int(round(t*FPS))})
json.dump({"fps":FPS,"total":total,"scenes":scenes},open('src/scenes.json','w'),indent=1)

n=int(DUR*SR)+SR; mus=np.zeros((n,2)); sfx=np.zeros((n,2))
mf=lambda m:440*2**((m-69)/12)
def add(buf,t,x,pan=0.,g=1.):
    i=int(t*SR); x=x[:max(0,len(buf)-i)]
    buf[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2); buf[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)
def piano(m,d=2.8,v=.5):
    t=np.arange(int(d*SR))/SR; f=mf(m); y=np.zeros_like(t)
    for k in range(1,9):
        fk=f*k*np.sqrt(1+0.0004*k*k)
        if fk>16000: break
        y+=np.sin(2*np.pi*fk*t+rng.uniform(0,6))/k**1.6*np.exp(-t*(1.2+0.9*k))
    att=np.minimum(1,t/0.006); rel=np.minimum(1,(d-t)/0.3)
    return y*att*rel*v*(0.7+0.3*np.exp(-t*3))
def pad(ms,d,v=.12,att=.9):
    t=np.arange(int(d*SR))/SR; y=np.zeros_like(t)
    for m in ms:
        for det in (-0.004,0.004):
            f=mf(m)*(1+det)
            for k in range(1,9): y+=np.sin(2*np.pi*f*k*t+rng.uniform(0,6))/k
    env=np.minimum(1,t/att)*np.minimum(1,(d-t)/1.2)
    y=sosfilt(butter(2,1500,fs=SR,output='sos'),y*env)
    return y/len(ms)*v
def kick():
    t=np.arange(int(.5*SR))/SR; f=50+70*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)*.55
def noise(d): return rng.standard_normal(int(d*SR))
def shaker():
    y=sosfilt(butter(2,6000,'hp',fs=SR,output='sos'),noise(.06)); t=np.arange(len(y))/SR
    return y*np.exp(-t*60)*.05
def whoosh(d=.45,g=.10,lo=500,hi=4000):
    y=sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),noise(d)); t=np.linspace(0,1,len(y))
    return y*np.sin(np.pi*t)**2*g
CH={'Bm':(47,[59,66,71,74]),'G':(43,[55,62,67,71]),'D':(50,[57,62,66,69]),'A':(45,[57,61,64,69]),'Asus':(45,[57,62,64,69])}
PAT=[0,1,2,3,2,1,2,3]; BAR=3.0; E8=BAR/8
# Sección A: íntima, sólo piano
for b,c in enumerate(['Bm','G','D','A','Bm','G']):
    t0=b*BAR; bass,ns=CH[c]
    add(mus,t0,piano(bass,3.2,.35),0)
    for j,p in enumerate(PAT):
        add(mus,t0+j*E8,piano(ns[p],2.2,.22 if j else .28),pan=(p-1.5)*.25)
# "pausa": cinta que se detiene -> se apaga con filtro
a,b2=S('d1')+0.6,E('d1')+0.1
i0,i1=int(a*SR),int(b2*SR); fade=np.ones(n); fade[i0:i1]=np.linspace(1,0,i1-i0)**2; fade[i1:]=0
lp=np.stack([sosfilt(butter(2,500,fs=SR,output='sos'),mus[:,c]) for c in (0,1)],1)
w=np.clip((np.arange(n)/SR-a)/(b2-a),0,1)[:,None]
mus=(mus*(1-w)+lp*w)*fade[:,None]
# clic de "pausa"
add(sfx,E('d1')-0.15,sosfilt(butter(2,2500,'hp',fs=SR,output='sos'),noise(.012))*np.exp(-np.arange(int(.012*SR))/SR*400)*.35)
# florecimiento suave en "Pero Dios no" (sin golpes: pad que entra lento + nota aguda leve)
T0=S('e1')-0.25; add(mus,T0,pad([50,57,62,66,74],S('f1')-T0+2.5,.15,.9))
add(mus,S('e1')+0.35,piano(74,3,.10),.2); add(mus,S('e1')+0.5,piano(78,3,.08),-.2)
# Sección B: esperanza que crece
TB=S('f1')-0.05; prog=['G','D','A','Bm','G','D','Asus','D']
for b,c in enumerate(prog):
    t0=TB+b*BAR; bass,ns=CH[c]; last=(b==len(prog)-1)
    add(mus,t0,pad(ns+[bass+12],(5.5 if last else BAR+1.2),.13 if b<2 else .16,.5))
    add(mus,t0,piano(bass,4 if last else 3.2,.4))
    if last:
        for j,m in enumerate([62,66,69,74,78]): add(mus,t0+j*.12,piano(m,4.5,.2),pan=(j-2)*.2)
        continue
    for j,p in enumerate(PAT):
        add(mus,t0+j*E8,piano(ns[p],2.2,.24),pan=(p-1.5)*.25)
        if t0>=S('h1')-1: add(mus,t0+j*E8+E8/2,piano(ns[p]+12,1.2,.035),pan=-(p-1.5)*.3)
    if t0>=S('g1')-1.5:
        for q in range(4):
            add(mus,t0+q*BAR/4,kick(),0,.45 if q%2==0 else .25)
            for s in range(2): add(mus,t0+q*BAR/4+s*BAR/8+BAR/16,shaker(),.3)
# reverb
ir_t=np.arange(int(2.4*SR))/SR; ir=np.stack([rng.standard_normal(len(ir_t))*np.exp(-ir_t*2.6) for _ in (0,1)],1)
ir=np.stack([sosfilt(butter(1,5000,fs=SR,output='sos'),ir[:,c]) for c in (0,1)],1); ir/=np.abs(ir).sum(0)*0.02
wet=np.stack([fftconvolve(mus[:,c],ir[:,c])[:n] for c in (0,1)],1)
mus=mus*.8+wet*.35
# whooshes en transiciones
for sc in scenes[1:]:
    if sc['name'] in ('pausa','dios','logo'): continue
    add(sfx,sc['from']/FPS-0.22,whoosh(.45,.05),pan=rng.uniform(-.4,.4))
add(sfx,scenes[-1]['from']/FPS-.3,whoosh(.8,.05,300,2500))
# voz
vo,vsr=sf.read('public/vo.wav')   # voz REAL procesada (voz/process_voice.py)
if vo.ndim>1: vo=vo.mean(1)
if vsr!=SR: vo=resample_poly(vo,SR,vsr)
vo=vo[:n]; vo=np.pad(vo,(0,n-len(vo)))
# ducking: envolvente de la voz suavizada
env=np.abs(vo); k=int(.30*SR); env=np.convolve(env,np.ones(k)/k,'same'); env=np.clip(env/0.03,0,1)
att=np.convolve(env,np.ones(int(.12*SR))/int(.12*SR),'same')   # entrada/salida suave del ducking
duck=1-0.6*att                                                  # ≈ -8 dB adicionales mientras hay voz
act=np.abs(vo)>1e-3; vrms=np.sqrt((vo[act]**2).mean())
mrms=np.sqrt((mus[:int(DUR*SR)]**2).mean())
mus=mus*(vrms*10**(-11/20)/mrms)                                # música ~11 dB bajo la voz (≈17 dB al hablar)
mix=mus*duck[:,None]+sfx+vo[:,None]
# fade-out final
fo=int(2.0*SR); end=int(DUR*SR); mix=mix[:end]; mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix=mix/max(1,np.max(np.abs(mix))/0.97)
sf.write('public/mix.wav',mix,SR)
print('ok',DUR,len(scenes),'scenes', 'peak',np.max(np.abs(mix)))
