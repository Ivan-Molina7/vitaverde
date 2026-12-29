# PROMPT FLOW VIDEO — VERSIÓN PARA SITIOS HECHOS CON LA SKILL sitio-cinematico (HTML/CSS/JS puro)

Úsalo cuando el sitio base ya existe y fue creado con la skill. El hero de la skill es un escenario fijo (sticky) donde el scroll controla un video (`assets/hero-scrub.mp4`) y, en móvil, opcionalmente una secuencia de imágenes en canvas (`assets/seq/`). Este prompt hace que el documento de salida use esas mismas rutas y recetas, para que luego la skill lo integre sin inventar nada.

Cómo usarlo
1. Abre Claude Code en la carpeta del sitio ya construido, con la skill instalada.
2. Lo normal es que no lo uses directo: el Prompt A de `3 - PROMPTS-HERO-FLOW-E-IMAGENES.md` hace que Claude Code lo lea y rellene los corchetes solo. Si lo usas directo, copia el bloque "EL PROMPT", rellena los corchetes y pégalo.
3. El resultado es un documento `FLOW-VIDEO-PROMPTS.md` hecho a medida. No genera imágenes ni video.

Qué rellenar (solo si lo usas directo)
| Dato | Ejemplo |
|---|---|
| [RUBRO] | carpintería (puertas, portones, muebles) |
| [NOMBRE DEL NEGOCIO] | Puertas de Verdad |
| [PALETA] | madera clara y grafito, con acento cálido (o: "tómala del CSS del sitio") |
| [IZQUIERDA / DERECHA] | lado libre para el texto del hero, según el diseño ya hecho |
| [ESCENA o vacío] | si tienes una idea; si no, déjalo vacío y el prompt propone 3 |

---

## EL PROMPT (copiar y pegar)

