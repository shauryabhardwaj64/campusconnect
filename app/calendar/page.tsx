"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useApp } from "@/lib/store";

function toDateKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function CalendarPage() {
  const { events } = useApp();
  const approvedEvents = events.filter(e => e.status === "approved");
  const firstEventDate = approvedEvents[0]?.date ? new Date(approvedEvents[0].date) : new Date();
  const [monthDate, setMonthDate] = useState(new Date(firstEventDate.getFullYear(), firstEventDate.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(toDateKey(firstEventDate));

  const days = useMemo(() => {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const blanks = Array.from({ length: firstDay }, () => null);
    const monthDays = Array.from({ length: totalDays }, (_, i) => new Date(year, month, i + 1));
    return [...blanks, ...monthDays];
  }, [monthDate]);

  const eventsByDate = approvedEvents.reduce<Record<string, typeof approvedEvents>>((acc, event) => {
    acc[event.date] = acc[event.date] || [];
    acc[event.date].push(event);
    return acc;
  }, {});

  const selectedEvents = eventsByDate[selectedDate] || [];

  function moveMonth(delta: number) {
    setMonthDate(prev => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-5xl font-black">Event Calendar</h1>
          <p className="mt-3 text-lg text-slate-600">Discover upcoming events date-wise.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => moveMonth(-1)} className="btn-secondary py-2"><ChevronLeft /></button>
          <p className="min-w-[220px] text-center text-xl font-black">{monthDate.toLocaleString("default", { month: "long", year: "numeric" })}</p>
          <button onClick={() => moveMonth(1)} className="btn-secondary py-2"><ChevronRight /></button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="card p-5">
          <div className="grid grid-cols-7 gap-2 text-center text-sm font-bold text-slate-500">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => <div key={day}>{day}</div>)}
          </div>
          <div className="mt-3 grid grid-cols-7 gap-2">
            {days.map((day, idx) => {
              if (!day) return <div key={`blank-${idx}`} className="min-h-[90px] rounded-2xl bg-slate-50" />;
              const key = toDateKey(day);
              const count = eventsByDate[key]?.length || 0;
              return (
                <button key={key} onClick={() => setSelectedDate(key)} className={`min-h-[90px] rounded-2xl border p-3 text-left transition hover:bg-slate-50 ${selectedDate === key ? "border-slate-900 bg-slate-100" : "border-slate-200 bg-white"}`}>
                  <p className="font-black">{day.getDate()}</p>
                  {count > 0 && <p className="mt-2 rounded-full bg-slate-900 px-2 py-1 text-xs font-semibold text-white">{count} event{count > 1 ? "s" : ""}</p>}
                </button>
              );
            })}
          </div>
        </div>

        <aside className="card p-6">
          <h2 className="text-2xl font-black">{selectedDate}</h2>
          <div className="mt-5 space-y-4">
            {selectedEvents.length === 0 && <p className="text-slate-500">No approved events on this date.</p>}
            {selectedEvents.map(event => (
              <Link key={event.id} href={`/events/${event.id}`} className="block rounded-2xl border border-slate-200 p-4 hover:bg-slate-50">
                <p className="font-black">{event.title}</p>
                <p className="mt-1 text-sm text-slate-600">{event.time} • {event.venue}</p>
                <p className="mt-1 text-sm text-slate-500">{event.clubName}</p>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
