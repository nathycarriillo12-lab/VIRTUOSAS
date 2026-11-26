"""Postproducción de la voz real de la narradora (voz/original_Virtuosas_2.m4a).
No altera velocidad ni tono: solo recorta silencios, atenúa pausas/respiraciones,
limpia, ecualiza, comprime suavemente y normaliza. Escribe:
  voz/voz_procesada.wav  (voz limpia, sin música)
  public/vo.wav          (la misma, para el montaje)
  src/timeline.json      (frases y palabras clave en el tiempo editado)
"""
import json, subprocess, numpy as np, soundfile as sf
SR = 48000
subprocess.run(['ffmpeg','-v','error','-y','-i','voz/original_Virtuosas_2.m4a','-ac','1','-ar',str(SR),'/tmp/raw_voice.wav'],check=True)
x, _ = sf.read('/tmp/raw_voice.wav')

# ── 1. Edición: (inicio, fin) en tiempo ORIGINAL que se conservan ──
KEEP = [(0.62, 10.50), (10.90, 44.48)]   # quita 0,62 s iniciales, acorta la pausa larga 0,89→0,49 s, cola 0,37 s
def to_new(t):
    acc = 0.0
    for a, b in KEEP:
        if t <= b: return acc + max(0.0, t - a)
        acc += b - a
    return acc
XF = int(0.015 * SR)
parts = []
for a, b in KEEP:
    seg = x[int(a*SR):int(b*SR)].copy()
    seg[:XF] *= np.linspace(0, 1, XF); seg[-XF:] *= np.linspace(1, 0, XF)
    parts.append(seg)
y = np.concatenate(parts)

# ── 2. Pausas: atenuación suave (-14 dB) de respiraciones y ruido residual, con rampas de 40 ms ──
GAPS = [(5.70,6.23),(7.67,8.02),(10.36,11.25),(15.27,15.70),(17.30,17.76),(20.08,20.52),(21.46,22.09),
        (25.23,25.58),(27.51,27.94),(28.77,29.28),(34.23,34.69),(36.11,36.57),(37.44,37.75),(39.94,40.34),(41.54,42.14)]
g = np.ones(len(y)); R = int(0.04*SR); low = 10**(-14/20)
for a, b in GAPS:
    i0, i1 = int((to_new(a)+0.06)*SR), int((to_new(b)-0.05)*SR)
    if i1 - i0 < 2*R: continue
    g[i0:i1] = low
    g[i0:i0+R] = np.linspace(1, low, R); g[i1-R:i1] = np.linspace(low, 1, R)
y = y * g
end = len(y); fo = int(0.25*SR); y[-fo:] *= np.linspace(1, 0, fo)**2
sf.write('/tmp/voice_edit.wav', y, SR, subtype='FLOAT')

# ── 3. Limpieza y tono: filtro de graves/pops, declick, reducción de ruido leve, EQ cálida, de-esser, compresión suave ──
chain = ','.join([
    'highpass=f=75:poles=2',
    'adeclick=w=55:o=75:t=4',
    'afftdn=nr=8:nf=-62:tn=0',
    'equalizer=f=180:t=q:w=1.0:g=1.2',     # calidez
    'equalizer=f=320:t=q:w=1.2:g=-2.0',    # menos "caja"
    'equalizer=f=3200:t=q:w=1.0:g=2.0',    # presencia / inteligibilidad
    'highshelf=f=9500:g=1.5',              # aire
    'deesser=i=0.35:m=0.5:f=0.5',
    'acompressor=threshold=-21dB:ratio=2.5:attack=10:release=160:knee=4:makeup=2',
])
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/voice_edit.wav','-af',chain,'-ar',str(SR),'/tmp/voice_proc.wav'],check=True)
# Normalización a -16 LUFS (2 pasadas, lineal: sin cambiar la dinámica)
m = subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/voice_proc.wav','-af','loudnorm=I=-16:TP=-2:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
js = json.loads(m[m.rindex('{'):m.rindex('}')+1])
ln = f"loudnorm=I=-16:TP=-2:LRA=9:linear=true:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}"
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/voice_proc.wav','-af',ln+',alimiter=limit=0.79:attack=3:release=50:level=false','-ar',str(SR),'-c:a','pcm_s24le','voz/voz_procesada.wav'],check=True)
subprocess.run(['cp','voz/voz_procesada.wav','public/vo.wav'],check=True)

# ── 4. Línea de tiempo (frases y palabras clave) en tiempo editado ──
LINES = [('a1',0.91,3.12,'Llevas tres años en ese departamento…'),('a2',3.26,5.70,'y todavía no has colgado ni un cuadro.'),
 ('b1',6.23,7.67,'¿Para qué, si es temporal?'),('b2',8.02,10.36,'Cuando llegue él, ahí sí empieza todo.'),
 ('c1',11.25,13.08,'La vajilla bonita, guardada.'),('c2',13.58,15.27,'El viaje, para después.'),('c3',15.70,17.30,'Tus sueños… en una caja.'),
 ('d1',17.76,20.08,'Sin darte cuenta, pusiste tu vida en pausa.'),('e1',20.52,21.46,'Pero Dios no.'),
 ('f1',22.09,25.23,'Su Palabra dice que en Cristo ya estás completa.'),('f2',25.58,26.58,'No a medias.'),('f3',26.83,27.51,'No casi.'),('f4',27.94,28.77,'Completa.'),
 ('g1',29.28,30.52,'Desear casarte es bueno.'),('g2',30.75,33.27,'Pero tu propósito no está esperando una boda.'),('g3',33.62,34.23,'Ya empezó.'),
 ('h1',34.69,36.11,'Así que abre esas cajas.'),('h2',36.57,37.44,'Cuelga el cuadro.'),('h3',37.75,38.84,'Usa la taza bonita…'),('h4',38.88,39.94,'y llama a tus amigas.'),
 ('i1',40.34,41.54,'Tu vida no está en pausa.'),('i2',42.14,44.11,'Una vida plena en Cristo, hoy.')]
CUES = {'a2_ni':4.80,'a2_cuadro':5.12,'b2_ahi':9.14,'b2_todo':9.85,'c1_guardada':12.40,'c2_despues':14.41,'c3_caja':16.40,
 'd1_pusiste':18.70,'d1_pausa':19.45,'e1_dios':20.78,'e1_no':21.12,'f1_completa':24.60,'g2_noesta':31.62,'g2_boda':32.55,
 'h1_abre':35.05,'h1_cajas':35.35,'h3_bonita':38.25,'i1_noesta':40.78,'i2_cristo':43.20,'i2_hoy':43.72}
voice_end = to_new(44.11)
tl = {'duration': round(voice_end + 3.3, 3),
      'lines': [{'id':i,'text':t,'start':round(to_new(a),3),'end':round(to_new(b),3)} for i,a,b,t in LINES],
      'cues': {k: round(to_new(v),3) for k,v in CUES.items()}}
json.dump(tl, open('src/timeline.json','w'), ensure_ascii=False, indent=1)
print('voz editada', round(end/SR,2),'s · fin de narración', round(voice_end,2), '· duración video', tl['duration'])
