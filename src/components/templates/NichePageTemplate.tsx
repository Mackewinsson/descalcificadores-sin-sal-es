import Link from "next/link";
import { ComparisonTable } from "@/components/aeo/ComparisonTable";
import { DirectAnswerBox } from "@/components/aeo/DirectAnswerBox";
import { FaqSection } from "@/components/aeo/FaqSection";
import { HowToSteps } from "@/components/aeo/HowToSteps";
import { InteractiveCalculator } from "@/components/aeo/InteractiveCalculator";
import { JsonLd } from "@/components/aeo/JsonLd";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { getPageBySlug } from "@/data/pages";
import type { NichePageData } from "@/types/seo";

interface NichePageTemplateProps {
  page: NichePageData;
}

function SectionIcon({ index }: { index: number }) {
  const iconType = index % 4;
  if (iconType === 0) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    );
  }
  if (iconType === 1) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (iconType === 2) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4l2.5 2.5" />
    </svg>
  );
}

function CheckBadgeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4 shrink-0 text-[var(--theme-accent)]"
    >
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function NichePageTemplate({ page }: NichePageTemplateProps) {
  const isHome = page.slug === "";
  const relatedPages = (page.relatedSlugs ?? [])
    .map((slug) => getPageBySlug(slug))
    .filter((p): p is NichePageData => Boolean(p));

  const kpiStats = [
    { value: "0 L / año", label: "Rechazo de agua en sistemas TAC" },
    { value: "15 – 45 °fH", label: "Rango óptimo cristalización TAC" },
    { value: "600 – 1.500 €", label: "Coste equipo sin sal en España" },
    { value: "9 Provincias", label: "Red de fontaneros certificados" },
  ];

  const hasCalcOrTable = Boolean(page.showCalculator || page.comparisonTable);
  const hasProcessOrFaq = Boolean(page.howTo || page.faqs.length > 0);

  return (
    <>
      <JsonLd page={page} />
      <main className="w-full min-w-0 bg-white">
        {isHome ? (
          <>
            <section
              aria-label="Presentación principal"
              className="w-full bg-gradient-to-b from-cyan-50/50 via-white to-white border-b border-slate-200"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 min-w-0">
                  {page.kicker ? (
                    <p className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-800">
                      {page.kicker}
                    </p>
                  ) : null}

                  <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                    {page.h1}
                  </h1>

                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
                    {nicheConfig.tagline}.
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-500">
                    Por <span className="font-semibold text-slate-800">{nicheConfig.author.name}</span>{" "}
                    · {nicheConfig.author.role}
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href="#presupuesto"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0E7490] px-6 py-3 text-sm font-bold text-white hover:bg-[#155E75] transition-colors shadow-sm"
                    >
                      Pedir presupuesto gratis
                    </a>
                    <a
                      href={page.showCalculator ? "#calculadora" : "#comparativa"}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors shadow-2xs"
                    >
                      Calcular coste por °fH
                    </a>
                  </div>

                  <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                    <li className="inline-flex items-center gap-1.5">
                      <CheckBadgeIcon />
                      <span>0% Sal ni rechazo de agua</span>
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <CheckBadgeIcon />
                      <span>Sin consumo eléctrico</span>
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <CheckBadgeIcon />
                      <span>Mantiene minerales saludables</span>
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-5 min-w-0 relative">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/hero.jpg"
                      alt="Ingeniería de tratamiento de agua y descalcificación sin sal en vivienda"
                      width={1344}
                      height={768}
                      fetchPriority="high"
                      className="w-full h-auto object-cover aspect-[4/3]"
                    />
                  </div>
                  <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 sm:right-4 bg-white/95 backdrop-blur border border-slate-200 rounded-xl p-3.5 shadow-lg">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 border border-cyan-200 text-[var(--theme-accent)]"
                        aria-hidden="true"
                      >
                        <CheckBadgeIcon />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900 truncate">
                          {page.keyMetricBadge || "Tecnología TAC Certificada · 0 L Rechazo"}
                        </p>
                        <p className="text-[11px] font-medium text-slate-600 truncate">
                          Eficacia probada hasta 45 °fH · Sin desagüe ni sacos de sal
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="Indicadores clave" className="w-full bg-white border-b border-slate-200 py-6">
              <dl className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiStats.map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <dt className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 font-mono">
                      {stat.value}
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-slate-600">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </>
        ) : (
          <header className="w-full bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <nav aria-label="Migas de pan" className="mb-4 text-xs text-slate-600">
                <ol className="flex flex-wrap items-center gap-1.5">
                  {page.breadcrumbs.map((crumb, index) => (
                    <li key={crumb.href} className="flex items-center gap-1.5">
                      {index > 0 ? (
                        <span aria-hidden="true" className="text-slate-400">
                          /
                        </span>
                      ) : null}
                      <Link
                        href={crumb.href}
                        className="font-medium hover:text-[var(--theme-accent)] transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="max-w-3xl min-w-0">
                  {page.kicker ? (
                    <p className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-cyan-800 mb-3">
                      {page.kicker}
                    </p>
                  ) : null}
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    {page.h1}
                  </h1>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600">
                    Por <span className="font-semibold text-slate-800">{nicheConfig.author.name}</span>{" "}
                    · {nicheConfig.author.role}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="#presupuesto"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0E7490] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#155E75] transition-colors shadow-xs"
                  >
                    Pedir presupuesto gratis
                  </a>
                </div>
              </div>
            </div>
          </header>
        )}

        <section aria-label="Resumen ejecutivo y análisis técnico" className="w-full bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <DirectAnswerBox
              directAnswer={page.directAnswer}
              keyMetricBadge={page.keyMetricBadge}
              dateModified={page.dateModified}
            />

            {page.sections && page.sections.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {page.sections.map((sec, index) => (
                  <article
                    key={sec.heading}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col min-w-0"
                  >
                    <div className="flex items-start gap-3.5 mb-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 border border-cyan-200 text-[var(--theme-accent)]">
                        <SectionIcon index={index} />
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug pt-0.5">
                        {sec.heading}
                      </h2>
                    </div>

                    <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                      {sec.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    {sec.bullets && sec.bullets.length > 0 ? (
                      <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span className="mt-0.5">
                              <CheckBadgeIcon />
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {hasCalcOrTable ? (
          <section
            aria-label="Calculadora y tabla comparativa"
            className="w-full bg-slate-50 border-y border-slate-200 py-12"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
              {page.showCalculator ? <InteractiveCalculator /> : null}
              {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}
            </div>
          </section>
        ) : null}

        {hasProcessOrFaq ? (
          <section aria-label="Proceso de instalación y preguntas frecuentes" className="w-full bg-white py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
              {page.howTo ? (
                <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
              ) : null}
              {page.faqs.length > 0 ? <FaqSection faqs={page.faqs} /> : null}
            </div>
          </section>
        ) : null}

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section
            aria-label="Lecturas relacionadas"
            className="w-full bg-white border-t border-slate-200 py-10"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                Guías y comparativas relacionadas
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPages.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/${rel.slug}/`}
                      className="flex h-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-semibold text-slate-900 hover:border-[var(--theme-accent)] hover:bg-cyan-50/40 transition-colors"
                    >
                      <span>{rel.h1}</span>
                      <span aria-hidden="true" className="text-[var(--theme-accent)] shrink-0">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
