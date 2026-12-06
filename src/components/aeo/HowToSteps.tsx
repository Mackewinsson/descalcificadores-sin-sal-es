import type { HowToStep } from "@/types/seo";

interface HowToStepsProps {
  title: string;
  steps: HowToStep[];
}

export function HowToSteps({ title, steps }: HowToStepsProps) {
  return (
    <section aria-labelledby="howto-heading" className="min-w-0">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-1">
          Metodología de ingeniería e instalación
        </p>
        <h2 id="howto-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
          {title}
        </h2>
      </div>
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.name}
            className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-2xs"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0E7490] text-xs font-extrabold text-white shadow-2xs">
                {index + 1}
              </span>
              {step.duration ? (
                <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 font-mono">
                  {step.duration.replace("PT", "").toLowerCase()}
                </span>
              ) : null}
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">{step.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
