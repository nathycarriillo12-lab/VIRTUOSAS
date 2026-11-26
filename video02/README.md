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

## Producción

- `tts/gen_vo.py` — voz en off offline (Kokoro, voz `ef_dora`, español latino). Genera `public/vo.wav` y `src/timeline.json`.
  Requiere `kokoro-v1.0.onnx` y `voices-v1.0.bin` (release `model-files-v1.0` de thewh1teagle/kokoro-onnx) en `tts/`.
- `tts/make_audio.py` — cortes de escena (`src/scenes.json`), música instrumental original sintetizada, SFX, ducking y mezcla (`public/mix.wav`).
- `src/` — Remotion: ilustraciones vectoriales (`char.tsx`, `props.tsx`), escenas (`scenes.tsx`), transiciones (`Video.tsx`).
- `./render.sh` — render completo (~2–3 min en 4 núcleos).

Para cambiar una frase: edita `FR` en `gen_vo.py`, ejecuta `gen_vo.py` y luego `make_audio.py`; las escenas se resincronizan solas.
