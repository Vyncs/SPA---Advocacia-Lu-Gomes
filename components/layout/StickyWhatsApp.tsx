import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl } from "@/lib/constants";

export function StickyWhatsApp() {
  return (
    <a
      href={whatsappUrl("Olá, gostaria de falar com um advogado.")}
      target="_blank"
      rel="noopener"
      aria-label="Falar com advogado no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 sm:gap-3 rounded-full pl-3 pr-4 sm:pl-4 sm:pr-5 py-3 sm:py-3.5 text-[12px] sm:text-[13px] font-semibold text-white shadow-lg transition hover:shadow-xl"
      style={{
        background: "#25D366",
        boxShadow: "0 8px 24px -6px rgba(37,211,102,.55), 0 4px 12px rgba(0,0,0,.12)",
      }}
    >
      <span className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
        <WhatsAppIcon className="relative h-5 w-5" />
      </span>
      <span className="flex flex-col leading-tight text-left">
        <span className="hidden sm:inline text-[10px] mono uppercase tracking-[0.18em] opacity-90">resposta em ~12 min</span>
        <span>Falar com advogado</span>
      </span>
    </a>
  );
}
