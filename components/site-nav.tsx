import Link from "next/link";
import Tabs from "@/components/tabs";
import ThemeToggle from "@/components/theme-toggle";

/** Name, what I do, and the links. The same on every page. */
export default function SiteNav() {
  return (
    <header className="mb-10 sm:mb-12">
      <div className="mb-6 flex items-start justify-between gap-6">
        <div>
          <p className="text-4xl font-black tracking-tight sm:text-5xl">
            <Link href="/">Semeton Balogun</Link>
          </p>
          <p className="mt-4 text-lg sm:mt-6 sm:text-xl">
            Backend Engineer, Applied AI
          </p>
        </div>
        <span className="mt-3">
          <ThemeToggle />
        </span>
      </div>
      <Tabs />
    </header>
  );
}
