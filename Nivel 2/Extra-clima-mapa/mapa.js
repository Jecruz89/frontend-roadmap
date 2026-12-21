// mapa.js: todo lo que tiene que ver con el mapa

let mapa = null;
let marcador = null;
let marcadorOrigen = null;
let linea = null;
let lineaRuta = null;

export function mostrarMapa(latitud, longitud, titulo, origen = null, ruta = null) {
  if (!mapa) {
    mapa = L.map("mapa");

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(mapa);
  }

  mapa.invalidateSize();

  // Limpiar lo anterior
  if (marcador) marcador.remove();
  if (marcadorOrigen) marcadorOrigen.remove();
  if (linea) linea.remove();
  if (lineaRuta) lineaRuta.remove();
  marcadorOrigen = null;
  linea = null;
  lineaRuta = null;

  // Destino
  marcador = L.marker([latitud, longitud])
    .addTo(mapa)
    .bindPopup(titulo)
    .openPopup();

  if (!origen) {
    mapa.setView([latitud, longitud], 11);
    return;
  }

  // Tu posición
  marcadorOrigen = L.circleMarker([origen.latitude, origen.longitude], {
    radius: 8,
    color: "#192854",
    fillColor: "#4993cc",
    fillOpacity: 1,
  })
    .addTo(mapa)
    .bindPopup("📍 Tú estás aquí");

  if (ruta) {
    // Ruta real por carretera
    lineaRuta = L.polyline(ruta, { color: "#4993cc", weight: 5 }).addTo(mapa);
    mapa.fitBounds(lineaRuta.getBounds(), { padding: [40, 40] });
  } else {
    // Sin ruta: línea recta punteada
    linea = L.polyline(
      [
        [origen.latitude, origen.longitude],
        [latitud, longitud],
      ],
      { color: "#6eb400", weight: 3, dashArray: "8 8" },
    ).addTo(mapa);
    mapa.fitBounds(linea.getBounds(), { padding: [40, 40] });
  }
}