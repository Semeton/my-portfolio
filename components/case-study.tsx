import Link from "next/link";
import { diagrams } from "@/components/diagrams";
import { orderedCaseStudies, type CaseStudy as Study } from "@/lib/case-studies";

const labelClass =
  "mb-3 text-sm font-medium uppercase tracking-[0.1em] text-[hsl(var(--brand))]";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="flex-shrink-0 text-muted-foreground">–</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Header({ study }: { study: Study }) {
  return (
    <header>
      <h1 className="text-3xl font-semibold tracking-tight">{study.title}</h1>
      <p className="mt-2 text-lg text-muted-foreground">{study.summary}</p>
      <p className="mt-3 font-medium">{study.highlights.join(" · ")}</p>
      <p className="mt-4 text-sm text-muted-foreground">
        {study.role}
        {study.period && (
          <span className="tabular-nums"> · {study.period}</span>
        )}
        {study.link && (
          <>
            {" · "}
            <a
              href={study.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[hsl(var(--brand))] hover:underline underline-offset-4"
            >
              {study.link.replace("https://", "")} ↗
            </a>
          </>
        )}
      </p>
    </header>
  );
}

function Architecture({ study }: { study: Study }) {
  if (!study.diagram) return null;
  const { label, caption, Diagram } = diagrams[study.diagram];
  return (
    <section>
      <h2 className={labelClass}>{label}</h2>
      <figure className="rounded-md border px-0 py-5 sm:px-4">
        <Diagram />
        <figcaption className="mt-4 px-3 text-sm text-muted-foreground sm:px-0">
          {caption}
        </figcaption>
      </figure>
    </section>
  );
}

function Decisions({ study }: { study: Study }) {
  return (
    <section>
      <h2 className={labelClass}>Decisions</h2>
      <div className="space-y-5">
        {study.decisions.map((decision) => (
          <div key={decision.title}>
            <h3 className="font-semibold">{decision.title}</h3>
            <p className="mt-1 leading-relaxed">
              {decision.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Essays({ study }: { study: Study }) {
  if (study.essays.length === 0) return null;
  return (
    <section>
      <h2 className={labelClass}>Read more</h2>
      <ul className="space-y-1">
        {study.essays.map((essay) => (
          <li key={essay.link}>
            <a
              href={essay.link}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
            >
              {essay.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NextStudy({ study }: { study: Study }) {
  const index = orderedCaseStudies.findIndex((item) => item.slug === study.slug);
  const next = orderedCaseStudies[(index + 1) % orderedCaseStudies.length];
  return (
    <nav className="border-t pt-6 text-sm">
      <Link href={`/projects/${next.slug}`} className="group block">
        <span className="text-muted-foreground">Next case study</span>
        <span className="mt-1 block font-medium text-[hsl(var(--brand))] group-hover:underline underline-offset-4">
          {next.title} →
        </span>
        <span className="mt-1 block text-muted-foreground">{next.summary}</span>
      </Link>
    </nav>
  );
}

export default function CaseStudy({ study }: { study: Study }) {
  return (
    <article className="space-y-12">
      <Header study={study} />
      <section className="rounded-md bg-muted px-5 py-4">
        <h2 className={labelClass}>Business goal</h2>
        <p className="text-lg leading-relaxed">{study.goal}</p>
      </section>
      <section>
        <h2 className={labelClass}>Context</h2>
        <Bullets items={study.context} />
      </section>
      <Architecture study={study} />
      <Decisions study={study} />
      <section>
        <h2 className={labelClass}>Result</h2>
        <Bullets items={study.result} />
      </section>
      <Essays study={study} />
      <p className="text-xs text-muted-foreground">{study.stack.join(" · ")}</p>
      <p className="text-sm text-muted-foreground">
        Questions about this work?{" "}
        <a
          href="mailto:balogunsemeton@gmail.com"
          className="text-[hsl(var(--brand))] underline-offset-4 hover:underline"
        >
          Email me
        </a>{" "}
        or read the{" "}
        <a
          href="/semeton-balogun-resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[hsl(var(--brand))] underline-offset-4 hover:underline"
        >
          résumé
        </a>
        .
      </p>
      <NextStudy study={study} />
    </article>
  );
}
