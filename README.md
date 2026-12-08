# algoritmoazul.com

Divulgación en español sobre cómo la informática ayuda a conocer, vigilar y proteger el mar.

Sitio estático hecho con [Docusaurus](https://docusaurus.io/), con el mismo estilo que
[trustworthy-algorithms.com](https://trustworthy-algorithms.com/), en azul.

## Estructura

- `src/pages/articulos/`: un archivo `.mdx` por artículo.
- `src/data/articulos.json`: título, fecha, temas y resumen de cada artículo (portada, listados y temas).
- `src/data/temas.json`: los temas del sitio.
- `src/plugins/docusaurus-plugin-local-search.js`: índice del buscador, que se genera en cada compilación.

## Añadir un artículo

1. Crea `src/pages/articulos/<slug>.mdx` (copia uno existente).
2. Añade su entrada al principio de `src/data/articulos.json`.

## Desarrollo

```bash
npm ci
npm start
```

Cada `push` a `main` compila y publica el sitio en la rama `gh-pages` (GitHub Pages).
Mientras no exista `static/CNAME`, se publica como vista previa en https://vicegd.github.io/algoritmoazul/.

## Licencia

[MIT](LICENSE)
