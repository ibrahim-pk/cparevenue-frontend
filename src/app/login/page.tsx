import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Login" };
export default async function Page() { return <LoginForm name={(await getSite()).siteName} />; }
