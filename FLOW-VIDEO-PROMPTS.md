# FLOW-VIDEO-PROMPTS: hero de VitaVerde

## Lo que entendí del proyecto
- **Rubro:** jardinería y paisajismo (diseño y construcción de jardines, riego, mantenimiento de áreas verdes, venta de plantas, tierra, césped y piedras). Desde balcones hasta chacras.
- **Negocio:** VitaVerde (la web actual dice JardinArte; el nombre sigue pendiente de confirmar con el dueño, ver `review/PENDIENTES.md`). El video no lleva ningún nombre ni texto.
- **Paleta (de `sitio/assets/css/styles.css`):** fresco y luminoso. Fondo `#F4F6F0`, verde salvia `#8FA88A` y `#B9CBB2`, verde bosque `#2C4A38` y `#3C6149`, piedra `#A3A69C`, lino `#F3EADC`, y miel `#C2843F` solo como acento mínimo.
- **Lado libre para el texto: IZQUIERDA, y toda la franja inferior.** El texto vive abajo a la izquierda.
- **Falta:** nada importante. No hice preguntas.

## 1. Aviso
Las imágenes y el video se generan con IA y sirven solo como ambiente visual del hero. No se usan como "trabajos realizados" del negocio ni se presentan como trabajos reales.

## 2. Qué código usé para cada decisión de composición

El hero de hoy es un contenedor vacío. No tiene ningún elemento dibujado, así que la composición sale del layout del texto y del scrim, no de una forma que copiar.

| Decisión | Detalle del código que la origina |
|---|---|
| Texto abajo a la izquierda, sujeto arriba a la derecha | `.hero-stage { display: grid; align-items: end }` y `.hero-copy { width: var(--wrap) }`: el bloque de texto (etiqueta, título, bajada, botones) se apoya en el borde inferior y se alinea a la izquierda. |
| El texto ocupa casi la mitad del ancho y buena parte de la altura | `.hero-title { font-size: clamp(3rem, 1.4rem + 7.5vw, 7.5rem); max-width: 11ch }`: dos líneas muy grandes ("Tu jardín," / "en buenas manos."), más `.hero-sub { max-width: 34ch }` y los botones. En 1440 px de ancho el título llega a unos 7,5 rem. |
| La franja inferior debe ser tranquila y de poco contraste | `.hero-scrim`: degradado crema `rgba(244,246,240)` que arranca en 0 al 35% de la altura, pasa a .55 al 75% y a .85 al 100%. La imagen se aclara mucho abajo, así que ahí no va nada importante. |
| Imagen clara, aireada y de tonos frescos, no oscura | Todo el diseño es claro: `--bg: #F4F6F0`, y el fondo vacío del contenedor `.hero-media` es un degradado `#E5ECDF` a `#D6E1CF`. Tanto el cielo nublado claro del inicio como el celeste del final son claros, así que el texto oscuro (`--ink: #1E2F26`) mantiene el contraste. |
| Lo importante en la franja central, la izquierda libre | Variante móvil (`scrub-pipeline.md`, `crop=ih*9/16:ih`): el recorte vertical toma solo el centro, del 34% al 66% del ancho. Por eso la masa principal de flores y el sendero se centran entre el 34% y el 66%, y la izquierda (0% a 33%) queda libre para el texto (`.hero-copy`, alineado a la izquierda). |
| Zona superior despejada | `.nav` es fija arriba, con fondo translúcido al hacer scroll. El tercio superior es solo cielo, así que el menú se lee sobre un fondo calmo. |
| El final del video es el hero ya compuesto | `--hero-h: 100svh` hoy; se sube a unos 400vh al integrar el video. El final reposa y ahí empieza `.values`. |
| Color | La paleta del sitio es verde salvia, verde bosque y piedra (`--salvia`, `--forest`, `--piedra`), con el acento miel en dosis chicas. En la imagen, las flores azules, lilas, rosas, blancas y amarillas son el color fuerte, usado con el mismo criterio: en dosis, sobre una base de verdes y piedra. |
| Imagen de respaldo = la imagen FINAL | `@media (max-width: 720px)` y las otras 4 condiciones del hero fijo muestran una imagen fija. Conviene que esa imagen sea la final (el jardín cuidado), no la de inicio. |

## 3. La escena: un jardín "meh" que cobra vida

