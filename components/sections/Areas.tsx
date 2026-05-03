import { AREAS } from "@/lib/constants";

export function Areas() {
  return (
    <section id="areas" className="mx-auto max-w-[1180px] px-6 md:px-10 py-20">
      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-12 md:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.2em] text-accent-600">§ Áreas de atuação</div>
          <h2 className="serif mt-3 text-4xl font-semibold text-neutral-900 leading-tight">
            Especializações<br />do escritório
          </h2>
          <p className="mt-4 text-[14px] leading-7 text-neutral-500 max-w-[280px]">
            Direito material e processual do trabalho, com bancas dedicadas a empregado e empregador.
          </p>
        </div>
        <div className="col-span-12 md:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-2">
          {AREAS.map((a) => (
            <div key={a.n} className="flex gap-5 py-5 border-b border-neutral-200 group">
              <div className="serif text-[12px] mono uppercase tracking-[0.15em] text-accent-600 pt-1">{a.n}</div>
              <div className="flex-1">
                <div className="serif text-[18px] font-semibold text-neutral-900 group-hover:text-p700">{a.title}</div>
                <div className="mt-1 text-[13px] leading-6 text-neutral-500">{a.desc}</div>
              </div>
              <div className="text-neutral-400 group-hover:text-p700 pt-1">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
