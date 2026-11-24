document.getElementById("year").textContent = new Date().getFullYear();

const translations = {
  "About": "Sobre mí",
  "Experience": "Experiencia",
  "Education": "Formación",
  "Languages": "Idiomas",
  "Skills": "Competencias",
  "Projects": "Proyectos",
  "Contact": "Contacto",
  "Primary": "Principal",
  "Junior Web Developer": "Desarrolladora Web Junior",
  "Frontend Development | PHP & SQL | Web Applications": "Desarrollo Frontend | PHP y SQL | Aplicaciones Web",
  "Building responsive websites and practical web applications through formal training, hands-on projects and continuous learning.":
    "Creación de sitios web adaptables y aplicaciones web prácticas mediante formación oficial, proyectos prácticos y aprendizaje continuo.",
  "Open to Junior Web Developer Opportunities": "Disponible para oportunidades como Desarrolladora Web Junior",
  "Galicia, Spain · Remote / On-site": "Galicia, España · Remoto / Presencial",
  "View Projects": "Ver proyectos",
  "Download CV": "Descargar CV",
  "Download CV PDF": "Descargar el CV en PDF",
  "About Me": "Sobre mí",
  "Professional Profile": "Perfil profesional",
  "I am a Junior Web Developer with formal training in frontend and backend development, complemented by practical experience in web application development and digitalization projects.":
    "Soy una Desarrolladora Web Junior con formación oficial en desarrollo frontend y backend, complementada con experiencia práctica en desarrollo de aplicaciones web y proyectos de digitalización.",
  "I have developed responsive websites and web applications using HTML, CSS, JavaScript, and PHP, and worked with SQL databases through coursework, personal projects, and professional internships.":
    "He desarrollado sitios web adaptables y aplicaciones web con HTML, CSS, JavaScript y PHP, y he trabajado con bases de datos SQL en cursos, proyectos personales y prácticas profesionales.",
  "Before transitioning into technology, I gained over 10 years of professional experience in quality control, documentation and administrative operations. This background strengthened my attention to detail, analytical thinking and ability to follow technical specifications.":
    "Antes de dar el salto a la tecnología, acumulé más de 10 años de experiencia profesional en control de calidad, documentación y gestión administrativa. Esta trayectoria reforzó mi atención al detalle, mi pensamiento analítico y mi capacidad para seguir especificaciones técnicas.",
  "I am now looking to grow professionally as a Web Developer, contribute to real-world projects and continue expanding my technical skills.":
    "Ahora busco crecer profesionalmente como Desarrolladora Web, aportar a proyectos reales y seguir ampliando mis competencias técnicas.",
  "Technical foundation": "Base técnica",
  "Frontend &amp; backend web development": "Desarrollo web frontend y backend",
  "Practical experience": "Experiencia práctica",
  "Web development &amp; digitalization internships": "Prácticas de desarrollo web y digitalización",
  "Professional background": "Trayectoria profesional",
  "Quality control, documentation &amp; operations": "Control de calidad, documentación y operaciones",
  "Career history": "Trayectoria profesional",
  "Professional Experience": "Experiencia profesional",
  "A combination of web development, digital content, quality control, and administrative experience.":
    "Una combinación de experiencia en desarrollo web, contenido digital, control de calidad y gestión administrativa.",
  "Recent experience": "Experiencia reciente",
  "Earlier experience": "Experiencia anterior",
  "Oct. – Nov. 2026": "Oct. – Nov. 2026",
  "Ourense, Spain": "Ourense, España",
  "Digitalization &amp; E-Learning Content Intern · 148 hours": "Prácticas de Digitalización y Contenido E-Learning · 148 horas",
  "Converted existing Word training materials into interactive PowerPoint presentations using iSpring Suite 11.":
    "Transformé materiales formativos existentes de Word en presentaciones interactivas de PowerPoint con iSpring Suite 11.",
  "Adapted and reorganized text, tables, and diagrams to improve document structure and readability.":
    "Adapté y reorganicé textos, tablas y diagramas para mejorar la estructura y legibilidad de los documentos.",
  "Applied company templates and formatting guidelines to maintain consistency across digital learning materials.":
    "Apliqué plantillas corporativas y directrices de formato para mantener la coherencia de los materiales digitales de aprendizaje.",
  "Enhanced presentations with navigation elements, animations, and multimedia content.":
    "Mejoré las presentaciones con elementos de navegación, animaciones y contenido multimedia.",
  "Mar. – Apr. 2026": "Mar. – Abr. 2026",
  "Vigo, Spain": "Vigo, España",
  "Frontend Developer Intern · 140 hours": "Prácticas como Desarrolladora Frontend · 140 horas",
  "Developed interactive web features using JavaScript and DOM manipulation.":
    "Desarrollé funciones web interactivas con JavaScript y manipulación del DOM.",
  "Implemented user input handling and dynamic interface updates.":
    "Implementé la gestión de entradas del usuario y actualizaciones dinámicas de la interfaz.",
  "Worked with PDF.js and pdf-lib for PDF visualization, form interaction, and document data processing.":
    "Trabajé con PDF.js y pdf-lib para la visualización de PDF, la interacción con formularios y el procesamiento de datos.",
  "Debugged and modified existing code in an ASP.NET MVC application using Visual Studio.":
    "Depuré y modifiqué código existente en una aplicación ASP.NET MVC con Visual Studio.",
  "March 2024": "Marzo de 2024",
  "A Guarda, Spain": "A Guarda, España",
  "Administrative/Data Processing Trainee · 60 hours": "Prácticas en Administración y Tratamiento de Datos · 60 horas",
  "Assisted with data entry, document processing, and administrative tasks.":
    "Apoyé en la introducción de datos, el tratamiento documental y las tareas administrativas.",
  "Organized, filed, and reproduced documents.": "Organicé, archivé y reproduje documentos.",
  "Used office applications to manage and maintain information.":
    "Utilicé aplicaciones ofimáticas para gestionar y mantener la información.",
  "2011 – 2022": "2011 – 2022",
  "Cebu, Philippines": "Cebú, Filipinas",
  "OPMD Secretary – Industrial Engineering Group": "Secretaria del Departamento OPMD – Grupo de Ingeniería Industrial",
  "Quality Control Inspector": "Inspectora de Control de Calidad",
  "Provided administrative and operational support to the Industrial Engineering team within the Operations Program Management Department (OPMD), assisting with departmental documentation, reports, and daily activities.":
    "Presté apoyo administrativo y operativo al equipo de Ingeniería Industrial del Departamento de Gestión de Programas Operativos (OPMD), ayudando con documentación, informes y actividades diarias.",
  "Coordinated records, organized technical and administrative information, and supported the team&apos;s workflow to facilitate engineering operations and departmental activities.":
    "Coordiné registros, organicé información técnica y administrativa y apoyé el flujo de trabajo del equipo para facilitar las operaciones de ingeniería y las actividades departamentales.",
  "Conducted quality inspections, verified products against technical specifications, and reported non-compliance to ensure quality standards were met.":
    "Realicé inspecciones de calidad, comprobé los productos según las especificaciones técnicas y reporté incumplimientos para garantizar el cumplimiento de los estándares.",
  "Apr. 2010 – Mar. 2011": "Abr. 2010 – Mar. 2011",
  "Electronic Assembler · 1 year": "Montadora de Componentes Electrónicos · 1 año",
  "Assembled and inspected electronic components, following technical instructions and quality specifications.":
    "Monté e inspeccioné componentes electrónicos siguiendo instrucciones técnicas y especificaciones de calidad.",
  "Academic background": "Formación académica",
  "Education &amp; Certifications": "Formación y certificaciones",
  "Formal training and ongoing learning that support my professional web development foundation.":
    "Formación oficial y aprendizaje continuo que respaldan mi base profesional en desarrollo web.",
  "Recent Web Development Training": "Formación reciente en Desarrollo Web",
  "Official AFD training program · Xunta de Galicia": "Programa oficial de formación AFD · Xunta de Galicia",
  "2 certificates": "2 certificados",
  "Completed · Certificate pending": "Completado · Certificado pendiente",
  "Completed": "Completado",
  "In progress": "En curso",
  "Client-side and server-side web programming": "Programación web cliente y servidor",
  "PHP, SQL, and database access": "PHP, SQL y acceso a bases de datos",
  "MVC architecture and web application deployment": "Arquitectura MVC y despliegue de aplicaciones web",
  "Practical application development": "Desarrollo práctico de aplicaciones",
  "HTML5, CSS3, and JavaScript": "HTML5, CSS3 y JavaScript",
  "DOM manipulation, forms, and validation": "Manipulación del DOM, formularios y validación",
  "Responsive website development": "Desarrollo de sitios web adaptables",
  "Website testing, optimization, and publishing": "Pruebas, optimización y publicación de sitios web",
  "Additional Professional Training": "Formación profesional adicional",
  "Independent Learning": "Aprendizaje autónomo",
  "Continuous technical development and practical projects": "Desarrollo técnico continuo y proyectos prácticos",
  "Frontend Development": "Desarrollo Frontend",
  "Backend Development": "Desarrollo Backend",
  "The Complete Full-Stack Web Development Bootcamp": "Bootcamp completo de Desarrollo Web Full-Stack",
  "HTML5, CSS3 and responsive web design": "HTML5, CSS3 y diseño web adaptable",
  "JavaScript fundamentals, DOM manipulation and event handling": "Fundamentos de JavaScript, manipulación del DOM y gestión de eventos",
  "Built interactive projects: Drum Kit, Dicee Challenge and Simon Game": "Desarrollé proyectos interactivos: Drum Kit, Dicee Challenge y Simon Game",
  "Node.js and Express.js fundamentals": "Fundamentos de Node.js y Express.js",
  "EJS templates and server-side rendering": "Plantillas EJS y renderizado del lado servidor",
  "Git and GitHub for version control": "Git y GitHub para control de versiones",
  "Working with APIs, Axios and HTTP requests": "Trabajo con APIs, Axios y solicitudes HTTP",
  "Backend exercises and practical projects": "Ejercicios backend y proyectos prácticos",
  "University Study": "Estudios universitarios",
  "University Studies": "Estudios universitarios",
  "Bachelor of Science in Industrial Technology, Major in Drafting Technology":
    "Licenciatura en Tecnología Industrial, especialidad en Tecnología de Dibujo",
  "Completed two years of a four-year degree program; last attended in 2010":
    "Completé dos años de un programa de cuatro años; última matrícula en 2010",
  "Communication": "Comunicación",
  "Language proficiency, with certifications noted where applicable.":
    "Nivel de idiomas, indicando las certificaciones correspondientes.",
  "Native": "Nativo",
  "CEFR Level B2.2 with Merit": "Nivel CEFR B2.2 con mérito",
  "DELE Certified": "Certificado DELE",
  "Skills built across my journey": "Competencias desarrolladas a lo largo de mi trayectoria",
  "What I Bring": "Lo que aporto",
  "A combination of web development training, hands-on project work, digital operations, and more than a decade of professional experience.":
    "Una combinación de formación en desarrollo web, proyectos prácticos, operaciones digitales y más de diez años de experiencia profesional.",
  "Creating structured, responsive pages and interactive features with client-side technologies.":
    "Creación de páginas estructuradas y adaptables, así como funciones interactivas con tecnologías de cliente.",
  "Building server-side features with PHP and connecting applications to relational databases.":
    "Desarrollo de funciones del lado servidor con PHP y conexión de aplicaciones con bases de datos relacionales.",
  "Tools for version control, coding, and running local development environments.":
    "Herramientas de control de versiones, programación y ejecución de entornos locales de desarrollo.",
  "Document &amp; Digital Solutions": "Documentos y soluciones digitales",
  "Processing PDFs and transforming source materials into clear digital presentations and learning content.":
    "Procesamiento de PDF y transformación de materiales fuente en presentaciones digitales claras y contenido formativo.",
  "Additional Professional Skills": "Otras competencias profesionales",
  "Applying problem-solving and attention to detail to quality control, documentation, reporting, and process monitoring.":
    "Aplicación de la resolución de problemas y la atención al detalle al control de calidad, la documentación, los informes y la supervisión de procesos.",
  "Currently Learning": "Aprendizaje actual",
  "Expanding my server-side knowledge through ongoing study of Node.js, Express.js, EJS, and API concepts.":
    "Amplío mis conocimientos de servidor mediante el estudio continuo de Node.js, Express.js, EJS y conceptos de APIs.",
  "Selected work": "Trabajo destacado",
  "Projects": "Proyectos",
  "Selected projects showcasing web application development, frontend functionality, database integration, and document processing.":
    "Proyectos seleccionados que muestran desarrollo de aplicaciones web, funcionalidades frontend, integración de bases de datos y procesamiento documental.",
  "Featured project": "Proyecto destacado",
  "Farm Management Web Application": "Aplicación web de gestión agrícola",
  "A farm management application for tracking farm records, chickens, breeds, and egg production, built with PHP and MySQL.":
    "Aplicación de gestión agrícola para registrar explotaciones, gallinas, razas y producción de huevos, desarrollada con PHP y MySQL.",
  "Live Demo": "Demo",
  "Internship Project": "Proyecto de prácticas",
  "PDF Form Editor &amp; Data Processing Tool": "Editor de Formularios PDF y herramienta de procesamiento de datos",
  "An application I contributed to during my internship for viewing PDFs, interacting with forms, and processing document data.":
    "Aplicación en la que participé durante mis prácticas para visualizar PDF, interactuar con formularios y procesar datos documentales.",
  "Frontend project": "Proyecto frontend",
  "Responsive Travel Agency Website": "Sitio web adaptable de agencia de viajes",
  "A responsive travel website presenting destinations with interactive features, forms, and pricing calculations.":
    "Sitio web de viajes adaptable que presenta destinos con funciones interactivas, formularios y cálculos de precios.",
  "Explore My Full Portfolio": "Ver mi portafolio completo",
  "LET&apos;S WORK TOGETHER": "TRABAJEMOS JUNTOS",
  "Have a project or opportunity in mind?": "¿Tienes en mente un proyecto o una oportunidad?",
  "I&apos;m interested in Junior Web Developer opportunities where I can contribute, learn, and grow. I&apos;d love to hear from you.":
    "Me interesan las oportunidades como Desarrolladora Web Junior donde pueda aportar, aprender y crecer. Me encantará conocer tu propuesta.",
  "Email me": "Escríbeme",
  "Phone": "Teléfono",
  "LinkedIn": "LinkedIn",
  "GitHub": "GitHub",
  "Junior Web Developer · Built with HTML, CSS &amp; JavaScript": "Desarrolladora Web Junior · Creado con HTML, CSS y JavaScript",
  "All rights reserved.": "Todos los derechos reservados.",
  "Back to top": "Volver arriba"
};

