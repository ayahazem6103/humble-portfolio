import type { ChromeStrings } from './types'

export const ar: ChromeStrings = {
  siteName: 'آية حازم',
  nav: {
    home: 'الرئيسية',
    about: 'نبذة',
    projects: 'المشاريع',
    contacts: 'تواصل',
  },
  languageToggle: {
    en: 'EN',
    ar: 'AR',
  },
  openMenu: 'فتح قائمة التنقل',
  closeMenu: 'إغلاق قائمة التنقل',
  hero: {
    greeting: 'اهلا',
    namePrefix: 'انا',
    name: 'آية حازم',
    role: 'مهندسة ذكاء اصطناعي',
    roleCompact: 'مهندسة ذكاء اصطناعي',
    projectCta: 'لديك مشروع؟',
    resumeCta: 'سيرتي الذاتية',
  },
  tech: [
    'LangChain',
    'LangGraph',
    'PyTorch',
    'TensorFlow',
    'HuggingFace',
    'FastAPI',
    'Qdrant',
    'Docker',
  ],
  about: {
    title: 'نبذة عني',
    body: 'أنا مهندسة ذكاء اصطناعي مبتدئة أبني وأنشر أنظمة تعلم الآلة والتعلم العميق والذكاء التوليدي — من روبوتات الدردشة المعتمدة على RAG وخطوط OCR إلى مراقبة الفيديو وضبط نماذج اللغة الكبيرة. حاصلة على بكالوريوس هندسة الحاسبات ونظم التحكم من جامعة المنصورة بتقدير ممتاز، وأدرس حالياً درجة الماجستير في الذكاء الاصطناعي بجامعة المنصورة.',
    services: [
      {
        title: 'الذكاء التوليدي وRAG',
        description:
          'أنظمة استرجاع وكيلة، مساعدو قواعد الشيفرة، وتجارب محادثة مبنية على قواعد معرفة متجهة.',
        icon: 'rag',
      },
      {
        title: 'الرؤية الحاسوبية وOCR',
        description:
          'تحليل المستندات، معالجة الفيديو متعددة الوسائط، وتصنيف الصور باستخدام CNN وViT.',
        icon: 'vision',
      },
      {
        title: 'واجهات البرمجة والنشر',
        description:
          'خدمات FastAPI، تحزيم Docker، ونشر النماذج على خوادم VPS ومنصات السحابة.',
        icon: 'deploy',
      },
    ],
    stats: [
      { value: '+120', label: 'ساعة تدريب في الذكاء الاصطناعي' },
      { value: 'الثانية', label: 'مسابقة IEEE Victoris لعلوم البيانات' },
      { value: 'النهائي', label: 'مسابقة صنع في مصر للمشاريع' },
    ],
  },
  projects: {
    title: 'المشاريع',
    github: 'عرض Github',
    live: 'عرض المشروع',
    items: [
      {
        id: 'exam-generator',
        title: 'مولّد الامتحانات',
        description:
          'محلل OCR يستخرج نصوص الكتب ويعالجها، ويقسّم المحتوى حسب فهرس المحتويات، ويولّد امتحانات حسب المادة والقسم ومستوى الصعوبة — عبر تطبيق FastAPI على خادم VPS.',
        tags: ['OCR', 'FastAPI', 'NLP', 'Docker'],
        visual: 'exam',
      },
      {
        id: 'code-assistant',
        title: 'وكيل مساعد الشيفرة',
        description:
          'وكيل متصل بقاعدة شيفرة المشروع يجيب عن الأسئلة ويشرح الكود ويبني مشاريعاً جديدة وفق بنية المشروع باستخدام أدوات الاستدعاء.',
        tags: ['LangGraph', 'Agents', 'RAG', 'MCP'],
        visual: 'agent',
      },
      {
        id: 'video-moderation',
        title: 'مراقبة محتوى الفيديو',
        description:
          'نظام متكامل يعالج إطارات الفيديو والصوت لاكتشاف المحتوى الصريح والألفاظ المسيئة وخطاب الكراهية بالعربية والإنجليزية عبر خدمة FastAPI.',
        tags: ['Computer Vision', 'Audio', 'FastAPI', 'NLP'],
        visual: 'moderation',
      },
      {
        id: 'ecommerce-rag',
        title: 'روبوت دردشة تجارة إلكترونية',
        description:
          'نظام Agentic RAG باستخدام Google Gemini يسترجع معلومات العمل من Qdrant ويرد على العملاء عبر خلفية FastAPI.',
        tags: ['Gemini', 'Qdrant', 'LangChain', 'FastAPI'],
        visual: 'rag',
      },
      {
        id: 'interior-design',
        title: 'مولّد التصميم الداخلي',
        description:
          'مشروع التخرج: نموذج ذكاء توليدي يصمم المساحات الداخلية من النص مع أدوات لتعديل الألوان والمواد. وصل للنهائي في صنع في مصر.',
        tags: ['Gen-AI', 'Diffusion', 'Editing Tools'],
        visual: 'interior',
      },
      {
        id: 'vitamin-cnn',
        title: 'كشف نقص الفيتامينات',
        description:
          'جمع مجموعة بيانات للعلامات البصرية وتدريب مصنّف CNN للكشف عن نقص الفيتامينات، ثم نشر النموذج كواجهة برمجة ودمجه مع تطبيق.',
        tags: ['CNN', 'PyTorch', 'API', 'Healthcare'],
        visual: 'vision',
      },
    ],
  },
  contact: {
    title: 'لديك مشروع؟ لنتحدث!',
    subtitle: 'أخبرني عن المشكلة التي تريد حلها بالذكاء الاصطناعي.',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    message: 'الرسالة',
    send: 'إرسال الرسالة',
  },
  footer: {
    credit: 'صُمم بعناية لأنظمة ذكاء اصطناعي قابلة للنشر.',
  },
}
