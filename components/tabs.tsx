"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Case studies", href: "/projects" },
  { label: "Writing", href: "/writing" },
  { label: "Library", href: "/library" },
  { label: "About", href: "/about" },
  { label: "Résumé", href: "/semeton-balogun-resume.pdf", external: true },
];

const linkClass = "py-1.5 underline-offset-8 hover:text-foreground";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** The site's navigation. The page you are on is underlined. */
export default function Tabs() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap gap-x-6 gap-y-1 text-muted-foreground"
    >
      {links.map((link) => {
        if (link.external) {
          return (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {link.label}
            </a>
          );
        }
        const current = isCurrent(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
            className={`${linkClass} ${current ? "text-foreground underline" : ""}`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
