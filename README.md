# ☕ Artisan Coffee Shop — Proyecto Web

Sitio web estático profesional separado en capas: HTML semántico, CSS modular y JS con ES Modules.

---

## 📁 Estructura de carpetas

```
artisan-coffee/
│
├── index.html              ← Único HTML: estructura semántica y accesible
│
├── css/
│   ├── variables.css       ← Design tokens (colores, espaciados, tipografía)
│   ├── base.css            ← Reset + estilos globales del body
│   ├── layout.css          ← Grillas, contenedor, header, footer, secciones
│   ├── components.css      ← Botones, tarjetas, testimonios, nav, badges
│   └── animations.css      ← Keyframes + clases .reveal para scroll
│
├── js/
│   ├── main.js             ← Entry point: importa y lanza todos los módulos
│   ├── header.js           ← Header sticky + menú mobile hamburger
│   ├── animations.js       ← IntersectionObserver para scroll-reveal
│   └── utils.js            ← Helpers: $(), $$(), on(), debounce()
```

---

## 🧠 Principios de organización

| Capa       | Responsabilidad                                      |
|------------|------------------------------------------------------|
| `index.html` | **Estructura** — solo HTML5 semántico y accesible  |
| `variables.css` | **Tokens** — única fuente de verdad de diseño   |
| `base.css`    | **Reset** — normalización del browser              |
| `layout.css`  | **Macro-layout** — posicionamiento de secciones    |
| `components.css` | **Micro-UI** — estilos de componentes reutilizables |
| `animations.css` | **Motion** — animaciones separadas del layout   |
| `utils.js`    | **Helpers** — funciones puras sin dependencias     |
| `header.js`   | **Módulo** — lógica aislada del header             |
| `animations.js` | **Módulo** — lógica de scroll animations         |
| `main.js`     | **Orquestador** — importa y arranca todos los módulos |

---

## 🚀 Cómo usarlo

Sirve el proyecto con cualquier servidor estático:

```bash
# Con Node.js
npx serve .

# Con Python
python -m http.server 8080

# Con VS Code
# Instala "Live Server" y haz clic en "Go Live"
```

> **Nota:** Los scripts usan `type="module"` (ES Modules nativos), por lo que **requieren un servidor HTTP** — no funcionan abriendo el archivo directamente en el browser.

---

## 🔧 Variables CSS más importantes

Edita `css/variables.css` para cambiar el look sin tocar otros archivos:

```css
--color-primary:   #7f4f24;   /* marrón principal */
--color-warm-tan:  #936639;   /* botón hero */
--section-py:      6rem;      /* espaciado vertical de secciones */
--container-max:   88rem;     /* ancho máximo del layout */
```

---

## ♿ Accesibilidad incluida

- Roles ARIA en header, nav, footer, galería y citas
- `aria-label` en todos los botones icono
- `focus-visible` para navegación por teclado
- `prefers-reduced-motion` respetado en CSS y JS
- Atributos `alt` descriptivos en todas las imágenes