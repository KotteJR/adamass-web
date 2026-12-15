/* All homepage copy in one place. Sections read from here and hold no copy
   of their own. Copy comes from the live site and the Home v4 design; lines
   marked DRAFT are assembled from site copy and still need sign-off. */

export const EMAIL = "hello@adamass.se";
export const PERSON_EMAIL = "aleksandar.kotevski@adamass.se";

/* The sky paintings, the same files the previous site used (public/img). */
export const PAINT_WIDE = "/img/paint-wide.webp";
export const PAINT_TALL = "/img/paint-tall.webp";

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "AWS", href: "#aws" },
  { label: "Studio", href: "#studio" },
];

export const CLIENTS = [
  { name: "IKEA", src: "/clients/mono/ikea.png", h: 22 },
  { name: "Nasdaq", src: "/clients/mono/nasdaq.png", h: 22 },
  { name: "Tele2", src: "/clients/tele2.svg", h: 20 },
  { name: "Thomson Reuters", src: "/clients/mono/thomson-reuters.png", h: 18 },
  { name: "The Guardian", src: "/clients/guardian.svg", h: 24 },
  { name: "Liverpool FC", src: "/clients/mono/liverpool.png", h: 30 },
  { name: "Stabenfeldt", src: "/clients/mono/stabenfeldt.png", h: 18 },
  { name: "Eyeradar", src: "/clients/eyeradar.svg", h: 15 },
];

export const HERO = {
  muted: "Come with the work that feels heavy.",
  strong: "We will make it light.",
  lead: "A software and AI company in Malmö since 2019. Data scientists, engineers and architects who join your team or deliver the whole project.",
};

export const STUDIO = {
  title: ["A full team,", "working inside yours."],
  cols: [
    {
      text: "Data scientists, ML engineers, software and cloud engineers, and architects, all in one company. We add people to your team where you need more hands, work inside it as one of your own, or take on the whole project with a team of ours, and we grow or shrink with the work.",
      cta: { label: "Book a call", href: "#contact", solid: true },
    },
    {
      text: "We build and run our own products on the same stack we use for client work, so we only recommend what we would put in production ourselves. Source, configuration and notes move to your team as we go, and when we leave, the keys stay with you.",
      cta: { label: "How we work", href: "#process", solid: false },
    },
  ],
};

export type Service = {
  id: string;
  name: string;
  tag: string;
  chip: string; // the matching "Way in" chip in the brief
  desc: string;
  art: string;
  spec: [string, string][];
  steps: [string, string][];
  /* The facts as one sentence, as in Paper: plain text, then the part in ink */
  line?: [string, string][];
  /* SOC 2 shows its stages instead of a sentence */
  stages?: [string, string][];
};

export const SERVICES_HEAD = {
  title: ["Ways to work with us,", "and how long each takes."],
  lead: "We add people to your team where you need more hands, work inside it as one of your own,",
  leadStrong: "or take on the whole project with a team of ours.",
};

