import type { Metadata } from "next";
import Public from "@/components/home/Public";
import ContactForm from "@/components/ContactForm";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };
export default async function Page() { return <Public><ContactForm email={(await getSite()).supportEmail} /></Public>; }
