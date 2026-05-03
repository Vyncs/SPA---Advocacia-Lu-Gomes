export function Footer() {
  return (
    <footer id="publicacoes" className="border-t border-neutral-200 bg-[var(--neutral-0)]">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10 py-8 flex items-center justify-between text-[11px] mono uppercase tracking-[0.18em] text-neutral-400 flex-wrap gap-3">
        <span>LGomes Advocacia · OAB/SP</span>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-p700">Política de Privacidade</a>
          <a href="#" className="hover:text-p700">LGPD · Tratamento de Dados</a>
          <a href="#" className="hover:text-p700">Termos</a>
        </div>
      </div>
    </footer>
  );
}
