// Control de la página de pruebas de la actividad 3.7.1.

const campoClave = document.getElementById("clave");
const campoValor = document.getElementById("valor");
const campoDias = document.getElementById("dias");
const salida = document.getElementById("salida");
const cookiesVisibles = document.getElementById("cookies-visibles");

// escribir(mensaje)
// Añade una línea al panel de resultado sin borrar las anteriores.
// No devuelve nada.
function escribir(mensaje) {
  salida.textContent += mensaje + "\n";
}

// refrescarVisibles()
// Vuelve a pintar la cadena cruda de document.cookie.
// No devuelve nada.
function refrescarVisibles() {
  const crudo = listarCookies();
  cookiesVisibles.textContent = crudo === "" ? "(no hay cookies en este origen)" : crudo;
}

// leerDatos()
// Recoge los tres campos del formulario ya recortados.
// Devuelve un objeto con clave, valor y días en número.
function leerDatos() {
  return {
    clave: campoClave.value.trim(),
    valor: campoValor.value,
    dias: Number(campoDias.value)
  };
}

document.getElementById("btn-guardar").addEventListener("click", function () {
  const datos = leerDatos();

  if (datos.clave === "") {
    escribir("ERROR: la clave no puede estar vacía.");
    return;
  }

  setCookie(datos.clave, datos.valor, datos.dias, "/");
  escribir("setCookie(\"" + datos.clave + "\", \"" + datos.valor + "\", " + datos.dias + ")");
  escribir("  -> cookie escrita para " + datos.dias + " días.");

  // Volvemos a leerla enseguida para comprobar que se ha guardado bien
  escribir("  -> getCookie devuelve: " + JSON.stringify(getCookie(datos.clave)));
  refrescarVisibles();
});

document.getElementById("btn-leer").addEventListener("click", function () {
  const datos = leerDatos();
  const valor = getCookie(datos.clave);

  if (valor === null) {
    escribir("getCookie(\"" + datos.clave + "\") -> null (no existe)");
  } else {
    escribir("getCookie(\"" + datos.clave + "\") -> " + JSON.stringify(valor));
  }
  refrescarVisibles();
});

document.getElementById("btn-borrar").addEventListener("click", function () {
  const datos = leerDatos();
  deleteCookie(datos.clave, "/");
  escribir("deleteCookie(\"" + datos.clave + "\") -> max-age=0");
  escribir("  -> getCookie ahora devuelve: " + JSON.stringify(getCookie(datos.clave)));
  refrescarVisibles();
});

document.getElementById("btn-todas").addEventListener("click", function () {
  escribir("document.cookie = " + JSON.stringify(listarCookies()));
  refrescarVisibles();
});

// Al cargar ya se muestra lo que hubiera guardado de sesiones anteriores
refrescarVisibles();
