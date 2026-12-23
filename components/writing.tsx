import Link from "next/link";
import { PageTitle, Row } from "@/components/row";

type Article = {
  title: string;
  /** Shorter title for the home page. Parts of one essay share the same one. */
  short?: string;
  date: string;
  dek: string;
  link: string;
};

const articles: Article[] = [
  {
    title: "Your AI Coding Agent Forgets. Your Repository Shouldn't.",
    short: "Your AI Coding Agent Forgets",
    date: "Nov 2026",
    dek: "Repository memory, institutional engineering knowledge, and why persistent context needs to be verifiable.",
    link: "https://semeton.substack.com/p/your-ai-coding-agent-forgets-your",
  },
  {
    title: "Beyond Prompts: Repository Governance for AI Coding Agents",
    short: "Beyond Prompts",
    date: "Jul 2026",
    dek: "Deterministic guardrails for non-deterministic agents.",
    link: "https://semeton.substack.com/p/beyond-prompts-repository-governance",
  },
  {
    title: "The Architecture I Didn't Design, Part 1: Decisions Under Deadline",
    short: "The Architecture I Didn't Design",
    date: "May 2026",
    dek: "How a Central Bank vulnerability scan kicked off a six-month rebuild of an LMS deployed across several major Nigerian banks.",
    link: "https://semeton.substack.com/p/the-architecture-i-didnt-design-part",
  },
  {
    title: "The Architecture I Didn't Design, Part 2: Decisions Production Demanded",
    short: "The Architecture I Didn't Design",
    date: "May 2026",
    dek: "The rebuild was done. The architecture wasn't. What ten thousand users in production taught us about everything we hadn't thought to design.",
    link: "https://semeton.substack.com/p/the-architecture-i-didnt-design-part-86b",
  },
  {
    title: "When Your Security Platform Becomes the Target: A Post-Mortem (Part 1)",
    short: "When Your Security Platform Becomes the Target",
    date: "May 2026",
    dek: 'How "small" convenience decisions added up to a full infrastructure rebuild.',
    link: "https://semeton.substack.com/p/when-your-security-platform-becomes",
  },
  {
    title: "When Your Security Platform Becomes the Target: A Post-Mortem (Part 2)",
    short: "When Your Security Platform Becomes the Target",
    date: "May 2026",
    dek: "Five lessons from rebuilding from scratch, and the architecture I should have had on day one.",
    link: "https://semeton.substack.com/p/when-your-security-platform-becomes-ed0",
  },
  {
    title: "Understanding Is the Feature: What AI Agents Can't Do For You",
    short: "Understanding Is the Feature",
    date: "Mar 2026",
    dek: "Agents absorb routine coding; the hard bugs live at the seams between systems.",
    link: "https://semeton.substack.com/p/understanding-is-the-feature-what",
  },
  {
    title: "Engineering is More Than The Code",
    date: "Aug 2025",
    dek: "How I Cut Hosting Costs by 85% Without Sacrificing Performance.",
    link: "https://semeton.substack.com/p/engineering-is-more-than-the-code",
  },
];

const linkClass =
  "text-[hsl(var(--brand))] underline-offset-4 hover:underline";

const quietLink =
  "underline-offset-4 hover:text-[hsl(var(--brand))] hover:underline";

type Essay = { title: string; date: string; links: string[] };

/** Groups the parts of a multi-part essay into one entry, in reading order. */
function groupParts(list: Article[]): Essay[] {
  const essays = new Map<string, Essay>();
  for (const { title, short = title, date, link } of list) {
    const essay = essays.get(short);
    if (essay) essay.links.push(link);
    else essays.set(short, { title: short, date, links: [link] });
  }
  return [...essays.values()];
}

function RecentEssay({ essay }: { essay: Essay }) {
  const { title, date, links } = essay;
  return (
    <li className="py-3">
      <a
        href={links[0]}
        target="_blank"
        rel="noopener noreferrer"
        className={`${quietLink} block text-[15px] font-medium leading-snug`}
      >
        {title}
      </a>
      <p className="mt-1 flex gap-x-3 text-muted-foreground">
        <span className="tabular-nums">{date}</span>
        {links.length > 1 &&
          links.map((link, index) => (
            <a
              key={link}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title}, part ${index + 1}`}
              className={quietLink}
            >
              Part {index + 1}
            </a>
          ))}
      </p>
    </li>
  );
}

/** Left column of the home page: the latest essays, newest first. */
export function RecentWriting() {
  return (
    <aside aria-labelledby="recent-writing" className="text-sm md:pt-1.5">
      <h2 id="recent-writing" className="text-muted-foreground">
        Recent writing
      </h2>
      <ul className="mt-3 divide-y border-y">
        {groupParts(articles)
          .slice(0, 5)
          .map((essay) => (
            <RecentEssay key={essay.links[0]} essay={essay} />
          ))}
      </ul>
      <p className="mt-3">
        <Link href="/writing" className={linkClass}>
          All writing
        </Link>
      </p>
    </aside>
  );
}

export function Writing() {
  return (
    <>
      <PageTitle title="Writing">
        <p>
          I write about engineering on{" "}
          <a
            href="https://semeton.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Codeplified
          </a>
          , my Substack.
        </p>
      </PageTitle>
      {articles.map((article) => (
        <Row
          key={article.link}
          label={
            <p className="text-sm text-muted-foreground tabular-nums">
              {article.date}
            </p>
          }
        >
          <h2 className="font-medium">
            <a
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {article.title}
            </a>
          </h2>
          <p className="mt-1 leading-relaxed">{article.dek}</p>
        </Row>
      ))}
    </>
  );
}
