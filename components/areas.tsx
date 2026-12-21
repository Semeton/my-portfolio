import Link from "next/link";
import Section from "@/components/section";
import { essays, type Essay } from "@/lib/case-studies";

type Reading = Essay & { kind: "Essay" | "Talk" };

type Area = {
  kicker: string;
  title: string;
  outcome: string;
  goal: string;
  body: string;
  caseStudies: { label: string; href: string }[];
  reading: Reading[];
};

const essay = (item: Essay): Reading => ({ ...item, kind: "Essay" });

const areas: Area[] = [
  {
    kicker: "AI reliability",
    title: "Guardrails for AI models and agents",
    outcome:
      "Three open source npm packages, and a review gate for an AI agent fleet at work. In my experiment, where a rule lived only in a decision record, agents asked to purge old orders hard-deleted them in 4 of 4 runs without it and kept the order numbers in 3 of 3 with it.",
    goal: "Get the speed of AI models and coding agents in production without losing control of what they say or change.",
    body: "One package for each point where an agent's work can go wrong. agent-contract blocks file edits outside the agent's role before they land. repo-memory keeps the reasons behind the code as records that CI checks and only a human can accept. change-evidence reads every pull request as data and tells the reviewer where to look. I build Lawyering under all three, and its own AI layer, built but not yet live, checks every answer in code before showing it. At Seamless Technologies I built the review gate between our engineers and the company's AI agent fleet.",
    caseStudies: [
      { label: "Lawyering's AI layer", href: "/projects/lawyering-ai" },
      { label: "Fleet review gate", href: "/projects/fleet-gate" },
      { label: "agent-contract", href: "/projects/agent-contract" },
      { label: "repo-memory", href: "/projects/repo-memory" },
      { label: "change-evidence", href: "/projects/change-evidence" },
    ],
    reading: [
      {
        kind: "Talk",
        label: "Engineering Memory for AI Coding Agents (PHP Talks Lagos)",
        link: "https://docs.google.com/presentation/d/1E58OnIoIlSkVlJRUSPuiKE2wjXhqHBivirl7jXOPZN4/edit?usp=sharing",
      },
      essay(essays.repositoryMemory),
      essay(essays.beyondPrompts),
      essay(essays.understanding),
    ],
  },
  {
    kicker: "Banks & enterprise SaaS",
    title: "Multi-tenant platforms",
    outcome:
      "By the time I left Zercom in 2024, one codebase served First Bank, Wema Bank, FCMB, PremiumTrust Bank and Seven-Up Bottling Company, with over 35,000 production users, where each client used to run its own copy. Lawyering, built solo with agents, has been in production since June 2026: 25 modules, over 3,000 tests.",
    goal: "Sell one product to many organisations, each with its own branding, rules and infrastructure, without keeping a codebase per client.",
    body: "Lawyering gives law firms and individual practitioners each an isolated workspace for their staff and clients. Tangerine365 separates tenants by subdomain or by ID. At Seamless Technologies I work on tenant isolation for a multi-tenant HR suite.",
    caseStudies: [
      { label: "Lawyering", href: "/projects/lawyering" },
      { label: "Tangerine365", href: "/projects/tangerine365" },
      { label: "Terminoxx360", href: "/projects/terminoxx360" },
    ],
    reading: [essay(essays.architecturePart1), essay(essays.architecturePart2)],
  },
  {
    kicker: "Solutions architecture",
    title: "Deployment and infrastructure design",
    outcome:
      "Cut the hosting bill for Zercom's internal tools, staging and UAT by about 85%, and wrote the deployment architecture for First Bank's three-tier on-premise build.",
    goal: "Run each system on infrastructure that fits its budget, its compliance rules and its risk.",
    body: "For client deployments I write the sizing, server requirements and deployment architecture. For Zercom's own environments I moved separate DigitalOcean droplets onto one server running CyberPanel and LiteSpeed, configured for wildcard subdomains.",
    caseStudies: [{ label: "TrustCenta rebuild", href: "/projects/trustcenta" }],
    reading: [essay(essays.hosting), essay(essays.postMortem1)],
  },
  {
    kicker: "National health campaigns",
    title: "Offline-first data systems",
    outcome:
      "Found why field workers were locked out of days they had worked: activity records were judged by when they synced, not when they were created, so late syncs counted against the next day's cap. I also own the technical go-live gate for campaigns.",
    goal: "Field workers in malaria campaigns get credited and paid for the days they actually worked, even when their phones sync late.",
    body: "On contract with eGov Foundation I support DIGIT HCM, the platform behind Nigeria's health campaigns, across Abuja, Bauchi, Taraba and Borno. In November 2026 I joined WHO teams in northern Namibia, as eGov's observer, to shadow the national measles-rubella and polio vaccination campaign.",
    caseStudies: [{ label: "DIGIT HCM campaign support", href: "/projects/digit-hcm" }],
    reading: [],
  },
];

const actionClass =
  "text-[hsl(var(--brand))] hover:underline underline-offset-4";

function AreaLinks({ area }: { area: Area }) {
  return (
    <div className="mt-3 space-y-1 text-sm">
      <p className="flex flex-wrap gap-x-4">
        {area.caseStudies.map((study) => (
          <Link key={study.href} href={study.href} className={actionClass}>
            {study.label} →
          </Link>
        ))}
      </p>
      {area.reading.length > 0 && (
        <p className="leading-relaxed text-muted-foreground">
          {area.reading.map((item, index) => (
            <span key={item.link}>
              {index > 0 && " · "}
              {item.kind === "Talk" && "Talk: "}
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                {item.label} ↗
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

export default function Areas() {
  return (
    <Section id="areas" title="What I work on">
      <p className="mb-10 leading-relaxed text-muted-foreground">
        Four areas, one concern: systems that stay correct under real
        constraints. Guardrails keep AI models and agents predictable. Tenant
        isolation keeps one client&apos;s data from another.
        Deployment design works within a budget and a bank&apos;s rules. Offline
        sync keeps records right on unreliable networks.
      </p>
      <div className="space-y-10">
        {areas.map((area) => (
          <article
            key={area.title}
            className="border-l-2 border-[hsl(var(--brand))] pl-5"
          >
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[hsl(var(--brand))]">
              {area.kicker}
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight">
              {area.title}
            </h3>
            <p className="mt-2 leading-relaxed">{area.outcome}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Goal: </span>
              {area.goal}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {area.body}
            </p>
            <AreaLinks area={area} />
          </article>
        ))}
      </div>
    </Section>
  );
}
