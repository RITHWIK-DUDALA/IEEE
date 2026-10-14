export type TrackKeyType = "Master" | "MedTech" | "Cybersecurity" | "FinTech";

export interface TrackLockConfig {
  id: TrackKeyType;
  name: string;
  description: string;
  statementCount: number;
  badge: string;
  defaultPasscode: string;
  iconName: string;
  themeColor: string;
}

export const DEFAULT_TRACK_LOCKS: Record<TrackKeyType, TrackLockConfig> = {
  Master: {
    id: "Master",
    name: "Master All-Access (Whole PS)",
    description: "Unlocks the complete suite of all 45 problem statements across MedTech, Cybersecurity, and FinTech.",
    statementCount: 45,
    badge: "Master Lock",
    defaultPasscode: "NEXORA45",
    iconName: "Key",
    themeColor: "#00E5FF",
  },
  MedTech: {
    id: "MedTech",
    name: "MedTech Track",
    description: "Unlocks the 15 connected medical device problem statements (MT-01 to MT-15).",
    statementCount: 15,
    badge: "MedTech Lock",
    defaultPasscode: "MEDTECH2026",
    iconName: "Activity",
    themeColor: "#00E5FF",
  },
  Cybersecurity: {
    id: "Cybersecurity",
    name: "Cybersecurity Track",
    description: "Unlocks the 15 defensive detection & response console problem statements (CS-01 to CS-15).",
    statementCount: 15,
    badge: "Cyber Lock",
    defaultPasscode: "CYBER2026",
    iconName: "ShieldCheck",
    themeColor: "#A855F7",
  },
  FinTech: {
    id: "FinTech",
    name: "FinTech Track",
    description: "Unlocks the 15 payment, lending & insurance hardware problem statements (FT-01 to FT-15).",
    statementCount: 15,
    badge: "FinTech Lock",
    defaultPasscode: "FINTECH2026",
    iconName: "Landmark",
    themeColor: "#FFB800",
  },
};
