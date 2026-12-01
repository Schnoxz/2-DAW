# Chuleta de clases - Trabajo de Bootstrap

Todo lo que aparece en `index.html`, `carrito.html`, `checkout.html` y
`factura.html`, con lo que hace y los valores que admite. Son 80 clases: casi
todas de Bootstrap 5.3 y ocho propias (`portada`, `precio`, `tabla-carrito`,
`tabla-envio`, `seccion`, `feature-icon`, `sidebar`, `plan-destacado`).

## 1. Cómo se lee un nombre de Bootstrap

Casi todas las clases se construyen con la misma fórmula:

```
propiedad + lado + punto-de-ruptura + valor
```

- **lado** (opcional): `t` arriba, `b` abajo, `s` izquierda (*start*), `e` derecha
  (*end*), `x` izquierda y derecha, `y` arriba y abajo. Si no hay letra, afecta a
  los cuatro lados.
- **punto de ruptura** (opcional): `sm`, `md`, `lg`, `xl`, `xxl`. Si no hay, vale
  para todos los tamaños.
- **valor**: número de la escala.

Ejemplos: `mb-3` = margen abajo, tamaño 3. `py-3` = relleno arriba y abajo,
tamaño 3. `col-md-4` = columna de 4/12 a partir de `md`. `d-flex` = display flex.

## 2. Puntos de ruptura (mobile first)

Bootstrap se escribe pensando primero en el móvil: lo que pongo sin prefijo vale
para cualquier ancho y lo que pongo con prefijo se aplica **de ese ancho hacia
arriba**. Por eso `col-md-4` da una columna por fila en el móvil y tres a partir
de 768 px.

| Prefijo | Se aplica desde | Se suele llamar |
|---|---|---|
| (ninguno, `xs`) | 0 px | móvil |
| `sm` | 576 px | móvil grande |
| `md` | 768 px | tablet |
| `lg` | 992 px | portátil |
| `xl` | 1200 px | escritorio |
| `xxl` | 1400 px | pantalla grande |

No hay prefijo `xs`: para el móvil se escribe la clase sin prefijo.

## 3. Rejilla

| Clase | Qué hace | Valores |
|---|---|---|
| `container` | Caja centrada con ancho máximo y 12 px de relleno a cada lado | Ancho máximo: 540 px (`sm`), 720 (`md`), 960 (`lg`), 1140 (`xl`), 1320 (`xxl`) |
| `container-fluid` | Como `container` pero ocupa el 100 % del ancho | — |
| `row` | Fila de columnas. Compensa con márgenes negativos el relleno del contenedor | — |
| `col` | Columna que se reparte el espacio a partes iguales | — |
| `col-md-4` | Columna de 4 de 12 desde `md` (768 px). Antes de eso ocupa el 100 % | `1` a `12` |
| `col-lg-8` / `col-lg-4` | Reparto 8/12 y 4/12 desde `lg` (992 px) | `1` a `12` |
| `row-cols-1` | Una tarjeta por fila en el móvil | `1` a `6` |
| `row-cols-md-3` | Tres tarjetas por fila desde `md` | `1` a `6` |
| `g-4` | Separación (gutter) entre columnas, horizontal y vertical | `0` a `5`; también `gx-*` solo horizontal y `gy-*` solo vertical |
| `h-100` | Alto del 100 % del padre. Sirve para igualar tarjetas de una fila | — (es `height: 100%`) |

La suma de los números de una fila es 12. Si pongo `col-md-4` tres veces, ocupan
la fila entera; si sumo 13, la última columna baja a la fila siguiente.

## 4. Espaciado: `m` y `p`

- `m` = margen, el espacio **fuera** de la caja.
- `p` = padding, el espacio **dentro**, entre el contenido y el borde.

La escala es la misma para los dos:

| Número | rem | píxeles (base 16) |
|---|---|---|
| `0` | 0 | 0 px |
| `1` | 0.25 rem | 4 px |
| `2` | 0.5 rem | 8 px |
| `3` | 1 rem | 16 px |
| `4` | 1.5 rem | 24 px |
| `5` | 3 rem | 48 px |

