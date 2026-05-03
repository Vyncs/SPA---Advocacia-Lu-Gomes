import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyWhatsApp } from "@/components/layout/StickyWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { KPIStrip } from "@/components/sections/KPIStrip";
import { Areas } from "@/components/sections/Areas";
import { Process } from "@/components/sections/Process";
import { Team } from "@/components/sections/Team";
import { FAQ } from "@/components/sections/FAQ";
import { CTAFinal } from "@/components/sections/CTAFinal";
import { WHATSAPP_NUMBER } from "@/lib/constants";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "LGomes Advocacia",
  description:
    "Advocacia especializada em Direito do Trabalho. Análise gratuita do caso em até 24 horas.",
  areaServed: { "@type": "Country", name: "Brasil" },
  telephone: `+${WHATSAPP_NUMBER}`,
  priceRange: "Honorários de êxito",
  serviceType: [
    "Verbas rescisórias",
    "Assédio moral e sexual",
    "Horas extras",
    "Equiparação salarial",
    "Acidente de trabalho",
    "Compliance trabalhista",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-[var(--neutral-0)]">
        <Navbar />
        <Hero />
        <KPIStrip />
        <Areas />
        <Process />
        <Team />
        <FAQ />
        <CTAFinal />
        <Footer />
      </div>
      <StickyWhatsApp />
    </>
  );
}
