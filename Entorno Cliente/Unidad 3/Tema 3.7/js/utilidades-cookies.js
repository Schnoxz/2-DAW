// Biblioteca de utilidades de cookies para la actividad 3.7.1.
// Las tres funciones siguen la firma que pide el enunciado.

// setCookie(nombre, valor, diasExpiracion, ruta)
// Codifica el valor y escribe la cookie con max-age en segundos.
// No devuelve nada: modifica document.cookie.
function setCookie(nombre, valor, diasExpiracion, ruta) {
  // encodeURIComponent evita que un ";" o una "=" dentro del valor rompa la cookie
  const valorCodificado = encodeURIComponent(valor);

  // max-age se mide en segundos, así que pasamos los días a segundos
  const segundos = diasExpiracion * 24 * 60 * 60;

  let cookie = nombre + "=" + valorCodificado + "; max-age=" + segundos;

  // Si no se indica ruta, la dejamos en "/" para que se vea desde toda la web
  cookie += "; path=" + (ruta || "/");

  document.cookie = cookie;
}

// getCookie(nombre)
// Busca la clave dentro de document.cookie y devuelve su valor decodificado.
// Devuelve null si la cookie no existe.
function getCookie(nombre) {
  // Añadimos el "=" para no confundir "tema" con "temaFondo"
  const claveBuscada = encodeURIComponent(nombre) + "=";
  const trozos = document.cookie.split(";");

  for (const trozo of trozos) {
    const limpio = trozo.trim();
    // indexOf === 0 comprueba que el trozo EMPIEZA por la clave
    if (limpio.indexOf(claveBuscada) === 0) {
      return decodeURIComponent(limpio.substring(claveBuscada.length));
    }
  }
  return null;
}

// deleteCookie(nombre, ruta)
// Anula la cookie escribiéndola otra vez con max-age=0.
// No devuelve nada.
function deleteCookie(nombre, ruta) {
  document.cookie = nombre + "=; max-age=0; path=" + (ruta || "/");
}

// listarCookies()
// Devuelve la cadena completa de document.cookie tal cual, o "" si no hay ninguna.
function listarCookies() {
  return document.cookie;
}
