"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import RequireRole from "@/components/RequireRole";
import { useApp } from "@/lib/store";

export default function CertificatePage() {
  const params = useParams<{ id: string }>();
  const { registrations, events, users, currentUser } = useApp();
  const reg = registrations.find(r => r.id === params.id);
  const event = reg ? events.find(e => e.id === reg.eventId) : null;
  const user = reg ? users.find(u => u.id === reg.userId) : null;

  if (!reg || !event || !user) {
    return <section className="mx-auto max-w-4xl px-5 py-12"><div className="card p-8">Certificate not found.</div></section>;
  }

  const isOwner = currentUser?.id === user.id;
  const isOrganizer = currentUser?.id === event.organizerId;
  const isAdmin = currentUser?.role === "admin";

  if (reg.status !== "attended") {
    return <section className="mx-auto max-w-4xl px-5 py-12"><div className="card p-8">Certificate is available only after attendance is marked.</div></section>;
  }

  if (!isOwner && !isOrganizer && !isAdmin) {
    return <RequireRole roles={["student", "organizer", "admin"]}><div /></RequireRole>;
  }

  const certificateId = `CC-${event.id.toUpperCase()}-${reg.id.slice(-6).toUpperCase()}`;

  return (
    <RequireRole roles={["student", "organizer", "admin"]}>
      <section className="mx-auto max-w-5xl px-5 py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-4xl font-black">Certificate</h1>
            <p className="mt-2 text-slate-600">Use print and choose “Save as PDF” to download it.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => window.print()} className="btn-primary">Print / Download PDF</button>
            <Link href="/my-tickets" className="btn-secondary">Back</Link>
          </div>
        </div>

        <div className="bg-white p-6 shadow-smooth print:shadow-none">
          <div className="border-[10px] border-slate-900 p-10 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-slate-500">CampusConnect</p>
            <h2 className="mt-6 text-5xl font-black uppercase tracking-wide">Certificate of Participation</h2>
            <p className="mt-10 text-xl text-slate-600">This certifies that</p>
            <p className="mt-4 text-6xl font-black text-slate-950">{user.name}</p>
            <p className="mx-auto mt-8 max-w-2xl text-xl leading-9 text-slate-600">
              successfully participated in <b>{event.title}</b>, organized by <b>{event.clubName}</b> on {event.date} at {event.venue}.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <div className="border-t-2 border-slate-900 pt-3 text-left">
                <p className="text-sm text-slate-500">Certificate ID</p>
                <p className="font-black">{certificateId}</p>
              </div>
              <div className="border-t-2 border-slate-900 pt-3 text-left">
                <p className="text-sm text-slate-500">Event Date</p>
                <p className="font-black">{event.date}</p>
              </div>
              <div className="border-t-2 border-slate-900 pt-3 text-left">
                <p className="text-sm text-slate-500">Organizer</p>
                <p className="font-black">{event.clubName}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </RequireRole>
  );
}
