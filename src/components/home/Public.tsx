import type { ReactNode } from "react";
import { getSite } from "@/lib/site";
import Nav from "./Nav";
import Footer from "./Footer";

/** Frame for every public page: top bar, content, footer. */
export default async function Public({ children }: { children: ReactNode }) {
  const site = await getSite();
  return (
    <>
      <Nav name={site.siteName} />
      <main>{children}</main>
      <Footer site={site} />
    </>
  );
}
