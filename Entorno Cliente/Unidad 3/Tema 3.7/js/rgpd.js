// Actividad 3.7.5 - Banner de consentimiento de cookies (RGPD).
// La cookie rgpd_consentimiento es la única fuente de verdad.

const NOMBRE_COOKIE = "rgpd_consentimiento";
const UN_MES_EN_SEGUNDOS = 30 * 24 * 60 * 60; // 2592000

const banner = document.getElementById("banner-cookies");
const estadoCookie = document.getElementById("estado-cookie");
const estado = document.getElementById("estado");

// getCookie(nombre)
// Busca el valor de la cookie dentro de document.cookie.
// Devuelve el valor, o null si no existe.
function getCookie(nombre) {
  const claveBuscada = nombre + "=";
  const trozos = document.cookie.split(";");

  for (const trozo of trozos) {
    const limpio = trozo.trim();
    if (limpio.indexOf(claveBuscada) === 0) {
      return limpio.substring(claveBuscada.length);
    }
  }
  return null;
}

// setCookie(cadenaCookie)
// Escribe una cookie ya montada y la deja en la raíz del sitio.
// No devuelve nada.
function setCookie(cadenaCookie) {
  document.cookie = cadenaCookie + "; path=/; SameSite=Lax";
}

// borrarCookie(nombre)
// Anula la cookie con max-age=0. No devuelve nada.
function borrarCookie(nombre) {
  document.cookie = nombre + "=; max-age=0; path=/; SameSite=Lax";
}

// mostrarBanner(visible)
// Añade o quita la clase .oculto y deja el banner accesible o no.
// No devuelve nada.
function mostrarBanner(visible) {
  if (visible) {
    banner.classList.remove("oculto");
  } else {
    banner.classList.add("oculto");
  }
}

// actualizarEstado()
// Pinta en la página el valor actual de la cookie.
// No devuelve nada.
function actualizarEstado() {
  const valor = getCookie(NOMBRE_COOKIE);

  if (valor === null) {
    estadoCookie.textContent = "Cookie " + NOMBRE_COOKIE + ": no existe.";
  } else {
    estadoCookie.textContent = "Cookie " + NOMBRE_COOKIE + " = \"" + valor + "\".";
  }
}

document.getElementById("btn-aceptar").addEventListener("click", function () {
  // max-age en segundos: 30 días exactos
  setCookie(NOMBRE_COOKIE + "=aceptado; max-age=" + UN_MES_EN_SEGUNDOS);
  mostrarBanner(false);
  actualizarEstado();
  estado.textContent = "Has aceptado. La cookie caduca en 30 días.";
});

document.getElementById("btn-rechazar").addEventListener("click", function () {
  // Sin max-age la cookie es de sesión: desaparece al cerrar el navegador
  setCookie(NOMBRE_COOKIE + "=rechazado");
  mostrarBanner(false);
  actualizarEstado();
  estado.textContent = "Has rechazado. La cookie es de sesión y se borra al cerrar.";
});

document.getElementById("btn-restablecer").addEventListener("click", function () {
  borrarCookie(NOMBRE_COOKIE);
  mostrarBanner(true);
  actualizarEstado();
  estado.textContent = "Consentimiento borrado: el banner vuelve a mostrarse.";
});

// Arranque: si ya hay decisión guardada el banner no aparece
actualizarEstado();
mostrarBanner(getCookie(NOMBRE_COOKIE) === null);
