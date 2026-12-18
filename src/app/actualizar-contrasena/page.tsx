
"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ActualizarContrasenaPage() {
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState(false);
  const [actualizada, setActualizada] = useState(false);

  async function actualizarContrasena(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setMensaje("");
    setError(false);

    if (password.length < 8) {
      setError(true);
      setMensaje("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (password !== confirmarPassword) {
      setError(true);
      setMensaje("Las contraseñas no coinciden.");
      return;
    }

    setCargando(true);

    const { error: errorSupabase } = await supabase.auth.updateUser({
      password,
    });

    setCargando(false);

    if (errorSupabase) {
      setError(true);
      setMensaje(
        "No se pudo actualizar la contraseña. Es posible que el enlace haya vencido. Solicita uno nuevo."
      );
      return;
    }

    setActualizada(true);
    setMensaje("Tu contraseña se actualizó correctamente.");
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
            Nueva contraseña
          </h1>

          <p className="mt-2 text-gray-600">
            Recupera el acceso a tu preparación profesional docente.
          </p>
        </div>

        <section className="bg-white rounded-3xl shadow-xl border border-blue-100 p-7 sm:p-9">
          {actualizada ? (
            <div className="text-center">
              <h2 className="text-xl font-bold text-green-700">
                ¡Contraseña actualizada!
              </h2>

              <p className="text-sm text-gray-600 mt-3 mb-7">
                Ya puedes ingresar a tu cuenta AND con tu nueva contraseña.
              </p>

              <Link
                href="/iniciar-sesion"
                className="block w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 transition"
              >
                Ir a iniciar sesión
              </Link>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-800">
                Establece tu nueva contraseña
              </h2>

              <p className="text-sm text-gray-500 mt-2 mb-7">
                Escribe una contraseña nueva y confírmala para guardar los cambios.
              </p>

              <form onSubmit={actualizarContrasena} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nueva contraseña
                  </label>

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 8 caracteres"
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
                    value={confirmarPassword}
                    onChange={(e) => setConfirmarPassword(e.target.value)}
                    placeholder="Repite tu nueva contraseña"
                    required
                    minLength={8}
                    autoComplete="new-password"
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
                  {cargando ? "Guardando..." : "Guardar nueva contraseña"}
                </button>
              </form>
            </>
          )}

          <div className="text-center mt-7 text-sm">
            <Link
              href="/iniciar-sesion"
              className="font-bold text-blue-700 hover:underline"
            >
              ← Volver a iniciar sesión
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
