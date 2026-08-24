// 1. Capturar elementos de HTML
const inputTarea = document.getElementById("input-tarea");
const btnAgregar = document.getElementById("btn-agregar");
const listaTareas = document.getElementById("lista-tareas");
const contador = document.getElementById("contador");

// 2. Array que guarda todas las tareas en la memoria
let tareas = [];

// 3. Función para agregar una tarea nueva
function agregarTarea() {
  //Leer el texto del input y eliminar espacio al inicio y al final
  const texto = inputTarea.value.trim();

  // Validar que no esté vacío
  if (texto === "") {
    inputTarea.focus();
    return;
  }

  // Crear el objeto tarea
  const tarea = {
    id: Date.now(), // número único basado en la fecha y hora actual
    texto: texto,
    completada: false,
  };

  // Agregar al array
  tareas.push(tarea);

  // Dibujar en el DOM
  renderizarTarea(tarea);

  // Actualizar el contador
  actualizarContador();

  // Guardar en localStorage
  guardarEnStorage();

  // Limpiar el input y poner el foco de nuevo
  inputTarea.value = "";
  inputTarea.focus();
}

// 4. Funcion para dibujar una tera en el DOM
function renderizarTarea(tarea) {
  // Crear el <li>
  const li = document.createElement("li");
  li.classList.add("tarea-item");
  li.dataset.id = tarea.id;

  // Si ya estaba completada, agregar la clase
  if (tarea.completada) {
    li.classList.add("completada");
  }

  // Construir el HTML interno del li
  li.innerHTML = `
    <span class="tarea-texto">${tarea.texto}</span>
    <div class="tarea-botones">
      <button class="btn-completar">✓</button>
      <button class="btn-eliminar">x</button>
    </div>
  `;

  // Agregar el li a la lista en el DOM
  listaTareas.appendChild(li);
}

// 5. Función para actualizar el contrador de tareas pendientes
function actualizarContador() {
  // Contar cuántas tareas NO están completadas
  const pendientes = tareas.filter((tarea) => !tarea.completada).length;

  // Actualizar el texto del contador
  if (pendientes === 0) {
    contador.textContent = "🎉 ¡No tienes tareas pendientes!";
  } else if (pendientes === 1) {
    contador.textContent = "tienes 1 tarea pendiente";
  } else {
    contador.textContent = `${pendientes} tareas pendientes`;
  }
}

// 6. Función para guardar las tareas en LocalStorage
function guardarEnStorage() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

// 7. Función para cargar tareas guardadas en localStorage
function cargarDeStorage() {
  // Leer las tareas guardadas
  const tareasGuardadas = localStorage.getItem("tareas");

  // Si hay tareas guardadas, cargalas
  if (tareasGuardadas) {
    tareas = JSON.parse(tareasGuardadas);
    tareas.forEach((tarea) => renderizarTarea(tarea));
  }

  // Actualizar el contador
  actualizarContador();
}

// 8. Event delegation - un solo evento para completar y eliminar
listaTareas.addEventListener("click", function (e) {
  //Encontrar el li del botón clickeado
  const li = e.target.closest(".tarea-item");
  if (!li) return;

  // obtener el id de la tarea
  const id = Number(li.dataset.id);

  // Si clickeo el botón completar
  if (e.target.classList.contains("btn-completar")) {
    // Cambiar el estado en el array
    tareas = tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea,
    );

    // Cambiar la clase en el DOM
    li.classList.toggle("completada");

    // Guardar y actualizar contador
    guardarEnStorage();
    actualizarContador();
  }

  // Si clickeó el botón eliminar
  if (e.target.classList.contains("btn-eliminar")) {
    //Eliminar del array
    tareas = tareas.filter((tarea) => tarea.id !== id);

    // Eliminar del DOM con animación
    li.style.opacity = "0";
    setTimeout(() => li.remove(), 300);

    // Guardar y actualizar contador
    guardarEnStorage();
    actualizarContador();
  }
});

// 9. Evento del botón agregar
btnAgregar.addEventListener("click", agregarTarea);

// 10. Evento del teclado - agregar con Enter
inputTarea.addEventListener("keydown", function (e) {
  if (e.key === "Enter") agregarTarea();
});

// 11.Arrancar la app cargando las tareas guardadas
cargarDeStorage();
