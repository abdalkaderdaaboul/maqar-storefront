export type Lang = "en" | "ar";

export type PaletteId = "travertine" | "alabaster" | "olive";

export type FinishId =
  | "sand"
  | "alabaster"
  | "olive"
  | "ash"
  | "walnut"
  | "sisal";

export type ProductCategory =
  | "all"
  | "living"
  | "dining"
  | "litter"
  | "vertical"
  | "travel"
  | "refills";

export interface BilingualText {
  en: string;
  ar: string;
}

export interface ApartmentPalette {
  id: PaletteId;
  name: BilingualText;
  subtitle: BilingualText;
  swatches: { label: BilingualText; token: string; finish: FinishId }[];
  uaeHomes: BilingualText;
  pilotMix: string;
}

export interface Product {
  id: string;
  sku: string;
  number: number;
  name: BilingualText;
  shortDesc: BilingualText;
  category: Exclude<ProductCategory, "all">;
  priceAed: number;
  phase: "batch1" | "phase2";
  featuredSpan?: "wide" | "tall" | "standard";
  image: string;
  finishes: FinishId[];
  dimensions: string;
  uaeFix: BilingualText;
  refillNote?: BilingualText;
  depositSafe: boolean;
}

export interface KitTier {
  id: "day1" | "signature" | "deposit-saver";
  tierBadge: BilingualText;
  name: BilingualText;
  subtitle: BilingualText;
  priceAed: number;
  compareAtAed: number;
  popular?: boolean;
  role: BilingualText;
  image: string;
  includes: BilingualText[];
  choiceOptions?: {
    id: "sofa-table" | "window-hammock";
    label: BilingualText;
    detail: BilingualText;
  }[];
  refillAddonPriceAed: number;
  refillAddonLabel: BilingualText;
}

export interface ResidentQuote {
  id: string;
  quote: BilingualText;
  resident: BilingualText;
  neighborhood: BilingualText;
  petBreed: BilingualText;
  kitUsed: BilingualText;
  palette: PaletteId;
  tiltDeg: number;
  image: string;
}

export interface GalleryView {
  id: string;
  kind: "photo" | "macro" | "room" | "blueprint";
  label: BilingualText;
  caption: BilingualText;
  image?: string;
  focalOrigin?: string;
}

export const FINISH_META: Record<
  FinishId,
  {
    name: BilingualText;
    cssVar: string;
    imageFilter: string;
    overlayRgba: string;
  }
> = {
  sand: {
    name: { en: "Travertine Sand", ar: "رملي ترافرتين" },
    cssVar: "var(--swatch-sand)",
    imageFilter: "saturate(1.02) contrast(1.01)",
    overlayRgba: "rgba(217, 206, 190, 0.04)",
  },
  alabaster: {
    name: { en: "Alabaster", ar: "مرمر أبيض" },
    cssVar: "var(--swatch-alabaster)",
    imageFilter: "saturate(0.35) brightness(1.11) contrast(1.03)",
    overlayRgba: "rgba(247, 244, 239, 0.16)",
  },
  olive: {
    name: { en: "Muted Olive", ar: "زيتوني هادئ" },
    cssVar: "var(--swatch-olive)",
    imageFilter: "sepia(0.32) hue-rotate(42deg) saturate(1.05) brightness(0.95)",
    overlayRgba: "rgba(94, 107, 82, 0.22)",
  },
  ash: {
    name: { en: "Light Ash", ar: "خشب الدردار الفاتح" },
    cssVar: "var(--swatch-ash)",
    imageFilter: "saturate(0.68) brightness(1.07) sepia(0.14)",
    overlayRgba: "rgba(216, 197, 168, 0.14)",
  },
  walnut: {
    name: { en: "Solid Walnut", ar: "جوز طبيعي" },
    cssVar: "var(--swatch-walnut)",
    imageFilter: "contrast(1.08) saturate(1.15) brightness(0.84) sepia(0.28)",
    overlayRgba: "rgba(110, 84, 65, 0.20)",
  },
  sisal: {
    name: { en: "Matte Black Sisal", ar: "سيزال أسود مطفي" },
    cssVar: "var(--swatch-sisal)",
    imageFilter: "grayscale(0.82) contrast(1.16) brightness(0.82)",
    overlayRgba: "rgba(28, 28, 27, 0.18)",
  },
};

export function resolvePaletteFinish(
  product: Product,
  paletteId: PaletteId
): FinishId {
  const palettePriority: Record<PaletteId, FinishId[]> = {
    travertine: ["sand", "walnut", "ash", "alabaster", "olive", "sisal"],
    alabaster: ["alabaster", "sisal", "sand", "ash", "olive", "walnut"],
    olive: ["olive", "ash", "sand", "walnut", "alabaster", "sisal"],
  };
  const preferred = palettePriority[paletteId];
  for (const fin of preferred) {
    if (product.finishes.includes(fin)) return fin;
  }
  return product.finishes[0];
}

