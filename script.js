/* ==========================================================================
   DE CERO A PRO
   1. CURSOS: todo el contenido de cada curso (aquí se sustituye el copy).
   2. Plantillas: un solo componente por sección para los tres cursos.
   3. Comportamiento: selector, menú, recursos IA, avisos y scroll.

   La marca [SIMULADO] dentro de cualquier texto se muestra como etiqueta.
   Al confirmar un dato, basta con borrar la marca.
   ========================================================================== */
'use strict';

/* 1. CONTENIDO ------------------------------------------------------------- */
const CURSOS = {
  meta: {
    hash: 'meta-ads',
    nombre: ['Meta', 'Ads'],
    nombreCorto: 'Meta Ads',
    icono: 'megafono',
    iconos: { beneficios: ['diana', 'usuarios', 'imagen', 'grafica'], temario: ['capas', 'usuarios', 'imagen', 'nodos', 'sube'] },
    promesa: 'Crea campañas que venden y entiende cada número antes de invertir más.',
    /* IMÁGENES PENDIENTES: hero-meta-ads-16x9.webp y tarjeta-meta-ads-4x5.webp
       Prompts completos en prompts-imagenes.md, imágenes 2 y 5. Versión corta:
       "Render 3D premium, teléfono con anuncio abstracto y curva ascendente, azul #0866FF,
       #003A8C y cian #00C2FF, sujeto a la derecha, 45 % izquierdo vacío para titular, sin texto."
       Al sustituir: cambiar src/movil y poner pendiente: null */
    imagen: { src: 'assets/img/hero-meta-ads-16x9.svg', movil: 'assets/img/tarjeta-meta-ads-4x5.svg', alt: 'Ilustración de un anuncio en el teléfono con una curva de resultados que sube', pendiente: ['hero-meta-ads-16x9.webp', 'tarjeta-meta-ads-4x5.webp'] },
    duracion: '6 semanas [SIMULADO]',
    nivel: 'Desde cero [SIMULADO]',
    precio: '$197',
    pago: '', // enlace de pago real
    beneficios: [
      ['Campañas con objetivo claro', 'Eliges la estructura correcta según lo que vendes y lo que puedes invertir.'],
      ['Segmentación con criterio', 'Llegas a personas con intención de compra y dejas de pagar por curiosos.'],
      ['Creativos que detienen el scroll', 'Escribes y produces anuncios con un método que puedes repetir cada semana.'],
      ['Medición confiable', 'Conectas el píxel y la API de conversiones para decidir con datos completos.']
    ],
    para: ['Dueños de negocio que quieren manejar sus propios anuncios', 'Freelancers que ofrecen publicidad a sus clientes', 'Equipos de marketing que ya pautan y necesitan ordenar sus campañas'],
    incluye: ['Videos paso a paso dentro del administrador de anuncios [SIMULADO]', 'Plantillas de estructura de campaña y de presupuesto [SIMULADO]', 'Biblioteca de prompts para creativos [SIMULADO]', 'Lista de revisión antes de publicar [SIMULADO]'],
    temario: [
      ['Fundamentos y estructura de la cuenta', 'Cómo se organizan campañas, conjuntos y anuncios, y cómo dejar tu cuenta lista y segura.'],
      ['Oferta, audiencia y segmentación', 'Define a quién le hablas, qué le ofreces y cuándo conviene una audiencia amplia.'],
      ['Creativos y copy que venden', 'Ángulos, ganchos y formatos. Produces tus primeras piezas con apoyo de IA.'],
      ['Píxel y API de conversiones', 'Instalas la medición, verificas eventos y corriges los errores más comunes.'],
      ['Optimización y escala', 'Lees métricas, decides qué apagar y subes presupuesto con orden.']
    ],
    cierre: ['Tu próxima campaña', 'puede ser la primera con método'],
    ideal: 'Necesitas más prospectos y ventas',
    resuelve: 'Campañas, creativos y medición',
    testimonio: { texto: 'Por fin entiendo por qué un anuncio funciona y otro no. Ahora reviso mis campañas con una lista y tomo decisiones sin adivinar.', quien: 'Mariana R.', rol: 'Tienda en línea' },
    paleta: 'azul #0866FF, azul profundo #003A8C, cian #00C2FF y fondo #F0F4FF'
  },

  ghl: {
    hash: 'go-high-level',
    nombre: ['Go', 'High Level'],
    nombreCorto: 'Go High Level',
    icono: 'embudo',
    iconos: { beneficios: ['usuarios', 'plantilla', 'chat', 'calendario'], temario: ['ajustes', 'plantilla', 'rayo', 'chat', 'grafica'] },
    promesa: 'Reúne prospectos, citas y mensajes en un sistema que da seguimiento por ti.',
    /* IMÁGENES PENDIENTES: hero-go-high-level-16x9.webp y tarjeta-go-high-level-4x5.webp
       Prompts completos en prompts-imagenes.md, imágenes 3 y 6. Versión corta:
       "Render 3D premium, tablero de embudo con chat y calendario conectados, verde #1FA855,
       lima #A6E22E, amarillo #FFC400 sobre #0B3D1E, 45 % izquierdo vacío para titular, sin texto." */
    imagen: { src: 'assets/img/hero-go-high-level-16x9.svg', movil: 'assets/img/tarjeta-go-high-level-4x5.svg', alt: 'Ilustración de un embudo de prospectos conectado con un chat y un calendario', pendiente: ['hero-go-high-level-16x9.webp', 'tarjeta-go-high-level-4x5.webp'] },
    duracion: '8 semanas [SIMULADO]',
    nivel: 'Principiante a intermedio [SIMULADO]',
    precio: '$247',
    pago: '',
    beneficios: [
      ['Un CRM que sí se usa', 'Ordenas contactos, etapas y tareas para saber a quién llamar hoy.'],
      ['Embudos completos', 'Construyes la página, el formulario y la confirmación en un mismo lugar.'],
      ['WhatsApp con seguimiento', 'Respondes a tiempo con mensajes que se activan según lo que hace cada persona.'],
      ['Calendarios que se llenan', 'Tus prospectos agendan solos y reciben recordatorios antes de la cita.']
    ],
    para: ['Negocios que reciben prospectos y pierden el seguimiento', 'Agencias que quieren ofrecer automatización a sus clientes', 'Profesionales que venden por cita, llamada o WhatsApp'],
    incluye: ['Videos paso a paso con la plataforma en pantalla [SIMULADO]', 'Embudos y automatizaciones listos para adaptar [SIMULADO]', 'Secuencias de mensajes para WhatsApp y correo [SIMULADO]', 'Mapa de configuración inicial [SIMULADO]'],
    temario: [
      ['Configuración y CRM', 'Cuenta, contactos, etiquetas y etapas de venta. Dejas la base ordenada desde el primer día.'],
      ['Embudos y formularios', 'Diseñas una página de captura y conectas cada registro con tu CRM.'],
      ['Automatizaciones', 'Disparadores, condiciones y acciones para dar seguimiento sin tareas manuales.'],
      ['WhatsApp y calendarios', 'Conversaciones, citas y recordatorios en un mismo flujo.'],
      ['Seguimiento y reportes', 'Recuperas prospectos fríos y mides en qué etapa se detienen.']
    ],
    cierre: ['Cada prospecto', 'con una respuesta a tiempo'],
    ideal: 'Tienes prospectos y se enfrían',
    resuelve: 'CRM, embudos y seguimiento',
    testimonio: { texto: 'Antes tenía los contactos repartidos en tres lugares. Ahora abro un solo tablero y sé a quién le toca respuesta.', quien: 'Andrés M.', rol: 'Agencia de servicios' },
    paleta: 'verde #1FA855, lima #A6E22E, amarillo #FFC400, verde oscuro #0B3D1E y fondo #F4FBEE'
  },

  ia: {
    hash: 'agentes-ia',
    nombre: ['Agentes', 'IA'],
    nombreCorto: 'Agentes IA',
    icono: 'agente',
    iconos: { beneficios: ['reloj', 'sube', 'texto', 'nodos'], temario: ['agente', 'texto', 'chat', 'imagen', 'nodos'] },
    promesa: 'Construye asistentes que atienden, venden y crean contenido con tus propias reglas.',
    /* IMÁGENES PENDIENTES: hero-agentes-ia-16x9.webp y tarjeta-agentes-ia-4x5.webp
       Prompts completos en prompts-imagenes.md, imágenes 4 y 7. Versión corta:
       "Render 3D premium, núcleo ovalado conectado a chat, datos, tareas y voz, naranja #D97757,
       terracota #B85C38, crema #FBF3EC sobre #3D2A20, 45 % izquierdo vacío para titular, sin texto." */
    imagen: { src: 'assets/img/hero-agentes-ia-16x9.svg', movil: 'assets/img/tarjeta-agentes-ia-4x5.svg', alt: 'Ilustración de un agente central conectado a un chat, datos, tareas y voz', pendiente: ['hero-agentes-ia-16x9.webp', 'tarjeta-agentes-ia-4x5.webp'] },
    duracion: '6 semanas [SIMULADO]',
    nivel: 'Desde cero, sin programar [SIMULADO]',
    precio: '$247',
    pago: '',
    beneficios: [
      ['Atención a cualquier hora', 'Creas un agente que resuelve dudas frecuentes y sabe cuándo pasar la conversación a una persona.'],
      ['Ventas mejor preparadas', 'Tu agente califica prospectos y entrega el contexto antes de la llamada.'],
      ['Contenido con tu voz', 'Conviertes una idea en guiones, textos e imágenes alineados a tu marca.'],
      ['Herramientas conectadas', 'Integras tus agentes con calendario, hojas de cálculo, CRM y mensajería.']
    ],
    para: ['Emprendedores que repiten las mismas respuestas todos los días', 'Equipos de ventas y atención que quieren trabajar con más orden', 'Creadores y consultores que buscan producir más con buena calidad'],
    incluye: ['Videos paso a paso desde el primer prompt [SIMULADO]', 'Plantillas de agentes de atención, ventas y contenido [SIMULADO]', 'Biblioteca de prompts editable [SIMULADO]', 'Guía de pruebas y límites para cada agente [SIMULADO]'],
    temario: [
      ['Cómo piensa un agente', 'Qué es un agente, qué puede hacer y qué tareas conviene delegarle primero.'],
      ['Prompts con estructura', 'Rol, contexto, reglas y ejemplos para obtener respuestas consistentes.'],
      ['Agente de atención y ventas', 'Cargas la información de tu negocio y defines cuándo interviene una persona.'],
      ['Agente de contenido', 'Un flujo de trabajo para investigar, redactar y generar imágenes con tu estilo.'],
      ['Conexión con herramientas', 'Unes agentes, CRM y calendario, y pruebas todo antes de publicarlo.']
    ],
    cierre: ['Tu primer agente', 'empieza con una buena instrucción'],
    ideal: 'Repites tareas y respuestas',
    resuelve: 'Atención, ventas y contenido',
    testimonio: { texto: 'Empecé con un agente para dudas frecuentes. Lo que más me sirvió fue aprender a ponerle límites y probarlo antes de usarlo.', quien: 'Lucía P.', rol: 'Consultora' },
    paleta: 'naranja #D97757, terracota #B85C38, crema #FBF3EC y café #3D2A20'
  }
};

