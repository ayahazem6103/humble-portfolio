import type { ChromeStrings } from './types'

export const en: ChromeStrings = {
  siteName: 'Aya Hazem',
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    contacts: 'Contacts',
  },
  languageToggle: {
    en: 'EN',
    ar: 'AR',
  },
  openMenu: 'Open navigation menu',
  closeMenu: 'Close navigation menu',
  hero: {
    greeting: 'Hello',
    namePrefix: "I'm",
    name: 'Aya Hazem',
    role: 'AI Engineer · LLM Systems and Backend',
    roleCompact: 'AI ENGINEER',
    projectCta: 'Got a project?',
    resumeCta: 'My resume',
  },
  tech: [
    'LangChain',
    'LangGraph',
    'PyTorch',
    'TensorFlow',
    'HuggingFace',
    'FastAPI',
    'Node.js',
    'TypeScript',
    'Redis',
    'RabbitMQ',
    'Qdrant',
    'Docker',
  ],
  about: {
    title: 'About me',
    body: "AI and Software Engineer with 1+ year of professional experience building LLM-powered applications, agentic workflows, RAG systems, and production backend services. Experienced in conversational AI, API design, database architecture, multi-tenant systems, and third-party integrations. I work across Python, FastAPI, TypeScript, Node.js, and modern LLM frameworks to deliver end-to-end AI products.",
    services: [
      {
        title: 'Agentic Systems',
        description:
          'Multi-tenant LangGraph agents for sales, support, e-commerce, and bookings — with 30+ tools, human handoffs, and multi-goal concurrency.',
        icon: 'rag',
      },
      {
        title: 'RAG and Knowledge Bases',
        description:
          'Tenant-specific RAG pipelines, vector stores, document processing, OCR, and grounded conversational AI over business knowledge.',
        icon: 'vision',
      },
      {
        title: 'Backend and Integrations',
        description:
          'REST APIs, Redis caching, RabbitMQ queues, SSE, and channel integrations across WhatsApp, Instagram, Messenger, Telegram, SMS, and email.',
        icon: 'deploy',
      },
    ],
    stats: [
      { value: '60+', label: 'B2B clients served' },
      { value: '80K+', label: 'End-user conversations' },
      { value: '1K+', label: 'Sales leads captured by AI agents' },
    ],
  },
  experience: {
    title: 'Experience',
    items: [
      {
        company: 'Botbat',
        companyDesc: 'B2B CaaS platform — omnichannel communications, AI-driven workflows, digital transformation',
        role: 'AI Engineer',
        period: 'April 2026 – Present',
        type: 'Full-time · Remote',
        bullets: [
          'Build configurable, multi-tenant LangGraph agents for sales, support, e-commerce, and bookings — 30+ tools with human handoffs and multi-goal concurrency.',
          'Integrate across WhatsApp, Instagram, Facebook Messenger, Telegram, SMS, email, and web chat; build REST APIs, Redis caching, RabbitMQ queues, and real-time SSE.',
          'Serve 60+ organizations including 10 active, each with 5–10 independently configured chatbots and 20K messages per tenant.',
          'Develop LLM-driven workflows for personalized customer journeys and campaigns using Apache Unomi CDP data.',
        ],
      },
      {
        company: 'Enterprise',
        role: 'AI Engineer',
        period: 'Sep 2025 – Present',
        type: 'Part-time · Hybrid',
        bullets: [
          "Built Nafea's conversational sales backend — 20K+ conversations, 60K+ messages, and 1K+ captured leads across six real-estate projects.",
          "Developed Amin's LangGraph interface to a real-estate financial system — natural-language search, calculations, and reports across 2K+ clients and 600+ contracts.",
          'Built a full-stack WhatsApp console with Meta API integration: multi-tenant accounts, role-based access, bulk messaging, 30K+ messages in first 2–3 months.',
          'Set up Docker deployments, GitHub Actions CI/CD pipelines, VPS hosting, and domain/web-server configuration.',
        ],
      },
      {
        company: 'Moltaqa',
        role: 'AI Engineer',
        period: 'Oct 2025 – March 2026',
        type: 'Full-time · On-Site',
        bullets: [
          'Built a full-stack BRD generation tool with AI-powered document creation and section editing.',
          'Developed social sales agents for product promotion and lead capture.',
          'Built a research assistant backend: document processing, OCR, summarization, comparison, and exam generation/grading.',
          'Contributed backend features to a personal assistant chatbot for goal tracking and personalized coaching.',
        ],
      },
    ],
  },
  projects: {
    title: 'Projects',
    github: 'View Github',
    live: 'View project',
    items: [
      {
        id: 'exam-generator',
        title: 'Exam Generator App',
        description:
          'OCR parser that extracts and preprocesses book text, chunks content by table of contents, and generates exams by subject, section, and difficulty — served as a FastAPI app on a VPS.',
        tags: ['OCR', 'FastAPI', 'NLP', 'Docker'],
        visual: 'exam',
      },
      {
        id: 'code-assistant',
        title: 'Code Assistant Agent',
        description:
          'Agent connected to a project codebase that answers questions, explains code, and scaffolds new work from the existing structure using tool-calling workflows.',
        tags: ['LangGraph', 'Agents', 'RAG', 'MCP'],
        visual: 'agent',
      },
      {
        id: 'video-moderation',
        title: 'Video Content Moderation',
        description:
          'End-to-end system that processes video frames and audio to flag explicit content, profanity, and hate speech in Arabic and English, exposed through a FastAPI service.',
        tags: ['Computer Vision', 'Audio', 'FastAPI', 'NLP'],
        visual: 'moderation',
      },
      {
        id: 'ecommerce-rag',
        title: 'E-commerce RAG Chatbot',
        description:
          'Agentic RAG chatbot built with Google Gemini that retrieves business knowledge from Qdrant and replies to customers through a FastAPI backend.',
        tags: ['Gemini', 'Qdrant', 'LangChain', 'FastAPI'],
        visual: 'rag',
      },
      {
        id: 'interior-design',
        title: 'Interior Design Generator',
        description:
          'Graduation project: a Gen-AI model that creates interior designs from text, plus editing tools for changing colors and materials. Finalist in Made in Egypt.',
        tags: ['Gen-AI', 'Diffusion', 'Editing Tools'],
        visual: 'interior',
      },
      {
        id: 'vitamin-cnn',
        title: 'Vitamin Deficiency Detection',
        description:
          'Collected a visual-signs dataset and trained a CNN classifier to detect vitamin deficiency cues, then deployed the model as an API integrated with an application.',
        tags: ['CNN', 'PyTorch', 'API', 'Healthcare'],
        visual: 'vision',
      },
    ],
  },
  education: {
    title: 'Education',
    items: [
      {
        degree: "Master's in Artificial Intelligence",
        institution: 'Faculty of Engineering, Mansoura University',
        period: 'Sep 2026 – Present',
      },
      {
        degree: 'Bachelor of Computers and Control Systems Engineering',
        institution: 'Faculty of Engineering, Mansoura University',
        period: 'Oct 2020 – July 2025',
        grade: 'Excellent',
      },
    ],
    awardsTitle: 'Awards',
    awards: [
      {
        title: 'Made in Egypt GP Competition — Finalist',
        date: 'Aug 2025',
        description: 'Reached the final round in the software dev category among 20 teams across Egypt.',
      },
      {
        title: 'IEEE Victoris 2.0 Data Science — 2nd Place',
        date: 'Sep 2023',
        description: 'Groceries price prediction and microscopic image classification with a team of 4.',
      },
      {
        title: 'ECPC Collegiate Programming — 24th Place',
        date: 'Aug 2023',
        description: 'Placed 24th out of 250+ teams in the Egyptian Collegiate Programming Contest.',
      },
      {
        title: 'IEEE Victoris 1.0 Micromouse — 1st Place',
        date: 'Sep 2022',
      },
    ],
    certsTitle: 'Certifications',
    certs: [
      {
        title: 'Deep Learning Specialization',
        date: 'May 2024',
        description: 'Andrew Ng · Coursera',
      },
      {
        title: 'Machine Learning Specialization',
        date: 'March 2024',
        description: 'Andrew Ng · Coursera',
      },
      {
        title: 'Data Scientist Professional with Python',
        date: 'May 2024',
        description: 'DataCamp',
      },
    ],
  },
  contact: {
    title: "Have a project? Let's talk!",
    subtitle: 'Tell me about the problem you want to solve with AI.',
    whatsapp: 'Message on WhatsApp',
    email: 'Send an email',
  },
  footer: {
    credit: 'Built with care for AI systems that ship.',
  },
}
