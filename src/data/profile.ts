export const PROFILE = {
  name: 'Sakshi Kumari',
  roleLine: 'AI/ML Engineer | Applied NLP & RAG | Python Systems',
  location: 'Udaipur, Rajasthan, India',
  shortLocation: 'Udaipur, IN',
  badge: 'AI/ML & APPLIED NLP ENGINEER / INDIA',
  availability:
    'Open to AI/ML engineering, applied NLP, RAG systems, and intelligent automation roles.',
  email: 'skshikumari271@gmail.com',
  phone: '+91 9783555960',
  phoneHref: 'tel:+919783555960',
  githubUrl: 'https://github.com/SakshiKumari271',
  githubLabel: 'github.com/SakshiKumari271',
  linkedinUrl: 'https://linkedin.com/in/sakshisingh271',
  linkedinLabel: 'linkedin.com/in/sakshisingh271',
  degree: 'B.Tech CSE',
  institute: 'GITS Udaipur',
  fullInstitute: 'Geetanjali Institute of Technical Studies, Udaipur',
  cgpa: '8.49',
  graduation: 'May 2027',
  heroImageUrl: '/images/hero-backdrop.jpg',
  aboutImageUrl: '/images/about-workstation.jpg',
} as const;

export interface TimelineEntry {
  period: string;
  title: string;
  description: string;
  accent: 'muted' | 'secondary' | 'primary' | 'solid-primary';
}

export const LEARNING_TIMELINE: TimelineEntry[] = [
  {
    period: '2023 — Foundation',
    title: 'B.Tech Computer Science & Engineering',
    description:
      'Started undergraduate studies at Geetanjali Institute of Technical Studies, Udaipur (following Senior Secondary at V.B. Balika Vidyapith School). Built core fluency in Python, C++, data structures, and clean CLI tooling.',
    accent: 'muted',
  },
  {
    period: 'October 2024 — Machine Learning',
    title: 'Introduction to Machine Learning — NPTEL, IIT Madras',
    description:
      'Completed NPTEL certification from IIT Madras. Applied supervised learning, SMOTE class balancing, and threshold optimization to build FinShield, an end-to-end fraud detection pipeline.',
    accent: 'secondary',
  },
  {
    period: '2025 — Systems, Research & Applied AI',
    title: 'JETIR Publication, NPTEL OOP & OS, Deloitte Virtual Internship',
    description:
      'Published "The Evolution of Sentiment Analysis in NLP" in JETIR Journal (2025). Earned NPTEL certifications in Object-Oriented Programming (IIT Roorkee, May 2025) and Operating Systems (IIT Kharagpur, Nov 2025), and completed the Deloitte Virtual Internship via Forage (July 2025).',
    accent: 'primary',
  },
  {
    period: 'May 2026 – August 2026 — Industry Automation',
    title: 'Automation Engineer — Iverton AI',
    description:
      'Built production automation workflows using n8n, contributed to quality assurance, tested UI flows, and executed functional testing while expanding into RAG systems like ManuscriptLens AI and ColdForge.',
    accent: 'solid-primary',
  },
];

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: string;
  summary: string;
  highlights: string[];
  tools: string[];
  accent: 'primary' | 'secondary';
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'iverton-ai',
    period: 'May 2026 – August 2026',
    role: 'Automation Engineer',
    organization: 'Iverton AI',
    type: 'Industry Internship / Role',
    summary:
      'Built automation workflows using n8n, worked on quality assurance, tested UI flows, and performed functional testing across production pipelines.',
    highlights: [
      'Designed and connected multi-step automation workflows using n8n across APIs, webhooks, and operational triggers.',
      'Executed quality assurance reviews and verified end-to-end UI flows across active releases.',
      'Performed functional testing on production pipelines to reduce repetitive manual verification steps.',
    ],
    tools: ['n8n Workflows', 'QA & UI Testing', 'Functional Testing', 'Workflow Automation', 'SDLC'],
    accent: 'primary',
  },
  {
    id: 'deloitte-forage',
    period: 'July 2025',
    role: 'Virtual Internship',
    organization: 'Deloitte (via Forage)',
    type: 'Virtual Experience Program',
    summary:
      'Completed the Deloitte Virtual Internship program through Forage, strengthening structured problem solving and real-world engineering workflow exposure.',
    highlights: [
      'Completed industry-simulated tasks focused on practical engineering communication and delivery standards.',
      'Reinforced structured analysis, documentation, and SDLC-aligned execution.',
    ],
    tools: ['Problem Solving', 'SDLC', 'Documentation'],
    accent: 'secondary',
  },
];

