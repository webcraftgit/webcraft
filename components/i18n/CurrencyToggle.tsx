"use client";

import { CURRENCIES } from "@/lib/pricing";
import { useCurrency } from "@/components/i18n/CurrencyProvider";
import { useT } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * PLN / USD / GBP segmented control, drawn like LangToggle (glass track,
 * filled active pill, 44px hit area via a pseudo-element). Lives in the
 * pricing section, where the prices it changes are.
 */
export default function CurrencyToggle({ className }: { className?: string }) {
  const [currency, setCurrency] = useCurrency();
  const t = useT();

  return (
    <div
      role="group"
      aria-label={t.currencyLabel}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-[var(--glass-border)] bg-[rgba(5,8,15,0.4)] p-0.5",
        className
      )}
    >
      {CURRENCIES.map((c) => {
        const active = currency === c;
        return (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            aria-pressed={active}
            className={cn(
              "relative min-w-[46px] rounded-full px-3 py-1.5 text-[12.5px] font-semibold tracking-wide transition-colors",
              "after:absolute after:-inset-y-2 after:inset-x-0 after:content-['']",
              active ? "bg-brand-400 text-[#05080F]" : "text-ink-soft hover:text-ink"
            )}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}
