export type ProjectStatus =
  | "Live Product"
  | "Deployed Project"
  | "Active Development"
  | "Prototype"
  | "Experimental"
  | "Architecture Exploration";

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: ProjectStatus;
  role: string;
  summary: string;
  problem: string;
  why: string;
  responsibilities: string[];
  architecture: string[];
  howItWorks: string[];
  decisions: string[];
  security: string[];
  learnings: string[];
  workflow: string[];
  stack: string[];
  links: { label: string; href: string }[];
  image?: string;
  imageAlt?: string;
  notes?: string[];
  comparison?: { ordinary: string[]; emergency: string[] };
};

export const projects: Project[] = [
  {
    slug: "voxydocs",
    number: "01",
    title: "VoxyDocs",
    category: "Healthcare Technology / Applied AI / Product Engineering",
    status: "Live Product",
    role: "Founder and Lead Engineer",
    summary:
      "An emergency-first health information platform. QR and NFC open a read-only profile without an app or login. AI can help extract document details, but a person reviews them before they are relied on.",
    problem:
      "In care settings, allergies, medicines, conditions and emergency contacts often sit in paper folders or separate systems. When someone new arrives, those details can be slow to reach.",
    why: "While volunteering as a care assistant in Ilford in 2024, I watched staff search for resident information during an emergency. The information existed. Access did not.",
    responsibilities: [
      "Product architecture, implementation, testing and deployment",
      "Emergency profile, QR and NFC access design",
      "AI-assisted document extraction with human confirmation",
      "Role-based access, audit considerations and privacy-conscious handling",
      "Stakeholder conversations and pilot support",
    ],
    architecture: [
      "React and Vite application delivered through Cloudflare Pages",
      "Supabase authentication, PostgreSQL, private storage and Edge Functions",
      "Row Level Security as the main authorisation boundary",
      "QR, NFC and wallet-card links to a controlled emergency view",
    ],
    howItWorks: [
      "A person or care team maintains an emergency profile",
      "Documents can be uploaded and processed with AI assistance",
      "Extracted fields are reviewed before they become trusted profile data",
      "A QR code or NFC tag opens a read-only emergency view",
      "Access can be paused, rotated or revoked, and views are logged",
    ],
    decisions: [
      "Emergency access is designed to work without an app or account",
      "AI output is treated as a draft, not a verified clinical record",
      "Personal wallets and organisation workspaces stay separate",
      "VoxyDocs is not a hospital electronic patient record and does not claim NHS Spine, EMIS or SystmOne integration",
    ],
    security: [
      "Database-level Row Level Security, including organisation and caregiver scopes",
      "Privileged operations handled through server-side Edge Functions",
      "Private storage policies for documents",
      "Read-only emergency view controlled by the person sharing the information",
      "ICO registration ZC143492 under GEN2Z LTD, as published on voxydocs.com",
    ],
    learnings: [
      "Healthcare products fail if the emergency path is slower than paper",
      "Human review belongs in the product workflow",
      "Pilots teach operational constraints that architecture diagrams do not",
    ],
    workflow: [
      "Medical document upload",
      "AI document extraction",
      "Structured information",
      "Patient or carer review",
      "Secure medical profile",
      "QR / NFC access",
      "Emergency information view",
    ],
    stack: ["React", "Vite", "TypeScript", "Supabase", "PostgreSQL", "Cloudflare", "OpenAI APIs"],
    links: [
      { label: "voxydocs.com", href: "https://voxydocs.com" },
      { label: "Validation page", href: "https://voxydocs.com/validation" },
      {
        label: "BusinessCloud feature",
        href: "https://businesscloud.co.uk/news/founder-takes-great-care-in-building-digital-health-wallet/",
      },
      {
        label: "Health Tech Digital feature",
        href: "https://healthtechdigital.com/bringing-critical-care-information-closer-to-the-point-of-care/",
      },
    ],
    image: "/work/voxydocs-home.png",
    imageAlt: "Public VoxyDocs homepage describing QR and NFC emergency access",
    comparison: {
      ordinary: [
        "Files stored for later retrieval",
        "Usually requires an account, device or staff system",
        "Useful for record-keeping, slow at the point of emergency",
      ],
      emergency: [
        "A short, current profile prepared in advance",
        "QR or NFC opens a read-only view without an app",
        "The account holder can pause, rotate or revoke access",
      ],
    },
    notes: [
      "VoxyDocs validation page and Health Tech Digital both describe an eight-week Peaches Healthcare pilot covering 21 service users, followed by continued paid use.",
      "Health Tech Digital reported UK patent application GB2619008.2, filed in August 2026. This portfolio records that filing as an application.",
      "BusinessCloud reported that VoxyDocs won the European public vote in the Founders Live 2026 Pitch Video Challenge. The current public Founders Live leaderboard displays no vote totals, so this portfolio cites the BusinessCloud report for that result.",
      "The public homepage screenshot is the live marketing site. It is not a clinical record.",
    ],
  },
  {
    slug: "voxynotes",
    number: "02",
    title: "VoxyNotes",
    category: "AI Automation / Healthcare Documentation",
    status: "Live Product",
    role: "Founder and Lead Engineer",
    summary:
      "Voice-to-documentation inside VoxyDocs. A caregiver records a visit, the platform transcribes and drafts a structured note, and a person reviews it before anything is saved.",
    problem:
      "Care documentation is slow when staff have to type after a visit. Unreviewed AI notes would be unsafe.",
    why: "VoxyDocs needed a documentation path that reduces typing without replacing professional judgement.",
    responsibilities: [
      "Voice capture and transcription workflow",
      "Structured draft generation",
      "Human review before save",
    ],
    architecture: [
      "Voice input inside the organisation workspace",
      "Speech-to-text processing, including Whisper where used",
      "AI-assisted structuring of the draft note",
      "Review, save and access controls in the VoxyDocs workspace",
    ],
    howItWorks: [
      "A caregiver records a visit",
      "Speech is transcribed",
      "AI structures a draft note",
      "The caregiver reviews and edits",
      "The note is saved only after review",
    ],
    decisions: [
      "AI assists; people remain responsible",
      "Workplace notes stay separate from the family emergency wallet",
      "VoxyNotes is organisation documentation, not a standalone consumer product",
    ],
    security: [
      "Organisation access controls",
      "Review required before documentation is treated as complete",
      "Audio and note handling designed around care-data sensitivity",
    ],
    learnings: [
      "Transcription quality is only useful if the review step is fast",
      "Documentation tools must not leak into emergency-access surfaces",
    ],
    workflow: [
      "Voice input",
      "Speech recognition",
      "AI processing",
      "Structured care notes",
      "Human review",
      "Final documentation",
    ],
    stack: ["Whisper", "Speech-to-text", "LLM integrations", "React", "Supabase"],
    links: [
      { label: "VoxyNotes", href: "https://voxydocs.com/voxynotes" },
      { label: "VoxyDocs", href: "https://voxydocs.com" },
    ],
    image: "/work/voxynotes.png",
    imageAlt: "Public VoxyNotes page showing the voice-to-review documentation flow",
    notes: [
      "The public VoxyNotes page uses illustrative interface artwork, including sample names. Those names are not real patient records.",
      "Multilingual voice support is described as a product direction. Confirm the currently shipped language set before treating it as a complete multilingual system.",
    ],
  },
  {
    slug: "reliefrelay",
    number: "03",
    title: "ReliefRelay",
    category: "Humanitarian Technology / AI / Payment Workflows",
    status: "Deployed Project",
    role: "Hackathon builder",
    summary:
      "A PayPal AI Hackathon project for recovering failed, returned and unclaimed aid payouts. AI can help investigate. A second person must approve before any recovery is proposed.",
    problem:
      "Aid organisations can lose visibility when payouts fail, remain unclaimed or return. Retrying without evidence and approval is risky.",
    why: "The project explores how payment recovery can be evidence-based, human-approved and auditable.",
    responsibilities: [
      "System design and implementation for the hackathon",
      "Case workflow, approval centre and audit history",
      "PayPal sandbox and payout-recovery experimentation",
    ],
    architecture: [
      "Payment records and delivery status",
      "Case investigation workflow",
      "AI-assisted investigation",
      "Human approval by a different role",
      "PayPal sandbox concepts, with a public judge demo that uses a local stub",
    ],
    howItWorks: [
      "Undelivered payments become cases",
      "An operator investigates, optionally with AI assistance",
      "A recovery proposal is created",
      "A different approver reviews evidence and confirms",
      "The payout outcome is tracked and audited",
    ],
    decisions: [
      "The person who proposes cannot approve their own proposal",
      "Delivery is counted from provider status, not from a submitted request",
      "The public demo uses synthetic records and labels simulated payouts clearly",
    ],
    security: [
      "Role separation between operator and approver",
      "Audit history for case and payout events",
      "Blocked or held payouts are not retried automatically",
    ],
    learnings: [
      "Payment systems need status honesty more than optimistic dashboards",
      "Human approval is part of a safe payment workflow",
    ],
    workflow: [
      "Payment status import",
      "Case opened",
      "Evidence and AI-assisted investigation",
      "Recovery proposal",
      "Independent approval",
      "Payout attempt",
      "Audit history",
    ],
    stack: ["AI-assisted investigation", "PayPal sandbox workflows", "Role-based approval"],
    links: [
      { label: "Live demo", href: "https://reliefrelay.nostologia.com/" },
      { label: "GitHub", href: "https://github.com/pradeepannagarasu/RELIEFRELAY" },
    ],
    image: "/work/reliefrelay.png",
    imageAlt: "ReliefRelay demo overview using synthetic payment records and a local PayPal stub",
    notes: [
      "The technical CV states that ReliefRelay used PayPal Sandbox and did not process live payments.",
      "The public demo currently uses synthetic records and a local PayPal stub. Simulated results are labelled as such.",
    ],
  },
  {
    slug: "webloom",
    number: "04",
    title: "Webloom Network",
    category: "Web Development / Client Solutions",
    status: "Live Product",
    role: "Founder / Software Developer",
    summary:
      "A web development practice building websites for UK local businesses, from requirements and frontend delivery through deployment and maintenance.",
    problem:
      "Local businesses often have outdated sites that do not explain the offer, work on phones, or support bookings and enquiries.",
    why: "Client work keeps delivery skills close to real business constraints: requirements, launch, DNS and support.",
    responsibilities: [
      "Requirements gathering and site structure",
      "Responsive frontend development",
      "Deployment, maintenance and client communication",
      "Technical support after launch",
    ],
    architecture: [
      "Responsive marketing websites",
      "Hosting and deployment for client sites, including Cloudflare Pages where used",
      "SEO, speed and maintenance support",
    ],
    howItWorks: [
      "Discovery and business requirements",
      "Design and frontend build",
      "Testing across devices",
      "Launch, hosting and ongoing support",
    ],
    decisions: [
      "Sites are built for local discovery and mobile use",
      "Handover and maintenance are part of delivery",
    ],
    security: [
      "HTTPS and hosting configuration",
      "No client credentials are published on this portfolio",
    ],
    learnings: [
      "Small business sites succeed when the next action is obvious",
      "Delivery, DNS and support are part of engineering, not extras",
    ],
    workflow: [
      "Discovery",
      "Structure",
      "Design and build",
      "Test",
      "Launch",
      "Support",
    ],
    stack: ["HTML", "CSS", "JavaScript", "React", "Cloudflare Pages"],
    links: [{ label: "webloom.network", href: "https://webloom.network" }],
    image: "/work/webloom.png",
    imageAlt: "Webloom Network homepage presenting local-business website work",
    notes: [
      "webloom.network currently states 15+ projects delivered. The technical CV states 25+. This portfolio does not publish a single project count until those records are reconciled.",
    ],
  },
  {
    slug: "youtube-automation",
    number: "05",
    title: "YouTube Production Workflows",
    category: "Content Automation / AI Workflows",
    status: "Active Development",
    role: "Independent builder",
    summary:
      "Independently built content-production workflows covering research, scripting, voice, assets, editing, subtitles, publishing and performance review, with human review on the publishing path.",
    problem:
      "Publishing consistently requires a repeatable production path from research through review.",
    why: "I document product-building in public and needed a production system around that work.",
    responsibilities: [
      "Designing the production workflow",
      "Using tools for repeatable stages",
      "Reviewing output before publishing",
    ],
    architecture: [
      "Research and script stages",
      "Voice and visual assembly",
      "Edit, subtitle and publish",
      "Performance review",
    ],
    howItWorks: [
      "A topic is researched",
      "A script is drafted, often with AI assistance",
      "Voice and visuals are prepared",
      "The video is edited and subtitled",
      "Publishing and performance review follow",
    ],
    decisions: [
      "Human review remains on the publishing path",
      "Stages that are still manual are not described as automated",
    ],
    security: [
      "Channel credentials stay outside this portfolio",
    ],
    learnings: [
      "A workflow is only useful if the slowest stage is visible",
    ],
    workflow: [
      "Content research",
      "Script generation",
      "Voiceover",
      "Visual asset selection",
      "Video editing",
      "Subtitles",
      "Publishing",
      "Performance analysis",
    ],
    stack: ["AI-assisted drafting", "Content production tools"],
    links: [{ label: "YouTube", href: "https://www.youtube.com/@iampradeepan" }],
    notes: [
      "The public YouTube channel @iampradeepan currently lists 45.8K subscribers and 171 videos. Those figures describe the public channel, not an automated publishing system.",
      "No source repository for this workflow was available in the portfolio repo. Tool-level claims stay limited until those files are reviewed.",
    ],
  },
  {
    slug: "blog-publishing",
    number: "06",
    title: "Automated Blog Publishing",
    category: "AI Content Generation / Workflow Automation",
    status: "Architecture Exploration",
    role: "Independent builder",
    summary:
      "A publishing workflow for trend discovery, topic selection, AI-assisted research, article drafting, human review, CMS publishing, SEO and analytics.",
    problem:
      "Publishing useful technical or product writing needs a repeatable path from idea to review to distribution.",
    why: "I wanted a system that can draft and queue content without skipping editorial judgement.",
    responsibilities: [
      "Workflow design",
      "AI-assisted drafting",
      "Human review before publish",
    ],
    architecture: [
      "Topic intake",
      "Draft generation",
      "Review gate",
      "CMS publish and distribution",
    ],
    howItWorks: [
      "Trends or topics are collected",
      "A topic is selected",
      "Research and drafting are AI-assisted",
      "A person reviews the article",
      "Approved posts can be published and measured",
    ],
    decisions: [
      "Human review is required before publishing",
      "Planned monetisation is not described as live",
    ],
    security: [
      "CMS credentials are not stored in frontend code",
    ],
    learnings: [
      "Automation without a review gate produces volume, not trust",
    ],
    workflow: [
      "Trend discovery",
      "Topic selection",
      "AI-assisted research",
      "Article generation",
      "Human review",
      "CMS publishing",
      "SEO / distribution",
      "Analytics",
    ],
    stack: ["LLM integrations", "Workflow automation", "CMS publishing"],
    links: [],
    notes: [
      "No public implementation URL or repository was available. This case study describes the intended workflow and is labelled Architecture Exploration until source files are reviewed.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
