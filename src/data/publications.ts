export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  abstract: string;
  links: { label: string; url: string }[];
};

export const publications: Publication[] = [
  {
    title:
      "Enhancing Collaborative Robotics through Large Language Model Integration: A Vision-Guided Approach Using ROS MCP Server",
    authors: [
      "Suresh Kanchamreddy",
      "Vaasantha Sri Surya K",
      "Vishnu Sekhar R",
      "Bhavya Singh",
      "Seenu Nagarajan",
      "T. Sudalai Muthu",
    ],
    venue:
      "2nd International Conference on Intelligent and Innovative Practices in Engineering & Management (IIPEM) 2025, IEEE",
    year: "2025",
    abstract:
      "Proposes an architecture combining LLMs with collaborative robots via a Model Context Protocol (MCP)-based system with depth-sensing vision for object manipulation. Achieved 94.3% command interpretation accuracy and 91.7% task success rate with a three-layer safety architecture.",
    links: [
      { label: "IEEE", url: "https://ieeexplore.ieee.org/document/11548428" },
      { label: "PDF", url: "/IIPEM_583.pdf" },
    ],
  },
];
