import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://integra-erp.app.br"),
  title: "IntegraERP | Gestão Completa para Manutenção de Equipamentos Médicos",
  description:
    "Sistema ERP especializado para empresas de manutenção de equipamentos médicos. Controle OSs, estoque, clientes e equipe em um único lugar.",
  keywords: [
    "ERP",
    "manutenção",
    "equipamentos médicos",
    "ordem de serviço",
    "gestão",
    "software",
  ],
  openGraph: {
    title: "IntegraERP | Gestão Completa para Manutenção de Equipamentos Médicos",
    description:
      "Sistema ERP especializado para empresas de manutenção de equipamentos médicos.",
    type: "website",
    locale: "pt_BR",
    url: "https://integra-erp.app.br",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
