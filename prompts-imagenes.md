# Prompts de imágenes · De Cero a Pro

La página ya tiene todas sus imágenes. Estos prompts sirven para crear variantes con otras personas, espacios o formatos, dentro de la misma línea gráfica.

> **Rama `imagotipo-organico`:** los prompts de abajo describen el isotipo anterior, de seis formas. Para el imagotipo nuevo y sus formas usa la sección "Imagotipo nuevo", justo debajo.

## Imagotipo nuevo (rama `imagotipo-organico`)

En esta rama, la página arma las fotos en vivo: recorta un fondo con una de las formas y pone encima a la persona. Por eso conviene generar **dos capas por imagen**: la persona recortada sobre fondo transparente y el espacio de fondo, sin forma. Así sirven con cualquier forma sin generarlas de nuevo.

Adjunta como referencia la forma que va a recortar la foto (`assets/logos/forma-circulo.svg` en preguntas frecuentes, `forma-gruesa.svg` en el cierre) y `assets/img/capas/hero-frente.webp` para el estilo de luz y recorte.

### Preguntas frecuentes · pareja

Sustituye al marcador de `.faq__imagen`. Proporción 1117×1500, unos 3:4.

```text
Capa 1. Fotografía editorial realista, proporción 3:4, fondo transparente. Una mujer y un hombre de medio cuerpo revisan juntos una tableta y sonríen. Ella lleva saco beige; él, suéter gris claro y camisa blanca. Recorte preciso de pelo y manos. La cintura se desvanece suavemente hacia transparente. Luz natural suave. Sin texto, letras ni logos.
Capa 2. El mismo encuadre 3:4, sin personas: una oficina luminosa y moderna, con balcones curvos de vidrio, madera clara y líneas de luz cálida. Fotografía realista, sin texto.
```

### Cierre · ejecutiva frente a la ciudad

Sustituye al marcador de `.cierre__imagen`. Proporción 1191×1600, unos 3:4. Va sobre fondo grafito.

```text
Capa 1. Fotografía editorial realista, proporción 3:4, fondo transparente. Una profesional de traje gris oscuro, de espaldas a tres cuartos, mira hacia el horizonte con las manos en los bolsillos. Recorte preciso. La cadera se desvanece suavemente hacia transparente. Luz de atardecer suave. Sin texto, letras ni logos.
Capa 2. El mismo encuadre 3:4, sin personas: una ciudad al anochecer vista desde lo alto, con edificios iluminados y cielo azul profundo. Fotografía realista, sin texto.
```

Guarda las capas en `assets/img/capas/` como `faq-frente.webp`, `faq-fondo.webp`, `cierre-frente.webp` y `cierre-fondo.webp`. Después cambia el marcador por el mismo bloque `<svg class="foto-forma">` del hero, con esas rutas.

## Cómo usarlos

1. Adjunta siempre dos referencias: `assets/img/hero-ecosistema.webp` y el isotipo del curso, en `assets/logos/`.
2. Pide fondo transparente. Si el modelo no lo permite, pide fondo blanco liso y recórtalo.
3. Guarda el resultado en WebP con el nombre del archivo que quieras sustituir, en `assets/img/`.
4. Si el modelo deforma las seis formas, genera la persona y el interior por separado. Después móntalos sobre el isotipo en Photoshop.

## Dónde está cada imagen

| Archivo | Sección | Origen |
|---|---|---|
| `hero-ecosistema.webp` | Hero | Imagen oficial |
| `portada-meta-ads.webp` | Portada de Meta Ads | Composición con la foto de ciudad azul |
| `portada-go-high-level.webp` | Portada de Go High Level | Composición con el interior de madera |
| `portada-agentes-ia.webp` | Portada de Agentes IA | Composición con la foto de la red de puntos |
| `metodo-progresion.webp` | Cómo funciona | Imagen oficial de las once formas, con un retoque mínimo en el agua |
| `recursos-*.webp` | Recursos con IA | Composiciones |
| `faq-acompanamiento.webp` | Preguntas frecuentes | Imagen oficial de la pareja con tableta |
| `cierre-horizonte.webp` | Cierre | Imagen oficial de la ejecutiva frente a la ciudad |

