# VIRTUOSAS · Episodio 4 — «Contentamiento no es resignación»

Vertical 9:16 · 1080×1920 · 30 fps · H.264 · ~52 s. **Misma línea gráfica que los episodios anteriores**: reutiliza `lib.tsx` (Reveal, Words, Mark, Scribble, Draw, Write, Stamp, Lined), `char.tsx` (protagonista y amigas), `props.tsx` (sala, ramita, cuadro «hoy.»), tipografías (Playfair Display, DM Sans, Allura, Caveat), paleta `C`, grano + textura gouache, viñeta y transiciones de la serie.

Nuevo en este episodio (compatible con la serie):
- Poses de la misma protagonista: hombros encogidos y desánimo (`shrug`) / se endereza.
- Transición `page` (cambio de página del cuaderno).
- Capa de efectos de sonido sintetizados: papel, lápiz, tachado, pop, palomitas (tick), resaltador, campanita al volver el color.
- `EVENTS` en `voz/timeline.py`: fuente única de tiempos para animaciones **y** efectos de sonido.

## Círculo manuscrito editorial (estándar de la serie desde el Reel 3)
`<Circled>` en `src/lib.tsx`: mide el texto real con la fuente cargada (`textWidth`), calcula un óvalo de lados llenos
(superelipse n≈2,5) que deja las cuatro esquinas del texto DENTRO con margen, añade irregularidad orgánica por semilla
(cada palabra con forma distinta), curvas Bézier suaves (Catmull-Rom), 1,1 vueltas con cierre por fuera, trazo fino (5 px)
y dibujo progresivo. Se dibuja detrás del texto (zIndex), sin relleno. Usar en lugar de `Scribble` en próximos episodios.

## Reel 3 · montaje final (storyboard aprobado)
Escenas: 1 Gancho (4 s) · 2 Resignación, calle (7 s) · 3 Contentamiento (5 s) · 4 Pablo bajo custodia, Hch 28 (10 s) · 5 APRENDIDO → gota de tinta (5 s) · 6 Agradecer / Servir / Confiar (8 s) · 7 Jardín con las amigas (9 s) · 8 Cierre (4 s) = 52 s.
- Ilustraciones nuevas (vectores): `src/world.tsx`. Montaje: `src/scenes.tsx`, `src/Video.tsx`.
- Pistas independientes: `public/musica.wav` (con ducking), `public/efectos.wav`, `public/vo.wav` (voz, cuando exista). Volumen por pista: `VOLUMEN` en `src/Video.tsx`.
- Tiempos: `python3 voz/timeline.py storyboard` (sin voz) o `real` (con la grabación); después `python3 voz/make_audio.py`.
- Vista previa a media resolución: `SCALE=0.5 ./render.sh out/PREVIEW_media.mp4` (~1 min). Final: `./render.sh` (~3 min).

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
