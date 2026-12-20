import type { Metadata } from "next";
import Public from "@/components/home/Public";
import ApplyForm from "@/components/ApplyForm";

export const metadata: Metadata = { title: "Advertiser Application" };
export default function Page() {
  return (
    <Public>
      <div className="bg-slate-100 px-4 py-12">
        <ApplyForm role="advertiser" title="Advertiser Application" subtitle="Promote your offers on our premium network" />
      </div>
    </Public>
  );
}
