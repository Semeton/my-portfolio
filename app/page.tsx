import Letter from "@/components/letter";
import Subpage from "@/components/subpage";
import { RecentWriting } from "@/components/writing";

export default function Home() {
  return (
    <Subpage aside={<RecentWriting />}>
      <Letter />
    </Subpage>
  );
}
