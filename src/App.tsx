import { FormEvent, useState } from "react";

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

const ArrowRight = () => (
  <svg
    className="size-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const projects = [
  {
    number: "01",
    title: "Nébula Finance",
    description:
      "Rediseño de una plataforma fintech para hacer que la inversión sea más cercana, clara y accesible.",
    tags: ["UX Research", "Product Design", "Design System"],
    color: "from-[#dfe7ff] via-[#edf2ff] to-[#cbd9ff]",
    text: "text-[#3757bb]",
    visual: "finance",
  },
  {
    number: "02",
    title: "Aura Health",
    description:
      "Una experiencia de salud digital que conecta pacientes y especialistas de forma humana y sencilla.",
    tags: ["UX Strategy", "Mobile App", "Prototyping"],
    color: "from-[#d8f1ee] via-[#e9f7f5] to-[#b8ded8]",
    text: "text-[#31766d]",
    visual: "health",
  },
  {
    number: "03",
    title: "Noir Museum",
    description:
      "Nueva identidad digital y recorrido de visita para acercar el arte contemporáneo a nuevas audiencias.",
    tags: ["Art Direction", "Web Design", "Interaction"],
    color: "from-[#e6e3f2] via-[#f1eff8] to-[#cdc7e2]",
    text: "text-[#655a87]",
    visual: "museum",
  },
];

