import Link from "next/link";

/** Rounded square with the first letter, then the site name. */
export default function Brand({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 text-sm text-white shadow-md shadow-blue-900/40" aria-hidden>{name.slice(0, 1).toUpperCase()}</span>
      {name}
    </Link>
  );
}
