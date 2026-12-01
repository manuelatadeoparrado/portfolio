# mnu. — portfolio

Web portfolio de Manuela Tadeo Parrado · Diseño de espacios · Elisava.
Identitat personal, 2026-27.

## Estructura

```
portfolio/
├── index.html      → estructura de la web (proyectos, proyecto, sobre mí, contacto)
├── css/style.css   → estilos (tipografía, retícula, colores)
├── js/data.js      → datos de cada proyecto (textos, ficha, imágenes)
├── js/main.js      → interacciones
├── contenido/      → textos de cada proyecto (copia de trabajo)
├── img/            → imágenes de los proyectos
└── .nojekyll       → para que GitHub Pages sirva los archivos tal cual
```

## Base de diseño

- Fondo blanco, todo en minúsculas, líneas finas.
- Tipografías: **Inter Tight** (textos) + **Geist Mono** (menú, números, fichas).
- Contenido en un bloque estrecho abajo a la izquierda. Imagen grande del proyecto abajo a la derecha.
- Ampliaciones al pasar el ratón: arriba a la derecha.
- Códigos de proyecto: `mnu—001`, `mnu—002`…

## Cómo editar

- **Lista de proyectos, textos e imágenes:** en `js/data.js`, el array `PR` (un objeto por proyecto; sin imágenes = plantilla gris). Copia de trabajo de cada proyecto en `contenido/mnu-00X_nombre.md`.
- **Imágenes:** guardarlas en `img/` con este nombre: `mnu-001_01.jpg`, `mnu-001_02.jpg`…
  - Ancho máximo 1600 px, JPG, menos de 300 KB cada una.
- Fotos editadas con IA: el pie lo dice ("foto editada con ia").

## Publicar (GitHub Pages)

1. Crear el repositorio `portfolio` en github.com (público).
2. Subir todos los archivos de esta carpeta.
3. Settings → Pages → Branch: `main` / carpeta `/ (root)` → Save.
4. La web queda en `https://manuelatadeoparrado.github.io/portfolio/`.

## Pendiente

- Imágenes reales de los proyectos 01, 02, 04 y 05 (03 muku-kai hecho).
- Sobre mí: año de inicio, idiomas, qué poner de CYPE.
- Email de contacto.
