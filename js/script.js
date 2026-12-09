const translations = {
  en: {
    nav: { about: 'About', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    hero: { availability: 'OPEN TO NEW OPPORTUNITIES', role: 'SOFTWARE ENGINEER · FRONTEND FOCUSED', title: 'Building digital experiences ', highlight: 'with purpose.', description: 'Software Engineer with 4+ years of experience focused on frontend development, contributing to web applications for banking and enterprise environments.', primary: 'Explore my experience', secondary: 'Get in touch', scroll: 'SCROLL TO EXPLORE' },
    about: { title: 'About me', subtitle: 'A little about my professional journey.', lead: 'I turn requirements into thoughtful, reliable web experiences.', body: 'My experience is centered on frontend development, working with React, TypeScript and JavaScript across corporate and financial projects. I collaborate with multidisciplinary teams, contribute to interface improvements and support the delivery and quality of web solutions.', statExperience: 'Years of experience', statClients: 'Client environments', statFocus: 'Primary focus' },
    experience: {
      title: 'Professional experience', subtitle: 'Selected client environments and contributions.', caseLabel: 'CASE STUDY', note: 'Project details are summarized at a high level. Screenshots, source code and confidential client information are intentionally excluded.', items: [        { client: 'Wyndham Rewards', period: 'Aug 2024 – Feb 2025', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'Node.js', 'TypeScript', 'React', 'GitLab', 'Figma', 'WCAG'], type: 'Rewards platform · Frontend', summary: "Contributed to the development of a corporate rewards platform with integrated financial services.", details: ["Implemented frontend interfaces for the rewards system.", "Integrated backend services and external APIs.", "Implemented user experience improvements.", "Developed reusable components.", "Worked on scalable and maintainable architecture.", "Implemented enterprise accessibility following WCAG standards, supporting an inclusive experience for users with disabilities."] },
        { client: 'Banco Macro', period: 'Mar 2024 – Aug 2024', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'React', 'TypeScript', 'Java', 'Jenkins', 'Figma', 'REST APIs', 'Git'], type: 'Corporate digital banking · Development', summary: "Developed features for corporate digital banking, focused on user experience, performance and scalability.", details: ["Developed corporate banking features integrating payment flows and validation logic for corporate users.", "Implemented new features for corporate operations.", "Integrated banking APIs critical to financial operations.", "Maintained and evolved financial systems in production.", "Optimized reusable components to support product scalability.", "Worked in agile squads with backend and QA colleagues.", "Resolved incidents in critical production environments and supported stable, high-quality deployments."] },
        { client: 'Banco Itaú / Macro BMA', period: 'Nov 2023 – Mar 2024', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Bitbucket', 'Figma', 'REST APIs', 'Scrum', 'UI Rebranding'], type: 'Digital banking · Platform development and rebranding', summary: "Contributed to a digital banking platform for corporate clients and high-volume users.", details: ["Developed scalable frontend components using MVVM architecture.", "Integrated backend services for complex financial operations.", "Improved user experience and performance.", "Built responsive interfaces for multiple devices.", "Collaborated with multidisciplinary teams in an agile environment.", "Participated in the full rebranding of the environment to Macro BMA, adapting interfaces, styles and components to the new visual identity."] },
        { client: 'Banco Diners Club International', period: 'Jun 2023 – Nov 2023', tags: ['HTML5', 'CSS3 (SASS)', 'JavaScript (ES6+)', 'Node.js', 'TypeScript', 'React', 'Bitbucket', 'Google Analytics', 'REST APIs'], type: 'Financial platform · Feature development', summary: "Developed features for a financial platform with a focus on user experience and production stability.", details: ["Developed new frontend features.", "Integrated financial backend services.", "Optimized UI components.", "Supported production deployments.", "Improved interface performance.", "Implemented Google Analytics to collect data and generate reports for analyzing customer behavior and experience."] },
        { client: 'Banco Provincia', period: 'Jan 2023 – Jun 2023', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'Node.js', 'TypeScript', 'React', 'Bitbucket', 'WCAG', 'REST APIs', 'Scrum'], type: 'Digital banking · Development and maintenance', summary: "Developed and maintained a digital banking platform, focused on stability and continuous improvement.", details: ["Implemented new digital banking features.", "Implemented enterprise accessibility following WCAG standards, supporting compliance and an inclusive user experience.", "Integrated backend services for banking operations.", "Refactored components to improve maintainability.", "Supported production releases and post-deployment monitoring.", "Improved performance and user experience."] },
        { client: 'Banco Patagonia', period: 'Apr 2021 – Jan 2023', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'Node.js', 'TypeScript', 'React', 'Bitbucket', 'REST APIs', 'Payment flows'], type: 'Enterprise banking · Solution development', summary: "Contributed to enterprise banking solutions with a focus on user experience and scalability.", details: ["Developed frontend interfaces for banking operations.", "Implemented bill payments in the Corporate Banking module, integrating payment flows and operational validations.", "Integrated APIs for core business functionality.", "Developed reusable components.", "Collaborated on scalable frontend architecture."] }
      ]
    },
    skills: {
      title: 'Technical skills', subtitle: 'Technologies and practices used across my work.', groups: [
        { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'SASS', 'Tailwind CSS'] },
        { category: 'Backend & data', items: ['Node.js', 'Java', 'SQL', 'MySQL', 'REST APIs'] },
        { category: 'Testing & quality', items: ['Jest', 'Unit Testing', 'WCAG', 'Clean Code'] },
        { category: 'Tools & workflow', items: ['Git', 'GitLab', 'Bitbucket', 'Jenkins', 'Figma', 'Canva'] },
        { category: 'Architecture & patterns', items: ['MVVM', 'SOLID', 'Scalable Architecture', 'Redux-Saga'] }
      ]
    },
    contact: { eyebrow: '05 / GET IN TOUCH', title: 'Let’s build something meaningful.', description: 'I’m open to new opportunities, challenging projects and continuous professional growth.' }, footer: 'Built with HTML, CSS & JavaScript.', backTop: 'Back to top'
  },
  es: {
    nav: { about: 'Sobre mí', experience: 'Experiencia', skills: 'Tecnologías', contact: 'Contacto' },
    hero: { availability: 'ABIERTO A NUEVAS OPORTUNIDADES', role: 'SOFTWARE ENGINEER · ORIENTACIÓN FRONTEND', title: 'Desarrollando experiencias digitales ', highlight: 'con propósito.', description: 'Software Engineer con más de 4 años de experiencia y foco en desarrollo frontend, participando en aplicaciones web para entornos bancarios y corporativos.', primary: 'Ver mi experiencia', secondary: 'Contactarme', scroll: 'DESLIZÁ PARA EXPLORAR' },
    about: { title: 'Sobre mí', subtitle: 'Un recorrido por mi experiencia profesional.', lead: 'Transformo requerimientos en experiencias web cuidadas y confiables.', body: 'Mi experiencia está centrada en el desarrollo frontend, trabajando con React, TypeScript y JavaScript en proyectos corporativos y financieros. Colaboro con equipos multidisciplinarios, participo en mejoras de interfaces y acompaño la entrega y calidad de soluciones web.', statExperience: 'Años de experiencia', statClients: 'Entornos de clientes', statFocus: 'Enfoque principal' },
    experience: {
      title: 'Experiencia profesional', subtitle: 'Clientes y contribuciones seleccionadas.', caseLabel: 'CASO DE ESTUDIO', note: 'Los proyectos se describen a alto nivel. Se excluyen intencionalmente capturas, código fuente e información confidencial de los clientes.', items: [        { client: 'Wyndham Rewards', period: 'Ago. 2024 – Feb. 2025', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'Node.js', 'TypeScript', 'React', 'GitLab', 'Figma', 'Accesibilidad WCAG'], type: 'Plataforma de rewards · Frontend', summary: "Participación en la construcción de una plataforma corporativa de rewards y servicios financieros integrados.", details: ["Implementación de interfaces frontend para el sistema de recompensas.", "Integración con servicios backend y APIs externas.", "Implementación de mejoras de experiencia de usuario.", "Desarrollo de componentes reutilizables.", "Trabajo en una arquitectura escalable y mantenible.", "Implementación de accesibilidad enterprise conforme a los estándares WCAG, para una experiencia inclusiva para personas con discapacidad."] },
        { client: 'Banco Macro', period: 'Mar. 2024 – Ago. 2024', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'React', 'TypeScript', 'Java', 'Jenkins', 'Figma', 'APIs REST', 'Git'], type: 'Banca digital corporativa · Desarrollo', summary: "Desarrollo de funcionalidades para banca digital corporativa, enfocadas en experiencia de usuario, performance y escalabilidad.", details: ["Desarrollo de funcionalidades de banca empresarial con flujos de pago y lógica de validación para usuarios corporativos.", "Implementación de nuevas funcionalidades para operaciones corporativas.", "Integración con APIs bancarias críticas para operaciones financieras.", "Mantenimiento evolutivo de sistemas financieros en producción.", "Optimización de componentes reutilizables para la escalabilidad del producto.", "Trabajo en squads ágiles con los equipos de backend y QA.", "Resolución de incidencias en entornos productivos críticos para contribuir a la estabilidad y calidad de los despliegues."] },
        { client: 'Banco Itaú / Macro BMA', period: 'Nov. 2023 – Mar. 2024', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Bitbucket', 'Figma', 'APIs REST', 'Agile / Scrum', 'Rebranding UI'], type: 'Banca digital · Desarrollo de plataforma y rebranding', summary: "Participación en el desarrollo de una plataforma bancaria digital orientada a clientes corporativos y usuarios de alto volumen.", details: ["Desarrollo de componentes frontend escalables bajo arquitectura MVVM.", "Integración con servicios backend para operaciones financieras complejas.", "Implementación de mejoras de experiencia de usuario y rendimiento.", "Desarrollo responsive para múltiples dispositivos.", "Colaboración con equipos multidisciplinarios en un entorno ágil.", "Participación en el rebranding completo del ambiente hacia Macro BMA, adaptando interfaces, estilos y componentes a la nueva identidad visual."] },
        { client: 'Banco Diners Club International', period: 'Jun. 2023 – Nov. 2023', tags: ['HTML5', 'CSS3 (SASS)', 'JavaScript (ES6+)', 'Node.js', 'TypeScript', 'React', 'Bitbucket', 'Google Analytics', 'APIs REST'], type: 'Plataforma financiera · Desarrollo de funcionalidades', summary: "Desarrollo de funcionalidades para una plataforma financiera con foco en experiencia de usuario y estabilidad productiva.", details: ["Desarrollo de nuevas funcionalidades frontend.", "Integración con servicios financieros backend.", "Optimización de componentes UI.", "Soporte en despliegues productivos.", "Mejora de performance de interfaces.", "Implementación de Google Analytics para recopilar datos y generar informes orientados al análisis del comportamiento y la experiencia de los clientes."] },
        { client: 'Banco Provincia', period: 'Ene. 2023 – Jun. 2023', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'Node.js', 'TypeScript', 'React', 'Bitbucket', 'Accesibilidad WCAG', 'APIs REST', 'Agile / Scrum'], type: 'Banca digital · Desarrollo y mantenimiento', summary: "Desarrollo y mantenimiento de una plataforma bancaria digital con foco en estabilidad y mejora continua.", details: ["Implementación de nuevas funcionalidades para banca digital.", "Implementación de accesibilidad enterprise siguiendo los estándares WCAG, contribuyendo al cumplimiento de normativas y a una experiencia inclusiva.", "Integración de servicios backend para operaciones bancarias.", "Refactorización de componentes para mejorar la mantenibilidad.", "Soporte en releases productivos y monitoreo post-deploy.", "Mejora de performance y experiencia de usuario."] },
        { client: 'Banco Patagonia', period: 'Abr. 2021 – Ene. 2023', tags: ['HTML', 'CSS', 'JavaScript (ES6+)', 'Node.js', 'TypeScript', 'React', 'Bitbucket', 'APIs REST', 'Flujos de pago'], type: 'Banca enterprise · Desarrollo de soluciones', summary: "Participación en el desarrollo de soluciones bancarias enterprise con foco en experiencia de usuario y escalabilidad.", details: ["Desarrollo de interfaces frontend para operaciones bancarias.", "Implementación de pagos de servicios para el módulo de Banca Empresas, integrando flujos de pago y validaciones operativas.", "Integración de APIs para funcionalidades core del negocio.", "Desarrollo de componentes reutilizables.", "Colaboración en una arquitectura frontend escalable."] }
      ]
    },
    skills: {
      title: 'Habilidades técnicas', subtitle: 'Tecnologías y prácticas aplicadas en mi experiencia.', groups: [
        { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'SASS', 'Tailwind CSS'] },
        { category: 'Backend & data', items: ['Node.js', 'Java', 'SQL', 'MySQL', 'REST APIs'] },
        { category: 'Testing & quality', items: ['Jest', 'Unit Testing', 'WCAG', 'Clean Code'] },
        { category: 'Tools & workflow', items: ['Git', 'GitLab', 'Bitbucket', 'Jenkins', 'Figma', 'Canva'] },
        { category: 'Architecture & patterns', items: ['MVVM', 'SOLID', 'Scalable Architecture', 'Redux-Saga'] }
      ]
    },
    contact: { eyebrow: '05 / CONTACTO', title: 'Construyamos algo significativo.', description: 'Estoy abierto a nuevas oportunidades, proyectos desafiantes y al crecimiento profesional continuo.' }, footer: 'Desarrollado con HTML, CSS y JavaScript.', backTop: 'Volver arriba'
  }
};

