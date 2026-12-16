# De Cero a Pro · Landing del ecosistema

Maqueta en HTML, CSS y JavaScript vanilla. Una landing, una plantilla y tres pieles de color: Meta Ads, Go High Level y Agentes IA.

El estilo visual sigue el de la landing de UnoSuite: barra de cristal, antetítulos con línea, palabras en degradado, panel de cristal sobre el hero, íconos de línea, filas con flecha, secciones profundas con halos y cierre centrado. Son propios de De Cero a Pro la tipografía Mohol en mayúsculas, la paleta de cada curso y las imágenes.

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
| `assets/fonts/` | Mohol Bold y Thin, Raleway Regular, SemiBold y Bold |
| `assets/img/` | Placeholders ilustrados de cada curso |

## Dónde sustituir el copy simulado

Busca `[SIMULADO]` en `index.html` y `script.js`. Al confirmar un dato, cambia el texto y borra la marca.

**En `script.js`, objeto `CURSOS`:** promesa, beneficios, temario, duración, nivel, precio, testimonio, para quién es y qué incluye. Cada dato se escribe una sola vez y se actualiza en el detalle, la comparativa, los testimonios y la lista de precios. En las plantillas, `SIM` añade la marca a precios, temario y testimonios: quítala ahí cuando sean reales.

**En `index.html`:** hero, tarjetas de curso, pasos, garantía, preguntas frecuentes, cierre y aviso del pie.

**Enlaces de pago:** escribe la URL en el campo `pago` de cada curso. Mientras esté vacío, los botones muestran un aviso de maqueta.

Antes de publicar, borra también la línea `<meta name="robots" content="noindex">`.

## Dónde van los recursos gráficos

Guarda todo en `assets/img/`. Cada imagen pendiente muestra en pantalla el nombre del archivo que espera.

| Recurso | Dónde se cambia |
|---|---|
| Logo | `index.html`, los dos elementos `.logo` y el grupo `.s-logo` de la suite |
| Hero del ecosistema | `index.html`, figura `.hero__imagen`: cambia el `<svg>` por un `<img>` |
| Imágenes de curso | `script.js`, `CURSOS.<curso>.imagen`: `src` es 16:9, `movil` es 4:5. Después pon `pendiente: null` |
| Persona en la suite | `index.html`, figura `#suite` |

### Imagen de la suite

La ilustración actual cambia de color con los tokens. Una fotografía no puede hacerlo, así que tienes dos opciones:

1. **Una sola foto:** cambia el `<svg>` por un `<img>`. Los botones seguirán actualizando el prompt. Borra de `actualizarTaller()` la línea que cambia el `viewBox`.
2. **Una foto por paleta y formato:** genera las ocho versiones, usa un `<img id="suite-img">` y cambia su `src` dentro de `actualizarTaller()`, en lugar de la línea del `viewBox`.

## Cómo cambiar el color de un curso

Edita su bloque en `styles.css` y nada más. Por ejemplo:

```css
[data-theme="meta"] {
  --azul: #0866FF;
  --azul-profundo: #003A8C;
  --cian: #00C2FF;
  ...
}
```

Los componentes solo leen las variables `--c-*`, por lo que el cambio llega a botones, tarjetas, fondos, pestañas, acordeones e ilustración de la suite. Las imágenes de `assets/img/` son archivos independientes: genera una versión nueva con el prompt correspondiente.

El degradado del botón va de `--c-cta` a `--c-cta-2`. La línea superior y las palabras destacadas usan `--c-degradado`. Los íconos y antetítulos usan `--c-etiqueta`.

Revisa siempre `--c-cta-texto` sobre los dos colores del botón. Deben tener un contraste mínimo de 4.5:1. Por eso Go High Level usa botón amarillo con texto verde oscuro, y Agentes IA usa terracota con texto blanco: el blanco sobre `#1FA855` o `#D97757` no alcanza ese mínimo.

### Añadir un cuarto curso

1. Copia un bloque `[data-theme]` en `styles.css`.
2. Copia una entrada de `CURSOS` en `script.js`, con sus íconos.
3. En `index.html`, añade su pestaña, sus tarjetas, sus enlaces y su opción de paleta.
4. Ajusta a cuatro las columnas de `.pestanas`, `.rutas`, `.comparativa` y `.testimonios`.

## Cómo cambiar un ícono

Los íconos son símbolos SVG al inicio de `index.html`, con nombres como `i-megafono` o `i-embudo`. En `script.js`, los campos `icono` e `iconos` de cada curso eligen cuál se usa: escribe el nombre sin `i-`.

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

- **Tipografía:** los titulares usan Mohol Thin, con Bold para las palabras clave. Los textos usan Raleway.
- **Cifras en Raleway:** el 7 de Mohol tiene el borde derecho recto y parece cortado. Por eso los precios usan Raleway.
- **Logos y gráficos de marca:** no llegaron. El logotipo es provisional y está escrito en Mohol. El motivo del cero que gana peso es una propuesta de esta maqueta.
- **Licencia de Mohol:** confirma que cubre uso web antes de publicar.
- **Peso de las fuentes:** suman unos 715 KB. Conviértelas a WOFF2 antes de publicar para acelerar la carga en móvil.
