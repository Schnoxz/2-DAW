# Práctica 3 — contenido de TachoAviso

Documento de trabajo. Aquí está todo lo que se crea en WordPress, listo para
copiar y pegar, y el guion de las 12 capturas. La memoria final se redacta
después, con las capturas ya hechas.

- **Temática:** TachoAviso, control de vencimientos legales del camión
  (tacógrafo, ITV, seguro y tarjeta del conductor) para autónomos y microflotas.
- **Sitio:** `http://www.jjidaw.com.mialias.net`
- **Fecha de entrega:** jueves 10/12/2026.

## Cambios en el sitio

| Qué | Antes (Práctica 2) | Ahora |
|---|---|---|
| Título del sitio | `Javier Jiménez — DAW` | `TachoAviso` |
| Descripción corta | blog personal técnico | `Controla la ITV, el seguro, el tacógrafo y la tarjeta del conductor de tu camión desde un solo panel.` (117 caracteres) |

> Ojo: la captura `01-ajustes-generales.png` de la Práctica 2 queda desfasada con
> este cambio. Solo esa. Si se prefiere no tocarlo, se deja el título anterior y
> las páginas hablan igualmente de TachoAviso.

No se toca nada más de Ajustes: la categoría predeterminada, la portada
estática, el número de entradas y la indexación se quedan como están desde la
Práctica 2.

---

## 1. Categorías

Se crean desde **Entradas → Categorías**. La jerarquía se marca eligiendo la
categoría madre en el desplegable «Categoría superior».

| Nombre | Slug | Categoría superior | Para qué |
|---|---|---|---|
| Actualidad | `actualidad` | — | Todo lo que no es normativa: producto y tutoriales. |
| · Novedades | `novedades` | Actualidad | Cambios y mejoras de la aplicación. |
| · Tutoriales | `tutoriales` | Actualidad | Cómo se usa el panel. |
| Normativa y trámites | `normativa-y-tramites` | — | Lo que impone la ley al transportista. |
| · Tacógrafo | `tacografo` | Normativa y trámites | Tarjeta del conductor y aparato. |
| · ITV y seguro | `itv-y-seguro` | Normativa y trámites | Revisiones y pólizas. |

Dos madres y cuatro hijas: al abrir «Todas las categorías» se ve la jerarquía
con la sangría, que es lo que pide la captura 4.

## 2. Etiquetas

Se crean solas al escribirlas en la entrada, pero conviene crearlas antes desde
**Entradas → Etiquetas** para que todas tengan slug limpio y ninguna duplicada.

`avisos`, `ITV`, `seguro`, `tacógrafo`, `tarjeta del conductor`, `autónomos`,
`microflota`, `mantenimiento`, `panel`, `CSV`.

Criterio: la categoría dice **de qué bloque temático** es la entrada (una sola,
y siempre en la rama que toque); la etiqueta dice **qué conceptos concretos**
toca (varias). Así «ITV» como etiqueta agrupa entradas que están en categorías
distintas.

---

## 3. Páginas

El enunciado pide tres páginas de contenido. «Inicio» y «Blog» ya existen desde
la Práctica 2 y se quedan porque son la portada estática y la página de
entradas; las tres de contenido son estas.

### 3.1 Quiénes somos (`quienes-somos`)

Bloques, en orden: *Título* (H2), *Párrafo*, *Título* (H2), *Párrafo*, *Lista*,
*Título* (H2), *Párrafo*, *Imagen*, *Cita*.

> Somos un equipo pequeño que lleva años trabajando alrededor del transporte por
> carretera. TachoAviso nació de un problema que vimos repetirse demasiado: el
> camión parado en el arcén porque la ITV caducó la semana anterior.

> No falla el trabajo. Falla el calendario. Un autónomo con tres vehículos tiene
> doce fechas legales al año entre ITV, seguro, tacógrafo y tarjetas, y ninguna
> está en el mismo sitio: una en la guantera, otra en el correo y otra en la
> cabeza.

> Por eso construimos una herramienta que hace una sola cosa y la hace bien:
> avisar antes de que el plazo se eche encima.

**Qué nos encontramos**

- Vencimientos apuntados en el móvil, sin copia y sin aviso.
- Avisos del seguro que llegan a un correo que ya nadie mira.
- Tacógrafo y tarjeta del conductor revisados «cuando toca», sin fecha cierta.
- Ninguna vista conjunta: cada trámite vive en un papel distinto.

