const SITE = {
  name: "Gael Asahí Jiménez Gómez",
  handle: "asahi",
  cv: "documents/CV.pdf",
  about: [
    "¡Hola! Soy Gael Asahí Jiménez Gómez, estudiante de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Oaxaca (9.º semestre).",
    "Me interesan el desarrollo de software, los algoritmos, los datos y la inteligencia artificial. He trabajado con Python y Java en proyectos de modelado matemático, procesamiento de señales, bases de datos y desarrollo web.",
    "Quiero aplicar lo que sé a problemas técnicos y seguir aprendiendo; ahora mismo estoy con Rust y Tauri."
  ],
  facts: [
    { label: "Nick", value: "asahi" },
    { label: "Carrera", value: "ISC" },
    { label: "Escuela", value: "ITO" },
    { label: "Semestre", value: "9.º" },
    { label: "Promedio", value: "86.8" },
    { label: "Ciudad", value: "Oaxaca, MX" },
    { label: "Stack", value: "Python · Java" }
  ],
  links: [
    { id: "github", short: "GH", label: "GitHub", url: "" },
    { id: "codeberg", short: "CB", label: "Codeberg", url: "https://codeberg.org/asahiMizu" },
    { id: "linkedin", short: "IN", label: "LinkedIn", url: "" }
  ],
  contact: [
    { label: "Correo", value: "gael.jimenez.20.302@gmail.com", url: "mailto:gael.jimenez.20.302@gmail.com" },
    { label: "Teléfono", value: "+52 951 219 2502", url: "tel:+529512192502" },
    { label: "Codeberg", value: "codeberg.org/asahiMizu", url: "https://codeberg.org/asahiMizu" },
    { label: "GitHub", value: "", url: "" },
    { label: "LinkedIn", value: "", url: "" }
  ],
  interests: [
    { label: "Algoritmos", text: "Estructuras de datos y análisis de expresiones, como en Complex Matrix." },
    { label: "Cómputo científico", text: "Modelado con ecuaciones de difusión y advección." },
    { label: "Datos e IA", text: "scikit-learn, PyTorch, TensorFlow y regresión." },
    { label: "Señales", text: "FFT, detección de onsets y conversión a notas MIDI." }
  ],
  projects: [
    {
      id: "kaizen",
      title: "Kaizen",
      category: "Escritorio",
      summary: "Aplicación de escritorio para organizar tareas y proyectos con tablero Kanban, planificación semanal y matriz de Eisenhower.",
      highlights: [
        "Base de datos ligera inspirada en MongoDB, con modelos y operaciones CRUD sobre archivos JSON.",
        "Interfaz y lógica de actualización y eliminación de tareas, con corrección de errores de estado y navegación entre vistas.",
        "Empaquetada con PyInstaller e instalador generado con Inno Setup."
      ],
      stack: ["Python", "PyQt5"],
      links: [{ label: "Codeberg", url: "https://codeberg.org/asahiMizu/Kaizen.py" }],
      images: [
        { src: "assets/images/kaizen-1.png", caption: "Lista de tareas con islas y progreso." },
        { src: "assets/images/kaizen-2.png", caption: "Planificador semanal de tareas por día." }
      ]
    },
    {
      id: "complex-matrix",
      title: "Complex Matrix",
      category: "Matemáticas",
      summary: "Herramienta de terminal para operaciones con números complejos, vectores y matrices, incluida la resolución de sistemas de ecuaciones.",
      highlights: [
        "Evaluador de expresiones con variables, operadores, signos negativos y paréntesis.",
        "Importación y exportación de datos en CSV y almacenamiento de variables en ejecución.",
        "Orientado a estructuras de datos y cálculos relacionados con circuitos eléctricos."
      ],
      stack: ["Java"],
      links: [{ label: "Codeberg", url: "https://codeberg.org/asahiMizu/ComplexMatrix" }],
      images: [{ src: "assets/images/complex-matrix-1.png", caption: "Calculadora en terminal con la ayuda de funciones." }]
    },
    {
      id: "onsets",
      title: "Segmentación de audio monofónico",
      category: "Datos",
      summary: "Herramienta que analiza grabaciones monofónicas y separa automáticamente las notas individuales de una interpretación.",
      highlights: [
        "Detección de inicios de nota, análisis espectral con FFT y estimación de frecuencia.",
        "Conversión de frecuencias a notas MIDI.",
        "Exportación de segmentos para reutilizarlos en producción musical."
      ],
      stack: ["Python", "librosa", "FFT"],
      links: [{ label: "Codeberg", url: "https://codeberg.org/asahiMizu/gui_onsets" }],
      images: [
        { src: "assets/images/onsets-1.png", caption: "Editor de onsets sobre la forma de onda." },
        { src: "assets/images/onsets-2.png", caption: "Controles de carga de audio y proyecto." }
      ]
    },
    {
      id: "contaminantes",
      title: "Modelado de contaminantes atmosféricos",
      category: "Datos",
      summary: "Análisis de datos ambientales de SINAICA para estudiar contaminantes y variables meteorológicas en la ciudad de Puebla.",
      highlights: [
        "Modelo determinista basado en la discretización de ecuaciones de difusión y advección.",
        "Segunda aproximación con regresión lineal múltiple sobre variables meteorológicas.",
        "Evaluación con separación entrenamiento/prueba y métricas de error y ajuste."
      ],
      stack: ["Python", "scikit-learn"],
      links: [],
      images: []
    },
    {
      id: "cozypos",
      title: "CozyPOS",
      category: "Web",
      summary: "Sistema web de punto de venta académico con arquitectura MVC, autenticación y gestión de productos y usuarios. Proyecto en equipo.",
      highlights: [
        "Trabajo principal en backend, formularios, lógica de aplicación y conexión con la base de datos.",
        "Pruebas con pytest y pruebas automatizadas de interacción desde el navegador."
      ],
      stack: ["Python", "Masonite", "Jinja", "Tailwind", "SQLite"],
      links: [{ label: "Codeberg", url: "https://codeberg.org/asahiMizu/CozyPos" }],
      images: [
        { src: "assets/images/cozypos-1.jpg", caption: "Punto de venta con vista previa del ticket." },
        { src: "assets/images/cozypos-2.jpg", caption: "Gestión de recursos e ingresos." }
      ]
    },
    {
      id: "ito-marketplace",
      title: "ITO Marketplace",
      category: "Web",
      summary: "Plataforma colaborativa para facilitar la venta de productos entre estudiantes.",
      highlights: [
        "Vistas administrativas para consultar y gestionar usuarios y roles.",
        "Vistas para que los clientes consulten productos destacados según ventas y puntuaciones."
      ],
      stack: ["Laravel", "PHP", "SQL"],
      links: [{ label: "GitHub", url: "https://github.com/JoseDavidAg/marketplace_ito" }],
      images: [
        { src: "assets/images/ito-marketplace-1.jpg", caption: "Catálogo del mercado." },
        { src: "assets/images/ito-marketplace-2.jpg", caption: "Listado de ventas del vendedor." }
      ]
    },
    {
      id: "ubicaditos",
      title: "Ubicaditos",
      category: "Web",
      summary: "Aplicación web para consultar rutas y paradas de transporte sobre un mapa, con panel de administración de rutas.",
      highlights: [
        "Vista pública con búsqueda, rutas cercanas y tiempos de llegada.",
        "Panel para estudiar y administrar rutas y paradas sobre el mapa."
      ],
      stack: ["Web", "Mapas"],
      links: [{ label: "GitHub", url: "https://github.com/HumbertoRodJrm20/ubicaditos-web" }],
      images: [
        { src: "assets/images/ubicaditos-1.jpg", caption: "Panel de estudio de rutas y paradas." },
        { src: "assets/images/ubicaditos-2.jpg", caption: "Vista móvil con rutas más cercanas." }
      ]
    }
  ],
  more: [
    "Automatización y procesamiento de documentos con Python: combinación de PDFs, OCR y generación de información estructurada.",
    "Análisis y generación de playlists musicales: procesamiento de archivos M3U y clasificación de contenido.",
    "Aplicaciones y ejercicios en C++, incluidos videojuegos y proyectos con procesamiento gráfico.",
    "Aplicaciones académicas en Java y Python sobre matemáticas, estructuras de datos, automatización y procesamiento de información."
  ],
  skills: [
    { group: "lenguajes", items: ["Python", "Java", "C++", "SQL", "JavaScript"] },
    { group: "desarrollo", items: ["PyQt5", "FastAPI", "Masonite", "Laravel", "Jinja", "Tailwind"] },
    { group: "bases-de-datos", items: ["PostgreSQL", "SQLite", "MySQL", "MongoDB"] },
    { group: "datos-e-ia", items: ["scikit-learn", "PyTorch", "TensorFlow", "librosa", "Regresión", "Redes neuronales básicas", "Procesamiento de señales"] },
    { group: "herramientas", items: ["Git", "Linux", "Docker", "Uvicorn", "PyInstaller"] },
    { group: "conceptos", items: ["POO", "Estructuras de datos", "CRUD", "MVC", "REST", "Autenticación", "Modelado de datos"] }
  ],
  education: [
    {
      title: "Ingeniería en Sistemas Computacionales",
      meta: "Instituto Tecnológico de Oaxaca · 2022 – 2027",
      detail: "9.º semestre · Promedio 86.8/100 · 4 materias restantes"
    }
  ],
  languages: [
    { label: "Español", value: "Nativo" },
    { label: "Inglés", value: "Comprensión técnica intermedia; lectura de documentación." },
    { label: "Aprendiendo", value: "Rust, Tauri y aplicaciones de escritorio con arquitecturas backend/frontend." }
  ]
};

