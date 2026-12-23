import type { DiagramKey } from "@/components/diagrams";

export type Essay = { label: string; link: string };

export type CaseStudyGroup = "featured" | "ai-tools" | "platforms" | "field";

export type CaseStudy = {
  slug: string;
  /** Where it sits on the case studies page. */
  group: CaseStudyGroup;
  title: string;
  summary: string;
  /** Two or three short facts shown under the summary, so the result comes first. */
  highlights: string[];
  role: string;
  period?: string;
  goal: string;
  context: string[];
  /** Architecture diagram shown after the context, when the structure matters. */
  diagram?: DiagramKey;
  decisions: { title: string; body: string }[];
  result: string[];
  stack: string[];
  /** Public URL; omitted for internal work that has none. */
  link?: string;
  essays: Essay[];
};

export const essays = {
  architecturePart1: {
    label: "The Architecture I Didn't Design, Part 1",
    link: "https://semeton.substack.com/p/the-architecture-i-didnt-design-part",
  },
  architecturePart2: {
    label: "The Architecture I Didn't Design, Part 2",
    link: "https://semeton.substack.com/p/the-architecture-i-didnt-design-part-86b",
  },
  hosting: {
    label: "Engineering is More Than The Code",
    link: "https://semeton.substack.com/p/engineering-is-more-than-the-code",
  },
  postMortem1: {
    label: "When Your Security Platform Becomes the Target, Part 1",
    link: "https://semeton.substack.com/p/when-your-security-platform-becomes",
  },
  postMortem2: {
    label: "When Your Security Platform Becomes the Target, Part 2",
    link: "https://semeton.substack.com/p/when-your-security-platform-becomes-ed0",
  },
  beyondPrompts: {
    label: "Beyond Prompts",
    link: "https://semeton.substack.com/p/beyond-prompts-repository-governance",
  },
  repositoryMemory: {
    label: "Your AI Coding Agent Forgets. Your Repository Shouldn't.",
    link: "https://semeton.substack.com/p/your-ai-coding-agent-forgets-your",
  },
  understanding: {
    label: "Understanding Is the Feature",
    link: "https://semeton.substack.com/p/understanding-is-the-feature-what",
  },
} satisfies Record<string, Essay>;

