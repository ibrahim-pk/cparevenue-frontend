"use client";
import { useEffect, type ReactNode } from "react";
import { useStore } from "@/lib/store";
import { Toasts } from "./ui";

export default function Providers({ children }: { children: ReactNode }) {
  const load = useStore((s) => s.load);
  useEffect(() => { load(); }, [load]);
  return <>{children}<Toasts /></>;
}
