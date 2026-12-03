# PRISMA · Landing page (primera versión)

## Verla
Abrir `index.html` con doble clic. No necesita instalar nada ni conexión a internet.

## Para la presentación oral
- Flechas derecha e izquierda: saltan entre secciones y momentos.
- La barra superior aparece al bajar y permite ir a cualquier sección.
- `index.html?presentacion` oculta las marcas [ ] de contenido pendiente.

## Completar lo que falta (sin tocar el diseño)
Editar `js/contenido.js`:
- `audiovisual`: copiar el video en `assets/video/` y escribir la ruta.
- `documentos`: pegar la URL de cada material.

## Pendientes
1. Audiovisual (archivo final).
2. URLs de bitácoras, panel, manual y materiales; miniatura de FigJam y QR del rótulo.
3. Imagen del Recuerdo PRISMA.
4. Función e imagen de las luces guía.
5. Sala 26: no aparece en los materiales entregados; confirmar su rol y sumar plano o imagen.
6. Materiales, medidas y equipos de prisma, tótem, tarjetas y proyección.
7. Confirmar las proporciones de la encuesta (9 de cada 10, 4 de cada 10).
8. Revisar en equipo la sección de viabilidad (la columna "A validar" es un borrador).

## Decisiones que conviene validar
- En la sección Ejes, los seis recortes sobre La ninfa sorprendida son un recurso ilustrativo, no contenido curatorial.
- La duración de la introducción es de 10 minutos (panel final; la Etapa 3 decía 15).

## Publicar (solo cuando esté aprobada)
Arrastrar esta carpeta a Netlify. `netlify.toml` ya está incluido. La página tiene `noindex` en
`index.html`: quitarlo si se quiere que aparezca en buscadores.

## Estructura
- `index.html`, `css/prisma.css`, `js/`
- `assets/img-1/` y `assets/img-2/` copias optimizadas, repartidas en dos carpetas (menos de 100 archivos cada una, por el límite de GitHub); los originales no se modificaron
- `assets/logo/`, `assets/fonts/` (Zen Kurenaido y Work Sans, licencia OFL incluida), `assets/video/`

## Versión 2: primera ronda de correcciones
- **Apertura:** el isologotipo es el PNG original, recortado por componentes y animado (unos 3 s). Con movimiento reducido se muestra ya armado. Para volver a verla, recargá la página desde arriba.
- **Tipografía:** Zen Kurenaido solo en mayúsculas. Frases y párrafos en Work Sans (300, 400, 600 y 600 italic).
- **Refracción:** `assets/img-1/haz-*.webp` (diagrama del prisma) y `assets/img-2/refraccion-*.webp` (sección Oportunidad) se generaron para la web con los seis colores de la paleta. No son archivos de la bitácora.
