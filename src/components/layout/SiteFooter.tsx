import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  return (
    <>
      <footer className="mt-auto border-t border-[var(--theme-border)] bg-[var(--theme-surface)] pt-10 pb-20 md:pb-0 text-xs text-[var(--theme-muted)]">
        <div className="mx-auto max-w-5xl px-4 pb-10 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="font-bold text-sm text-[var(--theme-text)]">{nicheConfig.brandName}</p>
            <p className="mt-1.5 leading-relaxed">{nicheConfig.description}</p>
            <p className="mt-2.5 text-[var(--theme-muted)]">
              Zonas cubiertas: {nicheConfig.areaServed.join(" · ")}
            </p>
          </div>
          <div>
            <p className="font-bold text-sm text-[var(--theme-text)] mb-2.5">Guías y comparativas</p>
            <ul className="space-y-1.5">
              {nichePages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[var(--theme-border)] bg-[var(--theme-bg)]/95 backdrop-blur-xl px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.45)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[var(--theme-text)]">
              Estudio de dureza gratis
            </p>
            <p className="truncate text-[11px] text-[var(--theme-muted)]">
              0% sal · Respuesta en &lt;24 h
            </p>
          </div>
          <a
            href="#presupuesto"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap"
          >
            Pedir presupuesto
          </a>
        </div>
      </div>
    </>
  );
}
