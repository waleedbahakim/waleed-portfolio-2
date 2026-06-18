import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, ArrowDown, Copy, Check, Menu, X, Sun, Moon, Download } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */
const PROJECTS = [
  {
    name: "CBVI",
    full: "Unified Case Management Platform",
    blurb:
      "Replaced fragmented spreadsheets with one real-time system for a U.S. violence-intervention nonprofit: role-based dashboards, multi-stage intake with consent rules, live notifications, file attachments, audit trails, and anonymized grant reporting.",
    role: "Frontend · API · Backend modules",
    stack: ["React", "Node.js", "Socket.IO", "AWS S3", "MongoDB"],
    href: "https://cbvi-web.vercel.app/login",
    status: "live",
    year: "2025",
    flagship: true,
  },
  {
    name: "Kriya",
    full: "Standup & Task Management",
    blurb:
      "A production tool teams run their day on. Multi-status workflows, recurrence-based scheduling, role-based access, Jira integration, and Razorpay-powered subscriptions.",
    role: "Full-stack",
    stack: ["React", "Node.js", "MongoDB"],
    href: "https://kriya.xoft.in/login",
    status: "live",
    year: "2024",
  },
  {
    name: "EStyleWala",
    full: "Vendor Commerce Dashboard",
    blurb:
      "A vendor-facing dashboard for orders, listings, and shipping — wired to Shiprocket for real-time tracking, shipment creation, and automated status updates.",
    role: "Frontend · Integration",
    stack: ["React", "Shiprocket API", "Node.js"],
    href: "https://vendor.estylewala.com",
    status: "live",
    year: "2024",
  },
  {
    name: "StudyRevise",
    full: "Multi-Document AI Study Platform",
    blurb:
      "Upload PDFs and get topic analysis, citation-grounded answers, and cross-document Q&A across multiple LLM providers — plus generated quizzes and progress tracking.",
    role: "Full-stack · GenAI",
    stack: ["Next.js", "Tailwind", "Multi-LLM"],
    href: null,
    status: "ai",
    year: "2025",
  },
  {
    name: "Ikhlaas",
    full: "Offline-First Mobile App",
    blurb:
      "A cross-platform habit app — daily task tracking, prayer times, gratitude journaling, Hijri calendar, and Quran/Hadith access, with a home-screen widget and local persistence.",
    role: "Mobile",
    stack: ["React Native", "Expo", "AsyncStorage"],
    href: null,
    status: "mobile",
    year: "2025",
  },
];

const EXPERIENCE = [
  {
    org: "Fika AI Research",
    role: "Full-Stack Developer — MERN & GenAI",
    period: "Jul 2025 — Present",
    points: [
      "Build client-facing dashboards and automation systems end to end — CallQC.AI, ConvergeIQ, ConsignFlow — React/Next.js front ends with Node APIs and data pipelines behind them.",
      "Integrate AI/LLM and Vision-AI services (OpenAI, Gemini) across the stack, and ship cloud-native apps on AWS with Docker.",
    ],
  },
  {
    org: "CleverPe",
    role: "Associate Software Developer (Intern)",
    period: "Dec 2024 — Jun 2025",
    points: [
      "Built merchant, partner, and admin platforms with a loan gateway and multi-lender integrations (Cashe, Zype).",
      "Lifted performance by 35% (90+ Lighthouse) and cut merchant onboarding time by 40% with reusable architecture.",
    ],
  },
];

const SKILLS = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "Tailwind", "Vite"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Socket.IO", "MongoDB", "MySQL", "JWT"] },
  { group: "AI & Automation", items: ["OpenAI", "Gemini", "Vision AI", "LLM pipelines", "Prompt engineering"] },
  { group: "Cloud & Tools", items: ["AWS", "Docker", "GCP", "Firebase", "Git", "CI/CD"] },
  { group: "Mobile", items: ["React Native", "Expo", "Flutter"] },
];

const MARQUEE = ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "AWS", "Tailwind", "OpenAI", "Docker", "Express", "Socket.IO", "Gemini", "React Native", "Redux"];

