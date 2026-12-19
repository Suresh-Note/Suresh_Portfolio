export type Project = {
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  icon: "workflow" | "shield-check" | "pill" | "warehouse";
  category: "AI agents" | "Machine learning" | "Analytics";
  summary: string;
};

export const projects: Project[] = [
  {
    title: "QueryPilot",
    description:
      "A dual-mode LangGraph agent (ReAct + Supervisor orchestration) that converts natural-language questions into validated SQL, charts, and business reports — running entirely on local Ollama with zero data exfiltration.",
    highlights: [
      "Built 17 agent modules including hallucination detection, self-evaluation, and agentic RAG over ChromaDB with 6 autonomous tools for SQL execution, ML routing, and chart generation.",
      "Authored 200 backend tests across 30 files; implemented ground-truth regression guards after identifying two SQL-generation edge cases (tautological WHERE clauses, silent category omission).",
      "Implemented ML pipeline router auto-selecting between Linear Regression (forecasting) and Isolation Forest (anomaly detection), with upload-time data quality audits and per-column statistical profiling.",
      "Deployed via Docker multi-stage build (Node 20 + Python 3.11) with JWT auth, bcrypt password hashing, sliding-window rate limiting, and SQL injection prevention via table allowlist.",
    ],
    tech: ["Python", "LangGraph", "RAG", "ChromaDB", "scikit-learn", "FastAPI", "React", "Docker"],
    githubUrl: "https://github.com/Suresh-Note/QueryPilot",
    liveUrl: "https://datapilot-ufx2.onrender.com",
    icon: "workflow",
    category: "AI agents",
    summary: "Ask a question in plain English and get validated SQL, charts, and reports from a local AI agent.",
  },
  {
    title: "GroundedRAG",
    description:
      "A 7-node LangGraph cyclic state machine that replaces single-pass RAG with a self-verifying Planner → Retriever → Auditor → Critic pipeline for legal/compliance document review.",
    highlights: [
      "Engineered a bounded retry loop with fuzzy-matching evidence verification that achieved zero cross-finding contradictions across evaluation runs, eliminating silent hallucination failures.",
      "Implemented hybrid retrieval (dense + lexical fusion via RRF, cross-encoder reranking) with clause-boundary-aware PDF chunking that preserves real bounding boxes and character offsets.",
      "Deployed a 5-service Docker Compose stack (FastAPI + Celery + Redis + Qdrant + React/Vite) with async job queuing, SSE live progress streaming, and opt-in API key auth.",
      "Validated by 29 pytest tests across 6 modules and GitHub Actions CI on every push; designed as model-agnostic via a pluggable inference gateway with hardware-aware backend selection.",
    ],
    tech: ["Python", "LangGraph", "Qdrant", "FastAPI", "Celery", "React", "Docker"],
    githubUrl: "https://github.com/Suresh-Note/grounded-rag",
    liveUrl: null,
    icon: "shield-check",
    category: "AI agents",
    summary: "A document auditor that checks each finding against the original clause and flags conflicting evidence.",
  },
  {
    title: "PharmaStock Optimizer",
    description:
      "An end-to-end pharmaceutical demand forecasting platform with per-medicine ML models, honest time-series validation, and a real-time inventory monitoring dashboard.",
    highlights: [
      "Trained 33 independent XGBoost models on 33K+ sales records with 7 engineered time-series features (rolling averages, lags, calendar signals), achieving 27% RMSE improvement over naive baseline.",
      "Implemented honest time-series validation (chronological 80/20 split, TimeSeriesSplit CV) that caught real overfitting (in-sample R² 0.90 vs. held-out near-zero) — documenting the gap rather than hiding it.",
      "Designed a layered architecture (Streamlit + FastAPI dual interface, SQLAlchemy ORM, Pydantic v2, bcrypt RBAC auth) with 31 automated tests and hash-based model cache that retrains only when data changes.",
      "Delivered 365-day forward stockout prediction, interactive Plotly analytics, shopping cart with cumulative stock validation, and a Model Insights page surfacing test metrics and feature importance.",
    ],
    tech: ["Python", "XGBoost", "SQL", "FastAPI", "Streamlit", "Docker"],
    githubUrl: "https://github.com/Suresh-Note/pharmastock_optimizer",
    liveUrl: "https://pharma-stockout-forecasting-ln4ycfhwmmjodczjwyddkl.streamlit.app",
    icon: "pill",
    category: "Machine learning",
    summary: "Forecasts demand for 33 medicines and shows when stock is likely to run out, up to a year ahead.",
  },
  {
    title: "Flipkart Warehouse Analytics",
    description:
      "A star-schema Power BI dashboard tracking revenue, profit margin, and order status across three fulfillment centers with INR 9.24 billion in revenue.",
    highlights: [
      "Built a star-schema data model (6 tables, 180K+ rows) analyzing 50K orders across 3 warehouses over 3 years, with 7 interactive visuals and 5 drill-down slicers.",
      "Identified INR 1.66B cancellation revenue leak (17.89% cancel rate) representing over 80% of total profit — surfaced as the highest-ROI operational lever with a concrete next-step recommendation.",
      "Discovered capacity utilization imbalance: Chennai handled equal order volume as Bangalore despite 20% lower capacity (8K vs 10K), revealing non-capacity-aware order routing.",
      "Engineered DAX measures (Cancellation Loss, Adjusted Revenue, Cancel Rate) and audited an undocumented measure that skewed a key revenue-by-location visual, correcting it.",
    ],
    tech: ["Power BI", "DAX", "Power Query", "Python (Pandas)", "Excel"],
    githubUrl: "https://github.com/Suresh-Note/Flipkart_Warehouse_Operations",
    liveUrl: null,
    icon: "warehouse",
    category: "Analytics",
    summary: "A Power BI analysis of 50,000 orders that traced ₹1.66 billion in lost revenue to cancellations.",
  },
];
