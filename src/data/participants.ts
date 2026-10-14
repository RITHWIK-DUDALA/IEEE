export type TrackType = "MedTech" | "Cybersecurity" | "FinTech";

export interface ParticipantUser {
  id: string;
  name: string;
  phone: string;
  password: string;
  role: "admin" | "participant";
  track?: TrackType; // undefined for admin (has access to all)
}

export const ADMIN_USER: ParticipantUser = {
  id: "ADMIN-01",
  name: "Hackathon Admin",
  phone: "9999999999",
  password: "admin@nexora2026",
  role: "admin",
};

// 13 Initial Real Participant Slots (Easily customizable phone numbers, passwords, and assigned tracks)
export const INITIAL_PARTICIPANTS: ParticipantUser[] = [
  // ─── MedTech Track Participants ───────────────────────
  {
    id: "P-01",
    name: "Participant 1",
    phone: "9876500001",
    password: "pass01@nexora",
    role: "participant",
    track: "MedTech",
  },
  {
    id: "P-02",
    name: "Participant 2",
    phone: "9876500002",
    password: "pass02@nexora",
    role: "participant",
    track: "MedTech",
  },
  {
    id: "P-03",
    name: "Participant 3",
    phone: "9876500003",
    password: "pass03@nexora",
    role: "participant",
    track: "MedTech",
  },
  {
    id: "P-04",
    name: "Participant 4",
    phone: "9876500004",
    password: "pass04@nexora",
    role: "participant",
    track: "MedTech",
  },
  {
    id: "P-05",
    name: "Participant 5",
    phone: "9876500005",
    password: "pass05@nexora",
    role: "participant",
    track: "MedTech",
  },

  // ─── Cybersecurity Track Participants ─────────────────
  {
    id: "P-06",
    name: "Participant 6",
    phone: "9876500006",
    password: "pass06@nexora",
    role: "participant",
    track: "Cybersecurity",
  },
  {
    id: "P-07",
    name: "Participant 7",
    phone: "9876500007",
    password: "pass07@nexora",
    role: "participant",
    track: "Cybersecurity",
  },
  {
    id: "P-08",
    name: "Participant 8",
    phone: "9876500008",
    password: "pass08@nexora",
    role: "participant",
    track: "Cybersecurity",
  },
  {
    id: "P-09",
    name: "Participant 9",
    phone: "9876500009",
    password: "pass09@nexora",
    role: "participant",
    track: "Cybersecurity",
  },

  // ─── FinTech Track Participants ───────────────────────
  {
    id: "P-10",
    name: "Participant 10",
    phone: "9876500010",
    password: "pass10@nexora",
    role: "participant",
    track: "FinTech",
  },
  {
    id: "P-11",
    name: "Participant 11",
    phone: "9876500011",
    password: "pass11@nexora",
    role: "participant",
    track: "FinTech",
  },
  {
    id: "P-12",
    name: "Participant 12",
    phone: "9876500012",
    password: "pass12@nexora",
    role: "participant",
    track: "FinTech",
  },
  {
    id: "P-13",
    name: "Participant 13",
    phone: "9876500013",
    password: "pass13@nexora",
    role: "participant",
    track: "FinTech",
  },
];
