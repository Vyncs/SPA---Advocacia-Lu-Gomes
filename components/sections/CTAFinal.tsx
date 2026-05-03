import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl } from "@/lib/constants";

export function CTAFinal() {
  return (
    <section id="contato" className="mx-auto max-w-[1180px] px-6 md:px-10 py-16 sm:py-24 text-center">
      <div className="text-[11px] uppercase tracking-[0.22em] text-accent-600">Assessoria Jurídica</div>
      <h3 className="serif mt-3 text-[32px] sm:text-[44px] font-semibold text-neutral-900 leading-[1.1]">Conte seu caso.</h3>
      <p className="mt-3 serif text-[18px] sm:text-[22px] text-neutral-700 italic">Retornamos em até 24h.</p>
      <p className="mt-5 max-w-xl mx-auto text-[14px] text-neutral-500">
        Sigilo absoluto. Honorários apenas em caso de êxito para reclamatórias.
      </p>
      <div className="mt-9 flex items-center justify-center gap-3 flex-wrap">
        <a
          href={whatsappUrl("Olá, gostaria de falar com um advogado.")}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2.5 rounded-sm bg-[#25D366] hover:bg-[#1ebe5b] text-white px-7 py-4 text-[14px] font-semibold transition v-shadow-card"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Falar com advogado no WhatsApp</span>
        </a>
      </div>
      <div className="mt-4 text-[11px] mono uppercase tracking-[0.18em] text-neutral-400">
        via WhatsApp · resposta em horário comercial
      </div>
    </section>
  );
}
