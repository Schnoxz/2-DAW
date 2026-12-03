# JavaScript desde cero · Apuntes de Entorno Cliente (DWEC)

Estos apuntes empiezan donde se queda la teoría de la Unidad 1: ya sabes qué es el cliente, qué hace el navegador y por qué el código del front-end es público. Aquí toca escribir JavaScript y entender por qué se comporta como se comporta.

He ordenado el contenido en el orden en que se necesita para hacer una página real: lenguaje, funciones, arrays y objetos, DOM, ventanas e iframes, eventos, formularios y, al final, las formas de crear una web que funcione sin conexión. El taller de lógica del final es el que más sirve para un examen: son funciones cortas, comentadas y con la salida comprobada.

Lo que no entra: `fetch`, `XMLHttpRequest`, las APIs de red ni frameworks. Eso va después. El service worker sí aparece porque sin él no se entiende una web offline, pero solo lo justo para montar el caché.

## Índice

- [0. Cómo probar el código](#0-cómo-probar-el-código)
- [1. Bases del lenguaje](#1-bases-del-lenguaje)
- [2. Funciones](#2-funciones)
- [3. Arrays y objetos](#3-arrays-y-objetos)
- [4. El DOM](#4-el-dom)
- [5. Ventanas, pestañas e iframes](#5-ventanas-pestañas-e-iframes)
- [6. Eventos](#6-eventos)
- [7. Formularios](#7-formularios)
- [8. Web offline](#8-web-offline)
- [9. Taller de lógica](#9-taller-de-lógica)
- [10. Chuleta de errores y depuración](#10-chuleta-de-errores-y-depuración)
- [11. Retos para practicar](#11-retos-para-practicar)

## 0. Cómo probar el código

La consola del navegador es el sitio más rápido para probar una línea suelta. Se abre con `F12` y la pestaña **Consola**. Todo lo que no toque el DOM se puede pegar ahí y ver el resultado en el momento.

Para probar un archivo completo, la estructura mínima es esta:

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Pruebas</title>
</head>
<body>
  <p id="salida"></p>
  <script src="app.js" defer></script>
</body>
</html>
```

`defer` hace que el navegador siga leyendo el HTML, descargue el script en paralelo y lo ejecute cuando el documento ya está construido. Sin `defer`, el script se ejecuta en cuanto aparece y puede que los elementos de abajo todavía no existan. Es la causa número uno de `Cannot read properties of null`.

Si el script está al final del `<body>`, también funciona sin `defer`, porque para entonces el DOM ya está creado. Pero `defer` deja el HTML más limpio y conserva el orden de varios scripts.

Node.js sirve para probar funciones puras, las que no tocan `document` ni `window`:

```powershell
node pruebas.js
```

En Node no existen `document`, `window`, `alert` ni `localStorage`. Si un ejemplo los usa, hay que abrirlo en el navegador.

Los bloques de este cuaderno muestran el resultado con `//` al lado. Es lo que escribe `console.log`, no lo que se ve en la página. Si el ejercicio pide que el usuario vea algo, hay que pintarlo en el DOM.

## 1. Bases del lenguaje

### 1.1 Dónde se ejecuta JavaScript

JavaScript se ejecuta dentro de un anfitrión. En el navegador ese anfitrión es el motor de JavaScript, que en Chrome es V8 y en Firefox SpiderMonkey. El motor no sabe dibujar: solo ejecuta código. Para dibujar, cambiar textos o escuchar clics, JavaScript usa los objetos que le presta el navegador: `document`, `window`, `localStorage` y compañía.

Esa separación explica dos cosas:

- El mismo lenguaje funciona en Node, en el navegador y dentro de Electron, pero no tiene las mismas herramientas en todos los sitios.
- Un error de JavaScript no rompe el HTML. La página sigue viéndose, pero el comportamiento deja de funcionar.

### 1.2 Variables y ámbito

```js
const IVA = 0.21;       // no se puede reasignar
let total = 0;          // se puede cambiar
var antigua = "evitar"; // se puede cambiar, pero se declara a la antigua
```

- `const` no significa "valor inmutable". Significa que la variable no puede apuntar a otro valor. Un objeto declarado con `const` sí se puede modificar por dentro.
- `let` y `const` tienen ámbito de bloque: viven dentro de las llaves donde se declaran.
- `var` tiene ámbito de función y se declara en la parte superior del ámbito. Es la fuente de errores raros en bucles y funciones.

```js
const alumno = { nombre: "Ana" };
alumno.nombre = "Luis"; // válido: cambio el contenido
// alumno = { nombre: "Luis" }; // TypeError: Assignment to constant variable
```

```js
if (true) {
  let dentro = "solo aquí";
  var fuera = "se escapa";
}

console.log(fuera);  // se escapa
console.log(dentro); // ReferenceError: dentro is not defined
```

El hoisting es el orden en que el motor prepara las declaraciones antes de ejecutar:

```js
console.log(a); // undefined
var a = 1;

console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 2;
```

Con `var`, la declaración sube pero la asignación no, y por eso sale `undefined`. Con `let` y `const`, la variable existe desde el principio del bloque pero está en la zona muerta temporal hasta la línea donde se declara.

Convenciones que conviene mantener desde el primer día:

- `camelCase` para variables y funciones: `totalCompra`, `calcularTotal`.
- `UPPER_SNAKE_CASE` para constantes que de verdad no cambian: `IVA`, `MAX_INTENTOS`.
- Nombres en español o inglés, pero siempre los mismos. No mezclar `getUser` con `obtenerUsuario` en el mismo archivo.
- Sin acentos ni `ñ` en nombres de variables, aunque el lenguaje los permita. Ahorra problemas al copiar código.

### 1.3 Tipos y coerción

JavaScript tiene ocho tipos: siete primitivos y el objeto.

| Tipo | Ejemplo | `typeof` |
|---|---|---|
| `string` | `"Ana"` | `"string"` |
| `number` | `8`, `3.14`, `NaN` | `"number"` |
| `boolean` | `true`, `false` | `"boolean"` |
| `undefined` | variable sin asignar | `"undefined"` |
| `null` | vacío intencionado | `"object"` |
| `symbol` | identificador único | `"symbol"` |
| `bigint` | `10n` | `"bigint"` |
| `object` | `{}`, `[]`, `null` | `"object"` |

`typeof null` devuelve `"object"` por un error histórico que nunca se corrigió. Para comprobar si algo es `null` se usa `valor === null`. Para arrays, `Array.isArray(valor)`.

```js
typeof "Ana"        // "string"
typeof 8            // "number"
typeof NaN          // "number"
typeof null         // "object"
typeof []           // "object"
typeof function(){} // "function"
```

JavaScript convierte tipos sin avisar. Es lo que se llama coerción y es la causa de la mitad de los resultados sorprendentes:

```js
"5" + 2        // "52"  (el + concatena si hay una cadena)
"5" - 2        // 3     (el - obliga a convertir a número)
true + 1       // 2
null + 1       // 1
undefined + 1  // NaN
Number("")     // 0
Number("12px") // NaN
parseInt("12px", 10) // 12
parseFloat("3.14")   // 3.14
```

`NaN` significa "not a number", pero su tipo es `number`. Tiene una trampa: no es igual a nada, ni a sí mismo.

```js
NaN === NaN          // false
Number.isNaN(NaN)    // true
Number.isNaN("NaN")  // false (no convierte)
isNaN("NaN")         // true  (convierte y por eso engaña)
```

Los valores falsy son solo estos: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` y `NaN`. Todo lo demás es truthy, incluidos `[]` y `{}`, que parecen vacíos pero son objetos.

```js
if ([]) {
  console.log("esto se ejecuta"); // un array vacío es truthy
}
```

Para comparar se usa `===` y `!==` casi siempre:

```js
0 == ""             // true
"1" == 1            // true
null == undefined   // true
null === undefined  // false
NaN == NaN          // false
```

La única excepción razonable es `valor == null`, que comprueba a la vez `null` y `undefined`:

```js
if (valor == null) {
  // entra si valor es null o undefined
}
```

### 1.4 Operadores

```js
const a = 10;
const b = 3;

a + b   // 13
a - b   // 7
a * b   // 30
a / b   // 3.3333333333333335
a % b   // 1  (resto)
a ** b  // 1000 (potencia)
```

El resto `%` se usa para saber si un número es par, para repartir elementos en filas o para limitar un contador:

```js
10 % 2  // 0
7 % 2   // 1
-7 % 2  // -1
```

Los operadores lógicos no siempre devuelven `true` o `false`. Devuelven uno de los operandos:

```js
0 || 5          // 5  (el primero es falsy, devuelve el segundo)
"Ana" || "Luis" // "Ana" (el primero es truthy)
0 && 5          // 0  (el primero es falsy, se queda con él)
"Ana" && "Luis" // "Luis" (los dos truthy, devuelve el último)
```

Eso se aprovecha para poner valores por defecto, pero cuidado con `0` y `""`:

```js
const cantidad = 0;
const conOr = cantidad || 10;  // 10, aunque 0 sea un valor válido
const conNullish = cantidad ?? 10; // 0, solo sustituye null y undefined
```

`??` es el operador de coalescencia nula. Solo actúa si el valor de la izquierda es `null` o `undefined`. `?.` es el encadenamiento opcional: si lo de la izquierda es `null` o `undefined`, se detiene y devuelve `undefined` en vez de lanzar un error.

```js
const alumno = { nombre: "Ana", direccion: null };

alumno.direccion.ciudad        // TypeError
alumno.direccion?.ciudad       // undefined
alumno.telefono?.movil         // undefined
```

El operador ternario es un `if` de una sola expresión:

```js
const edad = 20;
const acceso = edad >= 18 ? "permitido" : "denegado"; // "permitido"
```

No conviene anidar ternarios. Si hay más de dos casos, se usa `if/else` o `switch`.

### 1.5 Control de flujo

```js
const nota = 7;

if (nota >= 9) {
  console.log("Sobresaliente");
} else if (nota >= 7) {
  console.log("Notable");
} else if (nota >= 5) {
  console.log("Aprobado");
} else {
  console.log("Suspenso");
}
```

`switch` compara con `===` y necesita `break` para no caer en el siguiente caso:

```js
const dia = "lunes";

switch (dia) {
  case "lunes":
  case "martes":
  case "miércoles":
  case "jueves":
  case "viernes":
    console.log("Laborable");
    break;
  case "sábado":
  case "domingo":
    console.log("Fin de semana");
    break;
  default:
    console.log("Día no válido");
}
```

El `for` clásico se usa cuando hace falta el índice:

```js
let suma = 0;

for (let i = 1; i <= 10; i++) {
  suma += i;
}

console.log(suma); // 55
```

`while` comprueba antes de entrar y `do...while` entra al menos una vez:

```js
let intentos = 0;

while (intentos < 3) {
  intentos++;
}

do {
  intentos--;
} while (intentos > 0);
```

Para recorrer arrays y cadenas, `for...of` es más legible que el `for` clásico:

```js
const nombres = ["Ana", "Luis", "Marta"];

for (const nombre of nombres) {
  console.log(nombre);
}
```

`for...in` recorre las claves de un objeto, incluidas las heredadas. Para arrays no se usa, porque devuelve los índices como cadenas:

```js
const alumno = { nombre: "Ana", nota: 8 };

for (const clave in alumno) {
  console.log(clave, alumno[clave]);
}
// nombre Ana
// nota 8
```

`break` sale del bucle y `continue` salta a la siguiente vuelta:

```js
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break; // se para en 5
  }
}

for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    continue; // se salta los pares
  }
  console.log(i); // 1, 3, 5, 7, 9
}
```

### 1.6 Errores

Los errores que más se ven al principio:

| Error | Qué significa | Dónde se busca |
|---|---|---|
| `SyntaxError` | Falta una llave, un paréntesis o una coma | La línea que indica, o la anterior |
| `ReferenceError` | La variable no existe o está fuera de ámbito | Nombre mal escrito o bloque equivocado |
| `TypeError` | El valor no es del tipo que espera la operación | `null`, `undefined`, método mal llamado |
| `RangeError` | Un número se sale del rango permitido | Bucles infinitos, arrays enormes |

`try/catch` se usa cuando el fallo es esperable, no para tapar todo:

```js
try {
  const datos = JSON.parse(texto);
  console.log(datos);
} catch (error) {
  console.error("El JSON está mal:", error.message);
} finally {
  console.log("Esto se ejecuta siempre");
}
```

Para lanzar un error propio:

```js
function dividir(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir entre cero");
  }
  return a / b;
}
```

Un `SyntaxError` de parseo no se puede capturar con `try/catch`, porque el archivo ni siquiera llega a ejecutarse. `JSON.parse` sí lanza un `SyntaxError` capturable, porque el texto se analiza en tiempo de ejecución.

## 2. Funciones

### 2.1 Tres formas de declarar una función

```js
// Declaración: tiene hoisting, se puede llamar antes de la línea donde está
function sumar(a, b) {
  return a + b;
}

// Expresión: se guarda en una variable, no tiene hoisting
const restar = function (a, b) {
  return a - b;
};

// Flecha: si el cuerpo es una línea, el return es implícito
const multiplicar = (a, b) => a * b;
```

La diferencia importante para un examen:

```js
console.log(sumar(2, 3));    // 5, funciona por el hoisting
console.log(restar(5, 2));   // ReferenceError: Cannot access 'restar' before initialization
const restar = function (a, b) { return a - b; };
```

La función flecha no tiene su propio `this`. Hereda el `this` de donde se escribe. Por eso no sirve como método de un objeto cuando se necesita `this`, y tampoco se puede usar con `new`.

```js
const alumno = {
  nombre: "Ana",
  saludar: function () {
    return "Hola " + this.nombre; // this es alumno
  },
  saludarFlecha: () => {
    return "Hola " + this.nombre; // this no es alumno
  }
};

console.log(alumno.saludar());       // Hola Ana
console.log(alumno.saludarFlecha()); // Hola undefined
```

### 2.2 Parámetros y valor de retorno

```js
function saludar(nombre = "invitado", ...otros) {
  return "Hola " + nombre + " y " + otros.length + " más";
}

saludar();                 // "Hola invitado y 0 más"
saludar("Ana");            // "Hola Ana y 0 más"
saludar("Ana", "Luis", "Marta"); // "Hola Ana y 2 más"
```

- Un parámetro con valor por defecto se usa si llega `undefined`, no si llega `null` o `0`.
- `...otros` recoge el resto de argumentos en un array. Se llama parámetro rest y va siempre al final.
- Si una función no tiene `return`, devuelve `undefined`.
- `return` corta la función en ese punto. Lo que haya debajo no se ejecuta.

```js
function esMayorDeEdad(edad) {
  if (edad >= 18) {
    return true;
  }
  return false;
}
```

Ese `if` se puede simplificar a `return edad >= 18;`, pero cuando la lógica tiene varios casos es más legible dejarlo separado.

### 2.3 Ámbito y cierre (closure)

Una función puede leer las variables del sitio donde se declara, aunque se ejecute más tarde:

```js
function crearContador() {
  let cuenta = 0;

  return function () {
    cuenta++;
    return cuenta;
  };
}

const siguiente = crearContador();
console.log(siguiente()); // 1
console.log(siguiente()); // 2

const otroContador = crearContador();
console.log(otroContador()); // 1
```

Cada llamada a `crearContador` crea una caja nueva con su propia `cuenta`. Eso es un closure: la función interior conserva el acceso a la variable aunque la función exterior ya haya terminado. Se usa para estado privado, contadores y callbacks que recuerdan datos.

### 2.4 Funciones que reciben funciones

Una función puede recibir otra función como parámetro. Es lo que se llama callback:

```js
function procesar(nombre, accion) {
  accion(nombre);
}

procesar("Ana", function (nombre) {
  console.log("Hola " + nombre);
});
// Hola Ana
```

Los métodos de array (`forEach`, `map`, `filter`) y `addEventListener` funcionan así. Pasar una función no la ejecuta: se la entregas para que otro la llame cuando toque.

```js
const boton = document.getElementById("guardar");

boton.addEventListener("click", function () {
  console.log("Has pulsado");
});
```

La función del `addEventListener` no se ejecuta en esa línea. Se guarda y el navegador la llama cuando ocurre el clic.

### 2.5 Recursión

Una función recursiva se llama a sí misma y necesita un caso base que la pare:

```js
function factorial(n) {
  if (n < 0) {
    return null;
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
```

Sin el caso base, la función se llama para siempre y el motor lanza `RangeError: Maximum call stack size exceeded`. La recursión sirve para árboles, menús y problemas que se dividen en versiones más pequeñas. Para una cuenta sencilla, un bucle gasta menos memoria.

### 2.6 Cómo comentar una función

En las entregas de DWEC se pide comentar cada función con lo que recibe y lo que devuelve. El formato que se usa en el módulo es tres líneas `//` encima:

```js
// calcularTotal(precio, cantidad)
// Multiplica el precio por la cantidad y le suma el IVA.
// Devuelve el total con dos decimales.
function calcularTotal(precio, cantidad) {
  const base = precio * cantidad;
  return Number((base * 1.21).toFixed(2));
}
```

No hace falta contar lo obvio. Se explica el porqué: por qué se redondea, por qué se comprueba un límite, por qué se copia un array antes de ordenarlo.

## 3. Arrays y objetos

### 3.1 Arrays

```js
const nombres = ["Ana", "Luis", "Marta"];

nombres[0]        // "Ana"
nombres.length    // 3
nombres.at(-1)    // "Marta" (el último)
```

Los métodos que más se usan:

| Método | Qué hace | ¿Modifica el array? |
|---|---|---|
| `push(x)` | Añade al final | Sí |
| `pop()` | Quita el último | Sí |
| `unshift(x)` | Añade al principio | Sí |
| `shift()` | Quita el primero | Sí |
| `slice(inicio, fin)` | Copia una parte | No |
| `splice(inicio, cuantos)` | Quita o inserta | Sí |
| `join(separador)` | Convierte a cadena | No |
| `indexOf(x)` | Busca y devuelve índice o `-1` | No |
| `includes(x)` | Comprueba si está | No |
| `find(funcion)` | Devuelve el primer elemento que cumple | No |
| `findIndex(funcion)` | Devuelve su índice | No |
| `sort(funcion)` | Ordena | Sí |
| `reverse()` | Invierte | Sí |

```js
const letras = ["a", "b", "c", "d"];

letras.slice(1, 3); // ["b", "c"], el fin no se incluye
console.log(letras); // ["a", "b", "c", "d"]

letras.splice(1, 2); // ["b", "c"]
console.log(letras); // ["a", "d"]
```

`sort()` sin comparador ordena como texto, y por eso los números salen mal:

```js
[10, 9, 1].sort(); // [1, 10, 9]
[10, 9, 1].sort(function (a, b) {
  return a - b;
}); // [1, 9, 10]
```

El comparador devuelve negativo si `a` va antes, positivo si va después y cero si da igual. Para texto se usa `localeCompare`:

```js
["Óscar", "ana", "Luis"].sort(function (a, b) {
  return a.localeCompare(b, "es");
});
```

### 3.2 Recorrer y transformar

El bucle clásico sirve para todo, pero los métodos de array dicen mejor qué se quiere hacer:

```js
const notas = [7, 4, 9, 10, 5];

// Con for
const aprobados = [];
for (const nota of notas) {
  if (nota >= 5) {
    aprobados.push(nota);
  }
}

// Con filter
const aprobadosConFilter = notas.filter(function (nota) {
  return nota >= 5;
});
```

```js
// Con for
const dobles = [];
for (const nota of notas) {
  dobles.push(nota * 2);
}

// Con map
const doblesConMap = notas.map(function (nota) {
  return nota * 2;
});
```

```js
// Con for
let suma = 0;
for (const nota of notas) {
  suma += nota;
}

// Con reduce
const sumaConReduce = notas.reduce(function (acumulado, nota) {
  return acumulado + nota;
}, 0);
```

`map`, `filter` y `reduce` devuelven un valor nuevo y no modifican el array original. `forEach` solo recorre y devuelve `undefined`:

```js
notas.forEach(function (nota) {
  console.log(nota);
});
```

`some` y `every` responden a preguntas de sí o no:

```js
notas.some(function (nota) { return nota === 10; }); // true
notas.every(function (nota) { return nota >= 5; });  // false
```

### 3.3 Objetos

```js
const alumno = {
  nombre: "Ana",
  nota: 8,
  aprobado: true,
  saludar: function () {
    return "Hola " + this.nombre;
  }
};

alumno.nombre       // "Ana"
alumno["nombre"]    // "Ana", útil cuando la clave está en una variable
alumno.nota = 9;
alumno.curso = "2º DAW";
delete alumno.aprobado;
```

`Object.keys`, `Object.values` y `Object.entries` convierten el objeto en algo recorrible:

```js
Object.keys(alumno);    // ["nombre", "nota", "saludar", "curso"]
Object.values(alumno);  // ["Ana", 9, function, "2º DAW"]
Object.entries(alumno); // [["nombre", "Ana"], ["nota", 9], ...]
```

```js
for (const [clave, valor] of Object.entries(alumno)) {
  console.log(clave + ": " + valor);
}
```

La desestructuración evita repetir el nombre del objeto:

```js
const { nombre, nota } = alumno;
console.log(nombre, nota); // Ana 9

const { nombre: nombreAlumno, curso = "Sin curso" } = alumno;
console.log(nombreAlumno, curso); // Ana 2º DAW
```

También se puede desestructurar un array por posición:

```js
const [primero, segundo] = ["a", "b"];
console.log(primero); // a
```

### 3.4 JSON y copias

JSON es un formato de texto, no un objeto. Se usa para guardar datos en `localStorage` o para enviarlos por red:

```js
const alumno = { nombre: "Ana", nota: 8 };

const texto = JSON.stringify(alumno);
console.log(texto); // {"nombre":"Ana","nota":8}

const recuperado = JSON.parse(texto);
console.log(recuperado.nombre); // Ana
```

`JSON.stringify` pierde lo que no se puede representar: funciones, `undefined` y referencias circulares. Las fechas se convierten en cadenas y al recuperarlas ya no son objetos `Date`.

Para copiar un objeto o un array se usa el operador spread:

```js
const original = { nombre: "Ana", nota: 8 };
const copia = { ...original };

const numeros = [1, 2, 3];
const copiaNumeros = [...numeros];
```

La copia es superficial. Si una propiedad es otro objeto, las dos copias apuntan al mismo:

```js
const original = {
  nombre: "Ana",
  direccion: { ciudad: "Sevilla" }
};

const copia = { ...original };
copia.direccion.ciudad = "Madrid";

console.log(original.direccion.ciudad); // Madrid
```

Para una copia profunda de datos sencillos se puede usar `structuredClone(original)`, disponible en navegadores modernos y en Node reciente. Para datos que vienen de JSON, `JSON.parse(JSON.stringify(original))` también funciona, pero pierde fechas, funciones y `undefined`.

## 4. El DOM

### 4.1 Qué es el DOM

El DOM es la representación en memoria del HTML. Cuando el navegador lee el documento, crea un árbol de nodos: el documento, el `<html>`, el `<head>`, el `<body>` y todo lo que hay dentro. JavaScript no modifica el archivo `.html`; modifica ese árbol. El archivo del disco se queda como está.

```text
document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1
        └── p
```

Cada etiqueta es un nodo de tipo elemento. El texto de dentro es un nodo de texto. Los atributos no son nodos hijos, se consultan aparte. También hay nodos de comentario y el nodo `document`, que es la raíz.

El DOM no es JavaScript. Es una interfaz que el navegador pone a disposición del lenguaje. Por eso en Node no existe `document`: no hay documento que representar.

### 4.2 Seleccionar elementos

```js
const titulo = document.getElementById("titulo");
const primeraTarjeta = document.querySelector(".tarjeta");
const todasLasTarjetas = document.querySelectorAll(".tarjeta");
const botones = document.getElementsByClassName("boton");
```

| Método | Devuelve | Si no encuentra nada |
|---|---|---|
| `getElementById("id")` | Un elemento | `null` |
| `querySelector("css")` | El primer elemento que coincide | `null` |
| `querySelectorAll("css")` | Una `NodeList` con todos | Lista vacía |
| `getElementsByClassName("clase")` | Una `HTMLCollection` viva | Colección vacía |
| `getElementsByTagName("p")` | Una `HTMLCollection` viva | Colección vacía |

`querySelector` acepta cualquier selector CSS: `#id`, `.clase`, `ul li`, `input[type="email"]`, `article:first-child`. Es el más cómodo y el que conviene usar por defecto.

Diferencias que se preguntan:

- `querySelectorAll` devuelve una lista estática: si después se añade un elemento, la lista no cambia.
- `getElementsByClassName` devuelve una colección viva: si se añade un elemento con esa clase, aparece sola.
- La `NodeList` de `querySelectorAll` tiene `forEach`; la `HTMLCollection` de `getElementsByClassName` no. Para recorrerla hay que usar un `for` clásico o `Array.from`.

```js
const tarjetas = document.querySelectorAll(".tarjeta");

tarjetas.forEach(function (tarjeta) {
  console.log(tarjeta.textContent);
});

const botones = document.getElementsByClassName("boton");
for (let i = 0; i < botones.length; i++) {
  console.log(botones[i].textContent);
}
```

Si el elemento no existe, `getElementById` y `querySelector` devuelven `null`. La línea siguiente que intente usar ese `null` lanza `TypeError: Cannot read properties of null`. Siempre se comprueba:

```js
const caja = document.getElementById("caja");
if (caja !== null) {
  caja.textContent = "Hola";
}
```

### 4.3 Leer y cambiar contenido

```js
const parrafo = document.querySelector("#aviso");

parrafo.textContent; // el texto que hay dentro, sin etiquetas
parrafo.textContent = "Nuevo aviso";
```

`textContent` lee y escribe texto plano. Las etiquetas que haya dentro se muestran como texto, no se interpretan. Es la opción segura cuando el contenido viene del usuario.

`innerHTML` lee y escribe marcado HTML. Sirve para crear estructuras rápido, pero abre la puerta al XSS:

```js
const comentario = '<img src="x" onerror="alert(1)">';

caja.textContent = comentario; // se ve el texto tal cual
caja.innerHTML = comentario;   // crea la imagen y ejecuta el onerror
```

La regla es sencilla: si el dato viene de un formulario, de `localStorage` o de otra persona, se usa `textContent`. `innerHTML` solo con marcado que controla el programador.

`innerText` también lee texto visible, pero tiene en cuenta el CSS y obliga al navegador a recalcular el diseño. Para leer o escribir texto, `textContent` es más rápido y más predecible.

### 4.4 Atributos, clases y estilos

```js
const enlace = document.querySelector("a");

enlace.getAttribute("href");        // valor del atributo
enlace.setAttribute("href", "/otra");
enlace.hasAttribute("target");      // true o false
enlace.removeAttribute("target");

enlace.href = "/otra";              // propiedad, no atributo
```

Para los atributos normales se puede usar la propiedad directa: `href`, `src`, `value`, `checked`, `disabled`, `id`, `title`. Para atributos con guion o personalizados se usa `getAttribute` y `setAttribute`.

Los atributos `data-*` se leen con `dataset`:

```html
<div id="producto" data-precio-final="19.95" data-stock="3"></div>
```

```js
const producto = document.getElementById("producto");

console.log(producto.dataset.precioFinal); // "19.95"
console.log(producto.dataset.stock);       // "3"
producto.dataset.stock = "2";
```

El guion desaparece y la letra siguiente pasa a mayúscula: `data-precio-final` se convierte en `dataset.precioFinal`. Los valores siempre son cadenas; si se necesitan números, hay que convertirlos.

Las clases se manejan con `classList`:

```js
const panel = document.querySelector(".panel");

panel.classList.add("activo");
panel.classList.remove("oculto");
panel.classList.toggle("activo");          // quita si está, pone si no
panel.classList.toggle("activo", true);    // pone sí o sí
panel.classList.contains("activo");        // true o false
panel.classList.replace("viejo", "nuevo");
```

No se usa `panel.className = "activo"` para añadir una clase, porque borra todas las demás. `className` solo sirve si de verdad se quiere sustituir la lista completa.

Los estilos en línea se cambian así:

```js
panel.style.backgroundColor = "red";
panel.style.fontSize = "20px";
panel.style.setProperty("--color-principal", "#0d6efd");
```

En JavaScript los nombres de propiedad van en `camelCase`: `background-color` se escribe `backgroundColor`. Para cambiar el aspecto de forma seria se añade o quita una clase y el CSS decide; el estilo en línea se queda para un caso puntual.

### 4.5 Crear, insertar y borrar

```js
const lista = document.getElementById("lista");

const elemento = document.createElement("li");
elemento.textContent = "Nuevo elemento";
lista.append(elemento);
```

| Método | Qué hace |
|---|---|
| `append(nodo, "texto")` | Añade al final; acepta varios nodos y cadenas |
| `prepend(nodo)` | Añade al principio |
| `appendChild(nodo)` | Añade al final; solo acepta nodos |
| `before(nodo)` | Inserta antes del elemento |
| `after(nodo)` | Inserta después |
| `replaceWith(nodo)` | Sustituye el elemento |
| `remove()` | Quita el elemento del DOM |
| `replaceChildren(...)` | Vacía y pone los hijos indicados |

`append` es más flexible que `appendChild` porque acepta varios argumentos y cadenas. `appendChild` devuelve el nodo insertado; `append` devuelve `undefined`.

Para construir una lista grande, se usa un `DocumentFragment` y se inserta de una vez:

```js
const lista = document.getElementById("lista");
const fragmento = document.createDocumentFragment();

for (const nombre of ["Ana", "Luis", "Marta"]) {
  const elemento = document.createElement("li");
  elemento.textContent = nombre;
  fragmento.append(elemento);
}

lista.replaceChildren(fragmento);
```

El fragmento es un contenedor temporal que no está en la página. Al insertarlo, sus hijos pasan al DOM en una sola operación. Es más rápido que añadir uno a uno y provoca menos repintados.

### 4.6 Recorrer el árbol

```js
const elemento = document.querySelector("#objetivo");

elemento.parentElement;        // el padre
elemento.children;             // solo elementos hijos
elemento.firstElementChild;    // primer hijo elemento
elemento.lastElementChild;     // último hijo elemento
elemento.nextElementSibling;   // siguiente hermano elemento
elemento.previousElementSibling; // anterior
```

`children` no incluye nodos de texto, solo etiquetas. `childNodes` incluye también textos y comentarios, y casi nunca es lo que se busca.

`closest` sube por el árbol hasta encontrar un ancestro que coincida:

```js
const enlace = document.querySelector("a");

enlace.closest("li");       // el <li> que lo contiene, o null
enlace.closest(".menu");    // el ancestro con esa clase, o null
enlace.matches(".activo");  // true si el propio elemento cumple el selector
```

`closest` es la base de la delegación de eventos, que se explica en el apartado 6.

### 4.7 Ejemplo: tabla desde un array de objetos

```js
const alumnos = [
  { nombre: "Ana", nota: 8 },
  { nombre: "Luis", nota: 5 },
  { nombre: "Marta", nota: 9 }
];

// crearTabla(alumnos)
// Construye una tabla con una fila por alumno y la devuelve como elemento.
// No la inserta en la página: eso lo decide quien la llama.
function crearTabla(alumnos) {
  const tabla = document.createElement("table");
  const cabecera = document.createElement("thead");
  const filaCabecera = document.createElement("tr");

  for (const titulo of ["Nombre", "Nota"]) {
    const celda = document.createElement("th");
    celda.textContent = titulo;
    filaCabecera.append(celda);
  }

  cabecera.append(filaCabecera);
  tabla.append(cabecera);

  const cuerpo = document.createElement("tbody");

  for (const alumno of alumnos) {
    const fila = document.createElement("tr");

    const celdaNombre = document.createElement("td");
    celdaNombre.textContent = alumno.nombre;

    const celdaNota = document.createElement("td");
    celdaNota.textContent = alumno.nota;

    fila.append(celdaNombre, celdaNota);
    cuerpo.append(fila);
  }

  tabla.append(cuerpo);
  return tabla;
}

document.getElementById("contenedor").replaceChildren(crearTabla(alumnos));
```

La función no toca la página hasta el final. Eso la hace reutilizable y fácil de probar: se le pasa un array y devuelve un nodo. La inserción se hace en una sola línea.

### 4.8 Rendimiento y seguridad

- Cambiar el DOM es caro. Cada cambio puede provocar un `reflow` (recalcular posiciones) y un `repaint` (volver a pintar). Si hay que hacer muchos cambios, se agrupan.
- `DocumentFragment` y `replaceChildren` reducen las operaciones.
- `innerHTML` con datos del usuario es XSS. `textContent` no interpreta etiquetas.
- Leer `offsetWidth` o `getBoundingClientRect()` dentro de un bucle fuerza al navegador a calcular el diseño una y otra vez. Se lee una vez fuera del bucle.
- No se guardan referencias a nodos que se van a borrar y recrear; es más limpio volver a seleccionar o reconstruir.
- Un `id` debe ser único en toda la página. Si se repite, `getElementById` devuelve el primero y el resto se vuelve impredecible.

## 5. Ventanas, pestañas e iframes

### 5.1 El objeto window

`window` es el objeto global del navegador. Todo lo que se declara con `var` en el ámbito global acaba como propiedad suya; lo que se declara con `let` o `const`, no. `window` contiene el DOM (`window.document`), el almacenamiento (`window.localStorage`) y las funciones del navegador (`alert`, `setTimeout`, `open`).

```js
console.log(window.innerWidth);   // ancho de la ventana
console.log(window.innerHeight);  // alto de la ventana
console.log(window.outerWidth);   // ancho total, con bordes y barras
console.log(window.outerHeight);
console.log(window.screenX);      // posición de la ventana en la pantalla
console.log(window.screenY);
console.log(window.scrollY);      // píxeles desplazados en vertical
console.log(window.devicePixelRatio);
```

`moveTo()` y `resizeTo()` mueven o cambian el tamaño de una ventana abierta por script. El navegador no deja cambiar el tamaño de una pestaña normal.

`document.documentElement.clientWidth` da el ancho útil sin la barra de desplazamiento. `window.innerWidth` incluye la barra en algunos navegadores. Para decisiones de diseño se suele usar `matchMedia`.

```js
const movil = window.matchMedia("(max-width: 600px)");

if (movil.matches) {
  console.log("Estás en pantalla pequeña");
}

movil.addEventListener("change", function (evento) {
  console.log("¿Ahora es móvil?", evento.matches);
});
```

Para desplazar la página:

```js
window.scrollTo({ top: 0, behavior: "smooth" });
window.scrollTo(0, 500);
```

### 5.2 location: la dirección actual

`window.location` describe la URL y permite navegar.

```js
console.log(location.href);     // URL completa
console.log(location.protocol); // "https:"
console.log(location.host);     // "ejemplo.com:8080"
console.log(location.hostname); // "ejemplo.com"
console.log(location.port);     // "8080"
console.log(location.pathname); // "/cursos/daw"
console.log(location.search);   // "?pagina=2"
console.log(location.hash);     // "#temario"
console.log(location.origin);   // "https://ejemplo.com:8080"
```

Para navegar:

```js
location.href = "https://ejemplo.com"; // añade una entrada al historial
location.assign("https://ejemplo.com"); // igual que href
location.replace("https://ejemplo.com"); // sustituye la entrada actual
location.reload(); // recarga
```

`assign` y `replace` se diferencian en el botón Atrás: `assign` deja la página anterior en el historial; `replace` la borra.

`URLSearchParams` lee y escribe los parámetros de la query:

```js
const parametros = new URLSearchParams(location.search);

console.log(parametros.get("buscar")); // "ana" o null
console.log(parametros.has("pagina")); // true o false

parametros.set("pagina", "2");
console.log(parametros.toString()); // "buscar=ana&pagina=2"
```

### 5.3 history: el historial del navegador

```js
history.length;  // entradas en el historial
history.back();  // como pulsar Atrás
history.forward(); // como pulsar Adelante
history.go(-2);  // dos atrás
```

En una SPA se usa `pushState` para cambiar la URL sin recargar:

```js
history.pushState({ pagina: "contacto" }, "", "/contacto");
history.replaceState({ pagina: "inicio" }, "", "/inicio");
```

El primer argumento es un objeto con el estado; el segundo se ignora por compatibilidad; el tercero es la nueva URL. `pushState` no recarga la página ni carga el HTML de esa URL. Si el usuario recarga, el servidor tiene que devolver el `index.html` de la SPA; si no, aparece un 404.

El evento `popstate` se dispara al usar Atrás o Adelante:

```js
window.addEventListener("popstate", function (evento) {
  console.log("Estado recuperado:", evento.state);
});
```

Para cambios solo de hash también existe `hashchange`:

```js
window.addEventListener("hashchange", function () {
  console.log("Nuevo hash:", location.hash);
});
```

### 5.4 navigator y screen

```js
navigator.language;   // "es-ES"
navigator.onLine;     // true o false, poco fiable
navigator.userAgent;  // cadena del navegador, no sirve para detectar funciones
screen.width;         // ancho de la pantalla
screen.height;
```

`navigator.onLine` solo dice si hay una interfaz de red conectada, no si hay internet de verdad. Para saber si una función existe, se comprueba la función, no el navegador:

```js
if ("serviceWorker" in navigator) {
  // el navegador soporta service workers
}
```

### 5.5 Diálogos del navegador

```js
alert("Operación terminada");
```

`alert` solo muestra un mensaje y bloquea la página hasta que se acepta. `confirm` devuelve un booleano:

```js
const borrar = confirm("¿Seguro que quieres borrar el registro?");

if (borrar) {
  console.log("Borrado");
}
```

`prompt` devuelve una cadena o `null` si se cancela:

```js
const nombre = prompt("¿Cómo te llamas?");

if (nombre !== null) {
  console.log("Hola " + nombre.trim());
}
```

Los tres son síncronos y bloqueantes: mientras están abiertos, la página no atiende clics, ni teclado, ni temporizadores. Sirven para probar, no para una interfaz seria.

### 5.6 El elemento dialog

`<dialog>` es la ventana modal del HTML moderno. No bloquea el hilo de JavaScript como `alert`, pero sí impide interactuar con el resto de la página.

```html
<dialog id="confirmacion">
  <p>¿Seguro que quieres borrar el registro?</p>
  <form method="dialog">
    <button value="cancelar">Cancelar</button>
    <button value="aceptar">Aceptar</button>
  </form>
</dialog>
```

```js
const dialogo = document.getElementById("confirmacion");

dialogo.showModal(); // abre en modal
// dialogo.show();   // abre sin bloquear el resto

dialogo.addEventListener("close", function () {
  console.log("El usuario eligió:", dialogo.returnValue);
});

dialogo.close("cancelar"); // cierra desde código
```

- `showModal()` añade el fondo oscuro (`::backdrop`) y atrapa el foco.
- `show()` abre el diálogo sin modalidad.
- `close(valor)` cierra y guarda `returnValue`.
- La tecla Escape dispara `cancel` y cierra; se puede prevenir con `evento.preventDefault()`.
- `dialogo.open` dice si está abierto.
- Un `<form method="dialog">` cierra el diálogo con el `value` del botón pulsado.

### 5.7 Abrir ventanas y pestañas con window.open

```js
const ventana = window.open(
  "aviso.html",
  "aviso",
  "width=420,height=320,left=200,top=120,resizable=yes"
);

if (ventana === null) {
  console.warn("El navegador ha bloqueado la ventana");
}
```

- El primer argumento es la URL. Si se pasa `""`, se abre una página en blanco.
- El segundo es el nombre de la ventana. Si se repite, se reutiliza esa ventana en vez de abrir otra.
- El tercero son las características de la ventana. Sin ellas se abre una pestaña normal.
- `window.open` devuelve una referencia a la ventana o `null` si el bloqueador de emergentes la ha impedido.
- Solo se puede abrir sin bloqueo desde una acción del usuario, como un clic. Si se llama al cargar la página, el navegador la bloquea.
- `ventana.close()` cierra una ventana abierta por script. El navegador no deja cerrar una pestaña que el usuario abrió a mano.
- `ventana.closed` indica si ya se cerró.

Desde la ventana nueva, `window.opener` apunta a la que la abrió. Esa referencia es peligrosa si la página no es de confianza: la nueva ventana podría cambiar la original. Para evitarlo se añade `noopener`:

```js
const ventana = window.open("https://ejemplo.com", "_blank", "noopener");
```

Con `noopener`, `window.open` puede devolver `null`, porque ya no hay relación entre las dos ventanas.

En un enlace normal:

```html
<a href="https://ejemplo.com" target="_blank" rel="noopener noreferrer">Abrir</a>
```

`noopener` evita que la página destino acceda a `window.opener`; `noreferrer` además oculta de dónde viene la visita.

Los valores de `target` son:

| Valor | Dónde abre |
|---|---|
| `_self` | La misma pestaña |
| `_blank` | Una pestaña o ventana nueva |
| `_parent` | El marco padre, si hay iframe |
| `_top` | La ventana superior, saltándose todos los marcos |
| Un nombre | La ventana o pestaña con ese nombre |

### 5.8 iframes: una página dentro de otra

Un `<iframe>` inserta un documento HTML completo dentro de otro. Tiene su propio DOM, su propio JavaScript y su propia URL.

```html
<iframe
  src="https://ejemplo.com/mapa"
  title="Mapa de la oficina"
  width="600"
  height="400"
  loading="lazy"
  referrerpolicy="no-referrer"
></iframe>
```

Atributos que conviene conocer:

| Atributo | Para qué sirve |
|---|---|
| `src` | URL del documento que se carga |
| `srcdoc` | HTML escrito directamente, sin archivo externo |
| `name` | Nombre del marco, para abrir enlaces con `target="nombre"` |
| `title` | Nombre accesible; obligatorio para lectores de pantalla |
| `width`, `height` | Tamaño |
| `loading="lazy"` | No lo carga hasta que se acerca a la vista |
| `sandbox` | Restringe lo que puede hacer el contenido |
| `allow` | Permisos concretos, como `fullscreen` o `clipboard-write` |
| `allowfullscreen` | Permite poner el contenido a pantalla completa |
| `referrerpolicy` | Qué información de origen se envía |

Un iframe con `srcdoc`:

```html
<iframe title="Ejemplo incrustado" srcdoc="<p>Hola desde el iframe</p>"></iframe>
```

El HTML de `srcdoc` va entre comillas dobles, así que dentro se usan comillas simples o se escapan.

También se puede crear desde JavaScript:

```js
const marco = document.createElement("iframe");
marco.src = "https://ejemplo.com/widget";
marco.title = "Widget externo";
marco.loading = "lazy";
marco.setAttribute("sandbox", "allow-scripts allow-forms");

document.getElementById("contenedor").append(marco);
```

### 5.9 Acceder al contenido de un iframe

Si el iframe es del mismo origen, la página padre puede leer y modificar su DOM:

```js
const marco = document.getElementById("marco");

marco.addEventListener("load", function () {
  const documento = marco.contentDocument;
  documento.body.textContent = "Cambiado desde la página padre";
});
```

- `marco.contentWindow` es el `window` del iframe.
- `marco.contentDocument` es su `document`.
- Hay que esperar al evento `load`; antes, el documento puede estar a medio cargar.
- Si el iframe es de otro dominio, `contentDocument` es `null` y cualquier intento de acceso lanza `SecurityError`. Es la política de mismo origen, la misma que impide que una web lea el contenido de otra pestaña.

La política de mismo origen compara protocolo, dominio y puerto. `https://ejemplo.com` y `https://www.ejemplo.com` son orígenes distintos. `http://localhost:8000` y `http://127.0.0.1:8000` también.

### 5.10 sandbox: meter contenido ajeno sin dejarle hacer de todo

```html
<iframe
  src="https://ejemplo.com/widget"
  title="Widget externo"
  sandbox="allow-scripts allow-forms"
></iframe>
```

Con `sandbox` vacío, el contenido no puede ejecutar scripts, ni enviar formularios, ni abrir ventanas, ni usar el mismo origen. Cada permiso se añade a mano:

| Valor | Permite |
|---|---|
| `allow-scripts` | Ejecutar JavaScript |
| `allow-forms` | Enviar formularios |
| `allow-popups` | Abrir ventanas |
| `allow-modals` | Usar `alert`, `confirm` y `prompt` |
| `allow-same-origin` | Conservar su origen |
| `allow-downloads` | Descargar archivos |

Cuidado con `allow-scripts allow-same-origin` a la vez: si el contenido es del mismo origen que la página, puede quitarse el sandbox él mismo. Para contenido de terceros no se combinan esos dos permisos.

### 5.11 postMessage: hablar entre ventanas y iframes

Cuando las páginas son de orígenes distintos, no se puede leer su DOM, pero sí se pueden enviar mensajes. `postMessage` funciona entre iframe y padre, entre ventana y ventana, y entre pestañas. En el ejemplo, la página padre está en `https://midominio.com` y el iframe en `https://ejemplo.com`.

Desde la página padre:

```js
const marco = document.getElementById("marco");

marco.addEventListener("load", function () {
  marco.contentWindow.postMessage(
    { tipo: "saludo", texto: "Hola desde el padre" },
    "https://ejemplo.com"
  );
});
```

Desde el iframe:

```js
window.addEventListener("message", function (evento) {
  if (evento.origin !== "https://midominio.com") {
    return; // no es de quien dice ser
  }

  console.log("Mensaje recibido:", evento.data);

  evento.source.postMessage("Recibido", evento.origin);
});
```

- El segundo argumento de `postMessage` es el origen destino. Nunca se pone `"*"` si el mensaje lleva algo privado.
- `evento.origin` es el origen real de quien envía. Se comprueba siempre; sin esa comprobación, cualquier página podría mandar mensajes.
- `evento.data` es el mensaje. Puede ser un objeto, un array, una cadena o un número.
- `evento.source` es la ventana que envió el mensaje; sirve para responder.
- Los datos se copian con el algoritmo de clonado estructurado. Las funciones no se pueden enviar.

El mismo patrón sirve para una ventana abierta con `window.open`: la nueva ventana escucha `message` y responde con `evento.source.postMessage(...)`.

### 5.12 parent, top y frames

Dentro de un iframe:

```js
window.self;         // esta ventana
window.parent;       // la ventana que contiene el iframe
window.top;          // la ventana superior, si hay iframes anidados
window.frameElement; // el <iframe> que la contiene, si es del mismo origen
window.frames;       // colección de marcos hijos
```

Si el iframe y el padre son del mismo origen, `window.parent.document` funciona. Si no, solo se puede usar `postMessage`.

No conviene construir una página entera con iframes. Cada iframe carga un documento completo, con su CSS y su JavaScript, y complica el historial, el foco y la accesibilidad. Se usa para contenido incrustado de terceros (mapas, vídeos, formularios externos) o para aislar una parte no confiable.

### 5.13 Seguridad y errores típicos

- **Clickjacking.** Una web mete tu página en un iframe transparente y engaña al usuario para que pulse botones. Se evita desde el servidor con `X-Frame-Options: DENY` o `Content-Security-Policy: frame-ancestors 'self'`. Eso no se configura desde JavaScript; se configura en las cabeceras HTTP.
- **`target="_blank"` sin `rel="noopener"`.** La página nueva puede manipular la original mediante `window.opener`.
- **Acceder a un iframe de otro dominio.** Lanza `SecurityError`. No se rodea con `try/catch` para "arreglarlo"; se usa `postMessage`.
- **Abrir ventanas al cargar.** El bloqueador las impide. Se abren desde un clic.
- **Usar `window.open` para todo.** Para un aviso pequeño, `<dialog>` es más accesible y no lo bloquea el navegador.
- **Olvidar el `title` del iframe.** Un lector de pantalla necesita saber qué contiene.
- **Iframe sin `loading="lazy"`.** Si hay varios incrustados, la página carga mucho más lento.

## 6. Eventos

### 6.1 Qué es un evento

Un evento es un aviso que emite el navegador cuando ocurre algo: un clic, una tecla, el envío de un formulario, la carga de una imagen o el paso de un temporizador. JavaScript no comprueba constantemente si ha pasado algo; se suscribe a esos avisos y responde cuando llegan. Eso es la programación orientada a eventos.

Un listener o escuchador es una función que se registra para un tipo de evento y un elemento. Cuando el evento ocurre, el navegador llama a esa función y le pasa un objeto con la información.

### 6.2 Tres formas de escuchar un evento

```html
<!-- 1. En el HTML. Funciona, pero mezcla estructura y lógica. No se usa. -->
<button onclick="alert('Hola')">Pulsar</button>
```

```js
const boton = document.querySelector("button");

// 2. Propiedad del elemento. Solo admite un listener por evento.
boton.onclick = function () {
  console.log("Hola");
};

// 3. addEventListener. Admite varios y opciones. Es el bueno.
boton.addEventListener("click", function () {
  console.log("Hola");
});
```

`addEventListener` no sobrescribe lo que había. Si se registran dos funciones para el mismo evento, se ejecutan las dos en orden. Con `onclick =` la segunda sustituye a la primera.

```js
boton.addEventListener("click", function () {
  console.log("Primero");
});

boton.addEventListener("click", function () {
  console.log("Segundo");
});
// Primero
// Segundo
```

### 6.3 Opciones y cómo quitar un listener

```js
function alPulsar() {
  console.log("Pulsado");
}

boton.addEventListener("click", alPulsar);
boton.removeEventListener("click", alPulsar);
```

Para quitar un listener hace falta la misma referencia a la función. No vale una función anónima nueva, porque no es la misma:

```js
boton.addEventListener("click", function () {
  console.log("No se puede quitar así");
});

// Esto no quita nada: la función es otra distinta
boton.removeEventListener("click", function () {
  console.log("No se puede quitar así");
});
```

El tercer argumento admite un objeto de opciones:

```js
boton.addEventListener("click", alPulsar, { once: true });
boton.addEventListener("scroll", alScroll, { passive: true });
boton.addEventListener("click", alPulsar, { capture: true });
```

| Opción | Qué hace |
|---|---|
| `once: true` | Quita el listener después de la primera vez |
| `passive: true` | Promete que no se va a llamar a `preventDefault`; mejora el scroll |
| `capture: true` | Escucha en la fase de captura, de fuera hacia dentro |
| `signal` | Permite cancelar el listener con un `AbortController` |

`once` es útil para un aviso que solo debe salir una vez. `passive` se usa en `scroll`, `wheel` y `touchmove` para que el navegador no espere a JavaScript antes de mover la página.

### 6.4 El objeto event

```js
boton.addEventListener("click", function (evento) {
  console.log(evento.type);          // "click"
  console.log(evento.target);        // el elemento que originó el evento
  console.log(evento.currentTarget); // el elemento que tiene el listener
  console.log(evento.timeStamp);     // milisegundos desde que se cargó la página
});
```

- `target` es el elemento concreto que recibió la acción. Si se pulsa un `<span>` dentro de un `<button>`, `target` es el `span`.
- `currentTarget` es el elemento donde está registrado el listener. En el ejemplo, el `button`.
- `type` es el nombre del evento.
- `defaultPrevented` dice si ya se ha llamado a `preventDefault`.

```js
evento.preventDefault();      // cancela la acción por defecto
evento.stopPropagation();     // no deja que el evento siga subiendo
evento.stopImmediatePropagation(); // además, no ejecuta más listeners del mismo elemento
```

`preventDefault` no cancela el evento: cancela lo que el navegador haría por defecto. En un enlace impide la navegación; en un formulario impide el envío; en un checkbox impide que cambie; en un `contextmenu` impide el menú contextual.

### 6.5 Propagación: captura y burbuja

Cuando se pulsa un botón dentro de varios contenedores, el evento no se queda solo en el botón. Pasa por tres fases:

```text
Captura: document → html → body → abuelo → padre → hijo
Objetivo: hijo
Burbuja: hijo → padre → abuelo → body → html → document
```

```html
<div id="abuelo">
  <div id="padre">
    <button id="hijo">Pulsar</button>
  </div>
</div>
```

```js
document.getElementById("abuelo").addEventListener("click", function () {
  console.log("abuelo");
});

document.getElementById("padre").addEventListener("click", function () {
  console.log("padre");
});

document.getElementById("hijo").addEventListener("click", function () {
  console.log("hijo");
});
```

Al pulsar el botón, el orden es `hijo`, `padre`, `abuelo`. Si los listeners se registran con `{ capture: true }`, el orden se invierte: `abuelo`, `padre`, `hijo`.

`stopPropagation` corta la cadena. Si se llama en el hijo, el padre y el abuelo ya no se enteran. Se usa con cuidado: puede romper otros componentes que esperaban el evento.

`stopImmediatePropagation` hace lo mismo y además impide que se ejecuten los demás listeners del mismo elemento.

Hay eventos que no burbujean: `focus`, `blur`, `mouseenter`, `mouseleave`, `load` y `scroll`. Para los dos primeros se usan `focusin` y `focusout`, que sí burbujean. Para el resto, se registra el listener directamente en el elemento o se usa `{ capture: true }`.

### 6.6 Delegación de eventos

La delegación consiste en poner un solo listener en un contenedor y averiguar qué hijo originó el evento. Es el patrón que se usa en listas, tablas y menús.

```js
const lista = document.getElementById("lista");

lista.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button[data-id]");

  if (boton === null || !lista.contains(boton)) {
    return;
  }

  console.log("Borrar el elemento", boton.dataset.id);
});
```

Ventajas:

- Un solo listener para toda la lista, aunque tenga cien elementos.
- Funciona con elementos creados después, sin volver a registrar nada.
- Menos memoria y menos código.

`closest` sube desde el elemento pulsado hasta encontrar el botón. La comprobación `lista.contains(boton)` evita que un botón de fuera, pero anidado de alguna forma, se cuele.

Si el elemento que se pulsa puede ser un hijo del botón (un icono, por ejemplo), `closest` lo resuelve. Si se usara `evento.target.dataset.id`, un clic en el icono daría `undefined`.

### 6.7 Catálogo de eventos

| Evento | Cuándo se dispara | Burbujea |
|---|---|---|
| `click` | Clic principal | Sí |
| `dblclick` | Doble clic | Sí |
| `mousedown` / `mouseup` | Botón pulsado o soltado | Sí |
| `mousemove` | Movimiento del ratón | Sí |
| `mouseover` / `mouseout` | Entra o sale, también por hijos | Sí |
| `mouseenter` / `mouseleave` | Entra o sale del elemento, sin hijos | No |
| `keydown` / `keyup` | Tecla pulsada o soltada | Sí |
| `keypress` | Tecla de carácter; obsoleto | Sí |
| `input` | Cambia el valor de un campo | Sí |
| `change` | Se confirma el cambio | Sí |
| `submit` | Se envía un formulario | Sí |
| `reset` | Se reinicia un formulario | Sí |
| `focus` / `blur` | Un elemento gana o pierde el foco | No |
| `focusin` / `focusout` | Igual, pero burbujean | Sí |
| `load` | Termina de cargar un recurso | No |
| `DOMContentLoaded` | El HTML está parseado | No |
| `scroll` | Se desplaza un elemento o la página | No |
| `resize` | Cambia el tamaño de la ventana | No |
| `contextmenu` | Clic derecho | Sí |
| `wheel` | Rueda del ratón | Sí |
| `animationend` | Termina una animación CSS | Sí |
| `transitionend` | Termina una transición CSS | Sí |

### 6.8 Ratón

```js
const zona = document.getElementById("zona");

zona.addEventListener("click", function (evento) {
  console.log("Botón:", evento.button); // 0 principal, 1 medio, 2 secundario
  console.log("Ventana:", evento.clientX, evento.clientY);
  console.log("Documento:", evento.pageX, evento.pageY);
});
```

- `clientX` y `clientY` son relativos a la ventana visible.
- `pageX` y `pageY` son relativos al documento completo, contando el scroll.
- `offsetX` y `offsetY` son relativos al elemento.
- `button` solo tiene sentido en eventos de ratón; `buttons` indica qué botones están pulsados a la vez.

`mousemove` se dispara muchas veces por segundo. Si hay que hacer cálculos, se limita con `requestAnimationFrame`:

```js
let pendiente = false;

zona.addEventListener("mousemove", function (evento) {
  if (pendiente) {
    return;
  }

  pendiente = true;
  requestAnimationFrame(function () {
    console.log(evento.clientX, evento.clientY);
    pendiente = false;
  });
});
```

Para el menú contextual propio:

```js
zona.addEventListener("contextmenu", function (evento) {
  evento.preventDefault();
  console.log("Menú propio en", evento.clientX, evento.clientY);
});
```

### 6.9 Teclado

```js
document.addEventListener("keydown", function (evento) {
  console.log(evento.key);  // "Enter", "Escape", "a", "ArrowUp"
  console.log(evento.code); // "Enter", "Escape", "KeyA", "ArrowUp"

  if (evento.ctrlKey && evento.key === "s") {
    evento.preventDefault();
    console.log("Guardado simulado");
  }
});
```

- `evento.key` es la tecla según la distribución del teclado. En un teclado español, la tecla de la `ñ` da `"ñ"`.
- `evento.code` es la posición física, con nombres del teclado estándar. La tecla de la `ñ` suele dar `"Semicolon"`; la `A`, `"KeyA"`.
- `ctrlKey`, `shiftKey`, `altKey` y `metaKey` indican modificadores.
- `evento.repeat` es `true` si la tecla se mantiene pulsada.
- `keypress` está obsoleto; se usan `keydown` y `keyup`.

Para cerrar un diálogo con Escape:

```js
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    dialogo.close();
  }
});
```

No se debe secuestrar el tabulador ni las flechas si el usuario las necesita para navegar. Cualquier acción que se pueda hacer con el ratón tiene que poder hacerse con el teclado.

### 6.10 Eventos de formulario

Se explican con detalle en el apartado 7, pero el resumen es:

| Evento | Dónde se escucha | Cuándo |
|---|---|---|
| `submit` | `<form>` | Se intenta enviar |
| `input` | Campo | Cada cambio de valor |
| `change` | Campo, `select`, checkbox | Se confirma el cambio |
| `focus` / `blur` | Campo | Entra o sale el foco |
| `invalid` | Campo | Falla una validación HTML |
| `reset` | `<form>` | Se reinicia |

```js
const formulario = document.getElementById("alta");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  console.log("Enviar por JavaScript");
});
```

### 6.11 Ciclo de vida de la página

```js
document.addEventListener("DOMContentLoaded", function () {
  console.log("El HTML ya está parseado");
});

window.addEventListener("load", function () {
  console.log("También han cargado las imágenes y los estilos");
});
```

- `DOMContentLoaded` se dispara cuando el HTML está convertido en DOM, sin esperar a imágenes ni hojas externas.
- `load` se dispara cuando todos los recursos han terminado.
- Un script con `defer` se ejecuta después del parseo y antes de `DOMContentLoaded`.
- Un script con `async` se ejecuta en cuanto se descarga, sin respetar el orden de otros scripts.
- Un script normal, sin `defer` ni `async`, bloquea el parseo mientras se descarga y se ejecuta.

```html
<script src="app.js" defer></script>
<script src="analitica.js" async></script>
```

Con `defer`, varios scripts mantienen el orden en que aparecen. Con `async`, el que llegue antes se ejecuta antes.

### 6.12 Temporizadores y bucle de eventos

```js
const identificador = setTimeout(function () {
  console.log("Han pasado dos segundos");
}, 2000);

clearTimeout(identificador); // lo cancela si aún no ha saltado
```

```js
const intervalo = setInterval(function () {
  console.log("Cada segundo");
}, 1000);

clearInterval(intervalo);
```

- `setTimeout` ejecuta una vez; `setInterval` repite.
- El tiempo se mide en milisegundos. `1000` son un segundo.
- El retraso no es exacto: si el hilo principal está ocupado, el callback espera.
- `setInterval` puede acumular retrasos. Para intervalos variables se usa `setTimeout` recursivo.
- Se limpian los temporizadores cuando ya no hacen falta, sobre todo si la página se va a cerrar o el elemento se ha borrado.

Los temporizadores no se ejecutan en paralelo. JavaScript tiene un solo hilo principal. El callback se pone en una cola y se ejecuta cuando la pila está vacía:

```js
console.log("1");

setTimeout(function () {
  console.log("3");
}, 0);

console.log("2");
// 1
// 2
// 3
```

Aunque el retraso sea `0`, el callback va detrás del código actual. Eso explica por qué un `setTimeout` de cero no es instantáneo.

El clásico del bucle con `var`:

```js
for (var i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 0);
}
// 3
// 3
// 3
```

`var` comparte una sola variable para todas las vueltas. Cuando los callbacks se ejecutan, el bucle ya terminó y `i` vale 3. Con `let`, cada vuelta crea su propia variable:

```js
for (let i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 0);
}
// 0
// 1
// 2
```

### 6.13 Eventos personalizados

Además de los eventos del navegador, se pueden crear eventos propios:

```js
const aviso = new CustomEvent("alumno-guardado", {
  detail: { nombre: "Ana", nota: 8 },
  bubbles: true
});

document.getElementById("formulario").dispatchEvent(aviso);

document.addEventListener("alumno-guardado", function (evento) {
  console.log("Se guardó", evento.detail.nombre);
});
```

- `detail` lleva los datos. Puede ser cualquier objeto clonable.
- `bubbles: true` hace que el evento suba por el árbol.
- `cancelable: true` permite que un listener lo cancele con `preventDefault`.
- `dispatchEvent` lanza el evento en el elemento indicado.

Sirven para separar partes de la aplicación: el formulario avisa de que ha guardado y otra parte se encarga de actualizar la lista, sin que las dos se conozcan.

### 6.14 Errores típicos con eventos

- **`Cannot read properties of null (reading 'addEventListener')`.** El elemento no existe o el script se ejecuta antes de que el DOM esté listo. Se usa `defer` o se comprueba el `null`.
- **El formulario recarga la página.** Falta `evento.preventDefault()` en el `submit`.
- **El listener no se quita.** Se está pasando una función anónima distinta a la que se registró.
- **Se ejecuta dos veces.** El listener se ha registrado dos veces o el script se ha incluido dos veces.
- **`this` no es el elemento.** Se ha usado una función flecha; en una flecha, `this` no es el elemento. Se usa `evento.currentTarget`.
- **El clic en un hijo no funciona como se espera.** `evento.target` es el hijo; se usa `closest` para subir al elemento que interesa.
- **`stopPropagation` rompe otros componentes.** Solo se usa cuando de verdad hay que aislar el evento.
- **`preventDefault` en un listener `passive`.** El navegador avisa por consola y no hace caso. No se pone `passive` si se necesita cancelar.

## 7. Formularios

### 7.1 La estructura del formulario

Un formulario es la puerta de entrada de datos. HTML pone la estructura y las reglas básicas; JavaScript pone la lógica que HTML no puede expresar.

```html
<form id="alta" novalidate>
  <fieldset>
    <legend>Datos del alumno</legend>

    <p>
      <label for="nombre">Nombre</label>
      <input type="text" id="nombre" name="nombre" autocomplete="name" required>
    </p>

    <p>
      <label for="email">Correo</label>
      <input type="email" id="email" name="email" autocomplete="email" required>
    </p>

    <p>
      <label for="curso">Curso</label>
      <select id="curso" name="curso">
        <option value="1">Primero</option>
        <option value="2" selected>Segundo</option>
      </select>
    </p>

    <fieldset>
      <legend>Módulos matriculados</legend>

      <label>
        <input type="checkbox" name="modulos" value="DWEC">
        DWEC
      </label>
      <label>
        <input type="checkbox" name="modulos" value="DWES">
        DWES
      </label>
    </fieldset>

    <p>
      <label>
        <input type="checkbox" id="condiciones" name="condiciones" required>
        Acepto las condiciones
      </label>
    </p>

    <button type="submit">Guardar</button>
    <button type="reset">Limpiar</button>
  </fieldset>
</form>
```

Cada control tiene dos nombres distintos que conviene no confundir:

- `id` sirve para el `label` y para seleccionar el elemento desde JavaScript.
- `name` sirve para identificar el dato cuando se envía el formulario o se lee con `FormData`.

Un `input` sin `name` no aparece en `FormData` ni se envía. Un `label` con `for` mal escrito no enfoca el campo al pulsarlo.

Tipos de `input` que se usan en el módulo:

| Tipo | Para qué | Validación nativa |
|---|---|---|
| `text` | Texto corto | `required`, `minlength`, `maxlength`, `pattern` |
| `email` | Correo | Comprueba que tenga forma de correo |
| `password` | Contraseña | Oculta lo que se escribe |
| `number` | Número | `min`, `max`, `step` |
| `tel` | Teléfono | No valida formato; se usa `pattern` |
| `url` | Dirección web | Comprueba que sea una URL |
| `date` | Fecha | Selector de fecha |
| `time` | Hora | Selector de hora |
| `search` | Búsqueda | Como texto, con aspecto de búsqueda |
| `checkbox` | Sí/no o varias opciones | `required` obliga a marcarlo |
| `radio` | Una opción entre varias | `required` en el grupo |
| `file` | Archivo | `accept`, `multiple` |
| `range` | Deslizador | `min`, `max`, `step` |
| `color` | Selector de color | Devuelve `#rrggbb` |
| `hidden` | Dato oculto | No se valida; no se usa para seguridad |

`textarea` es para texto largo y `select` para listas. `datalist` ofrece sugerencias sin obligar a elegir:

```html
<input list="lenguajes" name="lenguaje">
<datalist id="lenguajes">
  <option value="JavaScript">
  <option value="PHP">
  <option value="Java">
</datalist>
```

### 7.2 Validación que ya hace HTML

Antes de escribir una línea de JavaScript, HTML puede comprobar bastantes cosas:

```html
<input type="text" name="usuario" required minlength="3" maxlength="12">
<input type="email" name="correo" required>
<input type="number" name="edad" min="18" max="120" step="1">
<input type="text" name="dni" pattern="[0-9]{8}[A-Za-z]">
<input type="password" name="clave" required minlength="8">
```

| Atributo | Qué exige |
|---|---|
| `required` | Que el campo no esté vacío |
| `minlength` / `maxlength` | Longitud mínima y máxima del texto |
| `min` / `max` | Valor mínimo y máximo de un número |
| `step` | Incremento permitido |
| `pattern` | Expresión regular que debe cumplir todo el valor |
| `accept` | Tipos de archivo permitidos |
| `multiple` | Permite varios valores o archivos |

`pattern` se escribe sin las barras de una expresión regular de JavaScript. El navegador lo aplica a todo el valor, como si estuviera anclado al principio y al final.

HTML valida, pero sus mensajes no se pueden personalizar bien y el usuario puede desactivar JavaScript o cambiar el HTML. La validación del cliente es comodidad; la del servidor es la que protege. Como las APIs se ven más adelante, aquí nos quedamos con la parte del cliente.

Para que el navegador no muestre sus globos y podamos usar mensajes propios, se pone `novalidate` en el `<form>`. Eso no desactiva la validación: solo desactiva la interfaz automática. `checkValidity()` sigue funcionando.

### 7.3 Leer los valores

```js
const formulario = document.getElementById("alta");

const nombre = formulario.elements.nombre.value;
const email = formulario.elements.email.value;
const curso = formulario.elements.curso.value;
const acepta = formulario.elements.condiciones.checked;
```

`formulario.elements` contiene todos los controles del formulario. Se puede acceder por `name` o por índice. Es más seguro que `formulario.nombre`, porque algunas propiedades del formulario se llaman igual que ciertos `name` y pueden taparse.

- `input.value` siempre es una cadena, aunque el campo sea `type="number"`.
- `checkbox.checked` es el booleano que dice si está marcado. `checkbox.value` es el valor que se enviaría, que por defecto es `"on"`.
- En un grupo de radios, todos comparten el mismo `name` y `formulario.elements.grupo.value` devuelve el valor del marcado.
- En un `select` normal, `.value` es el `value` de la opción seleccionada.
- En un `select multiple`, `.value` solo devuelve la primera; hay que recorrer `.selectedOptions`.

```js
const modulosMarcados = formulario.querySelectorAll('input[name="modulos"]:checked');
const modulos = [];

for (const casilla of modulosMarcados) {
  modulos.push(casilla.value);
}

console.log(modulos); // ["DWEC", "DWES"]
```

Para convertir un número:

```js
const edadTexto = formulario.elements.edad.value.trim();
const edad = Number(edadTexto);
```

No se usa `parseInt` sin radix ni `Number` sin comprobar el vacío: `Number("")` devuelve `0`, y un cero puede pasar una comprobación de rango sin que el usuario haya escrito nada.

### 7.4 Enviar el formulario

El evento `submit` se dispara cuando el usuario pulsa un botón de envío o pulsa Enter en un campo. Si no se cancela, el navegador navega a la URL del `action` y recarga la página.

```js
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  console.log("Validar y guardar aquí");
});
```

`preventDefault()` es obligatorio si se quiere manejar el envío con JavaScript. Sin él, la página se recarga y el código que venga después no se ve.

Cuatro detalles que se preguntan:

- `formulario.submit()` envía el formulario sin disparar el evento `submit` y sin validar. Casi nunca es lo que se quiere.
- `formulario.requestSubmit()` sí dispara el evento y la validación. Es la forma correcta de enviar desde código.
- Un `<button>` dentro de un `<form>` es de tipo `submit` por defecto, aunque no se escriba. Si solo debe hacer otra cosa, se pone `type="button"`.
- Un `input` con `name="submit"` tapa el método `formulario.submit`. Otro motivo para usar `elements`.

### 7.5 Validar con JavaScript

La validación completa tiene tres pasos: limpiar errores anteriores, comprobar campo por campo y decidir si se guarda o se para.

```js
const formulario = document.getElementById("alta");
const estado = document.getElementById("estado");

// mostrarError(campo, mensaje)
// Pinta el mensaje en el párrafo asociado y marca el campo como inválido.
// No devuelve nada.
function mostrarError(campo, mensaje) {
  const parrafo = document.getElementById("error-" + campo.id);
  parrafo.textContent = mensaje;
  campo.setAttribute("aria-invalid", "true");
}

// limpiarErrores()
// Vacía todos los mensajes y quita las marcas de error del formulario.
// No devuelve nada.
function limpiarErrores() {
  const parrafos = formulario.querySelectorAll(".error");
  for (const parrafo of parrafos) {
    parrafo.textContent = "";
  }

  const campos = formulario.querySelectorAll("[aria-invalid]");
  for (const campo of campos) {
    campo.removeAttribute("aria-invalid");
  }
}
```

`checkValidity()` comprueba las reglas de HTML y devuelve un booleano. `reportValidity()` hace lo mismo, pero además enseña los mensajes nativos. `validity` da el detalle:

```js
const campo = formulario.elements.email;

campo.validity.valueMissing; // true si es required y está vacío
campo.validity.typeMismatch; // true si no parece un correo
campo.validity.patternMismatch;
campo.validity.tooShort;
campo.validity.rangeUnderflow;
campo.validity.valid;        // true si no hay ningún error
campo.validationMessage;     // mensaje del navegador
```

Para poner un mensaje propio en un campo:

```js
const campo = formulario.elements.email;

campo.setCustomValidity("Este correo ya está registrado");
// ...
campo.setCustomValidity(""); // se limpia con cadena vacía
```

Si no se limpia, el campo se queda inválido para siempre, aunque el valor cambie. Es el error más común con `setCustomValidity`.

### 7.6 Ejemplo completo

HTML:

```html
<form id="alta" novalidate>
  <div class="campo">
    <label for="nombre">Nombre</label>
    <input type="text" id="nombre" name="nombre" autocomplete="name" required minlength="2" aria-describedby="error-nombre">
    <p class="error" id="error-nombre" aria-live="polite"></p>
  </div>

  <div class="campo">
    <label for="email">Correo</label>
    <input type="email" id="email" name="email" autocomplete="email" required aria-describedby="error-email">
    <p class="error" id="error-email" aria-live="polite"></p>
  </div>

  <div class="campo">
    <label for="edad">Edad</label>
    <input type="number" id="edad" name="edad" min="18" max="120" step="1" required aria-describedby="error-edad">
    <p class="error" id="error-edad" aria-live="polite"></p>
  </div>

  <div class="campo">
    <label>
      <input type="checkbox" id="condiciones" name="condiciones" aria-describedby="error-condiciones">
      Acepto las condiciones
    </label>
    <p class="error" id="error-condiciones" aria-live="polite"></p>
  </div>

  <button type="submit">Guardar</button>
  <button type="reset">Limpiar</button>
</form>

<p id="estado" role="status"></p>
```

CSS mínimo para que el error se vea:

```css
.error {
  color: #b00020;
  min-height: 1.2em;
}

[aria-invalid="true"] {
  border-color: #b00020;
}
```

JavaScript:

```js
const formulario = document.getElementById("alta");
const estado = document.getElementById("estado");

// mostrarError(campo, mensaje)
// Escribe el mensaje debajo del campo y lo marca como inválido.
// No devuelve nada.
function mostrarError(campo, mensaje) {
  const parrafo = document.getElementById("error-" + campo.id);
  parrafo.textContent = mensaje;
  campo.setAttribute("aria-invalid", "true");
}

// limpiarErrores()
// Vacía los mensajes y quita las marcas de error.
// No devuelve nada.
function limpiarErrores() {
  const parrafos = formulario.querySelectorAll(".error");
  for (const parrafo of parrafos) {
    parrafo.textContent = "";
  }

  const campos = formulario.querySelectorAll("[aria-invalid]");
  for (const campo of campos) {
    campo.removeAttribute("aria-invalid");
  }
}

// esEmail(texto)
// Comprueba de forma sencilla que hay algo, una arroba y un punto después.
// Devuelve true o false. No es una validación definitiva.
function esEmail(texto) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  limpiarErrores();

  const campoNombre = formulario.elements.nombre;
  const campoEmail = formulario.elements.email;
  const campoEdad = formulario.elements.edad;
  const campoCondiciones = formulario.elements.condiciones;

  const nombre = campoNombre.value.trim();
  const email = campoEmail.value.trim();
  const edadTexto = campoEdad.value.trim();
  const edad = Number(edadTexto);
  const condiciones = campoCondiciones.checked;

  let valido = true;
  let primerError = null;

  if (nombre.length < 2) {
    mostrarError(campoNombre, "Escribe al menos 2 caracteres.");
    valido = false;
    primerError = primerError || campoNombre;
  }

  if (!esEmail(email)) {
    mostrarError(campoEmail, "Escribe un correo con formato válido.");
    valido = false;
    primerError = primerError || campoEmail;
  }

  if (edadTexto === "" || !Number.isInteger(edad) || edad < 18 || edad > 120) {
    mostrarError(campoEdad, "La edad tiene que ser un entero entre 18 y 120.");
    valido = false;
    primerError = primerError || campoEdad;
  }

  if (!condiciones) {
    mostrarError(campoCondiciones, "Tienes que aceptar las condiciones.");
    valido = false;
    primerError = primerError || campoCondiciones;
  }

  if (!valido) {
    estado.textContent = "Revisa los campos marcados.";
    if (primerError !== null) {
      primerError.focus();
    }
    return;
  }

  const alumno = {
    nombre: nombre,
    email: email,
    edad: edad
  };

  try {
    localStorage.setItem("ultimoAlumno", JSON.stringify(alumno));
    formulario.reset();
    estado.textContent = "Guardado " + alumno.nombre + " (" + alumno.email + ").";
  } catch (error) {
    console.error("No se pudo guardar:", error);
    estado.textContent = "No se pudo guardar en el navegador.";
  }
});

formulario.addEventListener("reset", function () {
  limpiarErrores();
  estado.textContent = "";
});
```

Detalles del ejemplo:

- `primerError = primerError || campo` guarda el primer campo que falla. Como un elemento es truthy, en cuanto tiene valor ya no se sustituye.
- Al final se hace `focus()` en el primer error. Es lo que espera un usuario de teclado o lector de pantalla.
- `formulario.reset()` vuelve a los valores iniciales del HTML y dispara el evento `reset`, que limpia los mensajes.
- El guardado va en `try/catch` porque `localStorage` puede fallar en modo privado o al llenarse.
- No se guarda la contraseña ni nada sensible. `localStorage` lo lee cualquier script de la página.

### 7.7 FormData

`FormData` recoge los controles con `name` que se enviarían. Es la forma más cómoda de leer un formulario entero sin ir campo por campo.

```js
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const datos = new FormData(formulario);

  console.log(datos.get("nombre"));
  console.log(datos.get("email"));
  console.log(datos.getAll("modulos")); // todos los checkboxes marcados
});
```

- Solo entran los controles con `name`.
- Los `disabled` no entran.
- Los checkboxes y radios no marcados no entran.
- Los campos vacíos sí entran, con cadena vacía.
- `get` devuelve el primer valor; `getAll` devuelve todos.
- Los archivos se obtienen como objetos `File`.

Para recorrerlo:

```js
for (const [clave, valor] of datos) {
  console.log(clave, valor);
}
```

`Object.fromEntries(datos)` convierte el formulario en un objeto, pero pierde los nombres repetidos, como los checkboxes múltiples. Si hay varios valores con el mismo `name`, se usa `getAll`.

`FormData` no envía nada por sí solo. Solo recoge los datos. El envío a un servidor se ve cuando toquen las APIs y `fetch`.

### 7.8 Reset y valores iniciales

```html
<input type="text" name="nombre" value="Ana">
```

```js
formulario.reset(); // vuelve al value del HTML
```

`reset()` no vacía los campos: los devuelve a su valor inicial. Si el HTML tenía `value="Ana"`, después del reset vuelve a "Ana". Para vaciar de verdad hay que recorrer los campos y asignar `""` o `false`.

El evento `reset` se puede cancelar:

```js
formulario.addEventListener("reset", function (evento) {
  const seguro = confirm("¿Borrar todo lo escrito?");

  if (!seguro) {
    evento.preventDefault();
  }
});
```

Los mensajes de error personalizados no se borran solos. Hay que limpiarlos en el listener de `reset`, como en el ejemplo.

### 7.9 Accesibilidad

Un formulario accesible no es un extra; es lo que permite usarlo con teclado y con lector de pantalla.

- Cada campo tiene un `<label>` asociado con `for` o envolviendo el control.
- El `placeholder` no sustituye al `label`: desaparece al escribir y muchos lectores no lo leen.
- Los errores se escriben en texto, no solo con un borde rojo.
- El párrafo de error se asocia al campo con `aria-describedby` o se coloca justo debajo.
- `aria-invalid="true"` marca el campo como inválido.
- `aria-live="polite"` hace que el lector anuncie el mensaje cuando aparece.
- El foco se mueve al primer campo con error.
- Los grupos de radios y checkboxes van dentro de un `<fieldset>` con `<legend>`.
- El formulario se puede enviar con Enter y con teclado, sin ratón.

```html
<label for="email">Correo</label>
<input
  type="email"
  id="email"
  name="email"
  aria-describedby="error-email"
  aria-invalid="false"
>
<p class="error" id="error-email" aria-live="polite"></p>
```

### 7.10 Errores típicos con formularios

- **La página se recarga al enviar.** Falta `evento.preventDefault()`.
- **El botón de "Cancelar" envía el formulario.** Un `<button>` dentro de un form es `submit` por defecto. Se pone `type="button"`.
- **`formulario.submit` no es una función.** Hay un `input name="submit"` que tapa el método. Se usa `formulario.elements` y se renombra el campo.
- **`change` no salta al escribir.** `change` espera a que el campo pierda el foco. Para cada tecla se usa `input`.
- **`input.value` no es un número.** Aunque sea `type="number"`, devuelve una cadena. Se convierte con `Number`.
- **`Number("")` es 0.** Un campo vacío puede pasar una comprobación de rango. Se comprueba la cadena vacía antes.
- **El checkbox marcado vale `"on"`.** El valor real se lee con `.checked`, no con `.value`.
- **Los radios no se agrupan.** Todos los del grupo necesitan el mismo `name`.
- **`required` no impide enviar desde código.** `form.submit()` se salta la validación; `requestSubmit()` no.
- **Los campos `disabled` no se envían.** Si se necesitan, se usa `readonly` en los campos de texto.
- **Los errores no se limpian.** Hay que vaciarlos al principio de cada validación y en el reset.
- **Se valida solo en el cliente.** El usuario puede cambiar el JavaScript. La comprobación definitiva va en el servidor.

## 8. Web offline

### 8.1 Qué significa que una web funcione offline

Una web offline no es una web que "no usa internet". Es una web que sigue haciendo algo útil cuando la conexión falla o no existe: abre, muestra los datos que ya tenía guardados y permite trabajar con ellos. Cuando vuelve la conexión, se sincroniza.

Hay tres niveles y conviene no mezclarlos:

1. **La web se abre desde el disco.** Una carpeta con `index.html`, CSS y JavaScript que se abre con doble clic. Funciona sin red, pero no es instalable y el navegador trata el origen `file://` de forma especial.
2. **La web guarda datos en el navegador.** Aunque se caiga la red, los datos siguen ahí en `localStorage`, `sessionStorage` o IndexedDB.
3. **La web se cachea y se instala.** Un service worker guarda el HTML, el CSS y el JavaScript, y un manifiesto permite instalarla como aplicación. Es lo que se llama PWA.

El service worker y `Cache Storage` son APIs del navegador, pero no son APIs de red. No hace falta la función `fetch` para entender el caché. Las llamadas a servidores se ven más adelante.

### 8.2 Formas de crear una web offline

| Enfoque | Cómo funciona | Cuándo tiene sentido | Límites |
|---|---|---|---|
| Carpeta local con `file://` | Se abre el HTML desde el disco | Demos, ejercicios, apuntes | Sin service worker; almacenamiento irregular; rutas relativas |
| Servidor local | XAMPP, Live Server o `python -m http.server` | Desarrollo y pruebas | No es offline para el usuario final; hay que arrancarlo |
| PWA con caché | Service worker + `Cache Storage` + manifiesto | Web que debe abrirse sin conexión e instalarse | HTTPS o localhost; hay que versionar el caché |
| PWA con datos locales | Además guarda datos en IndexedDB o localStorage | Listas, agendas, formularios | Los datos son del navegador; no se comparten solos |
| Electron o Tauri | Empaqueta la web como aplicación de escritorio | Herramienta interna, app de escritorio | Pesa mucho; se sale de la web |
| AppCache | Manifiesto antiguo de HTML5 | Nada nuevo | Obsoleto y eliminado de los navegadores |
| WebView móvil | Una app nativa muestra una web local | Apps híbridas | Depende de la app; no es una web normal |

**AppCache no se usa.** Era la primera forma de cachear una web, con un archivo `.appcache`, pero daba problemas de actualización y se eliminó. Si se ve en apuntes antiguos, se ignora. La forma actual es el service worker.

**Electron y Tauri** envuelven una página web en una ventana de escritorio. Sirven para herramientas que tienen que funcionar sin conexión y acceder a archivos locales. No son la opción para una entrega de DWEC: añaden un proyecto de escritorio que no se pide.

La elección práctica para el módulo es esta:

- Si solo hay que enseñar una página que funciona sin red: una carpeta local o un servidor local.
- Si hay que guardar datos: `localStorage` para poca cosa, IndexedDB para mucha.
- Si hay que abrirla sin conexión y que se pueda instalar: service worker y manifiesto.

### 8.3 Almacenamiento del navegador

| Mecanismo | Capacidad aproximada | Duración | Qué guarda | Se envía al servidor |
|---|---|---|---|---|
| Cookies | 4 KB por cookie | La que se indique | Cadenas | Sí, en cada petición |
| `localStorage` | 5-10 MB por origen | Hasta que se borre | Cadenas | No |
| `sessionStorage` | 5 MB por pestaña | Hasta cerrar la pestaña | Cadenas | No |
| IndexedDB | Cientos de MB o más | Hasta que se borre | Objetos, arrays, blobs | No |
| `Cache Storage` | Según la cuota | Hasta que se borre | Peticiones y respuestas | No |

`localStorage`, `sessionStorage`, IndexedDB y Cache Storage están separados por origen. `http://localhost:8000` y `https://ejemplo.com` no comparten datos, y tampoco dos puertos distintos del mismo dominio. Las cookies son la excepción: van por dominio y ruta, no por origen. El puerto no las separa y, si no llevan `Secure`, pueden viajar por HTTP y HTTPS.

#### Cookies

Una cookie es un trozo de texto que el navegador guarda y envía al servidor en cada petición a ese dominio. Por eso no sirve para guardar datos grandes.

```js
document.cookie = "tema=oscuro; max-age=2592000; path=/; SameSite=Lax";
```

- `max-age` se mide en segundos. `2592000` son 30 días.
- `path=/` hace que la cookie esté disponible en todo el sitio.
- `SameSite=Lax` limita su envío desde otros sitios.
- `Secure` solo se puede usar con HTTPS.
- `HttpOnly` no se puede poner desde JavaScript; la pone el servidor y la oculta al código.

Leer cookies es incómodo porque `document.cookie` devuelve todas en una sola cadena:

```js
// leerCookie(nombre)
// Busca una cookie por su nombre y devuelve su valor, o null si no existe.
function leerCookie(nombre) {
  const cookies = document.cookie.split("; ");

  for (const cookie of cookies) {
    const partes = cookie.split("=");
    const clave = partes[0];
    const valor = partes.slice(1).join("=");

    if (clave === nombre) {
      return decodeURIComponent(valor);
    }
  }

  return null;
}
```

Para borrar una cookie se pone una fecha pasada o `max-age=0`:

```js
document.cookie = "tema=; max-age=0; path=/";
```

No se guardan contraseñas ni tokens en cookies accesibles desde JavaScript. Si el servidor necesita ocultarlas, usa `HttpOnly`.

#### localStorage

`localStorage` guarda cadenas de texto en el origen hasta que se borren. Es síncrono: mientras escribe, bloquea el hilo principal. Para cuatro ajustes va bien; para miles de registros, no.

```js
localStorage.setItem("tema", "oscuro");

const tema = localStorage.getItem("tema"); // "oscuro"
const otro = localStorage.getItem("noExiste"); // null

localStorage.removeItem("tema");
localStorage.clear(); // borra todo el origen
```

Para guardar objetos hay que convertirlos a JSON:

```js
const alumno = { nombre: "Ana", nota: 8 };

localStorage.setItem("alumno", JSON.stringify(alumno));

const texto = localStorage.getItem("alumno");
const recuperado = texto === null ? null : JSON.parse(texto);
```

Siempre se comprueba el `null` antes de `JSON.parse`. Si el texto está corrupto, `JSON.parse` lanza un `SyntaxError`; se envuelve en `try/catch` si el dato puede venir mal.

```js
// leerAlumno()
// Recupera el alumno guardado y devuelve el objeto, o null si no hay nada o está roto.
function leerAlumno() {
  const texto = localStorage.getItem("alumno");

  if (texto === null) {
    return null;
  }

  try {
    return JSON.parse(texto);
  } catch (error) {
    console.error("El dato guardado no es JSON válido:", error);
    return null;
  }
}
```

El evento `storage` avisa a las demás pestañas del mismo origen cuando cambia un dato. No se dispara en la pestaña que hizo el cambio:

```js
window.addEventListener("storage", function (evento) {
  console.log("Cambió", evento.key);
  console.log("Antes:", evento.oldValue);
  console.log("Ahora:", evento.newValue);
});
```

Cuando se llena la cuota, `setItem` lanza `QuotaExceededError`. Hay que capturarlo:

```js
try {
  localStorage.setItem("datos", textoMuyGrande);
} catch (error) {
  console.error("No cabe en localStorage:", error);
}
```

`localStorage` no es una base de datos segura. Cualquier script del origen puede leerlo, y el usuario puede editarlo desde DevTools. Se valida todo lo que se recupera.

#### sessionStorage

`sessionStorage` tiene la misma API, pero los datos viven solo en esa pestaña. Al cerrarla se borran. Sirve para asistentes por pasos, filtros temporales y borradores que no deben sobrevivir al cierre.

```js
sessionStorage.setItem("paso", "2");
const paso = sessionStorage.getItem("paso"); // "2"
```

Recargar la página conserva los datos. Abrir la misma URL en otra pestaña crea un `sessionStorage` distinto.

#### IndexedDB

IndexedDB es una base de datos del navegador. Guarda objetos, arrays y archivos, y trabaja con transacciones. Es asíncrona: no bloquea la página. A cambio, su API es más larga.

```js
const peticion = indexedDB.open("agenda", 1);

peticion.onupgradeneeded = function (evento) {
  const db = evento.target.result;

  if (!db.objectStoreNames.contains("alumnos")) {
    db.createObjectStore("alumnos", { keyPath: "id", autoIncrement: true });
  }
};

peticion.onsuccess = function (evento) {
  const db = evento.target.result;
  const transaccion = db.transaction("alumnos", "readwrite");

  transaccion.objectStore("alumnos").add({
    nombre: "Ana",
    nota: 8
  });
};

peticion.onerror = function (evento) {
  console.error("Error al abrir IndexedDB:", evento.target.error);
};
```

- `open(nombre, version)` abre la base o la crea.
- `onupgradeneeded` se ejecuta la primera vez y cuando sube la versión. Ahí se crean los almacenes.
- `objectStore` es equivalente a una tabla, pero guarda objetos.
- `keyPath` indica qué propiedad hace de clave.
- `transaction` agrupa operaciones; si una falla, se puede deshacer.
- Todo funciona con eventos y callbacks: `onsuccess`, `onerror`.

Para una entrega pequeña, `localStorage` es suficiente. IndexedDB se justifica cuando hay muchos registros, archivos o datos que no caben como texto.

#### Cache Storage

`Cache Storage` guarda pares de petición y respuesta. Lo normal es usarlo desde el service worker para guardar el HTML, el CSS, el JavaScript y las imágenes.

```js
caches.open("dwec-v1").then(function (cache) {
  return cache.addAll(["./", "./index.html", "./css/estilos.css"]);
});
```

Se puede escribir con `async/await` o con promesas. En el service worker se usa dentro de `evento.waitUntil(...)` para que el navegador no lo corte a medias.

### 8.4 Service worker

Un service worker es un script que el navegador ejecuta en segundo plano, separado de la página. No tiene DOM ni `window`. Su trabajo es interceptar las peticiones de su ámbito y decidir si responde desde el caché o desde la red.

Requisitos:

- Solo funciona en HTTPS o en `localhost` / `127.0.0.1`.
- Tiene que ser un archivo aparte, normalmente `sw.js` en la raíz del sitio.
- Su ámbito es la carpeta donde está. Un `sw.js` en `/js/` solo controla `/js/` salvo que el servidor mande la cabecera `Service-Worker-Allowed`.
- No funciona con `file://`.

El ciclo de vida pasa por estas fases:

```text
register → install → activate → fetch
```

- **install.** Se descarga el service worker y se precargan los archivos. Si falla uno, la instalación falla.
- **activate.** Se limpian los cachés antiguos y el service worker toma el control.
- **fetch.** Cada petición del ámbito pasa por aquí y se decide qué responder.

Registro desde la página:

```html
<script>
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function (error) {
        console.error("No se pudo registrar el service worker:", error);
      });
    });
  }
</script>
```

Se registra en el evento `load` para no competir con la carga inicial de la página. El `.catch` es importante: si la ruta está mal o el navegador no lo permite, el error se ve en consola.

`sw.js` mínimo con caché primero:

```js
const CACHE = "dwec-v1";

const ARCHIVOS = [
  "./",
  "./index.html",
  "./offline.html",
  "./css/estilos.css",
  "./js/app.js",
  "./iconos/192.png",
  "./iconos/512.png"
];

self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ARCHIVOS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches.keys().then(function (nombres) {
      return Promise.all(
        nombres
          .filter(function (nombre) {
            return nombre !== CACHE;
          })
          .map(function (nombre) {
            return caches.delete(nombre);
          })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (evento) {
  if (evento.request.method !== "GET") {
    return;
  }

  evento.respondWith(
    caches.match(evento.request).then(function (respuesta) {
      if (respuesta) {
        return respuesta;
      }

      if (evento.request.mode === "navigate") {
        return caches.match("./offline.html");
      }

      return new Response("Recurso no disponible sin conexión", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    })
  );
});
```

Qué hace cada pieza:

- `CACHE` es el nombre del caché. Al cambiar de versión, se cambia el nombre: `dwec-v2`.
- `ARCHIVOS` es la lista de precarga. Las rutas son relativas al service worker.
- `cache.addAll` descarga todos los archivos y los guarda. Si uno devuelve 404, no se instala.
- `skipWaiting()` hace que el service worker nuevo no espere a que se cierren las pestañas. `clients.claim()` hace que controle las páginas abiertas.
- En `fetch`, solo se atienden peticiones `GET`. Un `POST` no se cachea.
- `caches.match` busca la petición exacta. Si no está, se devuelve la página de fuera de línea para las navegaciones.
- Si no hay nada, se responde con un 503 en texto plano.

`skipWaiting` y `clients.claim` son cómodos en desarrollo, pero pueden mezclar versiones: una pestaña abierta con el HTML viejo recibe el JavaScript nuevo. En producción se estudia el momento de actualizar. Para las prácticas, van bien.

### 8.5 Estrategias de caché

| Estrategia | Orden | Para qué | Lo malo |
|---|---|---|---|
| Cache first | Caché → red | HTML, CSS, JS, iconos | Se queda con la versión vieja hasta cambiar el caché |
| Network first | Red → caché | Datos que cambian | Tarda más sin conexión |
| Stale-while-revalidate | Caché y actualización en segundo plano | Listas y datos que pueden esperar | La primera visita puede ver algo viejo |
| Cache only | Solo caché | App shell ya precargada | Nunca pide nada nuevo |
| Network only | Solo red | Formularios y acciones | No funciona sin conexión |
| Offline fallback | Caché → página de aviso | Cualquier web | Solo avisa, no resuelve |

La estrategia no se elige por moda. Se elige por tipo de recurso:

- El HTML, el CSS, el JavaScript y los iconos pueden ir con **cache first**.
- Una lista de tareas puede ir con **stale-while-revalidate**: se pinta lo guardado y se actualiza cuando llega la red.
- Un formulario que manda datos va con **network only** y un aviso si falla. Guardar para enviar luego es otro paso, que necesita APIs.
- Una página que no está en caché puede caer en **offline fallback**.

### 8.6 Manifiesto y PWA

El manifiesto es un archivo JSON que describe la aplicación: nombre, iconos, color y cómo se abre. Se enlaza desde el HTML:

```html
<link rel="manifest" href="./manifest.webmanifest">
<meta name="theme-color" content="#0d6efd">
```

```json
{
  "name": "Apuntes DWEC",
  "short_name": "Apuntes",
  "start_url": "./index.html",
  "scope": "./",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#0d6efd",
  "icons": [
    {
      "src": "./iconos/192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "./iconos/512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

| Campo | Qué hace |
|---|---|
| `name` | Nombre completo en la instalación |
| `short_name` | Nombre corto del icono |
| `start_url` | Página que se abre al lanzarla |
| `scope` | Rutas que pertenecen a la aplicación |
| `display` | `standalone`, `fullscreen`, `minimal-ui` o `browser` |
| `background_color` | Fondo mientras carga |
| `theme_color` | Color de la barra del navegador |
| `icons` | Iconos de 192 y 512 píxeles, como mínimo |

Para que Chrome ofrezca instalarla, hacen falta unas condiciones:

- Estar en HTTPS o en `localhost`.
- Un manifiesto con `name` o `short_name`, `start_url`, `display` y iconos de 192 y 512.
- Un service worker registrado con un manejador de `fetch`.
- Que la web se pueda usar sin conexión.

El navegador decide cuándo muestra el botón de instalar. No se fuerza desde JavaScript; como mucho se escucha el evento `beforeinstallprompt`, que pertenece a otra parte del temario.

### 8.7 App shell y offline-first

Un **app shell** es el esqueleto mínimo de la aplicación: cabecera, menú, zona de contenido y estilos. Se cachea una vez y se pinta siempre, haya red o no. Los datos se piden o se leen aparte.

La idea de **offline-first** es la contraria a la web tradicional:

1. Se pinta la interfaz con lo que hay en local.
2. Se leen los datos guardados.
3. Si hay conexión, se actualizan en segundo plano.
4. Si no hay, se sigue trabajando con lo local.

En una web normal, primero se pide al servidor y, si falla, no hay nada. En offline-first, el servidor es una fuente de actualización, no el requisito para arrancar.

Un flujo sencillo para una lista de tareas:

```text
1. index.html y app.js salen del caché.
2. app.js lee las tareas de localStorage.
3. Las pinta en la página.
4. Si hay red, más adelante se pedirá la lista al servidor y se mezclará.
```

La parte 4 necesita APIs y no entra aquí. Lo importante es que la página ya funciona sin red antes de añadir la sincronización.

### 8.8 Montar una PWA paso a paso

Estructura de archivos:

```text
mi-web/
├── index.html
├── offline.html
├── manifest.webmanifest
├── sw.js
├── css/
│   └── estilos.css
├── js/
│   └── app.js
└── iconos/
    ├── 192.png
    └── 512.png
```

1. **Construir la web normal.** HTML, CSS y JavaScript que funcionen en `localhost`. Sin service worker todavía.
2. **Comprobar que las rutas son relativas.** `./css/estilos.css`, no `C:\...` ni `/home/...`. El service worker y el manifiesto se resuelven desde su carpeta.
3. **Añadir el manifiesto.** Enlazarlo en el `<head>` y crear los dos iconos.
4. **Crear `offline.html`.** Una página sencilla que explique que no hay conexión.
5. **Registrar `sw.js`.** Solo si `"serviceWorker" in navigator`.
6. **Precachear el app shell.** `index.html`, `offline.html`, CSS, JavaScript e iconos.
7. **Probar el primer arranque con red.** El service worker se instala y llena el caché.
8. **Poner DevTools en offline y recargar.** La página tiene que abrirse y navegar por lo cacheado.
9. **Cambiar algo y subir la versión.** `dwec-v1` pasa a `dwec-v2`. Al recargar, el `activate` borra el caché viejo.
10. **Publicar en HTTPS.** En localhost funciona; en un servidor real hace falta HTTPS.

### 8.9 Probar el modo offline

En Chrome o Edge:

1. Abrir DevTools con `F12`.
2. Ir a **Application → Service Workers**.
3. Marcar **Offline** o ir a **Network** y elegir **Offline**.
4. Recargar con `Ctrl + R` y comprobar que la página sigue.
5. Mirar **Application → Cache Storage** para ver qué archivos hay guardados.

Trucos que ahorran tiempo:

- **Update on reload.** Fuerza a instalar la versión nueva en cada recarga. Útil mientras se desarrolla.
- **Bypass for network.** Ignora el service worker y va siempre a la red. Sirve para comparar.
- **Unregister.** Desregistra el service worker y borra el control. Se usa cuando algo se queda pegado.
- **Clear storage.** Borra caché, localStorage e IndexedDB del origen. Deja el entorno limpio.
- **Hard reload.** `Ctrl + Shift + R` recarga saltándose la caché HTTP, pero no siempre el service worker.

Para probar en el móvil, `http://192.168.x.x` no es un contexto seguro y el service worker no se registra. Hay que usar HTTPS o un túnel. `localhost` y `127.0.0.1` sí valen en el ordenador.

### 8.10 Límites y errores típicos

- **El service worker no se registra en `file://`.** Se necesita un servidor local.
- **La página sigue mostrando la versión vieja.** El caché se sirve primero. Se cambia el nombre de `CACHE` y se recarga dos veces.
- **El service worker no controla la página.** Su ámbito no cubre esa ruta o la página se abrió antes de registrarlo. Se recarga.
- **`cache.addAll` falla.** Alguna ruta devuelve 404 o el servidor no la encuentra. Se mira la pestaña Network.
- **Se cachea una respuesta incorrecta.** Un 404 también se puede guardar. Se comprueba el estado antes de cachear.
- **Se guardan datos sensibles.** `localStorage` y `Cache Storage` los lee cualquier script del origen. No se guardan contraseñas ni tokens.
- **Se llena la cuota.** `localStorage` lanza `QuotaExceededError`; el caché puede ser evacuado por el navegador.
- **El usuario borra los datos.** Todo lo guardado en el navegador desaparece. No es una copia de seguridad.
- **`navigator.onLine` miente.** Puede decir `true` si hay wifi sin internet. Se comprueba con una petición real cuando toque.
- **El service worker no tiene DOM.** No se puede usar `document` ni `window` dentro de `sw.js`. Se trabaja con `self`, `caches`, IndexedDB y los eventos.
- **Cambiar `sw.js` no actualiza solo.** El navegador compara el archivo, pero la pestaña abierta sigue con el anterior hasta que se recarga o se activa el nuevo.

### 8.11 Seguridad del almacenamiento

- Todo lo que se guarda en el navegador es visible y editable por el usuario. No se usa para permisos ni para precios definitivos.
- Un XSS puede leer `localStorage`, cookies no `HttpOnly` y datos de IndexedDB. La defensa principal es no meter datos del usuario con `innerHTML`.
- Las cookies `HttpOnly` no las lee JavaScript; las pone el servidor. `Secure` solo permite enviarlas por HTTPS.
- El service worker puede interceptar las peticiones de su ámbito. Un service worker malicioso o comprometido puede servir contenido falso. Solo se registra el propio.
- Los datos recuperados se validan igual que los de un formulario. Que estén en `localStorage` no los hace de confianza.

## 9. Taller de lógica

Estas funciones no usan DOM ni red. Son ejercicios de lógica para coger el hábito de pensar antes de escribir: qué entra, qué sale, qué casos raros hay. Todas están probadas con Node y las salidas son las que aparecen.

La forma de atacar cualquiera de ellas es siempre la misma:

1. Escribir con palabras qué recibe y qué devuelve.
2. Resolver el caso normal con un ejemplo pequeño.
3. Pensar en los casos límite: vacío, cero, negativo, texto con tildes, elemento que no está.
4. Probar con `console.log` antes de meterlo en la página.

### 9.1 Números

#### esPar

```js
// esPar(numero)
// Comprueba si un número entero es divisible entre 2.
// Devuelve true o false.
function esPar(numero) {
  return numero % 2 === 0;
}

console.log(esPar(7));  // false
console.log(esPar(8));  // true
console.log(esPar(-4)); // true
```

El resto de dividir entre 2 es 0 en los pares y 1 o -1 en los impares. Comparar con `=== 0` evita que un resto `-1` se cuele como verdadero. Para negativos también funciona: `-4 % 2` es `-0`, y `-0 === 0` es `true`.

#### factorial

```js
// factorial(n)
// Multiplica todos los enteros desde 1 hasta n.
// Devuelve null si n es negativo.
function factorial(n) {
  if (n < 0) {
    return null;
  }

  let resultado = 1;

  for (let i = 2; i <= n; i++) {
    resultado *= i;
  }

  return resultado;
}

console.log(factorial(5));  // 120
console.log(factorial(0));  // 1
console.log(factorial(-1)); // null
```

El factorial de 0 es 1 por convenio matemático, y el bucle no entra, así que `resultado` se queda en 1. Se empieza en 2 porque multiplicar por 1 no cambia nada. El caso negativo se devuelve como `null` para no inventar un resultado.

La versión recursiva:

```js
// factorialRecursivo(n)
// Caso base: 0 y 1 valen 1. Si no, multiplica n por el factorial de n - 1.
// Devuelve null si n es negativo.
function factorialRecursivo(n) {
  if (n < 0) {
    return null;
  }

  if (n === 0 || n === 1) {
    return 1;
  }

  return n * factorialRecursivo(n - 1);
}

console.log(factorialRecursivo(5)); // 120
```

La recursiva se lee casi como la definición matemática, pero gasta una llamada por cada número. Para un factorial normal, el bucle es más barato.

#### fibonacci

```js
// fibonacci(n)
// Calcula el término n de la sucesión 0, 1, 1, 2, 3, 5, 8...
// Devuelve null si n es negativo.
function fibonacci(n) {
  if (n < 0) {
    return null;
  }

  let anterior = 0;
  let actual = 1;

  for (let i = 0; i < n; i++) {
    const siguiente = anterior + actual;
    anterior = actual;
    actual = siguiente;
  }

  return anterior;
}

console.log(fibonacci(0));  // 0
console.log(fibonacci(1));  // 1
console.log(fibonacci(7));  // 13
console.log(fibonacci(10)); // 55
```

Solo hacen falta dos variables: `anterior` y `actual`. En cada vuelta se calcula la suma, se avanza `anterior` a `actual` y `actual` a la suma. Al final, `anterior` es el término que se busca. Es la versión iterativa; la recursiva directa repite muchísimos cálculos.

### 9.2 Cadenas

#### contarVocales

```js
// contarVocales(texto)
// Cuenta las vocales del texto, sin distinguir mayúsculas ni tildes.
// Devuelve el número de vocales.
function contarVocales(texto) {
  const limpio = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  let total = 0;

  for (const letra of limpio) {
    if ("aeiou".includes(letra)) {
      total++;
    }
  }

  return total;
}

console.log(contarVocales("Murciélago")); // 5
console.log(contarVocales("AEIOU"));      // 5
console.log(contarVocales("xyz"));        // 0
```

`toLowerCase` iguala mayúsculas y minúsculas. `normalize("NFD")` separa la letra de la tilde, y el `replace` borra las marcas diacríticas. Sin eso, la `é` no contaría como `e`. El `for...of` recorre la cadena letra a letra; `includes` comprueba si está en `"aeiou"`.

#### invertirTexto

```js
// invertirTexto(texto)
// Recorre el texto de atrás hacia delante y construye uno nuevo.
// Devuelve el texto invertido.
function invertirTexto(texto) {
  let resultado = "";

  for (let i = texto.length - 1; i >= 0; i--) {
    resultado += texto[i];
  }

  return resultado;
}

console.log(invertirTexto("JavaScript")); // tpircSavaJ
```

El índice empieza en `length - 1`, porque el último carácter está ahí, y baja hasta 0. Se va concatenando en una cadena nueva. La versión corta sería `texto.split("").reverse().join("")`, pero el bucle deja claro qué está pasando.

#### esPalindromo

```js
// esPalindromo(texto)
// Quita tildes, espacios y signos, y compara el texto consigo mismo al revés.
// Devuelve true si se lee igual en los dos sentidos.
function esPalindromo(texto) {
  const limpio = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

  let inicio = 0;
  let fin = limpio.length - 1;

  while (inicio < fin) {
    if (limpio[inicio] !== limpio[fin]) {
      return false;
    }
    inicio++;
    fin--;
  }

  return true;
}

console.log(esPalindromo("Dábale arroz a la zorra el abad")); // true
console.log(esPalindromo("Ana"));                            // true
console.log(esPalindromo("JavaScript"));                     // false
```

Primero se normaliza: minúsculas, sin tildes y solo letras y números. Luego se comparan los extremos: el primero con el último, el segundo con el penúltimo, y así hasta el centro. Si en algún momento no coinciden, ya no es palíndromo. Si el bucle termina sin fallos, sí lo es. Es más eficiente que invertir la cadena entera, porque en cuanto encuentra una diferencia para.

### 9.3 Arrays

#### sumarArray

```js
// sumarArray(numeros)
// Suma todos los números del array.
// Devuelve 0 si el array está vacío.
function sumarArray(numeros) {
  let suma = 0;

  for (const numero of numeros) {
    suma += numero;
  }

  return suma;
}

console.log(sumarArray([4, 8, 9])); // 21
console.log(sumarArray([]));        // 0
```

El acumulador empieza en 0, que es el elemento neutro de la suma. Así el array vacío devuelve 0 sin necesidad de un caso especial. `for...of` recorre valores, no índices.

#### calcularPromedio

```js
// calcularPromedio(numeros)
// Suma los números y divide entre cuántos hay.
// Devuelve null si el array está vacío, porque no se puede dividir entre cero.
function calcularPromedio(numeros) {
  if (numeros.length === 0) {
    return null;
  }

  return sumarArray(numeros) / numeros.length;
}

console.log(calcularPromedio([4, 8, 9])); // 7
console.log(calcularPromedio([]));        // null
```

Se reutiliza `sumarArray` en vez de volver a escribir el bucle. El caso vacío se comprueba antes de dividir: `0 / 0` da `NaN`, y un `NaN` se propaga por todos los cálculos sin avisar. Devolver `null` obliga a quien llama a decidir qué hacer.

#### buscarMaximo

```js
// buscarMaximo(numeros)
// Recorre el array guardando el mayor valor encontrado.
// Devuelve null si el array está vacío.
function buscarMaximo(numeros) {
  if (numeros.length === 0) {
    return null;
  }

  let maximo = numeros[0];

  for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maximo) {
      maximo = numeros[i];
    }
  }

  return maximo;
}

console.log(buscarMaximo([4, 8, 9]));       // 9
console.log(buscarMaximo([-5, -2, -9]));    // -2
console.log(buscarMaximo([]));               // null
```

No se empieza con `maximo = 0`, porque si todos los números son negativos el resultado sería 0 y no existe en el array. Se empieza con el primer elemento y se recorre desde el segundo. Es el mismo patrón para buscar el mínimo cambiando `>` por `<`.

#### contarRepetidos

```js
// contarRepetidos(elementos)
// Cuenta cuántas veces aparece cada elemento.
// Devuelve un objeto con cada elemento como clave y su número como valor.
function contarRepetidos(elementos) {
  const conteo = Object.create(null);

  for (const elemento of elementos) {
    if (conteo[elemento] === undefined) {
      conteo[elemento] = 1;
    } else {
      conteo[elemento]++;
    }
  }

  return conteo;
}

console.log(contarRepetidos(["a", "b", "a", "c", "a"]));
// { a: 3, b: 1, c: 1 }
```

`Object.create(null)` crea un objeto sin propiedades heredadas. Con un `{}` normal, una clave como `"toString"` chocaría con el método que todos los objetos heredan. Así el contador solo tiene lo que se le mete.

El patrón es el de un diccionario: se usa el elemento como clave y se incrementa su valor. Si la clave no existe, vale 1; si existe, se suma uno. Es la base de contar palabras, votos o etiquetas.

En Node, ese objeto se muestra como `[Object: null prototype] { a: 3, b: 1, c: 1 }`; en la consola del navegador se ve como un objeto normal.

### 9.4 Objetos

#### filtrarMayores

```js
// filtrarMayores(personas)
// Recorre la lista y guarda las personas con 18 años o más.
// Devuelve un array nuevo, sin modificar el original.
function filtrarMayores(personas) {
  const mayores = [];

  for (const persona of personas) {
    if (persona.edad >= 18) {
      mayores.push(persona);
    }
  }

  return mayores;
}

const personas = [
  { nombre: "Ana", edad: 20 },
  { nombre: "Luis", edad: 16 },
  { nombre: "Marta", edad: 18 }
];

console.log(filtrarMayores(personas));
// [ { nombre: 'Ana', edad: 20 }, { nombre: 'Marta', edad: 18 } ]
```

Se crea un array nuevo y se llena con los que cumplen la condición. No se borran elementos del original: modificarlo sorprendería a quien pasó la lista. La versión con `filter` sería `personas.filter(function (persona) { return persona.edad >= 18; })`, pero el bucle deja ver el patrón.

#### buscarAlumno

```js
// buscarAlumno(alumnos, nombre)
// Busca por nombre sin distinguir mayúsculas.
// Devuelve el alumno encontrado o null si no está.
function buscarAlumno(alumnos, nombre) {
  const buscado = nombre.toLowerCase();

  for (const alumno of alumnos) {
    if (alumno.nombre.toLowerCase() === buscado) {
      return alumno;
    }
  }

  return null;
}

const alumnos = [
  { nombre: "Ana", nota: 8 },
  { nombre: "Luis", nota: 5 }
];

console.log(buscarAlumno(alumnos, "ana"));   // { nombre: 'Ana', nota: 8 }
console.log(buscarAlumno(alumnos, "Marta")); // null
```

Se normaliza el nombre buscado una vez, fuera del bucle, y se compara con cada alumno también en minúsculas. En cuanto se encuentra, `return` corta la función: no hace falta seguir. Si termina el bucle sin encontrar nada, se devuelve `null`, que es la forma de decir "no hay resultado" sin lanzar un error.

### 9.5 Formato y validación

#### formatearPrecio

```js
// formatearPrecio(numero)
// Redondea a dos decimales y cambia el punto por una coma.
// Devuelve una cadena con el símbolo del euro.
function formatearPrecio(numero) {
  return numero.toFixed(2).replace(".", ",") + " €";
}

console.log(formatearPrecio(19.9));    // 19,90 €
console.log(formatearPrecio(7));       // 7,00 €
console.log(formatearPrecio(1234.567)); // 1234,57 €
```

`toFixed(2)` devuelve una cadena con dos decimales y redondea. Después se cambia el punto decimal por la coma española. No se usa `toFixed` para seguir calculando: devuelve texto, no un número.

Para miles y símbolos de moneda según el idioma, existe `toLocaleString`, que ya pone el separador y el formato:

```js
(1234.567).toLocaleString("es-ES", {
  style: "currency",
  currency: "EUR"
});
// "1234,57 €"
```

#### esEmail

```js
// esEmail(texto)
// Comprueba que hay algo, una arroba y un punto después.
// Devuelve true o false. No es una validación definitiva.
function esEmail(texto) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);
}

console.log(esEmail("ana@example.com"));  // true
console.log(esEmail("ana@example"));      // false
console.log(esEmail("ana example.com"));  // false
```

La expresión regular se lee así:

- `^` empieza al principio.
- `[^\s@]+` uno o más caracteres que no sean espacio ni arroba.
- `@` una arroba obligatoria.
- `[^\s@]+` otro bloque sin espacio ni arroba.
- `\.` un punto literal.
- `[^\s@]+$` el dominio final, hasta el final de la cadena.

Esta validación sirve para avisar al usuario, no para decidir si un correo existe. Hay correos válidos que no encajan en esta regla y correos inventados que sí. La comprobación real se hace en el servidor.

## 10. Chuleta de errores y depuración

### 10.1 La consola y las pestañas que se usan

| Pestaña | Para qué sirve |
|---|---|
| **Console** | Ver errores, ejecutar código suelto y comprobar valores |
| **Elements** | Ver el DOM real, no el HTML del archivo; inspeccionar estilos |
| **Sources** | Poner puntos de interrupción y ejecutar paso a paso |
| **Network** | Ver qué archivos se descargan, sus estados y tamaños |
| **Application** | Ver localStorage, sessionStorage, IndexedDB, cookies y service workers |

```js
console.log("valor:", valor);
console.table(alumnos);
console.error("Algo ha fallado");
console.time("bucle");
// código que se quiere medir
console.timeEnd("bucle");
```

`console.table` es especialmente útil con arrays de objetos: muestra una tabla con las propiedades como columnas. `console.time` y `console.timeEnd` miden cuánto tarda un bloque.

`debugger;` detiene la ejecución si DevTools está abierto. Es como un punto de interrupción escrito en el código, pero se olvida y se queda en la entrega. Antes de entregar se busca y se quita.

En la pestaña Sources se pone un breakpoint haciendo clic en el número de línea. Cuando la ejecución llega ahí, se para y se pueden ver las variables en el panel de la derecha. Es la forma de entender un bucle que no hace lo que se espera.

En la consola, `$0` es el elemento seleccionado en Elements. `copy(objeto)` copia su representación al portapapeles.

### 10.2 Errores frecuentes y qué mirar

| Mensaje | Causa habitual | Solución |
|---|---|---|
| `Cannot read properties of null (reading 'addEventListener')` | El elemento no existe o el script corre antes del DOM | `defer`, comprobar el `id`, comprobar `null` |
| `Cannot read properties of undefined (reading 'nombre')` | El objeto no tiene esa propiedad o el array está vacío | Revisar el dato antes de acceder |
| `x is not defined` | Nombre mal escrito o fuera de ámbito | Revisar la declaración y el bloque |
| `x is not a function` | La variable no es una función | Comprobar el tipo y el nombre del método |
| `Unexpected token` | Falta una llave, un paréntesis o una coma | Mirar la línea indicada y la anterior |
| `Unexpected end of input` | Falta cerrar una llave o un paréntesis | Contar llaves desde el principio |
| `Assignment to constant variable` | Se intenta reasignar un `const` | Usar `let` o cambiar el contenido, no la referencia |
| `Cannot access 'x' before initialization` | Se usa una variable `let` o `const` antes de declararla | Mover la declaración arriba |
| `NaN` en una operación | Una conversión falló | Comprobar con `Number.isNaN` y revisar la entrada |
| `Maximum call stack size exceeded` | Recursión sin caso base | Añadir la condición de parada |
| `QuotaExceededError` | `localStorage` lleno | Guardar menos datos o usar IndexedDB |
| `SecurityError` | Acceso a un iframe de otro origen | Usar `postMessage` |
| `The operation is insecure` | Service worker en HTTP o `file://` | Servir en `localhost` o HTTPS |
| `Failed to register a ServiceWorker` | Ruta mal, archivo que no existe o ámbito incorrecto | Revisar la ruta y la consola |
| `event.preventDefault is not a function` | Se pasó el evento mal o se llamó a otro método | Revisar el parámetro del listener |
| `form.submit is not a function` | Un `input name="submit"` tapa el método | Renombrar el campo y usar `elements` |
| `forEach is not a function` | Es una `HTMLCollection`, no una `NodeList` | `Array.from(coleccion)` o un `for` clásico |
| `document is not defined` | Se está ejecutando en Node | Probar en el navegador |

### 10.3 Cómo depurar sin perder tiempo

1. **Leer el error entero.** La primera línea dice qué pasa; la segunda, en qué archivo y línea. El resto es la pila de llamadas.
2. **Reproducirlo con el caso más pequeño posible.** Si falla una lista de diez, probar con dos.
3. **Comprobar el tipo antes de usar el valor.** `console.log(typeof valor, valor)`.
4. **Sospechar del `null`.** Casi todos los errores de DOM empiezan con un elemento que no se encontró.
5. **Mirar el orden.** ¿El script se ejecuta antes de que exista el elemento? ¿El listener se registró dos veces?
6. **Aislar.** Comentar bloques hasta que el error desaparezca. El último bloque comentado es el sospechoso.
7. **No cambiar cinco cosas a la vez.** Un cambio, una prueba.

### 10.4 Checklist antes de entregar

- La consola no muestra errores ni avisos al cargar.
- Todos los `id` que se buscan existen en el HTML.
- Los scripts llevan `defer` o están al final del `<body>`.
- Los formularios tienen `label`, `name` y `type` en los botones.
- Los datos del usuario se pintan con `textContent`, no con `innerHTML`.
- Se prueba con teclado: Tab, Enter, Escape.
- Se prueba con la ventana estrecha y con el móvil simulado.
- Se prueba sin conexión si hay service worker.
- Las rutas son relativas y funcionan al mover la carpeta.
- No hay `debugger`, `alert` de prueba ni `console.log` olvidados en la versión final.
- El HTML generado valida en el W3C Nu.
- No hay contraseñas, tokens ni datos personales en el código ni en `localStorage`.

## 11. Retos para practicar

No están resueltos a propósito. Cada uno tiene los requisitos y una pista. Si sale, se ha entendido; si no, se vuelve al apartado correspondiente.

### 11.1 Contador con límite

**Qué tiene que hacer.** Un número en pantalla, un botón `+1` y un botón `Reiniciar`. Al llegar a 10, el botón de sumar se desactiva. Al reiniciar, vuelve a 0 y se activa.

**Pista.** Estado en una variable `let`, función `pintar()` que actualiza el `textContent` y el `disabled`. Los listeners van con `addEventListener`.

**Se considera bien si.** No se puede pasar de 10, el botón se desactiva de verdad y el reinicio deja el estado limpio.

### 11.2 Lista de tareas con localStorage

**Qué tiene que hacer.** Un campo de texto, un botón `Añadir` y una lista. Cada tarea tiene un botón de borrar. Las tareas sobreviven al recargar. Si no hay tareas, se muestra un mensaje de lista vacía.

**Pista.** Array de objetos `{ id, texto, hecha }`, `JSON.stringify` para guardar y `JSON.parse` para leer. Para borrar, delegación en el `<ul>` con `closest("button")`.

**Se considera bien si.** Se añaden, se borran, se recargan y no se duplican los listeners. El `id` se genera con `Date.now()` o un contador.

### 11.3 Formulario de matrícula

**Qué tiene que hacer.** Nombre, DNI, correo, edad, módulos con checkboxes y aceptación de condiciones. Validación propia con mensajes debajo de cada campo. Si todo está bien, se muestra un resumen y se guarda en `localStorage`.

**Pista.** `novalidate`, `preventDefault`, `trim`, `Number`, `checked`, `querySelectorAll('input[name="modulos"]:checked')`. El DNI se puede comprobar con `pattern` o con una función.

**Se considera bien si.** El foco va al primer error, los mensajes se limpian al reintentar, no se recarga la página y el resumen no usa `innerHTML`.

### 11.4 Galería con modal y delegación

**Qué tiene que hacer.** Una galería de tarjetas con imagen y título. Al pulsar una tarjeta se abre un `<dialog>` con el título y una descripción. Se cierra con el botón, con Escape o pulsando fuera.

**Pista.** Guardar los datos en `data-*`, un solo listener en el contenedor, `closest(".tarjeta")`, `showModal()` y el evento `close`. Para cerrar al pulsar fuera, comparar `evento.target` con el diálogo.

**Se considera bien si.** Funciona con tarjetas creadas después, no se registra un listener por tarjeta y el diálogo se puede cerrar con teclado.

### 11.5 Cronómetro

**Qué tiene que hacer.** Mostrar `mm:ss`, con botones `Iniciar`, `Parar` y `Reiniciar`. Al parar se congela; al reiniciar vuelve a `00:00`.

**Pista.** `setInterval` guarda el identificador, `clearInterval` lo cancela. El tiempo se cuenta con `Date.now()` o con un contador de segundos. Formatear con `padStart(2, "0")`.

**Se considera bien si.** Pulsar `Iniciar` dos veces no crea dos intervalos, `Parar` no deja el temporizador corriendo y el formato siempre tiene dos cifras.

### 11.6 Modo oscuro persistente

**Qué tiene que hacer.** Un botón que cambia entre tema claro y oscuro. La elección se guarda y se recupera al recargar. Si no hay preferencia guardada, se respeta la del sistema.

**Pista.** `document.body.classList.toggle("oscuro")`, `localStorage`, `matchMedia("(prefers-color-scheme: dark)")`. El CSS define las variables de color en `:root` y en `.oscuro`.

**Se considera bien si.** No parpadea en exceso al cargar, el botón cambia de texto y la preferencia sobrevive a la recarga.

### 11.7 Convertir una práctica en PWA

**Qué tiene que hacer.** Coger la lista de tareas o el formulario y añadirle manifiesto, iconos, `sw.js` y `offline.html`. Tiene que abrirse sin conexión y mostrar la página de aviso cuando no hay caché.

**Pista.** Servir en `localhost`, registrar el service worker en `load`, precachear el app shell, cambiar la versión del caché al modificar archivos y probar con DevTools en offline.

**Se considera bien si.** La primera carga con red instala el service worker, la segunda carga sin red abre la página, el formulario o la lista siguen funcionando con los datos locales y el caché viejo se borra al subir la versión.

Con esto se puede montar una página completa: estructura, datos, eventos, formulario y funcionamiento sin conexión. Lo que queda después son las APIs de red y la comunicación con el servidor, que es el siguiente bloque del módulo.

