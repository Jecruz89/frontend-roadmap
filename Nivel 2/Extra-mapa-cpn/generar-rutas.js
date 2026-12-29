const KM0 = { latitude: 14.642, longitude: -90.513 };

const DESTINOS = [
  { id: "santo-tomas", latitude: 15.7, longitude: -88.61 },
  { id: "terminal-ferroviaria", latitude: 15.73352, longitude: -88.60431 },
  { id: "epq", latitude: 13.9256, longitude: -90.7861 },
];

const btn = document.getElementById("btn");
const estado = document.getElementById("estado");
const salida = document.getElementById("salida");

const pausa = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function rutaDe(destino) {
  // OSRM usa longitud, latitud
  const coordenadas =
    `${KM0.longitude},${KM0.latitude};` +
    `${destino.longitude},${destino.latitude}`;

  const url =
    `https://router.project-osrm.org/route/v1/driving/${coordenadas}` +
    `?overview=simplified&geometries=geojson`;

  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);

  const datos = await respuesta.json();
  if (datos.code !== "Ok" || !datos.routes?.length) {
    throw new Error(`Sin ruta para ${destino.id}`);
  }

  const { distance, duration, geometry } = datos.routes[0];

  return {
    km: Math.round(distance / 100) / 10,
    segundos: Math.round(duration),
    // Leaflet usa [lat, lon]; redondeamos a 4 decimales para que pese menos
    puntos: geometry.coordinates.map(([lon, lat]) => [
      Number(lat.toFixed(4)),
      Number(lon.toFixed(4)),
    ]),
  };
}

async function generar() {
  btn.disabled = true;
  const resultado = {};

  try {
    for (const destino of DESTINOS) {
      estado.textContent = `⌛️ Calculando ${destino.id}...`;
      resultado[destino.id] = await rutaDe(destino);
      await pausa(1000); // cortesia con el servidor público
    }

    salida.value = `const RUTAS = ${JSON.stringify(resultado)};`;
    estado.textContent = "✅ Listo. Copia el contenido del cuadro.";
  } catch (error) {
    estado.textContent = `❌ ${error.message}`;
  } finally {
    btn.disabled = false;
  }
}

btn.addEventListener("click", generar);
