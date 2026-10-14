export type Event = {
  slug: string;
  title: string;
  date: string; // ISO
  summary: string;
  description: string;
  coverImage: string;
  gallery?: string[];
  agenda?: { time: string; item: string }[];
  registrationUrl: string;
  status: "upcoming" | "past";
  isComingSoon?: boolean;
  isRegistrationClosed?: boolean;
  organizerBadge?: string;
  venue?: string;
  time?: string;
  teamSize?: string;
  fee?: string;
  prizePool?: string;
  contacts?: { name: string; phone: string }[];
};

export function findEventBySlug(slug: string): Event | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().trim();

  // Direct match
  const direct = eventsData.find((e) => e.slug.toLowerCase() === clean);
  if (direct) return direct;

  // Signal Sabotage aliases
  if (
    clean === "signal-sabotage" ||
    clean === "signals-sabotage" ||
    clean === "signals-workshop" ||
    clean === "signal" ||
    clean === "coming-soon-1"
  ) {
    return eventsData.find((e) => e.slug === "signal-sabotage");
  }

  // IEEE Shark Tank aliases
  if (
    clean === "ieee-shark-tank" ||
    clean === "shark-tank" ||
    clean === "sharktank" ||
    clean === "circuits-masterclass" ||
    clean === "coming-soon-2"
  ) {
    return eventsData.find((e) => e.slug === "ieee-shark-tank");
  }

  return undefined;
}

export const eventsData: Event[] = [
  {
    slug: "nexora-hackathon",
    title: "Nexora Hackathon",
    date: "2026-10-14T08:30:00Z",
    summary: "Conducted by IEEE CS × IEEE CIS: An intense one-day offline hackathon focused on building full-stack prototypes with meaningful AI components.",
    description: "The Nexora Hackathon is a premier one-day, fast-paced technical competition hosted offline at Amrita Vishwa Vidyapeetham, Chennai. Jointly organized by the IEEE Computer Society and IEEE Computational Intelligence Society, this event challenges teams to design, build, and deploy functional full-stack prototypes infused with modern AI capabilities.\n\nKey Highlights:\n• Build a working full-stack prototype integrating a meaningful AI component.\n• Leverage pretrained models, public APIs, and AI-assisted dev tools (like ChatGPT or Copilot).\n• Compete in three main phases: Technical Quiz, Midpoint Review, and Final Demo.\n• Win prizes for the top 3 teams based on architecture, implementation, and impact.",
    coverImage: "/placeholder.svg",
    registrationUrl: "https://forms.office.com/",
    status: "upcoming",
    isRegistrationClosed: true,
    organizerBadge: "IEEE CS × IEEE CIS",
    venue: "Main Campus Labs",
    time: "8:30 AM - 4:00 PM",
  },
  {
    slug: "signal-sabotage",
    title: "Signal Sabotage",
    date: "2026-10-14T08:30:00Z",
    summary: "Signal Sabotage technical challenge. Event details will be revealed to participants on event day.",
    description: "Signal Sabotage details will be revealed to participants. Registrations are officially closed for this event.",
    coverImage: "/placeholder.svg",
    registrationUrl: "#",
    status: "upcoming",
    isComingSoon: false,
    isRegistrationClosed: true,
    organizerBadge: "IEEE",
    venue: "Main Campus",
    time: "8:30 AM - 3:00 PM",
  },
  {
    slug: "ieee-shark-tank",
    title: "IEEE Shark Tank",
    date: "2026-10-14T08:30:00Z",
    summary: "🧠 ROUND 1 - ENGINEER | 🛠️ ROUND 2 - BUILD | ⚡ ROUND 3 - SURVIVE. Team Size: 2-4 students. Venue: AB006 & AB007. Prize Pool: 6k.",
    description: "🧠 ROUND 1 - ENGINEER\n\n🛠️ ROUND 2 - BUILD\n\n⚡ ROUND 3 - SURVIVE\n\n👥 Team Size: 2-4 students\n🗓️ 14 October 2026, Wednesday\n📍 Venue: AB006 & AB007\n🕘 Time: 8:30 am - 3:00 pm\n💰 Registration Fee: ₹50 per team\n🏆 Prize Pool: 6k\n\n🎓 Organized by:\nIEEE Circuits and Systems Society (CASS) x IEEE Signal Processing Society (SPS) x IEEE Women in Engineering (WIE)\n\nContact:\n• Someash T: +91 90802 26192\n• Shakthi Sangamithra M: +91 63811 69715\n• R K Dhanyashri: +91 78451 23567",
    coverImage: "/placeholder.svg",
    registrationUrl: "#",
    status: "upcoming",
    isComingSoon: false,
    isRegistrationClosed: true,
    organizerBadge: "IEEE CASS × SPS × WIE",
    venue: "AB006 & AB007",
    time: "8:30 AM - 3:00 PM",
    teamSize: "2-4 students",
    fee: "₹50 per team",
    prizePool: "6k",
    contacts: [
      { name: "Someash T", phone: "+91 90802 26192" },
      { name: "Shakthi Sangamithra M", phone: "+91 63811 69715" },
      { name: "R K Dhanyashri", phone: "+91 78451 23567" },
    ],
  },
];