> Trabajamos con transportistas autónomos y microflotas de hasta diez vehículos.
> No vendemos GPS ni telemetría: solo el calendario legal, ordenado y avisado.

### 3.2 Servicios (`servicios`)

Bloques: *Título* (H2) de introducción, *Párrafo*, tres *Título* (H2) con su
*Párrafo* y su *Lista*, y una *Tabla* con los plazos.

> TachoAviso no es un ERP ni un programa de facturación. Es el calendario de
> vencimientos del camión, con avisos por correo y un panel donde se ve de un
> vistazo qué está a punto de caducar.

**Avisos de vencimientos**

> Cada trámite guarda la fecha de la última revisión y el intervalo legal. La
> aplicación calcula la fecha final y avisa a 30, 15 y 7 días.

- Tarjeta del conductor: cada 28 días.
- Tarjeta G2V2: cada 56 días.
- Unidad del vehículo: cada 90 días.
- ITV y seguro: cada 365 días.

**Panel multivehículo**

> Una tabla ordenada por urgencia, con semáforo por colores, filtros por estado y
> búsqueda por matrícula. Lo urgente aparece arriba sin tener que buscarlo.

- Rojo: 7 días o menos, o ya vencido.
- Ámbar: de 8 a 30 días.
- Verde: 31 días o más.

**Exportación a CSV**

> Cualquier listado se descarga en CSV para pasarlo al gestor o al asesor. Sirve
> también como copia de seguridad de las fechas.

- Exportación del listado filtrado, no de todo.
- Columnas: vehículo, trámite, fecha, días restantes y estado.
- Sin datos personales: los conductores se guardan solo con alias.

**Plazos que controla**

| Trámite | Cada |
|---|---|
| Tarjeta del conductor | 28 días |
| Tarjeta G2V2 | 56 días |
| Unidad del vehículo | 90 días |
| ITV | 365 días |
| Seguro | 365 días |

### 3.3 Contacto (`contacto`)

Bloques: *Título* (H2), *Párrafo*, *Lista* con los datos, *Separador*, *Título*
(H2) «Escríbenos», *Párrafo* y el bloque de **WPForms** con el formulario de
contacto que ya está instalado.

> ¿Llevas una flota pequeña y quieres probar TachoAviso con tus vehículos?
> Escríbenos y te damos de alta la cuenta de prueba.

- Correo: `hola@tachoaviso.es`
- Horario de atención: de lunes a viernes, de 9:00 a 14:00.
- Soporte solo por correo; no atendemos urgencias en carretera.

> Cuéntanos cuántos vehículos tienes y qué trámites quieres controlar. Te
> respondemos en un día laborable.

---

## 4. Entradas

### 4.1 Novedades TachoAviso: el panel ya avisa de ITV, seguro y tacógrafo

- **Categoría:** Actualidad → Novedades
- **Etiquetas:** `avisos`, `panel`, `microflota`
- **Imagen destacada:** `panel-vencimientos.jpg`

> La versión de este mes cierra la primera fase del proyecto: el panel deja de
> ser una maqueta y pasa a calcular los avisos con las fechas reales de cada
> vehículo.

**Qué cambia**

> Hasta ahora el panel mostraba los vencimientos, pero el correo de aviso había
> que lanzarlo a mano. Ahora una tarea diaria revisa todos los vehículos y envía
> **solo el aviso más urgente que toca**, con 30, 15 o 7 días de antelación.

- Un correo por transportista y día, no una lista interminable.
- El envío queda anotado para no repetirlo al día siguiente.
- Si no hay nada dentro del plazo, no se envía nada.

**El semáforo, ahora en el correo**

> El color del panel viaja también al mensaje: rojo cuando quedan 7 días o menos,
> ámbar hasta 30 y verde a partir de 31. Así el aviso se entiende sin abrir la
> aplicación.

**Lo que viene**

> El siguiente paso es la exportación a CSV del listado filtrado y la revisión de
> los textos legales con los datos que realmente se guardan.

### 4.2 Cómo funciona el semáforo de vencimientos

