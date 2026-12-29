import Image from "next/image";
import BookCover from "@/components/book-cover";
import { Row } from "@/components/row";

type Book = {
  title: string;
  by: string;
  /** Marks the book with a ribbon. */
  favourite?: boolean;
  /** Open Library work ID, for the link. */
  work: string;
  /** Open Library cover ID, and the picture's size in pixels. */
  cover: { id: number; width: number; height: number };
};

const books: Book[] = [
  {
    title: "The Big Picture",
    by: "Sean Carroll",
    favourite: true,
    work: "OL17599854W",
    cover: { id: 7885928, width: 331, height: 500 },
  },
  {
    title: "Pale Blue Dot",
    by: "Carl Sagan",
    work: "OL2950948W",
    cover: { id: 14417175, width: 333, height: 500 },
  },
  {
    title: "A Brief History of Time",
    by: "Stephen Hawking",
    work: "OL1892617W",
    cover: { id: 15331206, width: 316, height: 500 },
  },
  {
    title: "Brief Answers to the Big Questions",
    by: "Stephen Hawking",
    work: "OL19552275W",
    cover: { id: 15125030, width: 312, height: 500 },
  },
  {
    title: "Surely You're Joking, Mr. Feynman!",
    by: "Richard Feynman",
    work: "OL514629W",
    cover: { id: 249301, width: 312, height: 475 },
  },
  {
    title: "The Pleasure of Finding Things Out",
    by: "Richard Feynman",
    work: "OL271751W",
    cover: { id: 463308, width: 317, height: 476 },
  },
  {
    title: "Genius: The Life and Science of Richard Feynman",
    by: "James Gleick",
    favourite: true,
    work: "OL15898W",
    cover: { id: 417398, width: 336, height: 490 },
  },
];

const lectures = [
  { title: "The Big Picture", by: "Sean Carroll", at: "Royal Institution", video: "2JsKwyRFiYY" },
  { title: "The Big Picture", by: "Sean Carroll", at: "Talks at Google", video: "x26a-ztpQs8" },
  { title: "Mysteries of Modern Physics", by: "Sean Carroll", at: "Darwin College, Cambridge", video: "rBpR0LBsUfM" },
];

const linkClass =
  "text-[hsl(var(--brand))] underline-offset-4 hover:underline";

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-sm text-muted-foreground">{title}</h3>
      {children}
    </div>
  );
}

function Music() {
  return (
    <figure>
      <iframe
        src="https://www.youtube-nocookie.com/embed/lIp-OwMozKI"
        title="Asake, Red Bull Symphonic, full performance"
        loading="lazy"
        allow="encrypted-media; fullscreen; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="aspect-video w-full rounded-md bg-muted"
      />
      <figcaption className="mt-3">
        <p className="font-medium leading-snug">Asake, Red Bull Symphonic</p>
        <p className="mt-1">The best music performance there is.</p>
      </figcaption>
    </figure>
  );
}

/** One stretch of shelf. Neighbours touch, so a row reads as a single plank. */
function Plank() {
  return (
    <div
      aria-hidden
      className="h-2.5 bg-gradient-to-b from-[#b08a62] to-[#7d5c3c] shadow-[0_8px_10px_-6px_rgb(0_0_0/0.45)] dark:from-[#7a5c3f] dark:to-[#4d3825]"
    />
  );
}

/** A bookmark ribbon over the top of the cover, for the books I like most. */
function Ribbon() {
  return (
    <span title="A favourite" className="absolute -top-1.5 right-2.5">
      <svg
        aria-hidden
        viewBox="0 0 16 30"
        className="h-[30px] w-4 fill-[#f5b82e] drop-shadow-[0_2px_2px_rgb(0_0_0/0.5)]"
      >
        <path d="M0 0h16v30l-8-7-8 7z" />
        <path
          className="fill-black"
          d="m8 6 1.5 3.1 3.4.5-2.5 2.4.6 3.4L8 13.8l-3 1.6.6-3.4-2.5-2.4 3.4-.5z"
        />
      </svg>
      <span className="sr-only">A favourite.</span>
    </span>
  );
}

function BookOnShelf({ book }: { book: Book }) {
  const { title, by, favourite, work, cover } = book;
  return (
    <li className="flex flex-col">
      <a
        href={`https://openlibrary.org/works/${work}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-1 flex-col"
      >
        <span className="flex aspect-[4/5] items-end justify-center px-3 sm:aspect-[3/4]">
          <span className="relative block w-full max-w-[128px] transition-transform duration-200 motion-safe:group-hover:-translate-y-1.5">
            <BookCover
              src={`https://covers.openlibrary.org/b/id/${cover.id}-L.jpg`}
              title={title}
              width={cover.width}
              height={cover.height}
            />
            {favourite && <Ribbon />}
          </span>
        </span>
        <Plank />
        <span className="block px-3 pt-3 text-sm leading-snug">
          <span className="block font-medium group-hover:text-[hsl(var(--brand))]">
            {title}
          </span>
          <span className="mt-1 block text-muted-foreground">{by}</span>
        </span>
      </a>
    </li>
  );
}

/** Empty places that carry the plank to the end of the last shelf. */
function EmptyPlaces({ count }: { count: number }) {
  const wide = (4 - (count % 4)) % 4;
  const narrow = count % 2;
  return Array.from({ length: wide }, (_, index) => (
    <li key={index} aria-hidden className={index < narrow ? "" : "hidden sm:block"}>
      <div className="aspect-[4/5] sm:aspect-[3/4]" />
      <Plank />
    </li>
  ));
}

function Bookshelf() {
  return (
    <>
      <ul className="grid grid-cols-2 gap-y-8 sm:grid-cols-4">
        {books.map((book) => (
          <BookOnShelf key={book.work} book={book} />
        ))}
        <EmptyPlaces count={books.length} />
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">
        Covers from{" "}
        <a
          href="https://openlibrary.org"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Open Library
        </a>
        .
      </p>
    </>
  );
}

function Lectures() {
  return (
    <ul className="grid gap-6 sm:grid-cols-3 sm:gap-4">
      {lectures.map(({ title, by, at, video }) => (
        <li key={video}>
          <a
            href={`https://youtu.be/${video}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block text-sm leading-snug"
          >
            <span className="relative block aspect-video overflow-hidden rounded-md bg-muted">
              <Image
                src={`https://i.ytimg.com/vi/${video}/hqdefault.jpg`}
                alt=""
                width={480}
                height={360}
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden
                className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-1 text-xs text-white"
              >
                ▶ Watch
              </span>
            </span>
            <span className="mt-3 block font-medium group-hover:text-[hsl(var(--brand))]">
              {title}
            </span>
            <span className="mt-1 block text-muted-foreground">
              {by}, {at}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Music, books and lectures I really like. Only favourites belong here. */
export default function Favourites() {
  return (
    <Row id="favourites" label={<h2 className="font-semibold">Music, books and lectures</h2>}>
      <div className="space-y-12">
        <p>Not everything I&apos;ve heard, read or watched, just the ones I really like.</p>
        <Group title="Music">
          <Music />
        </Group>
        <Group title="Books">
          <Bookshelf />
        </Group>
        <Group title="Lectures">
          <Lectures />
        </Group>
      </div>
    </Row>
  );
}
