"use client";

import { useMemo, useState } from "react";
import EventCard from "@/components/EventCard";
import { useApp } from "@/lib/store";

export default function EventsPage() {
  const { events } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => ["All", ...Array.from(new Set(events.map(e => e.category)))], [events]);
  const filtered = events
    .filter(e => e.status === "approved")
    .filter(e => category === "All" || e.category === category)
    .filter(e => [e.title, e.description, e.clubName, e.venue].join(" ").toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <h1 className="text-5xl font-black">Browse Events</h1>
          <p className="mt-3 text-lg text-slate-600">Find upcoming campus events and register instantly.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input className="input min-w-[260px]" placeholder="Search events..." value={query} onChange={e => setQuery(e.target.value)} />
          <select className="input" value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-10 text-center"><h2 className="text-2xl font-black">No events found</h2></div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(event => <EventCard key={event.id} event={event} />)}
        </div>
      )}
    </section>
  );
}
