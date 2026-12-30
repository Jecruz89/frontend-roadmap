# 🗺️ Mapa CPN: rutas desde el Km 0

Mapa interactivo para consultar tres puertos desde el Km 0 (Palacio Nacional
de la Cultura): ruta por carretera, distancia, clima actual y, opcionalmente,
la distancia desde la ubicación del visitante.

![Captura de la app](captura.png)

[Ver demo](https://jecruz89.github.io/frontend-roadmap/Nivel%202/Extra-mapa-cpn/)

## ✨ Características

- Tres botones con logo de cada puerto: Santo Tomás de Castilla, Terminal Ferroviaria Puerto Barrios y Empresa Portuaria Quetzal
- Rutas por carretera desde el Km 0, **precalculadas** y guardadas en el código, así que cargan al instante y no dependen de un servicio externo
- Distancia en línea recta y por carretera, con tiempo aproximado
- Clima actual de cada destino
- Ubicación del visitante con la Geolocation API: distancia y ruta en vivo hasta el puerto elegido, con respaldo en línea recta si no hay ruta
- Diseño responsivo y botones accesibles por teclado

## 🛠️ Tecnologías

HTML, CSS y JavaScript sin frameworks · Leaflet y OpenStreetMap · Open-Meteo ·
OSRM · Geolocation API

## 🧩 Diseño pensado para WordPress

Todo el widget vive en un solo archivo (`index.html`): los estilos y el script
van dentro del mismo bloque, con prefijo `cpn-` en los `id` y las clases, y el
JavaScript encerrado en una función autoejecutable para no chocar con el tema
ni con otros plugins. Está pensado para pegarse en un widget HTML de Elementor.

## 🔒 Privacidad

La ubicación se usa solo en el navegador del visitante para calcular la
distancia. Si se calcula la ruta por carretera desde su posición, sus
coordenadas se envían al servicio de rutas OSRM. No se guardan.

## ⚠️ Limitaciones

- Las rutas del Km 0 son una **foto del 22 de diciembre de 2026**. Conviene volver a generarlas una vez al año o si cambian las carreteras.
- El tiempo de viaje es aproximado: no considera el tránsito.
- OSRM y las teselas de OpenStreetMap son servicios públicos de uso razonable, sin garantías de disponibilidad. Para un uso intensivo habría que contratar un servicio propio o de pago.

## 🔄 Cómo regenerar las rutas

Abre `generar-rutas.html` con un servidor local, pulsa **Generar rutas** y
copia el resultado dentro de la constante `RUTAS` de `index.html`.

## ▶️ Cómo usarlo

Abre la carpeta con un servidor local (por ejemplo, Live Server en VS Code) y
carga `index.html`.

## 📚 Lo que aprendí

- Precalculé las rutas desde el Km 0 y las guardé dentro del código. Como son puntos fijos, cargan al instante y el mapa sigue funcionando aunque el servicio público de rutas falle. Solo la ruta desde el GPS del visitante se consulta en vivo, con una línea recta como respaldo.
- Integré Leaflet, OSRM y la Geolocation API. Leaflet usa [latitud, longitud] y OSRM (GeoJSON) usa [longitud, latitud], así que convertí el orden al enviar y al recibir las coordenadas. Si se invierte, no hay error: los puntos simplemente caen en lugares equivocados.
- Armé el mapa como un widget autocontenido para pegarlo en Elementor. Los id y las clases llevan prefijo cpn- y el JavaScript va dentro de una función que se ejecuta sola, para que sus variables no choquen con las del tema ni las de otros plugins de WordPress.
- Resolví una race condition: si el visitante cambia de puerto antes de que llegue la respuesta del clima o de la ruta anterior, descarto esa respuesta (destinoActual !== destino.id) para no mostrar datos del destino equivocado.
