"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Calendar, MapPin, Users } from "lucide-react";
import { useApp } from "@/lib/store";

export default function EventDetailPage() {
  const params = useParams<{ id: string }>();
  const { events, registrations, currentUser, registerForEvent } = useApp();
  const event = events.find(e => e.id === params.id);

  if (!event) return <section className="mx-auto max-w-4xl px-5 py-12"><div className="card p-8">Event not found.</div></section>;

  const confirmed = registrations.filter(r => r.eventId === event.id && (r.status === "registered" || r.status === "attended"));
  const waitlisted = registrations.filter(r => r.eventId === event.id && r.status === "waitlisted");
  const userReg = currentUser ? registrations.find(r => r.eventId === event.id && r.userId === currentUser.id && r.status !== "cancelled") : null;
  const seatsLeft = event.capacity - confirmed.length;
  const waitlistPosition = userReg?.status === "waitlisted" ? waitlisted.findIndex(r => r.id === userReg.id) + 1 : 0;

  function handleRegister() {
    const res = registerForEvent(event.id);
    alert(res.message);
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-slate-950 via-slate-800 to-slate-600 p-10 text-white">
          <span className="badge bg-white/20 text-white">{event.category}</span>
          <h1 className="mt-6 text-5xl font-black">{event.title}</h1>
          <p className="mt-4 text-xl text-slate-200">Hosted by {event.clubId ? <Link className="underline" href={`/clubs/${event.clubId}`}>{event.clubName}</Link> : event.clubName}</p>
        </div>
        <div className="grid gap-8 p-8 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="text-2xl font-black">About this event</h2>
            <p className="mt-4 whitespace-pre-line text-lg leading-8 text-slate-600">{event.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <MiniStat title="Confirmed" value={confirmed.length} />
              <MiniStat title="Capacity" value={event.capacity} />
              <MiniStat title="Waitlisted" value={waitlisted.length} />
            </div>
          </div>
          <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="space-y-4 text-slate-700">
              <p className="flex items-center gap-3"><Calendar /> {event.date} at {event.time}</p>
              <p className="flex items-center gap-3"><MapPin /> {event.venue}</p>
              <p className="flex items-center gap-3"><Users /> {confirmed.length}/{event.capacity} confirmed</p>
            </div>
            <div className="mt-6 rounded-2xl bg-white p-4">
              <p className="font-black">Seats left: {Math.max(0, seatsLeft)}</p>
              <p className="mt-1 text-sm text-slate-500">Waitlist: {waitlisted.length}</p>
              <div className="mt-3 h-3 rounded-full bg-slate-100">
                <div className="h-3 rounded-full bg-slate-900" style={{ width: `${Math.min(100, (confirmed.length / event.capacity) * 100)}%` }} />
              </div>
            </div>
            {!currentUser ? (
              <Link href="/auth" className="btn-primary mt-6 block text-center">Login to Register</Link>
            ) : currentUser.role !== "student" ? (
              <p className="mt-6 rounded-2xl bg-slate-200 p-4 font-semibold text-slate-700">Only students can register.</p>
            ) : userReg ? (
              <div className="mt-6 rounded-2xl bg-white p-4">
                <p className="font-black">Status: {userReg.status}</p>
                {userReg.status === "waitlisted" && <p className="mt-1 text-slate-600">Your waitlist position is #{waitlistPosition}.</p>}
                <Link href="/my-tickets" className="btn-secondary mt-4 block text-center">View Ticket</Link>
              </div>
            ) : (
              <button onClick={handleRegister} className="btn-primary mt-6 w-full">
                {seatsLeft <= 0 ? "Join Waitlist" : "Register Now"}
              </button>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

function MiniStat({ title, value }: { title: string; value: number }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm font-semibold text-slate-500">{title}</p><p className="mt-2 text-3xl font-black">{value}</p></div>;
}
