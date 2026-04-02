# Scroll Video

Efecto de video controlado por scroll, estilo Apple.

## Estructura

```
scroll-video/
├── index.html
├── style.css
├── script.js
└── frames/
    ├── frame_0001.png
    ├── frame_0002.png
    └── ... (109 frames)
```

## Cómo usar

1. Clona el repositorio
2. Abre `index.html` en un navegador — o sirve con cualquier servidor estático

```bash
# Con Python
python3 -m http.server 8080

# Con Node.js (npx)
npx serve .
```

Luego abre `http://localhost:8080`.

> **Nota:** Los frames deben servirse desde un servidor HTTP. Abrir el archivo directamente (`file://`) puede bloquear la carga de imágenes en algunos navegadores.

## Parámetros a ajustar en `style.css` y `script.js`

| Parámetro | Dónde | Qué hace |
|---|---|---|
| `109 * 12px` | `style.css` → `body height` | Controla cuánto scroll hay en total |
| `12px` | Mismo valor | Pixels de scroll por frame — más alto = más lento |
| `TOTAL_FRAMES` | `script.js` | Número total de frames |

## GitHub Pages

Para publicarlo en GitHub Pages, activa Pages desde `Settings → Pages → Deploy from branch (main / root)`.
