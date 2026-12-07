import type { Metadata } from "next";
import Link from "next/link";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

const blogCanonical = getCanonicalUrl("blog");
const blogTitle = "Blog Técnico de Descalcificadores sin Sal y Dureza del Agua (°fH)";
const blogDescription =
  "Artículos técnicos independientes sobre descalcificadores sin sal: pruebas de eficacia TAC, protección de calderas y aerotermia, mapa de dureza °fH en España y soluciones para pisos sin desagüe.";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: blogCanonical,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: nicheConfig.locale,
    url: blogCanonical,
    siteName: nicheConfig.brandName,
    title: blogTitle,
    description: blogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
  },
};

export default function BlogIndexPage() {
  const blogArticles = nichePages.filter((page) => page.slug.startsWith("blog/"));

  return (
    <main className="w-full min-w-0 bg-white">
      <header className="w-full bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Migas de pan" className="mb-4 text-xs text-slate-600">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="font-medium hover:text-[var(--theme-accent)] transition-colors">
                  Inicio
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="text-slate-400">
                  /
                </span>
                <span className="font-semibold text-slate-900">Blog</span>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl min-w-0">
              <p className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-cyan-800 mb-3">
                Blog Técnico · Ingeniería del Agua Doméstica
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Guías técnicas sobre descalcificadores sin sal, calderas y dureza del agua (°fH)
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Análisis independientes basados en ensayos DVGW, rangos reales de °fH por provincia y
                criterios de fontanería para elegir equipo sin gastar de más ni perder presión.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#presupuesto"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0E7490] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#155E75] transition-colors shadow-xs"
              >
                Pedir presupuesto gratis
              </a>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors shadow-2xs"
              >
                Ir a la comparativa
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section aria-label="Artículos técnicos del blog" className="w-full bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {blogArticles.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between min-w-0 hover:border-[#0E7490]/60 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    {article.keyMetricBadge ? (
                      <span className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-3 py-0.5 text-xs font-bold text-[#0E7490]">
                        {article.keyMetricBadge}
                      </span>
                    ) : null}
                    <time
                      dateTime={article.dateModified}
                      className="text-xs font-medium text-slate-500"
                    >
                      {article.dateModified}
                    </time>
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 leading-snug">
                    <Link
                      href={`/${article.slug}/`}
                      className="hover:text-[#0E7490] transition-colors"
                    >
                      {article.h1}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {article.directAnswer}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <Link
                    href={`/${article.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0E7490] hover:text-[#155E75] transition-colors"
                  >
                    <span>Leer análisis técnico</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <span className="text-xs font-medium text-slate-500">
                    {article.faqs.length} preguntas clave
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LeadCaptureCta />
    </main>
  );
}
