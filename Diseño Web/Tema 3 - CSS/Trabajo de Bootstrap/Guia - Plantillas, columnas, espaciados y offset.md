# Guía práctica: plantillas, columnas, espaciados y offset

Esta guía va sobre el proyecto de `Trabajo de Bootstrap` (Librería Kursaal). No
explica Bootstrap entero: explica cómo está montado este proyecto y cómo tocarlo
sin romperlo. Todos los ejemplos se pueden copiar tal cual.

## 0. La idea de la que cuelga todo

Bootstrap es una colección de clases que ya traen CSS hecho. No se escribe CSS
nuevo para lo básico: se ponen clases en el HTML.

La estructura siempre es la misma, como cajas dentro de cajas:

```
container          <- centra y da margen lateral
  row              <- fila
    col-...        <- columnas (suman 12)
      card / list-group / table ...
```

Si respetas ese orden, casi todo funciona. El 90 % de los problemas son una
`col` fuera de una `row`, o una `row` fuera de un `container`.

## 1. Plantilla mínima de una página

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mi página</title>
  <!-- Bootstrap por CDN: sin esta línea no existe ninguna clase -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <!-- Lo propio va siempre DESPUÉS, para poder sobrescribir -->
  <link href="css/estilos.css" rel="stylesheet">
</head>
<body>
  <main class="container my-5">
    <div class="row g-4">
      <div class="col-md-8">Contenido</div>
      <div class="col-md-4">Lateral</div>
    </div>
  </main>
</body>
</html>
```

El `viewport` es obligatorio: sin él el móvil hace zoom y la rejilla no se ve
como debe.

## 2. La rejilla: 12 columnas

Una `row` se reparte en 12 trozos. El número de la clase dice cuántos trozos
ocupa esa columna.

```html
<div class="row">
  <div class="col-8">8 trozos</div>
  <div class="col-4">4 trozos</div>
</div>
```

- 8 + 4 = 12 → caben en la misma fila.
- 8 + 4 + 4 = 16 → la tercera baja a la fila siguiente.
- `col-md-*` significa «desde 768 px hacia arriba». En el móvil todas ocupan el
  100 % y se apilan.

En el carrito:

```html
<div class="row g-4">
  <div class="col-lg-8">tabla del carrito</div>
  <div class="col-lg-4">resumen de precios</div>
</div>
```

En escritorio se ve 8/4. En móvil, primero la tabla y debajo el resumen.

## 3. Copiar una plantilla de Bootstrap

Las plantillas (Album, Pricing, Checkout, Blog…) son páginas de ejemplo. Se
copian y se cambia el contenido, **no las clases**:

1. Se copia el bloque entero de la plantilla (por ejemplo, el `div.row` del
   catálogo).
2. Se sustituyen textos, imágenes y enlaces.
3. Se mantienen `container`, `row`, `col-*`, `card`, `g-4`… que son las que
   hacen la maqueta.
4. Si algo no encaja, se ajusta con una clase de espaciado (`mt-4`, `mb-3`), no
   con CSS nuevo.

En este proyecto las plantillas están en:

| Plantilla | Dónde se usa |
|---|---|
| Album | Tarjetas de libros en `index.html` y en el final del carrito |
| Features | Las tres ventajas de `index.html` y `checkout.html` |
| Pricing | Los planes del club y la tabla de envíos |
| Checkout | Formulario + resumen de `checkout.html` |
| Blog | Artículo + columna lateral de `checkout.html` |

## 4. El carrito paso a paso

### 4.1 Cómo está montado hoy

```html
<main class="container my-5">
  <h1 class="mb-4">Tu carrito</h1>

  <div class="row g-4">
    <!-- 8 de 12: tabla -->
    <div class="col-lg-8">
      <table class="table tabla-carrito">...</table>
      <a href="index.html" class="btn btn-outline-dark">Seguir comprando</a>
    </div>

    <!-- 4 de 12: resumen de precios -->
    <div class="col-lg-4">
      <h2 class="h4 d-flex justify-content-between align-items-center mb-3">...</h2>
      <ul class="list-group mb-3">
        <li class="list-group-item d-flex justify-content-between">
          <span>Subtotal</span><span>46,00 €</span>
        </li>
        ...
      </ul>
      <a href="checkout.html" class="btn btn-primary w-100">Continuar con la compra</a>
    </div>
  </div>
</main>
```

Cada línea del resumen es un `li` con **las mismas clases**:

- `list-group-item`: la caja con borde.
- `d-flex`: pone el texto y el importe en la misma línea.
- `justify-content-between`: uno a cada extremo.

### 4.2 Añadir otra línea al resumen (lo más fácil)

Si lo que quieres es otra fila de precio (por ejemplo, un descuento), se copia
un `li` y se cambia el texto. No hay que tocar nada más:

```html
<ul class="list-group mb-3">
  <li class="list-group-item d-flex justify-content-between">
    <span>Subtotal</span>
    <span>46,00 €</span>
  </li>
  <li class="list-group-item d-flex justify-content-between">
    <span>IVA (4 %)</span>
    <span>1,84 €</span>
  </li>
  <li class="list-group-item d-flex justify-content-between">
    <span>Envío</span>
    <span>0,00 €</span>
  </li>

  <!-- LÍNEA NUEVA: mismo li y mismas clases -->
  <li class="list-group-item d-flex justify-content-between">
    <span>Descuento</span>
    <span>-2,00 €</span>
  </li>

  <li class="list-group-item d-flex justify-content-between fs-5">
    <strong>Total</strong>
    <strong>45,84 €</strong>
  </li>
