/**
 * ALL PORTFOLIO CONTENT LIVES IN THIS FILE.
 * Search for "EDIT:" to find placeholders. A link set to `null` is shown as
 * "coming soon" instead of a dead link.
 */

export type Link = { label: string; href: string | null };

export const profile = {
  name: "Harrish Raja D",
  role: "AI/ML Engineer",
  location: "Chennai, India",
  email: "harrishwork07@gmail.com",
  linkedin: "https://www.linkedin.com/in/harrish07/",
  github: "https://github.com/Harrish-Raja",
  photo: `${import.meta.env.BASE_URL}harrish.jpg`,
  resume: "https://drive.google.com/file/d/1gwIBtD8o8cJKOdxSRmd5u_xq9UEnAmrY/view?usp=drive_link",
};

export const intro =
  "I design machine learning models, retrieval systems and AI agents, and turn them into reliable software that solves real business problems.";

export const about = {
  lead: ["I build AI that leaves the notebook:", "models, retrieval and agents", "engineered into products people can trust."],
  paragraphs: [
    "My path began in computer vision, with a pothole detector on a Raspberry Pi that won a Best Paper Award at an IEEE conference. Since then I've moved into generative AI: RAG, LangGraph agents and the backend engineering that makes them dependable.",
    "Today I'm an AI Engineer at LTM. During my training in the AI Services batch I delivered two enterprise AI platforms, each built around a human making the final decision.",
  ],
  facts: [
    { k: "Based in", v: "Chennai, India" },
    { k: "Role", v: "AI Engineer, LTM" },
    { k: "Education", v: "B.E. CSE (AI & ML), 2026" },
  ],
};

export type Project = {
  id: "breachwatch" | "loanserve" | "learning" | "pothole";
  title: string;
  category: string;
  year: string;
  description: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  links: Link[];
};

export const projects: Project[] = [
  {
    id: "breachwatch",
    title: "BreachWatch AI",
    category: "Security AI · Flagship",
    year: "2026",
    description:
      "A security incident triage platform. It ranks incidents by reporting deadline, assesses each one with machine learning, grounds guidance in procedure with RAG, and lets LangGraph agents draft the report. A Data Protection Officer makes the final call. I led the 5-member team and deployed it on AWS.",
    metrics: [
      { value: "0.885", label: "ROC-AUC" },
      { value: "0.881", label: "macro F1" },
      { value: "105K", label: "records" },
    ],
    stack: ["FastAPI", "LangGraph", "Gemini", "ChromaDB", "Scikit-learn", "Streamlit", "AWS EC2"],
    // EDIT: replace null with your GitHub / demo URLs
    links: [
      { label: "GitHub", href: null },
      { label: "Live demo", href: null },
    ],
  },
  {
    id: "loanserve",
    title: "LoanServe",
    category: "Fintech · AI Assistant",
    year: "2026",
    description:
      "A retail lending platform that automates loan pricing, risk review and policy look-ups behind a secure FastAPI service, with a credit-risk model, cited RAG search and an agent that asks for human approval.",
    metrics: [
      { value: "0.875", label: "ROC-AUC" },
      { value: "₹76L", label: "cost saved" },
    ],
    stack: ["FastAPI", "LangGraph", "ChromaDB", "Scikit-learn", "JWT"],
    links: [{ label: "GitHub", href: null } /* EDIT */],
  },
  {
    id: "learning",
    title: "AI Learning System",
    category: "EdTech · LLMs",
    year: "2026",
    description:
      "An LLM-powered platform that generates personalised learning roadmaps, with gamified progress, an AI debugging assistant and mock interviews.",
    metrics: [{ value: "+40%", label: "engagement" }],
    stack: ["Gemini API", "Streamlit", "SQLite"],
    links: [{ label: "GitHub", href: null } /* EDIT */],
  },
  {
    id: "pothole",
    title: "Pothole Detection",
    category: "Computer Vision · IEEE",
    year: "2025",
    description:
      "Real-time pothole detection with YOLOv5 on a Raspberry Pi, with GPS geo-tagging and heatmaps for road maintenance. Published at an IEEE conference and awarded Best Paper.",
    metrics: [{ value: "13K", label: "training images" }],
    stack: ["YOLOv5", "OpenCV", "Raspberry Pi"],
    links: [{ label: "Paper", href: null } /* EDIT: DOI link */],
  },
];

export const capabilities = [
  { title: "Generative AI", items: ["LLMs", "RAG", "LangChain", "LangGraph", "AI Agents", "ChromaDB · FAISS"] },
  { title: "Machine Learning", items: ["Scikit-learn", "TensorFlow · Keras", "NLP", "Computer Vision", "OpenCV"] },
  { title: "Backend Development", items: ["Python", "FastAPI", "REST APIs", "SQL", "MySQL · MongoDB"] },
  { title: "Cloud & Tools", items: ["Docker", "AWS EC2", "Git", "Streamlit", "React.js"] },
];

export const journey = [
  { years: "Dec 2026 — Now", title: "AI Engineer", org: "LTM (formerly LTIMindtree)", current: true },
  { years: "Aug — Nov 2026", title: "Graduate Engineer Trainee", org: "LTM (formerly LTIMindtree) · AI Services", current: false },
  { years: "2024 — 2025", title: "Machine Learning Intern", org: "Neubaitics Tech", current: false },
  { years: "2022 — 2026", title: "B.E. Computer Science (AI & ML)", org: "Sri Sairam Engineering College · CGPA 8.38", current: false },
];

export const recognition = [
  { title: "Best Paper Award", detail: "IEEE Conference, 2025" },
  { title: "Top 15 Finalist", detail: "GUVI–HCL Hackathon League, 2025" },
  { title: "OCI AI Foundations Associate", detail: "Oracle" },
  { title: "OCI Foundations Associate", detail: "Oracle" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
