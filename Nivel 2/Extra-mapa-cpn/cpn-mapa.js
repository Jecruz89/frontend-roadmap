(function () {
  "use strict";

  // 1. Datos: ubicaciones fijas
  const KM0 = {
    nombre: "Km 0 · Palacio Nacional de la Cultura",
    latitude: 14.642,
    longitude: -90.513,
  };

  const RUTA_IMAGENES = "img/";

  const DESTINOS = [
    {
      id: "santo-tomas",
      nombre: "Puerto Nacional Santo Tomás de Castilla",
      imagen: "santo-tomas.webp",
      latitude: 15.7,
      longitude: -88.61,
    },
    {
      id: "terminal-ferroviaria",
      nombre: "Terminal Ferroviaria Puerto Barrios",
      imagen: "terminal-ferroviaria.webp",
      latitude: 15.73352,
      longitude: -88.60431,
    },
    {
      id: "epq",
      nombre: "Empresa Portuaria Quetzal",
      imagen: "epq.webp",
      latitude: 13.9256,
      longitude: -90.7861,
    },
  ];

  // Rutas generadas con OSRM el 22 de diciembre de 2026 archivo generar-rutas.html
  // Volver a generarlas 1 vez al año por cambio de carreteras
  const RUTAS = {
    "santo-tomas": {
      km: 297.8,
      segundos: 21269,
      puntos: [
        [14.6419, -90.5126],
        [14.6519, -90.5111],
        [14.6511, -90.4301],
        [14.7045, -90.397],
        [14.7053, -90.3793],
        [14.7321, -90.3617],
        [14.7446, -90.3208],
        [14.7675, -90.3172],
        [14.7884, -90.2834],
        [14.8041, -90.2896],
        [14.7825, -90.2281],
        [14.8069, -90.2042],
        [14.8059, -90.1644],
        [14.8458, -90.1315],
        [14.855, -90.0654],
        [14.8766, -90.0323],
        [14.9168, -90.0071],
        [14.9051, -89.9719],
        [14.9039, -89.914],
        [14.9224, -89.8986],
        [14.9289, -89.848],
        [14.9519, -89.832],
        [15.0945, -89.432],
        [15.1152, -89.4164],
        [15.1313, -89.3475],
        [15.1814, -89.3023],
        [15.2325, -89.2091],
        [15.257, -89.0915],
        [15.284, -89.0651],
        [15.2974, -89.0664],
        [15.335, -89.038],
        [15.3578, -89.0384],
        [15.3882, -89.0166],
        [15.4617, -88.9305],
        [15.4824, -88.8716],
        [15.5026, -88.8482],
        [15.5036, -88.815],
        [15.536, -88.7609],
        [15.5598, -88.6555],
        [15.5772, -88.6439],
        [15.5847, -88.5818],
        [15.6193, -88.5668],
        [15.6376, -88.5459],
        [15.6613, -88.5493],
        [15.6808, -88.5762],
        [15.6958, -88.58],
        [15.6871, -88.6071],
        [15.6998, -88.6099],
      ],
    },
    "terminal-ferroviaria": {
      km: 298.2,
      segundos: 21022,
      puntos: [
        [14.6419, -90.5126],
        [14.6519, -90.5111],
        [14.6511, -90.4301],
        [14.7045, -90.397],
        [14.7053, -90.3793],
        [14.7321, -90.3617],
        [14.7446, -90.3208],
        [14.7675, -90.3172],
        [14.7884, -90.2834],
        [14.8041, -90.2896],
        [14.7825, -90.2281],
        [14.8069, -90.2042],
        [14.8059, -90.1644],
        [14.8458, -90.1315],
        [14.855, -90.0654],
        [14.8766, -90.0323],
        [14.9168, -90.0071],
        [14.9051, -89.9719],
        [14.9039, -89.914],
        [14.9224, -89.8986],
        [14.9289, -89.848],
        [14.9519, -89.832],
        [15.0945, -89.432],
        [15.1152, -89.4164],
        [15.1313, -89.3475],
        [15.1814, -89.3023],
        [15.2325, -89.2091],
        [15.257, -89.0915],
        [15.284, -89.0651],
        [15.2974, -89.0664],
        [15.335, -89.038],
        [15.3578, -89.0384],
        [15.3882, -89.0166],
        [15.4617, -88.9305],
        [15.4824, -88.8716],
        [15.5026, -88.8482],
        [15.5036, -88.815],
        [15.536, -88.7609],
        [15.5598, -88.6555],
        [15.5772, -88.6439],
        [15.585, -88.5815],
        [15.6193, -88.5668],
        [15.6376, -88.5459],
        [15.6609, -88.5492],
        [15.6814, -88.5767],
        [15.7299, -88.5932],
        [15.7336, -88.6042],
      ],
    },
    epq: {
      km: 100.9,
      segundos: 6066,
      puntos: [
        [14.6419, -90.5126],
        [14.6243, -90.5224],
        [14.5943, -90.5579],
        [14.5755, -90.5719],
        [14.5493, -90.5787],
        [14.535, -90.5872],
        [14.5346, -90.5944],
        [14.5214, -90.5981],
        [14.4999, -90.6154],
        [14.5, -90.626],
        [14.4917, -90.6172],
        [14.4834, -90.6163],
        [14.4708, -90.6273],
        [14.4656, -90.6398],
        [14.4486, -90.6443],
        [14.4278, -90.6595],
        [14.4113, -90.6792],
        [14.4113, -90.6959],
        [14.4005, -90.7154],
        [14.3892, -90.7652],
        [14.3809, -90.7809],
        [14.3702, -90.7877],
        [14.3531, -90.7835],
        [14.3325, -90.7992],
        [14.3172, -90.8022],
        [14.2893, -90.7982],
        [14.2729, -90.775],
        [14.208, -90.7706],
        [14.1805, -90.7807],
        [14.13, -90.7829],
        [14.0564, -90.776],
        [13.9961, -90.7881],
        [13.9256, -90.7862],
      ],
    },
  };

  // 2. Referencias al DOM
  const contenedorPuertos = document.getElementById("cpn-puertos");
  const botonesPuerto = {};
  let destinoActual = null; // id del destino elegido o null

  // 3. MAPA
  const mapa = L.map("cpn-mapa");

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: `&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>`,
  }).addTo(mapa);

  function obtenerUbicacion() {
    return new Promise((resolve, reject) => {
      if (!("geolocation" in navigator)) {
        reject(new Error("Tu navegador no soporta geolocalización"));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) =>
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          }),
        (err) => {
          const mensajes = {
            1: "Denegaste el permiso de ubicación",
            2: "No se pudo determinar tu ubicación",
            3: "Se agotó el tiempo esperando tu ubicación",
          };
          reject(new Error(mensajes[err.code] ?? "Error de ubicación"));
        },
        { timeout: 10000 }
      );
    });
  }

  async function obtenerRuta(origen, destino) {
    // OSRM usa longitud,latitud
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
        puntos: geometry.coordinates.map(([lon, lat]) => [lat, lon]),
      };
    } catch {
      return null;
    }
  }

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
    80: "🌦️ Chubascos",
    81: "🌧️ Chubascos fuertes",
    82: "⛈️ Chubascos violentos",
    95: "⛈️ Tormenta",
    96: "⛈️ Tormenta con granizo",
    99: "⛈️ Tormenta fuerte con granizo",
  };

  async function obtenerClima(latitud, longitud) {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

    try {
      const respuesta = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!respuesta.ok) return null;

      const datos = await respuesta.json();
      return datos.current ?? null;
    } catch {
      return null;
    }
  }

  // 4. MARCADORES
  L.circleMarker([KM0.latitude, KM0.longitude], {
    radius: 10,
    color: "#192854",
    fillColor: "#6eb400",
    fillOpacity: 1,
  })
    .addTo(mapa)
    .bindPopup(KM0.nombre);

  const marcadores = {};

  DESTINOS.forEach((destino) => {
    marcadores[destino.id] = L.marker([destino.latitude, destino.longitude])
      .addTo(mapa)
      .bindPopup(destino.nombre);

    // Cada botón tiene su imagen de referencia
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cpn-puerto";
    btn.setAttribute("aria-pressed", "false");

    const img = document.createElement("img");
    img.src = RUTA_IMAGENES + destino.imagen;
    img.alt = ""; // decorativa: el nombre ya estará escrito abajo
    img.width = 800;
    img.height = 600;

    const nombre = document.createElement("span");
    nombre.textContent = destino.nombre;

    btn.append(img, nombre);
    btn.addEventListener("click", () => seleccionar(destino.id));

    contenedorPuertos.appendChild(btn);
    botonesPuerto[destino.id] = btn;
  });

  const info = document.getElementById("cpn-info");
  const infoGps = document.getElementById("cpn-info-gps");
  const btnUbicacion = document.getElementById("cpn-btn-ubicacion");
  const estado = document.getElementById("cpn-estado");
  const tarjeta = document.getElementById("cpn-tarjeta");
  const nombreDestino = document.getElementById("cpn-nombre");
  const temperatura = document.getElementById("cpn-temperatura");
  const detalles = document.getElementById("cpn-detalles");

  let lineaRecta = null;
  let lineaRuta = null;
  let miUbicacion = null;
  let marcadorUsuario = null;
  let lineaUsuario = null;
  let rutaUsuario = null;

  function formatearDuracion(segundos) {
    const totalMinutos = Math.round(segundos / 60);
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;

    return horas > 0 ? `${horas} h ${minutos} min` : `${minutos} min`;
  }

  // 5. Encuadrar los 4 puntos
  const todos = [KM0, ...DESTINOS].map((p) => [p.latitude, p.longitude]);
  mapa.fitBounds(todos, { padding: [40, 40] });

  const RADIO_TIERRA_KM = 6371;

  function aRadianes(grados) {
    return (grados * Math.PI) / 180;
  }

  function calcularDistancia(lat1, lon1, lat2, lon2) {
    const dLat = aRadianes(lat2 - lat1);
    const dLon = aRadianes(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(aRadianes(lat1)) *
        Math.cos(aRadianes(lat2)) *
        Math.sin(dLon / 2) ** 2;

    return RADIO_TIERRA_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  // 6. Mostrar el destino elegido
  function limpiarLineas() {
    [lineaRecta, lineaRuta, lineaUsuario, rutaUsuario].forEach((capa) => {
      if (capa) capa.remove();
    });
    lineaRecta = null;
    lineaRuta = null;
    lineaUsuario = null;
    rutaUsuario = null;
  }

  // Ajusta el zoom para que se vea todo lo dibujado
  function encuadrar() {
    const capas = [
      lineaRecta,
      lineaRuta,
      lineaUsuario,
      rutaUsuario,
      marcadorUsuario,
    ].filter(Boolean);

    mapa.fitBounds(L.featureGroup(capas).getBounds(), { padding: [60, 60] });
  }

  async function mostrarClima(destino) {
    tarjeta.classList.remove("cpn-oculto");
    nombreDestino.textContent = destino.nombre;
    temperatura.textContent = "…";
    detalles.textContent = "⌛️ Consultando el clima...";

    const actual = await obtenerClima(destino.latitude, destino.longitude);

    // Si mientras esperaba cambiaron de destino, descartar este resultado
    if (destinoActual !== destino.id) return;

    if (!actual) {
      temperatura.textContent = "—";
      detalles.textContent = "🌡️ Clima no disponible por el momento";
      return;
    }

    const descripcion =
      DESCRIPCIONES[actual.weather_code] ?? "🌡️ Sin descripción";

    temperatura.textContent = `${Math.round(actual.temperature_2m)}°C`;
    detalles.textContent =
      `${descripcion} · 💧 ${actual.relative_humidity_2m}% · ` +
      `💨 ${actual.wind_speed_10m} km/h`;
  }

  async function mostrarDesdeUsuario(destino) {
    const origen = [miUbicacion.latitude, miUbicacion.longitude];
    const km = calcularDistancia(
      miUbicacion.latitude,
      miUbicacion.longitude,
      destino.latitude,
      destino.longitude
    );
    const recta = `📍 Desde tu ubicación: ${Math.round(km).toLocaleString("es")} km en línea recta`;

    lineaUsuario = L.polyline([origen, [destino.latitude, destino.longitude]], {
      color: "#ff0000",
      weight: 3,
      dashArray: "8 8",
    }).addTo(mapa);

    infoGps.textContent = `${recta} · ⏳ calculando ruta...`;
    encuadrar();

    const ruta = await obtenerRuta(miUbicacion, destino);

    // Si mientras esperaba cambiaron de destino, descartar este resultado
    if (destinoActual !== destino.id) return;

    if (ruta) {
      rutaUsuario = L.polyline(ruta.puntos, {
        color: "#e8590c",
        weight: 4,
      }).addTo(mapa);
      infoGps.textContent = `${recta} · 🚗 ${Math.round(ruta.km).toLocaleString("es")} km por carretera · ⏱️ ${formatearDuracion(ruta.segundos)} (tiempo aproximado)`;
    } else {
      infoGps.textContent = `${recta} · sin ruta por carretera disponible`;
    }

    encuadrar();
  }

  function seleccionar(id) {
    // Tocar el ya elegido lo deselecciona
    destinoActual = destinoActual === id ? null : id;

    Object.entries(botonesPuerto).forEach(([clave, btn]) => {
      const activo = clave === destinoActual;
      btn.classList.toggle("cpn-activo", activo);
      btn.setAttribute("aria-pressed", String(activo));
    });

    mostrarDestino();
  }

  async function mostrarDestino() {
    limpiarLineas();
    infoGps.textContent = "";

    const destino = DESTINOS.find((d) => d.id === destinoActual);

    if (!destino) {
      info.textContent = "";
      tarjeta.classList.add("cpn-oculto");
      mapa.fitBounds(todos, { padding: [40, 40] });
      return;
    }

    // Desde el Km 0: línea recta y ruta precalculada
    lineaRecta = L.polyline(
      [
        [KM0.latitude, KM0.longitude],
        [destino.latitude, destino.longitude],
      ],
      { color: "#05780a", weight: 3, dashArray: "8 8" }
    ).addTo(mapa);

    const ruta = RUTAS[destino.id];
    if (ruta) {
      lineaRuta = L.polyline(ruta.puntos, {
        color: "#006ec3",
        weight: 5,
      }).addTo(mapa);
    }

    const km = calcularDistancia(
      KM0.latitude,
      KM0.longitude,
      destino.latitude,
      destino.longitude
    );
    const recta = `📏 Desde el Km 0: ${Math.round(km).toLocaleString("es")} km en línea recta`;

    info.textContent = ruta
      ? `${recta} · 🚗 ${Math.round(ruta.km).toLocaleString("es")} km por carretera · ⏱️ ${formatearDuracion(ruta.segundos)} (tiempo aproximado)`
      : recta;

    encuadrar();
    marcadores[destino.id].openPopup();

    mostrarClima(destino);

    // Desde el usuario, si dio su ubicación
    if (miUbicacion) mostrarDesdeUsuario(destino);
  }

  // 7. GPS del usuario
  async function usarMiUbicacion() {
    estado.textContent = "📍 Obteniendo tu ubicación...";
    btnUbicacion.disabled = true;

    try {
      miUbicacion = await obtenerUbicacion();
      estado.textContent = "✅ Ubicación obtenida";

      if (marcadorUsuario) marcadorUsuario.remove();
      marcadorUsuario = L.circleMarker(
        [miUbicacion.latitude, miUbicacion.longitude],
        { radius: 8, color: "#4993cc", fillColor: "#6eb400", fillOpacity: 1 }
      )
        .addTo(mapa)
        .bindPopup("📍 Tú estás aquí");

      if (destinoActual) {
        mostrarDestino();
      } else {
        mapa.fitBounds(
          [...todos, [miUbicacion.latitude, miUbicacion.longitude]],
          { padding: [40, 40] }
        );
      }
    } catch (error) {
      estado.textContent = `❌ ${error.message}`;
    } finally {
      btnUbicacion.disabled = false;
    }
  }

  btnUbicacion.addEventListener("click", usarMiUbicacion);
})();