export const SERVICES: Service[] = [
  {
    id: "embedded", name: "Embedded delivery", tag: "Delivery", chip: "Embedded delivery", art: "svc-embedded",
    line: [["Starts with ", "a named lead in your team"], [". Works in ", "your repos and rituals"], [". Typically ", "3 months to 2 years"], [".", ""]],
    spec: [["Starts with", "A named lead in your team"], ["Works in", "Your repos and rituals"], ["Typically", "3 months to 2 years"]],
    desc: "We join your engineering team and work in its repositories, tools and ceremonies. One named lead stays accountable.",
    steps: [["Join", "Our people in your stand-ups, repos and on-call."], ["Ship", "Releases from the joint team reach your users."], ["Step out", "What we know moves to your own people."]],
  },
  {
    id: "modernisation", name: "Modernisation", tag: "Legacy", chip: "Modernisation", art: "svc-modernisation",
    line: [["Starts with ", "an assessment of the estate"], [". ", "Phased, not a rewrite"], [". Meanwhile, ", "the system keeps running"], [".", ""]],
    spec: [["Starts with", "An assessment of the estate"], ["Approach", "Phased, not a rewrite"], ["Meanwhile", "The system keeps running"]],
    desc: "We find what is expensive to change in an ageing system and replace it in phases, while the rest keeps running.",
    steps: [["Assess", "What is expensive to change, and why."], ["Replace", "In phases, not a rewrite."], ["Keep running", "The rest of the system runs the whole time."]],
  },
  {
    id: "diligence", name: "Diligence and advisory", tag: "Advisory", chip: "Diligence", art: "svc-diligence",
    line: [["Starts with ", "a scoping call and code access"], [". Covers ", "architecture, data and team"], [". Typically ", "3 to 5 weeks"], [".", ""]],
    spec: [["Starts with", "A scoping call and code access"], ["Covers", "Architecture, data, team"], ["Typically", "3 to 5 weeks"]],
    desc: "A verdict on a software asset, written for the people paying for it. The judgement we would act on ourselves.",
    steps: [["Read", "Code, cloud, documents and team interviews."], ["Review", "Architecture, data and delivery, risks priced."], ["Report", "Red flags, the cost to fix and a 90‑day plan."]],
  },
  {
    id: "genai", name: "GenAI development", tag: "AI", chip: "GenAI", art: "svc-genai",
    line: [["Starts with ", "a test on your own data"], [". Builds ", "platforms and integrations"], [". Typically ", "8 to 14 weeks"], [".", ""]],
    spec: [["Starts with", "A test on your own data"], ["Builds", "Platforms and integrations"], ["Typically", "8 to 14 weeks"]],
    desc: "Platforms, interfaces and the software a model lives in, or a model wired into the systems you already run.",
    steps: [["Test set", "Real questions from your team score each version."], ["Prototype", "Runs on your own documents, in your AWS account."], ["Live", "Guardrails on, and a trace behind every answer."]],
  },
  {
    id: "soc2", name: "SOC 2 readiness", tag: "Compliance", chip: "SOC 2", art: "svc-soc2",
    stages: [["Gap list", "Scope and a gap list"], ["Controls", "Controls, policies, evidence"], ["Audit", "Type I in 3 to 6 months"]],
    spec: [["Starts with", "Scope and a gap list"], ["Builds", "Controls, policies, evidence"], ["Typically", "Type I in 3 to 6 months"]],
    desc: "We get your AWS estate, policies and evidence ready for a SOC 2 audit, Type I and then Type II, and help you keep them ready.",
    steps: [["Gap list", "Scope, criteria and the gaps in priority order."], ["Controls", "Policies, controls and evidence collected for you."], ["Audit", "An independent auditor tests and issues the report."]],
  },
];

/* The strip after Services, over the isometric code sheets */
export const SERVICES_CTA = { text: "Rather talk it through?", label: "Book a call", href: "#contact" };

export const NOT_SURE = {
  title: "Not sure yet?",
  text: "Tell us what feels heavy. A few lines is enough.",
};

/* ---- Selected work ---- */
export type Fact = { value: string; caption: string };
export type Case = {
  id: string;
  kind: "client" | "product";
  name: string;
  line: string;
  hue: string;
  crop: string;
  meta: string;
  title: [string, string];
  overview: string;
  facts: Fact[];
  cta: { label: string; href: string; external?: boolean };
  /* The case window's second and third tabs, word for word from the live site */
  model: { text: string; steps: string[]; facts?: Fact[]; does?: [string, string][]; closing?: string };
  stack: [string, string[]][];
};

export const KIND = { client: "Client work", product: "Our product" } as const;

