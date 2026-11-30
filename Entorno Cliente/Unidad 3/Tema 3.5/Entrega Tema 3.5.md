## Cómo está organizado

La actividad 3.5.1 cabe en una sola página. El formulario vive dentro de un
`<dialog>` en el propio HTML, así que no hace falta crear ni destruir el modal por
JavaScript: solo abrirlo y cerrarlo.

```
index.html
css/estilos.css
js/app.js
```

## La tabla y el diálogo

La tabla arranca con el `<tbody>` vacío. Las columnas son las cuatro que pide el
enunciado: ID, nombre completo, especialidad y fecha de cita.

El diálogo contiene un `<form method="dialog">`. Ese `method` es lo que hace que
el formulario cierre el diálogo al enviarse sin recargar la página.

![El modal abierto con los campos vacíos](capturas/35-1-modal.png)

## Alta de un paciente

Al pulsar **Registrar nuevo paciente** se llama a `showModal()`, no a `show()`.
La diferencia importa: `showModal()` bloquea el resto del documento, pone la capa
de `::backdrop` detrás y atrapa el foco dentro. Con `show()` el usuario podría
seguir tocando la página de atrás.

Al guardar, el navegador ya ha validado los campos porque llevan `required`.
Después:

1. Leo los valores con `new FormData(form)`.
2. Creo la fila con `createElement` y `textContent`.
3. El identificador sale de un contador y se rellena con
   `String(n).padStart(3, "0")`, así que el primero es `P-001`.

![La cita ya insertada en la tabla](capturas/35-2-tabla.png)

## El botón Cancelar

Cancelar es un `button` de tipo `submit` con el atributo `formnovalidate`. Sin
ese atributo, el navegador intentaría validar los campos obligatorios antes de
cerrar y no dejaría cancelar con el formulario vacío. No es un botón
`type="button"`: al llevar `value="cancelar"` deja ese valor en
`dialog.returnValue`, y así se distingue de un guardado.

## El aviso con la Notification API

Cuando la cita se guarda, `avisarCitaGuardada()` comprueba
`("Notification" in window)`, mira `Notification.permission` y, si está en
`"default"`, llama a `requestPermission()`. La llamada va dentro del propio clic
de guardar porque el navegador exige una acción del usuario para conceder el
permiso.

Si el permiso queda en `granted`, se crea `new Notification(...)` con el nombre y
el identificador. Si está denegado o el navegador no la soporta, el aviso se
queda escrito en el visor de la página. En la prueba en headless el permiso se
concedió desde el contexto del navegador y el estado terminó en «Notificación
enviada al sistema».

## Comprobaciones

- El diálogo está cerrado al cargar y se abre con `showModal()`.
- Con los campos vacíos el navegador no deja guardar.
- Guardar inserta una fila con `P-001` y la fecha en formato `dd/mm/aaaa`.
- Cancelar con todo vacío cierra el diálogo y no añade ninguna fila.
- La X cierra con `modal.close()` y tampoco inserta nada.
- Al reabrir el formulario, los campos están limpios.
- La consola no muestra errores.
