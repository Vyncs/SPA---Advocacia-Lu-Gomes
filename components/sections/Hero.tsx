import { whatsappUrl } from "@/lib/constants";

export function Hero() {
  return (
    <section id="escritorio" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10 pt-12 md:pt-20 pb-16 md:pb-24">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 items-start">
              <span className="inline-flex items-start gap-2 rounded-2xl border border-neutral-200 bg-[var(--neutral-50)] px-3 py-1.5 text-[11px] font-medium text-p700 max-w-full">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-500)]" />
                <span className="whitespace-normal">Especialistas exclusivamente em Direito do Trabalho</span>
              </span>
              <span
                className="inline-flex items-start gap-2 rounded-2xl px-3 py-1.5 text-[11px] font-semibold max-w-full"
                style={{ background: "var(--accent-500)", color: "#fff" }}
              >
                <svg className="mt-0.5 h-3 w-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="whitespace-normal">Honorários só em caso de êxito</span>
              </span>
            </div>

            <h1 className="serif mt-6 text-[30px] sm:text-[44px] md:text-[60px] lg:text-[72px] leading-[1.1] lg:leading-[1.0] font-semibold tracking-[-0.02em] text-neutral-900 break-words">
              Seus direitos trabalhistas,{" "}
              <em className="not-italic font-medium text-p700 underline-deco">resolvidos</em>.
            </h1>

            <p className="mt-7 max-w-[480px] text-[16px] leading-7 text-neutral-500">
              Análise gratuita do seu caso em até 24 horas. Atendimento online e presencial,
              do primeiro contato à recepção da indenização.
            </p>

            <div className="mt-9 flex items-center gap-3 flex-wrap">
              <a
                href={whatsappUrl("Olá, gostaria de calcular minha indenização.")}
                target="_blank"
                rel="noopener"
                className="rounded-sm bg-p800 px-5 py-3 text-[14px] font-medium text-[var(--p-50)] hover:bg-p900"
              >
                Calcular minha indenização
              </a>
              <a
                href="#processo"
                className="rounded-sm border border-neutral-200 px-5 py-3 text-[14px] text-neutral-700 hover:bg-[var(--neutral-50)]"
              >
                Como funciona ↓
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-[12px] text-neutral-500">
              <div className="flex -space-x-2" aria-hidden>
                <div className="h-7 w-7 rounded-full border-2 border-[var(--neutral-0)]" style={{ background: "#A89770" }} />
                <div className="h-7 w-7 rounded-full border-2 border-[var(--neutral-0)]" style={{ background: "#6E5E33" }} />
                <div className="h-7 w-7 rounded-full border-2 border-[var(--neutral-0)]" style={{ background: "#3A3119" }} />
                <div className="h-7 w-7 rounded-full border-2 border-[var(--neutral-0)]" style={{ background: "#8B7849" }} />
              </div>
              <div>
                <strong className="text-neutral-900">3.218 trabalhadores</strong> atendidos só em 2025
              </div>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="absolute -top-4 right-0 text-[10px] mono uppercase tracking-[0.3em] text-neutral-400">
              fig. 01 — coluna jônica
            </div>
            <div className="relative ml-auto w-[300px] h-[420px] mt-6">
              <div className="absolute inset-x-6 top-0 h-3 bg-p800 rounded-sm" />
              <div className="absolute inset-x-2 top-3 h-4 bg-p700" />
              <div className="absolute inset-x-8 top-7 bottom-12 pillar border-x-2 border-p200" />
              <div className="absolute inset-x-8 top-7 bottom-12 grid grid-cols-7">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="border-r border-[var(--p-200)]/60" />
                ))}
              </div>
              <div className="absolute inset-x-2 bottom-8 h-4 bg-p700" />
              <div className="absolute inset-x-0 bottom-0 h-8 bg-p800 rounded-sm" />
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 h-24 w-24 rounded-full border-2 border-[var(--accent-500)] bg-[var(--neutral-0)]/90 backdrop-blur grid place-items-center text-center">
                <div>
                  <div className="serif text-[10px] uppercase tracking-[0.2em] text-accent-600">OAB/SP</div>
                  <div className="serif text-2xl font-semibold text-p800">37</div>
                  <div className="text-[9px] mono uppercase tracking-[0.2em] text-neutral-500">anos</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