Object.assign(translations, {
  "Back-End Development & Databases": "Desarrollo Backend y Bases de Datos",
  "Development Tools": "Herramientas de Desarrollo",
  "Digitalization": "Digitalización",
  "Document Processing": "Procesamiento documental",
  "Attention to detail": "Atención al detalle",
  "Problem-solving": "Resolución de problemas",
  "Quality Control": "Control de calidad",
  "Technical Documentation": "Documentación técnica",
  "Excel Reporting": "Informes en Excel",
  "Process Monitoring": "Supervisión de procesos",
  "Responsive design": "Diseño adaptable",
  "Forms & validation": "Formularios y validación",
  "DOM manipulation": "Manipulación del DOM",
  "Database access": "Acceso a bases de datos",
  "MVC architecture": "Arquitectura MVC",
  "Responsive Design": "Diseño adaptable",
  "Featured actions": "Acciones destacadas",
  "Availability and location": "Disponibilidad y ubicación",
  "Email Manelyn": "Enviar un correo a Manelyn",
  "Email": "Correo",
  "More ways to connect": "Más formas de conectar",
  "Manelyn Paypa, back to top": "Manelyn Paypa, volver arriba",
  "O Jalinheiro application preview": "Vista previa de la aplicación O Jalinheiro",
  "VisorPDF application preview": "Vista previa de la aplicación VisorPDF",
  "Isla Viajes website preview": "Vista previa del sitio web Isla Viajes",
  "O Jalinheiro technologies": "Tecnologías de O Jalinheiro",
  "VisorPDF technologies": "Tecnologías de VisorPDF",
  "Isla Viajes technologies": "Tecnologías de Isla Viajes",
  "Cebuano (Bisaya)": "Cebuano (Bisaya)",
  "English": "Inglés",
  "Spanish": "Español",
  "C#": "C#",
  "Cebu Technological University": "Universidad Tecnológica de Cebu",
  "Ayuntamiento de A Guarda": "Ayuntamiento de A Guarda",
  "TMX Philippines Inc.": "TMX Philippines Inc.",
  "Cebu Mitsumi, Inc.": "Cebu Mitsumi, Inc.",
  "INGADE CONNECT, S.L.": "INGADE CONNECT, S.L.",
  "Evolk Bigo Solutions": "Evolk Bigo Solutions",
  "OPMD Secretary – Industrial Engineering Group": "Secretario/a OPMD – Grupo de Ingeniería Industrial",
  "Centro de Informática Jaime": "Centro de Informática Jaime",
  "Udemy · Angela Yu": "Udemy · Angela Yu",
  "May–November 2026": "Mayo–noviembre de 2026",
  "September 2025–April 2026": "Septiembre de 2025–abril de 2026",
  "November 2024 – February 2025": "Noviembre de 2024 – febrero de 2025",
  "October 2023 – March 2024": "Octubre de 2023 – marzo de 2024",
  "2023 – Present": "2023 – Actualidad",
  "2016–2022": "2016–2022",
  "2011–2016": "2011–2016",
  "PHP": "PHP",
  "SQL": "SQL",
  "HTML": "HTML",
  "CSS": "CSS",
  "JavaScript": "JavaScript",
  "MySQL": "MySQL",
  "Git": "Git",
  "GitHub": "GitHub",
  "VS Code": "VS Code",
  "Visual Studio": "Visual Studio",
  "XAMPP": "XAMPP",
  "PDF.js": "PDF.js",
  "pdf-lib": "pdf-lib",
  "iSpring Suite 11": "iSpring Suite 11",
  "PowerPoint": "PowerPoint",
  "Node.js": "Node.js",
  "Express.js": "Express.js",
  "EJS": "EJS",
  "APIs": "APIs",
  "HTML5": "HTML5",
  "CSS3": "CSS3",
  "MySQL & MariaDB": "MySQL y MariaDB",
  "Database access": "Acceso a bases de datos"
});

