export type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Data Science Intern",
    organization: "VCODEZ Innovation Technologies",
    location: "Sholinganallur, Tamil Nadu",
    period: "Jun 2025 — Aug 2025",
    highlights: [
      "Built end-to-end data pipelines in Python (Pandas, NumPy) and SQL to ingest, clean, and transform 10K+ rows of raw business data — handling missing values, outlier detection, and type coercion — cutting manual reporting time by 40%.",
      "Performed exploratory data analysis (EDA) using Matplotlib and Seaborn to uncover hidden trends, correlations, and seasonal patterns in sales data, directly informing feature selection for downstream models.",
      "Developed regression and classification models (Scikit-learn, XGBoost) with feature engineering, hyperparameter tuning (GridSearchCV), and stratified cross-validation, reaching 85% accuracy on held-out test data.",
      "Designed and automated Power BI dashboards tracking sales KPIs, inventory turnover, and demand forecasting outputs — giving 5+ non-technical stakeholders self-serve access and eliminating weekly manual Excel reporting.",
      "Wrote reusable Python scripts for automated data validation and report generation, reducing repetitive ad-hoc analysis requests by 60% and establishing a reproducible analytics workflow for the team.",
      "Presented weekly findings and model performance updates to cross-functional stakeholders, translating technical results (precision, recall, feature importance) into actionable business recommendations.",
    ],
  },
];
