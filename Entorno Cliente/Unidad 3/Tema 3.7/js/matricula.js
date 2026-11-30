// Actividad 3.7.6 - Asistente de matrícula en dos pasos con sessionStorage.

const CLAVE_PASO1 = "matricula_paso1";
const CLAVE_FASE = "matricula_fase";

const fase1 = document.getElementById("fase-1");
const fase2 = document.getElementById("fase-2");
const resumen = document.getElementById("resumen");
const textoResumen = document.getElementById("texto-resumen");
const estado = document.getElementById("estado");
const campoNombre = document.getElementById("nombre");
const campoDni = document.getElementById("dni");

// mostrarFase(numero)
// Enseña la fase indicada (1, 2 o "resumen") y esconde las otras dos.
// No devuelve nada.
function mostrarFase(numero) {
  fase1.classList.toggle("oculto", numero !== 1);
  fase2.classList.toggle("oculto", numero !== 2);
  resumen.classList.toggle("oculto", numero !== "resumen");
}

// guardarPaso1(nombre, dni)
// Serializa los datos personales en sessionStorage. No devuelve nada.
function guardarPaso1(nombre, dni) {
  sessionStorage.setItem(CLAVE_PASO1, JSON.stringify({ nombre: nombre, dni: dni }));
  sessionStorage.setItem(CLAVE_FASE, "2");
}

// leerPaso1()
// Devuelve el objeto guardado, o null si no hay nada o el JSON está roto.
function leerPaso1() {
  const crudo = sessionStorage.getItem(CLAVE_PASO1);
  if (crudo === null) {
    return null;
  }

  try {
    return JSON.parse(crudo);
  } catch (error) {
    console.error("Datos del paso 1 corruptos:", error);
    return null;
  }
}

// modulosSeleccionados()
// Devuelve un array con los valores de las casillas marcadas.
function modulosSeleccionados() {
  const marcadas = document.querySelectorAll("input[name=modulos]:checked");
  const valores = [];

  for (const casilla of marcadas) {
    valores.push(casilla.value);
  }
  return valores;
}

// Paso 1 -> Paso 2
fase1.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = campoNombre.value.trim();
  const dni = campoDni.value.trim();

  // Los required del HTML ya lo impiden, pero lo comprobamos por si acaso
  if (nombre === "" || dni === "") {
    estado.textContent = "Nombre y DNI son obligatorios.";
    return;
  }

  guardarPaso1(nombre, dni);
  mostrarFase(2);
  estado.textContent = "Paso 1 guardado en sessionStorage.";
});

// Paso 2 -> Paso 1 (recuperando lo escrito)
document.getElementById("btn-atras").addEventListener("click", function () {
  const datos = leerPaso1();
  if (datos !== null) {
    campoNombre.value = datos.nombre;
    campoDni.value = datos.dni;
  }

  sessionStorage.setItem(CLAVE_FASE, "1");
  mostrarFase(1);
  estado.textContent = "Vuelves al paso 1 con tus datos.";
});

// Confirmar matrícula
fase2.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const datos = leerPaso1();
  if (datos === null) {
    // Si alguien borró la clave, no hay nada que confirmar
    mostrarFase(1);
    estado.textContent = "Faltan los datos del paso 1: vuelve a empezar.";
    return;
  }

  const modulos = modulosSeleccionados();

  textoResumen.textContent =
    "Nombre: " + datos.nombre + "\n" +
    "DNI: " + datos.dni + "\n" +
    "Módulos: " + (modulos.length === 0 ? "(ninguno)" : modulos.join(", "));

  // Terminada la matrícula, sessionStorage deja de tener sentido
  sessionStorage.removeItem(CLAVE_PASO1);
  sessionStorage.removeItem(CLAVE_FASE);

  mostrarFase("resumen");
  estado.textContent = "Matrícula confirmada y sessionStorage vaciado.";
});

document.getElementById("btn-otra").addEventListener("click", function () {
  fase1.reset();
  fase2.reset();
  mostrarFase(1);
  estado.textContent = "Formulario reiniciado.";
});

// Arranque: si había datos a medias, se restaura la fase 2
const guardado = leerPaso1();
if (guardado === null) {
  mostrarFase(1);
} else {
  campoNombre.value = guardado.nombre;
  campoDni.value = guardado.dni;
  mostrarFase(2);
  estado.textContent = "Datos recuperados de sessionStorage: sigues en el paso 2.";
}