const normalizedTranslations = new Map();
Object.entries(translations).forEach(([english, spanish]) => {
  const normalizeEntityText = (text) =>
    text.replace(/&amp;/g, "&").replace(/&apos;/g, "'").replace(/\s+/g, " ").trim();
  normalizedTranslations.set(normalizeEntityText(english), normalizeEntityText(spanish));
});

const textNodes = [];
const textWalker = document.createTreeWalker(
  document.body,
  NodeFilter.SHOW_TEXT,
  {
    acceptNode(node) {
      return node.parentElement &&
        !node.parentElement.closest("script, style") &&
        node.textContent.replace(/\s+/g, " ").trim()
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    }
  }
);

while (textWalker.nextNode()) {
  textNodes.push(textWalker.currentNode);
}

const originalText = new WeakMap();
const attributeOriginals = new WeakMap();
const localizedAttributes = document.querySelectorAll("[aria-label], [title], [alt]");

localizedAttributes.forEach((element) => {
  ["aria-label", "title", "alt"].forEach((attribute) => {
    if (!element.hasAttribute(attribute)) return;
    const value = element.getAttribute(attribute);
    if (!attributeOriginals.has(element)) {
      attributeOriginals.set(element, {});
    }
    attributeOriginals.get(element)[attribute] = value;
  });
});

