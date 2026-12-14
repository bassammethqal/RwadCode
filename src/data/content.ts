export type Locale = "ar" | "en";

export interface CodeTab {
  id: "web" | "mobile" | "systems";
  label: string;
  filename: string;
  framework: string;
  latency: string;
  lines: { num: string; code: string; highlight?: boolean }[];
}

export interface ServiceItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  spanClass: string;
  previewType: "web" | "mobile" | "systems" | "uiux" | "ecommerce" | "support";
  metrics: string[];
}

export interface WhyItem {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: "sparkles" | "users" | "cpu" | "shield" | "layers" | "handshake";
}

export interface SectorItem {
  id: string;
  title: string;
  icon:
    | "building"
    | "shopping"
    | "home"
    | "utensils"
    | "graduation"
    | "stethoscope"
    | "hotel"
    | "rocket";
}

export interface ProjectItem {
  id: string;
  category: "web" | "mobile" | "systems";
  categoryLabel: string;
  title: string;
  summary: string;
  details: string;
  impact: string;
  stack: string[];
  year: string;
  accentColor: string;
  previewMock: {
    url: string;
    metricLabel: string;
    metricValue: string;
    status: string;
  };
}

export interface ProcessStep {
  number: string;
  code: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    sectors: string;
    portfolio: string;
    faq: string;
    contact: string;
    cta: string;
    langToggleTitle: string;
    themeToggleTitle: string;
  };
  hero: {
    slogan: string;
    h1: string;
    subtitle: string;
    marketingLine: string;
    primaryCta: string;
    secondaryCta: string;
    copyCode: string;
    copiedCode: string;
    tabs: CodeTab[];
  };
  about: {
    title: string;
    description: string;
    marketingQuote: string;
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionText: string;
    valuesTitle: string;
    values: { title: string; description: string }[];
  };
  services: {
    title: string;
    subtitle: string;
    closingCta: string;
    items: ServiceItem[];
  };
  sectors: {
    title: string;
    subtitle: string;
    marketingLine: string;
    items: SectorItem[];
  };
  why: {
    title: string;
    subtitle: string;
    closingCta: string;
    items: WhyItem[];
  };
  portfolio: {
    title: string;
    subtitle: string;
    filters: { id: "all" | "web" | "mobile" | "systems"; label: string }[];
    emptyTitle: string;
    emptyDescription: string;
    emptyCta: string;
    viewDetails: string;
    modalTech: string;
    modalImpact: string;
    modalClose: string;
    modalCta: string;
    projects: ProjectItem[];
  };
  process: {
    title: string;
    subtitle: string;
    closingCta: string;
    steps: ProcessStep[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    marketingLine: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    availability: string;
    quickActions: {
      quote: string;
      discuss: string;
      whatsapp: string;
    };
    form: {
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      servicesOptions: string[];
      budgetLabel: string;
      budgetPlaceholder: string;
      detailsLabel: string;
      detailsPlaceholder: string;
      submit: string;
      successTitle: string;
      successDesc: string;
      sendViaEmail: string;
      sendViaWhatsapp: string;
      resetForm: string;
    };
  };
  footer: {
    copyright: string;
    whatsappTooltip: string;
  };
}

