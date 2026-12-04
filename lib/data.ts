export const subjects = ["DSA", "Java", "OOPS", "DBMS", "Networks", "OS"] as const;
export type Subject = (typeof subjects)[number];

export type Match = {
  initial: string;
  name: string;
  when: string;
  score: number;
  tint: string;
};

export const matches: Record<string, Match[]> = {
  DSA: [
    { initial: "R", name: "Riya Sharma", when: "Evenings · 7–9 pm", score: 92, tint: "bg-mint" },
    { initial: "K", name: "Kabir Mehta", when: "Weekends · 10 am–12", score: 88, tint: "bg-peach" },
  ],
  Java: [
    { initial: "A", name: "Ananya Rao", when: "Mornings · 6–8 am", score: 90, tint: "bg-brand-soft" },
    { initial: "D", name: "Dev Patel", when: "Evenings · 8–10 pm", score: 85, tint: "bg-mint" },
  ],
  DBMS: [
    { initial: "M", name: "Meera Iyer", when: "Weekends · 4–6 pm", score: 91, tint: "bg-peach" },
    { initial: "R", name: "Rohan Das", when: "Evenings · 7–9 pm", score: 84, tint: "bg-brand-soft" },
  ],
  OOPS: [
    { initial: "I", name: "Isha Verma", when: "Mornings · 7–9 am", score: 89, tint: "bg-mint" },
    { initial: "A", name: "Arjun Nair", when: "Weekends · 2–4 pm", score: 86, tint: "bg-peach" },
  ],
  Networks: [
    { initial: "S", name: "Sana Khan", when: "Evenings · 6–8 pm", score: 90, tint: "bg-brand-soft" },
    { initial: "V", name: "Vikram Singh", when: "Weekends · 11 am–1", score: 83, tint: "bg-mint" },
  ],
  OS: [
    { initial: "N", name: "Neha Joshi", when: "Evenings · 8–10 pm", score: 87, tint: "bg-peach" },
    { initial: "T", name: "Tarun Gill", when: "Mornings · 6–8 am", score: 82, tint: "bg-brand-soft" },
  ],
};

export const steps = [
  { n: "1", tint: "bg-brand-soft", title: "Tell us what you are learning", text: "Pick your subject, goals and the hours you can study. It takes a few minutes." },
  { n: "2", tint: "bg-mint", title: "Meet your kind of learners", text: "We suggest partners who share your topic, pace and schedule. Send a request to the ones you like." },
  { n: "3", tint: "bg-peach", title: "Agree, then show up daily", text: "Set a simple study agreement together, check in every day and watch your streak grow." },
];

export const personas = [
  { tint: "bg-brand-soft", title: "Starting your DSA journey", text: "Learning data structures and algorithms is easier when someone is solving problems alongside you." },
  { tint: "bg-mint", title: "Preparing for placements", text: "Keep a steady practice routine and a partner who checks in on it." },
  { tint: "bg-peach", title: "Revising core CS subjects", text: "Go through OOPS, DBMS, Networks and OS with someone who is preparing the same topics." },
];

export const features = [
  { tint: "bg-brand-soft", title: "Partner matching", text: "Search and connect with learners who study what you study, when you study.", icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" },
  { tint: "bg-mint", title: "Study agreements", text: "Spell out the goal, dates and session time, so both of you know the plan.", icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4" },
  { tint: "bg-peach", title: "Daily check-ins", text: "A quick daily check-in keeps you honest and keeps your partner in the loop.", icon: "M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" },
  { tint: "bg-brand-soft", title: "Progress you can see", text: "A heatmap and weekly summary show how consistent you really are.", icon: "M3 3v18h18M7 14l4-4 3 3 5-6" },
  { tint: "bg-mint", title: "Verified learners", text: "Email and phone OTP verification means you study with real people.", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4" },
  { tint: "bg-peach", title: "Web and mobile", text: "Same experience on the app and the website, so your streak follows you.", icon: "M5 2h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM12 18h.01" },
];

export const alone = [
  "It is easy to skip a day and tell no one",
  "Nobody notices when you stop",
  "Hard to know if you are keeping pace",
  "Motivation fades after the first week",
];

export const together = [
  "A partner who expects you to show up",
  "Daily check-ins that keep you honest",
  "A visible streak you do not want to break",
  "A shared plan with a clear goal",
];

export const agreementTerms = [
  ["Shared goal", "15 DSA problems"],
  ["Dates", "8 – 14 Dec"],
  ["Study days", "Mon · Wed · Fri"],
  ["Session time", "7 – 8 pm"],
  ["Check-in", "Daily"],
];

export const faqs = [
  ["How are study partners matched?", "You tell us what you are learning and when you can study. We suggest learners with the same topic and a similar schedule, and you choose who to send a request to."],
  ["What is a study agreement?", "A short plan you and your partner create together: a shared goal, dates, study days, session time and check-in. You first send a request; once your partner accepts, you create the agreement together."],
  ["Why do I need to verify my email and phone?", "Verification with an email and phone OTP helps make sure you are studying with real people."],
  ["Is there a mobile app?", "Yes. Learnopeer works on the app and on the web, with the same experience on both."],
];

export const heatmapSeed = [
  0, 2, 3, 1, 0, 3, 3, 1, 2, 0, 3, 3, 2, 1, 0, 0, 2, 3, 3, 3, 2, 3, 1, 2, 2, 3, 0, 1,
  2, 3, 3, 1, 0, 2, 3, 3, 3, 2, 0, 1, 3, 3, 1, 0, 3, 3, 2, 2, 3, 2, 3, 1, 3, 3, 0, 2,
  3, 2, 3, 3, 1, 2, 3, 0, 1, 3, 2, 3, 3, 3, 3, 3, 2, 1, 3, 3, 2, 1, 3, 3, 3, 0, 2, 3,
  3, 2, 3, 1, 3, 3, 3, 2, 3, 3, 3, 2, 3, 3,
];
