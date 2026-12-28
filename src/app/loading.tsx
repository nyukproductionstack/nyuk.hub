export default function Loading() {
  return (
    <section
      aria-busy="true"
      aria-live="polite"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10"
    >
      <span className="sr-only">Cargando contenido de nyuk.hub</span>
      <div className="h-4 w-48 animate-pulse bg-on-red/20 motion-reduce:animate-none" />
      <div className="mt-8 h-16 max-w-2xl animate-pulse bg-on-red/20 motion-reduce:animate-none" />
      <div className="mt-4 h-16 max-w-xl animate-pulse bg-on-red/15 motion-reduce:animate-none" />
      <div className="mt-10 h-64 w-full animate-pulse bg-paper/15 motion-reduce:animate-none" />
    </section>
  );
}
