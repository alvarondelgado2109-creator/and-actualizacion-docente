
"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function IniciarSesionPage() {
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState(false);

  async function iniciarSesion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCargando(true);
    setMensaje("");
    setError(false);

    const { error } = await supabase.auth.signInWithPassword({
      email: correo.trim(),
      password,
    });

    setCargando(false);

    if (error) {
      setError(true);
      setMensaje("No se pudo iniciar sesión. Verifica tu correo y contraseña. Si acabas de registrarte, confirma primero tu correo electrónico.");
      return;
    }

    window.location.href = "/";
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
            ¡Bienvenido nuevamente!
          </h1>

          <p className="mt-2 text-gray-600">
            Ingresa a tu cuenta y continúa tu preparación docente.
          </p>
        </div>

        <section className="bg-white rounded-3xl shadow-xl border border-blue-100 p-7 sm:p-9">

          <h2 className="text-xl font-bold text-gray-800">
            Iniciar sesión
          </h2>

          <p className="text-sm text-gray-500 mt-1 mb-7">
            Ingresa tus credenciales para acceder a AND.
          </p>

          <form className="space-y-5" onSubmit={iniciarSesion}>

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

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Contraseña
              </label>

              <input
                type={mostrarPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa tu contraseña"
                required
                autoComplete="current-password"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                className="text-sm text-blue-700 hover:underline mt-2"
              >
                {mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              </button>
            </div>

            <div className="text-right">
              <Link
                href="/recuperar-contrasena"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            {mensaje && (
              <p
                role="alert"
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
              {cargando ? "Ingresando..." : "Ingresar a mi cuenta"}
            </button>

          </form>

          <div className="text-center mt-7 text-sm text-gray-600">
            ¿Todavía no tienes una cuenta?{" "}
            <Link
              href="/registro"
              className="font-bold text-blue-700 hover:underline"
            >
              Regístrate aquí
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