const ROOM_CONTEXT_MAP: Record<Product["category"], string> = {
  living: "/images/lounge-cushion.jpg",
  dining: "/images/stoneware-feeder.jpg",
  litter: "/images/credenza-litter.jpg",
  vertical: "/images/window-hammock.jpg",
  travel: "/images/travel-walk.jpg",
  refills: "/images/refill-crate.jpg",
};

const ALT_DETAIL_MAP: Record<string, { room: string; macroOrigin: string }> = {
  "credenza-litter-box": { room: "/images/litter-basin.jpg", macroOrigin: "62% 58%" },
  "monolith-sisal-post": { room: "/images/lounge-cushion.jpg", macroOrigin: "36% 62%" },
  "tilted-stoneware-feeder": { room: "/images/stoneware-feeder.jpg", macroOrigin: "35% 52%" },
  "no-drill-window-hammock": { room: "/images/window-hammock.jpg", macroOrigin: "58% 54%" },
  "open-top-litter-basin": { room: "/images/credenza-litter.jpg", macroOrigin: "45% 55%" },
  "sculptural-lounge-scratcher": { room: "/images/lounge-cushion.jpg", macroOrigin: "42% 52%" },
  "tufted-sisal-rug": { room: "/images/welcome-kit.jpg", macroOrigin: "50% 50%" },
  "weighted-water-station": { room: "/images/refill-crate.jpg", macroOrigin: "50% 46%" },
  "raised-lip-silicone-mat": { room: "/images/stoneware-feeder.jpg", macroOrigin: "32% 70%" },
  "airtight-walnut-canister": { room: "/images/stoneware-feeder.jpg", macroOrigin: "50% 34%" },
  "wall-mount-nap-shelf": { room: "/images/window-hammock.jpg", macroOrigin: "38% 45%" },
  "botanical-teaser-wand": { room: "/images/welcome-kit.jpg", macroOrigin: "26% 68%" },
  "monochrome-walk-kit": { room: "/images/travel-walk.jpg", macroOrigin: "58% 56%" },
  "weekender-pet-carrier": { room: "/images/travel-walk.jpg", macroOrigin: "52% 48%" },
  "boucle-orthopedic-bed": { room: "/images/lounge-cushion.jpg", macroOrigin: "52% 50%" },
  "slatted-oak-dog-crate": { room: "/images/refill-crate.jpg", macroOrigin: "42% 55%" },
  "sisal-sleeve-refill-pack": { room: "/images/monolith-sisal.jpg", macroOrigin: "50% 50%" },
};

export function getProductGallery(product: Product): GalleryView[] {
  const detail = ALT_DETAIL_MAP[product.id];
  const roomImg = detail?.room ?? ROOM_CONTEXT_MAP[product.category];
  return [
    {
      id: "hero",
      kind: "photo",
      label: { en: "01 · Studio Angle", ar: "٠١ · زاوية الاستوديو" },
      caption: {
        en: "Front 3/4 architectural studio view in natural UAE daylight.",
        ar: "لقطة استوديو معمارية أمامية في إضاءة النهار الطبيعية.",
      },
      image: product.image,
    },
    {
      id: "macro",
      kind: "macro",
      label: { en: "02 · Material Close-Up", ar: "٠٢ · تفاصيل الخامة" },
      caption: {
        en: "Surface weave, glaze, and joinery tolerances engineered for tile & humidity.",
        ar: "نسيج السطح والطلاء وجودة النجارة المصممة للبلاط والرطوبة.",
      },
      image: product.image,
      focalOrigin: detail?.macroOrigin ?? "50% 50%",
    },
    {
      id: "room",
      kind: "room",
      label: { en: "03 · Room Context", ar: "٠٣ · داخل الشقة" },
      caption: {
        en: "Styled in scale inside a sunlit Abu Dhabi & Dubai apartment setting.",
        ar: "منسّقة بمقياسها الحقيقي داخل شقة مشمسة في أبوظبي ودبي.",
      },
      image: roomImg,
    },
    {
      id: "blueprint",
      kind: "blueprint",
      label: { en: "04 · Blueprint Spec", ar: "٠٤ · المخطط والأبعاد" },
      caption: {
        en: "Architectural elevation, exact millimeter footprint & UAE deposit-safe specs.",
        ar: "مخطط معماري بالأبعاد الدقيقة ومواصفات حماية التأمين.",
      },
    },
  ];
}

