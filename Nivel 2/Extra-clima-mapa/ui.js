const inputCiudad = document.getElementById("input-ciudad");
const btnBuscar = document.getElementById("btn-buscar");
const estado = document.getElementById("estado");
const resultado = document.getElementById("resultado");
const nombreCiudad = document.getElementById("nombre-ciudad");
const temperatura = document.getElementById("temperatura");
const detalles = document.getElementById("detalles");
const hora = document.getElementById("hora");
const btnUbicacion = document.getElementById("btn-ubicacion");
const distancia = document.getElementById("distancia");
const tarjetaMapa = document.getElementById("tarjeta-mapa");

const DESCRIPCIONES = {
  0: "☀️ Despejado",
  1: "🌤️ Mayormente despejado",
  2: "⛅ Parcialmente nublado",
  3: "☁️ Nublado",
  45: "🌫️ Niebla",
  48: "🌫️ Niebla con escarcha",
  51: "🌦️ Llovizna ligera",
  53: "🌦️ Llovizna",
  55: "🌧️ Llovizna intensa",
  61: "🌧️ Lluvia ligera",
  63: "🌧️ Lluvia",
  65: "🌧️ Lluvia fuerte",
  71: "🌨️ Nieve ligera",
  73: "🌨️ Nieve",
  75: "❄️ Nieve fuerte",
  80: "🌦️ Chubascos",
  81: "🌧️ Chubascos fuertes",
  82: "⛈️ Chubascos violentos",
  95: "⛈️ Tormenta",
  96: "⛈️ Tormenta con granizo",
  99: "⛈️ Tormenta fuerte con granizo",
};

export function leerCiudad() {
  return inputCiudad.value.trim();
}

export function mostrarEstado(texto) {
  estado.textContent = texto;
}

export function ocultarResultado() {
  resultado.classList.add("oculto");
  tarjetaMapa.classList.add("oculto");
}

export function bloquearBoton(bloqueado) {
  btnBuscar.disabled = bloqueado;
}

export function mostrarClima(
  { name, country },
  { temperature_2m, relative_humidity_2m, wind_speed_10m, weather_code }
) {
  nombreCiudad.textContent = `${name}, ${country}`;
  temperatura.textContent = `${Math.round(temperature_2m)}°C`;

  const descripcion = DESCRIPCIONES[weather_code] ?? "🌡️ Sin descripción";

  detalles.textContent = `${descripcion} · 💧 ${relative_humidity_2m}% · 💨 ${wind_speed_10m} km/h`;

  resultado.classList.remove("oculto");
  tarjetaMapa.classList.remove("oculto");
}

export function alBuscar(manejador) {
  btnBuscar.addEventListener("click", manejador);
  inputCiudad.addEventListener("keydown", (e) => {
    if (e.key === "Enter") manejador();
  });
}

export function mostrarHora(texto) {
  hora.textContent = `🕒 ${texto}`;
}

export function alPedirUbicacion(manejador) {
  btnUbicacion.addEventListener("click", manejador);
}

export function mostrarDistancia(texto) {
  distancia.textContent = texto;
}
