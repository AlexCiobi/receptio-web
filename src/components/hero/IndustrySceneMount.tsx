"use client";

import dynamic from "next/dynamic";

// Client boundary for the WebGL layer; `ssr: false` is only legal here.
const IndustryScene = dynamic(() => import("./IndustryScene"), { ssr: false });

export default function IndustrySceneMount(props: {
  accent: string;
  props: readonly [string, string, string];
}) {
  return <IndustryScene {...props} />;
}
