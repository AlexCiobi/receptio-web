import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";
import IndustrySceneMount from "@/components/hero/IndustrySceneMount";
import { INDUSTRIES, industryBySlug } from "@/content/industries";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) return {};
  return { title: industry.title, description: industry.meta };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) notFound();

  const { accent } = industry;

  return (
    <PageShell>
      <IndustrySceneMount accent={accent} props={industry.props} />

      {/* ---------------------------------------------------------- hero */}
      <section className="relative flex min-h-[88vh] min-h-[88dvh] items-center pt-28">
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12">
          <div className="max-w-[54%] min-w-[320px] max-lg:max-w-full">
            <p className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[rgba(27,20,64,0.55)] px-3.5 py-1.5 text-[13px] text-[var(--text-dim)] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
              {industry.eyebrow}
            </p>

            <h1 className="font-[family-name:var(--font-bricolage)] text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
              <span className="hero-in block" style={{ animationDelay: "120ms" }}>
                {industry.headline[0]}
              </span>
              <span
                className="hero-in block"
                style={{ animationDelay: "210ms", color: accent }}
              >
                {industry.headline[1]}
              </span>
            </h1>

            <p
              className="hero-in mt-7 max-w-[48ch] text-[16.5px] leading-relaxed text-[var(--text-dim)]"
              style={{ animationDelay: "380ms" }}
            >
              {industry.lede}
            </p>

            <div
              className="hero-in mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "480ms" }}
            >
              <Link
                href="/demo"
                className="rounded-full bg-[var(--brand)] px-7 py-3.5 text-[15px] font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                Solicită un demo
              </Link>
              <Link
                href="/proces"
                className="rounded-full border border-[var(--border)] bg-[rgba(27,20,64,0.4)] px-7 py-3.5 text-[15px] text-[var(--text-dim)] backdrop-blur-sm transition-colors hover:border-[var(--border-hover)] hover:text-white"
              >
                Vezi cum funcționează
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ problems */}
      <section className="py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <RevealOnScroll>
            <h2 className="mb-12 max-w-[22ch] font-[family-name:var(--font-bricolage)] text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]">
              Ce se întâmplă azi, când sună telefonul
            </h2>
          </RevealOnScroll>

          <div className="grid gap-5 md:grid-cols-3">
            {industry.problems.map((p) => (
              <RevealOnScroll key={p.title}>
                <div
                  className="h-full rounded-2xl border p-7"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <span
                    className="mb-5 block h-px w-8"
                    style={{ background: accent, opacity: 0.65 }}
                  />
                  <h3 className="font-[family-name:var(--font-bricolage)] text-[18px] font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--text-dim)]">
                    {p.body}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- handles */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div
            className="rounded-2xl border p-8 md:p-12"
            style={{ borderColor: "var(--border)", background: "var(--surface)" }}
          >
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div>
                <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.02em]">
                  Ce preia recepționerul
                </h2>
                <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-[var(--text-dim)]">
                  Configurat pe datele tale: program, servicii, echipă, reguli.
                  Nu inventează nimic în afara lor.
                </p>
              </div>

              <ul className="space-y-3.5">
                {industry.handles.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[15.5px]">
                    <span
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: accent }}
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <p
              className="mt-10 border-t pt-6 text-[14px] leading-relaxed text-[var(--text-dim)]"
              style={{ borderColor: "var(--border)" }}
            >
              {industry.note}
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- cta */}
      <section className="pb-28">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <RevealOnScroll>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center md:p-10"
              style={{
                borderColor: `${accent}44`,
                background: `linear-gradient(120deg, ${accent}14, transparent 60%)`,
              }}
            >
              <div>
                <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold tracking-[-0.02em]">
                  Vrei să vezi cum sună pentru {industry.name.toLowerCase()}?
                </h2>
                <p className="mt-2 text-[15px] text-[var(--text-dim)]">
                  Îți configurăm un demo pe datele afacerii tale.
                </p>
              </div>
              <Link
                href="/demo"
                className="shrink-0 rounded-full bg-[var(--brand)] px-7 py-3.5 text-[15px] font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                Solicită un demo
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