export const CASES: Case[] = [
  {
    id: "compliance-slm", kind: "client", name: "Compliance SLM", hue: "#44546A", crop: "35%",
    line: "A small language model for the first-pass audit, running in the client’s own cloud.",
    meta: "Client work · Regulatory model",
    title: ["A compliance SLM,", "private to the client’s cloud."],
    overview: "It reads a regulatory article or a policy and returns the risks and controls that bind, or nothing when the text does not. Two parts work together: a 27B model we fine-tuned for the job, and library-backed extraction, where every answer is bound to a library of known risks and controls, so it is one the reviewers already recognise. A reviewer still signs. Built for a client in a regulated industry, it runs inside their own AWS account.",
    facts: [
      { value: "27B", caption: "parameters, one square per billion" },
      { value: "94 in 100", caption: "answers match the reviewer" },
    ],
    cta: { label: "Ask about a similar model", href: "#contact" },
    model: {
      text: "A 27B specialist model, developed from an expert-labelled workflow and built with supervised fine-tuning and reinforcement learning. Synthetic data covers the rare labels. It is scored on a held-out gold set, with the expert labels withheld from training. Beside it, two retrieval paths run side by side, one over the document and one over the library, and extraction is bound to that library: in standardized domains, where it already exists, and in new ones, where we build it with the client first.",
      steps: ["Expert-labelled work", "Synthetic data for rare labels", "Fine-tuned, then reinforced", "Held-out gold set"],
      does: [
        ["Returns the risks a regulatory article creates", "94% match"],
        ["Maps every risk to the control that answers it", "93% match"],
        ["Answers only with controls the library holds", "Bound"],
        ["Emits output the downstream system can parse", "100%"],
        ["Covers rare labels through synthetic data", "Synthetic"],
        ["Returns nothing when the text does not bind", "Guardrail"],
        ["Leaves the client’s own AWS account", "Never"],
        ["Signs the compliance opinion", "Never"],
      ],
      closing: "We design AI frameworks and architectures like this for other needs too: agent workflows with a person in the loop, document review, decision support. Each one is shaped around the job, and runs where the data already lives.",
    },
    stack: [
      ["Model", ["27B specialist model", "Supervised fine-tuning", "Reinforcement learning", "Synthetic data", "Held-out gold set"]],
      ["Retrieval", ["Dual RAG", "Library-backed extraction", "Reranking"]],
      ["Libraries", ["Standard control libraries", "Custom libraries built with the client"]],
      ["Workflow", ["Human-in-the-loop review", "Agentic workflow engine"]],
      ["AWS", ["Control Tower", "Organisations", "IAM", "Amazon S3", "SageMaker", "Amazon VPC", "CloudWatch", "Budgets"]],
    ],
  },
  {
    id: "murmur", kind: "product", name: "Murmur", hue: "#A88A70", crop: "15%",
    line: "Sound for focus and sleep. Every loop is written by our own music model.",
    meta: "Our product · Web · Coming soon",
    title: ["Sound you describe.", "Looped all night long."],
    overview: "Murmur makes the sound for focus and sleep. Pick instruments, a mood and a texture, or shape a noise to the room you are in. It writes a loop that joins end to start without a seam, so it can play all night.",
    facts: [
      { value: "12", caption: "instruments, from piano to harp" },
      { value: "6", caption: "textures: vinyl, rain, cafe, tape, wind, fire" },
      { value: "1 to 4 min", caption: "loops, played for hours" },
    ],
    cta: { label: "Join the waitlist", href: "#contact" },
    model: {
      text: "We took an open-source music model and rebuilt it for one job. About 90% of its weights are post-trained by us, on 14,000 hours of lofi and noise scored by ear for a single thing: nothing in it should pull your attention. It now writes a whole loop in 8 steps, and the last sample lands exactly where the first one began.",
      steps: ["Lofi and noise in", "~90% of layers retrained", "A loop with no seam"],
      facts: [
        { value: "14,000 h", caption: "of lofi and noise it learned from" },
        { value: "8 steps", caption: "to write a full loop" },
        { value: "0", caption: "audible seams, all night" },
      ],
    },
    stack: [
      ["Model", ["ACE-Step 1.5 Turbo base", "Post-training on lofi and noise", "8-step generation"]],
      ["Audio", ["Pedalboard", "NumPy", "SciPy", "Web Audio AudioWorklet", "Seamless loop rendering"]],
      ["Web app", ["Next.js", "React", "TypeScript", "Motion", "GSAP", "PixiJS", "Radix UI", "Zod"]],
      ["API", ["FastAPI", "SQLAlchemy", "Pydantic", "Stripe", "JWT"]],
      ["AWS", ["ECS Fargate", "RDS Postgres", "S3", "SQS workers", "AWS CDK"]],
    ],
  },
  {
    id: "morrow", kind: "product", name: "Morrow", hue: "#6F8A7B", crop: "50%",
    line: "The puzzles people pay for, free every morning. Written by our model.",
    meta: "Our product · Web · Invite only",
    title: ["The puzzles people pay for,", "free every morning."],
    overview: "Morrow has the kinds of daily puzzles people usually pay a subscription for: a crossword and a mini, five-letter words, bundles, word threads, number place and more. AI writes them, which makes them cheap enough to give away, so at midnight the same eleven arrive for everyone, free. Eight Odds games, where you play against a language model’s guesses, a Wednesday special and a monthly Almanac sit around them.",
    facts: [
      { value: "11", caption: "new puzzles every day" },
      { value: "1 answer", caption: "each, proved by a solver" },
      { value: "8 Odds", caption: "games against a model" },
    ],
    cta: { label: "Open Morrow", href: "https://morrow.adamass.se", external: true },
    model: {
      text: "Our puzzle model is trained in house to do what a puzzle editor does. Every night it drafts about 4,000 candidates. Solvers then play every one: any puzzle with a second answer, a dead end or a dull path is thrown out, and the rest are ranked by how they feel to solve. Eleven survive. Because the model is small and ours, a whole day of fresh puzzles costs less than a cent to make. That is the point: AI should make good entertainment cheaper for everyone, not another subscription.",
      steps: ["4,000 drafts a night", "Solvers play each one", "Eleven make the morning"],
      facts: [
        { value: "4,000", caption: "drafts every night" },
        { value: "1 in 360", caption: "makes it to the morning" },
        { value: "< 1¢", caption: "to make a whole day" },
      ],
    },
    stack: [
      ["Model", ["In-house puzzle model", "Language-model word odds", "Nightly generation"]],
      ["Generators and solvers", ["Backtracking constructors", "Uniqueness solvers", "Breadth-first proofs", "Per-game validators"]],
      ["Web app", ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "three.js", "TanStack Query"]],
      ["API", ["FastAPI", "SQLAlchemy 2 async", "Alembic", "PostgreSQL 17", "Pydantic", "Stripe"]],
      ["Quality", ["Playwright", "Vitest", "pytest", "mypy", "Ruff"]],
      ["Hosting", ["Render"]],
    ],
  },
  {
    id: "paint-by-numbers", kind: "product", name: "Adamass Studio", hue: "#8F6E77", crop: "85%",
    line: "Paint-by-numbers kits from any picture, close to the photo it came from.",
    meta: "Our product · Web · Live",
    title: ["Any picture,", "ready to paint by numbers."],
    overview: "Adamass Studio turns a picture into a paint-by-numbers kit: the numbered template, a colour key with plain paint names, and a preview of the finished painting, as a printable A4 at low, medium or high detail. Original works come in collections, and turning your own photo into a kit is next.",
    facts: [
      { value: "3 levels", caption: "of detail on every work" },
      { value: "Free", caption: "A4 kits to print, with the colour key" },
      { value: "Your photo", caption: "turned into a kit, coming next" },
    ],
    cta: { label: "Open Adamass Studio", href: "https://adamass.studio", external: true },
    model: {
      text: "We trained a diffusion model to repaint a picture the way a kit needs it: clear areas of colour, with the detail kept. Our code then reads the exact colours the model painted, groups them the way eyes see colour rather than by their hex codes, and merges every patch too small to paint into its neighbour. Because the model paints in high detail, a kit can come close to the quality of the photo.",
      steps: ["A picture in", "Our model paints it flat", "Each colour found and numbered"],
      facts: [
        { value: "35,684 → 431", caption: "areas on one photo, after the clean-up" },
        { value: "0", caption: "areas too small to hold a number" },
        { value: "< 10 s", caption: "to cut a painted picture into a kit" },
      ],
    },
    stack: [
      ["Model", ["Diffusion model trained in house", "Colour grouping in OKLab", "ΔE2000 colour matching"]],
      ["Generator", ["Python", "NumPy", "SciPy", "scikit-image", "scikit-learn", "OpenCV", "ReportLab"]],
      ["Web app", ["FastAPI", "Jinja2", "PostgreSQL 17", "psycopg 3", "Pydantic"]],
      ["Hosting", ["Vercel", "Neon Postgres", "Vercel Blob"]],
    ],
  },
];

