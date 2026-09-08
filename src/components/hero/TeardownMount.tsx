"use client";

import dynamic from "next/dynamic";
import type { Line } from "./screenTexture";

// Client boundary for the WebGL layer: `ssr: false` is only legal here, and
// keeping three.js out of the initial bundle lets the headline paint first.
const TeardownStage = dynamic(() => import("./TeardownStage"), { ssr: false });

export default function TeardownMount(props: {
  business?: string;
  script?: Line[];
  object?: "phone" | "headset";
}) {
  return <TeardownStage {...props} />;
}
