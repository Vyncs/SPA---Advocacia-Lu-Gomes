import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl } from "@/lib/constants";

type Step = { n: string; title: string; desc: string; cta?: boolean };

const STEPS: Step[] = [
  {
    n: "01",
    title: "Conte seu caso",
    desc: "Você responde 7 perguntas em 4 minutos. Anexa carteira de trabalho, contracheque e mensagens.",
  },
  {
    n: "02",
    title: "Receba o parecer",
    desc: "Em até 24h um sócio analisa e te liga com o valor estimado e a estratégia. Sem custo.",
  },
  {
    n: "03",
    title: "Tire suas dúvidas",
    desc: "Atendimento direto pelo WhatsApp com a equipe. Respostas claras, sem juridiquês.",
    cta: true,
  },
];

export function Process() {
  return (
    <section id="processo" className="border-t border-neutral-200 bg-[var(--neutral-50)]">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10 py-16 sm:py-20">
        <div className="flex items-end justify-between mb-10 sm:mb-12 flex-wrap gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-accent-600">Processo</div>
            <h2 className="serif mt-2 text-[28px] sm:text-[40px] font-semibold tracking-[-0.02em] text-neutral-900 text-balance">
              Três passos. Sem burocracia.
            </h2>
          </div>
          <div className="text-[13px] text-neutral-500 max-w-xs">
            Tudo digital, sem deslocamento, com acompanhamento por WhatsApp.
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-[var(--neutral-200)] border border-neutral-200 rounded-sm overflow-hidden">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="bg-[var(--neutral-0)] p-8 hover:bg-[var(--neutral-50)] transition flex flex-col"
            >
              <div className="flex items-center justify-between">
                <div className="serif text-[44px] font-semibold tracking-[-0.04em] text-p700/40 stat-num">{s.n}</div>
                <div className="h-8 w-8 rounded-full border border-neutral-200 grid place-items-center text-neutral-400">
                  →
                </div>
              </div>
              <div className="mt-6 serif text-[20px] font-semibold text-neutral-900">{s.title}</div>
              <div className="mt-2 text-[14px] leading-6 text-neutral-500 flex-1">{s.desc}</div>
              {s.cta && (
                <a
                  href={whatsappUrl("Olá, gostaria de tirar uma dúvida.")}
                  target="_blank"
                  rel="noopener"
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-sm bg-[#25D366] hover:bg-[#1ebe5b] text-white px-4 py-2.5 text-[13px] font-semibold transition"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Falar no WhatsApp
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
