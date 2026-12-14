export default function Projects() {
  return (
    <section className="px-6 pt-32 pb-16 sm:px-12 md:px-20 lg:px-30">
      <h1 className="text-4xl font-bold sm:text-5xl">Projetos</h1>
      <article className="mt-8 max-w-xl border-t border-white/20 pt-5">
        <h2 className="text-2xl font-semibold">MauáSat</h2>
        <p className="mt-3 text-lg leading-relaxed text-neutral-300">
          Desenvolvi um decodificador ADS-B e um pipeline em nuvem para
          armazenar dados de voo. Usei regressão Ridge para prever posições de
          aeronaves e estimar áreas de busca e salvamento.
        </p>
      </article>
    </section>
  );
}
