import FormBasico from "./components/FormBasico";
import Login from "./components/Login";

const App = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Fondo decorativo */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,99,246,0.25),transparent_55%)]" />
        <div className="absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />
      </div>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-5 py-14 sm:px-8 lg:py-24">
        {/* Cabecera */}
        <header className="animate-fade-up text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-brand-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
            React 19 · Formularios modernos
          </span>

          <h1 className="mt-6 text-balance bg-gradient-to-br from-white via-slate-200 to-brand-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
            Ejemplo de uso de formularios en React 19
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-slate-400 sm:text-lg">
            Dos tarjetas interactivas: un formulario básico que envía datos a la
            consola y un login con{" "}
            <code className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-sm text-accent-400">
              useActionState
            </code>
            . Prueba el login con{" "}
            <span className="font-semibold text-slate-200">root</span> /{" "}
            <span className="font-semibold text-slate-200">1234</span>.
          </p>

          {/* Separador */}
          <div className="mx-auto mt-8 h-[3px] w-full max-w-xs rounded-full bg-gradient-to-r from-transparent via-brand-500 to-transparent" />
        </header>

        {/* Tarjetas */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] md:items-start">
          <FormBasico />
          <Login />
        </section>

        {/* Pie */}
        <footer className="mt-auto pt-6 text-center text-xs text-slate-500">
          Hecho con React 19 + Vite + Tailwind CSS v4 ·{" "}
          <span className="text-slate-400">Curso DWEC 26/27</span>
        </footer>
      </main>
    </div>
  );
};

export default App;