El mínimo es `0` y el máximo es `5`. En los márgenes (`m`) existe además `auto`
(por ejemplo `mx-auto` para centrar una caja), pero en el padding no.

Combinando lado y número salen las clases que uso:

| Clase | Significado | Dónde está |
|---|---|---|
| `mt-2` / `mt-4` / `mt-5` | margen arriba 8 / 24 / 48 px | sinopsis del libro, botón de la factura, pie |
| `mb-0` / `mb-1` / `mb-3` / `mb-4` | margen abajo 0 / 4 / 16 / 24 px | párrafos, campos del formulario, títulos |
| `my-0` | margen arriba y abajo 0 | título de la cabecera de los planes |
| `my-4` / `my-5` | margen arriba y abajo 24 / 48 px | cabecera del catálogo, bloque principal |
| `me-3` | margen a la derecha 16 px | separar «Inicio» de «Carrito» |
| `py-3` | relleno arriba y abajo 16 px | pie y cabecera de las tarjetas de precios |

Cuidado: `ms` y `me` son *start* y *end*, no izquierda y derecha. En español se
leen como izquierda y derecha, pero en un texto de derecha a izquierda se
intercambian.

## 5. Texto

| Clase | Qué hace | Valores / nota |
|---|---|---|
| `h3`, `h4`, `h5` | Le da a un título el tamaño de un `h3`, `h4` o `h5` sin cambiar la etiqueta | Máximo 1.75, 1.5 y 1.25 rem (28, 24 y 20 px) |
| `display-6` | Tamaño de titular grande | Máximo 2.5 rem (40 px) |
| `fs-5` / `fs-6` | Tamaño de fuente | `1` a `6`; `fs-5` = 1.25 rem, `fs-6` = 1 rem |
| `small` | Texto más pequeño | 0.875 em (unos 14 px) |
| `text-muted` | Texto en gris, para información secundaria | — |
| `text-center` | Centra el texto | — |
| `text-end` | Alinea a la derecha | — |
| `text-white` | Texto blanco | — |

`h1` a `h6` y `display-1` a `display-6` existen completos; en el proyecto solo
uso `h3`, `h4`, `h5` y `display-6`. Los tamaños de los títulos no son fijos: en
Bootstrap 5.3 crecen un poco con el ancho de la ventana y se quedan en el máximo
de la tabla.

## 6. Flex, ancho y visibilidad

| Clase | Qué hace |
|---|---|
| `d-flex` | Convierte la caja en contenedor flex, para colocar hijos en línea |
| `justify-content-between` | Reparte los hijos a los extremos (uno a la izquierda y otro a la derecha) |
| `align-items-center` | Centra los hijos en vertical |
| `d-block` | Fuerza que el elemento sea de bloque; lo uso en el autor del libro para que baje de línea |
| `w-100` | Ancho del 100 %, para que el botón ocupe toda la columna |

`d-` también admite `none` (ocultar), `inline`, `inline-block`, `grid` y
puntos de ruptura (`d-md-none` para ocultar solo desde `md`).

Las dos clases de alineación (`justify-content-*` y `align-items-*`) tienen su
propio apartado, el 7, con todas las variantes y cuándo usar cada una.

## 7. Separaciones: alinear, desplazar y repartir

Esta parte es la del resumen de Bootstrap del tema: alineación vertical,
alineación horizontal, `offset` y márgenes `auto`. Todo esto actúa sobre una
`row`, porque `row` ya es un contenedor flex. En el proyecto solo uso
`align-items-center` y `justify-content-between`; el resto no aparece en el
código, pero está en el resumen y es lo que se pregunta para cambiar la
maquetación a mano.

### 7.1 Alineación vertical: `align-items-*`

Se pone en la fila y afecta a todas sus columnas. Sirve cuando las columnas no
tienen la misma altura.

