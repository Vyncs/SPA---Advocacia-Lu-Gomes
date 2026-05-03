import { TEAM } from "@/lib/constants";

export function Team() {
  return (
    <section id="equipe" className="bg-[var(--p-900)] text-[var(--p-50)]">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10 py-16 sm:py-24">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-[var(--accent-500)]">Sócios fundadores</div>
            <h2 className="serif mt-3 text-[28px] sm:text-[40px] font-medium leading-tight text-balance">A banca que conduz seu caso.</h2>
          </div>
          <a className="text-[12px] uppercase tracking-[0.2em] text-[var(--accent-500)] hover:opacity-80 cursor-pointer">
            Ver equipe completa →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {TEAM.map((m) => (
            <div key={m.fig} className="group">
              <div className="aspect-[3/4] rounded-sm bg-gradient-to-br from-[var(--p-700)] to-[var(--p-900)] border border-white/10 grid place-items-center relative overflow-hidden">
                <div className="serif text-[80px] text-[var(--accent-500)]/30 group-hover:text-[var(--accent-500)]/50 transition">
                  {m.initials}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] mono uppercase tracking-[0.18em] text-white/40">
                  <span>fig. {m.fig}</span>
                  <span>retrato</span>
                </div>
              </div>
              <div className="mt-3 serif text-[18px] font-medium">{m.name}</div>
              <div className="text-[12px] text-white/50">{m.role}</div>
              <div className="text-[10px] mono uppercase tracking-[0.15em] text-[var(--accent-500)] mt-1">{m.credential}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