export const WORK_HEAD = {
  title: ["Selected work.", "Ours, and one we can show."],
  lead: "Three are products we build and run ourselves. One is an AI system we built for a client in regulated work.",
};
export const FEATURE_PROOF = { value: "94", unit: "in 100", caption: "first-pass verdicts match the human reviewer" };
/* The feature's facts, condensed from the Compliance SLM overview above */
export const FEATURE_SPEC: [string, string][] = [
  ["Model", "27B, fine-tuned for the job"],
  ["Answers", "Bound to a library of known risks and controls"],
  ["Sign-off", "A reviewer still signs"],
  ["Runs in", "The client’s own AWS account"],
];
export const NDA = { line: "Most client work is under NDA.", name: "Ask about other work", text: "Tell us the problem and we’ll show you what fits." };

/* ---- AWS ---- */
export type AwsService = {
  id: string;
  name: string;
  sub: string;
  marketplace: boolean;
  lead: string;
  rest: string;
  /* What the service puts in place, from the Marketplace listing or the live site */
  includes: string[];
  spec: [string, string][];
  /* How it runs, in order: a phase or a week, then one line */
  phases: [string, string][];
  steps: string[];
  link: { label: string; href: string; external: boolean };
};

export const AWS_HEAD = {
  title: ["AWS, from the first account up.", "Pick a service to see what it sets up."],
  lead: ["Three of these are listed on ", "AWS Marketplace", ". The drawing is your AWS organisation as a cabinet: each tray is an account, and blue is what the service puts in place."],
};

