# Sistema de diseño — Gabriela Galván

## 1. Roles de color (no decorativos)

| Rol | Token | Hex | Uso exclusivo |
|---|---|---|---|
| Marca / autoridad | `navy-900` | `#0b1b38` | Header, footer, bloques oscuros, texto principal |
| Superficie base | `white` | `#ffffff` | Fondo por defecto |
| Superficie alterna | `bone-100` | `#f8f7f4` | Secciones intercaladas (ritmo visual) |
| Acento / prestigio | `gold-400` | `#d2a94a` | Filetes, iconos, badges sobre navy, CTA secundario |
| Acento texto claro | `gold-700` | `#85591f` | Único dorado legible como texto sobre blanco |
| Acción / conversión | `emerald-600` | `#0f7d5c` | **CTA primario y solo eso** + estado "Disponible" |
| Texto secundario | `ink-500` | `#5a6478` | Párrafos de apoyo, metadatos |
| Texto terciario | `ink-400` | `#67707f` | Hints, etiquetas de specs, notas al pie |
| Filete | `hairline` | `#e6e3dc` | Bordes de 1px, separadores |

**Regla de escasez:** el esmeralda aparece como máximo **una vez por pantalla visible**.
Si todo es CTA, nada es CTA. El dorado nunca compite con el esmeralda por la acción;
el dorado adorna, el esmeralda convierte.

## 2. Contrastes verificados (WCAG 2.1)

| Combinación | Ratio | Nivel |
|---|---|---|
| Blanco sobre `navy-900` | 17.10 | AAA |
| `navy-900` sobre `bone-100` | 15.96 | AAA |
| `navy-200` sobre `navy-900` | 11.00 | AAA |
| `gold-300` sobre `navy-900` | 9.80 | AAA |
| `ink-600` sobre blanco | 8.11 | AAA |
| `gold-400` sobre `navy-900` | 7.75 | AAA |
| `navy-900` sobre `gold-400` (botón dorado) | 7.75 | AAA |
| `gold-700` sobre blanco | 6.09 | AA |
| `navy-400` sobre `navy-950` | 5.06 | AA |
| `ink-400` sobre blanco | 5.00 | AA |
| `ink-400` sobre `bone-100` | 4.67 | AA |
| `danger` sobre blanco (errores) | 6.57 | AA |
| `ink-500` sobre blanco | 5.95 | AA |
| Blanco sobre `emerald-600` (CTA) | 5.11 | AA |

**Prohibido:** `gold-500` sobre blanco → 2.91, falla. `emerald-500` sobre blanco → 3.51,
solo válido en texto ≥24px o iconografía.

**Verifica siempre sobre `bone-100`, no solo sobre blanco.** Es el fondo alterno de
media página y resta ~0.3 de ratio: `ink-400` pasaba en blanco y fallaba en bone hasta
que se corrigió de `#757e8f` a `#67707f`.

## 3. Tipografía

- **Fraunces** (`font-display`) — titulares. Serif de contraste alto: transmite patrimonio
  sin caer en el barroco de Playfair. Solo pesos 600/700, nunca en párrafos.
- **Inter** (`font-sans`) — interfaz y cuerpo. Legible a 14px en móvil.
- Precios y superficies: clase `.tnum` (`font-variant-numeric: tabular-nums`) para que
  las cifras se alineen verticalmente en las tarjetas comparadas.

Escala fluida con `clamp()`: `text-hero`, `text-display`, `text-title`, `text-lead`, `text-eyebrow`.
No hay saltos de breakpoint en tipografía — se interpola entre 360px y 1440px.

## 4. Convenciones

- Usa **alias semánticos** (`bg-surface-alt`, `text-accent-ink`, `bg-action`) en componentes
  nuevos. Cambiar la marca debe ser editar 8 variables, no 40 archivos.
- Sombras siempre tintadas en navy (`shadow-card`), nunca `rgb(0 0 0)`: el negro puro
  sobre neutros cálidos produce un gris sucio.
- Animaciones de entrada solo con `animate-fade-up` y respetando `prefers-reduced-motion`
  (ya cubierto globalmente en `index.css`).
