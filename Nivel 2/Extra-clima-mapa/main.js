// main.js: coordina api.js, ui.js y reloj.js

import { geocodificar, obtenerClima } from "./api.js";
import { iniciarReloj, detenerReloj } from "./reloj.js";
import { mostrarMapa } from "./mapa.js";
import {
  leerCiudad,
  mostrarEstado,
  ocultarResultado,
  bloquearBoton,
  mostrarClima,
  mostrarHora,
  alBuscar,
} from "./ui.js";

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
    mostrarMapa(lugar.latitude, lugar.longitude, lugar.name);
    iniciarReloj(lugar.timezone, mostrarHora);
    mostrarEstado("");
  } catch (error) {
    mostrarEstado(`❌ ${error.message}`);
  } finally {
    bloquearBoton(false);
  }
}

alBuscar(buscarClima);
