import type { Metadata } from "next";
import ForgotForm from "@/components/ForgotForm";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Forgot password" };
export default async function Page() { return <ForgotForm name={(await getSite()).siteName} />; }
