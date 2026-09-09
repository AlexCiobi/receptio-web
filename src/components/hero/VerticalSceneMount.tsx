"use client";

import dynamic from "next/dynamic";
import type { SceneKey } from "./verticalScenes";

// Client boundary for the WebGL layer; `ssr: false` is only legal here.
const VerticalScene = dynamic(() => import("./VerticalScene"), { ssr: false });

export default function VerticalSceneMount({ scene }: { scene: SceneKey }) {
  return <VerticalScene scene={scene} />;
}
