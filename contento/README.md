# VIRTUOSAS · Episodio 4 — «Contentamiento no es resignación»

Vertical 9:16 · 1080×1920 · 30 fps · H.264 · ~52 s. **Misma línea gráfica que los episodios anteriores**: reutiliza `lib.tsx` (Reveal, Words, Mark, Scribble, Draw, Write, Stamp, Lined), `char.tsx` (protagonista y amigas), `props.tsx` (sala, ramita, cuadro «hoy.»), tipografías (Playfair Display, DM Sans, Allura, Caveat), paleta `C`, grano + textura gouache, viñeta y transiciones de la serie.

Nuevo en este episodio (compatible con la serie):
- Poses de la misma protagonista: hombros encogidos y desánimo (`shrug`) / se endereza.
- Transición `page` (cambio de página del cuaderno).
- Capa de efectos de sonido sintetizados: papel, lápiz, tachado, pop, palomitas (tick), resaltador, campanita al volver el color.
- `EVENTS` en `voz/timeline.py`: fuente única de tiempos para animaciones **y** efectos de sonido.

## Storyboard (8 escenas)
1. Gancho: hoja de cuaderno, «RESIGNACIÓN» a mano → tachado con acento sonoro → «CONTENTAMIENTO no es RESIGNACIÓN».
2. Resignación: sala desaturada, ella encoge los hombros; «Ya ni modo, / esto es lo que me tocó» en tiras de papel → primer plano «Se rinde por dentro».
3. Contentamiento: el color regresa, se endereza y sonríe (misma sala, mismas circunstancias); «AQUÍ TAMBIÉN / Dios está obrando».
4. Filipenses 4:11 · RVR1960: Biblia, «Pablo lo escribió estando preso», tarjeta con el versículo y «he aprendido» resaltado.
5. «APRENDIDO»: sello, subrayado y círculo a mano; «Lo aprendió. / Y tú también puedes aprenderlo».
6. Nota adhesiva «Hoy…» con tres acciones y palomitas: Agradece lo que hoy sí tienes · Sirve donde hoy estás · Confía a Dios lo que hay en tu corazón.
7. Las tres amigas con café: «Confiar en Dios también es DESCANSAR cuando no entiendo sus tiempos».
8. Cierre: logo, ramitas, «Una vida plena en Cristo, hoy.» · «Comenta COMUNIDAD».

## Narración (`voz/script.json`)
Pendiente la grabación real. Flujo:
1. Copiar la grabación a `voz/narracion.m4a`.
2. Medir frases y palabras clave → `voz/medidas.json` (silencios + transcripción automática).
3. `python3 voz/process_voice.py` → `voz/voz_procesada.wav`, `public/vo.wav`.
4. `python3 voz/timeline.py real && python3 voz/make_audio.py` (escenas, eventos, música, SFX, ducking).
5. `./render.sh` → `out/VIRTUOSAS_Contentamiento-no-es-resignacion.mp4` (~3 min).

Volúmenes por pista en `voz/make_audio.py`: música ≈ −11 dB bajo la voz y −8 dB extra de ducking mientras se habla; ganancias de cada efecto en la lista `FX`.
