import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  return (
    <section id="faq" className="border-t border-neutral-200 bg-[var(--neutral-50)]">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10 py-16 sm:py-20">
        <div className="md:grid md:grid-cols-12 md:gap-10 space-y-8 md:space-y-0">
          <div className="md:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.2em] text-accent-600">§ Perguntas frequentes</div>
            <h2 className="serif mt-3 text-[28px] sm:text-4xl font-semibold text-neutral-900 leading-tight text-balance">
              As dúvidas que todo cliente tem.
            </h2>
            <p className="mt-4 text-[14px] leading-7 text-neutral-500 max-w-[280px]">
              Respostas claras, sem juridiquês. Se sua dúvida não está aqui, fale conosco no WhatsApp.
            </p>
          </div>
          <div className="md:col-span-8">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-1"
              className="border-t border-b border-neutral-200"
            >
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem key={i} value={`item-${i + 1}`}>
                  <AccordionTrigger>
                    <span className="serif text-[15px] sm:text-[18px] font-semibold text-neutral-900 text-balance">{item.q}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <span dangerouslySetInnerHTML={{ __html: item.a }} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
