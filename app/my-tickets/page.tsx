"use client";

import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import RequireRole from "@/components/RequireRole";
import { useApp } from "@/lib/store";

export default function MyTicketsPage() {
  const { currentUser, registrations, events, cancelRegistration } = useApp();

  const myRegs = registrations.filter(r => r.userId === currentUser?.id && r.status !== "cancelled");

  return (
    <RequireRole roles={["student"]}>
      <section className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="text-5xl font-black">My Tickets</h1>
        <p className="mt-3 text-lg text-slate-600">Your confirmed tickets, waitlist entries, QR codes, and certificates.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {myRegs.length === 0 && <div className="card p-8">No tickets yet. Register for an event first.</div>}
          {myRegs.map(reg => {
            const event = events.find(e => e.id === reg.eventId);
            if (!event) return null;
            const waitlistedForEvent = registrations
              .filter(r => r.eventId === event.id && r.status === "waitlisted")
              .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
            const position = reg.status === "waitlisted" ? waitlistedForEvent.findIndex(r => r.id === reg.id) + 1 : 0;
            return (
              <div key={reg.id} className="card p-6">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  {reg.status === "waitlisted" ? (
                    <div className="flex h-[154px] w-[154px] items-center justify-center rounded-2xl bg-yellow-50 p-3 text-center font-black text-yellow-700 shadow-sm">
                      Waitlist<br />#{position}
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-white p-3 shadow-sm">
                      <QRCodeSVG value={reg.qrCode} size={130} />
                    </div>
                  )}
                  <div className="flex-1">
                    <span className={`badge ${reg.status === "attended" ? "bg-purple-100 text-purple-700" : reg.status === "waitlisted" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>{reg.status}</span>
                    <h2 className="mt-3 text-2xl font-black">{event.title}</h2>
                    <p className="mt-2 text-slate-600">{event.date} at {event.time}</p>
                    <p className="text-slate-600">{event.venue}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {reg.status === "attended" && <Link href={`/certificate/${reg.id}`} className="btn-primary py-2">View Certificate</Link>}
                      <button onClick={() => cancelRegistration(reg.id)} className="btn-secondary py-2">Cancel</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </RequireRole>
  );
}
