// ─────────────────────────────────────────────────────────────
//  Project data — every page is generated from this file.
//  Prices are indicative ("أسعار استرشادية") — update when the
//  developer sends new price lists.
// ─────────────────────────────────────────────────────────────

export type ArtVariant = "tower" | "lagoon" | "residence" | "mall" | "launch";

export type Unit = {
  name: string;
  latin: string;
  image?: string;
  imageNote?: string; // small caption on the image (e.g. reference photo from another project)
  chips: string[];
  priceLabel: string; // e.g. "يبدأ من"
  price: string; // e.g. "4,400,000 ج.م"
  note?: string;
};

export type Tile = { title: string; latin: string; image?: string; imageNote?: string; text: string };

export type Project = {
  slug: string; // "" = home page
  nameEn: string;
  nameAr: string;
  kind: string; // short type label
  district: string;
  art: ArtVariant;
  seo: { title: string; description: string; keywords: string[] };
  announcement?: { tag: string; text: string };
  hero: {
    image?: string;
    pill: string;
    h1a: string;
    h1b: string;
    lead: string;
    stats: { value: string; label: string }[];
  };
  unitChips: string[];
  about: {
    eyebrow: string;
    title: string;
    body: string[];
    tiles: { value: string; label: string }[];
    image?: string;
    badge: string;
  };
  units: { title: string; intro: string; items: Unit[]; footnote: string };
  payment: {
    title: string;
    intro: string;
    plans: { value: string; title: string; text: string }[];
    calc?: { label: string; price: number; downPct: number; years: number };
    footnote: string;
  };
  lifestyle: { title: string; intro: string; tiles: Tile[]; amenities: string[]; note?: string };
  midCta: { title: string; text: string; image?: string };
  location: {
    title: string;
    text: string;
    tiles: { value: string; label: string }[];
    nearby: string[];
    mapQuery: string;
  };
  brochure: { title: string; text: string; image?: string };
  gallery: { src: string; caption: string }[];
  galleryTitle?: string;
  galleryNote?: string;
  developerNote: string;
  faq: { q: string; a: string }[];
};

// Shared developer copy
export const developer = {
  title: "دبي مصر للتطوير العقاري",
  latin: "Dubai Misr Developments",
  body: [
    "تأسست دبي مصر للتطوير العقاري عام 1997، ونفّذت أكثر من 140 مشروعًا في مصر والإمارات بين السكني والتجاري والفندقي.",
    "من أوائل الشركات التي بدأت مشروعات كبيرة في العاصمة الإدارية الجديدة: Obsidier Tower في الداون تاون، وLumia Residence في R7، وLumia Lagoons في R8 — والآن إطلاق جديد على النهر الأخضر.",
  ],
  stats: [
    { value: "1997", label: "سنة التأسيس" },
    { value: "+140", label: "مشروع منفّذ" },
    { value: "+25", label: "سنة خبرة" },
  ],
};

