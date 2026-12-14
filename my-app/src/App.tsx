import { lazy, Suspense, useLayoutEffect } from "react";
import { matchPath, Navigate, Route, Routes, useLocation, useNavigationType } from "react-router";
import "./App.css";
import GooeyNav from "./components/GooeyNav/GooeyNav";
import About from "./features/about/About";
import Projects from "./features/projects/Projects";
import { portfolioBackground } from "./theme";

const Home = lazy(() => import("./features/home/Home"));
const Skills = lazy(() => import("./features/skills/Skills"))

const pages = [
  { href: "/", label: "Início", Component: Home },
  { href: "/sobre", label: "Sobre", Component: About },
  { href: "/projetos", label: "Projetos", Component: Projects },
  { href: "/skills", label: "Skills", Component: Skills },
];

function App() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const activeIndex = pages.findIndex(({ href }) => matchPath(href, pathname));

  useLayoutEffect(() => {
    if (navigationType === "PUSH") window.scrollTo(0, 0);
  }, [navigationType, pathname]);

  return (
    <div
      className="relative isolate min-h-dvh overflow-x-clip text-white"
      style={{ backgroundColor: portfolioBackground }}
    >
      <header className="absolute inset-x-0 top-0 z-20 flex justify-center px-4 pt-5 sm:pt-8">
        <GooeyNav
          items={pages}
          activeIndex={activeIndex}
          className="max-sm:[--gn-x:12px]!"
          color="#e5f7ff"
          colors={["#e5f7ff", "#87dbff", "#53b8ef"]}
        />
      </header>
      <main>
        <Suspense fallback={null}>
          <Routes>
            {pages.map(({ href, Component }) => (
              <Route key={href} path={href} element={<Component />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
