import type { ReactNode } from "react";
import Shell from "@/components/Shell";
export const metadata = { title: "Admin", robots: { index: false } };
export default function L({ children }: { children: ReactNode }) {
  return <Shell role="admin" nav={[["/admin", "Overview"], ["/admin/users", "Applications & users"], ["/admin/offers", "Offers"], ["/admin/conversions", "Conversions"], ["/admin/payouts", "Payouts"], ["/admin/reports", "Reports"], ["/admin/messages", "Messages"], ["/admin/settings", "Settings"]]}>{children}</Shell>;
}
