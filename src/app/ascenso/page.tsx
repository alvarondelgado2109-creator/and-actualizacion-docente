
const menuGroups = [
  {
    title: "Nombramiento Docente",
    icon: "🎓",
    color: "text-cyan-300",
    items: [
      { label: "Banco de preguntas", icon: "📚", href: "#banco-nombramiento" },
      { label: "Simulacro de examen", icon: "📝", href: "/simuladores" },
      { label: "Respuestas erróneas", icon: "❌", href: "#errores-nombramiento" },
      { label: "Recursos", icon: "📖", href: "#recursos" },
    ],
  },
  {
    title: "Ascenso de Escala",
    icon: "🏆",
    color: "text-amber-300",
    items: [
      { label: "Banco de preguntas", icon: "📚", href: "#banco-ascenso" },
      { label: "Simulacro de examen", icon: "📝", href: "/ascenso" },
      { label: "Respuestas erróneas", icon: "❌", href: "#errores-ascenso" },
      { label: "Recursos", icon: "📖", href: "#recursos" },
    ],
  },
];

const quickAccess = [
  {
    title: "Banco de preguntas",
    description: "Practica con preguntas organizadas por concurso, modalidad, nivel y especialidad.",
    icon: "📚",
    color: "bg-blue-100 text-blue-700",
    href: "#banco-preguntas",
    tag: "PRÁCTICA",
  },
  {
    title: "Simulacro de examen",
    description: "Resuelve evaluaciones y fortalece tus conocimientos para el concurso docente.",
    icon: "📝",
    color: "bg-purple-100 text-purple-700",
    href: "/simuladores",
    tag: "EVALUACIÓN",
  },
  {
    title: "Respuestas erróneas",
    description: "Identifica tus dificultades y vuelve a practicar las preguntas que necesitas reforzar.",
    icon: "🎯",
    color: "bg-amber-100 text-amber-700",
    href: "#respuestas-erroneas",
    tag: "SEGUIMIENTO",
  },
  {
    title: "Recursos educativos",
    description: "Consulta materiales y documentos de apoyo para tu preparación profesional.",
    icon: "📖",
    color: "bg-teal-100 text-teal-700",
    href: "#recursos",
    tag: "MATERIALES",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">

      <div className="flex min-h-screen">

        {/* MENÚ LATERAL */}
        <aside className="sticky top-0 hidden h-screen w-[285px] shrink-0 flex-col overflow-y-auto bg-[#10264a] text-white lg:flex">

          {/* LOGOTIPO */}
          <div className="border-b border-white/10 px-6 py-7">
            <a href="#inicio" className="flex items-center gap-3">
              <img
                src="/logo-and-simbolo.webp"
                alt="Logo AND"
                className="h-14 w-14 object-contain"
              />
              <div>
                <h1
                  className="text-xl font-black text-white"
                  style={{ fontFamily: '"Lucida Handwriting", cursive' }}
                >
                  AND
                </h1>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                  Actualización y
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                  Nivelación Docente
                </p>
              </div>
            </a>
          </div>

          {/* NAVEGACIÓN */}
          <nav className="flex-1 px-4 py-6">

            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-blue-300">
              MENÚ PRINCIPAL
            </p>

            <a
              href="#inicio"
              className="mb-5 flex items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-950/20"
            >
              <span>🏠</span>
              Inicio
            </a>

            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-blue-300">
              PREPARACIÓN DOCENTE
            </p>

            {menuGroups.map((group, index) => (
              <details
                key={group.title}
                open={index === 0}
                className="group mb-3"
              >
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-white/10 [&::-webkit-details-marker]:hidden">
                  <span className="text-xl">{group.icon}</span>
                  <span className={`flex-1 text-sm font-bold ${group.color}`}>
                    {group.title}
                  </span>
                  <span className="text-xs text-blue-300 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>

                <div className="ml-5 mt-2 space-y-1 border-l border-blue-400/30 pl-4">
                  {group.items.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-blue-100 transition hover:bg-blue-800 hover:text-white"
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </a>
                  ))}
                </div>
              </details>
            ))}

            <div className="my-5 border-t border-white/10" />

            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-blue-300">
              INFORMACIÓN
            </p>

            <a
              href="#recursos"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-blue-100 transition hover:bg-white/10"
            >
              <span>📂</span>
              Materiales educativos
            </a>

            <a
              href="#proximamente"
              className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-blue-100 transition hover:bg-white/10"
            >
              <span>🚀</span>
              Próximamente
            </a>
          </nav>

          {/* PIE DEL MENÚ */}
          <div className="m-4 rounded-2xl border border-blue-400/20 bg-blue-900/50 p-4">
            <p className="text-sm font-bold text-white">
              ¡Sigue avanzando!
            </p>
            <p className="mt-2 text-xs leading-5 text-blue-200">
              Fortalece tus competencias y alcanza tus metas profesionales.
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-blue-950">
              <div className="h-full w-2/3 rounded-full bg-cyan-400" />
            </div>
          </div>
        </aside>

        {/* ÁREA PRINCIPAL */}
        <div className="min-w-0 flex-1">

          {/* ENCABEZADO SUPERIOR */}
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur md:px-8">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

              <div className="flex items-center gap-3">
                <img
                  src="/logo-and-simbolo.webp"
                  alt="AND"
                  className="h-10 w-10 object-contain lg:hidden"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-400">
                    PLATAFORMA EDUCATIVA / INICIO
                  </p>
                  <h2 className="text-lg font-black text-slate-800 md:text-xl">
                    Panel de preparación docente
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-bold text-slate-700">
                    Plataforma AND
                  </p>
                  <p className="text-xs text-slate-400">
                    Actualización profesional
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xl">
                  👨‍🏫
                </div>
              </div>
            </div>
          </header>

          {/* CONTENIDO */}
          <div id="inicio" className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-10">

            {/* BIENVENIDA */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#12366c] via-blue-700 to-indigo-700 p-7 text-white shadow-xl md:p-10">

              <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-cyan-300/10 blur-2xl" />

              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
                  ✨ BIENVENIDO A AND
                </span>

                <h1 className="mt-6 text-3xl font-black leading-tight md:text-4xl">
                  ¡Impulsa tu desarrollo profesional docente!
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 md:text-base">
                  Encuentra herramientas de preparación, practica con
                  preguntas y fortalece tus competencias para los
                  concursos de Nombramiento Docente y Ascenso de Escala.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#banco-preguntas"
                    className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-800 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                  >
                    Explorar banco de preguntas →
                  </a>

                  <a
                    href="/simuladores"
                    className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    Iniciar simulacro
                  </a>
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-5 right-10 hidden text-[125px] opacity-15 xl:block">
                🎓
              </div>
            </section>

            {/* ACCESOS RÁPIDOS */}
            <section className="mt-10">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  HERRAMIENTAS DE APRENDIZAJE
                </p>
                <h2 className="mt-2 text-2xl font-black text-slate-800">
                  Accesos principales
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Selecciona el espacio que deseas utilizar para tu preparación.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {quickAccess.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${item.color}`}>
                        {item.icon}
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[9px] font-black tracking-wider text-slate-500">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-black text-slate-800">
                      {item.title}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-xs leading-6 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold text-blue-700">
                      <span>Ingresar</span>
                      <span className="transition group-hover:translate-x-1">→</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>

            {/* CONCURSOS */}
            <section className="mt-12">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  ELIGE TU OBJETIVO
                </p>
                <h2 className="mt-2 text-2xl font-black text-slate-800">
                  Concursos docentes
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-2">

                <article id="banco-nombramiento" className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                      🎓
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                        INGRESO A LA CPM
                      </span>
                      <h3 className="text-xl font-black text-slate-800">
                        Nombramiento Docente
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-500">
                    Prepárate para ingresar a la Carrera Pública Magisterial
                    mediante prácticas y simulacros de evaluación.
                  </p>

                  <a
                    href="/simuladores"
                    className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    Ingresar al módulo →
                  </a>
                </article>

                <article id="banco-ascenso" className="rounded-2xl border border-amber-100 bg-white p-7 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-3xl">
                      🏆
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                        DESARROLLO PROFESIONAL
                      </span>
                      <h3 className="text-xl font-black text-slate-800">
                        Ascenso de Escala
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-500">
                    Fortalece tus conocimientos y prepárate para avanzar
                    en las escalas de la Carrera Pública Magisterial.
                  </p>

                  <a
                    href="/ascenso"
                    className="mt-6 inline-flex rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-amber-600"
                  >
                    Ingresar al módulo →
                  </a>
                </article>
              </div>
            </section>

            {/* SECCIÓN DE RECURSOS */}
            <section id="recursos" className="mt-12 rounded-2xl border border-slate-200 bg-white p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-2xl">
                  📖
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-800">
                    Recursos educativos
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Espacio destinado a materiales de preparación docente.
                  </p>
                </div>
              </div>
            </section>

            {/* PRÓXIMAMENTE */}
            <section id="proximamente" className="mt-8 rounded-2xl border border-dashed border-blue-300 bg-blue-50 p-7">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-3xl">🚀</span>
                <div>
                  <h2 className="font-black text-blue-950">
                    Nuevas herramientas próximamente
                  </h2>
                  <p className="mt-1 text-sm text-blue-700">
                    AND continuará incorporando nuevos recursos y funcionalidades.
                  </p>
                </div>
              </div>
            </section>

            {/* PIE DE PÁGINA */}
            <footer className="mt-12 border-t border-slate-200 py-7 text-center">
              <p className="text-xs font-bold text-slate-600">
                AND – ACTUALIZACIÓN Y NIVELACIÓN DOCENTE
              </p>
              <p className="mt-2 text-xs text-slate-400">
                © 2026. Plataforma de preparación y desarrollo profesional docente.
              </p>
            </footer>

          </div>
        </div>
      </div>
    </main>
  );
}
