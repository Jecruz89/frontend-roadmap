// 1. Array de preguntas
const preguntas = [
  {
    texto: "¿Cuál es la capital de Guatemala?",
    opciones: ["Antigua", "Guatemala City", "Quetzaltenango", "Cobán"],
    correcta: 1,
  },
  {
    texto: "¿Qué método agrega un elemento al final de un array?",
    opciones: [".shift()", ".unshift()", ".push()", ".pop()"],
    correcta: 2,
  },
  {
    texto: "¿Qué devuelve typeof 'Hola'?",
    opciones: ["string", "text", "char", "number"],
    correcta: 0,
  },
  {
    texto: "¿Cuál NO es un tipo de dato en JavaScript?",
    opciones: ["boolean", "number", "character", "undefined"],
    correcta: 2,
  },
  {
    texto: "¿Qué hace el método .map()?",
    opciones: [
      "Filtra elementos de un array",
      "Transforma cada elemento devolviendo un array nuevo",
      "Busca un elemento en el array",
      "Ordena el array",
    ],
    correcta: 1,
  },
];

// 2. Estado del juego
let preguntaActual = 0; // índice de la pregunta que se muestra
let puntaje = 0; // cuántas respondió correctamente
let respondida = false; // evita que el usuario haga clic dos veces
let preguntasMezcladas = []; // copia mezclada del array original

// 3. Capturar elementos del HTML
const pantallaQuiz = document.getElementById("pantalla-quiz");
const pantallaResultado = document.getElementById("pantalla-resultado");
const textoPregunta = document.getElementById("texto-pregunta");
const contenedorOpciones = document.getElementById("opciones");
const feedback = document.getElementById("feedback");
const progreso = document.getElementById("progreso");
const barraRelleno = document.getElementById("barra-relleno");
const tituloResultado = document.getElementById("titulo-resultado");
const puntajeFinal = document.getElementById("puntaje-final");
const mensajeResultado = document.getElementById("mensaje-resultado");
const btnReiniciar = document.getElementById("btn-reiniciar");

// 4. Función para mezclar un array aleatoriamente
function mezclar(array) {
  const arr = [...array]; // copia el array sin modificar el original
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]; //swap - Intercambia posiciones
  }
  return arr;
}

// 5. Función para inciar o reiniciar el quiz
function iniciarQuiz() {
  // Resetear el estado
  preguntaActual = 0;
  puntaje = 0;
  respondida = false;

  //Mezclar las preguntas
  preguntasMezcladas = mezclar(preguntas);

  // Mostrar pantalla del quiz y ocultar resultado
  pantallaQuiz.classList.remove("oculto");
  pantallaResultado.classList.add("oculto");

  // Mostrar la primera pregunta
  mostrarPregunta();
}

// 6. Función para mostrar la pregunta actual en el DOM
function mostrarPregunta() {
  // Limpiar opciones anteriores
  feedback.textContent = "";
  contenedorOpciones.innerHTML = "";
  respondida = false;

  // Obtener la pregunta actual del array mezclado
  const pregunta = preguntasMezcladas[preguntaActual];

  // Actualizar el texto de la pregunta
  textoPregunta.textContent = pregunta.texto;

  //Actualizar el proceso
  const numero = preguntaActual + 1;
  const total = preguntasMezcladas.length;
  progreso.textContent = `Pregunta ${numero} de ${total}`;

  // Actualizar la barra de progreso
  const porcentaje = (preguntaActual / total) * 100;
  barraRelleno.style.width = `${porcentaje}%`;

  // Crear un botón por cada opción
  pregunta.opciones.forEach((opcion, indice) => {
    const btn = document.createElement("button");
    btn.classList.add("opcion-btn");
    btn.textContent = opcion;
    btn.addEventListener("click", () => verificarRespuesta(indice));
    contenedorOpciones.appendChild(btn);
  });
}

// 7. Función para verificar si la respuesta es correcta
function verificarRespuesta(indiceElegido) {
  // si ya respondió, ignorar el clic
  if (respondida) return;
  respondida = true;

  // Obtener la pregunta actual
  const pregunta = preguntasMezcladas[preguntaActual];

  // Obtener todos los botones de opciones
  const botones = contenedorOpciones.querySelectorAll(".opcion-btn");

  // Marcar la opci+on correta siemore en verde
  botones[pregunta.correcta].classList.add("correcta");

  // Verificar si acertó
  if (indiceElegido === pregunta.correcta) {
    puntaje++;
    feedback.textContent = "✅ ¡Correcto!";
    feedback.style.color = "#6eb400";
  } else {
    // Marcar opción en rojo
    botones[indiceElegido].classList.add("incorrecta");
    feedback.textContent = `❌ Incorrecto, la respuesta era ${pregunta.opciones[pregunta.correcta]}`;
    feedback.style.color = "#ff3b5c";
  }

  // Esperar 2 segundos y pasar a la siguiente pregunta
  setTimeout(siguientePregunta, 2000);
}

// 8. Función para avanzar a la siguiente pregunta
function siguientePregunta() {
  preguntaActual++;

  if (preguntaActual < preguntasMezcladas.length) {
    mostrarPregunta();
  } else {
    mostrarResultado();
  }
}

// 9. Función para mostrar el resultado final
function mostrarResultado() {
  // Ocultar Quiz y mostrar resultado
  pantallaQuiz.classList.add("oculto");
  pantallaResultado.classList.remove("oculto");

  // Calcular Porcentaje
  const total = preguntasMezcladas.length;
  const porcentaje = Math.round((puntaje / total) * 100);

  // ACtualizar la barra al 100%
  barraRelleno.style.width = "100%";

  // Mostrar Puntaje
  puntajeFinal.textContent = `${puntaje} de ${total} correctas (${porcentaje}%)`;

  // Título y mensaje según el resultado
  if (porcentaje === 100) {
    tituloResultado.textContent = "🏆 ¡Perfecto!";
    mensajeResultado.textContent =
      "Dominaste todas las preguntas. ¡Eres un crack!";
    tituloResultado.style.color = "#6eb400";
  } else if (porcentaje >= 60) {
    tituloResultado.textContent = "👍 ¡Buen trabajo!";
    mensajeResultado.textContent =
      "Vas por buen camino. Repasa las que fallaste.";
    tituloResultado.style.color = "#4993cc";
  } else {
    tituloResultado.textContent = "💪 ¡Sigue practicando!";
    mensajeResultado.textContent = "No te rindas. Cada intento te hace mejor.";
    tituloResultado.style.color = "#ff3b5c";
  }
}

// 10. Evento del botón reiniciar
btnReiniciar.addEventListener("click", iniciarQuiz);

// 11. Arrancar el Quiz
iniciarQuiz();
