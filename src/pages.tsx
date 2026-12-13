import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  GraduationCap,
  Mail,
  MessageCircle,
  Quote,
  Search,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { Link, useLocation, useParams, useSearchParams } from "react-router";
import {
  Action,
  ArticleCard,
  Eyebrow,
  FinalCTA,
  formatDate,
  Notice,
  OrbitArt,
  PageHero,
  PathCard,
  Principles,
  SectionHeading,
  Seo,
} from "./components";
import {
  communityChannels,
  founder,
  insightCategories,
  learningPaths,
  legalContent,
  pageMeta,
  publishedArticles,
  secureUrl,
  testimonials,
  whatsAppLink,
} from "./content";

function Metadata({ path }: { path: string }) {
  const [title, description] = pageMeta[path];
  return <Seo title={title} description={description} />;
}

export function About() {
  return (
    <>
      <Metadata path="/about" />
      <PageHero
        current="About Ricks"
        label="THE PEOPLE & PURPOSE"
        title={
          <>
            Understanding the markets. <em>Building the mindset.</em>
          </>
        }
        summary="Ricksfxhub is focused on financial education: understanding how markets work, developing technical knowledge and making risk part of the conversation from the start."
      >
        <OrbitArt />
      </PageHero>
      <section className="section">
        <div className="shell feature-grid">
          <div className={`portrait${founder.photo ? " has-image" : ""}`}>
            {founder.photo ? (
              <img src={founder.photo.src} alt={founder.photo.alt} loading="lazy" />
            ) : (
              <>
                <OrbitArt />
                <span>FOUNDER PROFILE</span>
              </>
            )}
          </div>
          <div>
            <Eyebrow>BEHIND RICKSFXHUB</Eyebrow>
            <h2>{founder.name || "Meet the founder."}</h2>
            {founder.sections.length ? (
              founder.sections.map(({ title, text }) => (
                <div className="copy-block" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))
            ) : (
              <p>Ricks’s biography and official photography have not been published yet.</p>
            )}
            <Action to="/contact" kind="text">
              Connect with Ricks
            </Action>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="shell">
          <SectionHeading label="EDUCATIONAL PRINCIPLES" title="What we focus on." />
          <Principles />
        </div>
      </section>
      <FinalCTA title="Ready to develop your understanding of the markets?" />
    </>
  );
}

