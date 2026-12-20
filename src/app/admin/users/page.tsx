"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use";
import { toast } from "@/lib/store";
import { day } from "@/lib/format";
import { Table, Badge, Pager, Input, Select, Modal, Textarea, PageHead, Loading, ErrorBox } from "@/components/ui";

function Users() {
  const sp = useSearchParams();
  const [status, setStatus] = useState(sp.get("status") ?? "");
  const [role, setRole] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<any>(null);
  const { data, error, loading, reload } = useApi(`/admin/users?page=${page}&status=${status}&role=${role}&q=${encodeURIComponent(q)}`);

  const set = async (u: any, s: string, note?: string) => {
    try { await api(`/admin/users/${u._id}`, "PATCH", { status: s, ...(note !== undefined ? { adminNote: note } : {}) }); toast("Saved"); setOpen(null); reload(); } catch (e: any) { toast(e.message, true); }
  };
  const saveNote = async (u: any, note: string) => {
    try { await api(`/admin/users/${u._id}`, "PATCH", { adminNote: note }); toast("Note saved"); reload(); } catch (e: any) { toast(e.message, true); }
  };
  const tempPassword = async (u: any) => {
    const pw = prompt(`Set a temporary password for ${u.name} (at least 8 characters). They are signed out everywhere. Tell them in person or by phone, not by public chat.`);
    if (!pw) return;
    try { await api(`/admin/users/${u._id}/password`, "POST", { password: pw }); toast("Password set"); } catch (e: any) { toast(e.message, true); }
  };
  return (
    <>
      <PageHead title="Applications & users" />
      <div className="mb-4 flex flex-wrap gap-3">
        <Input className="max-w-xs" placeholder="Search name, email, company" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} aria-label="Search" />
        <Select className="max-w-[10rem]" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">
          <option value="">Any status</option><option value="pending">Pending</option><option value="active">Active</option><option value="rejected">Rejected</option><option value="suspended">Suspended</option>
        </Select>
        <Select className="max-w-[10rem]" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} aria-label="Role">
          <option value="">Any role</option><option value="publisher">Publishers</option><option value="advertiser">Advertisers</option><option value="admin">Admins</option>
        </Select>
      </div>
      {error && <ErrorBox text={error} />}
      {loading && !data ? <Loading /> : data && (
        <>
          <Table rows={data.items} empty="No accounts match." cols={[
            { head: "Name", cell: (r: any) => <button className="text-left font-semibold text-brand-700 hover:underline" onClick={() => setOpen(r)}>{r.name}</button> },
            { head: "Email", cell: (r: any) => r.email },
            { head: "Role", cell: (r: any) => <span className="capitalize">{r.role}</span> },
            { head: "Company", cell: (r: any) => r.company },
            { head: "Applied", cell: (r: any) => day(r.createdAt) },
            { head: "Status", cell: (r: any) => <Badge>{r.status}</Badge> },
            { head: "", cell: (r: any) => r.role !== "admin" && r.status === "pending" && (
              <div className="flex gap-1">
                <button className="btn-primary btn-sm" onClick={() => set(r, "active")}>Approve</button>
                <button className="btn-ghost btn-sm" onClick={() => set(r, "rejected")}>Reject</button>
              </div>) },
          ]} />
          <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />
        </>
      )}
      {open && (
        <Modal title={open.name} onClose={() => setOpen(null)}>
          <dl className="grid grid-cols-3 gap-x-3 gap-y-2 text-sm">
            {([["Email", open.email], ["Role", open.role], ["Entity", open.entityType], ["Company", open.company], ["Website", open.website], ["Country", open.country], ["Phone", open.phone], ["Telegram", open.telegram], ["Skype", open.skype], ["WhatsApp", open.whatsapp], ["Experience", open.experience], ["Traffic", open.trafficSources], ["About", open.about], ["Last login", open.lastLoginAt ? day(open.lastLoginAt) : "never"]] as [string, string][]).filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="contents"><dt className="font-medium text-slate-500">{k}</dt><dd className="col-span-2 break-words text-slate-800">{v}</dd></div>
            ))}
          </dl>
          {open.role !== "admin" && (
            <form className="mt-5 space-y-3" onSubmit={(e) => { e.preventDefault(); saveNote(open, String(new FormData(e.currentTarget).get("note"))); }}>
              <Textarea name="note" rows={2} defaultValue={open.adminNote} placeholder="Private note (only admins see it)" maxLength={1000} />
              <div className="flex flex-wrap gap-2">
                <button className="btn-ghost btn-sm">Save note</button>
                <button type="button" className="btn-ghost btn-sm" onClick={() => tempPassword(open)}>Set temporary password</button>
                {open.status !== "active" && <button type="button" className="btn-primary btn-sm" onClick={() => set(open, "active")}>Approve / reactivate</button>}
                {open.status === "active" && <button type="button" className="btn-danger btn-sm" onClick={() => confirm(`Suspend ${open.name}? They are signed out at once.`) && set(open, "suspended")}>Suspend</button>}
                {open.status === "pending" && <button type="button" className="btn-ghost btn-sm" onClick={() => set(open, "rejected")}>Reject</button>}
              </div>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
export default function Page() { return <Suspense fallback={<Loading />}><Users /></Suspense>; }