| Clase | CSS | Resultado |
|---|---|---|
| `align-items-start` | `align-items: flex-start` | Todo pegado arriba |
| `align-items-center` | `align-items: center` | Todo centrado en vertical |
| `align-items-end` | `align-items: flex-end` | Todo pegado abajo |
| `align-items-baseline` | `align-items: baseline` | Alineado por la primera línea de texto |
| `align-items-stretch` | `align-items: stretch` | Es lo que pasa por defecto: las columnas se estiran a la más alta |

Si solo quiero mover **una** columna y dejar las demás como están, uso
`align-self-*` en esa columna: `align-self-start`, `align-self-center`,
`align-self-end` (también `baseline` y `stretch`).

Ejemplo del proyecto: el título «Resumen» con el número del carrito lleva
`d-flex justify-content-between align-items-center`. El `align-items-center` es
lo que deja la pastilla azul centrada con el texto en vez de pegada arriba.

### 7.2 Alineación horizontal: `justify-content-*`

También va en la fila, pero reparte el espacio libre a lo ancho.

| Clase | CSS | Dónde queda el hueco |
|---|---|---|
| `justify-content-start` | `justify-content: flex-start` | Todo a la izquierda (por defecto) |
| `justify-content-center` | `justify-content: center` | Todo centrado, hueco a los dos lados |
| `justify-content-end` | `justify-content: flex-end` | Todo a la derecha |
| `justify-content-between` | `justify-content: space-between` | Primero y último en los bordes, el resto repartido |
| `justify-content-around` | `justify-content: space-around` | Medio hueco en los bordes y hueco entero entre elementos |
| `justify-content-evenly` | `justify-content: space-evenly` | El mismo hueco en los bordes y entre elementos |

La diferencia entre `around` y `evenly` es la que suele caer: `around` deja medio
hueco pegado a los bordes, `evenly` deja el mismo hueco en todas partes.

Estas dos familias de clases existen también por punto de ruptura
(`align-items-md-center`, `justify-content-lg-between`…), así que se puede
cambiar la alineación solo en escritorio.

### 7.3 Desplazar columnas: `offset-*`

`offset-md-4` echa la columna 4 de 12 posiciones a la derecha, como si delante
hubiera una columna vacía. Se pone en la propia columna, no en la fila.

| Clase | CSS | Cuánto desplaza |
|---|---|---|
| `offset-md-1` | `margin-left: 8.33333333%` | 1 columna |
| `offset-md-3` | `margin-left: 25%` | 3 columnas |
| `offset-md-4` | `margin-left: 33.33333333%` | 4 columnas |
| `offset-md-6` | `margin-left: 50%` | Media fila |

Los valores van de `0` a `11` (con `0` no desplaza nada) y admiten prefijo `sm`,
`md`, `lg`, `xl`, `xxl`. Ojo: el ancho de la columna más el `offset` no debe pasar
de 12, o la columna se va a la fila siguiente.

### 7.4 Separar con márgenes `auto`

Cuando no quiero dejar un hueco fijo sino empujar una columna, uso los márgenes
automáticos:

| Clase | CSS | Para qué |
|---|---|---|
| `ms-auto` | `margin-left: auto` | Empuja la columna a la derecha |
| `me-auto` | `margin-right: auto` | Empuja la columna a la izquierda |
| `mx-auto` | `margin-left` y `margin-right: auto` | Centra la columna |
| `ms-md-auto` | `margin-left: auto` desde `md` | Lo mismo, solo en tablet y superiores |

Funcionan bien con `col-auto`, que es una columna que ocupa solo lo que mide su
contenido. Ejemplo típico: en una fila de dos columnas, poner `ms-auto` en la
segunda la manda al extremo derecho aunque las dos sean estrechas.

### 7.5 Qué usar según lo que me pidan

