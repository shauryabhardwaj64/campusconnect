"use client";

import RequireRole from "@/components/RequireRole";
import { useApp } from "@/lib/store";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function AdminPage() {
  const { events, registrations, users, clubs, updateEventStatus, deleteEvent } = useApp();
  const totalApproved = events.filter(e => e.status === "approved").length;
  const totalPending = events.filter(e => e.status === "pending").length;
  const totalAttendance = registrations.filter(r => r.status === "attended").length;
  const totalWaitlisted = registrations.filter(r => r.status === "waitlisted").length;

  const categoryData = Object.entries(events.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + 1;
    return acc;
  }, {})).map(([category, count]) => ({ category, count }));

  const eventData = events.map(e => ({
    name: e.title.length > 14 ? e.title.slice(0, 14) + "..." : e.title,
    confirmed: registrations.filter(r => r.eventId === e.id && (r.status === "registered" || r.status === "attended")).length,
    waitlisted: registrations.filter(r => r.eventId === e.id && r.status === "waitlisted").length
  }));

  return (
    <RequireRole roles={["admin"]}>
      <section className="mx-auto max-w-7xl px-5 py-10">
        <h1 className="text-5xl font-black">Admin Panel</h1>
        <p className="mt-3 text-lg text-slate-600">Approve events, monitor clubs, attendance, registrations, and waitlists.</p>

        <div className="mt-8 grid gap-5 md:grid-cols-5">
          <Stat title="Total Users" value={users.length} />
          <Stat title="Clubs" value={clubs.length} />
          <Stat title="Approved" value={totalApproved} />
          <Stat title="Pending" value={totalPending} />
          <Stat title="Waitlisted" value={totalWaitlisted} />
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Stat title="Attendance Marked" value={totalAttendance} />
          <Stat title="Total Registrations" value={registrations.filter(r => r.status !== "cancelled").length} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-2xl font-black">Confirmed + Waitlisted by Event</h2>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={eventData}>
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="confirmed" fill="#0f172a" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="waitlisted" fill="#94a3b8" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-black">Event Categories</h2>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="count" nameKey="category" outerRadius={95} label>
                    {categoryData.map((_, index) => <Cell key={index} fill={["#0f172a", "#334155", "#64748b", "#94a3b8"][index % 4]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card mt-8 p-6">
          <h2 className="text-2xl font-black">Event Approval Queue</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr><th className="py-3">Event</th><th>Club</th><th>Date</th><th>Capacity</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {events.map(event => (
                  <tr key={event.id} className="border-b border-slate-100">
                    <td className="py-4 font-bold">{event.title}</td>
                    <td>{event.clubName}</td>
                    <td>{event.date}</td>
                    <td>{event.capacity}</td>
                    <td><span className="badge bg-slate-100 text-slate-700">{event.status}</span></td>
                    <td className="flex flex-wrap gap-2 py-3">
                      <button onClick={() => updateEventStatus(event.id, "approved")} className="rounded-xl bg-green-600 px-3 py-2 font-semibold text-white">Approve</button>
                      <button onClick={() => updateEventStatus(event.id, "rejected")} className="rounded-xl bg-yellow-600 px-3 py-2 font-semibold text-white">Reject</button>
                      <button onClick={() => deleteEvent(event.id)} className="rounded-xl bg-red-600 px-3 py-2 font-semibold text-white">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </RequireRole>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return (
    <div className="card p-5">
      <p className="text-sm font-semibold text-slate-500">{title}</p>
      <p className="mt-3 text-4xl font-black">{value}</p>
    </div>
  );
}
