# CampusConnect

CampusConnect is a college event and club management platform built with Next.js, TypeScript, TailwindCSS, localStorage persistence, QR tickets, analytics, waitlists, certificates, calendar view, and club profile pages.

## Demo Accounts

All demo accounts use password:

```txt
123456
```

```txt
Student: student@campus.com
Organizer: organizer@campus.com
Admin: admin@campus.com
```

## Run Locally

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Main Features

- Role-based login for students, organizers, and admins
- Students can browse approved events and register
- Capacity-based registration system
- Automatic first-come-first-served waitlist when an event is full
- Auto-promotion from waitlist when a confirmed user cancels
- QR ticket generation for confirmed registrations
- Organizer dashboard for event creation and participant management
- Attendance marking by organizers
- Dynamic certificate page for attended participants
- Print/download certificate using browser print to PDF
- Admin event approval/rejection workflow
- Admin analytics dashboard with charts
- CSV export of participants
- Calendar view for date-wise event discovery
- Club listing and dynamic club profile pages
- localStorage persistence so data remains after refresh

## Important Pages

```txt
/                  Landing page
/auth              Login/signup
/events            Browse events
/events/[id]       Event details and registration
/my-tickets        Student tickets, waitlist status, certificates
/organizer         Organizer dashboard
/admin             Admin approval and analytics
/calendar          Calendar-based event discovery
/clubs             Club listing
/clubs/[id]        Club profile page
/certificate/[id]  Certificate page for attended users
```

## Tech Stack

```txt
Next.js
TypeScript
React
TailwindCSS
Recharts
qrcode.react
localStorage
```

## Resume Bullets

CampusConnect – College Event & Club Management Platform | GitHub | Demo  
Next.js, TypeScript, TailwindCSS, Recharts, QR Code, LocalStorage

- Built a role-based college event management platform enabling students, club organizers, and admins to manage event discovery, registration, approvals, and attendance workflows.
- Implemented capacity-based registration with automatic waitlisting and first-come-first-served waitlist promotion when registered users cancel.
- Developed QR ticket generation, organizer attendance marking, CSV participant export, and dynamic certificate generation for verified attendees.
- Added admin analytics, calendar-based event discovery, search/filter functionality, and club profile pages displaying organizer details and upcoming events.

## Suggested Next Upgrade

For a more production-like version, replace localStorage with MongoDB/PostgreSQL and add JWT/NextAuth authentication.
