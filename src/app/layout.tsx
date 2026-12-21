import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Dock from "@/components/site/Dock";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

// Breedte-as nodig voor font-stretch: 112% op de koppen
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hb3dprofileerwerken.be"),
  title: {
    default: "HB 3D Profileerwerken | Nauwkeurig 3D-profileren",
    template: "%s | HB 3D Profileerwerken",
  },
  description:
    "HB 3D Profileerwerken uit Maasmechelen werkt terreinen nauwkeurig af met GPS en total station. Profileren, funderingen, grondverzet en machineverhuur met machinist.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${archivo.variable}`}>
      <body>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Dock />
      </body>
    </html>
  );
}
