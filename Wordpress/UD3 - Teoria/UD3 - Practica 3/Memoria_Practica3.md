# Práctica 3. Creación y gestión de contenidos

## 1. Evidencia de configuración

![Escritorio de WordPress con el menú lateral completo](capturas/01-escritorio.png)

El escritorio muestra el menú lateral completo y el resumen del sitio: tres páginas y cuatro entradas publicadas. El título del sitio es TachoAviso y la descripción corta resume el servicio. La zona horaria está en Madrid y el formato de fecha en `d/m/Y`.

![Listado de páginas publicadas](capturas/02-paginas.png)

Las páginas son **Quiénes somos**, **Servicios** y **Contacto**, las tres publicadas y con slug propio (`quienes-somos`, `servicios`, `contacto`). El listado no contiene páginas de ejemplo ni borradores: las que crea WordPress por defecto se han enviado a la papelera para que aparezca únicamente el contenido de la entrega.

![Listado de las cuatro entradas](capturas/03-entradas.png)

Las cuatro entradas están publicadas y cada una tiene categoría, etiquetas e imagen destacada. Los títulos cubren tres frentes: una novedad del producto, un tutorial de uso y dos artículos de normativa.

![Categorías con la jerarquía visible](capturas/04-categorias.png)

Las categorías se organizan en dos ramas. **Actualidad** agrupa el producto y se divide en *Novedades* y *Tutoriales*. **Normativa y trámites** recoge las obligaciones legales y se divide en *Tacógrafo* e *ITV y seguro*. La jerarquía se aprecia en la sangría de las categorías hijas.

La división en dos ramas separa dos tipos de contenido que no se mezclan: lo que cambia en la aplicación y lo que exige la administración. Cada entrada ocupa una sola categoría, la hija correspondiente, y la madre sirve para agrupar.

## 2. Evidencia de contenido

![Página Quiénes somos en el editor](capturas/05-pagina-quienes-somos.png)

**Quiénes somos** explica el origen del proyecto y el problema que resuelve, con una lista de los problemas detectados. La página está construida con encabezados, párrafos, una lista, una imagen y una cita, de forma que el contenido no queda como un bloque de texto continuo.

![Página Servicios en el editor](capturas/06-pagina-servicios.png)

**Servicios** se divide en tres secciones —avisos de vencimientos, panel multivehículo y exportación a CSV—, cada una con su párrafo y su lista, y termina con una tabla de plazos. Cada servicio tiene su propio encabezado porque el visitante consulta una duda concreta y no la página completa.

![Entrada de Novedades con categoría y etiquetas en el lateral](capturas/07-entrada-novedades.png)

La entrada **Novedades TachoAviso** está en la categoría *Novedades* y lleva las etiquetas `avisos`, `microflota` y `panel`. El lateral del editor muestra la categoría marcada dentro de su rama y las tres etiquetas aplicadas. La imagen destacada es una captura del panel del prototipo.

![Biblioteca de medios con las imágenes](capturas/08-biblioteca-medios.png)

La biblioteca contiene ocho imágenes: tres son capturas del prototipo y cinco son tarjetas generadas con los colores y las cifras de la aplicación. Todas son propias, sin material de bancos de imágenes. Los nombres de archivo van en minúsculas y con guiones, y cada imagen tiene un título legible en lugar del nombre del archivo.

## 3. Evidencia de organización

![Menú Principal configurado en Apariencia → Menús](capturas/09-menu.png)

El menú **Principal** tiene cuatro elementos en el orden Inicio, Servicios, Quiénes somos y Contacto, y está asignado a la ubicación «Menú principal» del tema. Inicio se añade como enlace personalizado a la portada y el resto son páginas, de modo que el menú toma el título de cada página.

![Listado de etiquetas](capturas/10-etiquetas.png)

Hay diez etiquetas y todas están usadas al menos una vez. La categoría indica el bloque temático de la entrada y la etiqueta el concepto concreto: `ITV` aparece en una entrada de normativa y en el tutorial del semáforo, lo que permite cruzar temas de ramas distintas.

![Detalle de la imagen con el texto alternativo](capturas/11-alt-imagen.png)

Cada imagen tiene el texto ALT con una descripción de lo que se ve, no con el título de la entrada. El texto alternativo sirve para los lectores de pantalla y para cuando la imagen no carga. La leyenda queda vacía porque las imágenes no necesitan pie.

![Vista de lista de bloques en el editor](capturas/12-bloques.png)

Las entradas están montadas con bloques independientes —párrafo, encabezado, lista, imagen, cita y tabla— y no con un bloque de HTML. La estructura se consulta en la vista de lista y el contenido se edita desde el editor visual.
