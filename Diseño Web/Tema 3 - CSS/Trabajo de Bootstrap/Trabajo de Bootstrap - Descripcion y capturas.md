# Trabajo de Bootstrap

## La tarea

El enunciado pide montar una web con plantillas de Bootstrap y con lo que hemos
visto en el tema de CSS. Había cuatro opciones y elegí la de la librería: una
tienda de libros con carrito, factura y datos de envío.

La web se llama Librería Kursaal y tiene cuatro páginas: un catálogo, el
carrito, el formulario de envío y una factura de ejemplo. Todo el aspecto visual
sale de Bootstrap; el CSS propio solo completa los detalles que Bootstrap no
trae.

Las páginas son maquetas estáticas. Como el trabajo es de CSS, no he metido
JavaScript: el carrito y la factura llevan escrito en el HTML un pedido de
ejemplo con dos libros y sus importes ya calculados. Los enlaces entre páginas sí
funcionan, así que se puede recorrer la tienda entera.

## Qué he hecho

Empiezo del ejemplo de plantillas del tema y voy copiando las piezas que
necesito en cada página. Bootstrap 5.3 se carga por CDN, así que la web necesita
conexión a Internet para verse bien.

### Las cuatro páginas

- `index.html` es el catálogo: seis libros en tarjetas con portada, título,
  autor, género, una sinopsis corta, el precio y el botón de añadir al carrito.
  Debajo hay una fila con tres ventajas de la tienda y los tres planes del club
  de lectura.
- `carrito.html` tiene la tabla del pedido con cantidades, precios e importes, el
  resumen con subtotal, IVA y envío, y una tabla con las formas de envío.
- `checkout.html` es el formulario de datos de envío: nombre, correo, dirección,
  ciudad, código postal, forma de pago y la casilla de condiciones. Al lado va el
  resumen del pedido y debajo, las ventajas de comprar y una columna de ayuda.
- `factura.html` muestra la factura del pedido de ejemplo con número, fecha,
  cliente, líneas y totales, más una columna lateral con ayuda y contacto.

### Plantillas de Bootstrap

He reutilizado cinco plantillas del tema y he puesto un comentario al principio
de cada página diciendo cuáles son:

- Album, para las tarjetas de libros del catálogo y las recomendaciones.
- Features, para las tres ventajas con el número dentro de un cuadro.
- Pricing, para los planes del club y para la tabla de formas de envío.
- Checkout, para el resumen del pedido con la lista de importes y el total.
- Blog, para la columna lateral de ayuda, entradas recientes y contacto.

La rejilla la monto con `row` y `col-md-4` o `row-cols-md-3` para las tarjetas, y
con `col-lg-8` más `col-lg-4` en el carrito, el formulario y la factura. En
pantallas pequeñas esas dos columnas se apilan. Para el espaciado uso las
utilidades de Bootstrap: `my-4` y `my-5` separan bloques, `g-4` separa las
columnas de una fila, `mb-3` deja aire entre campos del formulario y `me-3`
separa los dos enlaces del menú. Así no tengo que escribir márgenes a mano.

### Lo que añado en CSS

La hoja `css/estilos.css` es corta y cada regla lleva un comentario con lo que
resuelve. Lo más importante:

- Un fondo crema para la página y el mismo azul oscuro para la barra y el pie,
  para que la web quede cerrada por arriba y por abajo.
- La clase `portada` fija todas las imágenes a 220 píxeles de alto y usa
  `object-fit: cover` para recortarlas sin deformarlas.
- La clase `precio` pone el precio en negrita y en un tono marrón para que
  destaque dentro de la tarjeta.
- La tabla del carrito lleva `border-collapse: collapse`, el pie en negrita y el
  `caption` debajo, que es donde se lee mejor.
- `feature-icon` dibuja el cuadro del número y `sidebar` la caja blanca de la
  columna lateral. El selector `.sidebar li + li` añade margen a partir del
  segundo elemento de la lista, así el primero queda pegado al título.
- `.seccion` da el aire de arriba y abajo de cada bloque. Aquí me equivoqué al
  principio: la escribí con el atajo `padding: 2.5rem 0` y ese cero borraba el
  relleno lateral que trae `.container`. En el móvil las filas con `g-4`, que
  llevan márgenes negativos, se salían 12 píxeles por la derecha. Lo dejé en
  `padding-top` y `padding-bottom` y el desbordamiento desapareció.

### Reglas de la tienda

- IVA del 4 %, que es el tipo que corresponde a los libros.
- Envío de 3,95 €, gratis a partir de 30 €.
- Recogida en tienda en 24 horas y envío express por 7,95 €.
- En el pedido de ejemplo, dos ejemplares de Don Quijote y uno de Sapiens suman
  46 € de subtotal, 1,84 € de IVA y 47,84 € de total, sin gastos de envío por
  pasar de 30 €.

## Estructura del proyecto

```
Trabajo de Bootstrap/
├── index.html        catálogo de libros
├── carrito.html      tabla del carrito y totales
├── checkout.html     formulario de datos de envío
├── factura.html      factura del pedido de ejemplo
├── css/estilos.css   reglas propias, comentadas
├── img/              portadas de los seis libros en SVG
├── capturas/         las imágenes de este documento
└── README.md         explicación del proyecto
```

Para abrirlo basta con hacer doble clic en `index.html`.

## Capturas

Las capturas están tomadas con el navegador a 1200 píxeles de ancho y con la
página completa, para que se vea la composición de cada pantalla.

### Catálogo de libros

![Catálogo con las seis tarjetas, las ventajas y los planes del club](capturas/01-catalogo.png)

### Carrito con dos libros y totales

![Carrito con la tabla del pedido, el resumen y las formas de envío](capturas/02-carrito.png)

### Datos de envío

![Formulario de envío con el resumen del pedido al lado](capturas/03-checkout.png)

### Factura del pedido

![Factura de ejemplo con las líneas y los totales](capturas/04-factura.png)

## Comprobaciones

- Las cuatro páginas pasan el validador del W3C sin ningún aviso.
- A 360, 768, 1200 y 1440 píxeles de ancho no aparece scroll horizontal en
  ninguna. En 360 y 375 lo comprobé después de corregir el `padding` de
  `.seccion`.
- Las columnas se apilan por debajo de 768 píxeles y la tabla del carrito se
  desplaza dentro de su caja con `table-responsive`.
