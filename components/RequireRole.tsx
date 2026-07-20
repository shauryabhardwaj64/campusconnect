"use client";

import Link from "next/link";
import { Role } from "@/lib/types";
import { useApp } from "@/lib/store";

export default function RequireRole({ roles, children }: { roles: Role[]; children: React.ReactNode }) {
  const { currentUser, ready } = useApp();
  if (!ready) return <div className="mx-auto max-w-7xl p-5">Loading...</div>;

  if (!currentUser) {
    return (
      <section className="mx-auto max-w-xl px-5 py-20 text-center">
        <div className="card p-8">
          <h1 className="text-3xl font-black">Login required</h1>
          <p className="mt-3 text-slate-600">Please login to access this page.</p>
          <Link href="/auth" className="btn-primary mt-6 inline-block">Go to Login</Link>
        </div>
      </section>
    );
  }

  if (!roles.includes(currentUser.role)) {
    return (
      <section className="mx-auto max-w-xl px-5 py-20 text-center">
        <div className="card p-8">
          <h1 className="text-3xl font-black">Access denied</h1>
          <p className="mt-3 text-slate-600">This page is only available for {roles.join(" or ")} users.</p>
        </div>
      </section>
    );
  }

  return <>{children}</>;
}
