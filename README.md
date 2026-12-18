# De Cero a Pro · Landing del ecosistema

Maqueta en HTML, CSS y JavaScript vanilla. Una landing, una plantilla y tres pieles de color: Meta Ads, Go High Level y Agentes IA.

La línea gráfica sale de los logos oficiales: el imagotipo, el degradado de cada curso y la idea de la forma como ventana hacia una foto. En esta rama se aplica el imagotipo nuevo de Luis y sus formas (ver abajo). La estructura sigue la landing de UnoSuite. Los titulares usan Neue Montreal en mayúsculas, la misma familia visual que los logos.

## Cómo abrirla

Haz doble clic en `index.html`. No necesita instalación, servidor ni conexión.

Cada curso tiene su propia dirección, útil para enviar cada anuncio a su curso:

- `index.html#meta-ads`
- `index.html#go-high-level`
- `index.html#agentes-ia`

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura y textos generales |
| `styles.css` | Tokens, temas y componentes |
| `script.js` | Contenido de los cursos (`CURSOS`), plantillas y comportamiento |
| `prompts-imagenes.md` | Prompts para generar cada imagen |
| `assets/fonts/` | Neue Montreal Thin y Bold, Raleway Light y Bold |
| `assets/logos/` | 24 logos en SVG: marca madre y tres cursos, en apilado, horizontal e isotipo, en color y en blanco. El horizontal va en el panel del hero, los precios y el cierre |
| `assets/img/` | Composiciones y fondos degradados en WebP. Los prompts y el uso de cada una están en `prompts-imagenes.md` |

## Rama `imagotipo-organico`: imagotipo nuevo y formas

Esta rama solo cambia el imagotipo. El de barras crecientes se leía como una onda de audio. Después de revisar tres propuestas (A, B y C), Luis entregó el imagotipo definitivo y tres formas de apoyo:

- `Logo De Cero a Pro Imagotipo.pdf`: cuadrado redondeado con una píldora diagonal calada.
- `Logo De Cero a Pro FORMs.pdf`: píldora fina, círculo y píldora gruesa.

Después, cada curso recibió su propio imagotipo, entregado por Luis en `Logo De Cero a Pro Sub Marcas.pdf`. Van con sus colores originales; en fondos oscuros pasan a blanco.

> **Ojo con las marcas:** el símbolo de Meta, las flechas de HighLevel y la mascota de Claude Code pertenecen a Meta, HighLevel y Anthropic. Antes de publicar la landing de verdad, conviene confirmar que su uso cumple las reglas de marca de cada empresa (programas de partners o afiliados) o tener su permiso.

Todo está aplicado en toda la landing. La estructura, el copy, las paletas, la tipografía y el responsive son los de la versión aprobada (`main`).

| Dónde | Qué usa |
|---|---|
| Marca madre: barra, pie, favicon y marca de agua | Imagotipo de Luis |
| Meta Ads: logos, testimonio y marca de agua del curso | Símbolo de Meta, con sus azules |
| Go High Level | Flechas de HighLevel en diagonal (versión del PDF del 19 dic.), con sus colores |
| Agentes IA | Mascota de Claude Code, en naranja |
| Hero, recursos con IA y cierre | Píldora gruesa |
| Curso Meta Ads (portada y recursos) | Píldora fina |
| Curso Go High Level | Círculo |
| Curso Agentes IA | Píldora gruesa |
| "Cómo funciona" | De cero a pro: círculo, fina, círculo, fina y gruesa, cada vez más grandes |
| Preguntas frecuentes (marcador) | Círculo |

### Dónde viven

Hay una sola definición, al inicio de `index.html`, en una caja de 100 × 100:

