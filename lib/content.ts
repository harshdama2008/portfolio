export const site = {
  name: "Harsh Dama",
  tagline:
    "I build full-stack products that touch the real world, and make sure they don't break when it matters.",
  status:
    "CS @ Virginia Tech. Looking for Summer 2027 SWE internships.",
  email: "harshyogeshdama@gmail.com",
};

export type Project = {
  name: string;
  stack: string[];
  status: string;
  year: string;
  summary: string[];
  highlights: string[];
  repo: string;
  demo: { src: string; width: number; height: number; alt: string };
};

export const projects: Project[] = [
  {
    name: "Mocha",
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "Stripe"],
    status: "Finished",
    year: "2026",
    summary: [
      "I was charged $35 for a $5 drink at a campus Just Walk Out store, and it took 2.5 weeks to fix.",
      "Mocha authorizes a Stripe hold when you scan, gives you a 10-minute correction window after you leave, then captures or voids the charge.",
    ],
    highlights: [
      "Capture retries never charge twice",
      "Jest tests, plus a permanent regression test for the original bug",
      "CI on GitHub Actions",
    ],
    repo: "https://github.com/harshdama2008/mocha",
    demo: {
      src: "/demo_mocha.gif",
      width: 360,
      height: 748,
      alt: "Screen recording of Mocha: scanning an energy drink's code, leaving the store, and seeing a final charge of $5.00.",
    },
  },
  {
    name: "Send It Along",
    stack: ["Next.js", "TypeScript", "Supabase", "Uber Direct API"],
    status: "Finished",
    year: "2026",
    summary: [
      "Photograph your stuff, pick a nearby charity that takes it, and an Uber courier picks it up.",
    ],
    highlights: [
      "Verified, idempotent Uber webhooks where status never moves backward",
      "Receipts on private random links",
      "Shows “Hours unknown” instead of guessing",
      "Tests in CI",
    ],
    repo: "https://github.com/harshdama2008/send-it-along",
    demo: {
      src: "/demo_senditalong.gif",
      width: 464,
      height: 874,
      alt: "Screen recording of Send It Along: entering a pickup address, adding a photo of books, choosing a nearby charity, and getting a receipt.",
    },
  },
];

export const inProgress = [
  {
    name: "IoT Smart Lock Platform",
    stack: ["Next.js", "Expo", "TypeScript", "C++", "BLE"],
    label: "In progress",
    text: "Co-founding a smart lock startup. Building the cross-platform app that pairs over Bluetooth Low Energy with the lock, plus the token scripts that authenticate encrypted communication.",
  },
  {
    name: "GiftSwipe AI",
    stack: ["Next.js", "TypeScript", "Supabase", "Gemini", "Serper"],
    label: "In progress",
    text: "Describe someone the way you'd describe them to a friend, and swipe through a deck of real gift ideas that fit them. Gemini only handles the language: every idea has to quote words from your description, and code checks the quotes are real. Real products come from Google Shopping, and code does the filtering and Match % scoring. Saved gifts get calendar or email reminders, and the reminder sender never double-sends.",
  },
  {
    name: "HokieHub",
    stack: ["Python", "Django", "SQLite", "Apify Zillow API", "Google Maps API"],
    label: "In progress",
    text: "A housing platform for VT students, with BITS at Virginia Tech. I lead the middleware team.",
  },
];

export const experience = [
  {
    org: "BITS at Virginia Tech",
    role: "Software Engineer",
    dates: "Sep 2026 – Present",
    text: "Building HokieHub, a housing platform for VT students",
  },
  {
    org: "Impact Consulting Group",
    role: "Software Engineer Intern",
    dates: "Apr – Aug 2026",
    text: "Shipped 3 full-stack web apps for nonprofit clients",
  },
  {
    org: "Shipd by Datacurve (YC-backed)",
    role: "ML Model Contributor",
    dates: "Dec 2024 – Feb 2025",
    text: "Math and dynamic programming solutions for an AI training dataset",
  },
];
