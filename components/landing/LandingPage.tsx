"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LanguageProvider";
import Footer from "@/components/layout/Footer";
import { LANDINGS, LANDING_PATHS, type LandingPath } from "@/lib/seo/landings";
import { ABOUT, ABOUT_PATH } from "@/lib/seo/about";
import { PORTFOLIO, PORTFOLIO_PATH } from "@/lib/seo/portfolio";

/**
 * Shared layout for the indexable landing pages (SEO pass, 2026-10-01).
 *
 * Deliberately plain: no WebGL, no scroll-driven reveals. These pages exist to
 * be read by a crawler and by someone who arrived from a search result, so the
 * text is in the server HTML at full opacity and the page is light enough to
 * be fast on a phone. Styling reuses the /privacy page's tokens so the two
 * read as one site.
 *
 * /about (lib/seo/about.ts) rides on the same template: same shape, and the
 * same job of being read rather than watched.
 */
export default function LandingPage({ path }: { path: LandingPath | typeof ABOUT_PATH }) {
  const [locale] = useLocale();
  const copy = path === ABOUT_PATH ? ABOUT : LANDINGS[path];
  const c = copy[locale] ?? copy.pl;
  const related = LANDING_PATHS.filter((p) => p !== path);

  return (
    <>
      <main className="container-x py-[clamp(120px,14vw,180px)]">
        <article className="max-w-[70ch]">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 className="heading-2 mt-3">{c.h1}</h1>
          <p className="mt-5 text-body text-ink-soft">{c.intro}</p>

          <div className="mt-12 space-y-10">
            {c.sections.map((s) => (
              <section key={s.h}>
                <h2 className="font-display text-title font-medium text-ink">{s.h}</h2>
                {s.list && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink-soft marker:text-brand-500">
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
                {s.p?.map((para) => (
                  <p key={para} className="mt-3 leading-relaxed text-ink-soft">
                    {para}
                  </p>
                ))}
                {s.table && (
                  <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={s.h}>
                    <table className="w-full border-collapse text-left text-small sm:text-ui">
                      <thead>
                        <tr className="border-b border-white/15 text-ink">
                          {s.table.head.map((h) => (
                            <th key={h} scope="col" className="py-3 pr-3 sm:pr-4 font-medium">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map(([first, ...rest]) => (
                          <tr key={first} className="border-b border-white/10 align-top text-ink-soft">
                            <th scope="row" className="py-3 pr-3 sm:pr-4 font-normal text-ink">{first}</th>
                            {rest.map((cell, i) => (
                              <td key={i} className="py-3 pr-3 sm:pr-4 tabular-nums">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.links && (
                  <ul className="mt-3 flex flex-col">
                    {s.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          {...(l.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}
                          className="inline-flex min-h-[44px] items-center text-brand-300 underline decoration-brand-500/30 underline-offset-4 hover:text-brand-400"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-14">
            <h2 className="font-display text-title font-medium text-ink">{c.faqHeading}</h2>
            <dl className="mt-4 space-y-6">
              {c.faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-medium text-ink">{f.q}</dt>
                  <dd className="mt-1.5 leading-relaxed text-ink-soft">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="glass mt-14 rounded-3xl p-7 md:p-9">
            <h2 className="font-display text-title font-medium text-ink">{c.ctaHeading}</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">{c.ctaBody}</p>
            <Link
              href="/#contact"
              className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-brand-400 px-7 text-ui font-semibold text-[#05080F] hover:bg-brand-300"
            >
              {c.cta}
            </Link>
          </section>

          <nav aria-label={c.relatedHeading} className="mt-14">
            <p className="eyebrow">{c.relatedHeading}</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {related.map((p) => (
                <li key={p}>
                  <Link
                    href={p}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--glass-border-hover)] px-5 text-ui text-ink hover:bg-[rgba(56,189,248,0.08)]"
                  >
                    {LANDINGS[p][locale]?.label ?? LANDINGS[p].pl.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={PORTFOLIO_PATH}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--glass-border-hover)] px-5 text-ui text-ink hover:bg-[rgba(56,189,248,0.08)]"
                >
                  {PORTFOLIO[locale].h1}
                </Link>
              </li>
            </ul>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
