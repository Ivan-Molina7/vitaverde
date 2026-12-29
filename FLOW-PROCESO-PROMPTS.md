# FLOW-PROCESO-PROMPTS: planta que crece en "Cómo trabajamos"

Reemplaza la planta SVG de la sección "De la primera charla a un jardín que crece." (`#proceso`). Mismo flujo que `FLOW-VIDEO-PROMPTS.md`: imagen final, luego imagen de inicio editando la final, luego video "Frames to Video". Las imágenes y el video son IA y sirven solo de ambiente, no como trabajo real.

## Decisiones (sacadas del código y de las leyes de prompt-laws.md)
| Decisión | Origen |
|---|---|
| Vertical 9:16 | Veo solo da 16:9 o 9:16. La columna `.grow-art` es angosta y alta (`.grow-grid` en 2 columnas desde escritorio), y en móvil también es vertical. |
| Fondo BLANCO PURO #FFFFFF, no #F4F6F0 | Los modelos no clavan un hex y el video no tiene transparencia. En la web el video lleva `mix-blend-mode: multiply`: el blanco se vuelve exactamente `--bg: #F4F6F0` y no se ve borde. Es el equivalente a un PNG con transparencia. |
| Sin sombra proyectada, sin mesa, sin horizonte | Si hay sombra o superficie, el multiply deja un rectángulo visible. |
| Montículo de tierra flotando, abajo y centrado | La planta crece hacia arriba (ley 6, eje vertical). Margen amplio arriba para que el árbol no toque el borde y abajo para el medidor `.grow-meter`. |
| Planta: hortensia joven (arbusto) | Misma especie que el hero, perdona errores de anatomía (ley 5) y es creíble de plantín a arbusto en 8 s. |
| 4 etapas del scroll = 4 tramos del video | 0-25% semilla (Consulta), 25-50% brote (Planificación), 50-75% planta joven (Ejecución), 75-100% arbusto florecido (Mantenimiento). |
| Final en reposo 1,5 s | Ley 4: ahí queda la sección al terminar el scroll. |

## Orden de trabajo
1. Imagen FINAL (5.1), Nano Banana Pro, 9:16, máxima resolución. Generá 2 o 3 y elegí. Guardala en `raw/proceso-final.png`.
2. Imagen de INICIO (5.2): subí la final y pedí la edición. Guardala en `raw/proceso-inicio.png`.
3. Video (5.3): Frames to Video, primer fotograma = inicio, último = final. Veo 3.1 Lite, 9:16, 720p, 8 s, 1 variante, sin audio. Mirá el precio en Flow antes.

## 5.1 Imagen FINAL (se genera primero)
```
A photorealistic, high-resolution, 9:16 vertical studio photograph of a single young hydrangea shrub in full bloom, growing from a small neat mound of dark, moist, fine-grained brown soil. Shot on a 85mm lens at f/8, camera at the height of the middle of the shrub, perfectly level, everything from the soil to the top leaves in crisp sharp focus. Clean botanical-catalogue photography, true to life colours, natural and never oversaturated, fine natural detail, no HDR look.

BACKGROUND: a perfectly flat, seamless, pure white background (#FFFFFF), completely uniform from edge to edge, with no gradient, no vignette, no horizon, no floor, no table, no surface, and no cast shadow or reflection of any kind. The soil mound and the plant float on the pure white as if cut out. The light is soft, bright, even studio light from the front and slightly above, wrapping gently around the plant, with no hard shadows.

COMPOSITION: the plant is centred exactly on the vertical axis, with the same space to the left and to the right. The soil mound sits at about 80 percent of the frame height, about 30 percent of the frame width, with at least 15 percent of empty white below it. The shrub rises from the mound and fills the frame up to about 70 percent of the frame height, with at least 12 percent of empty white above the highest leaf. The shrub is about 55 percent of the frame width at its widest, leaving clear white space on both sides.

THE PLANT: one single shrub with several slender, upright brown-green woody stems, branching naturally, covered in healthy, glossy, mid-to-deep green hydrangea leaves with visible veins and serrated edges. Five or six full round mophead flowers, 10 to 14 centimetres across, in soft blue and lilac with one pale pink, placed at the top and sides of the shrub, over the leaves. Natural, elegant, balanced shape, healthy and lush. One small honey-gold accent only: the faint warm centre of a few tiny florets inside the flowers.

Overall palette: pure white, many fresh greens from sage to deep forest green, dark soil brown, and the soft blue, lilac and pink of the flowers.

No people, no hands, no pot, no container, no garden tools, no animals, no insects, no bees, no butterflies, no water drops, no text, no logos, no lettering, no watermarks, no ground plane, no shadow, no gradient background, no illustration, no painting, no 3D render.
```

## 5.2 Imagen de INICIO (se crea editando la FINAL)
Herramienta: Nano Banana Pro en modo edición. Referencia: la imagen FINAL aprobada. Una sola variante, 9:16.
```
Keep the exact same camera position, lens, framing, perfectly flat pure white background (#FFFFFF), lighting, and the exact same small mound of dark, moist, fine-grained brown soil in exactly the same position, size and shape as in the reference image. Only change the plant: this is the same spot at the very beginning, before anything has grown.

Remove the whole shrub, all its stems, leaves and flowers. In its place, on top of the centre of the soil mound, show only one single plump, pale tan-brown hydrangea seed, resting half buried in the soil, with a tiny, barely visible hint of a pale white root tip. Nothing else grows, nothing else is on the soil. The seed is small, about 3 percent of the frame width, so the frame above the mound is completely empty pure white.

The background stays perfectly flat pure white with no gradient, no vignette, no floor, no surface, no cast shadow and no reflection. The light stays soft, bright and even. Do not add any plant, leaf, sprout, flower, pot, hand, tool, insect, text or logo. Do not move or resize the soil mound.
```

