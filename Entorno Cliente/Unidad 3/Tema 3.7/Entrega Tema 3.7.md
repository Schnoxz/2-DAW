## Cómo está organizado

Cada actividad va en su propia página y el `index.html` hace de índice. No caben
todas en un documento único: la 3.7.2 es una copia de la 3.5.1 con persistencia,
la 3.7.4 necesita abrirse en dos pestañas para probarse y la 3.7.5 muestra un
banner fijo que taparía el resto de actividades.

```
index.html                     índice
actividad-1-cookies.html       js/utilidades-cookies.js
actividad-2-pacientes.html     js/pacientes.js
actividad-3-tareas.html        js/tareas.js
actividad-4-carrito.html       js/carrito.js
actividad-5-cookies-rgpd.html  js/rgpd.js
actividad-6-matricula.html     js/matricula.js
css/estilos.css
```

## 3.7.1 · Biblioteca de cookies

Las tres funciones tienen la firma del enunciado. `setCookie()` codifica el valor
con `encodeURIComponent()` y pasa los días a segundos para `max-age`:

```js
const segundos = diasExpiracion * 24 * 60 * 60;
document.cookie = nombre + "=" + encodeURIComponent(valor) +
  "; max-age=" + segundos + "; path=/";
```

`getCookie()` no puede hacer un `split("=")` a lo bruto, porque el valor también
puede llevar `=`. Por eso busca la clave con su signo igual y corta desde ahí.
Además compara con `indexOf(...) === 0` para no confundir `tema` con
`temaFondo`.

`deleteCookie()` no tiene un método propio en el navegador: se vuelve a escribir
la cookie con `max-age=0`.

La página trae la clave `alumnoActual` puesta por defecto y botones para guardar,
leer, borrar y ver la cadena cruda.

![Guardar, leer y listar la cookie alumnoActual](capturas/371-cookies.png)

En la captura se ve que el valor con espacios y acentos se guarda como
`Javier%20Jim%C3%A9nez%20Alonso` y `getCookie()` lo devuelve otra vez con
`decodeURIComponent()`.

## 3.7.2 · Pacientes persistentes

Es la 3.5.1 otra vez, pero la tabla ya no vive solo en el DOM: la fuente de la
verdad es un array de objetos guardado en `localStorage` bajo `pacientes_dwec`.

- Al arrancar, `cargarPacientes()` hace `JSON.parse()` y pinta la tabla.
- Al guardar, `guardarPacientes()` hace `JSON.stringify()` y repinta.
- `JSON.parse()` va dentro de un `try/catch` porque la clave se puede editar a
  mano desde las herramientas del navegador y dejar un JSON roto.

Elegí `localStorage` y no `sessionStorage` porque las citas deben sobrevivir al
cierre del navegador. `sessionStorage` se borraría al cerrar la pestaña.

![La tabla reconstruida después de recargar](capturas/372-pacientes.png)

## 3.7.3 · Lista de tareas de clase

Se guarda un array de cadenas, no el HTML de la lista. Guardar el HTML sería
frágil: cualquier cambio de diseño rompería lo almacenado. Al recargar se
reconstruye con `createElement` y `textContent`.

El botón **Limpiar todo** hace dos cosas separadas: `localStorage.removeItem()`
para borrar el dato y `replaceChildren()` sin argumentos para vaciar el DOM.

![Las tareas recuperadas tras recargar](capturas/373-tareas.png)

## 3.7.4 · Carrito reactivo entre pestañas

El carrito es un array de líneas con `id`, `nombre`, `precio` y `cantidad`. Al
añadir un producto que ya está, se suma una unidad en lugar de repetir la fila.

La parte que pide el enunciado es el evento `storage`:

```js
window.addEventListener("storage", function (evento) {
  if (evento.key !== CLAVE_CARRITO && evento.key !== null) return;
  carrito = cargarCarrito();
  pintarCarrito();
});
```

Ese evento no se dispara en la pestaña que hace el cambio, solo en las demás.
Por eso `pintarCarrito()` se llama a mano después de guardar. El `key === null`
cubre el caso de `localStorage.clear()`, que llega con la clave a `null`.

![La segunda pestaña sincronizada sin recargar](capturas/374-carrito.png)

En la prueba abrí dos pestañas, añadí tres unidades en la primera y la segunda
pasó a mostrar `3 artículo(s) · Total: 33.90 €` sin tocarla.

## 3.7.5 · Banner de consentimiento RGPD

La cookie `rgpd_consentimiento` es la única fuente de verdad y se escribe a mano,
sin `CookieStore`, porque el enunciado pide los atributos clásicos:

- **Aceptar todas**: `max-age=2592000` (30 días) y `SameSite=Lax`.
- **Rechazar**: sin `max-age`, así que es una cookie de sesión y desaparece al
  cerrar el navegador.
- **Restablecer**: `max-age=0` y el banner vuelve a mostrarse.

Al cargar se comprueba la cookie: si existe con cualquier valor, el banner lleva
la clase `oculto`.

![El banner antes de decidir](capturas/375-banner.png)

## 3.7.6 · Asistente de matrícula

Dos fases dentro de la misma página. La primera guarda `{ nombre, dni }` en
`sessionStorage` bajo `matricula_paso1` con `JSON.stringify()`. La segunda
recupera esos datos y, al confirmar, pinta el resumen y vacía la clave con
`removeItem()`.

Para que un F5 a mitad del proceso no reinicie el asistente guardo también en
qué fase estaba (`matricula_fase`). Al cargar, si existe `matricula_paso1`, se
rellenan los campos y se muestra directamente la fase 2.

![La fase 2 después de recargar, con los datos recuperados](capturas/376-matricula-fase2.png)

![Resumen final y sessionStorage vacío](capturas/376-matricula-resumen.png)

## Comprobaciones

- 3.7.1: guardar deja `alumnoActual=...` en `document.cookie`; borrar la quita.
- 3.7.2: tras recargar, el paciente sigue en la tabla y el estado dice cuántos se
  recuperaron.
- 3.7.3: dos tareas añadidas siguen ahí después de recargar; Limpiar todo deja
  la lista y el `localStorage` vacíos.
- 3.7.4: la segunda pestaña actualiza tabla y total sin recargar.
- 3.7.5: aceptar crea la cookie de 30 días; al recargar el banner no aparece;
  restablecer la borra y el banner vuelve.
- 3.7.6: al recargar en la fase 2 se recuperan nombre y DNI; confirmar vacía
  `sessionStorage`.
- La consola de las seis páginas no muestra errores.
