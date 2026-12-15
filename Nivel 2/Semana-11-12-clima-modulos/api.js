// api.js: todo lo que habla con internet

const URL_GEOCODING = "https://geocoding-api.open-meteo.com/v1/search";
const URL_CLIMA = "https://api.open-meteo.com/v1/forecast";

export async function geocodificar(ciudad) {
  const url = `${URL_GEOCODING}?name=${encodeURIComponent(ciudad)}&count=1&language=es`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`Error del servidor (${respuesta.status})`);
  }

  const datos = await respuesta.json();

  // Optional chaning: si "results" no existe, no da error
  if (!datos.results?.length) {
    throw new Error("Ciudad no encontrada");
  }

  return datos.results[0];
}

export async function obtenerClima(latitud, longitud) {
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
