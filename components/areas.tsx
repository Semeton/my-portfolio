import Link from "next/link";
import Section from "@/components/section";
import { diagrams } from "@/components/diagrams";
import { essays } from "@/lib/case-studies";

type AreaLink = { label: string; href: string; external?: boolean };

type Area = {
  kicker: string;
  title: string;
  outcome: string;
  links: AreaLink[];
  /** Shows how a Lawyering answer is checked, under the first area. */
  showAnswerCheck?: boolean;
};

const areas: Area[] = [
  {
    kicker: "AI reliability",
    title: "Guardrails for AI models and agents",
    outcome:
      "I put checks around AI that don't depend on the AI. Coding agents work inside declared roles, recorded rules and a review gate. In Lawyering's AI layer, built but not yet live, code checks every answer before a lawyer can see it.",
    links: [
      { label: "Lawyering's AI layer", href: "/projects/lawyering-ai" },
      { label: "Fleet review gate", href: "/projects/fleet-gate" },
      {
        label: "Talk at PHP Talks Lagos",
        href: "https://docs.google.com/presentation/d/1E58OnIoIlSkVlJRUSPuiKE2wjXhqHBivirl7jXOPZN4/edit?usp=sharing",
        external: true,
      },
    ],
    showAnswerCheck: true,
  },
  {
    kicker: "Banks & enterprise SaaS",
    title: "Multi-tenant platforms",
    outcome:
      "At Zercom, one codebase replaced a separate copy for each of First Bank, Wema Bank, FCMB, PremiumTrust Bank and Seven-Up Bottling Company. Lawyering, built solo with agents, has been in production since June 2026.",
    links: [
      { label: "Tangerine365", href: "/projects/tangerine365" },
      { label: "Lawyering", href: "/projects/lawyering" },
    ],
  },
  {
    kicker: "Solutions architecture",
    title: "Deployment and infrastructure design",
    outcome:
      "Designed First Bank's three-tier on-premise deployment, and cut the hosting bill for Zercom's internal tools, staging and UAT by about 85%.",
    links: [
      { label: "TrustCenta rebuild", href: "/projects/trustcenta" },
      { label: "How I cut hosting costs", href: essays.hosting.link, external: true },
    ],
  },
  {
    kicker: "National health campaigns",
    title: "Offline-first data systems",
    outcome:
      "Found why field workers were locked out of days they had worked: records were judged by when they synced, not when they were created. I support DIGIT HCM, a platform used for health campaigns in Nigeria, and own the technical go-live gate.",
    links: [{ label: "DIGIT HCM campaign support", href: "/projects/digit-hcm" }],
  },
];

const linkClass =
  "inline-block py-1.5 text-[hsl(var(--brand))] underline-offset-4 hover:underline";

function AreaLinks({ links }: { links: AreaLink[] }) {
  return (
    <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
      {links.map((link) =>
        link.external ? (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {link.label} ↗
          </a>
        ) : (
          <Link key={link.href} href={link.href} className={linkClass}>
            {link.label} →
          </Link>
        ),
      )}
    </p>
  );
}

function AnswerCheck() {
  const { caption, Diagram } = diagrams["answer-check"];
  return (
    <figure className="mt-5 rounded-md border px-0 py-5 sm:px-4">
      <Diagram />
      <figcaption className="mt-4 px-3 text-sm text-muted-foreground sm:px-0">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function Areas() {
  return (
    <Section id="areas" title="What I work on">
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
            <AreaLinks links={area.links} />
            {area.showAnswerCheck && <AnswerCheck />}
          </article>
        ))}
      </div>
    </Section>
  );
}