- **Categoría:** Actualidad → Tutoriales
- **Etiquetas:** `avisos`, `mantenimiento`, `ITV`
- **Imagen destacada:** `semaforo-vencimientos.jpg`

> El panel no ordena por fecha de caducidad, sino por urgencia. Son cosas
> distintas: un vencimiento lejano puede ser más urgente que uno de mañana si el
> de mañana ya está resuelto.

**Los tres colores**

> El color se decide por los días que faltan, no por el trámite. Da igual que sea
> la ITV o el seguro: a 7 días, todo es rojo.

- Rojo: 7 días o menos, o fecha ya pasada.
- Ámbar: entre 8 y 30 días.
- Verde: 31 días o más.

**Cómo se calcula la fecha**

> No se guarda la fecha final, sino la fecha de la última revisión y el intervalo
> del trámite. La aplicación suma y obtiene el vencimiento. Así, cuando se marca
> «hecho», la fila se cierra y se crea sola la siguiente con la fecha nueva.

- Tarjeta del conductor: 28 días.
- Tarjeta G2V2: 56 días.
- Unidad del vehículo: 90 días.
- ITV y seguro: 365 días.

**Marcar hecho**

> Al cerrar un vencimiento se pide la fecha real de la revisión, no se usa la de
> hoy. Si la ITV se pasó el día 12 y se marca el 15, la siguiente vence el 12 del
> año que viene, no el 15.

### 4.3 Tarjeta del conductor y tacógrafo: cuándo toca renovarlas

- **Categoría:** Normativa y trámites → Tacógrafo
- **Etiquetas:** `tacógrafo`, `tarjeta del conductor`, `autónomos`
- **Imagen destacada:** `tacografo-digital.jpg`

> Es el trámite que más se olvida porque no duele hasta que llega la inspección.
> La tarjeta del conductor y el tacógrafo tienen plazos cortos y distintos, y no
> coinciden con la ITV ni con el seguro.

**Tarjeta del conductor**

> La tarjeta del conductor se renueva cada 28 días de uso. No es una fecha fija
> en el calendario: cuenta desde la última descarga. Por eso conviene apuntar la
> fecha real de cada renovación y dejar que la aplicación sume los 28 días.

**Unidad del vehículo y tarjeta G2V2**

> El aparato instalado en el camión (unidad del vehículo) se revisa cada 90 días
> y la tarjeta de empresa G2V2 cada 56. Son dos plazos que se cruzan y que suelen
> pillar en medio de una ruta.

- Tarjeta del conductor: 28 días.
- Tarjeta G2V2: 56 días.
- Unidad del vehículo: 90 días.

**Qué pasa si se pasa el plazo**

> Circular con la tarjeta caducada o con el tacógrafo sin revisar es una
> infracción que se detecta en el control y que puede dejar el camión parado.
> No es un papel que se pueda resolver al día siguiente.

### 4.4 ITV del camión: qué revisar antes de la cita

- **Categoría:** Normativa y trámites → ITV y seguro
- **Etiquetas:** `ITV`, `seguro`, `mantenimiento`, `autónomos`
- **Imagen destacada:** `camion-itv.jpg`

> La ITV del camión es anual, pero el día que se pasa no se elige: se hereda de
> la fecha de la última. Si la primera se retrasó dos semanas, todas las demás
> van detrás.

**Antes de ir**

> La mayoría de los rechazos se evitan con una revisión de diez minutos la
> semana anterior. No hace falta taller para casi nada de esta lista.

- Luces: cortas, largas, intermitentes, marcha atrás y matrícula.
- Neumáticos: dibujo y presión, incluida la rueda de repuesto si la lleva.
- Frenos y fuga de aire en el circuito.
- Limpiaparabrisas y lavaparabrisas.
- Documentación: permiso, ficha técnica y recibo del seguro en vigor.

**La fecha se calcula, no se recuerda**

> El error habitual es apuntar «ITV en marzo» cuando la fecha real es el 12 de
> marzo. Con un intervalo de 365 días, el margen se pierde en cuanto se retrasa
> una revisión. TachoAviso guarda la fecha exacta y avisa con 30 días.

**El seguro va en el mismo saco**

> La póliza también es anual, pero se renueva en una fecha distinta. Tener los
> dos avisos en el mismo panel evita el clásico «me acordé de la ITV y se me pasó
> el seguro».

---

## 5. Imágenes

