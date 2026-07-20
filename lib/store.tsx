"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { seedClubs, seedEvents, seedRegistrations, seedUsers } from "./seed";
import { CampusEvent, Club, EventStatus, Registration, RegistrationStatus, Role, User } from "./types";

type RegisterInput = {
  name: string;
  email: string;
  password: string;
  role: Role;
  clubName?: string;
};

type EventInput = Omit<CampusEvent, "id" | "organizerId" | "clubName" | "clubId" | "status" | "createdAt">;

type AppContextType = {
  ready: boolean;
  currentUser: User | null;
  users: User[];
  clubs: Club[];
  events: CampusEvent[];
  registrations: Registration[];
  login: (email: string, password: string) => { ok: boolean; message: string };
  logout: () => void;
  signup: (input: RegisterInput) => { ok: boolean; message: string };
  createEvent: (input: EventInput) => { ok: boolean; message: string };
  updateEventStatus: (eventId: string, status: EventStatus) => void;
  registerForEvent: (eventId: string) => { ok: boolean; message: string };
  cancelRegistration: (registrationId: string) => void;
  markAttendance: (registrationId: string) => void;
  deleteEvent: (eventId: string) => void;
  exportCSV: (eventId: string) => string;
};

const AppContext = createContext<AppContextType | null>(null);

const USERS_KEY = "campusconnect_users_v2";
const CLUBS_KEY = "campusconnect_clubs_v2";
const EVENTS_KEY = "campusconnect_events_v2";
const REGS_KEY = "campusconnect_registrations_v2";
const SESSION_KEY = "campusconnect_current_user_v2";

function uid(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || uid("club");
}

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T) {
  if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(value));
}

