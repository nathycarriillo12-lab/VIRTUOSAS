"""Línea de tiempo del video (frases + palabras clave) -> src/timeline.json

  python3 voz/timeline.py provisional   # estimada a partir del guion (sin voz)
  python3 voz/timeline.py real          # a partir de voz/medidas.json (tiempos medidos en la grabación real)

El guion está en voz/script.json y NO se modifica.
"""
import json, re, sys
SCRIPT = json.load(open('voz/script.json'))
# palabra clave -> (frase, palabra que la marca)
CUES = {
 'a1_que':('a1','Qué'), 'a2_serio':('a2','serio'), 'b1_noche':('b1','noche'), 'b1_sola':('b1','sola'),
 'b2_pregunta':('b2','pregunta'), 'b2_nadie':('b2','nadie'), 'c1_te':('c1','te'), 'c1_mi':('c1','mí'),
 'd1_mala':('d1','mala'), 'd2_primera':('d2','primera'), 'e1_genesis':('e1','Génesis'), 'e1_agar':('e1','Agar'),
 'e2_extranjera':('e2','extranjera'), 'e2_maltratada':('e2','maltratada'), 'e2_huyendo':('e2','huyendo'), 'e2_desierto':('e2','desierto'),
 'e3_nadie':('e3','Nadie'), 'e3_buscarla':('e3','buscarla'), 'f1_dios':('f1','Dios'), 'f1_si':('f1','sí'), 'f2_fuente':('f2','fuente'),
 'f3_situacion':('f3','situación'), 'f4_nombre':('f4','nombre'), 'g1_mirar':('g1','mirar'), 'g1_encuentro':('g1','encuentro'),
 'g2_visto':('g2','visto'), 'h1_elroi':('h1','El-Roi'), 'h2_ve':('h2','ve'), 'i1_momento':('i1','momento'),
 'i2_afliccion':('i2','aflicción'), 'i2_invisible':('i2','invisible'), 'j1_otras':('j1','otras'), 'j1_forma':('j1','forma'),
 'j2_dios':('j2','Dios'), 'j2_verte':('j2','verte'), 'k1_nadie':('k1','nadie'), 'k1_anoche':('k1','anoche'), 'k2_si':('k2','sí'),
}
words = lambda t: re.findall(r"[\wÁÉÍÓÚáéíóúñÑüÜ\-]+", t)

def provisional(rate=3.3, lead=0.35):
    t = lead; lines = []; cues = {}
    for lid, txt, pause in SCRIPT:
        w = words(txt); d = len(w) / rate
        lines.append({'id': lid, 'text': txt, 'start': round(t, 3), 'end': round(t + d, 3)})
        for k, (cl, cw) in CUES.items():
            if cl == lid:
                i = w.index(cw); cues[k] = round(t + d * i / len(w), 3)
        t += d + pause * 0.8
    return lines, cues

def real():
    m = json.load(open('voz/medidas.json'))   # {"lines": {id: [start, end]}, "cues": {name: t}} en tiempo original
    keep = json.load(open('voz/offset.json'))['keep']   # tramos conservados por process_voice.py
    def to_new(t):
        acc = 0.0
        for a, b in keep:
            if t <= b: return round(acc + max(0.0, t - a), 3)
            acc += b - a
        return round(acc, 3)
    lines = [{'id': lid, 'text': txt, 'start': to_new(m['lines'][lid][0]), 'end': to_new(m['lines'][lid][1])} for lid, txt, _ in SCRIPT]
    return lines, {k: to_new(v) for k, v in m['cues'].items()}

mode = sys.argv[1] if len(sys.argv) > 1 else 'provisional'
lines, cues = provisional() if mode == 'provisional' else real()
missing = [k for k in CUES if k not in cues]
assert not missing, missing
out = {'mode': mode, 'duration': round(lines[-1]['end'] + 3.0, 3), 'lines': lines, 'cues': cues}
json.dump(out, open('src/timeline.json', 'w'), ensure_ascii=False, indent=1)
print(mode, 'narración termina en', lines[-1]['end'], 's · video', out['duration'], 's')
