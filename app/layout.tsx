import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LGomes Advocacia — Trabalhista",
  description:
    "Advogado trabalhista em Santos/SP. Análise gratuita do seu caso em até 24h. Honorários só em caso de êxito.",
  keywords: [
    "advogado trabalhista",
    "direito do trabalho",
    "rescisão",
    "horas extras",
    "FGTS",
    "Santos",
    "advocacia",
  ],
  authors: [{ name: "LGomes Advocacia" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "LGomes Advocacia — Trabalhista",
    description:
      "Análise gratuita em 24h · Honorários só em caso de êxito · Atendimento 100% digital.",
    siteName: "LGomes Advocacia",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
