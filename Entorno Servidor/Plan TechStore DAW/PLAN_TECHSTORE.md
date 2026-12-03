## Qué es techstore-daw

El repo de clase tiene un proyecto nuevo subido el 30/11: una tienda de componentes llamada TechStore DAW. Está en la raíz del repositorio, en la carpeta `techstore-daw`, junto al PDF de teoría de UT3 y las carpetas de los alumnos.

Es una aplicación PHP sin base de datos. El HTML y el CSS ya vienen hechos (`css/estilos.css`), y lo que falta es la lógica del servidor, marcada con 23 comentarios `// TODO` repartidos por los archivos.

| Archivo | Líneas | TODO | Qué falta |
|---|---|---|---|
| `index.php` | 47 | 1 | Procesar el login en el mismo fichero |
| `catalogo.php` | 63 | 5 | Guardia de sesión, cookies, añadir al carrito, filtro y tarjetas |
| `carrito.php` | 57 | 5 | Filas, total, vaciar y confirmar con token |
| `admin.php` | 36 | 3 | Guardia de rol y actualización de stock |
| `logout.php` | 7 | 1 | Cierre de sesión completo |
| `includes/datos.php` | 32 | 3 | Usuarios, catálogo y textos de idioma |
| `includes/funciones.php` | 16 | 3 | Las tres funciones obligatorias |
| `includes/cabecera.php` | 41 | 2 | Leer cookies y pintar el menú de preferencias |

El `README.md` de `techstore-daw` no es solo el enunciado: también fija cómo se trabaja en el fork. Clonar el repositorio, crear una rama con el nombre `apellido-nombre`, hacer commits descriptivos al cerrar cada bloque funcional y subir el código junto a la carpeta `/memoria`.

El resto del repo no tiene más ejercicios nuevos. Solo hay dos carpetas con trabajo: `Antunez` con los tres primeros ejercicios de UT3 y `Jose` con el UT3_3 completo. Las demás tienen únicamente su `README.md`.

## Qué se pide exactamente

El enunciado está en el `README.md` de `techstore-daw` y se divide en dos bloques que se entregan juntos.

### Bloque UT3

1. En `includes/datos.php`, definir `$usuarios_base` con tres cuentas: `admin` / `1234` con rol admin, y `usuario` / `1234` y `editor` / `1234` con rol cliente. Además, `$catalogo_base` indexado por ID (`P01`, `P02`…) con al menos 6 productos de las tres categorías (`Procesadores`, `Graficas`, `Perifericos`) y los campos `nombre`, `categoria`, `precio` y `stock`.
2. En `includes/funciones.php`, tres funciones:
   - `calcularPrecioConIVA($precio, $iva = 0.21)`, con parámetro por defecto.
   - `actualizarCarrito(&$carrito, $idProducto, $cantidad, $stockMax)`, con paso por referencia, que lance `Exception` si la cantidad es menor o igual a cero o supera el stock.
   - `procesarTotalCarrito($carrito, $catalogo, $callbackDescuento)`, que recibe una función como argumento.
3. Activar `error_reporting(E_ALL)` en los scripts principales y usar `try / catch / finally` con `new Exception(...)` para los casos inválidos.
4. Procesar el login en `index.php` comprobando `$_SERVER['REQUEST_METHOD'] == 'POST'` y usando `htmlspecialchars($_SERVER['PHP_SELF'])` en el `action`. Está prohibido leer `$_POST` o `$_GET` directamente: todo pasa por `filter_input()` o `filter_input_array()`.

### Bloque UT4

1. Cookies de idioma (`es` / `en`) y tema (`claro` / `oscuro`), persistentes 7 días con `path = '/'`, más un contador de visitas guardado con casting `(int)` y un enlace para resetear las preferencias.
2. Sesiones: `catalogo.php`, `carrito.php` y `admin.php` redirigen a `index.php?redirigido=true` si no hay sesión, y esa comprobación va antes de imprimir cualquier HTML. El catálogo se guarda en `$_SESSION['catalogo']` al hacer login, para que los cambios de stock del admin duren toda la sesión. `admin.php` es solo para el rol admin. `logout.php` vacía `$_SESSION`, ejecuta `session_destroy()` y caduca la cookie de `session_name()`.
3. Token CSRF: al hacer login se genera `hash('sha256', ...)` en `$_SESSION['token']`, se envía oculto en el formulario de confirmar compra y se valida antes de procesar el pedido.

### Memoria

Junto al código hay que subir una carpeta `/memoria` con un PDF de tres páginas como máximo. Tiene que incluir capturas de:

- DevTools, en Aplicación → Cookies, con la creación, la modificación y el borrado de cookies.
- El fichero `sess_*` en el directorio temporal de XAMPP (`xampp/tmp`), antes y después de `logout.php`.
- El bloqueo de seguridad al alterar o borrar el campo `token` del formulario del carrito.

## Tickets

El orden importa: cada ticket se apoya en el anterior y casi todos los siguientes dan por hecho que `datos.php` y `funciones.php` ya están.

### T1 — Preparar el entorno

Copiar `techstore-daw` dentro de mi carpeta del repo (`Javi/`) y servirlo con `C:\xampp\php\php.exe -S 127.0.0.1:8131`. Comprobar que el login carga y que la consola no muestra errores.

Hecho cuando `http://127.0.0.1:8131/index.php` pinta el formulario sin avisos.

### T2 — Abrir la rama de trabajo

Crear la rama con el formato que pide el enunciado (`apellido-nombre`, en mi caso `jimenez-alonso-javier`) y dejar `main` limpio.