/* 2. PLANTILLAS ------------------------------------------------------------ */
const $ = (s, n = document) => n.querySelector(s);
const $$ = (s, n = document) => [...n.querySelectorAll(s)];
const t = (texto) => texto.replaceAll('[SIMULADO]', '<span class="sim">[SIMULADO]</span>');
const SIM = t('[SIMULADO]');
const titulo = (c) => `${c.nombre[0]} <b>${c.nombre[1]}</b>`;
/* Íconos de línea: los símbolos #i-… están al inicio de index.html */
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const FLECHA = ico('flecha');
const ids = Object.keys(CURSOS);
const lista = (items) => `<ul class="lista">${items.map((i) => `<li>${t(i)}</li>`).join('')}</ul>`;

const plantillaDetalle = (id, c) => `
  <div class="portada">
    <figure class="medio portada__imagen">
      <picture>
        <source media="(min-width: 700px)" srcset="${c.imagen.src}">
        <img src="${c.imagen.movil}" alt="${c.imagen.alt}" width="768" height="960">
      </picture>
      ${c.imagen.pendiente ? `<figcaption>Imagen pendiente: <span class="solo-ancho">${c.imagen.pendiente[0]}</span><span class="solo-movil">${c.imagen.pendiente[1]}</span></figcaption>` : ''}
    </figure>
    <div class="portada__texto">
      <p class="antetitulo">Curso en video</p>
      <h3>De Cero a Pro en <b>${c.nombreCorto}</b></h3>
      <p class="portada__promesa">${c.promesa}</p>
      <dl class="datos">
        <div><dt>Duración</dt><dd>${t(c.duracion)}</dd></div>
        <div><dt>Nivel</dt><dd>${t(c.nivel)}</dd></div>
        <div><dt>Precio</dt><dd>${c.precio} USD ${SIM}</dd></div>
      </dl>
      <button class="btn" type="button" data-pago="${id}">Entrar a ${c.nombreCorto} ${FLECHA}</button>
    </div>
  </div>

  <div class="bloque">
    <h3>Qué <b>aprenderás</b></h3>
    <ul class="beneficios">
      ${c.beneficios.map(([h, p], i) => `<li><span class="chip">${ico(c.iconos.beneficios[i])}</span><div><h4>${h}</h4><p>${p}</p></div></li>`).join('')}
    </ul>
  </div>

  <div class="bloque bloque--doble">
    <div class="lamina"><h3>Para <b>quién es</b></h3>${lista(c.para)}</div>
    <div class="lamina lamina--color"><h3>Qué <b>incluye</b></h3>${lista(c.incluye)}</div>
  </div>

  <div class="bloque">
    <div><h3>Temario en <b>5 módulos</b></h3><p>${SIM}</p></div>
    <div class="acordeon acordeon--modulos">
      ${c.temario.map(([h, p], i) => `<details name="temario"${i ? '' : ' open'}><summary>${ico(c.iconos.temario[i])}<h3><span class="modulo">Módulo ${i + 1}</span> ${h}</h3><span class="ir">${FLECHA}</span></summary><div><p>${p} ${SIM}</p></div></details>`).join('')}
    </div>
  </div>

  <div class="llamada">
    <div><h3>${c.cierre[0]} <b>${c.cierre[1]}</b></h3><p>${c.precio} USD, pago único ${SIM}</p></div>
    <button class="btn" type="button" data-pago="${id}">Quiero este curso ${FLECHA}</button>
  </div>`;

