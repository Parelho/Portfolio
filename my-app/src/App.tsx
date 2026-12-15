import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { matchPath, Navigate, useLocation } from "react-router";
import "./App.css";
import Footer from "./components/Footer";
import GooeyNav from "./components/GooeyNav/GooeyNav";
import About from "./features/about/About";
import Contact from "./features/contact/Contact";
import Projects from "./features/projects/Projects";
import Skills from "./features/skills/Skills";
import { portfolioBackground } from "./theme";

const Home = lazy(() => import("./features/home/Home"));

const pages = [
  { id: "inicio", href: "/", label: "Início", Component: Home },
  { id: "sobre", href: "/sobre", label: "Sobre", Component: About },
  { id: "projetos", href: "/projetos", label: "Projetos", Component: Projects },
  { id: "skills", href: "/skills", label: "Skills", Component: Skills },
  { id: "contato", href: "/contato", label: "Contato", Component: Contact },
];

function App() {
  const { key, pathname } = useLocation();
  const requestedIndex = pages.findIndex(({ href }) => matchPath(href, pathname));
  const [activeIndex, setActiveIndex] = useState(Math.max(0, requestedIndex));
  const mainRef = useRef<HTMLElement>(null);
  const previousLocationKey = useRef<string | null>(null);

  useLayoutEffect(() => {
    if (requestedIndex < 0 || previousLocationKey.current === key) return;

    const initial = previousLocationKey.current === null;
    previousLocationKey.current = key;
    if (initial && requestedIndex === 0) return;

    const target = document.getElementById(pages[requestedIndex].id);
    if (!target) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!initial) target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: initial || reduceMotion ? "instant" : "smooth" });
  }, [key, requestedIndex]);

  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const sections = Array.from(main.querySelectorAll<HTMLElement>(".portfolio-section"));
    let frame: number | undefined;
    let currentIndex = -1;

    const updateSections = () => {
      frame = undefined;
      const activeLine = window.innerHeight * 0.35;
      const revealLine = window.innerHeight * 0.7;
      let nextIndex = 0;

      const bounds = sections.map((section) => section.getBoundingClientRect());
      bounds.forEach(({ top, bottom }, index) => {
        if (top <= activeLine) nextIndex = index;
        const section = sections[index];
        if (top <= revealLine && bottom > 0 && !section.hasAttribute("data-revealed")) {
          section.setAttribute("data-revealed", "");
        }
      });

      if (currentIndex !== nextIndex) {
        currentIndex = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const scheduleUpdate = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(updateSections);
    };

    updateSections();
    main.setAttribute("data-scroll-reveal", "");
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(main);

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      main.removeAttribute("data-scroll-reveal");
    };
  }, []);

  return (
    <div
      className="relative isolate flex min-h-dvh flex-col overflow-x-clip text-white"
      style={{ backgroundColor: portfolioBackground }}
    >
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex justify-center px-4 pt-5 sm:pt-8">
        <GooeyNav
          items={pages}
          activeIndex={activeIndex}
          className="pointer-events-auto max-sm:[--gn-font:12px]! max-sm:[--gn-x:7px]!"
          color="#e5f7ff"
          colors={["#e5f7ff", "#87dbff", "#53b8ef"]}
        />
      </header>
      <main ref={mainRef} className="flex-1">
        {pages.map(({ id, Component }) => (
          <div key={id} id={id} tabIndex={-1} className="portfolio-section">
            <div className="portfolio-section__content">
              <Suspense fallback={null}>
                <Component />
              </Suspense>
            </div>
          </div>
        ))}
      </main>
      <Footer />
      {requestedIndex < 0 && <Navigate to="/" replace />}
    </div>
  );
}

export default App;
