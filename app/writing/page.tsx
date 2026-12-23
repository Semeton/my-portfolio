import type { Metadata } from "next";
import Subpage from "@/components/subpage";
import { Writing } from "@/components/writing";

const title = "Writing | Semeton Balogun";
const description =
  "Engineering essays on AI coding agents, multi-tenant architecture, security post-mortems and hosting.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/writing" },
  openGraph: { url: "/writing", title, description },
  twitter: { title, description },
};

export default function WritingPage() {
  return (
    <Subpage>
      <Writing />
    </Subpage>
  );
}
