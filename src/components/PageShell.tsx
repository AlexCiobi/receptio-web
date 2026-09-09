import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Background from "./Background";
import ScrollRail from "./ScrollRail";
import TeardownMount from "./hero/TeardownMount";
import type { Line } from "./hero/screenTexture";

export default function PageShell({
  children,
  teardown = false,
  rail = false,
  business,
  script,
  object = "headset",
}: {
  children: ReactNode;
  /** Opt in on the story pages; dense pages (pricing, legal) stay flat. */
  teardown?: boolean;
  /** The part-name rail on the right. Off on the homepage by request. */
  rail?: boolean;
  business?: string;
  script?: Line[];
  /** Which device the teardown uses. Headset is the site default. */
  object?: "phone" | "headset";
}) {
  return (
    <>
      <Background />
      {teardown && <TeardownMount business={business} script={script} object={object} />}
      <Navbar />
      {teardown && rail && <ScrollRail />}
      <main className="relative z-10">{children}</main>
      <Footer />
    </>
  );
}