const PLACEHOLDER_IMAGE = "assets/images/lowpoly-terrain.svg";
const BOOT_IMAGE = "assets/images/lowpoly-globe.svg";
const BOOT_KEY = "portfolio-booted";
const SVG_NS = "http://www.w3.org/2000/svg";

const ICONS = {
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 20c0-4 3.5-6 8-6s8 2 8 6",
  folder: "M3 6h6l2 2h10v11H3z",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  terminal: "M3 5h18v14H3zM7 10l3 2-3 2M12 15h5",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  file: "M6 3h8l4 4v14H6zM14 3v4h4",
  star: "M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z",
  book: "M4 5h7v14H4zM13 5h7v14h-7z",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  download: "M12 3v12M7 10l5 5 5-5M4 20h16",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  back: "M20 12H4M10 6l-6 6 6 6"
};

const el = (tag, options = {}, children = []) => {
  const node = document.createElement(tag);
  const { text, className, attrs } = options;
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  if (attrs) Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  node.append(...children);
  return node;
};

const $ = (selector) => document.querySelector(selector);

const icon = (name) => {
  const svg = document.createElementNS(SVG_NS, "svg");
  const path = document.createElementNS(SVG_NS, "path");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  path.setAttribute("d", ICONS[name]);
  svg.append(path);
  return svg;
};

