export const PHASES = [
  "CLI & Web Basics",
  "Full Stack Apps",
  "AI-Powered",
  "Full Stack & Impact",
  "Flagship & Portfolio-Level"
];

export const PROJECTS = [
  { num: 1, name: "profile-card", phase: "CLI & Web Basics", tags: ["html", "css"], summary: "A responsive profile card." },
  { num: 8, name: "quiz-app", phase: "Full Stack Apps", tags: ["nextjs", "sqlite"], summary: "Quiz builder with scoring and history." },
  { num: 20, name: "todo-rest-api", phase: "Full Stack Apps", tags: ["nodejs", "api"], summary: "REST API with validation and tests." },
  { num: 31, name: "password-vault", phase: "Full Stack Apps", tags: ["python", "flask", "security"], summary: "Encrypted notes with a master password." },
  { num: 41, name: "ai-chatbot", phase: "AI-Powered", tags: ["python", "ai"], summary: "Offline chatbot with optional OpenAI." },
  { num: 48, name: "resume-analyzer", phase: "AI-Powered", tags: ["python", "ai"], summary: "Keyword scoring for CVs and job posts." },
  { num: 55, name: "symptom-checker", phase: "AI-Powered", tags: ["python", "health"], summary: "Rule-based triage with clear safety notes." },
  { num: 63, name: "ecommerce-store", phase: "Full Stack & Impact", tags: ["flask", "sqlite"], summary: "Cart, checkout and stock control." },
  { num: 68, name: "ikimina-savings", phase: "Full Stack & Impact", tags: ["flask", "fintech"], summary: "Group savings and micro-loans." },
  { num: 77, name: "library-system", phase: "Full Stack & Impact", tags: ["flask", "education"], summary: "Catalogue, loans and overdue lists." },
  { num: 84, name: "e-health-records", phase: "Flagship & Portfolio-Level", tags: ["django", "health"], summary: "Clinic visits, diagnoses and prescriptions." },
  { num: 90, name: "ride-hailing-app", phase: "Flagship & Portfolio-Level", tags: ["nextjs", "mobility"], summary: "Fare estimates and driver matching." },
  { num: 94, name: "analytics-dashboard", phase: "Flagship & Portfolio-Level", tags: ["nextjs", "charts"], summary: "Product analytics with SVG charts." },
  { num: 97, name: "open-source-cms", phase: "Flagship & Portfolio-Level", tags: ["django", "markdown"], summary: "Markdown posts, tags and pages." },
  { num: 98, name: "api-gateway", phase: "Flagship & Portfolio-Level", tags: ["nodejs", "infra"], summary: "Reverse proxy with keys and rate limits." },
  { num: 100, name: "manzi-portfolio", phase: "Flagship & Portfolio-Level", tags: ["nextjs", "portfolio"], summary: "This hub for all one hundred builds." }
];

export const STATS = { projects: 100, phases: 5, languages: 6 };

export function filterProjects(projects, { phase = "all", tag = "all", q = "" } = {}) {
  const needle = String(q || "").trim().toLowerCase();
  return projects.filter((project) => {
    if (phase !== "all" && project.phase !== phase) return false;
    if (tag !== "all" && !project.tags.includes(tag)) return false;
    if (needle && !(project.name + " " + project.summary + " " + project.tags.join(" ")).toLowerCase().includes(needle)) return false;
    return true;
  });
}

export function phaseCounts(projects) {
  return PHASES.map((phase) => ({ phase, count: projects.filter((project) => project.phase === phase).length }));
}

export function allTags(projects) {
  return [...new Set(projects.flatMap((project) => project.tags))].sort();
}

export function repoUrl(project) {
  return "https://github.com/Manzi-ol/" + project.name;
}