export const caseStudies: CaseStudy[] = [
  {
    slug: "lawyering",
    group: "platforms",
    title: "Lawyering",
    summary:
      "A workspace for law firms and individual practitioners: cases, engagements, documents, billing and client communication in one place.",
    highlights: ["In production since June 2026", "25 modules", "3,000+ automated tests"],
    role: "Solo engineer, building with AI agents",
    period: "2026 – present",
    goal: "Turn the paperwork of legal practice into a digital workspace. The founder, a lawyer, wanted a Slack for law firms, where firms manage their cases, engagements, documents and clients in one secure place.",
    context: [
      "Two kinds of tenant: law firms with staff, roles and departments, and individual practitioners. Clients are invited by a firm and get their own portal with their cases, engagements and invoices.",
      "Lawyers need to share documents with clients and outside parties who will never sign up for an account.",
      "One engineer. I build it agent-first, under rules enforced by agent-contract.",
    ],
    decisions: [
      {
        title: "A modular monolith",
        body: "Each domain is a self-contained Laravel module: Cases, Engagements, Drive, Chat, PayTrack, Signatures, StaffTrack and more. Modules talk only through services and events, which keeps boundaries clear for me and for the agents writing code inside them.",
      },
      {
        title: "Tenant scoping by default",
        body: "Every tenant-owned record carries a tenant ID. Middleware resolves the firm or practitioner from the route, and a global scope filters every query, so cross-tenant leaks need a deliberate bypass rather than a forgotten where-clause.",
      },
      {
        title: "Encrypted at rest, not end-to-end, for Drive",
        body: "Inline previews, ZIP extraction and viewers without accounts all need the server to read the file. So Drive encrypts files at rest on the server, and access is controlled by participants, expiring share links and optional access codes.",
      },
      {
        title: "Share links that work without an account",
        body: "A link can expire after 24 hours, 7 days, 30 days or never, can require an access code, and locks for 10 minutes after repeated wrong codes, notifying the folder's creator.",
      },
      {
        title: "Billing that matches how firms get paid",
        body: "Clients can pay online on Paystack, Flutterwave or Stripe's own page, straight into the firm's account, so card details never reach Lawyering. A recurring record holds every period: a renewal adds the next period's invoices to the same record, so history and totals stay in one place. Invoices are in naira or US dollars, and reports never add the two together.",
      },
    ],
    result: [
      "In production since June 2026, with Cases and Engagements, Drive, PayTrack billing, StaffTrack, e-signatures, and Google Calendar and Google Drive integration.",
      "Later releases added automatic retainer renewals, billing in naira or US dollars, and online payment.",
      "Built by one engineer working with agents since May 2026, under the guardrails described in the agent-contract, repo-memory and change-evidence case studies.",
    ],
    stack: ["PHP 8.4", "Laravel", "Inertia", "React", "TypeScript", "Tailwind", "Pest"],
    link: "https://lawyering.cloud",
    essays: [],
  },
  {
    slug: "lawyering-ai",
    group: "featured",
    title: "Lawyering's AI layer",
    summary:
      "AI help for lawyers where every claim cites a record, and code, not the model, decides whether anyone sees it.",
    highlights: ["Built and tested, not yet switched on for firms", "300+ automated tests", "Works across hosted and self-hosted models"],
    role: "Solo engineer, building with AI agents",
    period: "2026 – present",
    goal: "Help lawyers understand a case quickly, answer questions about it and prepare first drafts, without a wrong fact reaching a client or one firm's case reaching another.",
    context: [
      "A wrong answer with a citation is worse than no answer: a lawyer may act on it.",
      "Case files are confidential. Showing one firm's records to another is the worst failure this layer could have.",
      "Models and providers change quickly, and some firms will want theirs self-hosted.",
    ],
    diagram: "answer-check",
    decisions: [
      {
        title: "Check the output in code, not in the prompt",
        body: "Before anyone sees an answer, a validator with no model in it checks that it matches a fixed schema, that every claim cites a record the model was given, and that each date, amount, case number and recognisable party name appears in the records cited. A failed answer gets one retry with the failures fed back, then a refusal.",
      },
      {
        title: "Name the firm in every query",
        body: "Model runs happen in background jobs, where no one is signed in to scope a query by default. So the code that gathers context filters on the firm explicitly and checks each record again. A record from another firm stops the run.",
      },
      {
        title: "Refuse before spending",
        body: "If there are too few records to answer from, or the firm has used its monthly allowance, the run stops before the model is called.",
      },
      {
        title: "The model prepares, a person confirms",
        body: "Assist can draft a task, a court date or a bill, but nothing changes until someone confirms it. Confirming runs the same action, with the same permission checks, as doing it by hand.",
      },
      {
        title: "Providers are replaceable, policy is not",
        body: "Hosted and self-hosted models sit behind one interface. A router drops any provider that doesn't meet the confidentiality policy, and if none does, the run fails rather than falling back to an unsafe one. Phone, ID and account numbers are masked before any call.",
      },
      {
        title: "Test for leaks on purpose",
        body: "An evaluation command asks a real model fixed questions about seeded cases, including a second firm with a look-alike case. It passes only if every answer clears the validator, holds the expected facts and leaks nothing.",
      },
    ],
    result: [
      "Built, with over 300 automated tests of its own. It stays off until the provider and data-protection checks are done, and each firm then has to opt in.",
      "I haven't published evaluation scores yet, so this shows how the system is controlled, not how accurate it is.",
    ],
    stack: ["PHP 8.4", "Laravel", "JSON Schema", "Ollama", "Claude", "OpenAI", "Pest"],
    essays: [],
  },
  {
    slug: "fleet-gate",
    group: "featured",
    title: "Fleet review gate",
    summary: "An automated review loop between engineers and an AI agent fleet that opens pull requests, at Seamless Technologies.",
    highlights: ["Running for two engineers", "Read-only reviews", "Nothing merges without a human tap"],
    role: "Designer and builder, end to end",
    period: "2026 – present",
    goal: "Let the company's AI dev agents keep shipping pull requests on production HR repositories without an engineer re-reading every PR or relaying every fix by hand.",
    context: [
      "A fleet of AI agents opens pull requests on the recruitment and HRMS repositories, and CI posts an automated review. Turning its blockers into a fix request, checking each new push and chasing fixes that were only partly done was manual work for whoever was watching.",
      "The dev agent takes its instructions in Slack, not from Jira or PR comments, so the automation had to work through Slack in the agent's own format.",
      "No admin rights and no public URL: it had to run from an engineer's own machine.",
    ],
    diagram: "fleet-gate",
    decisions: [
      {
        title: "Nothing exposed to the internet",
        body: "Slack talks to the machine over Socket Mode, an outgoing WebSocket, so there is no webhook to host or get approved. GitHub and Jira are polled every five minutes by launchd.",
      },
      {
        title: "Two processes with separate jobs",
        body: "A poller finds fleet PRs, reads the CI verdict, queues a local review, sends fix requests and posts a weekday brief. An always-on listener handles review cards, buttons and follow-up questions, answered by resuming the Claude session that wrote that review.",
      },
      {
        title: "Reviews can read, never write",
        body: "Each review is headless Claude with read-only tools, running on a git worktree of the PR head, given domain notes for the recruitment and HRMS modules, with a cost cap per review.",
      },
      {
        title: "Bounded autonomy",
        body: "Fix requests go to the dev agent as the engineer, signed so they can be told apart from typed messages. After three rounds it hands the PR back to a person. It never merges, force-pushes or changes a ticket without a tap.",
      },
      {
        title: "Sends are idempotent",
        body: "Before sending a fix, it searches Slack for an earlier one against the same head commit, so restarts and overlapping runs don't send twice. It can only see its owner's messages, so two engineers split the work by repository or by role.",
      },
      {
        title: "A cloud fallback that never overlaps",
        body: "A GitHub Actions copy keeps the gate running while the laptop is asleep. The local engine writes a heartbeat every five minutes, and the cloud job skips while that heartbeat is under fifteen minutes old.",
      },
    ],
    result: [
      "Gates the fleet's pull requests every weekday, with the agent loop running unattended between human decisions.",
      "Running for two engineers, each with their own instance. A setup guide gets a teammate running in about two hours, with no admin rights.",
    ],
    stack: ["Node.js 22", "Slack Socket Mode", "Claude Code (headless)", "GitHub CLI", "launchd", "GitHub Actions", "Jira REST"],
    essays: [essays.understanding],
  },
  {
    slug: "tangerine365",
    group: "featured",
    title: "Tangerine365",
    summary:
      "One multi-tenant LMS for banks and enterprises, replacing a separate codebase per client.",
    highlights: ["One codebase for five organisations", "35,000+ production users"],
    role: "Technical lead and solutions architect, Zercom Systems",
    period: "2023 – 2024",
    goal: "Sell one learning platform to banks and enterprises with very different branding, compliance and infrastructure rules, without maintaining a copy of the code for every client.",
    context: [
      "A Central Bank of Nigeria-mandated vulnerability scan flagged the LMS's PHP 7.4 runtime as end-of-life. The banks' remediation deadline became ours.",
      "Each client ran its own hand-edited copy of the project. Every new client meant another diverging codebase, and a bug fix shipped once per client.",
      "Days before one bank's go-live, its infrastructure team required SQL Server. The previous vendor had abandoned a separate SQL Server fork because it couldn't keep two repositories in sync.",
      "The codebase was vanilla PHP with no framework, and the deadline ruled out adopting one. Every piece of infrastructure a framework would provide, from queues and scheduling to the database dispatcher and theming, we had to build ourselves. That is what made it hard to architect at scale.",
    ],
    decisions: [
      {
        title: "Shrink to a core, then rebuild upward",
        body: "Strip the LMS to a lean core on PHP 8.1, then re-add modules one at a time as plugins, so each bank turns on only the features it bought.",
      },
      {
        title: "One codebase, two database drivers",
        body: "MySQL by default and SQL Server where a bank requires it, chosen at runtime by a dispatcher. Every query is written twice, which is the cost of never forking again.",
      },
      {
        title: "Tenancy by subdomain or by ID",
        body: "Tenants are separated by subdomain by default (tenant.tangerine365.com). Inside Human Manager HRMS they are scoped by ID, so every new HRMS customer gets an LMS automatically. Branding is configuration, not code.",
      },
      {
        title: "Deploy from release tags, not zip files",
        body: "Bank deployments moved from operators copying zip files to git pulls of verified release tags during controlled windows. That gave the banks an audit trail, integrity checks and rollback.",
      },
      {
        title: "Size and design each deployment",
        body: "I wrote the infrastructure sizing and deployment architecture for each client. The hardest was First Bank's three-tier, on-premise build, designed to the bank's own infrastructure requirements.",
      },
    ],
    result: [
      "By the time I left in November 2024, one codebase was deployed at First Bank, Wema Bank, FCMB, PremiumTrust Bank and Seven-Up Bottling Company, plus a self-serve cloud product.",
      "Over 35,000 production users: more than 20,000 at First Bank, more than 12,000 at Wema Bank, and about 2,000 or more each at PremiumTrust Bank, FCMB and Seven-Up Bottling Company. Most migrated from the legacy LMS.",
      "Production then taught the rest: queue-backed reports, an in-app scheduler, chunked proctoring recordings and mandatory authenticator-app 2FA for admins.",
      "Before I left, we had planned the migration to Laravel, the framework investment the deadline had ruled out at the start.",
    ],
    stack: ["PHP 8 (vanilla)", "MySQL", "SQL Server", "IIS", "Apache", "Docker", "Jitsi Meet", "LDAP"],
    link: "https://tangerine365.com",
    essays: [essays.architecturePart1, essays.architecturePart2],
  },
  {
    slug: "terminoxx360",
    group: "platforms",
    title: "Terminoxx360",
    summary:
      "ATM fleet monitoring and incident response, running at Access Bank and rebuilt for multi-country banking groups.",
    highlights: ["Slow-query backlog cleared at Access Bank", "600+ tests on the rebuild"],
    role: "Zercom Systems product: maintainer at Access Bank, sole engineer on the new version",
    goal: "Tell a bank which ATMs are down before its customers do, get the right person fixing each one, and report uptime the way the Central Bank of Nigeria requires. The new version serves a banking group's subsidiaries across several countries from one deployment.",
    context: [
      "At Access Bank, transaction-heavy jobs stalled under database locks, and a backlog of slow queries kept growing.",
      "The banks' ATM middleware has no webhooks, so status has to be polled.",
      "Different people need different uptime numbers. CBN reports use a regulatory formula that weights downtime ten times; operations need uptime based on missed SLAs.",
      "Every bank signs in differently: local accounts, LDAP and Active Directory, or the bank's own API. Some cannot send any data outside their network.",
    ],
    decisions: [
      {
        title: "Fix the running system first",
        body: "At Access Bank I rewrote the stalling jobs for transactional efficiency, added indexes and schema clean-up to clear the slow queries, and added auto-restart for stuck jobs.",
      },
      {
        title: "One job owns every ticket",
        body: "Every minute a single job closes tickets for recovered ATMs, escalates overdue ones from custodian to support to vendor, and opens tickets for ATMs offline past tolerance in business hours. It never creates duplicates across workers, pauses itself and alerts admins when the feed goes stale, and stops the SLA clock on holidays.",
      },
      {
        title: "Two uptime numbers, never mixed",
        body: "A pure calculator with no database access produces the regulatory and internal figures separately, pre-computed for 12, 24, 48 and 72-hour windows, so compliance reports and operations dashboards each get the number they need.",
      },
      {
        title: "Tenancy by subsidiary",
        body: "Every table carries a subsidiary ID enforced by the database and a global query scope. Roles are scoped per subsidiary, so an admin in one is not an admin in another, and a subsidiary can inherit settings from its parent.",
      },
      {
        title: "Configuration, not forks, for each bank",
        body: "Sign-in adapters for LDAP and bank APIs plug in per deployment. The AI assistant runs on Claude where the bank allows cloud access, or on Ollama inside the bank's network where no data may leave.",
      },
    ],
    result: [
      "Cleared the slow-query backlog and the stalled jobs at Access Bank.",
      "A multi-tenant rebuild, started in April 2026, with map views, full monitoring history, reports and an AI assistant that queries live fleet data, covered by over 600 automated tests.",
    ],
    stack: ["PHP 8.4", "Laravel", "Livewire", "Flux UI", "MySQL", "Redis", "Horizon", "Claude", "Ollama"],
    link: "https://cloud.terminoxx360.com",
    essays: [],
  },
  {
    slug: "trustcenta",
    group: "platforms",
    title: "TrustCenta",
    summary:
      "A multi-tenant security platform: vulnerability scanning, risk, compliance, staff training and phishing simulation in one product.",
    highlights: ["Five security disciplines in one product", "Public post-mortem"],
    role: "Freelance project, sole engineer",
    period: "2024 – present",
    goal: "Give a company one place to find its security weaknesses, track the risk, prove compliance and train its staff, instead of a separate tool for each.",
    context: [
      "Five disciplines in one product, built on three open-source engines: OWASP ZAP for scanning, Gophish for phishing simulation and CISO Assistant for compliance frameworks.",
      "Each engine brings its own runtime and database, and none of them knows about tenants.",
      "In 2026 the production server was found running a cryptominer. Small convenience decisions had added up: a web-panel user in the docker group, one flat Docker network, root processes in containers, admin panels on the public internet.",
    ],
    decisions: [
      {
        title: "Own the domain, wrap the engines",
        body: "ZAP, Gophish and CISO Assistant each sit behind an adapter. TrustCenta owns the data model, and replacing an engine means rewriting one adapter.",
      },
      {
        title: "Long scans run on a queue",
        body: "A scan can take more than 30 minutes, so the API queues it and returns at once. A worker drives ZAP with timeouts and retries, and reports the real reason when a scan fails.",
      },
      {
        title: "Connect the domains through events",
        body: "A finished scan turns high and critical findings into risks and files the report as compliance evidence. A failed phishing test assigns the employee training. A workflow engine handles these links, so modules never import each other.",
      },
      {
        title: "One database, company-scoped queries",
        body: "Every domain table carries a company ID taken from the signed-in session. One database means one migration path and one backup. The cost is that a missing filter would leak data, so the architecture review names database row-level security as the next safeguard.",
      },
      {
        title: "Wipe, don't patch; then expose nothing",
        body: "After the compromise I treated the host as untrusted, reinstalled it and rotated every credential. The services still share one Docker network, but none of them publishes a port, and the whole server sits behind a firewall.",
      },
    ],
    result: [
      "One product covering five security disciplines, including an ISO 27001 Statement of Applicability and a reviewed mapping from Cyber Essentials to ISO 27001.",
      "A public post-mortem on what convenience cost, and the architecture it should have had on day one.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Docker", "OWASP ZAP", "Gophish", "CISO Assistant"],
    link: "https://trustcenta.com",
    essays: [essays.postMortem1, essays.postMortem2],
  },
  {
    slug: "digit-hcm",
    group: "field",
    title: "DIGIT HCM campaign support",
    summary:
      "Keeping malaria campaign data correct when field phones sync late, for eGov Foundation in Nigeria.",
    highlights: ["Root cause found during a live campaign cycle", "On site in Taraba for SMC Cycle 3", "Owner of the technical go-live gate"],
    role: "Hub Software Engineer, West Africa (contract), eGov Foundation",
    period: "2026 – present",
    goal: "Field workers in malaria campaigns get credited and paid for the days they actually worked, even when their phones sync late.",
    context: [
      "DIGIT HCM is the open-source platform eGov runs national health campaigns on. In Nigeria that means seasonal malaria chemoprevention (SMC) and bed-net (ITN) distribution, with field workers recording every household visit on Android phones that are offline for much of the day.",
      "A daily target caps how much each worker can record in a day, and the days a worker is recorded as working feed attendance and payment.",
      "During SMC Cycle 3 in Taraba (September 2026), supervisors reported workers locked out of working days after partial syncs.",
      "My role sits between state programme teams and the platform engineers in Bangalore: resolve what can be resolved in the field, and turn the rest into escalations the platform team can act on.",
    ],
    decisions: [
      {
        title: "Judge a record by when it happened, not when it arrived",
        body: "The server dated each activity by when it synced, not when the phone created it. A worker who synced a day late had yesterday's visits counted against today's cap, hit the limit and was locked out, and days worked are inferred from those same dates. The fix requirement: take the activity date from the device's creation time and keep sync time for audit.",
      },
      {
        title: "Unblock the field first, change the model second",
        body: "A code change wasn't possible in the middle of a cycle. The stopgap was raising the daily target state-wide so no worker lost a day, and the timestamp fix went to the platform team for a later release, rather than an emergency patch to a build already in field workers' hands.",
      },
      {
        title: "Ownership follows who created the record",
        body: "For the next cycle the programme asked that each worker see only the beneficiaries they registered. Ownership is keyed to the record's immutable creator, not the team code, which isn't stored on records and changes when teams are reshuffled. Likely duplicates found by fuzzy search warn rather than block: an accepted trade-off that catches a worker re-registering their own beneficiary, but not one registered by another team.",
      },
      {
        title: "A second check before partners",
        body: "I wrote a Nigeria release test script, based on how campaigns run in the field, for builds to go through after QA and before they reach a partner.",
      },
      {
        title: "A gate before every go-live",
        body: "Requirements, dashboards and reports, infrastructure, audit trails and error logging are checked before training starts, because problems found on training day cost a cohort of trained workers, not just a fix.",
      },
    ],
    result: [
      "Root cause and fix requirement documented during the cycle; the state-wide stopgap went out the same week.",
      "A field support pack for state and LGA focal persons: a pre-campaign readiness checklist, a triage guide and escalation templates, reused from cycle to cycle.",
      "Shadowed Namibia's national measles-rubella and polio campaign with WHO teams in November 2026, mapping how paper tallies become national figures.",
    ],
    stack: ["DIGIT HCM", "PostgreSQL", "Elasticsearch", "Kibana", "Android offline sync"],
    essays: [],
  },
  {
    slug: "agent-contract",
    group: "ai-tools",
    title: "agent-contract",
    summary: "Deterministic guardrails for AI coding agents, published on npm.",
    highlights: ["Published on npm", "In daily use on Lawyering"],
    role: "Creator",
    period: "2026 – present",
    goal: "Get the speed of AI coding agents on production codebases without turning every review into an audit of what else the agent touched.",
    context: [
      "Agents drift beyond the task: renaming functions, refactoring unrelated modules.",
      "Instruction files like CLAUDE.md communicate intent but don't enforce it.",
    ],
    decisions: [
      {
        title: "Move determinism out of the model",
        body: "The repository declares roles, each with a path scope. In a Claude Code session, hooks check every file edit against the active role before it happens and block edits outside its scope, or to the contract itself. Shell commands can still get past the hooks, so they are a speed bump and the merge check is the gate.",
      },
      {
        title: "Memory lives in the repo",
        body: "Conventions, a codebase map and session handoffs persist between sessions instead of being rediscovered, which also cuts context use. Decisions moved to repo-memory in 0.10, so they go through human review instead of a log the agent writes.",
      },
      {
        title: "Enforced in session for Claude Code, at merge for everyone",
        body: "Codex, Copilot and Cursor get the same rules as written guidance, which they read but can't be forced to follow. The merge check works for every agent and for people: in CI, a pull request that touches a dependency file, a workflow or the contract itself fails unless it carries a recorded decision.",
      },
    ],
    result: [
      "Review shifts from 'what else did it touch?' to 'is this the right solution?'.",
      "Shipped as npm i -g @semeton/agent-contract, with a companion Azure Boards CLI. I use it daily on Lawyering.",
    ],
    stack: ["Node.js", "CLI", "YAML", "Claude", "OpenAI"],
    link: "https://agent-contract.semeton.xyz",
    essays: [essays.beyondPrompts],
  },
  {
    slug: "repo-memory",
    group: "ai-tools",
    title: "repo-memory",
    summary: "Decision records for codebases that coding agents work in, published on npm.",
    highlights: ["Published on npm", "136 decision records on Lawyering"],
    role: "Creator",
    period: "2026 – present",
    goal: "Give coding agents the reasons behind the code, the incident behind a rule or the approach the team already threw away, without letting a stale note or an agent's own guess become a team rule.",
    context: [
      "An agent can read what the code does but not why. It rediscovers those reasons the hard way, or quietly breaks them.",
      "Writing the reasons down isn't enough. A note the code has moved on from is worse than none, because the agent trusts it, and an agent that writes its own memory can turn one bad guess into a rule.",
      "It started as my PHP Talks Lagos session, Engineering Memory for AI Coding Agents in PHP Applications (October 2026). In the talk's experiment, headless Claude Code runs on a multi-tenant Laravel app: agents with no memory followed every rule visible in the code and broke the one that wasn't. Agents given a record of it did not.",
    ],
    decisions: [
      {
        title: "Evidence that can fail",
        body: "Every record points at the code that makes it true, and a CI check with no model involved verifies it. A record whose anchor disappeared is STALE, one the code breaks is VIOLATED, and one the tool can't check is UNKNOWN, which fails too, because 'couldn't check' must never look like 'checked'.",
      },
      {
        title: "Agents propose, humans accept",
        body: "propose always writes a proposal. accept refuses to run inside an agent session, and lint rejects an agent-written record marked accepted without a recorded reviewer.",
      },
      {
        title: "Retrieval by scope",
        body: "Each record lists the files it applies to. An agent asks for the records that cover the paths it is about to change, instead of loading one big file into every session.",
      },
      {
        title: "Plain files in git",
        body: "One Markdown file per record in docs/decisions/, reviewed like code. Zero runtime dependencies, works with any agent and any language, with PHP class resolution built in.",
      },
    ],
    result: [
      "In the talk's experiment, asked to purge old orders, agents without memory hard-deleted them in 4 of 4 runs; agents with the record kept the order numbers in 3 of 3 and cited it every time. Tests were green either way.",
      "A stale record that only carried a warning was ignored by Opus (0 of 9 runs) but followed by Sonnet in 3 of 7, which is why the check runs in CI rather than in the model.",
      "Published as @semeton/repo-memory, with npm trusted publishing from GitHub Actions.",
      "Running on Lawyering, where agent-contract sends every decision through it: 136 records: 132 accepted after my review, 2 rejected, 1 superseded and 1 awaiting review.",
    ],
    stack: ["Node.js", "CLI", "Markdown", "GitHub Actions"],
    link: "https://github.com/Semeton/repo-memory",
    essays: [essays.repositoryMemory],
  },
  {
    slug: "change-evidence",
    group: "ai-tools",
    title: "change-evidence",
    summary: "Evidence for pull requests written by agents, for Laravel and Next.js, published on npm.",
    highlights: ["Laravel and Next.js/Prisma policies", "Studied on repositories it wasn't tuned on"],
    role: "Creator",
    period: "2026 – present",
    goal: "Show a reviewer which parts of a 3,000-line agent pull request need careful reading.",
    context: [
      "Agents write pull requests faster than anyone can review them line by line, so review turns into skimming.",
      "The changes that matter most are rarely the biggest: a route that became public, a migration that retypes a column, a query that skips tenant scoping.",
    ],
    diagram: "change-evidence",
    decisions: [
      {
        title: "Never run the code it judges",
        body: "It reads the pull request's commits as git objects and never checks out, installs, builds or executes them. The workflow runs from the base branch, so a pull request can't edit the check that judges it.",
      },
      {
        title: "UNKNOWN is never a pass",
        body: "Routes, migrations, dependencies and CI changes are extracted statically. Anything it can't establish is reported as UNKNOWN and raises the risk tier.",
      },
      {
        title: "Policy as data, per repository",
        body: "Built-in policies for Laravel and for Next.js with Prisma ship as data. A repository adds what only it knows, such as where its tenant boundary is and where money moves, read from the base branch and never from the pull request.",
      },
      {
        title: "Route by consequence, and say what it can't show",
        body: "The rules point reviewers at what matters: auth, schema, money, CI and the supply chain. A study mode replays merged pull requests against later reverts and bug fixes, and the validation report states its own limits: nothing yet shows the tool predicts defective PRs, and as a ranking it hasn't beaten PR size, which did better on one repository and was level on another.",
      },
    ],
    result: [
      "Published as @semeton/change-evidence and running in shadow mode on Lawyering since November 2026: one report per pull request, never blocking a merge.",
      "Studied on BookStack and Documenso, which it was never tuned on, and on Lawyering, whose reports later shaped the rules: generated files are now excluded from size, and each report says what it didn't check.",
    ],
    stack: ["Node.js", "Git", "GitHub Actions", "Laravel", "Next.js", "Prisma"],
    link: "https://github.com/Semeton/change-evidence",
    essays: [],
  },
];

export const caseStudyGroups: { id: CaseStudyGroup; title: string }[] = [
  { id: "featured", title: "Start here" },
  { id: "ai-tools", title: "Open source tools for coding agents" },
  { id: "platforms", title: "Products and platforms" },
  { id: "field", title: "Health campaigns" },
];

export function studiesIn(group: CaseStudyGroup) {
  return caseStudies.filter((study) => study.group === group);
}

/** Reading order: the same as the case studies page. */
export const orderedCaseStudies = caseStudyGroups.flatMap(({ id }) => studiesIn(id));

export function findCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
