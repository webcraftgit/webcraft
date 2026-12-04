/**
 * Pricing — numeric single source of truth (CP4.x → CP5-i18n).
 *
 * Positioning (with client): NOT budget-tier. Real published prices, our
 * standard rates (the earlier "founding rates" framing was dropped; the numbers
 * stayed), never a fake crossed-out discount.
 *
 * i18n split: this file now holds ONLY numbers, ids and logic. Every piece of
 * user-facing text (tier names/taglines/includes/weeks, readiness + budget
 * labels, the estimate note) lives in lib/i18n/dictionaries.ts, keyed by the
 * ids below. Repricing is still a one-file edit here; retranslating is a
 * one-file edit there.
 *
 * Rate history: 4 900/11 900/24 900 → 3 900/9 900/19 900 → 3 500/9 900/19 900
 * → 3 500/5 500/9 900/19 900 (Entry added to close the gap between Launch and
 * Business; it is the fixed-scope offer the ads lead with). Launch then
 * became a flat 3 500 too (no "from", no "typically up to").
 */
import type { Locale } from "@/lib/i18n/config";

/**
 * CP5.4: monthly care plan — hosting + maintenance + small changes.
 * Client range was 120–150; set at the top as ONE price (149) — a range on a
 * subscription invites haggling, a single number reads like a product. Scope
 * guard lives in the dictionary copy: small changes up to ~1h/mo, anything
 * bigger quoted separately BEFORE work starts.
 */
export const CARE_PLAN = { monthly: 149 };

/* ——— Regional pricing (2026-12-04) ———
 *
 * Three price lists: PLN for Poland, USD for the US (and the default for
 * everyone outside Poland and the UK), GBP for the UK. The USD and GBP lists
 * are set for those markets, NOT converted from PLN: a straight conversion
 * (3 500 zł ≈ $950) reads as suspiciously cheap to a US or UK buyer. Each
 * list is a real, standing price. A visitor sees one list consistently (see
 * components/i18n/CurrencyProvider), and the quote and invoice use it too.
 *
 * PLN stays the canonical list: TIERS[].from/upTo, CARE_PLAN and the Polish
 * SEO pages / JSON-LD read PLN. Read any list through tierPrice(),
 * carePlan() and rates().
 */
export const CURRENCIES = ["PLN", "USD", "GBP"] as const;
export type Currency = (typeof CURRENCIES)[number];
export const CURRENCY_STORAGE_KEY = "wc-currency";

type TierPrice = { from: number; upTo?: number };
type Rates = {
  /** work outside the package, per hour */
  hourly: number;
  /** logo design, separate project, starting price */
  logoFrom: number;
  /** "the cheap websites I've seen" reference in the FAQ */
  cheapSite: number;
  /** Contact-form budget band edges. The band ids (lt5k, b5to10k, …) are
   *  shared across currencies because the DB CHECK only knows those ids:
   *  lt5k = under a, b5to10k = a–b, b10to20k = b–c, gt20k = c+. */
  bands: readonly [number, number, number];
};
type PriceList = Rates & { tiers: Record<TierId, TierPrice>; careMonthly: number };

const PLN_RATES: Rates = { hourly: 200, logoFrom: 1000, cheapSite: 3000, bands: [5000, 10000, 20000] };

const REGIONAL: Record<Exclude<Currency, "PLN">, PriceList> = {
  USD: {
    tiers: {
      launch: { from: 1900 },
      entry: { from: 2900 },
      business: { from: 4900, upTo: 8500 },
      signature: { from: 9900, upTo: 19000 },
    },
    careMonthly: 79,
    hourly: 75,
    logoFrom: 500,
    cheapSite: 500,
    bands: [2500, 5000, 10000],
  },
  GBP: {
    tiers: {
      launch: { from: 1500 },
      entry: { from: 2300 },
      business: { from: 3900, upTo: 6900 },
      signature: { from: 7900, upTo: 15000 },
    },
    careMonthly: 65,
    hourly: 60,
    logoFrom: 400,
    cheapSite: 400,
    bands: [2000, 4000, 8000],
  },
};

export function tierPrice(id: TierId, currency: Currency = "PLN"): TierPrice {
  if (currency === "PLN") {
    const t = TIERS.find((x) => x.id === id)!;
    return { from: t.from, upTo: t.upTo };
  }
  return REGIONAL[currency].tiers[id];
}

export function carePlan(currency: Currency = "PLN"): number {
  return currency === "PLN" ? CARE_PLAN.monthly : REGIONAL[currency].careMonthly;
}

/** Hourly rate, logo starting price, FAQ reference and budget bands. */
export function rates(currency: Currency = "PLN"): Rates {
  return currency === "PLN" ? PLN_RATES : REGIONAL[currency];
}

/** Lowest published price in a currency (hero ad variants, agent summary). */
export function minPrice(currency: Currency = "PLN"): number {
  return Math.min(...TIERS.map((t) => tierPrice(t.id, currency).from));
}

