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
      className="my-8 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 text-[var(--theme-text)] shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <h2 className="text-xl font-bold text-[var(--theme-text)]">{calculator.title}</h2>
        <span className="rounded-full bg-[var(--theme-badge)]/15 px-3 py-1 text-xs font-semibold text-[var(--theme-badge)] ring-1 ring-[var(--theme-badge)]/30">
          Caudal {activeProfile.flowRate} · {hardnessLabel}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="calc-bathrooms"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Vivienda / Baños
          </label>
          <select
            id="calc-bathrooms"
            value={bathrooms}
            onChange={(e) => setBathrooms(Number(e.target.value))}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.bathroomProfiles.map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-[var(--theme-muted)]">
            Caudal punta estimado: {activeProfile.flowRate}
          </p>
        </div>

        <div>
          <label
            htmlFor="calc-hardness"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Dureza: <span className="text-[var(--theme-text)] text-sm">{hardnessFh} °fH</span>
          </label>
          <input
            id="calc-hardness"
            type="range"
            min={calculator.hardnessMinFh}
            max={calculator.hardnessMaxFh}
            step={1}
            value={hardnessFh}
            onChange={(e) => setHardnessFh(Number(e.target.value))}
            className="w-full accent-[var(--theme-accent)] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-[var(--theme-muted)] mt-1">
            <span>{calculator.hardnessMinFh} °fH (blanda)</span>
            <span>{calculator.hardnessMaxFh} °fH (extrema)</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="calc-option"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Tecnología
          </label>
          <select
            id="calc-option"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-[var(--theme-muted)]">{activeOption.notes}</p>
        </div>

        <div>
          <label
            htmlFor="calc-city"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Provincia / Ciudad
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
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
        <div className="mt-4 rounded-lg border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
          Aviso técnico: con {hardnessFh} °fH superas el rango óptimo de {activeOption.shortLabel} (hasta{" "}
          {activeOption.maxRecommendedFh} °fH). Valora un sistema TAC de doble etapa o un descalcificador de resinas con sal.
        </div>
      ) : null}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-[var(--theme-surface-elevated)] p-4 border border-[var(--theme-border)]">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-[var(--theme-muted)]">
            Presupuesto total instalado en {city} ({activeProfile.label} · {hardnessFh} °fH)
          </p>
          <p className="text-2xl font-extrabold text-[var(--theme-accent)]">
            {minTotal.toLocaleString("es-ES")} € – {maxTotal.toLocaleString("es-ES")} €
          </p>
          <p className="text-xs text-[var(--theme-text)]/85">
            Equipo: {minEquip.toLocaleString("es-ES")}–{maxEquip.toLocaleString("es-ES")} € · Instalación fontanero:{" "}
            {activeOption.minInstall}–{activeOption.maxInstall} €
          </p>
          <p className="text-[11px] text-[var(--theme-muted)]">
            Mantenimiento: {activeOption.annualMaintenance} · Rechazo de agua: {activeOption.waterWasteLitersYear}
            {saltOption && activeOption.id !== "sal"
              ? ` (vs ${saltOption.waterWasteLitersYear} en equipo con sal)`
              : ""}
          </p>
        </div>
        <a
          href="#presupuesto"
          onClick={handlePrefill}
          className="inline-flex items-center justify-center rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0"
        >
          Pedir precio en {city}
        </a>
      </div>
    </section>
  );
}
