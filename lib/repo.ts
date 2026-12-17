/**
 * Data access layer.
 * Every page reads data through `repo`. To connect the real ASP.NET Core API,
 * replace the bodies below (and make them async) without touching UI components.
 */
import {
  categories,
  certificates,
  countryShare,
  courses,
  instructors,
  monthLabels,
  monthlyRevenue,
  news,
  payments,
} from "./data";
import type { Category, Certificate, Course, Instructor, NewsItem, Payment } from "./types";

export const repo = {
  courses: {
    list: (): Course[] => courses,
    byId: (id: string): Course | undefined => courses.find((c) => c.id === id),
    byCategory: (key: string): Course[] => courses.filter((c) => c.cat === key),
  },
  categories: {
    list: (): Category[] => categories,
    byKey: (key: string): Category | undefined => categories.find((c) => c.key === key),
  },
  instructors: {
    list: (): Instructor[] => instructors,
    byId: (id: string): Instructor | undefined => instructors.find((i) => i.id === id),
  },
  news: {
    list: (): NewsItem[] => news,
    byId: (id: string): NewsItem | undefined => news.find((n) => n.id === id),
  },
  certificates: {
    list: (): Certificate[] => certificates,
    byId: (id: string): Certificate | undefined => certificates.find((c) => c.id === id),
  },
  payments: { list: (): Payment[] => payments },
  reports: {
    revenue: () => ({ values: monthlyRevenue, labels: monthLabels }),
    countries: () => countryShare,
  },
};
