import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "FAYY | فَيّ — Furniture your cat loves. Made for the rooms you live in.",
  description:
    "Rent-safe pet furniture designed in Abu Dhabi for UAE apartments. Built from matte stoneware, solid walnut, and swappable sisal so you never feel the need to hide it when guests come over.",
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "FAYY | فَيّ — Design-First Pet Furniture for Abu Dhabi & Dubai",
    description:
      "Rent-safe pet furniture designed in Abu Dhabi for UAE apartments. Matte stoneware, solid walnut, and swappable Velcro sisal.",
    siteName: "FAYY | فَيّ",
    locale: "en_AE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body className="antialiased">
        <StoreProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