function isConfirmed(status: RegistrationStatus) {
  return status === "registered" || status === "attended";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [users, setUsers] = useState<User[]>(seedUsers);
  const [clubs, setClubs] = useState<Club[]>(seedClubs);
  const [events, setEvents] = useState<CampusEvent[]>(seedEvents);
  const [registrations, setRegistrations] = useState<Registration[]>(seedRegistrations);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const loadedUsers = load<User[]>(USERS_KEY, seedUsers);
    const loadedClubs = load<Club[]>(CLUBS_KEY, seedClubs);
    const loadedEvents = load<CampusEvent[]>(EVENTS_KEY, seedEvents);
    const loadedRegs = load<Registration[]>(REGS_KEY, seedRegistrations);
    const loadedSession = load<User | null>(SESSION_KEY, null);
    setUsers(loadedUsers);
    setClubs(loadedClubs);
    setEvents(loadedEvents);
    setRegistrations(loadedRegs);
    setCurrentUser(loadedSession);
    setReady(true);
  }, []);

  useEffect(() => { if (ready) save(USERS_KEY, users); }, [users, ready]);
  useEffect(() => { if (ready) save(CLUBS_KEY, clubs); }, [clubs, ready]);
  useEffect(() => { if (ready) save(EVENTS_KEY, events); }, [events, ready]);
  useEffect(() => { if (ready) save(REGS_KEY, registrations); }, [registrations, ready]);
  useEffect(() => { if (ready) save(SESSION_KEY, currentUser); }, [currentUser, ready]);

  function login(email: string, password: string) {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, message: "Invalid email or password" };
    setCurrentUser(user);
    return { ok: true, message: "Logged in successfully" };
  }

  function logout() { setCurrentUser(null); }

  function signup(input: RegisterInput) {
    if (users.some(u => u.email.toLowerCase() === input.email.toLowerCase())) {
      return { ok: false, message: "Email already exists" };
    }

    let clubId: string | undefined;
    let clubName: string | undefined;

    if (input.role === "organizer") {
      clubName = input.clubName || "My Club";
      clubId = `club-${slugify(clubName)}`;
    }

    const newUser: User = {
      id: uid("user"),
      name: input.name,
      email: input.email,
      password: input.password,
      role: input.role,
      clubName,
      clubId
    };

    setUsers(prev => [...prev, newUser]);

    if (input.role === "organizer" && clubId && clubName) {
      setClubs(prev => {
        const existing = prev.find(c => c.id === clubId);
        if (existing) return prev.map(c => c.id === clubId ? { ...c, organizerIds: Array.from(new Set([...c.organizerIds, newUser.id])) } : c);
        return [...prev, {
          id: clubId,
          name: clubName,
          description: `${clubName} manages campus events, workshops, and student activities.`,
          category: "Student Club",
          logoUrl: "",
          organizerIds: [newUser.id],
          members: [],
          createdAt: new Date().toISOString()
        }];
      });
    }

    setCurrentUser(newUser);
    return { ok: true, message: "Account created" };
  }

  function createEvent(input: EventInput) {
    if (!currentUser || currentUser.role !== "organizer") return { ok: false, message: "Only organizers can create events" };
    const newEvent: CampusEvent = {
      ...input,
      id: uid("event"),
      organizerId: currentUser.id,
      clubId: currentUser.clubId,
      clubName: currentUser.clubName || currentUser.name,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    setEvents(prev => [newEvent, ...prev]);
    return { ok: true, message: "Event submitted for admin approval" };
  }

  function updateEventStatus(eventId: string, status: EventStatus) {
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, status } : e));
  }

  function registerForEvent(eventId: string) {
    if (!currentUser || currentUser.role !== "student") return { ok: false, message: "Only students can register" };
    const event = events.find(e => e.id === eventId);
    if (!event || event.status !== "approved") return { ok: false, message: "Event is not available" };

    const existing = registrations.find(r => r.eventId === eventId && r.userId === currentUser.id && r.status !== "cancelled");
    if (existing) return { ok: false, message: existing.status === "waitlisted" ? "You are already on the waitlist" : "You are already registered" };

    const confirmedCount = registrations.filter(r => r.eventId === eventId && isConfirmed(r.status)).length;
    const status: RegistrationStatus = confirmedCount < event.capacity ? "registered" : "waitlisted";
    const reg: Registration = {
      id: uid("reg"),
      eventId,
      userId: currentUser.id,
      qrCode: status === "registered" ? `${eventId}:${currentUser.id}:${Date.now()}` : "WAITLISTED",
      status,
      createdAt: new Date().toISOString()
    };
    setRegistrations(prev => [reg, ...prev]);
    return { ok: true, message: status === "registered" ? "Registered successfully. Your QR ticket is ready." : "Event is full. You have been added to the waitlist." };
  }

  function cancelRegistration(registrationId: string) {
    setRegistrations(prev => {
      const cancelled = prev.find(r => r.id === registrationId);
      if (!cancelled) return prev;
      const next = prev.map(r => r.id === registrationId ? { ...r, status: "cancelled" as RegistrationStatus } : r);
      const event = events.find(e => e.id === cancelled.eventId);
      if (!event || !isConfirmed(cancelled.status)) return next;

      const confirmedCount = next.filter(r => r.eventId === event.id && isConfirmed(r.status)).length;
      if (confirmedCount >= event.capacity) return next;

      const firstWaitlisted = next
        .filter(r => r.eventId === event.id && r.status === "waitlisted")
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())[0];

      if (!firstWaitlisted) return next;

      return next.map(r => r.id === firstWaitlisted.id
        ? { ...r, status: "registered" as RegistrationStatus, qrCode: `${event.id}:${r.userId}:${Date.now()}` }
        : r
      );
    });
  }

  function markAttendance(registrationId: string) {
    setRegistrations(prev => prev.map(r => r.id === registrationId && r.status === "registered" ? { ...r, status: "attended" as RegistrationStatus } : r));
  }

  function deleteEvent(eventId: string) {
    setEvents(prev => prev.filter(e => e.id !== eventId));
    setRegistrations(prev => prev.filter(r => r.eventId !== eventId));
  }

  function exportCSV(eventId: string) {
    const rows = registrations
      .filter(r => r.eventId === eventId && r.status !== "cancelled")
      .map(r => {
        const user = users.find(u => u.id === r.userId);
        return [user?.name || "Unknown", user?.email || "", r.status, new Date(r.createdAt).toLocaleString()].join(",");
      });
    return ["Name,Email,Status,Registered At", ...rows].join("\n");
  }

  const value = useMemo(() => ({
    ready,
    currentUser,
    users,
    clubs,
    events,
    registrations,
    login,
    logout,
    signup,
    createEvent,
    updateEventStatus,
    registerForEvent,
    cancelRegistration,
    markAttendance,
    deleteEvent,
    exportCSV
  }), [ready, currentUser, users, clubs, events, registrations]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
