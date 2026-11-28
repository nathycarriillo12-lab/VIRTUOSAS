"""Línea de tiempo del video (frases + palabras clave) -> src/timeline.json

  python3 voz/timeline.py provisional   # estimada a partir del guion (sin voz)
  python3 voz/timeline.py real          # a partir de voz/medidas.json (tiempos medidos en la grabación real)

El guion está en voz/script.json y NO se modifica.
"""
import json, re, sys
SCRIPT = json.load(open('voz/script.json'))
# palabra clave -> (frase, palabra que la marca)
CUES = {
 'a1_resignarte':('a1','resignarte'), 'b2_ya':('b2','Ya'), 'b2_esto':('b2','esto'), 'b2_toco':('b2','tocó'), 'b3_dentro':('b3','dentro'),
 'c2_aqui':('c2','Aquí'), 'c2_dios':('c2','Dios'), 'd1_preso':('d1','preso'), 'd2_aprendido':('d2','aprendido'),
 'd2_cualquiera':('d2','cualquiera'), 'e2_aprendio':('e2','aprendió'), 'e3_tambien':('e3','también'),
 'f1_tienes':('f1','tienes'), 'f2_estas':('f2','estás'), 'f3_corazon':('f3','corazón'), 'f3_confiando':('f3','confiando'),
 'g1_anhelos':('g1','anhelos'), 'g2_descansar':('g2','descansar'), 'g2_tiempos':('g2','tiempos'), 'h1_hoy':('h1','hoy'),
}
# Eventos visuales + sonoros (fuente única para animación y SFX): nombre -> (referencia, desplazamiento s)
#   referencia: 'abs' | 'L:<id>' (inicio de frase) | 'E:<id>' (fin de frase) | '<cue>'
EVENTS = {
 'hook_page': ('abs', 0.0), 'hook_write': ('abs', 0.12), 'hook_strike': ('a1_resignarte', 0.0), 'hook_title': ('E:a1', 0.0),
 's2_q1': ('b2_ya', -0.1), 's2_q2': ('b2_esto', -0.1), 's2_rinde': ('L:b3', -0.1),
 's3_color': ('L:c1', 0.0), 's3_aqui': ('c2_aqui', -0.1), 's3_dios': ('c2_dios', -0.1),
 's4_card': ('L:d2', -0.45), 's4_mark': ('d2_aprendido', -0.05),
 's5_word': ('L:e1', -0.12), 's5_under': ('e2_aprendio', -0.1), 's5_circle': ('L:e3', 0.0),
 's6_note': ('L:f1', -0.35), 's6_c1': ('E:f1', -0.15), 's6_c2': ('E:f2', -0.15), 's6_c3': ('f3_confiando', 0.0),
 's7_descansar': ('g2_descansar', -0.08), 's7_tiempos': ('g2_tiempos', -0.08),
 's8_logo': ('L:h1', -0.3), 's8_hoy': ('h1_hoy', -0.1), 's8_comunidad': ('E:h1', 0.45),
}
words = lambda t: re.findall(r"[\wÁÉÍÓÚáéíóúñÑüÜ\-]+", t)

def provisional(rate=2.45, lead=0.35):
    t = lead; lines = []; cues = {}
    for lid, txt, pause in SCRIPT:
        w = words(txt); d = len(w) / rate
        lines.append({'id': lid, 'text': txt, 'start': round(t, 3), 'end': round(t + d, 3)})
        for k, (cl, cw) in CUES.items():
            if cl == lid:
                i = w.index(cw); cues[k] = round(t + d * i / len(w), 3)
        t += d + pause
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
LB = {l['id']: l for l in lines}
def ev(ref, d):
    if ref == 'abs': return round(d, 3)
    if ref.startswith('L:'): return round(LB[ref[2:]]['start'] + d, 3)
    if ref.startswith('E:'): return round(LB[ref[2:]]['end'] + d, 3)
    return round(cues[ref] + d, 3)
events = {k: ev(r, d) for k, (r, d) in EVENTS.items()}
out = {'mode': mode, 'duration': round(lines[-1]['end'] + 3.2, 3), 'lines': lines, 'cues': cues, 'events': events}
json.dump(out, open('src/timeline.json', 'w'), ensure_ascii=False, indent=1)
print(mode, 'narración termina en', lines[-1]['end'], 's · video', out['duration'], 's')
