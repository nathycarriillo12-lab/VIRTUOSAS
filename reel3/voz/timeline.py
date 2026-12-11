"""Línea de tiempo del Reel 3 (desde la voz real procesada) → src/timeline.json
Frases y palabras clave medidas en voz/medidas.json (tiempo original) y mapeadas con voz/offset.json (pausas editadas)."""
import json
S = json.load(open('voz/script.json')); m = json.load(open('voz/medidas.json')); segs = json.load(open('voz/offset.json'))['segs']
def tn(t):
    for a, b, n0 in segs:
        if t <= b: return round(n0 + max(0.0, t - a), 3)
    a, b, n0 = segs[-1]; return round(n0 + (t - a), 3)
lines = [{'id': k, 'text': S[k], 'start': tn(v[0]), 'end': tn(v[1])} for k, v in m['lines'].items()]
LB = {l['id']: l for l in lines}; cues = {k: tn(v) for k, v in m['cues'].items()}
Ls = lambda i: LB[i]['start']; Le = lambda i: LB[i]['end']
# escenas (inicio justo antes de su primera frase)
scenes = [('gancho', 0.0), ('esperas', Ls('s2a') - 0.25), ('pausa', Ls('s3') - 0.25), ('pablo', Ls('s4a') - 0.25),
          ('aprende', Ls('s5a') - 0.30), ('proposito', Ls('s6a') - 0.30), ('confianza', Ls('s7a') - 0.30), ('cierre', Ls('s8a') - 0.30)]
E = {
 # 1 · la comparación: teléfono → rostro
 'g_rostro': cues['s1_avanzan'] - 0.15, 'g_q1': Ls('s1') + 0.05, 'g_q3': cues['s1_menos'] - 0.05,
 # 2 · las esperas: manos con la carta → reacción en la calle
 'e_stamp': Ls('s2a') + 1.05, 'e_frase': Ls('s2b'), 'e_reaccion': Ls('s2c') - 0.15,
 # 3 · caminar
 'p_frase': cues['s3_esperando'] - 0.25,
 # 4 · Pablo: general → medio → papiro
 'pa_preso': cues['s4_dificiles'], 'pa_medio': Ls('s4b') - 0.2, 'pa_papiro': Ls('s4c') - 0.15, 'pa_mark': cues['s4_aprendido'],
 # 5 · del papiro a su Biblia → sala
 'a_sala': Ls('s5b') - 0.25, 'a_titulo': cues['s5_contentamiento'] - 0.2,
 # 6 · servir con otras → café → regar la planta
 'v_cafe': Ls('s6b') - 0.25, 'v_dar': cues['s6_permitir'] - 3.0, 'v_planta': cues['s6_vivir'] - 0.35, 'v_frase': cues['s6_vivir'] - 0.1, 'v_delante': cues['s6_delante'] - 0.45,
 # 7 · confianza: Biblia bajo la lámpara → rostro → ventana abierta
 'c_rostro': cues['s7_orando'] + 0.55, 'c_ventana': Ls('s7b') - 0.15, 'c_titulo': Ls('s7b') + 0.15, 'c_espera': Ls('s7b') + 0.95, 'c_corazon': cues['s7_manos'],
 # 8 · comunidad
 'f_juntas': Ls('s8b') - 0.05, 'f_logo': Le('s8b') + 0.06, 'f_cta': Ls('s8c') + 0.25,
}
duration = round(Le('s8c') + 3.2, 3)
out = {'duration': duration, 'lines': lines, 'cues': cues, 'events': {k: round(v, 3) for k, v in E.items()},
       'scenes': [{'name': n, 'start': round(t, 3)} for n, t in scenes], 'voz': True}
json.dump(out, open('src/timeline.json', 'w'), ensure_ascii=False, indent=1)
for i, (n, t) in enumerate(scenes):
    e = scenes[i+1][1] if i + 1 < len(scenes) else duration
    print(f'{n:10s} {t:6.2f}–{e:6.2f}  ({e-t:4.1f} s)')
print('total', duration, 's')