function ProjectVisual({ type }: { type: string }) {
  if (type === "finance") {
    return (
      <div className="relative mx-auto h-[270px] w-[78%] max-w-[390px] rounded-[24px] border border-white/60 bg-[#f8faff] p-5 shadow-[0_30px_70px_rgba(59,83,156,0.18)] md:h-[330px] md:p-7">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-2 w-14 rounded-full bg-[#ccd5ed]" />
            <div className="mt-3 h-5 w-28 rounded-full bg-[#445b9c]" />
          </div>
          <div className="size-9 rounded-full bg-[#e4e9f8]" />
        </div>
        <div className="mt-8 flex h-28 items-end gap-2 md:h-36">
          {[38, 56, 44, 72, 62, 91, 78, 100].map((height, index) => (
            <div
              key={index}
              className="flex-1 rounded-t-md bg-[#7691df]"
              style={{ height: `${height}%`, opacity: 0.45 + index * 0.06 }}
            />
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="h-12 rounded-xl bg-[#edf1fa]" />
          <div className="h-12 rounded-xl bg-[#edf1fa]" />
        </div>
      </div>
    );
  }

  if (type === "health") {
    return (
      <div className="relative mx-auto h-[285px] w-[148px] rounded-[32px] border-[5px] border-[#285b56] bg-[#f8fcfb] p-3 shadow-[0_30px_70px_rgba(45,99,91,0.22)] md:h-[350px] md:w-[180px] md:p-4">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-[#bfd4d0]" />
        <div className="mt-6 text-[10px] font-semibold text-[#67938d]">Buenos días</div>
        <div className="mt-1 text-lg font-semibold tracking-tight text-[#254d48] md:text-xl">
          Cuida de ti
        </div>
        <div className="mx-auto mt-5 flex size-20 items-center justify-center rounded-full bg-[#d8eeea] md:size-24">
          <svg className="size-10 text-[#4a8e84]" viewBox="0 0 48 48" fill="none">
            <path
              d="M24 38S8 29.2 8 17.8C8 11 16.4 8.2 24 16c7.6-7.8 16-5 16 1.8C40 29.2 24 38 24 38Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="mt-6 h-12 rounded-xl bg-[#eaf5f3]" />
        <div className="mt-3 h-10 rounded-xl bg-[#4a8e84]" />
      </div>
    );
  }

  return (
    <div className="relative mx-auto flex h-[270px] w-[78%] max-w-[390px] overflow-hidden rounded-[4px] bg-[#17171b] shadow-[0_30px_70px_rgba(54,47,76,0.25)] md:h-[330px]">
      <div className="flex w-[42%] flex-col justify-between p-5 text-white md:p-7">
        <span className="text-[8px] tracking-[0.3em] text-white/50">NOIR / 2025</span>
        <div>
          <div className="mb-4 h-px w-7 bg-white/40" />
          <p className="text-xl font-light leading-tight md:text-3xl">The shape of silence.</p>
        </div>
      </div>
      <div className="relative flex-1 overflow-hidden bg-[#c9c3d8]">
        <div className="absolute left-1/2 top-1/2 h-48 w-24 -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-[50%] bg-[#7c708e] blur-[1px] md:h-64 md:w-32" />
        <div className="absolute bottom-6 right-4 h-20 w-20 rounded-full border border-white/50 md:size-28" />
      </div>
    </div>
  );
}

export default function App() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <main className="overflow-hidden bg-[#f5f7fa] text-[#101216]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.06] bg-[#f5f7fa]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:h-[72px] md:px-10 lg:px-12">
          <a href="#inicio" className="text-[15px] font-semibold tracking-[-0.02em]">
            CL<span className="text-[#5772d1]">.</span>
          </a>
          <nav className="flex items-center gap-5 text-[12px] font-medium text-[#5f636d] sm:gap-8 sm:text-[13px]">
            <a className="transition-colors hover:text-black" href="#sobre-mi">
              Sobre mí
            </a>
            <a className="transition-colors hover:text-black" href="#proyectos">
              Proyectos
            </a>
            <a
              className="hidden rounded-full bg-[#17191d] px-5 py-2.5 text-white transition-transform hover:-translate-y-0.5 sm:block"
              href="#contacto"
            >
              Hablemos
            </a>
          </nav>
        </div>
      </header>

      <section
        id="inicio"
        className="relative flex min-h-[740px] items-center px-5 pb-20 pt-32 md:min-h-[880px] md:px-10 md:pt-40 lg:px-12"
      >
        <div className="hero-glow absolute -right-40 top-28 size-[620px] rounded-full md:right-[-80px] md:size-[780px]" />
        <div className="mx-auto w-full max-w-[1180px]">
          <div className="mb-9 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#6d727c]">
            <span className="size-2 rounded-full bg-[#5c78d6] shadow-[0_0_0_5px_rgba(92,120,214,0.12)]" />
            Disponible para nuevos proyectos
          </div>
          <h1 className="max-w-[1050px] text-[clamp(3.5rem,9.5vw,8.4rem)] font-semibold leading-[0.9] tracking-[-0.075em]">
            Diseño experiencias
            <span className="block bg-gradient-to-r from-[#6882d5] via-[#7d8fc4] to-[#607f9d] bg-clip-text text-transparent">
              que importan.
            </span>
          </h1>
          <div className="mt-12 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[530px] text-lg leading-relaxed text-[#646973] md:text-xl">
              Soy <strong className="font-medium text-[#25282e]">Clara López</strong>, UX/UI
              Designer. Convierto problemas complejos en productos digitales sencillos,
              útiles y memorables.
            </p>
            <a
              href="#proyectos"
              className="group flex w-fit items-center gap-4 text-sm font-semibold"
            >
              Descubre mi trabajo
              <span className="flex size-10 items-center justify-center rounded-full border border-black/15 transition-all group-hover:border-[#5772d1] group-hover:bg-[#5772d1] group-hover:text-white">
                <ArrowRight />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section id="sobre-mi" className="bg-[#111318] px-5 py-24 text-white md:px-10 md:py-36 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid gap-16 lg:grid-cols-[0.85fr_1.6fr] lg:gap-24">
            <div>
              <p className="section-label text-white/45">01 / Sobre mí</p>
              <div className="mt-10 flex size-36 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#9bacdd] to-[#53688f] md:size-44">
                <div className="relative mt-8 h-32 w-24 rounded-t-full bg-[#d7ddea]">
                  <div className="absolute left-1/2 top-[-28px] size-16 -translate-x-1/2 rounded-full bg-[#d9b9a8]" />
                  <div className="absolute left-1/2 top-[-34px] h-10 w-16 -translate-x-1/2 rounded-t-full bg-[#4d403d]" />
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-[clamp(2.3rem,5vw,4.6rem)] font-medium leading-[1.05] tracking-[-0.055em]">
                Curiosidad, empatía y una obsesión por los detalles.
              </h2>
              <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-2">
                <p className="leading-relaxed text-white/60">
                  Entiendo el diseño como una herramienta para mejorar la vida de las
                  personas. Me gusta escuchar, preguntar y encontrar el equilibrio entre
                  las necesidades del usuario y los objetivos de negocio.
                </p>
                <p className="leading-relaxed text-white/60">
                  Durante los últimos 5 años he trabajado junto a equipos de producto,
                  tecnología y estrategia, llevando ideas desde una primera hipótesis
                  hasta experiencias digitales reales.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-24 grid gap-px overflow-hidden rounded-[28px] bg-white/10 md:grid-cols-3">
            {[
              ["01", "Research & Strategy", "Entrevistas · Benchmark · User journeys"],
              ["02", "Product Design", "Arquitectura · Flujos · Interfaces"],
              ["03", "Design Systems", "Componentes · Escalabilidad · Handoff"],
            ].map(([number, title, detail]) => (
              <div key={title} className="bg-[#17191f] p-8 md:min-h-52 md:p-10">
                <span className="text-xs text-[#8297dd]">{number}</span>
                <h3 className="mt-12 text-xl font-medium">{title}</h3>
                <p className="mt-3 text-sm text-white/40">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-36 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.6fr]">
            <div>
              <p className="section-label">02 / Formación</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                Siempre aprendiendo.
              </h2>
            </div>
            <div className="divide-y divide-black/10 border-t border-black/10">
              {[
                ["2022 — 2023", "Máster en Diseño de Experiencia de Usuario", "ELISAVA · Barcelona"],
                ["2017 — 2021", "Grado en Diseño y Tecnologías Creativas", "UPV · Valencia"],
                ["2024", "Advanced Design Systems", "Memorisely · Online"],
              ].map(([year, title, place]) => (
                <div
                  key={title}
                  className="grid gap-3 py-8 transition-colors hover:bg-white/50 md:grid-cols-[150px_1fr_auto] md:items-center md:px-5"
                >
                  <span className="text-xs font-medium text-[#777c86]">{year}</span>
                  <h3 className="text-lg font-medium tracking-[-0.02em]">{title}</h3>
                  <span className="text-sm text-[#777c86] md:text-right">{place}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="proyectos" className="bg-white px-5 py-24 md:px-10 md:py-36 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">03 / Proyectos seleccionados</p>
              <h2 className="mt-5 text-[clamp(2.7rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.06em]">
                Trabajo reciente.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#737781]">
              Una selección de proyectos en los que la estrategia, la funcionalidad y la
              estética trabajan juntas.
            </p>
          </div>

          <div className="space-y-20 md:space-y-28">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
              >
                <div
                  className={`relative flex min-h-[390px] items-center overflow-hidden rounded-[28px] bg-gradient-to-br ${project.color} md:min-h-[500px] ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <span className={`absolute left-7 top-6 text-xs font-semibold ${project.text}`}>
                    CASE STUDY / {project.number}
                  </span>
                  <ProjectVisual type={project.visual} />
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <span className="text-xs font-semibold text-[#8a8e96]">{project.number}</span>
                  <h3 className="mt-5 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-6 max-w-md text-lg leading-relaxed text-[#686d76]">
                    {project.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/10 px-4 py-2 text-xs text-[#62666e]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contacto"
                    className="group mt-10 inline-flex items-center gap-3 border-b border-black/20 pb-1 text-sm font-semibold"
                  >
                    Ver caso de estudio
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-[#dfe6f5] px-5 py-24 md:px-10 md:py-36 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <p className="section-label text-[#53607c]">04 / Contacto</p>
          <h2 className="mt-6 max-w-4xl text-[clamp(3rem,7.5vw,7rem)] font-semibold leading-[0.95] tracking-[-0.07em]">
            ¿Creamos algo
            <span className="text-[#6077b6]"> increíble?</span>
          </h2>
          <div className="mt-16 grid gap-16 border-t border-[#8793ae]/35 pt-12 lg:grid-cols-[1.45fr_0.75fr] lg:gap-28">
            <form onSubmit={handleSubmit} className="grid gap-7 sm:grid-cols-2">
              <label className="form-field">
                <span>Nombre</span>
                <input name="name" type="text" placeholder="Tu nombre" required />
              </label>
              <label className="form-field">
                <span>Email</span>
                <input name="email" type="email" placeholder="tu@email.com" required />
              </label>
              <label className="form-field sm:col-span-2">
                <span>¿En qué puedo ayudarte?</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Cuéntame brevemente sobre tu proyecto..."
                  required
                />
              </label>
              <div className="flex items-center gap-5 sm:col-span-2">
                <button
                  type="submit"
                  className="flex items-center gap-3 rounded-full bg-[#15181e] px-7 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#526daf]"
                >
                  Enviar mensaje <ArrowUpRight className="size-4" />
                </button>
                {sent && (
                  <p role="status" className="text-sm font-medium text-[#46609d]">
                    Mensaje enviado. Te responderé pronto.
                  </p>
                )}
              </div>
            </form>

            <div className="space-y-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#727e98]">
                  Escríbeme
                </p>
                <a
                  className="mt-3 inline-block text-lg font-medium underline decoration-black/20 underline-offset-4"
                  href="mailto:hola@claralopez.design"
                >
                  hola@claralopez.design
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#727e98]">
                  Encuéntrame
                </p>
                <div className="mt-3 flex gap-5 text-sm font-medium">
                  <a href="#" className="hover:underline">
                    LinkedIn
                  </a>
                  <a href="#" className="hover:underline">
                    Behance
                  </a>
                  <a href="#" className="hover:underline">
                    Dribbble
                  </a>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#727e98]">
                  Localización
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#535d72]">
                  Barcelona, España
                  <br />
                  Disponible en remoto
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#dfe6f5] px-5 pb-8 md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 border-t border-[#8793ae]/35 pt-7 text-xs text-[#68738b] sm:flex-row sm:justify-between">
          <p>© 2025 Clara López. Diseñado con intención.</p>
          <a href="#inicio" className="font-medium text-[#313a4e]">
            Volver arriba ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