/* Detail condensed from the three AWS Marketplace listings (Dec 2026) and the
   live site's GenAI and Modernisation pages; the week timings are the live
   site's How we work data. */
export const AWS: AwsService[] = [
  {
    id: "lz", name: "Landing Zone Foundation", sub: "A governed multi-account base", marketplace: true,
    lead: "A governed, multi-account cloud foundation,", rest: " built with the platform’s own governance tooling. For greenfield builds, and for teams already running in production without account separation or guardrails.",
    includes: [
      "Accounts and organisational units in AWS Organizations",
      "CloudTrail and Config logs gathered in one place",
      "GuardDuty and Security Hub across the organisation",
      "Central backups with AWS Backup",
      "Preventive guardrails as Service Control Policies",
      "One sign-in through IAM Identity Center",
    ],
    spec: [["Scope", "Fixed for new builds, quoted after the assessment for existing ones"], ["Access", "An IAM role you create and control, removed at the end"], ["Pairs with", "A 40-hour Architect as a Service block after go-live"]],
    phases: [
      ["Assess", "Your setup is reviewed against the Cloud Adoption and Well-Architected frameworks, or the target is designed for a new build."],
      ["Deploy", "Built with Control Tower, or with the Landing Zone Accelerator as code for complex or regulated estates."],
      ["Migrate", "Workloads move into the new accounts with a planned, low-downtime cutover. Skipped for new builds."],
      ["Hand over", "Architecture documents, runbooks and a prioritised remediation backlog."],
    ],
    steps: ["Accounts open", "Guardrails lock", "Logs land in one place"],
    link: { label: "See the listing", href: "https://aws.amazon.com/marketplace/pp/prodview-4h7t3cdxtjpr4", external: true },
  },
  {
    id: "aas", name: "Architect as a Service", sub: "Senior judgement in 40-hour blocks", marketplace: true,
    lead: "Senior cloud architecture judgement", rest: " in blocks of 40 hours, drawn down flexibly across up to two months. Every block produces written output: decision records, review reports and a roadmap you can act on.",
    includes: [
      "Landing zone design and account governance",
      "Data and AI platforms, including Amazon Bedrock",
      "Reviews against the Well-Architected Framework",
      "Cost optimisation and FinOps",
      "DevOps and infrastructure as code",
      "Enablement and training for your engineers",
    ],
    spec: [["Base unit", "40 hours, used over up to two months"], ["Hours", "A running record, shared with you throughout"], ["Stacking", "Buy several blocks, or attach one to an implementation"]],
    phases: [
      ["Day 1", "We agree what the first 40 hours should answer."],
      ["Week 2", "Read-only access to your AWS accounts and diagrams."],
      ["Week 3", "An architecture review: what holds, what will not, and what it costs to change."],
      ["Week 8", "A roadmap you can act on. Draw down the next block only if you need it."],
    ],
    steps: ["The 40-hour clock starts", "Each account is reviewed", "A decision record comes out"],
    link: { label: "See the listing", href: "https://aws.amazon.com/marketplace/pp/prodview-mijw2zrzgpxjy", external: true },
  },
  {
    id: "sap", name: "Sovereign AI Perimeter", sub: "A private assistant in your account", marketplace: true,
    lead: "A private AI assistant running inside your own cloud account,", rest: " on managed foundation models. Reachable only over VPN or another controlled channel, never the open internet. No new vendor holds your data.",
    includes: [
      "An assistant on Bedrock foundation models, in an account you own",
      "Access over VPN or another private channel only",
      "Model access, spend limits and budget alerts kept by your team",
      "Audit logs through CloudTrail",
      "Setup, hardening and day-to-day operation by us",
    ],
    spec: [["Location", "Your account, your region, your security boundary"], ["For", "Regulated teams that can’t add a new data processor"], ["Pairs with", "A 40-hour Architect as a Service block for the first two months"]],
    phases: [
      ["Design", "Account, network path, private access, model and region, set by your data-residency rules."],
      ["Deploy", "Built in your account as code, with the access path and guardrails in place."],
      ["Operate", "Monitoring, model and configuration updates, and regular reviews of usage and spend."],
    ],
    steps: ["Walls close around your account", "Questions use one private cable", "Public calls stop at the wall"],
    link: { label: "See the listing", href: "https://aws.amazon.com/marketplace/pp/prodview-ywcyptb7h5rgo", external: true },
  },
  {
    id: "mig", name: "Migration", sub: "Move workloads in phases", marketplace: false,
    lead: "We move applications and data onto AWS step by step:", rest: " staging first, production when the numbers agree.",
    includes: [
      "An assessment of what is expensive to change, and why",
      "Applications moved to containers, data to managed services",
      "Checks in staging until the numbers agree",
      "A planned, low-downtime cutover for each phase",
      "The rest of the system running the whole time",
    ],
    spec: [["Approach", "Phased, reversible steps"], ["First", "An assessment you keep"], ["Pairs with", "Landing Zone Foundation, so workloads land in governed accounts"]],
    phases: [
      ["Assess", "What is expensive to change, and why."],
      ["Staging", "Applications and data roll into staging first."],
      ["Check", "Checks run until the numbers agree."],
      ["Production", "A planned, low-downtime cutover."],
    ],
    steps: ["Rolled into staging", "Checks run until they agree", "Into production"],
    link: { label: "Ask us about it", href: "#contact", external: false },
  },
  {
    id: "genai", name: "GenAI on Bedrock", sub: "Agents and models in your product", marketplace: false,
    lead: "AI built into your product on Amazon Bedrock and SageMaker,", rest: " tested before launch, with the data kept in your account.",
    includes: [
      "Any kind of model: language, vision, speech or forecasting",
      "Agent loops on Strands Agents, LangGraph and LangChain",
      "A model trained or tuned on SageMaker when a ready one won’t do",
      "Evaluations before launch, traces in production",
      "Guardrails on, and a trace behind every answer",
    ],
    spec: [["Typically", "8 to 14 weeks"], ["Starts with", "A test on your own data"], ["Runs in", "Your AWS account"]],
    phases: [
      ["Weeks 1–2", "We pick the use case and build a test set of real questions from your team."],
      ["Week 3", "The first prototype runs on your own documents."],
      ["Weeks 4–11", "Scored in staging, connected to your systems, with guardrails on and the running cost measured."],
      ["Week 12", "Code, evaluations and runbooks handed to your team."],
    ],
    steps: ["Your product asks", "The right card is found", "The answer points to its card"],
    link: { label: "Ask us about it", href: "#contact", external: false },
  },
];

