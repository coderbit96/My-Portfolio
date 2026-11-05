import { contactEmail, contactLocation } from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { socials } from "@/data/socials";

const supportedTopicPattern = /\b(joydip|skill|technology|tech|experience|project|portfolio|contact|email|mern|react|next(?:\.js)?|node(?:\.js)?|express|mongo(?:db)?|backend|frontend|wordpress|seo)\b/i;

export function isPortfolioAssistantQuestion(message: string) {
  return supportedTopicPattern.test(message);
}

const skillGroups = skills.reduce<{ title: string; skills: string[] }[]>((groups, skill) => {
  const group = groups.find((entry) => entry.title === skill.category);

  if (group) {
    group.skills.push(skill.name);
  } else {
    groups.push({ title: skill.category, skills: [skill.name] });
  }

  return groups;
}, []);

export const portfolioKnowledge = [
  "Joydip Ghosh portfolio knowledge base. Use only these facts; do not infer missing experience.",
  `Contact: email ${contactEmail}; location ${contactLocation}; socials ${socials.map((social) => `${social.label}: ${social.href}`).join(" | ")}.`,
  `Skill groups: ${skillGroups.map((group) => `${group.title}: ${group.skills.join(", ")}`).join(" | ")}.`,
  `Detailed skills: ${skills.map((skill) => `${skill.name} (${skill.category}${skill.context ? ` — ${skill.context}` : ""})`).join(" | ")}.`,
  `Experience: ${experience.map((item) => `${item.role} at ${item.company} (${item.period}). ${item.description} Responsibilities: ${item.responsibilities.join("; ")}`).join(" | ")}.`,
  `Projects: ${projects.map((project) => `${project.title} [${project.category}, ${project.year}, ${project.status}] Technologies: ${project.technologies.join(", ")}. ${project.shortDescription} GitHub: ${project.githubUrl}${project.liveUrl ? ` Live: ${project.liveUrl}` : ""}`).join(" | ")}.`
].join("\n");

function projectList(projectFilter: (_project: (typeof projects)[number]) => boolean) {
  const matchedProjects = projects.filter(projectFilter);

  return matchedProjects.length
    ? matchedProjects.map((project) => `${project.title} (${project.technologies.join(", ")})`).join(", ")
    : "No matching project is listed in the current portfolio data.";
}

export function getDemoPortfolioAnswer(message: string) {
  const question = message.toLowerCase();

  if (!isPortfolioAssistantQuestion(message)) {
    return "I can help with Joydip’s skills, experience, projects, technology, portfolio, or contact details.";
  }

  if (/contact|email|reach|hire|linkedin|github/.test(question)) {
    return `You can email Joydip at ${contactEmail}. He is based in ${contactLocation}, and his GitHub, LinkedIn, Facebook, and Instagram profiles are linked on the portfolio.`;
  }

  if (/mern/.test(question)) {
    return `The portfolio lists these full-stack projects built with MongoDB and React: ${projectList((project) => project.category === "Full Stack" && project.technologies.some((technology) => technology === "MongoDB") && project.technologies.some((technology) => technology === "React"))}.`;
  }

  if (/next/.test(question)) {
    const nextExperience = experience
      .filter((item) => /react|typescript|full-stack/i.test(`${item.description} ${item.responsibilities.join(" ")}`))
      .map((item) => `${item.role} at ${item.company} (${item.period})`)
      .join("; ");

    return `Next.js is listed among Joydip’s frontend skills. The portfolio does not list a separate Next.js job title; related experience includes ${nextExperience}.`;
  }

  if (/backend|node|express|mongo|api|database/.test(question)) {
    return "Joydip’s listed backend technologies include Node.js, Express.js, REST APIs, JWT, MongoDB, Mongoose, Firebase, Firestore, SQL, PHP, and Laravel. His experience includes building practical full-stack features and connecting frontend workflows to backend services.";
  }

  if (/experience|work|job|intern/.test(question)) {
    return experience
      .map((item) => `${item.role} at ${item.company} (${item.period}): ${item.description}`)
      .join(" ");
  }

  if (/project|portfolio|show|work/.test(question)) {
    return `The portfolio currently lists ${projects.length} projects. Featured examples include ${projects.filter((project) => project.featured).slice(0, 5).map((project) => project.title).join(", ")}. Ask about a project or technology for a more specific answer.`;
  }

  if (/skill|technology|tech|frontend|react|wordpress|seo/.test(question)) {
    return `Joydip’s portfolio lists: ${skillGroups.map((group) => `${group.title} (${group.skills.join(", ")})`).join("; ")}.`;
  }

  return "I can help with Joydip’s skills, experience, projects, technology, portfolio, or contact details. Try asking about backend technologies, MERN projects, Next.js experience, or contact details.";
}
