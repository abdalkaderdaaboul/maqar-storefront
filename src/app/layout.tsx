import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAQAR | مقر — Design-First Pet Interiors for Abu Dhabi & Dubai",
  description:
    "No beige carpet. Ever. Rent-safe architectural pet furniture, stoneware feeders, and apartment reset kits engineered for UAE high-rise living.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${bricolage.variable} ${jakarta.variable} ${ibmArabic.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <StoreProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