- `<path id="imagotipo">`: la marca madre. Usa `fill-rule="evenodd"` para que la píldora quede calada.
- `<symbol id="imagotipo-meta">`, `imagotipo-ghl` e `imagotipo-ia`: los cursos, con sus colores. En fondo oscuro (`.logo-svg--blanco`), la variable `--mono` los pasa a blanco y `--ojos` cala los ojos de la mascota.
- `<path id="forma-fina">`, `forma-circulo` y `forma-gruesa`: las formas para recortar fotos (`clipPath`).
- `#simbolo` es el imagotipo listo para usar: enseña el del tema en que está (`data-theme`), según las variables `--imagotipo-*` de `styles.css`. `#simbolo-logo` es el mismo con aire alrededor, para los logos con letras.
- Los logos son `#simbolo-logo` más las letras oficiales (`#palabra-…`). En `script.js` los arma la función `logo()`.
- Las fotos son capas en `assets/img/capas/`: un fondo que se recorta con una forma y, encima, la persona y las tarjetas. En `script.js` las arma `fotoForma()`.
- Qué forma lleva cada curso: el objeto `FORMA` de `script.js`. Para cambiarla, escribe `fina`, `circulo` o `gruesa`.
- Favicon: `assets/logos/imagotipo.svg`. Los imagotipos de los cursos, sueltos y con sus colores: `assets/logos/imagotipo-meta.svg`, `-ghl` e `-ia`. Las formas sueltas, para usarlas en otras piezas: `assets/logos/forma-fina.svg`, `forma-circulo.svg` y `forma-gruesa.svg`.

Para cambiar el imagotipo o una forma en toda la página, cambia su atributo `d`.

### Volver a la versión aprobada

La rama `main` no se tocó y GitHub Pages sigue publicándola. Si Luis prefiere no cambiar nada, basta con no fusionar esta rama. Para trabajar de nuevo sobre la aprobada:

```bash
git checkout main
```

Para borrar esta rama, en tu equipo y en GitHub:

```bash
git branch -D imagotipo-organico
git push origin --delete imagotipo-organico
```

### Imágenes pendientes en esta rama

Las fotos de la pareja (preguntas frecuentes) y de la ejecutiva (cierre) llegaron con las barras dentro del archivo y sin capas separadas. En esta rama muestran un marcador con la proporción correcta. Los prompts para generarlas por capas están en `prompts-imagenes.md`, en "Imagotipo nuevo". La banda de "Cómo funciona" se arma en vivo: cinco formas sobre la foto de ciudad.

## Dónde sustituir el copy simulado

Busca `[SIMULADO]` en `index.html` y `script.js`. Al confirmar un dato, cambia el texto y borra la marca.

**En `script.js`, objeto `CURSOS`:** promesa, beneficios, temario, duración, nivel, precio, testimonio, para quién es y qué incluye. Cada dato se escribe una sola vez y se actualiza en el detalle, la comparativa, los testimonios y la lista de precios. En las plantillas, `SIM` añade la marca a precios, temario y testimonios: quítala ahí cuando sean reales.

**En `index.html`:** hero, tarjetas de curso, pasos, garantía, preguntas frecuentes, cierre y aviso del pie.

**Enlaces de pago:** escribe la URL en el campo `pago` de cada curso. Mientras esté vacío, los botones muestran un aviso de maqueta.

Antes de publicar, borra también la línea `<meta name="robots" content="noindex">`.

## Imágenes

Todas tienen fondo transparente, salvo los tres `fondo-*`. Se sustituyen guardando otro archivo con el mismo nombre.

| Archivo | Dónde va | Origen |
|---|---|---|
| `hero-ecosistema.webp` | Hero | Imagen oficial, sin cambios |
| `portada-meta-ads.webp`, `portada-go-high-level.webp`, `portada-agentes-ia.webp` | Portada de cada curso | Composición nueva |
| `metodo-progresion.webp` | Cómo funciona | Composición nueva |
| `recursos-marca.webp` y tres versiones de curso | Recursos con IA | Composición nueva |
| `cierre-tres-rutas.webp` | Cierre | Composición nueva |
| `fondo-*.webp` | Portadas, láminas y comparativa | Degradado exportado de los PDF de logos |