// ─────────────────────────────────────────────────────────────
//  1) NEW LAUNCH — main project (home page "/")
// ─────────────────────────────────────────────────────────────
const newLaunch: Project = {
  slug: "",
  nameEn: "Dubai Misr New Launch",
  nameAr: "لونش دبي مصر الجديد",
  kind: "تجاري · إداري · شقق فندقية",
  district: "الداون تاون — النهر الأخضر",
  art: "launch",
  seo: {
    title: "لونش دبي مصر الجديد العاصمة الإدارية | على النهر الأخضر — من 4.4 مليون",
    description:
      "المشروع الجديد لدبي مصر للتطوير العقاري على النهر الأخضر في شريط الأبراج السياحية بالداون تاون — تجاري وإداري وشقق فندقية، أرضي + 30 دور، سعر المتر من 110,000 ج.م، خصم إطلاق 5%، مقدم 10% على 10 سنين.",
    keywords: [
      "دبي مصر العاصمة الإدارية",
      "دبي للتطوير العقاري",
      "مشروع دبي مصر الجديد",
      "دبي مصر النهر الأخضر",
      "مشروعات دبي في العاصمة الإدارية",
      "وحدات تجارية النهر الأخضر",
      "مكاتب إدارية داون تاون العاصمة",
      "شقق فندقية العاصمة الإدارية",
    ],
  },
  announcement: {
    tag: "Pre-Launch",
    text: "أسعار الإطلاق متاحة الآن — خصم 5% وسعر المتر من 110,000 ج.م",
  },
  hero: {
    image: "/images/nl-aerial.webp",
    pill: "الداون تاون · شريط الأبراج السياحية · النهر الأخضر",
    h1a: "دبي مصر — لونش جديد",
    h1b: "على النهر الأخضر مباشرة",
    lead: "أحدث مشروعات دبي مصر للتطوير العقاري في العاصمة الإدارية: برج أرضي + 30 دور بارتفاع 131 متر على 36,966 م²، يجمع التجاري والإداري والشقق الفندقية، والمساحات تبدأ من 40 م².",
    stats: [
      { value: "110,000", label: "سعر المتر يبدأ من (ج.م)" },
      { value: "10%", label: "مقدم فقط" },
      { value: "12", label: "سنة تقسيط حتى" },
    ],
  },
  unitChips: ["تجاري", "إداري", "شقق فندقية", "لسه بحدد"],
  about: {
    eyebrow: "عن المشروع",
    title: "عنوان جديد في قلب الداون تاون",
    body: [
      "المشروع الجديد لدبي مصر مقام على قطعتين مدموجتين (MU3 - 27/28) في شريط الأبراج السياحية بالداون تاون، بواجهة مباشرة على النهر الأخضر — أكبر حديقة مركزية في العاصمة الإدارية.",
      "تصميم بارتفاع 131 مترًا (أرضي + 30 دورًا متكررًا) على أكثر من 6 مراحل، وبمشاركة أكثر من 20 استشاريًا متخصصًا، ليقدّم ثلاثة أنشطة في مكان واحد: وحدات تجارية، مكاتب إدارية، وشقق فندقية.",
    ],
    tiles: [
      { value: "36,966 م²", label: "إجمالي مساحة الأرض" },
      { value: "131 م", label: "أقصى ارتفاع" },
      { value: "G + 30", label: "أرضي + 30 دور" },
    ],
    image: "/images/nl-aerial.webp",
    badge: "MU3 · 27/28",
  },
  units: {
    title: "الأنشطة والوحدات المتاحة",
    intro: "ثلاثة أنشطة في برج واحد — المساحات تبدأ من 40 م² وسعر المتر من 110,000 ج.م بعد خصم الإطلاق.",
    items: [
      {
        name: "وحدات تجارية",
        latin: "Commercial",
        image: "/images/obs-retail.webp",
        imageNote: "صورة استرشادية من أوبسيدر تاور",
        chips: ["أدوار تجارية", "واجهة على النهر الأخضر", "مساحات متنوعة"],
        priceLabel: "سعر المتر يبدأ من",
        price: "110,000 ج.م",
      },
      {
        name: "مكاتب إدارية",
        latin: "Administrative",
        image: "/images/obs-office.webp",
        imageNote: "صورة استرشادية من أوبسيدر تاور",
        chips: ["من 40 م²", "إطلالات مفتوحة", "دخل إيجاري"],
        priceLabel: "إجمالي السعر يبدأ من",
        price: "4,400,000 ج.م",
        note: "40 م² × 110,000 ج.م للمتر",
      },
      {
        name: "شقق فندقية",
        latin: "Hotel Apartments",
        image: "/images/obs-lounge.webp",
        imageNote: "صورة استرشادية من أوبسيدر تاور",
        chips: ["إدارة فندقية", "داون تاون", "استثمار وسكن"],
        priceLabel: "سعر المتر يبدأ من",
        price: "110,000 ج.م",
      },
    ],
    footnote: "الأسعار من عرض الإطلاق (Pre-Launch) وقد تتغير حسب الدور والإطلالة والمساحة. المساحات التفصيلية لكل نشاط تُرسل مع التوافر.",
  },
  payment: {
    title: "أنظمة السداد",
    intro: "مقدم من 10% وتقسيط حتى 12 سنة، أو خصم كاش 30%.",
    plans: [
      { value: "10 سنين", title: "10% مقدم", text: "أقساط متساوية على 10 سنين" },
      { value: "12 سنة", title: "15% مقدم + 5% بعد سنة", text: "أقساط متساوية على 12 سنة" },
      { value: "30%", title: "خصم الكاش", text: "على إجمالي سعر الوحدة" },
      { value: "5%", title: "خصم الإطلاق", text: "على أسعار الـ Pre-Launch" },
    ],
    calc: { label: "مكتب إداري 40 م²", price: 4400000, downPct: 10, years: 10 },
    footnote: "مثال توضيحي بأقساط متساوية على السعر المبدئي. النظام النهائي يحدده المطور عند التعاقد.",
  },
  lifestyle: {
    title: "ليه الموقع ده مختلف؟",
    intro: "الداون تاون هو قلب العاصمة: البرج الأيقوني والحي الحكومي والفنادق — والمشروع على النهر الأخضر مباشرة.",
    tiles: [
      { title: "على النهر الأخضر", latin: "Green River", image: "/images/nl-aerial.webp", text: "واجهة مفتوحة على أكبر حديقة مركزية في العاصمة." },
      { title: "شريط الأبراج السياحية", latin: "Tourism Towers Strip", image: "/images/obs-aerial.webp", imageNote: "أوبسيدر تاور — الداون تاون", text: "أهم منطقة استثمارية وفندقية في الداون تاون." },
      { title: "ثلاثة أنشطة", latin: "Mixed Use", image: "/images/obs-courtyard.webp", imageNote: "صورة استرشادية من أوبسيدر تاور", text: "تجاري وإداري وشقق فندقية في عنوان واحد." },
      { title: "أكثر من 20 استشاري", latin: "Specialist Consultants", image: "/images/obs-lobby.webp", imageNote: "صورة استرشادية من أوبسيدر تاور", text: "فريق تصميم وتنفيذ متخصص على أكثر من 6 مراحل." },
    ],
    amenities: [
      "واجهة على النهر الأخضر",
      "أدوار تجارية",
      "مكاتب إدارية بإطلالات مفتوحة",
      "شقق فندقية",
      "قرب الحي الحكومي",
      "قرب فندق الماسة",
      "دقائق من المطار الدولي",
      "ارتفاع 131 متر",
    ],
    note: "صور الأنشطة من أوبسيدر تاور — مشروع دبي مصر في نفس منطقة الداون تاون — لتوضيح مستوى التصميم والتنفيذ. صور اللونش الجديد هتتنشر مع الطرح الرسمي.",
  },
  midCta: {
    title: "أسعار الإطلاق لفترة محدودة",
    text: "سجّل الآن وخد أولوية الاختيار في الأدوار والإطلالات قبل الطرح الرسمي.",
    image: "/images/nl-aerial.webp",
  },
  location: {
    title: "الموقع: الداون تاون على النهر الأخضر",
    text: "المشروع على القطعتين MU3 - 27/28 في شريط الأبراج السياحية بالداون تاون، بين النهر الأخضر وأهم معالم العاصمة الإدارية.",
    tiles: [
      { value: "مباشرة", label: "على النهر الأخضر" },
      { value: "الداون تاون", label: "شريط الأبراج السياحية" },
      { value: "قريب", label: "من الحي الحكومي" },
      { value: "دقائق", label: "من المطار الدولي" },
    ],
    nearby: [
      "النهر الأخضر",
      "فندق الماسة",
      "الحي الحكومي",
      "القصر الرئاسي",
      "البرج الأيقوني",
      "مسجد مصر",
      "حي المال والأعمال",
      "مطار العاصمة الدولي",
    ],
    mapQuery: "Downtown New Administrative Capital Egypt",
  },
  brochure: {
    title: "البروشور ومخطط الموقع",
    text: "ابعت بياناتك ونرسلك بروشور الإطلاق ومخطط الموقع والأسعار التفصيلية على واتساب.",
    image: "/images/nl-capital-map.webp",
  },
  gallery: [
    { src: "/images/nl-aerial.webp", caption: "موقع المشروع على النهر الأخضر" },
    { src: "/images/nl-capital-map.webp", caption: "خريطة العاصمة الإدارية" },
    { src: "/images/obs-towers.webp", caption: "أوبسيدر تاور — الداون تاون" },
    { src: "/images/obs-foodcourt.webp", caption: "أوبسيدر تاور — الفود كورت" },
    { src: "/images/obs-reception.webp", caption: "أوبسيدر تاور — الاستقبال" },
    { src: "/images/obs-progress.webp", caption: "أوبسيدر تاور — الإنشاءات سبتمبر 2026" },
  ],
  galleryTitle: "مستوى دبي مصر في الداون تاون",
  galleryNote: "صور الموقع من بروشور الإطلاق، وباقي الصور من أوبسيدر تاور — مشروع دبي مصر المجاور في الداون تاون — كمرجع لمستوى التصميم وسرعة التنفيذ.",
  developerNote: "",
  faq: [
    {
      q: "إيه هو مشروع دبي مصر الجديد في العاصمة الإدارية؟",
      a: "إطلاق جديد من دبي مصر للتطوير العقاري في شريط الأبراج السياحية بالداون تاون على النهر الأخضر، برج أرضي + 30 دور بارتفاع 131 متر على 36,966 م²، ويضم وحدات تجارية ومكاتب إدارية وشقق فندقية.",
    },
    {
      q: "سعر المتر كام؟",
      a: "سعر المتر في عرض الإطلاق يبدأ من 110,000 ج.م بعد خصم 5%، وإجمالي سعر الوحدة يبدأ من 4,400,000 ج.م لمساحة 40 م².",
    },
    {
      q: "إيه أنظمة السداد المتاحة؟",
      a: "10% مقدم وتقسيط على 10 سنين، أو 15% مقدم + 5% بعد سنة وتقسيط على 12 سنة، أو خصم 30% للكاش.",
    },
    {
      q: "أصغر مساحة كام؟",
      a: "المساحات تبدأ من 40 م².",
    },
    {
      q: "المشروع فين بالظبط؟",
      a: "على القطعتين MU3 - 27/28 في شريط الأبراج السياحية بالداون تاون، على النهر الأخضر مباشرة، وقريب من الحي الحكومي وفندق الماسة والقصر الرئاسي.",
    },
    {
      q: "هل ده الموقع الرسمي لدبي مصر؟",
      a: "لا. ده موقع تسويقي مستقل يديره فريق مبيعات عقاري، والأسعار استرشادية، والتعاقد بيتم مباشرة مع الشركة المطورة.",
    },
  ],
};

