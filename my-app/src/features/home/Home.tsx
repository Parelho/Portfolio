import { useEffect, useRef } from "react";
import * as THREE from "three";
import BirdsModule from "vanta/dist/vanta.birds.min";

import { LinkButton } from "../../components/LinkButton";
import linkedinLogo from "../../assets/linkedinLogo.svg";
import githubLogo from "../../assets/logoGitHub.svg";
import { portfolioBackground } from "../../theme";

const BIRDS =
  typeof BirdsModule === "function"
    ? BirdsModule
    : BirdsModule.default;

function Home() {
  const vantaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!vantaRef.current) return;

    // Respect the visitor's accessibility preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    try {
      const vantaEffect = BIRDS({
        el: vantaRef.current,
        THREE: THREE,

        // Controls
        mouseControls: true,
        touchControls: true,
        gyroControls: false,

        // Dimensions
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,

        // Colors
        backgroundColor: Number.parseInt(portfolioBackground.slice(1), 16),
        backgroundAlpha: 1,
        color1: 0x3b5d89,
        color2: 0x00d1ff,
        colorMode: "lerp",

        // Bird configuration
        birdSize: 1,
        wingSpan: 30,
        speedLimit: 5,
        separation: 20,
        alignment: 20,
        cohesion: 20,
        quantity: 5,
      });

      return () => {
        vantaEffect.destroy();
      };
    } catch (error) {
      console.warn("Could not initialize Vanta background:", error);
    }
  }, []);

  return (
    <div className="relative isolate min-h-dvh w-full overflow-hidden">

      {/* Animated background */}
      <div
        ref={vantaRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 overflow-hidden"
      />

      {/* Foreground */}
      <div className="relative z-10 flex min-h-dvh flex-col justify-center px-6 py-24 sm:px-12 md:px-20 lg:px-30">

        <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
          Vinícius Parelho
        </h1>

        <p className="mt-2 text-lg sm:text-xl md:text-2xl">
          DESENVOLVEDOR DE SOFTWARE
        </p>

        <div className="mt-10 flex flex-row items-center gap-4">
          <div className="rounded-lg bg-transparent">
            <LinkButton
              href="https://www.linkedin.com/in/vinicius-parelho/"
              logo={linkedinLogo}
              logoAltText="LinkedIn"
            />
          </div>

          <div className="rounded-lg bg-transparent">
            <LinkButton
              href="https://github.com/Parelho"
              logo={githubLogo}
              logoAltText="GitHub"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;
