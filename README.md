# Portfolio · Erick Caceres

Portfolio de diseño UI y desarrollo front-end: casos de estudio, experiencia y proyectos.

**Sitio:** [erickcaceresm.github.io](https://erickcaceresm.github.io)

## Tecnologías

- [Astro](https://astro.build): sitio estático, sin JavaScript de framework en el navegador.
- SCSS, organizado por capas: abstracts, base, componentes, layout y secciones.
- JavaScript sin dependencias para el menú, los contadores y las animaciones.
- GitHub Actions y GitHub Pages para compilar y publicar.

## Desarrollo local

Requiere Node 22.

```bash
npm install       # instala las dependencias
npm run dev       # servidor local en http://localhost:4321
npm run build     # genera el sitio en dist/
npm run preview   # sirve dist/ para revisarlo antes de publicar
```

## Estructura

```text
src/
├── components/   piezas del sitio y bloques de los casos de estudio
├── data/         proyectos y experiencia, como datos
├── layouts/      BaseLayout: head, metadatos, header y footer
├── pages/        una ruta por archivo (index, experiencia, proyectos/*)
├── scripts/      JavaScript del sitio
└── styles/       SCSS
public/           imágenes, fuentes y CV, servidos tal cual
```

## Casos de estudio

Cada caso es una página en `src/pages/proyectos/`. Se arma con un marco fijo y bloques reutilizables, y lo que es propio de cada caso se escribe directamente en la página.

| Bloque | Uso |
| --- | --- |
| `PortadaCaso` | Portada con título, resumen, ficha y la imagen del caso |
| `SeccionCaso` | Sección numerada con eyebrow, título, texto y contenido debajo |
| `PasosProceso` | Pasos del proceso, numerados automáticamente |
| `PaletaColor` | Tarjetas de color del sistema de diseño |
| `Tipografia` | Familia tipográfica y escala de estilos |
| `CifrasCaso` | Cifras de resultados |

Para agregar un caso:

1. Crea `src/pages/proyectos/<nombre>.astro` con `BaseLayout` y los bloques que necesite.
2. Agrega el proyecto a `src/data/proyectos.ts` para que aparezca en el inicio.
3. Guarda sus imágenes en `public/assets/images/<nombre>/`.

## Publicación

Cada push a `main` ejecuta el workflow `.github/workflows/deploy.yml`, que compila el sitio y lo publica en GitHub Pages.

## Licencia

[MIT](LICENSE)
