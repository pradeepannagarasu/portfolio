export const stackGroups = [
  {
    id: "programming",
    label: "Programming",
    items: [
      { name: "Python", mark: "Py", note: "Scripting, automation and backend work" },
      { name: "JavaScript", mark: "JS", note: "Product interfaces and client sites" },
      { name: "TypeScript", mark: "TS", note: "Typed application code across product work" },
      { name: "SQL", mark: "SQL", note: "Queries, checks and relational data work" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React", mark: "Re", note: "VoxyDocs client application and product interfaces" },
      { name: "HTML5", mark: "5", note: "Semantic page structure" },
      { name: "CSS3", mark: "3", note: "Responsive layout and visual systems" },
      { name: "Vite", mark: "Vi", note: "VoxyDocs frontend tooling" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", mark: "No", note: "JavaScript services and application logic" },
      { name: "FastAPI", mark: "API", note: "Python APIs for service and integration work" },
      { name: "REST APIs", mark: "REST", note: "Integration and product endpoints" },
    ],
  },
  {
    id: "data",
    label: "Databases",
    items: [
      { name: "PostgreSQL", mark: "Pg", note: "Relational storage for product data" },
      { name: "Supabase", mark: "Su", note: "Auth, database, storage and Edge Functions" },
      { name: "Row Level Security", mark: "RLS", note: "Database-level authorisation boundary" },
    ],
  },
  {
    id: "ai",
    label: "Applied AI",
    items: [
      { name: "OpenAI APIs", mark: "AI", note: "External model calls from product workflows" },
      { name: "LLM integrations", mark: "LLM", note: "Drafting, extraction and structuring" },
      { name: "Whisper", mark: "Wh", note: "Speech-to-text for documentation workflows" },
      { name: "Text-to-speech", mark: "TTS", note: "Speech output where the product workflow needs it" },
      { name: "Document extraction", mark: "Doc", note: "Turning files into reviewable fields" },
      { name: "Structured outputs", mark: "JSON", note: "Constrained model responses" },
      { name: "AI-assisted workflows", mark: "HITL", note: "Human review remains in the loop" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    items: [
      { name: "Cloudflare", mark: "CF", note: "Hosting, DNS and delivery, including this site" },
      { name: "AWS Academy", mark: "AWS", note: "Cloud Foundations training and architecture study" },
      { name: "Git", mark: "Git", note: "Versioned product and client delivery" },
      { name: "Terraform", mark: "Tf", note: "Currently learning fundamentals" },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    items: [
      { name: "API integrations", mark: "API", note: "Connecting product and third-party systems" },
      { name: "Authentication workflows", mark: "Auth", note: "Sign-in and session handling" },
      { name: "Content workflows", mark: "Pub", note: "Repeatable research, draft, review and publish stages" },
    ],
  },
  {
    id: "practice",
    label: "Practice",
    items: [
      { name: "Debugging", mark: "Dbg", note: "Reproducing and isolating failures" },
      { name: "Testing", mark: "QA", note: "Validation before release" },
      { name: "Role-based access", mark: "RBAC", note: "Permissioned product surfaces" },
      { name: "Audit logging", mark: "Log", note: "Recording sensitive access" },
      { name: "Documentation", mark: "Doc", note: "Operational notes and handovers" },
      { name: "Technical support", mark: "Ops", note: "Issue investigation across UI, data and integrations" },
    ],
  },
  {
    id: "support",
    label: "IT Support",
    items: [
      { name: "Windows", mark: "Win", note: "Hands-on troubleshooting in Windows 10 and 11 environments" },
      { name: "Linux", mark: "Lnx", note: "Ubuntu and Debian environments for application and deployment work" },
      { name: "iOS", mark: "iOS", note: "Hands-on support for iOS devices, access and user-facing issues" },
      { name: "macOS", mark: "Mac", note: "End-user device support alongside Windows environments" },
      { name: "First-line support", mark: "L1", note: "Incident intake, diagnosis, resolution and escalation" },
      { name: "Ticketing", mark: "Tix", note: "Issue reporting, follow-up and handover notes" },
    ],
  },
] as const;

export const aboutTimeline = [
  {
    period: "2018 — 2022",
    title: "Computer science foundations",
    text: "BEng Computer Science and Engineering at Anna University. The degree established a systems view of software: architecture, data and the path from idea to working product.",
  },
  {
    period: "2022 — 2023",
    title: "Software delivery in Chennai",
    text: "Software Developer at VMG Digital. Feature work, debugging and translating assigned requirements into testable changes.",
  },
  {
    period: "2023 — 2024",
    title: "Cloud computing in London",
    text: "MSc Cloud Computing at the University of East London, awarded with Distinction. Dissertation work explored an AI-enabled mental health chatbot on AWS services.",
  },
  {
    period: "2023 — present",
    title: "Client websites through Webloom",
    text: "Founder and developer of Webloom Network, taking local-business requirements through responsive frontend delivery, launch and support.",
  },
  {
    period: "2024",
    title: "A care-setting access problem",
    text: "Volunteer care-assistant work in Ilford made the product problem concrete: emergency information existed, but it was slow to reach.",
  },
  {
    period: "2025 — present",
    title: "VoxyDocs as a live product",
    text: "Founder and lead engineer of GEN2Z LTD / VoxyDocs, building emergency profiles, QR/NFC access, reviewable AI extraction and organisation workflows.",
  },
] as const;

export const experience = [
  {
    org: "GEN2Z LTD / VoxyDocs",
    title: "Founder and Lead Engineer",
    period: "2025 — present",
    points: [
      "Lead product requirements, architecture, implementation, testing and deployment",
      "Build full-stack features with React, TypeScript, Node.js, Supabase and PostgreSQL",
      "Develop document upload, extraction and organisation workflows with external AI services",
      "Implement QR/NFC emergency profiles, role-based access and operational review",
      "Work with healthcare stakeholders on requirements, feedback and pilot conversations",
    ],
  },
  {
    org: "Webloom Network",
    title: "Founder / Software Developer",
    period: "2023 — present",
    points: [
      "Deliver websites for small businesses, from requirements through launch and support",
      "Build responsive interfaces with JavaScript, TypeScript, React, HTML and CSS",
      "Handle client communication, revisions, troubleshooting and maintenance updates",
    ],
  },
  {
    org: "VMG Digital, Chennai",
    title: "Software Developer",
    period: "2022 — 2023",
    points: [
      "Contributed to software and web application development",
      "Investigated and debugged issues, then translated assigned requirements into testable changes",
    ],
  },
] as const;

export const volunteering = [
  {
    org: "LHA Bowden Court, London",
    role: "IT Support and Reception Volunteer",
    period: "Jan 2024 — present",
    activity:
      "Support residents and staff with enquiries, routine IT and application issues, follow-up and ticketing-related workflows. Built a stock and budget tracking tool for operational record-keeping.",
    skills: "First-line support, Windows troubleshooting, clear escalation, operational record-keeping",
    contribution: "Day-to-day resident and staff assistance in a supported-housing setting.",
  },
  {
    org: "Residential care home, Ilford, East London",
    role: "Care Assistant Volunteer",
    period: "2024",
    activity:
      "Supported care-home staff with day-to-day resident support and observed how emergency information was retrieved in a live care environment.",
    skills: "Care operations awareness, problem identification, user empathy",
    contribution: "The access problem observed here became the starting point for VoxyDocs.",
  },
] as const;

export const education = [
  {
    title: "MSc Cloud Computing",
    place: "University of East London",
    result: "Distinction",
    period: "2023 — 2024",
    detail: "Dissertation: an AI-enabled mental health chatbot exploring cloud-connected conversational workflows.",
  },
  {
    title: "BEng Computer Science and Engineering",
    place: "Anna University, India",
    result: "",
    period: "2018 — 2022",
    detail: "",
  },
] as const;

export const certifications = [
  {
    name: "AWS Academy Graduate — Cloud Foundations",
    issuer: "Amazon Web Services",
    date: "2024",
    href: "https://www.credly.com/badges/61ad3502-4898-40e6-9dd5-cf32a0d9d550",
  },
  {
    name: "Python Automation and Testing",
    issuer: "LinkedIn Learning",
    date: "2024",
  },
] as const;

export const writingNotes = [
  {
    number: "01",
    title: "Building Practical AI Applications",
    summary:
      "Exploring how to move beyond AI demonstrations and build useful applications that solve real-world problems.",
    tone: "ai",
  },
  {
    number: "02",
    title: "LLM Integrations & Structured Outputs",
    summary:
      "Practical approaches to integrating large language models, working with APIs, structured responses and reliable application workflows.",
    tone: "llm",
  },
  {
    number: "03",
    title: "Document Intelligence with Human Review",
    summary:
      "Lessons from building AI-powered document extraction systems, validation workflows and human-in-the-loop applications.",
    tone: "docs",
  },
  {
    number: "04",
    title: "Workflow Automation",
    summary:
      "Exploring API integrations, scheduled tasks, automated content pipelines and connecting different services into practical workflows.",
    tone: "flow",
  },
  {
    number: "05",
    title: "Cloud Engineering & Deployment",
    summary:
      "Notes on cloud architecture, application deployment, infrastructure, databases, security and building reliable software systems.",
    tone: "cloud",
  },
  {
    number: "06",
    title: "Lessons from Building VoxyDocs",
    summary:
      "Technical and product lessons from developing a healthcare technology product, including architecture decisions, privacy considerations, product validation and real-world challenges.",
    tone: "product",
  },
] as const;

export const itSupport = {
  title: "Hands-on support across Windows, Linux and iOS",
  intro:
    "Alongside product engineering, I provide practical IT support: diagnosing user issues, restoring access, and keeping day-to-day systems usable. The work covers Windows, Linux and iOS, with clear escalation when a fault sits outside first-line scope.",
  environments: [
    {
      name: "Windows",
      detail: "Hands-on support in Windows 10 and 11 environments, including applications, accounts, devices and connectivity.",
    },
    {
      name: "Linux",
      detail: "Ubuntu and Debian environments for application investigation, deployment activity and operational troubleshooting.",
    },
    {
      name: "iOS",
      detail: "Hands-on support for iOS devices, including setup, access, connectivity and user-facing application issues.",
    },
  ],
  practices: [
    "First-line diagnosis across devices, applications, accounts and connectivity",
    "Ticket handling, follow-up and escalation with plain-language updates",
    "User support for residents, staff and client organisations",
    "Documentation of fixes so recurring issues can be resolved consistently",
  ],
} as const;

export const engineeringStages = [
  {
    id: "01",
    title: "Understand",
    text: "Start with the user problem, constraints and the outcome that actually matters. In VoxyDocs that meant emergency access had to be faster than searching a paper folder.",
  },
  {
    id: "02",
    title: "Design",
    text: "Define architecture, data models, APIs, integrations and the security boundary before screens. Access control belongs next to the data, not only in the interface.",
  },
  {
    id: "03",
    title: "Build",
    text: "Implement frontend, backend, AI integrations and automation close to the real workflow. AI output stays a draft until a person confirms it.",
  },
  {
    id: "04",
    title: "Test",
    text: "Debug, validate, handle errors and check the paths that would fail in production. Emergency links and review gates are release-critical, not polish.",
  },
  {
    id: "05",
    title: "Deploy",
    text: "Configure hosting, environment and release checks, then put the system where real users can reach it. This portfolio itself is a static export on Cloudflare Pages.",
  },
  {
    id: "06",
    title: "Improve",
    text: "Watch what happens after launch, take feedback, fix friction and iterate. Pilots and client support teach constraints that diagrams do not.",
  },
] as const;

export const labItems = [
  {
    id: "documents",
    title: "Document intelligence",
    flow: ["Upload", "Extract", "Structure", "Human review", "Trusted profile"],
    automated: "Extraction and field structuring from uploaded documents",
    human: "A person confirms extracted medical fields before they become live profile data",
    input: "Medical or supporting document",
    processing: "AI-assisted extraction into structured fields",
    validation: "Patient or carer review",
    output: "Confirmed emergency profile information",
  },
  {
    id: "voice",
    title: "Voice documentation",
    flow: ["Voice", "Transcribe", "Draft note", "Review", "Save"],
    automated: "Speech-to-text and draft structure",
    human: "The caregiver reviews and edits before the note is saved",
    input: "Visit voice recording",
    processing: "Transcription and structured draft",
    validation: "Caregiver confirmation",
    output: "Workplace care note",
  },
  {
    id: "payments",
    title: "Payment recovery",
    flow: ["Failed payout", "Investigate", "Propose", "Approve", "Audit"],
    automated: "Case grouping and AI-assisted investigation",
    human: "A different person must approve recovery before any payout attempt",
    input: "Undelivered payment status",
    processing: "Evidence gathering and optional AI investigation",
    validation: "Independent approval",
    output: "Audited recovery decision",
  },
  {
    id: "content",
    title: "Content workflows",
    flow: ["Research", "Draft", "Review", "Publish"],
    automated: "Assisted drafting and repeatable production steps",
    human: "Editorial review before anything goes live",
    input: "Topic or production brief",
    processing: "AI-assisted research and drafting",
    validation: "Human editorial check",
    output: "Reviewed published piece",
  },
] as const;

export const publicProof = [
  { label: "YouTube", value: "45.8K subscribers", href: "https://www.youtube.com/@iampradeepan" },
  { label: "Instagram", value: "50K followers", href: "https://www.instagram.com/iampradeepan_/" },
  { label: "Press", value: "BusinessCloud and Health Tech Digital", href: "/#recognition" },
  { label: "Company", value: "GEN2Z LTD · 16287519", href: "https://find-and-update.company-information.service.gov.uk/company/16287519" },
] as const;

export const recognition = [
  {
    outlet: "BusinessCloud",
    title: "Founder takes great care in building digital health wallet",
    date: "21 December 2026",
    href: "https://businesscloud.co.uk/news/founder-takes-great-care-in-building-digital-health-wallet/",
    detail:
      "Profile of the VoxyDocs build, the Peaches Healthcare pilot, and the Founders Live 2026 European public vote.",
  },
  {
    outlet: "Health Tech Digital",
    title: "Bringing critical care information closer to the point of care",
    date: "2 December 2026",
    href: "https://healthtechdigital.com/bringing-critical-care-information-closer-to-the-point-of-care/",
    detail:
      "Coverage of the Peaches Healthcare pilot, QR and NFC access, human-reviewed extraction, and UK patent application GB2619008.2.",
  },
] as const;

export const publicRecord = [
  "Companies House lists GEN2Z LTD as an active private limited company, number 16287519, incorporated on 3 March 2025.",
  "The VoxyDocs validation page records a Peaches Healthcare pilot with 21 service users, live from July 2026 and completed in September 2026, plus a personal-capacity clinical review by Dr Mary Priyadharshini Samuel.",
  "Health Tech Digital reported that Peaches Healthcare continued using VoxyDocs on a paid basis after the pilot.",
  "BusinessCloud reported a paying customer rate of £3.50 per service user per month, an Imperial College Health Partners assessment of 6/9 innovation readiness and 6/9 market readiness, and a Founders Live 2026 European public-vote win. Those figures and the vote result are press-reported.",
  "Health Tech Digital reported UK patent application GB2619008.2, filed in August 2026. This portfolio records that filing as an application.",
] as const;

export const webloomClients = [
  { name: "Kooké", href: "https://kooke.co.uk", note: "Queensway café website" },
  { name: "Cham Kampung Boy", href: "https://cham-kampung-boy.pages.dev/", note: "Restaurant website" },
  { name: "Charlie's Kitchen", href: "https://charlies-kitchen.pages.dev/", note: "Kitchen and café website" },
] as const;
