import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle, Row } from "@/components/row";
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
      <PageTitle title="Case studies">
        <p>
          Each one covers the business goal, the context, the decisions and what
          came of them.
        </p>
      </PageTitle>
      {caseStudyGroups.map((group) => (
        <Row
          key={group.id}
          id={group.id}
          label={<h2 className="font-semibold">{group.title}</h2>}
        >
          <ul className="space-y-7">
            {studiesIn(group.id).map((study) => (
              <li key={study.slug}>
                <Link
                  href={`/projects/${study.slug}`}
                  className="text-lg font-medium text-[hsl(var(--brand))] underline-offset-4 hover:underline"
                >
                  {study.title}
                </Link>
                <p className="mt-1 leading-relaxed">{study.summary}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {study.highlights.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </Row>
      ))}
    </Subpage>
  );
}
