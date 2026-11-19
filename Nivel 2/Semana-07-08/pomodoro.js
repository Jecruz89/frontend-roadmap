// 1. Referencia al DOM
const tiempoDisplay = document.getElementById("tiempo");
const btnIniciar = document.getElementById("btn-iniciar");
const btnPausar = document.getElementById("btn-pausar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const contadorPomodoros = document.getElementById("contador-pomodoros");
const modosBtns = document.querySelectorAll(".modo-btn");

// 2. Estado del Timer
let tiempoRestante = 1500; // Segundos 25 minutos en segundos
let tiempoModo = 1500; //tiempo del modo actual para reiniciar
let intervaloId = null; // nul = timer detenido
let corriendo = false; // true = timer activo
let pomodoros = 0; // Contador de pomodoros completados

// 3. Funciones para formatear número con ceros a la izquierda
function formatear(numero) {
  return String(numero).padStart(2, "0");
}

// 4. Función para nmostrar el tiempo en pantalla
function actualizarDisplay() {
  const minutos = Math.floor(tiempoRestante / 60);
  const segundos = tiempoRestante % 60;

  const texto = `${formatear(minutos)}:${formatear(segundos)}`;

  tiempoDisplay.textContent = texto;
  document.title = `${texto} - Pomodoro Timer`;
}

actualizarDisplay();

// 5. Función que se ejecuta cada segundo
function tick() {
  tiempoRestante--;
  actualizarDisplay();

  if (tiempoRestante <= 0) {
    terminar();
  }
}

// 6. Función para iniciarl el timer
function iniciar() {
  // si ya está corriendo, no crear otro intervalo
  if (corriendo) return;

  corriendo = true;
  intervaloId = setInterval(tick, 1000);

  // Ajustar los botones
  btnIniciar.disabled = true;
  btnPausar.disabled = false;
}

// 7. función para pausar el timer
function pausar() {
  clearInterval(intervaloId);
  intervaloId = null;
  corriendo = false;

  // Ajustar los botones
  btnIniciar.disabled = false;
  btnPausar.disabled = true;
  btnIniciar.textContent = "▶ Reanudar";
}

// 8. Función cuando el tiempo llega a 0
function terminar() {
  clearInterval(intervaloId);
  intervaloId = null;
  corriendo = false;
  tiempoRestante = 0;
  actualizarDisplay();

  // Solo cuenta como pomodoro completado si era el modo de trabajo (25 minutos)
  if (tiempoModo === 1500) {
    pomodoros++;
    contadorPomodoros.textContent = `🍅 Pomodoros completados: ${pomodoros}`;
  }

  //Restaurar los botones
  btnIniciar.disabled = false;
  btnPausar.disabled = true;
  btnIniciar.textContent = "▶ Iniciar";

  // Avisar al usuario
  notificar("¡Tiempo!", "El temporizador ha terminado.");
}

// 9. Función para notificar con el navegador
function notificar(titulo, mensaje) {
  if (Notification.permission === "granted") {
    new Notification(titulo, { body: mensaje });
  }
}

// 10. Función para reinciar el timer al mismo tiempo del modo actual
function reiniciar() {
  clearInterval(intervaloId);
  intervaloId = null;
  corriendo = false;

  tiempoRestante = tiempoModo;
  actualizarDisplay();

  btnIniciar.disabled = false;
  btnPausar.disabled = true;
  btnIniciar.textContent = "▶ Iniciar";
}

// 11. Función para cambiar entre podorodo y descanso
function cambiarModo(btn) {
  // Quitar Avtive de todos y ponerlo solo en el botón elegido
  modosBtns.forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  // Leer el tiempo del atributo data-tiempo del botón
  tiempoModo = Number(btn.dataset.tiempo);

  // Reiniciar con el nuevo tiempo
  reiniciar();
}

// 12. Pedir permisos para notificaciones
function pedirPermiso() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
}

// 13. Conectar los botoneos con sus funciones
btnIniciar.addEventListener("click", () => {
  pedirPermiso();
  iniciar();
});
btnPausar.addEventListener("click", pausar);
btnReiniciar.addEventListener("click", reiniciar);

// 14. Un evento por cada botón de modo
modosBtns.forEach((btn) => {
  btn.addEventListener("click", () => cambiarModo(btn));
});
