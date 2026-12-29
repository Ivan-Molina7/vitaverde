# Estado (2026-12-29)

## Hecho
- Primera versión completa en `sitio/`: hero vacío, valores (tramo cálido), 4 servicios, escala, "Proceso que crece", trabajos con marcos neutros, preguntas, contacto por WhatsApp y pie con noindex.
- Fotos de la web vieja convertidas a WebP (800 y 1400 px) en `sitio/assets/images/`. Originales en `raw/web/`.
- Comprobado: sintaxis JS, cero rayas largas y cero palabras de catálogo, imágenes enlazadas existen, contraste de colores calculado, servidor local responde 200.

- "Proceso que crece": la planta SVG se reemplazó por el video `sitio/assets/proceso-scrub.mp4` (hortensia de Flow, 7,7 s, sin audio, `-g 8`) controlado por el scroll, con el color #F4F6F0 horneado en el video; la sección tiene fondo plano #F4F6F0 porque el fondo global es un degradado animado. Respaldo: `images/proceso-ending.png`. Original en `raw/proceso-raw.mp4`. Prompts en `FLOW-PROCESO-PROMPTS.md`.

## Siguiente
- Revisión del usuario en http://localhost:8080 (`python -m http.server 8080 -d sitio`).
- Prompt A y B: video de Flow en `#hero-media` (subir `--hero-h`).
- Prompt C y D: imágenes faltantes.

## Sin verificar
- Fluidez del scrub del video de la planta y tamaño en 375 px.
- Nada se vio en un navegador ni en un celular real (sin capturas, por regla).
- No se probó cómo se ve en la pantalla: tirones del scroll, ritmo de la planta, legibilidad y desbordes en 375 px.
