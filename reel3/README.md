# VIRTUOSAS · Reel 3 — «Contentamiento no es resignación» (guion definitivo)

1080×1920 · 30 fps · H.264 · 69,3 s (la narración procesada dura 66,6 s; se priorizó la voz sobre la duración objetivo).
Misma identidad de la serie: personajes, escenarios y componentes reutilizados de `contento/` (`src/char.tsx`, `src/props.tsx`, `src/world.tsx`, `src/lib.tsx`).

## Reedición visual v2 (`out/VIRTUOSAS_Reel3_Contentamiento_FINAL_v2.mp4`)
Guion, voz y limpieza de audio idénticos a la v1. Cambia la narrativa visual (`src/scenes.tsx`, composiciones nuevas en `src/world2.tsx`):
1. Teléfono con publicaciones de amigas → primer plano de su rostro iluminado por la pantalla. Texto: la pregunta.
2. Manos con la carta (sello NO SELECCIONADA) → reacción contenida en la calle. Texto: «Una puerta que se cerró.»
3. Travelling por la calle con pájaros → travelling cercano en «…finalmente comienza». Texto: «esperando que algo cambie…»
4. Pablo con gradación sepia (general → medio → papiro). Texto: solo Filipenses 4:11.
5. El papiro se funde en su Biblia (mismo versículo resaltado) → sala de día → plano cercano. Texto: «El contentamiento / también se aprende».
6. Sirviendo con otras → café de la mañana → riega una planta que florece. Texto: «Lo que Dios ya puso / delante de ti».
7. Biblia bajo la lámpara → rostro nocturno → ventana abierta. Texto: «Confía en Dios / También durante la espera».
8. Amigas caminando → logotipo. Texto: «Aquí caminamos juntas» · «Comenta COMUNIDAD».
Regla de escritura (`fit()`): toda animación de texto termina ≥ 0,4 s antes del corte de su plano; si no cabe, empieza antes (nunca se acelera).
La versión anterior del montaje se conserva en `src/scenes_v1.tsx.txt` y `out/VIRTUOSAS_Reel3_Contentamiento_FINAL.mp4`.

## Escenas v1 (`src/scenes_v1.tsx.txt`)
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

## v3
Corrección ortográfica visual: en la escena 7 la «T» mayúscula de Allura tenía un adorno sobre la «a» que parecía una segunda tilde; ahora se escribe «también durante la espera» (solo tilde en la «é»). Mismo montaje, voz y audio que v2. Archivo: `out/VIRTUOSAS_Reel3_Contentamiento_FINAL_v3.mp4`.

## v4 — escenarios propios del Reel 3
Para que el episodio tenga su propia identidad, ningún escenario se comparte con el video anterior de contentamiento (calle, sala, cocina, comunidad, cuarto de oración, jardín y habitación romana quedaron fuera). Motivo visual nuevo: **la estación de la espera** (`src/world3.tsx`).

1. Teléfono → andén: el tren se va con todos y ella se queda en el banco.
2. Manos con la carta → tablero de salidas «EN ESPERA» y ella orando en el banco.
3. Pasan los trenes y las estaciones del año (primavera → invierno), el reloj gira; en «finalmente comienza» plano cercano y vuelve la luz.
4. Roma de noche (casa alquilada, Hch 28:30) → la mano encadenada de Pablo escribe junto a la lámpara → rollo que se abre con Filipenses 4:11.
5. El rollo se funde en su Biblia → taller de alfarería; en «se forma» las manos dan forma a la vasija.
6. Guarda el boleto y deja el andén → puesto de flores con la señora → riega su planta.
7. Ora en el porche entre luciérnagas → primer plano → descansa sobre una manta, plano cenital.
8. Tres amigas por la orilla al amanecer → logotipo y CTA.

Guion, voz, tiempos, música y efectos idénticos a v2/v3. La v2/v3 del montaje se conserva en `src/scenes_v2.tsx.txt`.
Archivos: `out/VIRTUOSAS_Reel3_Contentamiento_FINAL_v4.mp4`, `out/REVISION_Reel3_v4_media-resolucion.mp4`.
