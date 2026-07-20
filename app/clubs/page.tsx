"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";

export default function ClubsPage() {
  const { clubs, events } = useApp();
  return (
    <section className="mx-auto max-w-7xl px-5 py-10">
      <h1 className="text-5xl font-black">Campus Clubs</h1>
      <p className="mt-3 text-lg text-slate-600">Explore clubs, organizer details, and their upcoming events.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {clubs.map(club => {
          const clubEvents = events.filter(e => e.clubId === club.id && e.status === "approved");
          return (
            <Link key={club.id} href={`/clubs/${club.id}`} className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-xl">
              <div className="h-32 bg-gradient-to-br from-slate-900 to-slate-500 p-5 text-white">
                <span className="badge bg-white/20 text-white">{club.category}</span>
                <h2 className="mt-4 text-2xl font-black">{club.name}</h2>
              </div>
              <div className="p-5">
                <p className="line-clamp-3 text-slate-600">{club.description}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <MiniStat title="Events" value={clubEvents.length} />
                  <MiniStat title="Members" value={club.members.length} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function MiniStat({ title, value }: { title: string; value: number }) {
  return <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xs font-semibold text-slate-500">{title}</p><p className="mt-1 text-2xl font-black">{value}</p></div>;
}
