"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { whatsappUrl } from "@/lib/constants";

const NAV_LINKS = [
  { href: "#escritorio", label: "O escritório" },
  { href: "#areas", label: "Áreas de atuação" },
  { href: "#equipe", label: "Equipe" },
  { href: "#publicacoes", label: "Publicações" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const ctaHref = whatsappUrl("Olá, gostaria de agendar uma consulta.");

  return (
    <div className="sticky top-0 z-30 border-b border-neutral-200 bg-[var(--neutral-0)] backdrop-blur">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10 py-5 flex items-center justify-between">
        <Link href="#escritorio" className="flex items-center gap-3">
          <div className="h-10 w-10 grid place-items-center rounded-sm bg-p900 overflow-hidden">
            <Image
              src="/logo-lgomes.png"
              alt="LGomes Advocacia"
              width={40}
              height={40}
              className="h-10 w-10 object-cover"
              priority
            />
          </div>
          <div className="leading-tight">
            <div className="serif text-[15px] font-semibold text-neutral-900">LGomes Advocacia</div>
            <div className="text-[10px] mono uppercase tracking-[0.2em] text-neutral-400">Advocacia Trabalhista</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[13px] text-neutral-700">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-p700">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener"
            className="hidden sm:inline-block rounded-sm bg-p800 text-[var(--p-50)] px-4 py-2 text-[12px] font-medium tracking-wide hover:bg-p900"
          >
            Agendar consulta
          </a>

          <Sheet>
            <SheetTrigger
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-neutral-200 text-neutral-700"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent>
              <SheetTitle>Navegação</SheetTitle>
              <nav className="mt-8 flex flex-col gap-4 text-[15px] text-neutral-700">
                {NAV_LINKS.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <a href={l.href} className="hover:text-p700">
                      {l.label}
                    </a>
                  </SheetClose>
                ))}
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 rounded-sm bg-p800 text-[var(--p-50)] px-4 py-3 text-center text-[13px] font-medium hover:bg-p900"
                >
                  Agendar consulta
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
