"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Layers,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/FooterSection";
import { CartDrawer } from "@/components/CartDrawer";
import { CoupleAndToteStage } from "@/components/CoupleAndToteStage";

const ABOUT_COPY = {
  en: {
    eyebrow: "Our Story · FAYY | فَيّ · Abu Dhabi, UAE",
    title: "Made for the rooms you actually live in.",
    lead: "We design quiet, long-lasting pet furniture and apartment essentials in Abu Dhabi, starting with the everyday pieces most people try to hide.",
    backHome: "Back to Storefront",
    sections: {
      startedTitle: "How it started",
      startedParagraphs: [
        "When we brought our cat, Tote, home to our apartment in Abu Dhabi, we hit the same wall most pet owners run into during week one. We had spent months getting our living room to feel right—warm wood and pale stone floors—and within two days, the corner belonged to a bright plastic litter tray and a carpet-wrapped scratching post that started shedding before the month was out.",
        "We looked everywhere for pieces that respected both Tote and the space we lived in. Most of what we found fell into two camps: flimsy plastic meant to be tossed every few months, or imported luxury pieces that cost as much as a sofa and still skidded across glossy tile.",
        "Tote deserved steady bowls and comfortable places to rest, built around how cats actually move and lounge. We wanted a living room that still felt put together when we walked through the door.",
      ],
      apartmentTitle: "Built for real apartment living",
      apartmentParagraphs: [
        "Living with a pet in the UAE comes with practical realities that overseas brands rarely think about. Polished marble and porcelain floors show every splash and send lightweight bowls sliding. Floor-to-ceiling glass runs hot in the afternoon sun and cool under the AC. Most residents rent, which means drilling into walls or handing back a scratched sofa arm comes straight out of a security deposit.",
        "So we started developing the pieces we wished we had on day one. Weighted matte stoneware tilted for easier eating rests on raised-lip silicone mats that grip smooth tile, while solid wood side tables with swappable sisal panels protect the edge of your couch. Every piece ships flat and holds up to daily use, using neutral finishes that sit comfortably beside the furniture you already own.",
      ],
      designTitle: "How we design",
      pillars: [
        {
          title: "Pet ergonomics first",
          body: "Wide, shallow dishes protect sensitive whiskers, and weighted bases keep mealtime steady—especially for pets who appreciate a little extra stability.",
        },
        {
          title: "Furniture-grade materials",
          body: "Glazed stoneware, dense natural sisal, brushed steel, and solid wood replace brittle plastic and loud prints.",
        },
        {
          title: "Rent-safe by default",
          body: "No-drill window perches and sofa-corner shields let you set up a full space for your pet without risking your lease deposit.",
        },
        {
          title: "Easy to refresh",
          body: "Scratching surfaces wear down and wand attachments take a beating. Swapping in a fresh Velcro mat or linen refill takes seconds and keeps the core frame looking sharp for years.",
        },
      ],
      closingTitle: "From our home to yours",
      closingBody:
        "Every piece we put out gets tested on our own floors first, usually under close inspection from Tote. Whether you're bringing a cat home for the first time or finally clearing out the mismatched plastic you settled for last year, we're here to help your space work for everyone who lives in it.",
      signatureName: "— Aboud, Sandy & Tote",
      signatureLocation: "Abu Dhabi, UAE",
    },
    ctaTitle: "Ready to clear out the mismatched plastic?",
    ctaPrimary: "Browse the Collection",
    ctaSecondary: "Build Your Apartment Kit",
  },
  ar: {
    eyebrow: "قصتنا · فَيّ | FAYY · أبو ظبي، الإمارات",
    title: "معمول للغرف اللي فعلاً عايشين فيها.",
    lead: "نحنا استوديو بأبو ظبي بنصمّم أثاث وأساسيات هادية لقطط الشقق، وبلّشنا بالقطع اليومية اللي أغلب الناس بيحاولوا يخبّوها.",
    backHome: "رجوع للمتجر",
    sections: {
      startedTitle: "كيف بلّشت القصة",
      startedParagraphs: [
        "أول ما جبنا قطّتنا «توتة» عالبيت بأبو ظبي، واجهنا نفس القصة اللي بتصير مع كل حدا بيجيب قط جديد بأول أسبوع. قضّينا شهور نرتّب الصالون على ذوقنا — خشب دافي وأرضية حجر فاتحة — وبس خلال يومين، احتلّت الزاوية علبة رمل بلاستيك لونها فاقع ومخربش ملبّس موكيت بلّش يفرط قبل ما يخلص الشهر.",
        "دوّرنا بكل مكان على قطع تحترم «توتة» وتحترم البيت اللي عايشين فيه. أغلب الموجود كان يا بلاستيك خفيف بتضطر ترميه كل كم شهر، يا قطع مستوردة سعرها متل سعر كنباية وبرضو بتزحلق عالبلاط.",
        "«توتة» كانت بتستاهل صحون ثابتة ومكان مريح للغفوة، معمول على قدّ حركتها وراحتها. ونحنا كان بدنا نرجع عالبيت ونلاقي الصالون لسا هادي ومرتّب.",
      ],
      apartmentTitle: "مصمّم لحياة الشقق الحقيقية",
      apartmentParagraphs: [
        "تربية قط بالإمارات إلها تفاصيل عملية نادر ما تفكّر فيها البراندات اللي برا. البلاط اللمّاع والرخام بيبّين عليهم كل نقطة ميّ وبيخلّي الصحون الخفيفة تطير من محلّها. القزاز العالي بيسخن بشمس الضهر وبيبرد تحت المكيّف. وأغلبنا ساكن بإيجار — يعني أي حفر بالحيط أو خربشة عالكنباية بتروح دغري من مبلغ التأمين.",
        "من هون بلّشنا نطوّر القطع اللي تمنّينا نلاقيها من أول يوم. صحون حجرية تقيلة ومايلة شوي عشان الأكل يكون أريح، فوق مفارش سيليكون بتثبت عالبلاط، وطاولات خشب طبيعي بواجهات سيزال بتحمي طرف الكنباية. كل قطعة بتوصلك بتغليف مسطّح وبتتحمّل الاستعمال اليومي بألوان هادية بتندمج مع أثاث بيتك.",
      ],
      designTitle: "طريقتنا بالتصميم",
      pillars: [
        {
          title: "راحة القط بالأول",
          body: "صحون واسعة ومسطّحة ما بتضايق شواربه، وقواعد تقيلة بتثبت الأكل — خصوصاً للقطط اللي بتحب شوية ثبات زيادة.",
        },
        {
          title: "مواد بمستوى أثاث البيت",
          body: "سيراميك مطفي، سيزال طبيعي سميك، ستيل، وخشب حقيقي بدل البلاستيك الضعيف والألوان الفاقعة.",
        },
        {
          title: "صديق للإيجار من الأساس",
          body: "أرجوحة شباك بدون حفر وحماية لزوايا الكنباية عشان ترتّب ركن كامل لقطّك بدون ما تقلق عالتأمين.",
        },
        {
          title: "بيتجدّد بسهولة",
          body: "السيزال بيتعب والألعاب بتستهلك. بتشيل الغطاء بالـ Velcro وبتركّب واحد جديد بثواني، وبيضل الهيكل الخشبي مرتّب لسنين.",
        },
      ],
      closingTitle: "من بيتنا لبيتك",
      closingBody:
        "كل قطعة بنطلّعها بتنجرّب عأرض بيتنا بالأول — وغالباً تحت إشراف مباشر من «توتة». سواء عم تجيب قط لأول مرة، أو أخيرًا قرّرت تتخلّص من البلاستيك اللي رضيت فيه السنة الماضية، نحنا هون عشان بيتك يضل مريح إلك وإله.",
      signatureName: "— عبود، ساندي، وتوتة",
      signatureLocation: "أبو ظبي، الإمارات",
    },
    ctaTitle: "جاهز ترتّب الصالون وتتخلّص من البلاستيك؟",
    ctaPrimary: "تصفّح كل القطع",
    ctaSecondary: "ركّب باقة شقتك",
  },
} as const;