| Me piden… | Uso | Y no |
|---|---|---|
| Separar tarjetas de una fila | `g-4` en la fila | `m-4` en cada tarjeta |
| Separar dos cosas de la misma línea | `me-3` / `ms-3` | `g-*`, que es solo para columnas |
| Dejar un hueco fijo antes de una columna | `offset-md-4` | `ms-5`, que no respeta la rejilla |
| Empujar la última columna al borde derecho | `ms-auto` | `justify-content-between` si hay más de dos |
| Centrar una columna estrecha | `mx-auto` o `justify-content-center` | `text-center`, que centra el texto, no la caja |
| Centrar el texto de dentro | `text-center` | `mx-auto` |
| Igualar el alto de las columnas | Nada, ya pasan por `align-items-stretch` | Poner alturas a mano |
| Alinear solo una columna | `align-self-*` en esa columna | `align-items-*`, que mueve todas |

Las tres maneras de separar no son intercambiables: `g-*` es la separación oficial
entre columnas (y no deja huecos en los bordes), `m-*` separa cajas sueltas y
`offset-*` reserva columnas vacías dentro de la rejilla.

### 7.6 Dos ejemplos montados

Una fila con el título a la izquierda y la etiqueta a la derecha, centrados en
vertical (es lo que hace el carrito):

```html
<div class="row align-items-center mb-3">
  <div class="col-auto">Resumen</div>
  <div class="col-auto ms-auto">2</div>
</div>
```

Una columna centrada dejando huecos a los lados, sin inventar márgenes fijos:

```html
<div class="row">
  <div class="col-md-6 offset-md-3">Caja centrada</div>
</div>
```

Si la fila solo tiene una caja y quiero alinearla, no hace falta `row` ni `col`:
basta con `d-flex justify-content-between align-items-center` en el propio
contenedor, que es lo que uso en el `h2` del resumen.

## 8. Componentes

### Barra de navegación
`navbar` (contenedor de la barra), `navbar-dark` (texto y enlaces claros),
`navbar-brand` (nombre de la tienda, un poco más grande). El color de fondo lo
pone mi CSS.

### Tarjetas
`card` (caja con borde y esquinas redondeadas), `card-body` (relleno interior),
`card-img-top` (imagen arriba, sin esquinas), `card-title`, `card-text`,
`card-header` (banda superior de la tarjeta). `h-100` iguala las alturas.

### Botones
| Clase | Qué hace |
|---|---|
| `btn` | Base obligatoria de cualquier botón |
| `btn-primary` | Botón azul relleno |
| `btn-outline-dark` | Borde oscuro y fondo transparente; al pasar el ratón se rellena |
| `btn-link` | Se ve como un enlace, sin caja |
| `btn-sm` | Botón pequeño |
| `w-100` | Ancho completo |

Variantes de color: `primary`, `secondary`, `success`, `danger`, `warning`,
`info`, `light`, `dark`. Todas existen también como `btn-outline-*`.

### Etiquetas y listas
`badge` (etiqueta pequeña), `bg-primary` (fondo azul), `rounded-pill` (forma de
pastilla, para el número del carrito), `text-bg-secondary` (fondo gris con texto
que contrasta). `list-group` y `list-group-item` hacen una lista con bordes y
separadores; `list-unstyled` quita las viñetas y el margen.

### Formulario
`form-label` (etiqueta), `form-control` (campo de texto), `form-select`
(desplegable), `form-check` (línea de casilla), `form-check-input` (la casilla) y
`form-check-label` (su texto). La validación de `required` y `pattern` no es de
Bootstrap: la hace el navegador.

### Tablas
`table` (estilos base), `table-bordered` (borde en todas las celdas),
`table-responsive` (envuelve la tabla y la hace desplazable en horizontal cuando
no cabe), `align-middle` (centra el contenido de las celdas en vertical).

### Cita
`blockquote` da el estilo de cita. En el proyecto es la frase de ayuda del
checkout.

## 9. Mis clases (en `css/estilos.css`)

