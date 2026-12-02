"""Cortes de escena (src/scenes.json) + música instrumental original + efectos de sonido sincronizados + mezcla con la voz real.
Si aún no existe public/vo.wav (voz de la narradora), genera la mezcla solo con música (vista previa)."""
import json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR=48000; rng=np.random.default_rng(16)
tl=json.load(open('src/timeline.json')); L={l['id']:l for l in tl['lines']}; Q=tl['cues']; DUR=tl['duration']
S=lambda i:L[i]['start']; E=lambda i:L[i]['end']
EV=tl['events']
cuts=[(sc['name'],sc['start']) for sc in tl['scenes']]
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
# Arco musical (misma familia: piano en arpegios + pad, Re mayor)
SC={n:t for n,t in cuts}
mus+=section(0,SC['resignacion']-.1,['D','A','Bm','G'],'arp+',1.0,.4)                 # 1 · entrada rítmica
mus+=section(SC['resignacion']-.2,SC['contento']+.4,['Bm','G','Em','Bm'],'sparse',.8,.6)  # 2 · tensión
mus+=section(SC['contento']+.2,SC['pablo']+.2,['G','D','A','D'],'arp',1.0,.6)           # 3 · esperanza
mus+=section(SC['pablo']-.1,SC['aprendido']+.1,['Bm','G','D','A'],'pad',.85,.8)         # 4 · íntimo, sin pulso
mus+=section(SC['aprendido']-.1,SC['jardin']-.1,['D','A','Bm','G'],'arp+',1.0,.5)       # 5-6 · recupera el ritmo
mus+=section(SC['jardin']-.3,SC['cierre']+.1,['G','D','Asus','D'],'arp',1.0,.6)          # 7 · cálido
mus+=section(SC['jardin']+1.5,SC['cierre'],['G','D','Asus','D'],'pad',.7,.8)
T=SC['cierre']-.2; add(mus,T,pad([50,57,62,66,74],DUR-T+.5,.16,.6))                     # 8 · cierre limpio
for j,m in enumerate([62,66,69,74,78]): add(mus,EV['s8_logo']+.5+j*.12,piano(m,4,.12),(j-2)*.2)
add(mus,EV['hook_title'],pad([50,57,62,66],2.2,.16,.08))                                # acento musical del titular
# ── Efectos de sonido sintetizados (suaves, solo en momentos con intención) ──
def pencil(d=.5,g=.05):
    t=np.arange(int(d*SR))/SR; y=sosfilt(butter(2,[1800,6500],'bp',fs=SR,output='sos'),noise(d))
    am=(0.55+0.45*np.abs(np.sin(2*np.pi*(9+3*np.sin(t*7))*t)))**2
    return y*am*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)*g
def paper(d=.32,g=.07):
    t=np.arange(int(d*SR))/SR; y=sosfilt(butter(2,[600,5000],'bp',fs=SR,output='sos'),noise(d))
    cr=(rng.random(len(t))<.004).astype(float); cr=np.convolve(cr,np.hanning(240),'same')
    return y*(0.35+cr)*np.exp(-t*7)*np.minimum(1,t/.01)*g
def pop(g=.08,f0=720):
    t=np.arange(int(.12*SR))/SR; f=f0*np.exp(-t*10)+260
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*38)*g
def tick(g=.06):
    t=np.arange(int(.05*SR))/SR
    return (np.sin(2*np.pi*2400*t)*np.exp(-t*120)+sosfilt(butter(2,3000,'hp',fs=SR,output='sos'),noise(.05))*np.exp(-t*300)*.4)*g
def marker(d=.38,g=.035):
    t=np.arange(int(d*SR))/SR; y=sosfilt(butter(2,[1200,4200],'bp',fs=SR,output='sos'),noise(d))
    return y*(0.6+0.4*np.sin(2*np.pi*11*t))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06)*g
def accent(g=.11):
    t=np.arange(int(.35*SR))/SR; f=95*np.exp(-t*6)+45
    m=marker(.16,.06); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*12)*g+np.pad(m,(0,len(t)-len(m)))
def chime(g=.04):
    t=np.arange(int(1.6*SR))/SR
    return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)/i for i,(f,k) in enumerate([(1174.7,3),(1760,4),(2349.3,5)],1))*np.minimum(1,t/.01)*g
