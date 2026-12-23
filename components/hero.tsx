import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/site-nav";

const linkClass =
  "text-foreground underline decoration-muted-foreground/60 underline-offset-4 hover:decoration-foreground";

const proof = [
  {
    figure: "35,000+",
    text: "people on the learning platform I led the rebuild of, at four banks and Seven-Up Bottling Company",
    href: "/projects/tangerine365",
  },
  {
    figure: "4 of 4 → 0 of 3",
    text: "AI agent runs that broke a rule the code didn't show, before and after I recorded it",
    href: "/projects/repo-memory",
  },
  {
    figure: "3 packages",
    text: "open source on npm, for keeping coding agents within bounds",
    href: "/projects#ai-tools",
  },
];

function Proof() {
  return (
    <ul className="mt-10 grid border-y sm:grid-cols-3 sm:divide-x">
      {proof.map((item) => (
        <li
          key={item.figure}
          className="border-b last:border-b-0 sm:border-b-0 sm:px-4 sm:first:pl-0 sm:last:pr-0"
        >
          <Link href={item.href} className="group block py-4">
            <span className="block text-xl font-semibold tracking-tight tabular-nums text-[hsl(var(--brand))]">
              {item.figure}
            </span>
            <span className="mt-1 block text-sm leading-snug text-muted-foreground group-hover:text-foreground">
              {item.text}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  return (
    <section id="about">
      <SiteNav />
      <div className="flex items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">
            Semeton Balogun
          </h1>
          <p className="mt-3 text-lg">
            Backend engineer specialising in AI reliability. I build the
            guardrails, checks and review gates that let teams use AI models and
            coding agents without losing control.
          </p>
        </div>
        <Image
          src="/images/semeton.jpeg"
          alt="Semeton Balogun"
          width={72}
          height={72}
          className="h-[72px] w-[72px] flex-shrink-0 rounded-full object-cover"
          priority
        />
      </div>

      <p className="mt-6 leading-relaxed text-muted-foreground">
        Six years building backend systems in production. Now I work on HR
        software at{" "}
        <a
          href="https://seamlesstech.com/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Seamless Technologies
        </a>
        , on health campaign systems with{" "}
        <a
          href="https://egov.global/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          eGov Foundation
        </a>
        , and on open source guardrails for AI coding agents.
      </p>

      <p className="mt-4 leading-relaxed">
        Open to lead roles in AI reliability, evaluation and agent governance.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
        <a
          href="mailto:balogunsemeton@gmail.com"
          className="inline-flex rounded-md bg-foreground px-3.5 py-2 font-medium text-background hover:opacity-90"
        >
          Email me
        </a>
        <a
          href="/semeton-balogun-resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 text-[hsl(var(--brand))] underline-offset-4 hover:underline"
        >
          Résumé (PDF)
        </a>
        <Link
          href="/projects"
          className="py-2 text-[hsl(var(--brand))] underline-offset-4 hover:underline"
        >
          Case studies →
        </Link>
      </div>

      <Proof />
    </section>
  );
}
