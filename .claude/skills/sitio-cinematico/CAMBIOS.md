# Cambios respecto a la versión original

Esta skill es una adaptación en español de una skill de sitios cinematográficos con scroll que se compartió junto a un tutorial. No he podido verificar quién la escribió ni su licencia, así que conviene confirmarlo antes de redistribuirla.

## Qué cambié

1. Quité la regla que prohibía mencionar alternativas a Higgsfield. Ahora es el pipeline por defecto, y si el usuario quiere otra herramienta se le dice con honestidad. Se agregó la regla de no empujar planes ni servicios de pago.
2. Nueva sección "Modo demo y presupuesto bajo":
   - testimonios y recursos de ejemplo permitidos en demos, siempre marcados `PROVISORIO` y listados en `review/PENDIENTES.md`;
   - línea discreta de "versión de demostración" en el pie de página;
   - búsqueda de `PROVISORIO` con cero coincidencias antes de entregar o publicar para un cliente real;
   - revisión del saldo en la Fase 1 y dos caminos cuando hay pocos créditos.
3. Las cifras de créditos de la skill se declaran aproximadas. Vale el precio real de la consulta de costos. Se agregó una nota sobre leer la letra chica de las pruebas gratuitas.
4. Nueva variante móvil opcional: secuencia de imágenes en canvas (código, receta de ffmpeg, condiciones de uso y filas de solución de problemas). El hero fijo sigue siendo el valor por defecto.
5. La vista previa local usa `python -m http.server` primero, que no descarga nada.
6. Nombre de la skill: `sitio-cinematico`.

## Qué no cambié (a propósito)

- La regla de no mencionar el video del tutorial al usuario.
- El hosting con Vercel y el flujo de dominio con GoDaddy.
- Las leyes de prompts, el estándar de ingeniería del scroll, el piso de calidad y el checklist de autoprueba.
