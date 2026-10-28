import type { ChromeStrings } from './types'

export const en: ChromeStrings = {
  siteName: 'Aya Hazem',
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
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
    role: 'Junior AI Engineer',
    roleCompact: 'JUNIOR AI ENGINEER',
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
    'Qdrant',
    'Docker',
  ],
  about: {
    title: 'About me',
    body: "I'm a Junior AI Engineer building and deploying machine-learning, deep-learning, and generative-AI systems — from RAG chatbots and OCR pipelines to video moderation and LLM fine-tuning. I hold a Bachelor's in Computers and Control Systems from Mansoura University (Excellent), and I'm currently studying for my Master's degree in AI at Mansoura University.",
    services: [
      {
        title: 'Generative AI & RAG',
        description:
          'Agentic retrieval systems, codebase assistants, and grounded chat experiences with vector stores.',
        icon: 'rag',
      },
      {
        title: 'Computer Vision & OCR',
        description:
          'Document parsing, multimodal video analysis, and image classification with CNNs and ViTs.',
        icon: 'vision',
      },
      {
        title: 'APIs & Deployment',
        description:
          'FastAPI services, Docker packaging, and shipping models to VPS and cloud app platforms.',
        icon: 'deploy',
      },
    ],
    stats: [
      { value: '120+', label: 'Hours of AI training' },
      { value: '2nd', label: 'IEEE Victoris DS competition' },
      { value: 'Final', label: 'Made in Egypt GP round' },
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
  contact: {
    title: "Have a project? Let's talk!",
    subtitle: 'Tell me about the problem you want to solve with AI.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
  },
  footer: {
    credit: 'Built with care for AI systems that ship.',
  },
}
