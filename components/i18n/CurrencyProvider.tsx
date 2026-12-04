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
import { CURRENCIES, CURRENCY_STORAGE_KEY, type Currency } from "@/lib/pricing";

/**
 * Which price list the visitor sees: PLN, USD or GBP (lib/pricing REGIONAL).
 *
 * Kept apart from the language on purpose: an English-speaking company in
 * Warsaw still pays in złoty, and a Polish speaker in London may want pounds.
 *
 * First visit, no stored choice: guessed in the browser from the time zone
 * and the browser languages. No geo-IP lookup — the page stays a static CDN
 * file with no function call per visitor, and no location data leaves the
 * browser. Crawlers stay on PLN so Google keeps indexing the Polish price
 * list it already knows. The selector in the pricing section overrides the
 * guess and is remembered.
 *
 * Initial state is PLN so the server HTML and hydration match; the guess
 * lands in an effect (same brief flip as the language, see lib/i18n/config).
 */

const UK_ZONES = ["Europe/London", "Europe/Belfast", "Europe/Guernsey", "Europe/Jersey", "Europe/Isle_of_Man"];

function detectCurrency(): Currency {
  if (typeof navigator === "undefined") return "PLN";
  if (/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent)) return "PLN";
  let tz = "";
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  } catch {
    /* very old browser — fall through to the languages */
  }
  if (tz === "Europe/Warsaw") return "PLN";
  if (UK_ZONES.includes(tz)) return "GBP";
  const langs = (navigator.languages?.length ? navigator.languages : [navigator.language]).map(
    (l) => l?.toLowerCase() ?? ""
  );
  if (langs.some((l) => l.startsWith("pl"))) return "PLN";
  if (langs[0] === "en-gb") return "GBP";
  return "USD";
}

type Ctx = { currency: Currency; setCurrency: (c: Currency) => void };
const CurrencyContext = createContext<Ctx | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("PLN");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
    } catch {
      /* localStorage unavailable — fall through to detection */
    }
    const next =
      saved && CURRENCIES.includes(saved as Currency) ? (saved as Currency) : detectCurrency();
    if (next !== "PLN") setCurrencyState(next);
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, c);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<Ctx>(() => ({ currency, setCurrency }), [currency, setCurrency]);
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

/** `[currency, setCurrency]` for prices and the selector. */
export function useCurrency(): [Currency, (c: Currency) => void] {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used inside <CurrencyProvider>");
  return [ctx.currency, ctx.setCurrency];
}
