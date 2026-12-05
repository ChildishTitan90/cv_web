export const profile = {
  name: 'Víctor Hernández',
  fullName: 'Víctor Antonio Hernández Paredes',
  role: 'Ingeniero de software · Formación en IA',
  github: 'https://github.com/ChildishTitan90',
  linkedin: 'https://www.linkedin.com/in/v%C3%ADctor-antonio-hern%C3%A1ndez-paredes-900092292/',
  email: 'hernandezparedes.victor.progb@gmail.com',
  summary: 'Desarrollo soluciones de software y aplico inteligencia artificial en mis proyectos. Soy practicante en Citelis y estudio Ingeniería en Sistemas Computacionales. Actualmente curso Samsung Innovation Campus, con formación en IA y liderazgo.',
};

export const navigation = [
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'formacion', label: 'Formación' },
  { id: 'contacto', label: 'Contacto' },
];

export const experience = {
  company: 'Citelis',
  role: 'Desarrollador full stack · Practicante',
  start: '2025-11',
  period: 'Noviembre de 2025 – actualidad',
  description: 'Diseño y desarrollo de una plataforma web para administrar activos de TI, colaboradores y catálogos internos.',
  contributions: [
    'Desarrollo de interfaces y funcionalidades con React, Next.js y TypeScript.',
    'Modelado de datos con PostgreSQL y Prisma, cargas masivas con transacciones y control de acceso por roles.',
    'Generación de responsivas en PDF, captura de firmas e integración con la API de Google Drive.',
    'Revisión de seguridad en Server Actions, protección de rutas y mejoras de rendimiento.',
  ],
};

export const projects = [
  {
    id: 'cinepollis',
    title: 'Cinepollis: explorador de películas y series',
    context: 'Proyecto académico colaborativo · Publicado',
    description: 'Aplicación web para descubrir películas y series, consultar el catálogo de TMDb y recibir recomendaciones según el historial y las calificaciones.',
    contribution: 'Contribuí al desarrollo de la interfaz en React e implementé el inicio de sesión, la integración con la API de TMDb y el motor de recomendaciones con K-Means, basado en títulos vistos y calificaciones.',
    highlights: ['Interfaz en React para explorar películas y series', 'Inicio de sesión de usuarios', 'Integración del catálogo con la API de TMDb', 'Recomendaciones personalizadas con K-Means'],
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'API de TMDb', 'K-Means'],
    demo: 'https://explorador-peliculas-series.vercel.app/#/',
    repository: 'https://github.com/ChildishTitan90/explorador-peliculas-series',
    images: [
      { src: 'images/proyectos/cinepollis-inicio.png', alt: 'Inicio de Cinepollis con su carrusel de películas y series destacadas', caption: 'Inicio del explorador de películas y series' },
      { src: 'images/proyectos/cinepollis-recomendaciones.png', alt: 'Secciones de Cinepollis con recomendaciones relacionadas con películas y series vistas', caption: 'Recomendaciones según los títulos vistos' },
      { src: 'images/proyectos/cinepollis-peliculas.png', alt: 'Catálogo de películas de Cinepollis con buscador y filtros por género', caption: 'Catálogo y búsqueda de películas' },
      { src: 'images/proyectos/cinepollis-series.png', alt: 'Catálogo de series de Cinepollis con búsqueda y filtros', caption: 'Exploración de series' },
      { src: 'images/proyectos/cinepollis-detalle-pelicula.png', alt: 'Ficha de película en Cinepollis con sinopsis, tráiler y opciones para guardar y marcar como vista', caption: 'Ficha de película: sinopsis y acciones' },
      { src: 'images/proyectos/cinepollis-favoritos.png', alt: 'Pantalla de Cinepollis con películas y series guardadas en favoritos', caption: 'Favoritos y colecciones personales' },
      { src: 'images/proyectos/cinepollis-cuenta.png', alt: 'Perfil personal de Cinepollis con historial, calificaciones y opciones de privacidad', caption: 'Mi cuenta e historial de visualización' },
      { src: 'images/proyectos/cinepollis-estadisticas.png', alt: 'Resumen mensual de películas vistas y rangos de actividad en Cinepollis', caption: 'Estadísticas de actividad' },
      { src: 'images/proyectos/cinepollis-perfil-publico.png', alt: 'Perfil público de Cinepollis con seguidores, estadísticas e historial de títulos vistos', caption: 'Perfil público e historial de títulos vistos' },
    ],
  },
  {
    id: 'citelis',
    title: 'Sistema de gestión TI',
    context: 'Citelis · Experiencia profesional',
    description: 'Una plataforma para centralizar la gestión de colaboradores, equipo de cómputo y catálogos de la organización.',
    contribution: 'Participé en la interfaz, la lógica de la aplicación y la integración con bases de datos.',
    highlights: ['Gestión de activos y colaboradores', 'Acceso por roles y auditoría', 'Responsivas en PDF e integración con Google Drive'],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    images: [
      { src: 'images/proyectos/citelis-acceso.png', alt: 'Pantalla de inicio de sesión del sistema de Citelis', caption: 'Acceso al sistema' },
      { src: 'images/proyectos/citelis-inicio.png', alt: 'Panel principal del sistema de gestión TI de Citelis', caption: 'Panel principal de gestión TI' },
    ],
  },
  {
    id: 'ligas',
    title: 'Gestor de ligas deportivas',
    context: 'Proyecto colaborativo · En desarrollo',
    description: 'Aplicación web para administrar ligas deportivas y ofrecer un portal público de consulta.',
    contribution: 'Desarrollo full stack, revisión de código y organización y seguimiento de tareas como Scrum Master.',
    highlights: ['Administración de ligas deportivas', 'Portal público de consulta', 'Desarrollo y coordinación en equipo'],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    repository: 'https://github.com/ChildishTitan90/gestor_ligas_deportivas',
    images: [
      { src: 'images/proyectos/ligas-portal.png', alt: 'Portal público de la Liga Municipal de Fútbol de Morelia', caption: 'Portal público de la liga' },
      { src: 'images/proyectos/ligas-deportes.png', alt: 'Pantalla de selección de deportes del gestor de ligas', caption: 'Selección de deportes' },
      { src: 'images/proyectos/ligas-acceso.png', alt: 'Pantalla de acceso para usuarios y espectadores', caption: 'Acceso al sistema' },
    ],
  },
  {
    id: 'credenciales',
    title: 'Gestión de estudiantes y credenciales',
    context: 'Proyecto académico · Desarrollo individual',
    description: 'Aplicación de escritorio para estudiantes y administradores, conectada a una base de datos MySQL.',
    contribution: 'Desarrollé la aplicación completa: interfaz gráfica, lógica de funcionamiento y acceso a datos.',
    highlights: ['Registro de estudiantes, fotografía y firma', 'Solicitud, aprobación y rechazo de credenciales con QR', 'Exportación de reportes a Excel'],
    technologies: ['Java', 'Swing', 'MySQL', 'JDBC', 'Maven'],
    images: [],
  },
];

