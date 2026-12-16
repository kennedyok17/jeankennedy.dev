# Guía del proyecto

Esta guía describe el portafolio real de Jean Kennedy: una aplicación React ejecutada con Vite, organizada por componentes y con los datos profesionales centralizados.

## 1. Estructura

```text
portafoliojk/
├─ public/                 Archivos públicos servidos sin procesamiento
│  └─ cv/                  CV y certificado publicados
├─ src/
│  ├─ animations/          Variantes reutilizables de Framer Motion
│  ├─ assets/              Logo e imágenes importadas por Vite
│  ├─ components/          Secciones visuales del portafolio
│  ├─ data/                Información profesional y configuración
│  ├─ hooks/               Hooks propios, como el cambio de tema
│  ├─ utils/               Utilidades, como copiar texto
│  ├─ App.jsx              Composición principal
│  ├─ App.css              Variables, botones y estilos globales
│  └─ main.jsx             Punto de entrada de React
├─ index.html              SEO, favicon, manifest y datos estructurados
├─ package.json             Scripts y dependencias
└─ vite.config.js           Configuración mínima de Vite
```

## 2. Tecnologías

- React y React DOM construyen la interfaz.
- Vite ejecuta el servidor de desarrollo y genera la compilación.
- Framer Motion anima apariciones, filtros y el modal.
- React Icons proporciona iconos de interfaz y tecnologías.
- Sonner muestra notificaciones al copiar información.
- ESLint revisa errores de JavaScript y React.

## 3. Componentes

- `Hero`: presentación, especialidades, redes y acciones principales.
- `Navbar`: navegación por anclas, indicador activo, menú móvil y tema.
- `About`: perfil, formación, experiencia y enlaces al CV.
- `Experience`: línea de tiempo y responsabilidades desplegables.
- `Technologies`: filtros y tarjetas de tecnologías con iconos.
- `Projects`: proyecto destacado, galería y modal tipo caso de estudio.
- `Certificates`: certificados publicados y fecha de emisión.
- `Contact`: correo, redes, WhatsApp, teléfono y acciones de copia.
- `Footer`: navegación secundaria, redes y copyright.
- `ThemeToggle`: botón para alternar entre oscuro y claro.

## 4. Datos centralizados

La información vive en `src/data/portfolio.js`:

- `siteConfig`: nombre, dominio, correo, teléfono, redes y CV.
- `navigation`: etiquetas y anclas del menú.
- `professionalAreas`: las tres áreas del inicio.
- `aboutCards`: tarjetas del bloque Sobre mí.
- `experiences`: empresas, cargos, periodos, tecnologías y responsabilidades.
- `technologyFilters` y `technologyCategories`: filtros y grupos de tecnologías.
- `technologyIcons`: icono asociado a cada tecnología.
- `projects`: proyectos visibles y contenido del modal.
- `certificates`: documentos publicados.

Mantener los datos aquí evita repetir enlaces y textos dentro de varios componentes.

## 5. React, props y estado

`App` compone las secciones. Cada componente importa sus datos y recibe props cuando necesita comportamiento externo. Por ejemplo, `ThemeToggle` recibe `theme` y `onToggle`.

Los estados principales son:

- `menuOpen`: abre o cierra el menú móvil.
- `activeSection`: identifica la sección visible mediante `IntersectionObserver`.
- `activeFilter`: filtra las tecnologías.
- `selectedProject`: controla si el modal de proyecto está abierto.
- `currentImage`: controla la captura visible en la galería.
- `isImageExpanded`: cambia entre detalle y ampliación de imagen.

## 6. Hooks y animaciones

`src/hooks/useTheme.js` sincroniza el tema con el atributo `data-theme`, el `meta theme-color` y `localStorage`.

`src/animations/index.js` contiene `fadeUp` y `staggerContainer`. Las secciones los usan con `whileInView` para animar solo cuando entran en pantalla. `App` desactiva el efecto de iluminación del cursor en dispositivos táctiles o cuando se prefiere menos movimiento.

## 7. Cómo iniciar y compilar

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

El servidor de desarrollo muestra la URL indicada por Vite. `npm run build` genera la carpeta `dist` para producción.

## 8. Cambios habituales

### Agregar una experiencia

Añade un objeto a `experiences` con `id`, empresa, cargo, periodo, modalidad, descripción, responsabilidades y tecnologías. Si existe un proyecto relacionado, usa `projectHref: "#projects"`.

### Agregar un proyecto

Añade un objeto a `projects` con contenido real, una imagen importada desde `src/assets`, `gallery`, tecnologías, funcionalidades y arquitectura. Usa `public: true` solo para mostrarlo.

### Agregar una tecnología

Incluye el nombre dentro de `items` en la categoría correcta y agrega su componente a `technologyIcons`. Si no existe un logotipo oficial en la biblioteca instalada, usa un icono genérico apropiado.

### Agregar un certificado

Coloca una copia pública autorizada en `public/cv/` y añade su ruta codificada en `certificates`. No publiques documentos con DNI, firmas u otros datos personales sin revisar previamente una copia anonimizada.

### Actualizar el CV

Reemplaza el archivo público manteniendo una ruta estable o cambia `siteConfig.cvPath` y `cvDownloadName`. No modifiques el PDF desde el código.

## 9. Modal de proyectos

El modal se abre desde la imagen, `Ver detalles` o `Ver galería`. Bloquea el scroll del documento, enfoca el botón de cierre, permite Escape, flechas y miniaturas, y devuelve el foco al elemento anterior. `Ampliar imagen` oculta el texto para aprovechar toda la pantalla; el mismo botón vuelve al caso de estudio.

## 10. Ejercicios prácticos

1. Cambia el texto de una tarjeta en `aboutCards` y observa cómo se actualiza sin tocar JSX.
2. Agrega una tecnología existente a otra categoría y filtra la sección.
3. Añade un icono disponible a `technologyIcons`.
4. Cambia el color `--primary` en `src/App.css` y revisa ambos temas.
5. Agrega una responsabilidad a una experiencia y comprueba el desplegable.
6. Añade una segunda imagen al `gallery` de Resorcorp y prueba flechas, contador y miniaturas.
7. Cambia el título del certificado sin alterar su PDF.

## 11. Buenas prácticas

- No inventar datos profesionales para completar tarjetas.
- Mantener los enlaces en `siteConfig` o en los datos correspondientes.
- Usar textos alternativos descriptivos en imágenes.
- Probar teclado, móvil y `prefers-reduced-motion`.
- Ejecutar `npm run lint` y `npm run build` antes de publicar.
