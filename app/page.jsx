
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  Clock,
  MapPin,
  Phone,
  Instagram,
  Coffee,
  Wheat,
  Sandwich,
} from "lucide-react";

const heroShowcaseColumns = [
  [
    {
      image: "/images/zevix-ai.jpg",
      title: "AI SYSTEMS",
      subtitle: "Intelligent solutions",
    },
    {
      image: "/images/zevix-ecommerce.jpg",
      title: "E-COMMERCE",
      subtitle: "Digital experiences",
    },
    {
      image: "/images/zevix-dashboard.jpg",
      title: "DASHBOARDS",
      subtitle: "Data-driven products",
    },
  ],
  [
    {
      image: "/images/zevix-agents.jpg",
      title: "AGENTIC AI",
      subtitle: "Autonomous workflows",
    },
    {
      image: "/images/zevix-web.jpg",
      title: "WEB SOLUTIONS",
      subtitle: "Built for growth",
    },
    {
      image: "/images/zevix-automation.jpg",
      title: "AUTOMATION",
      subtitle: "Smarter workflows",
    },
  ],
  [
    {
      image: "/images/zevix-ml.jpg",
      title: "MACHINE LEARNING",
      subtitle: "Intelligent insights",
    },
    {
      image: "/images/zevix-brand.jpg",
      title: "DIGITAL COMMERCE",
      subtitle: "Ideas into impact",
    },
    {
      image: "/images/zevix-products.jpg",
      title: "AI PRODUCTS",
      subtitle: "The future, built",
    },
  ],
];

const features = [
  {
    icon: Coffee,
    title: "AI & Intelligent Systems",
    description:
      "AI-powered applications, intelligent agents and tailored solutions.",
  },
  {
    icon: Wheat,
    title: "E-commerce Solutions",
    description:
      "Digital commerce experiences designed to support business growth.",
  },
  {
    icon: Sandwich,
    title: "Automation",
    description:
      "Streamlined workflows that reduce repetitive work and save time.",
  },
  {
    icon: MapPin,
    title: "Digital Experiences",
    description:
      "Thoughtful websites and products built around real user needs.",
  },
];

const services = [
  {
    number: "01",
    category: "AI & INTELLIGENT SYSTEMS",
    title: "Intelligence that moves work forward.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=85",
    description:
      "AI applications, agentic workflows, RAG systems and intelligent automation.",
  },
  {
    number: "02",
    category: "E-COMMERCE SOLUTIONS",
    title: "Commerce built for what comes next.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=85",
    description:
      "E-commerce experiences, store solutions and digital operations.",
  },
  {
    number: "03",
    category: "WEB & DIGITAL PRODUCTS",
    title: "From an idea to a real product.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85",
    description:
      "Modern websites, dashboards and digital products that solve problems.",
  },
];


