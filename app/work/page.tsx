import type { Metadata } from "next";
import Subpage from "@/components/subpage";
import Experience from "@/components/experience";

export const metadata: Metadata = {
  title: "Work history | Semeton Balogun",
  description:
    "Full work history: eGov Foundation, Seamless Technologies, Zercom Systems, ScholarshipIQ and Bincom Dev Center.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work", title: "Work history | Semeton Balogun", description: "Full work history: eGov Foundation, Seamless Technologies, Zercom Systems, ScholarshipIQ and Bincom Dev Center." },
  twitter: { title: "Work history | Semeton Balogun", description: "Full work history: eGov Foundation, Seamless Technologies, Zercom Systems, ScholarshipIQ and Bincom Dev Center." },
};

export default function WorkPage() {
  return (
    <Subpage>
      <Experience />
    </Subpage>
  );
}
