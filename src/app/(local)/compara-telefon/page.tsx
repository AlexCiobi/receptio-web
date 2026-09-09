import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import HeroStage from "@/components/hero/HeroStage";
import ChannelFlow from "@/components/flow/ChannelFlow";

export const metadata: Metadata = {
  title: "Comparație — telefon",
  robots: { index: false, follow: false },
};

/**
 * Local-only comparison build.
 *
 * The site now tears down a headset; this keeps the earlier phone version
 * reachable so the two can still be judged side by side.
 *
 * Guarded so it never ships: a production build 404s this route.
 */
export default function ComparaTelefonPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <PageShell teardown object="phone">
      <HeroStage />
      <ChannelFlow />
    </PageShell>
  );
}
