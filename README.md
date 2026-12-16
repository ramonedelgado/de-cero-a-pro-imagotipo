# De Cero a Pro · Landing del ecosistema

Maqueta en HTML, CSS y JavaScript vanilla. Una landing, una plantilla y tres pieles de color: Meta Ads, Go High Level y Agentes IA.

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

Revisa siempre el par `--c-cta` y `--c-cta-texto`, que deben tener un contraste mínimo de 4.5:1. Por eso Go High Level usa botón amarillo con texto verde oscuro, y Agentes IA usa terracota con texto blanco: el blanco sobre `#1FA855` o `#D97757` no alcanza ese mínimo.

### Añadir un cuarto curso

1. Copia un bloque `[data-theme]` en `styles.css`.
2. Copia una entrada de `CURSOS` en `script.js`.
3. En `index.html`, añade su pestaña, sus tarjetas, sus enlaces y su opción de paleta.
4. Ajusta a cuatro las columnas de `.pestanas`, `.hero__cursos`, `.comparativa` y `.testimonios`.

## Recursos recibidos y faltantes

- **Tipografía:** llegaron Mohol Bold y Mohol Thin. Thin hace la función de "light" en los titulares. Raleway se tomó de las fuentes instaladas en el equipo.
- **Logos y gráficos de marca:** no llegaron. El logotipo es provisional y está escrito en Mohol. El motivo del cero que gana peso es una propuesta de esta maqueta.
- **Cifras en Raleway:** el 7 de Mohol tiene el borde derecho recto y a tamaño de precio parece cortado. Por eso los precios usan Raleway.
- **Licencia de Mohol:** confirma que cubre uso web antes de publicar.
- **Peso de las fuentes:** suman unos 715 KB. Conviértelas a WOFF2 antes de publicar para acelerar la carga en móvil.
