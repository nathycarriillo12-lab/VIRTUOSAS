# VIRTUOSAS · Reel 3 — «Contentamiento no es resignación» (guion definitivo)

1080×1920 · 30 fps · H.264 · 69,3 s (la narración procesada dura 66,6 s; se priorizó la voz sobre la duración objetivo).
Misma identidad de la serie: personajes, escenarios y componentes reutilizados de `contento/` (`src/char.tsx`, `src/props.tsx`, `src/world.tsx`, `src/lib.tsx`).

## Escenas (`src/scenes.tsx`)
1. Gancho — la protagonista mira fotos de amigas celebrando; «¿Alguna vez has sentido que todos avanzan… menos tú?»
2. Las esperas que duelen — tarjeta «Lo sentimos… NO SELECCIONADA», plano medio contenido, primer plano.
3. La vida no está en pausa — camina por la calle; la cámara la acompaña; color y expresión cambian.
4. Pablo y Filipenses 4:11 — casa romana (Hch 28), plano medio escribiendo, papiro con el versículo (RVR1960).
5. El aprendizaje — el papiro se transforma en su Biblia; «El contentamiento / también se aprende».
6. Vivir con propósito — cuaderno, servicio comunitario, momento sencillo en la cocina.
7. Confianza — Biblia junto a la ventana; «Confía en Dios / también durante la espera».
8. Cierre — amigas caminando, «Aquí caminamos juntas», logo y «Comenta COMUNIDAD».

## Voz (`voz/`)
- `original/VIRTUOSAS_03_v2_ORIGINAL.m4a`: grabación intacta.
- `process_voz.py`: reparación de chasquidos de labios aislados; reducción espectral con perfil de ruido propio y supresión
  suave de eco (máx. −5 dB); acortado de pausas largas entre escenas; compuerta suave en pausas; nivelación por frase (±3 dB);
  paso alto, eliminador de chasquidos leve, de-esser suave, compresión 2:1 con ataque lento; −16 LUFS; limitador.
- `VIRTUOSAS_Reel3_VOZ-PROCESADA.wav` / `.mp3`: voz limpia sin música.
- `medidas.json`: frases y palabras clave medidas en la grabación; `timeline.py` → `src/timeline.json`.
- `make_audio.py`: música original (piano + pad, misma familia), efectos sutiles, ducking; pistas separadas en `public/`.

## Render
`SCALE=0.5 ./render.sh out/REVISION.mp4` (vista previa) · `./render.sh out/FINAL.mp4` (final, ~4 min).