Escena indicada por el usuario. **Idea:** un jardín apagado que, después del mantenimiento, pasa a ser espectacular, lleno de flores y color. El inicio no está seco ni abandonado, solo apagado. Se busca vida, color, aire y pureza.

| | Inicio | Final |
|---|---|---|
| Cielo | Cubierto, gris claro y parejo | Celeste limpio de las 2 de la tarde, con pocas nubes blancas suaves |
| Luz | Plana y difusa, sin sombras | Sol alto, sombras cortas y suaves, brillo en hojas y pétalos |
| Césped | Verde apagado, algo alto y desparejo, sin franjas, borde desprolijo | Verde intenso, corto, con franjas de corte y borde nítido |
| Plantas | Las mismas de la final, en el mismo lugar, algo desordenadas, con botones cerrados y muy pocas flores de color apagado | Hortensias abiertas en azul, lila y rosa, con flores blancas y amarillas y verdes variados |
| Mantillo | Claro y gastado | Oscuro y recién puesto |
| No hay | Amarillos, hojas caídas, tierra a la vista | |

**Regla de oro del cambio:** nada aparece de la nada. Las flores del final salen de los botones que ya están en la imagen de inicio, en el mismo lugar. Lo que cambia es el estado, el color y la luz.

**Riesgo (dicho con honestidad):** es la versión más exigente de las que probamos. Cambian a la vez las flores, el césped, el mantillo, el cielo y la luz. Con Veo 3.1 Lite puede salir como un fundido entre dos fotos y no como una transformación. En la sección 6 está el orden para simplificar si pasa.

**Composición:**
- **Franja central (34% a 66% del ancho):** lo importante. La masa principal de hortensias y el sendero, con el punto focal hacia el 50% a 55% del ancho y el 55% del alto. Es lo que sobrevive al recorte vertical del celular.
- **Izquierda (0% a 33% del ancho) y 30% inferior:** césped liso, calmo y de bajo contraste, para el texto.
- **Tercio superior:** solo cielo, con el 10% más alto muy calmo por el menú.
- **Cámara:** altura de rodilla, lente de 35 mm, horizonte nivelado, fija.

## 4. Orden de trabajo (no se cambia)
1. **Imagen FINAL** (barato), generada primero con el prompt de la sección 5.1. Se aprueba. Es también el respaldo fijo del celular. Conviene generar 2 o 3 variantes y elegir la mejor.
2. **Imagen de INICIO**, creada **editando la final** (subila como referencia) con el prompt de la sección 5.2: misma cámara, encuadre, fondo, plantas, piedras y sendero; solo cambian el estado del jardín y el clima. Se aprueba.
3. **Video** (caro) en "Frames to Video": primer fotograma = imagen de inicio, último fotograma = imagen final. Veo 3.1 Lite, 720p, 16:9, 8 s. El costo es igual para 4, 6 u 8 s, así que se genera directo de 8 s, sin borrador, **1 solo video por pedido** (con 2 se duplica el costo).
4. **Precio:** antes de cada generación, mirá cuántos créditos cuesta en Flow. Si no está claro, no generes. No puedo ver tu saldo ni el precio desde aquí.

## 5. Prompts

### 5.1 Imagen FINAL (se genera primero)
- **Dónde se usa:** último fotograma del video, imagen de respaldo (`hero-ending.jpg`) y hero fijo en celular.
- **Herramienta:** Nano Banana Pro en Google Flow, generación desde texto.
- **Formato:** 16:9, la mayor resolución disponible. Guardala en máxima calidad como `raw/hero-final.png`.

