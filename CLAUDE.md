# VitaVerde: propuesta de sitio cinemático

Contexto de producto: `PRODUCT.md` (usuarios, posicionamiento, restricciones). Skill: `.claude/skills/sitio-cinematico` (modo SIN video, sin Higgsfield). Web original: https://www.vitaverde.com.uy/ (no releer salvo que falte un dato).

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
- Nombre: VitaVerde confirmado por el usuario (2026-12-29). La web vieja y el logo dicen "JardinArte"; avisar al dueño.
- Zona de trabajo: el sitio dice "Uruguay". El usuario mencionó Montevideo y el logo viejo dice "Punta del Este"; el dueño debe indicarla.
- Logo de VitaVerde (no existe; se usa wordmark de texto).
- Fotos de trabajos reales (las de "Últimos proyectos" parecen de banco de imágenes).
- Preguntas frecuentes: faltan zona de trabajo, referencias y tiempos de entrega; el dueño debe darlos.
- Redes sociales: no encontradas.

## Decisiones de diseño
- Marca: VitaVerde. Voz: cercana, sobria y de confianza; voseo uruguayo suave ("escribinos").
- CTA única: WhatsApp a Gonzalo (wa.me/59899516722). Sin formulario. Ambos teléfonos como `tel:`.
- Dirección: fresca y luminosa (blanco roto verdoso, salvia, verde bosque, piedra). La sección de valores lleva un tono cálido humano (lino y miel).
- Acento miel en dosis raras (foco, énfasis). La CTA de WhatsApp va en verde bosque.
- Tipografías: Bricolage Grotesque (display), Figtree (cuerpo), DM Mono (etiquetas).
- Hero: transición de un boceto (acuarela y tinta) a la foto final, controlada por el scroll. `assets/hero-scrub.mp4` se arma con ffmpeg a partir de `raw/hero-boceto.jpg` y `raw/hero-final.jpg` (barrido suave, sin video de IA; receta en ESTADO.md). Imágenes de ambiente hechas con IA. Escritorio: el video avanza con el scroll (hero de 400vh). Celular y tablet vertical: el boceto se revela como foto con el scroll usando dos imágenes (`hero-sketch-m.webp` sobre `hero-ending.jpg`, clip-path con `--wipe`, hero de 230svh, clase `html.wipe`), sin descargar el video. Movimiento reducido: imagen fija `hero-ending.jpg`. Las 5 condiciones están en `window.HERO_GATES` (index.html) y en el CSS: deben coincidir.
- Interacción distintiva: "Proceso que crece". Un video de una planta (`assets/proceso-scrub.mp4`) avanza con el scroll a lo largo de los 4 pasos; con movimiento reducido o si falla, imagen fija `proceso-ending.png`. El poster del video es el primer cuadro (`proceso-start.png`), nunca el final.
- Servicios: en escritorio, fila resumen de 4 (enlaces a cada detalle); en celular se oculta y Servicios va primero, antes de Quiénes somos (CSS `order`), con los valores en lista compacta. Enredadera botánica en el margen que crece con el scroll, con un nodo por servicio. Fotos de servicios con `saturate(.78)`.
- Celular: franja fina con el horario arriba (`.topbar`): en celular se va al scrollear; en escritorio aparece cuando el hero terminó. Flechas y signos como SVG (máscaras CSS), no como texto.
- Contacto: tarjeta verde con foto de fondo oscurecida; teléfonos con 44 px de alto táctil. Ícono de WhatsApp (logo) en los 3 botones.
- Trabajos realizados: 5 fotos de ejemplo de Unsplash (PROVISORIO, con nota visible), a reemplazar por fotos propias. Nunca imágenes de IA.
- Fotos de la web actual: solo como ambiente de servicios, nunca como trabajos propios.

## Reglas fijas
- No inventar datos, reseñas, testimonios, años, horarios ni detalles de servicios (el riego dice solo: aspersión, goteo o híbrido; instalación y mantenimiento). Lo no confirmado va a review/PENDIENTES.md.
- `<meta name="robots" content="noindex">` + pie: "Propuesta de diseño, no es el sitio oficial".
- No publicar ni desplegar sin que el usuario lo pida. No sacar capturas con el navegador.
- Todo en español. Sin rayas largas. Sin secretos en estos archivos.
- Reportes de 10 líneas como máximo; ediciones puntuales.

## Estructura y vista previa
- `sitio/`: carpeta publicable (index.html, assets/css, assets/js, assets/images). En Vercel: Root Directory `sitio`.
- `raw/`: originales descargados (no se versiona). `review/`: PENDIENTES.md y archivos de revisión. Nada de esto se publica.
- Vista previa: `python -m http.server 8080 -d sitio` y abrir http://localhost:8080
- Estado y progreso: ESTADO.md (20 líneas como máximo).
