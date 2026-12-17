"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "fa" | "en";
export type Currency = "EUR" | "USD" | "IRR";
export type Theme = "light" | "dark";
export type Bi = { fa: string; en: string };
export type Role = "student" | "instructor" | "admin";
export type User = { name: string; role: Role };

// Mock exchange rates relative to EUR (preview only).
const RATES: Record<Currency, number> = { EUR: 1, USD: 1.08, IRR: 1200000 };
const SYMBOL: Record<Currency, string> = { EUR: "€", USD: "$", IRR: "ریال" };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  theme: Theme;
  toggleTheme: () => void;
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
  t: (fa: string, en: string) => string;
  tr: (b: Bi) => string;
  num: (n: number | string) => string;
  money: (eur: number) => string;
};

const I18nContext = createContext<Ctx | null>(null);

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fa");
  const [currency, setCurrencyState] = useState<Currency>("EUR");
  const [theme, setTheme] = useState<Theme>("light");
  const [user, setUser] = useState<User | null>(null);

  // Restore saved preferences after hydration (avoids server/client mismatch).
  useEffect(() => {
    try {
      const l = window.localStorage.getItem("pl-lang");
      const c = window.localStorage.getItem("pl-currency");
      const t = window.localStorage.getItem("pl-theme");
      if (l === "fa" || l === "en") setLangState(l);
      if (c === "EUR" || c === "USD" || c === "IRR") setCurrencyState(c);
      if (t === "light" || t === "dark") setTheme(t);
      const u = window.localStorage.getItem("pl-user");
      if (u) {
        const parsed = JSON.parse(u) as Partial<User>;
        if (
          typeof parsed.name === "string" &&
          (parsed.role === "student" || parsed.role === "instructor" || parsed.role === "admin")
        ) {
          setUser({ name: parsed.name, role: parsed.role });
        }
      }
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "fa" ? "rtl" : "ltr";
    el.dataset.theme = theme;
  }, [lang, theme]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("pl-lang", l);
    } catch {
      /* ignore */
    }
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    try {
      window.localStorage.setItem("pl-currency", c);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      try {
        window.localStorage.setItem("pl-theme", next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const login = useCallback((u: User) => {
    setUser(u);
    try {
      window.localStorage.setItem("pl-user", JSON.stringify(u));
    } catch {
      /* ignore */
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem("pl-user");
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<Ctx>(() => {
    const num = (n: number | string) => {
      const s = String(n);
      return lang === "fa" ? s.replace(/\d/g, (d) => FA_DIGITS[Number(d)]) : s;
    };
    const group = (n: number) => {
      const sep = lang === "fa" ? "٬" : ",";
      return Math.round(n)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    };
    const money = (eur: number) => {
      if (eur === 0) return lang === "fa" ? "رایگان" : "Free";
      const v = eur * RATES[currency];
      const body = num(group(v));
      if (currency === "IRR") return `${body} ${SYMBOL.IRR}`;
      return lang === "fa" ? `${body} ${SYMBOL[currency]}` : `${SYMBOL[currency]}${body}`;
    };
    return {
      lang,
      setLang,
      currency,
      setCurrency,
      theme,
      toggleTheme,
      user,
      login,
      logout,
      t: (fa: string, en: string) => (lang === "fa" ? fa : en),
      tr: (b: Bi) => b[lang],
      num,
      money,
    };
  }, [lang, currency, theme, user, setLang, setCurrency, toggleTheme, login, logout]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): Ctx {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <Providers>");
  return ctx;
}
