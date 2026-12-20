import Link from "next/link";
import { Icon } from "./home/icons";

/** Star mark plus the site name; one word of the name is picked out in blue. */
export default function Brand({ name, light = false }: { name: string; light?: boolean }) {
  const words = name.split(" ");
  const pick = words.length > 2 ? 1 : words.length - 1; // middle word of three, else the last
  return (
    <Link href="/" className={`flex items-center gap-2 text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
      <Icon name="star" solid className={`h-6 w-6 ${light ? "text-sky-400" : "text-brand-600"}`} />
      <span>
        {words.map((w, i) => (
          <span key={i} className={i === pick && words.length > 1 ? (light ? "text-sky-400" : "text-brand-600") : undefined}>{i ? " " : ""}{w}</span>
        ))}
      </span>
    </Link>
  );
}