/* The three notes under the AWS stage, from the live site */
export const AWS_NOTES: { title: string; text: string }[] = [
  { title: "How buying works", text: "These are professional services listings, so there is no checkout price. You request the service, we agree scope on a call, and we issue a private offer for you to accept. Billing arrives through the cloud account you already have." },
  { title: "What is not included", text: "Cloud infrastructure and model usage are billed to you by your provider, separately from the service itself. We set up budgets and alerts so consumption is visible from the first day." },
  { title: "All listings", text: "Landing Zone Foundation, Architect as a Service and Sovereign AI Perimeter are listed on AWS Marketplace as private offers. Migration and GenAI on Bedrock are delivered directly." },
];
export const AWS_PROFILE = { label: "Our AWS Marketplace profile", href: "https://aws.amazon.com/marketplace/seller-profile?id=seller-rikosy4e7tpne" };

/* ---- How we work: the same four phases for every way in ---- */
export const PROCESS_HEAD = {
  title: ["Same four steps,", "a week or two years."],
  lead: "A three-week review and two years inside your team run the same way. Pick a way in to see what happens when.",
};

export const PHASE_TEXT = [
  "We agree the goal, what is in the way and how we will both know it worked, and write it down.",
  "Our people get access and start inside your team, your tools and your routines.",
  "The work lands in small pieces you can see and use. When the evidence changes, so does the plan.",
  "Code, setup and know-how move to your team, so it all runs without us.",
];

