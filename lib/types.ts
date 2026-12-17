import type { Bi } from "./i18n";

export type Mode = "live" | "recorded" | "hybrid" | "webinar";
export type Level = "A1" | "A2" | "B1" | "B2" | "all";

export type Category = { key: string; title: Bi; desc: Bi };
export type Instructor = { id: string; name: Bi; field: Bi; country: Bi; students: number; rating: number };
export type Course = {
  id: string;
  title: Bi;
  cat: string;
  level: Level;
  mode: Mode;
  teachingLang: Bi;
  instructor: string;
  priceEUR: number;
  hours: number;
  seats: number;
  enrolled: number;
  start: Bi;
  desc: Bi;
  syllabus: Bi[];
  rating: number;
};
export type NewsItem = { id: string; title: Bi; summary: Bi; tag: Bi; date: Bi };
export type Certificate = {
  id: string;
  holder: string;
  course: Bi;
  issued: Bi;
  status: "valid" | "revoked";
  note?: Bi;
};
export type PaymentStatus = "paid" | "pending" | "refunded";
export type Payment = { id: string; item: Bi; amountEUR: number; method: Bi; date: Bi; status: PaymentStatus };