const isExternal = (url) => /^https?:\/\//.test(url);

const createLink = (children, url, className, extra = {}) => {
  const attrs = { href: url, ...extra };
  if (isExternal(url)) {
    attrs.target = "_blank";
    attrs.rel = "noopener noreferrer";
  }
  return el("a", { className, attrs }, children);
};

const labeledItem = ({ label, value, url }) => {
  const content = url ? createLink([value], url) : document.createTextNode(value);
  return el("li", {}, [el("span", { text: `${label}:`, className: "label" }), content]);
};

const fileName = (src) => src.split("/").pop();

const frame = ({ title, body, caption, className = "" }) => {
  const bar = el("div", { className: "frame__bar" }, [
    el("span", { text: title, className: "frame__title" }),
    el("span", { className: "frame__btns", attrs: { "aria-hidden": "true" } }, [el("span"), el("span"), el("span")])
  ]);
  const node = el("figure", { className: `frame ${className}`.trim() }, [bar, body]);
  if (caption) node.append(el("figcaption", { text: caption, className: "frame__caption" }));
  return node;
};

const lightbox = (() => {
  let dialog;
  let image;
  let title;
  let caption;

  const build = () => {
    image = el("img");
    title = el("span", { className: "frame__title" });
    caption = el("figcaption", { className: "frame__caption" });
    const close = el("button", { className: "frame__close", attrs: { type: "button", "aria-label": "Cerrar" } });
    close.addEventListener("click", () => dialog.close());
    const bar = el("div", { className: "frame__bar" }, [title, close]);
    const figure = el("figure", { className: "frame" }, [bar, el("div", { className: "frame__body" }, [image]), caption]);
    dialog = el("dialog", { className: "lightbox", attrs: { "aria-label": "Vista ampliada" } }, [figure]);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    document.body.append(dialog);
  };

  return {
    open: ({ src, caption: text }, alt) => {
      if (!dialog) build();
      image.src = src;
      image.alt = alt;
      title.textContent = fileName(src);
      caption.textContent = text || "";
      caption.hidden = !text;
      dialog.showModal();
    }
  };
})();