const PILLAR_ICONS = [Compass, Layers, ShieldCheck, RefreshCw];

export function AboutPageClient() {
  const { lang, dir } = useStore();
  const c = ABOUT_COPY[lang];
  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;
  const ForwardArrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-[var(--bg)]">
        {/* Hero Editorial Header */}
        <section className="w-full border-b-[1.5px] border-[var(--border)] bg-[var(--bg)] py-12 sm:py-18">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="btn-tactile inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] text-xs font-bold text-[var(--ink)]"
              >
                <BackArrow className="w-4 h-4" strokeWidth={2} />
                <span>{c.backHome}</span>
              </Link>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] font-mono text-xs font-bold text-[var(--ink)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-red)]" strokeWidth={2} />
                <span>{c.eyebrow}</span>
              </span>
            </div>

            <div className="poster-card bg-[var(--surface-elev)] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center text-start">
              <div className="lg:col-span-8 flex flex-col gap-5">
                <h1 className="text-poster-h2 sm:text-poster-hero text-[var(--ink)] m-0 max-w-[18ch]">
                  {c.title}
                </h1>
                <p className="text-lg sm:text-xl text-[var(--ink-muted)] m-0 leading-relaxed max-w-[56ch]">
                  {c.lead}
                </p>
              </div>

              <div className="lg:col-span-4 rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col gap-4">
                <div className="font-mono text-xs font-bold uppercase text-[var(--accent-blue)]">
                  {lang === "ar" ? "استوديو فَيّ · أبو ظبي" : "FAYY Studio · Abu Dhabi"}
                </div>
                <div className="grid grid-cols-2 gap-3 border-t-[1.5px] border-[var(--border-soft)] pt-3">
                  <div>
                    <div className="font-mono text-xl font-extrabold text-[var(--ink)] tabular-nums">
                      {lang === "ar" ? "١٧" : "17"}
                    </div>
                    <div className="text-xs font-semibold text-[var(--ink-muted)]">
                      {lang === "ar" ? "قطعة معمارية" : "Apartment Pieces"}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xl font-extrabold text-[var(--accent-red)] tabular-nums">
                      {lang === "ar" ? "٠" : "0"}
                    </div>
                    <div className="text-xs font-semibold text-[var(--ink-muted)]">
                      {lang === "ar" ? "حفر بالحيطان" : "Wall Drills Needed"}
                    </div>
                  </div>
                </div>
                <div className="border-t-[1.5px] border-[var(--border-soft)] pt-3 text-xs font-bold text-[var(--ink)]">
                  {lang === "ar"
                    ? "مجرّب يومياً تحت إشراف «توتة» في شاطئ الراحة."
                    : "Floor-tested daily under Tote’s inspection in Al Raha Beach."}
                </div>
              </div>
            </div>

            {/* Interactive Cute Couple & Cat Animation — Aboud, Sandy & Tote */}
            <CoupleAndToteStage />
          </div>
        </section>

        {/* Story Section 1: How it started */}
        <section className="w-full border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] py-14 sm:py-20">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5 text-start">
              <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] text-[var(--accent-ink)] font-mono text-xs font-bold">
                <span>01</span>
              </span>
              <h2 className="text-poster-h2 text-[var(--ink)] m-0">
                {c.sections.startedTitle}
              </h2>
              <div className="flex flex-col gap-4 text-base sm:text-lg text-[var(--ink)]/90 leading-relaxed max-w-[62ch]">
                {c.sections.startedParagraphs.map((para, idx) => (
                  <p key={idx} className="m-0">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Real studio photo of living-room Monolith table */}
            <div className="lg:col-span-5 poster-card bg-[var(--surface-elev)] p-3.5 flex flex-col gap-3">
              <div className="aspect-[4/3] rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] overflow-hidden bg-[var(--bg)]">
                <img
                  src="/images/monolith-sisal.jpg"
                  alt={
                    lang === "ar"
                      ? "طاولة مونوليث لزاوية الكنباية في صالون أبو ظبي"
                      : "FAYY Monolith sofa-corner sisal table beside cream bouclé sofa"
                  }
                  width={800}
                  height={600}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-1 font-mono text-xs text-[var(--ink-muted)]">
                <span>{lang === "ar" ? "شقة أبو ظبي · إشراف توتة" : "Abu Dhabi Living Room · Tote Tested"}</span>
                <span className="font-bold text-[var(--accent-blue)]">MQR-01</span>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section 2: Built for real apartment living */}
        <section className="w-full border-b-[1.5px] border-[var(--border)] bg-[var(--bg)] py-14 sm:py-20">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Real studio photo of weighted stoneware bowls on glossy tile */}
            <div className="lg:col-span-5 order-2 lg:order-1 poster-card bg-[var(--surface-elev)] p-3.5 flex flex-col gap-3">
              <div className="aspect-[4/3] rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] overflow-hidden bg-[var(--surface)]">
                <img
                  src="/images/stoneware-feeder.jpg"
                  alt={
                    lang === "ar"
                      ? "الصحون الحجرية المايلة على مفرش السيليكون فوق بلاط البورسلان"
                      : "Weighted matte stoneware feeders on raised-lip silicone mat over travertine floor"
                  }
                  width={800}
                  height={600}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-1 font-mono text-xs text-[var(--ink-muted)]">
                <span>{lang === "ar" ? "ثبات ٧٨٠ غرام عالبورسلان" : "780g Weighted Grip on Glossy Tile"}</span>
                <span className="font-bold text-[var(--accent-red)]">MQR-03</span>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-5 text-start">
              <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-blue)] text-[var(--accent-ink)] font-mono text-xs font-bold">
                <span>02</span>
              </span>
              <h2 className="text-poster-h2 text-[var(--ink)] m-0">
                {c.sections.apartmentTitle}
              </h2>
              <div className="flex flex-col gap-4 text-base sm:text-lg text-[var(--ink)]/90 leading-relaxed max-w-[62ch]">
                {c.sections.apartmentParagraphs.map((para, idx) => (
                  <p key={idx} className="m-0">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Story Section 3: How we design (4 Pillars) */}
        <section className="w-full border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] py-14 sm:py-20">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3 text-start">
              <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)] font-mono text-xs font-bold">
                <span>03</span>
              </span>
              <h2 className="text-poster-h2 text-[var(--ink)] m-0">
                {c.sections.designTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {c.sections.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <article
                    key={pillar.title}
                    className="poster-card bg-[var(--surface-elev)] p-6 sm:p-7 flex flex-col gap-3.5 text-start"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </span>
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-[var(--ink)] m-0">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed m-0">
                      {pillar.body}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Story Section 4: From our home to yours + Sign-off & Storefront CTAs */}
        <section className="w-full bg-[var(--bg)] py-14 sm:py-22">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div
              style={{ backgroundColor: "var(--accent-blue)" }}
              className="rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] text-[var(--accent-ink)] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-start"
            >
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full border-[1.5px] border-[var(--accent-ink)]/40 bg-[var(--ink)]/20 font-mono text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>{c.sections.closingTitle}</span>
                </div>
                <h2 className="text-poster-h2 text-[var(--accent-ink)] m-0">
                  {c.sections.closingTitle}
                </h2>
                <p className="text-base sm:text-lg text-[var(--accent-ink)]/92 leading-relaxed m-0 max-w-[58ch]">
                  {c.sections.closingBody}
                </p>
                <div className="pt-3 border-t-[1.5px] border-[var(--accent-ink)]/25 flex flex-col gap-0.5">
                  <span className="font-display font-extrabold text-xl text-[var(--accent-ink)]">
                    {c.sections.signatureName}
                  </span>
                  <span className="font-mono text-xs text-[var(--accent-ink)]/80">
                    {c.sections.signatureLocation}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <div className="text-sm font-bold text-[var(--accent-ink)]/90">
                  {c.ctaTitle}
                </div>
                <Link
                  href="/#catalog"
                  className="btn-tactile inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-sm font-extrabold"
                >
                  <span>{c.ctaPrimary}</span>
                  <ForwardArrow className="w-4 h-4" strokeWidth={2} />
                </Link>
                <Link
                  href="/#kits"
                  className="btn-tactile inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] text-[var(--accent-ink)] text-sm font-extrabold"
                >
                  <span>{c.ctaSecondary}</span>
                  <ForwardArrow className="w-4 h-4" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
      <CartDrawer />
    </>
  );
}
