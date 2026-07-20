import Link from "next/link";
import { Award, BarChart3, CalendarDays, CalendarPlus, QrCode, ShieldCheck, Users, Workflow } from "lucide-react";

export default function HomePage() {
  const features = [
    { icon: CalendarPlus, title: "Event Creation", desc: "Organizers create events with venue, date, capacity, category, and description." },
    { icon: ShieldCheck, title: "Admin Approval", desc: "Admins approve or reject events before students see them publicly." },
    { icon: Users, title: "Capacity + Waitlist", desc: "Full events automatically place students in a first-come-first-served waitlist." },
    { icon: QrCode, title: "QR Tickets", desc: "Confirmed students receive QR-based tickets after registering for approved events." },
    { icon: Award, title: "Certificates", desc: "Attended students can open and print/download dynamic participation certificates." },
    { icon: CalendarDays, title: "Calendar View", desc: "Students can discover upcoming events by date using a month-wise calendar." },
    { icon: BarChart3, title: "Analytics", desc: "Track total events, registrations, attendance, waitlists, categories, and capacity usage." },
    { icon: Workflow, title: "Attendance Flow", desc: "Organizers can mark attendance and export participant data as CSV." }
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="badge bg-slate-200 text-slate-800">College event and club management platform</span>
          <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight md:text-7xl">
            Manage campus events with one clean platform.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-600">
            CampusConnect helps students discover events, register with QR tickets, join waitlists, explore club profiles, and helps organizers manage approvals, attendance, certificates, and analytics.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/events" className="btn-primary">Browse Events</Link>
            <Link href="/clubs" className="btn-secondary">Explore Clubs</Link>
            <Link href="/auth" className="btn-secondary">Try Demo Login</Link>
          </div>
        </div>

        <div className="card p-8">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-black">Event Dashboard</h2>
              <span className="badge bg-green-100 text-green-700">Live</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["QR Tickets", "Waitlist", "Certificates", "Calendar"].map((event, index) => (
                <div key={event} className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-bold">{event}</p>
                  <p className="mt-2 text-sm text-slate-500">{40 + index * 18} records</p>
                  <div className="mt-4 h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-slate-900" style={{ width: `${45 + index * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div key={feature.title} className="card p-6">
            <feature.icon size={30} />
            <h3 className="mt-5 text-xl font-black">{feature.title}</h3>
            <p className="mt-3 leading-7 text-slate-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
