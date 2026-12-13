export const siteConfig = {
  name: { ar: "معرض المشاريع", en: "Project Portfolio" },
  role: { ar: "أمن سيبراني وتطوير تجارب رقمية", en: "Cybersecurity & Digital Experiences" },
  whatsapp: "966500000000",
  whatsappMessage: {
    ar: "مرحبًا، شاهدت معرض مشاريعك وأرغب في التواصل معك.",
    en: "Hello, I viewed your project portfolio and would like to connect.",
  },
};

const localized = (ar, en) => ({ ar, en });

export const projects = [
  {
    id: "secure-payment", title: localized("تكامل بوابة الدفع الآمنة", "Secure Payment Gateway Integration"),
    category: localized("الأمن السيبراني · التقنية المالية · API آمنة", "Cybersecurity · FinTech · Secure API"),
    description: localized("نظام دفع إلكتروني آمن يربط تطبيقات الويب ببوابة PayPal دون تخزين بيانات البطاقات.", "A secure payment system connecting web apps to PayPal without storing card data."),
    problem: localized("تقليل مخاطر معالجة المدفوعات والتلاعب بالمعاملات.", "Reducing payment-processing and transaction-tampering risks."),
    solution: localized("واجهة آمنة مع مصادقة، تحقق من الإشعارات، تحديد الطلبات وتشفير الاتصال.", "A secure API with authentication, webhook verification, rate limiting and encrypted transport."),
    technologies: "Node.js · Express · PostgreSQL · PayPal · JWT · STRIDE", image: "/projects/secure-payment.png",
    url: "https://github.com/anaaba00001-pixel/secure-payment-gateway-integration", label: localized("مشروع التخرج", "Graduation Project"),
  },
  {
    id: "marsad", title: localized("مرصد", "Marsad"), category: localized("الأمن السيبراني · SOC · تحليل البيانات", "Cybersecurity · SOC · Data Analytics"),
    description: localized("منصة عربية لتحليل التنبيهات الأمنية ودعم محللي مراكز العمليات الأمنية.", "An Arabic platform for security-alert analysis and SOC analyst workflows."),
    problem: localized("كثرة التنبيهات وصعوبة تصنيفها وترتيب أولوياتها.", "Alert overload makes classification and prioritization difficult."),
    solution: localized("تجميع الأحداث المترابطة وتحويلها إلى حالات قابلة للتحليل والتوثيق.", "Correlating related events into cases that can be analyzed and documented."),
    technologies: "SQLite · CSV Processing · Event Correlation", image: "/projects/marsad.jpg",
    url: "https://github.com/anaaba00001-pixel/soc-alert-triage-analytics-arabic", label: localized("300 تنبيه تجريبي", "Tested with 300 alerts"),
  },
  {
    id: "dependency-guard", title: localized("حارس الاعتماديات", "Dependency Guard"), category: localized("الأمن السيبراني · أمن البرمجيات", "Cybersecurity · Software Security"),
    description: localized("أداة عربية لفحص المكتبات والاعتماديات واكتشاف الثغرات المعروفة.", "An Arabic tool for scanning software dependencies for known vulnerabilities."),
    problem: localized("قد تحتوي المكتبات المستخدمة على ثغرات تؤثر على أمان التطبيق.", "Third-party libraries may contain vulnerabilities that compromise applications."),
    solution: localized("رفع ملفات الاعتماديات وتحليلها وعرض نتائج الفحص بمعلومات أمنية واضحة.", "Upload dependency files, scan them and present clear vulnerability findings."),
    technologies: "OSV-Scanner · Node.js · Vite · REST API", image: "/projects/dependency-guard.jpg",
    url: "https://dependency-guard.vercel.app/", label: localized("أداة أمنية", "Security Tool"),
  },
  {
    id: "hail-trails", title: localized("مسارات حائل", "Hail Trails"), category: localized("خرائط تفاعلية · سياحة · تطوير ويب", "Interactive Maps · Tourism · Web Development"),
    description: localized("منصة تفاعلية لاكتشاف مسارات المشي والهايكنج في منطقة حائل.", "An interactive platform for discovering hiking and walking trails in Hail."),
    problem: localized("تشتت معلومات المسارات الطبيعية وصعوبة التخطيط للرحلات.", "Scattered trail information makes trip planning difficult."),
    solution: localized("خريطة موحدة مع البحث والتصفية والصور ومستوى الصعوبة وإرشادات السلامة.", "A unified map with search, filters, imagery, difficulty levels and safety guidance."),
    technologies: "React · TypeScript · MapLibre GL · Vite", image: "/textures/DSC00983.jpg",
    url: "https://sup0.vercel.app/", label: localized("صورة مؤقتة", "Temporary Image"),
  },
  {
    id: "dalal-hail", title: localized("دلال حائل", "Dalal Hail"), category: localized("السياحة · الخرائط · تطبيقات الجوال", "Tourism · Maps · Mobile Applications"),
    description: localized("دليل رقمي يساعد السكان والزوار على اكتشاف الأماكن والوجهات في حائل.", "A digital guide helping residents and visitors discover destinations across Hail."),
    problem: localized("تشتت المعلومات السياحية والخدمية.", "Tourism and service information is fragmented."),
    solution: localized("تنظيم الوجهات ضمن تصنيفات واضحة وربطها بخريطة تفاعلية.", "Organizing destinations into clear categories on an interactive map."),
    technologies: "Flutter · Interactive Maps", image: "/textures/DSC01011.jpg",
    url: "https://anaaba00001-pixel.github.io/-Dalal-Hail-Review./", label: localized("مخصص من SpotWise", "Adapted from SpotWise"),
  },
  {
    id: "sallim", title: localized("سَلِّم", "Sallim"), category: localized("إدارة الأعمال · تطبيقات الويب", "Business Management · Web Applications"),
    description: localized("نظام رقمي لإدارة عمليات تأجير المعدات وتوثيق التسليم والاستلام.", "A digital system for equipment rentals, handovers and returns."),
    problem: localized("صعوبة متابعة عمليات التأجير بالطرق التقليدية.", "Traditional workflows make rental tracking difficult."),
    solution: localized("إدارة الطلبات والسجلات محليًا مع وضع تجريبي ببيانات نموذجية.", "Local request and record management with a sample-data demo mode."),
    technologies: "Web Application · Local Storage", image: "/textures/DSC01040.jpg",
    url: "https://github.com/anaaba00001-pixel/sallim", label: localized("صورة مؤقتة", "Temporary Image"),
  },
  {
    id: "waraq", title: localized("ورق", "Waraq"), category: localized("الإنتاجية · تطبيقات الويب", "Productivity · Web Applications"),
    description: localized("مساحة رقمية عربية بسيطة لتدوين الملاحظات وتنظيم الأفكار.", "A simple Arabic space for writing notes and organizing ideas."),
    problem: localized("تشتت الملاحظات والحاجة إلى أداة لا تتطلب حسابًا.", "Notes become scattered and many tools require an account."),
    solution: localized("الكتابة والتنظيم والبحث والحفظ محليًا مباشرة من المتصفح.", "Write, organize, search and save notes locally in the browser."),
    technologies: "Web Application · Browser Storage", image: "/textures/DSC01064.jpg",
    url: "https://github.com/anaaba00001-pixel/waraq", label: localized("صورة مؤقتة", "Temporary Image"),
  },
  {
    id: "capsule", title: localized("كبسولة", "Capsule"), category: localized("متحف رقمي · تجربة تفاعلية", "Digital Museum · Interactive Experience"),
    description: localized("معرض تاريخي رقمي يأخذ المستخدم في رحلة لاستكشاف قطع أثرية حقيقية.", "A digital historical exhibition for exploring real artifacts."),
    problem: localized("طرق العرض التقليدية تحد من التفاعل مع المعلومات التاريخية.", "Traditional displays limit engagement with historical information."),
    solution: localized("ست قطع أثرية مع معلومات موثقة وحركات وانتقالات بصرية تفاعلية.", "Six artifacts presented with historical context, motion and interactive transitions."),
    technologies: "HTML · CSS · JavaScript", image: "/projects/capsule.jpg",
    url: "https://anaaba00001-pixel.github.io/-/", label: localized("تجربة متحفية", "Museum Experience"),
  },
  {
    id: "muqabil", title: localized("مُقابِل", "Muqabil"), category: localized("الذكاء الاصطناعي · التطوير المهني", "Artificial Intelligence · Career Development"),
    description: localized("منصة ذكية تساعد الباحثين عن عمل على الاستعداد للمقابلات الوظيفية.", "An AI platform helping job seekers prepare for interviews."),
    problem: localized("صعوبة تقييم جودة الإجابات والاستعداد للمقابلة.", "Candidates struggle to evaluate answers and prepare effectively."),
    solution: localized("أسئلة تدريبية وتحليل للإجابات وملاحظات وتقارير أداء.", "Practice questions, answer analysis, feedback and performance reports."),
    technologies: "Artificial Intelligence · Web Application", image: "/projects/muqabil.jpg",
    url: "https://muqabil.vercel.app/", label: localized("تدريب ذكي", "AI Coaching"),
  },
  {
    id: "tifl", title: localized("طفل", "Tifl"), category: localized("تقنيات التعليم · تعلم تفاعلي", "EdTech · Interactive Learning"),
    description: localized("منصة تعليمية عربية متكاملة تجمع التعليم والترفيه للأطفال.", "An Arabic educational platform combining learning and play for children."),
    problem: localized("قلة المحتوى التفاعلي المساند لمكتبة الطفل.", "Limited interactive digital content complements children’s libraries."),
    solution: localized("32 لعبة وأربعة أقسام وملفات أطفال ولوحة متابعة لولي الأمر.", "32 games, four sections, child profiles and a parental dashboard."),
    technologies: "HTML · CSS · JavaScript · PHP · MySQL", image: "/projects/tifl.jpg",
    url: "https://anaaba00001-pixel.github.io/pp-tifl/", label: localized("مبادرة فردية", "Independent Initiative"),
  },
  {
    id: "fixflow", title: localized("فِكس فلو", "FixFlow"), category: localized("SaaS · إدارة الصيانة", "SaaS · Maintenance Management"),
    description: localized("نظام عربي مركزي لإدارة طلبات الصيانة وتوثيق الأعطال.", "A centralized Arabic system for maintenance requests and fault reporting."),
    problem: localized("صعوبة توثيق الأعطال ومتابعتها بالطرق التقليدية.", "Manual methods make reporting and tracking faults difficult."),
    solution: localized("تقديم البلاغات ومتابعتها عبر منصة مركزية باستخدام رموز QR.", "Submit and track maintenance reports centrally using QR codes."),
    technologies: "SaaS · QR Workflows · Web Application", image: "/projects/fixflow.jpg",
    url: "https://fixflow-three-khaki.vercel.app/", label: localized("للمدارس والمنشآت", "For Schools & Facilities"),
  },
  {
    id: "hail-memory", title: localized("ذاكرة حائل", "Hail Memory"), category: localized("التراث الثقافي · 3D · متحف رقمي", "Cultural Heritage · 3D · Digital Museum"),
    description: localized("متحف رقمي تفاعلي يوثق تراث منطقة حائل ومقتنياتها.", "An interactive digital museum documenting the heritage of Hail."),
    problem: localized("صعوبة الوصول إلى المقتنيات والمعلومات التاريخية المرتبطة بها.", "Heritage objects and their historical context can be difficult to access."),
    solution: localized("استكشاف نماذج ثلاثية الأبعاد وتوثيق المعلومات والمساهمات المجتمعية.", "Explore 3D artifacts with documented history and community contributions."),
    technologies: "3D Web · JavaScript · Node.js · Supabase", image: "/projects/hail-memory.jpg",
    url: "https://hail-memory-vercel.vercel.app/", label: localized("متحف تفاعلي", "Interactive Museum"),
  },
  {
    id: "reconciliation", title: localized("مطابقة الطلبات والدفعات", "Order & Payment Reconciliation"), category: localized("التقنية المالية · تحليل البيانات · الأتمتة", "FinTech · Data Analytics · Automation"),
    description: localized("أداة لمطابقة بيانات الطلبات مع سجلات المدفوعات تلقائيًا.", "A tool that automatically reconciles order data with payment records."),
    problem: localized("المطابقة اليدوية للبيانات المالية تستهلك الوقت والجهد.", "Manual financial reconciliation is slow and labor-intensive."),
    solution: localized("قراءة ملفي Excel ومقارنة السجلات وتجميع النتائج في تقرير موحد.", "Read two Excel files, compare records and compile a unified report."),
    technologies: "Excel Processing · Data Matching · Automation", image: "/textures/DSC01489.jpg",
    url: "#", label: localized("صورة مؤقتة", "Temporary Image"),
  },
];

export const copy = {
  ar: { cover: "الغلاف", project: "مشروع", backCover: "الغلاف الخلفي", viewProject: "عرض المشروع", whatsapp: "تواصل عبر واتساب", language: "English", hint: "اسحب للاستكشاف · اضغط على الصفحة للتقليب", problem: "التحدي", solution: "الحل" },
  en: { cover: "Cover", project: "Project", backCover: "Back cover", viewProject: "View project", whatsapp: "Chat on WhatsApp", language: "العربية", hint: "Drag to explore · click a page to turn", problem: "Challenge", solution: "Solution" },
};
