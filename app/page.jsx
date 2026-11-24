 "use client";

import { useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, ShoppingBag,
  Workflow, Code2, Sparkles, Menu, X, Check, Mail, Globe2, Zap,
  Layers3, MessageSquareText, Boxes, ChartNoAxesCombined, Send,
  ChevronDown, MoveUpRight
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: BrainCircuit,
    title: "AI & Intelligent Systems",
    description: "Turn complex challenges into intelligent experiences. We design and develop practical AI systems that make work smarter.",
    tags: ["Generative AI", "AI agents", "RAG systems", "Machine learning", "AI assistants"],
    tone: "violet",
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "E-commerce Solutions",
    description: "Create online shopping experiences that are intuitive, reliable, and ready to grow with your business.",
    tags: ["Store development", "Shopify & WooCommerce", "Store optimization", "Integrations", "Commerce automation"],
    tone: "lime",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Automation & Integrations",
    description: "Connect your tools, streamline repetitive work, and give your team more time for the work that matters.",
    tags: ["Business workflows", "API integrations", "Process automation", "AI-powered operations"],
    tone: "blue",
  },
  {
    number: "04",
    icon: Code2,
    title: "Custom Digital Products",
    description: "From a first concept to a polished product, we build digital experiences around your goals and your users.",
    tags: ["Web applications", "Dashboards", "Backend systems", "Custom platforms"],
    tone: "orange",
  },
];

const steps = [
  ["01", "Discover", "We listen, ask the right questions, and understand the real problem behind the brief."],
  ["02", "Define", "We shape a clear scope, map the solution, and agree on what success should look like."],
  ["03", "Build", "We work in focused iterations, sharing progress and refining the details along the way."],
  ["04", "Launch & grow", "We test, deliver, and help you move confidently into the next stage."],
];

const projects = [
  {
    category: "AI",
    label: "AI-powered learning",
    title: "LearnFlow AI",
    description: "A learning companion that turns video transcripts into searchable knowledge and contextual answers.",
    stack: ["RAG", "LangChain", "ChromaDB", "FastAPI"],
    visual: "learn",
    mark: "LF",
  },
  {
    category: "AI",
    label: "Research intelligence",
    title: "BeyondPaper",
    description: "An autonomous research workflow designed to discover, evaluate, and organize academic sources.",
    stack: ["LangGraph", "OpenAlex", "arXiv", "FastAPI"],
    visual: "research",
    mark: "BP",
  },
  {
    category: "Automation",
    label: "Lead management",
    title: "LeadPilot AI",
    description: "A smarter enquiry workflow that helps teams prioritize promising leads and prepare thoughtful replies.",
    stack: ["AI workflows", "Python", "APIs"],
    visual: "lead",
    mark: "LP",
  },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M7 29.5 19.8 7l5.1 9-5.1 9-5.1-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="m19.8 7 12.9 22.5H7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="19.8" cy="25" r="2.2" fill="currentColor"/>
      </svg>
    </span>
  );
}

