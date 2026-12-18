
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export default function RegistroPage() {
  const [nombres, setNombres] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState<"error" | "exito">("error");

  async function registrarUsuario(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMensaje("");

    if (contrasena !== confirmarContrasena) {
      setTipoMensaje("error");
      setMensaje("Las contraseñas no coinciden.");
      return;
    }

    if (contrasena.length < 8) {
      setTipoMensaje("error");
      setMensaje("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (!aceptaTerminos) {
      setTipoMensaje("error");
      setMensaje("Debes aceptar los términos y condiciones.");
      return;
    }

    setCargando(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: correo.trim(),
        password: contrasena,
        options: {
          data: {
            full_name: nombres.trim(),
          },
          emailRedirectTo: `${window.location.origin}/iniciar-sesion`,
        },
      });

      if (error) {
        throw error;
      }

      if (data.user) {
        setTipoMensaje("exito");
        setMensaje(
          "¡Registro realizado! Revisa tu correo electrónico y confirma tu cuenta antes de iniciar sesión."
        );

        setNombres("");
        setCorreo("");
        setContrasena("");
        setConfirmarContrasena("");
        setAceptaTerminos(false);
      }
    } catch (error: unknown) {
      setTipoMensaje("error");

      if (error instanceof Error) {
        setMensaje(error.message);
      } else {
        setMensaje("No se pudo completar el registro. Inténtalo nuevamente.");
      }
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-7">
          <Link href="/" className="inline-flex items-center gap-3">
            <img
              src="/logo-and.webp"
              alt="Logo AND"
              className="h-20 w-auto object-contain"
            />
          </Link>

          <h1 className="mt-4 text-3xl font-extrabold text-blue-950">
            Crea tu cuenta
          </h1>

          <p className="mt-2 text-gray-600">
            Únete a AND y fortalece tu desarrollo profesional docente.
          </p>
        </div>

        <section className="bg-white rounded-3xl shadow-xl border border-blue-100 p-6 sm:p-9">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-gray-800">
              Registro de estudiante
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Completa tus datos para crear tu cuenta.
            </p>
          </div>

          <form onSubmit={registrarUsuario} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nombres y apellidos
              </label>

              <input
                type="text"
                value={nombres}
                onChange={(e) => setNombres(e.target.value)}
                placeholder="Escribe tus nombres y apellidos"
                required
                autoComplete="name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Correo electrónico
              </label>

              <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="ejemplo@correo.com"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contraseña
                </label>

                <input
                  type="password"
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
                  placeholder="Crea una contraseña"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirmar contraseña
                </label>

                <input
                  type="password"
                  value={confirmarContrasena}
                  onChange={(e) => setConfirmarContrasena(e.target.value)}
                  placeholder="Repite tu contraseña"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <label className="flex items-start gap-3 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={aceptaTerminos}
                onChange={(e) => setAceptaTerminos(e.target.checked)}
                className="mt-1 h-4 w-4 accent-blue-600"
              />

              <span>
                Acepto los términos y condiciones y la política de privacidad
                de la plataforma AND.
              </span>
            </label>

            {mensaje && (
              <div
                role="status"
                className={`rounded-xl p-4 text-sm ${
                  tipoMensaje === "exito"
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {mensaje}
              </div>
            )}

            <button
              type="submit"
              disabled={!aceptaTerminos || cargando}
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3.5 shadow-lg shadow-blue-200 transition"
            >
              {cargando ? "Creando cuenta..." : "Crear mi cuenta"}
            </button>
          </form>

          <div className="text-center mt-7 text-sm text-gray-600">
            ¿Ya tienes una cuenta?{" "}
            <Link
              href="/iniciar-sesion"
              className="font-bold text-blue-700 hover:underline"
            >
              Iniciar sesión
            </Link>
          </div>
        </section>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-blue-700 hover:underline font-medium"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
