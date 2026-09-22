import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TerraDigital | Dé Webpartner voor Grondwerkers & Sloopbedrijven",
  description: "Moderne, converterende websites en portfolio-templates speciaal ontwikkeld voor grondverzetbedrijven, loonbedrijven, sloopwerken en bestratingsspecialisten.",
  keywords: [
    "website grondwerken",
    "webdesign grondverzet",
    "website kraanbedrijf",
    "loonbedrijf website",
    "sloopbedrijf website laten maken",
    "bestrating website"
  ],
  authors: [{ name: "TerraDigital Web Studio" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" data-scroll-behavior="smooth" className={`${plusJakartaSans.variable}`}>
      <body className="min-h-screen bg-[#080D1A] text-slate-100 font-sans antialiased flex flex-col selection:bg-amber-500 selection:text-black">
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
