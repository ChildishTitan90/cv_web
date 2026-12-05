# CV web de Víctor Hernández

Currículum y portafolio en una sola página, desarrollado con React y Vite. Esta migración conserva el contenido real del sitio anterior y sus documentos, e incorpora el enlace de LinkedIn.

## Ejecutar

Necesitas Node.js 22.12 o posterior (recomendado: una versión LTS vigente).

```powershell
npm install
npm run dev
```

Abre la dirección que muestra Vite, normalmente http://127.0.0.1:5173.

## Verificar y compilar

```powershell
npm run check
npm run build
npm run preview
```

`check` renderiza los componentes y verifica los enlaces a secciones, los archivos locales y las redirecciones. `build` crea `dist/`; `preview` permite revisar esa compilación localmente. Para una instalación reproducible con el archivo de bloqueo, usa `npm ci`.

## Estructura

- `src/data/profile.js`: datos del perfil, experiencia, proyectos, habilidades y certificados.
- `src/components/`: navegación, iconos y galería de proyectos.
- `src/App.jsx`: secciones del currículum.
- `src/styles.css`: diseño adaptable, navegación móvil y formato para imprimir.
- `public/images/proyectos/`: capturas utilizadas en la portada y las galerías, con su archivo de fuentes.
- `public/docs/certificados/`: documentos PDF originales.
- `scripts/check-site.mjs`: comprobaciones de navegación y recursos.

Las cuatro páginas HTML anteriores redirigen a la sección correspondiente. No se necesita React Router para navegar por anclas en una sola página.

## Publicación

El resultado es estático: publica el contenido de `dist/` en un servicio de hosting. En Netlify o Vercel, el comando de compilación es `npm run build` y el directorio de salida es `dist`. Para GitHub Pages, la configuración `base: './'` permite servir los recursos dentro de `/cv_web/`; se debe publicar la compilación, no los archivos JSX directamente.

El sitio enlaza al perfil de LinkedIn proporcionado por el autor. Después de publicarlo, agrega también su URL pública al perfil de LinkedIn para completar la vinculación en ambos sentidos.

El botón **Imprimir CV** utiliza el diálogo de impresión del navegador; desde allí puede guardarse como PDF. La sección de contacto incluye el correo y el LinkedIn proporcionados por el autor. Cinepollis se presenta con demo, repositorio y una captura real de su inicio; la descripción distingue las contribuciones del autor en login, integración con TMDb y recomendaciones con K-Means.

## Recursos

Contenido y capturas: Víctor Antonio Hernández Paredes. El origen de las capturas se documenta en `public/images/proyectos/FUENTES.md`. La tipografía Manrope se sirve localmente mediante `@fontsource/manrope` bajo su licencia OFL, incluida en `public/fonts/OFL.txt`.

Las galerías de proyectos avanzan automáticamente cada seis segundos mientras están visibles. Incluyen pausa/reproducción, navegación por teclado, pausa al interactuar y respeto por la preferencia de movimiento reducido. Cinepollis reúne nueve capturas únicas, incluida su portada.