function ZevixIcon({ size = 38, color = "#C9A45C" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Zevix logo"
    >
      {/* Top Swoosh / Upper Hexagon */}
      <path
        d="M50 2 L97 29 L97 53 C78 65 62 72 48 73 C48 64 56 54 83 41 L50 22 L15 43 L15 23 L50 2 Z"
        fill={color}
      />
      {/* Bottom Swoosh / Lower Hexagon */}
      <path
        d="M50 110 L3 83 L3 59 C22 47 38 40 52 39 C52 48 44 58 17 71 L50 90 L85 69 L85 89 L50 110 Z"
        fill={color}
      />
    </svg>
  );
}


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="website">
      {/* HERO / NAVIGATION */}
      <section className="hero" id="home">
        <header className="navbar">
          <a href="#home" className="logo">
            <span className="logo-icon">
            <ZevixIcon size={38} />
            </span>
            <span>
              Zevix Labs
            </span>
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#about" onClick={closeMenu}>About us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>

          <a className="nav-order" href="#contact">
            Let's talk <ArrowUpRight size={14} />
          </a>
        </header>

        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-kicker">
              <span className="kicker-dot" />
              BUILDING WHAT COMES NEXT
            </div>

            <div className="headline-wrap">
              <h1>
                Thinking About Your First <span className="million">Million? </span>
                <br />
                <span className="coffee-word">Think Zevix.</span>
                <br />
              </h1>
            </div>

            <p className="hero-description">
              We work at the intersection of digital commerce and technology, 
              helping brands capture opportunities, scale operations, and build what's next.
            </p>

            <a className="order-button" href="#services">
              Explore what we do <ArrowUpRight size={15} />
            </a>

            <div className="hero-note">
              <span></span> {/* <--------------------------------------- HERE */}
              THINK DIFFERENTLY. BUILD INTELLIGENTLY.
            </div>
          </div>

          {/* ANIMATED THREE-COLUMN SHOWCASE */}
          <div className="hero-image-wrap hero-showcase">
            {heroShowcaseColumns.map((column, columnIndex) => (
              <div
                className={`showcase-column ${
                  columnIndex === 1 ? "showcase-down" : "showcase-up"
                }`}
                key={columnIndex}
              >
                <div className="showcase-track">
                  {[...column, ...column].map((item, index) => (
                    <div className="showcase-card" key={`${columnIndex}-${index}`}>
                      <img src={item.image} alt={item.title} />
                      <div className="showcase-overlay">
                        <span>{item.title}</span>
                        <p>{item.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="image-dots" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="features-section">
        <div className="features-grid">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article className="feature" key={title}>
              <div className="feature-icon">
                <Icon size={25} strokeWidth={1.5} />
              </div>
              <span className="feature-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="coffee-sketch" aria-hidden="true">
          <Coffee size={115} strokeWidth={0.5} />
        </div>
      </section>

      {/* SERVICES */}
      <section className="menu-section" id="services">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">WHAT WE BRING TO THE TABLE</span>
            <h2>Our Expertise</h2>
          </div>

          <a href="#contact" className="text-link">
            Have an idea? Let's build it.
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="menu-grid">
          {services.map((item) => (
            <a href="#contact" className="menu-card" key={item.number}>
              <img src={item.image} alt={item.title} />

              <div className="menu-card-overlay" />

              <span className="menu-card-number">{item.number}</span>

              <div className="menu-card-content">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="menu-card-arrow">
                  <ArrowUpRight size={19} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1100&q=90"
            alt="Modern creative workspace"
            className="about-image"
          />
          <div className="about-image-tag">
            <span>IDEAS</span>
            <strong>∞</strong>
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow light-eyebrow">
            A LITTLE ABOUT ZEVIX
          </span>

          <h2>
            Beyond
            <br />
            the Ordinary.
          </h2>

          <p>
            Zevix Labs is a digital solutions agency focused on
            building intelligent systems and meaningful e-commerce
            experiences. We combine creativity, technology and
            practical thinking to turn complex challenges into
            purposeful solutions.
          </p>

          <ul className="about-list">
            <li>AI-powered applications and intelligent systems</li>
            <li>Agentic AI and workflow automation</li>
            <li>E-commerce and digital business solutions</li>
          </ul>

          <a href="#contact" className="order-button">
            Get to know us <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div>
            <span className="section-eyebrow">LET'S CREATE SOMETHING</span>
            <h2>
              Have an idea?
              <br />
              <em>Let's make it real.</em>
            </h2>
            <p>
              Have a project in mind or looking for a smarter way
              to work? We'd love to hear what you're building.
            </p>
          </div>

          <div className="contact-details">
            <div>
              <Clock size={19} />
              <span>
                <strong>Let's collaborate</strong>
                <small>Tell us about your next big idea.</small>
              </span>
            </div>

            <div>
              <MapPin size={19} />
              <span>
                <strong>Working worldwide</strong>
                <small>Digital solutions without borders.</small>
              </span>
            </div>

            <div>
              <Phone size={19} />
              <span>
                <strong>Get in touch</strong>
                <small>Reach us through our contact channels.</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <div>
          <span className="section-eyebrow">STAY IN THE LOOP</span>
          <h2>
            Ideas worth <em>exploring.</em>
          </h2>
        </div>

        <form
          className="newsletter-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSubscribed(true);
          }}
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit" aria-label="Subscribe">
            <ArrowUpRight size={19} />
          </button>

          {subscribed && (
            <span className="subscribe-message">
              Thanks for subscribing!
            </span>
          )}
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo footer-logo">
          <span className="logo-icon">
          <ZevixIcon size={38} />
          </span>
          <span>
            Zevix Labs
          </span>
        </a>

        <p>THINK DIFFERENTLY. BUILD INTELLIGENTLY.</p>

        <div className="footer-socials">
          <a href="#contact" aria-label="Instagram">
            <Instagram size={17} />
          </a>
          <a href="#home" aria-label="Back to top">
            <ArrowUpRight size={17} />
          </a>
        </div>
      </footer>
    </main>
  );
}
