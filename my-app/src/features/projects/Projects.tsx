import cubeDesignPhoto from "../../assets/cubedesign.jpeg";
import wildfirePhoto from "../../assets/wildfire.png";

type Project = {
  title: string;
  description: React.ReactNode;
  image?: string;
  imageAlt?: string;
};

type ProjectGroup = {
  id: string;
  title: string;
  projects: Project[];
};

const projectGroups: ProjectGroup[] = [
  {
    id: "aeroespacial",
    title: "Aeroespacial",
    projects: [
      {
        title: "MauáSat",
        description: (
          <>
            Liderei a equipe SpaceM no CubeDesign 2026, competição internacional
            de nanossatélites realizada na Argentina,{" "}
            <strong className="font-bold text-white">
              na qual conquistamos o primeiro lugar.
            </strong>{" "}
            Desenvolvi a cadeia de processamento das mensagens ADS-B recebidas
            pelo nanossatélite e retransmitidas via LoRa. Implementei um
            decodificador em Python, o armazenamento em nuvem e a visualização
            das trajetórias em um mapa interativo. Envolvi meu TCC com o projeto e desenvolvi um regressor Ridge
            para prever posições de aeronaves e estimei regiões de busca e
            salvamento a partir da última posição conhecida e do alcance em planeio.
          </>
        ),
        image: cubeDesignPhoto,
        imageAlt: "Equipe SpaceM no CubeDesign 2026",
      },
      {
        title: "Detecção de queimadas",
        description:
          "Desenvolvi e testei modelos YOLO para localizar fogo e fumaça em imagens, com foco no monitoramento ambiental da Amazônia. Usei o conjunto D-Fire nos experimentos e implementei rotinas de treinamento e inferência, além de ferramentas para visualizar as detecções e gerar relatórios ilustrados.",
        image: wildfirePhoto,
        imageAlt: "Incêncios detectados pelo YOLO",
      },
      {
        title: "Detecção de garimpo ilegal",
        description:
          "Treinei modelos YOLO para localizar indícios visuais de garimpo na Amazônia. Testei diferentes configurações e utilizei imagens Sentinel-2 em parte dos experimentos. Os resultados indicam regiões de interesse para análise, com a localização das detecções e a confiança atribuída pelo modelo.",
      },
      {
        title: "Monitoramento do desmatamento",
        description:
          "Preparei imagens geoespaciais em GeoTIFF e estruturei o treinamento, em TensorFlow, de um modelo para reconhecer a cobertura florestal. O mapeamento da vegetação serve de referência para apontar áreas potencialmente desmatadas que merecem análise.",
      },
    ],
  },
  {
    id: "automotivo",
    title: "Automotivo",
    projects: [
      {
        title: "Sistema embarcado para monitoramento de pneus",
        description:
          "Atuei no desenvolvimento de software para um sistema embarcado de monitoramento inteligente de pneus. O projeto tinha como objetivo acompanhar a condição dos pneus durante a operação do veículo.",
      },
      {
        title: "EcoDisplay",
        description:
          "Desenvolvi um painel veicular em Qt para Raspberry Pi, com indicadores atualizados a partir das mensagens recebidas pela rede CAN. Trabalhei na integração com SocketCAN e na inicialização em tela cheia para uso como painel dedicado.",
      },
    ],
  },
  {
    id: "ciencia-de-dados",
    title: "Ciência de dados",
    projects: [
      {
        title: "Validação em campo de software de monitoramento",
        description:
          "Coordenei ensaios em campo para validar um software de monitoramento de comportamentos. Acompanhei a execução dos testes, comparei as respostas do software com o comportamento esperado nos cenários avaliados e documentei os resultados.",
      },
    ],
  },
];

export default function Projects() {
  return (
    <section
      aria-labelledby="projects-title"
      className="px-6 pt-32 pb-16 sm:px-12 md:px-20 lg:px-30"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-title"
          className="text-4xl font-bold sm:text-5xl text-center"
        >
          Projetos
        </h2>

        <div className="mt-10 space-y-12">
          {projectGroups.map(({ id, title, projects }) => (
            <section key={id} aria-labelledby={id}>
              <h3
                id={id}
                className="text-2xl font-semibold text-sky-100 sm:text-3xl"
              >
                {title}
              </h3>

              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                {projects.map(
                  ({ title, description, image, imageAlt }) => (
                    <article
                      key={title}
                      className={`rounded-2xl border border-white/12 bg-white/4 p-5 sm:p-6 lg:only:col-span-2 ${image
                        ? "lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                        : ""
                        }`}
                    >
                      <div>
                        <h4 className="text-xl font-semibold">
                          {title}
                        </h4>

                        <p className="mt-3 max-w-3xl leading-relaxed text-neutral-300">
                          {description}
                        </p>
                      </div>

                      {image && (
                        <div className="flex justify-center">
                          <img
                            src={image}
                            alt={imageAlt ?? title}
                            className="w-full rounded-xl object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </article>
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