Las composiciones nuevas usan la persona, el interior y el símbolo del PSD del hero. Confirma que las licencias de ambas fotos cubren uso web y publicitario.

## Cómo cambiar el color de un curso

Edita su bloque en `styles.css` y nada más. Por ejemplo:

```css
[data-theme="meta"] {
  --c-principal: #0050FF;
  --c-cta: #0024FF;
  --c-cta-2: #0060FF;
  --c-malla: url("assets/img/fondo-meta-ads.webp");
  ...
}
```

| Curso | Degradado del isotipo | Esquinas del fondo |
|---|---|---|
| Meta Ads | `#0024FF` a `#00B6FF` | cian, violeta, azul y azul noche |
| Go High Level | `#00CAFF` a `#93FF16` | verde profundo, lima y azul |
| Agentes IA | `#FFAA3F` a `#EA7150` | óxido, coral, ámbar y café |

Los componentes solo leen las variables `--c-*`. El degradado de los isotipos está en `index.html` (`#d-meta`, `#d-ghl`, `#d-ia`). Las imágenes son archivos independientes.

`--c-malla` es el fondo degradado y `--c-velo` es el color que lo oscurece para leer texto blanco encima.

El degradado del botón va de `--c-cta` a `--c-cta-2`. La línea superior y las palabras destacadas usan `--c-degradado`. Los íconos y antetítulos usan `--c-etiqueta`.

Revisa siempre `--c-cta-texto` sobre los dos colores del botón. Deben tener un contraste mínimo de 4.5:1. Por eso Go High Level y Agentes IA llevan texto oscuro en el botón: el blanco no se lee sobre lima, celeste o ámbar.

### Añadir un cuarto curso

1. Copia un bloque `[data-theme]` en `styles.css`.
2. Copia una entrada de `CURSOS` en `script.js`, con sus íconos.
3. En `index.html`, añade su pestaña, sus tarjetas, sus enlaces y su opción de paleta.
4. Ajusta a cuatro las columnas de `.pestanas`, `.rutas`, `.comparativa` y `.testimonios`.

## Cómo cambiar un ícono

Los íconos son símbolos SVG al inicio de `index.html`, con nombres como `i-diana` o `i-chat`. En `script.js`, el campo `iconos` de cada curso elige cuál se usa: escribe el nombre sin `i-`.

## Cómo ajustar los titulares

El interletrado y el interlineado son tokens en `:root`, dentro de `styles.css`:

| Tamaño | Interletrado | Interlineado | Dónde se usa |
|---|---|---|---|
| XL | `--tl-xl` | `--il-xl` | Titular principal y cierre |
| L | `--tl-l` | `--il-l` | Títulos de sección y portada de curso |
| M | `--tl-m` | `--il-m` | Subtítulos, tarjetas y logo |

Los titulares se muestran en mayúsculas con `text-transform: uppercase`. Escribe los textos con mayúsculas y minúsculas normales, con sus acentos: el CSS hace la conversión.

`--espacio-palabra` compensa el espacio entre palabras. Si cierras más el interletrado, súbelo un poco.

## Recursos recibidos y faltantes

- **Tipografía:** los titulares usan Neue Montreal Thin, con Bold para las palabras clave. Los textos usan Raleway Light, con Bold para botones, etiquetas y precios.
- **Logos:** oficiales, convertidos a SVG desde los PDF. El logo dice “Agente I.A.” y los textos de la página dicen “Agentes IA”: conviene unificarlo.
- **Fotos de banco:** las portadas de Meta Ads y Agentes IA usan fotos de ciudad y de red. Confirma que su licencia cubre uso web.
- **Licencia de Neue Montreal:** es una fuente comercial de Pangram Pangram. Confirma que cubre uso web antes de publicar.
- **Peso de las fuentes:** suman unos 580 KB. Conviértelas a WOFF2 antes de publicar para acelerar la carga en móvil.