export const RESEARCH_PUBLICATION = {
  journal: 'JETIR Journal · 2025',
  year: '2025',
  title: 'The Evolution of Sentiment Analysis in NLP',
  summary:
    'Examining the progression from lexicon-based methods to Transformer architectures (BERT, RoBERTa) and multimodal audio-visual cross-modal consistency.',
  themes: [
    {
      stage: '01 · Classical Era',
      heading: 'Lexicon-Based Methods',
      detail:
        'Rule-driven sentiment scoring built on curated polarity dictionaries and statistical word frequencies, effective for constrained domains but brittle against sarcasm and context shifts.',
    },
    {
      stage: '02 · Contextual Shift',
      heading: 'Transformer Architectures (BERT, RoBERTa)',
      detail:
        'Bidirectional self-attention enabled models to encode surrounding syntax and nuance directly, dramatically improving classification fidelity on informal and ambiguous text.',
    },
    {
      stage: '03 · Cross-Modal Frontier',
      heading: 'Multimodal Audio-Visual Consistency',
      detail:
        'Combining textual transcripts with vocal tone and visual cues to align sentiment signals across modalities when text alone obscures speaker intent.',
    },
  ],
  keywords: ['BERT & RoBERTa', 'Multimodal NLP', 'Natural Language Inference', 'DeBERTa-v3', 'PyTorch'],
};

export interface EducationEntry {
  period: string;
  level: string;
  institution: string;
  location: string;
  score?: string;
  detail: string;
  accent: 'primary' | 'secondary';
}

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    period: '2023 – Present',
    level: 'Bachelor of Technology (Computer Science & Engineering)',
    institution: 'Geetanjali Institute of Technical Studies (GITS)',
    location: 'Udaipur, Rajasthan',
    score: 'CGPA 8.49',
    detail:
      'Current Status: 4th Year / 6th Semester. Focused on Python development, machine learning pipelines, data structures, operating systems, object-oriented programming, and applied AI research.',
    accent: 'primary',
  },
  {
    period: '2023',
    level: 'Senior Secondary (12th Grade)',
    institution: 'V.B. Balika Vidyapith School',
    location: 'India',
    detail:
      'Completed Senior Secondary (12th Grade) before beginning undergraduate Computer Science & Engineering studies at GITS Udaipur.',
    accent: 'secondary',
  },
];

export interface CertificationEntry {
  date: string;
  title: string;
  issuer: string;
  focus: string;
  accent: 'primary' | 'secondary';
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    date: 'Nov 2025',
    title: 'Introduction to Operating Systems',
    issuer: 'NPTEL (IIT Kharagpur)',
    focus: 'Concurrency, scheduling, memory management, and process management fundamentals.',
    accent: 'primary',
  },
  {
    date: 'July 2025',
    title: 'Deloitte Virtual Internship',
    issuer: 'Completed via Forage',
    focus: 'Industry-simulated practical engineering and structured software delivery workflows.',
    accent: 'secondary',
  },
  {
    date: 'May 2025',
    title: 'Object-Oriented Programming',
    issuer: 'NPTEL (IIT Roorkee)',
    focus: 'Modular class hierarchies, encapsulation, and maintainable system abstractions.',
    accent: 'primary',
  },
  {
    date: 'Oct 2024',
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL (IIT Madras)',
    focus: 'Supervised learning, classification evaluation, and applied ML modeling foundations.',
    accent: 'secondary',
  },
];
