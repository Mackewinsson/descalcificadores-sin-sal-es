"use client";

import { useState } from "react";
import { nicheConfig } from "@/config/niche.config";

export const CALCULATOR_PREFILL_EVENT = "aeo:prefill-lead";

export interface CalculatorPrefillDetail {
  city: string;
  details: string;
}

export function InteractiveCalculator() {
  const { calculator, areaServed } = nicheConfig;
  const [bathrooms, setBathrooms] = useState<number>(calculator.defaultBathrooms);
  const [hardnessFh, setHardnessFh] = useState<number>(calculator.defaultHardnessFh);
  const [selectedId, setSelectedId] = useState<string>(calculator.options[0].id);
  const [city, setCity] = useState<string>(areaServed[2] ?? areaServed[0] ?? "Madrid");

  const activeProfile =
    calculator.bathroomProfiles.find((p) => p.id === bathrooms) ??
    calculator.bathroomProfiles[1] ??
    calculator.bathroomProfiles[0];

  const activeOption =
    calculator.options.find((opt) => opt.id === selectedId) ?? calculator.options[0];

  const hardnessMultiplier = hardnessFh > 35 ? 1.15 : 1.0;

  const minEquip = Math.round(
    activeOption.minEquipment * activeProfile.multiplier * hardnessMultiplier
  );
  const maxEquip = Math.round(
    activeOption.maxEquipment * activeProfile.multiplier * hardnessMultiplier
  );
  const minTotal = minEquip + activeOption.minInstall;
  const maxTotal = maxEquip + activeOption.maxInstall;

  const saltOption = calculator.options.find((opt) => opt.id === "sal");
  const isOverRecommended = hardnessFh > activeOption.maxRecommendedFh;

  const hardnessLabel =
    hardnessFh < 15
      ? "Agua blanda"
      : hardnessFh <= 25
        ? "Dureza media"
        : hardnessFh <= 38
          ? "Agua dura"
          : "Agua muy dura";

  function handlePrefill() {
    if (typeof window === "undefined") return;
    const detail: CalculatorPrefillDetail = {
      city,
      details: `${activeProfile.label}, ${hardnessFh} °fH, ${activeOption.shortLabel} (est. ${minTotal.toLocaleString("es-ES")}–${maxTotal.toLocaleString("es-ES")} €)`,
    };
    window.dispatchEvent(
      new CustomEvent<CalculatorPrefillDetail>(CALCULATOR_PREFILL_EVENT, { detail })
    );
  }

  return (
    <section
      id="calculadora"
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-900 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 min-w-0">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-1">
            Dimensionamiento técnico
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{calculator.title}</h2>
        </div>
        <span className="rounded-full bg-cyan-50 border border-cyan-200 px-3.5 py-1 text-xs font-semibold text-cyan-900 shrink-0">
          Caudal {activeProfile.flowRate} · {hardnessLabel}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0">
          <label
            htmlFor="calc-bathrooms"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Vivienda / Baños
          </label>
          <select
            id="calc-bathrooms"
            name="bathrooms"
            value={bathrooms}
            onChange={(e) => setBathrooms(Number(e.target.value))}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.bathroomProfiles.map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-slate-600">
            Caudal punta estimado: {activeProfile.flowRate}
          </p>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-hardness"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Dureza: <span className="text-[var(--theme-accent)] text-sm font-extrabold">{hardnessFh} °fH</span>
          </label>
          <div className="flex min-h-[44px] items-center">
            <input
              id="calc-hardness"
              name="hardnessFh"
              type="range"
              min={calculator.hardnessMinFh}
              max={calculator.hardnessMaxFh}
              step={1}
              value={hardnessFh}
              onChange={(e) => setHardnessFh(Number(e.target.value))}
              className="w-full accent-[#0E7490] cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-600 mt-1">
            <span>{calculator.hardnessMinFh} °fH (blanda)</span>
            <span>{calculator.hardnessMaxFh} °fH (extrema)</span>
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-option"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Tecnología
          </label>
          <select
            id="calc-option"
            name="technology"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-slate-600">{activeOption.notes}</p>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-city"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Provincia / Ciudad
          </label>
          <select
            id="calc-city"
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isOverRecommended ? (
        <div
          role="status"
          className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900"
        >
          Aviso técnico: con {hardnessFh} °fH superas el rango óptimo de {activeOption.shortLabel} (hasta{" "}
          {activeOption.maxRecommendedFh} °fH). Valora un sistema TAC de doble etapa o un descalcificador de resinas con sal.
        </div>
      ) : null}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-cyan-50/70 p-5 border border-cyan-200 min-w-0">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-700">
            Presupuesto total instalado en {city} ({activeProfile.label} · {hardnessFh} °fH)
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-accent)]">
            {minTotal.toLocaleString("es-ES")} € – {maxTotal.toLocaleString("es-ES")} €
          </p>
          <p className="text-xs font-medium text-slate-700">
            Equipo: {minEquip.toLocaleString("es-ES")}–{maxEquip.toLocaleString("es-ES")} € · Instalación fontanero:{" "}
            {activeOption.minInstall}–{activeOption.maxInstall} €
          </p>
          <p className="text-xs text-slate-600">
            Mantenimiento: {activeOption.annualMaintenance} · Rechazo de agua: {activeOption.waterWasteLitersYear}
            {saltOption && activeOption.id !== "sal"
              ? ` (vs ${saltOption.waterWasteLitersYear} en equipo con sal)`
              : ""}
          </p>
        </div>
        <a
          href="#presupuesto"
          onClick={handlePrefill}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0E7490] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#155E75] transition-colors shadow-xs shrink-0"
        >
          Pedir precio en {city}
        </a>
      </div>
    </section>
  );
}
