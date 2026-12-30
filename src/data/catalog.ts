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
  { name: BilingualText; cssVar: string }
> = {
  sand: {
    name: { en: "Travertine Sand", ar: "رملي ترافرتين" },
    cssVar: "var(--swatch-sand)",
  },
  alabaster: {
    name: { en: "Alabaster", ar: "مرمر أبيض" },
    cssVar: "var(--swatch-alabaster)",
  },
  olive: {
    name: { en: "Muted Olive", ar: "زيتوني هادي" },
    cssVar: "var(--swatch-olive)",
  },
  ash: {
    name: { en: "Light Ash", ar: "خشب فاتح" },
    cssVar: "var(--swatch-ash)",
  },
  walnut: {
    name: { en: "Solid Walnut", ar: "جوز طبيعي" },
    cssVar: "var(--swatch-walnut)",
  },
  sisal: {
    name: { en: "Matte Black Sisal", ar: "أسود مطفي" },
    cssVar: "var(--swatch-sisal)",
  },
};

/**
 * Returns the real masked studio product render for the selected finish,
 * changing ONLY the product surface while keeping the UAE room 100% untouched.
 */
export function getProductFinishImage(
  product: Product,
  finish: FinishId
): string {
  if (product.finishes.includes(finish)) {
    return `/images/variants/${product.id}-${finish}.jpg`;
  }
  return product.image;
}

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

