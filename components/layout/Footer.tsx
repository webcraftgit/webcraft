"use client";

import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_E164 } from "@/lib/site";
import { useLocale, useT } from "@/components/i18n/LanguageProvider";
import { useConsent } from "@/components/analytics/ConsentProvider";
import { LANDINGS, LANDING_PATHS } from "@/lib/seo/landings";
import { ABOUT, ABOUT_PATH } from "@/lib/seo/about";
import { PORTFOLIO_PATH } from "@/lib/seo/portfolio";

/**
 * Footer (CP4.2 minimal → CP5-i18n → CP6-backend).
 *
 * Carries the privacy link and the consent re-opener. Withdrawal of consent
 * must be "as easy as giving it" (GDPR Art. 7(3)) — so it lives in the footer
 * of every page, permanently, not buried in a policy document.
 */
const LINKS = [
  { key: "services", href: "/#services" },
  // the page, not the home section: this is the site-wide crawlable link to it
  { key: "portfolio", href: PORTFOLIO_PATH },
  { key: "showcase", href: "/#showcase" },
  { key: "process", href: "/#process" },
  { key: "pricing", href: "/#pricing" },
  { key: "faq", href: "/#faq" },
  { key: "contact", href: "/#contact" },
] as const;

export default function Footer() {
  const t = useT();
  const [locale] = useLocale();
  const { reopen } = useConsent();
  return (
    <footer className="relative border-t border-[rgba(56,189,248,0.12)]">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          {/* Same wordmark as the navbar (CP4_64): one brand, one treatment. */}
          <p className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-w.svg" alt="" className="h-6 w-auto" />
            <span
              className="text-body font-semibold tracking-[0.14em] text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              WETURN
            </span>
          </p>
          <p className="mt-1 text-small text-ink-soft">{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footer.navLabel}>
          <ul className="flex flex-wrap gap-x-6 md:gap-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center text-small text-ink-soft transition-colors hover:text-ink md:min-h-0"
                >
                  {t.nav[l.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Crawlable links to the landing pages: without them the only path
            a crawler has to those URLs is the sitemap. */}
        <nav aria-label={LANDINGS[LANDING_PATHS[0]][locale].relatedHeading}>
          <ul className="flex flex-col">
            {LANDING_PATHS.map((p) => (
              <li key={p}>
                <Link
                  href={p}
                  className="inline-flex min-h-[44px] items-center text-small text-ink-soft transition-colors hover:text-ink md:min-h-0 md:py-0.5"
                >
                  {LANDINGS[p][locale].label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-small text-ink-soft md:text-right">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-[44px] items-center text-brand-300 transition-colors hover:text-brand-400 md:min-h-0"
          >
            {CONTACT_EMAIL}
          </a>
          <br />
          <a
            href={`tel:${CONTACT_PHONE_E164}`}
            className="inline-flex min-h-[44px] items-center text-brand-300 transition-colors hover:text-brand-400 md:min-h-0"
          >
            {CONTACT_PHONE}
          </a>
          <p className="mt-1">
            © {new Date().getFullYear()} Weturn. {t.footer.rights}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 md:justify-end">
            <Link href={ABOUT_PATH} className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink md:min-h-0">
              {ABOUT[locale].label}
            </Link>
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink md:min-h-0">
              {t.consent.policy}
            </Link>
            <button
              type="button"
              onClick={reopen}
              className="inline-flex min-h-[44px] items-center text-left underline decoration-brand-500/30 underline-offset-4 transition-colors hover:text-ink md:min-h-0"
            >
              {t.consent.settingsLink}
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
