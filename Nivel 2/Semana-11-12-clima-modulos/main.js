// main.js: coordina api.js y ui.js

import { geocodificar, obtenerClima } from "./api.js";
import {
  leerCiudad,
  mostrarEstado,
  ocultarResultado,
  bloquearBoton,
  mostrarClima,
  alBuscar,
} from "./ui.js";

async function buscarClima() {
  const ciudad = leerCiudad();

  if (ciudad === "") {
    mostrarEstado("⚠️ Escribe el nombre de una ciudad");
    ocultarResultado();
    return;
  }

  mostrarEstado("⏳ Buscando ciudad...");
  ocultarResultado();
  bloquearBoton(true);

  try {
    const lugar = await geocodificar(ciudad);
    const clima = await obtenerClima(lugar.latitude, lugar.longitude);

    mostrarClima(lugar, clima);
    mostrarEstado("");
  } catch (error) {
    mostrarEstado(`❌ ${error.message}`);
  } finally {
    bloquearBoton(false);
  }
}

alBuscar(buscarClima);