const PLANTILLAS = {
  comparativa: (id, c) => `
    <article class="columna aparece" data-theme="${id}">
      <div class="columna__cabeza">${ico(c.icono)}<h3>${titulo(c)}</h3><p>${c.promesa}</p></div>
      <dl class="ficha">
        <div><dt>Para ti si</dt><dd>${c.ideal}</dd></div>
        <div><dt>Trabajas</dt><dd>${c.resuelve}</dd></div>
        <div><dt>Nivel</dt><dd>${t(c.nivel)}</dd></div>
        <div><dt>Duración</dt><dd>${t(c.duracion)}</dd></div>
      </dl>
      <p class="monto">${c.precio} <small>USD ${SIM}</small></p>
      <div class="columna__acciones">
        <button class="btn" type="button" data-pago="${id}">Quiero ${c.nombreCorto}</button>
        <a class="enlace" href="#${c.hash}" data-ir="${id}">Ver temario de ${c.nombreCorto}</a>
      </div>
    </article>`,
  testimonios: (id, c) => `
    <figure class="testimonio aparece" data-theme="${id}">
      <blockquote><p>“${c.testimonio.texto}”</p></blockquote>
      <figcaption><span class="chip">${ico(c.icono)}</span>
        <span><strong>${c.testimonio.quien} ${SIM}</strong>${c.testimonio.rol}, curso de ${c.nombreCorto}</span></figcaption>
    </figure>`,
  precios: (id, c) => `
    <li><h3>${titulo(c)}</h3><p>${c.precio} <small>USD ${SIM}</small></p>
      <button class="btn btn--chico" type="button" data-pago="${id}" aria-label="Entrar al curso de ${c.nombreCorto}">Entrar</button></li>`
};

