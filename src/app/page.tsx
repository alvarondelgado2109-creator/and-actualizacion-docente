
const contests = [
  {
    icon: "🎓",
    title: "Nombramiento Docente",
    subtitle: "Prepárate para ingresar a la Carrera Pública Magisterial.",
    description:
      "Fortalece tus competencias y conocimientos para afrontar el concurso de ingreso a la carrera docente.",
    color: "bg-blue-100",
    tag: "Ingreso a la CPM",
  },
  {
    icon: "🏆",
    title: "Ascenso de Escala",
    subtitle: "Avanza en tu desarrollo profesional.",
    description:
      "Prepárate para alcanzar una nueva escala y continuar creciendo en tu carrera docente.",
    color: "bg-amber-100",
    tag: "Desarrollo profesional",
  },
];

const benefits = [
  {
    icon: "📝",
    title: "Simuladores interactivos",
    text: "Practica con preguntas, alternativas y evaluaciones con corrección automática.",
    color: "bg-blue-100",
  },
  {
    icon: "📊",
    title: "Evaluación de resultados",
    text: "Comprueba tus respuestas e identifica los aspectos que necesitas fortalecer.",
    color: "bg-purple-100",
  },
  {
    icon: "📚",
    title: "Biblioteca educativa",
    text: "Accede a recursos y materiales para enriquecer tu preparación docente.",
    color: "bg-amber-100",
  },
  {
    icon: "🎯",
    title: "Preparación organizada",
    text: "Organiza tu aprendizaje y avanza progresivamente hacia tus objetivos.",
    color: "bg-teal-100",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-800">

      {/* ENCABEZADO */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">

          {/* IDENTIDAD VISUAL AND */}
          <a
            href="#inicio"
            className="flex shrink-0 items-center gap-3"
          >
            <img
              src="/logo-and-simbolo.webp"
              alt="Símbolo AND"
              className="h-14 w-14 object-contain md:h-[76px] md:w-[76px]"
            />

            <span
              className="text-lg font-bold leading-tight text-blue-800 md:text-2xl"
              style={{
                fontFamily: '"Lucida Handwriting", cursive',
              }}
            >
              Actualización y
              <br />
              Nivelación Docente
            </span>
          </a>

          {/* MENÚ DE NAVEGACIÓN */}
          <nav className="hidden items-center gap-2 rounded-full border border-blue-100 bg-gradient-to-r from-blue-50 via-indigo-50 to-cyan-50 p-2 shadow-lg shadow-blue-100/60 md:flex">

            <a
              href="#inicio"
              className="rounded-full border border-transparent bg-white/80 px-4 py-3 text-sm font-black text-blue-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-600 hover:text-white hover:shadow-lg"
            >
              Inicio
            </a>

            <a
              href="#concursos"
              className="rounded-full border border-transparent bg-white/80 px-4 py-3 text-sm font-black text-indigo-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:bg-indigo-600 hover:text-white hover:shadow-lg"
            >
              Concursos
            </a>

            <a
              href="/simuladores"
              className="rounded-full border border-transparent bg-white/80 px-4 py-3 text-sm font-black text-violet-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:bg-violet-600 hover:text-white hover:shadow-lg"
            >
              Simuladores
            </a>

          </nav>

          {/* ACCESO DE ESTUDIANTES */}
          <div className="flex shrink-0 items-center gap-2">

            <a
              href="/iniciar-sesion"
              className="rounded-xl border-2 border-blue-600 px-3 py-3 text-xs font-bold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-50 md:px-5 md:text-sm"
            >
              Iniciar sesión
            </a>

            <a
              href="/registro"
              className="rounded-xl bg-blue-600 px-3 py-3 text-xs font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 md:px-5 md:text-sm"
            >
              Regístrate
            </a>

          </div>
        </div>
      </header>

      {/* PORTADA PRINCIPAL: FONDO MÁS CLARO */}
      <section
        id="inicio"
        className="relative bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.38), rgba(255,255,255,0.38)), url('/fondo-and-nuevo.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >

        {/* DECORACIÓN DE FONDO */}
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-purple-200/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-cyan-200/10 blur-3xl" />

        {/* CONTENEDOR PRINCIPAL */}
        <div className="relative mx-auto min-h-[760px] max-w-7xl px-6 pb-8 pt-16 md:min-h-[720px] md:pt-20">

          {/* PRESENTACIÓN PRINCIPAL A LA IZQUIERDA */}
          <div className="relative z-10 w-full md:w-[57%]">

            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/90 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
              ✨ Tu espacio de actualización profesional
            </span>

            <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight text-blue-950 md:text-6xl">
              ¡Prepárate hoy para{" "}
              <span className="text-blue-600">alcanzar tus metas!</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-800">
              Actualiza tus conocimientos y fortalece tus competencias
              para los concursos de Nombramiento Docente y Ascenso
              de Escala Magisterial.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#concursos"
                className="rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explorar concursos →
              </a>

              <a
                href="/simuladores"
                className="rounded-xl border-2 border-blue-200 bg-white/90 px-7 py-4 font-bold text-blue-700 transition hover:border-blue-500 hover:bg-blue-50"
              >
                Ir a simuladores
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm font-bold text-slate-800">
              <span>✓ Aprendizaje organizado</span>
              <span>✓ Evaluación interactiva</span>
              <span>✓ Desarrollo profesional</span>
            </div>

          </div>

          {/* PANEL DE BIENVENIDA: ESQUINA INFERIOR DERECHA */}
          <div className="relative z-20 mx-auto mt-10 w-full max-w-xs md:absolute md:bottom-6 md:right-6 md:mt-0 md:mx-0 md:w-[290px]">

            <div className="absolute -right-2 -top-2 h-10 w-10 rotate-12 rounded-xl bg-amber-200/70" />
            <div className="absolute -bottom-2 -left-2 h-10 w-10 -rotate-12 rounded-xl bg-cyan-200/70" />

            <div className="relative rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xl shadow-blue-950/20 backdrop-blur-sm">

              <div className="flex items-center justify-between gap-2">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                    PLATAFORMA AND
                  </p>

                  <h2 className="mt-1 text-lg font-black text-blue-950">
                    ¡Bienvenido, docente!
                  </h2>
                </div>

                <span className="text-3xl">👨‍🏫</span>

              </div>

              <p className="mt-2 text-xs leading-5 text-slate-600">
                Un espacio para fortalecer tus conocimientos y avanzar hacia tus objetivos profesionales.
              </p>

              <div className="mt-3 space-y-2">

                <a
                  href="/simuladores"
                  className="flex items-center gap-3 rounded-xl bg-blue-50/90 p-2.5 transition hover:bg-blue-100"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-lg">
                    📝
                  </div>

                  <div>
                    <p className="text-xs font-bold text-blue-950">
                      Simuladores
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Practica tus conocimientos
                    </p>
                  </div>

                  <span className="ml-auto text-blue-600">→</span>
                </a>

                <a
                  href="#beneficios"
                  className="flex items-center gap-3 rounded-xl bg-purple-50/90 p-2.5 transition hover:bg-purple-100"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-lg">
                    📊
                  </div>

                  <div>
                    <p className="text-xs font-bold text-blue-950">
                      Tu aprendizaje
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Conoce nuestros beneficios
                    </p>
                  </div>

                  <span className="ml-auto text-purple-600">→</span>
                </a>

                <a
                  href="#concursos"
                  className="flex items-center gap-3 rounded-xl bg-amber-50/90 p-2.5 transition hover:bg-amber-100"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-lg">
                    🏆
                  </div>

                  <div>
                    <p className="text-xs font-bold text-blue-950">
                      Tus objetivos
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Construye tu futuro profesional
                    </p>
                  </div>

                  <span className="ml-auto text-amber-600">→</span>
                </a>

              </div>

              <div className="mt-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-3 text-center text-white">
                <p className="text-xs font-bold">
                  ¡Tu crecimiento profesional comienza aquí!
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* CONCURSOS */}
      <section id="concursos" className="mx-auto max-w-7xl px-6 py-24">

        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
            🎯 ELIGE TU OBJETIVO
          </span>

          <h2 className="mt-6 text-3xl font-black tracking-tight text-blue-950 md:text-4xl">
            Prepárate para tu próximo desafío profesional
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Selecciona el concurso que corresponde a tus metas
            y fortalece tu preparación docente.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {contests.map((contest) => (
            <article
              key={contest.title}
              className="group rounded-3xl border border-slate-100 bg-white p-8 shadow-lg shadow-slate-100 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div className={`flex h-20 w-20 items-center justify-center rounded-3xl ${contest.color} text-4xl`}>
                  {contest.icon}
                </div>

                <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600">
                  {contest.tag}
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-black text-blue-950">
                {contest.title}
              </h3>

              <p className="mt-3 font-semibold text-blue-600">
                {contest.subtitle}
              </p>

              <p className="mt-4 leading-7 text-slate-500">
                {contest.description}
              </p>

              <a
                href="/simuladores"
                className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700 transition group-hover:gap-4"
              >
                Explorar preparación <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="bg-gradient-to-br from-blue-50 to-purple-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-purple-700 shadow-sm">
              💡 APRENDE Y AVANZA
            </span>

            <h2 className="mt-6 text-3xl font-black text-blue-950 md:text-4xl">
              Conoce lo que AND tiene para ti
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
              Herramientas y recursos para organizar tu preparación
              y fortalecer tus conocimientos profesionales.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-3xl bg-white p-7 shadow-lg shadow-blue-100/50 transition hover:-translate-y-2"
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${benefit.color} text-3xl`}>
                  {benefit.icon}
                </div>

                <h3 className="mt-6 text-lg font-black text-blue-950">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {benefit.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACCESO A SIMULADORES */}
      <section id="acceso" className="px-6 py-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 via-blue-600 to-purple-600 px-8 py-16 text-center shadow-2xl shadow-blue-200 md:px-16">

          <span className="text-5xl">🚀</span>

          <h2 className="mt-6 text-3xl font-black text-white md:text-4xl">
            ¡Es momento de impulsar tu carrera docente!
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Comienza practicando con nuestros simuladores de demostración
            y fortalece progresivamente tu preparación.
          </p>

          <a
            href="/simuladores"
            className="mt-9 inline-flex rounded-xl bg-white px-7 py-4 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Ingresar a los simuladores →
          </a>
        </div>
      </section>

      {/* PIE DE PÁGINA */}
      <footer className="bg-blue-950 px-6 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-black">
                AND
              </div>

              <div>
                <p className="text-sm font-black">ACTUALIZACIÓN Y NIVELACIÓN</p>
                <p className="text-xs tracking-widest text-blue-300">DOCENTE</p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-blue-200">
              Una plataforma de actualización, preparación y evaluación
              para impulsar el desarrollo profesional docente.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Navegación</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-blue-200">
              <a href="#inicio" className="hover:text-white">Inicio</a>
              <a href="#concursos" className="hover:text-white">Concursos docentes</a>
              <a href="#beneficios" className="hover:text-white">Beneficios</a>
              <a href="/simuladores" className="hover:text-white">Simuladores</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Nuestro propósito</h3>

            <p className="mt-5 text-sm leading-7 text-blue-200">
              Acompañarte en tu actualización y preparación para
              alcanzar nuevas metas profesionales.
            </p>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-blue-300">
          © 2026 AND – Actualización y Nivelación Docente. Todos los derechos reservados.
        </div>
      </footer>

    </main>
  );
}
