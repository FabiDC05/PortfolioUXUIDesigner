import { FormEvent, useEffect, useState } from "react";
import aboutDevelopment from "./assets/about-development.png";
import jcarrionImage from "./assets/experience-jcarrion.png";
import movilStoreImage from "./assets/experience-movil-store.png";
import opencomImage from "./assets/experience-opencom.png";
import southDessertImage from "./assets/experience-south-dessert.png";
import onWheelServicesHome from "./assets/on-wheel-services-home.png";
import domoliaHome from "./assets/domolia-home.png";
import profilePhoto from "./assets/fabian-profile.png";

const linkedInUrl = "https://www.linkedin.com/in/fabi%C3%A1n-dom%C3%ADnguez-ceballos-79b204257/";

const ArrowUpRight = ({ className = "size-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <circle cx="12" cy="12" r="3.5" />
    <path
      d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"
      strokeLinecap="round"
    />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path
      d="M20 15.2A8.3 8.3 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const skills = [
  "Adaptabilidad",
  "Trabajo en equipo",
  "Resolución de problemas",
  "Aprendizaje continuo",
  "Comunicación",
  "Orientación al usuario",
  "Atención al detalle",
  "Pensamiento analítico",
];

const education = [
  ["2023 — 2025", "Desarrollo de Aplicaciones Web (DAW)", "I.E.S. Aguadulce · Almería"],
  ["2021 — 2023", "Sistemas Microinformáticos y Redes (SMR)", "I.E.S. Aguadulce · Almería"],
  ["2018 — 2021", "Educación Secundaria Obligatoria", "I.E.S. Turaniana · Almería"],
];

const experience = [
  {
    image: jcarrionImage,
    date: "Dic 2025 — Feb 2026",
    role: "Desarrollador Junior Frontend",
    company: "JCarrión / Asetir · Almería",
    description:
      "Aplicaciones corporativas con Angular y TypeScript, autenticación, guards, interceptores, APIs REST, formularios avanzados y testing unitario con Jest.",
  },
  {
    image: southDessertImage,
    date: "Mar 2025 — Jun 2025",
    role: "Desarrollador de Software Móvil",
    company: "South Dessert Studio / FIELDS · Almería",
    description:
      "Desarrollo de aplicaciones con Kotlin y Jetpack Compose, integración de APIs, sincronización de datos y diseño de interfaces modernas centradas en el usuario.",
  },
  {
    image: opencomImage,
    date: "May 2022 — Jun 2022",
    role: "Desarrollador Web",
    company: "OpenCom · Arezzo, Italia",
    description:
      "Desarrollo y mantenimiento de webs corporativas, mejora de interfaces, optimización de contenidos y experiencia internacional en inglés.",
  },
  {
    image: movilStoreImage,
    date: "Abr 2026 — Oct 2026",
    role: "Técnico de reparación y atención al cliente",
    company: "Móvil Store",
    description:
      "Diagnóstico y reparación de dispositivos, migración de datos, software, garantías y asesoramiento técnico directo a clientes.",
  },
];

const tech = [
  "Angular",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Kotlin",
  "PHP",
  "Java",
  "Firebase",
  "MySQL",
  "REST APIs",
  "Jest",
  "Git",
  "Docker",
];

export default function App() {
  const [dark, setDark] = useState(true);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <main>
      <header className="site-header">
        <div className="nav-shell">
          <a href="#inicio" className="logo" aria-label="Inicio">
            <img src="././public/Logo FD.png" alt="" width="40px" />
          </a>
          <nav aria-label="Navegación principal">
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#experiencia">Experiencia</a>
            <a href="#proyectos">Proyecto</a>
          </nav>
          <div className="nav-actions">
            <a
              className="cv-download"
              href="/CV_Fabian_Dominguez_UX_UI_Frontend_2026.pdf"
              download="CV_Fabian_Dominguez_UX_UI_Frontend_2026.pdf"
            >
              <DownloadIcon />
              <span>Descargar mi CV</span>
            </a>
            <a className="contact-pill" href="#contacto">
              Hablemos
            </a>
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setDark((value) => !value)}
              aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"}
              title={dark ? "Activar modo claro" : "Activar modo oscuro"}
            >
              <span className={!dark ? "active" : ""}>
                <SunIcon />
              </span>
              <span className={dark ? "active" : ""}>
                <MoonIcon />
              </span>
            </button>
          </div>
        </div>
      </header>

      <section id="inicio" className="hero section-shell">
        <div className="hero-copy">
          <div className="availability">
            <i />
            Disponibilidad inmediata
          </div>
          <p className="eyebrow">UX/UI Designer Junior</p>
          <h1>
            Fabián
            <span>Domínguez.</span>
          </h1>
          <p className="hero-description">
            Diseño experiencias digitales intuitivas y visualmente atractivas desde una base sólida
            en desarrollo frontend. He finalizado mis estudios UX/UI en Neoland.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#proyectos">
              Ver mi trabajo <ArrowUpRight className="size-4" />
            </a>
            <a className="text-link" href={linkedInUrl} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-lines" aria-hidden="true" />
          <div className="portrait-frame">
            <img src={profilePhoto} alt="Retrato de Fabián Domínguez" />
          </div>
          <div className="portrait-card">
            <span>Actualmente</span>
            <strong>Diseñador UX/UI & Frontend Dev</strong>
            <small>Almería, España</small>
          </div>
        </div>
      </section>

      <section className="skills-marquee" aria-label="Soft skills">
        <div className="marquee-track">
          {[...skills, ...skills].map((skill, index) => (
            <div className="marquee-item" key={`${skill}-${index}`}>
              <span>{skill}</span>
              <i />
            </div>
          ))}
        </div>
      </section>

      <section id="sobre-mi" className="about-section">
        <div className="section-shell">
          <div className="section-heading about-section-heading">
            <p className="section-label">01 / Sobre mí</p>
            <h2 className="about-heading-title">
              Del código al diseño de <span>experiencias con propósito.</span>
            </h2>
          </div>
          <div className="about-grid">
            <figure className="about-image">
              <img src={aboutDevelopment} alt="Ilustración de desarrollo de productos digitales" />
              <figcaption>Desarrollo · Producto · Experiencia</figcaption>
            </figure>
            <div className="about-intro">
              <p>
                Mi experiencia como desarrollador frontend me permite entender cómo se construye un
                producto, detectar sus límites técnicos y diseñar soluciones que puedan hacerse
                realidad.
              </p>
              <p>
                Ahora amplío esa visión con el bootcamp de Diseño UX/UI de Neoland, Madrid. Sigo
                aprendiendo cada día y, tras finalizarlo en diciembre de 2026, buscaré una
                oportunidad profesional en UX/UI a partir de 2027.
              </p>
            </div>
            <div className="language-card">
              <span className="card-kicker">Idiomas</span>
              <div>
                <strong>Español</strong>
                <span>Nativo</span>
              </div>
              <div>
                <strong>Inglés</strong>
                <span>C1 profesional</span>
              </div>
              <div>
                <strong>Italiano</strong>
                <span>Básico</span>
              </div>
            </div>
          </div>
          <div className="tech-cloud">
            {tech.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="experiencia" className="experience-section section-shell">
        <div className="two-column-heading">
          <div>
            <p className="section-label">02 / Experiencia</p>
            <h2>
              Experiencia real,
              <br />
              <span>evolución constante.</span>
            </h2>
          </div>
          <p>
            Desarrollo web, producto móvil y soporte técnico: una visión completa de la tecnología y
            de las personas que la utilizan.
          </p>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article key={item.company}>
              <span className="timeline-number" />
              <div className="company-visual">
                <img src={item.image} alt={`Imagen de ${item.company}`} />
              </div>
              <div>
                <p className="timeline-date">{item.date}</p>
                <h3>{item.role}</h3>
                <strong>{item.company}</strong>
              </div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="education-section">
        <div className="section-shell education-grid">
          <div>
            <p className="section-label">03 / Formación</p>
            <h2>
              Siempre
              <br />
              <span>aprendiendo.</span>
            </h2>
            <p className="education-note">
              Mi recorrido técnico evoluciona ahora hacia el diseño de experiencias. El aprendizaje
              continuo sigue siendo una parte esencial de mi forma de trabajar.
            </p>
          </div>
          <div className="education-list">
            <article className="current-study">
              <span>2026 — 2026</span>
              <div>
                <h3>Bootcamp de Diseño UX/UI</h3>
                <p>Neoland · Madrid</p>
              </div>
              <div className="education-dot" />
            </article>
            {education.map(([date, title, place]) => (
              <article key={title}>
                <span>{date}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{place}</p>
                </div>
                <div className="education-dot" />
              </article>
            ))}
          </div>
        </div>
      </section>


      <section id="proyectos" className="project-section section-shell">
        <div className="project-copy">
          <p className="section-label">04 / Proyectos destacados</p>
          <h2>
            On Wheel
            <br />
            <span>Services.</span>
          </h2>
          <p>
            Plataforma web para la gestión integral de servicios de vehículos con autenticación,
            reservas, seguimiento en tiempo real y paneles específicos para clientes, empleados y
            administradores.
          </p>
          <div className="project-tags">
            {["Angular", "TypeScript", "Firebase", "MySQL", "Docker"].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a
            className="github-button"
            href="https://github.com/FabiDC05/onwheelservices"
            target="_blank"
            rel="noreferrer"
          >
            Abrir proyecto en GitHub <ArrowUpRight className="size-4" />
          </a>
        </div>
        <div className="project-visual">
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>Captura de On Wheel Services</span>
          </div>
          <img
            className="project-screenshot"
            src={onWheelServicesHome}
            alt="Página de inicio de On Wheel Services"
          />
        </div>

        <div className="project-copy">
          <h2>
            Domolia
            <br />
            <span>Web.</span>
          </h2>
          <p>
            Plataforma web corporativa para Domolia, una empresa especializada en soluciones de seguridad y tecnología.
            Tiene como objetivo crear una presencia digital moderna, profesional y atractiva, que permita presentar los
            servicios de la empresa y facilitar el contacto con potenciales clientes.
          </p>
          <div className="project-tags">
            {["Angular", "TypeScript", "APIs", "UI Design"].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a
            className="github-button"
            href="https://github.com/FabiDC05/DomoliaWeb"
            target="_blank"
            rel="noreferrer"
          >
            Abrir proyecto en GitHub <ArrowUpRight className="size-4" />
          </a>
          <a
            className="github-button"
            href="https://www.domolia.com"
            target="_blank"
            rel="noreferrer"
          >
            Abrir página Domolia <ArrowUpRight className="size-4" />
          </a>
        </div>
        <div className="project-visual">
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>Captura de www.domolia.com</span>
          </div>
          <img
            className="project-screenshot"
            src={domoliaHome}
            alt="Página de inicio de On Wheel Services"
          />
        </div>
      </section>

      <section id="contacto" className="contact-section">
        <div className="section-shell">
          <p className="section-label">05 / Contacto</p>
          <h2>
            ¿Creamos algo
            <br />
            <span>increíble?</span>
          </h2>
          <div className="contact-grid">
            <form onSubmit={handleSubmit}>
              <label className="form-field">
                <span>Nombre</span>
                <input name="name" type="text" placeholder="Tu nombre" required />
              </label>
              <label className="form-field">
                <span>Email</span>
                <input name="email" type="email" placeholder="tu@email.com" required />
              </label>
              <label className="form-field full-field">
                <span>¿En qué puedo ayudarte?</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Cuéntame sobre tu proyecto..."
                  required
                />
              </label>
              <div className="form-submit full-field">
                <button type="submit">
                  Enviar mensaje <ArrowUpRight className="size-4" />
                </button>
                {sent && <p role="status">Mensaje preparado. Gracias por contactar.</p>}
              </div>
            </form>
            <div className="contact-details">
              <div>
                <span>Email</span>
                <a href="mailto:fabiyeli2020@gmail.com">fabiyeli2020@gmail.com</a>
              </div>
              <div>
                <span>Teléfono</span>
                <a href="tel:+34640153179">(+34) 640 15 31 79</a>
              </div>
              <div>
                <span>Localización</span>
                <p>
                  Almería, Andalucía
                  <br />
                  Disponibilidad para trasladarme
                </p>
              </div>
              <a className="linkedin-link" href={linkedInUrl} target="_blank" rel="noreferrer">
                Ver perfil en LinkedIn <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="section-shell">
          <div className="footer-main">
            <p>© 2026 Fabián Domínguez.</p>
            <p>Diseñado con intención · Desarrollado con detalle.</p>
            <a href="#inicio">Volver arriba ↑</a>
          </div>
          <div className="footer-legal">
            <span>Aviso de uso</span>
            <p>
              Todas las imágenes están protegidas, son propiedad de sus respectivas empresas y queda
              prohibido su uso para cualquier fin sin autorización expresa del propietario.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