const STATUS_LABEL = { live: "Live", ai: "AI platform", mobile: "Mobile app" };

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */
function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState(() => {
    try {
      const t = localStorage.getItem("theme");
      if (t === "light" || t === "dark") return t;
      return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    } catch (_) {
      return "dark";
    }
  });
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const progRef = useRef(null);
  const finePointer = useRef(false);

  /* persist + apply theme */
  useEffect(() => {
    try { localStorage.setItem("theme", theme); } catch (_) {}
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  /* custom cursor (desktop pointers only) */
  useEffect(() => {
    finePointer.current =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer.current) return;

    const dot = dotRef.current, ring = ringRef.current;
    let rx = window.innerWidth / 2, ry = window.innerHeight / 2;
    let tx = rx, ty = ry, raf;
    const move = (e) => {
      tx = e.clientX; ty = e.clientY;
      if (dot) dot.style.transform = `translate(${tx}px, ${ty}px)`;
      const t = e.target;
      const interactive = t.closest("a, button, .magnetic, [data-cursor]");
      if (ring) ring.classList.toggle("cursor-ring--big", !!interactive);
    };
    const loop = () => {
      rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18;
      if (ring) ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  /* active section (scroll-spy) */
  useEffect(() => {
    const ids = ["home", "about", "work", "stack", "experience", "contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  /* scroll-progress bar */
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progRef.current) progRef.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  /* magnetic buttons */
  const magnet = useCallback((e) => {
    if (!finePointer.current) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${mx * 0.25}px, ${my * 0.35}px)`;
  }, []);
  const magnetOut = useCallback((e) => { e.currentTarget.style.transform = ""; }, []);

  /* card pointer-glow + subtle 3D tilt */
  const tilt = useCallback((e) => {
    if (!finePointer.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    const rx = (py - 0.5) * -5;
    const ry = (px - 0.5) * 5;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  }, []);
  const untilt = useCallback((e) => {
    const el = e.currentTarget;
    el.style.transform = "";
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const copyEmail = () => {
    const email = "bahakimwaleed08@gmail.com";
    try {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (_) {}
  };

  const go = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const nav = [
    ["work", "Work"],
    ["stack", "Stack"],
    ["experience", "Experience"],
    ["about", "About"],
    ["contact", "Contact"],
  ];

  return (
    <div className="pf" data-theme={theme}>
      <style>{CSS}</style>

      {/* scroll progress */}
      <div className="scroll-progress" aria-hidden><i ref={progRef} /></div>

      {/* cursor */}
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div className="grain" aria-hidden />

      {/* NAV */}
      <header className="nav">
        <button className="brand magnetic" onClick={() => go("home")} onMouseMove={magnet} onMouseLeave={magnetOut}>
          <span className="brand-mark">WB</span>
          <span className="brand-dot" />
        </button>
        <nav className="nav-links">
          {nav.map(([id, label]) => (
            <button key={id} className={"nav-link" + (active === id ? " active" : "")} onClick={() => go(id)}>{label}</button>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle light or dark theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="nav-cta magnetic" onClick={() => go("contact")} onMouseMove={magnet} onMouseLeave={magnetOut}>
            Let's talk
          </button>
          <button className="nav-burger" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div className={`menu ${menuOpen ? "menu--open" : ""}`}>
        {nav.map(([id, label], i) => (
          <button key={id} className="menu-item" style={{ transitionDelay: `${i * 50 + 80}ms` }} onClick={() => go(id)}>
            <span className="menu-idx">0{i + 1}</span> {label}
          </button>
        ))}
        <div className="menu-foot">
          <a href="mailto:bahakimwaleed08@gmail.com">bahakimwaleed08@gmail.com</a>
        </div>
      </div>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="aurora" aria-hidden />
        <div className="hero-inner">
          <div className="hero-eyebrow anim-up" style={{ animationDelay: ".05s" }}>
            <span className="pill"><span className="ping" /> Open to work — Remote or Onsite</span>
          </div>

          <h1 className="hero-title">
            <span className="line anim-up" style={{ animationDelay: ".12s" }}>I build software</span>
            <span className="line anim-up" style={{ animationDelay: ".22s" }}>
              that <span className="accent">ships</span><span className="dot-accent">.</span>
            </span>
          </h1>

          <p className="hero-sub anim-up" style={{ animationDelay: ".34s" }}>
            <strong>Waleed Bahakim</strong> — a full-stack developer (MERN&nbsp;+&nbsp;GenAI) who turns ideas
            into live, working products. React &amp; Next.js up front, Node and MongoDB behind, AI woven through.
            Three of the projects below are running in production right now.
          </p>

          <div className="hero-cta anim-up" style={{ animationDelay: ".46s" }}>
            <button className="btn btn-primary magnetic" onClick={() => go("work")} onMouseMove={magnet} onMouseLeave={magnetOut}>
              See the work <ArrowUpRight size={18} />
            </button>
            <button className="btn btn-ghost magnetic" onClick={() => go("contact")} onMouseMove={magnet} onMouseLeave={magnetOut}>
              Get in touch
            </button>
            <a className="btn btn-ghost magnetic" href="/Waleed_Bahakim_Resume.pdf" target="_blank" rel="noreferrer" download onMouseMove={magnet} onMouseLeave={magnetOut}>
              <Download size={17} /> Download CV
            </a>
          </div>
        </div>

        <div className="hero-marquee anim-up" style={{ animationDelay: ".6s" }}>
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((t, i) => (
              <span key={i} className="marquee-item"><span className="m-star">✦</span>{t}</span>
            ))}
          </div>
        </div>

        <button className="scroll-cue" onClick={() => go("about")} aria-label="Scroll">
          <ArrowDown size={16} /> scroll
        </button>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <Reveal className="eyebrow" as="div">/ about</Reveal>
        <div className="about-grid">
          <Reveal className="about-copy" delay={60}>
            <p className="lead">
              I like the moment an idea stops being a doc and becomes something people can actually open and use.
            </p>
            <p>
              Over the last 1.5+ years I've shipped production software for fast-moving startups and an international
              client — dashboards, real-time systems, AI workflows, and multi-tenant platforms. I work across the
              whole stack, but I care most about the details users feel: speed, clarity, and things that just work.
            </p>
            <p>
              I'm based in Aurangabad, India, and open to remote or onsite roles across the UAE and the wider GCC —
              and open to the right opportunity anywhere.
            </p>
            <div className="about-meta">
              <div><span className="k">Focus</span><span className="v">Full-stack · MERN · GenAI</span></div>
              <div><span className="k">Location</span><span className="v">India · UAE / GCC</span></div>
              <div><span className="k">Languages</span><span className="v">English · Hindi · Urdu</span></div>
              <div><span className="k">Status</span><span className="v">Open — Remote / Onsite</span></div>
            </div>
          </Reveal>

          <Reveal className="about-aside" delay={140}>
            <div className="portrait" data-cursor>
              <span className="portrait-mono">WB</span>
              <img
                className="portrait-img"
                src="/photo.jpg"
                alt="Waleed Bahakim"
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
            <div className="stats">
              <div className="stat"><span className="stat-n">5+</span><span className="stat-l">products shipped</span></div>
              <div className="stat"><span className="stat-n">3</span><span className="stat-l">live in production</span></div>
              <div className="stat"><span className="stat-n">90+</span><span className="stat-l">Lighthouse score</span></div>
              <div className="stat"><span className="stat-n">35%</span><span className="stat-l">faster page loads</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="section">
        <Reveal className="section-head" as="div">
          <div className="eyebrow">/ selected work</div>
          <h2 className="section-title">Things I've shipped.</h2>
          <p className="section-note">The badge isn't decoration — it links to the running product.</p>
        </Reveal>

        <div className="projects">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 80} className={`card ${p.flagship ? "card--flagship" : ""}`}>
              <article onMouseMove={tilt} onMouseLeave={untilt}>
                <div className="card-top">
                  <div className="card-status">
                    <span className={`dot dot--${p.status}`} />
                    {STATUS_LABEL[p.status]}
                  </div>
                  <span className="card-year">{p.year}</span>
                </div>

                <h3 className="card-name">{p.name}</h3>
                <p className="card-full">{p.full}</p>
                <p className="card-blurb">{p.blurb}</p>

                <div className="card-stack">
                  {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>

                <div className="card-foot">
                  <span className="card-role">{p.role}</span>
                  {p.href ? (
                    <a className="card-link" href={p.href} target="_blank" rel="noreferrer">
                      Visit live <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="card-link card-link--muted">Case study soon</span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="section">
        <Reveal className="section-head" as="div">
          <div className="eyebrow">/ stack</div>
          <h2 className="section-title">What I build with.</h2>
        </Reveal>
        <div className="stack-grid">
          {SKILLS.map((s, i) => (
            <Reveal key={s.group} delay={i * 50} className="stack-col">
              <div className="stack-label">{s.group}</div>
              <ul className="stack-list">
                {s.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <Reveal className="section-head" as="div">
          <div className="eyebrow">/ experience</div>
          <h2 className="section-title">Where I've worked.</h2>
        </Reveal>
        <div className="timeline">
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.org} delay={i * 80} className="tl-row">
              <div className="tl-period">{e.period}</div>
              <div className="tl-body">
                <div className="tl-line" />
                <h3 className="tl-org">{e.org}</h3>
                <div className="tl-role">{e.role}</div>
                <ul className="tl-points">
                  {e.points.map((pt, j) => <li key={j}>{pt}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <div className="aurora aurora--contact" aria-hidden />
        <Reveal className="contact-inner">
          <div className="eyebrow">/ contact</div>
          <h2 className="contact-title">
            Let's build something<br /><span className="accent">that ships</span>.
          </h2>
          <p className="contact-sub">
            Open to full-stack roles and freelance — remote or onsite, across the UAE and the wider GCC,
            and open to the right opportunity anywhere. The fastest way to reach me:
          </p>

          <div className="contact-actions">
            <a className="btn btn-primary magnetic" href="mailto:bahakimwaleed08@gmail.com" onMouseMove={magnet} onMouseLeave={magnetOut}>
              <Mail size={18} /> Email me
            </a>
            <button className="btn btn-ghost magnetic" onClick={copyEmail} onMouseMove={magnet} onMouseLeave={magnetOut}>
              {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> bahakimwaleed08@gmail.com</>}
            </button>
          </div>

          <div className="socials">
            <a href="https://www.linkedin.com/in/waleed-bahakim-890381227" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <a href="https://github.com/waleedbahakim" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            <a href="/Waleed_Bahakim_Resume.pdf" target="_blank" rel="noreferrer" download><Download size={18} /> Resume</a>
            <span><MapPin size={18} /> Aurangabad, India</span>
          </div>
        </Reveal>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Waleed Bahakim</span>
        <span className="footer-mid">Designed &amp; built with intent</span>
        <button className="footer-top" onClick={() => go("home")}>Back to top ↑</button>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  STYLES                                                             */
/* ------------------------------------------------------------------ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

.pf{
  --bg:#0a0a0c; --bg2:#101013; --bg3:#16161b;
  --tx:#ededef; --dim:#a0a0a8; --faint:#6b6b74;
  --acc:#f5b454; --acc-soft:#f5b45422; --acc2:#8aa2ff;
  --line:rgba(255,255,255,.09); --line2:rgba(255,255,255,.055);
  --nav-1:rgba(10,10,12,.82); --nav-2:rgba(10,10,12,0); --menu-bg:rgba(10,10,12,.97);
  --disp:'Bricolage Grotesque',sans-serif; --body:'Inter',sans-serif; --mono:'JetBrains Mono',monospace;
  background:var(--bg); color:var(--tx); font-family:var(--body);
  -webkit-font-smoothing:antialiased; line-height:1.5; position:relative; overflow-x:hidden;
}
.pf[data-theme="light"]{
  --bg:#f7f7f4; --bg2:#ffffff; --bg3:#eeeeea;
  --tx:#16161a; --dim:#4f4f59; --faint:#82828c;
  --acc:#b9710d; --acc-soft:#b9710d14; --acc2:#4a5bd4;
  --line:rgba(0,0,0,.13); --line2:rgba(0,0,0,.07);
  --nav-1:rgba(247,247,244,.86); --nav-2:rgba(247,247,244,0); --menu-bg:rgba(247,247,244,.97);
}
.pf[data-theme="light"] .grain{ mix-blend-mode:multiply; opacity:.025; }
.pf[data-theme="light"] .aurora{ opacity:.55; }
.pf *{ box-sizing:border-box; margin:0; }
.pf ::selection{ background:var(--acc); color:#fff; }
.pf a{ color:inherit; text-decoration:none; }
.pf button{ font-family:inherit; cursor:pointer; background:none; border:none; color:inherit; }

/* scroll progress */
.scroll-progress{ position:fixed; top:0; left:0; right:0; height:2px; z-index:201; pointer-events:none; }
.scroll-progress i{ display:block; height:100%; width:100%; transform:scaleX(0); transform-origin:0 50%;
  background:linear-gradient(90deg,var(--acc),var(--acc2)); transition:transform .1s linear; }

/* cursor */
.cursor-dot,.cursor-ring{ position:fixed; top:0; left:0; pointer-events:none; z-index:9999; border-radius:50%; mix-blend-mode:difference; }
.cursor-dot{ width:7px; height:7px; background:#fff; margin:-3.5px 0 0 -3.5px; }
.cursor-ring{ width:34px; height:34px; border:1px solid rgba(255,255,255,.5); margin:-17px 0 0 -17px; transition:width .25s, height .25s, margin .25s, border-color .25s; }
.cursor-ring--big{ width:64px; height:64px; margin:-32px 0 0 -32px; border-color:var(--acc); }
@media (hover:none),(pointer:coarse){ .cursor-dot,.cursor-ring{ display:none; } }

/* grain */
.grain{ position:fixed; inset:0; z-index:9998; pointer-events:none; opacity:.04; mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

/* reveal + entrance */
.reveal{ opacity:0; transform:translateY(26px); transition:opacity .85s cubic-bezier(.22,1,.36,1), transform .85s cubic-bezier(.22,1,.36,1); }
.reveal.in{ opacity:1; transform:none; }
@keyframes up{ from{ opacity:0; transform:translateY(30px);} to{ opacity:1; transform:none;} }
.anim-up{ opacity:0; animation:up .9s cubic-bezier(.22,1,.36,1) forwards; }

/* layout */
.section{ max-width:1200px; margin:0 auto; padding:clamp(80px,11vw,150px) clamp(22px,5vw,64px); position:relative; }
.eyebrow{ font-family:var(--mono); font-size:12px; letter-spacing:.16em; text-transform:uppercase; color:var(--acc); margin-bottom:20px; }
.section-head{ margin-bottom:clamp(40px,6vw,72px); max-width:760px; }
.section-title{ font-family:var(--disp); font-weight:700; font-size:clamp(30px,5.2vw,58px); letter-spacing:-.02em; line-height:1.02; }
.section-note{ color:var(--dim); margin-top:16px; font-size:15px; }

/* NAV */
.nav{ position:fixed; top:0; left:0; right:0; z-index:200; display:flex; align-items:center; justify-content:space-between;
  padding:18px clamp(22px,5vw,64px); backdrop-filter:blur(12px); background:linear-gradient(to bottom, var(--nav-1), var(--nav-2)); }
.brand{ display:flex; align-items:center; gap:8px; }
.brand-mark{ font-family:var(--disp); font-weight:800; font-size:19px; letter-spacing:-.02em; }
.brand-dot{ width:6px; height:6px; border-radius:50%; background:var(--acc); box-shadow:0 0 10px var(--acc); }
.nav-links{ display:flex; gap:30px; position:absolute; left:50%; transform:translateX(-50%); }
.nav-link{ font-size:14px; color:var(--dim); letter-spacing:.01em; transition:color .25s; position:relative; }
.nav-link::after{ content:''; position:absolute; left:0; bottom:-5px; width:0; height:1px; background:var(--acc); transition:width .3s; }
.nav-link:hover{ color:var(--tx); } .nav-link:hover::after{ width:100%; }
.nav-link.active{ color:var(--tx); } .nav-link.active::after{ width:100%; }
.nav-actions{ display:flex; align-items:center; gap:14px; }
.theme-toggle{ display:inline-flex; align-items:center; justify-content:center; width:38px; height:38px; border:1px solid var(--line);
  border-radius:100px; color:var(--tx); transition:border-color .3s, color .3s, transform .3s; }
.theme-toggle:hover{ border-color:var(--acc); color:var(--acc); }
.nav-cta{ font-size:13.5px; padding:9px 18px; border:1px solid var(--line); border-radius:100px; transition:border-color .3s, background .3s, color .3s; }
.nav-cta:hover{ background:var(--acc); border-color:var(--acc); color:#11110a; }
.nav-burger{ display:none; }
@media (max-width:880px){ .nav-links,.nav-cta{ display:none; } .nav-burger{ display:flex; } }

/* mobile menu */
.menu{ position:fixed; inset:0; z-index:150; background:var(--menu-bg); backdrop-filter:blur(8px);
  display:flex; flex-direction:column; justify-content:center; gap:6px; padding:0 28px;
  opacity:0; pointer-events:none; transition:opacity .4s; }
.menu--open{ opacity:1; pointer-events:auto; }
.menu-item{ font-family:var(--disp); font-weight:700; font-size:clamp(34px,9vw,52px); letter-spacing:-.02em; text-align:left;
  display:flex; align-items:baseline; gap:16px; opacity:0; transform:translateY(16px); transition:opacity .5s, transform .5s, color .25s; }
.menu--open .menu-item{ opacity:1; transform:none; }
.menu-item:hover{ color:var(--acc); }
.menu-idx{ font-family:var(--mono); font-size:14px; font-weight:400; color:var(--acc); }
.menu-foot{ position:absolute; bottom:38px; left:28px; font-family:var(--mono); font-size:13px; color:var(--dim); }
.menu-foot a{ color:var(--acc); }

/* HERO */
.hero{ position:relative; min-height:100svh; display:flex; flex-direction:column; justify-content:center;
  max-width:1200px; margin:0 auto; padding:120px clamp(22px,5vw,64px) 0; overflow:hidden; }
.aurora{ position:absolute; top:-20%; right:-10%; width:80vw; height:80vw; max-width:900px; max-height:900px; z-index:0; pointer-events:none;
  background:radial-gradient(closest-side, rgba(245,180,84,.20), transparent 70%),
            radial-gradient(closest-side, rgba(138,162,255,.14), transparent 70%);
  background-position:30% 30%, 70% 60%; background-repeat:no-repeat; filter:blur(20px); animation:drift 16s ease-in-out infinite alternate; }
@keyframes drift{ to{ transform:translate(-6%,5%) scale(1.08); } }
.hero-inner{ position:relative; z-index:2; max-width:920px; }
.hero-eyebrow{ margin-bottom:30px; }
.pill{ display:inline-flex; align-items:center; gap:9px; font-family:var(--mono); font-size:12.5px; letter-spacing:.04em;
  color:var(--dim); border:1px solid var(--line); border-radius:100px; padding:8px 15px; }
.ping{ width:7px; height:7px; border-radius:50%; background:#4ade80; box-shadow:0 0 0 0 rgba(74,222,128,.6); animation:ping 2s infinite; }
@keyframes ping{ 0%{ box-shadow:0 0 0 0 rgba(74,222,128,.5);} 70%{ box-shadow:0 0 0 7px rgba(74,222,128,0);} 100%{ box-shadow:0 0 0 0 rgba(74,222,128,0);} }
.hero-title{ font-family:var(--disp); font-weight:700; font-size:clamp(44px,9.4vw,118px); line-height:.96; letter-spacing:-.035em; }
.line{ display:block; }
.accent{ color:var(--acc); }
.dot-accent{ color:var(--acc); }
.hero-sub{ margin-top:30px; max-width:600px; font-size:clamp(15px,1.7vw,18px); color:var(--dim); line-height:1.6; }
.hero-sub strong{ color:var(--tx); font-weight:600; }
.hero-cta{ margin-top:38px; display:flex; gap:14px; flex-wrap:wrap; }

.btn{ display:inline-flex; align-items:center; gap:9px; font-size:15px; font-weight:500; padding:14px 24px; border-radius:100px;
  transition:transform .3s cubic-bezier(.22,1,.36,1), background .3s, color .3s, border-color .3s; will-change:transform; }
.btn-primary{ background:var(--acc); color:#11110a; font-weight:600; }
.btn-primary:hover{ background:#ffc66e; }
.btn-ghost{ border:1px solid var(--line); color:var(--tx); }
.btn-ghost:hover{ border-color:var(--acc); color:var(--acc); }

.hero-marquee{ position:relative; z-index:2; margin-top:clamp(48px,8vh,90px); overflow:hidden;
  border-top:1px solid var(--line2); border-bottom:1px solid var(--line2); padding:16px 0;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent); mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent); }
.marquee-track{ display:flex; gap:42px; width:max-content; animation:marq 32s linear infinite; }
.marquee-item{ font-family:var(--mono); font-size:14px; color:var(--dim); display:inline-flex; align-items:center; gap:42px; white-space:nowrap; }
.m-star{ color:var(--acc); font-size:10px; }
@keyframes marq{ to{ transform:translateX(-50%); } }

.scroll-cue{ position:absolute; bottom:26px; left:clamp(22px,5vw,64px); z-index:2; font-family:var(--mono); font-size:12px;
  letter-spacing:.1em; color:var(--faint); display:flex; align-items:center; gap:8px; }
.scroll-cue svg{ animation:bob 1.8s ease-in-out infinite; }
@keyframes bob{ 50%{ transform:translateY(4px); } }

/* ABOUT */
.about-grid{ display:grid; grid-template-columns:1.4fr 1fr; gap:clamp(40px,6vw,80px); align-items:start; }
.about-copy .lead{ font-family:var(--disp); font-weight:600; font-size:clamp(22px,2.8vw,32px); line-height:1.25; letter-spacing:-.015em; margin-bottom:24px; }
.about-copy p{ color:var(--dim); margin-bottom:16px; max-width:54ch; }
.about-meta{ margin-top:32px; display:grid; gap:1px; background:var(--line2); border:1px solid var(--line2); border-radius:12px; overflow:hidden; }
.about-meta>div{ display:flex; justify-content:space-between; gap:16px; padding:14px 18px; background:var(--bg); }
.about-meta .k{ font-family:var(--mono); font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:var(--faint); }
.about-meta .v{ font-size:14px; color:var(--tx); text-align:right; }
.about-aside{ position:sticky; top:100px; }
.portrait{ aspect-ratio:4/5; border:1px solid var(--line); border-radius:16px; background:
  radial-gradient(120% 80% at 70% 10%, rgba(245,180,84,.10), transparent 60%), var(--bg2);
  display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; position:relative; overflow:hidden; }
.portrait-mono{ font-family:var(--disp); font-weight:800; font-size:clamp(56px,9vw,90px); color:rgba(255,255,255,.07); letter-spacing:-.03em; }
.pf[data-theme="light"] .portrait-mono{ color:rgba(0,0,0,.07); }
.portrait-img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
.stats{ margin-top:16px; display:grid; grid-template-columns:1fr 1fr; gap:1px; background:var(--line2); border:1px solid var(--line2); border-radius:12px; overflow:hidden; }
.stat{ background:var(--bg); padding:18px; }
.stat-n{ display:block; font-family:var(--disp); font-weight:700; font-size:30px; color:var(--acc); letter-spacing:-.02em; }
.stat-l{ font-size:12.5px; color:var(--dim); }

/* PROJECTS */
.projects{ display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.card{ height:100%; }
.card--flagship{ grid-column:1/-1; }
.card>article{ height:100%; border:1px solid var(--line); border-radius:18px; padding:clamp(24px,3vw,34px); background:var(--bg2);
  display:flex; flex-direction:column; transition:border-color .4s, transform .18s ease, background .4s; position:relative; overflow:hidden;
  transform-style:preserve-3d; will-change:transform; }
.card>article::before{ content:''; position:absolute; inset:0; background:radial-gradient(240px circle at var(--mx,80%) var(--my,0%), rgba(245,180,84,.12), transparent 60%);
  opacity:0; transition:opacity .4s; pointer-events:none; }
.card>article:hover{ border-color:rgba(245,180,84,.4); }
.card>article:hover::before{ opacity:1; }
.card--flagship .card-blurb{ max-width:74ch; }
.card-top{ display:flex; align-items:center; justify-content:space-between; margin-bottom:22px; }
.card-status{ display:inline-flex; align-items:center; gap:8px; font-family:var(--mono); font-size:12px; letter-spacing:.05em; color:var(--dim); }
.dot{ width:8px; height:8px; border-radius:50%; }
.dot--live{ background:#4ade80; box-shadow:0 0 10px #4ade80; animation:ping 2.4s infinite; }
.dot--ai{ background:var(--acc2); box-shadow:0 0 10px var(--acc2); }
.dot--mobile{ background:var(--acc); box-shadow:0 0 10px var(--acc); }
.card-year{ font-family:var(--mono); font-size:12px; color:var(--faint); }
.card-name{ font-family:var(--disp); font-weight:700; font-size:clamp(26px,3.4vw,40px); letter-spacing:-.02em; line-height:1; }
.card--flagship .card-name{ font-size:clamp(34px,5vw,60px); }
.card-full{ font-size:14px; color:var(--acc); margin-top:8px; font-weight:500; }
.card-blurb{ color:var(--dim); font-size:14.5px; margin-top:16px; line-height:1.6; flex:1; }
.card-stack{ display:flex; flex-wrap:wrap; gap:8px; margin-top:22px; }
.chip{ font-family:var(--mono); font-size:11.5px; color:var(--dim); border:1px solid var(--line); border-radius:100px; padding:5px 11px; }
.card-foot{ display:flex; align-items:center; justify-content:space-between; gap:16px; margin-top:24px; padding-top:20px; border-top:1px solid var(--line2); }
.card-role{ font-family:var(--mono); font-size:11.5px; letter-spacing:.04em; color:var(--faint); text-transform:uppercase; }
.card-link{ display:inline-flex; align-items:center; gap:6px; font-size:14px; font-weight:600; color:var(--tx); transition:gap .3s, color .3s; }
.card-link:hover{ color:var(--acc); gap:10px; }
.card-link--muted{ color:var(--faint); font-weight:400; }

/* STACK */
.stack-grid{ display:grid; grid-template-columns:repeat(5,1fr); gap:1px; background:var(--line2); border:1px solid var(--line2); border-radius:16px; overflow:hidden; }
.stack-col{ background:var(--bg); padding:28px 24px; }
.stack-label{ font-family:var(--mono); font-size:12px; letter-spacing:.08em; text-transform:uppercase; color:var(--acc); margin-bottom:18px; }
.stack-list{ list-style:none; display:flex; flex-direction:column; gap:11px; }
.stack-list li{ font-size:15px; color:var(--tx); transition:color .25s, transform .25s; }
.stack-list li:hover{ color:var(--acc); transform:translateX(4px); }

/* TIMELINE */
.timeline{ display:flex; flex-direction:column; gap:0; }
.tl-row{ display:grid; grid-template-columns:200px 1fr; gap:32px; padding:34px 0; border-top:1px solid var(--line2); }
.tl-row:last-child{ border-bottom:1px solid var(--line2); }
.tl-period{ font-family:var(--mono); font-size:13px; color:var(--faint); padding-top:4px; }
.tl-org{ font-family:var(--disp); font-weight:700; font-size:clamp(22px,2.8vw,30px); letter-spacing:-.015em; }
.tl-role{ font-size:14px; color:var(--acc); margin-top:4px; font-weight:500; }
.tl-points{ list-style:none; margin-top:16px; display:flex; flex-direction:column; gap:10px; }
.tl-points li{ position:relative; padding-left:18px; color:var(--dim); font-size:14.5px; line-height:1.55; max-width:62ch; }
.tl-points li::before{ content:''; position:absolute; left:0; top:9px; width:5px; height:5px; border-radius:50%; background:var(--acc); }

/* CONTACT */
.contact{ text-align:center; overflow:hidden; }
.aurora--contact{ top:auto; bottom:-30%; right:auto; left:50%; transform:translateX(-50%); opacity:.7; }
.contact-inner{ position:relative; z-index:2; max-width:760px; margin:0 auto; }
.contact-title{ font-family:var(--disp); font-weight:700; font-size:clamp(38px,7.5vw,86px); letter-spacing:-.03em; line-height:1; margin:18px 0 0; }
.contact .eyebrow{ display:block; }
.contact-sub{ color:var(--dim); margin:26px auto 0; max-width:52ch; font-size:16px; }
.contact-actions{ display:flex; gap:14px; justify-content:center; flex-wrap:wrap; margin-top:36px; }
.socials{ display:flex; gap:28px; justify-content:center; flex-wrap:wrap; margin-top:40px; }
.socials a,.socials span{ display:inline-flex; align-items:center; gap:9px; font-size:14px; color:var(--dim); transition:color .25s; }
.socials a:hover{ color:var(--acc); }

/* FOOTER */
.footer{ max-width:1200px; margin:0 auto; padding:30px clamp(22px,5vw,64px); border-top:1px solid var(--line2);
  display:flex; align-items:center; justify-content:space-between; gap:16px; font-size:13px; color:var(--faint); }
.footer-mid{ font-family:var(--mono); }
.footer-top:hover{ color:var(--acc); }

/* RESPONSIVE */
@media (max-width:880px){
  .about-grid{ grid-template-columns:1fr; }
  .about-aside{ position:static; }
  .projects{ grid-template-columns:1fr; }
  .stack-grid{ grid-template-columns:1fr 1fr; }
  .tl-row{ grid-template-columns:1fr; gap:10px; }
  .footer{ flex-direction:column; text-align:center; }
}
@media (max-width:520px){
  .stack-grid{ grid-template-columns:1fr; }
  .stats{ grid-template-columns:1fr 1fr; }
  .hero-cta{ width:100%; } .hero-cta .btn{ flex:1 1 auto; justify-content:center; }
}

@media (prefers-reduced-motion:reduce){
  .reveal,.anim-up{ opacity:1 !important; transform:none !important; animation:none !important; transition:none !important; }
  .aurora,.marquee-track,.ping,.dot--live,.scroll-cue svg{ animation:none !important; }
  .card>article{ transition:border-color .4s, background .4s !important; }
}
`;