Todas propias. Las tres primeras son capturas del prototipo del proyecto y el
resto son tarjetas que he generado con los colores y las cifras reales de la
aplicación. No se usan fotos de terceros para no meter material con derechos en
una entrega. Están en `imagenes/` y el origen de las tarjetas, en
`imagenes/_posters/`.

| Archivo | Texto ALT | Dónde se usa |
|---|---|---|
| `tachoaviso-logo.jpg` | Logotipo de TachoAviso con el lema «Los plazos del camión, bajo control» | Quiénes somos |
| `landing-tachoaviso.jpg` | Portada de la web de TachoAviso completa, con el problema, las funciones y los precios | Servicios |
| `panel-vencimientos.jpg` | Panel de TachoAviso con el resumen de vencimientos y la tabla con el semáforo | Novedades (destacada) |
| `acceso-tachoaviso.jpg` | Pantalla de acceso a TachoAviso con los formularios de entrar y crear cuenta | Novedades |
| `semaforo-vencimientos.jpg` | Tarjeta del semáforo: rojo hasta 7 días, ámbar de 8 a 30 y verde a partir de 31 | Tutoriales (destacada) |
| `tacografo-digital.jpg` | Tarjeta con los tres plazos del tacógrafo: 28, 56 y 90 días | Tacógrafo (destacada) |
| `camion-itv.jpg` | Tarjeta con el intervalo de 365 días de la ITV y del seguro | ITV (destacada) |
| `tarjeta-conductor.jpg` | Tarjeta del conductor con la última descarga y el siguiente vencimiento | Entrada de tacógrafo |

Nombres en minúsculas, sin acentos y con guiones: así la URL del medio queda
limpia. El ALT describe la imagen, no repite el título de la entrada.

## 6. Menú

**Apariencia → Menús**, menú `Principal`, asignado a «Menú principal».

| Orden | Elemento | Tipo |
|---|---|---|
| 1 | Inicio | Página |
| 2 | Servicios | Página |
| 3 | Blog | Página |
| 4 | Quiénes somos | Página |
| 5 | Contacto | Página |

Sin submenús: cinco elementos caben en una barra y un submenú en un menú de
cinco sobra.

---

## 7. Guion de las 12 capturas

Se guardan en `capturas/` con el nombre que empieza por el número.

| # | Archivo | Qué se ve | Dónde |
|---|---|---|---|
| 1 | `01-escritorio.png` | Escritorio con todo el menú lateral | Escritorio |
| 2 | `02-paginas.png` | Listado de páginas publicadas | Páginas → Todas |
| 3 | `03-entradas.png` | Listado de las cuatro entradas | Entradas → Todas |
| 4 | `04-categorias.png` | Categorías con la jerarquía | Entradas → Categorías |
| 5 | `05-pagina-quienes-somos.png` | Editor de Quiénes somos con sus bloques | Página → Editar |
| 6 | `06-pagina-servicios.png` | Editor de Servicios con las secciones | Página → Editar |
| 7 | `07-entrada-novedades.png` | Entrada de Novedades con categorías y etiquetas en el panel lateral | Entrada → Editar |
| 8 | `08-biblioteca-medios.png` | Biblioteca de medios en cuadrícula | Medios → Biblioteca |
| 9 | `09-menu.png` | Menú Principal con sus cinco elementos | Apariencia → Menús |
| 10 | `10-etiquetas.png` | Listado de etiquetas con su número de entradas | Entradas → Etiquetas |
| 11 | `11-alt-imagen.png` | Detalles del medio con el texto ALT relleno | Medios → Detalles |
| 12 | `12-bloques.png` | Vista de lista de bloques de una entrada | Entrada → Editar → Lista |

Recortes: solo la zona del panel que importa, sin barra de tareas ni pestañas del
navegador. Ancho mínimo 1000 px para que el texto se lea en el PDF.

## 8. Pendiente

1. Entrar en el panel (autenticación de CDMON + login de WordPress).
2. Aplicar título y descripción del sitio.
3. Crear categorías y etiquetas.
4. Escribir las tres páginas y las cuatro entradas, con sus imágenes.
5. Subir las imágenes con ALT y asignar destacadas.
6. Montar el menú.
7. Hacer las 12 capturas.
8. Redactar la memoria y generar el PDF.
