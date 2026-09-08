import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import HeroStage from "@/components/hero/HeroStage";
import ChannelFlow from "@/components/flow/ChannelFlow";

export const metadata: Metadata = {
  title: "Comparație — cască",
  robots: { index: false, follow: false },
};

/**
 * Local-only comparison build.
 *
 * Identical to the homepage hero, but the object that comes apart on scroll is
 * a call-centre headset instead of a phone. Only the first screen matters here:
 * it exists so the two teardowns can be judged side by side.
 *
 * Guarded so it never ships: a production build 404s this route.
 */
export default function ComparaCascaPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <PageShell teardown object="headset">
      <HeroStage />
      <ChannelFlow />
    </PageShell>
  );
}
