"use client";

import Link from "next/link";
import { CalendarCheck, LogOut, Menu, UserCircle } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/store";

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const [open, setOpen] = useState(false);

  const links = [
    ["Events", "/events"],
    ["Calendar", "/calendar"],
    ["Clubs", "/clubs"],
    ["My Tickets", "/my-tickets"],
    ["Organizer", "/organizer"],
    ["Admin", "/admin"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
            <CalendarCheck size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight">CampusConnect</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="font-semibold text-slate-700 hover:text-ink">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {currentUser ? (
            <>
              <span className="badge bg-slate-100 text-slate-700"><UserCircle size={15} className="mr-1" />{currentUser.role}</span>
              <button onClick={logout} className="btn-secondary flex items-center gap-2 py-2"><LogOut size={17} /> Logout</button>
            </>
          ) : (
            <Link href="/auth" className="btn-primary py-2">Login</Link>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}><Menu /></button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
            {currentUser ? <button onClick={logout} className="btn-secondary">Logout</button> : <Link href="/auth" className="btn-primary text-center">Login</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
