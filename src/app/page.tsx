import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ChaptersSection } from "@/components/ChaptersSection";
import { VelocityMarquee } from "@/components/VelocityMarquee";
import { CatalogSection } from "@/components/CatalogSection";
import { KitBuilderSection } from "@/components/KitBuilderSection";
import { ProofSection } from "@/components/ProofSection";
import { FooterSection } from "@/components/FooterSection";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewDrawer } from "@/components/QuickViewDrawer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ChaptersSection />
        <VelocityMarquee />
        <CatalogSection />
        <KitBuilderSection />
        <ProofSection />
      </main>
      <FooterSection />
      <CartDrawer />
      <QuickViewDrawer />
    </div>
  );
}
