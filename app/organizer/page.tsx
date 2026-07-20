"use client";

import { useState } from "react";
import Link from "next/link";
import RequireRole from "@/components/RequireRole";
import { useApp } from "@/lib/store";
import { CampusEvent } from "@/lib/types";

export default function OrganizerPage() {
  const { currentUser, events, registrations, users, createEvent, markAttendance, exportCSV } = useApp();
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ title: "", description: "", category: "Technical", date: "", time: "", venue: "", capacity: 50, posterUrl: "" });
  const myEvents = events.filter(e => e.organizerId === currentUser?.id);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = createEvent(form);
    setMessage(res.message);
    if (res.ok) setForm({ title: "", description: "", category: "Technical", date: "", time: "", venue: "", capacity: 50, posterUrl: "" });
  }

  function downloadCSV(event: CampusEvent) {
    const csv = exportCSV(event.id);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.title.replaceAll(" ", "-")}-participants.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <RequireRole roles={["organizer"]}>
      <section className="mx-auto max-w-7xl px-5 py-10">
        <h1 className="text-5xl font-black">Organizer Dashboard</h1>
        <p className="mt-3 text-lg text-slate-600">Create events, manage registrations/waitlists, mark attendance, and export participants.</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[420px_1fr]">
          <div className="card p-6">
            <h2 className="text-2xl font-black">Create Event</h2>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div><label className="label">Title</label><input className="input" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
              <div><label className="label">Description</label><textarea className="input min-h-[120px]" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label">Category</label><input className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} /></div>
                <div><label className="label">Capacity</label><input className="input" type="number" min="1" value={form.capacity} onChange={e => setForm({ ...form, capacity: Number(e.target.value) })} /></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label">Date</label><input className="input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required /></div>
                <div><label className="label">Time</label><input className="input" type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} required /></div>
              </div>
              <div><label className="label">Venue</label><input className="input" value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} required /></div>
              {message && <p className="rounded-2xl bg-slate-100 p-3 text-sm font-semibold text-slate-700">{message}</p>}
              <button className="btn-primary w-full">Submit for Approval</button>
            </form>
          </div>

          <div className="space-y-6">
            {myEvents.length === 0 && <div className="card p-8">No events created yet.</div>}
            {myEvents.map(event => {
              const regs = registrations.filter(r => r.eventId === event.id && r.status !== "cancelled");
              const confirmed = regs.filter(r => r.status === "registered" || r.status === "attended");
              const waitlisted = regs.filter(r => r.status === "waitlisted");
              const attended = regs.filter(r => r.status === "attended");
              return (
                <div key={event.id} className="card p-6">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <span className="badge bg-slate-100 text-slate-700">{event.status}</span>
                      <h2 className="mt-3 text-2xl font-black">{event.title}</h2>
                      <p className="mt-1 text-slate-600">{event.date} • {event.venue}</p>
                      <p className="mt-1 text-slate-600">Confirmed: {confirmed.length}/{event.capacity} • Waitlisted: {waitlisted.length} • Attended: {attended.length}</p>
                    </div>
                    <button onClick={() => downloadCSV(event)} className="btn-secondary py-2">Export CSV</button>
                  </div>

                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-slate-200 text-slate-500">
                        <tr><th className="py-3">Student</th><th>Email</th><th>Status</th><th>Action</th></tr>
                      </thead>
                      <tbody>
                        {regs.length === 0 && <tr><td className="py-4 text-slate-500" colSpan={4}>No registrations yet.</td></tr>}
                        {regs.map(reg => {
                          const user = users.find(u => u.id === reg.userId);
                          return (
                            <tr key={reg.id} className="border-b border-slate-100">
                              <td className="py-3 font-semibold">{user?.name}</td>
                              <td>{user?.email}</td>
                              <td><span className="badge bg-slate-100 text-slate-700">{reg.status}</span></td>
                              <td className="py-2">
                                {reg.status === "registered" && <button onClick={() => markAttendance(reg.id)} className="rounded-xl bg-slate-900 px-3 py-2 text-white">Mark attended</button>}
                                {reg.status === "attended" && <Link href={`/certificate/${reg.id}`} className="rounded-xl bg-purple-700 px-3 py-2 text-white">Certificate</Link>}
                                {reg.status === "waitlisted" && <span className="text-slate-500">Waiting for seat</span>}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </RequireRole>
  );
}