</ul>
```

Regla: si quieres que se vea igual, copia el `li` entero con sus clases y cambia
solo el texto de los dos `<span>`.

### 4.3 Añadir una columna a la tabla de precios

Aquí «columna» es una columna de tabla (`<th>` y `<td>`), no de la rejilla. Hay
que tocar la cabecera y **todas** las filas, o la tabla se descuadra:

```html
<thead>
  <tr>
    <th>Libro</th>
    <th>Cantidad</th>
    <th>Precio</th>
    <th>Importe</th>
    <th>Descuento</th>   <!-- nueva -->
  </tr>
</thead>
<tbody>
  <tr>
    <td>Don Quijote de la Mancha</td>
    <td>2</td>
    <td>12,50 €</td>
    <td>25,00 €</td>
    <td>0,00 €</td>       <!-- nueva, una por fila -->
  </tr>
  <tr>
    <td>Sapiens</td>
    <td>1</td>
    <td>21,00 €</td>
    <td>21,00 €</td>
    <td>0,00 €</td>       <!-- nueva -->
  </tr>
</tbody>
```

Si los números quedan mejor a la derecha, se añade `text-end` a esos `<th>` y
`<td>`. En el móvil, el `div.table-responsive` que ya envuelve la tabla permite
desplazarla en horizontal.

### 4.4 Añadir una caja nueva justo debajo del resumen

Este es el caso que preguntabas. Hay dos formas y no hacen lo mismo.

**Opción A: dentro de la misma columna (mismo ancho, debajo).**

Todo lo que se pone dentro de `col-lg-4` ocupa el 100 % de esa columna. Solo hay
que añadir la caja después del botón y separarla con `mt-4`:

```html
<div class="col-lg-4">
  <h2 class="h4 ...">Resumen</h2>
  <ul class="list-group mb-3">...</ul>
  <a href="checkout.html" class="btn btn-primary w-100">Continuar con la compra</a>

  <!-- Caja nueva: mismo ancho que el resumen, debajo -->
  <div class="sidebar mt-4">
    <h2>Cupón de descuento</h2>
    <p class="mb-0">Introduce el código en el siguiente paso.</p>
  </div>
</div>
```

`mt-4` es margen arriba de 24 px. Es lo que separa la caja nueva del botón. Si
se quiere más aire, `mt-5`; menos, `mt-3`.

**Opción B: como columna nueva de la fila, alineada a la derecha.**

Si de verdad quieres una columna nueva de la rejilla y que caiga debajo del
resumen (no a la izquierda), se añade otra `col-lg-4` con `offset-lg-8`:

```html
<div class="row g-4">
  <div class="col-lg-8">tabla</div>
  <div class="col-lg-4">resumen</div>

  <!-- 8 columnas vacías + 4 de ancho = empieza donde empieza el resumen -->
  <div class="col-lg-4 offset-lg-8">
    <div class="sidebar">
      <h2>Cupón de descuento</h2>
      <p class="mb-0">Introduce el código en el siguiente paso.</p>
    </div>
  </div>
</div>
```

Por qué funciona: la suma de la fila ya era 12, así que la cuarta caja baja sola
a la fila siguiente. El `offset-lg-8` le deja 8 huecos a la izquierda para que
quede pegada al borde derecho, igual que el resumen.

**Cuál usar:** la A si solo quieres una caja más dentro del lateral. La B si
necesitas que sea una columna de la rejilla (por ejemplo, para darle otra
proporción o moverla por separado en el móvil).

### 4.5 Cambiar el reparto 8/4

```html
<div class="col-lg-7">tabla</div>
<div class="col-lg-5">resumen</div>
```

7 + 5 = 12. Cuanto más grande el número del resumen, más ancho. Si se pasa de 12,
la segunda columna baja.

## 5. Espaciados: `m`, `p` y `g`

Son tres cosas distintas y conviene no mezclarlas:

- **`m-*`**: margen, el hueco **fuera** de la caja.
- **`p-*`**: padding, el hueco **dentro**, entre el contenido y el borde.
- **`g-*`**: separación entre columnas de una misma `row`.

La escala es la misma para los tres: `0` = 0, `1` = 4 px, `2` = 8 px, `3` = 16 px,
`4` = 24 px, `5` = 48 px.

Se combinan con el lado:

| Clase | Dónde actúa |
|---|---|
| `mt-4` | margen arriba |
| `mb-3` | margen abajo |
| `my-5` | margen arriba y abajo |
| `ms-3` | margen a la izquierda (*start*) |
| `me-3` | margen a la derecha (*end*) |
| `mx-auto` | centra la caja en horizontal |
| `pt-3` / `pb-3` | padding arriba / abajo |

En este proyecto:

- `my-5` separa el `main` de la barra y del pie.
- `mb-4` separa el título de la tabla.
- `mb-3` separa la lista del botón.
- `g-4` separa las dos columnas del carrito.
- `mt-4` separa dos cajas dentro de la misma columna.
- `py-3` da altura al pie.

**Error típico:** poner `m-4` a cada tarjeta para separarlas. Eso deja huecos
también en los bordes. Para separar columnas se usa `g-4` en la `row`.

### Cambiar el aire sin tocar el diseño

| Quiero… | Cambio |
|---|---|
| Más separación entre columnas | `g-4` → `g-5` |
| Menos separación | `g-4` → `g-3` |
| Más aire debajo de un título | `mb-3` → `mb-4` |
| Quitar un margen | el número a `0` |
| Separación distinta en móvil y escritorio | `mb-2 mb-md-4` |

## 6. Offset y márgenes automáticos

### `offset-*`: dejar huecos a la izquierda

`offset-lg-8` significa «antes de esta columna, deja 8 columnas vacías». Se pone
**en la columna**, no en la fila.

```html
<div class="row">
  <div class="col-lg-4 offset-lg-4">Caja centrada</div>
