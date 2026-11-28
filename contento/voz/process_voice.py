"""Postproducción MODERADA de la narración real (sin velocidad ni tono alterados).
Entrada: voz/narracion.* + voz/medidas.json ({"lines": {id: [ini, fin]}, "cues": {...}} en tiempo ORIGINAL).
- Recorta silencio inicial (deja 0,3 s) y final (0,4 s). Solo acorta las pausas excesivas listadas en "cortes".
- Pausas: atenuación suave (-12 dB): respiraciones naturales audibles pero discretas, menos sonidos bucales.
- Paso alto 75 Hz (pops), declick, reducción de ruido leve, EQ suave, de-esser, compresión 2:1, -16 LUFS lineal.
Salida: voz/voz_procesada.wav, public/vo.wav, voz/offset.json (segundos recortados al inicio).
"""
import glob, json, subprocess, numpy as np, soundfile as sf
SR = 48000
src = [p for p in glob.glob('voz/narracion.*')][0]
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar',str(SR),'/tmp/narr_raw.wav'],check=True)
x,_ = sf.read('/tmp/narr_raw.wav')
m = json.load(open('voz/medidas.json')); L = m['lines']; ids = list(L)
first = min(v[0] for v in L.values()); last = max(v[1] for v in L.values())
off = max(0.0, first - 0.30)
end = min(len(x)/SR, last + 0.40)
# tramos que se conservan (tiempo original): se quitan solo las pausas excesivas listadas en "cortes"
keep = []; t = off
for a, b in sorted(m.get('cortes', [])):
    keep.append([t, a]); t = b
keep.append([t, end])
XF = int(0.02*SR); parts = []
for a, b in keep:
    seg = x[int(a*SR):int(b*SR)].copy(); seg[:XF] *= np.linspace(0,1,XF); seg[-XF:] *= np.linspace(1,0,XF); parts.append(seg)
y = np.concatenate(parts)
def to_new(t):
    acc = 0.0
    for a, b in keep:
        if t <= b: return acc + max(0.0, t - a)
        acc += b - a
    return acc
fo = int(0.3*SR); y[-fo:] *= np.linspace(1,0,fo)**2
# pausas: -12 dB (respiraciones suaves y sonidos bucales previos a cada frase), márgenes cortos
g = np.ones(len(y)); R = int(0.04*SR); low = 10**(-12/20)
seq = sorted(L.values())
for (a0,b0),(a1,b1) in zip(seq, seq[1:]):
    i0, i1 = int((to_new(b0) + 0.07)*SR), int((to_new(a1) - 0.05)*SR)
    if i1 - i0 < 2*R: continue
    g[i0:i1] = low; g[i0:i0+R] = np.linspace(1,low,R); g[i1-R:i1] = np.linspace(low,1,R)
sf.write('/tmp/narr_edit.wav', y*g, SR, subtype='FLOAT')
chain = ','.join(['highpass=f=75:poles=2','adeclick=w=55:o=75:t=3','afftdn=nr=6:nf=-62:tn=0',
  'equalizer=f=180:t=q:w=1.0:g=1.0','equalizer=f=320:t=q:w=1.2:g=-1.5','equalizer=f=3200:t=q:w=1.0:g=1.5',
  'highshelf=f=9500:g=1.0','deesser=i=0.3:m=0.5:f=0.5','acompressor=threshold=-21dB:ratio=2:attack=12:release=180:knee=4:makeup=1.5'])
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/narr_edit.wav','-af',chain,'-ar',str(SR),'/tmp/narr_proc.wav'],check=True)
o = subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/narr_proc.wav','-af','loudnorm=I=-16:TP=-2:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
js = json.loads(o[o.rindex('{'):o.rindex('}')+1])
ln = f"loudnorm=I=-16:TP=-2:LRA=9:linear=true:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}"
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/narr_proc.wav','-af',ln+',alimiter=limit=0.79:attack=3:release=50:level=false','-ar',str(SR),'-c:a','pcm_s24le','voz/voz_procesada.wav'],check=True)
subprocess.run(['cp','voz/voz_procesada.wav','public/vo.wav'],check=True)
json.dump({'offset': off, 'keep': keep}, open('voz/offset.json','w'))
print('recorte inicial', round(off,2), 's · duración voz', round(len(y)/SR,2), 's')