/**
 * Price split for display. PLN is a suffix ("3 500 zł", "3,500 PLN"); USD
 * and GBP are a symbol prefix in English ("$1,900", "£1,500") and a code
 * suffix in Polish ("1 900 USD"), the way a Polish invoice writes them.
 */
export function priceParts(n: number, locale: Locale, currency: Currency = "PLN") {
  // useGrouping:"always" so 4-digit prices group too (pl CLDR skips them by
  // default → "3500"); this keeps "3 500 zł" consistent with copy elsewhere.
  const number = new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    useGrouping: "always",
  }).format(n);
  if (currency === "PLN") return { prefix: "", number, suffix: locale === "pl" ? "zł" : "PLN" };
  if (locale === "pl") return { prefix: "", number, suffix: currency as string };
  return { prefix: currency === "USD" ? "$" : "£", number, suffix: "" };
}

/** Locale- and currency-aware price string. */
export function fmt(n: number, locale: Locale, currency: Currency = "PLN") {
  const { prefix, number, suffix } = priceParts(n, locale, currency);
  // no-break space: the amount and "zł" never land on separate lines
  return suffix ? `${number}${String.fromCharCode(0xa0)}${suffix}` : `${prefix}${number}`;
}

/** Budget band label for the contact form, e.g. "under $2,500", "$2,500–5,000". */
export function bandRange(id: BudgetBand, locale: Locale, currency: Currency = "PLN") {
  const [a, b, c] = rates(currency).bands;
  const f = (n: number) => fmt(n, locale, currency);
  switch (id) {
    case "lt5k": return { kind: "under" as const, value: f(a) };
    case "b5to10k": return { kind: "range" as const, value: `${f(a)}–${f(b)}` };
    case "b10to20k": return { kind: "range" as const, value: `${f(b)}–${f(c)}` };
    case "gt20k": return { kind: "over" as const, value: `${f(c)}+` };
    default: return null;
  }
}

export type TierId = "launch" | "entry" | "business" | "signature";

export type Tier = {
  id: TierId;
  /** standard price — real; shown as "from" only when there's an upTo,
   *  otherwise it is the flat price */
  from: number;
  /** honest typical top of the range at this scope. Omitted on a fixed-scope
   *  tier (Launch, Entry): the scope does not drift, so `from` is the flat price. */
  upTo?: number;
  highlight?: boolean;
};

export const TIERS: Tier[] = [
  { id: "launch", from: 3500 },
  { id: "entry", from: 5500, highlight: true },
  { id: "business", from: 9900, upTo: 16000 },
  { id: "signature", from: 19900, upTo: 36000 },
];

export const READINESS_IDS = ["ready", "partly", "none"] as const;
export type ContentReadiness = (typeof READINESS_IDS)[number];

export const BUDGET_IDS = ["lt5k", "b5to10k", "b10to20k", "gt20k", "unsure"] as const;
export type BudgetBand = (typeof BUDGET_IDS)[number];

/**
 * Honest numeric range for a tier + content situation (no text — the caller
 * renders localized weeks/note from the dictionary). Content work shifts where
 * in the range a project typically lands; it never exceeds the published range.
 */
export function estimate(
  tierId: TierId | null,
  readiness: ContentReadiness | null,
  currency: Currency = "PLN"
) {
  if (!tierId) return null;
  const tier = tierPrice(tierId, currency);
  // fixed scope: no range to land in, and the copy is part of the scope
  if (tier.upTo === undefined) return { tierId, low: tier.from, high: null, note: null };
  const bump = readiness === "none" ? 0.18 : readiness === "partly" ? 0.08 : 0;
  const low = Math.round((tier.from * (1 + bump)) / 100) * 100;
  return {
    tierId,
    low: Math.min(low, tier.upTo),
    high: tier.upTo,
    /** which localized note applies, if any */
    note: (readiness === "none" ? "none" : readiness === "partly" ? "partly" : null) as
      | "none"
      | "partly"
      | null,
  };
}

/**
 * Non-website requests the contact form can be about. Services lists video
 * and print, but the form's "What are we building?" only offered the three
 * website tiers, so those visitors had nothing to pick. These have no
 * published price, so they carry no estimate.
 */
export const SERVICE_IDS = ["video", "print", "other"] as const;
export type ServiceKind = (typeof SERVICE_IDS)[number];

/**
 * Fills the price placeholders the dictionaries use in running copy (FAQ):
 * {hourly}, {logoFrom}, {cheapSite}. Kept as placeholders rather than
 * functions so the FAQ stays plain strings for the JSON-LD and llms.txt.
 */
export function fillPrices(s: string, locale: Locale, currency: Currency = "PLN"): string {
  const r = rates(currency);
  return s
    .replace(/\{hourly\}/g, fmt(r.hourly, locale, currency))
    .replace(/\{logoFrom\}/g, fmt(r.logoFrom, locale, currency))
    .replace(/\{cheapSite\}/g, fmt(r.cheapSite, locale, currency));
}
