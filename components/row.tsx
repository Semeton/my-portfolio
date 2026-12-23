/** Every page sits on this grid: a narrow left column and a reading column. */
export const columns =
  "grid md:grid-cols-[200px_minmax(0,1fr)] md:gap-x-10 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-x-12";

/** Page title, set over the reading column. */
export function PageTitle({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`${columns} mb-10`}>
      <div className="md:col-start-2">
        <h1 className="text-2xl text-muted-foreground">{title}</h1>
        {children && <div className="mt-4 leading-relaxed">{children}</div>}
      </div>
    </div>
  );
}

/** A label in the left column with its content beside it. */
export function Row({
  id,
  label,
  children,
}: {
  id?: string;
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`${columns} scroll-mt-8 gap-y-4 border-t py-8`}>
      <div>{label}</div>
      <div className="min-w-0 max-w-[660px]">{children}</div>
    </section>
  );
}
