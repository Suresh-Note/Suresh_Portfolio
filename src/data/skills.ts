export type SkillIconKey =
  | "python"
  | "pandas"
  | "numpy"
  | "sql"
  | "scikitlearn"
  | "xgboost"
  | "regression"
  | "timeseries"
  | "featureEng"
  | "pytorch"
  | "deepLearning"
  | "transformers"
  | "llmApis"
  | "langchain"
  | "langgraph"
  | "promptEng"
  | "rag"
  | "agentic"
  | "nl2sql"
  | "ragEval"
  | "qdrant"
  | "vectorDb"
  | "huggingface"
  | "mysql"
  | "postgresql"
  | "sqlite"
  | "eda"
  | "etl"
  | "kpi"
  | "abTesting"
  | "powerbi"
  | "excel"
  | "plotly"
  | "git"
  | "github"
  | "fastapi"
  | "docker"
  | "streamlit"
  | "mlflow"
  | "cicd"
  | "pytest"
  | "aws"
  | "jupyter";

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
      { label: "XGBoost", icon: "xgboost" },
      { label: "Regression & Classification", icon: "regression" },
      { label: "Time-Series Forecasting", icon: "timeseries" },
      { label: "Feature Engineering", icon: "featureEng" },
    ],
  },
  {
    category: "Deep Learning & GenAI",
    skills: [
      { label: "PyTorch", icon: "pytorch" },
      { label: "CNNs / RNNs / LSTM", icon: "deepLearning" },
      { label: "Transformers", icon: "transformers" },
      { label: "LLM APIs (Gemini, Groq, OpenAI)", icon: "llmApis" },
      { label: "LangChain", icon: "langchain" },
      { label: "LangGraph", icon: "langgraph" },
      { label: "Prompt Engineering", icon: "promptEng" },
    ],
  },
  {
    category: "RAG & Agentic Systems",
    skills: [
      { label: "RAG Pipelines", icon: "rag" },
      { label: "Agentic AI Workflows", icon: "agentic" },
      { label: "NL2SQL", icon: "nl2sql" },
      { label: "LLM / RAG Evaluation (RAGAS, LangSmith)", icon: "ragEval" },
      { label: "Qdrant", icon: "qdrant" },
      { label: "ChromaDB / FAISS", icon: "vectorDb" },
      { label: "Hugging Face", icon: "huggingface" },
    ],
  },
  {
    category: "Databases & Analytics",
    skills: [
      { label: "SQL", icon: "sql" },
      { label: "MySQL", icon: "mysql" },
      { label: "PostgreSQL", icon: "postgresql" },
      { label: "SQLite", icon: "sqlite" },
      { label: "EDA & Data Cleaning", icon: "eda" },
      { label: "ETL", icon: "etl" },
      { label: "KPI Analysis", icon: "kpi" },
      { label: "A/B Testing", icon: "abTesting" },
    ],
  },
  {
    category: "BI & Visualization",
    skills: [
      { label: "Power BI (DAX, Power Query)", icon: "powerbi" },
      { label: "Excel", icon: "excel" },
      { label: "Plotly", icon: "plotly" },
    ],
  },
  {
    category: "Tools & Deployment",
    skills: [
      { label: "Git", icon: "git" },
      { label: "GitHub", icon: "github" },
      { label: "FastAPI", icon: "fastapi" },
      { label: "Docker", icon: "docker" },
      { label: "Streamlit", icon: "streamlit" },
      { label: "MLflow", icon: "mlflow" },
      { label: "CI/CD", icon: "cicd" },
      { label: "pytest", icon: "pytest" },
      { label: "AWS", icon: "aws" },
      { label: "Jupyter", icon: "jupyter" },
    ],
  },
];
