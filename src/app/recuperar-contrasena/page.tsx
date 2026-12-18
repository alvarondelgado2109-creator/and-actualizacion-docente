
"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RecuperarContrasenaPage() {
  const [correo, setCorreo] = useState("");
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState(false);

  async function enviarSolicitud(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCargando(true);
    setMensaje("");
    setError(false);

    const { error: errorSupabase } =
      await supabase.auth.resetPasswordForEmail(correo.trim(), {
        redirectTo: `${window.location.origin}/actualizar-contrasena`,
      });

    setCargando(false);

    if (errorSupabase) {
      setError(true);
      setMensaje(
        "No se pudo enviar el correo. Verifica la dirección e inténtalo nuevamente."
      );
      return;
    }

    setMensaje(
      "Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña. Revisa también tu carpeta de spam."
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center">
            <img
              src="/logo-and.webp"
              alt="Logo AND"
              className="h-20 w-auto object-contain"
            />
          </Link>

          <h1 className="mt-4 text-3xl font-extrabold text-blue-950">
            Recupera tu cuenta
          </h1>

          <p className="mt-2 text-gray-600">
            Recupera el acceso a tu preparación profesional docente.
          </p>
        </div>

        <section className="bg-white rounded-3xl shadow-xl border border-blue-100 p-7 sm:p-9">
          <h2 className="text-xl font-bold text-gray-800">
            ¿Olvidaste tu contraseña?
          </h2>

          <p className="text-sm text-gray-500 mt-2 mb-7">
            Ingresa el correo electrónico con el que te registraste en AND.
            Te enviaremos un enlace para crear una contraseña nueva.
          </p>

          <form onSubmit={enviarSolicitud} className="space-y-5">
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

            {mensaje && (
              <p
                role="status"
                className={`text-sm rounded-xl p-3 ${
                  error
                    ? "bg-red-50 text-red-700"
                    : "bg-green-50 text-green-700"
                }`}
              >
                {mensaje}
              </p>
            )}

            <button
              type="submit"
              disabled={cargando}
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3.5 shadow-lg shadow-blue-200 transition"
            >
              {cargando ? "Enviando..." : "Enviar enlace de recuperación"}
            </button>
          </form>

          <div className="text-center mt-7 text-sm">
            <Link
              href="/iniciar-sesion"
              className="font-bold text-blue-700 hover:underline"
            >
              ← Volver a iniciar sesión
            </Link>
          </div>
        </section>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-blue-700 hover:underline font-medium"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
