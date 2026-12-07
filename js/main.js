const PORTFOLIO = {
  name: "Gael Asahí Jiménez Gómez",
  handle: "gael.asahi",
  role: "Estudiante de Ingeniería en Sistemas Computacionales",
  tags: ["Software", "Datos", "Algoritmos"],
  cv: "documents/CV.pdf",
  about: "Interesado en el desarrollo de software, algoritmos, datos e inteligencia artificial. Experiencia con Python y Java, modelado matemático, procesamiento de señales, bases de datos y desarrollo web. Busco aplicar estos conocimientos a problemas técnicos y seguir profundizando en nuevas tecnologías.",
  facts: [
    { label: "Ubicación", value: "Oaxaca de Juárez, Oaxaca, México" },
    { label: "Intereses", value: "Algoritmos, cómputo científico, ciencia de datos, procesamiento de señales" }
  ],
  contact: [
    { label: "Correo", value: "gael.jimenez.20.302@gmail.com", url: "mailto:gael.jimenez.20.302@gmail.com" },
    { label: "Teléfono", value: "+52 951 219 2502", url: "tel:+529512192502" },
    { label: "GitHub", value: "GitHub", url: "#" },
    { label: "Codeberg", value: "Codeberg", url: "#" },
    { label: "LinkedIn", value: "LinkedIn", url: "#" }
  ],
  projects: [
    {
      title: "Kaizen",
      category: "Escritorio",
      summary: "Aplicación de escritorio para organizar tareas y proyectos con tablero Kanban, planificación semanal y matriz de Eisenhower.",
      highlights: [
        "Base de datos ligera inspirada en MongoDB con modelos y operaciones CRUD sobre archivos JSON.",
        "Interfaz y lógica de actualización y eliminación de tareas, con corrección de errores de estado y navegación.",
        "Empaquetada con PyInstaller e instalador generado con Inno Setup."
      ],
      stack: ["Python", "PyQt5"],
      image: "",
      links: []
    },
    {
      title: "Complex Matrix",
      category: "Matemáticas",
      summary: "Herramienta de terminal para operaciones con números complejos, vectores y matrices, incluida la resolución de sistemas de ecuaciones.",
      highlights: [
        "Evaluador de expresiones con variables, operadores, signos negativos y paréntesis.",
        "Importación y exportación de datos en CSV y almacenamiento de variables en ejecución.",
        "Orientado a estructuras de datos y cálculos relacionados con circuitos eléctricos."
      ],
      stack: ["Java"],
      image: "",
      links: []
    },
    {
      title: "Modelado de contaminantes atmosféricos",
      category: "Datos",
      summary: "Análisis de datos ambientales de SINAICA para estudiar contaminantes y variables meteorológicas en la ciudad de Puebla.",
      highlights: [
        "Modelo determinista basado en la discretización de ecuaciones de difusión y advección.",
        "Segunda aproximación con regresión lineal múltiple sobre variables meteorológicas.",
        "Evaluación con separación entrenamiento/prueba y métricas de error y ajuste."
      ],
      stack: ["Python", "scikit-learn"],
      image: "",
      links: []
    },
    {
      title: "Segmentación de audio monofónico",
      category: "Datos",
      summary: "Herramienta que analiza grabaciones monofónicas y separa automáticamente las notas individuales de una interpretación.",
      highlights: [
        "Detección de inicios de nota, análisis espectral con FFT y estimación de frecuencia.",
        "Conversión de frecuencias a notas MIDI.",
        "Exportación de segmentos para su reutilización en producción musical."
      ],
      stack: ["Python", "librosa", "FFT"],
      image: "",
      links: []
    },
    {
      title: "CozyPOS",
      category: "Web",
      summary: "Sistema web de punto de venta académico con arquitectura MVC, autenticación y gestión de productos y usuarios. Proyecto en equipo.",
      highlights: [
        "Trabajo principal en backend, formularios, lógica de aplicación y conexión con la base de datos.",
        "Pruebas con pytest y pruebas automatizadas de interacción desde el navegador."
      ],
      stack: ["Python", "Masonite", "Jinja", "Tailwind", "SQLite"],
      image: "",
      links: [{ label: "Codeberg", url: "#" }]
    },
    {
      title: "Marketplace para vendedores estudiantiles",
      category: "Web",
      summary: "Plataforma colaborativa para facilitar la venta de productos entre estudiantes.",
      highlights: [
        "Vistas administrativas para consultar y gestionar usuarios y roles.",
        "Vistas de productos destacados según ventas y puntuaciones."
      ],
      stack: ["Laravel", "PHP", "SQL"],
      image: "",
      links: []
    }
  ],
  skills: [
    { group: "Lenguajes", items: ["Python", "Java", "C++", "SQL", "JavaScript"] },
    { group: "Desarrollo", items: ["PyQt5", "FastAPI", "Masonite", "Laravel", "Jinja", "Tailwind"] },
    { group: "Bases de datos", items: ["PostgreSQL", "SQLite", "MySQL", "MongoDB"] },
    { group: "Datos e IA", items: ["scikit-learn", "PyTorch", "TensorFlow", "librosa", "Regresión", "Redes neuronales básicas", "Procesamiento de señales"] },
    { group: "Herramientas", items: ["Git", "Linux", "Docker", "Uvicorn", "PyInstaller"] },
    { group: "Conceptos", items: ["POO", "Estructuras de datos", "CRUD", "MVC", "REST", "Autenticación", "Modelado de datos"] }
  ],
  education: [
    {
      title: "Ingeniería en Sistemas Computacionales",
      meta: "Instituto Tecnológico de Oaxaca · 2022 – 2027",
      detail: "9.º semestre · Promedio 86.8/100 · 4 materias restantes"
    }
  ],
  learning: [
    { label: "Español", value: "Nativo" },
    { label: "Inglés", value: "Comprensión técnica intermedia; lectura de documentación." },
    { label: "Aprendiendo", value: "Rust, Tauri y aplicaciones de escritorio con arquitecturas backend/frontend." }
  ],
  more: [
    "Automatización y procesamiento de documentos con Python: combinación de PDFs, OCR y generación de información estructurada.",
    "Análisis y generación de playlists musicales: procesamiento de archivos M3U y clasificación de contenido.",
    "Aplicaciones y ejercicios en C++, incluidos videojuegos y proyectos con procesamiento gráfico.",
    "Aplicaciones académicas en Java y Python sobre matemáticas, estructuras de datos y automatización."
  ]
};

