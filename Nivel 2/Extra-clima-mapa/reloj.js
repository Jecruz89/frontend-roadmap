// reloj.js: reloj en vivo para una zona horaria

let intervaloId = null;

export function iniciarReloj(zonaHoraria, alActualizar) {
  detenerReloj(); // evita dos relojes corriendo a la vez

  const formato = new Intl.DateTimeFormat("es", {
    timeZone: zonaHoraria,
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  function pintar() {
    alActualizar(formato.format(new Date()));
  }

  pintar(); // pintar inmediatamente
  intervaloId = setInterval(pintar, 1000);
}

export function detenerReloj() {
  clearInterval(intervaloId);
  intervaloId = null;
}