export type WayIn = {
  id: string;
  name: string;
  typically: string;
  shown: string;
  /* name, when, relative length */
  phases: [string, string, number][];
  /* dated moments, from the previous site: phase index, when, what happens */
  moments: [number, string, string][];
};

export const WAYS_IN: WayIn[] = [
  {
    id: "dil", name: "Diligence and advisory", typically: "3 to 5 weeks", shown: "4 weeks shown",
    phases: [["Frame", "Day 1", 0.2], ["Join", "Week 1", 0.8], ["Deliver", "Weeks 2–3", 2], ["Handover", "Week 4", 1]],
    moments: [
      [0, "Day 1", "We agree the questions with you, or with your investors."],
      [1, "Week 1", "Read access to code, cloud and documents, and interviews with your team are booked."],
      [2, "Week 2", "Architecture, data and delivery are reviewed, with the costs and risks priced."],
      [2, "Week 3", "Findings are checked with your engineers, so nothing in the report is a surprise."],
      [3, "Week 4", "A written report: the red flags, what they cost to fix and a 90-day plan, then a read-out."],
    ],
  },
  {
    id: "aas", name: "Architect as a Service", typically: "40-hour blocks", shown: "8 weeks shown",
    phases: [["Frame", "Week 1", 1], ["Join", "Week 2", 1], ["Deliver", "Weeks 3–7", 5], ["Handover", "Week 8", 1]],
    moments: [
      [0, "Day 1", "We agree what the first 40 hours should answer."],
      [1, "Week 2", "Read-only access to your AWS accounts and diagrams."],
      [2, "Week 3", "An architecture review: what holds, what will not, and what it costs to change."],
      [2, "Week 5", "Decision records for the open choices, ready for your team to sign off."],
      [3, "Week 8", "A roadmap you can act on. Draw down the next block only if you need it."],
    ],
  },
  {
    id: "genai", name: "GenAI development", typically: "8 to 14 weeks", shown: "12 weeks shown",
    phases: [["Frame", "Weeks 1–2", 2], ["Join", "Week 3", 1], ["Deliver", "Weeks 4–11", 8], ["Handover", "Week 12", 1]],
    moments: [
      [0, "Day 1", "We pick the use case together and agree what a good answer looks like."],
      [0, "Week 2", "A test set of real questions from your team, to score every version against."],
      [1, "Week 3", "Access to your AWS account and data. The first prototype runs on your own documents."],
      [2, "Week 6", "The first version answers in staging, scored against the test set."],
      [2, "Week 9", "Connected to your systems, with guardrails on and the running cost measured."],
      [2, "Week 11", "Live for the first users, with a trace behind every answer."],
      [3, "Week 12", "Code, evaluations and runbooks handed to your team."],
    ],
  },
  {
    id: "soc2", name: "SOC 2 readiness", typically: "Type I in 3 to 6 months", shown: "12 months shown",
    phases: [["Frame", "Weeks 1–4", 4], ["Join", "Week 5", 1.5], ["Deliver", "Months 2–5", 17], ["Handover", "Months 6–12", 26]],
    moments: [
      [0, "Week 1", "We agree what is in scope and which criteria apply. Security always does."],
      [0, "Week 3", "A gap list in priority order, and a first draft of your system description."],
      [1, "Week 5", "We start in your AWS accounts and tools, next to the people who will own the controls."],
      [2, "Month 2", "Policies written, controls on your landing zone, and evidence collected automatically."],
      [2, "Month 4", "A mock audit, tested the way an auditor would. We close what is left and shortlist auditors."],
      [2, "Month 5", "Type I: an independent auditor checks the design of your controls on one date."],
      [3, "Month 6", "The Type II window opens. Your team runs the controls, and we check in every month."],
      [3, "Month 12", "The window closes. The auditor tests it and issues your Type II report."],
    ],
  },
  {
    id: "emb", name: "Embedded delivery", typically: "3 months to 2 years", shown: "12 months shown",
    phases: [["Frame", "Weeks 1–2", 2], ["Join", "Weeks 3–4", 2], ["Deliver", "Months 2–11", 40], ["Handover", "Month 12", 6]],
    moments: [
      [0, "Week 1", "We agree the goals, the shape of the team and how we work with yours."],
      [1, "Week 3", "Our people join your stand-ups, your repositories and your on-call rota."],
      [2, "Month 2", "The first releases from the joint team reach your users."],
      [2, "Month 6", "A review together: grow the team, shrink it, or keep it as it is."],
      [3, "Month 12", "What we know has moved to your own people, and we step out."],
    ],
  },
];

