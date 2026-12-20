import type { Metadata } from "next";
import Public from "@/components/home/Public";

export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() {
  return (
    <Public>
      <article className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="mt-4 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          Placeholder text. Replace this page with Privacy Policy written or reviewed by a lawyer before you accept real applications.
        </p>
      </article>
    </Public>
  );
}
