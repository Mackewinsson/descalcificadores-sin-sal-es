"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CALCULATOR_PREFILL_EVENT,
  type CalculatorPrefillDetail,
} from "@/components/aeo/InteractiveCalculator";
import { nicheConfig } from "@/config/niche.config";

export function LeadCaptureCta() {
  const { monetization, areaServed } = nicheConfig;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(areaServed[2] ?? areaServed[0] ?? "Madrid");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    function onPrefill(event: Event) {
      const customEvent = event as CustomEvent<CalculatorPrefillDetail>;
      if (!customEvent.detail) return;
      if (customEvent.detail.city) setCity(customEvent.detail.city);
      if (customEvent.detail.details) setDetails(customEvent.detail.details);
      setStatus("idle");
    }

    window.addEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    if (monetization.webhookUrl) {
      try {
        const res = await fetch(monetization.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            city,
            details,
            sourceUrl: typeof window !== "undefined" ? window.location.href : "",
            timestamp: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Webhook error");
        setStatus("sent");
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    // Fallback cero-backend: abre WhatsApp con los datos estructurados del lead
    const text = encodeURIComponent(
      `Hola, solicito presupuesto de descalcificador en ${city}.\nNombre: ${name}\nTeléfono: ${phone}\nDetalles: ${details}`
    );
    window.open(`https://wa.me/${monetization.whatsappNumber}?text=${text}`, "_blank", "noopener");
    setStatus("sent");
  }

  return (
    <section
      id="presupuesto"
      aria-labelledby="presupuesto-heading"
      className="bg-slate-50 border-t border-slate-200 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 min-w-0">
          <span className="inline-flex items-center rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-800">
            Estudio técnico gratuito
          </span>
          <h2 id="presupuesto-heading" className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {monetization.ctaTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            {monetization.ctaSubtitle}
          </p>

          <ul className="mt-6 space-y-3 text-sm font-medium text-slate-700">
            <li className="flex items-start gap-2.5">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5 shrink-0 text-[var(--theme-accent)] mt-0.5"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Dimensionamiento exacto de caudal y grados franceses (°fH)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5 shrink-0 text-[var(--theme-accent)] mt-0.5"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Comparativa imparcial TAC sin sal vs intercambio iónico</span>
            </li>
            <li className="flex items-start gap-2.5">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5 shrink-0 text-[var(--theme-accent)] mt-0.5"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Sin spam · Instalación certificada con bypass en tu provincia</span>
            </li>
          </ul>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Cobertura nacional en España
            </p>
            <ul className="flex flex-wrap gap-2">
              {areaServed.map((area) => (
                <li
                  key={area}
                  className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg">
          {status === "sent" ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl bg-cyan-50 border border-cyan-200 p-5 text-sm text-cyan-950 font-medium flex flex-wrap items-center justify-between gap-3"
            >
              <span>
                Solicitud recibida. Un técnico instalador en {city} se pondrá en contacto contigo.
              </span>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-xs font-bold text-[var(--theme-accent)] underline underline-offset-2 hover:text-[var(--theme-accent-hover)] cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2" aria-labelledby="presupuesto-heading">
              <div className="min-w-0">
                <label
                  htmlFor="lead-name"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Nombre <span aria-hidden="true" className="text-[var(--theme-accent)]">*</span>
                </label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Laura"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-phone"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Teléfono / WhatsApp <span aria-hidden="true" className="text-[var(--theme-accent)]">*</span>
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="600 000 000"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-city"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Provincia / Ciudad
                </label>
                <select
                  id="lead-city"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none"
                >
                  {areaServed.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-details"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Vivienda, nº de baños y tecnología <span aria-hidden="true" className="text-[var(--theme-accent)]">*</span>
                </label>
                <input
                  id="lead-details"
                  name="details"
                  type="text"
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ej. 2 baños, 36 °fH, sistema TAC sin sal"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                <p className="text-xs text-slate-500">
                  Sin spam · Comparativa independiente · Presupuesto gratuito
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="min-h-[44px] w-full sm:w-auto rounded-xl bg-[#0E7490] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#155E75] transition-colors shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {status === "sending" ? "Enviando..." : monetization.ctaButtonText}
                </button>
              </div>

              {status === "error" ? (
                <p role="alert" className="sm:col-span-2 text-xs font-medium text-red-700">
                  Error al enviar. Inténtalo de nuevo o contáctanos por WhatsApp.
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