const ALL_CATEGORY = "Todos";

const el = (tag, options = {}, children = []) => {
  const node = document.createElement(tag);
  const { text, className, attrs } = options;
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  if (attrs) Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  children.forEach((child) => node.append(child));
  return node;
};

const $ = (selector) => document.querySelector(selector);

const isExternal = (url) => /^https?:\/\//.test(url);

const createLink = (label, url, className) => {
  const attrs = { href: url };
  if (isExternal(url)) {
    attrs.target = "_blank";
    attrs.rel = "noopener noreferrer";
  }
  return el("a", { text: label, className, attrs });
};

const labeledItem = ({ label, value, url }) => {
  const content = url ? createLink(value, url) : document.createTextNode(value);
  return el("li", {}, [el("span", { text: `${label}:`, className: "label" }), content]);
};

const renderHero = ({ name, handle, role, tags, cv }) => {
  $("#titlebar-text").textContent = `by ${handle}`;
  $("#hero-role").textContent = role;
  $("#hero-name").textContent = name;
  $("#hero-tags").textContent = tags.join(" • ");
  $("#hero-actions").append(
    createLink("Ver proyectos", "#projects", "button"),
    createLink("Descargar CV", cv, "button button--ghost")
  );
  $("#hero-actions").lastElementChild.setAttribute("download", "");
};

const renderAbout = ({ about, facts }) => {
  $("#about-text").textContent = about;
  $("#about-facts").append(...facts.map(labeledItem));
};

const renderProject = (project) => {
  const { title, category, summary, highlights = [], stack = [], image, links = [] } = project;
  const card = el("article", { className: "project" });

  if (image) {
    card.append(el("img", { className: "project__image", attrs: { src: image, alt: `Vista previa de ${title}`, loading: "lazy" } }));
  }

  card.append(
    el("div", { className: "project__head" }, [
      el("h3", { text: title, className: "project__title" }),
      el("span", { text: category, className: "project__category" })
    ]),
    el("p", { text: summary, className: "project__summary" })
  );

  if (highlights.length) {
    card.append(el("ul", { className: "project__highlights" }, highlights.map((text) => el("li", { text }))));
  }

  if (stack.length) {
    card.append(el("ul", { className: "project__stack" }, stack.map((text) => el("li", { text }))));
  }

  if (links.length) {
    card.append(el("div", { className: "project__links" }, links.map(({ label, url }) => createLink(label, url))));
  }

  return card;
};

const renderProjects = (projects) => {
  const list = $("#project-list");
  const filters = $("#project-filters");
  const categories = [ALL_CATEGORY, ...new Set(projects.map((project) => project.category))];
  let active = ALL_CATEGORY;

  const draw = () => {
    const visible = active === ALL_CATEGORY ? projects : projects.filter((project) => project.category === active);
    list.replaceChildren(...(visible.length ? visible.map(renderProject) : [el("p", { text: "Sin proyectos en esta categoría.", className: "empty" })]));
    filters.querySelectorAll(".chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.category === active));
    });
  };

  filters.replaceChildren(
    ...categories.map((category) => {
      const chip = el("button", { text: category, className: "chip", attrs: { type: "button", "data-category": category } });
      chip.addEventListener("click", () => {
        active = category;
        draw();
      });
      return chip;
    })
  );

  draw();
};

const renderSkills = (skills) => {
  $("#skill-list").append(
    ...skills.flatMap(({ group, items }) => [el("dt", { text: group }), el("dd", { text: items.join(" · ") })])
  );
};

const renderEducation = (education, learning) => {
  $("#education-list").append(
    ...education.map(({ title, meta, detail }) =>
      el("div", { className: "entry" }, [
        el("h3", { text: title, className: "entry__title" }),
        el("p", { text: meta, className: "entry__meta" }),
        el("p", { text: detail, className: "entry__meta" })
      ])
    )
  );
  $("#learning-list").append(...learning.map(labeledItem));
};

const renderMore = (items) => {
  $("#more-list").append(...items.map((text) => el("li", { text })));
};

const renderContact = (contact) => {
  $("#contact-list").append(...contact.map(labeledItem));
};

const renderFooter = ({ handle }) => {
  $("#footer").textContent = `© ${new Date().getFullYear()} · by ${handle}`;
};

const observeReveal = () => {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  targets.forEach((target) => observer.observe(target));
};

const observeNav = () => {
  const links = [...document.querySelectorAll(".nav a")];
  const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((section) => observer.observe(section));
};

const init = () => {
  renderHero(PORTFOLIO);
  renderAbout(PORTFOLIO);
  renderProjects(PORTFOLIO.projects);
  renderSkills(PORTFOLIO.skills);
  renderEducation(PORTFOLIO.education, PORTFOLIO.learning);
  renderMore(PORTFOLIO.more);
  renderContact(PORTFOLIO.contact);
  renderFooter(PORTFOLIO);
  observeReveal();
  observeNav();
};

document.addEventListener("DOMContentLoaded", init);
