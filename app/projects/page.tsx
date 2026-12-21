import type { Metadata } from "next";
import Link from "next/link";
import Subpage from "@/components/subpage";
import { caseStudyGroups, studiesIn } from "@/lib/case-studies";

const title = "Case studies | Semeton Balogun";
const description =
  "Guardrails for AI models and coding agents, multi-tenant platforms and deployment design: goal, context, decisions and results for each.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title, description },
  twitter: { title, description },
};

export default function ProjectsPage() {
  return (
    <Subpage>
      <h1 className="text-4xl font-semibold tracking-tight">Case studies</h1>
      <p className="mt-3 text-muted-foreground">
        Each one: the business goal, the context, the decisions and what came of
        them.
      </p>
      {caseStudyGroups.map((group) => {
        const featured = group.id === "featured";
        return (
          <section key={group.id} id={group.id} className="mt-14 first-of-type:mt-10">
            <h2 className="border-b pb-3 text-xl font-semibold tracking-tight">
              {group.title}
            </h2>
            <ul className={featured ? "mt-6 space-y-8" : "mt-4 space-y-5"}>
              {studiesIn(group.id).map((study) => (
                <li
                  key={study.slug}
                  className={
                    featured ? "border-l-2 border-[hsl(var(--brand))] pl-5" : undefined
                  }
                >
                  <Link
                    href={`/projects/${study.slug}`}
                    className={`${featured ? "text-lg" : ""} inline-block py-0.5 font-medium text-[hsl(var(--brand))] underline-offset-4 hover:underline`}
                  >
                    {study.title} →
                  </Link>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    {study.summary}
                  </p>
                  {featured && (
                    <p className="mt-1 text-sm">{study.highlights.join(" · ")}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Subpage>
  );
}
