import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const guidePages = nichePages.filter((p) => !p.slug.startsWith("zonas/"));
  const zonePages = nichePages.filter((p) => p.slug.startsWith("zonas/"));

  return (
    <>
      <footer className="mt-auto border-t border-slate-200 bg-slate-50 text-slate-600">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0E7490] text-xs font-black text-white">
                  DS
                </span>
                <p className="font-extrabold text-sm text-slate-900 truncate">
                  {nicheConfig.brandName}
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {nicheConfig.description}
              </p>
              <p className="mt-3 text-[11px] font-medium text-slate-500">
                Cobertura técnica: {nicheConfig.areaServed.join(" · ")}
              </p>
            </div>

            <div className="min-w-0">
              <p className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
                Comparativas y sistemas
              </p>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/"
                    className="text-slate-600 hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                  >
                    Inicio · Comparativa general
                  </Link>
                </li>
                {guidePages.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}/`}
                      className="text-slate-600 hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                    >
                      {p.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <p className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
                Dureza °fH por provincia
              </p>
              <ul className="space-y-2 text-xs">
                {zonePages.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}/`}
                      className="text-slate-600 hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                    >
                      {p.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <p className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
                Asesoramiento técnico
              </p>
              <p className="text-xs font-semibold text-slate-800">{nicheConfig.author.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {nicheConfig.author.role}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center gap-1.5">
                  <span className="text-[var(--theme-accent)] font-bold" aria-hidden="true">
                    ✓
                  </span>
                  <span>0% sal ni rechazo de agua</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="text-[var(--theme-accent)] font-bold" aria-hidden="true">
                    ✓
                  </span>
                  <span>Estudio de dureza °fH gratuito</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="text-[var(--theme-accent)] font-bold" aria-hidden="true">
                    ✓
                  </span>
                  <span>Instaladores verificados en España</span>
                </li>
              </ul>
              <a
                href="#presupuesto"
                className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#0E7490] px-4 py-2 text-xs font-bold text-white hover:bg-[#155E75] transition-colors shadow-xs"
              >
                Solicitar estudio gratis
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6 pb-24 md:pb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>© 2026 {nicheConfig.brandName}. Todos los derechos reservados.</p>
            <p>Comparativa técnica independiente · Ingeniería de agua doméstica en España</p>
          </div>
        </div>
      </footer>

      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 min-w-0">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-slate-900">Estudio de dureza gratis</p>
            <p className="truncate text-[11px] text-slate-600">0% sal · Respuesta en &lt;24 h</p>
          </div>
          <a
            href="#presupuesto"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#0E7490] px-4 py-2 text-xs font-bold text-white hover:bg-[#155E75] transition-colors whitespace-nowrap"
          >
            Pedir presupuesto
          </a>
        </div>
      </div>
    </>
  );
}
