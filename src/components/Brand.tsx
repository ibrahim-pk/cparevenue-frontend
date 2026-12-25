import Link from "next/link";

/** Square with the first letter, then the site name. */
export default function Brand({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 text-lg font-bold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-md text-sm font-bold ${light ? "bg-white text-brand-900" : "bg-brand-700 text-white"}`} aria-hidden>{name.slice(0, 1).toUpperCase()}</span>
      {name}
    </Link>
  );
}
