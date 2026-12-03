// Ejercicio de la unidad 3.7: un formulario que se guarda en localStorage.
// El navegador solo guarda texto, así que el objeto se convierte a JSON
// al guardar y se vuelve a convertir a objeto al leer.

const CLAVE = "datos_usuario_dwec";

const form = document.getElementById("form-datos");
const campoNombre = document.getElementById("nombre");
const campoCorreo = document.getElementById("correo");
const campoDireccion = document.getElementById("direccion");
const estado = document.getElementById("estado");
const resumen = document.getElementById("resumen");
const btnBorrar = document.getElementById("btn-borrar");

// leerDatos()
// Recupera lo que haya en localStorage bajo CLAVE y lo pasa de JSON a objeto.
// Devuelve el objeto guardado, o null si no hay nada o el JSON está roto.
function leerDatos() {
  const crudo = localStorage.getItem(CLAVE);

  if (crudo === null) {
    return null;
  }

  // Si alguien ha tocado la clave desde las herramientas del navegador,
  // JSON.parse puede fallar y tumbaría el resto del script.
  try {
    const datos = JSON.parse(crudo);

    // getItem devuelve texto; si no es un objeto, no sirve para rellenar nada.
    if (typeof datos !== "object" || datos === null) {
      return null;
    }

    return datos;
  } catch (error) {
    console.warn("El JSON guardado estaba corrupto, se ignora.", error);
    return null;
  }
}

// guardarDatos(datos)
// Convierte el objeto a texto JSON y lo escribe en localStorage.
// No devuelve nada.
function guardarDatos(datos) {
  localStorage.setItem(CLAVE, JSON.stringify(datos));
}

// rellenarFormulario(datos)
// Escribe cada propiedad del objeto en su campo correspondiente.
// No devuelve nada.
function rellenarFormulario(datos) {
  campoNombre.value = datos.nombre;
  campoCorreo.value = datos.correo;
  campoDireccion.value = datos.direccion;
}

// mostrarResumen(datos)
// Pinta los datos guardados en el panel de la derecha.
// No devuelve nada: escribe dentro del párrafo.
function mostrarResumen(datos) {
  resumen.textContent =
    "Nombre: " + datos.nombre + "\n" +
    "Correo: " + datos.correo + "\n" +
    "Dirección: " + datos.direccion;
}

form.addEventListener("submit", function (evento) {
  // Sin esto, el navegador intentaría enviar el formulario y recargaría la página.
  evento.preventDefault();

  const datos = {
    nombre: campoNombre.value.trim(),
    correo: campoCorreo.value.trim(),
    direccion: campoDireccion.value.trim()
  };

  guardarDatos(datos);
  mostrarResumen(datos);
  estado.textContent = "Datos guardados en localStorage.";
});

btnBorrar.addEventListener("click", function () {
  // removeItem borra solo esta clave; clear() borraría todo lo del mismo origen.
  localStorage.removeItem(CLAVE);
  form.reset();
  resumen.textContent = "Todavía no hay nada guardado.";
  estado.textContent = "Datos borrados de localStorage.";
});

// Arranque: si había algo guardado de una visita anterior, se rellena solo.
const datosGuardados = leerDatos();

if (datosGuardados !== null) {
  rellenarFormulario(datosGuardados);
  mostrarResumen(datosGuardados);
  estado.textContent = "Datos recuperados de localStorage.";
}
