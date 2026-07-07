// Central site configuration - single source of truth for copy,
// contact links, SEO defaults, skills, experience, and certifications.

export const site = {
  name: "Janhavi Ghogle",
  role: "AI / GenAI Engineer",
  title: "Janhavi Ghogle - AI & GenAI Engineer",
  tagline: "I build production-grade GenAI systems - RAG, AI agents, and AI microservices that ship.",
  description:
    "Janhavi Ghogle is an AI Engineer at Reliance Jio with 2.5+ years building production GenAI assistants, RAG pipelines, agentic AI workflows, and enterprise AI microservices with LangChain, LangGraph, FastAPI, and Qdrant.",
  url: "https://janhavighogle.com",
  email: "janhavi.ghogle@gmail.com",
  location: "India",
  resume: "/Janhavi_Ghogle_Resume.pdf",
  socials: {
    github: "https://github.com/jghogle",
    linkedin: "https://www.linkedin.com/in/janhavi-ghogle/",
    email: "mailto:janhavi.ghogle@gmail.com",
  },
};

export const stats = [
  { label: "Years building AI", value: "2.5+" },
  { label: "Production AI systems", value: "8+" },
  { label: "Lookup time reduced", value: "70%" },
  { label: "Core domain", value: "GenAI" },
];

export const heroHighlights = [
  "Production GenAI assistants",
  "RAG pipelines",
  "Agentic AI (LangGraph / CrewAI)",
  "Enterprise AI microservices",
];

export const about = {
  headline: "I turn LLM prototypes into reliable production systems.",
  paragraphs: [
    "I'm an AI Engineer at Reliance Jio Platforms with 2.5+ years of hands-on experience shipping AI to production. My focus is Generative AI engineering - designing RAG pipelines, agentic workflows, and AI microservices that are grounded, observable, and built to scale.",
    "I've delivered production GenAI assistants, multi-agent automation with LangGraph and CrewAI, multimodal moderation pipelines, and ASR evaluation systems. I care about the parts that make AI trustworthy in production: retrieval quality, hallucination control, latency, evaluation, and clean deployment.",
    "I hold a B.Tech in Computer Science with a specialization in Artificial Intelligence, and I'm targeting mid-level AI / GenAI / Applied AI Engineer roles where I can own systems end-to-end.",
  ],
  facts: [
    { label: "Current role", value: "AI Engineer, Reliance Jio" },
    { label: "Experience", value: "2.5+ years in production AI" },
    { label: "Education", value: "B.Tech CSE (AI specialization)" },
    { label: "Focus", value: "GenAI · RAG · AI Agents · Cloud" },
  ],
};

export const skillGroups = [
  {
    name: "Generative AI",
    skills: ["LLMs", "RAG Systems", "Agentic AI", "Prompt Engineering", "Fine-tuning", "GPT-4o", "LangChain", "LangGraph", "CrewAI"],
  },
  {
    name: "NLP",
    skills: ["NLP", "Text Classification", "Embeddings", "Semantic Search", "Transformers", "ASR / Speech"],
  },
  {
    name: "Computer Vision",
    skills: ["Computer Vision", "YOLO", "Object Detection", "Multimodal Models", "OpenCV", "PyTorch"],
  },
  {
    name: "Backend Engineering",
    skills: ["Python", "FastAPI", "REST APIs", "Vector Databases", "Qdrant", "RabbitMQ", "Microservices"],
  },
  {
    name: "Cloud & Deployment",
    skills: ["Docker", "AWS", "Azure", "CI/CD", "MLflow", "Observability"],
  },
];

export const experience = [
  {
    company: "Reliance Jio Platforms Ltd",
    role: "AI Engineer",
    period: "2023 - Present",
    location: "India",
    summary:
      "Build and ship production GenAI and ML systems used across enterprise teams.",
    bullets: [
      "Architected production-grade GenAI assistants with RAG (Qdrant + LangChain), citation grounding, and streaming - reducing information lookup time by ~70%.",
      "Designed agentic AI workflows with LangGraph and CrewAI, automating multi-step business processes with planner/executor/reviewer agents and reflection loops.",
      "Built multimodal content moderation pipelines fusing YOLO-based vision with NLP classifiers and human-in-the-loop triage.",
      "Developed an ASR evaluation system (WER/CER + diagnostics) with MLflow tracking to standardize speech-model selection.",
      "Delivered enterprise-scale AI microservices with FastAPI, Docker, RabbitMQ, and MLflow on AWS/Azure.",
      "Fine-tuned and evaluated models for domain-specific accuracy and reduced hallucination.",
    ],
  },
];

// Swap `url` for real credential links as they become available.
export const certifications = [
  { name: "Microsoft Azure AI Fundamentals (AI-900)", issuer: "Microsoft", year: "2022", url: "https://drive.google.com/file/d/11VX4C73GLKuokopDoFWGpdFMUSpnGnvo/view?usp=drive_link" },
  { name: "AI Agents and Agentic AI in Python: Powered by Generative AI", issuer: "Vanderbilt University (Coursera)", year: "2026", url: "https://coursera.org/verify/specialization/A2IAD0YZPJ9X" },
  { name: "Generative AI with LLMs", issuer: "DeepLearning.AI (Coursera)", year: "2026", url: "https://coursera.org/verify/48HUB90EJ3TQ" },
  { name: "Prompt Engineering for ChatGPT", issuer: "Vanderbilt University (Coursera)", year: "2024", url: "https://coursera.org/verify/321V7T9B5PZX" },
];

// Placeholder blog posts - swap links for real articles as you publish.
export const posts = [
  {
    title: "Stop your RAG from hallucinating: retrieval, re-ranking & citations",
    description:
      "A practical guide to grounding LLM answers with hybrid retrieval, re-ranking, context compression, and citation enforcement.",
    tag: "RAG",
    date: "2026-05-12",
    readingTime: "8 min",
    url: "#",
  },
  {
    title: "Designing reliable agentic workflows with LangGraph",
    description:
      "How to structure plan → act → observe → reflect loops, add guardrails, and keep multi-agent systems debuggable in production.",
    tag: "Agents",
    date: "2026-04-02",
    readingTime: "10 min",
    url: "#",
  },
  {
    title: "Evaluating ASR models: WER, CER and the metrics that actually matter",
    description:
      "Building a reproducible speech-model benchmark with MLflow and segment-level error diagnostics.",
    tag: "Speech",
    date: "2026-02-18",
    readingTime: "7 min",
    url: "#",
  },
];
