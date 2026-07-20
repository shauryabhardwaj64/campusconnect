import { CampusEvent, Club, Registration, User } from "./types";

export const seedUsers: User[] = [
  { id: "u1", name: "Aryan Student", email: "student@campus.com", password: "123456", role: "student" },
  { id: "u2", name: "Coding Club Organizer", email: "organizer@campus.com", password: "123456", role: "organizer", clubName: "Coding Club", clubId: "club-coding" },
  { id: "u3", name: "Admin User", email: "admin@campus.com", password: "123456", role: "admin" }
];

export const seedClubs: Club[] = [
  {
    id: "club-coding",
    name: "Coding Club",
    description: "A technical club for competitive programming, web development, hackathons, and software engineering workshops.",
    category: "Technical",
    logoUrl: "",
    organizerIds: ["u2"],
    members: ["u1"],
    createdAt: new Date().toISOString()
  },
  {
    id: "club-cultural",
    name: "Cultural Society",
    description: "A student society for music, dance, poetry, comedy, open mic nights, and cultural festivals.",
    category: "Cultural",
    logoUrl: "",
    organizerIds: ["u2"],
    members: [],
    createdAt: new Date().toISOString()
  },
  {
    id: "club-robotics",
    name: "Robotics Club",
    description: "A hands-on club for robotics, electronics, Arduino projects, and automation competitions.",
    category: "Technical",
    logoUrl: "",
    organizerIds: [],
    members: [],
    createdAt: new Date().toISOString()
  }
];

export const seedEvents: CampusEvent[] = [
  {
    id: "e1",
    title: "Web Development Bootcamp",
    description: "A hands-on bootcamp covering React, APIs, authentication, deployment, and project building.",
    clubName: "Coding Club",
    clubId: "club-coding",
    organizerId: "u2",
    category: "Technical",
    date: "2026-08-12",
    time: "17:00",
    venue: "Lecture Hall 3",
    capacity: 2,
    posterUrl: "",
    status: "approved",
    createdAt: new Date().toISOString()
  },
  {
    id: "e2",
    title: "Freshers Open Mic",
    description: "A fun cultural evening for music, comedy, poetry, and performances by students.",
    clubName: "Cultural Society",
    clubId: "club-cultural",
    organizerId: "u2",
    category: "Cultural",
    date: "2026-08-18",
    time: "19:30",
    venue: "Auditorium",
    capacity: 150,
    posterUrl: "",
    status: "approved",
    createdAt: new Date().toISOString()
  },
  {
    id: "e3",
    title: "Campus Hackathon 2026",
    description: "Build a working product in 24 hours and compete with teams across campus.",
    clubName: "Coding Club",
    clubId: "club-coding",
    organizerId: "u2",
    category: "Hackathon",
    date: "2026-09-02",
    time: "10:00",
    venue: "Computer Center",
    capacity: 120,
    posterUrl: "",
    status: "pending",
    createdAt: new Date().toISOString()
  }
];

export const seedRegistrations: Registration[] = [];
