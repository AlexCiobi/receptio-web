"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import ExplodedPhone from "./ExplodedPhone";
import type { Line } from "./screenTexture";

/** Dolly back as the phone opens, so the layers never overrun the camera. */
function Dolly({ progress, reduced }: { progress: number; reduced: boolean }) {
  const target = useRef(9);

  useFrame(({ camera }) => {
    const t = reduced ? 0.45 : progress;
    const open = THREE.MathUtils.clamp((t - 0.18) / 0.44, 0, 1);
    const close = THREE.MathUtils.clamp((t - 0.78) / 0.19, 0, 1);
    const spread = open * (1 - close);

    target.current = 9.2 + spread * 5.4;
    camera.position.z += (target.current - camera.position.z) * 0.08;
    camera.position.x += (spread * 1.1 - camera.position.x) * 0.08;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function PhoneScene({
  progress,
  reduced,
  business,
  script,
}: {
  progress: number;
  reduced: boolean;
  business?: string;
  script?: Line[];
}) {
  return (
    <Canvas
      // Cap DPR: the scene is large on screen, and 3x on a Retina panel buys
      // nothing visible while costing a lot of fill rate.
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9.2], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <Dolly progress={progress} reduced={reduced} />

      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 7, 9]} intensity={1.8} color="#d6c9ff" />
      <directionalLight position={[-7, -3, 5]} intensity={0.7} color="#22d3ee" />
      {/* Behind the board, so it lights the interior rather than blowing out
          the front glass as it travels toward the camera. */}
      <pointLight position={[0, 0.4, -2.2]} intensity={9} color="#FFFFFF" distance={9} />

      <ExplodedPhone
        progress={progress}
        reduced={reduced}
        business={business}
        script={script}
      />
    </Canvas>
  );
}