/* ---- Questions ---- */
export const FAQ_HEAD = {
  title: ["Questions.", "Short answers."],
  lead: "On how long the work takes, how we join your team, audits, and where the AI runs.",
  ask: { title: "Still have questions?", text: "Talk to the people who will do the work. A short brief is usually enough to start." },
};

export const DURATIONS: [string, string][] = [
  ["Embedded delivery", "3 months to 2 years"],
  ["Diligence and advisory", "3 to 5 weeks"],
  ["GenAI development", "8 to 14 weeks"],
  ["SOC 2 readiness", "Type I in 3 to 6 months"],
];

export const FAQ: { q: string; a: string; table?: boolean }[] = [
  { q: "How long does an engagement take?", a: "It depends on the service. Modernisation runs in phases, so its length follows the system.", table: true },
  /* DRAFT: the answers below are assembled from the services copy */
  { q: "Do you work in our tools, or bring your own?", a: "Yours. We join your engineering team and work in its repositories, tools and ceremonies. One named lead stays accountable." },
  { q: "Do you rewrite the whole system?", a: "No. We find what is expensive to change in an ageing system and replace it in phases, while the rest keeps running." },
  { q: "Who carries out the SOC 2 audit?", a: "An independent auditor carries out the audit and issues the report. We get your AWS estate, policies and evidence ready for it, and help you keep them ready." },
  { q: "What does a diligence report contain?", a: "The red flags, what they cost to fix and a 90-day plan, then a read-out. Findings are checked with your engineers first, so nothing in the report is a surprise." },
  { q: "Where does the AI work run?", a: "In your own AWS account. Data stays in your account, and no new vendor holds it." },
];

/* ---- Contact ---- */
export const CONTACT = {
  line: "Come with the work that feels heavy. We will make it light.",
  form: { title: "Send a short brief", text: "Tell us what feels heavy. A few lines is enough." },
  chips: ["Embedded delivery", "Modernisation", "Diligence", "GenAI", "SOC 2", "AWS", "Not sure yet"],
};

export const FOOTER = {
  tagline: ["Software and AI engineering,", "since 2019."],
  cols: [
    { title: "Site", links: NAV.map((n) => ({ label: n.label, href: n.href })).concat({ label: "Contact", href: "#contact" }) },
    { title: "Services", links: SERVICES.map((s) => ({ label: s.name, href: "#services" })) },
    { title: "AWS", links: AWS.map((s) => ({ label: s.name, href: "#aws" })) },
  ],
  legal: "Adamass AB · Org. nr 559151-2388 · Fridhemsborg, Fridhemsvägen 2, 217 74 Malmö",
};
