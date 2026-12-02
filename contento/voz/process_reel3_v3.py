"""Reel 3 · v3 — procesamiento MÍNIMO desde el audio original (prioridad: naturalidad).
 · Reducción de ruido muy suave y dependiente de la frecuencia: hasta -6 dB solo en graves (<300 Hz, zumbido de oficina),
   -2 dB máx. en la banda de la voz; ganancia muy suavizada (sin «ruido musical»).
 · Sin supresión de reverberación por espectro, sin realce de agudos, sin de-esser, sin atenuar pausas (respiraciones intactas).
 · Eliminador de chasquidos con umbral alto (solo los más notorios).
 · EQ correctiva mínima: paso alto 70 Hz y -1,5 dB en 230 Hz (resonancia de la sala).
 · Compresión ligera 1,6:1 y normalización lineal a -16 LUFS.
 · Pausas extra cortas, solo en cambios de escena, con trozos reales del ambiente (sin bucles).
"""
import json, subprocess, numpy as np, soundfile as sf
from scipy.signal import stft, istft
from scipy.ndimage import uniform_filter
SR = 48000
SRC = 'voz/original/VIRTUOSAS_Reel_3_ORIGINAL.m4a'
subprocess.run(['ffmpeg','-v','error','-y','-i',SRC,'-ac','1','-ar',str(SR),'/tmp/r3v3_raw.wav'],check=True)
x,_ = sf.read('/tmp/r3v3_raw.wav')
m = json.load(open('voz/medidas.json'))

f, t, X = stft(x, SR, nperseg=2048, noverlap=1536)
P = np.abs(X)**2
N = P[:, (t > 0.40) & (t < 1.35)].mean(1, keepdims=True)
floor_db = np.interp(f, [0, 300, 600, 24000], [-6, -6, -2, -2])[:, None]   # más reducción solo en graves
G = np.sqrt(np.clip(1 - 1.0*N/np.maximum(P, 1e-14), 0, 1))
G = np.maximum(G, 10**(floor_db/20))
G = uniform_filter(G, size=(5, 7))                  # suavizado fuerte → sin artefactos
_, y = istft(X*G, SR, nperseg=2048, noverlap=1536)
y = y[:len(x)]

tone = y[int(0.42*SR):int(1.38*SR)]                 # ambiente real (≈0,96 s) — sin bucles
def room(sec):
    n = min(int(sec*SR), len(tone)); r = tone[:n].copy()
    fd = int(0.04*SR); r[:fd] *= np.linspace(0,1,fd); r[-fd:] *= np.linspace(1,0,fd); return r
first = min(v[0] for k_,v in m['lines'].items() if k_ not in m['virtual'])
cur = max(0.0, first - 0.30); segs = []; parts = []; newt = 0.0; XF = int(0.02*SR)
for at, extra in sorted(m['pausas_extra']) + [[len(y)/SR, 0]]:
    a, b = int(cur*SR), int(at*SR); seg = y[a:b].copy()
    if len(seg) > 2*XF: seg[:XF] *= np.linspace(0,1,XF); seg[-XF:] *= np.linspace(1,0,XF)
    parts.append(seg); segs.append([round(cur,4), round(at,4), round(newt,4)]); newt += (b-a)/SR
    if extra > 0: r = room(extra); parts.append(r); newt += len(r)/SR
    cur = at
z = np.concatenate(parts); fo = int(0.5*SR); z[-fo:] *= np.linspace(1,0,fo)**2
sf.write('/tmp/r3v3_s1.wav', z, SR, subtype='FLOAT')
chain = ','.join(['highpass=f=70:poles=2','adeclick=w=55:o=75:t=6','equalizer=f=230:t=q:w=1.2:g=-1.5',
                  'acompressor=threshold=-24dB:ratio=1.6:attack=20:release=250:knee=6:makeup=1'])
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/r3v3_s1.wav','-af',chain,'-ar',str(SR),'/tmp/r3v3_s2.wav'],check=True)
o = subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/r3v3_s2.wav','-af','loudnorm=I=-16:TP=-2:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
js = json.loads(o[o.rindex('{'):o.rindex('}')+1])
ln = f"loudnorm=I=-16:TP=-2:LRA=11:linear=true:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}"
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/r3v3_s2.wav','-af',ln+',alimiter=limit=0.79:attack=5:release=80:level=false','-ar',str(SR),'-c:a','pcm_s24le','voz/VIRTUOSAS_Reel_3_VOZ-PROCESADA_v3.wav'],check=True)
subprocess.run(['cp','voz/VIRTUOSAS_Reel_3_VOZ-PROCESADA_v3.wav','public/vo.wav'],check=True)
json.dump({'segs': segs}, open('voz/offset.json','w'))
print('voz v3:', round(len(z)/SR,2), 's · pausas añadidas', round(sum(e for _,e in m['pausas_extra']),2), 's')
