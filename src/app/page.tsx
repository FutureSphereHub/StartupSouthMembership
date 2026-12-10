"use client";

import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";

const PAYSTACK_ANNUAL = "https://paystack.shop/pay/startupsouth8";
const PAYSTACK_QUARTERLY = "https://paystack.shop/pay/startupsouth8";
const FREE_JOIN = "https://bit.ly/joins2c";

type Cycle = "annual" | "quarterly";

const PRICE: Record<Cycle, string> = {
  annual: "₦150,000",
  quarterly: "₦40,000",
};
const PERIOD: Record<Cycle, string> = {
  annual: "/ Year",
  quarterly: "/ Quarter",
};
const CHECKOUT: Record<Cycle, string> = {
  annual: PAYSTACK_ANNUAL,
  quarterly: PAYSTACK_QUARTERLY,
};

const NAV = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "benefits", label: "Benefits" },
  { id: "pricing", label: "Membership" },
  { id: "faq", label: "FAQ" },
];

const BENEFITS = [
  {
    icon: "sparkles",
    title: "Discover Opportunities That Matter",
    subtitle: "Monthly Curated Opportunities & Tailored Application Tips",
    body: "Receive a monthly selection of relevant funding, grants, fellowships, accelerator programmes and professional opportunities, with tailored application tips to help you prepare stronger applications.",
  },
  {
    icon: "network",
    title: "Connect with Investors",
    subtitle: "Investor Connections for Qualifying Founders",
    body: "Building a venture and looking to raise capital? Qualifying founders can benefit from facilitated introductions to relevant investors within the #StartupSouth network.",
  },
  {
    icon: "compass",
    title: "Get Guidance When It Matters",
    subtitle: "Two 30-Minute Office Hours Sessions Per Year",
    body: "Discuss your challenges, explore opportunities and receive practical guidance and feedback to help you move forward.",
  },
  {
    icon: "play",
    title: "Learn on Your Own Schedule",
    subtitle: "Exclusive Event & Webinar Recordings",
    body: "Revisit valuable insights and catch up on sessions you missed with exclusive access to post-event and webinar recordings.",
  },
  {
    icon: "ticket",
    title: "Attend More for Less",
    subtitle: "Special Discounts on Premium Events",
    body: "Enjoy exclusive member discounts on selected premium events, workshops and conferences.",
  },
  {
    icon: "badge",
    title: "Turn Your Expertise into Opportunity",
    subtitle: "Discounted Referral Fees for Qualifying Professionals",
    body: "Enjoy preferential referral fees on eligible professional opportunities facilitated through the #StartupSouth network.",
  },
  {
    icon: "globe",
    title: "Expand Your Reach",
    subtitle: "Membership of One Additional City Community",
    body: "Build relationships beyond your immediate location, explore new markets and discover collaboration opportunities through an additional #StartupSouth City Community of your choice.",
  },
];

const FREE_FEATURES = [
  "Membership of your local City Community",
  "Access to eligible Sector and interest-based Communities",
  "Community updates and announcements",
  "Access to open community events",
  "Standard rates on paid events, programmes and offers",
];

const PREMIUM_FEATURES = [
  "Monthly curated opportunities and tailored application tips",
  "Investor connections for qualifying founders",
  "Two 30-minute Office Hours sessions per year",
  "Exclusive event and webinar recordings",
  "Special discounts on premium events",
  "Discounted referral fees for qualifying professionals",
  "Membership of one additional City Community",
];

