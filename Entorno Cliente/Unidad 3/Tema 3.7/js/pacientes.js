// Actividad 3.7.2 - La 3.5.1 con persistencia en localStorage.
// La tabla vive en el DOM, pero la fuente de la verdad es el array de pacientes
// guardado como JSON en localStorage.

const CLAVE = "pacientes_dwec";

const modal = document.getElementById("modal-paciente");
const form = document.getElementById("form-paciente");
const btnAbrir = document.getElementById("btn-abrir-modal");
const btnCerrarX = document.getElementById("btn-cerrar-x");
const btnVaciar = document.getElementById("btn-vaciar");
const cuerpoTabla = document.getElementById("cuerpo-tabla");
const estado = document.getElementById("estado");

// pacientes guarda en memoria lo mismo que hay en localStorage.
let pacientes = [];

// crearCelda(texto)
// Devuelve un <td> con el texto dentro, creado con textContent.
function crearCelda(texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
}

// formatearFecha(fechaISO)
// Convierte aaaa-mm-dd en dd/mm/aaaa para mostrarla en la tabla.
// Devuelve la cadena ya formateada.
function formatearFecha(fechaISO) {
  const partes = fechaISO.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// cargarPacientes()
// Lee la clave de localStorage, la deserializa y la deja en la variable global.
// Devuelve el array leído (vacío si no había nada o el JSON estaba roto).
function cargarPacientes() {
  const crudo = localStorage.getItem(CLAVE);
  if (crudo === null) {
    return [];
  }

  // JSON.parse puede lanzar una excepción si alguien ha tocado la clave a mano
  try {
    return JSON.parse(crudo);
  } catch (error) {
    console.warn("El JSON guardado estaba corrupto, empiezo de cero.", error);
    return [];
  }
}

// guardarPacientes()
// Serializa el array actual y lo escribe en localStorage.
// No devuelve nada.
function guardarPacientes() {
  localStorage.setItem(CLAVE, JSON.stringify(pacientes));
}

// pintarTabla()
// Vacía el cuerpo de la tabla y lo vuelve a montar desde el array.
// No devuelve nada.
function pintarTabla() {
  cuerpoTabla.replaceChildren();

  for (const paciente of pacientes) {
    const fila = document.createElement("tr");
    fila.append(
      crearCelda(paciente.id),
      crearCelda(paciente.nombre),
      crearCelda(paciente.especialidad),
      crearCelda(formatearFecha(paciente.fecha))
    );
    cuerpoTabla.append(fila);
  }
}

// siguienteId()
// Calcula el siguiente identificador mirando el último paciente guardado.
// Devuelve una cadena con formato P-001.
function siguienteId() {
  const numero = pacientes.length + 1;
  return "P-" + String(numero).padStart(3, "0");
}

// agregarPaciente(nombre, especialidad, fecha)
// Añade el paciente al array, guarda y repinta.
// No devuelve nada.
function agregarPaciente(nombre, especialidad, fecha) {
  pacientes.push({
    id: siguienteId(),
    nombre: nombre,
    especialidad: especialidad,
    fecha: fecha
  });

  guardarPacientes();
  pintarTabla();
  estado.textContent = "Paciente registrado y guardado en localStorage.";
}

btnAbrir.addEventListener("click", function () {
  form.reset();
  modal.showModal();
});

form.addEventListener("submit", function (evento) {
  if (evento.submitter !== null && evento.submitter.value === "cancelar") {
    return;
  }

  const datos = new FormData(form);
  agregarPaciente(
    datos.get("nombre").trim(),
    datos.get("especialidad"),
    datos.get("fecha")
  );
});

modal.addEventListener("close", function () {
  form.reset();
});

btnCerrarX.addEventListener("click", function () {
  modal.close("cancelar");
});

btnVaciar.addEventListener("click", function () {
  // removeItem borra solo esta clave; clear() borraría todo el origen
  localStorage.removeItem(CLAVE);
  pacientes = [];
  pintarTabla();
  estado.textContent = "localStorage limpio: la tabla vuelve a estar vacía.";
});

// Arranque: se lee lo guardado y se pinta
pacientes = cargarPacientes();
pintarTabla();
estado.textContent = pacientes.length === 0
  ? "No hay pacientes guardados todavía."
  : "Recuperados " + pacientes.length + " pacientes de localStorage.";
