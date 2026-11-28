// Featured projects, grouped by the chapter they appear in.
// "hardPart" lines were drafted from each repo's README and code. Rewrite them in your own words.

import type { Project } from "./types";

// Chapter: Going full stack
export const fullStackProjects: Project[] = [
  {
    id: "shopcart",
    image: "/work/shopcart.jpg",
    name: "ShopCart",
    tagline: "A full MERN store, from login to a verified Razorpay payment.",
    problem:
      "Most shop projects stop at a nice product grid. I wanted the whole thing: accounts, stock, carts and money changing hands.",
    built:
      "JWT auth in httpOnly cookies, a searchable and sortable catalog, a wishlist and cart saved per customer in MongoDB, and a Razorpay checkout that reduces stock and clears the cart after payment.",
    stack: ["React", "Vite", "Tailwind CSS", "Express 5", "MongoDB", "JWT", "Razorpay"],
    hardPart:
      "Only trusting a payment the server can prove. The Razorpay signature is checked on the server with HMAC SHA-256 before an order is marked paid, and stock only goes down after that.",
    live: "https://shopcart-mern.vercel.app",
    code: "https://github.com/sam987-dek/ShopCart-MERN",
  },
  {
    id: "mealmate",
    image: "/work/mealmate.jpg",
    name: "MealMate",
    tagline: "Find and book home cooks near you.",
    problem: "Finding a home cook you can rely on usually comes down to asking around.",
    built:
      "A React app to discover and book home cooks, with meal recommendations, subscription plans, login, full CRUD and a responsive Tailwind UI.",
    stack: ["React", "Tailwind CSS", "Context API", "React Router", "Axios", "Framer Motion"],
    hardPart:
      "Getting the dependencies to agree. Some libraries didn't support React 19 yet, so I worked out a set of versions that installed cleanly instead of forcing it.",
    live: "https://meal-mate-end-term-project-tau.vercel.app",
    code: "https://github.com/sam987-dek/MealMate-End-Term-Project",
  },
];

// Chapter: Building for real people
export const realPeopleProjects: Project[] = [
  {
    id: "haqdaar",
    image: "/work/haqdaar.jpg",
    name: "HaqDaar",
    tagline: "Helps people claim money they are legally owed, without a lawyer.",
    problem:
      "People in India often lose money the law says is theirs: a late or short final settlement after leaving a job, a cancelled flight with only a refund, a deposit a landlord won't return. They don't know the rule, the amount, or whom to write to.",
    built:
      "A MERN app that turns a claim into a case pack. You upload documents, confirm the facts, get an itemised 'owed vs offered' calculation, download formal letters and portal filing packs, and track replies against escalation deadlines.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Zod", "PDFKit", "Vercel + Render"],
    hardPart:
      "Keeping AI out of the decisions. The model only reads documents, and its output is treated as untrusted input: validated with Zod, fitted to the case's fact schema and confirmed by the user. Every amount comes from rules stored as data, with legal citations and effective dates, so a case is judged by the law in force on its date.",
    live: "https://haq-daar.vercel.app",
    code: "https://github.com/sam987-dek/HaqDaar",
  },
  {
    id: "tripease",
    image: "/work/tripease.jpg",
    name: "TripEase",
    tagline: "An AI trip planner that plans like a local.",
    problem:
      "Planning a trip means juggling blogs, maps and weather apps, and you still end up at tourist traps.",
    built:
      "A Next.js app that writes day-by-day itineraries with local spots and food, pulls in places and live weather, and saves trips to your account.",
    stack: ["Next.js", "TypeScript", "Supabase", "OpenRouter", "Geoapify", "OpenWeather"],
    hardPart:
      "Three APIs with private keys, and none of those keys in the browser. Every AI, places and weather call goes through my own server routes, so the client never sees a key.",
    live: "https://trip-planner-3gmx.vercel.app",
    code: "https://github.com/sam987-dek/Trip-Planner",
  },
];

// Lives on the IIT Madras lane, in the two-degrees chapter.
export const examPortal: Project = {
  id: "exam-portal",
  name: "Exam Management Portal",
  tagline: "My IIT Madras MAD-1 project, built with Flask.",
  problem: "Exam slots, bookings and marking are usually handled through spreadsheets and email.",
  built:
    "Admin, examiner and student roles; exam slots and bookings; rubric-based marking; results published by the admin.",
  stack: ["Python", "Flask"],
  hardPart: "Still being built. The repo is private until the course submission is done.",
  status: "in progress",
};