$$('[data-lista]').forEach((nodo) => {
  nodo.innerHTML = ids.map((id) => PLANTILLAS[nodo.dataset.lista](id, CURSOS[id])).join('');
});

/* 3. COMPORTAMIENTO -------------------------------------------------------- */
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');

/* Selector de curso: cambia data-theme y vuelve a pintar la misma plantilla */
const seccion = $('#curso');
const panel = $('#panel-curso');
const tabs = $$('[role="tab"]');
let actual = null;
let espera;

function elegirCurso(id, { animar = true, guardar = true } = {}) {
  if (!CURSOS[id] || id === actual) return;
  actual = id;
  tabs.forEach((tab) => {
    const activa = tab.dataset.curso === id;
    tab.setAttribute('aria-selected', activa);
    tab.tabIndex = activa ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `tab-${id}`);
  if (guardar) history.replaceState(null, '', `#${CURSOS[id].hash}`);

  const pintar = () => {
    seccion.dataset.theme = id;
    panel.innerHTML = plantillaDetalle(id, CURSOS[id]);
    panel.classList.remove('cambiando');
  };
  clearTimeout(espera);
  if (!animar || sinMovimiento.matches) return pintar();
  panel.classList.add('cambiando');
  espera = setTimeout(pintar, 180);
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => elegirCurso(tab.dataset.curso));
  tab.addEventListener('keydown', (e) => {
    const destino = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (destino === undefined) return;
    e.preventDefault();
    const siguiente = tabs[(destino + tabs.length) % tabs.length];
    siguiente.focus();
    elegirCurso(siguiente.dataset.curso);
  });
});

