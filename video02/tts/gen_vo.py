"""Genera la voz en off por fragmentos (Kokoro, voz ef_dora, español latino) y un timeline JSON."""
import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
FR = [
 ("a1","Llevas tres años en ese departamento...",0.12),
 ("a2","y todavía no has colgado ni un cuadro.",0.45),
 ("b1","¿Para qué, si es temporal?",0.3),
 ("b2","Cuando llegue él, ahí sí empieza todo.",0.45),
 ("c1","La vajilla bonita, guardada.",0.18),
 ("c2","El viaje, para después.",0.18),
 ("c3","Tus sueños... en una caja.",0.45),
 ("d1","Sin darte cuenta, pusiste tu vida en pausa.",1.0),
 ("e1","Pero Dios no.",0.7),
 ("f1","Su Palabra dice que en Cristo ya estás completa.",0.25),
 ("f2","No a medias.",0.12),
 ("f3","No casi.",0.18),
 ("f4","Completa.",0.6),
 ("g1","Desear casarte es bueno.",0.22),
 ("g2","Pero tu propósito no está esperando una boda.",0.15),
 ("g3","Ya empezó.",0.6),
 ("h1","Así que abre esas cajas.",0.12),
 ("h2","Cuelga el cuadro.",0.12),
 ("h3","Usa la taza bonita...",0.1),
 ("h4","y llama a tus amigas.",0.6),
 ("i1","Tu vida no está en pausa.",0.35),
 ("i2","Una vida plena en Cristo, hoy.",0.0),
]
LEAD, TAIL, SR = 0.35, 3.2, 24000
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
def trim(x, th=0.01):
    idx = np.where(np.abs(x) > th)[0]
    if len(idx)==0: return x
    a, b = max(idx[0]-240,0), min(idx[-1]+1200, len(x))
    return x[a:b]
out=[np.zeros(int(LEAD*SR))]; t=LEAD; tl=[]
for fid, txt, pause in FR:
    s, sr = k.create(txt, voice="ef_dora", speed=0.97, lang="es-419")
    s = trim(s.astype(np.float32))
    d = len(s)/SR
    tl.append({"id":fid,"text":txt,"start":round(t,3),"end":round(t+d,3)})
    out += [s, np.zeros(int(pause*SR))]; t += d + pause
out.append(np.zeros(int(TAIL*SR)))
y=np.concatenate(out); y = y/np.max(np.abs(y))*0.89
sf.write("../public/vo.wav", y, SR)
json.dump({"duration":round(len(y)/SR,3),"lines":tl}, open("../src/timeline.json","w"), ensure_ascii=False, indent=1)
print("total", len(y)/SR); [print(l) for l in tl]
