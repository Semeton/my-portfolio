import Link from "next/link";
import { essays } from "@/lib/case-studies";

const linkClass = "text-[hsl(var(--brand))] underline-offset-4 hover:underline";

const talk =
  "https://docs.google.com/presentation/d/1E58OnIoIlSkVlJRUSPuiKE2wjXhqHBivirl7jXOPZN4/edit?usp=sharing";

function To({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function Practice() {
  return (
    <>
      <p>
        My name is Semeton and I&apos;m a backend engineer. I came to software
        from <To href="/about">nursing</To>, and the habit I kept from it is to
        find the root cause before changing anything. In 2020, as a final-year
        student at the University of Lagos, I joined the apprenticeship at Bincom
        Dev Center, and I&apos;ve been building backend systems ever since.
      </p>
      <p>
        Much of that work has been multi-tenant platforms. At Zercom Systems I
        led the rebuild of a learning platform that had a separate copy of the
        code for every client. It became{" "}
        <To href="/projects/tangerine365">Tangerine365</To>, one codebase used by
        over 35,000 people at First Bank, Wema Bank, FCMB, PremiumTrust Bank and
        Seven-Up Bottling Company. I also designed First Bank&apos;s three-tier
        on-premise deployment and spoke for engineering in the stakeholder
        meetings.
      </p>
      <p>
        These days I work on recruitment and HR software at{" "}
        <To href="https://seamlesstech.com/">Seamless Technologies</To>, and with{" "}
        <To href="https://egov.global/">eGov Foundation</To> on{" "}
        <To href="/projects/digit-hcm">DIGIT HCM</To>, the open-source platform
        used for malaria campaigns in Nigeria, where I own the technical go-live
        gate.
      </p>
    </>
  );
}

function Interest() {
  return (
    <>
      <p>
        I take a special interest in AI, particularly guardrails, reliability and
        governance. What a model or a coding agent produces should be reliable,
        predictable and worth trusting, and I believe that comes from the
        guardrails and workflows we build around it. It&apos;s also why I&apos;m
        specialising in AI for my master&apos;s at Miva Open University.
      </p>
      <p>
        I build this way at work too. At Seamless I built the{" "}
        <To href="/projects/fleet-gate">review gate</To> between engineers and
        the company&apos;s agent fleet, where nothing merges without a person. In{" "}
        <To href="/projects/lawyering">Lawyering</To>, a workspace for law firms
        that I built and run, the <To href="/projects/lawyering-ai">AI layer</To>{" "}
        checks every claim against the firm&apos;s records before a lawyer can
        see it. That layer is built, and not yet switched on for firms.
      </p>
    </>
  );
}

function Sharing() {
  return (
    <>
      <p>
        I publish the tools I make for this as open source:{" "}
        <To href="/projects/agent-contract">agent-contract</To> keeps coding
        agents inside declared roles,{" "}
        <To href="/projects/repo-memory">repo-memory</To> records why the code is
        the way it is, and{" "}
        <To href="/projects/change-evidence">change-evidence</To> shows a
        reviewer which parts of a large pull request to read first.
      </p>
      <p>
        If you prefer reading, I write{" "}
        <To href="https://semeton.substack.com">Codeplified</To>. A good place to
        start is the <To href={essays.postMortem1.link}>post-mortem</To> I wrote
        after my own security platform was compromised. In October 2026 I spoke
        at PHP Talks Lagos on{" "}
        <To href={talk}>engineering memory for AI coding agents</To>.
      </p>
    </>
  );
}

function Contact() {
  return (
    <section id="contact" className="pt-4">
      <h2 className="mb-3 text-lg text-muted-foreground">Contact</h2>
      <p>
        I&apos;m open to lead roles in AI reliability, evaluation and agent
        governance. If you&apos;re working on a problem like the ones above,
        write to me at{" "}
        <a href="mailto:balogunsemeton@gmail.com" className={linkClass}>
          balogunsemeton@gmail.com
        </a>
        .
      </p>
      <p className="mt-6">Semeton</p>
    </section>
  );
}

/** The home page: a first-person account of the work, ending in how to reach me. */
export default function Letter() {
  return (
    <div className="space-y-5 leading-[1.7]">
      <h1 className="text-2xl text-muted-foreground">
        About<span className="sr-only"> Semeton Balogun</span>
      </h1>
      <Practice />
      <Interest />
      <Sharing />
      <Contact />
    </div>
  );
}