const FAQS = [
  {
    q: "Who can become a #StartupSouth member?",
    a: "Our Community is open to founders, professionals, investors, operators, students, innovators and ecosystem builders interested in contributing to or benefiting from the innovation ecosystem.",
  },
  {
    q: "Do I need to be a founder to become a Premium Member?",
    a: "No. Whether you are building a business, growing your career or expanding your professional network, Premium Membership offers benefits to support your growth.",
  },
  {
    q: "Can I remain a Free Member?",
    a: "Yes. Free Membership remains available. You can upgrade to Premium whenever you are ready.",
  },
  {
    q: "Can I belong to more than one City Community?",
    a: "Free Members belong to the City Community where they live. Premium Members can join one additional City Community of their choice, subject to availability. Diaspora members may belong to their current City Community and one Nigerian City Community of their choice. A maximum of two City Communities applies, regardless of membership plan.",
  },
  {
    q: "What kind of opportunities will I receive?",
    a: "Curated opportunities may include funding, grants, accelerator programmes, fellowships, professional opportunities, business partnerships and other relevant ecosystem opportunities, alongside practical application tips.",
  },
  {
    q: "Does Premium Membership guarantee investor introductions or funding?",
    a: "No. Investor introductions are subject to founder qualification, venture readiness, investor interests and availability. Membership does not guarantee funding or investment.",
  },
  {
    q: "What are Office Hours?",
    a: "Office Hours are structured sessions designed to provide practical guidance, feedback and support. Premium Membership includes two 30-minute sessions per year.",
  },
  {
    q: "Are all #StartupSouth events free for Premium Members?",
    a: "No. Premium Members receive special discounts on selected premium events. Applicable discounts are communicated for each event.",
  },
  {
    q: "How do professional referral discounts work?",
    a: "Qualifying professionals receive preferential referral fees on eligible opportunities facilitated through #StartupSouth. Applicable terms and fees will be communicated before each referral.",
  },
  {
    q: "What is the difference between annual and quarterly membership?",
    a: "Both payment options offer the same Premium Membership plan. Annual Membership costs ₦150,000, while Quarterly Membership costs ₦40,000 every three months. Paying annually saves you ₦10,000 over a full year.",
  },
  {
    q: "Does my membership renew automatically?",
    a: "Yes. Your Premium Membership subscription renews automatically at the end of your selected billing period.",
  },
  {
    q: "Can I join from outside Nigeria?",
    a: "Yes. #StartupSouth is a global community open to members wherever they live.",
  },
];

function Icon({ name, className }: { name: string; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    className: className ?? "h-5 w-5",
  };
  switch (name) {
    case "sparkles":
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
        </svg>
      );
    case "network":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8 7.5l2.5 8M16 7.5l-2.5 8" />
        </svg>
      );
    case "compass":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m9 15 2.2-4.8L16 8l-2.2 4.8L9 15z" />
        </svg>
      );
    case "play":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M10 8.5l6 3.5-6 3.5z" />
        </svg>
      );
    case "ticket":
      return (
        <svg {...common}>
          <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z" />
          <path d="M13 6v12" strokeDasharray="2 3" />
        </svg>
      );
    case "badge":
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="5" />
          <path d="M9 14l-1.5 7 4.5-2 4.5 2L15 14" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "sun":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case "moon":
      return (
        <svg {...common}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      );
    case "monitor":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      );
    default:
      return null;
  }
}