export const APARTMENT_PALETTES: ApartmentPalette[] = [
  {
    id: "travertine",
    name: { en: "Travertine / Sand", ar: "ترافرتين / رملي" },
    subtitle: {
      en: "Warm desert-neutral stoneware, walnut, bouclé & raw sisal",
      ar: "خزف رملي دافئ، خشب الجوز، قماش بوكلية وسيزال طبيعي",
    },
    swatches: [
      {
        label: { en: "Travertine Sand", ar: "رملي ترافرتين" },
        token: "var(--swatch-sand)",
        finish: "sand",
      },
      {
        label: { en: "Walnut", ar: "جوز طبيعي" },
        token: "var(--swatch-walnut)",
        finish: "walnut",
      },
    ],
    uaeHomes: {
      en: "Curved desert-neutral living rooms across Dubai Hills & Yas Island",
      ar: "غرف معيشة دافئة بدرجات الصحراء في دبي هيلز وجزيرة ياس",
    },
    pilotMix: "50%",
  },
  {
    id: "alabaster",
    name: { en: "Alabaster", ar: "مرمر أبيض" },
    subtitle: {
      en: "Matte white ceramic, brushed steel, stone & high-density felt",
      ar: "سيراميك أبيض مطفي، فولاذ مصقول، حجر ولباد عالي الكثافة",
    },
    swatches: [
      {
        label: { en: "Alabaster", ar: "مرمر أبيض" },
        token: "var(--swatch-alabaster)",
        finish: "alabaster",
      },
      {
        label: { en: "Matte Sisal", ar: "سيزال مطفي" },
        token: "var(--swatch-sisal)",
        finish: "sisal",
      },
    ],
    uaeHomes: {
      en: "Sleek towers in Downtown Dubai, Dubai Marina, Saadiyat & Al Raha Beach",
      ar: "الأبراج الحديثة في وسط مدينة دبي ومارينا والسعديات وشاطئ الراحة",
    },
    pilotMix: "35%",
  },
  {
    id: "olive",
    name: { en: "Olive / Ash", ar: "زيتوني / دردار" },
    subtitle: {
      en: "Muted olive glaze, pale birch/ash wood, woven sisal & linen",
      ar: "طلاء زيتوني هادئ، خشب دردار فاتح، سيزال منسوج وكتان",
    },
    swatches: [
      {
        label: { en: "Muted Olive", ar: "زيتوني هادئ" },
        token: "var(--swatch-olive)",
        finish: "olive",
      },
      {
        label: { en: "Light Ash", ar: "دردار فاتح" },
        token: "var(--swatch-ash)",
        finish: "ash",
      },
    ],
    uaeHomes: {
      en: "Sunlit plant-filled JVC, Al Reem Island & townhouse layouts",
      ar: "شقق مضيئة بالنباتات في قرية جميرا الدائرية وجزيرة الريم",
    },
    pilotMix: "15%",
  },
];

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: "credenza-litter-box",
    sku: "MQR-10",
    number: 10,
    name: {
      en: "Credenza Litter Box",
      ar: "خزانة رمل بشرائح البلوط",
    },
    shortDesc: {
      en: "Slatted walnut & oak vented entryway console concealing litter hardware completely.",
      ar: "كونسول مدخل بشرائح الجوز والبلوط مع تهوية خلفية لإخفاء حوض الرمل بالكامل.",
    },
    category: "litter",
    priceAed: 1290,
    phase: "phase2",
    featuredSpan: "wide",
    image: "/images/credenza-litter.jpg",
    finishes: ["walnut", "alabaster", "ash", "sand"],
    dimensions: "92 × 48 × 54 cm · Flat-pack KD joinery",
    uaeFix: {
      en: "Rear ventilation louvers prevent humid coastal odor buildup; integrated sisal exit trap catches stray granules off glossy porcelain.",
      ar: "فتحات تهوية خلفية تمنع احتباس الرطوبة الساحلية مع حصيرة سيزال مدمجة لحجز حبيبات الرمل.",
    },
    refillNote: {
      en: "Fits replaceable interior sisal liner + dust-free tofu litter refills.",
      ar: "متوافقة مع بطانات السيزال القابلة للاستبدال ورمل التوفو الخالي من الغبار.",
    },
    depositSafe: true,
  },
  {
    id: "monolith-sisal-post",
    sku: "MQR-01",
    number: 1,
    name: {
      en: "Monolith Sofa-Corner Sisal Table",
      ar: "طاولة زاوية الأريكة بسيزال قابل للتبديل",
    },
    shortDesc: {
      en: "Solid walnut armrest shield + coffee perch wrapped in replaceable Velcro sisal.",
      ar: "طاولة جانبية من خشب الجوز تحمي زاوية الأريكة بلوحة سيزال لاصقة قابلة للاستبدال.",
    },
    category: "living",
    priceAed: 760,
    phase: "batch1",
    featuredSpan: "wide",
    image: "/images/monolith-sisal.jpg",
    finishes: ["walnut", "sisal", "ash", "sand"],
    dimensions: "54 × 32 × 58 cm · Adjustable height risers",
    uaeFix: {
      en: "Shields bouclé and linen sofa corners from claw damage under Dubai Law No. 26 deposit rules. Zero wall drilling required.",
      ar: "تحمي أرائك البوكلية والكتان من الخدوش للحفاظ على مبلغ التأمين بدون أي حفر في الجدران.",
    },
    refillNote: {
      en: "Swap worn Velcro sisal sleeves in 10 seconds — AED 89 per 2-pack.",
      ar: "بدّل غلاف السيزال اللاصق خلال ١٠ ثوانٍ — ٨٩ درهماً لعبوة من قطعتين.",
    },
    depositSafe: true,
  },
  {
    id: "tilted-stoneware-feeder",
    sku: "MQR-03",
    number: 3,
    name: {
      en: "Tilted 15° Stoneware Feeder",
      ar: "وعاء خزفي مائل بزاوية ١٥ درجة",
    },
    shortDesc: {
      en: "Heavy, whisker-friendly ergonomic stoneware glazed in UAE travertine & alabaster.",
      ar: "وعاء خزفي ثقيل مريح للشوارب مطلي بدرجات الترافرتين والمرمر الأبيض.",
    },
    category: "dining",
    priceAed: 135,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/tilted-bowls-only.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "14.5 × 14.5 × 12 cm · 780g weighted base",
    uaeFix: {
      en: "Weighted 780g stoneware will not skate across glossy marble or porcelain apartment tiles.",
      ar: "قاعدة خزفية بوزن ٧٨٠ غرام تمنع الانزلاق على بلاط الرخام والبورسلان اللامع.",
    },
    depositSafe: true,
  },
  {
    id: "no-drill-window-hammock",
    sku: "MQR-06",
    number: 6,
    name: {
      en: "No-Drill High-Rise Window Hammock",
      ar: "أرجوحة نافذة فولاذية بدون حفر",
    },
    shortDesc: {
      en: "Matte charcoal steel + oat wool-felt perch rated to 15 kg on tinted tower glass.",
      ar: "هيكل فولاذي فحمي ولباد صوفي يتحمل ١٥ كغ على زجاج الأبراج المعزول.",
    },
    category: "vertical",
    priceAed: 319,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/window-hammock-only.jpg",
    finishes: ["sand", "alabaster", "olive", "sisal"],
    dimensions: "52 × 36 × 28 cm · 15 kg static load",
    uaeFix: {
      en: "Zero floor footprint, zero wall holes. Stress-tested 72 hours on UV-tinted UAE glass under AC/sun thermal swings.",
      ar: "لا تشغل أي مساحة أرضية ولا تحتاج ثقوباً. مختبرة ٧٢ ساعة على زجاج الأبراج تحت حرارة الشمس والتكييف.",
    },
    depositSafe: true,
  },
  {
    id: "open-top-litter-basin",
    sku: "MQR-04",
    number: 4,
    name: {
      en: "High-Wall Matte Litter Basin + Steel Scoop",
      ar: "حوض رمل عالي الجدران مع مغرفة فولاذية",
    },
    shortDesc: {
      en: "Architectural matte alabaster splash-guard basin with brushed stainless scoop.",
      ar: "حوض مفتوح بجدران عالية مانعة للتناثر بلون المرمر المطفي مع مغرفة ستانلس ستيل.",
    },
    category: "litter",
    priceAed: 289,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/litter-basin.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "56 × 40 × 26 cm · Zero electronic sensors",
    uaeFix: {
      en: "High splash walls eliminate litter scatter without fragile motors or humid-climate sensor failures.",
      ar: "جدران عالية تمنع تناثر الرمل دون تعقيدات المحركات أو أعطال الحساسات في الأجواء الرطبة.",
    },
    refillNote: {
      en: "Pair with dust-free tofu litter pouches for zero white paw tracks.",
      ar: "يُنسّق مع رمل التوفو الخالي من الغبار لتفادي آثار الأقدام على البلاط.",
    },
    depositSafe: true,
  },
  {
    id: "sculptural-lounge-scratcher",
    sku: "MQR-05",
    number: 5,
    name: {
      en: "Flat-Pack Lounge Cushion & Wave Scratcher",
      ar: "أريكة خدش منحوتة مع وسادة بوكلية",
    },
    shortDesc: {
      en: "High-density virgin-pulp wave scratcher with replaceable core — zero paper dust.",
      ar: "مقعد خدش منحوت من لب الورق عالي الكثافة بقلب قابل للاستبدال بدون غبار.",
    },
    category: "living",
    priceAed: 199,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/wave-scratcher.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "62 × 28 × 24 cm · Replaceable inner core",
    uaeFix: {
      en: "Compressed virgin pulp with water-soluble starch glue prevents messy cardboard flakes on travertine.",
      ar: "لب ورق نقي عالي الكثافة بغراء نشوي آمن يمنع تناثر الفتات على أرضيات الترافرتين.",
    },
    refillNote: {
      en: "Refill inner corrugated core every 4–6 months without replacing the outer shell.",
      ar: "استبدل القلب الداخلي كل ٤ إلى ٦ أشهر مع الاحتفاظ بالهيكل الخارجي.",
    },
    depositSafe: true,
  },
  {
    id: "tufted-sisal-rug",
    sku: "MQR-02",
    number: 2,
    name: {
      en: "Tufted Graphic Sisal Floor/Wall Rug",
      ar: "بساط سيزال هندسي للأرضية أو الجدار",
    },
    shortDesc: {
      en: "Dead-flat woven 4.5 mm Kenya sisal scratch rug with non-slip latex backing.",
      ar: "بساط خدش مسطح من سيزال كيني بسماكة ٤.٥ مم مع ظهر مطاطي مانع للانزلاق.",
    },
    category: "living",
    priceAed: 169,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/sisal-rug.jpg",
    finishes: ["olive", "sand", "alabaster"],
    dimensions: "60 × 40 cm · Corner grommets included",
    uaeFix: {
      en: "Non-slip natural latex grips polished porcelain tile; can mount vertically with removable strips.",
      ar: "يثبت بإحكام على البورسلان اللامع ويمكن تثبيته على الجدار بشرائط قابلة للإزالة دون ضرر.",
    },
    depositSafe: true,
  },
  {
    id: "weighted-water-station",
    sku: "MQR-16",
    number: 16,
    name: {
      en: "Weighted Alabaster Water Station",
      ar: "محطة مياه خزفية صامتة بالمرمر",
    },
    shortDesc: {
      en: "Whisper-quiet matte alabaster ceramic fountain built for dry AC apartment seasons.",
      ar: "نافورة مياه خزفية صامتة تماماً بلون المرمر المطفي مصممة لأجواء التكييف الجافة.",
    },
    category: "dining",
    priceAed: 285,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/water-station.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "21 × 21 × 13 cm · 1.8 L · <24 dB pump",
    uaeFix: {
      en: "Encourages hydration during 24/7 UAE AC summers; glazed ceramic resists biofilm far better than plastic.",
      ar: "تشجع على شرب الماء خلال موسم التكييف المستمر، والخزف المصقول يمنع تراكم البكتيريا.",
    },
    depositSafe: true,
  },
  {
    id: "raised-lip-silicone-mat",
    sku: "MQR-08",
    number: 8,
    name: {
      en: "Raised-Lip Matte Silicone Mat",
      ar: "مفرش سيليكون مطفي بحافة مرتفعة",
    },
    shortDesc: {
      en: "FDA/LFGB food-grade warm greige mat with 6 mm perimeter spill dam.",
      ar: "مفرش سيليكون غذائي آمن بدرجة محايدة وحافة مرتفعة ٦ مم لمنع انسكاب الماء.",
    },
    category: "dining",
    priceAed: 79,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/silicone-mat.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "48 × 30 × 0.6 cm · Dishwasher safe",
    uaeFix: {
      en: "Stops water rings and kibble oil stains on marble floors before handover inspection.",
      ar: "يمنع بقع الماء والزيت على أرضيات الرخام للحفاظ على لمعان الشقة عند التسليم.",
    },
    depositSafe: true,
  },
  {
    id: "airtight-walnut-canister",
    sku: "MQR-09",
    number: 9,
    name: {
      en: "Airtight Stoneware & Walnut Canister",
      ar: "وعاء حفظ طعام خزفي بغطاء جوز محكم",
    },
    shortDesc: {
      en: "Countertop kibble vault with silicone gasket seal and solid walnut lid.",
      ar: "حاوية أنيقة لسطح المطبخ بختم سيليكون محكم وغطاء من خشب الجوز الطبيعي.",
    },
    category: "dining",
    priceAed: 179,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/walnut-canister.jpg",
    finishes: ["sand", "alabaster", "olive", "walnut"],
    dimensions: "15 × 15 × 21 cm · 2.4 L capacity",
    uaeFix: {
      en: "Replaces noisy plastic kibble bags on open-plan kitchens; silicone seal blocks coastal humidity.",
      ar: "تغني عن أكياس الطعام البلاستيكية في المطابخ المفتوحة وتمنع رطوبة الساحل من إفساد الطعام.",
    },
    depositSafe: true,
  },
  {
    id: "wall-mount-nap-shelf",
    sku: "MQR-12",
    number: 12,
    name: {
      en: "Wall-Mount Birch Nap Shelf",
      ar: "رف استرخاء جداري من خشب البتولا",
    },
    shortDesc: {
      en: "Modular architectural perch with concealed steel brackets & swappable felt pad.",
      ar: "رف معماري معياري بدعامات فولاذية مخفية ووسادة لباد قابلة للتبديل.",
    },
    category: "vertical",
    priceAed: 279,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/wall-nap-shelf.jpg",
    finishes: ["sand", "alabaster", "ash", "walnut"],
    dimensions: "46 × 26 × 14 cm · Villa & owner-occupier",
    uaeFix: {
      en: "Swappable top felt pads match Travertine, Alabaster, and Olive palettes seamlessly.",
      ar: "وسائد لباد علوية قابلة للتبديل تتناغم مع لوحات الترافرتين والمرمر والزيتوني.",
    },
    depositSafe: false,
  },
  {
    id: "botanical-teaser-wand",
    sku: "MQR-11",
    number: 11,
    name: {
      en: "Wooden Botanical Teaser Wand",
      ar: "عصا لعب خشبية بشرابة كتان طبيعية",
    },
    shortDesc: {
      en: "Turned pale ash rod with detachable natural linen tassel & refill loop.",
      ar: "عصا من خشب الدردار المصقول مع شرابة كتان طبيعي قابلة للفك والتجديد.",
    },
    category: "living",
    priceAed: 79,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/teaser-wand.jpg",
    finishes: ["sand", "alabaster", "ash"],
    dimensions: "44 cm solid ash rod · Linen pendant",
    uaeFix: {
      en: "Looks like a sculptural interior object even when left resting on your coffee table.",
      ar: "تصميم هادئ يبدو كقطعة ديكور أنيقة حتى عند تركه على طاولة القهوة.",
    },
    refillNote: {
      en: "Swap detachable linen pendants without throwing away the wood wand.",
      ar: "جدّد الشرابات القابلة للفك دون الحاجة لاستبدال العصا الخشبية.",
    },
    depositSafe: true,
  },
  {
    id: "monochrome-walk-kit",
    sku: "MQR-07",
    number: 7,
    name: {
      en: "Monochrome Waterproof Walk Kit",
      ar: "طقم مشي مقاوم للماء بلون موحّد",
    },
    shortDesc: {
      en: "Wipe-clean matte silicone collar, harness & leash built for UAE dust and heat.",
      ar: "طوق وحزام ومقود من السيليكون المطفي سهل المسح ومصمم لغبار وحرارة الإمارات.",
    },
    category: "travel",
    priceAed: 319,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/walk-kit.jpg",
    finishes: ["olive", "sand", "sisal"],
    dimensions: "S / M · Matte coated brass hardware",
    uaeFix: {
      en: "Zero fabric odor retention after humid evening walks on the Corniche or Marina promenade.",
      ar: "لا يحتفظ بالروائح أو الرمل بعد نزهات المساء على الكورنيش أو ممشى المارينا.",
    },
    depositSafe: true,
  },
  {
    id: "weekender-pet-carrier",
    sku: "MQR-15",
    number: 15,
    name: {
      en: "Canvas & Leather Weekender Carrier",
      ar: "حقيبة سفر للحيوانات من الكانفاس والجلد",
    },
    shortDesc: {
      en: "Cabin-ready architectural tote with hidden breathable mesh panels.",
      ar: "حقيبة أنيقة تشبه حقائب السفر الفاخرة بشبكات تهوية مخفية ومناسبة للعيادة والفنادق.",
    },
    category: "travel",
    priceAed: 549,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/weekender-carrier.jpg",
    finishes: ["sand", "alabaster", "olive", "walnut"],
    dimensions: "44 × 24 × 29 cm · Up to 8 kg",
    uaeFix: {
      en: "Built for vet visits, UAE staycations, and expat cabin travel without screaming plastic kennel.",
      ar: "مصممة لزيارات العيادة وعطلات الفنادق وسفر المقيمين دون مظهر الأقفاص البلاستيكية.",
    },
    depositSafe: true,
  },
  {
    id: "boucle-orthopedic-bed",
    sku: "MQR-14",
    number: 14,
    name: {
      en: "Structured Bouclé Orthopedic Bed",
      ar: "سرير طبي من قماش البوكلية المنظّم",
    },
    shortDesc: {
      en: "Chambered memory-foam architectural cushion with machine-washable bouclé cover.",
      ar: "وسادة طبية مقسّمة بغطاء بوكلية قابل للغسل في الغسالة يحافظ على شكله المعماري.",
    },
    category: "living",
    priceAed: 629,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/boucle-bed.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "68 × 52 × 18 cm · Washable zip cover",
    uaeFix: {
      en: "Matches residential UAE bouclé sofas so your pet bed blends directly into the floor plan.",
      ar: "يطابق خامة أرائك البوكلية السكنية ليندمج السرير بسلاسة في تصميم الغرفة.",
    },
    depositSafe: true,
  },
  {
    id: "slatted-oak-dog-crate",
    sku: "MQR-13",
    number: 13,
    name: {
      en: "Slatted Oak Side-Table Crate",
      ar: "قفص طاولة جانبية بشرائح البلوط",
    },
    shortDesc: {
      en: "Eliminates wire cages — clear acrylic gate + flat-pack solid/veneered oak frame.",
      ar: "بديل معماري للأقفاص المعدنية ببوابة أكريليك شفافة وإطار بلوط أنيق للسلالات الصغيرة.",
    },
    category: "living",
    priceAed: 1890,
    phase: "phase2",
    featuredSpan: "wide",
    image: "/images/oak-crate.jpg",
    finishes: ["walnut", "alabaster", "ash"],
    dimensions: "76 × 54 × 62 cm · Small indoor breeds",
    uaeFix: {
      en: "Doubles as a functional bedroom nightstand or living-room end table in compact Dubai apartments.",
      ar: "يؤدي وظيفة طاولة جانبية أو كومودينو أنيق داخل شقق دبي وأبوظبي المدمجة.",
    },
    depositSafe: true,
  },
  {
    id: "sisal-sleeve-refill-pack",
    sku: "MQR-RF1",
    number: 17,
    name: {
      en: "Velcro Sisal Sleeve Refill (2-Pack) + Tofu Liner",
      ar: "عبوة تجديد أغلفة السيزال اللاصقة (قطعتان)",
    },
    shortDesc: {
      en: "Repeat-life replacement sleeves for Monolith Table & Sisal Mats — zero furniture waste.",
      ar: "أغلفة سيزال كيني بديلة لطاولة زاوية الأريكة والبساط — تجديد فوري بدون هدر للأثاث.",
    },
    category: "refills",
    priceAed: 89,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/sisal-refills.jpg",
    finishes: ["sisal", "sand", "olive"],
    dimensions: "2 × 4.5 mm Kenya sisal sleeves · Heavy Velcro",
    uaeFix: {
      en: "Ships flat across Abu Dhabi & Dubai within 24h; subscribe via WhatsApp or cart for 15% off every 60 days.",
      ar: "شحن مسطح خلال ٢٤ ساعة في أبوظبي ودبي، مع خصم ١٥٪ عند التجديد التلقائي كل ٦٠ يوماً.",
    },
    refillNote: {
      en: "Compatible with MQR-01, MQR-02, and Tier 3 Deposit-Saver Suite.",
      ar: "متوافق مع طاولة زاوية الأريكة ومجموعة حماية التأمين.",
    },
    depositSafe: true,
  },
];

