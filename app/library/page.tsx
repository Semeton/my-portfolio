import type { Metadata } from "next";
import Subpage from "@/components/subpage";
import Library from "@/components/library";

const title = "Library | Semeton Balogun";
const description =
  "The music, books and lectures I really like, from Sean Carroll and Richard Feynman to Asake.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/library" },
  openGraph: { url: "/library", title, description },
  twitter: { title, description },
};

export default function LibraryPage() {
  return (
    <Subpage>
      <Library />
    </Subpage>
  );
}
