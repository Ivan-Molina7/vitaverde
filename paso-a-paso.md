##  sitio cinemático (HTML, CSS y JS puros)

**Qué es:** una web estática hecha con la skill `sitio-cinematico`. El hero es un video que avanza con el scroll (`assets/hero-scrub.mp4`). En celular se usa una secuencia de imágenes (`assets/seq`).

**Pasos**

1. Construir el sitio con `1 - PLANTILLA-PROMPT-INICIAL-CINEMATICO.md`.
2. Prompt A (de `3 - PROMPTS-HERO-FLOW-E-IMAGENES.md`): genera `FLOW-VIDEO-PROMPTS.md`. Antes, copiar `2 - PROMPT-FLOW-VIDEO-SKILL-HTML.md` al proyecto sin el número.
3. En Flow: imagen de inicio, imagen final y video de 8 s. Guardar como `raw/hero-raw.mp4`.
4. Prompt B: convierte el video y lo integra en el hero.
5. Prompt C: lista las imágenes que faltan y genera `IMAGENES-FLOW.md` (rojo = faltan, verde = ya están, una ficha por imagen con su prompt en inglés).
6. En Flow: generar esas imágenes y guardarlas en `assets/images/` (WebP, calidad 80).
7. Prompt D: coloca las imágenes. Se puede repetir.
8. Probar en un celular real. Publicar solo cuando lo decidas tú.

**Cómo se publica:** carpeta estática. En Vercel: Root Directory `sitio`, Preset Other.

**Puntos a favor**

- Pocas piezas: sin framework ni dependencias que instalar.
- Rápido de armar y barato de rehacer si el dueño no contesta.
- El hero en video es lo que más impresiona en una primera propuesta.

**Cuidados**

- En celular la skill muestra por defecto una imagen fija. Para que se mueva con el scroll hay que activar la secuencia y probarla en un teléfono real.
- El recorte para celular toma el centro del cuadro: lo importante va en la franja central.
- Los comandos de Impeccable no están probados sobre HTML puro. Revisar bien los cambios antes de aceptarlos.