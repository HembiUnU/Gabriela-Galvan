# Dónde va cada imagen

Todo lo que está en esta carpeta se publica en la raíz del sitio:
`public/gabriela.jpg` se sirve como `/gabriela.jpg`.

## Fotos sueltas

| Archivo | Dónde se ve | Proporción | Tamaño sugerido |
|---|---|---|---|
| `gabriela.jpg` | Sección "Sobre mí" | 4:5 vertical | 1200 × 1500 px |
| `properties/hero.jpg` | Fondo de la portada | Horizontal amplia | 2400 × 1600 px |
| `og/portada.jpg` | Vista previa al compartir por WhatsApp | 1.91:1 exacta | 1200 × 630 px |
| `favicon.svg` | Icono de la pestaña | Cuadrada | 64 × 64 px |

## Galerías de los departamentos

La ficha tiene un carrusel. Las fotos van numeradas y **la número 1 es la
portada** que se ve en la tarjeta del listado.

La ficha del departamento usa la carpeta `properties/dos-recamaras/`.

Dentro: `1.jpg`, `2.jpg`, `3.jpg`… en **4:3 horizontal**, 1600 × 1200 px.

Ahora mismo la galería espera 6 fotos, con este orden previsto:

1. Fachada del conjunto
2. Sala y comedor
3. Cocina
4. Recámara principal
5. Amenidades (alberca / áreas comunes)
6. Amenidades (deportivas)

## Videos

Puedes mezclar videos con las fotos en el mismo arreglo `gallery`. El tipo se
detecta por la extensión: `.mp4`, `.webm` o `.mov`.

En el carrusel el video se muestra con su primer fotograma y un botón de
reproducción; al hacer clic se abre a pantalla completa **con controles**. No
se reproduce dentro de la tarjeta a propósito: gastaría datos móviles y el
carrusel podría avanzar encima mientras se ve.

Recomendaciones:

- **H.264 en `.mp4`** — es el formato que reproducen todos los navegadores.
- **Menos de 20 MB** y menos de dos minutos. El video actual pesa 9.9 MB y
  dura 1:26, que está bien.
- **No lo pongas como primer elemento**: esa posición es la portada de la
  tarjeta y ahí conviene una foto.
- Si el primer fotograma sale feo, añade `poster: "/ruta/portada.jpg"` al
  elemento del video en `src/data/developments.js`.
- El audio nunca se reproduce solo; lo decide quien mira.

### Para cambiar cuántas fotos hay

Edita el arreglo `gallery` de la ficha en `src/data/developments.js`. El
carrusel, los puntos, el contador y el visor a pantalla completa se ajustan
solos: no hay que tocar ningún componente.

Ponle a cada foto una descripción real en el campo `alt` ("Cocina integral",
no "foto 3"). Se lee en voz alta para quien usa lector de pantalla y aparece
como pie de foto en el visor.

## Reglas

- **El nombre debe coincidir exactamente**, incluida la extensión. Si guardas
  `gabriela.png` en vez de `.jpg` no carga: cambia el nombre del archivo o
  edita la ruta en `src/data/about.js`.
- Mientras un archivo no exista, el sitio no se rompe: muestra un degradado
  de reserva en su lugar.
- Comprime antes de subir (TinyPNG o Squoosh). Una foto de cámara pesa 5 MB
  y tarda en cargar en datos móviles, que es como llega la mayoría.
- `hero.jpg` se recorta distinto en celular y en computadora: deja aire
  alrededor del motivo principal para que no se corte.
