"use client";

import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "Dastarkhwan AI",
    type: "AI-powered restaurant intelligence",
    description:
      "A restaurant business intelligence platform that turns sales and customer data into practical insights. It combines a conversational Gemini agent with deterministic analysis tools for sales, customer segments, menu performance and campaign validation.",
    stack: ["React", "TypeScript", "Node.js", "Express", "Firebase", "Gemini"],
    href: "https://github.com/Amir-Moavia/dastarkhwan-ai",
    tone: "project-forest",
    mark: "DA"
  },
  {
    number: "02",
    name: "Habit Flow",
    type: "Browser-based productivity tool",
    description:
      "A JavaScript habit tracker focused on a clear daily workflow, interactive interface updates and tracking progress over time.",
    stack: ["JavaScript", "HTML", "CSS", "DOM"],
    href: "https://github.com/Amir-Moavia/Habit-Flow",
    tone: "project-sand",
    mark: "HF"
  },
  {
    number: "03",
    name: "Banking Management System",
    type: "Object-oriented programming",
    description:
      "A C++ project built to practise class-based design, structured data modelling and common banking operations.",
    stack: ["C++", "OOP", "Classes", "Data modelling"],
    href: "https://github.com/Amir-Moavia/Banking-Managment-System",
    tone: "project-ink",
    mark: "BM"
  },
  {
    number: "04",
    name: "Hospital Appointment System",
    type: "Record and appointment management",
    description:
      "A procedural C++ application for organizing patient records and appointment workflows through structured program logic.",
    stack: ["C++", "Procedural programming", "Data handling"],
    href: "https://github.com/Amir-Moavia/Hospital-Appointment-Management-System",
    tone: "project-clay",
    mark: "HA"
  },
  {
    number: "05",
    name: "Simple ATM System",
    type: "Console application",
    description:
      "An ATM simulation covering basic authentication, balance operations and transaction handling, with file handling practice.",
    stack: ["C++", "File handling", "Control flow"],
    href: "https://github.com/Amir-Moavia/Simple-ATM-Project",
    tone: "project-mist",
    mark: "ATM"
  }
];

const disciplines = [
  {
    title: "Programming",
    items: "C++ · JavaScript"
  },
  {
    title: "Web development",
    items: "HTML · CSS · React · Next.js"
  },
  {
    title: "Computer science",
    items: "Object-oriented programming · Problem solving · Data structures"
  },
  {
    title: "Tools and platforms",
    items: "Git · GitHub · VS Code · Firebase"
  }
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Amir Moavia, home">
            AM<span>.</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <div id="primary-navigation" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#work" onClick={closeMenu}>Selected work</a>
            <a href="#approach" onClick={closeMenu}>Capabilities</a>
            <a href="#contact" onClick={closeMenu} className="nav-contact">Get in touch <ArrowIcon /></a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero page-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Computer Science Student · Mardan, Pakistan</p>
            <h1>Building software with <em>clarity</em> and purpose.</h1>
            <p className="hero-intro">
              I’m Amir Moavia, a Computer Science undergraduate at Abdul Wali Khan
              University Mardan. I enjoy turning ideas into useful software and
              strengthening my foundations through hands-on projects.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowIcon /></a>
              <a className="text-link" href="https://www.linkedin.com/in/amirmoavia/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowIcon /></a>
            </div>
            <div className="hero-meta">
              <span>Currently exploring</span>
              <span>Software engineering / AI / Robotics</span>
            </div>
          </div>
          <div className="hero-aside">
            <div className="portrait-frame">
              <img
                src="https://raw.githubusercontent.com/Amir-Moavia/My-Portfolio/portfolio-redesign/WhatsApp%20Image%202026-01-13%20at%206.05.04%20PM.jpeg"
                alt="Portrait of Amir Moavia"
                fetchPriority="high"
              />
              <span className="portrait-caption">Amir Moavia · AWKUM ’29</span>
            </div>
            <div className="aside-note">
              <span className="note-index">01 / 03</span>
              <p>Learn the fundamentals.<br />Build something real.<br />Improve through iteration.</p>
            </div>
          </div>
          <a className="hero-scroll" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-shell intro-grid">
            <div className="section-kicker"><span>01</span> / A little about me</div>
            <div className="intro-content">
              <h2>I’m interested in the engineering behind <em>useful technology.</em></h2>
              <div className="intro-columns">
                <p>
                  My work so far spans C++ applications, browser-based interfaces
                  and an AI-assisted business intelligence project. Each project
                  gives me a way to practise problem decomposition, software
                  structure and communicating how a system works.
                </p>
                <p>
                  I value strong fundamentals and steady progress. I’m especially
                  interested in software engineering, applied AI and robotics,
                  and I’m looking for opportunities to learn from real engineering
                  teams and contribute to meaningful work.
                </p>
              </div>
              <div className="education-line">
                <span className="education-label">Education</span>
                <div>
                  <strong>BS Computer Science (Hons)</strong>
                  <span>Abdul Wali Khan University Mardan · AWKUM ’29</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="page-shell">
            <div className="work-heading">
              <div>
                <div className="section-kicker"><span>02</span> / Selected work</div>
                <h2>Projects shaped by <em>practice.</em></h2>
              </div>
              <p className="heading-note">A selection of academic and independent projects. Open a repository to explore the implementation.</p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-row" key={project.number}>
                  <div className={`project-art ${project.tone}`} aria-hidden="true">
                    <span className="project-art-mark">{project.mark}</span>
                    <span className="project-art-number">{project.number}</span>
                    <span className="project-art-rule" />
                  </div>
                  <div className="project-detail">
                    <div className="project-topline"><span>{project.number}</span><span>{project.type}</span></div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                      View repository <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="capabilities-section section-pad" id="approach">
          <div className="page-shell capabilities-grid">
            <div className="capabilities-heading">
              <div className="section-kicker"><span>03</span> / Technical foundation</div>
              <h2>Tools I use.<br /><em>Concepts I practise.</em></h2>
              <p>This is a working snapshot of the technologies and concepts I’ve used in coursework and projects, not a proficiency score.</p>
            </div>
            <div className="discipline-list">
              {disciplines.map((discipline, index) => (
                <div className="discipline-row" key={discipline.title}>
                  <span className="discipline-number">0{index + 1}</span>
                  <div><h3>{discipline.title}</h3><p>{discipline.items}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-shell contact-grid">
            <div>
              <div className="section-kicker"><span>04</span> / Contact</div>
              <h2>Have a project or opportunity in <em>mind?</em></h2>
            </div>
            <div className="contact-copy">
              <p>I’m open to conversations about internships, collaborative projects and opportunities to grow as a developer.</p>
              <a className="contact-email" href="mailto:amirmoavia969@google.com">amirmoavia969@google.com <ArrowIcon /></a>
              <div className="contact-socials">
                <a href="https://github.com/Amir-Moavia" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
                <a href="https://www.linkedin.com/in/amirmoavia/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <a className="wordmark" href="#top">AM<span>.</span></a>
          <p>Designed and built by Amir Moavia.</p>
          <span>© {new Date().getFullYear()} · Mardan, Pakistan</span>
        </div>
      </footer>
    </>
  );
}
