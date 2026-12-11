"""Postproducción de voz · Reel 3 (grabación VIRTUOSAS_03_v2, oficina). No altera tono, velocidad ni timbre.
 1. Reparación puntual de chasquidos de labios antes de cada frase (transitorios agudos aislados, fuera del habla).
 2. Reducción espectral con perfil de ruido medido en las pausas (zumbido 60/120/225 Hz y retumbo: hasta -14 dB en graves,
    -8 dB en la banda de voz) + supresión suave de reverberación tardía (máx. -5 dB). Ganancias suavizadas: sin artefactos.
 3. Pausas largas entre escenas acortadas (no se tocan las pausas dentro de las frases).
 4. Compuerta suave en pausas (-15 dB), con márgenes que respetan la cola natural y la respiración previa a cada frase.
 5. Nivelación por frase (±3 dB), paso alto 80 Hz, eliminador de chasquidos leve, de-esser suave, compresión 2:1 con ataque lento
    (no endurece consonantes), normalización lineal -16 LUFS y limitador. Sin realces de agudos (conserva la calidez).
Salidas: voz/VIRTUOSAS_Reel3_VOZ-PROCESADA.wav (48 kHz/24 bit) + .mp3, public/vo.wav, voz/offset.json.
"""
import json, subprocess, numpy as np, soundfile as sf
from scipy.signal import stft, istft, butter, sosfilt
from scipy.ndimage import uniform_filter
SR = 48000
subprocess.run(['ffmpeg','-v','error','-y','-i','voz/original/VIRTUOSAS_03_v2_ORIGINAL.m4a','-ac','1','-ar',str(SR),'/tmp/r3n_raw.wav'],check=True)
x,_ = sf.read('/tmp/r3n_raw.wav'); x = x.copy()
m = json.load(open('voz/medidas.json')); L = sorted(m['lines'].values())
starts = [a for a,_ in L]