```
A photorealistic, high-resolution, 16:9 landscape photograph of a spectacular, lush residential flower garden at about two o'clock in the afternoon on a bright, clear day in late spring. Shot on a 35mm full-frame lens at f/8, camera at about knee height (roughly 50 centimetres above the ground), perfectly level horizon, the lawn in the foreground, the flower bed and the path in the middle ground all in crisp sharp focus, and the far background softly out of focus. The feeling is air, openness, purity, life and colour: fresh, clean, luminous, real documentary-style garden magazine photography, true to life colours, vivid but natural and never oversaturated, fine natural detail, no HDR look, no artificial look.

SKY AND LIGHT: the top third of the frame is a clean, pure, clear sky-blue (celeste) afternoon sky, a very gentle gradient slightly paler toward the horizon, with just a few small, soft, white fair-weather clouds, no dramatic clouds and no haze. The light is bright and clean sunlight from high up, coming slightly from the upper left, with short, soft-edged shadows under the shrubs and gentle bright highlights on the leaves and petals. A sense of space, fresh air and purity.

COMPOSITION AND SPACE FOR TEXT: the left third of the frame (from 0 to 33 percent of the width) and the bottom 30 percent of the frame are wide open, smooth lawn only, calm, quiet and low in contrast, with no flowers and no strong shapes, because large text will be placed there. The top 10 percent of the frame is plain calm sky. All the important content is in the central vertical strip between 34 and 66 percent of the frame width, with the focal point at about 50 to 55 percent of the width and 55 percent of the height.

MAIN SUBJECT: a wide, generous, gently curved flower bed that sweeps from the right edge of the frame toward the middle distance, spanning from roughly 34 percent to 100 percent of the frame width and from roughly 28 percent to 70 percent of the frame height. It is held by a low, curved edging of natural pale beige and light grey flat stone pavers with fine joints, with a crisp, sharp, clean line against the lawn. A gently curving garden path of flat, pale cream and light grey natural flagstones with thin joints of fine gravel winds from the bottom of the frame at about 55 percent of the width, up through the lawn and along the front of the bed into the middle distance, narrowing with perspective. The path is clean, sharp and clear. The bed is covered in fresh, dark chocolate-brown mulch, evenly spread and clean, visible between the plants.

THE PLANTS, in layers: at the back and centre, large mature hydrangea shrubs about one metre tall, covered in abundant fully open round mophead flowers, 15 to 20 centimetres across, in blue, in soft lilac and in pink, arranged in groups (blue ones around 45 percent of the width, lilac ones around 60 percent, pink ones around 78 percent), about 30 to 40 flower heads in total, over healthy, lush, glossy green leaves. In front of and between the hydrangeas: clumps of white flowers, white shasta daisies with yellow centres, and golden-yellow flowers, yellow coreopsis and yellow yarrow. Along the front edge, a rich variety of greens and textures: broad blue-green hostas, soft silvery-green lamb's ear, feathery light green ferns, fine fountains of light green ornamental grass, and a few round dark green boxwood balls. The whole bed is full, dense, abundant, healthy and colourful, but arranged in a natural, elegant way.

THE LAWN: intense, deep, healthy green, mown short at about three centimetres, with clearly visible light and dark diagonal mowing stripes, each about 40 to 50 centimetres wide, following the perspective and leading toward the bed. The stripes are softer and lower in contrast in the left and bottom foreground. The edge of the lawn along the stones and along the path is crisp and neat.

BACKGROUND: behind the bed, a soft out-of-focus low informal hedge in mid green and a few slender deciduous trees with fresh green leaves, whose crowns reach only into the lower part of the sky, so the top third stays mostly open sky.

Overall palette: clean sky-blue, many fresh greens, pale stone beige and grey, dark mulch brown, with the blue, lilac, pink, white and yellow flowers as the only strong colours.

No people, no animals, no birds, no insects, no bees, no butterflies, no vehicles, no garden tools, no wheelbarrow, no garden furniture, no text, no logos, no watermarks, no dramatic sky, no lens flare, no sun rays, no HDR look, no oversaturated colours, no neon colours, no illustration, no painting, no 3D render.
```

### 5.2 Imagen de INICIO (se crea editando la FINAL)
- **Dónde se usa:** primer fotograma del video; póster mientras carga.
- **Herramienta:** Nano Banana Pro en Google Flow, en modo edición.
- **Referencia:** subí la imagen FINAL aprobada. Una sola variante.
- **Formato:** 16:9, la mayor resolución disponible.