const applyLanguage = (language) => {
  const isSpanish = language === "es";
  document.documentElement.lang = isSpanish ? "es" : "en";
  document.querySelectorAll(".cv-download-link").forEach((link) => {
    link.href = isSpanish
      ? "file/Manelyn_Paypa_CV_Desarrolladora_Web_Junior.pdf"
      : "file/Manelyn_Paypa_CV_Junior_Web_Developer.pdf";
  });
  document.title = isSpanish
    ? "Manelyn Paypa | Currículum"
    : "Manelyn Paypa | CV";

  textNodes.forEach((node) => {
    if (!originalText.has(node)) {
      originalText.set(node, node.textContent);
    }

    if (!isSpanish) {
      node.textContent = originalText.get(node);
      return;
    }

    const normalized = node.textContent.replace(/\s+/g, " ").trim();
    if (normalizedTranslations.has(normalized)) {
      node.textContent = normalizedTranslations.get(normalized);
    }
  });

  localizedAttributes.forEach((element) => {
    ["aria-label", "title", "alt"].forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const originals = attributeOriginals.get(element);
      if (!originals || !(attribute in originals)) return;

      if (!isSpanish) {
        element.setAttribute(attribute, originals[attribute]);
        return;
      }

      const original = originals[attribute];
      const normalized = original.replace(/\s+/g, " ").trim();
      if (normalizedTranslations.has(normalized)) {
        element.setAttribute(attribute, normalizedTranslations.get(normalized));
      }
    });
  });

  document.querySelectorAll("[data-language-option]").forEach((option) => {
    option.classList.toggle(
      "is-active",
      option.dataset.languageOption === language
    );
  });

  const toggle = document.getElementById("language-toggle");
  const toggleLabel = isSpanish
    ? "Cambiar el sitio a inglés"
    : "Cambiar el sitio a español";
  toggle.setAttribute("aria-label", toggleLabel);
  toggle.setAttribute("title", toggleLabel);

  const menuButton = document.getElementById("menu-toggle");
  if (menuButton) {
    const menuIsOpen = menuButton.getAttribute("aria-expanded") === "true";
    const menuLabel = menuIsOpen
      ? (isSpanish ? "Cerrar menú" : "Close menu")
      : (isSpanish ? "Abrir menú" : "Open menu");
    menuButton.setAttribute("aria-label", menuLabel);
    menuButton.setAttribute("title", menuLabel);
  }
};

