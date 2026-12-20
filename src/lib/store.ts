"use client";
import { create } from "zustand";
import { api } from "./api";

export type Me = { id: string; name: string; email: string; role: "admin" | "publisher" | "advertiser"; status: string; company?: string; website?: string; country?: string; phone?: string; telegram?: string; skype?: string; whatsapp?: string; payoutMethod?: string; payoutAccount?: string };

type S = { me: Me | null; ready: boolean; load: () => Promise<void>; set: (m: Me | null) => void; logout: () => Promise<void>; toasts: { id: number; text: string; bad?: boolean }[] };
let n = 0;
export const useStore = create<S>((set) => ({
  me: null, ready: false, toasts: [],
  set: (me) => set({ me, ready: true }),
  load: async () => {
    try { set({ me: await api<Me>("/auth/me"), ready: true }); } catch { set({ me: null, ready: true }); }
  },
  logout: async () => { try { await api("/auth/logout", "POST"); } finally { set({ me: null }); location.href = "/login"; } },
}));

export function toast(text: string, bad = false) {
  const id = ++n;
  useStore.setState((s) => ({ toasts: [...s.toasts, { id, text, bad }] }));
  setTimeout(() => useStore.setState((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 4000);
}
