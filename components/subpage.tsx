import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import { columns } from "@/components/row";

/**
 * The frame every page shares. Pass `aside` to fill the left column for the
 * whole page; without it, the page lays out its own rows.
 */
export default function Subpage({
  aside,
  children,
}: {
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto min-h-screen max-w-[1040px] px-4 py-10 sm:px-6 sm:py-16">
      <SiteNav />
      {aside ? (
        <div className={`${columns} gap-y-16`}>
          <main id="main" className="min-w-0 max-w-[660px] md:col-start-2">
            {children}
          </main>
          <div className="md:col-start-1 md:row-start-1">{aside}</div>
        </div>
      ) : (
        <main id="main">{children}</main>
      )}
      <Footer />
    </div>
  );
}