```
Quiero preparar el material de imagen y video para el hero controlado por el scroll de este sitio, que ya fue construido con la skill sitio-cinematico. Genera un documento FLOW-VIDEO-PROMPTS.md con prompts listos para copiar y pegar, siguiendo exactamente las reglas de abajo. No generes imágenes ni videos tú: solo escribe el documento.

DATOS
Toma los datos del negocio de lo que ya existe en este proyecto (los archivos HTML y CSS del sitio, la paleta que ya usa y el archivo PENDIENTES.md). Resume en 4 líneas lo que entendiste (rubro, nombre, paleta, lado libre para el texto del hero) y dime solo lo que te falta. Si tienes dudas, hazme todas las preguntas juntas, en un solo mensaje, con tu recomendación por defecto en cada una. Si no falta nada importante, no preguntes y sigue.
- Rubro: [RUBRO]
- Negocio: [NOMBRE DEL NEGOCIO]
- Paleta: [PALETA]
- Lado libre para el texto del hero: [IZQUIERDA / DERECHA]
- Herramienta de imagen: Nano Banana Pro dentro de Google Flow (plan gratuito)
- Herramienta de video: Google Flow, modo "Frames to Video" (primer y último frame), Veo 3.1 Lite, 720p, 8 s, con créditos diarios gratis. No uso Higgsfield ni me pidas registrarme en nada. Antes de cada generación dime cuántos créditos cuesta; las genero yo en Flow y tú solo me das los prompts.
- Escena preferida (opcional): [ESCENA o vacío]

CONCEPTO (obligatorio respetarlo)
El hero es UNA sola escena con DOS estados: inicio y final. Al bajar con el scroll, la escena pasa de uno al otro; al subir, vuelve. La cámara está prácticamente fija: lo que cambia es la escena dentro del encuadre. Por eso solo vale UN cambio físico creíble en el mismo lugar (algo que se llena, se arma, se limpia, se repara, se enciende...). Si el cambio es un giro (puerta, tapa, ventana), el estado final queda abierto a unos 70 a 75 grados, nunca casi de canto: el modelo lo dibuja mejor. Nada de movimientos de cámara, ni de varios cambios a la vez, ni de objetos que entren desde fuera con trayectorias largas.
El FINAL del video debe quedar en reposo: es el estado compuesto con el que se asienta el hero y donde empieza el resto del sitio.

PRIMER PASO
Si no di una escena preferida, propón 3 ideas en una tabla corta (estado inicial, estado final, qué cambia, riesgo de que el modelo de video lo haga mal) y desarrolla en el documento SOLO la recomendada, sin esperar mi respuesta. Deja las otras dos listadas al final como alternativas.

ESTRUCTURA DEL DOCUMENTO
1. Aviso: las imágenes y el video son generados con IA y sirven como ambiente visual del hero. No se usan como "trabajos realizados" del negocio ni se presentan como trabajos reales.
2. Idea central (la escena y el cambio único).
3. Orden de trabajo, que no se cambia:
   - Primero las imágenes (barato): imagen de INICIO; cuando se apruebe, imagen FINAL generada A PARTIR de la de inicio con una edición de imagen, pidiendo el mismo encuadre, luz y fondo y que solo cambie lo indicado.
   - Después el video (caro), en modo de primer fotograma = imagen de inicio y último fotograma = imagen final. Esto evita que la escena se deforme.
   - Con Veo 3.1 Lite el costo es el mismo para 4, 6 u 8 s: genera directo de 8 s, sin borrador. Pide 1 solo video por pedido (con 2 se duplica el costo).
   - Revisar el precio antes de cada generación; si no está claro, no generar.
4. Prompts (en inglés, con encabezados en español): imagen de inicio, edición para la imagen final, y video. Cada uno con los campos: dónde se usa, modo, primer y último fotograma, duración.
   - Imagen de inicio: composición limpia y minimalista, espacio libre amplio del lado del texto, paleta indicada, lente tipo 35 mm, horizonte nivelado, sin personas, sin texto, sin logos.
   - Imagen final: "Keep the exact same framing, camera position, background, lighting and all elements as the reference image. Only change one thing: ..."
   - Video: cámara estabilizada y fija, movimiento extremadamente lento y calmado, la escena y el encuadre se mantienen idénticos salvo el cambio indicado, silencioso.
5. Reglas del video: 8 segundos, 16:9, en 720p, de a 1 variante por pedido (cada una gasta créditos); si sale con defectos, se repite, sin audio ("silent, no music, no dialogue" en cada prompt y quitar el audio al exportar). Rechazar cualquier toma con parpadeos, objetos o marcos que se deforman, cámara que se acelera, personas, vehículos, animales o aves que aparecen, o cambios de luz.
   Lenguaje de cámara que funciona: "locked-off", "perfectly stabilized", "extremely slow", "no camera shake". Evitar: "cinematic epic", "dramatic", "fast".
   Negativo universal: people, cars, animals, birds, text, logos, watermarks, camera shake, fast motion, jump cuts, flicker, morphing frames, warping objects, lens flare, smoke, fireworks.
6. Postproducción: usa EXACTAMENTE las recetas de la skill (lee references/ffmpeg-recipes.md y references/scrub-pipeline.md del proyecto; no inventes otras). Incluye con comandos listos y estas rutas:
   - Video para scrub (escritorio): ffmpeg -i raw.mp4 -c:v libx264 -crf 18 -preset slow -g 8 -keyint_min 8 -pix_fmt yuv420p -movflags +faststart -an assets/hero-scrub.mp4   (el -g 8 es lo que hace fluido el scrub; no lo quites)
   - Póster y frame final: ffmpeg -i assets/hero-scrub.mp4 -frames:v 1 -q:v 2 assets/hero-poster.jpg ; ffmpeg -sseof -0.1 -i assets/hero-scrub.mp4 -update 1 -frames:v 1 -q:v 2 assets/hero-ending.jpg
   - Secuencia para móvil (opcional): mkdir assets/seq ; ffmpeg -i raw.mp4 -vf "fps=12,crop=ih*9/16:ih,scale=540:-2" -c:v libwebp -quality 70 assets/seq/f_%03d.webp   (si no hay libwebp, usar JPEG como indica la receta)
   - Peso objetivo: el video de scrub idealmente por debajo de unos 8 MB (por encima la skill pide descarga en streaming con indicador de carga); la secuencia móvil entre 2 y 4 MB. Si pasa, bajar calidad, ancho o fps.
   - Comprobación de reposo del final con el comando de la receta (el final no debe moverse).
   - La imagen FINAL aprobada sirve de respaldo estático.
7. Integración en el sitio (para pasar a la skill, sin cambiar su mecanismo): hero fijo con escenario sticky donde el progreso del scroll maneja el tiempo del video, con la interpolación y el control de saltos que define la skill; en móvil, el hero fijo por defecto o la secuencia en canvas si pasa la prueba en un teléfono real; con movimiento reducido o ahorro de datos solo se muestra assets/hero-ending.jpg; si el video no carga, el hero muestra esa imagen final; el texto del hero siempre legible (sistema de legibilidad de la skill); el video lleva aria-hidden y queda fuera del orden de tabulación. Indica qué archivos de la skill aplica cada punto.
8. Lista de verificación con casillas: imagen de inicio aprobada, imagen final aprobada (mismo encuadre), precio confirmado, video final sin parpadeos ni deformaciones y con la cámara quieta, audio eliminado, reposo del final comprobado, pesos dentro del objetivo, póster y respaldo estático, probado en un celular real.
9. Alternativas: las otras dos ideas, en una línea cada una.

TONO Y FORMATO
Prompts de imagen y video en inglés; todo lo demás en español. Cada prompt en su propio bloque de código para copiarlo fácil. Sin inventar datos del negocio. Sin relleno.
```

---

## Después de tener el documento

1. Genera en Flow la imagen de inicio y apruébala.
2. Genera la imagen final a partir de ella (misma composición) y apruébala.
3. Mira el costo en créditos en Flow y genera el video directo de 8 s, 1 solo por pedido. Si sale calmado y sin deformaciones, es el definitivo.
4. Guárdalo como `raw/hero-raw.mp4` y pega el Prompt B de `3 - PROMPTS-HERO-FLOW-E-IMAGENES.md`: convierte el video y lo integra en el hero.
5. Prueba en un celular real antes de mostrarlo.

## Ideas de escena por rubro (un solo cambio, cámara quieta)

| Rubro | Estado inicial | Estado final |
|---|---|---|
| Vidriería | Marco de aluminio vacío | Marco con el vidrio colocado |
| Carpintería | Tablas sueltas en el banco | Mesa o puerta armada |
| Cafetería | Taza vacía sobre la mesa | Taza llena, con vapor |
| Pintura | Pared con tela protectora | Pared pintada |
| Panadería | Bandeja con masa cruda | Bandeja con pan dorado |

Regla de oro: si el modelo tiene que mover la cámara o cambiar varias cosas a la vez, el scroll se ve desordenado.
