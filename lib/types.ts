export type Role = "student" | "organizer" | "admin";
export type EventStatus = "pending" | "approved" | "rejected";
export type RegistrationStatus = "registered" | "waitlisted" | "attended" | "cancelled";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  clubName?: string;
  clubId?: string;
};

export type Club = {
  id: string;
  name: string;
  description: string;
  category: string;
  logoUrl?: string;
  organizerIds: string[];
  members: string[];
  createdAt: string;
};

export type CampusEvent = {
  id: string;
  title: string;
  description: string;
  clubName: string;
  clubId?: string;
  organizerId: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  capacity: number;
  posterUrl?: string;
  status: EventStatus;
  createdAt: string;
};

export type Registration = {
  id: string;
  eventId: string;
  userId: string;
  qrCode: string;
  status: RegistrationStatus;
  createdAt: string;
};
