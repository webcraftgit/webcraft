/**
 * /portfolio copy. No invented clients, numbers or testimonials (PROJECT_STATE.md: no fake proof).
 */
import type { Locale } from "@/lib/i18n/config";

export const PORTFOLIO_PATH = "/portfolio" as const;
/** Bump with the copy; feeds the sitemap. */
export const PORTFOLIO_UPDATED = "2026-12-24";
/** The client's live site (the new one; replaced their WordPress site by 2026-12-24). */
export const CASE_URL = "https://ewamyslowska.pl/";

/** The Efkapowa case (a real client project): the before/after with the recorded scroll of the new site. */
export type CaseCopy = {
  title: string;
  before: string;
  after: string;
  /** what the "before" panel is */
  beforeCaption: string;
  /** announced and shown once, until the visitor scrolls */
  hint: string;
  play: string;
  pause: string;
  stagesLabel: string;
  /** the Przed / Po switch on a phone */
  viewLabel: string;
  prev: string;
  next: string;
  /** shown when the frames cannot be fetched */
  loadError: string;
  /** one name per stage of the story, in order (see EFKAPOWA.stages) */
  stages: string[];
  /** read by screen readers in place of the moving picture */
  summary: string;
};

export type PortfolioCopy = {
  title: string;
  description: string;
  h1: string;
  case: CaseCopy;
  /** the case in words: everything else on the page is pictures, which a search engine can't read */
  story: { heading: string; body: string[]; link: string };
  workHeading: string;
  nextHeading: string;
  nextBody: string;
  cta: string;
  secondaryCta: string;
};

export const PORTFOLIO: Record<Locale, PortfolioCopy> = {
  pl: {
    title: "Portfolio stron internetowych: przed i po | Weturn Studio",
    description:
      "Portfolio stron internetowych Weturn Studio: strona pisarki Ewy Mysłowskiej przed i po. Zobacz, jak strona na WordPressie zmieniła się w nową, pisaną od podstaw.",
    h1: "Portfolio stron internetowych",
    story: {
      heading: "Jak powstała strona pisarki",
      body: [
        "Ewa Mysłowska jest autorką powieści „Drobne niedogodności”. Jej poprzednia strona działała na WordPressie, a okładka książki była na niej tylko małym obrazkiem, 208 na 300 pikseli. Nową stronę napisaliśmy od podstaw. Duża okładka i przycisk zakupu są teraz na pierwszym ekranie.",
        "Opis książki zamieniliśmy w scenę do przewijania: otwierają się okiennice, wchodzisz przez okno do pokoju, podchodzisz do biurka i czytasz list. W pierwszej wersji list pisało animowane pióro. Usunęliśmy je, bo ruch był nerwowy i za wolny, więc list czeka już napisany.",
        "Animację można pominąć jednym przyciskiem, a kto ma w systemie ograniczony ruch, widzi wersję statyczną. Strona nie ma formularza ani analityki, a kontakt to zwykły link e-mail.",
      ],
      link: "Zobacz działającą stronę: ewamyslowska.pl",
    },
    case: {
      title: "Ewa Mysłowska: strona pisarki",
      before: "Przed",
      after: "Po",
      beforeCaption: "poprzednia strona",
      hint: "Przewijaj stronę, żeby zobaczyć ruch",
      play: "Odtwórz",
      pause: "Zatrzymaj",
      stagesLabel: "Etapy animacji",
      viewLabel: "Widok",
      prev: "Poprzedni etap",
      next: "Następny etap",
      loadError: "Nie udało się wczytać nagrania. Odśwież stronę.",
      stages: [
        "Początek",
        "Okiennice",
        "Okno",
        "Pokój",
        "Biurko",
        "Kartka",
        "List",
      ],
      summary:
        "Porównanie stron pisarki: poprzednia (przed) i nowa (po). Przy przewijaniu nowa strona otwiera okiennice, wchodzi przez okno do pokoju, podchodzi do biurka i kończy na liście z opisem książki.",
    },
    workHeading: "Prace",
    nextHeading: "Następna może być Twoja strona.",
    nextBody:
      "Wycenę dostajesz przed startem prac, a cena jest stała.",
    cta: "Zamów darmową wycenę",
    secondaryCta: "Zobacz cennik",
  },
  en: {
    title: "Website portfolio: before and after | Weturn Studio",
    description:
      "Weturn Studio portfolio: author Ewa Mysłowska's website, before and after. See how a WordPress site turned into a new one written from scratch.",
    h1: "Website portfolio",
    story: {
      heading: "How the author's website was made",
      body: [
        "Ewa Mysłowska wrote the novel “Drobne niedogodności”. Her previous site ran on WordPress and showed the book cover only as a small picture, 208 by 300 pixels. We wrote the new site from scratch. A large cover and the buy button are now on the first screen.",
        "We turned the book's description into a scene you scroll through: the shutters open, you step through the window into a room, walk up to the desk and read a letter. In the first version an animated pen wrote that letter. We removed it because the motion was jittery and too slow, so the letter is already written when you arrive.",
        "One button skips the animation, and anyone with reduced motion turned on sees a static version. The site has no form and no analytics, and contact is a plain email link.",
      ],
      link: "Visit the live site: ewamyslowska.pl",
    },
    case: {
      title: "Ewa Mysłowska: an author's website",
      before: "Before",
      after: "After",
      beforeCaption: "previous site",
      hint: "Scroll the page to see the motion",
      play: "Play",
      pause: "Pause",
      stagesLabel: "Animation stages",
      viewLabel: "View",
      prev: "Previous stage",
      next: "Next stage",
      loadError: "The recording could not be loaded. Reload the page.",
      stages: [
        "Start",
        "Shutters",
        "Window",
        "Room",
        "Desk",
        "Paper",
        "Letter",
      ],
      summary:
        "A comparison of the author's two websites: the previous one (before) and the new one (after). As you scroll, the new site opens its shutters, steps through the window into a room, moves to the desk and ends on a letter with the book's description.",
    },
    workHeading: "Work",
    nextHeading: "Yours could be next.",
    nextBody:
      "You get a quote before any work starts, and the price stays fixed.",
    cta: "Get a free quote",
    secondaryCta: "See pricing",
  },
};
