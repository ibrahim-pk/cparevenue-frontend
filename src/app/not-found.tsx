import Link from "next/link";
export default function NotFound() {
  return <div className="grid min-h-screen place-items-center text-center"><div><h1 className="text-5xl font-extrabold text-slate-900">404</h1><p className="mt-2 text-slate-500">This page does not exist.</p><Link href="/" className="btn-primary mt-5">Go home</Link></div></div>;
}
