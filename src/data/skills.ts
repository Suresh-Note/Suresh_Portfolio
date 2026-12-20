import type { SKILL_ICON_MAP } from "@/components/ui/skillIcons";

export type SkillIconKey = keyof typeof SKILL_ICON_MAP;
export type Skill = { label: string; icon: SkillIconKey };

export type SkillCategory = {
  category: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming & ML",
    skills: [
      { label: "Python", icon: "python" },
      { label: "Pandas", icon: "pandas" },
      { label: "NumPy", icon: "numpy" },
      { label: "Scikit-learn", icon: "scikitlearn" },
      { label: "XGBoost", icon: "boxes" },
      { label: "Regression & Classification", icon: "target" },
      { label: "Time-Series Forecasting", icon: "trendingUp" },
      { label: "Feature Engineering", icon: "wrench" },
    ],
  },
  {
    category: "Deep Learning & GenAI",
    skills: [
      { label: "PyTorch", icon: "pytorch" },
      { label: "CNNs / RNNs / LSTM", icon: "brain" },
      { label: "Transformers", icon: "cpu" },
      { label: "LLM APIs (Gemini, Groq, OpenAI)", icon: "googlegemini" },
      { label: "Prompt Engineering", icon: "wand2" },
      { label: "Hugging Face", icon: "huggingface" },
      { label: "Ollama", icon: "ollama" },
      { label: "FLUX.1 Schnell", icon: "image" },
      { label: "Cloudflare Workers AI", icon: "cloudflare" },
    ],
  },
  {
    category: "RAG & AI Agents",
    skills: [
      { label: "LangChain", icon: "langchain" },
      { label: "LangGraph", icon: "langgraph" },
      { label: "RAG Pipelines", icon: "layers" },
      { label: "Agentic AI Workflows", icon: "workflow" },
      { label: "NL2SQL", icon: "terminal" },
      { label: "Hybrid Search & Reranking", icon: "search" },
      { label: "LLM Monitoring", icon: "barChart3" },
      { label: "LLM / RAG Evaluation (RAGAS, LangSmith)", icon: "clipboardCheck" },
    ],
  },
  {
    category: "Web & Mobile",
    skills: [
      { label: "JavaScript", icon: "javascript" },
      { label: "TypeScript", icon: "typescript" },
      { label: "React", icon: "react" },
      { label: "Next.js", icon: "nextdotjs" },
      { label: "Tailwind CSS", icon: "tailwindcss" },
      { label: "React Native", icon: "smartphone" },
      { label: "Expo", icon: "expo" },
      { label: "Streamlit", icon: "streamlit" },
    ],
  },
  {
    category: "Backend & APIs",
    skills: [
      { label: "FastAPI", icon: "fastapi" },
      { label: "REST APIs", icon: "globe" },
      { label: "Pydantic", icon: "pydantic" },
      { label: "SQLAlchemy", icon: "sqlalchemy" },
      { label: "Celery", icon: "celery" },
      { label: "Redis", icon: "redis" },
      { label: "Firebase Authentication", icon: "firebase" },
      { label: "Server-Sent Events", icon: "radio" },
    ],
  },
  {
    category: "Workflow Automation",
    skills: [
      { label: "n8n", icon: "n8n" },
      { label: "Playwright", icon: "panelsTopLeft" },
      { label: "Google Sheets", icon: "googlesheets" },
      { label: "Instagram API", icon: "instagram" },
      { label: "Cloudinary", icon: "cloudinary" },
      { label: "Batch Processing", icon: "layers" },
      { label: "Job Scheduling", icon: "calendarClock" },
    ],
  },
  {
    category: "Databases & Retrieval",
    skills: [
      { label: "SQL", icon: "database" },
      { label: "MySQL", icon: "mysql" },
      { label: "PostgreSQL", icon: "postgresql" },
      { label: "SQLite", icon: "sqlite" },
      { label: "Firestore", icon: "firebase" },
      { label: "Qdrant", icon: "qdrant" },
      { label: "ChromaDB / FAISS", icon: "database" },
    ],
  },
  {
    category: "Analytics & BI",
    skills: [
      { label: "Power BI (DAX, Power Query)", icon: "barChart3" },
      { label: "Excel", icon: "sheet" },
      { label: "Plotly", icon: "plotly" },
      { label: "EDA & Data Cleaning", icon: "filter" },
      { label: "ETL", icon: "refreshCw" },
      { label: "KPI Analysis", icon: "target" },
      { label: "A/B Testing", icon: "flaskConical" },
      { label: "Jupyter", icon: "jupyter" },
    ],
  },
  {
    category: "Testing & Deployment",
    skills: [
      { label: "Git", icon: "git" },
      { label: "GitHub", icon: "github" },
      { label: "CI/CD (GitHub Actions)", icon: "githubactions" },
      { label: "pytest", icon: "pytest" },
      { label: "Docker", icon: "docker" },
      { label: "MLflow", icon: "mlflow" },
      { label: "AWS", icon: "cloud" },
      { label: "Vercel", icon: "vercel" },
    ],
  },
];