const imageFrame = (image, projectTitle) => {
  const picture = el("img", { attrs: { src: image.src, alt: image.caption || projectTitle, loading: "lazy", decoding: "async" } });
  const body = el("button", { className: "frame__body", attrs: { type: "button", "aria-label": `Ampliar ${fileName(image.src)}` } }, [picture]);
  body.addEventListener("click", () => lightbox.open(image, image.caption || projectTitle));
  return frame({ title: fileName(image.src), body, caption: image.caption });
};

const viewHeader = (title, path) => [
  el("h2", { text: title, className: "viewer__title" }),
  el("p", { text: path, className: "viewer__path" })
];

const renderPresentation = () => {
  const wrap = el("div");
  wrap.append(...SITE.about.map((text) => el("p", { text })));
  wrap.append(
    el("div", { className: "row" }, [
      createLink([icon("folder"), "ls projects/"], "#/projects", "button"),
      createLink([icon("download"), "CV.pdf"], SITE.cv, "button button--ghost", { download: "" })
    ]),
    el("img", { className: "banner", attrs: { src: PLACEHOLDER_IMAGE, alt: "", loading: "lazy" } })
  );
  return wrap;
};

const renderInterests = () =>
  el(
    "ul",
    { className: "entries" },
    SITE.interests.map(({ label, text }) =>
      el("li", { className: "entry" }, [el("span", { text: `${label}:`, className: "label" }), text])
    )
  );

const projectThumb = (project) => {
  const cover = project.images[0];
  const picture = el("img", {
    attrs: { src: cover ? cover.src : PLACEHOLDER_IMAGE, alt: "", loading: "lazy", decoding: "async" }
  });
  const body = el("div", { className: "frame__body" }, [picture]);
  const node = frame({
    title: `${project.id}/`,
    body,
    caption: `${project.title} · ${project.category} · ${project.stack.join(", ")}`
  });
  return createLink([node], `#/projects/${project.id}`, cover ? "thumb" : "thumb thumb--placeholder", { "aria-label": project.title });
};

const renderProjectIndex = () => el("div", { className: "gallery gallery--index" }, SITE.projects.map(projectThumb));