```
Keep the exact same camera position, lens, framing, perspective, composition, horizon line, background hedge and trees, and every plant, stone and element in exactly the same position, size and shape as the reference image: the same curved flower bed, the same low stone edging, the same curved flagstone path, the same hydrangea shrubs, and the same clumps of daisies, coreopsis, yarrow, hostas, lamb's ear, ferns, grasses and boxwood balls, each in exactly the same place. Only change the state of the garden and the weather: this is the same garden before it has been maintained, dull, flat and uncared-for, but not dry, not abandoned and not dead. Do not add, remove or move any plant or object.

SKY AND LIGHT: a fully overcast sky, an even, flat, light-grey cloud cover over the entire top third of the frame, with no blue, no visible sun and no cloud shapes. The light is soft, flat and diffused, with no shadows and no highlights, low contrast. The colours of the whole scene are muted and slightly desaturated. The mood is calm, grey and quiet.

LAWN: a dull, muted grey-green, not yellow, about 8 to 10 centimetres tall, shaggy, uneven and patchy in height, with stray blades leaning in different directions, no mowing stripes at all. The edge is untidy and indistinct: long blades flop over the stone edging and over the sides of the flagstone path, so the boundary between lawn, stones and path is soft and ragged. There is no bare soil, no yellow areas, no dead patches and no fallen leaves anywhere.

PLANTS: the same plants in exactly the same places, but slightly disordered and unkempt: stems sprawling and leaning a little, plants slightly overgrown and tangled, hostas a little floppy, grasses untidy, all with a duller, flatter green. On the hydrangea shrubs, every flower head is still a tight, closed, compact bud, a small pale-green round knob, positioned exactly where each full bloom is in the reference image. Only very few flowers are open, about three to five across the whole bed, small and in washed-out, pale, muted colours. The daisies, coreopsis and yarrow are also only closed green buds, with the same positions as their flowers in the reference image. No yellow leaves, no brown leaves, no wilting and no dead plants.

MULCH AND STONES: the mulch is a light, faded, tan-beige colour, worn, flattened and thin, but with no bare soil visible and no weeds. The stone pavers and the flagstone path are the same stones in the same place, slightly dull and dusty in the flat light, with no moss.

Keep the left third and the bottom 30 percent of the frame calm and low in contrast, and keep the central strip as the focal area. Do not add any people, animals, tools, wheelbarrow, rubbish, text, logos, new plants, new flowers or any new object.
```

### 5.3 Video
- **Dónde se usa:** hero con scroll en escritorio (`hero-scrub.mp4`).
- **Modo:** Frames to Video (primer y último fotograma).
- **Primer fotograma:** imagen de INICIO aprobada. **Último fotograma:** imagen FINAL aprobada.
- **Duración:** 8 s, 16:9, 720p, Veo 3.1 Lite, 1 variante, sin audio.

```
Locked-off, perfectly stabilized static camera, no camera shake, no zoom, no pan, no tilt. An extremely slow, calm and continuous time-lapse of a dull garden under an overcast grey sky coming to life and becoming a spectacular, colourful flower garden under a clear sky-blue afternoon sky. The framing, the lens, the horizon, the hedge, the trees, and the exact position and shape of every plant, the curved stone edging and the flagstone path all stay in exactly the same place from the first frame to the last frame.

The garden comes to life gradually and smoothly, everything at the same time. The tight, closed green buds on the hydrangeas slowly swell and open outward into large, full, round mophead flowers in blue, lilac and pink, each one opening exactly where its bud was. The closed buds of the white daisies, the yellow coreopsis and the yellow yarrow slowly open into white and golden-yellow flowers in the same positions. The dull, flat greens of all the leaves slowly deepen into intense, fresh, glossy greens of many tones. The shaggy, uneven lawn slowly becomes short, dense and an intense deep green, with clear light and dark diagonal mowing stripes gradually appearing, and its ragged edge along the stones and the path slowly becomes a crisp, sharp, clean line. The pale, worn mulch slowly turns a rich dark chocolate-brown.

At the same time, the flat grey overcast sky slowly begins to open: the grey cloud cover gradually thins and parts, and a clean sky-blue sky appears behind it with just a few small soft white clouds remaining. The light gradually and steadily changes from flat and diffuse to bright, clean afternoon sunlight, and short soft shadows gently grow under the shrubs while the colours become vivid and natural. The light change is smooth and continuous, with no flicker, no sudden exposure jumps and no flashes.

No new plant, no new object, no person, no animal and no tool ever appears: every flower comes from a bud that was already there. The change is slow and steady during the first six and a half seconds, and the last one and a half seconds hold completely still on the final spectacular garden, with no movement at all.

Everything else is static: no wind, leaves and flowers do not sway, no insects, no falling petals, no water. Natural photographic realism, fine petal, leaf, mulch and grass texture, silent, no music, no dialogue, no sound effects.

Negative: people, hands, tools, lawn mower, wheelbarrow, machines, cars, animals, birds, bees, butterflies, insects, falling petals, new plants appearing, new objects appearing, text, logos, watermarks, camera shake, camera movement, fast motion, jump cuts, flicker, flashing light, sudden exposure change, lens flare, sun rays, god rays, fast moving clouds, morphing frames, warping leaves, moving stems, melting stones, smoke, fireworks, rain, fog, water spray.
```

