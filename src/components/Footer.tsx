export function Footer() {
  return (
    <footer className="border-t-2 border-zinc-800 bg-[#07080C]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="font-display text-lg font-extrabold text-[#F4EFE4] text-center sm:text-left">
            Mantenimiento 302
          </p>
          <p className="mt-1 text-justify text-xs text-zinc-400">
            Aviso temporal de redirección HTTP 302 · El acceso habitual se restablecerá al concluir las actualizaciones
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-zinc-300 shrink-0">
          <a
            href="#estado"
            className="hover:text-[#FCEE0A] transition-colors whitespace-nowrap"
          >
            Estado
          </a>
          <a
            href="#laminas"
            className="hover:text-[#FCEE0A] transition-colors whitespace-nowrap"
          >
            Detalles
          </a>
        </div>
      </div>
    </footer>
  );
}
