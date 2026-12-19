export type Project = {
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  resource?: { label: string; url: string };
  icon: "spreadsheet" | "instagram" | "translation" | "shield-check" | "pill" | "warehouse";
  category: "Automation" | "AI agents" | "Machine learning" | "Analytics";
  summary: string;
};

export const projects: Project[] = [
  {
    title: "TraceQuery",
    category: "Analytics",
    icon: "spreadsheet",
    summary: "Ask questions about a spreadsheet in plain English, inspect the SQL behind each answer, and save the results as a report.",
    description:
      "TraceQuery turns CSV and Excel files into a local SQLite database. For a question like “Which region had the highest sales in March?”, it shows the numbers, the query that produced them, and a chart when useful.",
    highlights: [
      "Built an import preview for up to 250,000 rows. Users can remove duplicates, fill missing cells, and export the cleaned data.",
      "Simple questions run locally. With permission, Groq can use the question, schema, and approved notes to suggest SQL. The spreadsheet rows stay on the user’s computer.",
      "Runs read-only SQL on the selected dataset and saves answers as reports that users can reopen or download as HTML.",
      "Built a sales benchmark with ten questions that have known answers and two ambiguous questions to test when the analyst should ask for clarification.",
    ],
    tech: ["Python", "FastAPI", "SQLite", "React", "Groq"],
    githubUrl: "https://github.com/Suresh-Note/tracequery",
    resource: {
      label: "Workflow",
      url: "https://github.com/Suresh-Note/tracequery/blob/main/docs/workflow.svg",
    },
    liveUrl: null,
  },
  {
    title: "AI Instagram Product Automation",
    category: "Automation",
    icon: "instagram",
    summary: "Turns a Google Sheets catalog into daily Instagram posts with a generated product image, caption, and hashtags.",
    description:
      "AquaCart is an n8n workflow that selects one product each day, prepares the image and copy, and checks that Instagram has finished processing the post before publishing it.",
    highlights: [
      "Rotates through enabled products in Google Sheets, starting after the last successful post.",
      "Generates product images with FLUX.1 Schnell on Cloudflare Workers AI and writes captions with three distinct hashtags through Groq.",
      "Hosts the JPEG on Cloudinary, checks the Instagram publishing quota, and records the media ID and date to prevent duplicate scheduled posts.",
      "Provides an offline preview with sample data so reviewers can inspect the output without connecting a live Instagram account.",
    ],
    tech: ["n8n", "FLUX.1 Schnell", "Groq", "Google Sheets", "Cloudinary", "Python", "Instagram API"],
    githubUrl: "https://github.com/Suresh-Note/AI-Instagram-Product-Automation",
    resource: {
      label: "Sample post",
      url: "https://github.com/Suresh-Note/AI-Instagram-Product-Automation/blob/main/Instagram-preview.jpg",
    },
    liveUrl: null,
  },
  {
    title: "Automated Bulk Image Translation Engine",
    category: "Automation",
    icon: "translation",
    summary: "Translates text in batches of up to 100 images, shows each result beside its original, and exports approved PNGs as a ZIP.",
    description:
      "This workspace lets reviewers process a folder of images in one batch. They can compare layouts, reject a translation with a note, or resume an interrupted upload without repeating completed work.",
    highlights: [
      "Built a Next.js workspace for JPG, PNG, and WebP files with language presets, automatic source language detection, and a review inbox.",
      "FastAPI queues each batch. Playwright submits images to Google Translate and checks downloaded files against the translated previews.",
      "Stores batch progress in SQLite and compares file contents against upload history to identify missing images when resuming a folder.",
      "Added synchronized zoom and scrolling, keyboard shortcuts for approvals, and CSV reports that include rejection notes.",
    ],
    tech: ["Python", "FastAPI", "Playwright", "Next.js", "SQLite", "n8n"],
    githubUrl: "https://github.com/Suresh-Note/automated-bulk-image-translation-engine",
    resource: {
      label: "Batch walkthrough",
      url: "https://github.com/Suresh-Note/automated-bulk-image-translation-engine#run-a-batch",
    },
    liveUrl: null,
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
