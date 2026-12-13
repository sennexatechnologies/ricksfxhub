import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  Crosshair,
  Grid2X2,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import {
  learningPaths,
  legalNav,
  nav,
  riskNotice,
  siteUrl,
  type Article,
  type LearningPath,
} from "./content";

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Ricksfxhub home">
      <span className="brand-icon">
        <ChartNoAxesCombined size={20} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span>
        Ricks<span>fx</span>hub<span className="brand-period">.</span>
      </span>
    </Link>
  );
}

export function Action({
  to,
  children,
  kind = "primary",
  external = false,
}: {
  to: string;
  children: ReactNode;
  kind?: "primary" | "secondary" | "light" | "outline-light" | "text";
  external?: boolean;
}) {
  const content = (
    <>
      {children}
      {external ? (
        <ArrowUpRight size={17} aria-hidden="true" />
      ) : (
        <ArrowRight size={17} aria-hidden="true" />
      )}
    </>
  );
  return external ? (
    <a className={`action action-${kind}`} href={to} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link className={`action action-${kind}`} to={to}>
      {content}
    </Link>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [educationOpen, setEducationOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const education = useRef<HTMLDivElement>(null);
  const educationTrigger = useRef<HTMLButtonElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    setMobileOpen(false);
    setEducationOpen(false);
  }, [pathname]);
  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (educationOpen) {
        setEducationOpen(false);
        educationTrigger.current?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        mobileTrigger.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (!education.current?.contains(event.target as Node)) setEducationOpen(false);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
    };
  }, [educationOpen, mobileOpen]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <Brand />
        <nav aria-label="Main navigation" className="desktop-nav">
          {nav.map(([to, label]) =>
            to !== "/education" ? (
              <NavLink key={to} to={to} end={to === "/"}>
                {label}
              </NavLink>
            ) : (
              <div
                key={to}
                className="nav-education"
                ref={education}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setEducationOpen(false);
                }}
              >
                <NavLink to={to} onClick={() => setEducationOpen(false)}>
                  {label}
                </NavLink>
                <button
                  ref={educationTrigger}
                  type="button"
                  aria-label="Toggle education topics"
                  aria-expanded={educationOpen}
                  aria-controls="education-nav"
                  onClick={() => setEducationOpen(!educationOpen)}
                >
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
                {educationOpen && (
                  <div className="dropdown" id="education-nav">
                    <Link to="/education" onClick={() => setEducationOpen(false)}>
                      All learning paths <ArrowUpRight size={14} />
                    </Link>
                    {learningPaths.slice(0, 3).map((topic) => (
                      <Link
                        key={topic.slug}
                        to={`/education/${topic.slug}`}
                        onClick={() => setEducationOpen(false)}
                      >
                        {topic.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
        </nav>
        <div className="header-cta">
          <Action to="/education">Explore our programmes</Action>
        </div>
        <button
          type="button"
          className="mobile-toggle"
          ref={mobileTrigger}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>
      {mobileOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Main navigation">
          <div className="shell">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={() => setMobileOpen(false)}>
                {label}
                <ChevronRight size={16} aria-hidden="true" />
              </NavLink>
            ))}
            <Action to="/education">Explore our programmes</Action>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              Forex education, trading strategies and market insights. Built around knowledge,
              discipline and an understanding of risk.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            {nav.slice(1, 5).map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h2>Get involved</h2>
            <Link to="/community">Community</Link>
            <Link to="/contact">Connect with Ricks</Link>
            <Link to="/contact?topic=mentorship">Mentorship enquiries</Link>
          </div>
          <div>
            <h2>Important information</h2>
            {legalNav.map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-risk">
          <ShieldCheck size={18} aria-hidden="true" />
          <p>
            {riskNotice} <Link to="/risk-disclosure">Read the full disclosure.</Link>
          </p>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ricksfxhub.</span>
          <span>Education first. Always.</span>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function Seo({
  title,
  description,
  noIndex = false,
  schema,
}: {
  title: string;
  description: string;
  noIndex?: boolean;
  schema?: Record<string, unknown>;
}) {
  const { pathname } = useLocation();
  const base = new URL(import.meta.env.BASE_URL, window.location.origin).pathname.replace(
    /\/$/,
    "",
  );
  const origin = siteUrl?.origin ?? window.location.origin;
  const url = `${origin}${siteUrl ? "" : base}${pathname}`;
  const fullTitle = `${title} | Ricksfxhub`;
  useEffect(() => {
    document.title = fullTitle;
    const meta = (attribute: "name" | "property", key: string, value: string) => {
      const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      const node = existing ?? document.createElement("meta");
      node.setAttribute(attribute, key);
      node.content = value;
      if (!existing) document.head.append(node);
    };
    meta("name", "description", description);
    meta("property", "og:url", url);
    meta("property", "og:type", schema ? "article" : "website");
    meta("property", "og:site_name", "Ricksfxhub");
    meta("property", "og:title", fullTitle);
    meta("property", "og:description", description);
    meta("property", "og:image", `${origin}${siteUrl ? "" : base}/social-card.png`);
  }, [description, fullTitle, origin, base, schema, url]);
  return (
    <>
      {noIndex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={url} />
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            mainEntityOfPage: url,
            ...schema,
          }).replace(/</g, "\\u003c")}
        </script>
      )}
    </>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span aria-hidden="true" />
      {children}
    </div>
  );
}

export function SectionHeading({
  label,
  title,
  description,
  action,
}: {
  label: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Breadcrumbs({ parent, current }: { parent?: [string, string]; current: string }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <ChevronRight size={13} aria-hidden="true" />
      {parent && (
        <>
          <Link to={parent[0]}>{parent[1]}</Link>
          <ChevronRight size={13} aria-hidden="true" />
        </>
      )}
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function PageHero({
  label,
  title,
  summary,
  current,
  parent,
  children,
}: {
  label: string;
  title: ReactNode;
  summary: string;
  current: string;
  parent?: [string, string];
  children?: ReactNode;
}) {
  return (
    <section className="page-hero blueprint">
      <div className="shell">
        <Breadcrumbs parent={parent} current={current} />
        <div className={`page-hero-grid${children ? " has-visual" : ""}`}>
          <div>
            <Eyebrow>{label}</Eyebrow>
            <h1>{title}</h1>
            <p>{summary}</p>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="notice">
      <CircleAlert size={18} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

const principles = [
  {
    icon: BookOpen,
    title: "Structured Education",
    text: "Build a clear understanding of forex, one concept at a time.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Market Understanding",
    text: "Learn to read price, structure and context with greater clarity.",
  },
  {
    icon: ShieldCheck,
    title: "Risk & Discipline",
    text: "Put risk awareness and thoughtful decision-making before outcomes.",
  },
];

export function Principles() {
  return (
    <div className="principle-grid">
      {principles.map(({ icon: Icon, title, text }, index) => (
        <div className="principle" key={title}>
          <div className="principle-top">
            <span className="tile-icon">
              <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="index-number">0{index + 1}</span>
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

const visuals = { grid: Grid2X2, chart: ChartNoAxesCombined, shield: ShieldCheck };
export function PathCard({ item, index }: { item: LearningPath; index: number }) {
  const Icon = visuals[item.visual];
  return (
    <Link className={`path-card path-${item.visual}`} to={`/education/${item.slug}`}>
      <div className="path-art" aria-hidden="true">
        <span className="path-art-grid" />
        <span className="path-orbit" />
        <span className="path-index">/{String(index + 1).padStart(2, "0")}</span>
        <Icon size={48} strokeWidth={1.15} />
      </div>
      <div className="path-body">
        <span className="micro-label">
          {item.level}
          {!item.programme && " · LEARNING TOPIC"}
        </span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="path-link">
          {item.programme ? "View programme" : "Explore topic"}{" "}
          <ArrowUpRight size={17} aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}

export function FinalCTA({
  title = (
    <>
      Your next step starts
      <br />
      with knowledge.
    </>
  ),
  description = "Find the right starting point for your market education journey.",
  label = "TAKE THE NEXT STEP",
}: {
  title?: ReactNode;
  description?: string;
  label?: string;
}) {
  return (
    <section className="final-section">
      <div className="shell final-inner">
        <div>
          <Eyebrow>{label}</Eyebrow>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="actions">
          <Action to="/education" kind="light">
            Explore our programmes
          </Action>
          <Action to="/contact" kind="outline-light">
            Connect with Ricks
          </Action>
        </div>
      </div>
    </section>
  );
}

export function OrbitArt({ children }: { children?: ReactNode }) {
  return (
    <div className="orbit-art" aria-hidden="true">
      <span />
      <span />
      <span />
      <div>{children ?? <Crosshair size={45} strokeWidth={1.15} />}</div>
    </div>
  );
}

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));

export function ArticleCard({ item, featured = false }: { item: Article; featured?: boolean }) {
  return (
    <Link
      className={`article-card${featured ? " featured" : ""}`}
      to={`/market-insights/${item.slug}`}
    >
      <div className="article-image">
        {item.image ? (
          <img src={item.image.src} alt={item.image.alt} loading="lazy" />
        ) : (
          <OrbitArt>
            <BookOpen size={35} strokeWidth={1.2} />
          </OrbitArt>
        )}
      </div>
      <div className="article-info">
        <span className="micro-label">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.excerpt}</p>
        <span className="article-meta">
          {item.author} · <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time> ·{" "}
          {item.readingMinutes} min read
        </span>
        <span className="path-link">
          Read article <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

const candleCloses = [
  159, 151, 135, 147, 156, 140, 125, 110, 117, 100, 88, 106, 122, 140, 128, 109, 117, 135, 147, 128,
  122, 102, 86, 94, 69, 81, 65, 51, 63, 77, 64, 52, 36, 42, 26, 33, 15,
];
const candles = candleCloses.map((close, i) => ({
  close: close + 12,
  open: (candleCloses[i - 1] ?? 172) + 12 + (i % 3 === 0 ? -3 : 2),
  x: 14 + i * 12.2,
  volume: 6 + ((i * 17) % 29) + (i % 7 === 0 ? 8 : 0),
}));

export function MarketChart() {
  const id = useId();
  return (
    <figure
      className="market-card"
      aria-label="Market structure illustration with synthetic candlesticks. This is not live market data."
    >
      <div className="chart-header">
        <div className="chart-ident">
          <span className="tile-icon">
            <ChartNoAxesCombined size={19} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <strong>Market Structure</strong>
            <small>
              EUR / USD <i /> 4H
            </small>
          </div>
        </div>
        <span className="chart-badge">
          <span /> ILLUSTRATIVE
        </span>
      </div>
      <div className="chart-plot">
        <svg viewBox="0 0 526 247" aria-hidden="true">
          <defs>
            <linearGradient id={id} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
              <stop stopColor="#2764ea" stopOpacity=".10" />
              <stop offset="1" stopColor="#2764ea" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[14, 53, 92, 131, 170, 209].map((y) => (
            <path key={y} d={`M0 ${y}H467`} stroke="#e9eef6" />
          ))}
          {[0, 77, 155, 233, 310, 388, 467].map((x) => (
            <path key={x} d={`M${x} 14V210`} stroke="#e9eef6" />
          ))}
          <path
            d="M0 179 C43 174 54 151 85 153 S135 111 163 122 S215 165 247 157 S280 139 311 117 S341 96 370 98 S415 100 468 55 V209H0Z"
            fill={`url(#${id})`}
          />
          <path
            d="M0 179 C43 174 54 151 85 153 S135 111 163 122 S215 165 247 157 S280 139 311 117 S341 96 370 98 S415 100 468 55"
            fill="none"
            stroke="#497bea"
            strokeOpacity=".62"
            strokeWidth="1.5"
          />
          {candles.map(({ close, open, x, volume }, i) => {
            const color = close < open ? "#23a48d" : "#e57a83";
            return (
              <g key={x}>
                <rect
                  x={x - 3.6}
                  y={209 - volume}
                  width="7.2"
                  height={volume}
                  rx="1"
                  fill={color}
                  opacity=".23"
                />
                <path
                  d={`M${x} ${Math.min(close, open) - 4 - ((i * 7) % 8)}V${Math.max(close, open) + 5 + ((i * 3) % 8)}`}
                  stroke={color}
                  strokeWidth="1.25"
                />
                <rect
                  x={x - 3.5}
                  y={Math.min(close, open)}
                  width="7"
                  height={Math.max(2, Math.abs(close - open))}
                  rx="1"
                  fill={color}
                />
              </g>
            );
          })}
          <path d="M0 27H467" stroke="#235eea" strokeOpacity=".55" strokeDasharray="4 4" />
          <rect x="470" y="18" width="55" height="18" rx="3" fill="#2058e8" />
          <g className="svg-label">
            {["1.0900", "1.0850", "1.0800", "1.0750", "1.0700"].map((text, i) => (
              <text key={text} x="481" y={56 + i * 39}>
                {text}
              </text>
            ))}
            {["MON", "TUE", "WED", "THU", "FRI"].map((text, i) => (
              <text key={text} x={13 + 107 * i} y="233">
                {text}
              </text>
            ))}
            <text x="497" y="30.5" textAnchor="middle" fill="#fff">
              1.0932
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="chart-footer">
        <span>
          <i className="chart-dot green" /> Bullish
        </span>
        <span>
          <i className="chart-dot red" /> Bearish
        </span>
        <span className="chart-footnote">EDUCATIONAL VISUALISATION</span>
      </figcaption>
    </figure>
  );
}
