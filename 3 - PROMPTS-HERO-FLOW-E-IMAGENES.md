# PROMPTS PARA CLAUDE CODE: HERO CON VIDEO DE FLOW Y LISTADO DE IMÁGENES

Se usan con un sitio ya construido con la skill sitio-cinematico (HTML puro). Cada prompt es independiente: se pega en Claude Code, con la carpeta del proyecto abierta. Las letras van en el orden en que se usan.

Orden
1. **Prompt A:** escribe los prompts de imagen y video del hero para Flow, a partir del hero que ya hizo el sitio.
2. Tú generas en Flow la imagen de inicio, la imagen final y el video (mira el costo en créditos antes de cada generación). Guardas el video elegido como raw/hero-raw.mp4.
3. **Prompt B:** convierte el video y lo integra en el hero.
4. **Prompt C:** lista qué otras secciones necesitan imagen y escribe los prompts para generarlas.
5. Tú generas esas imágenes en Flow y las guardas en assets/images/.
6. **Prompt D:** coloca las imágenes en el sitio, de a poco (se puede repetir).

Los pasos 3 y 4 no dependen entre sí: si esperas los créditos del día para el video, puedes adelantar el prompt C.

Antes del Prompt A, copia a la carpeta del proyecto el manual "2 - PROMPT-FLOW-VIDEO-SKILL-HTML.md" y quítale el número del principio, para que se llame exactamente PROMPT-FLOW-VIDEO-SKILL-HTML.md (el prompt A lo busca con ese nombre).

---

## PROMPT A. Escena del hero a partir del código (para Flow)

Sirve para cualquier negocio: no hay que editar nada. Si ya tienes una idea de escena, escríbela en una línea después del prompt (por ejemplo "quiero una puerta que se abre"). Si no, Claude Code propone tres y recomienda una.

```
Lee PROMPT-FLOW-VIDEO-SKILL-HTML.md y sigue las instrucciones de la sección "EL PROMPT", rellenando los corchetes tú mismo con lo que ya existe en este proyecto (rubro, nombre, paleta, lado libre para el texto).

Antes de escribir, lee el código del hero actual y úsalo como referencia de composición: qué elemento principal hay y dónde está en el encuadre, qué lado queda libre para el texto, qué cambia con el scroll, y los colores y materiales que usa. Si en este mensaje te indico una escena, úsala. Si no, propón tres escenas de un solo cambio que encajen con el rubro y recomienda una.

El hero actual puede estar dibujado con formas de código; no lo copies como estilo. Describe la escena como una fotografía realista, con materiales, luz y sombras creíbles, para que la recree Flow. Respeta todas las reglas del archivo: dos estados, cámara fija, un solo cambio, sin personas ni texto, y que el final quede en reposo.

Dame cada prompt (imagen de inicio, edición para la imagen final y video) en inglés, con la descripción más detallada que puedas, y dime qué detalle del código usaste para cada decisión. Escribe el resultado completo en el archivo FLOW-VIDEO-PROMPTS.md, en la raíz del proyecto. No generes imágenes ni video, y no toques el código del sitio.
```

Notas al usarlo
- Con Veo 3.1 Lite en el plan gratuito, la generación cuesta lo mismo con 4, 6 u 8 segundos (10 créditos). No hace falta un "borrador" corto: genera directo de 8 s.
- Si la escena implica un giro (una puerta, una tapa), que el estado final no quede "casi de canto" (85 grados): usa unos 70 a 75 grados, es más fácil de dibujar para el modelo.
- Pide siempre 1 solo video por pedido (con 2 se duplica el costo).

---

## PROMPT B. Convertir el video e integrarlo al hero

Antes: guarda el video elegido como raw/hero-raw.mp4, en una carpeta raw al lado de la carpeta del sitio (no dentro).

