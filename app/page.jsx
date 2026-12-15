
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
  Sparkles,
  Target,
  Handshake,
  TrendingUp,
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



  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
  
  const handleContactSubmit = async (event) => {
    event.preventDefault();
  
    setIsSubmitting(true);
    setContactStatus("");
  
    const formData = new FormData(event.currentTarget);
  
    const enquiry = {
      name: formData.get("name"),
      email: formData.get("email"),
      service: formData.get("service"),
      message: formData.get("message"),
    };
  
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiry),
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        throw new Error(result.error || "Failed to send enquiry.");
      }
  
      setContactStatus("success");
      event.currentTarget.reset();
  
    } catch (error) {
      setContactStatus(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  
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
      
{/* SERVICE SELECTION SECTION */}
<section className="service-selection" id="services">
  <div className="service-selection-heading">
    <span className="section-eyebrow">WHAT ARE YOU LOOKING FOR?</span>
    <h2>
      Two worlds. <em>One vision.</em>
    </h2>
    <p>
      Explore the solutions designed to move your business forward.
    </p>
  </div>

  <div className="service-selection-grid">

    {/* AI SERVICES CARD */}
    <a href="/ai-services" className="service-selection-card ai-service-card">
      <span className="service-card-number">01 / INTELLIGENCE</span>

      <div className="service-card-visual ai-visual">
        <span>AI</span>
        <div className="ai-orbit orbit-one"></div>
        <div className="ai-orbit orbit-two"></div>
      </div>

      <div className="service-card-content">
        <span className="service-card-label">THINK BEYOND LIMITS</span>
        <h3>AI Services</h3>
        <p>
          Intelligent systems, AI agents, automation and custom AI solutions
          built to transform the way businesses work.
        </p>

        <div className="service-card-link">
          Explore AI Solutions <ArrowUpRight size={19} />
        </div>
      </div>
    </a>

    {/* TIKTOK SHOP SERVICES CARD */}
    <a href="/tiktok-shop-services" className="service-selection-card tiktok-service-card">
      <span className="service-card-number">02 / DIGITAL COMMERCE</span>

      <div className="service-card-visual tiktok-visual">
        <span>SHOP</span>
        <div className="tiktok-circle"></div>
      </div>

      <div className="service-card-content">
        <span className="service-card-label">GROW WITHOUT LIMITS</span>
        <h3>TikTok Shop Services</h3>
        <p>
          From shop management to creator collaborations, we help brands
          build, manage and grow their TikTok Shop presence.
        </p>

        <div className="service-card-link">
          Explore TikTok Shop <ArrowUpRight size={19} />
        </div>
      </div>
    </a>

  </div>
</section>


{/* THIRD SECTION - SELECTED WORK */}

{/* THIRD SECTION - OUR PROCESS */}
<section className="roadmap-section" id="process">
  <div className="roadmap-container">

    <div className="roadmap-heading">
      <span className="roadmap-eyebrow">
        THE ZEVIX APPROACH
      </span>

      <h2>
        From Vision to <em>Reality.</em>
      </h2>

      <p>
        Every great project starts with an idea. Here's how
        we turn yours into something meaningful, one step
        at a time.
      </p>
    </div>

    <div className="roadmap">

      <div className="roadmap-step">
        <div className="roadmap-marker">
          <span>01</span>
        </div>
        <div className="roadmap-content">
          <span className="roadmap-label">THE BEGINNING</span>
          <h3>Discovery & Understanding</h3>
          <p>
            First, we listen. We understand your business,
            goals, challenges, and the vision behind your project.
          </p>
        </div>
      </div>

      <div className="roadmap-step">
        <div className="roadmap-marker">
          <span>02</span>
        </div>
        <div className="roadmap-content">
          <span className="roadmap-label">THE GAME PLAN</span>
          <h3>Strategy & Planning</h3>
          <p>
            We define the scope, identify the right solutions,
            and map out a clear strategy for execution.
          </p>
        </div>
      </div>

      <div className="roadmap-step">
        <div className="roadmap-marker">
          <span>03</span>
        </div>
        <div className="roadmap-content">
          <span className="roadmap-label">LAYING THE FOUNDATION</span>
          <h3>Design & Architecture</h3>
          <p>
            We plan the structure, user experience, tools,
            and technical foundation before bringing the
            project to life.
          </p>
        </div>
      </div>

      <div className="roadmap-step">
        <div className="roadmap-marker">
          <span>04</span>
        </div>
        <div className="roadmap-content">
          <span className="roadmap-label">MAKING IT HAPPEN</span>
          <h3>Development & Implementation</h3>
          <p>
            This is where the real building begins.
            Our approach depends on the service:
          </p>

          <div className="roadmap-branches">
            <div className="roadmap-branch">
              <span>AI & INTELLIGENT SYSTEMS</span>
              <p>
                Developing AI solutions, automations,
                intelligent agents, and integrations.
              </p>
            </div>

            <div className="roadmap-branch">
              <span>TIKTOK SHOP & E-COMMERCE</span>
              <p>
                Setting up, managing, and optimizing
                your e-commerce operations.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="roadmap-step">
        <div className="roadmap-marker">
          <span>05</span>
        </div>
        <div className="roadmap-content">
          <span className="roadmap-label">PERFECTING THE DETAILS</span>
          <h3>Testing & Refinement</h3>
          <p>
            We test, review, identify improvements, and
            refine the solution to ensure everything works
            as intended.
          </p>
        </div>
      </div>

      <div className="roadmap-step">
        <div className="roadmap-marker roadmap-marker-final">
          <span>06</span>
        </div>
        <div className="roadmap-content">
          <span className="roadmap-label">THE BIG MOMENT</span>
          <h3>Launch & Ongoing Support</h3>
          <p>
            We deliver your solution, assist with the launch,
            and stay available to support its growth.
          </p>
        </div>
      </div>

    </div>

    <div className="roadmap-footer">
      <span>ONE VISION. SIX STEPS. ENDLESS POSSIBILITIES.</span>
      <a href="#contact">
        Let's build something together <ArrowUpRight size={17} />
      </a>
    </div>

  </div>
</section>


{/* FOURTH SECTION - WHY ZEVIX */}
<section className="why-zevix-section" id="why-zevix">
  <div className="why-zevix-container">

    <div className="why-zevix-intro">
      <span className="why-zevix-eyebrow">
        THE ZEVIX DIFFERENCE
      </span>

      <h2>
        Not just another agency.
        <em> A better way forward.</em>
      </h2>

      <p>
        Great work starts with understanding what matters.
        We combine thoughtful strategy, technical expertise,
        and collaboration to create solutions that move
        businesses forward.
      </p>

      <a href="#contact" className="why-zevix-link">
        GET TO KNOW US
        <ArrowUpRight size={17} />
      </a>

      <div className="why-zevix-decoration">
        <span>THINK</span>
        <span>CREATE</span>
        <span>GROW</span>
      </div>
    </div>

    <div className="why-zevix-grid">

      <div className="why-zevix-card">
        <div className="why-zevix-card-top">
          <div className="why-zevix-icon">
            <Target size={23} strokeWidth={1.5} />
          </div>
          <span>01</span>
        </div>

        <h3>Strategy Before Execution</h3>

        <p>
          We take time to understand your goals and challenges
          before choosing the right direction. Every decision
          begins with purpose.
        </p>

        <div className="why-zevix-card-line" />
      </div>

      <div className="why-zevix-card">
        <div className="why-zevix-card-top">
          <div className="why-zevix-icon">
            <Sparkles size={23} strokeWidth={1.5} />
          </div>
          <span>02</span>
        </div>

        <h3>Solutions That Fit</h3>

        <p>
          No one-size-fits-all approach. We shape our work
          around your business, your requirements, and
          the challenges you're trying to solve.
        </p>

        <div className="why-zevix-card-line" />
      </div>

      <div className="why-zevix-card">
        <div className="why-zevix-card-top">
          <div className="why-zevix-icon">
            <Handshake size={23} strokeWidth={1.5} />
          </div>
          <span>03</span>
        </div>

        <h3>Collaboration First</h3>

        <p>
          We believe the best outcomes come from working
          together. Clear communication and your involvement
          remain part of the journey.
        </p>

        <div className="why-zevix-card-line" />
      </div>

      <div className="why-zevix-card">
        <div className="why-zevix-card-top">
          <div className="why-zevix-icon">
            <TrendingUp size={23} strokeWidth={1.5} />
          </div>
          <span>04</span>
        </div>

        <h3>Built for Growth</h3>

        <p>
          We focus on practical, forward-thinking solutions
          designed to support your business as it evolves
          and takes on new opportunities.
        </p>

        <div className="why-zevix-card-line" />
      </div>

    </div>

  </div>
</section>



      {/* SERVICES */}
      {/* <section className="menu-section" id="services">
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
      </section> */}

      {/* ABOUT */}
      
{/* FIFTH SECTION - MEET THE FOUNDERS */}
<section className="founders-section" id="founders">
  <div className="founders-container">

    {/* SECTION HEADING */}
    <div className="founders-heading">
      <div>
        <span className="founders-eyebrow">
          THE PEOPLE BEHIND ZEVIX
        </span>

        <h2>
          Two minds.
          <em> One vision.</em>
        </h2>

        <p>
          Behind every ambitious idea are people willing
          to turn it into reality. Meet the founders and
          CEOs leading Zevix Labs.
        </p>
      </div>

      <span className="founders-heading-note">
        CO-FOUNDERS & CEOs
      </span>
    </div>

    {/* FOUNDERS */}
    <div className="founders-grid">

      {/* FOUNDER ONE - AI & TECHNOLOGY */}
      <div className="founder-card">

        <div className="founder-photo">
          <div className="founder-photo-placeholder">
            <span>01</span>
            <p>ADD FOUNDER PHOTO</p>
          </div>

          <span className="founder-photo-caption">
            CO-FOUNDER / CEO
          </span>
        </div>

        <div className="founder-info">

          <div className="founder-name-row">
            <div>
              <h3>Your Name</h3>
              <span>CO-FOUNDER & CEO</span>
            </div>

            <a
              href="YOUR_LINKEDIN_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="founder-linkedin"
              aria-label="LinkedIn profile"
            >
              <ArrowUpRight size={19} />
            </a>
          </div>

          <p className="founder-tagline">
            Building the future through intelligent technology.
          </p>

          <p className="founder-bio">
            An AI Engineer focused on Artificial Intelligence,
            Machine Learning, Generative AI, and Agentic AI.
            Experienced in developing AI-powered applications,
            intelligent agents, RAG systems, and automation
            solutions. Also brings hands-on exposure to
            TikTok Shop and e-commerce operations.
          </p>

          <div className="founder-expertise">
            <span>ARTIFICIAL INTELLIGENCE</span>
            <span>GENERATIVE AI</span>
            <span>AGENTIC AI</span>
            <span>AUTOMATION</span>
          </div>

        </div>
      </div>

      {/* FOUNDER TWO - E-COMMERCE */}
      <div className="founder-card">

        <div className="founder-photo">
          <div className="founder-photo-placeholder">
            <span>02</span>
            <p>ADD FOUNDER PHOTO</p>
          </div>

          <span className="founder-photo-caption">
            CO-FOUNDER / CEO
          </span>
        </div>

        <div className="founder-info">

          <div className="founder-name-row">
            <div>
              <h3>Co-Founder Name</h3>
              <span>CO-FOUNDER & CEO</span>
            </div>

            <a
              href="YOUR_LINKEDIN_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="founder-linkedin"
              aria-label="LinkedIn profile"
            >
              <ArrowUpRight size={19} />
            </a>
          </div>

          <p className="founder-tagline">
            Turning e-commerce opportunities into growth.
          </p>

          <p className="founder-bio">
            An e-commerce specialist with extensive practical
            experience in TikTok Shop operations and management.
            Has worked with multiple brands and handled numerous
            clients, bringing valuable industry knowledge,
            client management experience, and a strong
            understanding of e-commerce growth.
          </p>

          <div className="founder-expertise">
            <span>TIKTOK SHOP</span>
            <span>E-COMMERCE</span>
            <span>BRAND MANAGEMENT</span>
            <span>CLIENT RELATIONS</span>
          </div>

        </div>
      </div>

    </div>

    {/* SECTION FOOTER */}
    <div className="founders-footer">
      <span>TWO FOUNDERS. ONE SHARED AMBITION.</span>

      <a href="#contact">
        Let's build something together
        <ArrowUpRight size={17} />
      </a>
    </div>

  </div>
</section>


      {/* CONTACT */}
      
{/* FINAL CTA SECTION */}

{/* FINAL CTA SECTION */}
<section className="final-cta-section" id="get-in-touch">
  <div className="final-cta-container">

    <span className="final-cta-eyebrow">
      HAVE SOMETHING IN MIND?
    </span>

    <h2>
      Have an idea?
      <br />
      <em>Let's make it happen.</em>
    </h2>

    <p className="final-cta-description">
      Whether you're looking to build something intelligent,
      grow your e-commerce business, or explore a new opportunity,
      we're ready to hear about it.
    </p>

    <div className="final-cta-actions">
      <button
        type="button"
        className="final-cta-button"
        onClick={() => setIsContactOpen(true)}
      >
        Let's Talk
        <ArrowUpRight size={19} />
      </button>

      <span className="final-cta-note">
        GOOD THINGS START WITH A CONVERSATION.
      </span>
    </div>

    <div className="final-cta-bottom">
      <span>AI & INTELLIGENT SYSTEMS</span>
      <span className="final-cta-star">✳</span>
      <span>TIKTOK SHOP & E-COMMERCE</span>
    </div>

    <div className="final-cta-decoration">
      ✳
    </div>

  </div>

  {/* CONTACT FORM POPUP */}
  {isContactOpen && (
    <div
      className="contact-modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          setIsContactOpen(false);
        }
      }}
    >
      <div
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >

        <button
          type="button"
          className="contact-modal-close"
          onClick={() => setIsContactOpen(false)}
          aria-label="Close contact form"
        >
          <X size={21} />
        </button>

        <span className="contact-modal-eyebrow">
          LET'S WORK TOGETHER
        </span>

        <h2 id="contact-modal-title">
          Tell us about
          <br />
          <em>your idea.</em>
        </h2>

        <p className="contact-modal-description">
          Share a few details about your project.
          We'll be happy to hear from you.
        </p>

        <form
          className="contact-form"
          onSubmit={handleContactSubmit}
        >

          <div className="contact-form-row">

            <div className="contact-form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="contact-form-field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>

          </div>

          <div className="contact-form-field">
            <label htmlFor="contact-service">
              What are you interested in?
            </label>

            <select
              id="contact-service"
              name="service"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select a service
              </option>
              <option value="AI & Intelligent Systems">
                AI & Intelligent Systems
              </option>
              <option value="TikTok Shop & E-commerce">
                TikTok Shop & E-commerce
              </option>
              <option value="Other / Collaboration">
                Other / Collaboration
              </option>
            </select>
          </div>

          <div className="contact-form-field">
            <label htmlFor="contact-message">
              Tell us about your project
            </label>

            <textarea
              id="contact-message"
              name="message"
              placeholder="What are you looking to build or achieve?"
              rows={4}
              required
            />
          </div>

          {/* <button
            type="submit"
            className="contact-submit-button"
          >
            Send Your Enquiry
            <ArrowUpRight size={18} />
          </button>

          <p className="contact-form-footer">
            Your email application will open with your enquiry
            addressed to zevixlabs@gmail.com.
          </p> */}


<button
  type="submit"
  className="contact-submit-button"
  disabled={isSubmitting}
>
  {isSubmitting ? "Sending..." : "Send Your Enquiry"}
  {!isSubmitting && <ArrowUpRight size={18} />}
</button>

{contactStatus === "success" && (
  <p className="contact-success">
    Thank you! Your enquiry has been sent successfully.
    We'll be in touch soon.
  </p>
)}

{contactStatus && contactStatus !== "success" && (
  <p className="contact-error">
    {contactStatus}
  </p>
)}


        </form>
      </div>
    </div>
  )}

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
