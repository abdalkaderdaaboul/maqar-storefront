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
  badge: BilingualText;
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
    name: { en: "Travertine Sand", ar: "ترافرتين رملي" },
    cssVar: "var(--swatch-sand)",
  },
  alabaster: {
    name: { en: "Alabaster", ar: "ألاباستر" },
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
    name: { en: "Solid Walnut", ar: "خشب جوز" },
    cssVar: "var(--swatch-walnut)",
  },
  sisal: {
    name: { en: "Matte Black Sisal", ar: "أسود مطفي" },
    cssVar: "var(--swatch-sisal)",
  },
};

/**
 * Returns the dedicated studio product photograph for the selected finish.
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
  "botanical-teaser-wand": { room: "/images/welcome-kit.jpg", macroOrigin: "58% 60%" },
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
        ar: "لقطة واضحة للقطعة بضوء النهار الطبيعي، باللون اللي اخترته.",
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
        ar: "هيك بتطلع بمقاسها الحقيقي جوّا شقق أبو ظبي ودبي.",
      },
      image: roomImg,
    },
    {
      id: "blueprint",
      kind: "blueprint",
      label: { en: "04 · Blueprint Spec", ar: "٠٤ · القياسات" },
      caption: {
        en: "Architectural elevation, exact millimeter footprint & rent-safe specs.",
        ar: "القياسات الدقيقة مع مقارنة بحجم القط وتفاصيل حماية التأمين.",
      },
    },
  ];
}

export const APARTMENT_PALETTES: ApartmentPalette[] = [
  {
    id: "travertine",
    name: { en: "Travertine Sand", ar: "ترافرتين رملي" },
    subtitle: {
      en: "Warm neutrals, pale stone floors, and soft bouclé upholstery.",
      ar: "درجات دافية وبيج ناعم بتلبق بالرخام الفاتح والكنب البوكليه.",
    },
    swatches: [
      {
        label: { en: "Travertine Sand", ar: "ترافرتين رملي" },
        token: "var(--swatch-sand)",
        finish: "sand",
      },
      {
        label: { en: "Solid Walnut", ar: "خشب جوز" },
        token: "var(--swatch-walnut)",
        finish: "walnut",
      },
    ],
    uaeHomes: {
      en: "Warm neutrals, pale stone floors, and soft bouclé upholstery.",
      ar: "درجات دافية وبيج ناعم بتلبق بالرخام الفاتح والكنب البوكليه.",
    },
    badge: { en: "Most Popular", ar: "الأكثر طلباً" },
  },
  {
    id: "alabaster",
    name: { en: "Alabaster", ar: "ألاباستر" },
    subtitle: {
      en: "Crisp off-whites, cool stone, and brushed steel for bright high-rise towers.",
      ar: "أبيض مطفي ورمادي هادي وستيل ناعم للأبراج المودرن.",
    },
    swatches: [
      {
        label: { en: "Alabaster", ar: "ألاباستر" },
        token: "var(--swatch-alabaster)",
        finish: "alabaster",
      },
      {
        label: { en: "Matte Black Sisal", ar: "أسود مطفي" },
        token: "var(--swatch-sisal)",
        finish: "sisal",
      },
    ],
    uaeHomes: {
      en: "Crisp off-whites, cool stone, and brushed steel for bright high-rise towers.",
      ar: "أبيض مطفي ورمادي هادي وستيل ناعم للأبراج المودرن.",
    },
    badge: { en: "Modern Towers", ar: "للأبراج المودرن" },
  },
  {
    id: "olive",
    name: { en: "Olive & Ash", ar: "زيتوني وخشب فاتح" },
    subtitle: {
      en: "Pale ash wood, raw sisal, and muted greens for plant-filled rooms.",
      ar: "خشب طبيعي، سيزال خام، ولمسة خضار للبيوت المليانة زرع.",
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
      en: "Pale ash wood, raw sisal, and muted greens for plant-filled rooms.",
      ar: "خشب طبيعي، سيزال خام، ولمسة خضار للبيوت المليانة زرع.",
    },
    badge: { en: "Plant-Filled Rooms", ar: "للبيوت المليانة زرع" },
  },
];

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: "credenza-litter-box",
    sku: "MQR-10",
    number: 10,
    name: {
      en: "Credenza Litter Box",
      ar: "خزانة الليتر الخشبية — Credenza",
    },
    shortDesc: {
      en: "Slatted walnut and oak doors hide the litter tray completely in your hallway or bathroom. Fits our woven entry mat and low-dust tofu litter refills.",
      ar: "كونسول من خشب الجوز والبلّوط بشرائح تهوية بيخبّي صندوق الرمل بالكامل بالممر أو الحمّام، وبيجي جاهز لفرشة السيزال ورمل التوفو اللي ما بيغبّر.",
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
      en: "Fits replaceable interior sisal liner + low-dust tofu litter refills.",
      ar: "بيجي جاهز لفرشة السيزال اللي بتتبدّل ورمل التوفو اللي ما بيغبّر.",
    },
    depositSafe: true,
  },
  {
    id: "monolith-sisal-post",
    sku: "MQR-01",
    number: 1,
    name: {
      en: "Monolith Sofa-Corner Table",
      ar: "طاولة مونوليث لزاوية الكنباية",
    },
    shortDesc: {
      en: "Tucks right against your sofa arm to hold your coffee and take every scratch. Peel off a worn Velcro sisal panel and press on a fresh one in ten seconds (AED 89 per 2-pack).",
      ar: "بتقعد بالضبط جنب إيد الكنباية — بتحط عليها فنجان القهوة وبتحمي القماش من الخربشة. بس يستهلك السيزال، بتبدّله بالـ Velcro بعشر ثواني (٨٩ درهم للقطعتين).",
    },
    category: "living",
    priceAed: 760,
    phase: "batch1",
    featuredSpan: "wide",
    image: "/images/monolith-sisal.jpg",
    finishes: ["walnut", "sisal", "ash", "sand"],
    dimensions: "54 × 32 × 58 cm · Adjustable height risers",
    uaeFix: {
      en: "Shields bouclé and linen sofa corners from claw damage with zero wall drilling required.",
      ar: "بتحمي زوايا الكنباية البوكليه والكتّان من الخربشة بدون ولا برغي بالحيط.",
    },
    refillNote: {
      en: "Peel off a worn Velcro sisal panel and press on a fresh one in ten seconds — AED 89 per 2-pack.",
      ar: "بس يستهلك السيزال بتبدّله بالـ Velcro بعشر ثواني — ٨٩ درهم للقطعتين.",
    },
    depositSafe: true,
  },
  {
    id: "tilted-stoneware-feeder",
    sku: "MQR-03",
    number: 3,
    name: {
      en: "Tilted 15° Stoneware Bowl",
      ar: "الصحن الحجري المايل ١٥°",
    },
    shortDesc: {
      en: "Wide, shallow, and heavy enough to stay put on slick tile. Easy on sensitive whiskers and finished in a matte glaze.",
      ar: "واسع ومسطّح ما بيضايق شوارب القط، ووزنه تقيل كفاية عشان يضل ثابت عالبلاط وقت الأكل.",
    },
    category: "dining",
    priceAed: 135,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/tilted-bowls-only.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "14.5 × 14.5 × 12 cm · 780g weighted base",
    uaeFix: {
      en: "Weighted 780g matte stoneware stays right where you set it on polished marble and porcelain floors.",
      ar: "وزنه ٧٨٠ غرام يعني مستحيل يزحلق أو يدفشه قطّك عالبورسلان والرخام اللمّاع.",
    },
    depositSafe: true,
  },
  {
    id: "no-drill-window-hammock",
    sku: "MQR-06",
    number: 6,
    name: {
      en: "No-Drill Window Hammock",
      ar: "أرجوحة الشباك بدون حفر",
    },
    shortDesc: {
      en: "A matte charcoal steel frame and thick wool-felt bed that stick straight onto apartment glass—zero screws, holds up to 15 kg.",
      ar: "إطار ستيل أسود مطفي وفرشة لباد صوفي ناعم بتركب مباشرة عالقزاز بدون ولا برغي، ومجرّبة تتحمّل لحد ١٥ كغ.",
    },
    category: "vertical",
    priceAed: 319,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/window-hammock-only.jpg",
    finishes: ["sand", "alabaster", "olive", "sisal"],
    dimensions: "52 × 36 × 28 cm · 15 kg static load",
    uaeFix: {
      en: "Zero floor clutter, zero wall holes. Tested on hot UAE tower glass through afternoon sun and indoor AC.",
      ar: "ما بتاخد مساحة من الأرض وبدون ولا برغي. مجرّبة ع قزاز الأبراج تحت شمس الضهر والمكيّف.",
    },
    depositSafe: true,
  },
  {
    id: "open-top-litter-basin",
    sku: "MQR-04",
    number: 4,
    name: {
      en: "High-Wall Matte Litter Basin + Steel Scoop",
      ar: "حوض الليتر العالي + مجرفة ستيل",
    },
    shortDesc: {
      en: "Tall matte off-white sides stop stray litter from spraying across your floor, with a brushed stainless scoop hooked cleanly on the side.",
      ar: "جوانب عالية بلون أبيض مطفي بتمنع الرمل يطير لبرا، ومعها مجرفة ستيل أنيقة بتتعلّق عالجنب بكل ترتيب.",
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
      ar: "جوانب عالية بتمنع الرمل يتنطّور عالأرض بدون وجع راس المواتير والحساسات.",
    },
    refillNote: {
      en: "Pair with low-dust tofu litter pouches for cleaner stone floors.",
      ar: "استعمل معه رمل التوفو اللي ما بيغبّر لأرضية أنضف دايماً.",
    },
    depositSafe: true,
  },
  {
    id: "sculptural-lounge-scratcher",
    sku: "MQR-05",
    number: 5,
    name: {
      en: "Curved Wave Lounge Scratcher",
      ar: "سرير ومخربش الموجة الكرتوني",
    },
    shortDesc: {
      en: "Dense virgin corrugated board that skips the usual cardboard confetti. Swap out the inner core every four to six months and keep the outer shell.",
      ar: "كرتون مضغوط وعالي الكثافة ما بيترك فتافيت بكل البيت. بتغيّر القلب الداخلي كل ٤ لـ ٦ شهور وبتحافظ عالإطار الخارجي.",
    },
    category: "living",
    priceAed: 199,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/wave-scratcher.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "62 × 28 × 24 cm · Replaceable inner core",
    uaeFix: {
      en: "Compressed virgin pulp skips messy cardboard confetti on smooth stone and porcelain floors.",
      ar: "كرتون نقي وعالي الكثافة ما بيترك فتافيت عالبلاط بالصالون.",
    },
    refillNote: {
      en: "Swap out the inner core every four to six months and keep the outer shell.",
      ar: "بتغيّر القلب الداخلي كل ٤ لـ ٦ شهور وبتحافظ عالإطار الخارجي.",
    },
    depositSafe: true,
  },
  {
    id: "tufted-sisal-rug",
    sku: "MQR-02",
    number: 2,
    name: {
      en: "Woven Graphic Sisal Rug",
      ar: "سجادة السيزال المنسوجة",
    },
    shortDesc: {
      en: "Flat-woven 4.5 mm Kenya sisal backed with non-slip latex so it lies steady on stone floors, plus corner grommets if you want to hang it.",
      ar: "سيزال كيني طبيعي بسماكة ٤.٥ مم مع طبقة سفلية ما بتزحلق عالرخام، وحلقات بالزوايا إذا حبيت تعلّقها عالحيط.",
    },
    category: "living",
    priceAed: 169,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/sisal-rug.jpg",
    finishes: ["olive", "sand", "alabaster"],
    dimensions: "60 × 40 cm · Corner grommets included",
    uaeFix: {
      en: "Non-slip natural latex lies steady on polished marble and porcelain tile.",
      ar: "طبقة سفلية طبيعية ما بتزحلق عالبورسلان والرخام اللمّاع.",
    },
    depositSafe: true,
  },
  {
    id: "weighted-water-station",
    sku: "MQR-16",
    number: 16,
    name: {
      en: "Matte Alabaster Water Fountain",
      ar: "نافورة الميّ السيراميك",
    },
    shortDesc: {
      en: "Quiet, steady ceramic water flow that encourages drinking through dry AC summers, with no loud hum or glaring LED lights.",
      ar: "صوتها هادي جداً وبتشجّع قطّك يشرب ميّ أكتر بأجواء المكيّف الناشفة، بدون ضو مزعج ولا صوت مضخّة.",
    },
    category: "dining",
    priceAed: 285,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/water-station.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "21 × 21 × 13 cm · 1.8 L · <24 dB pump",
    uaeFix: {
      en: "Encourages drinking through dry UAE AC summers; matte glazed ceramic stays far cleaner than plastic.",
      ar: "بتشجّع قطّك يشرب ميّ بأجواء المكيّف الناشفة، والسيراميك أنضف بكتير من البلاستيك.",
    },
    depositSafe: true,
  },
  {
    id: "raised-lip-silicone-mat",
    sku: "MQR-08",
    number: 8,
    name: {
      en: "Raised-Lip Silicone Feeding Mat",
      ar: "مفرش السيليكون بحافة عالية",
    },
    shortDesc: {
      en: "Food-grade warm greige silicone bordered with a 6 mm edge to trap water drops and stray kibble before they mark glossy floors.",
      ar: "سيليكون آمن للأكل بلون رمادي دافي وحافة ٦ مم بتحبس الميّ وفتافيت الأكل قبل ما توصل للأرض.",
    },
    category: "dining",
    priceAed: 79,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/silicone-mat.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "48 × 30 × 0.6 cm · Dishwasher safe",
    uaeFix: {
      en: "Grips smooth tile and catches splashes before they reach marble or porcelain floors.",
      ar: "بيثبت عالبلاط الناعم وبيحبس أي طرطشة قبل ما توصل للأرض.",
    },
    depositSafe: true,
  },
  {
    id: "airtight-walnut-canister",
    sku: "MQR-09",
    number: 9,
    name: {
      en: "Airtight Stoneware & Walnut Canister",
      ar: "مرطبان الأكل الحجري بغطا جوز",
    },
    shortDesc: {
      en: "Keep dry food fresh right on the kitchen counter with a silicone-sealed walnut lid, instead of leaving crumpled kibble bags lying around.",
      ar: "خلّي أكل قطّك طازة ومرتّب عالرخامة بغطا خشب جوز محكم، وارتاح من منظر أكياس الدراي فود المكرمشة.",
    },
    category: "dining",
    priceAed: 179,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/walnut-canister.jpg",
    finishes: ["sand", "alabaster", "olive", "walnut"],
    dimensions: "15 × 15 × 21 cm · 2.4 L capacity",
    uaeFix: {
      en: "Silicone gasket seal locks out coastal humidity and replaces noisy kibble bags on open-plan counters.",
      ar: "ختم سيليكون محكم بيحمي الأكل من الرطوبة وبيخلّي رخامة المطبخ مرتّبة دايماً.",
    },
    depositSafe: true,
  },
  {
    id: "wall-mount-nap-shelf",
    sku: "MQR-12",
    number: 12,
    name: {
      en: "Birch Wall-Mount Nap Shelf",
      ar: "رفّ الغفوة الجداري من خشب البتولا",
    },
    shortDesc: {
      en: "Clean birch perch with hidden steel brackets and a swappable felt top pad—ideal for villas and owned apartments where drilling is fair game.",
      ar: "رفّ ناعم بزوايا مخفيّة ولبادة بتتبدّل — خيار ممتاز للفلل والشقق التملّك اللي مسموح فيها التثبيت عالحيط.",
    },
    category: "vertical",
    priceAed: 279,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/wall-nap-shelf.jpg",
    finishes: ["sand", "alabaster", "ash", "walnut"],
    dimensions: "46 × 26 × 14 cm · Villa & owner-occupier",
    uaeFix: {
      en: "Swappable top felt pad matches Travertine Sand, Alabaster, and Olive & Ash rooms cleanly.",
      ar: "لبادة بتتبدّل بسهولة وبتتنسّق مع ألوان صالونك للفلل والشقق التملّك.",
    },
    depositSafe: false,
  },
  {
    id: "botanical-teaser-wand",
    sku: "MQR-11",
    number: 11,
    name: {
      en: "Wooden Botanical Teaser Wand",
      ar: "عصاية اللعب الخشبية والكتّان",
    },
    shortDesc: {
      en: "Turned ash wood with a detachable linen tassel you won't mind leaving on the couch. Replace the tassel when it frays and keep the rod.",
      ar: "خشب طبيعي ناعم مع قطعة كتّان بتنفك وبتتبدّل بس تتعب — شكلها حلو حتى لو ضلّت عالكنباية.",
    },
    category: "living",
    priceAed: 79,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/teaser-wand.jpg",
    finishes: ["sand", "alabaster", "ash"],
    dimensions: "44 cm turned ash rod · Detachable linen tassel",
    uaeFix: {
      en: "Calm natural materials you won't feel the urge to hide when guests walk in.",
      ar: "خامات طبيعية هادية شكلها حلو حتى لو ضلّت عالكنباية قدام الضيوف.",
    },
    refillNote: {
      en: "Replace the detachable linen tassel when it frays and keep the ash rod.",
      ar: "قطعة الكتّان بتنفك وبتتبدّل لحالها وبتضل العصاية الخشب معك.",
    },
    depositSafe: true,
  },
  {
    id: "monochrome-walk-kit",
    sku: "MQR-07",
    number: 7,
    name: {
      en: "Waterproof Walk Set",
      ar: "طقم المشي المقاوم للميّ",
    },
    shortDesc: {
      en: "Matching matte silicone-coated collar, harness, and leash that rinse clean in seconds after sandy walks and humid nights.",
      ar: "طوق، هارنس، ورسن بنفس اللون المطفي ومغلّفين بسيليكون بينمسح بثواني بعد مشاوير الرمل والرطوبة.",
    },
    category: "travel",
    priceAed: 319,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/walk-kit.jpg",
    finishes: ["olive", "sand", "sisal"],
    dimensions: "S / M · Matte coated brass hardware",
    uaeFix: {
      en: "Rinses clean in seconds with zero fabric odor retention after humid Corniche or Marina walks.",
      ar: "بينمسح وبينغسل بثواني بدون ما يمسك ريحة أو رمل بعد مشاوير المسا.",
    },
    depositSafe: true,
  },
  {
    id: "weekender-pet-carrier",
    sku: "MQR-15",
    number: 15,
    name: {
      en: "Canvas & Leather Weekender Carrier",
      ar: "شنطة السفر القماش والجلد",
    },
    shortDesc: {
      en: "Built like a structured overnight bag with discreet breathable mesh—made for easier vet trips, staycations, and cabin flights.",
      ar: "شكلها متل شنطة ويكند أنيقة بس فيها شبك تهوية مخفي — مثالية لمشاوير البيطري، الستيكيشن، والسفر بالطيارة.",
    },
    category: "travel",
    priceAed: 549,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/weekender-carrier.jpg",
    finishes: ["sand", "alabaster", "olive", "walnut"],
    dimensions: "44 × 24 × 29 cm · Up to 8 kg",
    uaeFix: {
      en: "Structured overnight silhouette built for easier vet visits, UAE staycations, and cabin travel.",
      ar: "أنيقة وعملية لمشاوير البيطري والستيكيشن والسفر بدون شكل القفص البلاستيك.",
    },
    depositSafe: true,
  },
  {
    id: "boucle-orthopedic-bed",
    sku: "MQR-14",
    number: 14,
    name: {
      en: "Structured Bouclé Orthopedic Bed",
      ar: "فرشة البوكليه الطبية",
    },
    shortDesc: {
      en: "Supportive memory foam tucked inside a tailored, machine-washable bouclé cover that keeps its crisp sofa shape.",
      ar: "ميموري فوم مريح بغطا بوكليه بينفك وبينغسل بالغسالة وبيضل محافظ على شكله المرتّب بالصالون.",
    },
    category: "living",
    priceAed: 629,
    phase: "phase2",
    featuredSpan: "standard",
    image: "/images/boucle-bed.jpg",
    finishes: ["sand", "alabaster", "olive"],
    dimensions: "68 × 52 × 18 cm · Machine-washable zip cover",
    uaeFix: {
      en: "Holds its tailored sofa shape year after year and blends naturally alongside UAE bouclé seating.",
      ar: "بتضل ماسكة حالها وبتندمج بالصالون كأنها جزء من طقم الكنبايات.",
    },
    depositSafe: true,
  },
  {
    id: "slatted-oak-dog-crate",
    sku: "MQR-13",
    number: 13,
    name: {
      en: "Slatted Oak Side-Table Crate",
      ar: "بيت الكلاب الخشبي / طاولة جانبية",
    },
    shortDesc: {
      en: "Replaces cold wire cages with warm wood slats and a clear sliding door—a quiet den for small dogs and a real side table for you.",
      ar: "بديل راقي لأقفاص الحديد الباردة — خشب شرائح وباب شفاف سحاب، بيت هادي للكلاب الصغيرة وطاولة جانبية إلك.",
    },
    category: "living",
    priceAed: 1890,
    phase: "phase2",
    featuredSpan: "wide",
    image: "/images/oak-crate.jpg",
    finishes: ["walnut", "alabaster", "ash"],
    dimensions: "76 × 54 × 62 cm · Small indoor breeds",
    uaeFix: {
      en: "Doubles as a quiet living-room side table or bedroom nightstand in compact UAE apartments.",
      ar: "بتمشي كطاولة جانبية بالصالون أو جنب التخت بالشقق بدون شكل القفص الحديد.",
    },
    depositSafe: true,
  },
  {
    id: "sisal-sleeve-refill-pack",
    sku: "MQR-RF1",
    number: 17,
    name: {
      en: "Velcro Sisal Refill (2-Pack) + Liner",
      ar: "طقم غيار سيزال Velcro (قطعتين) + بطانة",
    },
    shortDesc: {
      en: "Two fresh natural sisal sleeves for your Monolith Table and floor mats, keeping the original woodwork sharp for years.",
      ar: "قطعتين سيزال طبيعي لطاولة مونوليث والسجادات عشان تضل قطعتك جديدة لسنين بدون ما ترمي الخشب.",
    },
    category: "refills",
    priceAed: 89,
    phase: "batch1",
    featuredSpan: "standard",
    image: "/images/sisal-refills.jpg",
    finishes: ["sisal", "sand", "olive"],
    dimensions: "2 × 4.5 mm Kenya sisal sleeves · Heavy Velcro",
    uaeFix: {
      en: "Next-day delivery across Abu Dhabi & Dubai; add to a 60-day refill plan to save 15%.",
      ar: "توصيل تاني يوم لأبو ظبي ودبي، ومع خطة كل ٦٠ يوم بتاخد خصم ١٥٪.",
    },
    refillNote: {
      en: "Fits MQR-01 Monolith Table, MQR-02 Sisal Rug, and Deposit-Saver Suite.",
      ar: "بيركب على طاولة مونوليث والسجادات وباقة حماية التأمين.",
    },
    depositSafe: true,
  },
];

export const KIT_TIERS: KitTier[] = [
  {
    id: "day1",
    tierBadge: { en: "Tier 1 · Welcome", ar: "الباقة ١ · اليوم الأول" },
    name: { en: "The Day-1 Edit", ar: "باقة اليوم الأول" },
    subtitle: {
      en: "Calm daily essentials replacing sliding plastic bowls and loose scratch pads from day one.",
      ar: "أساسيات أول يوم بألوان هادية بدال صحون البلاستيك الخفيفة والمخربش العشوائي.",
    },
    priceAed: 325,
    compareAtAed: 383,
    role: {
      en: "Your Configured Kit",
      ar: "باقتك الجاهزة",
    },
    image: "/images/welcome-kit.jpg",
    includes: [
      {
        en: "Tilted 15° Stoneware Bowl (780g)",
        ar: "الصحن الحجري المايل ١٥° (٧٨٠ غرام)",
      },
      {
        en: "Raised-Lip Silicone Feeding Mat (6 mm spill edge)",
        ar: "مفرش السيليكون بحافة عالية ٦ مم",
      },
      {
        en: "Woven Graphic Sisal Rug (non-slip latex backing)",
        ar: "سجادة السيزال المنسوجة بطبقة ما بتزحلق",
      },
      {
        en: "Our UAE Apartment Guide for the First 30 Days",
        ar: "دليل أول ٣٠ يوم بشقق الإمارات",
      },
    ],
    refillAddonPriceAed: 76,
    refillAddonLabel: {
      en: "60-Day Sisal Refill Plan (Save 15%)",
      ar: "خطة غيار السيزال كل ٦٠ يوم (خصم ١٥٪)",
    },
  },
  {
    id: "signature",
    tierBadge: { en: "Tier 2 · Most Popular", ar: "الباقة ٢ · الأكثر طلباً" },
    name: { en: "Apartment Signature", ar: "باقة الشقة الأساسية" },
    subtitle: {
      en: "Brings your cat's bowl, litter box, and scratcher into one cohesive palette from day one.",
      ar: "بتجمعلك صحن الأكل، حوض الليتر، والمخربش بنفس الألوان الهادية من أول يوم.",
    },
    priceAed: 749,
    compareAtAed: 950,
    popular: true,
    role: {
      en: "Your Configured Kit",
      ar: "باقتك الجاهزة",
    },
    image: "/images/lounge-cushion.jpg",
    includes: [
      {
        en: "Everything in The Day-1 Edit (Tilted Bowl, Silicone Mat, Sisal Rug, and our UAE Apartment Guide)",
        ar: "كل قطع باقة اليوم الأول (الصحن المايل، مفرش السيليكون، سجادة السيزال، ودليل أول ٣٠ يوم بشقق الإمارات)",
      },
      {
        en: "High-Wall Matte Litter Basin + Brushed Steel Scoop",
        ar: "حوض الليتر العالي باللون المطفي + مجرفة الستيل",
      },
      {
        en: "Curved Wave Lounge Scratcher (low-dust virgin board)",
        ar: "مخربش وسرير الموجة الكرتوني (قليل الغبرة)",
      },
      {
        en: "Turned Ash Botanical Teaser Wand with detachable linen tassel",
        ar: "عصاية اللعب الخشبية مع قطعة الكتّان",
      },
    ],
    refillAddonPriceAed: 119,
    refillAddonLabel: {
      en: "60-Day Sisal + Tofu Litter Plan (Save 15%)",
      ar: "خطة السيزال + رمل التوفو (خصم ١٥٪)",
    },
  },
  {
    id: "deposit-saver",
    tierBadge: { en: "Tier 3 · Full Apartment", ar: "الباقة ٣ · حماية التأمين" },
    name: { en: "Deposit-Saver Suite", ar: "باقة حماية التأمين" },
    subtitle: {
      en: "Complete rent-safe setup protecting sofa corners, tower glass, and your lease deposit.",
      ar: "تجهيز كامل وصديق للإيجار بيحمي زوايا الكنباية، القزاز، ومبلغ التأمين بدون ولا برغي.",
    },
    priceAed: 1449,
    compareAtAed: 1799,
    role: {
      en: "Your Configured Kit",
      ar: "باقتك الجاهزة",
    },
    image: "/images/refill-crate.jpg",
    includes: [
      {
        en: "Everything in Apartment Signature (7 color-matched pieces)",
        ar: "كل قطع باقة الشقة الأساسية (٧ قطع بنفس الألوان)",
      },
      {
        en: "Your choice of Monolith Sofa-Corner Table OR No-Drill Window Hammock",
        ar: "اختيارك بين طاولة مونوليث لزاوية الكنباية أو أرجوحة الشباك بدون حفر",
      },
      {
        en: "Velcro Sisal Refill (2-Pack) + Liner",
        ar: "طقم غيار سيزال Velcro (قطعتين) + بطانة",
      },
      {
        en: "Complimentary next-day delivery across Abu Dhabi & Dubai",
        ar: "توصيل مجاني تاني يوم لكل أبو ظبي ودبي",
      },
    ],
    choiceOptions: [
      {
        id: "sofa-table",
        label: {
          en: "Monolith Sofa-Corner Table",
          ar: "طاولة مونوليث لزاوية الكنباية",
        },
        detail: {
          en: "Solid walnut shield protecting bouclé armrests",
          ar: "بتقعد جنب إيد الكنباية وبتحمي القماش من الخربشة",
        },
      },
      {
        id: "window-hammock",
        label: {
          en: "No-Drill Window Hammock",
          ar: "أرجوحة الشباك بدون حفر",
        },
        detail: {
          en: "15 kg suction load · zero floor clutter on tower glass",
          ar: "تتحمّل ١٥ كغ عالقزاز بدون ولا برغي ولا مساحة أرضية",
        },
      },
    ],
    refillAddonPriceAed: 119,
    refillAddonLabel: {
      en: "60-Day Sisal + Tofu Litter Plan (Save 15%)",
      ar: "خطة السيزال + رمل التوفو (خصم ١٥٪)",
    },
  },
];

export const RESIDENT_QUOTES: ResidentQuote[] = [
  {
    id: "q1",
    quote: {
      en: "Our landlord inspected the apartment last week and the sofa corner didn’t have a single pull in it. Miso went straight for the walnut table on day one.",
      ar: "الأسبوع الماضي صاحب الشقة فحص البيت قبل التسليم، وزاوية الكنباية ما فيها ولا خربشة وحدة. ميسو حبّ طاولة الخشب من أول يوم.",
    },
    resident: { en: "Nadia K.", ar: "نادية ك." },
    neighborhood: { en: "Dubai Marina", ar: "دبي مارينا" },
    petBreed: { en: "British Shorthair (Miso)", ar: "بريتش شورت هير (ميسو)" },
    kitUsed: { en: "Deposit-Saver Suite", ar: "باقة حماية التأمين" },
    palette: "travertine",
    tiltDeg: -2,
    image: "/images/monolith-sisal.jpg",
  },
  {
    id: "q2",
    quote: {
      en: "First time I haven’t felt the urge to shut the hallway door when friends come over for dinner. Clean matte finish, and barely any litter ends up on the stone.",
      ar: "أول مرة ما بحس إني لازم سكّر باب الممر بس يجو رفقاتنا عالعشا. شكل مرتّب ونضيف، والرمل بطّل يتنطّور عالأرض.",
    },
    resident: { en: "Tariq & Reem A.", ar: "طارق وريم أ." },
    neighborhood: { en: "Al Raha Beach, Abu Dhabi", ar: "شاطئ الراحة، أبو ظبي" },
    petBreed: { en: "Two Persians", ar: "قطّين شيرازي" },
    kitUsed: { en: "Apartment Signature", ar: "باقة الشقة الأساسية" },
    palette: "alabaster",
    tiltDeg: 1.8,
    image: "/images/credenza-litter.jpg",
  },
  {
    id: "q3",
    quote: {
      en: "He used to push his old bowl halfway across the kitchen at 6 AM. The stoneware dish hasn’t moved an inch since we put it down.",
      ar: "كان كل يوم الساعة ٦ الصبح يزحّف صحنه لنص المطبخ. هالصحن الحجري من وقت ما حطّيناه ما تحرّك سنتي واحد.",
    },
    resident: { en: "Maryam Z.", ar: "مريم ز." },
    neighborhood: { en: "Al Reem Island, Abu Dhabi", ar: "جزيرة الريم، أبو ظبي" },
    petBreed: { en: "Arabian Mau", ar: "أربيان ماو" },
    kitUsed: { en: "The Day-1 Edit", ar: "باقة اليوم الأول" },
    palette: "olive",
    tiltDeg: -1.4,
    image: "/images/stoneware-feeder.jpg",
  },
];