const renderProject = (project) => {
  const wrap = el("div");
  wrap.append(createLink([icon("back"), "cd .."], "#/projects", "back"));
  wrap.append(el("p", { text: project.summary }));
  if (project.highlights.length) {
    wrap.append(el("ul", { className: "bullets" }, project.highlights.map((text) => el("li", { text }))));
  }
  if (project.stack.length) {
    wrap.append(el("ul", { className: "chips" }, project.stack.map((text) => el("li", { text }))));
  }
  if (project.links.length) {
    wrap.append(
      el("div", { className: "row" }, project.links.map(({ label, url }) => createLink([icon("external"), label], url, "button")))
    );
  }
  if (project.images.length) {
    wrap.append(el("div", { className: "gallery" }, project.images.map((image) => imageFrame(image, project.title))));
  }
  return wrap;
};

const renderMore = () => el("ul", { className: "bullets" }, SITE.more.map((text) => el("li", { text })));

const renderSkills = () =>
  el(
    "div",
    { className: "tree" },
    SITE.skills.map(({ group, items }) =>
      el("div", { className: "tree__group" }, [
        el("span", { className: "tree__name" }, [icon("folder"), ` ${group}/`]),
        el("ul", { className: "tree__files" }, items.map((text) => el("li", { text })))
      ])
    )
  );

const renderEducation = () =>
  el(
    "div",
    { className: "entries" },
    SITE.education.map(({ title, meta, detail }) =>
      el("div", { className: "entry" }, [
        el("h3", { text: title, className: "entry__title" }),
        el("p", { text: meta, className: "entry__meta" }),
        el("p", { text: detail, className: "entry__meta" })
      ])
    )
  );

const renderLanguages = () => el("ul", { className: "entries" }, SITE.languages.map(labeledItem));

const renderContact = () => {
  const wrap = el("div");
  wrap.append(el("ul", { className: "entries" }, SITE.contact.filter((item) => item.url).map(labeledItem)));
  wrap.append(el("div", { className: "row" }, [createLink([icon("download"), "CV.pdf"], SITE.cv, "button", { download: "" })]));
  return wrap;
};

const projectTabs = () => [
  { id: "index", file: "", title: "Proyectos", glyph: { icon: "grid" }, render: renderProjectIndex },
  ...SITE.projects.map((project, index) => ({
    id: project.id,
    file: `${project.id}/`,
    title: project.title,
    glyph: { text: String(index + 1).padStart(2, "0") },
    render: () => renderProject(project)
  })),
  { id: "misc", file: "misc.md", title: "Otros proyectos", glyph: { icon: "layers" }, render: renderMore }
];

const FOLDERS = [
  {
    id: "about",
    icon: "user",
    tabs: () => [
      { id: "presentation", file: "presentation.md", title: "Presentación", glyph: { icon: "file" }, render: renderPresentation },
      { id: "interests", file: "interests.md", title: "Intereses", glyph: { icon: "star" }, render: renderInterests }
    ]
  },
  { id: "projects", icon: "folder", tabs: projectTabs },
  {
    id: "skills",
    icon: "terminal",
    tabs: () => [{ id: "tree", file: "tree", title: "Habilidades", glyph: { icon: "terminal" }, render: renderSkills }]
  },
  {
    id: "education",
    icon: "cap",
    tabs: () => [
      { id: "degree", file: "degree.md", title: "Formación", glyph: { icon: "cap" }, render: renderEducation },
      { id: "languages", file: "languages.md", title: "Idiomas y aprendizaje", glyph: { icon: "book" }, render: renderLanguages }
    ]
  },
  {
    id: "contact",
    icon: "mail",
    tabs: () => [{ id: "links", file: "links.md", title: "Contacto", glyph: { icon: "mail" }, render: renderContact }]
  }
];

