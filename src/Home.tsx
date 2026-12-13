import { BookOpen, UsersRound } from "lucide-react";
import {
  Action,
  ArticleCard,
  Eyebrow,
  FinalCTA,
  MarketChart,
  OrbitArt,
  PathCard,
  Principles,
  SectionHeading,
  Seo,
} from "./components";
import { learningPaths, pageMeta, publishedArticles } from "./content";

export default function Home() {
  const [title, description] = pageMeta["/"];
  const recent = publishedArticles().slice(0, 3);
  return (
    <>
      <Seo title={title} description={description} />
      <section className="home-hero blueprint">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <Eyebrow>THE FOREX EDUCATION HUB</Eyebrow>
            <h1>
              <span>MASTER THE MARKETS.</span> <span>DEVELOP THE MINDSET.</span>{" "}
              <span>TRADE WITH PURPOSE.</span>
            </h1>
            <p className="hero-descriptor">
              Forex Education <i /> Trading Strategies <i /> Market Insights
            </p>
            <p className="hero-summary">{description}</p>
            <div className="actions">
              <Action to="/education">Explore our programmes</Action>
              <Action to="/contact" kind="secondary">
                Connect with Ricks
              </Action>
            </div>
          </div>
          <div className="hero-visual">
            <MarketChart />
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="shell">
          <SectionHeading
            label="THE RICKSFXHUB APPROACH"
            title={
              <>
                A smarter approach to
                <br className="intro-break" /> market education.
              </>
            }
            action={
              <p className="intro-aside">
                Good trading education starts with understanding how markets work and what you can
                lose. We focus on technical knowledge, clear thinking and disciplined habits.
              </p>
            }
          />
          <Principles />
        </div>
      </section>

      <section className="section tinted">
        <div className="shell">
          <SectionHeading
            label="THE LEARNING PATH"
            title="Find your starting point."
            description="Explore the ideas that underpin forex education, from market basics to a better understanding of risk."
            action={
              <Action to="/education" kind="secondary">
                Explore all programmes
              </Action>
            }
          />
          <div className="card-grid">
            {learningPaths.slice(0, 3).map((item, index) => (
              <PathCard item={item} index={index} key={item.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            label="THE EDITORIAL DESK"
            title="Market insights."
            description="A place for forex education, market context and trading psychology."
            action={
              <Action to="/market-insights" kind="secondary">
                Explore market insights
              </Action>
            }
          />
          {recent.length ? (
            <div className="article-grid">
              {recent.map((article, index) => (
                <ArticleCard item={article} featured={index === 0} key={article.slug} />
              ))}
            </div>
          ) : (
            <div className="editorial-empty">
              <div className="editorial-visual">
                <OrbitArt>
                  <BookOpen size={48} strokeWidth={1.15} />
                </OrbitArt>
              </div>
              <div className="editorial-copy">
                <Eyebrow>MARKET INSIGHTS</Eyebrow>
                <h3>No articles published yet.</h3>
                <p>
                  In the meantime, explore the learning topics for a starting point in forex
                  education.
                </p>
                <Action to="/education" kind="text">
                  Browse learning topics
                </Action>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section tinted">
        <div className="shell trust-grid">
          <div>
            <Eyebrow>OUR PHILOSOPHY</Eyebrow>
            <h2>Understanding comes before execution.</h2>
            <p>
              Every chart needs context, and every decision carries risk. We approach forex as a
              subject to study, not a shortcut to an outcome.
            </p>
            <Action to="/about" kind="text">
              Get to know Ricksfxhub
            </Action>
          </div>
          <div className="trust-note">
            <div className="micro-label">THE FIRST PRINCIPLE</div>
            <p>Know what you’re looking at. Know what you could lose.</p>
            <Action to="/risk-disclosure" kind="text">
              Read the risk disclosure
            </Action>
          </div>
        </div>
      </section>

      <section className="community-band">
        <div className="shell community-inner">
          <div>
            <Eyebrow>THE RICKSFXHUB COMMUNITY</Eyebrow>
            <h2>Your market education journey starts with the right community.</h2>
            <p>
              Your journey towards a deeper understanding of the financial markets starts with the
              right community.
            </p>
            <Action to="/community" kind="light">
              Join the Ricksfxhub community
            </Action>
          </div>
          <OrbitArt>
            <UsersRound size={57} strokeWidth={1.1} />
          </OrbitArt>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