def thud(g=.16):
    t=np.arange(int(.4*SR))/SR; f=80*np.exp(-t*8)+42
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*10)*g
def rip(d=.42,g=.09):
    t=np.arange(int(d*SR))/SR; y=sosfilt(butter(2,[900,7000],'bp',fs=SR,output='sos'),noise(d))
    cr=(rng.random(len(t))<.02).astype(float); cr=np.convolve(cr,np.hanning(120),'same')
    return y*(0.3+cr*1.2)*np.minimum(1,t/.02)*np.exp(-t*3)*g
def clink(g=.05):
    t=np.arange(int(.5*SR))/SR
    return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t*k) for i,(f,k) in enumerate([(2350,14),(3170,18),(4120,22)]))*g*np.minimum(1,t/.002)
def drip(g=.09):
    t=np.arange(int(.25*SR))/SR; f=400+900*np.exp(-t*25)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*20)*g
def stamp(g=.12):
    return thud(.12)+np.pad(paper(.12,.05),(0,int(.4*SR)-int(.12*SR)))
FX=[('hook_strip',thud()),('hook_strike',marker(.22,.06)),('hook_rip',rip()),('hook_title',pop(.07)),
    ('s2_stamp',stamp()),('s2_back',paper()),('s2_q1',pencil(.5,.045)),('s2_q2',pencil(.8,.045)),
    ('s3_fold',paper(.28,.05)),('s3_lift',chime()),('s3_aqui',pop(.07)),('s3_dios',pencil(.6,.04)),
    ('s4_preso',clink()),('s4_med',paper(.3,.04)),('s4_pap',paper(.35,.06)),('s4_mark',marker()),
    ('s5_word',pop(.09,640)),('s5_under',pencil(.32,.05)),('s5_circle',pencil(.48,.05)),('s5_drop',drip()),
    ('s6_tienes',marker(.3,.035)),('s6_b',rip(.3,.04)),('s6_sirve',stamp(.06)),('s6_give',paper(.3,.045)),('s6_c',rip(.3,.04)),('s6_corazon',pencil(.5,.04)),
    ('s7_descansar',pop(.07)),('s7_tiempos',pencil(.5,.035)),('s8_logo',paper(.35,.06)),('s8_comunidad',pop(.08))]
# ambiente muy discreto en la casa romana: rumor de patio filtrado
a0,a1=SC['pablo'],SC['aprendido']
amb=sosfilt(butter(2,[150,900],'bp',fs=SR,output='sos'),noise(a1-a0))
env=np.minimum(1,np.minimum(np.arange(len(amb))/SR/0.8,(len(amb)/SR-np.arange(len(amb))/SR)/0.8))
add(sfx,a0,amb*env*(0.7+0.3*np.sin(np.arange(len(amb))/SR*0.7))*0.012)
for name,x in FX: add(sfx,EV[name],x,pan=rng.uniform(-.2,.2))
# reverb
ir_t=np.arange(int(2.6*SR))/SR; ir=np.stack([rng.standard_normal(len(ir_t))*np.exp(-ir_t*2.4) for _ in (0,1)],1)
ir=np.stack([sosfilt(butter(1,5000,fs=SR,output='sos'),ir[:,c]) for c in (0,1)],1); ir/=np.abs(ir).sum(0)*0.02
mus=mus*.78+np.stack([fftconvolve(mus[:,c],ir[:,c])[:n] for c in (0,1)],1)*.38
for sc in scenes[1:]:
    if sc['name'] not in ('resignacion','contento','jardin'): continue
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
end=int(DUR*SR)
fo2=int(1.2*SR); fade=np.ones(end); fade[-fo2:]=np.linspace(1,0,fo2)
musd=(mus*duck[:,None])[:end]*fade[:,None]; fx=sfx[:end]*fade[:,None]
sf.write('public/musica.wav',musd,SR); sf.write('public/efectos.wav',fx,SR)
mix=(mus*duck[:,None]+sfx+vo[:,None])[:end]
fo=int(1.5*SR); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix=mix/max(1,np.max(np.abs(mix))/0.97)
sf.write('public/mix.wav',mix,SR)
print('voz real' if have else 'VISTA PREVIA sin voz', DUR, len(scenes),'escenas')
