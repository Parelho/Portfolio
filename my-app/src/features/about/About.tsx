import { Link } from "react-router";
import photo from "../../assets/foto.jpeg";

export default function About() {
  return (
    <section aria-labelledby="about-title" className="px-6 pt-32 pb-16 sm:px-12 md:px-20 lg:px-30">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-30 items-center">
        <div>
          <h2 id="about-title" className="text-4xl font-bold sm:text-5xl">Sobre</h2>
          <p className="mt-7 text-xl leading-relaxed sm:text-2xl">
            Sou Vinícius Parelho, desenvolvedor de software e bacharel em Ciência da
            Computação pelo Instituto Mauá de Tecnologia. Trabalho com sistemas
            embarcados, ciência de dados e visão computacional.
          </p>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
            <p>
              Liderei a equipe SpaceM no CubeDesign 2026, na Argentina, com o
              protótipo de nanossatélite MauáSat. No projeto e no meu TCC, trabalhei no
              processamento de mensagens ADS-B para acompanhar aeronaves, prever
              posições e estimar possíveis regiões de busca e salvamento.
            </p>
            <p>
              Durante meu estágio no Centro de Pesquisas da Mauá, desenvolvi
              protótipos de visão computacional para monitoramento ambiental.
              Preparei dados, treinei modelos e analisei detecções de queimadas,
              indícios de garimpo e áreas potencialmente desmatadas.
            </p>
            <p>
              Também trabalhei com software embarcado no setor automotivo e
              coordenei ensaios em campo para validar um software de monitoramento
              de comportamentos. Essa experiência envolveu tanto a implementação
              quanto a avaliação do software em condições reais de uso.
            </p>
          </div>
          <Link
            to="/projetos"
            className="mt-8 inline-flex rounded-full border border-sky-200/35 px-5 py-2.5 font-medium text-sky-100 transition-colors hover:bg-sky-100/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
          >
            Ver projetos
          </Link>
        </div>
        <div className="flex justify-center">
          <img
            src={photo}
            alt="Foto apresentação"
            className="w-full max-w-lg rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
