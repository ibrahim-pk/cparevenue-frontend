import type { ReactNode } from "react";
import Shell from "@/components/Shell";
export const metadata = { title: "Publisher", robots: { index: false } };
export default function L({ children }: { children: ReactNode }) {
  return <Shell role="publisher" nav={[["/publisher", "Overview"], ["/publisher/offers", "Offers"], ["/publisher/reports", "Reports"], ["/publisher/conversions", "Conversions"], ["/publisher/payouts", "Payouts"], ["/publisher/profile", "Profile"]]}>{children}</Shell>;
}
