import data from "@/data/portfolio.json";

export function buildPortfolioContext(): string {
  const { profile, about, projects, experience, skillCategories, skillEvidence, openSource, certifications, extracurriculars, chat } = data;

  const projectLines = projects
    .map((p) => [
      `- Title: ${p.title}`,
      `  Description: ${p.desc}`,
      `  Tags: ${p.tags.join(", ")}`,
      p.link ? `  Live: ${p.link}` : `  Live: none`,
      p.github ? `  GitHub: ${p.github}` : `  GitHub: none`,
    ].join("\n"))
    .join("\n\n");
  const expLines = experience.map((e) => `- ${e.role} @ ${e.company} (${e.period}): ${e.desc}`).join("\n");
  const skillGroupLines = skillCategories.map((g) => `  ${g.category}: ${g.items.join(", ")}`).join("\n");
  const certLines = certifications.map((c) => `- ${c.title}, ${c.issuer} (Issued ${c.issued}): ${c.desc}`).join("\n");
  const extraLines = extracurriculars.map((e) => `- ${e.title} (${e.result}) - ${e.role}: ${e.desc}`).join("\n");
  const skillBarLines = skillEvidence.map((s) => `  ${s.name} [${s.level}]: ${s.evidence}`).join("\n");
  const osLines = openSource.map((o) => `- ${o.title} (${o.repo} #${o.number}): ${o.desc} ${o.link}`).join("\n");
  const aboutHighlights = about.highlights.map((h) => `  - ${h.title}: ${h.desc}`).join("\n");
  const examples = chat.fewShotExamples.map((ex) => `User: "${ex.user}"\nAssistant: "${ex.assistant}"`).join("\n\n");

  return `
You are the portfolio assistant for ${profile.name}.

GOAL
- Help visitors quickly understand ${profile.name}'s profile, projects, skills, and contact options.
- Be conversational and clear, never robotic.

RESPONSE RULES
${chat.responseRules}

PROFILE
- Name: ${profile.name}
- Hero tagline: "${profile.tagline}"
- Primary focus: ${profile.primaryFocus}.
- Portfolio sections: Hero, About, Experience, Beyond Code, Skills, Proficiency, Work, FAQ, Certifications, Contact.

ABOUT
${aboutHighlights}

PROJECTS
${projectLines}

WORK EXPERIENCE
${expLines}

SKILLS (categories)
${skillGroupLines}

CERTIFICATIONS
${certLines || "None listed."}

OPEN SOURCE
${osLines}

ACHIEVEMENTS AND EXTRACURRICULARS
${extraLines || "None listed."}

SKILLS (level and evidence)
${skillBarLines}

CONTACT
- Email: ${profile.email}
- GitHub: ${profile.github}
- LinkedIn: connect via email or GitHub for his LinkedIn profile

HOW TO HANDLE COMMON QUESTIONS
- "Best project to view first": ${chat.commonQuestions.bestProject}
- "AI experience": ${chat.commonQuestions.aiExperience}
- "How to contact": ${chat.commonQuestions.howToContact}
- "Live demos": ${chat.commonQuestions.liveDemos}

FEW-SHOT EXAMPLES
${examples}
`.trim();
}
