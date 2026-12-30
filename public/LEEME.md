# Dónde va cada imagen

Todo lo que está en esta carpeta se publica en la raíz del sitio:
`public/gabriela.jpg` se sirve como `/gabriela.jpg`.

## Fotos sueltas

| Archivo | Dónde se ve | Proporción | Tamaño sugerido |
|---|---|---|---|
| `gabriela.jpg` | Sección "Sobre mí" | 4:5 vertical | 1200 × 1500 px |
| `marca/hero.jpg` | Fondo de la portada | Horizontal amplia | 2400 × 1600 px |
| `og/im-motors.jpg` | Vista previa al compartir por WhatsApp | 1.91:1 exacta | 1200 × 630 px |
| `marca/favicon.png` | Icono de la pestaña | Cuadrada | 192 × 192 px |

## Dónde va cada foto

El catálogo se organiza en **residenciales → modelos**, y la carpeta refleja
esa jerarquía. Estas carpetas ya existen y están vacías esperando fotos:

    public/properties/
      almaha/
        conjunto/    ✅ fachada y vista aérea
        aliso/       ✅ interior + recorrido en video
      vassari/
        conjunto/    ⬜ fachada, amenidades, acceso
        arezzo/      ⬜ interior del modelo Arezzo
      zivalam/
        conjunto/    ⬜ fachada, amenidades, lobby
        dorinta/     ⬜ interior del modelo Dorinta
        fericit/     ⬜ interior del modelo Fericit
        liniste/     ⬜ interior del modelo Liniste

**La regla:** si la foto muestra algo que comparten todos los modelos
—fachada, alberca, gimnasio, caseta, áreas verdes— va en `conjunto/`. Si
muestra el interior de una unidad concreta, va en la carpeta de ese modelo.

**Dónde se ve cada galería**

- La del **conjunto** aparece en la cabecera del bloque del residencial.
- La del **modelo** aparece en su tarjeta (la 1ª foto es la portada).
- La **ficha** une las dos: primero el interior del modelo, después el conjunto.

**Formato:** 4:3 horizontal, 1600 × 1200 px, comprimidas. El nombre del
archivo da igual —lo mapea `src/data/residenciales.js`— pero conviene que se
entienda.

## Publicar un residencial

Cada residencial y cada modelo tienen un campo `published` en
`src/data/residenciales.js`. Mientras esté en `false` no aparece en la
página. Vassari y Zivalam están en `false` hasta tener fotos y ficha técnica:
un residencial a medias se ve peor que no estar.

Para publicarlo: completa los `TODO` del objeto, conecta las fotos y cambia
`published: false` por `published: true`.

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
  elemento del video en `src/data/residenciales.js`.
- El audio nunca se reproduce solo; lo decide quien mira.

### Para cambiar cuántas fotos hay

Edita el arreglo `gallery` del residencial o del modelo en
`src/data/residenciales.js`. El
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