export const CONTENT: Record<Locale, Dictionary> = {
  ar: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "خدماتنا",
      sectors: "القطاعات",
      portfolio: "أعمالنا",
      faq: "الأسئلة الشائعة",
      contact: "تواصل معنا",
      cta: "اطلب مشروعك الآن",
      langToggleTitle: "Switch to English",
      themeToggleTitle: "تبديل المظهر",
    },
    hero: {
      slogan: "نصنع التقنية التي تقود أعمالك نحو المستقبل",
      h1: "نحول أفكارك الطموحة إلى حلول برمجية متكاملة تصنع الفارق.",
      subtitle:
        "في رواد كود، نصمم ونطور مواقع الويب، تطبيقات الجوال، والأنظمة الذكية بأحدث التقنيات لنمنح مشروعك حضوراً رقمياً قوياً يواكب المستقبل ويحقق أهدافك.",
      marketingLine: "فكرتك تستحق أن تتحول إلى واقع رقمي مميز — لا نقدم مجرد برمجيات، بل نصنع حلولاً تخدم أهداف أعمالك.",
      primaryCta: "اطلب عرض سعر",
      secondaryCta: "استكشف خدماتنا",
      copyCode: "نسخ الكود",
      copiedCode: "تم النسخ",
      tabs: [
        {
          id: "web",
          label: "تطوير الويب",
          filename: "rowad-platform.tsx",
          framework: "Next.js • Edge Architecture",
          latency: "12ms",
          lines: [
            { num: "01", code: "import { createEdgeApp } from '@rowad/core';" },
            { num: "02", code: "import { AnalyticsStream } from '@/modules/telemetry';" },
            { num: "03", code: "" },
            { num: "04", code: "export const platform = createEdgeApp({", highlight: true },
            { num: "05", code: "  locale: 'ar-SA', direction: 'rtl'," },
            { num: "06", code: "  performance: { seo: 'optimized', responsive: true },", highlight: true },
            { num: "07", code: "  security: ['CSP-Strict', 'ZeroTrust-Auth']," },
            { num: "08", code: "});" },
            { num: "09", code: "" },
            { num: "10", code: "await platform.deploy({ zeroDowntime: true });", highlight: true },
          ],
        },
        {
          id: "mobile",
          label: "تطبيقات الجوال",
          filename: "rowad-mobile.dart",
          framework: "iOS & Android • 60fps",
          latency: "8ms",
          lines: [
            { num: "01", code: "class RowadMobileEngine extends StatelessWidget {" },
            { num: "02", code: "  final OrderStream liveOrders;" },
            { num: "03", code: "  const RowadMobileEngine({required this.liveOrders});" },
            { num: "04", code: "" },
            { num: "05", code: "  @override Widget build(BuildContext context) {", highlight: true },
            { num: "06", code: "    return AdaptiveScaffold(" },
            { num: "07", code: "      biometricAuth: true, offlineSync: SyncMode.instant,", highlight: true },
            { num: "08", code: "      theme: RowadTheme.highContrastRTL()," },
            { num: "09", code: "    );" },
            { num: "10", code: "  }" },
            { num: "11", code: "}" },
          ],
        },
        {
          id: "systems",
          label: "الأنظمة الذكية",
          filename: "erp-workflow.ts",
          framework: "Custom ERP • PostgreSQL",
          latency: "14ms",
          lines: [
            { num: "01", code: "export async function syncInventoryLedger(tx: Transaction) {" },
            { num: "02", code: "  const stock = await tx.warehouse.lockAndVerify(tx.sku);" },
            { num: "03", code: "  if (!stock.available) throw new DomainError('OUT_OF_STOCK');", highlight: true },
            { num: "04", code: "" },
            { num: "05", code: "  await tx.ledger.commit({", highlight: true },
            { num: "06", code: "    invoiceId: tx.id, auditTrail: true," },
            { num: "07", code: "    notifyBranch: ['POS-01', 'ERP-CLOUD']," },
            { num: "08", code: "  });" },
            { num: "09", code: "  return { status: 'VERIFIED', integrity: '3NF-STRICT' };", highlight: true },
            { num: "10", code: "}" },
          ],
        },
      ],
    },
    about: {
      title: "شركاؤك في الابتكار والتحول الرقمي",
      description:
        "رواد كود هي شركة برمجية متخصصة في بناء الحلول التقنية الحديثة للأفراد والشركات. نجمع بين الإبداع في التصميم والدقة في البرمجة لنقدم منتجات رقمية سريعة، آمنة، وسهلة الاستخدام. هدفنا ليس مجرد كتابة الأكواد، بل فهم احتياجك التجاري وبناء نظام تقني يساعدك على النمو والتوسع بثقة.",
      marketingQuote: "نترجم احتياجاتك إلى تجارب رقمية استثنائية — اجعل التقنية تعمل لصالح أعمالك.",
      visionTitle: "رؤيتنا",
      visionText:
        "أن نكون شريكاً تقنياً موثوقاً في صناعة التحول الرقمي، وأن نساهم في بناء مستقبل رقمي أكثر تطوراً من خلال حلول برمجية مبتكرة ومستدامة.",
      missionTitle: "رسالتنا",
      missionText:
        "تقديم حلول تقنية وبرمجية متكاملة تساعد الأفراد والشركات على تطوير أعمالهم، وتحسين كفاءتهم التشغيلية، وتعزيز حضورهم الرقمي، من خلال الجمع بين الابتكار والجودة وسهولة الاستخدام.",
      valuesTitle: "قيمنا الأساسية",
      values: [
        { title: "الابتكار", description: "نبحث دائماً عن أفكار وحلول تقنية أكثر ذكاءً." },
        { title: "الجودة", description: "نهتم بأدق التفاصيل في التصميم والبرمجة." },
        { title: "الاحترافية", description: "نلتزم بمعايير العمل التقني الحديثة." },
        { title: "الشفافية", description: "نؤمن بالتواصل الواضح مع عملائنا." },
        { title: "الاستمرارية", description: "نحرص على تطوير الحلول ومواكبة التغيرات التقنية." },
        { title: "رضا العملاء", description: "نجاح مشاريع عملائنا هو مقياس نجاحنا." },
      ],
    },
    services: {
      title: "خدماتنا المتكاملة لتنمية أعمالك",
      subtitle:
        "حلول رقمية مصممة لتنمو مع طموحاتك — نجمع بين الهندسة البرمجية المتينة وتجربة الاستخدام الراقية.",
      closingCta: "مشروعك القادم يبدأ بفكرة، ونحن هنا لتنفيذها.",
      items: [
        {
          id: "web",
          tag: "WEB // 01",
          title: "تطوير المواقع الإلكترونية",
          description:
            "نبني مواقع إلكترونية احترافية تعكس هوية نشاطك التجاري، وتوفر تجربة تصفح سلسة وسريعة، مع مراعاة التوافق مع محركات البحث وجميع الأجهزة.",
          spanClass: "lg:col-span-7",
          previewType: "web",
          metrics: ["SEO Ready", "Responsive", "High Speed"],
        },
        {
          id: "mobile",
          tag: "MOBILE // 02",
          title: "تطوير تطبيقات الجوال",
          description:
            "نحول أفكارك إلى تطبيقات عملية تسهل وصول عملائك إلى خدماتك، وتوفر تجربة استخدام متكاملة على الهواتف الذكية.",
          spanClass: "lg:col-span-5",
          previewType: "mobile",
          metrics: ["iOS & Android", "60fps UI", "Push & GPS"],
        },
        {
          id: "systems",
          tag: "SYSTEMS // 03",
          title: "الأنظمة الإدارية المخصصة",
          description:
            "نساعدك على تنظيم أعمالك من خلال أنظمة ذكية لإدارة المبيعات والمخزون والعملاء والموظفين والحجوزات والتقارير.",
          spanClass: "lg:col-span-5",
          previewType: "systems",
          metrics: ["ERP / POS", "Role Access", "Live Reports"],
        },
        {
          id: "uiux",
          tag: "DESIGN // 04",
          title: "التصميم وتجربة المستخدم",
          description:
            "نصمم واجهات عصرية ومدروسة تجعل استخدام منتجاتك الرقمية أكثر سهولة وجاذبية.",
          spanClass: "lg:col-span-4",
          previewType: "uiux",
          metrics: ["Figma Systems", "RTL First", "Prototyping"],
        },
        {
          id: "ecommerce",
          tag: "COMMERCE // 05",
          title: "حلول التجارة الإلكترونية",
          description:
            "نطور متاجر إلكترونية تساعدك على عرض منتجاتك وإدارة طلباتك وتوسيع نطاق نشاطك التجاري.",
          spanClass: "lg:col-span-3",
          previewType: "ecommerce",
          metrics: ["Online Pay", "Order Sync"],
        },
        {
          id: "support",
          tag: "CONSULT // 06",
          title: "الاستشارات التقنية",
          description:
            "نساعدك في اختيار الحلول والتقنيات المناسبة لمشروعك، ونرافقك في مراحل التخطيط والتنفيذ والتطوير.",
          spanClass: "lg:col-span-12",
          previewType: "support",
          metrics: ["Tech Architecture", "Roadmap", "Ongoing Support"],
        },
      ],
    },
    sectors: {
      title: "نطور الحلول لمختلف القطاعات",
      subtitle: "نكيّف التقنية لتلائم طبيعة كل قطاع وتحدياته التشغيلية بدقة واحترافية.",
      marketingLine: "استثمر في الحلول الرقمية التي تصنع مستقبلك.",
      items: [
        { id: "commercial", title: "الشركات والمؤسسات التجارية", icon: "building" },
        { id: "ecommerce", title: "المتاجر الإلكترونية والتجارة الرقمية", icon: "shopping" },
        { id: "realestate", title: "العقارات والتسويق العقاري", icon: "home" },
        { id: "restaurants", title: "المطاعم وخدمات التوصيل", icon: "utensils" },
        { id: "education", title: "التعليم والتدريب", icon: "graduation" },
        { id: "medical", title: "العيادات والمراكز الطبية", icon: "stethoscope" },
        { id: "hotels", title: "الفنادق والحجوزات", icon: "hotel" },
        { id: "startups", title: "المشاريع الناشئة ورواد الأعمال", icon: "rocket" },
      ],
    },
    why: {
      title: "لماذا تختار رواد كود؟",
      subtitle: "من الفكرة الأولى إلى الإطلاق، نحن معك في كل خطوة لضمان منتج رقمي يستحق المنافسة.",
      closingCta: "دعنا نبني معاً تجربة رقمية تستحق المنافسة.",
      items: [
        {
          id: "custom",
          code: "01",
          title: "حلول مصممة خصيصاً لك",
          description: "لا نعتمد الحلول الجاهزة عندما تتطلب أعمالك نظاماً مخصصاً.",
          icon: "sparkles",
        },
        {
          id: "ux",
          code: "02",
          title: "تجربة مستخدم استثنائية",
          description: "نصمم واجهات تجمع بين الجمال والسهولة والوضوح.",
          icon: "users",
        },
        {
          id: "tech",
          code: "03",
          title: "تقنيات حديثة",
          description: "نعتمد التقنيات المناسبة لبناء منتجات رقمية قوية ومستقرة.",
          icon: "cpu",
        },
        {
          id: "security",
          code: "04",
          title: "أداء وأمان",
          description: "نهتم بسرعة الأنظمة وحماية البيانات وجودة التنفيذ.",
          icon: "shield",
        },
        {
          id: "scale",
          code: "05",
          title: "قابلية التطوير",
          description: "نبني حلولاً يمكن توسيعها مستقبلاً مع نمو أعمالك.",
          icon: "layers",
        },
        {
          id: "partnership",
          code: "06",
          title: "شراكة مستمرة",
          description: "نحرص على استمرار التواصل والدعم بعد تسليم المشروع وفق نطاق الخدمة المتفق عليه.",
          icon: "handshake",
        },
      ],
    },
    portfolio: {
      title: "معرض الأعمال",
      subtitle: "مساحة مخصصة لاستعراض مشاريع رواد كود الحقيقية فور نشرها.",
      filters: [
        { id: "all", label: "الكل" },
        { id: "web", label: "مواقع ويب" },
        { id: "mobile", label: "تطبيقات جوال" },
        { id: "systems", label: "أنظمة إدارية" },
      ],
      emptyTitle: "معرض الأعمال قيد التجهيز",
      emptyDescription:
        "نعمل حالياً على توثيق وإضافة مشاريعنا الحقيقية وتفاصيلها التقنية في هذا القسم. يمكنك استعراض خدماتنا أو التواصل معنا لمناقشة مشروعك القادم.",
      emptyCta: "ناقش مشروعك معنا",
      viewDetails: "تفاصيل المشروع",
      modalTech: "التقنيات المستخدمة",
      modalImpact: "الأثر والنتائج",
      modalClose: "إغلاق",
      modalCta: "اطلب مشروعاً مشابهاً",
      projects: [],
    },
    process: {
      title: "كيف نعمل؟",
      subtitle: "رحلة تنفيذ واضحة من 6 مراحل تضمن الشفافية وجودة المخرجات في كل خطوة.",
      closingCta: "حان الوقت لنقل أعمالك إلى مستوى جديد.",
      steps: [
        {
          number: "01",
          code: "LISTEN",
          title: "الاستماع إلى فكرتك",
          description: "نفهم أهدافك واحتياجاتك والتحديات التي تواجه مشروعك.",
        },
        {
          number: "02",
          code: "PLAN",
          title: "تحليل وتخطيط المشروع",
          description: "نحدد المتطلبات ونضع تصوراً واضحاً للحل.",
        },
        {
          number: "03",
          code: "BUILD",
          title: "التصميم والتطوير",
          description: "نحول التصور إلى منتج رقمي احترافي.",
        },
        {
          number: "04",
          code: "TEST",
          title: "الاختبار وضمان الجودة",
          description: "نختبر الأداء والوظائف وتجربة المستخدم.",
        },
        {
          number: "05",
          code: "LAUNCH",
          title: "الإطلاق والتسليم",
          description: "نجهز المشروع للإطلاق وفق المتطلبات المتفق عليها.",
        },
        {
          number: "06",
          code: "EVOLVE",
          title: "المتابعة والتطوير",
          description: "نقدم الدعم والصيانة والتحديثات بحسب الاتفاق.",
        },
      ],
    },
    faq: {
      title: "الأسئلة الشائعة",
      subtitle: "إجابات واضحة على أبرز الاستفسارات حول آلية العمل وتنفيذ المشاريع.",
      items: [
        {
          id: "custom-idea",
          question: "هل يمكنني تنفيذ فكرة برمجية خاصة بي؟",
          answer: "نعم، نستقبل الأفكار والمشاريع الجديدة ونعمل على تحليلها وتحويلها إلى حلول تقنية تناسب احتياجاتك.",
        },
        {
          id: "custom-design",
          question: "هل تقدمون تصاميم مخصصة؟",
          answer: "نعم، نعمل على تصميم واجهات وتجارب استخدام تتناسب مع طبيعة المشروع وهوية النشاط التجاري.",
        },
        {
          id: "timeline",
          question: "كم يستغرق تنفيذ المشروع؟",
          answer: "تختلف المدة بحسب حجم المشروع ومتطلباته، ويتم تحديد الجدول الزمني بعد دراسة التفاصيل والاتفاق عليها.",
        },
        {
          id: "scalability",
          question: "هل يمكن تطوير المشروع مستقبلاً؟",
          answer: "نعم، نراعي قابلية التوسع والتطوير عند بناء الحلول البرمجية.",
        },
        {
          id: "support",
          question: "هل تقدمون الدعم الفني بعد إطلاق المشروع؟",
          answer: "نعم، يمكن توفير خدمات الدعم الفني والصيانة والتحديثات وفق نطاق الخدمة المتفق عليه.",
        },
        {
          id: "quote",
          question: "كيف يمكنني طلب عرض سعر؟",
          answer: "يمكنك التواصل معنا عبر نموذج التواصل وإرسال تفاصيل مشروعك، وسنعمل على دراسة احتياجاتك وتحديد المتطلبات.",
        },
        {
          id: "startups",
          question: "هل يمكنكم تنفيذ مشاريع للشركات الناشئة؟",
          answer: "نعم، يمكننا العمل على المشاريع الناشئة والأفكار الجديدة وتطوير الحلول المناسبة لمرحلة نموها.",
        },
      ],
    },
    contact: {
      title: "لديك فكرة مشروع؟ دعنا نحولها إلى واقع.",
      subtitle:
        "سواء كنت تبحث عن موقع إلكتروني احترافي، أو تطبيق جوال، أو نظام إداري متكامل، فإن فريق رواد كود مستعد للاستماع إلى فكرتك ومساعدتك في اتخاذ الخطوة الأولى نحو مشروع رقمي ناجح.",
      marketingLine: "من الفكرة الأولى إلى الإطلاق، نحن معك في كل خطوة.",
      emailLabel: "البريد الإلكتروني الرسمي",
      copyEmail: "نسخ البريد",
      copiedEmail: "تم النسخ",
      availability: "فريق رواد كود جاهز لاستقبال طلبات المشاريع الجديدة",
      quickActions: {
        quote: "اطلب عرض سعر",
        discuss: "ناقش مشروعك معنا",
        whatsapp: "تواصل عبر واتساب",
      },
      form: {
        nameLabel: "الاسم",
        namePlaceholder: "مثال: رواد كود",
        contactLabel: "وسيلة التواصل",
        contactPlaceholder: "رقم الواتساب أو البريد الإلكتروني",
        serviceLabel: "نوع المشروع",
        servicePlaceholder: "اكتب نوع المشروع المطلوب أو اختر من المقترحات...",
        servicesOptions: [
          "موقع إلكتروني احترافي",
          "تطبيق جوال (iOS / Android)",
          "نظام إداري مخصص",
          "متجر إلكتروني",
          "تصميم واجهات وتجربة المستخدم",
          "استشارة تقنية",
        ],
        budgetLabel: "الميزانية التقديرية (اختيارية)",
        budgetPlaceholder: "مثال: حسب نطاق المشروع أو رقم تقريبي",
        detailsLabel: "وصف الفكرة والمتطلبات",
        detailsPlaceholder: "اشرح فكرتك باختصار وأهم المزايا التي تحتاجها في مشروعك...",
        submit: "إرسال الطلب الآن",
        successTitle: "تم تجهيز طلبك بنجاح!",
        successDesc: "اختر وسيلة الإرسال المناسبة لإيصال تفاصيل مشروعك إلى فريق رواد كود مباشرة.",
        sendViaEmail: "إرسال عبر البريد الإلكتروني",
        sendViaWhatsapp: "إرسال عبر واتساب",
        resetForm: "إرسال طلب آخر",
      },
    },
    footer: {
      copyright: "رواد كود — نصنع التقنية التي تقود أعمالك نحو المستقبل. © 2026 جميع الحقوق محفوظة لشركة رواد كود.",
      whatsappTooltip: "تواصل معنا عبر واتساب",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      sectors: "Sectors",
      portfolio: "Portfolio",
      faq: "FAQ",
      contact: "Contact",
      cta: "Start Your Project",
      langToggleTitle: "التبديل إلى العربية",
      themeToggleTitle: "Toggle Theme",
    },
    hero: {
      slogan: "Crafting Technology That Drives Your Business Forward",
      h1: "Transforming Ambitious Ideas Into Complete Software Solutions.",
      subtitle:
        "At Rowad Code, we design and engineer websites, mobile apps, and intelligent custom systems using modern technologies to give your business a powerful digital edge.",
      marketingLine: "Your idea deserves to become a remarkable digital reality — we build solutions that serve your business goals.",
      primaryCta: "Request a Quote",
      secondaryCta: "Explore Services",
      copyCode: "Copy Code",
      copiedCode: "Copied",
      tabs: [
        {
          id: "web",
          label: "Web Platforms",
          filename: "rowad-platform.tsx",
          framework: "Next.js • Edge Architecture",
          latency: "12ms",
          lines: [
            { num: "01", code: "import { createEdgeApp } from '@rowad/core';" },
            { num: "02", code: "import { AnalyticsStream } from '@/modules/telemetry';" },
            { num: "03", code: "" },
            { num: "04", code: "export const platform = createEdgeApp({", highlight: true },
            { num: "05", code: "  locale: 'en-US', bilingualRTL: true," },
            { num: "06", code: "  performance: { seo: 'optimized', responsive: true },", highlight: true },
            { num: "07", code: "  security: ['CSP-Strict', 'ZeroTrust-Auth']," },
            { num: "08", code: "});" },
            { num: "09", code: "" },
            { num: "10", code: "await platform.deploy({ zeroDowntime: true });", highlight: true },
          ],
        },
        {
          id: "mobile",
          label: "Mobile Apps",
          filename: "rowad-mobile.dart",
          framework: "iOS & Android • 60fps",
          latency: "8ms",
          lines: [
            { num: "01", code: "class RowadMobileEngine extends StatelessWidget {" },
            { num: "02", code: "  final OrderStream liveOrders;" },
            { num: "03", code: "  const RowadMobileEngine({required this.liveOrders});" },
            { num: "04", code: "" },
            { num: "05", code: "  @override Widget build(BuildContext context) {", highlight: true },
            { num: "06", code: "    return AdaptiveScaffold(" },
            { num: "07", code: "      biometricAuth: true, offlineSync: SyncMode.instant,", highlight: true },
            { num: "08", code: "      theme: RowadTheme.highContrast()," },
            { num: "09", code: "    );" },
            { num: "10", code: "  }" },
            { num: "11", code: "}" },
          ],
        },
        {
          id: "systems",
          label: "Smart Systems",
          filename: "erp-workflow.ts",
          framework: "Custom ERP • PostgreSQL",
          latency: "14ms",
          lines: [
            { num: "01", code: "export async function syncInventoryLedger(tx: Transaction) {" },
            { num: "02", code: "  const stock = await tx.warehouse.lockAndVerify(tx.sku);" },
            { num: "03", code: "  if (!stock.available) throw new DomainError('OUT_OF_STOCK');", highlight: true },
            { num: "04", code: "" },
            { num: "05", code: "  await tx.ledger.commit({", highlight: true },
            { num: "06", code: "    invoiceId: tx.id, auditTrail: true," },
            { num: "07", code: "    notifyBranch: ['POS-01', 'ERP-CLOUD']," },
            { num: "08", code: "  });" },
            { num: "09", code: "  return { status: 'VERIFIED', integrity: '3NF-STRICT' };", highlight: true },
            { num: "10", code: "}" },
          ],
        },
      ],
    },
    about: {
      title: "Your Partners in Innovation & Digital Transformation",
      description:
        "Rowad Code is a software engineering studio specializing in modern digital solutions for individuals and enterprises. We unite design craft with engineering precision to deliver fast, secure, and intuitive products tailored to help your business scale with confidence.",
      marketingQuote: "We translate your needs into exceptional digital experiences — make technology work for your business.",
      visionTitle: "Our Vision",
      visionText:
        "To be a trusted technology partner in driving digital transformation, contributing to a more advanced digital future through innovative and sustainable software solutions.",
      missionTitle: "Our Mission",
      missionText:
        "Delivering integrated software and tech solutions that help individuals and businesses grow, optimize operations, and strengthen their digital presence through innovation, quality, and usability.",
      valuesTitle: "Our Core Values",
      values: [
        { title: "Innovation", description: "Always pursuing smarter ideas and technical solutions." },
        { title: "Quality", description: "Attention to the finest details in design and code." },
        { title: "Professionalism", description: "Committed to modern software engineering standards." },
        { title: "Transparency", description: "Clear, honest communication with our clients." },
        { title: "Continuity", description: "Evolving solutions and keeping pace with tech shifts." },
        { title: "Client Satisfaction", description: "Your project's success is the measure of ours." },
      ],
    },
    services: {
      title: "Integrated Services Built for Growth",
      subtitle:
        "Digital solutions designed to grow with your ambitions — uniting solid engineering with refined user experience.",
      closingCta: "Your next project starts with an idea, and we are here to build it.",
      items: [
        {
          id: "web",
          tag: "WEB // 01",
          title: "Web Development",
          description:
            "Building professional websites that reflect your brand identity, deliver fast smooth browsing, and are fully responsive and SEO-ready.",
          spanClass: "lg:col-span-7",
          previewType: "web",
          metrics: ["SEO Ready", "Responsive", "High Speed"],
        },
        {
          id: "mobile",
          tag: "MOBILE // 02",
          title: "Mobile App Development",
          description:
            "Turning your ideas into practical mobile applications that connect customers effortlessly to your services on smartphones.",
          spanClass: "lg:col-span-5",
          previewType: "mobile",
          metrics: ["iOS & Android", "60fps UI", "Push & GPS"],
        },
        {
          id: "systems",
          tag: "SYSTEMS // 03",
          title: "Custom Management Systems",
          description:
            "Streamlining your operations with smart systems for sales, inventory, customers, staff, bookings, and real-time reporting.",
          spanClass: "lg:col-span-5",
          previewType: "systems",
          metrics: ["ERP / POS", "Role Access", "Live Reports"],
        },
        {
          id: "uiux",
          tag: "DESIGN // 04",
          title: "UI/UX Product Design",
          description:
            "Crafting modern, thoughtful interfaces that make your digital products intuitive, clear, and engaging.",
          spanClass: "lg:col-span-4",
          previewType: "uiux",
          metrics: ["Figma Systems", "RTL & LTR", "Prototyping"],
        },
        {
          id: "ecommerce",
          tag: "COMMERCE // 05",
          title: "E-Commerce Solutions",
          description:
            "Developing online stores that help you showcase products, manage orders seamlessly, and expand your business reach.",
          spanClass: "lg:col-span-3",
          previewType: "ecommerce",
          metrics: ["Online Pay", "Order Sync"],
        },
        {
          id: "support",
          tag: "CONSULT // 06",
          title: "Tech Consulting",
          description:
            "Guiding you in selecting the right architecture and technologies, accompanying you through planning, execution, and growth.",
          spanClass: "lg:col-span-12",
          previewType: "support",
          metrics: ["Tech Architecture", "Roadmap", "Ongoing Support"],
        },
      ],
    },
    sectors: {
      title: "Solutions Tailored Across Sectors",
      subtitle: "We adapt technology to fit each industry's unique operational workflows and goals.",
      marketingLine: "Invest in digital solutions that shape your future.",
      items: [
        { id: "commercial", title: "Commercial Enterprises", icon: "building" },
        { id: "ecommerce", title: "E-Commerce & Digital Retail", icon: "shopping" },
        { id: "realestate", title: "Real Estate & Property Marketing", icon: "home" },
        { id: "restaurants", title: "Restaurants & Delivery Services", icon: "utensils" },
        { id: "education", title: "Education & Training", icon: "graduation" },
        { id: "medical", title: "Clinics & Medical Centers", icon: "stethoscope" },
        { id: "hotels", title: "Hotels & Reservations", icon: "hotel" },
        { id: "startups", title: "Startups & Entrepreneurs", icon: "rocket" },
      ],
    },
    why: {
      title: "Why Choose Rowad Code?",
      subtitle: "From the first idea to launch, we stand beside you at every step to build a competitive product.",
      closingCta: "Let's build a digital experience worthy of competing.",
      items: [
        {
          id: "custom",
          code: "01",
          title: "Tailored Solutions",
          description: "We don't rely on generic templates when your business requires a custom system.",
          icon: "sparkles",
        },
        {
          id: "ux",
          code: "02",
          title: "Exceptional UX",
          description: "Interfaces that unite visual beauty, ease of use, and clarity.",
          icon: "users",
        },
        {
          id: "tech",
          code: "03",
          title: "Modern Technologies",
          description: "Selecting the right modern stack to build resilient, stable digital products.",
          icon: "cpu",
        },
        {
          id: "security",
          code: "04",
          title: "Performance & Security",
          description: "Focused on system speed, data protection, and clean execution.",
          icon: "shield",
        },
        {
          id: "scale",
          code: "05",
          title: "Scalable Architecture",
          description: "Building solutions that expand seamlessly as your business grows.",
          icon: "layers",
        },
        {
          id: "partnership",
          code: "06",
          title: "Ongoing Partnership",
          description: "Continued communication and support post-delivery per the agreed service scope.",
          icon: "handshake",
        },
      ],
    },
    portfolio: {
      title: "Portfolio",
      subtitle: "A dedicated space for showcasing Rowad Code's real client projects.",
      filters: [
        { id: "all", label: "All" },
        { id: "web", label: "Websites" },
        { id: "mobile", label: "Mobile Apps" },
        { id: "systems", label: "Systems" },
      ],
      emptyTitle: "Portfolio Under Preparation",
      emptyDescription:
        "We are currently curating and publishing our real client projects and case studies here. Explore our services or reach out to discuss your upcoming project.",
      emptyCta: "Discuss Your Project",
      viewDetails: "Inspect Project",
      modalTech: "Technology Stack",
      modalImpact: "Business Impact",
      modalClose: "Close",
      modalCta: "Request Similar Project",
      projects: [],
    },
    process: {
      title: "How We Work",
      subtitle: "A clear 6-stage delivery journey ensuring transparency and quality at every milestone.",
      closingCta: "It's time to take your business to the next level.",
      steps: [
        {
          number: "01",
          code: "LISTEN",
          title: "Listening to Your Idea",
          description: "We understand your goals, needs, and the challenges your project faces.",
        },
        {
          number: "02",
          code: "PLAN",
          title: "Analysis & Planning",
          description: "We define requirements and architect a clear solution blueprint.",
        },
        {
          number: "03",
          code: "BUILD",
          title: "Design & Development",
          description: "We transform the blueprint into a polished digital product.",
        },
        {
          number: "04",
          code: "TEST",
          title: "Testing & QA",
          description: "We thoroughly test performance, functionality, and user experience.",
        },
        {
          number: "05",
          code: "LAUNCH",
          title: "Launch & Delivery",
          description: "We prepare and launch the project according to agreed specifications.",
        },
        {
          number: "06",
          code: "EVOLVE",
          title: "Follow-up & Growth",
          description: "Providing support, maintenance, and updates as agreed.",
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Clear answers to common questions about our workflow and project delivery.",
      items: [
        {
          id: "custom-idea",
          question: "Can I build my own custom software idea?",
          answer: "Yes, we welcome new ideas and projects, analyze them, and turn them into technical solutions tailored to your needs.",
        },
        {
          id: "custom-design",
          question: "Do you provide custom designs?",
          answer: "Yes, we craft custom UI and user experiences tailored to your project's nature and brand identity.",
        },
        {
          id: "timeline",
          question: "How long does project execution take?",
          answer: "Timelines depend on project scope and requirements, and are agreed upon after reviewing all details.",
        },
        {
          id: "scalability",
          question: "Can the project be expanded in the future?",
          answer: "Yes, we design software architectures with future scalability and growth in mind.",
        },
        {
          id: "support",
          question: "Do you offer technical support after launch?",
          answer: "Yes, post-launch support, maintenance, and updates can be provided according to the agreed service scope.",
        },
        {
          id: "quote",
          question: "How can I request a price quote?",
          answer: "Reach out via the contact form with your project details, and we will study your requirements and get back to you.",
        },
        {
          id: "startups",
          question: "Do you work with startups?",
          answer: "Yes, we collaborate with startups and new ventures to build solutions suited to their growth stage.",
        },
      ],
    },
    contact: {
      title: "Have a Project Idea? Let's Turn It Into Reality.",
      subtitle:
        "Whether you need a professional website, a mobile app, or an integrated management system, the Rowad Code team is ready to listen and help you take the first step.",
      marketingLine: "From the first idea to launch, we are with you every step of the way.",
      emailLabel: "Official Email",
      copyEmail: "Copy Email",
      copiedEmail: "Copied",
      availability: "Rowad Code team is ready for new project inquiries",
      quickActions: {
        quote: "Request a Quote",
        discuss: "Discuss Your Project",
        whatsapp: "Chat on WhatsApp",
      },
      form: {
        nameLabel: "Name",
        namePlaceholder: "e.g. Rowad Code",
        contactLabel: "Contact Method",
        contactPlaceholder: "WhatsApp number or email address",
        serviceLabel: "Project Type",
        servicePlaceholder: "Type your desired project or pick a suggestion...",
        servicesOptions: [
          "Professional Website",
          "Mobile App (iOS / Android)",
          "Custom Management System",
          "E-Commerce Store",
          "UI/UX Design",
          "Tech Consulting",
        ],
        budgetLabel: "Estimated Budget (Optional)",
        budgetPlaceholder: "e.g. Flexible or approximate range",
        detailsLabel: "Idea & Requirements",
        detailsPlaceholder: "Briefly describe your idea and key features needed...",
        submit: "Submit Request",
        successTitle: "Your Request Is Ready!",
        successDesc: "Choose your preferred channel to send your project details directly to Rowad Code.",
        sendViaEmail: "Send via Email",
        sendViaWhatsapp: "Send via WhatsApp",
        resetForm: "Send Another Request",
      },
    },
    footer: {
      copyright: "Rowad Code — Crafting Technology That Drives Your Business Forward. © 2026 All Rights Reserved.",
      whatsappTooltip: "Chat on WhatsApp",
    },
  },
};
