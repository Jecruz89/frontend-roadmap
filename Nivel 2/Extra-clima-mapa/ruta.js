// ruta.js: ruta por carretera con OSRM

export async function obtenerRuta(origen, destino) {
  // ¡Atención! OSRM usa longitud, latitud (al revés que Leafflet)
  const coordenadas =
    `${origen.longitude},${origen.latitude};` +
    `${destino.longitude},${destino.latitude}`;

  const url =
    `https://router.project-osrm.org/route/v1/driving/${coordenadas}` +
    `?overview=simplified&geometries=geojson`;

  try {
    const respuesta = await fetch(url, { signal: AbortSignal.timeout(8000) });
    const datos = await respuesta.json();

    if (datos.code !== "Ok" || !datos.routes?.length) return null;

    const { distance, duration, geometry } = datos.routes[0];

    return {
      km: distance / 1000,
      segundos: duration,
      // GeoJSON trae [lon, lat]; Leaflet necesita [lat, lon]
      puntos: geometry.coordinates.map(([lon, lat]) => [lat, lon]),
    };
  } catch {
    return null; // sin ruta o sin conexión la app sigue funcionando
  }
}

export function formatearDuracion(segundos) {
  const totalMinutos = Math.round(segundos / 60);
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;

  return horas > 0 ? `${horas} h ${minutos} min` : `${minutos} min`;
}
