// Actividad 3.5.1 - Alta de pacientes con un <dialog> nativo.
// Toda la interacción con el usuario pasa por objetos predefinidos del navegador:
// window.prompt no se usa, pero sí dialog.showModal(), FormData y Notification.

const modal = document.getElementById("modal-paciente");
const form = document.getElementById("form-paciente");
const btnAbrir = document.getElementById("btn-abrir-modal");
const btnCerrarX = document.getElementById("btn-cerrar-x");
const cuerpoTabla = document.getElementById("cuerpo-tabla");
const estado = document.getElementById("estado");

// Contador del identificador que se muestra en la primera columna.
let contadorPacientes = 0;

// crearCelda(texto)
// Crea un <td> con el texto recibido dentro, usando textContent.
// Devuelve la celda ya montada, sin añadirla todavía a la tabla.
function crearCelda(texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
}

// formatearFecha(fechaISO)
// Recibe una fecha en formato aaaa-mm-dd (el que devuelve input[type=date]).
// Devuelve la misma fecha escrita como dd/mm/aaaa para la tabla.
function formatearFecha(fechaISO) {
  // split separa por guiones: [aaaa, mm, dd]
  const partes = fechaISO.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// agregarPaciente(nombre, especialidad, fecha)
// Crea una fila nueva con los cuatro datos y la cuelga del cuerpo de la tabla.
// No devuelve nada: escribe directamente en el DOM.
function agregarPaciente(nombre, especialidad, fecha) {
  contadorPacientes++;

  // padStart rellena con ceros a la izquierda hasta tres dígitos: 1 -> 001
  const id = "P-" + String(contadorPacientes).padStart(3, "0");

  const fila = document.createElement("tr");
  fila.append(
    crearCelda(id),
    crearCelda(nombre),
    crearCelda(especialidad),
    crearCelda(formatearFecha(fecha))
  );

  cuerpoTabla.append(fila);
  return id;
}

// solicitarPermisoNotificaciones()
// Comprueba si el navegador soporta notificaciones y, si hace falta, pide permiso.
// Devuelve una promesa con el permiso final: "granted", "denied" o "no-soportado".
async function solicitarPermisoNotificaciones() {
  if (!("Notification" in window)) {
    return "no-soportado";
  }

  // permission puede ser "default" (aún no decidido), "granted" o "denied"
  let permiso = Notification.permission;
  if (permiso === "default") {
    permiso = await Notification.requestPermission();
  }
  return permiso;
}

// avisarCitaGuardada(id, nombre)
// Lanza una notificación del sistema si hay permiso.
// Si no lo hay, deja el aviso escrito en el visor de la página.
// No devuelve nada.
async function avisarCitaGuardada(id, nombre) {
  const texto = "Cita guardada: " + nombre + " (" + id + ")";

  const permiso = await solicitarPermisoNotificaciones();
  if (permiso === "granted") {
    new Notification("Portal DWEC - IES Kursaal", {
      body: texto,
      icon: "data:,"
    });
    estado.textContent = texto + ". Notificación enviada al sistema.";
    return;
  }

  // Sin permiso seguimos informando, pero dentro de la propia página
  estado.textContent = texto + ". Notificación no disponible (permiso: " + permiso + ").";
}

// Al abrir se limpia el formulario para no arrastrar la cita anterior.
btnAbrir.addEventListener("click", function () {
  form.reset();
  modal.showModal();
});

// Al guardar, el navegador ya ha validado los campos obligatorios.
form.addEventListener("submit", function (evento) {
  // submitter es el botón que ha enviado el formulario. Si es Cancelar,
  // no hay nada que guardar (lleva formnovalidate para saltarse la validación).
  if (evento.submitter !== null && evento.submitter.value === "cancelar") {
    return;
  }

  const datos = new FormData(form);
  const nombre = datos.get("nombre").trim();
  const especialidad = datos.get("especialidad");
  const fecha = datos.get("fecha");

  const id = agregarPaciente(nombre, especialidad, fecha);
  estado.textContent = "Paciente " + id + " registrado. Preparando aviso...";

  // Pedimos el permiso dentro del propio clic de guardar para que el navegador
  // lo considere una acción del usuario y no lo bloquee.
  avisarCitaGuardada(id, nombre);
});

modal.addEventListener("close", function () {
  form.reset();
});

// La X cierra el modal sin pasar por el formulario.
btnCerrarX.addEventListener("click", function () {
  modal.close("cancelar");
});
