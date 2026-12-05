import Header from './components/Header.jsx';
import ProjectGallery from './components/ProjectGallery.jsx';
import Icon from './components/Icon.jsx';
import { assetUrl, certificates, education, experience, profile, projects, skillGroups } from './data/profile.js';

function ExternalLink({ href, className = '', children, ...props }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}

function SectionHeading({ id, title, children }) {
  return <div className="section-heading"><h2 id={id}>{title}</h2>{children && <p>{children}</p>}</div>;
}

function Project({ project }) {
  return <article id={`proyecto-${project.id}`} className={`project ${project.images.length ? '' : 'project-without-gallery'}`}>
    <div className="project-copy">
      <h3>{project.title}</h3>
      <p className="project-context">{project.context}</p>
      <p>{project.description}</p>
      <p><strong>Mi participación.</strong> {project.contribution}</p>
      <ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
      <ul className="technology-list" aria-label={`Tecnologías de ${project.title}`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
      {(project.demo || project.repository) && <div className="project-links">
        {project.demo && <ExternalLink href={project.demo} className="text-link">Abrir demo<Icon name="external" /></ExternalLink>}
        {project.repository && <ExternalLink href={project.repository} className="text-link"><Icon name="github" />Ver repositorio<Icon name="external" /></ExternalLink>}
      </div>}
    </div>
    <ProjectGallery images={project.images} title={project.title} />
  </article>;
}

export default function App() {
  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Header />
    <main id="contenido" className="container">
      <section id="sobre-mi" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">Víctor <span>Hernández.</span></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-description">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">Ver mis proyectos</a>
            <ExternalLink href={profile.linkedin} className="button button-secondary"><Icon name="linkedin" />LinkedIn</ExternalLink>
          </div>
          <p className="hero-study">Ingeniería en Sistemas Computacionales<br /><span>Instituto Tecnológico de Morelia</span></p>
        </div>
        <figure className="hero-work">
          <a href="#proyecto-cinepollis" aria-label="Conocer mi trabajo en Cinepollis, explorador de películas y series">
            <div className="work-preview"><img src={assetUrl('images/proyectos/cinepollis-inicio.png')} alt="Página de inicio de Cinepollis, el explorador de películas y series en el que colaboré" width="1892" height="906" fetchPriority="high" /></div>
          </a>
          <figcaption><strong>Explorador de películas y series</strong><span>Cinepollis · Recomendaciones con K-Means</span></figcaption>
        </figure>
      </section>

      <section id="experiencia" className="section experience-section" aria-labelledby="experience-title">
        <SectionHeading id="experience-title" title="Experiencia">Desarrollo de software en un entorno profesional.</SectionHeading>
        <article className="experience-layout">
          <div className="experience-company"><h3>{experience.company}</h3><p><time dateTime={experience.start}>Noviembre de 2025</time><br />Actualidad</p></div>
          <div className="experience-copy"><h4>{experience.role}</h4><p>{experience.description}</p><ul className="contribution-list">{experience.contributions.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>
      </section>

      <section id="proyectos" className="section" aria-labelledby="projects-title">
        <SectionHeading id="projects-title" title="Proyectos seleccionados">Aplicaciones profesionales, colaborativas y académicas.</SectionHeading>
        <div className="project-list">{projects.map((project) => <Project key={project.id} project={project} />)}</div>
      </section>

      <section id="habilidades" className="section" aria-labelledby="skills-title">
        <SectionHeading id="skills-title" title="Habilidades">Tecnologías y herramientas que aplico en mis proyectos.</SectionHeading>
        <div className="skills-layout"><div className="skill-groups">{skillGroups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><ul className="technology-list">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>)}</div>
          <aside className="working-style"><h3>Cómo trabajo</h3><p>Trabajo en equipo, reviso código y participo en la organización y seguimiento de proyectos.</p><ul><li>Análisis y resolución de problemas</li><li>Comunicación y atención al detalle</li><li>Organización y autonomía</li></ul><h3>Idiomas</h3><p>Español<br />Inglés: B1</p><ExternalLink className="text-link" href={assetUrl('docs/certificados/ingles.pdf')}>Ver constancia de inglés<Icon name="external" /></ExternalLink></aside>
        </div>
      </section>

      <section id="formacion" className="section" aria-labelledby="education-title">
        <SectionHeading id="education-title" title="Formación">Mi preparación académica y aprendizaje continuo.</SectionHeading>
        <div className="education-list">{education.map((item) => <article className="education-item" key={item.title}><p className="education-period">{item.period}</p><div><h3>{item.title}</h3><p className="institution">{item.institution}</p><p>{item.description}</p>{item.website && <ExternalLink className="text-link" href={item.website}>Ver programa<Icon name="external" /></ExternalLink>}{item.certificate && <ExternalLink className="text-link" href={assetUrl(item.certificate)}>Ver certificado<Icon name="external" /></ExternalLink>}</div></article>)}</div>
        <section className="certificates" aria-labelledby="certificates-title">
          <h3 id="certificates-title">Formación complementaria</h3>
          <ul className="certificate-list">{certificates.map((certificate) => <li key={certificate.file}>
            <div><h4>{certificate.title}</h4><p>{certificate.issuer}</p><p className="certificate-detail">{certificate.date}<br />{certificate.detail}</p></div>
            <ExternalLink href={assetUrl(certificate.file)} className="certificate-link" aria-label={`${certificate.linkLabel}: ${certificate.title} (PDF)`}>{certificate.linkLabel}<Icon name="external" /></ExternalLink>
          </li>)}</ul>
        </section>
      </section>

      <section id="contacto" className="section contact-section" aria-labelledby="contact-title">
        <div><h2 id="contact-title">Sigamos en contacto.</h2><p>Escríbeme por correo, conoce mi trayectoria en LinkedIn o explora mi trabajo en GitHub.</p><a className="contact-email text-link" href={`mailto:${profile.email}`}><Icon name="mail" /><span>{profile.email}</span></a></div>
        <div className="contact-actions"><ExternalLink href={profile.linkedin} className="button button-primary"><Icon name="linkedin" />Conectar en LinkedIn<Icon name="external" /></ExternalLink><ExternalLink href={profile.github} className="button button-secondary"><Icon name="github" />Ver GitHub<Icon name="external" /></ExternalLink></div>
        <div className="print-contact"><p>Correo: {profile.email}</p><p>LinkedIn: {decodeURI(profile.linkedin)}</p><p>GitHub: {profile.github}</p></div>
      </section>
    </main>
    <footer className="container site-footer"><p>{profile.fullName}</p><div className="footer-actions"><button className="text-link" type="button" onClick={() => window.print()}><Icon name="print" />Imprimir CV</button><a className="text-link" href="#sobre-mi">Volver al inicio<Icon name="arrowUp" /></a></div></footer>
  </>;
}