## La regla de la marca

Seis formas verticales crecen de izquierda a derecha, de una línea fina a una forma llena. Son ventanas hacia un mismo espacio. La persona o el objeto queda delante y rompe el borde de las formas.

## Hero del ecosistema

```text
Composición publicitaria vertical, proporción 4:5, fondo transparente. Usa las seis formas verticales del isotipo adjunto, sin cambiar su silueta ni su orden. Dentro de las formas se ve, de manera continua, un interior moderno de madera curva con líneas de luz cálida.
Delante, recortado con precisión, un profesional de medio cuerpo sonríe y sostiene una tableta. Ropa en tonos neutros. La cintura se desvanece suavemente hacia blanco.
Luz natural suave, fotografía editorial realista. Sin texto, letras ni logos añadidos.
```

## Portada de Meta Ads

Sustituye a `portada-meta-ads.webp` (1400×1500).

```text
Composición publicitaria, proporción 14:15, fondo transparente. Usa las seis formas verticales del isotipo adjunto, sin cambiar su silueta ni su orden, alineadas a la derecha. Dentro de las formas se ve una ciudad moderna al anochecer, teñida con un degradado de azul eléctrico #0024FF a cian #00B6FF.
Una emprendedora de medio cuerpo mira hacia arriba y sonríe. Junto a ella flota una tarjeta blanca con una gráfica de barras ascendente, sin cifras.
Luz de estudio suave, sombras discretas, fotografía realista. La persona conserva su color natural. Sin texto, letras ni logos añadidos.
```

## Portada de Go High Level

Sustituye a `portada-go-high-level.webp` (1400×1500).

```text
Composición publicitaria, proporción 14:15, fondo transparente. Usa las seis formas verticales del isotipo adjunto, sin cambiar su silueta ni su orden, alineadas a la derecha. Dentro de las formas se ve un interior moderno de madera curva, teñido con un degradado de celeste #00CAFF a lima #93FF16.
Primer plano de unas manos que usan un teléfono. El teléfono sale por el borde de la forma más grande. Cerca flotan dos tarjetas blancas: un calendario y un tablero de tres columnas, sin texto.
Luz de estudio suave, sombras discretas, fotografía realista. La persona conserva su color natural. Sin texto, letras ni logos añadidos.
```

## Portada de Agentes IA

Sustituye a `portada-agentes-ia.webp` (1400×1500).

```text
Composición publicitaria, proporción 14:15, fondo transparente. Usa las seis formas verticales del isotipo adjunto, sin cambiar su silueta ni su orden, alineadas a la derecha. Dentro de las formas se ve una red de puntos y líneas de luz, teñida con un degradado de ámbar #FFAA3F a coral #EA7150.
Una persona trabaja de perfil frente a una laptop, con expresión tranquila. Cerca flotan dos burbujas de chat hechas solo con barras, sin texto.
Luz de estudio suave, sombras discretas, fotografía realista. La persona conserva su color natural. Sin texto, letras ni logos añadidos.
```

## Fondos degradados

Los tres fondos oficiales ya están en `assets/img/`. Para otros formatos:

```text
Fondo abstracto en proporción 16:9, malla de degradado muy suave con un color en cada esquina: [COLORES]. Transiciones amplias, sin formas, sin ruido, sin texto.
```

| Curso | [COLORES] |
|---|---|
| Meta Ads | cian #00FFFF, violeta #3300DD, azul #0050FF y azul noche #00001E |
| Go High Level | verde profundo #005500, lima #A8F000 y azul #004499 |
| Agentes IA | óxido #7F3500, coral #FF7A5C, ámbar #FFB040 y café #3D2000 |
