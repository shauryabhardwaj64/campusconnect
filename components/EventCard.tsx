"use client";

import Link from "next/link";
import { Calendar, MapPin, Users } from "lucide-react";
import { CampusEvent } from "@/lib/types";
import { useApp } from "@/lib/store";

export default function EventCard({ event }: { event: CampusEvent }) {
  const { registrations } = useApp();
  const confirmed = registrations.filter(r => r.eventId === event.id && (r.status === "registered" || r.status === "attended")).length;
  const waitlisted = registrations.filter(r => r.eventId === event.id && r.status === "waitlisted").length;
  const statusClass = event.status === "approved" ? "bg-green-100 text-green-700" : event.status === "pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700";

  return (
    <Link href={`/events/${event.id}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-xl">
      <div className="h-36 bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500 p-5 text-white">
        <span className="badge bg-white/20 text-white">{event.category}</span>
        <h3 className="mt-5 line-clamp-2 text-2xl font-black">{event.title}</h3>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="font-semibold text-slate-600">{event.clubName}</p>
          <span className={`badge ${statusClass}`}>{event.status}</span>
        </div>
        <p className="line-clamp-2 min-h-[48px] text-slate-600">{event.description}</p>
        <div className="mt-5 space-y-2 text-sm text-slate-600">
          <p className="flex items-center gap-2"><Calendar size={16} /> {event.date} at {event.time}</p>
          <p className="flex items-center gap-2"><MapPin size={16} /> {event.venue}</p>
          <p className="flex items-center gap-2"><Users size={16} /> {confirmed}/{event.capacity} confirmed{waitlisted > 0 ? ` • ${waitlisted} waitlisted` : ""}</p>
        </div>
      </div>
    </Link>
  );
}
