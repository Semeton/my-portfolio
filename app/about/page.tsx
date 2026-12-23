import type { Metadata } from "next";
import Subpage from "@/components/subpage";
import Background from "@/components/background";

export const metadata: Metadata = {
  title: "Background | Semeton Balogun",
  description:
    "From registered nurse and brand designer to backend engineer working in applied AI.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "Background | Semeton Balogun", description: "From registered nurse and brand designer to backend engineer working in applied AI." },
  twitter: { title: "Background | Semeton Balogun", description: "From registered nurse and brand designer to backend engineer working in applied AI." },
};

export default function AboutPage() {
  return (
    <Subpage>
      <Background />
    </Subpage>
  );
}
