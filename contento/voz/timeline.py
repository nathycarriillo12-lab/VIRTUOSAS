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
 # 1 · gancho
 'hook_strip': ('abs', 0.05), 'hook_strike': ('a1_resignarte', 0.0), 'hook_rip': ('a1_resignarte', 0.4), 'hook_title': ('a1_resignarte', 0.75),
 # 2 · resignación (calle → tarjeta → reverso del sobre → rostro)
 's2_card': ('E:b1', -0.6), 's2_stamp': ('E:b1', -0.3), 's2_back': ('L:b2', -0.12), 's2_q1': ('b2_ya', -0.05), 's2_q2': ('b2_esto', -0.05), 's2_rinde': ('L:b3', -0.12),
 # 3 · contentamiento
 's3_fold': ('L:c1', -0.1), 's3_lift': ('L:c1', 0.5), 's3_aqui': ('c2_aqui', -0.08), 's3_dios': ('c2_dios', -0.1), 's3_walk': ('E:c2', -0.3),
 # 4 · Pablo bajo custodia (Hch 28)
 's4_preso': ('d1_preso', 0.0), 's4_med': ('E:d1', 0.3), 's4_pap': ('d2_cualquiera', -0.45), 's4_mark': ('d2_cualquiera', 0.25),
 # 5 · aprendido → gota de tinta
 's5_word': ('L:e1', -0.15), 's5_under': ('E:e1', -0.15), 's5_circle': ('e2_aprendio', 0.05), 's5_drop': ('L:e3', 0.05),
 # 6 · tres microescenas
 's6_tienes': ('f1_tienes', -0.05), 's6_b': ('L:f2', -0.4), 's6_sirve': ('L:f2', 0.25), 's6_give': ('f2_estas', -0.2), 's6_c': ('L:f3', -0.4), 's6_corazon': ('f3_corazon', -0.05),
 # 7 · jardín
 's7_descansar': ('g2_descansar', -0.08), 's7_tiempos': ('g2_tiempos', -0.08),
 # 8 · cierre
 's8_logo': ('L:h1', -0.3), 's8_hoy': ('h1_hoy', -0.1), 's8_comunidad': ('E:h1', 0.45),
}
# Coreografía de la vista previa (sin voz): tiempos absolutos que garantizan planos legibles en cada escena.
# Con la voz real ('real') los eventos se recalculan desde EVENTS.
EVENTS_SB = {
 'hook_strip': 0.05, 'hook_strike': 1.25, 'hook_rip': 1.65, 'hook_title': 2.0,
 's2_card': 6.0, 's2_stamp': 6.35, 's2_back': 7.2, 's2_q1': 7.55, 's2_q2': 8.15, 's2_rinde': 9.05,
 's3_fold': 11.3, 's3_lift': 12.1, 's3_aqui': 13.0, 's3_dios': 13.6, 's3_walk': 13.3,
 's4_preso': 17.6, 's4_med': 19.0, 's4_pap': 22.3, 's4_mark': 22.9,
 's5_word': 26.1, 's5_under': 27.15, 's5_circle': 27.75, 's5_drop': 29.0,
 's6_tienes': 32.0, 's6_b': 33.67, 's6_sirve': 33.85, 's6_give': 34.4, 's6_c': 36.33, 's6_corazon': 37.5,
 's7_descansar': 43.2, 's7_tiempos': 45.4,
 's8_logo': 48.05, 's8_hoy': 48.95, 's8_comunidad': 49.55,
}
SCENES = ['hook', 'resignacion', 'contento', 'pablo', 'aprendido', 'practica', 'jardin', 'cierre']
# Storyboard aprobado: duración de cada escena (s) y frases que contiene
WINDOWS = [4, 7, 5, 10, 5, 8, 9, 4]
GROUPS = [['a1'], ['b1', 'b2', 'b3'], ['c1', 'c2'], ['d1', 'd2'], ['e1', 'e2', 'e3'], ['f1', 'f2', 'f3'], ['g1', 'g2'], ['h1']]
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

def storyboard():
    T = {lid: txt for lid, txt, _ in SCRIPT}
    lines, cues, t0 = [], {}, 0.0
    for win, grp in zip(WINDOWS, GROUPS):
        lead, tail, gap = 0.35, (0.6 if grp != ['h1'] else 2.2), 0.3
        if grp == ['a1']: tail = 1.6
        nw = [len(words(T[g])) for g in grp]
        k = (win - lead - tail - gap * (len(grp) - 1)) / sum(nw)
        t = t0 + lead
        for g, n in zip(grp, nw):
            d = n * k
            lines.append({'id': g, 'text': T[g], 'start': round(t, 3), 'end': round(t + d, 3)})
            w = words(T[g])
            for c, (cl, cw) in CUES.items():
                if cl == g: cues[c] = round(t + d * w.index(cw) / len(w), 3)
            t += d + gap
        t0 += win
    order = {lid: i for i, (lid, _, _) in enumerate(SCRIPT)}
    return sorted(lines, key=lambda l: order[l['id']]), cues

def real():
    m = json.load(open('voz/medidas.json'))   # {"lines": {id: [start, end]}, "cues": {name: t}} en tiempo original
    segs = json.load(open('voz/offset.json'))['segs']   # [inicio_orig, fin_orig, inicio_nuevo] (process_reel3.py)
    def to_new(t):
        for a, b, n0 in segs:
            if t <= b: return round(n0 + max(0.0, t - a), 3)
        a, b, n0 = segs[-1]
        return round(n0 + (t - a), 3)
    lines = [{'id': lid, 'text': txt, 'start': to_new(m['lines'][lid][0]), 'end': to_new(m['lines'][lid][1])} for lid, txt, _ in SCRIPT]
    return lines, {k: to_new(v) for k, v in m['cues'].items()}

mode = sys.argv[1] if len(sys.argv) > 1 else 'provisional'
lines, cues = {'provisional': provisional, 'storyboard': storyboard, 'real': real}[mode]()
missing = [k for k in CUES if k not in cues]
assert not missing, missing
LB = {l['id']: l for l in lines}
def ev(ref, d):
    if ref == 'abs': return round(d, 3)
    if ref.startswith('L:'): return round(LB[ref[2:]]['start'] + d, 3)
    if ref.startswith('E:'): return round(LB[ref[2:]]['end'] + d, 3)
    return round(cues[ref] + d, 3)
events = {k: ev(r, d) for k, (r, d) in EVENTS.items()}
if mode == 'storyboard': events.update(EVENTS_SB)
if mode == 'storyboard':
    starts = [sum(WINDOWS[:i]) for i in range(len(WINDOWS))]; duration = float(sum(WINDOWS))
else:
    L0 = lambda i: LB[i]['start']
    starts = [0.0, max(L0('b1') - 0.15, events['hook_title'] + 1.3), L0('c1') - 0.15, L0('d1') - 0.2,
              L0('e1') - 0.3, L0('f1') - 0.25, L0('g1') - 0.2, L0('h1') - 0.4]
    duration = round(lines[-1]['end'] + 4.0, 3)   # CTA «COMUNIDAD» visible ≈ 3,5 s
out = {'mode': mode, 'duration': duration, 'lines': lines, 'cues': cues, 'events': events,
       'scenes': [{'name': n, 'start': round(t, 3)} for n, t in zip(SCENES, starts)], 'voz': mode == 'real'}
json.dump(out, open('src/timeline.json', 'w'), ensure_ascii=False, indent=1)
print(mode, 'narración termina en', lines[-1]['end'], 's · video', out['duration'], 's')
