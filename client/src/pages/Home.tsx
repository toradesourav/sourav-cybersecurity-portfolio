/* Signal & Shield style reminder: editorial security case-file layout, warm paper, ink navy, signal mint, offset modules, concise technical voice. */
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  Radar,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";

const projects = [
  {
    id: "01",
    name: "Directory Bruteforcer",
    description: "Rate-limited directory discovery built for authorized security testing and repeatable recon workflows.",
    tags: ["Python", "Recon", "CLI"],
    href: "https://github.com/xouravtorade/dir-bruteforcer",
    tone: "mint",
  },
  {
    id: "02",
    name: "Subdomain Scanner",
    description: "Multi-threaded subdomain discovery with live-host checking for faster, cleaner attack-surface mapping.",
    tags: ["Python", "OSINT", "Threads"],
    href: "https://github.com/xouravtorade/Subdomain-Scanner",
    tone: "rust",
  },
  {
    id: "03",
    name: "HTTP Header Analyzer",
    description: "A focused pass over response headers to surface hardening gaps and explain the security impact clearly.",
    tags: ["HTTP", "Web Security", "Analysis"],
    href: "https://github.com/xouravtorade/header-analyzer",
    tone: "blue",
  },
  {
    id: "04",
    name: "XSS Scanner",
    description: "Basic reflected XSS testing utility with a clear authorized-use boundary and intentionally honest scope.",
    tags: ["XSS", "Testing", "Python"],
    href: "https://github.com/xouravtorade/xss-scanner",
    tone: "mint",
  },
  {
    id: "05",
    name: "SQLi Tester",
    description: "Error-based SQL injection checks for controlled labs, built to make web security concepts tangible.",
    tags: ["SQLi", "OWASP", "Labs"],
    href: "https://github.com/xouravtorade/sqli-tester",
    tone: "rust",
  },
  {
    id: "06",
    name: "Technology Detector",
    description: "Authorized reconnaissance helper for identifying CMS, server, CDN and other visible web technologies.",
    tags: ["Recon", "HTTP", "Fingerprinting"],
    href: "https://github.com/xouravtorade/tech-detector",
    tone: "blue",
  },
];

const assetPath = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

const skills = ["Python", "Linux", "Bash", "Nmap", "REST APIs", "Git & GitHub", "OWASP Top 10", "Networking"];

