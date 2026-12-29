# VitaVerde: propuesta de sitio cinemático

Skill: `.claude/skills/sitio-cinematico` (modo SIN video, sin Higgsfield). Web original: https://www.vitaverde.com.uy/ (no releer salvo que falte un dato).

## Datos del negocio (confirmados en la web)
- Rubro: jardinería y paisajismo. Empresa familiar, "más de 20 años de trayectoria".
- Servicios: Diseño y construcción de jardines · Servicio de riego (aspersión, goteo o híbrido; instalación y mantenimiento) · Mantenimiento de áreas verdes (poda, corte de césped, malezas, fertilización, fitosanitario, riego, suelo y drenaje) · Venta de flores, plantas, tierra, césped y piedras decorativas.
- Escala: desde balcones y patios hasta chacras y campos deportivos. Clientes: jardines, edificios, complejos residenciales, chacras, campos deportivos, barrios privados.
- Asesoran en la elección de plantas según clima, suelo y luz.
- Proceso (4 pasos): Consulta inicial, Planificación del diseño, Ejecución e instalación, Gestión y mantenimiento.
- Valores: Sustentabilidad, Transparencia, Eficiencia, Empatía.
- WhatsApp: +598 99 516 722 (Gonzalo). Teléfono: +598 99 817 411 (Fernando). Email: jardinarte.gu@gmail.com.
- Horario: Lun a Vie 8 a 18 · Sáb 8 a 12 · Dom cerrado.

## Pendientes (NO se muestran en el sitio; detalle en review/PENDIENTES.md)
- Nombre: la web visible y el logo dicen "JardinArte"; el usuario eligió VitaVerde. Confirmar con el dueño.
- Zona de trabajo: la web dice solo "Uruguay"; el logo viejo dice "Punta del Este".
- Logo de VitaVerde (no existe; se usa wordmark de texto).
- Fotos de trabajos reales (las de "Últimos proyectos" parecen de banco de imágenes).
- Redes sociales: no encontradas.

## Decisiones de diseño
- Marca: VitaVerde. Voz: cercana, sobria y de confianza; voseo uruguayo suave ("escribinos").
- CTA única: WhatsApp a Gonzalo (wa.me/59899516722). Sin formulario. Ambos teléfonos como `tel:`.
- Dirección: fresca y luminosa (blanco roto verdoso, salvia, verde bosque, piedra). La sección de valores lleva un tono cálido humano (lino y miel).
- Acento miel en dosis raras (foco, énfasis). La CTA de WhatsApp va en verde bosque.
- Tipografías: Bricolage Grotesque (display), Figtree (cuerpo), DM Mono (etiquetas).
- Hero: transición de un boceto (acuarela y tinta) a la foto final, controlada por el scroll. `assets/hero-scrub.mp4` se arma con ffmpeg a partir de `raw/hero-boceto.jpg` y `raw/hero-final.jpg` (barrido suave, sin video de IA; receta en ESTADO.md). Imágenes de ambiente hechas con IA. Escritorio: el video avanza con el scroll (hero de 400vh). Celular, tablet vertical y movimiento reducido: imagen fija `hero-ending.jpg`. Las 5 condiciones están en `window.HERO_GATES` (index.html) y en el CSS: deben coincidir.
- Interacción distintiva: "Proceso que crece". Una planta SVG crece de semilla a árbol con el scroll a lo largo de los 4 pasos.
- Trabajos realizados: 5 fotos de ejemplo de Unsplash (PROVISORIO, con nota visible), a reemplazar por fotos propias. Nunca imágenes de IA.
- Fotos de la web actual: solo como ambiente de servicios, nunca como trabajos propios.

## Reglas fijas
- No inventar datos, reseñas, testimonios, años ni horarios. Lo no confirmado va a review/PENDIENTES.md.
- `<meta name="robots" content="noindex">` + pie: "Propuesta de diseño, no es el sitio oficial".
- No publicar ni desplegar sin que el usuario lo pida. No sacar capturas con el navegador.
- Todo en español. Sin rayas largas. Sin secretos en estos archivos.
- Reportes de 10 líneas como máximo; ediciones puntuales.

## Estructura y vista previa
- `sitio/`: carpeta publicable (index.html, assets/css, assets/js, assets/images). En Vercel: Root Directory `sitio`.
- `raw/`: originales descargados y el video crudo. `review/`: PENDIENTES.md y archivos de revisión. Nada de esto se publica.
- Vista previa: `python -m http.server 8080 -d sitio` y abrir http://localhost:8080
- Estado y progreso: ESTADO.md (20 líneas como máximo).
