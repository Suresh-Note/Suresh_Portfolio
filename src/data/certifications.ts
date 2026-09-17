export type Certification = {
  title: string;
  issuer: string;
  year: string;
  url: string | null;
};

export const certifications: Certification[] = [
  {
    title: "The AI Engineer Course 2026: Complete AI Engineer Bootcamp",
    issuer: "Udemy",
    year: "2026",
    url: null,
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Coursera",
    year: "2025",
    url: null,
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    year: "2025",
    url: null,
  },
  {
    title: "AWS Essential Training for Developers",
    issuer: "LinkedIn Learning",
    year: "2025",
    url: null,
  },
];