| Clase | Qué hace exactamente |
|---|---|
| `portada` | Alto fijo de 220 px, `object-fit: cover` para recortar sin deformar y esquinas redondeadas arriba |
| `precio` | Color `#b5651d`, negrita y 18 px |
| `seccion` | `padding-top` y `padding-bottom` de 2.5 rem (40 px). No usa el atajo porque el cero lateral quitaba el relleno de `container` |
| `tabla-carrito` | Bordes juntos, `caption` debajo en gris, cabecera con fondo `#e9ecef`, celdas centradas en vertical y totales del pie en negrita |
| `tabla-envio` | Cabecera con fondo azul oscuro y letra blanca |
| `feature-icon` | Cuadrado de 3 rem (48 px) con el número dentro, centrado, fondo `#2c3e50` |
| `sidebar` | Caja blanca con 1.25 rem de relleno, borde gris y esquinas de 0.5 rem; su `h2` va en mayúsculas con línea inferior |
| `plan-destacado` | Borde de 2 px en el plan central del club |

En la hoja también están `body` (fondo `#f8f5ef` y Arial), `.navbar, footer`
(fondo `#2c3e50`) y `.sidebar li + li` (separación entre elementos de la lista).

## 10. Recetas para cambiarlo a mano

| Quiero… | Cambio |
|---|---|
| Cuatro tarjetas por fila en vez de tres | `row-cols-md-3` → `row-cols-md-4`, o los `col-md-4` → `col-md-3` |
| Dos columnas en el catálogo | `col-md-4` → `col-md-6` |
| Que el reparto 8/4 empiece antes | `col-lg-8` y `col-lg-4` → `col-md-8` y `col-md-4` |
| Más aire entre tarjetas | `g-4` → `g-5` |
| Más aire debajo de un título | `mb-3` → `mb-4` o `mb-5` |
| Quitar un margen | el número a `0` (`mb-0`, `my-0`) |
| Centrar el texto de un bloque | añadir `text-center` |
| Centrar una caja | `mx-auto` con un ancho fijo |
| Ocultar algo en el móvil | `d-none d-md-block` |
| Otra separación en el móvil que en escritorio | `mb-2 mb-md-4` |
| Botón a todo el ancho | `w-100` |
| Tarjetas de la misma altura | `h-100` en la tarjeta; las columnas de una `row` ya se estiran solas |
| Tabla que se sale en el móvil | envolverla en `<div class="table-responsive">` |
| Cambiar el color de un botón | `btn-primary` → `btn-success`, `btn-danger`… |
| Cambiar el color de fondo de las etiquetas | `bg-primary` → `bg-dark`, `bg-success`… |
| Subir de tamaño un texto | `fs-6` → `fs-5` |
| Centrar en vertical lo que hay en una fila | `align-items-center` en la `row` |
| Mover una sola columna al centro | `align-self-center` en esa columna |
| Poner dos botones en los extremos | `justify-content-between` en la fila |
| Repartir tres botones con el mismo hueco | `justify-content-evenly` |
| Dejar un hueco a la izquierda de una columna | `offset-md-4` |
| Mandar una columna al borde derecho | `ms-auto` |
| Centrar una columna estrecha | `mx-auto` |

## 11. Límites, en una línea cada uno

- Espaciado (`m` y `p`): `0` a `5`, y `auto` solo en márgenes.
- Gutter: `g-0` a `g-5`.
- Columnas: de `1` a `12`, y la fila suma 12.
- `row-cols`: de `1` a `6`.
- Puntos de ruptura: `sm` 576, `md` 768, `lg` 992, `xl` 1200, `xxl` 1400 px.
- Anchos de `container`: 540, 720, 960, 1140 y 1320 px.
- Títulos: `h1` a `h6`; `display-1` a `display-6`.
- Tamaños de fuente: `fs-1` a `fs-6`.
- Colores: `primary`, `secondary`, `success`, `danger`, `warning`, `info`,
  `light`, `dark`.
- `offset`: de `0` a `11`.
- Alineación vertical: `start`, `center`, `end`, `baseline`, `stretch`.
- Alineación horizontal: `start`, `center`, `end`, `between`, `around`, `evenly`.
- Márgenes automáticos: `ms-auto`, `me-auto`, `mx-auto`.