export const skillGroups = [
  { title: 'Desarrollo web', skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Bases de datos', skills: ['PostgreSQL', 'MySQL', 'Prisma ORM', 'JDBC'] },
  { title: 'Otros lenguajes y herramientas', skills: ['Java', 'Python', 'Git', 'Maven'] },
];

export const education = [
  {
    title: 'Ingeniería en Sistemas Computacionales',
    institution: 'Instituto Tecnológico de Morelia',
    period: 'En curso',
    description: 'Formación en programación, bases de datos y desarrollo de aplicaciones.',
  },
  {
    title: 'Samsung Innovation Campus',
    institution: 'Samsung · Universidad de Monterrey (UDEM)',
    period: 'En curso',
    description: 'Programa de formación en Inteligencia Artificial y habilidades de liderazgo.',
    website: 'https://samsunginnovationcampus.udem.edu.mx/',
  },
  {
    title: 'Técnico en Programación',
    institution: 'CBTiS No. 94',
    period: '2020–2023',
    description: 'Bachillerato tecnológico concluido. Promedio: 9.4.',
    certificate: 'docs/certificados/prepa.pdf',
  },
];

export const certificates = [
  { title: 'SQL (Intermediate)', issuer: 'HackerRank', date: 'Diciembre de 2025', detail: 'Certificación de habilidades', linkLabel: 'Ver certificado', file: 'docs/certificados/sql-intermedio.pdf' },
  { title: 'Testing: pruebas de software', issuer: 'Instituto Tecnológico de Morelia', date: 'Abril de 2026', detail: 'Taller · Constancia expedida en mayo de 2026', linkLabel: 'Ver constancia', file: 'docs/certificados/testing-software.pdf' },
  { title: 'Integración y despliegue de apps (CI/CD)', issuer: 'Instituto Tecnológico de Morelia', date: 'Abril de 2026', detail: 'Taller · Constancia expedida en mayo de 2026', linkLabel: 'Ver constancia', file: 'docs/certificados/integracion-despliegue-cicd.pdf' },
  { title: 'Python de cero a profesional', issuer: 'SpaceKarani Courses · TecNM Campus Morelia', date: 'Febrero–marzo de 2024', detail: 'Curso de 20 horas · Reconocimiento por asistencia', linkLabel: 'Ver reconocimiento', file: 'docs/certificados/python-cero-profesional.pdf' },
  { title: 'SQL (Basic)', issuer: 'HackerRank', date: 'Diciembre de 2025', detail: 'Certificación de habilidades', linkLabel: 'Ver certificado', file: 'docs/certificados/sql-basico.pdf' },
  { title: 'Formación en inglés', issuer: 'Instituto Tecnológico Superior de Pátzcuaro', date: 'Febrero de 2024', detail: '8 niveles aprobados · 640 horas', linkLabel: 'Ver constancia', file: 'docs/certificados/ingles.pdf' },
];

export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