export function getProductGallery(
  product: Product,
  finish?: FinishId
): GalleryView[] {
  const detail = ALT_DETAIL_MAP[product.id];
  const roomImg = detail?.room ?? ROOM_CONTEXT_MAP[product.category];
  const heroImg = finish ? getProductFinishImage(product, finish) : product.image;

  return [
    {
      id: "hero",
      kind: "photo",
      label: { en: "01 · Studio Angle", ar: "٠١ · الصورة الرئيسية" },
      caption: {
        en: "Front 3/4 architectural studio view in natural UAE daylight.",
        ar: "لقطة واضحة للقطعة بضوء النهار الطبيعي، باللون اللي نقّيته.",
      },
      image: heroImg,
    },
    {
      id: "macro",
      kind: "macro",
      label: { en: "02 · Material Close-Up", ar: "٠٢ · عن قريب" },
      caption: {
        en: "Surface weave, glaze, and joinery tolerances engineered for tile & humidity.",
        ar: "شوف تفاصيل الخامة والتشطيب عن قريب — معمولة للبلاط ورطوبة الجو.",
      },
      image: heroImg,
      focalOrigin: detail?.macroOrigin ?? "50% 50%",
    },
    {
      id: "room",
      kind: "room",
      label: { en: "03 · Room Context", ar: "٠٣ · بقلب البيت" },
      caption: {
        en: "Styled in scale inside a sunlit Abu Dhabi & Dubai apartment setting.",
        ar: "هيك بتطلع بمقاسها الحقيقي جوّا شقق أبوظبي ودبي.",
      },
      image: roomImg,
    },
    {
      id: "blueprint",
      kind: "blueprint",
      label: { en: "04 · Blueprint Spec", ar: "٠٤ · القياسات" },
      caption: {
        en: "Architectural elevation, exact millimeter footprint & UAE deposit-safe specs.",
        ar: "القياسات الدقيقة مع مقارنة بحجم البس وتفاصيل حماية التأمين.",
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
      ar: "خزف رملي دافي، خشب جوز، بوكلية وسيزال طبيعي",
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
      ar: "للصالونات الدافية بألوان الصحراء بدبي هيلز وجزيرة ياس",
    },
    pilotMix: "50%",
  },
  {
    id: "alabaster",
    name: { en: "Alabaster", ar: "مرمر أبيض" },
    subtitle: {
      en: "Matte white ceramic, brushed steel, stone & high-density felt",
      ar: "سيراميك أبيض مطفي، ستانلس مصقول، حجر ولباد تقيل",
    },
    swatches: [
      {
        label: { en: "Alabaster", ar: "مرمر أبيض" },
        token: "var(--swatch-alabaster)",
        finish: "alabaster",
      },
      {
        label: { en: "Matte Sisal", ar: "أسود مطفي" },
        token: "var(--swatch-sisal)",
        finish: "sisal",
      },
    ],
    uaeHomes: {
      en: "Sleek towers in Downtown Dubai, Dubai Marina, Saadiyat & Al Raha Beach",
      ar: "للأبراج المودرن بداون تاون دبي والمارينا والسعديات وشاطئ الراحة",
    },
    pilotMix: "35%",
  },
  {
    id: "olive",
    name: { en: "Olive / Ash", ar: "زيتوني / خشب فاتح" },
    subtitle: {
      en: "Muted olive glaze, pale birch/ash wood, woven sisal & linen",
      ar: "زيتوني هادي، خشب فاتح، سيزال منسوج وكتان طبيعي",
    },
    swatches: [
      {
        label: { en: "Muted Olive", ar: "زيتوني هادي" },
        token: "var(--swatch-olive)",
        finish: "olive",
      },
      {
        label: { en: "Light Ash", ar: "خشب فاتح" },
        token: "var(--swatch-ash)",
        finish: "ash",
      },
    ],
    uaeHomes: {
      en: "Sunlit plant-filled JVC, Al Reem Island & townhouse layouts",
      ar: "للشقق المشمسة اللي فيها زرع بـ JVC وجزيرة الريم والتاون هاوس",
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
      ar: "خزانة الليتر بوكس الخشبية",
    },
    shortDesc: {
      en: "Slatted walnut & oak vented entryway console concealing litter hardware completely.",
      ar: "كونسول مرتّب للمدخل بشرائح جوز وبلوط وتهوية من ورا، بخبّي حوض الرمل عن العين بالمرّة.",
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
      ar: "فتحات التهوية الخلفية ما بتحبس الريحة برطوبة الساحل، وحصيرة السيزال عند المدخل بتمسك الرمل قبل ما يطلع عالبورسلان.",
    },
    refillNote: {
      en: "Fits replaceable interior sisal liner + dust-free tofu litter refills.",
      ar: "بتركب عليها بطانة السيزال اللي بتتبدّل ورمل التوفو اللي ما بطلّع غبرة.",
    },
    depositSafe: true,
  },
  {
    id: "monolith-sisal-post",
    sku: "MQR-01",
    number: 1,
    name: {
      en: "Monolith Sofa-Corner Sisal Table",
      ar: "طاولة زاوية الكنباية بالسيزال",
    },
    shortDesc: {
      en: "Solid walnut armrest shield + coffee perch wrapped in replaceable Velcro sisal.",
      ar: "طاولة جانبية من خشب الجوز بتحضن طرف الكنباية وتحميها بلوحة سيزال بتتفك وبتتبدّل بلحظة.",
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
      ar: "بتحمي كنبايات البوكلية والكتان من الخربشة لحتى ما ينخصم شي من تأمينك، وبلا أي حفر بالحيط.",
    },
    refillNote: {
      en: "Swap worn Velcro sisal sleeves in 10 seconds — AED 89 per 2-pack.",
      ar: "بس يهتري السيزال بتفكّه وبتلزّق غيره بـ ١٠ ثواني — ٨٩ د.إ لقطعتين.",
    },
    depositSafe: true,
  },
  {
    id: "tilted-stoneware-feeder",
    sku: "MQR-03",
    number: 3,
    name: {
      en: "Tilted 15° Stoneware Feeder",
      ar: "صحن خزف مايل ١٥ درجة",
    },
    shortDesc: {
      en: "Heavy, whisker-friendly ergonomic stoneware glazed in UAE travertine & alabaster.",
      ar: "صحن خزف تقيل ومريح لرقبة وشوارب البس، بألوان الترافرتين والمرمر والزيتوني.",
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
      ar: "وزنه ٧٨٠ غرام يعني مستحيل يزحلق أو يدفشه البس عالرخام والبورسلان اللامع.",
    },
    depositSafe: true,
  },
  {
    id: "no-drill-window-hammock",
    sku: "MQR-06",
    number: 6,
    name: {
      en: "No-Drill High-Rise Window Hammock",
      ar: "أرجوحة شباك بلا حفر",
    },
    shortDesc: {
      en: "Matte charcoal steel + oat wool-felt perch rated to 15 kg on tinted tower glass.",
      ar: "فولاذ مطفي ولباد صوفي بيثبتوا ع زجاج الشباك، بيتحمّل ١٥ كيلو ومثالي للأبراج.",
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
      ar: "لا بتاخد مساحة من الأرض ولا بدها مسامير. مجرّبة ٧٢ ساعة ع زجاج الأبراج تحت شمس الإمارات والمكيّف.",
    },
    depositSafe: true,
  },
  {
    id: "open-top-litter-basin",
    sku: "MQR-04",
    number: 4,
    name: {
      en: "High-Wall Matte Litter Basin + Steel Scoop",
      ar: "حوض رمل عالي مع مجرفة ستانلس",
    },
    shortDesc: {
      en: "Architectural matte alabaster splash-guard basin with brushed stainless scoop.",
      ar: "حوض مفتوح بجوانب عالية تمنع طرطشة الرمل، بلون مطفي رايق ومعه مجرفة ستانلس ستيل.",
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
      ar: "جوانبه العالية بتوقف بعثرة الرمل بلا وجع راس المواتير والحساسات اللي بتخرب من الرطوبة.",
    },
    refillNote: {
      en: "Pair with dust-free tofu litter pouches for zero white paw tracks.",
      ar: "استعمل معه رمل التوفو الخالي من الغبرة لتخلص من طبعات الرجلين عالبلاط.",
    },
    depositSafe: true,
  },
  {
    id: "sculptural-lounge-scratcher",
    sku: "MQR-05",
    number: 5,
    name: {
      en: "Flat-Pack Lounge Cushion & Wave Scratcher",
      ar: "كرسي خدش مموّج من كرتون مضغوط",
    },
    shortDesc: {
      en: "High-density virgin-pulp wave scratcher with replaceable core — zero paper dust.",
      ar: "قطعة ديكور وكرسي خربشة بنفس الوقت، كرتون مضغوط تقيل ما بفتفت وبقلبه حشوة بتتبدّل.",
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
      ar: "كرتون نقي عالي الكثافة وغراء آمن، يعني ما بتلاقي فتافيت مبعثرة عأرضية الصالون.",
    },
    refillNote: {
      en: "Refill inner corrugated core every 4–6 months without replacing the outer shell.",
      ar: "بتبدّل القلب الداخلي كل ٤ إلى ٦ شهور وبتضل القطعة الخارجية متل الجديدة.",
    },
    depositSafe: true,
  },
  {
    id: "tufted-sisal-rug",
    sku: "MQR-02",
    number: 2,
    name: {
      en: "Tufted Graphic Sisal Floor/Wall Rug",
      ar: "سجادة خربشة سيزال للأرض أو الحيط",
    },
    shortDesc: {
      en: "Dead-flat woven 4.5 mm Kenya sisal scratch rug with non-slip latex backing.",
      ar: "سجادة سيزال كيني مسطّحة بسماكة ٤.٥ مم بتثبت عالأرض بظهر مطاطي ما بيتزحلق.",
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
      ar: "بتمسك منيح عالبورسلان اللامع، وبتقدر تعلّقها عالحيط بلزّاق بينشال بلا ما يعلّم.",
    },
    depositSafe: true,
  },
  {
    id: "weighted-water-station",
    sku: "MQR-16",
    number: 16,
    name: {
      en: "Weighted Alabaster Water Station",
      ar: "نافورة مي خزفية صامتة",
    },
    shortDesc: {
      en: "Whisper-quiet matte alabaster ceramic fountain built for dry AC apartment seasons.",
      ar: "نافورة خزف مطفي هادية عالآخر بلا صوت، بتشجّع البس يشرب مي أكتر بجو المكيّف.",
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
      ar: "أساسية بصيف الإمارات والمكيّف الشغّال ٢٤ ساعة، والخزف أنضف بكتير من البلاستيك.",
    },
    depositSafe: true,
  },
  {
    id: "raised-lip-silicone-mat",
    sku: "MQR-08",
    number: 8,
    name: {
      en: "Raised-Lip Matte Silicone Mat",
      ar: "مفرش سيليكون مطفي بحافة عالية",
    },
    shortDesc: {
      en: "FDA/LFGB food-grade warm greige mat with 6 mm perimeter spill dam.",
      ar: "مفرش سيليكون طري بدرجة هادية وحافة عالية ٦ مم بتحبس أي مي أو أكل بينكب.",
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
      ar: "بحمي الرخام من بقع المي والزيت، وبتفوت عالجلاية دغري.",
    },
    depositSafe: true,
  },
  {
    id: "airtight-walnut-canister",
    sku: "MQR-09",
    number: 9,
    name: {
      en: "Airtight Stoneware & Walnut Canister",
      ar: "مرطبان أكل خزفي بغطا جوز محكم",
    },
    shortDesc: {
      en: "Countertop kibble vault with silicone gasket seal and solid walnut lid.",
      ar: "بدل أكياس الدراي فود ع رخامة المطبخ — مرطبان خزف بغطا جوز وختم سيليكون بحفظ الأكل طازة.",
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
      ar: "برّتب منظر المطبخ المفتوح وختم السيليكون بمنع رطوبة الجو تطرّي الأكل.",
    },
    depositSafe: true,
  },
  {
    id: "wall-mount-nap-shelf",
    sku: "MQR-12",
    number: 12,
    name: {
      en: "Wall-Mount Birch Nap Shelf",
      ar: "رف قعدة عالحيط من خشب البتولا",
    },
    shortDesc: {
      en: "Modular architectural perch with concealed steel brackets & swappable felt pad.",
      ar: "رف خشب مرتّب بيتعلّق عالحيط بحوامل مخفية ووسادة لباد بتتفك وبتتبدّل.",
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
      ar: "ممتاز للفلل وملاك الشقق، ووسادة اللباد فوقه بتتنسّق مع ألوان بيتك.",
    },
    depositSafe: false,
  },
  {
    id: "botanical-teaser-wand",
    sku: "MQR-11",
    number: 11,
    name: {
      en: "Wooden Botanical Teaser Wand",
      ar: "عصاية لعب خشبية بشرابة كتان",
    },
    shortDesc: {
      en: "Turned pale ash rod with detachable natural linen tassel & refill loop.",
      ar: "عصاية خشب فاتح وشرابة كتان طبيعي — شكلها حلو حتى لو تركتها ع طاولة القهوة.",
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
      ar: "ما في داعي تخبّيها بالدرج — شكلها هادي وبيليق بالصالون.",
    },
    refillNote: {
      en: "Swap detachable linen pendants without throwing away the wood wand.",
      ar: "الشرابة بتتفك وبتتبدّل لحالها بدون ما ترمي العصاية الخشب.",
    },
    depositSafe: true,
  },
  {
    id: "monochrome-walk-kit",
    sku: "MQR-07",
    number: 7,
    name: {
      en: "Monochrome Waterproof Walk Kit",
      ar: "طقم مشي سيليكون ضد المي والغبرة",
    },
    shortDesc: {
      en: "Wipe-clean matte silicone collar, harness & leash built for UAE dust and heat.",
      ar: "طوق وحبل مشي من سيليكون مطفي بلون واحد، بتمسحه بمسحة وحدة بعد المشوار.",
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
      ar: "ما بمسك ريحة ولا رمل بعد مشوار المساء عالكورنيش أو ممشى المارينا.",
    },
    depositSafe: true,
  },
  {
    id: "weekender-pet-carrier",
    sku: "MQR-15",
    number: 15,
    name: {
      en: "Canvas & Leather Weekender Carrier",
      ar: "شنطة سفر كانفاس وجلد للقطط والكلاب",
    },
    shortDesc: {
      en: "Cabin-ready architectural tote with hidden breathable mesh panels.",
      ar: "شكلها متل شنطة سفر مرتّبة وفيها شبك تهوية مخفي — للعيادة والفنادق والسفر.",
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
      ar: "أخيراً مشوار العيادة أو الفندق بدون قفص البلاستيك اللي بحرجك باللوبي.",
    },
    depositSafe: true,
  },
  {
    id: "boucle-orthopedic-bed",
    sku: "MQR-14",
    number: 14,
    name: {
      en: "Structured Bouclé Orthopedic Bed",
      ar: "فرشة نوم طبية بقماش بوكلية",
    },
    shortDesc: {
      en: "Chambered memory-foam architectural cushion with machine-washable bouclé cover.",
      ar: "فرشة ميموري فوم بتحافظ ع شكلها وما بتفش، وبوجه بوكلية بسحّاب بينغسل بالغسالة.",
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
      ar: "نفس خامة كنبايات البوكلية بالبيت، فبتندمج بالصالون كأنها جزء من الطقم.",
    },
    depositSafe: true,
  },
  {
    id: "slatted-oak-dog-crate",
    sku: "MQR-13",
    number: 13,
    name: {
      en: "Slatted Oak Side-Table Crate",
      ar: "طاولة جانبية وبيت كلاب بشرائح البلوط",
    },
    shortDesc: {
      en: "Eliminates wire cages — clear acrylic gate + flat-pack solid/veneered oak frame.",
      ar: "ودّع الأقفاص الحديد بالصالون — طاولة بلوط بباب أكريليك شفاف للسلالات الصغيرة.",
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
      ar: "بتمشي كطاولة جنب الكنباية أو كومودينو بغرفة النوم بالشقق الصغيرة.",
    },
    depositSafe: true,
  },
  {
    id: "sisal-sleeve-refill-pack",
    sku: "MQR-RF1",
    number: 17,
    name: {
      en: "Velcro Sisal Sleeve Refill (2-Pack) + Tofu Liner",
      ar: "عبوة تبديل أغلفة السيزال (قطعتين)",
    },
    shortDesc: {
      en: "Repeat-life replacement sleeves for Monolith Table & Sisal Mats — zero furniture waste.",
      ar: "أغلفة سيزال كيني جاهزة للتبديل ع طاولة الكنباية والسجادة — جدّدهم بدال ما ترمي القطعة.",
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
      ar: "بتوصلك مسطّحة خلال ٢٤ ساعة بأبوظبي ودبي، ومع اشتراك الـ ٦٠ يوم بتاخد خصم ١٥٪.",
    },
    refillNote: {
      en: "Compatible with MQR-01, MQR-02, and Tier 3 Deposit-Saver Suite.",
      ar: "بتركب ع طاولة زاوية الكنباية والسجادة وبكج حماية التأمين.",
    },
    depositSafe: true,
  },
];

export const KIT_TIERS: KitTier[] = [
  {
    id: "day1",
    tierBadge: { en: "Tier 1 · Welcome", ar: "الفئة ١ · بداية مرتّبة" },
    name: { en: "The Day-1 Edit", ar: "بكج أول يوم" },
    subtitle: {
      en: "Interior-grade starter kit replacing plastic bowls and loose scratch pads.",
      ar: "بكج بداية بخامات ديكور فخمة بدال صحون البلاستيك والكراتين العشوائية.",
    },
    priceAed: 325,
    compareAtAed: 383,
    role: {
      en: "Gift & New-Move-In Wedge",
      ar: "ممتاز للانتقال الجديد أو كهدية مرتّبة",
    },
    image: "/images/welcome-kit.jpg",
    includes: [
      {
        en: "Elevated 15° Tilted Ceramic Bowl (780g)",
        ar: "صحن خزف مايل ١٥ درجة وتقيل (٧٨٠ غ)",
      },
      {
        en: "Raised-Lip Matte Silicone Feeding Mat (6 mm spill dam)",
        ar: "مفرش سيليكون مطفي بحافة عالية ٦ مم",
      },
      {
        en: "Flat-Pack Tufted Graphic Sisal Floor/Wall Rug",
        ar: "سجادة خربشة سيزال مسطّحة للأرض أو الحيط",
      },
      {
        en: 'Printed "First 30 Days in a UAE Apartment" Guide Card',
        ar: 'بطاقة دليل "أول ٣٠ يوم بشقة بالإمارات" المطبوعة',
      },
    ],
    refillAddonPriceAed: 76,
    refillAddonLabel: {
      en: "Add 60-day Sisal Refill Plan (Save 15%)",
      ar: "فعّل تبديل السيزال كل ٦٠ يوم (وفّر ١٥٪)",
    },
  },
  {
    id: "signature",
    tierBadge: { en: "Tier 2 · Studio Hero", ar: "الفئة ٢ · الأكثر طلباً" },
    name: { en: "Apartment Signature", ar: "بكج الصالون الأساسي" },
    subtitle: {
      en: "Solves the 3 ugliest living-room eyesores — bowl, litter tray, and scratcher — in one palette.",
      ar: "بحلّلك أبشع ٣ شغلات بالصالون — الصحن والليتر بوكس والخداشة — كلهم بنفس اللون وبكبسة وحدة.",
    },
    priceAed: 749,
    compareAtAed: 950,
    popular: true,
    role: {
      en: "Complete Living-Room Reset",
      ar: "ترتيب كامل لزاوية الصالون",
    },
    image: "/images/lounge-cushion.jpg",
    includes: [
      {
        en: "Everything in The Day-1 Edit (Bowl, Mat, Sisal Rug, UAE Guide)",
        ar: "كل شي موجود ببكج أول يوم (الصحن والمفرش والسجادة والدليل)",
      },
      {
        en: "Open-Top High-Wall Matte Alabaster Litter Basin + Brushed Steel Scoop",
        ar: "حوض رمل عالي بلون مطفي رايق مع مجرفة ستانلس ستيل",
      },
      {
        en: "Sculptural Corrugated Wave Lounge Scratcher (low-dust virgin pulp)",
        ar: "كرسي خدش مموّج من كرتون مضغوط ما بفتفت",
      },
      {
        en: "Turned Ash Botanical Teaser Wand with Detachable Linen Tassel",
        ar: "عصاية لعب خشبية بشرابة كتان بتتبدّل",
      },
    ],
    refillAddonPriceAed: 119,
    refillAddonLabel: {
      en: "Add 60-day Sisal + Tofu Litter Refill Plan (Save 15%)",
      ar: "فعّل تبديل السيزال ورمل التوفو كل ٦٠ يوم (وفّر ١٥٪)",
    },
  },
  {
    id: "deposit-saver",
    tierBadge: { en: "Tier 3 · Villa & Flagship", ar: "الفئة ٣ · حماية التأمين" },
    name: { en: "Deposit-Saver Suite", ar: "بكج حماية التأمين" },
    subtitle: {
      en: "Rent-safe architectural protection engineered around Dubai Law No. 26 Art. 21.",
      ar: "حماية كاملة للكنباية والشقّة بدون حفر، معمول خصيصاً لقانون إيجار دبي ٢٦.",
    },
    priceAed: 1449,
    compareAtAed: 1799,
    role: {
      en: "Flagship Rent-Safe Anchor",
      ar: "أقوى بكج لحماية الكنباية والتأمين",
    },
    image: "/images/refill-crate.jpg",
    includes: [
      {
        en: "Everything in Apartment Signature (7 matched pieces)",
        ar: "كل شي ببكج الصالون الأساسي (٧ قطع متناسقة)",
      },
      {
        en: "Your choice of Monolith Sofa-Corner Table OR No-Drill Window Hammock",
        ar: "اختيارك بين طاولة زاوية الكنباية أو أرجوحة الشباك بلا حفر",
      },
      {
        en: "2-Pack Spare Velcro Sisal Refill Pads (zero-waste swap)",
        ar: "قطعتين سيزال احتياط بتبدّلهم متى ما احتجت",
      },
      {
        en: "Priority 24h Abu Dhabi & Dubai White-Glove Drop",
        ar: "أولوية توصيل خلال ٢٤ ساعة لأبوظبي ودبي",
      },
    ],
    choiceOptions: [
      {
        id: "sofa-table",
        label: {
          en: "Monolith Sofa-Corner Sisal Table",
          ar: "طاولة زاوية الكنباية بالسيزال",
        },
        detail: {
          en: "Solid walnut shield protecting bouclé armrests",
          ar: "بتغطي طرف الكنباية البوكلية وبتحميه من الخربشة",
        },
      },
      {
        id: "window-hammock",
        label: {
          en: "No-Drill Steel & Felt Window Hammock",
          ar: "أرجوحة شباك فولاذ ولباد بلا حفر",
        },
        detail: {
          en: "15 kg load · zero floor footprint on tower glass",
          ar: "بتتحمّل ١٥ كيلو وبلا ما تاخد شبر من الأرض",
        },
      },
    ],
    refillAddonPriceAed: 119,
    refillAddonLabel: {
      en: "Lock Quarterly Sisal + Liner Refill Club (Save 15%)",
      ar: "اشترك بتبديل السيزال والبطانات كل ٣ شهور (وفّر ١٥٪)",
    },
  },
];

export const RESIDENT_QUOTES: ResidentQuote[] = [
  {
    id: "q1",
    quote: {
      en: "Our landlord inspected the Marina apartment last week. The bouclé corner was untouched because the walnut table took every single scratch.",
      ar: "المالك شاف الشقّة بالمارينا الأسبوع الماضي. طرف الكنباية البوكلية ضلّ متل الجديد لأن طاولة الجوز أخدت كل الخربشة.",
    },
    resident: { en: "Nadia K.", ar: "نادية ك." },
    neighborhood: { en: "Dubai Marina · Tower 42", ar: "دبي مارينا · برج ٤٢" },
    petBreed: { en: "British Shorthair (Miso)", ar: "بريتش شورتهير (ميسو)" },
    kitUsed: { en: "Deposit-Saver Suite", ar: "بكج حماية التأمين" },
    palette: "travertine",
    tiltDeg: -2,
    image: "/images/monolith-sisal.jpg",
  },
  {
    id: "q2",
    quote: {
      en: "First time a cat litter setup did not embarrass me when guests walked into the hallway. Zero plastic glare, zero spilled granules on travertine.",
      ar: "أول مرّة ما بستحي من زاوية الليتر بوكس لما يفوتوا ضيوف عالمدخل. لا بلاستيك بشع ولا رمل مبعثر عالبلاط.",
    },
    resident: { en: "Tariq & Reem A.", ar: "طارق وريم أ." },
    neighborhood: { en: "Al Raha Beach · Abu Dhabi", ar: "شاطئ الراحة · أبوظبي" },
    petBreed: { en: "Persian × 2", ar: "بستين شيرازيات" },
    kitUsed: { en: "Apartment Signature", ar: "بكج الصالون الأساسي" },
    palette: "alabaster",
    tiltDeg: 1.8,
    image: "/images/credenza-litter.jpg",
  },
  {
    id: "q3",
    quote: {
      en: "The tilted ceramic bowl is heavy enough that he finally stopped pushing dinner across our glossy porcelain floor at 6 AM.",
      ar: "الصحن المايل تقيل منيح، أخيراً بطّل يدفش أكله عالبورسلان اللامع كل يوم الساعة ٦ الصبح.",
    },
    resident: { en: "Maryam Z.", ar: "مريم ز." },
    neighborhood: { en: "Al Reem Island · Abu Dhabi", ar: "جزيرة الريم · أبوظبي" },
    petBreed: { en: "Arabian Mau", ar: "ماو عربي" },
    kitUsed: { en: "The Day-1 Edit", ar: "بكج أول يوم" },
    palette: "olive",
    tiltDeg: -1.4,
    image: "/images/stoneware-feeder.jpg",
  },
];
