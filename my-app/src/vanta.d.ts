declare module "vanta/dist/vanta.birds.min" {
  interface VantaEffect {
    destroy(): void;
    resize(): void;
    setOptions(options: Record<string, unknown>): void;
  }

  type VantaFactory = (options: {
    el: HTMLElement;
    THREE: typeof import("three");
    [key: string]: unknown;
  }) => VantaEffect;

  const BIRDS: VantaFactory | {
    default: VantaFactory;
  };

  export default BIRDS;
}