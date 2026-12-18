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
    logo: 'meta',
    iconos: { beneficios: ['diana', 'usuarios', 'imagen', 'grafica'], temario: ['capas', 'usuarios', 'imagen', 'nodos', 'sube'] },
    promesa: 'Crea campañas que venden y entiende cada número antes de invertir más.',
    imagen: { capa: 'portada-meta-ads', alt: 'Un profesional sonríe junto a una gráfica que sube. Detrás, la forma del logo deja ver una ciudad en azul' },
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
    paleta: 'azul eléctrico #0024FF a cian #00B6FF, con violeta #3300DD y azul noche #00001E en el fondo'
  },

  ghl: {
    hash: 'go-high-level',
    nombre: ['Go', 'High Level'],
    nombreCorto: 'Go High Level',
    logo: 'ghl',
    iconos: { beneficios: ['usuarios', 'plantilla', 'chat', 'calendario'], temario: ['ajustes', 'plantilla', 'rayo', 'chat', 'grafica'] },
    promesa: 'Reúne prospectos, citas y mensajes en un sistema que da seguimiento por ti.',
    imagen: { capa: 'portada-go-high-level', alt: 'Unas manos usan una tableta que sale de la forma del logo en verde, con un calendario y un tablero de etapas' },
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
    paleta: 'celeste #00CAFF a lima #93FF16, con verde profundo #005500 y azul #004499 en el fondo'
  },

  ia: {
    hash: 'agentes-ia',
    nombre: ['Agentes', 'IA'],
    nombreCorto: 'Agentes IA',
    logo: 'ia',
    iconos: { beneficios: ['reloj', 'sube', 'texto', 'nodos'], temario: ['agente', 'texto', 'chat', 'imagen', 'nodos'] },
    promesa: 'Construye asistentes que atienden, venden y crean contenido con tus propias reglas.',
    imagen: { capa: 'portada-agentes-ia', alt: 'La forma del logo en naranja deja ver una red de puntos conectados, con dos mensajes de chat y una gráfica' },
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
    paleta: 'ámbar #FFAA3F a coral #EA7150, con óxido #7F3500 y café #3D2000 en el fondo'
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
/* Imagotipo con el degradado del curso (lo toma de data-theme). Se define una sola vez en index.html (#simbolo) */
const SIMBOLO = '<svg class="simbolo" viewBox="0 0 100 100" aria-hidden="true"><use href="#simbolo"/></svg>';
/* Logo = imagotipo + letras oficiales (#palabra-…). h: horizontal, a: apilado */
const LOGOS = {"meta-h":["0 0 850.97 150.5",851,151,0,11.3,128],"meta-a":["0 0 826.58 298.61",827,299,4.4,29.3,240],"ghl-h":["0 0 850.97 150.5",851,151,4,11.3,128],"ghl-a":["0 0 612.39 298.61",612,299,0,29.3,240],"ia-h":["0 0 850.97 150.5",851,151,4.1,11.3,128],"ia-a":["0 0 861.52 298.61",862,299,0,29.3,240]};
const logo = (clave, { clase = '', etiqueta = '', blanco = false } = {}) => {
  const [vb, w, h, x, y, s] = LOGOS[clave];
  return `<svg class="logo-svg${blanco ? ' logo-svg--blanco' : ''}${clase ? ` ${clase}` : ''}" viewBox="${vb}" width="${w}" height="${h}" ${etiqueta ? `role="img" aria-label="${etiqueta}"` : 'aria-hidden="true"'}><use class="logo-svg__simbolo" href="#simbolo-logo" x="${x}" y="${y}" width="${s}" height="${s}"/><use href="#palabra-${clave}"/></svg>`;
};
/* Forma de cada curso para recortar las fotos (#forma-… en index.html) */
const FORMA = { marca: 'gruesa', meta: 'fina', ghl: 'circulo', ia: 'gruesa' };
/* Foto en capas: el fondo se recorta con la forma del curso y la persona y las tarjetas van encima */
const recorte = (x, y, s) => `transform="translate(${x} ${y}) scale(${s / 100})"`;
const fotoForma = ({ id, capa, forma, ancho, alto, caja, alt, encaje = 'xMaxYMax meet' }) => `
  <svg class="foto-forma" viewBox="0 0 ${ancho} ${alto}" width="${ancho}" height="${alto}" preserveAspectRatio="${encaje}" role="img" aria-label="${alt}">
    <clipPath id="recorte-${id}"><use href="#forma-${forma}" ${recorte(...caja)}/></clipPath>
    <image href="assets/img/capas/${capa}-fondo.webp" width="${ancho}" height="${alto}" preserveAspectRatio="xMidYMid slice" clip-path="url(#recorte-${id})"/>
    <image href="assets/img/capas/${capa}-frente.webp" width="${ancho}" height="${alto}"/>
  </svg>`;
const ids = Object.keys(CURSOS);
const lista = (items) => `<ul class="lista">${items.map((i) => `<li>${t(i)}</li>`).join('')}</ul>`;

const plantillaDetalle = (id, c) => `
  <div class="portada">
    <figure class="portada__imagen">${fotoForma({ id: 'portada', capa: c.imagen.capa, forma: FORMA[id], ancho: 1400, alto: 1500, caja: [262, 150, 1150], alt: c.imagen.alt })}</figure>
    <div class="portada__texto">
      ${logo(`${c.logo}-h`, { clase: 'portada__logo', blanco: true })}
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
      <div class="columna__marca">${logo(`${c.logo}-a`, { blanco: true })}</div>
      <div class="columna__cabeza"><h3>${titulo(c)}</h3><p>${c.promesa}</p></div>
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
      <figcaption>${SIMBOLO}
        <span><strong>${c.testimonio.quien} ${SIM}</strong>${c.testimonio.rol}, curso de ${c.nombreCorto}</span></figcaption>
    </figure>`,
  precios: (id, c) => `
    <li data-theme="${id}"><h3>${logo(`${c.logo}-h`, { etiqueta: `${c.nombreCorto} De Cero a Pro` })}</h3><p>${c.precio} <small>USD ${SIM}</small></p>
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
const PALETA_MARCA = 'negro #161616, gris #2D2D2D y blanco #F7F7F7, con madera y luz cálida dentro de toda la silueta';
function actualizarTaller() {
  const paleta = $('input[name="paleta"]:checked').value;
  const formato = $('input[name="formato"]:checked').value;
  const c = CURSOS[paleta];
  if (c) suite.dataset.theme = paleta; else delete suite.dataset.theme;
  suite.dataset.formato = formato;
  const capa = `assets/img/capas/recursos-${c ? c.hash : 'marca'}`;
  $('[data-capa="fondo"]', suite).setAttribute('href', `${capa}-fondo.webp`);
  $('[data-capa="frente"]', suite).setAttribute('href', `${capa}-frente.webp`);
  $('#recorte-suite use', suite).setAttribute('href', `#forma-${FORMA[c ? paleta : 'marca']}`);
  const espacio = formato === '16:9' ? 'espacio negativo a la izquierda' : 'espacio negativo en el tercio superior';
  $('#prompt-texto').textContent = `Composición publicitaria en formato ${formato}. Un profesional recortado, de medio cuerpo, sonríe con una tableta. Detrás, la silueta entera de la forma adjunta, grande y de bordes limpios, funciona como ventana hacia un interior moderno de madera curva. Colores: ${c ? c.paleta : PALETA_MARCA}. Luz suave, ${espacio} para el titular, sin texto dentro de la imagen.`;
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
addEventListener('load', () => ids.forEach((id) => ['fondo', 'frente'].forEach((capa) => { new Image().src = `assets/img/capas/${CURSOS[id].imagen.capa}-${capa}.webp`; })));