</div>
```

4 de ancho + 4 de hueco a cada lado = 12. Es la forma de centrar sin inventar
márgenes.

Ojo: ancho + offset no puede pasar de 12, o la columna se va a la fila siguiente.

### `ms-auto` y `mx-auto`: empujar sin número fijo

- `ms-auto` empuja la columna a la derecha.
- `me-auto` la empuja a la izquierda.
- `mx-auto` la centra.

```html
<div class="row">
  <div class="col-auto">Texto</div>
  <div class="col-auto ms-auto">Precio</div>
</div>
```

Esto es lo que hace el título del resumen: texto a un lado, pastilla al otro.

### Qué usar según el caso

| Quiero… | Uso |
|---|---|
| Separar columnas | `g-4` en la `row` |
| Separar dos elementos de la misma línea | `me-3` / `ms-3` |
| Dejar un hueco fijo antes de una columna | `offset-lg-8` |
| Empujar una columna al borde derecho | `ms-auto` |
| Centrar una columna estrecha | `mx-auto` o `offset-*` |
| Centrar solo el texto | `text-center` (no centra la caja) |

## 7. Responsive: dónde se apila

`col-lg-8` solo reparte desde 992 px. Por debajo, cada columna ocupa el 100 % y
se apilan en el orden del HTML.

- `col-*`: todos los tamaños.
- `col-md-*`: desde 768 px.
- `col-lg-*`: desde 992 px.

Si quieres que en el móvil el resumen salga **antes** que la tabla, se pone
`order-1` / `order-2`, pero eso ya es otro paso. Para el trabajo, lo normal es
dejar primero el contenido y después el lateral.

## 8. Errores que rompen la maqueta

1. Una `col` sin `row` alrededor: pierde el reparto y los márgenes.
2. Una `row` sin `container`: se pega a los bordes.
3. Sumar más de 12 sin querer: la última columna baja.
4. Poner `offset` en la `row` en vez de en la `col`.
5. Usar `m-4` para separar columnas en vez de `g-4`.
6. Poner CSS propio antes de Bootstrap: Bootstrap lo pisa.
7. Añadir un `<td>` solo a una fila: la tabla se descuadra.
8. Confundir `text-center` (texto) con `mx-auto` (caja).

## 9. Recetas rápidas

| Quiero… | Cambio |
|---|---|
| Otra línea de precio en el resumen | copiar un `li.list-group-item` entero |
| Otra columna en la tabla | añadir `<th>` y un `<td>` en cada fila |
| Una caja nueva debajo del resumen, mismo ancho | dentro del `col-lg-4`, `div.sidebar.mt-4` |
| Una columna nueva debajo, alineada a la derecha | `col-lg-4 offset-lg-8` |
| Resumen más ancho | `col-lg-8` / `col-lg-4` → `col-lg-7` / `col-lg-5` |
| Cuatro tarjetas por fila | `row-cols-md-3` → `row-cols-md-4` |
| Más aire entre bloques | `mb-3` → `mb-4`, `g-4` → `g-5` |
| Botón a todo el ancho | `w-100` |
| Tarjetas de la misma altura | `h-100` en cada `card` |
| Tabla que se sale en el móvil | envolverla en `div.table-responsive` |
| Ocultar algo en el móvil | `d-none d-md-block` |

## 10. Cómo comprobarlo

1. Abrir la página y estrechar la ventana: a 768 px y a 992 px debe cambiar el
   reparto y no aparecer scroll horizontal.
2. Probar a 360 px: todo apilado y legible.
3. Si algo se descuadra, mirar primero si la `col` está dentro de una `row` y si
   la suma pasa de 12.
4. Validar el HTML en el W3C Nu antes de dar el cambio por bueno.
