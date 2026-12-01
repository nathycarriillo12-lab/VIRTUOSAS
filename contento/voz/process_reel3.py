"""Restauración MODERADA de la narración del Reel 3 (grabada en oficina). No cambia tono ni velocidad.
Etapas:
 1. Reducción espectral de ruido con perfil medido en el silencio inicial (suelo de ganancia -10 dB, suavizado
    en tiempo y frecuencia para evitar 'ruido musical') + supresión suave de reverberación tardía (máx. -6 dB).
 2. Pausas: alarga SOLO las pausas en cambios de escena (pausas_extra), rellenas con ambiente de la sala ya limpio.
 3. Pausas atenuadas -8 dB con rampas (respiraciones audibles pero discretas, menos sonidos de boca).
 4. ffmpeg: paso alto 85 Hz, eliminador de chasquidos suave, EQ (graves de sala, caja, presencia, aire),
    de-esser, compresión 2:1, normalización lineal a -16 LUFS / -2 dBTP.
Salida: voz/voz_procesada_reel3.wav (48 kHz/24 bit), public/vo.wav, voz/offset.json (mapa de tiempos).
"""
import json, subprocess, numpy as np, soundfile as sf
from scipy.signal import stft, istft
from scipy.ndimage import uniform_filter
SR = 48000
SRC = 'voz/original/VIRTUOSAS_Reel_3_ORIGINAL.m4a'
subprocess.run(['ffmpeg','-v','error','-y','-i',SRC,'-ac','1','-ar',str(SR),'/tmp/r3_raw.wav'],check=True)
x,_ = sf.read('/tmp/r3_raw.wav')
m = json.load(open('voz/medidas.json'))

# ── 1. reducción de ruido + reverberación tardía ──
f, t, X = stft(x, SR, nperseg=1024, noverlap=768)
P = np.abs(X)**2
hop = 256/SR
nz = (t > 0.40) & (t < 1.35)                     # silencio inicial (solo sala)
N = P[:, nz].mean(1, keepdims=True)
T60, dly = 0.35, 0.05                             # reverberación corta medida (~40-60 ms a -20 dB)
k = int(round(dly/hop)); decay = np.exp(-2*6.91*dly/T60)
R = np.zeros_like(P); R[:, k:] = 0.5 * decay * P[:, :-k]
G = 1 - (1.6*N + R) / np.maximum(P, 1e-12)
G = np.clip(G, 10**(-10/20), 1.0)
G = uniform_filter(G, size=(3, 3))                # suavizado frecuencia × tiempo
_, y = istft(X*G, SR, nperseg=1024, noverlap=768)
y = y[:len(x)]

# ── 2. pausas extra en cambios de escena (ambiente limpio, con fundidos) ──
tone = y[int(0.45*SR):int(1.30*SR)]
def room(sec):
    n = int(sec*SR); r = np.resize(tone, n).copy()
    fd = min(int(0.03*SR), n//2); r[:fd] *= np.linspace(0,1,fd); r[-fd:] *= np.linspace(1,0,fd); return r
first = min(v[0] for k_,v in m['lines'].items() if k_ not in m['virtual'])
start = max(0.0, first - 0.30)
ins = sorted(m['pausas_extra'])
segs = []; parts = []; cur = start; newt = 0.0
XF = int(0.015*SR)
for at, extra in ins + [[len(y)/SR, 0]]:
    a, b = int(cur*SR), int(at*SR)
    seg = y[a:b].copy()
    if len(seg) > 2*XF: seg[:XF] *= np.linspace(0,1,XF); seg[-XF:] *= np.linspace(1,0,XF)
    parts.append(seg); segs.append([round(cur,4), round(at,4), round(newt,4)]); newt += (b-a)/SR
    if extra > 0: parts.append(room(extra)); newt += extra
    cur = at
z = np.concatenate(parts)
def to_new(tt):
    for a, b, n0 in segs:
        if tt <= b: return n0 + max(0.0, tt - a)
    a, b, n0 = segs[-1]; return n0 + (tt - a)

# ── 3. pausas atenuadas -8 dB (respiraciones naturales conservadas, más discretas) ──
g = np.ones(len(z)); Rm = int(0.04*SR); low = 10**(-8/20)
L = sorted(v for k_,v in m['lines'].items() if k_ not in m['virtual'])
for (a0,b0),(a1,b1) in zip(L, L[1:]):
    i0, i1 = int((to_new(b0)+0.08)*SR), int((to_new(a1)-0.06)*SR)
    if i1 - i0 < 2*Rm: continue
    g[i0:i1] = low; g[i0:i0+Rm] = np.linspace(1,low,Rm); g[i1-Rm:i1] = np.linspace(low,1,Rm)
i0 = int((to_new(L[-1][1])+0.08)*SR); g[i0:i0+Rm] = np.linspace(1,low,Rm)[:len(g[i0:i0+Rm])]; g[i0+Rm:] = low
z = z*g
fo = int(0.4*SR); z[-fo:] *= np.linspace(1,0,fo)**2
sf.write('/tmp/r3_stage1.wav', z, SR, subtype='FLOAT')

# ── 4. tono y dinámica ──
chain = ','.join(['highpass=f=85:poles=2', 'adeclick=w=55:o=75:t=3',
  'equalizer=f=140:t=q:w=1.0:g=-2.5',   # graves de la oficina
  'equalizer=f=230:t=q:w=1.2:g=-2.0',   # tonos del aire acondicionado / resonancia de sala
  'equalizer=f=420:t=q:w=1.2:g=-1.5',   # «caja»
  'equalizer=f=3000:t=q:w=1.0:g=2.0',   # presencia
  'highshelf=f=9500:g=1.5',             # aire
  'deesser=i=0.3:m=0.5:f=0.5',
  'acompressor=threshold=-21dB:ratio=2:attack=12:release=180:knee=4:makeup=1.5'])
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/r3_stage1.wav','-af',chain,'-ar',str(SR),'/tmp/r3_stage2.wav'],check=True)
o = subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/r3_stage2.wav','-af','loudnorm=I=-16:TP=-2:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
js = json.loads(o[o.rindex('{'):o.rindex('}')+1])
ln = f"loudnorm=I=-16:TP=-2:LRA=9:linear=true:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}"
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/r3_stage2.wav','-af',ln+',alimiter=limit=0.79:attack=3:release=50:level=false','-ar',str(SR),'-c:a','pcm_s24le','voz/voz_procesada_reel3.wav'],check=True)
subprocess.run(['cp','voz/voz_procesada_reel3.wav','public/vo.wav'],check=True)
json.dump({'segs': segs}, open('voz/offset.json','w'))
print('voz procesada:', round(len(z)/SR,2), 's · pausas añadidas', round(sum(e for _,e in ins),2), 's')
