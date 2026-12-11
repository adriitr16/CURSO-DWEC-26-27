import { useActionState } from "react";

// React llama a esta función al enviar el formulario.
// Devolvemos un mensaje para mostrarlo en la interfaz.
function procesarTexto(_anterior: string, datos: FormData): string {
  const texto = datos.get("texto");

  // Todo lo que llega de un input es string | null | File.
  if (typeof texto === "string" && texto.trim().length > 0) {
    console.log("Texto enviado:", texto);
    return `Has escrito: “${texto.trim()}”`;
  }

  return "Escribe algo antes de enviar 🙂";
}

function FormBasico() {
  const [mensaje, enviar] = useActionState(procesarTexto, "");

  return (
    <article className="animate-fade-up rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-glow backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 sm:p-8">
      {/* Cabecera de tarjeta */}
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-lg shadow-glow">
          ✍️
        </span>
        <div>
          <h2 className="text-lg font-bold text-white">Formulario básico</h2>
          <p className="text-sm text-slate-400">Envía el texto a la consola</p>
        </div>
      </div>

      <form action={enviar} className="mt-6 flex flex-col gap-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Tu mensaje
          </span>
          <input
            type="text"
            name="texto"
            aria-label="texto"
            placeholder="Escribe aquí..."
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-all focus:border-brand-400 focus:ring-4 focus:ring-brand-500/25"
          />
        </label>

        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:from-brand-400 hover:to-brand-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/40 active:scale-[0.98]"
        >
          Enviar información a la consola
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>

        {/* Mensaje de resultado */}
        <p aria-live="polite" className="min-h-[1.25rem] text-sm text-emerald-300">
          {mensaje}
        </p>

        {/* Nota informativa */}
        <div className="rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-xs leading-relaxed text-slate-400">
          💡 Abre la consola del navegador para ver el valor enviado con{" "}
          <code className="font-mono text-accent-400">console.log</code>. El hook{" "}
          <code className="font-mono text-accent-400">useActionState</code>{" "}
          guarda el resultado de la función en estado.
        </div>

        {/* Pista de depuración */}
        <details className="group rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-xs text-slate-400">
          <summary className="cursor-pointer select-none font-semibold text-slate-300 transition-colors hover:text-white">
            ⚠️ Bug corregido en este ejemplo{" "}
            <span className="transition-transform group-open:rotate-90 inline-block">▸</span>
          </summary>

          <div className="mt-3 space-y-3 leading-relaxed">

            <p>El código original usaba:</p>

            <pre className="overflow-x-auto rounded-lg bg-red-950/40 p-3 font-mono text-[11px] text-red-300">{`if (texto?.toString.length <= 0) { ... }`}</pre>

            <p>El problema es doble:</p>

            <ul className="list-disc space-y-1 pl-4 marker:text-red-400">

              <li>

                <code className="font-mono text-red-300">toString.length</code>{" "}

                es una propiedad (la longitud del nombre del método), no una llamada. Nunca se evalúa el valor del input.

              </li>

              <li>La comparación correcta sería sobre el contenido, p. ej.{" "}

                <code className="font-mono text-emerald-300">{`texto.trim().length === 0`}</code>.

              </li>

            </ul>

            <p>Aquí validamos con un chequeo de tipo y longitud real.</p>

          </div>

        </details>

      </form>

    </article>

  );

}

export default FormBasico;
