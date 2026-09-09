import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Background from "./Background";
import TeardownMount from "./hero/TeardownMount";
import VerticalSceneMount from "./hero/VerticalSceneMount";
import type { SceneKey } from "./hero/verticalScenes";
import type { Line } from "./hero/screenTexture";

export default function PageShell({
  children,
  teardown = false,
  business,
  script,
  object = "headset",
  scene,
}: {
  children: ReactNode;
  /** Opt in on the story pages; dense pages (pricing, legal) stay flat. */
  teardown?: boolean;
  business?: string;
  script?: Line[];
  /** Which device the teardown uses. Headset is the site default. */
  object?: "phone" | "headset";
  /** Ambient objects for a niche page, in place of the teardown. */
  scene?: SceneKey;
}) {
  return (
    <>
      <Background />
      {teardown && <TeardownMount business={business} script={script} object={object} />}
      {scene && <VerticalSceneMount scene={scene} />}
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
    </>
  );
}
