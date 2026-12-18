
"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

const especialidades = [
  "Comunicación",
  "Matemática",
  "Ciencia y Tecnología",
  "Ciencias Sociales",
  "Desarrollo Personal, Ciudadanía y Cívica",
  "Educación Física",
  "Arte y Cultura",
  "Educación Religiosa",
  "Inglés",
  "Educación para el Trabajo",
];

const anios = Array.from({ length: 12 }, (_, i) =>
  String(2026 - i)
);

export default function SeleccionSimulador() {
  const router = useRouter();

  const [concurso, setConcurso] = useState("");
  const [modalidad, setModalidad] = useState("");
  const [nivel, setNivel] = useState("");
  const [especialidad, setEspecialidad] = useState("");
  const [anio, setAnio] = useState("");
  const [mensaje, setMensaje] = useState("");

  const especialidadHabilitada =
    nivel === "Educación Secundaria";

  const seleccionCompleta = Boolean(
    concurso &&
    modalidad &&
    nivel &&
    anio &&
    (!especialidadHabilitada || especialidad)
  );

  const campo =
    "w-full appearance-none rounded-xl border border-slate-200 bg-white/90 px-5 py-4 pr-12 text-sm font-medium text-slate-700 outline-none transition-all duration-200 hover:border-[#12B8B0] focus:border-[#12B8B0] focus:bg-white focus:ring-4 focus:ring-[#12B8B0]/15 disabled:cursor-not-allowed disabled:bg-slate-100/80 disabled:text-slate-400";

  const etiqueta =
    "mb-3 block text-sm font-bold text-[#12345A]";

  function iniciarSimulacro() {
    setMensaje("");

    if (!concurso || !modalidad || !nivel || !anio) {
      setMensaje("Completa todos los campos obligatorios.");
      return;
    }

    if (especialidadHabilitada && !especialidad) {
      setMensaje("Selecciona una especialidad.");
      return;
    }

    const configuracionValida =
      modalidad === "EBR" &&
      nivel === "Educación Secundaria" &&
      especialidad === "Matemática";

    if (
      configuracionValida &&
      concurso === "Nombramiento Docente" &&
      anio === "2022"
    ) {
      router.push("/simuladores/nombramiento");
      return;
    }

    if (
      configuracionValida &&
      concurso === "Ascenso de Escala" &&
      anio === "2025"
    ) {
      router.push("/ascenso/simulacro");
      return;
    }

    setMensaje(
      "El banco de preguntas de esta selección todavía no está disponible."
    );
  }

  const resumen = [
    { numero: "01", nombre: "Concurso", valor: concurso },
    { numero: "02", nombre: "Modalidad", valor: modalidad },
    { numero: "03", nombre: "Nivel educativo", valor: nivel },
    {
      numero: "04",
      nombre: "Especialidad",
      valor: especialidadHabilitada
        ? especialidad
        : "No aplica",
    },
    { numero: "05", nombre: "Año", valor: anio },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-900 px-4 py-8 md:px-8 md:py-12">

      {/* FONDO ORIGINAL: NO MODIFICAR */}
      <div className="absolute inset-0">
        <Image
          src="/fondo-and-nuevo.webp"
          alt="Fondo original de AND"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* CONTENIDO */}
      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ENCABEZADO */}
        <header className="mb-9 text-center">

          <div className="mx-auto mb-6 inline-flex rounded-2xl border border-white/70 bg-white/85 p-3 shadow-xl backdrop-blur-md">
            <Image
              src="/logo-and.webp"
              alt="Logo AND"
              width={220}
              height={110}
              priority
              className="h-auto w-48 object-contain"
            />
          </div>

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#12B8B0]" />
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-white drop-shadow-md">
              Actualización y Nivelación Docente
            </p>
            <span className="h-px w-10 bg-[#12B8B0]" />
          </div>

          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-lg md:text-6xl">
            Prepárate para
            <span className="mt-1 block font-normal italic text-[#75E2DB]">
              alcanzar tus metas
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white drop-shadow-md md:text-base">
            Fortalece tus conocimientos y prepárate para
            afrontar con éxito los concursos de evaluación docente.
          </p>

        </header>

        {/* PANEL PRINCIPAL */}
        <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-2xl shadow-slate-950/25 backdrop-blur-xl">

          {/* CABECERA DEL PANEL */}
          <div className="border-b border-[#D9EEEE] bg-[#F3FBFA]/85 px-6 py-7 md:px-10">

            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#12B8B0]" />
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#128F8B]">
                    Plataforma de simulacros
                  </p>
                </div>

                <h2 className="font-serif text-3xl font-bold text-[#12345A] md:text-4xl">
                  Configura tu evaluación
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Personaliza tu simulacro seleccionando los siguientes datos.
                </p>
              </div>

              <div className="flex items-center gap-3 self-start rounded-xl border border-[#CDEBE8] bg-white/80 px-5 py-4 md:self-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E0F7F4] text-2xl text-[#128F8B]">
                  ✓
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#12345A]">
                    AND
                  </p>
                  <p className="text-xs text-slate-500">
                    Preparación docente
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="p-6 md:p-10">

            {/* INTRODUCCIÓN */}
            <div className="mb-8 flex items-start gap-4">
              <div className="h-12 w-1.5 shrink-0 rounded-full bg-[#12B8B0]" />
              <div>
                <h3 className="text-lg font-extrabold text-[#12345A]">
                  Datos del examen
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Completa cada campo para configurar tu evaluación.
                </p>
              </div>
            </div>

            {/* FORMULARIO */}
            <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">

              {/* CONCURSO */}
              <div>
                <label className={etiqueta}>
                  <span className="mr-2 text-[#12B8B0]">01.</span>
                  Concurso
                </label>

                <div className="relative">
                  <select
                    className={campo}
                    value={concurso}
                    onChange={(e) => {
                      setConcurso(e.target.value);
                      setAnio("");
                      setMensaje("");
                    }}
                  >
                    <option value="">Selecciona un concurso</option>
                    <option value="Nombramiento Docente">
                      Nombramiento Docente
                    </option>
                    <option value="Ascenso de Escala">
                      Ascenso de Escala
                    </option>
                  </select>
                  <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#128F8B]">
                    ▾
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Elige tu proceso de evaluación.
                </p>
              </div>

              {/* MODALIDAD */}
              <div>
                <label className={etiqueta}>
                  <span className="mr-2 text-[#12B8B0]">02.</span>
                  Modalidad
                </label>

                <div className="relative">
                  <select
                    className={campo}
                    value={modalidad}
                    onChange={(e) => {
                      setModalidad(e.target.value);
                      setAnio("");
                      setMensaje("");
                    }}
                  >
                    <option value="">Selecciona una modalidad</option>
                    <option value="EBR">
                      Educación Básica Regular (EBR)
                    </option>
                    <option value="EBA">
                      Educación Básica Alternativa (EBA)
                    </option>
                    <option value="EBE">
                      Educación Básica Especial (EBE)
                    </option>
                  </select>
                  <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#128F8B]">
                    ▾
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Selecciona tu modalidad educativa.
                </p>
              </div>

              {/* NIVEL */}
              <div>
                <label className={etiqueta}>
                  <span className="mr-2 text-[#12B8B0]">03.</span>
                  Nivel educativo
                </label>

                <div className="relative">
                  <select
                    className={campo}
                    value={nivel}
                    onChange={(e) => {
                      setNivel(e.target.value);
                      setEspecialidad("");
                      setAnio("");
                      setMensaje("");
                    }}
                  >
                    <option value="">Selecciona un nivel</option>
                    <option value="Educación Inicial">
                      Educación Inicial
                    </option>
                    <option value="Educación Primaria">
                      Educación Primaria
                    </option>
                    <option value="Educación Secundaria">
                      Educación Secundaria
                    </option>
                  </select>
                  <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#128F8B]">
                    ▾
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Indica el nivel al que postulas.
                </p>
              </div>

              {/* ESPECIALIDAD */}
              <div>
                <label className={etiqueta}>
                  <span className="mr-2 text-[#12B8B0]">04.</span>
                  Especialidad
                </label>

                <div className="relative">
                  <select
                    className={campo}
                    value={especialidad}
                    disabled={!especialidadHabilitada}
                    onChange={(e) => {
                      setEspecialidad(e.target.value);
                      setAnio("");
                      setMensaje("");
                    }}
                  >
                    <option value="">
                      {especialidadHabilitada
                        ? "Selecciona una especialidad"
                        : "Disponible para Secundaria"}
                    </option>

                    {especialidades.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#128F8B]">
                    ▾
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  {especialidadHabilitada
                    ? "Selecciona tu especialidad profesional."
                    : "Se habilita al elegir Educación Secundaria."}
                </p>
              </div>

              {/* AÑO */}
              <div className="md:col-span-2">
                <label className={etiqueta}>
                  <span className="mr-2 text-[#12B8B0]">05.</span>
                  Año del examen
                </label>

                <div className="relative">
                  <select
                    className={campo}
                    value={anio}
                    onChange={(e) => {
                      setAnio(e.target.value);
                      setMensaje("");
                    }}
                  >
                    <option value="">Selecciona el año del examen</option>

                    {anios.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#128F8B]">
                    ▾
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Años disponibles para seleccionar: 2015 al 2026.
                </p>
              </div>

            </div>

            {/* RESUMEN */}
            <div className="mt-10 rounded-2xl border border-[#D5EBE9] bg-[#F3FBFA]/85 p-6">

              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#128F8B]">
                    Vista previa
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#12345A]">
                    Resumen de tu selección
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDF5F1] text-2xl font-bold text-[#128F8B]">
                  ✓
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {resumen.map((item) => (
                  <div
                    key={item.numero}
                    className="rounded-xl border border-[#E0EEEE] bg-white/90 p-4 transition-all hover:border-[#12B8B0]"
                  >
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                      {item.numero} · {item.nombre}
                    </p>
                    <p className="mt-2 break-words text-sm font-bold text-[#12345A]">
                      {item.valor || "Pendiente"}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* MENSAJE */}
            {mensaje && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-semibold text-amber-800"
              >
                ⚠️ {mensaje}
              </div>
            )}

            {/* BOTÓN DE INICIO */}
            <div className="mt-9">
              <button
                type="button"
                onClick={iniciarSimulacro}
                disabled={!seleccionCompleta}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#12345A] px-6 py-5 text-sm font-extrabold uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#174B75] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 md:text-base"
              >
                <span>Iniciar simulacro</span>
                <span className="text-xl text-[#75E2DB] transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </button>
            </div>

            {/* PIE DEL PANEL */}
            <p className="mt-7 text-center text-xs leading-6 text-slate-500">
              AND · Actualización y Nivelación Docente
              <br />
              Preparación, conocimiento y superación profesional.
            </p>

          </div>
        </section>

        {/* PIE DE PÁGINA */}
        <footer className="mt-7 text-center text-xs font-semibold tracking-wider text-white drop-shadow-md">
          © 2026 AND · Plataforma de preparación docente
        </footer>

      </div>
    </main>
  );
}
