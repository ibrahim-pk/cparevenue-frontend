import type { ReactNode } from "react";
import Shell from "@/components/Shell";
export const metadata = { title: "Advertiser", robots: { index: false } };
export default function L({ children }: { children: ReactNode }) {
  return <Shell role="advertiser" nav={[["/advertiser", "Overview"], ["/advertiser/offers", "My offers"], ["/advertiser/reports", "Reports"], ["/advertiser/conversions", "Conversions"], ["/advertiser/profile", "Profile"]]}>{children}</Shell>;
}