translations.en.nav.education = 'Education';
translations.en.experience.subtitle = 'Employment at Technisys and projects delivered under that contract.';
translations.en.experience.projectsHeading = 'Projects delivered under this contract';
translations.en.experience.employer = {
  employerLabel: 'EMPLOYER', title: 'Mid Software Engineer', company: 'Technisys', dates: 'Apr 2021 – Feb 2025',
  summary: 'Developed and optimized responsive web interfaces for large-scale financial solutions. Work covered frontend architecture, backend service integration, unit testing, accessibility, releases and production support.',
  details: ['Built frontend solutions with React, TypeScript and JavaScript (ES6+), focusing on performance, scalability and maintainability.', 'Designed decoupled frontend architectures based on MVVM and integrated APIs and backend services.', 'Implemented Jest unit tests and WCAG accessibility improvements for banking interfaces.', 'Participated in release management, deployment follow-up and post-production support, including production incident resolution.', 'Worked in Scrum and Kanban teams, using Jenkins for CI/CD and GitLab or Bitbucket for version control.']
};
translations.es.nav.education = 'Formación';
translations.es.experience.subtitle = 'Empleo en Technisys y proyectos realizados dentro de ese contrato.';
translations.es.experience.projectsHeading = 'Proyectos realizados dentro de este contrato';
translations.es.experience.employer = {
  employerLabel: 'EMPLEADOR', title: 'Mid Software Engineer', company: 'Technisys', dates: 'Abr 2021 – Feb 2025',
  summary: 'Desarrollo y optimización de interfaces web responsivas para soluciones financieras de alta escala. El trabajo incluyó arquitectura frontend, integración con servicios backend, pruebas unitarias, accesibilidad, releases y soporte productivo.',
  details: ['Desarrollo frontend con React, TypeScript y JavaScript (ES6+), con foco en performance, escalabilidad y mantenibilidad.', 'Diseño de arquitecturas frontend desacopladas basadas en MVVM e integración de APIs y servicios backend.', 'Implementación de pruebas unitarias con Jest y mejoras de accesibilidad WCAG en interfaces bancarias.', 'Participación en gestión de releases, seguimiento de despliegues y soporte postproducción, incluida la resolución de incidentes productivos.', 'Trabajo en equipos Scrum y Kanban, con Jenkins para CI/CD y GitLab o Bitbucket para control de versiones.']
};
translations.en.skills.groups.push(
  { category: 'AI-assisted development', items: ['GitHub Copilot', 'Cursor', 'ChatGPT', 'Gemini', 'Claude'] },
  { category: 'Delivery & collaboration', items: ['Release Management', 'Production Support', 'Scrum', 'Kanban'] },
  { category: 'Design & frontend tools', items: ['Figma', 'Canva', 'Tailwind CSS'] }
);
translations.es.skills.groups.push(
  { category: 'Desarrollo asistido por IA', items: ['GitHub Copilot', 'Cursor', 'ChatGPT', 'Gemini', 'Claude'] },
  { category: 'Entrega y colaboración', items: ['Release Management', 'Soporte de producción', 'Scrum', 'Kanban'] },
  { category: 'Diseño y herramientas frontend', items: ['Figma', 'Canva', 'Tailwind CSS'] }
);
translations.en.education = {
  title: 'Education & certifications', subtitle: 'Academic background, certifications and languages',
  entries: [
    { name: 'Computer Technician', detail: 'Escuela Técnica N° 35 – Ing. Eduardo Latzina · 2012–2017' },
    { name: 'Cybersecurity Certification', detail: 'CODERHOUSE · 2026' },
    { name: 'The Complete Git Guide: Understand and master Git and GitHub', detail: 'Udemy · 2023' },
    { name: 'ES6, ES7 & ES8, TIME to update your JavaScript / ECMAScript!', detail: 'Udemy · 2023' },
    { name: 'Front-End Web Developer (Levels 1 and 2)', detail: 'Government of the City of Buenos Aires · 2017–2018' }
  ], languages: [{ name: 'Spanish', level: 'Native' }, { name: 'English', level: 'B2 · Upper Intermediate' }]
};
translations.es.education = {
  title: 'Educación y certificaciones', subtitle: 'Formación académica, certificaciones e idiomas',
  entries: [
    { name: 'Técnico en Computación', detail: 'Escuela Técnica N° 35 – Ing. Eduardo Latzina · 2012–2017' },
    { name: 'Certificación en Ciberseguridad', detail: 'CODERHOUSE · 2026' },
    { name: 'The Complete Git Guide: Understand and master Git and GitHub', detail: 'Udemy · 2023' },
    { name: 'ES6, ES7 & ES8, TIME to update your JavaScript / ECMAScript!', detail: 'Udemy · 2023' },
    { name: 'Desarrollador Web Front-End (Niveles 1 y 2)', detail: 'Gobierno de la Ciudad de Buenos Aires · 2017–2018' }
  ], languages: [{ name: 'Español', level: 'Nativo' }, { name: 'Inglés', level: 'B2 · Intermedio alto' }]
};
translations.en.contact.eyebrow = '05 / GET IN TOUCH';
translations.es.contact.eyebrow = '05 / CONTACTO';
translations.en.contact.email = 'Email me';
translations.es.contact.email = 'Escribime';
translations.en.contact.location = 'Ciudad Autónoma de Buenos Aires, Buenos Aires, Argentina';
translations.es.contact.location = 'Ciudad Autónoma de Buenos Aires, Buenos Aires, Argentina';
// Enlace de prueba por proyecto: reemplaza cada URL de Google por el enlace específico correspondiente.
const projectLinks = {
  'Banco Macro': 'https://www.macro.com.ar/bancainternet/#',
  'Banco Itaú / Macro BMA': 'https://www.macro.com.ar/bancainternet/#',
  'Banco Provincia': 'https://www.bancoprovincia.bancainternet.com.ar/spa/',
  'Banco Patagonia': 'https://ebankempresas.bancopatagonia.com.ar/desktop-webserver/sso',
  'Banco Diners Club International': 'https://login.dinersclub.com.ec/auth/realms/DinersClub/protocol/openid-connect/auth?client_id=banca-personas-web&response_type=code&state=HOLSZIIWTZTaK7SIGRHJMaYOZIWwUPTK&code_challenge=U-sxwFUXyrgYs-QtnVNHFic74NwKcmXzjjRghA8RXHQ&code_challenge_method=S256&redirect_uri=https%3A%2F%2Fblu.dinersclub.com.ec%2Fcallback&scope=openid',
  'Wyndham Rewards': 'https://login.wyndhamhotels.com/u/login?state=hKFo2SAySEV5R1VRck1uaTZsRDhnZHMwblV4QlV3N3cwODdxbqFur3VuaXZlcnNhbC1sb2dpbqN0aWTZIHBGSTBhcWp4RzhROXNsaVZzZWdEV1hxbFJkS0RCY0hho2NpZNkgQ1VNR21PWWZYS1F0Y2FuN0NTVnhXY2hBbTRPY2tqcnE&ui_locales=es'
};
let language = 'en';
const experienceList = document.querySelector('#experience-list');
const skillsGrid = document.querySelector('#skills-grid');
const employmentCard = document.querySelector('#employment-card');
const educationGrid = document.querySelector('#education-grid');
const languageList = document.querySelector('#language-list');
const languageButton = document.querySelector('.language-switch');
const menuButton = document.querySelector('.mobile-menu');
const nav = document.querySelector('#site-nav');

