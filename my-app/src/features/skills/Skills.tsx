import type { IconType } from "react-icons";
import {
  FaBrain, FaChartLine, FaCode, FaCss3Alt, FaDatabase, FaDiagramProject,
  FaFileExcel, FaFileWord, FaFlask, FaJava, FaServer, FaTerminal,
} from "react-icons/fa6";
import {
  SiC, SiCplusplus, SiFlutter, SiGit, SiGithub, SiGo, SiHtml5, SiJavascript,
  SiLinux, SiMysql, SiNextdotjs, SiNodedotjs, SiPython, SiPytorch, SiR,
  SiRaspberrypi, SiReact, SiTensorflow, SiUnity,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

const skills: ReadonlyArray<readonly [name: string, Icon: IconType, color: string]> = [
  ["Python (Programming Language)", SiPython, "#78b8ef"],
  ["React.js", SiReact, "#61dafb"],
  ["Git", SiGit, "#ff755f"],
  ["C (Programming Language)", SiC, "#a8b9ff"],
  ["Microsoft Word (avançado)", FaFileWord, "#7aa9ff"],
  ["JavaScript", SiJavascript, "#f7df1e"],
  ["Node.js", SiNodedotjs, "#72c86d"],
  ["SQL", FaDatabase, "#8bbcff"],
  ["C++", SiCplusplus, "#6cb6ff"],
  ["Go (Linguagem de programação)", SiGo, "#58d7ee"],
  ["Linux", SiLinux, "#ffce43"],
  ["Software Development", FaCode, "#93c5fd"],
  ["Next.js", SiNextdotjs, "#f5f5f5"],
  ["Machine Learning", FaBrain, "#c4a4ff"],
  ["Análise de dados", FaChartLine, "#65d7ae"],
  ["Data Science", FaFlask, "#c4a4ff"],
  ["TensorFlow", SiTensorflow, "#ffae5a"],
  ["PyTorch", SiPytorch, "#ff8056"],
  ["MySQL", SiMysql, "#79c5ed"],
  ["Java", FaJava, "#f6a167"],
  ["C#", TbBrandCSharp, "#bb9af7"],
  ["NoSQL", FaServer, "#7ed9b2"],
  ["GitHub", SiGithub, "#f5f5f5"],
  ["HTML5", SiHtml5, "#ff8056"],
  ["Cascading Style Sheets (CSS)", FaCss3Alt, "#70b9ff"],
  ["Raspberry Pi", SiRaspberrypi, "#f27fa5"],
  ["Flutter", SiFlutter, "#69ddff"],
  ["R (Programming Language)", SiR, "#78b8ef"],
  ["Unity", SiUnity, "#f5f5f5"],
  ["Gestão de projetos", FaDiagramProject, "#f0bb6d"],
  ["Programming", FaTerminal, "#93c5fd"],
  ["Microsoft Excel", FaFileExcel, "#6ddda0"],
];

export default function Skills() {
  return (
    <section aria-labelledby="skills-title" className="px-6 pt-32 pb-16 sm:px-12 md:px-20 lg:px-30">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-title" className="text-center text-4xl font-bold sm:text-5xl">
          Skills
        </h2>

        <ul className="mt-8 grid list-none auto-rows-fr grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map(([name, Icon, color]) => (
            <li
              key={name}
              className="flex min-h-28 min-w-0 flex-col items-center justify-center gap-3 rounded-2xl border border-white/12 bg-white/4 px-2 py-4 text-center sm:px-3"
            >
              <Icon aria-hidden="true" className="size-8 shrink-0" color={color} />
              <span className="text-sm leading-snug font-medium text-neutral-100">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
