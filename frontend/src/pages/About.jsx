import { Link } from "react-router-dom";
import { ShieldCheck, Handshake, TrendingUp, Users } from "lucide-react";
import "../css/About.css";

function About() {
  return (
    <div className="about-page">
      {/* ================= HERO ================= */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-badge">About PrimeEstate</span>
          <h1>Helping People Find Where They Belong</h1>
          <p>
            For over a decade, PrimeEstate has connected buyers, sellers,
            and renters with verified properties and experienced agents
            across the region.
          </p>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="about-stats-section">
        <div className="about-stats-grid">
          <div className="about-stat-card">
            <h2>15,000+</h2>
            <p>Properties Listed</p>
          </div>
          <div className="about-stat-card">
            <h2>8,500+</h2>
            <p>Happy Clients</p>
          </div>
          <div className="about-stat-card">
            <h2>350+</h2>
            <p>Cities Covered</p>
          </div>
          <div className="about-stat-card">
            <h2>12+</h2>
            <p>Years Experience</p>
          </div>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="about-story-section">
        <div className="about-story-grid">
          <div className="about-story-image">
            <img
              src="https://a1f470aa44cee10aaf60-79b9c6980828f750887af5d44364cd17.ssl.cf3.rackcdn.com/x/1330cm500/images/Projects/charters/project-banner_charters-banner-mpl-interiors.jpg"
              alt="Modern home exterior"
            />
          </div>
          <div className="about-story-text">
            <h2>Our Story</h2>
            <p>
              PrimeEstate started with a simple idea: finding a home
              shouldn't feel overwhelming. What began as a small team of
              local agents has grown into a trusted platform connecting
              thousands of buyers and sellers with verified listings and
              professional guidance.
            </p>
            <p>
              We built our platform around transparency — every listing is
              reviewed, every agent is vetted, and every transaction is
              handled with the same care we'd want for our own families.
            </p>
            <Link to="/properties" className="about-cta-btn">
              Browse Properties
            </Link>
          </div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="about-values-section">
        <div className="about-section-header">
          <h2>What We Stand For</h2>
          <p>The principles that guide every listing and every deal.</p>
        </div>

        <div className="about-values-grid">
          <div className="about-value-card">
            <div className="about-value-icon">
              <ShieldCheck size={22} strokeWidth={2} />
            </div>
            <h3>Trust & Transparency</h3>
            <p>
              Every property is verified before it goes live, so you can
              browse with confidence.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <Handshake size={22} strokeWidth={2} />
            </div>
            <h3>Client First</h3>
            <p>
              Our agents work for you — not the sale — guiding every step
              from search to closing.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <TrendingUp size={22} strokeWidth={2} />
            </div>
            <h3>Market Expertise</h3>
            <p>
              Deep local knowledge means accurate pricing and better
              negotiating outcomes.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <Users size={22} strokeWidth={2} />
            </div>
            <h3>Community Focused</h3>
            <p>
              We're invested in the neighborhoods we serve, not just the
              transactions within them.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;