const certifications = [
  ["01", "Python Essentials 1", "Aug 18, 2026"], ["02", "Data Analytics Essentials", "Aug 17, 2026"], ["03", "Cyber Threat Management", "Aug 06, 2026"],
  ["04", "Ethical Hacker", "Aug 06, 2026"], ["05", "Junior Cybersecurity Analyst Career Path", "Aug 06, 2026"], ["06", "Network Defense", "Aug 06, 2026"],
  ["07", "Endpoint Security", "Aug 04, 2026"], ["08", "Networking Basics", "Aug 04, 2026"], ["09", "Networking Devices & Initial Configuration", "Aug 04, 2026"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sections = ["top", "work", "about", "certifications", "contact"];
    const onScroll = () => {
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        return element && window.scrollY >= element.offsetTop - 180;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell" id="top">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <button className="brand-lockup" onClick={() => goTo("top")} aria-label="Back to top">
          <span className="brand-mark" aria-hidden="true"><img src={assetPath("st-signal-mark.png")} alt="" /><span /><span /></span>
          <span className="brand-word">SOURAV <em>TORade</em></span>
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
          <button className={activeSection === "work" ? "active" : ""} onClick={() => goTo("work")}>Selected work</button>
          <button className={activeSection === "about" ? "active" : ""} onClick={() => goTo("about")}>About</button><button className={activeSection === "certifications" ? "active" : ""} onClick={() => goTo("certifications")}>Credentials</button>
          <button className={activeSection === "contact" ? "active" : ""} onClick={() => goTo("contact")}>Contact</button>
          <a className="nav-github" href="https://github.com/xouravtorade" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <aside className="side-rail" aria-label="Page index">
        <span className="rail-label">FIELD NOTES / 2026</span>
        <div className="rail-line"><span className="rail-dot" /></div>
        <div className="rail-index">
          <span className={activeSection === "top" ? "selected" : ""}>00</span>
          <span className={activeSection === "work" ? "selected" : ""}>01</span>
          <span className={activeSection === "about" ? "selected" : ""}>02</span><span className={activeSection === "certifications" ? "selected" : ""}>03</span>
          <span className={activeSection === "contact" ? "selected" : ""}>04</span>
        </div>
      </aside>

      <main>
        <section className="hero section-pad">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-pip" /> Available for cybersecurity internships</p>
            <h1>I build the tools<br /><span> I want to understand.</span></h1>
            <p className="hero-lede">Cybersecurity enthusiast and aspiring SOC Analyst working at the intersection of Python automation, web security, and disciplined curiosity.</p>
            <div className="hero-actions">
              <button className="button button-dark" onClick={() => goTo("work")}>Inspect projects <ArrowUpRight size={17} /></button>
              <a className="text-link" href="https://github.com/xouravtorade" target="_blank" rel="noreferrer">Open GitHub <ChevronRight size={16} /></a>
            </div>
            <div className="hero-proof"><span>47</span><small>tools built<br />and counting</small><span className="proof-rule" /><span>01</span><small>clear direction<br />SOC / blue team</small></div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-label label-top">THREAT SURFACE / 001</div>
            <img className="hero-art" src={assetPath("signal-shield-hero.png")} alt="Abstract network threat surface with signal paths" />
            <div className="hero-art-overlay"><span className="mono">STATUS</span><strong>Learning in public</strong><span className="signal-bar"><i /><i /><i /><i /><i /></span></div>
            <div className="hero-art-label label-bottom">PUNE, IN // 18.52°N 73.85°E</div>
          </div>
        </section>

        <section className="marquee-band" aria-label="Focus areas"><div>PYTHON AUTOMATION <span>✳</span> WEB SECURITY <span>✳</span> SOC FOUNDATIONS <span>✳</span> RESPONSIBLE TESTING <span>✳</span> PYTHON AUTOMATION <span>✳</span></div></section>

        <section className="work-section section-pad" id="work">
          <div className="section-heading"><div><p className="eyebrow">01 / Selected work</p><h2>Small tools.<br /><i>Real practice.</i></h2></div><p className="section-intro">Every project starts as a question. The code is the evidence trail: useful enough to run, honest enough to show the limits.</p></div>
          <div className="project-grid">{projects.map((project) => <a className={`project-card tone-${project.tone}`} href={project.href} target="_blank" rel="noreferrer" key={project.id}><div className="project-top"><span className="project-id">{project.id}</span><ArrowUpRight size={18} /></div><div className="project-body"><div className="evidence-line"><span>scope / authorized</span><span>artifact / {project.id}</span></div><h3>{project.name}</h3><p>{project.description}</p></div><div className="project-footer"><div>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="inspect">inspect <ChevronRight size={14} /></span></div></a>)}</div>
          <div className="work-footer"><span>More experiments live on GitHub</span><a className="button button-outline" href="https://github.com/xouravtorade?tab=repositories" target="_blank" rel="noreferrer">View all repositories <ArrowUpRight size={16} /></a></div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-visual"><div className="field-notes-visual" aria-label="Illustrated field notes and security tooling workspace"><span className="note-pin" /><span className="note-line note-line-a" /><span className="note-line note-line-b" /><span className="note-grid" /><span className="note-terminal">$ inspect --scope lab</span><span className="note-tab">BUILD / 002</span></div><span className="image-caption">NOTES FROM THE BUILD / 002</span></div>
          <div className="about-copy"><p className="eyebrow">02 / Working method</p><h2>Observe.<br />Build.<br /><i>Explain.</i></h2><p>I am building a foundation for a career in cybersecurity by turning concepts into small, inspectable tools. That means learning the protocol, writing the check, and documenting what the result actually tells us.</p><p>My current direction is SOC analysis: understanding signals, separating noise from risk, and communicating findings without hiding behind jargon.</p><div className="method-list"><div><span>01</span><strong>Curiosity</strong><small>Start with the question behind the vulnerability.</small></div><div><span>02</span><strong>Discipline</strong><small>Keep the scope authorized, repeatable and documented.</small></div><div><span>03</span><strong>Clarity</strong><small>Make the result useful to the next person reading it.</small></div></div></div>
        </section>

        <section className="certifications-section section-pad" id="certifications"><div className="certifications-heading"><div><p className="eyebrow">03 / Verified credentials</p><h2>Proof of<br /><i>practice.</i></h2></div><div className="credly-note"><span className="credential-stamp">CISCO<br />BADGES</span><p>Completed training and badges tracked publicly through Credly.</p><a href="https://www.credly.com/users/sourav-sanjay-torade" target="_blank" rel="noreferrer">Open badge wallet <ArrowUpRight size={15} /></a></div></div><div className="cert-list">{certifications.map(([id, name, date]) => <a className="cert-row" href="https://www.credly.com/users/sourav-sanjay-torade" target="_blank" rel="noreferrer" key={id}><span className="cert-id">{id}</span><span className="cert-name">{name}</span><span className="cert-issuer">Cisco</span><span className="cert-date">Issued {date}</span><ArrowUpRight size={16} /></a>)}</div><p className="cert-footnote">Verification profile: <a href="https://www.credly.com/users/sourav-sanjay-torade" target="_blank" rel="noreferrer">credly.com/users/sourav-sanjay-torade</a></p></section><section className="skills-section section-pad"><div className="skills-intro"><p className="eyebrow">Toolbox / Current stack</p><h2>Built for the<br /><i>next signal.</i></h2><p>Growing a practical toolkit across offensive testing, Linux workflows and the fundamentals of defensive operations.</p></div><div className="skill-panel"><div className="skill-panel-head"><Terminal size={19} /><span>capabilities.txt</span><span className="panel-status"><Check size={13} /> active</span></div><div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="skill-art" aria-hidden="true"><div className="radar-orbit orbit-one" /><div className="radar-orbit orbit-two" /><div className="radar-sweep" /><div className="radar-node node-one" /><div className="radar-node node-two" /><div className="radar-node node-three" /></div></div></section>

        <section className="contact-section section-pad" id="contact"><div className="contact-signal" aria-hidden="true" /><div className="contact-stamp"><ShieldCheck size={32} /><span>OPEN<br />CHANNEL</span></div><div><p className="eyebrow">04 / Connect</p><h2>Let’s make the<br /><i>next test useful.</i></h2><p className="contact-copy">Looking for an internship, a thoughtful security conversation, or a reason to build something that teaches us both more.</p><div className="contact-actions"><a className="button button-mint" href="mailto:sourav.torade@gmail.com"><Mail size={17} /> Send an email</a><a className="button button-ghost" href="https://www.linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a></div></div></section>
      </main>

      <footer className="footer"><span>© 2026 Sourav Torade</span><span>Built responsibly / <a href="https://github.com/xouravtorade" target="_blank" rel="noreferrer">GitHub</a></span><span className="footer-mark">ST//</span></footer>
    </div>
  );
}
