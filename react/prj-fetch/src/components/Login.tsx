import { useActionState } from "react";

// React llama a esta función cuando se envía el formulario.
// El prefijo _ indica que el parámetro no se usa.
function comprobarLogin(_mensajeAnterior: string, datos: FormData): string {
  const usuario = datos.get("usuario");
  const clave = datos.get("clave");

  // Credenciales de prueba
  if (usuario === "root" && clave === "1234") {
    return "Bienvenid@, root.";
  }

  return "Usuario o contraseña incorrectos";
}

function Login() {
  // useActionState(funcion_a_ejecutar, valor_inicial)
  // - mensaje: contiene el texto devuelto por la función.
  // - enviar:  la función conectada al formulario.
  const [mensaje, enviar] = useActionState(comprobarLogin, "");

  const esError = mensaje !== "" && !mensaje.startsWith("Bienvenid@");

  return (
    <article className="animate-fade-up rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-glow backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 sm:p-8">
      {/* Cabecera de tarjeta */}
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-accent-400 to-accent-500 text-lg shadow-[0_10px_40px_-10px_rgba(245,158,11,0.5)]">
          🔐
        </span>
        <div>
          <h2 className="text-lg font-bold text-white">Iniciar sesión</h2>
          <p className="text-sm text-slate-400">Login con useActionState</p>
        </div>

        {/* Chip de credenciales */}
        <span className="ml-auto hidden rounded-full border border-white/10 bg-slate-950/50 px-3 py-1 font-mono text-[11px] text-slate-400 sm:inline-block">
          root · 1234
        </span>

      </div>

      <form action={enviar} className="mt-6 flex flex-col gap-4">

        {/* Usuario */}

        <label className="block">

          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">

            Usuario

          </span>

          <input type="text" name="usuario" required autoComplete="username" placeholder="root" className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-all focus:border-brand-400 focus:ring-4 focus:ring-brand-500/25" />

        </label>

        {/* Contraseña */}

        <label className="block">

          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">

            Contraseña

          </span>

          <input type="password" name="clave" required autoComplete="current-password" placeholder="••••" className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-all focus:border-brand-400 focus:ring-4 focus:ring-brand-500/25" />

        </label>

        {/* Botón */}

        <button type="submit" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:from-brand-400 hover:to-brand-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/40 active:scale-[0.98]" >

          Entrar{" "}

          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>

        </button>

        {/* Mensaje de resultado */}

        <p aria-live="polite" role={esError ? "alert" : "status"} className={`min-h-[1.25rem] rounded-lg px-3 py-2 text-sm transition-colors ${esError ? "bg-red-500/15 text-red-300 ring-inset ring-red-500/30" : "bg-emerald-500/15 text-emerald-300 ring-inset ring-emerald-500/3"} ${mensaje === "" ? "opacity-[.7]" : ""}`}> {mensaje || "Introduce tus credenciales para continuar."} </p>

      </form>

    </article>

  );

}

export default Login;