// ─────────────────────────────────────────────────────────────
//  2) OBSIDIER TOWER
// ─────────────────────────────────────────────────────────────
const obsidier: Project = {
  slug: "obsidier-tower",
  nameEn: "Obsidier Tower",
  nameAr: "أوبسيدر تاور",
  kind: "تجاري · إداري · عيادات",
  district: "الداون تاون — محور بن زايد الشمالي",
  art: "tower",
  seo: {
    title: "أوبسيدر تاور العاصمة الإدارية | Obsidier Tower — محلات ومكاتب وعيادات من 10 مليون",
    description:
      "أوبسيدر تاور من دبي مصر في الداون تاون على محور بن زايد الشمالي — 3 أبراج بارتفاع 30 دور على 3.5 فدان: محلات تجارية، مكاتب إدارية، عيادات طبية. الأسعار تبدأ من 10 مليون ج.م.",
    keywords: [
      "اوبسيدر تاور",
      "أوبسيدر تاور العاصمة الإدارية",
      "Obsidier Tower",
      "مول اوبسيدر",
      "مكاتب ادارية داون تاون",
      "عيادات العاصمة الإدارية",
      "دبي مصر اوبسيدر",
    ],
  },
  hero: {
    image: "/images/obs-tower-sunset.webp",
    pill: "الداون تاون · محور بن زايد الشمالي",
    h1a: "أوبسيدر تاور",
    h1b: "عنوان أعمالك في الداون تاون",
    lead: "3 أبراج مترابطة بارتفاع 30 دور على 3.5 فدان من دبي مصر: محلات تجارية، مكاتب إدارية، وعيادات طبية — بواجهات زجاجية وخدمات متكاملة.",
    stats: [
      { value: "10M", label: "الأسعار تبدأ من (ج.م)" },
      { value: "3", label: "أبراج" },
      { value: "30", label: "دور" },
    ],
  },
  unitChips: ["محل تجاري", "مكتب إداري", "عيادة", "لسه بحدد"],
  about: {
    eyebrow: "عن المشروع",
    title: "مشروع متعدد الاستخدامات في قلب الداون تاون",
    body: [
      "أوبسيدر تاور من دبي مصر في منطقة الأبراج السياحية بالداون تاون على محور بن زايد الشمالي، ومتصل مباشرة بقلب العاصمة الإدارية.",
      "تصميم بواجهات زجاجية متعددة الأوجه وأسطح داكنة وإضاءة دافئة، وفيه تجربة تجارية على دورين وفود كورت، وأدوار إدارية وعيادات طبية بإطلالات مفتوحة.",
    ],
    tiles: [
      { value: "3", label: "أبراج مترابطة" },
      { value: "30", label: "دور" },
      { value: "3.5 فدان", label: "مساحة المشروع" },
    ],
    image: "/images/obs-towers.webp",
    badge: "Downtown",
  },
  units: {
    title: "الوحدات المتاحة",
    intro: "محلات ومكاتب وعيادات بمساحات متنوعة — اطلب المتاح والأسعار الحالية.",
    items: [
      {
        name: "محلات تجارية",
        latin: "Retail",
        image: "/images/obs-retail.webp",
        chips: ["أرضي + أول", "كورت تجاري مفتوح", "هايبر ماركت"],
        priceLabel: "الأسعار",
        price: "حسب الدور والموقع",
      },
      {
        name: "مكاتب إدارية",
        latin: "Offices",
        image: "/images/obs-office.webp",
        chips: ["من 40 م²", "إطلالات مفتوحة", "بيزنس لاونج"],
        priceLabel: "أسعار المشروع تبدأ من",
        price: "10,000,000 ج.م",
      },
      {
        name: "عيادات طبية",
        latin: "Medical Clinics",
        image: "/images/obs-clinic.webp",
        chips: ["أدوار طبية", "ريسيبشن وانتظار", "صيدلية بالمشروع"],
        priceLabel: "الأسعار",
        price: "حسب المساحة",
      },
    ],
    footnote: "أسعار المشروع تبدأ من 10,000,000 ج.م وتختلف حسب النشاط والدور والمساحة. ابعت بياناتك ونرسلك المتاح والسعر الحالي.",
  },
  payment: {
    title: "أنظمة السداد",
    intro: "أنظمة تقسيط مرنة حسب نوع الوحدة — نرسلك أحدث نظام معتمد مع المتاح.",
    plans: [
      { value: "10%", title: "مقدم يبدأ من", text: "وتقسيط على سنين حسب الوحدة" },
      { value: "كاش", title: "خصومات الكاش", text: "خصم إضافي للدفع الفوري" },
      { value: "2026", title: "إنشاءات متقدمة", text: "تطور الإنشاءات حتى سبتمبر 2026" },
      { value: "3", title: "أنشطة", text: "تجاري · إداري · طبي" },
    ],
    footnote: "أنظمة السداد تتغير حسب الوحدة والعرض — المطور يحدد النظام النهائي عند التعاقد.",
  },
  lifestyle: {
    title: "خدمات أوبسيدر تاور",
    intro: "كل اللي محتاجه شغلك يوميًا في مكان واحد.",
    tiles: [
      { title: "الفود كورت", latin: "Food Court", image: "/images/obs-foodcourt.webp", text: "مطاعم وكافيهات بخشب دافئ وإضاءة هندسية ومساحات خضراء." },
      { title: "الكورت التجاري", latin: "Retail Courtyard", image: "/images/obs-courtyard.webp", text: "محلات وهايبر ماركت حول كورت مفتوح على دورين." },
      { title: "بيزنس لاونج", latin: "Business Lounge", image: "/images/obs-lounge.webp", text: "قاعات اجتماعات ومؤتمرات بإطلالات مفتوحة." },
      { title: "جيم وكيدز إيريا", latin: "Wellness & Play", image: "/images/obs-gym.webp", text: "جيم ومنطقة ألعاب للأطفال داخل المشروع." },
    ],
    amenities: [
      "هايبر ماركت",
      "فرع بنك دوبلكس",
      "صيدلية",
      "جيم",
      "كيدز إيريا",
      "فود كورت",
      "سيجار لاونج",
      "بيزنس لاونج",
      "قاعة مؤتمرات",
      "قاعات اجتماعات",
      "برج ذكي",
      "عيادات طبية",
    ],
  },
  midCta: {
    title: "الإنشاءات ماشية بسرعة",
    text: "حوالي 13 شهر إنشاءات من أغسطس 2025 لسبتمبر 2026 — احجز قبل زيادة الأسعار.",
    image: "/images/obs-aerial.webp",
  },
  location: {
    title: "الموقع: الداون تاون على محور بن زايد الشمالي",
    text: "أوبسيدر تاور في منطقة الأبراج السياحية بالداون تاون على محور بن زايد الشمالي، قريب من حي المال والأعمال والحي الحكومي.",
    tiles: [
      { value: "مباشرة", label: "على محور بن زايد الشمالي" },
      { value: "الداون تاون", label: "منطقة الأبراج السياحية" },
      { value: "قريب", label: "من حي المال والأعمال" },
      { value: "قريب", label: "من الحي الحكومي" },
    ],
    nearby: ["البرج الأيقوني", "حي المال والأعمال", "الحي الحكومي", "النهر الأخضر", "مسجد مصر", "كاتدرائية ميلاد المسيح", "الطريق الدائري الإقليمي"],
    mapQuery: "Obsidier Tower New Administrative Capital",
  },
  brochure: {
    title: "بروشور أوبسيدر تاور",
    text: "ابعت بياناتك ونرسلك البروشور والماستر بلان وأحدث الأسعار على واتساب.",
    image: "/images/obs-masterplan.webp",
  },
  gallery: [
    { src: "/images/obs-aerial.webp", caption: "أوبسيدر تاور في الداون تاون" },
    { src: "/images/obs-towers.webp", caption: "الأبراج الثلاثة" },
    { src: "/images/obs-lobby.webp", caption: "اللوبي" },
    { src: "/images/obs-foodcourt-2.webp", caption: "الفود كورت" },
    { src: "/images/obs-reception.webp", caption: "الاستقبال" },
    { src: "/images/obs-kids.webp", caption: "منطقة الأطفال" },
    { src: "/images/obs-progress.webp", caption: "الإنشاءات — سبتمبر 2026" },
  ],
  developerNote:
    "فريق المشروع: Mohamed Talaat Architects، ACE Consulting Engineers، Omega، DETAC، PCE، Platinum Edge، KAD، وe& / Etisalat.",
  faq: [
    { q: "أوبسيدر تاور فين؟", a: "في منطقة الأبراج السياحية بالداون تاون في العاصمة الإدارية، على محور بن زايد الشمالي." },
    { q: "المشروع فيه إيه؟", a: "3 أبراج بارتفاع 30 دور على 3.5 فدان، فيها محلات تجارية ومكاتب إدارية وعيادات طبية، بالإضافة لهايبر ماركت وفرع بنك وفود كورت وجيم وكيدز إيريا وبيزنس لاونج." },
    { q: "الأسعار بتبدأ من كام؟", a: "أسعار الوحدات في أوبسيدر تاور تبدأ من 10,000,000 ج.م، وبتختلف حسب النشاط والدور والمساحة." },
    { q: "وصلت الإنشاءات لفين؟", a: "صور تطور الإنشاءات توضح حوالي 13 شهر شغل من أغسطس 2025 لسبتمبر 2026." },
    { q: "هل ده الموقع الرسمي؟", a: "لا. ده موقع تسويقي مستقل، والأسعار استرشادية، والتعاقد بيتم مباشرة مع الشركة المطورة." },
  ],
};

