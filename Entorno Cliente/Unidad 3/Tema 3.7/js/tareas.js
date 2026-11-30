// Actividad 3.7.3 - Lista de tareas persistente.
// Se guarda un array de cadenas, nunca el HTML de la lista.

const CLAVE_TAREAS = "tareas_clase";

const campo = document.getElementById("nueva-tarea");
const lista = document.getElementById("lista-tareas");
const estado = document.getElementById("estado");

// tareas es el array en memoria; localStorage solo guarda su copia en texto.
let tareas = [];

// cargarTareas()
// Devuelve el array guardado en localStorage, o [] si no hay nada o está corrupto.
function cargarTareas() {
  const crudo = localStorage.getItem(CLAVE_TAREAS);
  if (crudo === null) {
    return [];
  }

  try {
    return JSON.parse(crudo);
  } catch (error) {
    console.error("JSON corrupto en localStorage:", error);
    return [];
  }
}

// guardarTareas()
// Escribe el array serializado en localStorage.
// No devuelve nada.
function guardarTareas() {
  localStorage.setItem(CLAVE_TAREAS, JSON.stringify(tareas));
}

// crearItem(texto)
// Devuelve un <li> con el texto escapado por textContent.
function crearItem(texto) {
  const item = document.createElement("li");
  item.textContent = texto;
  return item;
}

// pintarTareas()
// Reconstruye la lista completa a partir del array.
// No devuelve nada: escribe en el DOM.
function pintarTareas() {
  lista.replaceChildren();

  for (const tarea of tareas) {
    lista.append(crearItem(tarea));
  }

  estado.textContent = tareas.length === 0
    ? "La lista está vacía."
    : tareas.length + " tarea(s) guardada(s).";
}

// anadirTarea()
// Lee el campo, valida que no esté vacío, añade, guarda y repinta.
// No devuelve nada.
function anadirTarea() {
  const texto = campo.value.trim();

  if (texto === "") {
    estado.textContent = "Escribe algo antes de añadir la tarea.";
    return;
  }

  tareas.push(texto);
  guardarTareas();
  pintarTareas();

  // El campo se vacía para poder escribir la siguiente sin borrar a mano
  campo.value = "";
  campo.focus();
}

document.getElementById("btn-anadir").addEventListener("click", anadirTarea);

// Pulsar Enter en el campo equivale a pulsar el botón
campo.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    anadirTarea();
  }
});

document.getElementById("btn-limpiar").addEventListener("click", function () {
  // removeItem borra la clave concreta; luego se vacía el DOM en una sola llamada
  localStorage.removeItem(CLAVE_TAREAS);
  tareas = [];
  lista.replaceChildren();
  estado.textContent = "Lista borrada de localStorage y del DOM.";
});

// Arranque
tareas = cargarTareas();
pintarTareas();
