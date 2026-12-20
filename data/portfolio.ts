import data from "./portfolio.json";

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  link: string | null;
  github: string | null;
  cover: string;
  recommended?: boolean;
}

export const profile = data.profile;
export const about = data.about;
export const projects = data.projects as Project[];
export const experience = data.experience;
export const skillCategories = data.skillCategories;
export const skillEvidence = data.skillEvidence;
export const openSource = data.openSource;
export const certifications = data.certifications;
export const extracurriculars = data.extracurriculars;

export const faqs = [
  {
    question: "WHAT IS THIS PORTFOLIO ABOUT?",
    answer: "It showcases Shrravan Bala's fullstack, UI/UX, and practical AI work through projects, resume highlights, and contact info.",
  },
  {
    question: "WHICH PROJECT SHOULD I LOOK AT FIRST?",
    answer: "Start with Analogix for its AI depth and full-stack complexity, then Quantus for its machine learning implementation.",
  },
  {
    question: "DO YOU HAVE AI EXPERIENCE?",
    answer: "Yes. Analogix is a retrieval-augmented AI tutor on a live study platform, Quantus is a GRU I built from scratch in PyTorch, and I work with LLM APIs, prompt engineering and tool-calling.",
  },
  {
    question: "WHAT IS THE MOST TECHNICAL THING YOU HAVE BUILT?",
    answer: "Quantus end to end (data pipeline, GRU training, CLI inference), the retrieval and real-time collaboration layers inside Analogix, and a bug fix merged into PyTorch's AOTAutograd.",
  },
  {
    question: "ARE YOU GOOD AT TEAMWORK?",
    answer: "Yes. I played for the Hornsby District Representative Cricket Team, and have worked customer-facing roles at Subway and with others during my internships. I also won Best Delegate at Sydney Boys MUN, which required collaboration and negotiation.",
  },
  {
    question: "WHERE ARE THE LIVE DEMOS?",
    answer: "Analogix is live at analogix.vercel.app, and the source for each project is linked in the WORK section.",
  },
  {
    question: "HOW CAN I CONTACT YOU?",
    answer: `Email ${data.profile.email} or find me on GitHub at ${data.profile.github}.`,
  },
];