function Check() {
  return (
    <span
      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[color:var(--brand-soft)] text-[color:var(--brand)]"
      aria-hidden
    >
      <svg viewBox="0 0 20 20" fill="none" className="h-3 w-3">
        <path
          d="M4 10.5l4 4 8-9"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted)
    return (
      <div className="h-9 w-24 rounded-full border border-[color:var(--border)]" />
    );
  const opts: { id: "light" | "dark" | "system"; icon: string }[] = [
    { id: "light", icon: "sun" },
    { id: "dark", icon: "moon" },
    { id: "system", icon: "monitor" },
  ];
  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elev)] p-1"
      role="tablist"
      aria-label="Theme"
    >
      {opts.map((o) => {
        const active = theme === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setTheme(o.id)}
            title={o.id}
            className={`grid h-7 w-7 place-items-center rounded-full transition ${active ? "bg-[color:var(--brand)] text-[color:var(--bg)]" : "text-[color:var(--text-muted)] hover:text-[color:var(--text)]"}`}
          >
            <Icon name={o.icon} className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}

/* Mobile-only theme control — bigger, labelled segmented options */
function MobileThemeControl() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return (
      <div className="h-[68px] rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-elev)]" />
    );
  }
  const opts: {
    id: "light" | "dark" | "system";
    icon: string;
    label: string;
  }[] = [
    { id: "light", icon: "sun", label: "Light" },
    { id: "dark", icon: "moon", label: "Dark" },
    { id: "system", icon: "monitor", label: "System" },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {opts.map((o) => {
        const active = theme === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => setTheme(o.id)}
            aria-pressed={active}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border py-3.5 text-xs font-semibold transition ${
              active
                ? "border-[color:var(--brand)] bg-[color:var(--brand-soft)] text-[color:var(--brand)]"
                : "border-[color:var(--border)] bg-[color:var(--bg-elev)] text-[color:var(--text-muted)] hover:border-[color:var(--brand)]/50"
            }`}
          >
            <Icon name={o.icon} className="h-5 w-5" />
            <span>{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* Animated hamburger — morphs between 3-line and X */
function Hamburger({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className="relative z-[60] grid h-10 w-10 place-items-center rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elev)] md:hidden"
    >
      <span className="relative block h-3.5 w-5">
        <span
          className={`absolute left-0 top-0 h-[1.5px] w-full rounded-full bg-[color:var(--text)] transition-all duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "top-1/2 -translate-y-1/2 rotate-45" : ""}`}
        />
        <span
          className={`absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-[color:var(--text)] transition-all duration-200 ease-out ${open ? "scale-x-0 opacity-0" : ""}`}
        />
        <span
          className={`absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-[color:var(--text)] transition-all duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""}`}
        />
      </span>
    </button>
  );
}

export default function Home() {
  const [cycle, setCycle] = useState<Cycle>("annual");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const checkoutHref = CHECKOUT[cycle];

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Sticky nav shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal-on-scroll
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock body scroll while mobile menu open + close on Escape
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Close menu when a link is clicked
  const closeMenu = () => setMenuOpen(false);

  const faqJsonLd = useMemo(
    () =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    [],
  );
  const orgJsonLd = useMemo(
    () =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "#StartupSouth",
        url: "https://www.startupsouth.org",
        logo: "https://www.startupsouth.org/logo.png",
        description:
          "A global innovation and startup ecosystem platform bridging frontier cities to opportunity.",
        sameAs: [
          "https://twitter.com/startupsouth",
          "https://linkedin.com/company/startupsouth",
        ],
      }),
    [],
  );
  const offersJsonLd = useMemo(
    () =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "#StartupSouth Premium Membership",
        description:
          "Premium access to curated opportunities, investor connections, expert guidance and exclusive member benefits.",
        offers: [
          {
            "@type": "Offer",
            price: "150000",
            priceCurrency: "NGN",
            name: "Annual",
            url: PAYSTACK_ANNUAL,
          },
          {
            "@type": "Offer",
            price: "40000",
            priceCurrency: "NGN",
            name: "Quarterly",
            url: PAYSTACK_QUARTERLY,
          },
        ],
      }),
    [],
  );

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[color:var(--bg)] pt-16 text-[color:var(--text)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: offersJsonLd }}
      />

      <div aria-hidden className="ambient-glow" />
      <div aria-hidden className="grid-pattern" />
      <div aria-hidden className="diag-pattern" />

      {/* Nav */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-[color:var(--border)] transition-all ${scrolled || menuOpen ? "bg-[color:var(--bg)]/90 backdrop-blur-xl" : "bg-[color:var(--bg)]/60 backdrop-blur-sm"}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
          <a
            href="#hero"
            className="flex items-center gap-2.5"
            onClick={closeMenu}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="#StartupSouth"
              className="h-7 w-auto dark:brightness-0 dark:invert"
            />
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${isActive ? "text-[color:var(--brand)]" : "text-[color:var(--text-muted)] hover:text-[color:var(--text)]"}`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[color:var(--brand)] transition-all ${isActive ? "opacity-100" : "opacity-0"}`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            <a
              href={checkoutHref}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-[color:var(--brand)] px-4 py-2 text-xs font-semibold text-[color:var(--bg)] transition hover:bg-[color:var(--brand-hover)] sm:inline-flex"
            >
              Become a Premium Member
            </a>
            <Hamburger open={menuOpen} onClick={() => setMenuOpen((v) => !v)} />
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu — everything collapses here */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 md:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        {/* Backdrop */}
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-[color:var(--bg)]/80 backdrop-blur-md transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        {/* Sliding drawer */}
        <div
          className={`absolute inset-x-0 top-16 bottom-0 flex flex-col overflow-y-auto border-t border-[color:var(--border)] bg-[color:var(--bg)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.32,1)] ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"}`}
        >
          <nav className="flex flex-1 flex-col px-6 py-8" aria-label="Mobile">
            <ul className="space-y-1">
              {NAV.map((item, i) => {
                const isActive = active === item.id;
                const delay = menuOpen ? `${60 + i * 40}ms` : "0ms";
                return (
                  <li
                    key={item.id}
                    style={{ transitionDelay: delay }}
                    className={`transition-all duration-300 ease-out ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-semibold transition ${isActive ? "bg-[color:var(--brand-soft)] text-[color:var(--brand)]" : "text-[color:var(--text)] hover:bg-[color:var(--bg-elev)]"}`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden
                        className={`grid h-7 w-7 place-items-center rounded-full border border-[color:var(--border)] transition ${isActive ? "border-[color:var(--brand)] text-[color:var(--brand)]" : "text-[color:var(--text-muted)] group-hover:border-[color:var(--brand)] group-hover:text-[color:var(--brand)]"}`}
                      >
                        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5">
                          <path
                            d="M4 10h12M10 4l6 6-6 6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Divider */}
            <div
              style={{
                transitionDelay: menuOpen ? `${60 + NAV.length * 40}ms` : "0ms",
              }}
              className={`mt-8 transition-all duration-300 ease-out ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
            >
              <p className="px-4 pb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                Appearance
              </p>
              <div className="px-4">
                <MobileThemeControl />
              </div>
            </div>

            <div
              style={{
                transitionDelay: menuOpen
                  ? `${60 + (NAV.length + 1) * 40}ms`
                  : "0ms",
              }}
              className={`mt-8 space-y-3 transition-all duration-300 ease-out ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
            >
              <a
                href={checkoutHref}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--brand)] px-6 py-3.5 text-sm font-semibold text-[color:var(--bg)] transition hover:bg-[color:var(--brand-hover)]"
              >
                Become a Premium Member
                <span aria-hidden>→</span>
              </a>
              <a
                href={FREE_JOIN}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                className="flex w-full items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elev)] px-6 py-3.5 text-sm font-semibold text-[color:var(--text)] transition hover:border-[color:var(--brand)]"
              >
                Join for Free
              </a>
            </div>
          </nav>
        </div>
      </div>

      {/* HERO */}
      <section
        id="hero"
        className="relative mx-auto max-w-7xl px-6 pb-20 pt-20 lg:pb-28 lg:pt-28"
      >
        <div className="mx-auto max-w-4xl text-center">
          {/*<span className="reveal chip-glow inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elev)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--brand)]">
            <span className="size-1.5 animate-pulse rounded-full bg-[color:var(--brand)]" />
            #StartupSouth Membership
          </span>*/}
          <h1
            className="reveal reveal-delay-1 mt-7 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Great Opportunities Shouldn&apos;t Depend on{" "}
            <span className="gradient-text">Where You Live.</span>
          </h1>
          <p className="reveal reveal-delay-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[color:var(--text-muted)]">
            Discover relevant opportunities, build valuable connections and
            access the knowledge and support you need to grow.
          </p>
          <p className="reveal reveal-delay-3 mx-auto mt-3 max-w-2xl text-sm text-[color:var(--text-muted)]">
            Join a global community of founders, professionals, investors,
            innovators and ecosystem builders.
          </p>
          <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={checkoutHref}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[color:var(--brand)] px-6 py-3 text-sm font-semibold text-[color:var(--bg)] transition hover:bg-[color:var(--brand-hover)]"
            >
              Become a Premium Member
              <span
                className="transition group-hover:translate-x-0.5"
                aria-hidden
              >
                →
              </span>
            </a>
            <a
              href={FREE_JOIN}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elev)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:border-[color:var(--brand)]"
            >
              Join for Free
            </a>
          </div>
          <p className="reveal mt-8 text-xs uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
            Over a decade of ecosystem leadership. Rooted in Africa. Connected
            globally.
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="relative border-y border-[color:var(--border)] bg-[color:var(--bg-elev)]/40 py-20 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1fr_1.2fr] md:items-start">
          <div className="reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand)]">
              About #StartupSouth
            </p>
            <h2
              className="mt-4 text-balance text-3xl font-semibold leading-tight md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Bridging Frontier Cities to Opportunity
            </h2>
          </div>
          <div className="reveal reveal-delay-1 space-y-4 text-base leading-relaxed text-[color:var(--text-muted)]">
            <p>
              #StartupSouth is a global innovation and startup ecosystem
              platform connecting founders, professionals, investors and
              innovators to capital, markets, knowledge, networks and
              opportunities.
            </p>
            <p>
              Rooted in Nigeria&apos;s South-South and South-East regions, we
              have spent over a decade championing innovation and ecosystem
              development. Today, our growing network of City, Sector and Campus
              Communities connects ambitious people across borders and
              industries.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand)]">
              Premium Membership Benefits
            </p>
            <h2
              className="reveal reveal-delay-1 mt-4 text-balance text-3xl font-semibold md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              More Than a Community. A Growth Advantage.
            </h2>
            <p className="reveal reveal-delay-2 mt-4 text-base leading-relaxed text-[color:var(--text-muted)]">
              Make more of your time, expand your network and pursue
              opportunities with greater confidence.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b, i) => (
              <div
                key={b.title}
                className={`reveal group relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-elev)]/70 p-7 transition hover:border-[color:var(--brand)]/50 ${i === 0 ? "lg:col-span-2" : ""}`}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[color:var(--brand)]/10 blur-2xl transition group-hover:bg-[color:var(--brand)]/25"
                />
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-[color:var(--border)] bg-[color:var(--brand-soft)] text-[color:var(--brand)]">
                  <Icon name={b.icon} />
                </span>
                <h3 className="mt-5 text-lg font-semibold leading-snug">
                  {b.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[color:var(--brand)]">
                  {b.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--text-muted)]">
                  {b.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="relative border-y border-[color:var(--border)] bg-[color:var(--bg-elev)]/40 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand)]">
              Membership Plans &amp; Pricing
            </p>
            <h2
              className="reveal reveal-delay-1 mt-4 text-balance text-3xl font-semibold md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Choose Your Membership
            </h2>
          </div>
          <div className="reveal mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Billing period"
              className="inline-flex rounded-full border border-[color:var(--border)] bg-[color:var(--bg)] p-1"
            >
              <button
                role="tab"
                aria-selected={cycle === "annual"}
                onClick={() => setCycle("annual")}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${cycle === "annual" ? "bg-[color:var(--brand)] text-[color:var(--bg)]" : "text-[color:var(--text-muted)] hover:text-[color:var(--text)]"}`}
              >
                Annual
                <span className="rounded-full bg-[color:var(--accent)] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[color:var(--bg)]">
                  Save ₦10,000
                </span>
              </button>
              <button
                role="tab"
                aria-selected={cycle === "quarterly"}
                onClick={() => setCycle("quarterly")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${cycle === "quarterly" ? "bg-[color:var(--brand)] text-[color:var(--bg)]" : "text-[color:var(--text-muted)] hover:text-[color:var(--text)]"}`}
              >
                Quarterly
              </button>
            </div>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="reveal flex flex-col rounded-3xl border border-[color:var(--border)] bg-[color:var(--bg-elev)] p-8">
              <h3 className="text-xl font-semibold">Free Membership</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-tight">
                  ₦0
                </span>
              </div>
              <p className="mt-3 text-sm text-[color:var(--text-muted)]">
                Connect, learn and participate.
              </p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {FREE_FEATURES.map((f) => (
                  <li key={f} className="flex gap-3 text-[color:var(--text)]">
                    <Check />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={FREE_JOIN}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:border-[color:var(--brand)]"
              >
                Join for Free
              </a>
            </div>
            <div className="reveal reveal-delay-1 relative flex flex-col overflow-hidden rounded-3xl border border-[color:var(--brand)]/40 bg-gradient-to-b from-[color:var(--brand-soft)] to-[color:var(--bg-elev)] p-8 shadow-[0_30px_100px_-20px_color-mix(in_srgb,var(--brand)_40%,transparent)]">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[color:var(--brand)]/25 blur-3xl"
              />
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Premium Membership</h3>
                <span className="rounded-full bg-[color:var(--accent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[color:var(--bg)]">
                  Most Popular
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight">
                  {PRICE[cycle]}
                </span>
                <span className="text-sm text-[color:var(--text-muted)]">
                  {PERIOD[cycle]}
                </span>
              </div>
              <p className="mt-2 text-sm text-[color:var(--text-muted)]">
                {cycle === "annual" ? (
                  <>
                    Or ₦40,000 / Quarter — save ₦10,000 when you pay annually.
                  </>
                ) : (
                  <>
                    ₦40,000 every three months. Upgrade to annual and save
                    ₦10,000.
                  </>
                )}
              </p>
              <div className="mt-6 border-t border-[color:var(--border)] pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand)]">
                  Everything in Free Membership, plus:
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  {PREMIUM_FEATURES.map((f) => (
                    <li key={f} className="flex gap-3 text-[color:var(--text)]">
                      <Check />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={checkoutHref}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[color:var(--brand)] px-6 py-3.5 text-sm font-semibold text-[color:var(--bg)] transition hover:bg-[color:var(--brand-hover)]"
              >
                Become a Premium Member
                <span
                  className="transition group-hover:translate-x-0.5"
                  aria-hidden
                >
                  →
                </span>
              </a>
            </div>
          </div>
          <p className="reveal mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-[color:var(--text-muted)]">
            Subscriptions renew automatically at the end of the selected billing
            period. Qualification requirements apply to investor connections and
            professional referrals. City Community access is subject to
            membership guidelines.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand)]">
              Frequently Asked Questions
            </p>
            <h2
              className="reveal reveal-delay-1 mt-4 text-balance text-3xl font-semibold md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Answers before you join.
            </h2>
          </div>
          <div className="reveal mt-12 divide-y divide-[color:var(--border)] overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-elev)]/60">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[color:var(--bg-elev)]"
                  >
                    <span className="text-sm font-semibold md:text-base">
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[color:var(--border)] text-[color:var(--brand)] transition ${open ? "rotate-45 bg-[color:var(--brand-soft)]" : ""}`}
                    >
                      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5">
                        <path
                          d="M10 4v12M4 10h12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  {open ? (
                    <div className="px-6 pb-6 text-sm leading-relaxed text-[color:var(--text-muted)]">
                      {f.a}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative border-t border-[color:var(--border)] bg-gradient-to-b from-[color:var(--bg)] to-[color:var(--bg-elev)] py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2
            className="reveal text-balance text-3xl font-semibold md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Put Yourself Closer to{" "}
            <span className="gradient-text">Opportunity.</span>
          </h2>
          <p className="reveal reveal-delay-1 mt-4 text-lg text-[color:var(--text-muted)]">
            Discover. Connect. Grow.
          </p>
          <p className="reveal reveal-delay-2 mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[color:var(--text-muted)]">
            Take the next step towards building valuable relationships and
            accessing opportunities that support your ambitions.
          </p>
          <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={checkoutHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[color:var(--brand)] px-6 py-3 text-sm font-semibold text-[color:var(--bg)] transition hover:bg-[color:var(--brand-hover)]"
            >
              Become a Premium Member
            </a>
            <a
              href={FREE_JOIN}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elev)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:border-[color:var(--brand)]"
            >
              Join for Free
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[color:var(--border)] bg-[color:var(--bg-elev)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
          <div className="md:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="#StartupSouth"
              className="h-7 w-auto dark:brightness-0 dark:invert"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[color:var(--text-muted)]">
              Bridging Frontier Cities to Opportunity. A global innovation and
              startup ecosystem platform rooted in Africa.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm text-[color:var(--text-muted)]">
              <li>
                <a
                  href="#about"
                  className="transition hover:text-[color:var(--text)]"
                >
                  About #StartupSouth
                </a>
              </li>
              <li>
                <a
                  href="#benefits"
                  className="transition hover:text-[color:var(--text)]"
                >
                  Premium Benefits
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="transition hover:text-[color:var(--text)]"
                >
                  Membership Plans
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="transition hover:text-[color:var(--text)]"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Community</h3>
            <ul className="mt-3 space-y-2 text-sm text-[color:var(--text-muted)]">
              <li>
                <a
                  href={FREE_JOIN}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[color:var(--text)]"
                >
                  Join for Free
                </a>
              </li>
              <li>
                <a
                  href={checkoutHref}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[color:var(--text)]"
                >
                  Become a Premium Member
                </a>
              </li>
              <li>
                <a
                  href="https://www.startupsouth.org"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[color:var(--text)]"
                >
                  startupsouth.org
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[color:var(--border)] px-6 py-6 text-center text-xs text-[color:var(--text-muted)]">
          © {new Date().getFullYear()} #StartupSouth. Bridging Frontier Cities
          to Opportunity. Test environment — no real charges.
        </div>
      </footer>
    </main>
  );
}
