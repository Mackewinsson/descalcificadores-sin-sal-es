import type { FaqItem } from "@/types/seo";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-1">
          Dudas técnicas frecuentes
        </p>
        <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
          Preguntas frecuentes
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Respuestas claras basadas en ensayos reales de dureza en °fH, normativa de fontanería e
          instalación doméstica en España.
        </p>
        <a
          href="#presupuesto"
          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-colors"
        >
          Consultar con un especialista →
        </a>
      </div>

      <div className="lg:col-span-8 min-w-0 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
        {faqs.map((faq) => (
          <article key={faq.question} className="p-5 sm:p-6">
            <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
