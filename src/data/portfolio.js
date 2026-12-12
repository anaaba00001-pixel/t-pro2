export const siteConfig = {
  name: { ar: "مساحة إبداعية", en: "Creative Studio" },
  role: { ar: "مصمم ومطوّر تجارب رقمية", en: "Designer & Digital Experience Developer" },
  whatsapp: "966500000000",
  whatsappMessage: {
    ar: "مرحبًا، شاهدت معرض أعمالك وأرغب في مناقشة مشروع جديد.",
    en: "Hello, I saw your portfolio and would like to discuss a new project.",
  },
  social: {
    instagram: "https://instagram.com/",
    behance: "https://behance.net/",
  },
};

const photos = [
  "DSC00680", "DSC00933", "DSC00966", "DSC00983", "DSC01011",
  "DSC01040", "DSC01064", "DSC01071", "DSC01103", "DSC01145",
  "DSC01420", "DSC01461", "DSC01489",
];

const samples = [
  ["هوية علامة عصرية", "Modern Brand Identity", "هوية بصرية", "Brand Identity"],
  ["منصة ثقافية", "Cultural Platform", "تجربة رقمية", "Digital Experience"],
  ["حملة اتجاه جديد", "New Direction Campaign", "حملة إبداعية", "Creative Campaign"],
  ["متجر مفاهيمي", "Concept Store", "تجارة إلكترونية", "E-commerce"],
  ["مجلة المشهد", "Scene Magazine", "تصميم تحريري", "Editorial Design"],
  ["مساحة نواة", "Nucleus Space", "هوية مكان", "Spatial Identity"],
  ["تطبيق مدار", "Orbit App", "تصميم منتج", "Product Design"],
  ["أرشيف المدينة", "City Archive", "سرد بصري", "Visual Storytelling"],
  ["استوديو ضوء", "Light Studio", "موقع تفاعلي", "Interactive Website"],
  ["مجموعة تكوين", "Form Collection", "إخراج فني", "Art Direction"],
  ["مهرجان أثر", "Athar Festival", "هوية فعالية", "Event Identity"],
  ["منصة مدى", "Mada Platform", "واجهة وتجربة مستخدم", "UI/UX Design"],
  ["كتاب تحولات", "Transitions Book", "تصميم مطبوع", "Print Design"],
];

export const projects = samples.map(([arTitle, enTitle, arCategory, enCategory], index) => ({
  id: `project-${index + 1}`,
  title: { ar: arTitle, en: enTitle },
  category: { ar: arCategory, en: enCategory },
  description: {
    ar: "مشروع تجريبي يوضح أسلوب العمل من الفكرة الأولى حتى بناء تجربة بصرية متكاملة وواضحة.",
    en: "A sample project showing the journey from an initial idea to a clear, cohesive visual experience.",
  },
  image: `/textures/${photos[index]}.jpg`,
  year: String(2026 - (index % 4)),
  url: "#",
}));

export const copy = {
  ar: {
    cover: "الغلاف", project: "مشروع", backCover: "الغلاف الخلفي",
    viewProject: "عرض المشروع", whatsapp: "تواصل عبر واتساب", language: "English",
    hint: "اسحب للاستكشاف · اضغط على الصفحة للتقليب",
  },
  en: {
    cover: "Cover", project: "Project", backCover: "Back cover",
    viewProject: "View project", whatsapp: "Chat on WhatsApp", language: "العربية",
    hint: "Drag to explore · click a page to turn",
  },
};
