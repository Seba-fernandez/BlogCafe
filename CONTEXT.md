# Estado de la modernización

Actualizado el 30/12/2026. Rama: `claude/funny-bohr-bple27`. `main` no se tocó.

- Plan: https://claude.ai/artifact/UhTwaCRtj8SXcPZS1Xcc83
- Maqueta: https://claude.ai/artifact/NX7UeqTYjDn2BhYecQhrrp

## Etapas

| Etapa | Estado |
|---|---|
| 1. Resguardo | Rama creada. La etiqueta `curso-original` (sobre `b1c3c54`) falta en GitHub: la sesión no tiene permiso para subir etiquetas |
| 2. Base | Hecha: `css/base.css`, barra y pie en las cinco páginas |
| 3. Portada | Hecha, **a la espera del visto bueno de Sebas** porque se aparta de la maqueta |
| 4. Interiores | Sin empezar. Tienen barra, título y pie nuevos, y el contenido original |
| 5. Revisión y README | Sólo se revisó la portada. El README sigue siendo el viejo |

## Archivos

- `css/base.css`: fuentes, variables, elementos y utilidades.
- `css/styles.css`: piezas en BEM (barra, botón, foto, nota, curso, pie). El bloque "Interiores" del final es provisorio.
- `css/molinillo.css` y `js/molinillo.js`: la pieza de la portada. Sin JS anda con los botones.
- `js/sitio.js`: fotos que se llenan al aparecer. En la etapa 4 va acá el vaso de lectura.
- `img/*-NNN.webp`: versiones por ancho, sacadas de los JPG originales, que se conservan.
- `img/molinillo-aro.svg`: aro y muela. `img/molienda.webp`: café quieto, para cuando no hay JS.

## Decisiones

- **Portada distinta de la maqueta.** La maqueta tenía título, bajada y texto a la izquierda. Ahora el molinillo ocupa ese lugar y la aguja señala la receta: a la derecha en compu, hacia abajo en celular y tablet. El título es la instrucción.
- **La escala tiene principio y fin,** de gruesa a fina, con tope. En la maqueta daba la vuelta y "Fina" quedaba pegada a "Gruesa".
- **Los botones mandan.** Son radios y el CSS elige la receta con `:has()`. El JS sólo suma el giro y el dibujo.
- **Un gesto vertical sobre el disco baja la página** y no cambia la molienda.
- **Dos notas no tienen enlace,** porque existe una sola nota escrita. Antes las tres llevaban a la misma.
- **Fuentes propias** en `/fonts`, sin pedidos a Google.
- **Modernizr se quitó:** WebP va directo.

## Etapa 4, qué falta

- Entrada: vaso que se llena al leer, "En corto", texto de la maqueta, hasta 62 caracteres por renglón.
- Cursos: granos de cupo (20), "Guardar un lugar" como demo. Los `id` `extraccion`, `tueste` y `recetas` ya existen y la portada los enlaza.
- Nosotros: "El proyecto", con la captura de antes (está en la maqueta, `img/antes.webp`).
- Contacto: formulario sobre la foto, errores por campo y aviso de que no envía.

## Pendientes de Sebas

- [ ] Visto bueno de la portada.
- [ ] Nombre y año del curso, y fecha del rediseño. Quedan marcados, no se inventan.
- [ ] Confirmar si las fotos del curso se pueden mostrar en el portfolio.
- [ ] Probar el giro en un celular real.
- [ ] Crear la etiqueta `curso-original` en GitHub.
