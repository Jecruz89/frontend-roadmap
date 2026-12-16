// mapa.js: todo lo que tiene que ver con el mapa

let mapa = null;
let marcador = null;

export function mostrarMapa(latitud, longitud, titulo) {
  // Crear el mapa solo la primera vez
  if (!mapa) {
    mapa = L.map("mapa");

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: `&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>`,
    }).addTo(mapa);
  }

  // El contenedor estaba oculto: hay que decirle que recalcule su tamaño
  mapa.invalidateSize();
  mapa.setView([latitud, longitud], 11);

  // Quitar el marcador anterior y poner el nuevo
  if (marcador) marcador.remove();

  marcador = L.marker([latitud, longitud])
    .addTo(mapa)
    .bindPopup(titulo)
    .openPopup();
}