// ─────────────────────────────────────────────────────────────
//  3) LUMIA LAGOONS (R8)
// ─────────────────────────────────────────────────────────────
const lumiaLagoons: Project = {
  slug: "lumia-lagoons",
  nameEn: "Lumia Lagoons",
  nameAr: "لوميا لاجونز",
  kind: "سكني — شقق ودوبلكس على اللاجون",
  district: "R8 — جنب حي السفارات",
  art: "lagoon",
  seo: {
    title: "لوميا لاجونز العاصمة الإدارية R8 | Lumia Lagoons — يبدأ من 4.25 مليون",
    description:
      "كمبوند لوميا لاجونز من دبي مصر في R8 بالعاصمة الإدارية على 37 فدان بأول بحيرة كريستالية في العاصمة — شقق ودوبلكس بإطلالات على اللاجون، الأسعار تبدأ من 4,250,000 ج.م، مقدم يبدأ من 5% وتقسيط حتى 10 سنين.",
    keywords: ["لوميا لاجونز", "لوميا لاجونز العاصمة الإدارية", "Lumia Lagoons", "كمبوند لوميا R8", "دبي مصر R8", "شقق على لاجون العاصمة الإدارية", "اسعار لوميا لاجونز"],
  },
  hero: {
    image: "/images/lumia-lagoon-hero.webp",
    pill: "R8 · جنب حي السفارات",
    h1a: "لوميا لاجونز",
    h1b: "عيش على أول بحيرة كريستالية في العاصمة",
    lead: "كمبوند سكني من دبي مصر على 37 فدان في R8 حوالين بحيرة كريستالية وشواطئ رملية — شقق ودوبلكسات بإطلالات مباشرة على المياه.",
    stats: [
      { value: "4.25M", label: "الأسعار تبدأ من (ج.م)" },
      { value: "5%", label: "مقدم يبدأ من" },
      { value: "10", label: "سنين تقسيط حتى" },
    ],
  },
  unitChips: ["شقة غرفتين", "شقة 3 غرف", "دوبلكس", "لسه بحدد"],
  about: {
    eyebrow: "عن المشروع",
    title: "مجتمع سكني حوالين المياه",
    body: [
      "لوميا لاجونز رابع مشروعات دبي مصر في العاصمة الإدارية، على 37 فدان في منطقة R8، وفيه أول بحيرة كريستالية في العاصمة بشواطئ رملية وممشى على طول المياه.",
      "الكمبوند قريب من حي السفارات ودقائق من مطار العاصمة الدولي، والعمارات متوزعة حوالين اللاجون بإطلالات مفتوحة على المياه والمساحات الخضراء.",
    ],
    tiles: [
      { value: "37 فدان", label: "مساحة الكمبوند" },
      { value: "R8", label: "الحي السكني الثامن" },
      { value: "4.25M", label: "الأسعار تبدأ من" },
    ],
    image: "/images/lumia-lagoon.webp",
    badge: "Crystal Lagoon",
  },
  units: {
    title: "الوحدات والأسعار",
    intro: "شقق ودوبلكسات حوالين اللاجون — الأسعار تبدأ من 4,250,000 ج.م.",
    items: [
      {
        name: "شقة غرفتين",
        latin: "2 Bedrooms",
        image: "/images/lumia-family.webp",
        chips: ["غرفتين", "إطلالة لاجون", "نصف تشطيب"],
        priceLabel: "أسعار المشروع تبدأ من",
        price: "4,250,000 ج.م",
      },
      {
        name: "شقة 3 غرف",
        latin: "3 Bedrooms",
        image: "/images/lumia-facade.webp",
        chips: ["3 غرف", "3 حمامات", "إطلالة لاجون"],
        priceLabel: "الأسعار",
        price: "حسب المساحة والدور",
      },
      {
        name: "دوبلكس",
        latin: "Duplex",
        image: "/images/lumia-rooftop-pool.webp",
        chips: ["دورين", "تراس واسع", "إطلالة مفتوحة"],
        priceLabel: "الأسعار",
        price: "حسب المساحة والدور",
      },
    ],
    footnote: "الأسعار تبدأ من 4,250,000 ج.م وتختلف حسب المساحة والدور والإطلالة ونظام السداد.",
  },
  payment: {
    title: "أنظمة السداد",
    intro: "مقدم يبدأ من 5% وتقسيط حتى 10 سنين.",
    plans: [
      { value: "5%", title: "مقدم يبدأ من", text: "وتقسيط حتى 10 سنين" },
      { value: "10 سنين", title: "تقسيط حتى", text: "أقساط متساوية" },
      { value: "كاش", title: "خصومات الكاش", text: "عروض خصم للدفع الفوري" },
      { value: "4.25M", title: "الأسعار تبدأ من", text: "ج.م" },
    ],
    calc: { label: "أقل سعر في المشروع", price: 4250000, downPct: 5, years: 10 },
    footnote: "مثال توضيحي بأقساط متساوية على السعر المبدئي. النظام النهائي يحدده المطور عند التعاقد.",
  },
  lifestyle: {
    title: "الحياة في لوميا لاجونز",
    intro: "مياه وشواطئ رملية ومساحات خضراء جوه الكمبوند.",
    tiles: [
      { title: "البحيرة الكريستالية", latin: "Crystal Lagoon", image: "/images/lumia-lagoon-hero.webp", text: "أول بحيرة كريستالية في العاصمة بشواطئ رملية." },
      { title: "روف بإطلالة", latin: "Rooftop Living", image: "/images/lumia-rooftop-pool.webp", text: "تراسات وروفات مطلة على اللاجون." },
      { title: "بوليفار أخضر", latin: "Green Boulevard", image: "/images/lumia-boulevard.webp", text: "شوارع مشجّرة وممرات مياه وممشى للعائلة." },
      { title: "للعائلة", latin: "Family Life", image: "/images/lumia-family.webp", text: "مساحات مفتوحة وأمان للأطفال حوالين المياه." },
    ],
    amenities: ["بحيرة كريستالية", "شواطئ رملية", "لاندسكيب", "حمامات سباحة", "هيلث كلوب", "ساونا وجاكوزي", "سوبر ماركت", "أمن وحراسة 24 ساعة", "كاميرات مراقبة", "مولدات كهرباء", "فريق صيانة", "ممشى وجري"],
  },
  midCta: {
    title: "شقتك على اللاجون من 4.25 مليون",
    text: "اسأل عن عروض المقدم والوحدات المتاحة المطلة على المياه.",
    image: "/images/lumia-boulevard.webp",
  },
  location: {
    title: "الموقع: R8 بالعاصمة الإدارية",
    text: "لوميا لاجونز في الحي السكني R8 جنب حي السفارات، ودقائق من مطار العاصمة الدولي.",
    tiles: [
      { value: "جنب", label: "حي السفارات" },
      { value: "دقائق", label: "من مطار العاصمة الدولي" },
      { value: "R8", label: "الحي السكني الثامن" },
      { value: "قريب", label: "من النهر الأخضر" },
    ],
    nearby: ["حي السفارات", "مطار العاصمة الدولي", "النهر الأخضر", "R7", "مدينة الثقافة والفنون"],
    mapQuery: "R8 New Administrative Capital Egypt",
  },
  brochure: {
    title: "بروشور لوميا لاجونز",
    text: "ابعت بياناتك ونرسلك البروشور والماستر بلان والمساحات المتاحة على واتساب.",
    image: "/images/lumia-lagoon-hero.webp",
  },
  gallery: [
    { src: "/images/lumia-lagoon-hero.webp", caption: "البحيرة الكريستالية" },
    { src: "/images/lumia-lagoon.webp", caption: "العمارات على اللاجون" },
    { src: "/images/lumia-rooftop-pool.webp", caption: "روف بإطلالة على المياه" },
    { src: "/images/lumia-boulevard.webp", caption: "البوليفار الرئيسي" },
    { src: "/images/lumia-facade.webp", caption: "الواجهات" },
    { src: "/images/lumia-family.webp", caption: "مساحات العائلة" },
  ],
  developerNote: "",
  faq: [
    { q: "لوميا لاجونز فين؟", a: "في الحي السكني R8 بالعاصمة الإدارية جنب حي السفارات، على 37 فدان." },
    { q: "الأسعار بتبدأ من كام؟", a: "أسعار لوميا لاجونز تبدأ من 4,250,000 ج.م، وبتختلف حسب المساحة والدور والإطلالة." },
    { q: "إيه أنظمة السداد؟", a: "مقدم يبدأ من 5% وتقسيط حتى 10 سنين، مع عروض خصم للكاش." },
    { q: "إيه أنواع الوحدات؟", a: "شقق غرفتين و3 غرف ودوبلكسات، أغلبها بإطلالة على البحيرة الكريستالية." },
    { q: "هل ده الموقع الرسمي؟", a: "لا. ده موقع تسويقي مستقل، والأسعار استرشادية، والتعاقد بيتم مباشرة مع الشركة المطورة." },
  ],
};

