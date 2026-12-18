"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type RutaPreparacion = {
  concurso: string;
  modalidad: string;
  nivel: string;
  especialidad: string;
  anio: string;
};

const rutaVacia: RutaPreparacion = {
  concurso: "",
  modalidad: "",
  nivel: "",
  especialidad: "",
  anio: "",
};

const modalidades = [
  "Educación Básica Regular (EBR)",
  "Educación Básica Alternativa (EBA)",
  "Educación Básica Especial (EBE)",
];

const nivelesPorModalidad: Record<string, string[]> = {
  "Educación Básica Regular (EBR)": [
    "Educación Inicial",
    "Educación Primaria",
    "Educación Secundaria",
  ],
  "Educación Básica Alternativa (EBA)": [
    "Educación Inicial",
    "Educación Primaria",
    "Educación Secundaria",
  ],
  "Educación Básica Especial (EBE)": [
    "Educación Inicial",
    "Educación Primaria",
    "Educación Secundaria",
  ],
};

function obtenerEspecialidades(modalidad: string, nivel: string) {
  if (!modalidad || !nivel) return [];

  return [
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
}

const anios = Array.from({ length: 12 }, (_, i) => String(2015 + i));

export default function PerfilPage() {
  const router = useRouter();

  const [nombres, setNombres] = useState("");
  const [correo, setCorreo] = useState("");
  const [ruta, setRuta] = useState<RutaPreparacion>(rutaVacia);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [cerrando, setCerrando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState<"exito" | "error">("exito");

  useEffect(() => {
    async function cargarPerfil() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/iniciar-sesion");
        return;
      }

      const usuario = data.user;

      setNombres(
        usuario.user_metadata?.full_name ||
        usuario.user_metadata?.nombres ||
        "Docente AND"
      );

      setCorreo(usuario.email || "");

      const rutaGuardada = usuario.user_metadata?.ruta_preparacion;

      if (rutaGuardada) {
        setRuta({ ...rutaVacia, ...rutaGuardada });
      }

      setCargando(false);
    }

    cargarPerfil();
  }, [router]);

  function actualizarRuta(campo: keyof RutaPreparacion, valor: string) {
    setRuta((anterior) => {
      const nuevaRuta = { ...anterior, [campo]: valor };

      if (campo === "modalidad") {
        nuevaRuta.nivel = "";
        nuevaRuta.especialidad = "";
      }

      if (campo === "nivel") {
        nuevaRuta.especialidad = "";
      }

      return nuevaRuta;
    });

    setMensaje("");
  }

  async function guardarPreparacion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !ruta.concurso ||
      !ruta.modalidad ||
      !ruta.nivel ||
      !ruta.especialidad ||
      !ruta.anio
    ) {
      setTipoMensaje("error");
      setMensaje("Completa todas las selecciones antes de guardar.");
      return;
    }

    setGuardando(true);
    setMensaje("");

    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      setGuardando(false);
      router.replace("/iniciar-sesion");
      return;
    }

    const { error } = await supabase.auth.updateUser({
      data: {
        ...data.user.user_metadata,
        ruta_preparacion: ruta,
      },
    });

    setGuardando(false);

    if (error) {
      setTipoMensaje("error");
      setMensaje("No se pudo guardar tu preparación. Inténtalo nuevamente.");
      return;
    }

    setTipoMensaje("exito");
    setMensaje(
      "¡Tu preparación se guardó correctamente! La próxima vez que ingreses, encontrarás tus selecciones."
    );
  }

  async function cerrarSesion() {
    setCerrando(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setMensaje("No se pudo cerrar la sesión. Inténtalo nuevamente.");
      setTipoMensaje("error");
      setCerrando(false);
      return;
    }

    router.replace("/iniciar-sesion");
  }

  if (cargando) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-blue-50">
        <p className="text-blue-900 font-semibold">
          Cargando tu perfil docente...
        </p>
      </main>
    );
  }

  const especialidades = obtenerEspecialidades(
    ruta.modalidad,
    ruta.nivel
  );

  const opcionesNivel = nivelesPorModalidad[ruta.modalidad] || [];

  const estiloSelect =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100 disabled:text-gray-400";

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-100 px-4 py-10">
      <div className="max-w-4xl mx-auto">

        <header className="bg-white rounded-2xl shadow-sm border border-blue-100 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo-and.webp"
              alt="Logo AND"
              className="h-16 w-auto object-contain"
            />
            <div>
              <h1 className="text-xl font-extrabold text-blue-950">AND</h1>
              <p className="text-xs text-gray-500">
                Actualización y Nivelación Docente
              </p>
            </div>
          </Link>

          <button
            onClick={cerrarSesion}
            disabled={cerrando}
            className="rounded-xl bg-red-50 text-red-700 hover:bg-red-100 px-5 py-2.5 font-semibold text-sm disabled:opacity-60"
          >
            {cerrando ? "Cerrando..." : "Cerrar sesión"}
          </button>
        </header>

        <section className="mt-8 bg-white rounded-3xl shadow-lg border border-blue-100 p-6 sm:p-9">
          <p className="text-sm font-bold text-blue-600 uppercase tracking-wider">
            Mi espacio personal
          </p>

          <h2 className="text-3xl font-extrabold text-blue-950 mt-2">
            Mi perfil docente
          </h2>

          <p className="text-gray-600 mt-2">
            Bienvenido a tu espacio de preparación profesional.
          </p>

          <div className="mt-8 rounded-2xl bg-blue-50 border border-blue-100 p-5">
            <h3 className="font-bold text-blue-950 text-lg">
              Datos personales
            </h3>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs text-gray-500 font-semibold">
                  NOMBRES Y APELLIDOS
                </p>
                <p className="text-gray-800 font-semibold mt-1">{nombres}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 font-semibold">
                  CORREO ELECTRÓNICO
                </p>
                <p className="text-gray-800 font-semibold mt-1 break-all">
                  {correo}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-9">
            <h3 className="text-xl font-bold text-blue-950">
              Configura tu preparación
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Selecciona tu ruta de preparación. Tus elecciones quedarán
              guardadas en tu cuenta.
            </p>

            <form onSubmit={guardarPreparacion} className="mt-6 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  1. Concurso docente
                </label>
                <select
                  className={estiloSelect}
                  value={ruta.concurso}
                  onChange={(e) => actualizarRuta("concurso", e.target.value)}
                  required
                >
                  <option value="">Selecciona tu concurso</option>
                  <option value="Nombramiento Docente">Nombramiento Docente</option>
                  <option value="Ascenso de Escala">Ascenso de Escala</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  2. Modalidad
                </label>
                <select
                  className={estiloSelect}
                  value={ruta.modalidad}
                  onChange={(e) => actualizarRuta("modalidad", e.target.value)}
                  disabled={!ruta.concurso}
                  required
                >
                  <option value="">Selecciona la modalidad</option>
                  {modalidades.map((modalidad) => (
                    <option key={modalidad} value={modalidad}>
                      {modalidad}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  3. Nivel
                </label>
                <select
                  className={estiloSelect}
                  value={ruta.nivel}
                  onChange={(e) => actualizarRuta("nivel", e.target.value)}
                  disabled={!ruta.modalidad}
                  required
                >
                  <option value="">Selecciona el nivel</option>
                  {opcionesNivel.map((nivel) => (
                    <option key={nivel} value={nivel}>{nivel}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  4. Especialidad
                </label>
                <select
                  className={estiloSelect}
                  value={ruta.especialidad}
                  onChange={(e) => actualizarRuta("especialidad", e.target.value)}
                  disabled={!ruta.nivel}
                  required
                >
                  <option value="">Selecciona tu especialidad</option>
                  {especialidades.map((especialidad) => (
                    <option key={especialidad} value={especialidad}>
                      {especialidad}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  5. Año del concurso
                </label>
                <select
                  className={estiloSelect}
                  value={ruta.anio}
                  onChange={(e) => actualizarRuta("anio", e.target.value)}
                  required
                >
                  <option value="">Selecciona el año</option>
                  {anios.map((anio) => (
                    <option key={anio} value={anio}>{anio}</option>
                  ))}
                </select>
              </div>

              <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
                <p className="text-sm font-bold text-blue-950">
                  Tu ruta de preparación
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  {ruta.concurso || "Concurso"}{" · "}
                  {ruta.modalidad || "Modalidad"}{" · "}
                  {ruta.nivel || "Nivel"}{" · "}
                  {ruta.especialidad || "Especialidad"}{" · "}
                  {ruta.anio || "Año"}
                </p>
              </div>

              {mensaje && (
                <p
                  role="status"
                  className={`rounded-xl p-4 text-sm ${
                    tipoMensaje === "error"
                      ? "bg-red-50 text-red-700"
                      : "bg-green-50 text-green-700"
                  }`}
                >
                  {mensaje}
                </p>
              )}

              <button
                type="submit"
                disabled={guardando}
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-4 shadow-lg shadow-blue-200 transition"
              >
                {guardando ? "Guardando tu preparación..." : "Guardar mi preparación"}
              </button>
            </form>
          </div>
        </section>

        <footer className="text-center text-sm text-gray-500 mt-7">
          AND – Actualización y Nivelación Docente
        </footer>
      </div>
    </main>
  );
}

