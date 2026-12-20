"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use";
import { toast } from "@/lib/store";
import { day } from "@/lib/format";
import { Pager, PageHead, Loading, ErrorBox } from "@/components/ui";

export default function Page() {
  const [page, setPage] = useState(1);
  const { data, error, loading, reload } = useApi(`/admin/messages?page=${page}`);
  const read = async (id: string) => { try { await api(`/admin/messages/${id}/read`, "POST"); reload(); } catch (e: any) { toast(e.message, true); } };
  return (
    <>
      <PageHead title="Messages" />
      {error && <ErrorBox text={error} />}
      {loading && !data ? <Loading /> : data && (
        <div className="space-y-3">
          {!data.items.length && <div className="card text-center text-sm text-slate-500">No messages yet.</div>}
          {data.items.map((m: any) => (
            <div key={m._id} className={`card ${m.read ? "opacity-70" : ""}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div><b>{m.name}</b> · <a className="text-brand-600 underline" href={`mailto:${m.email}`}>{m.email}</a> · <span className="text-slate-500">{day(m.createdAt)}</span></div>
                {!m.read && <button className="btn-ghost btn-sm" onClick={() => read(m._id)}>Mark read</button>}
              </div>
              {m.subject && <div className="mt-1 font-semibold">{m.subject}</div>}
              <p className="mt-1 whitespace-pre-line text-sm text-slate-700">{m.message}</p>
            </div>
          ))}
          <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />
        </div>
      )}
    </>
  );
}
