/// <reference types="vite/client" />
/// <reference types="@react-three/fiber" />

declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      directionalLight: any;
      pointLight: any;
      mesh: any;
      icosahedronGeometry: any;
      meshStandardMaterial: any;
      meshDistortMaterial: any;
      torusKnot: any;
      canvasTexture: any;
      sprite: any;
      spriteMaterial: any;
      group: any;
      line: any;
      lineBasicMaterial: any;
    }
  }
}

import { ThreeElements } from "@react-three/fiber";

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements extends ThreeElements {}
    }
  }
}