export const KIT_TIERS: KitTier[] = [
  {
    id: "day1",
    tierBadge: { en: "Tier 1 · Welcome", ar: "الفئة ١ · بداية اليوم الأول" },
    name: { en: "The Day-1 Edit", ar: "مجموعة اليوم الأول" },
    subtitle: {
      en: "Interior-grade starter kit replacing plastic bowls and loose scratch pads.",
      ar: "مجموعة انطلاق بمواد ديكور فاخرة بدلاً من البلاستيك التقليدي.",
    },
    priceAed: 325,
    compareAtAed: 383,
    role: {
      en: "Gift & New-Move-In Wedge",
      ar: "مثالية للانتقال الجديد والإهداء",
    },
    image: "/images/welcome-kit.jpg",
    includes: [
      {
        en: "Elevated 15° Tilted Ceramic Bowl (780g)",
        ar: "وعاء خزفي مائل بزاوية ١٥ درجة (٧٨٠ غ)",
      },
      {
        en: "Raised-Lip Matte Silicone Feeding Mat (6 mm spill dam)",
        ar: "مفرش سيليكون مطفي بحافة مرتفعة ٦ مم",
      },
      {
        en: "Flat-Pack Tufted Graphic Sisal Floor/Wall Rug",
        ar: "بساط سيزال هندسي مسطح للأرضية أو الجدار",
      },
      {
        en: 'Printed "First 30 Days in a UAE Apartment" Guide Card',
        ar: 'بطاقة دليل "أول ٣٠ يوماً في شقة بالإمارات" المطبوعة',
      },
    ],
    refillAddonPriceAed: 76,
    refillAddonLabel: {
      en: "Add 60-day Sisal Refill Plan (Save 15%)",
      ar: "أضف خطة تجديد السيزال كل ٦٠ يوماً (وفّر ١٥٪)",
    },
  },
  {
    id: "signature",
    tierBadge: { en: "Tier 2 · Studio Hero", ar: "الفئة ٢ · الأكثر طلباً" },
    name: { en: "Apartment Signature", ar: "مجموعة توقيع الشقة" },
    subtitle: {
      en: "Solves the 3 ugliest living-room eyesores — bowl, litter tray, and scratcher — in one palette.",
      ar: "تحل أكثر ٣ عناصر تشوه غرفة المعيشة — الوعاء وحوض الرمل والخداشة — في لوحة ألوان واحدة.",
    },
    priceAed: 749,
    compareAtAed: 950,
    popular: true,
    role: {
      en: "Complete Living-Room Reset",
      ar: "إعادة ضبط كاملة لغرفة المعيشة",
    },
    image: "/images/lounge-cushion.jpg",
    includes: [
      {
        en: "Everything in The Day-1 Edit (Bowl, Mat, Sisal Rug, UAE Guide)",
        ar: "كل ما في مجموعة اليوم الأول (الوعاء والمفرش والبساط والدليل)",
      },
      {
        en: "Open-Top High-Wall Matte Alabaster Litter Basin + Brushed Steel Scoop",
        ar: "حوض رمل عالي الجدران بلون المرمر مع مغرفة فولاذية مصقولة",
      },
      {
        en: "Sculptural Corrugated Wave Lounge Scratcher (low-dust virgin pulp)",
        ar: "أريكة خدش منحوتة من لب الورق عالي الكثافة بدون غبار",
      },
      {
        en: "Turned Ash Botanical Teaser Wand with Detachable Linen Tassel",
        ar: "عصا لعب من خشب الدردار بشرابة كتان قابلة للتبديل",
      },
    ],
    refillAddonPriceAed: 119,
    refillAddonLabel: {
      en: "Add 60-day Sisal + Tofu Litter Refill Plan (Save 15%)",
      ar: "أضف خطة تجديد السيزال ورمل التوفو كل ٦٠ يوماً (وفّر ١٥٪)",
    },
  },
  {
    id: "deposit-saver",
    tierBadge: { en: "Tier 3 · Villa & Flagship", ar: "الفئة ٣ · حماية التأمين" },
    name: { en: "Deposit-Saver Suite", ar: "جناح حماية التأمين" },
    subtitle: {
      en: "Rent-safe architectural protection engineered around Dubai Law No. 26 Art. 21.",
      ar: "حماية معمارية آمنة للإيجار مصممة وفقاً للمادة ٢١ من قانون إيجار دبي رقم ٢٦.",
    },
    priceAed: 1449,
    compareAtAed: 1799,
    role: {
      en: "Flagship Rent-Safe Anchor",
      ar: "المجموعة الرئيسية لحماية الأريكة والتأمين",
    },
    image: "/images/refill-crate.jpg",
    includes: [
      {
        en: "Everything in Apartment Signature (7 matched pieces)",
        ar: "كل ما في مجموعة توقيع الشقة (٧ قطع متناسقة)",
      },
      {
        en: "Your choice of Monolith Sofa-Corner Table OR No-Drill Window Hammock",
        ar: "اختيارك بين طاولة زاوية الأريكة أو أرجوحة النافذة بدون حفر",
      },
      {
        en: "2-Pack Spare Velcro Sisal Refill Pads (zero-waste swap)",
        ar: "عبوة قطعتين احتياطيتين من أغلفة السيزال اللاصقة",
      },
      {
        en: "Priority 24h Abu Dhabi & Dubai White-Glove Drop",
        ar: "توصيل سريع خلال ٢٤ ساعة في أبوظبي ودبي",
      },
    ],
    choiceOptions: [
      {
        id: "sofa-table",
        label: {
          en: "Monolith Sofa-Corner Sisal Table",
          ar: "طاولة زاوية الأريكة بالسيزال",
        },
        detail: {
          en: "Solid walnut shield protecting bouclé armrests",
          ar: "حماية من خشب الجوز لأذرع أرائك البوكلية",
        },
      },
      {
        id: "window-hammock",
        label: {
          en: "No-Drill Steel & Felt Window Hammock",
          ar: "أرجوحة نافذة فولاذية بدون حفر",
        },
        detail: {
          en: "15 kg load · zero floor footprint on tower glass",
          ar: "تتحمل ١٥ كغ دون استهلاك أي مساحة أرضية",
        },
      },
    ],
    refillAddonPriceAed: 119,
    refillAddonLabel: {
      en: "Lock Quarterly Sisal + Liner Refill Club (Save 15%)",
      ar: "اشترك في نادي تجديد السيزال والبطانات الفصلي (وفّر ١٥٪)",
    },
  },
];

