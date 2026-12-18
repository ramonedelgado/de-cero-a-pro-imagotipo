# De Cero a Pro · Landing del ecosistema

Maqueta en HTML, CSS y JavaScript vanilla. Una landing, una plantilla y tres pieles de color: Meta Ads, Go High Level y Agentes IA.

La línea gráfica sale de los logos oficiales: el imagotipo, el degradado de cada curso y la idea de la forma como ventana hacia una foto. En esta rama el imagotipo está en revisión (ver abajo). La estructura sigue la landing de UnoSuite. Los titulares usan Neue Montreal en mayúsculas, la misma familia visual que los logos.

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
| `imagotipo-revision.js` | **Temporal.** Selector A / B / C del imagotipo. Se borra al elegir |
| `assets/fonts/` | Neue Montreal Thin y Bold, Raleway Light y Bold |
| `assets/logos/` | 24 logos en SVG: marca madre y tres cursos, en apilado, horizontal e isotipo, en color y en blanco. El horizontal va en el panel del hero, los precios y el cierre |
| `assets/img/` | Composiciones y fondos degradados en WebP. Los prompts y el uso de cada una están en `prompts-imagenes.md` |

## Rama `imagotipo-organico`: tres propuestas de imagotipo

Esta rama solo cambia el imagotipo. El de barras crecientes se leía como una onda de audio, así que aquí hay tres propuestas aplicadas en toda la landing, para compararlas en contexto. La estructura, el copy, las paletas, la tipografía y el responsive son los de la versión aprobada (`main`).

| Propuesta | Forma | Qué cambia |
|---|---|---|
| **A · Círculos que se cruzan** | Un círculo chico (cero) y uno grande (pro) que se cortan. La intersección se aclara | La foto vive dentro de los dos círculos. Es la misma forma en los tres cursos |
| **B · Forma orgánica** | Una mancha fluida y asimétrica con una semilla pequeña al lado | Cada curso tiene su propia silueta, del mismo sistema. La foto vive dentro de la mancha |
| **C · Birrete** | Tablero en rombo y copa, sin detalles de caricatura. La borla es la única línea | La foto vive dentro del birrete. La borla toma el color del curso |

### Cómo cambiar de propuesta

- Usa el selector **A · B · C** de la esquina inferior izquierda. Cambia toda la página al instante: logos, favicon, marca de agua, testimonios y recortes de foto.
- Para mandar una propuesta concreta, añade `?imagotipo=a`, `?imagotipo=b` o `?imagotipo=c` a la dirección. El navegador recuerda la última elegida.

### Dónde vive el imagotipo

Hay una sola definición: los cinco trazos `<path id="imagotipo-…">` al inicio de `index.html`, en una caja de 100 × 100.

- `imagotipo-marca`, `-meta`, `-ghl` e `-ia` son la silueta de cada tema. En A y C las cuatro son iguales.
- `imagotipo-detalle` es la capa de encima: la lente en A y la borla en C. En B está vacía.
- `#simbolo` muestra la silueta del tema en que está. Las variables `--forma-*` de `styles.css` eligen cuál.
- Los logos son `#simbolo` más las letras oficiales (`#palabra-…`). En `script.js` los arma la función `logo()`.
- Las fotos son capas en `assets/img/capas/`: un fondo que se recorta con el imagotipo (`clipPath`) y, encima, la persona y las tarjetas. En `script.js` las arma `fotoForma()`.
- Los favicons de cada propuesta son `assets/logos/imagotipo-a.svg`, `-b` y `-c`.

### Dejar fija la propuesta elegida y quitar el selector

1. Abre `imagotipo-revision.js` y busca la propuesta elegida dentro de `PROPUESTAS`.
2. Copia sus trazos `marca`, `meta`, `ghl` e `ia` en el atributo `d` de los `<path>` del mismo nombre en `index.html`.
3. Copia `detalle` en `d` de `imagotipo-detalle`:
   - **A:** deja `fill="#FFFFFF"` y `fill-opacity="0.34"`.
   - **B:** deja `d=""`.
   - **C:** borra el atributo `fill` y deja `fill-opacity="1"`, para que la borla tome el color del curso.
4. En `<link rel="icon">`, apunta a `assets/logos/imagotipo-X.svg`, con la letra de la propuesta elegida.
5. Borra la línea `<script src="imagotipo-revision.js" defer></script>` de `index.html` y borra el archivo `imagotipo-revision.js`.
6. Opcional: borra los favicons de las propuestas descartadas. También puedes borrar las imágenes y los logos que ya no se usan: `hero-ecosistema.webp`, `portada-*.webp`, `recursos-*.webp`, `metodo-progresion.webp` y los `logo-*.svg`.

### Volver a la versión aprobada

La rama `main` no se tocó y GitHub Pages sigue publicándola. Si Luis prefiere no cambiar nada, basta con no fusionar esta rama. Para trabajar de nuevo sobre la aprobada:

```bash
git checkout main
```

Para borrar la rama de propuestas, en tu equipo y en GitHub:

```bash
git branch -D imagotipo-organico
git push origin --delete imagotipo-organico
```

### Imágenes pendientes en esta rama

Las fotos de la pareja (preguntas frecuentes) y de la ejecutiva (cierre) llegaron con las barras dentro del archivo y sin capas separadas. En esta rama muestran un marcador con la proporción correcta. Los prompts para generarlas por capas están en `prompts-imagenes.md`, en "Imagotipo nuevo". La banda de "Cómo funciona" ahora se arma en vivo: el imagotipo en cinco tamaños sobre la foto de ciudad.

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