## 6. Reglas del video
- 8 segundos, 16:9, 720p. Una variante por pedido: cada una gasta créditos. Si sale con defectos, se repite.
- Sin audio: "silent, no music, no dialogue" ya está en el prompt. Igual se quita el audio al exportar (`-an` en el comando de abajo).
- **Excepción intencional a la regla de la luz.** Por defecto estas tomas rechazan cualquier cambio de luz. Acá el cambio de cielo y de luz es parte del diseño: las nubes grises se abren hacia un cielo celeste y la luz plana pasa a sol de las 2 de la tarde. Se **acepta** un cambio de luz gradual, continuo y parejo, con sombras que crecen despacio. Se **rechaza** el que parpadea, salta o es brusco: cambios bruscos de exposición, destellos, rayos de sol, sombras que aparecen de golpe y nubes que corren rápido.
- **Rechazar** además cualquier toma con parpadeos, plantas, piedras o sendero que se deforman o se corren de lugar, cámara que se mueve o se acelera, personas, animales, aves, vehículos u objetos que aparecen, plantas o flores nuevas, o flores que salen en un lugar distinto al de los botones del inicio.
- Lenguaje de cámara que funciona: "locked-off", "perfectly stabilized", "extremely slow", "no camera shake". Evitar: "cinematic epic", "dramatic", "fast".
- Negativo universal: people, cars, animals, birds, text, logos, watermarks, camera shake, fast motion, jump cuts, flicker, morphing frames, warping objects, lens flare, smoke, fireworks.
- **Si el modelo no puede con todos los cambios a la vez** (sale como un fundido borroso entre dos fotos), simplificá en este orden, de a un paso por intento: **(1)** sacá de las dos imágenes el cambio del mantillo y del borde; **(2)** sacá las franjas del césped; **(3)** dejá el mismo cielo en las dos imágenes (celeste y con sol) y quedate con la apertura de flores y el cambio de césped. El cielo es lo último que conviene sacar, pero es el cambio que el modelo más suele resolver como fundido.

## 7. Postproducción (recetas de la skill)
Corrés los comandos desde la raíz del proyecto. El video crudo se guarda como `raw/hero-raw.mp4`, fuera de la carpeta `sitio/`, que es lo que se publica.

**Video para scrub (escritorio).** El `-g 8` es lo que hace fluido el scrub; no lo quites:
```
ffmpeg -i raw/hero-raw.mp4 -c:v libx264 -crf 18 -preset slow -g 8 -keyint_min 8 -pix_fmt yuv420p -movflags +faststart -an sitio/assets/hero-scrub.mp4
```

**Póster y frame final:**
```
ffmpeg -i sitio/assets/hero-scrub.mp4 -frames:v 1 -q:v 2 sitio/assets/hero-poster.jpg
ffmpeg -sseof -0.1 -i sitio/assets/hero-scrub.mp4 -update 1 -frames:v 1 -q:v 2 sitio/assets/hero-ending.jpg
```

**Secuencia para móvil (opcional).** El recorte toma el centro 9:16. En esta escena la masa principal de flores y el sendero caen dentro de la franja del recorte (34% a 66%), así que sobrevive:
```
mkdir sitio/assets/seq
ffmpeg -i raw/hero-raw.mp4 -vf "fps=12,crop=ih*9/16:ih,scale=540:-2" -c:v libwebp -quality 70 sitio/assets/seq/f_%03d.webp
```
Este ffmpeg ya tiene libwebp (se usó para las fotos). Cuenta los frames y el peso con las dos líneas de PowerShell de `ffmpeg-recipes.md`.

