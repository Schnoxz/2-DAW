// Actividad 3.7.4 - Carrito de compras sincronizado entre pestañas.
// El carrito se guarda como array de líneas { id, nombre, precio, cantidad }.

const CLAVE_CARRITO = "carrito_tienda";

const catalogo = document.getElementById("catalogo");
const cuerpoCarrito = document.getElementById("cuerpo-carrito");
const resumen = document.getElementById("resumen");
const estado = document.getElementById("estado");

// Productos fijos de la tienda del departamento
const PRODUCTOS = [
  { id: 101, nombre: "Cable Cat 6A", precio: 4.5 },
  { id: 102, nombre: "Switch 8 puertos", precio: 24.9 },
  { id: 103, nombre: "Latiguillo RJ45 2 m", precio: 1.2 },
  { id: 104, nombre: "Roseta doble", precio: 3.75 }
];

// carrito en memoria
let carrito = [];

// cargarCarrito()
// Devuelve el array guardado en localStorage, o [] si no existe o está roto.
function cargarCarrito() {
  const crudo = localStorage.getItem(CLAVE_CARRITO);
  if (crudo === null) {
    return [];
  }

  try {
    return JSON.parse(crudo);
  } catch (error) {
    console.error("El carrito guardado no es JSON válido:", error);
    return [];
  }
}

// guardarCarrito()
// Serializa y escribe el carrito. No devuelve nada.
function guardarCarrito() {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

// crearCelda(texto)
// Devuelve un <td> con el texto dentro.
function crearCelda(texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
}

// montarCatalogo()
// Pinta una fila por producto con su botón de añadir.
// No devuelve nada.
function montarCatalogo() {
  catalogo.replaceChildren();

  for (const producto of PRODUCTOS) {
    const item = document.createElement("li");

    const nombre = document.createElement("span");
    nombre.textContent = producto.nombre + " · " + producto.precio.toFixed(2) + " €";

    const boton = document.createElement("button");
    boton.textContent = "Añadir";
    boton.dataset.id = producto.id;
    boton.className = "pequeno";
    boton.addEventListener("click", function () {
      anadirProducto(producto);
    });

    item.append(nombre, boton);
    catalogo.append(item);
  }
}

// anadirProducto(producto)
// Suma una unidad al carrito (o crea la línea) y guarda.
// No devuelve nada.
function anadirProducto(producto) {
  let linea = carrito.find(function (l) {
    return l.id === producto.id;
  });

  if (linea === undefined) {
    // No estaba: se crea la línea con cantidad 1
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    });
  } else {
    linea.cantidad++;
  }

  guardarCarrito();
  pintarCarrito();
  estado.textContent = producto.nombre + " añadido al carrito.";
}

// pintarCarrito()
// Reconstruye la tabla, el resumen y avisa si está vacío.
// No devuelve nada.
function pintarCarrito() {
  cuerpoCarrito.replaceChildren();

  let total = 0;
  let articulos = 0;

  for (const linea of carrito) {
    const subtotal = linea.precio * linea.cantidad;
    total += subtotal;
    articulos += linea.cantidad;

    const fila = document.createElement("tr");
    fila.append(
      crearCelda(linea.nombre),
      crearCelda(linea.precio.toFixed(2) + " €"),
      crearCelda(String(linea.cantidad)),
      crearCelda(subtotal.toFixed(2) + " €")
    );
    cuerpoCarrito.append(fila);
  }

  resumen.textContent = articulos === 0
    ? "El carrito está vacío."
    : articulos + " artículo(s) · Total: " + total.toFixed(2) + " €";
}

document.getElementById("btn-vaciar").addEventListener("click", function () {
  carrito = [];
  localStorage.removeItem(CLAVE_CARRITO);
  pintarCarrito();
  estado.textContent = "Carrito vaciado en esta pestaña.";
});

// El evento storage solo llega a las DEMÁS pestañas del mismo origen.
// Aquí se recarga el array y se repinta para que las dos vistas coincidan.
window.addEventListener("storage", function (evento) {
  if (evento.key !== CLAVE_CARRITO && evento.key !== null) {
    return;
  }

  carrito = cargarCarrito();
  pintarCarrito();
  estado.textContent = "Carrito sincronizado desde otra pestaña.";
});

// Arranque
carrito = cargarCarrito();
montarCatalogo();
pintarCarrito();
estado.textContent = "Carrito cargado con " + carrito.length + " línea(s).";
