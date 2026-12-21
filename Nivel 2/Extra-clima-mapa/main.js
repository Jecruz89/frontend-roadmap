// main.js: coordina api.js, ui.js y reloj.js

import { geocodificar, obtenerClima } from "./api.js";
import { iniciarReloj, detenerReloj } from "./reloj.js";
import { mostrarMapa } from "./mapa.js";
import { obtenerUbicacion } from "./geo.js";
import { calcularDistancia } from "./distancia.js";
import { obtenerRuta, formatearDuracion } from "./ruta.js";
import {
  leerCiudad,
  mostrarEstado,
  ocultarResultado,
  bloquearBoton,
  mostrarClima,
  mostrarHora,
  alBuscar,
  alPedirUbicacion,
  mostrarDistancia,
} from "./ui.js";

let miUbicacion = null;

async function usarMiUbicacion() {
  mostrarEstado("📍 Obteniendo tu ubicación...");

  try {
    miUbicacion = await obtenerUbicacion();
    mostrarEstado("✅ Ubicación obtenida");

    // Si ya había una ciudad escrita, actualiza la búsqueda
    if (leerCiudad() !== "") buscarClima();
  } catch (error) {
    mostrarEstado(`❌ ${error.message}`);
  }
}

async function buscarClima() {
  const ciudad = leerCiudad();

  if (ciudad === "") {
    mostrarEstado("⚠️ Escribe el nombre de una ciudad");
    ocultarResultado();
    detenerReloj();
    return;
  }

  mostrarEstado("⏳ Buscando ciudad...");
  ocultarResultado();
  detenerReloj();
  bloquearBoton(true);

  try {
    const lugar = await geocodificar(ciudad);
    const clima = await obtenerClima(lugar.latitude, lugar.longitude);

    mostrarClima(lugar, clima);

    // La ruta es opcional: obtenerRuta devuelve null si falla
    const ruta = miUbicacion ? await obtenerRuta(miUbicacion, lugar) : null;

    mostrarMapa(
      lugar.latitude,
      lugar.longitude,
      lugar.name,
      miUbicacion,
      ruta?.puntos
    );

    if (miUbicacion) {
      const km = calcularDistancia(
        miUbicacion.latitude,
        miUbicacion.longitude,
        lugar.latitude,
        lugar.longitude
      );
      const recta = `📏 ${Math.round(km).toLocaleString("es")} km en línea recta`;

      mostrarDistancia(
        ruta
          ? `${recta} · 🚗 ${Math.round(ruta.km).toLocaleString("es")} km por carretera · ⏱️ ${formatearDuracion(ruta.segundos)}`
          : `${recta} · sin ruta por carretera disponible`
      );
    } else {
      mostrarDistancia("");
    }

    iniciarReloj(lugar.timezone, mostrarHora);
    mostrarEstado("");
  } catch (error) {
    mostrarEstado(`❌ ${error.message}`);
  } finally {
    bloquearBoton(false);
  }
}

alBuscar(buscarClima);
alPedirUbicacion(usarMiUbicacion);