const renderChrome = () => {
  $("#brand-name").textContent = SITE.handle;
  $("#facts").append(
    ...SITE.facts.map(({ label, value }) => el("div", {}, [el("dt", { text: label }), el("dd", { text: value })]))
  );
  $("#socials").append(
    ...SITE.links
      .filter(({ url }) => url)
      .map(({ short, label, url }) => createLink([short], url, "social", { "aria-label": label, title: label })),
    createLink([icon("download"), "CV"], SITE.cv, "social", { download: "", "aria-label": "Descargar CV" })
  );
  $("#footer").textContent = `© ${new Date().getFullYear()} · by ${SITE.handle}`;
};

const renderTabs = (folder, tabs, active) => {
  $("#tabs").replaceChildren(
    ...tabs.map((tab) => {
      const link = el(
        "a",
        {
          className: "tab",
          attrs: { href: `#/${folder.id}/${tab.id}`, title: tab.title, "aria-label": tab.title }
        },
        [tab.glyph.icon ? icon(tab.glyph.icon) : tab.glyph.text]
      );
      if (tab === active) link.setAttribute("aria-current", "page");
      return link;
    })
  );
};

const renderFilesystem = (folder, tab) => {
  $("#fs-path").textContent = `~/${folder.id}/${tab.file}`;
  const items = FOLDERS.map((entry) => {
    const link = createLink([icon(entry.icon), `${entry.id}/`], `#/${entry.id}`, "fs__link");
    if (entry === folder) link.setAttribute("aria-current", "page");
    return el("li", {}, [link]);
  });
  items.push(el("li", {}, [createLink([icon("download"), "CV.pdf"], SITE.cv, "fs__link", { download: "" })]));
  $("#fs-items").replaceChildren(...items);
};

const renderViewer = (folder, tab) => {
  const viewer = $("#viewer");
  viewer.replaceChildren(...viewHeader(tab.title, `cd ~/${folder.id} && open ${tab.file || "."}`), tab.render());
  viewer.scrollTop = 0;
  viewer.classList.remove("is-entering");
  void viewer.offsetWidth;
  viewer.classList.add("is-entering");
};

const parseRoute = () => {
  const [folderId, tabId] = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/");
  const folder = FOLDERS.find((entry) => entry.id === folderId) || FOLDERS[0];
  const tabs = folder.tabs();
  const tab = tabs.find((entry) => entry.id === tabId) || tabs[0];
  return { folder, tabs, tab };
};

const route = () => {
  const { folder, tabs, tab } = parseRoute();
  renderTabs(folder, tabs, tab);
  renderFilesystem(folder, tab);
  renderViewer(folder, tab);
  document.title = `${tab.title} — ${SITE.name}`;
};

const boot = () => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seen = false;
  try {
    seen = sessionStorage.getItem(BOOT_KEY) === "1";
    sessionStorage.setItem(BOOT_KEY, "1");
  } catch (error) {
    seen = false;
  }
  if (reduced || seen) return;

  const blocks = Array.from({ length: 10 }, () => el("i"));
  const text = el("p", { text: "Montando filesystem…", className: "boot__text" });
  const body = el("div", { className: "boot__body" }, [
    el("img", { attrs: { src: BOOT_IMAGE, alt: "" } }),
    text,
    el("div", { className: "boot__bar" }, blocks)
  ]);
  const overlay = el("div", { className: "boot", attrs: { role: "status" } }, [frame({ title: "mount.exe", body })]);
  document.body.append(overlay);

  let step = 0;
  const finish = () => {
    clearInterval(timer);
    overlay.classList.add("is-leaving");
    setTimeout(() => overlay.remove(), 500);
  };
  const timer = setInterval(() => {
    blocks[step]?.classList.add("is-on");
    step += 1;
    if (step >= blocks.length) {
      text.textContent = "Listo.";
      setTimeout(finish, 250);
      clearInterval(timer);
    }
  }, 110);
  overlay.addEventListener("click", finish);
  document.addEventListener("keydown", finish, { once: true });
};

const init = () => {
  renderChrome();
  route();
  window.addEventListener("hashchange", route);
  boot();
};

document.addEventListener("DOMContentLoaded", init);
