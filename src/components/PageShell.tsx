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
  business,
  script,
}: {
  children: ReactNode;
  /** Opt in on the story pages; dense pages (pricing, legal) stay flat. */
  teardown?: boolean;
  business?: string;
  script?: Line[];
}) {
  return (
    <>
      <Background />
      {teardown && <TeardownMount business={business} script={script} />}
      <Navbar />
      {teardown && <ScrollRail />}
      <main className="relative z-10">{children}</main>
      <Footer />
    </>
  );
}