export const RESIDENT_QUOTES: ResidentQuote[] = [
  {
    id: "q1",
    quote: {
      en: "Our landlord inspected the Marina apartment last week. The bouclé corner was untouched because the walnut table took every single scratch.",
      ar: "عاين المالك شقتنا في المارينا الأسبوع الماضي. زاوية الأريكة بقيت سليمة تماماً لأن طاولة الجوز استقبلت كل الخدوش.",
    },
    resident: { en: "Nadia K.", ar: "نادية ك." },
    neighborhood: { en: "Dubai Marina · Tower 42", ar: "دبي مارينا · برج ٤٢" },
    petBreed: { en: "British Shorthair (Miso)", ar: "بريتش شورتهير (ميسو)" },
    kitUsed: { en: "Deposit-Saver Suite", ar: "جناح حماية التأمين" },
    palette: "travertine",
    tiltDeg: -2,
    image: "/images/monolith-sisal.jpg",
  },
  {
    id: "q2",
    quote: {
      en: "First time a cat litter setup did not embarrass me when guests walked into the hallway. Zero plastic glare, zero spilled granules on travertine.",
      ar: "أول مرة لا أشعر بالحرج من زاوية الرمل عند دخول الضيوف. لا بلاستيك رخيص ولا حبيبات متناثرة على الترافرتين.",
    },
    resident: { en: "Tariq & Reem A.", ar: "طارق وريم أ." },
    neighborhood: { en: "Al Raha Beach · Abu Dhabi", ar: "شاطئ الراحة · أبوظبي" },
    petBreed: { en: "Persian × 2", ar: "قطتان شيرازيتان" },
    kitUsed: { en: "Apartment Signature", ar: "مجموعة توقيع الشقة" },
    palette: "alabaster",
    tiltDeg: 1.8,
    image: "/images/credenza-litter.jpg",
  },
  {
    id: "q3",
    quote: {
      en: "The tilted ceramic bowl is heavy enough that he finally stopped pushing dinner across our glossy porcelain floor at 6 AM.",
      ar: "الوعاء الخزفي المائل ثقيل بما يكفي ليوقف انزلاق طبق الطعام على البورسلان اللامع كل صباح في السادسة.",
    },
    resident: { en: "Maryam Z.", ar: "مريم ز." },
    neighborhood: { en: "Al Reem Island · Abu Dhabi", ar: "جزيرة الريم · أبوظبي" },
    petBreed: { en: "Arabian Mau", ar: "ماو عربي" },
    kitUsed: { en: "The Day-1 Edit", ar: "مجموعة اليوم الأول" },
    palette: "olive",
    tiltDeg: -1.4,
    image: "/images/stoneware-feeder.jpg",
  },
];
