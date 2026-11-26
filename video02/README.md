# VIRTUOSAS · Video 02 — «Tu vida no está en pausa»

Vertical 9:16 · 1080×1920 · 30 fps · H.264 · 46,9 s
Entrega final: `out/VIRTUOSAS_Video02_Tu-vida-no-esta-en-pausa.mp4`

## Guion (voz en off)

| Tiempo | Voz en off | Texto en pantalla |
|---|---|---|
| 0:00 | Llevas tres años en ese departamento… | LLEVAS **3 años** · ~~2024~~ ~~2025~~ 2026 |
| 0:03 | y todavía no has colgado ni un cuadro. | ni un *cuadro.* |
| 0:05 | ¿Para qué, si es temporal? | «¿Para qué, si es temporal?» (caja TEMPORAL) |
| 0:07 | Cuando llegue él, ahí sí empieza todo. | *cuando llegue él…* · ahí sí empieza **todo.** |
| 0:10 | La vajilla bonita, guardada. | La vajilla bonita, **guardada.** · nota "no tocar" |
| 0:12 | El viaje, para después. | El viaje, *para después.* · pase de abordar: "algún día" |
| 0:13 | Tus sueños… en una caja. | Tus sueños… **en una caja.** |
| 0:15 | Sin darte cuenta, pusiste tu vida en pausa. | ⏸ **EN PAUSA** (la imagen y la música se congelan) |
| 0:19 | Pero Dios no. | Pero **Dios *no.*** (⏸ → ▶) |
| 0:20 | Su Palabra dice que en Cristo ya estás completa. | Colosenses 2:10 RVR1960 «…y vosotros estáis completos en él…» |
| 0:23 | No a medias. No casi. Completa. | No a medias. No ~~«casi»~~. **Completa.** |
| 0:27 | Desear casarte es bueno. | Desear casarte es *bueno.* |
| 0:29 | Pero tu propósito no está esperando una boda. Ya empezó. | **tu propósito** · **Ya empezó.** (▶) |
| 0:33 | Así que abre esas cajas. Cuelga el cuadro. Usa la taza bonita… y llama a tus amigas. | montaje rápido de 4 planos |
| 0:39 | Tu vida no está en pausa. Una vida plena en Cristo, hoy. | la sala transformada, con sus amigas |
| 0:44 | — | Logo VIRTUOSAS · Únete a la comunidad |

## Voz en off

Narración **exclusivamente con la voz real** de la autora (`voz/original_Virtuosas_2.m4a`). No queda ninguna voz sintética en el proyecto.

- `voz/process_voice.py`: postproducción sin cambiar velocidad ni tono:
  - recorta 0,62 s de silencio inicial y deja la cola en 0,37 s;
  - acorta la única pausa larga (de 0,89 s a 0,49 s) y conserva intactas las pausas expresivas;
  - baja 14 dB las pausas, con rampas suaves (respiraciones y ruido residual);
  - filtro paso alto de 75 Hz (pops), declick, reducción de ruido leve;
  - EQ cálida (+1,2 dB a 180 Hz, −2 dB a 320 Hz, +2 dB a 3,2 kHz, aire a 9,5 kHz), de-esser y compresión 2,5:1;
  - normalización lineal a −16 LUFS, pico −2 dBTP.
- `voz/voz_procesada.wav`: voz limpia y procesada, **sin música** (48 kHz, 24 bit).
- `src/timeline.json`: tiempos de cada frase y palabra clave. Las escenas se cortan y animan según la voz.

## Producción

- `voz/make_audio.py`: cortes de escena (`src/scenes.json`), música instrumental original, SFX y mezcla (`public/mix.wav`).
  - Música unos 11 dB bajo la voz, más ducking automático (≈ −8 dB) mientras ella habla.
  - Voz sobre música durante la narración: entre 14 y 17 dB. Mezcla final: −14 LUFS.
- `src/`: Remotion, con las ilustraciones vectoriales (`char.tsx`, `props.tsx`), las escenas (`scenes.tsx`) y las transiciones (`Video.tsx`).
- `./render.sh`: render completo (~3 min en 4 núcleos).

Para una nueva grabación: ajusta los tiempos de `LINES`/`CUES` en `process_voice.py`, ejecuta `python3 voz/process_voice.py`, luego `python3 voz/make_audio.py` y después `./render.sh`.
