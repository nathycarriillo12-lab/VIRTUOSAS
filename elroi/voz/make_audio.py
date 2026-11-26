"""Cortes de escena (src/scenes.json) + música instrumental original + SFX + mezcla con la voz real.
Si aún no existe public/vo.wav (voz de la narradora), genera la mezcla solo con música (vista previa)."""
import json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR=48000; rng=np.random.default_rng(16)
tl=json.load(open('src/timeline.json')); L={l['id']:l for l in tl['lines']}; Q=tl['cues']; DUR=tl['duration']
S=lambda i:L[i]['start']; E=lambda i:L[i]['end']
cuts=[("hook",0),("serio",S('a2')-.05),("noche",S('b1')-.1),("pregunta",S('b2')-.05),("olvidaste",S('c1')-.15),
 ("sentirlo",S('d1')-.1),("primera",S('d2')-.05),("genesis",S('e1')-.1),("desierto",S('e2')-.05),("nadie",S('e3')-.1),
 ("diossi",S('f1')-.05),("fuente",S('f2')-.05),("nombre",S('f3')-.05),("mirar",S('g1')-.05),("visto",S('g2')-.05),
 ("elroi",S('h1')-.05),("historia",S('i1')-.1),("invisible",S('i2')-.05),("otras",S('j1')-.1),("verte",S('j2')-.05),
 ("anoche",S('k1')-.1),("final",S('k2')-.1),("logo",E('k2')+1.25)]
FPS=30; total=int(round(DUR*FPS)); scenes=[]
for i,(n,t) in enumerate(cuts):
    t2=cuts[i+1][1] if i+1<len(cuts) else DUR
    scenes.append({"name":n,"from":int(round(t*FPS)),"dur":int(round(t2*FPS))-int(round(t*FPS))})
json.dump({"fps":FPS,"total":total,"scenes":scenes},open('src/scenes.json','w'),indent=1)

n=int((DUR+1)*SR); mus=np.zeros((n,2)); sfx=np.zeros((n,2))
mf=lambda m:440*2**((m-69)/12)
def add(buf,t,x,pan=0.,g=1.):
    i=int(t*SR)
    if i<0: x=x[-i:]; i=0
    x=x[:max(0,len(buf)-i)]
    buf[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2); buf[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)
def piano(m,d=2.8,v=.5):
    t=np.arange(int(d*SR))/SR; f=mf(m); y=np.zeros_like(t)
    for k in range(1,9):
        fk=f*k*np.sqrt(1+0.0004*k*k)
        if fk>16000: break
        y+=np.sin(2*np.pi*fk*t+rng.uniform(0,6))/k**1.6*np.exp(-t*(1.2+0.9*k))
    return y*np.minimum(1,t/0.006)*np.minimum(1,(d-t)/0.3)*v*(0.7+0.3*np.exp(-t*3))
def pad(ms,d,v=.12,att=.9,cut=1500):
    t=np.arange(int(d*SR))/SR; y=np.zeros_like(t)
    for m in ms:
        for det in (-0.004,0.004):
            for k in range(1,9): y+=np.sin(2*np.pi*mf(m)*(1+det)*k*t+rng.uniform(0,6))/k
    env=np.minimum(1,t/att)*np.minimum(1,(d-t)/1.2)
    return sosfilt(butter(2,cut,fs=SR,output='sos'),y*env)/len(ms)*v
def kick():
    t=np.arange(int(.5*SR))/SR; f=50+60*np.exp(-t*30)
    return sosfilt(butter(2,300,fs=SR,output='sos'),np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8))*.4
noise=lambda d:rng.standard_normal(int(d*SR))
def whoosh(d=.45,g=.045):
    y=sosfilt(butter(2,[500,4000],'bp',fs=SR,output='sos'),noise(d)); t=np.linspace(0,1,len(y)); return y*np.sin(np.pi*t)**2*g
CH={'D':(50,[57,62,66,69]),'A':(45,[57,61,64,69]),'Bm':(47,[59,62,66,71]),'G':(43,[55,62,67,71]),
    'Em':(40,[55,59,64,67]),'F#m':(42,[57,61,66,69]),'Gmaj7':(43,[54,62,66,71]),'Asus':(45,[57,62,64,69])}
