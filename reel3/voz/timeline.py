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
 # 1 · gancho
 'g_fotos': 0.0, 'g_q1': Ls('s1'), 'g_q2': cues['s1_avanzan'] - 0.35, 'g_q3': cues['s1_menos'] - 0.1,
 # 2 · esperas que duelen (tarjeta → plano medio → primer plano)
 'e_card': Ls('s2a') - 0.25, 'e_stamp': Ls('s2a') + 1.05, 'e_medio': Ls('s2b') - 0.15, 'e_rostro': Ls('s2c') - 0.15,
 # 3 · la vida no está en pausa
 'p_vida': cues['s3_vida'] - 0.1, 'p_comienza': cues['s3_comienza'] - 0.1, 'p_titulo': Le('s3') + 0.1,
 # 4 · Pablo
 'pa_preso': cues['s4_dificiles'], 'pa_medio': Ls('s4b') - 0.2, 'pa_papiro': Ls('s4c') - 0.15, 'pa_mark': cues['s4_aprendido'],
 # 5 · el aprendizaje
 'a_biblia': Ls('s5a') + 0.6, 'a_aprendido': cues['s5_aprendido'] - 0.1, 'a_titulo': cues['s5_contentamiento'] - 0.2, 'a_confiar': Ls('s5d'),
 # 6 · vivir con propósito (cuaderno → servicio → momento sencillo)
 'v_cuaderno': Ls('s6a') - 0.30, 'v_servir': Ls('s6b') - 0.25, 'v_dar': cues['s6_permitir'] + 0.6, 'v_cafe': cues['s6_vivir'] - 0.35, 'v_delante': cues['s6_delante'] - 0.1,
 # 7 · confianza
 'c_titulo': Ls('s7a') + 0.4, 'c_espera': cues['s7_esperando'] - 0.1, 'c_descansar': cues['s7_descansar'] - 0.1,
 # 8 · cierre
 'f_proposito': cues['s8_proposito'] - 0.2, 'f_juntas': Ls('s8b') - 0.05, 'f_logo': Le('s8b') + 0.06, 'f_cta': Ls('s8c') + 0.1,
}
duration = round(Le('s8c') + 3.2, 3)
out = {'duration': duration, 'lines': lines, 'cues': cues, 'events': {k: round(v, 3) for k, v in E.items()},
       'scenes': [{'name': n, 'start': round(t, 3)} for n, t in scenes], 'voz': True}
json.dump(out, open('src/timeline.json', 'w'), ensure_ascii=False, indent=1)
for i, (n, t) in enumerate(scenes):
    e = scenes[i+1][1] if i + 1 < len(scenes) else duration
    print(f'{n:10s} {t:6.2f}–{e:6.2f}  ({e-t:4.1f} s)')
print('total', duration, 's')
