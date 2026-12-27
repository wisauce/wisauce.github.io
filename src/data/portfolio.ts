export const profile = {
  sample: false,
  name: 'Wisa Ahmaduta Dinutama',
  role: 'Information Systems Student',
  shortName: 'Wisa',
  educationIntro: 'an Information Systems student at ITB, heading to TU Delft for a Computer Science exchange.',
  intro: 'I train AI models and build software.',
  bio: 'I work across applied AI, data science, and software engineering, with experience in document intelligence, computer vision, and agentic systems. I enjoy taking a problem from technical feasibility to a working product.',
  email: 'wiseowisa@gmail.com',
  github: 'https://github.com/wisauce',
  linkedin: 'https://www.linkedin.com/in/wisaahmaduta/',
  skills: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'scikit-learn', 'FastAPI', 'PostgreSQL', 'Docker', 'TypeScript', 'AWS Textract'],
};

export const background = [
  {
    section: 'Experience',
    title: 'Software Engineer Intern',
    organization: 'ParagonCorp',
    dates: 'Jun – Nov 2026',
    detail: 'Led a proof of concept for AI tax rate validation valued at over Rp400 million. Built invoice extraction and hybrid rule-based and LLM classification pipelines using AWS Textract and Pydantic.',
  },
  {
    section: 'Experience',
    title: 'AI Engineer Intern',
    organization: 'Containder',
    dates: 'May – Jul 2025',
    detail: 'Developed an object detection system using YOLO and OpenCV for waste management and reduced hardware production costs by approximately 70% through architecture and data-flow changes.',
  },
  {
    section: 'Experience',
    title: 'Project Manager',
    organization: 'Inkubator IT',
    dates: 'Sep 2024 – Apr 2026',
    detail: 'Led software projects across industries with a combined value above Rp20 million, covering requirements, architecture, testing, and delivery.',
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
    title: 'Outstanding Student · University of Tokyo GCI',
    detail: 'Selected as one of 27 outstanding students from 7,700+ participants. Placed third in a Kaggle House Credit competition using ensemble learning and feature engineering.',
  },
  {
    title: 'GEMASTIK 2026 · National Data Mining Finalist',
    detail: 'Top 20 of 332 teams. Co-authored a paper on remote sensing for mangrove blue carbon measurement, reporting, and verification.',
  },
  {
    title: 'Global Startup Hackathon 2026 · Silver Medal',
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
    image: 'harbor.png',
    category: 'Generative AI · RAG',
    summary: 'AI contract drafting and risk validation for PT Pelindo, cutting task completion time by 60%.',
    stack: ['RAG', 'React', 'PostgreSQL'],
    problem: 'Contract drafting and review require checking mandatory elements and identifying risk within documents.',
    approach: 'Built an AI drafting assistant with a rich text editor and a risk validation engine that detects missing contractual elements and calculates risk levels.',
    evaluation: 'Third place at the IFEST Hackathon. The drafting workflow reduced task completion time by 60%.',
    code: 'https://github.com/faawibowo/PAKTA',
  },
  {
    name: 'IABISA',
    image: 'notes.png',
    category: 'Agentic AI · Data',
    summary: 'No-code analytics and forecasting with natural-language queries and AI-generated dashboards.',
    stack: ['Agentic AI', 'PostgreSQL', 'Machine Learning', 'SSE'],
    problem: 'Users need to explore healthcare data and create forecasts without writing queries or constructing dashboards manually.',
    approach: 'Built a multi-agent pipeline to route natural-language intent and generate optimized SQL queries, a dashboard that renders AI-generated charts via Server-Sent Events, and a prediction pipeline for trends and hospital traffic.',
    evaluation: 'Semifinalist at the BPJS Healthkathon.',
    code: 'https://github.com/dasarpemrograman/iabisa',
  },
  {
    name: 'Neural Networks from Scratch',
    image: 'type.png',
    category: 'Deep Learning',
    summary: 'A custom NumPy autograd engine with CNN, RNN, and LSTM implementations.',
    stack: ['Python', 'NumPy', 'Autograd', 'Adam'],
    problem: 'Understand the internals of deep learning by implementing its core training and sequence-modeling operations.',
    approach: 'Implemented a custom automatic differentiation engine to simulate backpropagation, along with sequence models and the Adam optimizer.',
  },
  {
    name: 'Ganesha Exhibition Program',
    image: 'bubbles.png',
    category: 'Software Engineering',
    summary: 'Interactive exhibition software serving 250+ visitors, with real-time voting and messaging.',
    stack: ['React', 'Redis', 'ShadCN'],
    problem: 'The exhibition needed interactive software to engage visitors across multiple sections.',
    approach: 'Led a team of designers and engineers, built sequential dialogue rendering and auto-scrolling, and developed a serverless Redis backend to track voting.',
    evaluation: 'Deployed production-ready applications that served more than 250 visitors.',
    code: 'https://github.com/wisauce/GEP-Interactive-App',
    demo: 'https://gep-interactive-app-eta.vercel.app',
  },
];
