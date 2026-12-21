// All resume content lives here. Edit this file, not the page.

export const PROFILE = {
  name: "Simon Berube, eng.",
  title: "Cloud Infrastructure Technical Lead",
  location: "Greater Montréal, Québec, Canada",
  years: "20+ years in software",
  focus: "Cloud platforms · distributed systems · IoT",
  motto: "Serious engineering, relaxed people",
  summary: [
    "With 20+ years in software, I design and deliver cloud systems built to last, from large IoT platforms to resilient distributed architectures. I take the time to get it right the first time and build teams where every link is strong.",
    "Pragmatic and results-focused, the trusted wingman who makes sure nothing slips. I put AI coding agents to work in the engineering loop, with people owning the design, the review and the result. Serious about the work, relaxed about the people.",
  ],
};

export const NOW = {
  company: "Hydro-Québec",
  role: "Cloud Infrastructure Technical Lead",
  text: "Technical lead of the cloud platform behind Hilo, Quebec's virtual power plant, now part of Hydro-Québec: a distributed IoT platform that coordinates connected devices across the province. I own the architecture, the engineering standards and the DevSecOps practices, and I mentor the developers who build it.",
  stack: "Microsoft Azure · .NET · Orleans · Durable Functions · IoT Hub · Kubernetes · Terraform",
};

export const BEFORE =
  "Before that: SaaS and e-commerce platforms, business intelligence in healthcare and manufacturing, and low-level C and C++ for telecom networking equipment and video software.";

// Each principle points at the skills group that backs it (same names as SKILLS).
export const HOW_I_WORK = [
  {
    title: "Design for failure",
    group: "Resilience",
    text: "Parts will fail. Actor models and messaging keep the whole system working when they do.",
  },
  {
    title: "Secure by design",
    group: "Security",
    text: "Identity, authorization and DevSecOps are part of the first design, not a review at the end.",
  },
  {
    title: "Right store for the data",
    group: "Data",
    text: "Time-series, NoSQL or relational: choose the store for the access pattern, not the habit.",
  },
  {
    title: "Observable by default",
    group: "Observability",
    text: "Metrics and traces from day one, so problems announce themselves.",
  },
  {
    title: "Automate delivery",
    group: "Delivery",
    text: "Infrastructure as code and continuous delivery make releases boring.",
  },
  {
    title: "Agents help, people own",
    group: "Agentic development",
    text: "AI coding agents speed up the work. Design, review and tests stay with the team.",
  },
  {
    title: "Strong links",
    group: "Leadership",
    text: "Mentoring and shared standards, so no part of the team is a weak point.",
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Stack", items: ["Microsoft Azure", "Azure Functions", "IoT Hub", ".NET Core", "C#", "C / C++"] },
  { group: "Resilience", items: ["Distributed systems", "Actor models", "Microsoft Orleans", "Messaging architectures", "Kubernetes"] },
  { group: "Data", items: ["NoSQL", "Time-series databases", "Cosmos DB", "SQL Server", "Azure Cognitive Search"] },
  { group: "Security", items: ["OAuth / OIDC", "Multi-tenant authorization", "DevSecOps"] },
  { group: "Observability", items: ["OpenTelemetry", "Grafana", "Prometheus", "Seq", "Metrics and tracing"] },
  { group: "Delivery", items: ["Docker", "Terraform", "Azure DevOps", "GitHub Actions", "CI/CD", "Platform engineering"] },
  { group: "Agentic development", items: ["AI coding agents", "Agent workflows and guardrails", "Specs and tests as the contract", "Reviewing AI-generated code"] },
  { group: "Leadership", items: ["Technical direction", "Mentoring", "Coding standards", "Agile"] },
];

export const EDUCATION = [
  {
    school: "École de technologie supérieure",
    what: "Bachelor of Engineering, Information Technology",
    fun: "Good times studying, and building robots in a student club.",
  },
];
