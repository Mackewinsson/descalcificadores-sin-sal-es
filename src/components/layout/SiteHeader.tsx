"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nicheConfig } from "@/config/niche.config";

function getBrandInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function normalizePath(path: string): string {
  const trimmed = path.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function SiteHeader() {
  const initials = getBrandInitials(nicheConfig.brandName);
  const pathname = usePathname();
  const currentPath = normalizePath(pathname || "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs transition-all"
    >
      <div className="hidden sm:block bg-slate-900 text-slate-200 text-xs py-2">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 min-w-0">
          <p className="flex items-center gap-2 truncate min-w-0">
            <span className="font-medium text-white truncate">{nicheConfig.author.role}</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-slate-300 shrink-0">Cobertura Nacional en España</span>
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-slate-300">Estudio de dureza gratuito</span>
            <a
              href="#presupuesto"
              className="font-semibold text-cyan-300 hover:text-white underline underline-offset-2 transition-colors"
            >
              Solicitar asesoramiento →
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-3 min-w-0">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          aria-current={currentPath === "/" ? "page" : undefined}
          className="flex min-w-0 items-center gap-2.5 group"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0E7490] to-[#155E75] text-sm font-black text-white shadow-xs transition-transform group-hover:scale-105">
            {initials}
          </span>
          <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-slate-900">
            {nicheConfig.brandName}
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 min-w-0"
        >
          {nicheConfig.navLinks.map((item) => {
            const isActive = currentPath === normalizePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "text-sm font-semibold text-[var(--theme-accent)] underline underline-offset-4 decoration-2 whitespace-nowrap"
                    : "text-sm font-semibold text-slate-600 hover:text-[var(--theme-accent)] transition-colors whitespace-nowrap"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#presupuesto"
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#0E7490] px-4 py-2 text-xs font-bold text-white hover:bg-[#155E75] transition-colors shadow-xs whitespace-nowrap"
          >
            Pedir presupuesto
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 hover:border-[var(--theme-accent)]/60 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {menuOpen ? (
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
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            ) : (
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
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {nicheConfig.navLinks.map((item) => {
              const isActive = currentPath === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "flex min-h-[44px] items-center justify-between rounded-xl bg-cyan-50 px-3 py-2.5 text-sm font-semibold text-[var(--theme-accent)]"
                      : "flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:text-[var(--theme-accent)] transition-colors"
                  }
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-xs text-slate-400">
                    →
                  </span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 pt-3 border-t border-slate-200">
            <a
              href="#presupuesto"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#0E7490] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#155E75] transition-colors"
            >
              Pedir presupuesto gratis
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
