# mnu. — portfolio

Web portfolio de Manuela Tadeo Parrado · Diseño de espacios · Elisava.
Identitat personal, 2026-27.

## Estructura

```
portfolio/
├── index.html      → estructura de la web (proyectos, proyecto, sobre mí, contacto)
├── css/style.css   → estilos (tipografía, retícula, colores)
├── js/main.js      → interacciones y lista de proyectos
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

- **Lista de proyectos:** en `js/main.js`, el array `P` (tipología, lugar, año de cada proyecto).
- **Imágenes:** guardarlas en `img/` con este nombre: `mnu-001_01.jpg`, `mnu-001_02.jpg`…
  - Ancho máximo 1600 px, JPG, menos de 300 KB cada una.
- **Textos:** en `index.html`. Frases cortas, en primera persona.

## Publicar (GitHub Pages)

1. Crear el repositorio `portfolio` en github.com (público).
2. Subir todos los archivos de esta carpeta.
3. Settings → Pages → Branch: `main` / carpeta `/ (root)` → Save.
4. La web queda en `https://manuelatadeoparrado.github.io/portfolio/`.

## Pendiente

- Imágenes reales de los 5 proyectos.
- Sobre mí: año de inicio, idiomas, qué poner de CYPE.
- Email de contacto.
