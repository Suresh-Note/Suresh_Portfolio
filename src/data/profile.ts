export const siteUrl = "https://suresh-portfolio-gilt.vercel.app";

export const profile = {
  name: "Suresh Kanchamreddy",
  role: "AI/ML Engineer",
  tagline:
    "I build AI agents, retrieval systems, and forecasting models that turn complex data into practical tools.",
  location: "Hyderabad, Telangana",
  email: "ksrsuresh212@gmail.com",
  phone: "+91-7981614197",
  links: {
    linkedin: "https://www.linkedin.com/in/suresh-kanchamreddy/",
    github: "https://github.com/Suresh-Note",
  },
  resume: "/resume-ai-ml-engineer.pdf",
  about:
    "I work on machine learning systems in Hyderabad. My projects start with questions about how a model might fail. When someone asks which region performed best, should the analyst compare sales or order counts? Can a document auditor show the exact clause behind a finding? I build the checks, APIs, and interfaces that make those answers visible.",
};

export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;