## 5.3 Video
Modo: Frames to Video. Primer fotograma: imagen de INICIO. Último fotograma: imagen FINAL. Veo 3.1 Lite, 9:16, 720p, 8 s, 1 variante, sin audio.
```
Locked-off, perfectly stabilized static camera, no camera shake, no zoom, no pan, no tilt. A single continuous, smooth, steady time-lapse of one hydrangea growing from a seed into a lush flowering shrub, on a perfectly flat, seamless pure white background (#FFFFFF) that never changes. The soil mound stays in exactly the same position and shape from the first frame to the last. The plant grows straight up from the centre of the mound along the vertical centre axis of the frame.

The growth happens in four continuous phases, flowing into each other without any cut. First, the seed on the soil mound cracks gently and a thin pale root tip and a tiny pale-green sprout push out of the soil. Second, the sprout rises, a slender stem lengthens and the first two small round leaves open, then the first true serrated leaves unfold one after another. Third, the stem thickens and turns a little woody, new stems branch outward, and pairs of larger glossy green leaves open along every stem, so the plant becomes a young leafy shrub. Fourth, round green flower buds form at the tips of the stems, swell, and slowly open into full round mophead flowers in soft blue, lilac and one pale pink, in the same places they have in the last frame. The plant stays within the central part of the frame, with clear white space on both sides and above.

The motion is slow, organic and at a constant pace, with leaves unfurling naturally and stems gaining gentle strength, never mechanical. The plant stays alive with only tiny natural micro-movements as it grows; no wind, no swaying. The light stays soft, bright and even and does not change: no flicker, no exposure jumps, no flashes, no shadows appear on the white background.

The last one and a half seconds hold completely still on the finished, lush, flowering shrub, with no movement at all.

No person, no hand, no tool, no pot, no animal, no insect, no falling petals, no water, no text or lettering anywhere. Natural photographic realism with fine leaf, stem, petal and soil texture. Silent, no music, no dialogue, no sound effects.

Negative: people, hands, tools, pot, watering can, animals, insects, bees, butterflies, falling petals, falling leaves, new objects appearing, text, logos, watermarks, camera shake, camera movement, zoom, fast motion, jump cuts, flicker, flashing light, sudden exposure change, shadow on the background, floor, table, horizon, gradient background, morphing frames, warping leaves, melting stems, smoke, fog, rain, fireworks.
```

## 6. Qué rechazar
- Fondo con degradado, sombra, piso, o un blanco distinto al principio y al final.
- Cámara que se mueve o hace zoom. La tierra que cambia de forma o lugar.
- La planta que "aparece" por fundido en vez de crecer. Hojas o tallos que se deforman.
- Flores que salen en el último instante en vez de abrirse. Parpadeo de luz.
- Si sale como fundido entre dos fotos, simplificá: sacá las flores de las dos imágenes (final = arbusto solo con hojas) y probá de nuevo.

## 7. Postproducción (cuando exista `raw/proceso-raw.mp4`)
Mismo `-g 8` que el hero para que el scrub sea fluido. Recorte vertical y peso chico, sin audio:
```
ffmpeg -i raw/proceso-raw.mp4 -vf "scale=540:-2" -c:v libx264 -crf 20 -preset slow -g 8 -keyint_min 8 -pix_fmt yuv420p -movflags +faststart -an sitio/assets/proceso-scrub.mp4
ffmpeg -sseof -0.1 -i sitio/assets/proceso-scrub.mp4 -update 1 -frames:v 1 -q:v 2 sitio/assets/proceso-ending.jpg
```
Si el blanco no es 255, subilo con `-vf "curves=all='0/0 0.95/1'"` antes del scale. Peso objetivo: menos de 3 MB. En CSS: `.grow-art video { mix-blend-mode: multiply; }`. La imagen final es el respaldo para móvil y para movimiento reducido (con `multiply` también).

## 8. Integración (cuando el video esté aprobado, no antes)
- En `index.html` (líneas 184 a 208, `.grow-art`): reemplazar el `<svg>` de la planta por `<video muted playsinline preload="auto" aria-hidden="true" tabindex="-1">`, conservar `.grow-meter`.
- En el JS del scroll: el progreso de `.grow` (hoy da `data-stage` 0 a 4) pasa a `video.currentTime = progreso * duration`, con interpolación en rAF. Se mantienen los 4 pasos de texto.
- Quitar del CSS las reglas `.plant`, `.soil`, `.seed`, `.stem`, `.branch`, `.leaf`, `.c`, `.bloom`.
- Fallback sin video o con movimiento reducido: la imagen final.
- Sumar al pie que la imagen y el video de ambiente son generados con IA.

## 9. Lista de verificación
- [ ] Imagen final aprobada: fondo blanco puro, sin sombra, planta centrada, margen arriba y abajo
- [ ] Imagen de inicio aprobada: misma tierra, misma posición, solo la semilla
- [ ] Precio en créditos confirmado en Flow
- [ ] Video: cámara fija, fondo blanco constante, crecimiento continuo, final quieto
- [ ] Audio eliminado (`-an`)
- [ ] Probado con `multiply` sobre `#F4F6F0`: sin borde visible
- [ ] Probado en un celular real