/* Cada curso tiene URL propia (#meta-ads, #go-high-level, #agentes-ia),
   útil para enviar cada anuncio a su curso */
const cursoDelHash = () => ids.find((id) => `#${CURSOS[id].hash}` === location.hash);
const irAlCurso = () => seccion.scrollIntoView();
elegirCurso(cursoDelHash() || 'meta', { animar: false, guardar: false });
if (cursoDelHash()) addEventListener('load', () => seccion.scrollIntoView({ behavior: 'instant' }));
addEventListener('hashchange', () => { const id = cursoDelHash(); if (id) { elegirCurso(id, { guardar: false }); irAlCurso(); } });

/* Barra: transparente arriba, cristal al bajar */
const barra = $('.barra');
const alBajar = () => barra.classList.toggle('con-fondo', scrollY > 20);
addEventListener('scroll', alBajar, { passive: true });
alBajar();

/* Menú móvil */
const menu = $('#menu');
const menuBtn = $('.menu-btn');
const abrirMenu = (abierto) => { menu.classList.toggle('abierto', abierto); barra.classList.toggle('menu-abierto', abierto); menuBtn.setAttribute('aria-expanded', abierto); };
menuBtn.addEventListener('click', () => abrirMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); menuBtn.focus(); }
});

/* Avisos */
const aviso = $('.aviso');
let ocultar;
function avisar(texto) {
  aviso.textContent = texto;
  aviso.classList.add('visible');
  clearTimeout(ocultar);
  ocultar = setTimeout(() => aviso.classList.remove('visible'), 4500);
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.barra') || e.target.closest('.barra a')) abrirMenu(false);

  const ir = e.target.closest('[data-ir]');
  if (ir) {
    e.preventDefault();
    elegirCurso(ir.dataset.ir);
    history.replaceState(null, '', `#${CURSOS[ir.dataset.ir].hash}`);
    irAlCurso();
    $(`#tab-${ir.dataset.ir}`).focus({ preventScroll: true });
    return;
  }
  const pago = e.target.closest('[data-pago]');
  if (pago) {
    const c = CURSOS[pago.dataset.pago];
    if (c.pago) location.href = c.pago;
    else avisar(`Maqueta: aquí irá el enlace de pago de ${c.nombreCorto}.`);
  }
});

/* Recursos con IA: paleta y formato reescriben la imagen y el prompt */
const suite = $('#suite');
const PALETA_MARCA = 'grafito #16181D, blanco #FFFFFF y gris suave #F4F5F7';
function actualizarTaller() {
  const paleta = $('input[name="paleta"]:checked').value;
  const formato = $('input[name="formato"]:checked').value;
  const c = CURSOS[paleta];
  if (c) suite.dataset.theme = paleta; else delete suite.dataset.theme;
  suite.dataset.formato = formato;
  $('svg', suite).setAttribute('viewBox', formato === '16:9' ? '0 0 1600 900' : '404 -40 800 1000');
  $('#suite-archivo').textContent = `persona-suite-${formato.replace(':', 'x')}.webp`;
  const espacio = formato === '16:9' ? 'espacio negativo a la izquierda' : 'espacio negativo en el tercio superior';
  $('#prompt-texto').textContent = `Fotografía editorial en formato ${formato} de una persona profesional en una suite moderna con ventanales, sentada frente a su laptop y rodeada por paneles gráficos flotantes y el logo adjunto. Paleta estricta: ${c ? c.paleta : PALETA_MARCA}. Luz natural suave, ${espacio} para el titular, sin texto dentro de la imagen salvo el logo adjunto.`;
}
$$('.taller input').forEach((i) => i.addEventListener('change', actualizarTaller));
actualizarTaller();

$('#copiar-prompt').addEventListener('click', async () => {
  const texto = $('#prompt-texto');
  try {
    await navigator.clipboard.writeText(texto.textContent);
    avisar('Prompt copiado.');
  } catch {
    getSelection().selectAllChildren(texto);
    avisar('Seleccionamos el prompt. Cópialo desde tu teclado o menú.');
  }
});

/* Aparición al hacer scroll */
if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); observador.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('.aparece').forEach((n) => observador.observe(n));
} else {
  $$('.aparece').forEach((n) => n.classList.add('visto'));
}

/* Precarga de las imágenes de los otros cursos para que el cambio sea inmediato */
addEventListener('load', () => {
  const campo = matchMedia('(min-width: 700px)').matches ? 'src' : 'movil';
  ids.forEach((id) => { new Image().src = CURSOS[id].imagen[campo]; });
});