**Pesos objetivo:** video de scrub por debajo de unos 8 MB (si pasa, la skill pide descarga en streaming con indicador de carga). Secuencia móvil entre 2 y 4 MB. Si pasan, bajá la calidad, el ancho o los fps.

**Comprobación de reposo del final** (el final no debe moverse):
```
ffmpeg -i raw/hero-raw.mp4 -vf "tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG" -f null -
```
Cada frame imprime un `YAVG`. En la cola de la curva el valor tiene que volver a bajar y quedarse bajo. Si se mantiene alto hasta el final, el último tramo se mueve: recortá el final con la receta de `ffmpeg-recipes.md` ("El recorte del final").

**Respaldo estático:** la imagen FINAL aprobada, convertida a WebP o JPG con la receta "Tamaño de imágenes para web". Es la que se muestra en celular, con movimiento reducido y si el video no carga.

## 8. Integración en el sitio (para pasar a la skill, sin cambiar su mecanismo)

| Punto | Qué se hace | Archivo de la skill |
|---|---|---|
| Escenario fijo | `#hero-media` (hoy vacío) recibe el `<video>`, el `<canvas>` móvil y el póster. `--hero-h` sube de `100svh` a unos 400vh | `scrub-pipeline.md`, "La estructura del hero" |
| Carga del video | Descarga como Blob, con anillo de carga honesto si pesa más de unos 8 MB | `scrub-pipeline.md`, "Descarga el video como Blob" |
| Tiempo del video | Interpolación en un bucle rAF que descansa y control de saltos | `scrub-pipeline.md`, "Interpola el tiempo" y "Controla los saltos" |
| Cinco condiciones del hero fijo | Las mismas 5 queries en CSS y en JS (teléfono, tablet vertical, puntero grueso vertical, teléfono horizontal, movimiento reducido). Solo se muestra `hero-ending.jpg` | `scrub-pipeline.md`, "La condición del hero fijo" |
| Móvil | Hero fijo por defecto. La secuencia en canvas solo si pesa 2 a 4 MB y pasa la prueba en un celular real | `scrub-pipeline.md`, "Variante móvil" |
| Sin video | Si el video no carga, se muestra `hero-ending.jpg` y la página sigue completa | `scrub-pipeline.md`, "Completo sin el video" |
| Texto legible | El texto del hero ya tiene su scrim. Hay que medir el contraste en el peor frame (3,5:1 o más) | `scrub-pipeline.md`, "El sistema de legibilidad" |
| Accesibilidad | El video lleva `aria-hidden="true"` y `tabindex="-1"`, sin `controls`. `#hero-media` ya tiene `aria-hidden` | `scrub-pipeline.md`, "El piso de calidad" |
| Movimiento reducido en vivo | Escuchar el evento `change` y re-armar el scrub en ambas direcciones | `scrub-pipeline.md`, "Desbordamiento y movimiento reducido" |

## 9. Lista de verificación
- [ ] Imagen final aprobada: cielo celeste, flores abiertas abundantes, césped con franjas, izquierda e inferior calmas, y guardada en máxima calidad
- [ ] Imagen de inicio aprobada: cielo cubierto, mismo encuadre y mismas plantas en el mismo lugar, botones cerrados, sin amarillos, hojas caídas ni tierra a la vista
- [ ] Las dos imágenes comparadas una al lado de la otra: nada aparece ni desaparece, salvo botones y flores
- [ ] Precio en créditos confirmado en Flow antes de generar el video
- [ ] Video sin parpadeos de luz ni deformaciones, con la cámara quieta
- [ ] Cada flor sale de un botón que ya estaba en el inicio
- [ ] Audio eliminado (`-an`)
- [ ] Reposo del final comprobado con el comando de `tblend`
- [ ] Pesos dentro del objetivo (video menos de 8 MB, secuencia 2 a 4 MB)
- [ ] Póster y respaldo estático (la imagen final) listos
- [ ] Texto del hero legible en el peor frame, en escritorio y en celular
- [ ] Probado en un celular real

## 10. Versiones anteriores (descartadas)
- **Jardín marchito y amarillento que se recupera:** descartada por el usuario. El inicio resultaba feo y poco agradable.
- **Hortensias que solo florecen** y **césped que solo se corta:** el cambio era poco visible y no transmitía mano de obra.
- **Cantero con plantines que crecen:** hace aparecer cosas de la nada y la transición se ve rara.