Hecho cuando `git branch` muestra la rama y `git status` está limpio.

### T3 — Rellenar `includes/datos.php`

Los tres arrays: usuarios, catálogo con 6 productos y 3 categorías, y textos en español e inglés. Precios en `float` y stock en `int`.

Hecho cuando el login puede validar las tres cuentas y el catálogo tiene IDs correlativos.

### T4 — Escribir `includes/funciones.php`

Las tres funciones del bloque UT3 con sus comentarios de parámetros y valor de retorno. `actualizarCarrito` lanza excepción por cantidad no válida o stock insuficiente.

Hecho cuando se puede llamar a las tres desde un script de prueba sin warnings.

### T5 — Login en `index.php`

Filtrar usuario y contraseña con `filter_input`, comparar contra `$usuarios_base` y, si es correcto, guardar el usuario en sesión, inicializar `$_SESSION['catalogo']` y `$_SESSION['carrito']`, generar el token, guardar la cookie `ultimo_usuario` y redirigir a `catalogo.php`. Si falla, mostrar el aviso de error.

Hecho cuando entran las tres cuentas y una contraseña mala se queda en el login con el aviso.

### T6 — Cookies y cabecera

Leer `idioma`, `tema` y `visitas` con valores por defecto, pintar la clase del tema en el `body`, sumar la visita y dejar los enlaces de cambio de idioma, tema y reset funcionando.

Hecho cuando recargo y el contador sube, el idioma cambia los textos y el tema cambia el aspecto.

### T7 — `catalogo.php`

Guardia de sesión, gestión de los parámetros `lang`, `tema` y `reset_cookies`, alta al carrito con `try / catch / finally`, filtro por categoría y recorrido de `$_SESSION['catalogo']` pintando una tarjeta por producto con el precio con IVA.

Hecho cuando filtro por cada categoría, añado unidades y el stock se respeta.

### T8 — `carrito.php`

Filas del carrito con subtotales, total con `procesarTotalCarrito`, acciones de vaciar y eliminar línea, y confirmación con validación del token antes de descontar stock.

Hecho cuando el total cuadra a mano, el pedido descuenta stock y un token manipulado muestra el error de seguridad.

### T9 — `admin.php`

Guardia doble: sesión y rol admin. Tabla con un formulario por producto para cambiar el stock, validando con `filter_input` y lanzando excepción si el stock es negativo.

Hecho cuando `admin` puede cambiar stock y `usuario` acaba redirigido a `catalogo.php`.

### T10 — `logout.php`

Vaciar `$_SESSION`, destruir la sesión, caducar la cookie con `session_name()` y volver al login.

Hecho cuando después de salir no queda nada en `$_SESSION` y el `sess_*` desaparece de `xampp/tmp`.

### T11 — Pruebas de los tres perfiles

Recorrer la tienda como `admin`, `usuario` y `editor` con `error_reporting(E_ALL)` activo, buscando warnings y notices.

Hecho cuando ningún caso deja avisos en pantalla y los permisos de cada rol son los correctos.

### T12 — Memoria

Preparar las capturas de cookies, del `sess_*` y del token manipulado, y montar el PDF de tres páginas con esas pruebas.

Hecho cuando el PDF cabe en tres páginas y cada captura se explica en el texto.

### T13 — Pull request

Subir la rama a mi fork y abrir la PR contra `mamagar403-beep/DWES2627:main`, con un commit por bloque funcional.

Hecho cuando la PR solo contiene mi carpeta y los commits son descriptivos.

## Qué se me exige como alumno

El README del proyecto marca cuatro pasos, y el resto de reglas salen de ahí:

1. Clonar el repositorio (en mi caso el fork, porque no tengo permiso de escritura).
2. Crear una rama con el formato `apellido-nombre`. No se trabaja en `main`.
3. Hacer commits descriptivos al terminar cada bloque funcional, no un único commit con todo.
4. Subir el código con la carpeta `/memoria` y el PDF dentro.

Encima de eso:

- **Pruebas reales**: las capturas tienen que salir de la aplicación funcionando, no de un HTML estático.
- **Sin atajos** en la parte de seguridad: el token se valida en servidor y las cookies de sesión se destruyen de verdad.
- **Todo en mi carpeta**: el README avisa de que ya hay una carpeta por alumno, y `Antunez` ya ha subido su copia como `Antunez/techstore/`, así que el proyecto va dentro de `Javi/`.

Como no tengo permiso de escritura en el repo del profe, el flujo es fork → rama → commits → push a mi fork → PR. La `GUIA_PR.md` de la raíz explica los pasos y el `README.md` de `techstore-daw` marca el orden de los bloques.

## Comprobaciones antes de entregar

Lista corta para repasar el día antes:

1. `php -l` sobre cada archivo modificado.
2. Recorrer los tres usuarios y los cuatro estados de sesión: sin sesión, cliente, admin y después de logout.
3. Añadir al carrito más unidades que el stock y ver la excepción capturada.
4. Confirmar un pedido con token válido y con token cambiado a mano.
5. Mirar en DevTools que las cookies de idioma y tema tienen caducidad de 7 días y `path=/`.
6. Comprobar en `xampp/tmp` el `sess_*` antes y después del logout.
7. Validar que el PDF de la memoria no pasa de tres páginas.

## Dudas para el profesor

- ¿Hay fecha de entrega cerrada para el proyecto?
- ¿La entrega es solo por PR o también hace falta subir el ZIP a Moodle?