const languageToggle = document.getElementById("language-toggle");
const savedLanguage = localStorage.getItem("preferred-language");
const initialLanguage =
  savedLanguage === "es" || savedLanguage === "en"
    ? savedLanguage
    : "en";

applyLanguage(initialLanguage);
languageToggle.addEventListener("click", () => {
  const nextLanguage =
    document.documentElement.lang === "es" ? "en" : "es";
  localStorage.setItem("preferred-language", nextLanguage);
  applyLanguage(nextLanguage);
  scheduleActiveLinkUpdate();
});

const sectionLinks = [...document.querySelectorAll(".header-links a")];
const sections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const setActiveLink = (id) => {
  sectionLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const updateActiveLink = () => {
  const navBottom = document
    .querySelector(".profile-nav")
    .getBoundingClientRect().bottom;
  const activationPoint = navBottom + 24;
  let activeSection = null;

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= activationPoint) {
      activeSection = section;
    }
  });

  setActiveLink(activeSection ? activeSection.id : null);
};

let activeLinkUpdateScheduled = false;
const scheduleActiveLinkUpdate = () => {
  if (activeLinkUpdateScheduled) {
    return;
  }

  activeLinkUpdateScheduled = true;
  window.requestAnimationFrame(() => {
    activeLinkUpdateScheduled = false;
    updateActiveLink();
  });
};

window.addEventListener("scroll", scheduleActiveLinkUpdate, {
  passive: true,
});
window.addEventListener("resize", scheduleActiveLinkUpdate);
window.addEventListener("hashchange", scheduleActiveLinkUpdate);
updateActiveLink();

const menuToggle = document.getElementById("menu-toggle");
const headerLinks = document.getElementById("header-links");

const setMenuOpen = (isOpen) => {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  headerLinks.classList.toggle("is-open", isOpen);

  const isSpanish = document.documentElement.lang === "es";
  const label = isOpen
    ? (isSpanish ? "Cerrar menú" : "Close menu")
    : (isSpanish ? "Abrir menú" : "Open menu");
  menuToggle.setAttribute("aria-label", label);
  menuToggle.setAttribute("title", label);
};

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

sectionLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (
    menuToggle.getAttribute("aria-expanded") === "true" &&
    !event.target.closest(".profile-nav")
  ) {
    setMenuOpen(false);
  }
});

window.matchMedia("(min-width: 641px)").addEventListener("change", (event) => {
  if (event.matches) {
    setMenuOpen(false);
  }
});