# ── 1. chasquidos de labios previos a cada frase ──
hp = sosfilt(butter(4, 2000, 'hp', fs=SR, output='sos'), x); w = int(0.003*SR); fixed = []
prev_end = [0.0] + [b_ for _, b_ in L[:-1]]
for st, pe in zip(starts, prev_end):
    a = int(max(st - 0.35, pe + 0.08)*SR); b = int((st - 0.03)*SR)      # nunca dentro de la frase anterior
    if b - a < 4*w: continue
    seg = hp[a:b]; fr = seg[:len(seg)//w*w].reshape(-1, w); e = 20*np.log10(np.sqrt((fr**2).mean(1))+1e-9)
    base = np.median(e); hot = e > base + 14
    i = 0
    while i < len(hot):
        if not hot[i]: i += 1; continue
        j = i
        while j + 1 < len(hot) and hot[j+1]: j += 1
        if j - i + 1 <= 2:                                                  # transitorio aislado y breve (≤ 6 ms)
            c = a + (i + j + 1)*w//2
            ctx = x[max(0, c-int(0.025*SR)):c+int(0.025*SR)]
            if 20*np.log10(np.sqrt((ctx**2).mean())+1e-9) < -38:
                r = int(0.008*SR); x[c-r:c+r] *= 1 - (1-10**(-25/20))*np.hanning(2*r); fixed.append(round(c/SR, 3))
        i = j + 1
fixed = sorted(set(fixed))

# ── 2. ruido + reverberación tardía ──
f, t, X = stft(x, SR, nperseg=2048, noverlap=1536); P = np.abs(X)**2
gaps = [(0.05,0.65),(4.45,5.05),(5.60,6.35),(20.35,21.30),(30.45,31.40),(41.65,43.30),(63.95,65.60),(73.0,74.2)]
mask = np.zeros(len(t), bool)
for a,b in gaps: mask |= (t>a)&(t<b)
N = np.percentile(P[:, mask], 60, axis=1)[:, None]
hop = 512/SR; k = int(round(0.04/hop)); R = np.zeros_like(P); R[:, k:] = 0.35*P[:, :-k]*np.exp(-2*6.91*0.04/0.25)
G = np.sqrt(np.clip(1 - (1.3*N + R)/np.maximum(P, 1e-14), 0, 1))
floor = np.interp(f, [0,300,700,24000], [-14,-14,-8,-8])[:, None]
G = np.maximum(G, 10**(floor/20)); G = uniform_filter(G, size=(5, 7))
Gr = np.sqrt(np.clip(1 - R/np.maximum(P,1e-14), 10**(-5/10), 1))            # la parte de eco nunca baja más de -5 dB
G = np.minimum(G, np.maximum(G, uniform_filter(Gr, size=(5,7))))
_, y = istft(X*G, SR, nperseg=2048, noverlap=1536); y = y[:len(x)]

# ── 3. edición de pausas largas ──
start = max(0.0, min(starts) - 0.30); end = max(b for _,b in L) + 0.45
keep = []; cur = start
for a, b, tgt in sorted(m['pausas']):
    half = tgt/2; keep.append([cur, a + half]); cur = b - half
keep.append([cur, end])
XF = int(0.03*SR); parts = []; segs = []; newt = 0.0
for a, b in keep:
    s = y[int(a*SR):int(b*SR)].copy(); s[:XF] *= np.linspace(0,1,XF); s[-XF:] *= np.linspace(1,0,XF)
    parts.append(s); segs.append([round(a,4), round(b,4), round(newt,4)]); newt += len(s)/SR
z = np.concatenate(parts)
def tn(tt):
    for a,b,n0 in segs:
        if tt <= b: return n0 + max(0.0, tt - a)
    a,b,n0 = segs[-1]; return n0 + (tt - a)

# ── 4. compuerta suave en pausas ──
g = np.ones(len(z)); Rm = int(0.05*SR); low = 10**(-15/20)
for (a0,b0),(a1,b1) in zip(L, L[1:]):
    i0, i1 = int((tn(b0)+0.10)*SR), int((tn(a1)-0.12)*SR)
    if i1 - i0 < 2*Rm: continue
    g[i0:i1] = low; g[i0:i0+Rm] = np.linspace(1,low,Rm); g[i1-Rm:i1] = np.linspace(low,1,Rm)
i0 = int((tn(L[-1][1])+0.10)*SR); g[i0:i0+Rm] = np.linspace(1,low,Rm)[:len(g[i0:i0+Rm])]; g[i0+Rm:] = low
i1 = int((tn(L[0][0])-0.12)*SR); g[:max(0,i1)] = low
z = z*g; fo = int(0.25*SR); z[-fo:] *= np.linspace(1,0,fo)
# nivelación por frase: cada frase hacia la mediana (±3 dB máx.), con rampas de 80 ms → volumen uniforme sin aplastar la voz
lv = []
for a0, b0 in L:
    s_ = z[int(tn(a0)*SR):int(tn(b0)*SR)]; lv.append(20*np.log10(np.sqrt((s_**2).mean())+1e-12))
med = float(np.median(lv)); env = np.ones(len(z)); Rr = int(0.08*SR)
for (a0, b0), l in zip(L, lv):
    gdb = float(np.clip(med - l, -3, 3)); i0, i1 = int(tn(a0)*SR), int(tn(b0)*SR); gg = 10**(gdb/20)
    env[i0:i1] = gg; env[max(0,i0-Rr):i0] = np.linspace(1, gg, i0-max(0,i0-Rr)); env[i1:i1+Rr] = np.linspace(gg, 1, len(env[i1:i1+Rr]))
z = z*env
print('nivelación por frase (dB):', [round(float(np.clip(med-l,-3,3)),1) for l in lv])
sf.write('/tmp/r3n_s1.wav', z, SR, subtype='FLOAT')

# ── 5. tratamiento final ──
chain = ','.join(['highpass=f=80:poles=2','adeclick=w=55:o=75:t=4',
  'deesser=i=0.2:m=0.5:f=0.5','acompressor=threshold=-24dB:ratio=2:attack=40:release=220:knee=6:makeup=2'])
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/r3n_s1.wav','-af',chain,'-ar',str(SR),'/tmp/r3n_s2.wav'],check=True)
o = subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/r3n_s2.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
js = json.loads(o[o.rindex('{'):o.rindex('}')+1])
ln = f"loudnorm=I=-16:TP=-1.5:LRA=9:linear=true:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}"
out = 'voz/VIRTUOSAS_Reel3_VOZ-PROCESADA'
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/r3n_s2.wav','-af',ln+',alimiter=limit=0.84:attack=3:release=50:level=false','-ar',str(SR),'-c:a','pcm_s24le',out+'.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-c:a','libmp3lame','-b:a','256k',out+'.mp3'],check=True)
subprocess.run(['cp',out+'.wav','public/vo.wav'],check=True)
json.dump({'segs': segs}, open('voz/offset.json','w'))
print('chasquidos reparados:', len(fixed), fixed)
print('voz:', round(len(z)/SR,2), 's')