function renderCollections() {
  const data = translations[language];
  const role = data.experience.employer;
  employmentCard.innerHTML = `<div class="role-header"><div><p class="role-employer-label">${role.employerLabel}</p><p class="experience-type">${role.company}</p><h3>${role.title}</h3></div><span class="role-dates">${role.dates}</span></div><p class="role-summary">${role.summary}</p><ul class="role-details">${role.details.map(detail => `<li>${detail}</li>`).join('')}</ul>`;
  educationGrid.innerHTML = data.education.entries.map(entry => `<article class="education-card"><h3>${entry.name}</h3><p>${entry.detail}</p></article>`).join('');
  languageList.innerHTML = data.education.languages.map(item => `<div><strong>${item.name}</strong><span>${item.level}</span></div>`).join('');
  experienceList.innerHTML = data.experience.items.map((item, index) => `
    <article class="experience-card">
      <div class="experience-index">${String(index + 1).padStart(2, '0')}</div>
      <div class="experience-main"><h3>${item.client}</h3><p class="experience-period">${item.period}</p><p class="experience-type">${item.type}</p><p class="experience-summary">${item.summary}</p><ul class="project-details">${item.details.map(detail => `<li>${detail}</li>`).join("")}</ul>
        <div class="tag-list">${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
      </div><a class="case-link" href="${projectLinks[item.client]}" target="_blank" rel="noopener noreferrer" aria-label="${data.experience.caseLabel} – ${item.client}"><span class="case-label">${data.experience.caseLabel}</span><span class="case-arrow" aria-hidden="true">↗</span></a>
    </article>`).join('');
  skillsGrid.innerHTML = data.skills.groups.map(group => `
    <article class="skill-card"><h3>${group.category}</h3><div class="tag-list">${group.items.map(item => `<span class="tag">${item}</span>`).join('')}</div></article>`).join('');
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const value = element.dataset.i18n.split('.').reduce((object, key) => object[key], translations[language]);
    element.textContent = value;
  });
  document.querySelector('#current-language').textContent = language.toUpperCase();
  document.querySelector('#next-language').textContent = language === 'en' ? 'ES' : 'EN';
  languageButton.setAttribute('aria-label', language === 'en' ? 'Cambiar idioma a español' : 'Change language to English');
  renderCollections();
}

languageButton.addEventListener('click', () => setLanguage(language === 'en' ? 'es' : 'en'));
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  nav.classList.toggle('nav-open', !isOpen);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('nav-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
setLanguage(language);









