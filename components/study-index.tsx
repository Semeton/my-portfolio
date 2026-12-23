import Link from "next/link";
import { caseStudyGroups, studiesIn } from "@/lib/case-studies";

/** Left column on a case study: every other study, with this one marked. */
export default function StudyIndex({ slug }: { slug: string }) {
  return (
    <nav aria-label="Case studies" className="space-y-6 text-sm">
      {caseStudyGroups.map((group) => (
        <div key={group.id}>
          <p className="mb-1 font-semibold">{group.title}</p>
          <ul>
            {studiesIn(group.id).map((study) => {
              const current = study.slug === slug;
              return (
                <li key={study.slug}>
                  <Link
                    href={`/projects/${study.slug}`}
                    aria-current={current ? "page" : undefined}
                    className={`-mx-2 block px-2 py-1.5 ${
                      current
                        ? "bg-muted font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {study.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
