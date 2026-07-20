"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { Role } from "@/lib/types";

export default function AuthPage() {
  const router = useRouter();
  const { login, signup } = useApp();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ name: "", email: "student@campus.com", password: "123456", role: "student" as Role, clubName: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = mode === "login" ? login(form.email, form.password) : signup(form);
    setMessage(res.message);
    if (res.ok) router.push("/events");
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-2">
      <div className="card p-8">
        <h1 className="text-4xl font-black">{mode === "login" ? "Login" : "Create account"}</h1>
        <p className="mt-3 text-slate-600">Use demo accounts or create your own account to test role-based features.</p>

        <form onSubmit={submit} className="mt-8 space-y-5">
          {mode === "signup" && (
            <div>
              <label className="label">Full name</label>
              <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
          )}
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          {mode === "signup" && (
            <>
              <div>
                <label className="label">Role</label>
                <select className="input" value={form.role} onChange={e => setForm({ ...form, role: e.target.value as Role })}>
                  <option value="student">Student</option>
                  <option value="organizer">Organizer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {form.role === "organizer" && (
                <div>
                  <label className="label">Club name</label>
                  <input className="input" value={form.clubName} onChange={e => setForm({ ...form, clubName: e.target.value })} required />
                </div>
              )}
            </>
          )}
          {message && <p className="rounded-2xl bg-slate-100 p-3 text-sm font-semibold text-slate-700">{message}</p>}
          <button className="btn-primary w-full">{mode === "login" ? "Login" : "Sign up"}</button>
        </form>

        <button className="mt-5 font-semibold text-slate-600 underline" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
          {mode === "login" ? "Need an account? Sign up" : "Already have an account? Login"}
        </button>
      </div>

      <div className="card p-8">
        <h2 className="text-3xl font-black">Demo accounts</h2>
        <p className="mt-3 text-slate-600">Copy any account and login with password <b>123456</b>.</p>
        <div className="mt-8 space-y-4">
          {[
            ["Student", "student@campus.com", "Browse/register for events and view QR tickets"],
            ["Organizer", "organizer@campus.com", "Create events, view participants, mark attendance"],
            ["Admin", "admin@campus.com", "Approve/reject events and view analytics"]
          ].map(([role, email, desc]) => (
            <button key={email} onClick={() => setForm({ ...form, email, password: "123456" })} className="w-full rounded-2xl border border-slate-200 p-5 text-left hover:bg-slate-50">
              <p className="font-black">{role}</p>
              <p className="mt-1 text-slate-700">{email}</p>
              <p className="mt-2 text-sm text-slate-500">{desc}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
