# Blog de viajes | Ingeniería Web

 El blog permitirá explorar destinos, buscarlos por nombre, filtrarlos por categoría y consultar la ficha de cada destino en una URL propia.

## Reparto de tareas

- **Elena — Diseño y estructura visual.** Preparar la portada en HTML, diseñar la cabecera, el menú, las tarjetas y el pie de página, adaptar la web a móvil, tablet y ordenador, y crear el logo y el favicon.
- **Francesco — Datos y funcionalidades.** Preparar el JSON de destinos, cargar los datos y generar las tarjetas con JavaScript, programar el buscador y los filtros con jQuery, y conectar cada tarjeta con su ficha de detalle.
- **Ambos — Integración y pruebas.** Acordar la estructura de los datos y los identificadores de los elementos HTML que usa JavaScript, integrar los cambios y probar la navegación y el diseño en distintos tamaños de pantalla.

## Archivos y carpetas

| Ruta | Responsable | Contenido |
| --- | --- | --- |
| `index.html` | Elena | Estructura de la portada con cabecera, menú, buscador, controles de filtrado, contenedor de tarjetas y pie de página. |
| `css/styles.css` | Elena | Estilos generales del blog, incluidas las tipografías, los colores, la navegación, las tarjetas, los botones y la ficha de detalle. |
| `css/responsive.css` | Elena | Reglas para adaptar el menú, la cuadrícula de tarjetas y la ficha de detalle a móvil, tablet y ordenador. |
| `img/logo.png` | Elena | Logo del blog que se muestra en la cabecera. |
| `img/favicon.ico` | Elena | Icono que aparece en la pestaña del navegador. |
| `img/iconos/` | Elena | Iconos que se utilicen en la interfaz. |
| `destino.html` | Francesco | Plantilla común de la ficha de detalle, con espacios para el nombre, la imagen y la descripción del destino. |
| `data/data.json` | Francesco | Listado de destinos. Cada entrada incluye un ID único, nombre, categoría, ruta de la imagen, resumen para la tarjeta y descripción para la ficha. |
| `js/main.js` | Francesco | Carga el JSON en la portada, genera las tarjetas y crea el enlace de cada destino, por ejemplo `destino.html?id=1`. |
| `js/filtros.js` | Francesco | Gestiona el buscador y los filtros por categoría y actualiza las tarjetas visibles según ambos criterios. |
| `js/destino.js` | Francesco | Lee el ID de la URL, busca el destino en el JSON y rellena su ficha. Muestra un aviso si el destino no existe. |
| `img/destinos/` | Francesco | Fotografías de los destinos. Sus rutas se indican en `data/data.json`. |
| `README.md` | Ambos | Descripción del proyecto, reparto de tareas y guía de archivos. |
| `EjercicioFinalIWI (1).pdf` | Ambos | Enunciado de la práctica para consultar los requisitos de la asignatura. |

Elena define el aspecto de las tarjetas y Francesco las genera desde el JSON usando la estructura y las clases CSS que acordéis. La portada y las fichas comparten los estilos de la web.