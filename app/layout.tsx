import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["600", "700", "800"],
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "La Fija 10 Elite, Señales de Cuotas de Alta Precisión en Telegram",
  description:
    "Sumate al grupo Elite de La Fija 10 por $27.990 ARS por mes y recibí señales de movimiento de cuotas con prioridad máxima, cobertura multideporte y atención directa 1:1. +18. Apostá con responsabilidad.",
  openGraph: {
    title: "La Fija 10 Elite, Señales de Cuotas de Alta Precisión en Telegram",
    description:
      "La señal Elite llega primero que nadie. Prioridad máxima, grupo reducido y análisis de alta precisión por $27.990 ARS por mes.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${manrope.variable} ${jbmono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
