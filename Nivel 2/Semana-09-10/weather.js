// 1. Referencia al DOM
const inputCiudad = document.getElementById("input-ciudad");
const btnBuscar = document.getElementById("btn-buscar");
const estado = document.getElementById("estado");
const resultado = document.getElementById("resultado");
const nombreCiudad = document.getElementById("nombre-ciudad");
const temperatura = document.getElementById("temperatura");
const detalles = document.getElementById("detalles");

// 2. URLs bas de las dos APIs
const URL_GEOCODING = "https://geocoding-api.open-meteo.com/v1/search";
const URL_CLIMA = "https://api.open-meteo.com/v1/forecast";

// 3. Traducción de los cídogos de clima a texto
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

// 4. Convertir el nombre de una ciudad en coordenadas
async function geocodificar(ciudad) {
  const url = `${URL_GEOCODING}?name=${encodeURIComponent(ciudad)}&count=1&language=es`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`Error del servidor (${respuesta.status})`);
  }

  const datos = await respuesta.json();

  // Si la ciudad no existe, la API no devuelve "results"
  if (!datos.results || datos.results.length === 0) {
    throw new Error("No encontré esa ciudad");
  }

  return datos.results[0]; // Devuelvo el primer resultado
}

// 5. Pedir el clima actual a partir de coordenadas
async function obtenerClima(latitud, longitud) {
  const url =
    `${URL_CLIMA}?latitude=${latitud}&longitude=${longitud}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`Error del servidor (${respuesta.status})`);
  }

  const datos = await respuesta.json();
  return datos.current;
}

// 6. Dibujar el clima en la pantalla
function mostrarClima(lugar, clima) {
  nombreCiudad.textContent = `${lugar.name}, ${lugar.country}`;
  temperatura.textContent = `${Math.round(clima.temperature_2m)}°C`;

  const descripcion = DESCRIPCIONES[clima.weather_code] || "🌡️ Sin descripción";

  detalles.textContent = `${descripcion} · 💧 ${clima.relative_humidity_2m}% · 💨 ${clima.wind_speed_10m} km/h`;

  resultado.classList.remove("oculto");
}

// 7. Función principal: junta todo el proceso
async function buscarClima() {
  const ciudad = inputCiudad.value.trim();

  // validar que no esté vacío
  if (ciudad === "") {
    estado.textContent = "⚠️ Escribe el nombre de una ciudad";
    resultado.classList.add("oculto");
    return;
  }

  //Estado: cargado
  estado.textContent = "⏳ Cargando...";
  resultado.classList.add("oculto");
  btnBuscar.disabled = true;

  try {
    const lugar = await geocodificar(ciudad);
    const clima = await obtenerClima(lugar.latitude, lugar.longitude);

    mostrarClima(lugar, clima);
    estado.textContent = "";
  } catch (error) {
    // Estado Error
    estado.textContent = `❌ ${error.message}`;
  } finally {
    btnBuscar.disabled = false;
  }
}

// 8. Eventos
btnBuscar.addEventListener("click", buscarClima);

inputCiudad.addEventListener("keydown", (e) => {
  if (e.key === "Enter") buscarClima();
});