export function Education() {
  const [level, setLevel] = useState("All topics");
  const levels = ["All topics", ...new Set(learningPaths.map((path) => path.level))];
  const featured =
    level === "All topics" ? learningPaths : learningPaths.filter((path) => path.level === level);
  const confirmed = learningPaths.filter((path) => path.programme);
  return (
    <>
      <Metadata path="/education" />
      <PageHero
        current="Education"
        label="RICKSFXHUB EDUCATION"
        title={
          <>
            Build your knowledge. <em>Strengthen your approach.</em>
          </>
        }
        summary="Start with the foundations, study how prices move, and learn to consider risk before making decisions."
      >
        <OrbitArt>
          <GraduationCap size={55} strokeWidth={1.15} />
        </OrbitArt>
      </PageHero>
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="THE LEARNING DIRECTORY"
            title="Explore learning paths."
            description="Choose a topic based on what you want to understand better."
          />
          {!confirmed.length && (
            <Notice>
              These are learning topics, not active programmes. Enrolment, delivery details and
              pricing have not been announced.
            </Notice>
          )}
          <div className="filters" role="group" aria-label="Filter learning paths">
            {levels.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={level === item}
                onClick={() => setLevel(item)}
              >
                {item.toLowerCase()}
              </button>
            ))}
          </div>
          <div className="card-grid">
            {featured.map((item) => (
              <PathCard key={item.slug} item={item} index={learningPaths.indexOf(item)} />
            ))}
          </div>
          {confirmed.length > 1 && (
            <div className="comparison">
              <h2>Compare programmes</h2>
              <div className="table-scroll">
                <table>
                  <caption className="sr-only">Confirmed programmes</caption>
                  <thead>
                    <tr>
                      <th scope="col">Programme</th>
                      <th scope="col">Level</th>
                      <th scope="col">Audience</th>
                      <th scope="col">Format</th>
                      <th scope="col">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {confirmed.map((item) => (
                      <tr key={item.slug}>
                        <th scope="row">
                          <Link to={`/education/${item.slug}`}>{item.title}</Link>
                        </th>
                        <td>{item.level}</td>
                        <td>{item.audience}</td>
                        <td>{item.programme?.format}</td>
                        <td>{item.programme?.duration || "Not announced"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
      <FinalCTA
        title="Find a starting point that fits."
        description="Explore a learning topic or ask about education and mentorship."
      />
    </>
  );
}

export function ProgrammeDetail() {
  const { slug } = useParams();
  const item = learningPaths.find((path) => path.slug === slug);
  if (!item) return <NotFound />;
  const programme = item.programme;
  return (
    <>
      <Seo title={item.title} description={item.description} />
      <PageHero
        current={item.title}
        parent={["/education", "Education"]}
        label={programme ? "EDUCATION PROGRAMME" : "LEARNING TOPIC"}
        title={item.title}
        summary={item.description}
      >
        <OrbitArt>
          <BookOpen size={54} strokeWidth={1.1} />
        </OrbitArt>
      </PageHero>
      <section className="section">
        <div className="shell detail-grid">
          <div>
            <Eyebrow>THE LEARNING PATH</Eyebrow>
            <h2>What to focus on.</h2>
            <div className="objective-list">
              {item.objectives.map((text, index) => (
                <div key={text}>
                  <span>0{index + 1}</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <div className="copy-block">
              <h3>Who this is for</h3>
              <p>{item.audience}</p>
            </div>
            {programme?.faq?.length ? (
              <div className="copy-block">
                <h3>Frequently asked questions</h3>
                {programme.faq.map(({ question, answer }) => (
                  <details className="faq" key={question}>
                    <summary>{question}</summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            ) : null}
          </div>
          <aside className="side-card">
            <Eyebrow>{item.level}</Eyebrow>
            <h3>{programme ? "Programme at a glance" : "Interested in this topic?"}</h3>
            {programme ? (
              <dl>
                {(
                  [
                    ["Delivery", programme.format],
                    ["Duration", programme.duration],
                    ["Price", programme.price],
                    ["Resources", programme.resources],
                  ] as const
                ).map(
                  ([key, value]) =>
                    value && (
                      <div key={key}>
                        <dt>{key}</dt>
                        <dd>{value}</dd>
                      </div>
                    ),
                )}
              </dl>
            ) : (
              <p>
                This is a learning topic. Programme delivery, pricing and availability have not been
                confirmed.
              </p>
            )}
            <Action to={`/contact?topic=${item.slug}`}>Ask about this topic</Action>
            <p className="side-note">An enquiry does not guarantee enrolment or acceptance.</p>
          </aside>
        </div>
      </section>
    </>
  );
}

export function Insights() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const published = publishedArticles();
  const results = published.filter(
    (item) =>
      (category === "All categories" || category === item.category) &&
      `${item.title} ${item.excerpt} ${item.category} ${item.author}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Metadata path="/market-insights" />
      <PageHero
        current="Market Insights"
        label="THE EDITORIAL DESK"
        title={
          <>
            Markets, <em>in context.</em>
          </>
        }
        summary="An editorial hub for forex education, market perspectives, risk awareness and the psychology behind decisions."
      >
        <OrbitArt>
          <BookOpen size={54} strokeWidth={1.15} />
        </OrbitArt>
      </PageHero>
      <section className="section">
        <div className="shell">
          <SectionHeading label="THE LIBRARY" title="Explore insights." />
          <div className="search-controls">
            <label>
              <span className="sr-only">Search insights</span>
              <Search size={19} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search articles"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label>
              <span className="sr-only">Article category</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {["All categories", ...insightCategories].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          {results.length ? (
            <div className="article-grid">
              {results.map((item, index) => (
                <ArticleCard
                  key={item.slug}
                  item={item}
                  featured={index === 0 && !query && category === "All categories"}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state" aria-live="polite">
              <span className="tile-icon">
                <BookOpen size={25} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3>{published.length ? "No matching articles." : "No articles published yet."}</h3>
              <p>
                {published.length
                  ? "Try a different search or choose another category."
                  : "Explore the education directory for foundational learning topics while the editorial library is being prepared."}
              </p>
              {published.length ? (
                <button
                  className="action action-secondary"
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All categories");
                  }}
                >
                  Reset filters
                </button>
              ) : (
                <Action to="/education" kind="secondary">
                  Explore education
                </Action>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function ArticleDetail() {
  const { slug } = useParams();
  const published = publishedArticles();
  const item = published.find((article) => article.slug === slug);
  const [shareStatus, setShareStatus] = useState("");
  if (!item) return <NotFound />;
  const related = published.filter((article) => item.related?.includes(article.slug));
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: item?.title, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus("Link copied.");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError"))
        setShareStatus("Could not share. You can copy the address from your browser.");
    }
  }
  return (
    <>
      <Seo
        title={item.title}
        description={item.excerpt}
        schema={{
          "@type": "Article",
          headline: item.title,
          description: item.excerpt,
          datePublished: item.publishedAt,
          author: { "@type": "Person", name: item.author },
          ...(item.image && { image: item.image.src }),
        }}
      />
      <PageHero
        current={item.title}
        parent={["/market-insights", "Market Insights"]}
        label={item.category}
        title={item.title}
        summary={item.excerpt}
      />
      <article className="section">
        <div className="shell article-shell">
          <div className="article-bar">
            <p>
              {item.author} ·{" "}
              <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time> ·{" "}
              {item.readingMinutes} min read
            </p>
            <button type="button" className="action action-secondary" onClick={share}>
              Share article <ArrowUpRight size={16} />
            </button>
            <span className="sr-only" role="status">
              {shareStatus}
            </span>
          </div>
          {item.image && (
            <img className="article-cover" src={item.image.src} alt={item.image.alt} />
          )}
          {item.sections.length > 3 && (
            <nav className="article-toc" aria-label="In this article">
              <strong>In this article</strong>
              <ol>
                {item.sections.map((section, index) => (
                  <li key={index}>
                    <a href={`#article-section-${index + 1}`}>{section.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {item.sections.map((section, index) => (
            <section id={`article-section-${index + 1}`} className="copy-block" key={index}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          ))}
          <Action to="/education" kind="secondary">
            Explore education
          </Action>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section tinted">
          <div className="shell">
            <SectionHeading label="KEEP READING" title="Related articles." />
            <div className="article-grid">
              {related.map((article) => (
                <ArticleCard key={article.slug} item={article} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function Results() {
  const approved = testimonials.filter((item) => item.approved);
  return (
    <>
      <Metadata path="/results" />
      <PageHero
        current="Results & Testimonials"
        label="LEARNER EXPERIENCES"
        title={
          <>
            Real experiences. <em>Shared responsibly.</em>
          </>
        }
        summary="Educational feedback can help people understand a learning experience. It should never be mistaken for evidence of trading performance."
      >
        <OrbitArt>
          <Quote size={52} strokeWidth={1.15} />
        </OrbitArt>
      </PageHero>
      <section className="section">
        <div className="shell">
          <SectionHeading label="STUDENT PERSPECTIVES" title="What learners say." />
          {approved.length ? (
            <div className="card-grid">
              {approved.map((item, index) => (
                <figure className="side-card" key={index}>
                  <Quote size={25} aria-hidden="true" />
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>
                    {item.photo && (
                      <img
                        className="testimonial-photo"
                        src={item.photo.src}
                        alt={item.photo.alt}
                        loading="lazy"
                      />
                    )}
                    {item.attribution}
                    {item.programme && ` · ${item.programme}`}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="tile-icon">
                <Quote size={24} aria-hidden="true" />
              </span>
              <h3>No testimonials have been published.</h3>
              <p>Only approved learner feedback will appear here.</p>
              <Action to="/about" kind="secondary">
                Read about our approach
              </Action>
            </div>
          )}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

export function Community() {
  const channels = communityChannels.flatMap((item) => {
    const url = secureUrl(item.url);
    return url ? [{ ...item, url: url.href }] : [];
  });
  return (
    <>
      <Metadata path="/community" />
      <PageHero
        current="Community"
        label="LEARN TOGETHER"
        title={
          <>
            Learn. Connect. <em>Grow your market knowledge.</em>
          </>
        }
        summary="Your journey towards a deeper understanding of the financial markets starts with the right community."
      >
        <OrbitArt>
          <UsersRound size={55} strokeWidth={1.1} />
        </OrbitArt>
      </PageHero>
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="WAYS TO CONNECT"
            title="Find your next step."
            description="Community participation is for learning and discussion. It does not guarantee signals, profits or investment returns."
          />
          {channels.length ? (
            <div className="card-grid">
              {channels.map((item) => (
                <div className="side-card" key={item.url}>
                  <Eyebrow>{item.kind}</Eyebrow>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <p>{item.participation}</p>
                  <Action to={item.url} external>
                    Open channel
                  </Action>
                </div>
              ))}
            </div>
          ) : (
            <div className="editorial-empty">
              <div className="editorial-visual">
                <OrbitArt>
                  <UsersRound size={48} strokeWidth={1.15} />
                </OrbitArt>
              </div>
              <div className="editorial-copy">
                <Eyebrow>COMMUNITY CHANNELS</Eyebrow>
                <h3>Community links aren’t available yet.</h3>
                <p>Verified participation details will be listed here when available.</p>
                <Action to="/education" kind="text">
                  Explore learning topics
                </Action>
              </div>
            </div>
          )}
        </div>
      </section>
      <FinalCTA
        title="Start with education."
        description="Explore learning topics or find out how to enquire about mentorship."
      />
    </>
  );
}

type Field = "name" | "email" | "phone" | "topic" | "message" | "consent";
const enquiries = [
  ["general", "General enquiry"],
  ["mentorship", "Mentorship"],
  ["consultation", "Consultation"],
  ["community", "Community"],
  ...learningPaths.map((item) => [item.slug, item.title]),
];
function EnquiryForm({ initialTopic }: { initialTopic: string }) {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [checked, setChecked] = useState(false);
  const [topic, setTopic] = useState(initialTopic);
  function validate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: Field) => String(data.get(key) ?? "").trim();
    const next: typeof errors = {};
    if (!value("name")) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")))
      next.email = "Enter a valid email address.";
    const phone = value("phone");
    if (phone && (!/^\+?[\d(). -]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))))
      next.phone = "Enter a valid phone number, including country code if needed.";
    if (!enquiries.some(([key]) => key === value("topic"))) next.topic = "Choose a topic.";
    if (value("message").length < 10) next.message = "Enter a message of at least 10 characters.";
    if (!data.has("consent")) next.consent = "Acknowledge the privacy notice to continue.";
    setErrors(next);
    const first = Object.keys(next)[0];
    setChecked(!first);
    if (first) document.getElementById(`enquiry-${first}`)?.focus();
  }
  const attrs = (field: Field) => ({
    id: `enquiry-${field}`,
    name: field,
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });
  const error = (field: Field) =>
    errors[field] && (
      <span className="field-error" id={`${field}-error`}>
        {errors[field]}
      </span>
    );
  return (
    <form
      className="enquiry-form"
      onSubmit={validate}
      onChange={() => setChecked(false)}
      noValidate
    >
      <Eyebrow>ENQUIRY FORM PREVIEW</Eyebrow>
      <h2>Make an enquiry.</h2>
      <Notice>
        Online submissions are not enabled. This form checks your details locally; nothing is sent
        or saved. Use sample details if you’re trying it out.
      </Notice>
      <div className="form-grid">
        <label>
          Full name
          <input
            {...attrs("name")}
            autoComplete="off"
            placeholder="Your name"
            required
            maxLength={100}
          />
          {error("name")}
        </label>
        <label>
          Email address
          <input
            {...attrs("email")}
            type="email"
            autoComplete="off"
            placeholder="you@example.com"
            required
            maxLength={254}
          />
          {error("email")}
        </label>
        <label>
          WhatsApp number <span>(optional)</span>
          <input
            {...attrs("phone")}
            type="tel"
            autoComplete="off"
            placeholder="+00 000 000 0000"
            maxLength={32}
          />
          {error("phone")}
        </label>
        <label>
          Area of interest
          <select
            {...attrs("topic")}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          >
            <option value="">Choose a topic</option>
            {enquiries.map(([key, text]) => (
              <option key={key} value={key}>
                {text}
              </option>
            ))}
          </select>
          {error("topic")}
        </label>
      </div>
      <label>
        Enquiry message
        <textarea
          {...attrs("message")}
          rows={5}
          placeholder="Tell us what you’d like to learn about."
          required
          maxLength={2000}
        />
        {error("message")}
      </label>
      <div className="consent-row">
        <input {...attrs("consent")} type="checkbox" required />
        <div>
          <label htmlFor="enquiry-consent">
            I’ve read the <Link to="/privacy">Privacy Policy</Link> and understand this is a
            preview.
          </label>
          {error("consent")}
        </div>
      </div>
      <button className="action action-primary" type="submit">
        Check enquiry details <ArrowUpRight size={17} aria-hidden="true" />
      </button>
      {checked && (
        <p className="form-feedback" role="status">
          <Check size={19} aria-hidden="true" /> Details checked. No enquiry was sent.
        </p>
      )}
    </form>
  );
}

export function Contact() {
  const [params] = useSearchParams();
  const requested = params.get("topic");
  const topic = enquiries.some(([key]) => key === requested) ? requested! : "";
  const whatsapp = whatsAppLink(topic);
  return (
    <>
      <Metadata path="/contact" />
      <PageHero
        current="Contact"
        label="CONNECT WITH RICKS"
        title={
          <>
            Let’s talk about <em>your next step.</em>
          </>
        }
        summary="Questions about forex education, mentorship or the community? Start by choosing the topic that best matches your enquiry."
      />
      <section className="section">
        <div className="shell contact-grid">
          <div>
            <Eyebrow>CONTACT OPTIONS</Eyebrow>
            <h2>Get in touch.</h2>
            <p>An enquiry is a starting point, not a commitment or confirmation of enrolment.</p>
            <div className="contact-option">
              <span className="tile-icon">
                <MessageCircle size={21} aria-hidden="true" />
              </span>
              <div>
                <h3>WhatsApp</h3>
                {whatsapp ? (
                  <Action to={whatsapp} kind="text" external>
                    Open WhatsApp
                  </Action>
                ) : (
                  <p>A verified WhatsApp number has not been published.</p>
                )}
              </div>
            </div>
            <div className="contact-option">
              <span className="tile-icon">
                <Mail size={21} aria-hidden="true" />
              </span>
              <div>
                <h3>Programme enquiries</h3>
                <p>If you’re unsure what to ask about, start with the learning directory.</p>
                <Action to="/education" kind="text">
                  Explore learning paths
                </Action>
              </div>
            </div>
          </div>
          <EnquiryForm key={topic} initialTopic={topic} />
        </div>
      </section>
    </>
  );
}

export function Legal() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "");
  const content = legalContent[path];
  if (!content) return <NotFound />;
  return (
    <>
      <Metadata path={path} />
      <PageHero
        current={content.label}
        label="IMPORTANT INFORMATION"
        title={content.label}
        summary={content.intro}
      >
        <OrbitArt>
          <ShieldCheck size={55} strokeWidth={1.15} />
        </OrbitArt>
      </PageHero>
      <section className="section">
        <div className="shell article-shell">
          <Notice>
            This notice is a draft and requires review for the applicable jurisdictions before
            launch.
          </Notice>
          {content.sections.map(([title, text]) => (
            <div className="copy-block" key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          ))}
          <Action to="/contact" kind="secondary">
            Contact Ricksfxhub
          </Action>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page is not available." noIndex />
      <PageHero
        current="Page not found"
        label="404"
        title="Page not found."
        summary="The page you’re looking for may have moved or has not been published."
      />
      <div className="section">
        <div className="shell">
          <Action to="/">Return home</Action>
        </div>
      </div>
    </>
  );
}
