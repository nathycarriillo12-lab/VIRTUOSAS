# VIRTUOSAS · «El-Roi: el Dios que me ve»

Vertical 9:16 · 1080×1920 · 30 fps · H.264 · ≤ 60 s. Misma línea gráfica que el episodio «Tu vida no está en pausa»: misma paleta, tipografías, personajes y componentes (`src/lib.tsx`, `src/char.tsx`, `src/props.tsx`).

## Guion definitivo (sin modificar): `voz/script.json`

> Le dijiste: «¡Qué felicidad, amiga!», y lo dijiste en serio.
> Pero esa noche, ya sola, te salió una pregunta que no le has contado a nadie:
> «Dios… ¿te olvidaste de mí?»
> Sentirlo no te hace mala persona. Y no eres la primera.
> En Génesis 16 encontramos a Agar, una mujer extranjera, maltratada y huyendo hacia el desierto. Nadie sale a buscarla.
> Pero Dios sí. La encuentra junto a una fuente, conoce su situación y la llama por su nombre.
> Y Agar reconoce algo que cambiaría su manera de mirar aquel encuentro: Dios la había visto.
> Por eso lo llama «El-Roi»: el Dios que me ve.
> Su historia no se resolvió en ese momento. Pero en medio de su aflicción descubrió que no era invisible para Dios.
> Que la vida de otras avance de otra forma no significa que Dios haya dejado de verte a ti.
> Puede que nadie haya escuchado esa pregunta de anoche.
> Dios sí.

## Escenas (23)

1. «¡Qué felicidad, amiga!» en tiras de papel recortado, amiga con anillo, confeti
2. Ella riendo · «en serio» escrito a mano
3. La sala del episodio 1 se vuelve de noche · «Pero esa noche, ya sola…»
4. Primer plano nocturno · «una pregunta… a nadie»
5. Hoja de diario: «Dios… ¿te olvidaste de mí?» (momento más fuerte, música casi en silencio)
6. «Sentirlo no te hace ~~mala persona~~.»
7. Siluetas de mujeres · «Y no eres la primera.»
8. Biblia · GÉNESIS 16 · «Agar»
9. Desierto (gouache) · «extranjera, maltratada, y huyendo»
10. Plano abierto, huellas · «Nadie sale a buscarla.»
11. Rayos de luz · «Pero Dios sí.» (eco del «Dios no.» del episodio 1)
12. Fuente en el desierto
13. Primer plano de Agar · su nombre escrito con luz (Gn 16:8)
14. Agar → ojo dibujado · «mirar»
15. «Dios la había visto.»
16. Tarjeta GÉNESIS 16:13 · «El-Roi» · «el Dios que me ve»
17. Agar de espaldas en el desierto · «no se resolvió en ese momento.»
18. Su figura pasa de transparente a color · «invisible»
19. Polaroids de otras vidas que avanzan
20. Ella, con luz · «verte a ti.»
21. La hoja de diario de anoche · «nadie haya escuchado»
22. Amanece · «Dios sí.»
23. Logo · «El-Roi · el Dios que me ve»

Fidelidad bíblica: Agar aparece como mujer egipcia con manto y túnica sencillos, en el desierto y junto a la fuente (Gn 16:7). No se representa a Dios ni al ángel con figura humana: su presencia se sugiere con luz. No se añaden diálogos.

## Narración seleccionada

Se recibieron dos tomas del mismo guion. **Elegida: `voz/grabacion_A_v1.m4a` (VIRTUOSAS_03_v1)**, sin mezclar fragmentos de la otra.

| | Toma A (v1) ✔ | Toma B |
|---|---|---|
| Duración hasta el final de la voz | 57,6 s | 63,5 s |
| Variación melódica (p10–p90) | **6,6 semitonos** | 5,8 semitonos |
| Rango medio por frase | **5,8 st** | 4,9 st |
| Dicción en palabras clave | «Génesis 16», «Agar», «te salió», «Nadie sale a buscarla» claras | «Genes16… a Gar», «te salí», «Nadie sale» atropellado |
| «El-Roi» | se entiende algo menos | más claro |
| Pausas totales | 10,5 s (medidas) | 13,4 s (algunas largas) |

La toma A es más expresiva y articulada y cabe en 60 s sin recortar pausas con intención. Solo se acortó la pausa de 1,8 s después de «Pero Dios sí» a ~0,9 s.
Voz procesada: `voz/voz_procesada.wav` (48 kHz, 24 bit, −16 LUFS, sin música). En el video la voz queda entre 14 y 20 dB por encima de la música.

## Flujo con la voz de la narradora

1. Copia la grabación a `voz/narracion.m4a` (u otro formato de audio).
2. Mide frases y palabras clave → `voz/medidas.json` (silencios + transcripción automática).
3. `python3 voz/process_voice.py` → `voz/voz_procesada.wav` y `public/vo.wav` (limpieza moderada).
4. `python3 voz/timeline.py real` y luego `python3 voz/make_audio.py` (cortes, música y ducking).
5. `./render.sh` → `out/VIRTUOSAS_El-Roi_el-Dios-que-me-ve.mp4`.

Hasta que llegue la voz: `python3 voz/timeline.py provisional` genera una línea de tiempo estimada (≈3,3 palabras/s, el ritmo medido de la narradora en el episodio anterior), solo para la vista previa.
