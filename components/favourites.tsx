import { Row } from "@/components/row";

type Item = {
  title: string;
  by: string;
  note?: string;
  links?: { label: string; href: string }[];
};

const books: Item[] = [
  {
    title: "The Big Picture: On the Origins of Life, Meaning, and the Universe Itself",
    by: "Sean Carroll",
    note: "Almost certainly the best book I've read.",
  },
  { title: "Pale Blue Dot", by: "Carl Sagan" },
  { title: "A Brief History of Time", by: "Stephen Hawking" },
  { title: "Brief Answers to the Big Questions", by: "Stephen Hawking" },
  { title: "Surely You're Joking, Mr. Feynman!", by: "Richard Feynman" },
  { title: "The Pleasure of Finding Things Out", by: "Richard Feynman" },
  {
    title: "Genius: The Life and Science of Richard Feynman",
    by: "James Gleick",
    note: "One of my favourites.",
  },
];

const lectures: Item[] = [
  {
    title: "The Big Picture",
    by: "Sean Carroll",
    links: [
      { label: "Royal Institution", href: "https://youtu.be/2JsKwyRFiYY" },
      { label: "Talks at Google", href: "https://youtu.be/x26a-ztpQs8" },
    ],
  },
  {
    title: "Mysteries of Modern Physics",
    by: "Sean Carroll",
    links: [{ label: "Watch", href: "https://youtu.be/rBpR0LBsUfM" }],
  },
];

const performances: Item[] = [
  {
    title: "Red Bull Symphonic",
    by: "Asake",
    note: "The best music performance there is.",
    links: [{ label: "Watch", href: "https://youtu.be/lIp-OwMozKI" }],
  },
];

function Entry({ item }: { item: Item }) {
  const { title, by, note, links = [] } = item;
  return (
    <li className="py-3">
      <p className="font-medium leading-snug">{title}</p>
      <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted-foreground">
        <span>{by}</span>
        {links.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}, ${label} (YouTube)`}
            className="text-[hsl(var(--brand))] underline-offset-4 hover:underline"
          >
            {label}
          </a>
        ))}
      </p>
      {note && <p className="mt-1">{note}</p>}
    </li>
  );
}

function List({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <h3 className="text-sm text-muted-foreground">{title}</h3>
      <ul className="mt-2 divide-y border-y">
        {items.map((item) => (
          <Entry key={item.title} item={item} />
        ))}
      </ul>
    </div>
  );
}

/** Books, lectures and music I really like. Only favourites belong here. */
export default function Favourites() {
  return (
    <Row label={<h2 className="font-semibold">Books and lectures</h2>}>
      <div className="space-y-8">
        <p>Not everything I&apos;ve read or watched, just the ones I really like.</p>
        <List title="Books" items={books} />
        <List title="Lectures" items={lectures} />
        <List title="And one performance" items={performances} />
      </div>
    </Row>
  );
}