BAR=60/76*4; E8=BAR/8; ARP=[0,1,2,3,2,1,2,3]
def section(t0,t1,chords,style,vel=1.0,fade=.8):
    """Rellena [t0,t1) con acordes; cada sección se mezcla en su propio buffer y se funde en los bordes."""
    buf=np.zeros_like(mus); t=t0; b=0
    while t<t1:
        bass,ns=CH[chords[b%len(chords)]]
        if style in ('arp','arp+'):
            add(buf,t,piano(bass,3.4,.32*vel))
            for j,p in enumerate(ARP): add(buf,t+j*E8,piano(ns[p],2.2,(.2 if j else .26)*vel),(p-1.5)*.25)
            add(buf,t,pad(ns,BAR+1.2,.08*vel,.6))
            if style=='arp+':
                for q in range(4): add(buf,t+q*BAR/4,kick(),0,.35*vel if q%2==0 else .2*vel)
        elif style=='sparse':
            add(buf,t,piano(bass,4,.26*vel))
            for j in (0,3,5): add(buf,t+j*E8,piano(ns[[3,1,2][(j+b)%3]],3,.15*vel),(j-3)*.12)
        elif style=='drone':
            add(buf,t,pad([bass+12,ns[0]],BAR+1.4,.10*vel,1.2,900))
        elif style=='pad':
            add(buf,t,pad(ns+[bass+12],BAR+1.4,.14*vel,.9))
            add(buf,t+BAR/2,piano(ns[3]+12,3,.07*vel),.2)
        t+=BAR; b+=1
    i0,i1=int(t0*SR),min(len(buf),int((t1+fade)*SR)); env=np.zeros(len(buf))
    env[i0:i1]=1; r=int(fade*SR)
    env[i0:i0+r]=np.linspace(0,1,r)[:len(env[i0:i0+r])]; env[max(i0,i1-r):i1]=np.linspace(1,0,i1-max(i0,i1-r))
    env[i1:]=0
    return buf*env[:,None]
# Arco emocional (anclado a la narración)
mus+=section(0,S('b1')-.2,['D','A','Bm','G'],'arp',1.0,.6)                 # alegría genuina
mus+=section(S('b1')-.4,S('c1')-.2,['Bm','G'],'sparse',.8,.6)              # esa noche, sola
mus+=section(S('c1')-.3,S('d1')+.3,['Bm'],'drone',.7,.8)                   # la pregunta: casi silencio
mus+=section(S('d1'),S('f1')-.15,['Bm','G','Em','F#m'],'sparse',.9,.5)     # comprensión / desierto
mus+=section(S('f1')-.6,S('g2')+.2,['G','D','A','Bm'],'pad',1.0,.8)        # "Pero Dios sí": se abre la luz
mus+=section(S('g2')-.2,S('i1')-.1,['G','D','Asus','D'],'arp',1.0,.6)      # Dios la había visto / El-Roi
mus+=section(S('i1')-.2,S('k1')-.1,['Bm','G','D','A'],'arp+',.9,.6)        # esperanza que avanza
mus+=section(S('k1')-.2,S('k2')-.2,['G'],'sparse',.7,.5)                   # la pregunta de anoche
T=S('k2')-.3; add(mus,T,pad([50,57,62,66,74],DUR-T+.5,.16,.8))           # "Dios sí." resuelve
for j,m in enumerate([62,66,69,74,78]): add(mus,S('k2')+.5+j*.14,piano(m,4,.12),(j-2)*.2)
# reverb
ir_t=np.arange(int(2.6*SR))/SR; ir=np.stack([rng.standard_normal(len(ir_t))*np.exp(-ir_t*2.4) for _ in (0,1)],1)
ir=np.stack([sosfilt(butter(1,5000,fs=SR,output='sos'),ir[:,c]) for c in (0,1)],1); ir/=np.abs(ir).sum(0)*0.02
mus=mus*.78+np.stack([fftconvolve(mus[:,c],ir[:,c])[:n] for c in (0,1)],1)*.38
for sc in scenes[1:]:
    if sc['name'] in ('olvidaste','diossi','final','logo'): continue
    add(sfx,sc['from']/FPS-0.22,whoosh(),pan=rng.uniform(-.4,.4))
# voz real (si existe)
have=os.path.exists('public/vo.wav')
if have:
    vo,vsr=sf.read('public/vo.wav')
    if vo.ndim>1: vo=vo.mean(1)
    if vsr!=SR: vo=resample_poly(vo,SR,vsr)
    vo=np.pad(vo[:n],(0,max(0,n-len(vo))))
    env=np.convolve(np.abs(vo),np.ones(int(.3*SR))/int(.3*SR),'same'); env=np.clip(env/0.03,0,1)
    act=np.abs(vo)>1e-3; vrms=np.sqrt((vo[act]**2).mean())
else:
    vo=np.zeros(n); env=np.zeros(n); vrms=10**(-20/20)
    for l in tl['lines']: env[int(l['start']*SR):int(l['end']*SR)]=1
att=np.convolve(env,np.ones(int(.12*SR))/int(.12*SR),'same'); duck=1-0.6*att
mus=mus*(vrms*10**(-11/20)/np.sqrt((mus[:int(DUR*SR)]**2).mean()))
mix=(mus*duck[:,None]+sfx+vo[:,None])[:int(DUR*SR)]
fo=int(1.5*SR); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix=mix/max(1,np.max(np.abs(mix))/0.97)
sf.write('public/mix.wav',mix,SR)
print('voz real' if have else 'VISTA PREVIA sin voz', DUR, len(scenes),'escenas')
