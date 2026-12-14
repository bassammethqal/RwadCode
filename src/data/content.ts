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
  previewType: "web" | "mobile" | "systems" | "uiux" | "support";
  metrics: string[];
}

export interface WhyItem {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: "cpu" | "users" | "clock" | "layers";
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

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    contact: string;
    cta: string;
    langToggleTitle: string;
    themeToggleTitle: string;
  };
  hero: {
    badge: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    copyCode: string;
    copiedCode: string;
    tabs: CodeTab[];
  };
  about: {
    tag: string;
    title: string;
    description: string;
    stats: { value: string; numericTarget?: number; suffix?: string; prefix?: string; label: string }[];
  };
  services: {
    tag: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  why: {
    tag: string;
    title: string;
    subtitle: string;
    items: WhyItem[];
  };
  portfolio: {
    tag: string;
    title: string;
    subtitle: string;
    filters: { id: "all" | "web" | "mobile" | "systems"; label: string }[];
    viewDetails: string;
    modalTech: string;
    modalImpact: string;
    modalClose: string;
    modalCta: string;
    projects: ProjectItem[];
  };
  process: {
    tag: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  contact: {
    tag: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    availability: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      servicesOptions: string[];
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
      portfolio: "أعمالنا",
      contact: "تواصل معنا",
      cta: "اطلب مشروعك الآن",
      langToggleTitle: "Switch to English",
      themeToggleTitle: "تبديل المظهر",
    },
    hero: {
      badge: "هندسة برمجية متقنة // ROWAD CODE",
      h1: "نحول أفكارك الطموحة إلى حلول برمجية متكاملة تصنع الفارق.",
      subtitle:
        "في رواد كود، نصمم ونطور مواقع الويب، تطبيقات الجوال، والأنظمة الذكية بأحدث التقنيات لنمنح مشروعك حضوراً رقمياً قوياً يواكب المستقبل ويحقق أهدافك.",
      primaryCta: "ابدأ مشروعك معنا",
      secondaryCta: "استكشف أعمالنا",
      copyCode: "نسخ الكود",
      copiedCode: "تم النسخ",
      tabs: [
        {
          id: "web",
          label: "تطوير الويب",
          filename: "rowad-platform.tsx",
          framework: "Next.js 15 • Edge SSR",
          latency: "12ms",
          lines: [
            { num: "01", code: "import { createEdgeApp } from '@rowad/core';" },
            { num: "02", code: "import { AnalyticsStream } from '@/modules/telemetry';" },
            { num: "03", code: "" },
            { num: "04", code: "export const platform = createEdgeApp({", highlight: true },
            { num: "05", code: "  locale: 'ar-SA', direction: 'rtl'," },
            { num: "06", code: "  performance: { lighthouse: 99, cache: 'stale-while-revalidate' },", highlight: true },
            { num: "07", code: "  security: ['CSP-Strict', 'ZeroTrust-Auth']," },
            { num: "08", code: "});" },
            { num: "09", code: "" },
            { num: "10", code: "await platform.deploy({ region: 'me-central-1', zeroDowntime: true });", highlight: true },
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
          framework: "Node.js • PostgreSQL",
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
      tag: "01 // من نحن",
      title: "شركاؤك في الابتكار والتحول الرقمي",
      description:
        "رواد كود هي شركة برمجية متخصصة في بناء الحلول التقنية الحديثة للأفراد والشركات. نجمع بين الإبداع في التصميم والدقة في البرمجة لنقدم منتجات رقمية سريعة، آمنة، وسهلة الاستخدام. هدفنا ليس مجرد كتابة الأكواد، بل فهم احتياجك التجاري وبناء نظام تقني يساعدك على النمو والتوسع بثقة.",
      stats: [
        { value: "+15", numericTarget: 15, prefix: "+", label: "مشروعاً تقنياً منجزاً" },
        { value: "+98%", numericTarget: 98, prefix: "+", suffix: "%", label: "نسبة رضا العملاء" },
        { value: "24/7", label: "دعم فني واستشارات مستمرة" },
      ],
    },
    services: {
      tag: "02 // خدماتنا",
      title: "حلول هندسية مصممة لتنمية أعمالك",
      subtitle:
        "نبني كل منتج رقمي كبنية تحتية متينة قابلة للتوسع، مع واجهات عصرية تمنح عملاءك تجربة لا تُنسى.",
      items: [
        {
          id: "web",
          tag: "WEB // 01",
          title: "تطوير مواقع الويب",
          description:
            "تصميم وبرمجة مواقع تعريفية، متاجر إلكترونية، ومنصات تفاعلية متجاوبة مع جميع الشاشات وسريعة الأداء.",
          spanClass: "lg:col-span-7",
          previewType: "web",
          metrics: ["99 Performance", "SEO Ready", "SSR / Edge"],
        },
        {
          id: "mobile",
          tag: "MOBILE // 02",
          title: "تطوير تطبيقات الجوال",
          description:
            "بناء تطبيقات احترافية لأنظمة Android و iOS بتجربة مستخدم سلسة تلبي احتياجات عملائك أينما كانوا.",
          spanClass: "lg:col-span-5",
          previewType: "mobile",
          metrics: ["iOS & Android", "60fps UI", "Push & GPS"],
        },
        {
          id: "systems",
          tag: "SYSTEMS // 03",
          title: "الأنظمة الإدارية والبرمجيات الخاصة",
          description:
            "تطوير أنظمة إدارة المبيعات، الحجوزات، والمخزون المصممة خصيصاً لتنظيم سير العمل داخل منشأتك.",
          spanClass: "lg:col-span-5",
          previewType: "systems",
          metrics: ["ERP / POS", "Role Access", "Live Reports"],
        },
        {
          id: "uiux",
          tag: "DESIGN // 04",
          title: "تصميم واجهات وتجربة المستخدم",
          description:
            "رسم نماذج أولية عصرية وتجارب استخدام مدروسة تضمن سهولة التصفح وجذب الزوار من النظرة الأولى.",
          spanClass: "lg:col-span-4",
          previewType: "uiux",
          metrics: ["Figma Systems", "RTL First", "Prototyping"],
        },
        {
          id: "support",
          tag: "CARE // 05",
          title: "الاستشارات التقنية والدعم الفني",
          description:
            "مرافقتك من مرحلة الفكرة وحتى الإطلاق، مع صيانة دورية وتحديثات مستمرة لضمان استقرار مشروعك.",
          spanClass: "lg:col-span-3",
          previewType: "support",
          metrics: ["99.9% Uptime", "24/7 SLA"],
        },
      ],
    },
    why: {
      tag: "03 // لماذا رواد كود؟",
      title: "معايير هندسية لا تقبل التنازل",
      subtitle:
        "نلتزم بأعلى جودة في كل سطر برمجي وفي كل تفصيلة بصرية لضمان استدامة مشروعك.",
      items: [
        {
          id: "tech",
          code: "01",
          title: "أحدث التقنيات",
          description:
            "نعتمد على أطر عمل حديثة وموثوقة تضمن سرعة فائقة، أماناً عالياً، وتوافقاً كاملاً مع المعايير العالمية.",
          icon: "cpu",
        },
        {
          id: "ux",
          code: "02",
          title: "تصميم يركز على المستخدم",
          description:
            "نصمم واجهات بديهية ومريحة للعين ترفع معدلات التحويل وتجعل التفاعل مع نظامك سلساً وممتعاً.",
          icon: "users",
        },
        {
          id: "deadline",
          code: "03",
          title: "الالتزام بالمواعيد",
          description:
            "خارطة طريق واضحة ومراحل تسليم مجدولة بدقة، مع تقارير تقدم مستمرة دون تأخير.",
          icon: "clock",
        },
        {
          id: "scale",
          code: "04",
          title: "حلول قابلة للتوسع",
          description:
            "بنية برمجية مرنة تنمو مع توسع نشاطك التجاري وتستوعب آلاف المستخدمين دون إعادة بناء.",
          icon: "layers",
        },
      ],
    },
    portfolio: {
      tag: "04 // معرض الأعمال",
      title: "مشاريع نعتز ببنائها",
      subtitle:
        "نماذج مختارة من الأنظمة والمنصات التي صممناها وبرمجناها بعناية. انقر على أي مشروع لاستعراض التفاصيل.",
      filters: [
        { id: "all", label: "الكل" },
        { id: "web", label: "مواقع ويب" },
        { id: "mobile", label: "تطبيقات جوال" },
        { id: "systems", label: "أنظمة إدارية" },
      ],
      viewDetails: "تفاصيل المشروع",
      modalTech: "التقنيات المستخدمة",
      modalImpact: "الأثر والنتائج",
      modalClose: "إغلاق",
      modalCta: "اطلب مشروعاً مشابهاً",
      projects: [
        {
          id: "halls-booking",
          category: "web",
          categoryLabel: "مواقع ويب",
          title: "منصة حجز القاعات والاستراحات",
          summary:
            "منصة إلكترونية متكاملة لاستعراض القاعات والمنتجعات، التحقق من التوافر اللحظي، وإتمام الحجز والدفع أونلاين.",
          details:
            "تم بناء المنصة بتقنية Next.js مع محرك بحث ذكي يدعم الفلترة حسب المدينة والسعة والميزانية، ولوحة تحكم خاصة لملاك القاعات لإدارة التواريخ والأسعار الموسمية ومنع تعارض الحجوزات.",
          impact: "تقليص وقت إتمام الحجز إلى أقل من 90 ثانية ورفع نسبة الحجوزات المباشرة بنسبة 45%.",
          stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Payment Gateway"],
          year: "2026",
          accentColor: "#FE6600",
          previewMock: {
            url: "booking.rowad-demo.sa",
            metricLabel: "معدل إتمام الحجز",
            metricValue: "+45%",
            status: "LIVE // SSR",
          },
        },
        {
          id: "sales-inventory",
          category: "systems",
          categoryLabel: "أنظمة إدارية",
          title: "نظام إدارة المبيعات والمخزون",
          summary:
            "نظام ERP سحابي لإدارة نقاط البيع، تتبع حركة المستودعات، الفوترة الإلكترونية، والتقارير المالية الفورية.",
          details:
            "صُمم النظام خصيصاً للشركات متعددة الفروع لربط المبيعات اللحظية بالمخزون المركزي مع تنبيهات تلقائية لنقص الأصناف، صلاحيات دقيقة للمستخدمين، وتصدير تقارير الضرائب والأرباح.",
          impact: "توحيد جرد 6 فروع في لوحة لحظية واحدة وتقليل أخطاء التسعير والهدر بنسبة 92%.",
          stack: ["React", "Node.js", "PostgreSQL", "Prisma", "Redis"],
          year: "2026",
          accentColor: "#021D35",
          previewMock: {
            url: "erp.rowad-cloud.sa",
            metricLabel: "دقة الجرد الفوري",
            metricValue: "99.8%",
            status: "SYNCED // 3NF",
          },
        },
        {
          id: "delivery-app",
          category: "mobile",
          categoryLabel: "تطبيقات جوال",
          title: "تطبيق توصيل وطلبات",
          summary:
            "تطبيق متكامل للعملاء والمندوبين مع تتبع مباشر على الخريطة، إشعارات فورية، ومحفظة إلكترونية.",
          details:
            "تطبيق يعمل بسلاسة على iOS و Android بتجربة مستخدم سريعة تتيح استعراض المتاجر القريبة، جدولة الطلبات، تتبع مسار المندوب لحظياً، وتقييم الخدمة بلمسة واحدة.",
          impact: "أكثر من 10,000 طلب شهرياً بمتوسط زمن توصيل أقل بـ 22% بفضل التوجيه الذكي.",
          stack: ["Flutter", "Firebase", "Google Maps API", "REST & WebSockets"],
          year: "2025",
          accentColor: "#FE6600",
          previewMock: {
            url: "app.rowad-delivery.sa",
            metricLabel: "زمن الاستجابة",
            metricValue: "60fps",
            status: "iOS + ANDROID",
          },
        },
        {
          id: "real-estate",
          category: "web",
          categoryLabel: "مواقع ويب",
          title: "بوابة عقارية تفاعلية",
          summary:
            "منصة عقارية متطورة لعرض المشاريع السكنية والتجارية مع خرائط تفاعلية وحاسبة تمويل فورية.",
          details:
            "واجهة عصرية تبرز الوحدات العقارية عبر خرائط تفاعلية تحدد المرافق القريبة، مع جولات مصورة، مقارنة بين الوحدات، ونموذج حجز معاينة مباشر مرتبط بفريق المبيعات.",
          impact: "مضاعفة طلبات المعاينة المؤهلة 3 مرات خلال الربع الأول من الإطلاق.",
          stack: ["Next.js", "Motion", "Mapbox", "Headless CMS"],
          year: "2026",
          accentColor: "#021D35",
          previewMock: {
            url: "aqar.rowad-portal.sa",
            metricLabel: "نمو المعاينات",
            metricValue: "3.2x",
            status: "INTERACTIVE MAP",
          },
        },
      ],
    },
    process: {
      tag: "05 // رحلة العمل",
      title: "كيف نحول فكرتك إلى منتج حي",
      subtitle: "منهجية واضحة من 4 مراحل تضمن الشفافية والجودة في كل خطوة.",
      steps: [
        {
          number: "01",
          code: "DISCOVER",
          title: "الفهم والتحليل",
          description:
            "نجتمع معك لفهم أهدافك التجارية، جمهورك المستهدف، وتحديد المتطلبات التقنية بدقة.",
        },
        {
          number: "02",
          code: "DESIGN",
          title: "التصميم والتخطيط",
          description:
            "نرسم رحلة المستخدم ونصمم واجهات تفاعلية متكاملة تعكس هويتك قبل كتابة أول سطر كود.",
        },
        {
          number: "03",
          code: "BUILD",
          title: "البرمجة والتطوير",
          description:
            "نطور الواجهات والخوادم وقواعد البيانات بأحدث التقنيات مع تسليمات مرحلية للمراجعة.",
        },
        {
          number: "04",
          code: "LAUNCH",
          title: "الاختبار والإطلاق",
          description:
            "نختبر الأداء والأمان عبر جميع الأجهزة ثم نطلق المشروع مع دعم فني واستشارات مستمرة.",
        },
      ],
    },
    contact: {
      tag: "06 // تواصل معنا",
      title: "جاهز لإطلاق مشروعك القادم؟",
      subtitle:
        "شاركنا فكرتك أو متطلبات نظامك، وسيقوم فريقنا الهندسي بالتواصل معك لتقديم تصور تقني وخطة تنفيذ واضحة.",
      emailLabel: "البريد الإلكتروني الرسمي",
      copyEmail: "نسخ البريد",
      copiedEmail: "تم النسخ",
      availability: "متاحون لاستقبال المشاريع الجديدة — استجابة خلال 24 ساعة",
      form: {
        nameLabel: "الاسم الكامل",
        namePlaceholder: "مثال: رواد كود",
        contactLabel: "رقم الواتساب أو البريد الإلكتروني",
        contactPlaceholder: "05xxxxxxxx أو name@company.com",
        serviceLabel: "نوع الخدمة",
        servicePlaceholder: "اكتب نوع الخدمة المطلوبة أو اختر من المقترحات...",
        servicesOptions: [
          "تطوير موقع ويب أو متجر إلكتروني",
          "تطوير تطبيق جوال (iOS / Android)",
          "نظام إداري أو برمجيات خاصة (ERP / CRM)",
          "تصميم واجهات وتجربة المستخدم (UI/UX)",
          "استشارة تقنية ودعم فني",
        ],
        detailsLabel: "تفاصيل المشروع",
        detailsPlaceholder: "حدثنا باختصار عن فكرة مشروعك، أهدافك، والجدول الزمني المتوقع...",
        submit: "إرسال الطلب الآن",
        successTitle: "تم تجهيز طلبك بنجاح!",
        successDesc:
          "يمكنك إرسال التفاصيل مباشرة عبر البريد الإلكتروني أو الواتساب بضغطة واحدة ليصلك ردنا فوراً.",
        sendViaEmail: "إرسال عبر البريد الإلكتروني",
        sendViaWhatsapp: "إرسال عبر واتساب",
        resetForm: "إرسال طلب آخر",
      },
    },
    footer: {
      copyright: "رواد كود — نصنع الحلول الرقمية للمستقبل. © 2026 جميع الحقوق محفوظة لشركة رواد كود.",
      whatsappTooltip: "تواصل معنا عبر واتساب",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      portfolio: "Portfolio",
      contact: "Contact",
      cta: "Start Your Project",
      langToggleTitle: "التبديل إلى العربية",
      themeToggleTitle: "Toggle Theme",
    },
    hero: {
      badge: "PRECISION SOFTWARE ENGINEERING // ROWAD CODE",
      h1: "Transforming Ambitious Ideas Into Complete Software Solutions.",
      subtitle:
        "At Rowad Code, we design and engineer websites, mobile apps, and intelligent custom systems using modern technologies to give your business a powerful digital edge.",
      primaryCta: "Start With Us",
      secondaryCta: "Explore Our Work",
      copyCode: "Copy Code",
      copiedCode: "Copied",
      tabs: [
        {
          id: "web",
          label: "Web Platforms",
          filename: "rowad-platform.tsx",
          framework: "Next.js 15 • Edge SSR",
          latency: "12ms",
          lines: [
            { num: "01", code: "import { createEdgeApp } from '@rowad/core';" },
            { num: "02", code: "import { AnalyticsStream } from '@/modules/telemetry';" },
            { num: "03", code: "" },
            { num: "04", code: "export const platform = createEdgeApp({", highlight: true },
            { num: "05", code: "  locale: 'en-US', bilingualRTL: true," },
            { num: "06", code: "  performance: { lighthouse: 99, cache: 'stale-while-revalidate' },", highlight: true },
            { num: "07", code: "  security: ['CSP-Strict', 'ZeroTrust-Auth']," },
            { num: "08", code: "});" },
            { num: "09", code: "" },
            { num: "10", code: "await platform.deploy({ region: 'me-central-1', zeroDowntime: true });", highlight: true },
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
          framework: "Node.js • PostgreSQL",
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
      tag: "01 // ABOUT US",
      title: "Your Partners in Innovation & Digital Transformation",
      description:
        "Rowad Code is a software engineering studio specializing in modern digital solutions for individuals and enterprises. We unite design craft with engineering precision to deliver fast, secure, and intuitive products tailored to help your business scale with confidence.",
      stats: [
        { value: "+15", numericTarget: 15, prefix: "+", label: "Delivered Tech Projects" },
        { value: "+98%", numericTarget: 98, prefix: "+", suffix: "%", label: "Client Satisfaction Rate" },
        { value: "24/7", label: "Continuous Support & Consulting" },
      ],
    },
    services: {
      tag: "02 // SERVICES",
      title: "Engineering Solutions Built for Growth",
      subtitle:
        "Every digital product is crafted as resilient, scalable infrastructure paired with refined interfaces.",
      items: [
        {
          id: "web",
          tag: "WEB // 01",
          title: "Web Development",
          description:
            "Designing and engineering corporate websites, e-commerce stores, and responsive interactive platforms with blazing speed.",
          spanClass: "lg:col-span-7",
          previewType: "web",
          metrics: ["99 Performance", "SEO Ready", "SSR / Edge"],
        },
        {
          id: "mobile",
          tag: "MOBILE // 02",
          title: "Mobile App Development",
          description:
            "Building seamless Android & iOS applications with fluid UX tailored to reach your customers anywhere.",
          spanClass: "lg:col-span-5",
          previewType: "mobile",
          metrics: ["iOS & Android", "60fps UI", "Push & GPS"],
        },
        {
          id: "systems",
          tag: "SYSTEMS // 03",
          title: "Custom Management Systems",
          description:
            "Tailored sales, booking, and inventory management platforms engineered to streamline your internal operations.",
          spanClass: "lg:col-span-5",
          previewType: "systems",
          metrics: ["ERP / POS", "Role Access", "Live Reports"],
        },
        {
          id: "uiux",
          tag: "DESIGN // 04",
          title: "UI/UX Product Design",
          description:
            "Modern prototypes and thoughtful user journeys that ensure effortless navigation and immediate engagement.",
          spanClass: "lg:col-span-4",
          previewType: "uiux",
          metrics: ["Figma Systems", "RTL & LTR", "Prototyping"],
        },
        {
          id: "support",
          tag: "CARE // 05",
          title: "Tech Consulting & Support",
          description:
            "Guiding you from initial concept to launch, with ongoing maintenance and updates to keep your system rock-solid.",
          spanClass: "lg:col-span-3",
          previewType: "support",
          metrics: ["99.9% Uptime", "24/7 SLA"],
        },
      ],
    },
    why: {
      tag: "03 // WHY ROWAD CODE",
      title: "Uncompromising Engineering Standards",
      subtitle:
        "We uphold strict quality in every line of code and every visual detail to ensure lasting value.",
      items: [
        {
          id: "tech",
          code: "01",
          title: "Modern Tech Stack",
          description:
            "We build on battle-tested frameworks delivering exceptional speed, security, and global compliance.",
          icon: "cpu",
        },
        {
          id: "ux",
          code: "02",
          title: "User-Centered Design",
          description:
            "Intuitive, high-clarity interfaces that boost conversion and make every interaction effortless.",
          icon: "users",
        },
        {
          id: "deadline",
          code: "03",
          title: "On-Time Delivery",
          description:
            "Clear roadmaps and milestone-driven execution with transparent progress updates.",
          icon: "clock",
        },
        {
          id: "scale",
          code: "04",
          title: "Scalable Architecture",
          description:
            "Flexible foundations engineered to grow alongside your business without costly rewrites.",
          icon: "layers",
        },
      ],
    },
    portfolio: {
      tag: "04 // PORTFOLIO",
      title: "Selected Work & Case Studies",
      subtitle:
        "A curated showcase of platforms and systems we have engineered. Click any project to inspect its architecture.",
      filters: [
        { id: "all", label: "All" },
        { id: "web", label: "Websites" },
        { id: "mobile", label: "Mobile Apps" },
        { id: "systems", label: "Systems" },
      ],
      viewDetails: "Inspect Project",
      modalTech: "Technology Stack",
      modalImpact: "Business Impact",
      modalClose: "Close",
      modalCta: "Request Similar Project",
      projects: [
        {
          id: "halls-booking",
          category: "web",
          categoryLabel: "Websites",
          title: "Venues & Resorts Booking Platform",
          summary:
            "Full-featured booking portal for event halls and resorts with real-time availability and online payments.",
          details:
            "Built with Next.js featuring smart multi-criteria search, instant calendar locking, and a dedicated vendor dashboard for seasonal pricing and reservation management.",
          impact: "Cut checkout time under 90 seconds and increased direct online bookings by 45%.",
          stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Payment Gateway"],
          year: "2026",
          accentColor: "#FE6600",
          previewMock: {
            url: "booking.rowad-demo.sa",
            metricLabel: "Booking Conversion",
            metricValue: "+45%",
            status: "LIVE // SSR",
          },
        },
        {
          id: "sales-inventory",
          category: "systems",
          categoryLabel: "Systems",
          title: "Sales & Inventory ERP System",
          summary:
            "Cloud ERP for POS operations, multi-warehouse stock tracking, e-invoicing, and real-time financial reports.",
          details:
            "Engineered for multi-branch businesses to sync live sales with central inventory, automated low-stock alerts, granular role permissions, and instant tax/profit exports.",
          impact: "Unified 6 branches in one live dashboard and reduced pricing/stock discrepancies by 92%.",
          stack: ["React", "Node.js", "PostgreSQL", "Prisma", "Redis"],
          year: "2026",
          accentColor: "#021D35",
          previewMock: {
            url: "erp.rowad-cloud.sa",
            metricLabel: "Inventory Accuracy",
            metricValue: "99.8%",
            status: "SYNCED // 3NF",
          },
        },
        {
          id: "delivery-app",
          category: "mobile",
          categoryLabel: "Mobile Apps",
          title: "On-Demand Delivery App",
          summary:
            "Dual customer & courier mobile app with live map tracking, instant push alerts, and digital wallet.",
          details:
            "Smooth cross-platform iOS & Android app enabling nearby store discovery, scheduled orders, real-time courier routing, and one-tap service ratings.",
          impact: "10,000+ monthly orders with 22% faster average delivery times via smart routing.",
          stack: ["Flutter", "Firebase", "Google Maps API", "REST & WebSockets"],
          year: "2025",
          accentColor: "#FE6600",
          previewMock: {
            url: "app.rowad-delivery.sa",
            metricLabel: "Frame Rate",
            metricValue: "60fps",
            status: "iOS + ANDROID",
          },
        },
        {
          id: "real-estate",
          category: "web",
          categoryLabel: "Websites",
          title: "Interactive Real Estate Portal",
          summary:
            "Modern property showcase for residential & commercial developments with interactive maps and mortgage calculator.",
          details:
            "Editorial interface highlighting properties on interactive maps with nearby amenities, virtual tours, side-by-side unit comparisons, and direct viewing scheduling.",
          impact: "Tripled qualified viewing requests within the first quarter post-launch.",
          stack: ["Next.js", "Motion", "Mapbox", "Headless CMS"],
          year: "2026",
          accentColor: "#021D35",
          previewMock: {
            url: "aqar.rowad-portal.sa",
            metricLabel: "Lead Growth",
            metricValue: "3.2x",
            status: "INTERACTIVE MAP",
          },
        },
      ],
    },
    process: {
      tag: "05 // WORK PROCESS",
      title: "How We Turn Ideas Into Reality",
      subtitle: "A structured 4-stage methodology ensuring clarity and quality at every milestone.",
      steps: [
        {
          number: "01",
          code: "DISCOVER",
          title: "Discovery & Analysis",
          description:
            "We align on your business goals, target audience, and exact technical specifications.",
        },
        {
          number: "02",
          code: "DESIGN",
          title: "Design & Architecture",
          description:
            "We map user journeys and craft interactive UI prototypes before writing the first line of code.",
        },
        {
          number: "03",
          code: "BUILD",
          title: "Engineering & Development",
          description:
            "We build frontend, backend, and databases with modern stacks and milestone previews.",
        },
        {
          number: "04",
          code: "LAUNCH",
          title: "Testing & Launch",
          description:
            "Rigorous cross-device QA and security checks, followed by launch and continuous support.",
        },
      ],
    },
    contact: {
      tag: "06 // CONTACT US",
      title: "Ready to Launch Your Next Project?",
      subtitle:
        "Share your idea or system requirements, and our engineering team will respond with a clear technical roadmap.",
      emailLabel: "Official Email",
      copyEmail: "Copy Email",
      copiedEmail: "Copied",
      availability: "Accepting new projects — Response within 24 hours",
      form: {
        nameLabel: "Full Name",
        namePlaceholder: "e.g. Rowad Code",
        contactLabel: "WhatsApp Number or Email",
        contactPlaceholder: "+966 5x xxx xxxx or name@company.com",
        serviceLabel: "Service Type",
        servicePlaceholder: "Type your desired service or pick a suggestion...",
        servicesOptions: [
          "Web Development / E-Commerce",
          "Mobile App Development (iOS / Android)",
          "Custom Management System (ERP / CRM)",
          "UI/UX Product Design",
          "Tech Consulting & Support",
        ],
        detailsLabel: "Project Details",
        detailsPlaceholder: "Briefly describe your project goals, features, and expected timeline...",
        submit: "Submit Request",
        successTitle: "Your Request Is Ready!",
        successDesc:
          "Send your details directly via Email or WhatsApp in one click for an immediate response.",
        sendViaEmail: "Send via Email",
        sendViaWhatsapp: "Send via WhatsApp",
        resetForm: "Send Another Request",
      },
    },
    footer: {
      copyright: "Rowad Code — Engineering Digital Solutions for the Future. © 2026 All Rights Reserved.",
      whatsappTooltip: "Chat on WhatsApp",
    },
  },
};