function SectionEyebrow({ children }) {
  return <div className="eyebrow"><span className="eyebrow-dot" />{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [form, setForm] = useState({ name: "", email: "", service: "AI solutions", message: "" });
  const [notice, setNotice] = useState("");
  const filters = ["All", "AI", "Automation"];

  const visibleProjects = projects.filter((p) => activeFilter === "All" || p.category === activeFilter);

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nInterested in: ${form.service}\n\nProject details:\n${form.message}`
    );
    setNotice("Your email app should open with your enquiry ready. If it doesn't, email details can be copied from the form.");
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="announcement"><span className="announcement-pulse" /> Independent thinking. Intelligent building. <span className="announcement-divider">/</span> <a href="#contact">Let's create what’s next <ArrowUpRight size={13}/></a></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Zevix Labs home" onClick={closeMenu}>
          <BrandMark />
          <span>ZEVIX<span className="brand-light">LABS</span><small>INTELLIGENCE IN MOTION</small></span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="mobile-contact" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={15}/></a>
        </nav>
        <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-content">
          <SectionEyebrow>THE NEXT IS BUILT, NOT WAITED FOR</SectionEyebrow>
          <h1>Make room<br/>for <span className="serif-accent">what’s next.</span></h1>
          <p className="hero-copy">We bring intelligent technology and digital commerce together to help ambitious businesses move forward.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#services">Explore our capabilities <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#work">See what we’re building <ArrowDownRight size={17}/></a>
          </div>
          <div className="hero-meta"><span><i/> AI, commerce & digital solutions</span><span>Built around your next move.</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract Zevix Labs brand artwork">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
          <div className="art-core"><div className="core-symbol"><BrandMark/></div><span>THINK</span><span>BEYOND</span></div>
          <div className="art-label label-top"><span className="tiny-square"/> SYSTEMS THAT THINK</div>
          <div className="art-label label-bottom">01 / 02 <span>INTELLIGENCE × COMMERCE</span></div>
          <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/></div>
      </section>

      <section className="intro-band">
        <div className="intro-label">A DIFFERENT KIND<br/>OF TECHNOLOGY PARTNER</div>
        <p>Good technology should do more than look impressive. <em>It should solve something real.</em> That’s where we start.</p>
        <div className="intro-index">ZL — 001</div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div><SectionEyebrow>WHAT WE DO</SectionEyebrow><h2>Two worlds.<br/><span className="serif-accent">One forward motion.</span></h2></div>
          <p>From intelligent systems to digital storefronts, we create connected solutions for the way business works now — and where it’s going.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return <article className={`service-card ${service.tone}`} key={service.number}>
              <div className="service-top"><span>{service.number} / CAPABILITY</span><Icon size={23} strokeWidth={1.5}/></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tag-list">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a href="#contact" className="card-arrow" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={19}/></a>
            </article>;
          })}
        </div>
        <div className="service-note"><Sparkles size={17}/><span>Where AI meets commerce: smarter support, personalized experiences, and operations that work harder behind the scenes.</span><a href="#contact">Explore a combined solution <ArrowUpRight size={14}/></a></div>
      </section>

      <section className="marquee" aria-label="Zevix Labs capabilities"><div className="marquee-track">
        {Array.from({length:2}).map((_,i)=><div className="marquee-group" key={i}><span>THINK INTELLIGENTLY</span><i>✳</i><span>BUILD THOUGHTFULLY</span><i>✳</i><span>MOVE FORWARD</span><i>✳</i></div>)}
      </div></section>

      <section className="section work-section" id="work">
        <div className="section-heading work-heading">
          <div><SectionEyebrow>SELECTED WORK</SectionEyebrow><h2>Ideas, made <span className="serif-accent">real.</span></h2></div>
          <div className="work-intro"><p>A look at experiments and solutions from our growing ecosystem.</p><div className="filter-row">{filters.map(filter=><button key={filter} className={activeFilter===filter?"filter active":"filter"} onClick={()=>setActiveFilter(filter)}>{filter}</button>)}</div></div>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project,index)=><article className={`project-card project-${project.visual}`} key={project.title}>
            <div className="project-visual">
              <div className="visual-top"><span>CASE STUDY / 0{index+1}</span><span>ZEViX LABS</span></div>
              <div className="visual-center">
                <div className="visual-orbit"/><div className="visual-mark">{project.mark}</div>
                <div className="visual-caption">{project.label.toUpperCase()}</div>
              </div>
              <div className="visual-bottom"><span>CONCEPT / DEVELOPMENT</span><ArrowUpRight size={17}/></div>
            </div>
            <div className="project-info"><div><span className="project-category">{project.category} / {project.label}</span><h3>{project.title}</h3></div><p>{project.description}</p></div>
            <div className="project-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
          </article>)}
        </div>
        <p className="portfolio-note">Selected internal projects and explorations. Project descriptions are illustrative; ask us for a walkthrough or live demonstration.</p>
      </section>

      <section className="bridge-section">
        <div className="bridge-graphic"><div className="bridge-ring ring-a"/><div className="bridge-ring ring-b"/><div className="bridge-center"><BrainCircuit/><span>×</span><ShoppingBag/></div><div className="bridge-orbit-label">INTELLIGENCE / COMMERCE / POSSIBILITY</div></div>
        <div className="bridge-copy"><SectionEyebrow>THE SPACE BETWEEN</SectionEyebrow><h2>Commerce gets smarter.<br/><span className="serif-accent">Business gets further.</span></h2><p>Imagine an online store that understands its customers, support that responds around the clock, and operations that connect without friction. We explore the intersection of AI and commerce to make those experiences possible.</p><a href="#contact" className="button button-light">Let’s explore the possibilities <ArrowUpRight size={17}/></a></div>
      </section>

      <section className="section approach-section" id="approach">
        <div className="section-heading"><div><SectionEyebrow>HOW WE WORK</SectionEyebrow><h2>Clear thinking.<br/><span className="serif-accent">Careful making.</span></h2></div><p>Great outcomes come from a good process. We keep collaboration open, decisions clear, and the work focused on what matters.</p></div>
        <div className="steps-grid">{steps.map(([number,title,description])=><article className="step" key={number}><span className="step-number">{number}</span><div className="step-line"/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="about-section" id="about">
        <div className="about-left"><SectionEyebrow>THE ZEViX POINT OF VIEW</SectionEyebrow><h2>Curiosity is our<br/><span className="serif-accent">starting point.</span></h2></div>
        <div className="about-right"><p className="about-lead">Zevix Labs is an emerging technology and digital solutions company built around a simple belief: the best work happens when thoughtful people use technology with purpose.</p><p>We bring together AI, automation, software, and e-commerce thinking to help businesses turn possibilities into practical progress. We stay curious, build with intention, and believe the details matter.</p><div className="about-values"><span><Zap size={16}/> Stay curious</span><span><Layers3 size={16}/> Build with purpose</span><span><Globe2 size={16}/> Think globally</span></div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-top"><SectionEyebrow>HAVE SOMETHING IN MIND?</SectionEyebrow><h2>Let’s make<br/><span className="serif-accent">it matter.</span></h2><p>Tell us what you’re working on. A big ambition, a tricky problem, or just the beginning of an idea — we’d love to hear about it.</p></div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading"><span>START A CONVERSATION</span><span>WE’LL TAKE IT FROM HERE ↗</span></div>
          <label>Your name<input required value={form.name} onChange={e=>update("name",e.target.value)} placeholder="How should we address you?"/></label>
          <label>Email address<input required type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@company.com"/></label>
          <label>What are you interested in?<span className="select-wrap"><select value={form.service} onChange={e=>update("service",e.target.value)}><option>AI solutions</option><option>E-commerce solutions</option><option>Automation & integrations</option><option>Custom digital products</option><option>Something else</option></select><ChevronDown size={16}/></span></label>
          <label>Tell us a little about your project<textarea required rows="3" value={form.message} onChange={e=>update("message",e.target.value)} placeholder="A few details about the challenge, idea, or goal..."/></label>
          <button className="button button-dark submit-button" type="submit">Send project enquiry <Send size={16}/></button>
          {notice && <p className="form-notice" role="status">{notice}</p>}
          <p className="form-footnote">Submitting opens your device’s email app with your message prepared. No information is stored by this demo form.</p>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-main"><a className="brand footer-brand" href="#home"><BrandMark/><span>ZEVIX<span className="brand-light">LABS</span><small>INTELLIGENCE IN MOTION</small></span></a><p>Intelligent technology.<br/>Real-world impact.</p><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={15}/></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Zevix Labs. All rights reserved.</span><span>Built for what’s next.</span><a href="mailto:">Get in touch <ArrowUpRight size={13}/></a></div>
      </footer>
    </main>
  );
}
