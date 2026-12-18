/* =====================================================================
   TEMPORAL · Selector de revisión del imagotipo (A / B / C)
   Solo existe para que Luis compare las tres propuestas en la misma landing.
   Cuando elija: deja fija su propuesta en index.html y borra este archivo
   y su <script> (pasos en el README, sección "Imagotipo").
   ===================================================================== */
(() => {
  /* Trazos de cada propuesta, en una caja de 100 × 100.
     marca / meta / ghl / ia: la silueta (también recorta las fotos).
     detalle: capa encima de la silueta. detalleColor vacío = usa el color del tema. */
  const PROPUESTAS = {
  a: {
    nombre: "Círculos que se cruzan",
    marca: "M22 40a38 38 0 1 0 76 0a38 38 0 1 0 -76 0ZM2 74a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
    meta: "M22 40a38 38 0 1 0 76 0a38 38 0 1 0 -76 0ZM2 74a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
    ghl: "M22 40a38 38 0 1 0 76 0a38 38 0 1 0 -76 0ZM2 74a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
    ia: "M22 40a38 38 0 1 0 76 0a38 38 0 1 0 -76 0ZM2 74a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
    detalle: "M49.86 76.62A24 24 0 0 1 23.38 50.14A38 38 0 0 1 49.86 76.62Z",
    detalleColor: "#FFFFFF",
    detalleOpacidad: 0.34
  },
  b: {
    nombre: "Forma orgánica",
    marca: "M94.45 32.6C97.53 41.77 87.26 58.58 79.53 67.55C71.81 76.51 56.72 88.17 48.09 86.4C39.46 84.63 31.72 67.79 27.76 56.94C23.8 46.1 18.79 28.72 24.33 21.32C29.88 13.91 49.36 10.65 61.05 12.53C72.73 14.41 91.37 23.43 94.45 32.6ZM23.21 88.89C22.13 91.19 16.72 92.21 13.4 91.97C10.08 91.74 3.87 89.79 3.29 87.49C2.7 85.19 7.1 79.7 9.87 78.15C12.64 76.6 17.67 76.41 19.89 78.2C22.12 79.99 24.29 86.6 23.21 88.89Z",
    meta: "M95.73 56.14C92.37 65.57 75.35 70.6 63.84 73.92C52.32 77.24 33.77 82.18 26.65 76.05C19.53 69.91 17.58 46.92 21.12 37.09C24.66 27.27 37.42 20.4 47.89 17.12C58.37 13.83 75.98 10.88 83.95 17.38C91.92 23.89 99.08 46.72 95.73 56.14ZM17.63 91.13C14.85 92.66 8.01 93.57 6.22 91.77C4.43 89.98 5.32 83.31 6.87 80.36C8.43 77.42 12.9 73.75 15.57 74.12C18.24 74.5 22.55 79.76 22.89 82.6C23.23 85.43 20.41 89.6 17.63 91.13Z",
    ghl: "M82.24 28.37C88.94 36.55 97.03 57.07 92.87 65.16C88.71 73.25 69.24 76.08 57.29 76.91C45.34 77.74 27.25 77.87 21.16 70.15C15.07 62.43 15.49 39.58 20.74 30.57C25.98 21.56 42.38 16.46 52.63 16.09C62.88 15.72 75.53 20.19 82.24 28.37ZM25.78 88.19C25.11 90.96 19.22 93.62 15.91 93.95C12.6 94.28 6.96 92.46 5.9 90.15C4.85 87.85 7.26 82.25 9.59 80.11C11.93 77.96 17.22 75.95 19.92 77.29C22.62 78.64 26.45 85.41 25.78 88.19Z",
    ia: "M81.49 78.12C73.32 83.85 54.95 79.28 44.61 74.83C34.26 70.38 21.96 61.85 19.4 51.43C16.84 41.01 21.39 17.72 29.27 12.32C37.15 6.92 55.94 14.35 66.66 19.03C77.38 23.72 91.12 30.58 93.59 40.43C96.06 50.27 89.65 72.38 81.49 78.12ZM20.88 89.8C18.98 92.13 13.21 94.36 10.24 93.26C7.26 92.17 2.68 85.89 3.03 83.21C3.38 80.54 9.22 77.87 12.32 77.2C15.42 76.54 20.21 77.15 21.64 79.24C23.07 81.34 22.78 87.46 20.88 89.8Z",
    detalle: "",
    detalleColor: "",
    detalleOpacidad: 1
  },
  c: {
    nombre: "Birrete",
    marca: "M46.6 10.9Q50 9.4 53.4 10.9L91.8 28.9Q95.6 30.7 92.3 32.9L76 41.5V62Q76 66 72.6 68.4Q62 75.5 50 75.5Q38 75.5 27.4 68.4Q24 66 24 62V41.5L7.7 32.9Q4.4 30.7 8.2 28.9Z",
    meta: "M46.6 10.9Q50 9.4 53.4 10.9L91.8 28.9Q95.6 30.7 92.3 32.9L76 41.5V62Q76 66 72.6 68.4Q62 75.5 50 75.5Q38 75.5 27.4 68.4Q24 66 24 62V41.5L7.7 32.9Q4.4 30.7 8.2 28.9Z",
    ghl: "M46.6 10.9Q50 9.4 53.4 10.9L91.8 28.9Q95.6 30.7 92.3 32.9L76 41.5V62Q76 66 72.6 68.4Q62 75.5 50 75.5Q38 75.5 27.4 68.4Q24 66 24 62V41.5L7.7 32.9Q4.4 30.7 8.2 28.9Z",
    ia: "M46.6 10.9Q50 9.4 53.4 10.9L91.8 28.9Q95.6 30.7 92.3 32.9L76 41.5V62Q76 66 72.6 68.4Q62 75.5 50 75.5Q38 75.5 27.4 68.4Q24 66 24 62V41.5L7.7 32.9Q4.4 30.7 8.2 28.9Z",
    detalle: "M49 29.2L84.8 34.6Q87.2 35 87.2 37.4V58.6Q89.6 60.6 90 66Q90.2 72.6 86 75.4Q81.8 72.6 82 66Q82.4 60.6 84.8 58.6V37.6L48.6 32.2Q46.6 31.4 47.2 30Q47.8 29 49 29.2Z",
    detalleColor: "",
    detalleOpacidad: 1
  }
};

  const ids = Object.keys(PROPUESTAS);
  const raiz = document.documentElement;
  const elegida = () => {
    const url = new URLSearchParams(location.search).get("imagotipo");
    if (ids.includes(url)) return url;
    try { const guardada = localStorage.getItem("imagotipo"); if (ids.includes(guardada)) return guardada; } catch {}
    return "a";
  };

  function aplicar(id) {
    const p = PROPUESTAS[id];
    ["marca", "meta", "ghl", "ia"].forEach((k) => document.getElementById(`imagotipo-${k}`).setAttribute("d", p[k]));
    const detalle = document.getElementById("imagotipo-detalle");
    detalle.setAttribute("d", p.detalle);
    if (p.detalleColor) detalle.setAttribute("fill", p.detalleColor); else detalle.removeAttribute("fill");
    detalle.setAttribute("fill-opacity", p.detalleOpacidad);
    const icono = document.querySelector("link[rel=icon]");
    if (icono) icono.href = `assets/logos/imagotipo-${id}.svg`;
    raiz.dataset.imagotipo = id;
    caja.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.value === id)));
    nombre.textContent = p.nombre;
    try { localStorage.setItem("imagotipo", id); } catch {}
  }

  const estilo = document.createElement("style");
  estilo.textContent = `
    .revision { position: fixed; z-index: 70; left: 12px; bottom: 12px; display: flex; align-items: center; gap: .35rem; padding: .35rem .45rem .35rem .8rem; border-radius: 999px; background: rgb(22 22 22 / .88); color: #F7F7F7; font: 700 .72rem/1 Raleway, system-ui, sans-serif; letter-spacing: .04em; box-shadow: 0 10px 30px -10px rgb(0 0 0 / .5); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
    .revision span { margin-right: .2rem; opacity: .7; font-weight: 300; }
    .revision button { min-width: 32px; min-height: 32px; border: 1px solid rgb(255 255 255 / .25); border-radius: 999px; background: none; color: inherit; font: inherit; cursor: pointer; }
    .revision button[aria-pressed="true"] { background: #F7F7F7; color: #161616; }
    .revision button:focus-visible { outline: 2px solid #F7F7F7; outline-offset: 2px; }
    @media (max-width: 420px) { .revision span { display: none; } }`;
  document.head.append(estilo);

  const caja = document.createElement("div");
  caja.className = "revision";
  caja.setAttribute("role", "group");
  caja.setAttribute("aria-label", "Revisión del imagotipo (temporal)");
  caja.innerHTML = `<span>Imagotipo · <b class="revision__nombre"></b></span>${ids.map((id) => `<button type="button" value="${id}" aria-label="Propuesta ${id.toUpperCase()}: ${PROPUESTAS[id].nombre}">${id.toUpperCase()}</button>`).join("")}`;
  const nombre = caja.querySelector(".revision__nombre");
  caja.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) aplicar(b.value); });
  document.body.append(caja);
  aplicar(elegida());
})();
