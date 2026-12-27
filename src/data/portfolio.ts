export const profile = {
  sample: false,
  name: 'Wisa Ahmaduta Dinutama',
  role: 'Information Systems and Technology Student',
  shortName: 'Wisa',
  educationIntro: 'an Information Systems and Technology student at ITB',
  intro: 'I train AI models and build software.',
  bio: 'I’m a software engineer working across applied AI and data science, specializing in document intelligence and agentic systems. I also bring a strong product perspective, taking ideas from technical feasibility to working software people actually use.',
  email: 'wiseowisa@gmail.com',
  github: 'https://github.com/wisauce',
  linkedin: 'https://www.linkedin.com/in/wisaahmaduta/',
  skills: ['Python', 'TypeScript', 'Go', 'PyTorch', 'YOLO', 'OpenCV', 'scikit-learn', 'React', 'FastAPI', 'PostgreSQL', 'Docker'],
};

export const background = [
  {
    section: 'Experience',
    title: 'Software Engineer Intern',
    organization: 'ParagonCorp',
    dates: 'Jun 2026 – Present',
    detail: 'Led an AI tax validation proof of concept valued at over Rp400 million and built a custom agentic retrieval harness for a software documentation chatbot.',
  },
  {
    section: 'Experience',
    title: 'AI Engineer Intern',
    organization: 'Containder',
    dates: 'May – Jul 2025',
    detail: 'Developed an object detection system using YOLO and OpenCV for waste management and reduced hardware production costs by approximately 70% through architecture changes.',
  },
  {
    section: 'Experience',
    title: 'Project Consultant',
    organization: 'by.U',
    dates: 'Apr – Aug 2025',
    detail: 'Assessed technical feasibility and analyzed UX and technical constraints to recommend improvements to the by.U mobile app.',
  },
  {
    section: 'Education',
    title: 'Bachelor of Information Systems and Technology',
    organization: 'Institut Teknologi Bandung',
    dates: 'Jul 2023 – Present',
    detail: 'GPA 3.79/4.00. Minor in AI and Data Science.',
  },
  {
    section: 'Education',
    title: 'Computer Science and Data Science Exchange',
    organization: 'TU Delft',
    dates: 'Feb – Sep 2027 (upcoming)',
    detail: 'Scheduled exchange semester in the Netherlands.',
  },
];

export const achievements = [
  {
    title: 'Outstanding Student · GCI UTokyo',
    detail: 'Chosen as one of 27 outstanding students from 7,700+ participants, and placed third in an internal Kaggle competition. Learned machine learning directly at the University of Tokyo, applying ensemble learning and feature engineering.',
  },
  {
    title: 'National Data Mining Finalist · GEMASTIK 2026',
    detail: 'Top 20 of 332 teams from prestigious universities across Indonesia. Co-authored a paper on a CNN-based approach for remote sensing of mangrove blue carbon measurement, reporting, and verification.',
  },
  {
    title: 'Silver Medal · Global Startup Hackathon Chung-Ang University 2026',
    detail: 'Built an AI-powered indoor navigation system with an inclusive AR interface at the Chung-Ang University hackathon.',
  },
];

export interface Project {
  name: string;
  image: string;
  category: string;
  summary: string;
  stack: string[];
  problem: string;
  approach: string;
  evaluation?: string;
  code?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    name: 'PAKTA',
    image: 'pakta.png',
    category: 'Generative AI · RAG',
    summary: 'AI contract drafting and risk validation for PT Pelindo.',
    stack: ['RAG', 'React', 'PostgreSQL'],
    problem: 'Contract drafting and review require checking mandatory elements and identifying risk within documents.',
    approach: 'Built an AI drafting assistant with a rich text editor and a risk validation engine that detects missing contractual elements and calculates risk levels.',
    evaluation: 'Third place at the IFEST Hackathon.',
    code: 'https://github.com/faawibowo/PAKTA',
  },
  {
    name: 'IABISA',
    image: 'iabisa.png',
    category: 'Agentic AI · Data',
    summary: 'No-code analytics and forecasting with natural-language queries and AI-generated dashboards.',
    stack: ['Agentic AI', 'PostgreSQL', 'Machine Learning', 'SSE'],
    problem: 'Users need to explore healthcare data and create forecasts without writing queries or constructing dashboards manually.',
    approach: 'Built a multi-agent pipeline to route natural-language intent and generate optimized SQL queries, a dashboard that renders AI-generated charts via Server-Sent Events, and a prediction pipeline for trends and hospital traffic.',
    evaluation: 'Semifinalist at the BPJS Healthkathon.',
    code: 'https://github.com/dasarpemrograman/iabisa',
  },
  {
    name: 'Deep Learning from Scratch',
    image: 'deep-learning.png',
    category: 'Deep Learning',
    summary: 'A custom NumPy autograd engine with MLP, CNN, RNN, and LSTM implementations.',
    stack: ['Python', 'NumPy', 'Autograd'],
    problem: 'Understand the internals of deep learning by implementing its core training and sequence-modeling operations.',
    approach: 'Implemented a custom automatic differentiation engine to simulate backpropagation, along with sequence models.'
  },
  {
    name: 'CineGPT',
    image: 'cinegpt.png',
    category: 'NLP · Fine-tuning',
    summary: 'Movie reviews and ratings from transcripts using Qwen3-8B fine-tuned with QLoRA.',
    stack: ['NLP', 'Qwen3-8B', 'QLoRA'],
    problem: 'Generate movie reviews and ratings from movie transcripts.',
    approach: 'Developed an NLP pipeline and fine-tuned Qwen3-8B with QLoRA to generate Metacritic-style movie reviews.',
  },
];