```
El video del hero está en ../raw/hero-raw.mp4. Usa la skill y sus recetas (references/ffmpeg-recipes.md y references/scrub-pipeline.md) para convertirlo a assets/hero-scrub.mp4 sin audio y con -g 8, generar assets/hero-poster.jpg y assets/hero-ending.jpg, y comprobar el reposo del final y el peso. Después intégralo en el hero reemplazando la escena dibujada con código, con las cinco condiciones del hero fijo y la imagen final como respaldo. Mantén las tarjetas de texto en su lado y revalida el mapa de bandas con la prueba de flick, usando el momento real en que se abre la escena en el video. Agrega en el pie la línea de "imágenes y video de ambiente generados con IA". No publiques nada ni saques capturas con el navegador, y dime al final qué no pudiste verificar, sobre todo en un celular real.
```

---

## PROMPT C. Listado de imágenes que necesita el resto del sitio

El hero va con video, así que se excluye. Las formas geométricas actuales sirven de maqueta mientras no haya imágenes.

```
No cambies el código todavía. Haz un inventario sección por sección de dónde el sitio usa hoy formas geométricas (SVG, canvas, CSS) en lugar de imágenes. EXCLUYE el hero: va con video. Después escribe IMAGENES-FLOW.md, con este formato obligatorio:
1) Un resumen al principio, con las secciones separadas en grupos (no intercaladas): 🔴 las que faltan imagen y se generan con IA (con una tabla corta: número, página → sección con el texto que se ve en pantalla, archivo); 🔴 las que faltan pero no se generan con IA (logo, fotos reales de productos); y 🟢 las que no necesitan imagen, con el motivo de cada una.
2) Después, una ficha por imagen, numerada ("Imagen 1 de N"), con: dónde va (página → sección con el texto visible → elemento), qué se ve hoy, proporción, nombre del archivo destino en assets/images/, una advertencia si hace falta, y el prompt completo en inglés para Nano Banana en Google Flow, DENTRO de la misma ficha, listo para copiar (con el bloque de estilo ya pegado, sin escribir "[style block]"). Nada de tablas de prompts separadas de las fichas.
Máximo 8 imágenes. Estilo: fotografía realista y sobria, luz natural, paleta del sitio, sin personas, sin texto, sin logos, con espacio libre del lado del texto cuando haga falta. Solo imágenes de ambiente (taller, texturas de madera, herrajes, detalles). NO las presentes como productos ni trabajos reales del negocio. Para el catálogo de productos usa las fotos de la web actual; si faltan, deja marcos neutros sin texto visible y anota en PENDIENTES.md que hacen falta fotos reales del dueño. No generes imágenes y no toques el código.
```

---

## PROMPT D. Colocar las imágenes ya generadas

Se puede usar varias veces, a medida que tengas más imágenes.

```
Puse en assets/images/ las imágenes de la sección "Tres lugares de la casa." (lugar-puertas, lugar-portones y lugar-muebles). Colócalas según IMAGENES-FLOW.md, reemplazando los marcos grises. Mantén el estilo actual de la sección. Dime qué archivos tocaste y no publiques nada.
```



Al final de todo

```
Ya puse imágenes en assets/images/ con los nombres de IMAGENES-FLOW.md. Primero revisa qué archivos existen y dime cuáles faltan. Reemplaza las formas geométricas solo en las secciones que ya tienen su imagen; en las demás deja las formas como están. Mantén el movimiento por código, ahora aplicado a las imágenes (profundidad suave con el scroll, apariciones, revelado, zoom lento), animando solo transform y opacity y respetando prefers-reduced-motion. Optimiza el peso, con loading lazy fuera del hero y alt descriptivo. Si falta alguna imagen, deja un marco neutro sin texto visible (no formas) y anótalo en PENDIENTES.md. Dime qué archivos tocaste y no publiques nada.
```

---

## Si el contexto se está llenando

Antes de que Claude Code compacte solo (cerca del 90 %), pídele:

```
Antes de seguir, escribe ESTADO.md (máximo 20 líneas) con: decisiones tomadas, archivos creados o modificados y su ruta, qué quedó terminado, qué falta y qué no pudiste verificar.
```

Después abre una sesión nueva y empieza con: "Lee ESTADO.md y continúa con lo que falta."
