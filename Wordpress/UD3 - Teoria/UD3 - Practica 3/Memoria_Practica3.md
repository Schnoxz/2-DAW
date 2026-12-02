## 1. Evidencia de configuración

![Escritorio de WordPress con el menú lateral completo](capturas/01-escritorio.png)

El escritorio muestra el menú lateral completo y el resumen del sitio: tres páginas y seis entradas publicadas. El título del sitio es TachoAviso y la descripción corta resume el servicio. La zona horaria está en Madrid y el formato de fecha en `d/m/Y`.

![Listado de páginas publicadas](capturas/02-paginas.png)

Las páginas son **Quiénes somos**, **Servicios** y **Contacto**, las tres publicadas y con slug propio (`quienes-somos`, `servicios`, `contacto`). El listado no contiene páginas de ejemplo ni borradores: las que crea WordPress por defecto se han enviado a la papelera para que aparezca únicamente el contenido de la entrega.

![Listado de las entradas publicadas](capturas/03-entradas.png)

Hay seis entradas. Cuatro siguen los formatos propuestos en el enunciado —novedades, top 5, guía paso a paso y tendencias— y dos son artículos de normativa (el semáforo de vencimientos y la ITV). Todas llevan imagen destacada, categoría y entre tres y cuatro etiquetas.

![Categorías con la jerarquía visible](capturas/04-categorias.png)

Las categorías se organizan en dos ramas. **Actualidad** agrupa el producto y se divide en *Novedades* y *Tutoriales*. **Normativa y trámites** recoge las obligaciones legales y se divide en *Tacógrafo*, *ITV* y *Seguro*. La jerarquía se aprecia en la sangría de las categorías hijas.

La segunda rama tiene tres subcategorías, que es el mínimo que pide la práctica. La división en dos ramas separa dos tipos de contenido que no se mezclan: lo que cambia en la aplicación y lo que exige la administración. Cada entrada ocupa una sola categoría, la hija correspondiente, y la madre sirve para agrupar.

## 2. Evidencia de contenido

![Página Quiénes somos en el editor](capturas/05-pagina-quienes-somos.png)

**Quiénes somos** abre con un H1 y un párrafo introductorio de más de cien palabras, sigue con la sección **Nuestra Historia** en H2 y una lista de cinco valores, y cierra con una imagen y una cita. La imagen lleva texto alternativo descriptivo y la página se ha montado con bloques de encabezado, párrafo, lista, imagen y cita.

![Página Servicios en el editor](capturas/06-pagina-servicios.png)

**Servicios** presenta tres servicios en secciones separadas. Cada uno tiene su icono, un título H3 y una descripción de más de cincuenta palabras: los avisos de vencimientos, el panel multivehículo y la exportación a CSV. Los iconos son propios y llevan ALT, igual que el resto de imágenes del sitio.

![Página Contacto con los datos y el mapa](capturas/13-contacto.png)

**Contacto** reúne la información de contacto (dirección, teléfono y correo), el horario de atención y un mapa de Google embebido con un bloque de HTML personalizado. Los datos son ficticios, como permite el enunciado.

![Entrada de Novedades con categoría y etiquetas en el lateral](capturas/07-entrada-novedades.png)

La entrada **Novedades TachoAviso** está en la categoría *Novedades* y lleva las etiquetas `avisos`, `microflota` y `panel`. El lateral del editor muestra la categoría marcada dentro de su rama y las etiquetas aplicadas. La imagen destacada es una captura del panel del prototipo.

![Biblioteca de medios con las imágenes](capturas/08-biblioteca-medios.png)

La biblioteca contiene trece imágenes: capturas del prototipo, tarjetas generadas con los colores y las cifras de la aplicación, y los tres iconos de los servicios. Todas son propias, sin material de bancos de imágenes. Los nombres de archivo van en minúsculas, sin acentos y con guiones, y cada imagen tiene un título legible en lugar del nombre del archivo.

Las cuatro entradas del enunciado tienen la estructura pedida: la de novedades incluye introducción, lista de tres novedades y conclusión; la del top 5 es una lista numerada del uno al cinco con nombre, descripción y enlace oficial; la guía tiene cinco pasos, una tabla comparativa de plazos y recomendaciones; y la de tendencias explica el concepto, presenta tres tendencias con ejemplos e imágenes y cierra con una valoración.

## 3. Evidencia de organización

![Menú Principal configurado en Apariencia → Menús](capturas/09-menu.png)

El menú **Principal** tiene Inicio, Quiénes somos, Servicios, Blog y Contacto. **Blog** es un enlace personalizado a la portada y cuelga de él una rama con *Todas las entradas* y las tres categorías de normativa: *Tacógrafo*, *ITV* y *Seguro*. Está asignado a la ubicación «Menú principal» del tema.

![Listado de etiquetas](capturas/10-etiquetas.png)

Hay trece etiquetas y todas están usadas al menos una vez. La categoría indica el bloque temático de la entrada y la etiqueta el concepto concreto: `ITV` aparece en una entrada de normativa y en el tutorial del semáforo, lo que permite cruzar temas de ramas distintas. Cada entrada lleva entre tres y cuatro, dentro del margen de tres a cinco que recomienda la práctica.

![Detalle de la imagen con el texto alternativo](capturas/11-alt-imagen.png)

Cada imagen tiene el texto ALT con una descripción de lo que se ve, no con el título de la entrada. El texto alternativo sirve para los lectores de pantalla y para cuando la imagen no carga. La leyenda queda vacía porque las imágenes no necesitan pie.

![Vista de lista de bloques en el editor](capturas/12-bloques.png)

Las entradas están montadas con bloques independientes —párrafo, encabezado, lista, imagen, tabla y cita— y no con un bloque de HTML. La estructura se consulta en la vista de lista y el contenido se edita desde el editor visual.
