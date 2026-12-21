import type { Metadata } from "next";
import Subpage from "@/components/subpage";
import Background from "@/components/background";

export const metadata: Metadata = {
  title: "About | Semeton Balogun",
  description:
    "From registered nurse and brand designer to backend engineer specialising in AI reliability.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | Semeton Balogun", description: "From registered nurse and brand designer to backend engineer specialising in AI reliability." },
  twitter: { title: "About | Semeton Balogun", description: "From registered nurse and brand designer to backend engineer specialising in AI reliability." },
};

export default function AboutPage() {
  return (
    <Subpage>
      <h1 className="mb-8 text-4xl font-semibold tracking-tight">About</h1>
      <Background />
    </Subpage>
  );
}