// ─────────────────────────────────────────────────────────────
//  4) LUMIA RESIDENCE (R7)
// ─────────────────────────────────────────────────────────────
const lumiaResidence: Project = {
  slug: "lumia-residence",
  nameEn: "Lumia Residence",
  nameAr: "لوميا ريزيدنس",
  kind: "سكني — R7",
  district: "R7 — قلب العاصمة",
  art: "residence",
  seo: {
    title: "لوميا ريزيدنس العاصمة الإدارية R7 | Lumia Residence — يبدأ من 4 مليون",
    description:
      "كمبوند لوميا ريزيدنس من دبي مصر في قلب R7 بالعاصمة الإدارية، بتصميم Mohamed Talaat Architects حوالين لاجون داخلي — شقق تبدأ من 4,000,000 ج.م بمقدم 10% وتقسيط حتى 7 سنين.",
    keywords: ["لوميا ريزيدنس", "لوميا العاصمة الإدارية", "Lumia Residence", "كمبوند لوميا R7", "شقق R7 العاصمة الإدارية", "دبي مصر R7", "اسعار لوميا ريزيدنس"],
  },
  hero: {
    image: "/images/lumia-res-aerial.webp",
    pill: "R7 · قلب العاصمة الإدارية",
    h1a: "لوميا ريزيدنس",
    h1b: "بيتك في R7 حوالين اللاجون",
    lead: "كمبوند سكني من دبي مصر في قلب R7، عمارات منخفضة الكثافة حوالين لاجون داخلي ونادي رياضي — بتصميم Mohamed Talaat Architects.",
    stats: [
      { value: "4M", label: "الأسعار تبدأ من (ج.م)" },
      { value: "10%", label: "مقدم" },
      { value: "7", label: "سنين تقسيط" },
    ],
  },
  unitChips: ["شقة غرفتين", "شقة 3 غرف", "شقة 4 غرف", "لسه بحدد"],
  about: {
    eyebrow: "عن المشروع",
    title: "كمبوند متكامل في قلب R7",
    body: [
      "لوميا ريزيدنس من دبي مصر في قلب الحي السكني R7 على القطعة F1، على أعلى نقطة في الحي، وبيطل على السنترال بارك.",
      "الماستر بلان من Mohamed Talaat Architects: عمارات متوزعة حوالين لاجون داخلي، ونادي فيه ملعب كورة وملاعب بادل وحمامات سباحة، وقريب من الجامعات الدولية والمدارس.",
    ],
    tiles: [
      { value: "R7", label: "قلب العاصمة" },
      { value: "4M", label: "الأسعار تبدأ من" },
      { value: "10%", label: "مقدم" },
    ],
    image: "/images/lumia-res-masterplan.webp",
    badge: "Plot F1 · R7",
  },
  units: {
    title: "الوحدات والأسعار",
    intro: "شقق من غرفتين لـ 4 غرف — الأسعار تبدأ من 4,000,000 ج.م.",
    items: [
      {
        name: "شقة غرفتين",
        latin: "2 Bedrooms",
        image: "/images/lumia-facade.webp",
        chips: ["غرفتين", "حمامين", "تراس"],
        priceLabel: "أسعار المشروع تبدأ من",
        price: "4,000,000 ج.م",
      },
      {
        name: "شقة 3 غرف",
        latin: "3 Bedrooms",
        image: "/images/lumia-lagoon.webp",
        chips: ["3 غرف", "ريسيبشن", "إطلالة لاجون"],
        priceLabel: "الأسعار",
        price: "حسب المساحة والدور",
      },
      {
        name: "شقة 4 غرف",
        latin: "4 Bedrooms",
        image: "/images/lumia-rooftop-pool.webp",
        chips: ["4 غرف", "مساحات واسعة", "إطلالة مفتوحة"],
        priceLabel: "الأسعار",
        price: "حسب المساحة والدور",
      },
    ],
    footnote: "الأسعار تبدأ من 4,000,000 ج.م وتختلف حسب المساحة والدور والإطلالة. الباركينج والكلوب هاوس ممكن يكونوا بقيمة منفصلة.",
  },
  payment: {
    title: "أنظمة السداد",
    intro: "10% مقدم وتقسيط حتى 7 سنين، أو 20% مقدم على 8 سنين.",
    plans: [
      { value: "7 سنين", title: "10% مقدم", text: "أقساط متساوية" },
      { value: "8 سنين", title: "20% مقدم", text: "أقساط متساوية" },
      { value: "كاش", title: "خصومات الكاش", text: "خصم أكبر للدفع الفوري" },
      { value: "4M", title: "الأسعار تبدأ من", text: "ج.م" },
    ],
    calc: { label: "أقل سعر في المشروع", price: 4000000, downPct: 10, years: 7 },
    footnote: "مثال توضيحي بأقساط متساوية على السعر المبدئي. النظام النهائي يحدده المطور عند التعاقد.",
  },
  lifestyle: {
    title: "الحياة في لوميا ريزيدنس",
    intro: "لاجون ونادي ومساحات خضراء جوه الكمبوند، في أكتر حي حيوي في العاصمة.",
    tiles: [
      { title: "لاجون داخلي", latin: "Inner Lagoon", image: "/images/lumia-lagoon.webp", text: "العمارات متوزعة حوالين لاجون في قلب الكمبوند." },
      { title: "النادي", latin: "Sports Club", image: "/images/lumia-res-aerial.webp", text: "ملعب كورة وملاعب بادل وحمامات سباحة." },
      { title: "روف توب", latin: "Rooftop", image: "/images/lumia-rooftop-pool.webp", text: "مساحات مشتركة على الروف بإطلالة على المياه." },
      { title: "شوارع خضراء", latin: "Green Streets", image: "/images/lumia-boulevard.webp", text: "ممشى ومساحات خضراء للعائلة." },
    ],
    amenities: ["لاجون داخلي", "كلوب هاوس", "ملعب كورة", "ملاعب بادل", "حمامات سباحة", "جيم وسبا", "منطقة أطفال", "ممشى وجري", "منطقة تجارية", "حلول ذكية", "أمن 24 ساعة", "كاميرات مراقبة"],
  },
  midCta: {
    title: "شقتك في R7 من 4 مليون",
    text: "اسأل عن الوحدات المتاحة وأنظمة السداد الحالية.",
    image: "/images/lumia-lagoon-hero.webp",
  },
  location: {
    title: "الموقع: قلب R7",
    text: "لوميا ريزيدنس في قلب R7 قدام السنترال بارك، ودقائق من حي السفارات وفندق الماسة والمحور المركزي.",
    tiles: [
      { value: "قدام", label: "السنترال بارك" },
      { value: "دقائق", label: "من المحور المركزي" },
      { value: "قريب", label: "من حي السفارات" },
      { value: "قريب", label: "من فندق الماسة" },
    ],
    nearby: ["السنترال بارك", "الجامعة السويدية", "كلية لندن", "حي السفارات", "فندق الماسة", "البرج الأيقوني", "منطقة الخدمات P1"],
    mapQuery: "Lumia Residence R7 New Administrative Capital",
  },
  brochure: {
    title: "الماستر بلان والبروشور",
    text: "ابعت بياناتك ونرسلك الماستر بلان والمساحات المتاحة وأحدث الأسعار.",
    image: "/images/lumia-res-masterplan.webp",
  },
  gallery: [
    { src: "/images/lumia-res-aerial.webp", caption: "الماستر بلان — لقطة جوية" },
    { src: "/images/lumia-res-masterplan.webp", caption: "الماستر بلان" },
    { src: "/images/lumia-lagoon-hero.webp", caption: "اللاجون" },
    { src: "/images/lumia-boulevard.webp", caption: "الشوارع الداخلية" },
    { src: "/images/lumia-facade.webp", caption: "الواجهات" },
    { src: "/images/lumia-family.webp", caption: "مساحات العائلة" },
  ],
  developerNote: "التصميم المعماري والماستر بلان: Mohamed Talaat Architects.",
  faq: [
    { q: "لوميا ريزيدنس فين؟", a: "في قلب الحي السكني R7 بالعاصمة الإدارية، على القطعة F1 قدام السنترال بارك." },
    { q: "الأسعار بتبدأ من كام؟", a: "أسعار لوميا ريزيدنس تبدأ من 4,000,000 ج.م، وبتختلف حسب المساحة والدور والإطلالة." },
    { q: "إيه أنظمة السداد؟", a: "10% مقدم وتقسيط حتى 7 سنين، أو 20% مقدم وتقسيط على 8 سنين." },
    { q: "الكمبوند فيه إيه؟", a: "لاجون داخلي، ونادي فيه ملعب كورة وملاعب بادل وحمامات سباحة، وكلوب هاوس وجيم ومنطقة تجارية." },
    { q: "هل ده الموقع الرسمي؟", a: "لا. ده موقع تسويقي مستقل، والأسعار استرشادية، والتعاقد بيتم مباشرة مع الشركة المطورة." },
  ],
};

export const home = newLaunch;
export const projects: Project[] = [newLaunch, obsidier, lumiaLagoons, lumiaResidence];
export const subProjects = projects.filter((p) => p.slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectHref = (p: Project) => (p.slug ? `/${p.slug}` : "/");
