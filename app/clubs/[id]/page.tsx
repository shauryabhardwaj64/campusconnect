"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import EventCard from "@/components/EventCard";
import { useApp } from "@/lib/store";

export default function ClubDetailPage() {
  const params = useParams<{ id: string }>();
  const { clubs, users, events, registrations } = useApp();
  const club = clubs.find(c => c.id === params.id);

  if (!club) return <section className="mx-auto max-w-4xl px-5 py-12"><div className="card p-8">Club not found.</div></section>;

  const organizers = users.filter(u => club.organizerIds.includes(u.id));
  const clubEvents = events.filter(e => e.clubId === club.id);
  const approvedEvents = clubEvents.filter(e => e.status === "approved");
  const pastOrAllEvents = clubEvents;
  const totalRegistrations = clubEvents.reduce((sum, event) => sum + registrations.filter(r => r.eventId === event.id && r.status !== "cancelled").length, 0);

  return (
    <section className="mx-auto max-w-7xl px-5 py-10">
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-slate-950 via-slate-800 to-slate-600 p-10 text-white">
          <span className="badge bg-white/20 text-white">{club.category}</span>
          <h1 className="mt-6 text-5xl font-black">{club.name}</h1>
          <p className="mt-4 max-w-3xl text-xl text-slate-200">{club.description}</p>
        </div>
        <div className="grid gap-5 p-6 md:grid-cols-4">
          <Stat title="Approved Events" value={approvedEvents.length} />
          <Stat title="Total Events" value={pastOrAllEvents.length} />
          <Stat title="Members" value={club.members.length} />
          <Stat title="Registrations" value={totalRegistrations} />
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="card p-6">
          <h2 className="text-2xl font-black">Organizers</h2>
          <div className="mt-5 space-y-4">
            {organizers.length === 0 && <p className="text-slate-500">No organizer assigned yet.</p>}
            {organizers.map(user => (
              <div key={user.id} className="rounded-2xl bg-slate-50 p-4">
                <p className="font-black">{user.name}</p>
                <p className="text-sm text-slate-600">{user.email}</p>
              </div>
            ))}
          </div>
          <Link href="/events" className="btn-secondary mt-6 block text-center">Browse All Events</Link>
        </aside>

        <div>
          <h2 className="text-3xl font-black">Upcoming / Approved Events</h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {approvedEvents.length === 0 && <div className="card p-8">No approved events for this club yet.</div>}
            {approvedEvents.map(event => <EventCard key={event.id} event={event} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return <div className="rounded-2xl bg-slate-50 p-5"><p className="text-sm font-semibold text-slate-500">{title}</p><p className="mt-2 text-3xl font-black">{value}</p></div>;
}
