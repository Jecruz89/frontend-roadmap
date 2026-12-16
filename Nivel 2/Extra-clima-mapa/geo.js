// geo.js: obtener la ubicación del usuario

export function obtenerUbicacion() {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("Tu navegador no soporta geolocalización"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      },
      (err) => {
        const mensaje = {
          1: "Denegaste el permiso de ubicación",
          2: "No se puede determinar tu ubicación",
          3: "Se agotó el tiempo esperando tu ubicación",
        };
        reject(new Error(mensaje[err.code] ?? "Error de ubicación"));
      },
      { timeout: 10000 }
    );
  });
}
