# 🌤️ Clima + Mapa + Ruta

Busca una ciudad y obtén clima, hora local, mapa y ruta por carretera desde tu ubicación.

![Captura de la app](weather.png)

## ✨ Características

- Clima actual y hora en vivo de la ciudad encontrada (zona horaria del destino)
- Mapa interactivo con marcador (Leaflet + OpenStreetMap)
- Tu ubicación con Geolocation API
- Distancia en línea recta (fórmula de Haversine)
- Ruta real por carretera con distancia y tiempo (OSRM)
- Si no hay ruta (otro continente o sin conexión), cae a línea recta sin romperse
- Código dividido en módulos ES: api, ui, reloj, mapa, geo, distancia, ruta, main

## 🛠️ Tecnologías

HTML, CSS, JavaScript (fetch, async/await, módulos, Promises), Leaflet, Open-Meteo, OSRM

## 🔒 Privacidad

Tu ubicación se usa solo en tu navegador para calcular la distancia y la ruta. No se guarda ni se envía a un servidor propio. Las coordenadas de origen y destino sí viajan al servicio de rutas (OSRM) para calcular el trayecto.

## ⚠️ Nota

Usa el servidor público de demostración de OSRM, sin garantías de disponibilidad. Para un uso comercial habría que usar un servicio propio o de pago.

## ▶️ Cómo usarlo

Abre la carpeta con un servidor local (Live Server en VS Code) y carga `weather.html`.

## 📚 Lo que aprendí

(Escríbelo con tus palabras: Promesas y `new Promise`, orden lat/lon, manejo de errores sin romper la app, módulos...)
