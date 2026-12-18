<p align="center">
  <a href="https://algoritmoazul.com">
    <img src="static/img/brand/logo.svg" alt="Algoritmo Azul" width="96">
  </a>
</p>

<h1 align="center">Algoritmo Azul</h1>

<p align="center">
  <strong>Algoritmos al servicio del mar</strong><br>
  Divulgación en español sobre cómo la informática ayuda a conocer, vigilar y proteger el mar.
</p>

<p align="center">
  <a href="https://algoritmoazul.com"><strong>algoritmoazul.com</strong></a>
  ·
  <a href="https://algoritmoazul.com/articulos">Artículos</a>
  ·
  <a href="https://algoritmoazul.com/temas">Temas</a>
  ·
  <a href="https://algoritmoazul.com/acerca-de">Acerca de</a>
</p>

---

## De qué va

El océano cubre más de dos tercios del planeta y, aun así, es uno de los lugares que peor conocemos. Satélites, sensores, robots submarinos y algoritmos están cambiando eso: permiten medir el mar en tiempo casi real, descubrir la pesca ilegal, seguir la contaminación o contar especies a partir de imágenes y sonidos.

**Algoritmo Azul** cuenta esas historias en español, sin dar por supuestos conocimientos técnicos y con fuentes de calidad. Se publica un artículo al mes.

### Temas

| Tema | De qué trata |
| --- | --- |
| 🛰️ Observar el océano | Satélites, sensores y robots que miden el mar, y los algoritmos que convierten sus datos en conocimiento. |
| 🎣 Pesca sostenible | Cómo la informática ayuda a vigilar la pesca, descubrir la ilegal y gestionar mejor los recursos. |
| 🛢️ Contaminación | Detectar y seguir plásticos, vertidos y ruido para saber dónde actuar. |
| 🌡️ Clima y océano | El mar regula el clima del planeta: medir cómo cambia es el primer paso para entenderlo. |
| 🐋 Vida marina | Contar, identificar y proteger especies con imágenes, sonido y modelos. |

### Artículos publicados

- [Barcos oscuros: cómo los satélites y el aprendizaje profundo destapan la pesca que no se ve](https://algoritmoazul.com/articulos/barcos-oscuros)
- [Argo: casi 4.000 robots que bucean para tomar el pulso al océano](https://algoritmoazul.com/articulos/flotadores-argo)

## Cómo está hecho

Es un sitio estático hecho con [Docusaurus 3](https://docusaurus.io/), con el mismo diseño que [trustworthy-algorithms.com](https://trustworthy-algorithms.com/) pero en azul. No usa base de datos ni servidor: cada artículo es un archivo MDX y los listados se generan a partir de dos archivos JSON. Incluye un buscador local que se construye en cada compilación.

```
src/
├── pages/
│   ├── index.js                  Portada
│   ├── acerca-de.mdx             Página "Acerca de"
│   ├── articulos/                Un archivo .mdx por artículo (y el listado, index.mdx)
│   └── temas/                    Una página por tema, más el índice de temas
├── data/
│   ├── articulos.json            Título, fecha, temas y resumen de cada artículo
│   └── temas.json                Nombre y descripción de cada tema
├── components/                   Cabecera de artículo, tarjetas, chips de tema…
├── plugins/                      Índice del buscador local
├── theme/SearchBar/              Caja de búsqueda
└── css/custom.css                Estilos y colores del sitio
static/
├── CNAME                         Dominio propio (algoritmoazul.com)
└── img/                          Logotipo, favicon e iconos de la familia de sitios
```

## Publicar un artículo

1. Crea `src/pages/articulos/<slug>.mdx`. Lo más cómodo es copiar uno existente: mantén el bloque inicial (`title`, `description`, `hide_table_of_contents`, `wrapperClassName`) y el componente `<PostHeader url="/articulos/<slug>" />`.
2. Añade su entrada **al principio** de `src/data/articulos.json`:

   ```json
   {
     "url": "/articulos/<slug>",
     "title": "Título del artículo",
     "date": "AAAA-MM-DD",
     "temas": ["observar", "clima"],
     "excerpt": "Resumen de una o dos frases para la portada y los listados."
   }
   ```

   Los valores de `temas` son los `slug` de `src/data/temas.json`: `observar`, `pesca`, `contaminacion`, `clima` y `vida`.
3. Haz `push` a `main`. El sitio se publica solo en unos minutos.

Para añadir un tema nuevo, añádelo a `src/data/temas.json` y crea su página en `src/pages/temas/<slug>.js` copiando una de las existentes.

## Desarrollo en local

Necesita Node.js 20 o posterior.

```bash
npm ci          # instala las dependencias
npm start       # servidor de desarrollo en http://localhost:3000
npm run build   # compila el sitio en build/
npm run serve   # sirve la compilación para revisarla
```

## Despliegue

Cada `push` a `main` lanza el flujo de GitHub Actions [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que compila el sitio y lo publica en la rama `gh-pages`, servida por GitHub Pages en [algoritmoazul.com](https://algoritmoazul.com) gracias a `static/CNAME`. Si se borra ese archivo, el sitio pasa a publicarse como vista previa en https://vicegd.github.io/algoritmoazul/.

## Sitios hermanos

- [trustworthy-algorithms.com](https://trustworthy-algorithms.com/): investigación sobre algoritmos confiables.
- [learnalgorithms.dev](https://learnalgorithms.dev/): aprender algoritmia.
- [algorithmscourse.com](https://algorithmscourse.com/)
- [vicegd.github.io/algorithms](https://vicegd.github.io/algorithms/)

## Autor

[Vicente García Díaz](https://www.vicentegarciadiaz.com) · [LinkedIn](https://www.linkedin.com/in/vicegd) · [X](https://x.com/vicegd)

## Licencia

El código del sitio se distribuye con licencia [MIT](LICENSE).
