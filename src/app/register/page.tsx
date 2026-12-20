import type { Metadata } from "next";
import Public from "@/components/home/Public";
import ApplyForm from "@/components/ApplyForm";

export const metadata: Metadata = { title: "Publisher Application" };
export default function Page() {
  return (
    <Public>
      <div className="bg-slate-100 px-4 py-12">
        <ApplyForm role="publisher" title="Publisher Application" subtitle="Join our network and monetize your traffic" />
      </div>
    </Public>
  );
}
