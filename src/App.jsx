import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   PALETTE
   Black  : #0E0E0E  (near-black base)
   Off-white: #F5F3EE (warm white surfaces)
   Cream  : #FAF8F4  (page background)
   Red    : #C0281E  (accent – authority, urgency)
   Red-muted: #E8D5D3 (red tint for backgrounds)
   Green  : #1A5C3A  (accent – growth, systems)
   Green-muted: #D4E6DC (green tint for backgrounds)
   Mid-gray: #6B6862
   Border : #E2DDD7
───────────────────────────────────────────── */

const NAV_LINKS = [
  { label: "What We Build", href: "#what-we-do" },
  { label: "Our Approach", href: "#approach" },
  { label: "Flagship Initiative", href: "#flagship" },
  { label: "Why It Matters", href: "#why" },
  { label: "Get Involved", href: "#involved" },
];

const PILLARS = [
  {
    id: "01",
    color: "green",
    title: "Digital Public Infrastructure",
    desc: "We build open, reusable systems—not one-off apps. Every platform we create is designed to serve as foundational infrastructure that governments, civil society, and citizens can build upon.",
  },
  {
    id: "02",
    color: "red",
    title: "Accountability Architecture",
    desc: "We design for accountability by default. Our systems create auditable, tamper-resistant records of public service delivery, public finance, and government commitments.",
  },
  {
    id: "03",
    color: "green",
    title: "Citizen Data Systems",
    desc: "We return data ownership to citizens. Our platforms generate structured, actionable data from the ground up—enabling evidence-based advocacy, policy reform, and institutional accountability.",
  },
  {
    id: "04",
    color: "red",
    title: "Scalable Governance Tooling",
    desc: "We build for the continent. Our architecture is multi-country, multi-language, and designed to operate across fragmented institutional environments.",
  },
];

const TEAM = [
  {
    initials: "NJA",
    name: "Noelle J. Atieno",
    role: "Executive Director & Founder",
    bio: "Governance and strategic studies professional with deep experience in civic systems, public finance, and participatory development. Studied at Maseno University; committed to building Africa's digital governance layer.",
  },
  {
    initials: "BOG",
    name: "Brian O. Ogango",
    role: "Treasurer",
    bio: "Finance and cooperative management expert. Former Google Digital Skills Trainer. Served as Student Council President at Cooperative University of Kenya. Recognized among Kenya's top 100 student leaders.",
  },
  {
    initials: "NM",
    name: "Nissily Mushani",
    role: "Secretary",
    bio: "Research practitioner focused on climate resilience and community-led policy. Dedicated to amplifying local voices—especially women and youth—in governance systems.",
  },
];

const STATS = [
  { value: "54", label: "African countries in scope" },
  { value: "1B+", label: "Citizens without accountability mechanisms" },
  { value: "2025", label: "Healthcare platform launch" },
];

function useVisible(ref) {
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); obs.disconnect(); }
    }, { threshold: 0.12 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return v;
}

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const v = useVisible(ref);
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0,
      transform: v ? "translateY(0)" : "translateY(20px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

export default function DDAWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState("contributors");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Playfair Display', Georgia, serif", background: "#FAF8F4", color: "#0E0E0E", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #1A5C3A; color: #FAF8F4; }
        a { color: inherit; text-decoration: none; }
        body { -webkit-font-smoothing: antialiased; }

        .sans { font-family: 'IBM Plex Sans', system-ui, sans-serif; }
        .serif { font-family: 'Playfair Display', Georgia, serif; }

        .wrap { max-width: 1160px; margin: 0 auto; padding: 0 40px; }
        @media (max-width: 720px) { .wrap { padding: 0 24px; } }

        .sec { padding: 96px 0; }
        @media (max-width: 720px) { .sec { padding: 64px 0; } }

        .section-tag {
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: #1A5C3A; margin-bottom: 20px;
          display: flex; align-items: center; gap: 10px;
        }
        .section-tag::before {
          content: ''; display: block;
          width: 24px; height: 1.5px; background: #1A5C3A;
        }

        .h1 { font-size: clamp(36px, 5.5vw, 68px); font-weight: 400; line-height: 1.09; letter-spacing: -0.02em; color: #0E0E0E; }
        .h2 { font-size: clamp(26px, 3.5vw, 44px); font-weight: 400; line-height: 1.18; letter-spacing: -0.015em; color: #0E0E0E; }
        .h3 { font-family: 'IBM Plex Sans', sans-serif; font-size: 16px; font-weight: 500; line-height: 1.35; color: #0E0E0E; }

        .body { font-family: 'IBM Plex Sans', sans-serif; font-size: 16px; font-weight: 300; line-height: 1.75; color: #4A4643; }
        .body-sm { font-family: 'IBM Plex Sans', sans-serif; font-size: 14px; font-weight: 300; line-height: 1.65; color: #6B6862; }

        .btn-primary {
          font-family: 'IBM Plex Sans', sans-serif;
          display: inline-flex; align-items: center; gap: 8px;
          background: #0E0E0E; color: #FAF8F4;
          padding: 13px 28px; border-radius: 3px;
          font-size: 13px; font-weight: 400; letter-spacing: 0.02em;
          cursor: pointer; border: 1.5px solid #0E0E0E;
          transition: background 0.2s, color 0.2s;
        }
        .btn-primary:hover { background: #1A5C3A; border-color: #1A5C3A; }

        .btn-red {
          font-family: 'IBM Plex Sans', sans-serif;
          display: inline-flex; align-items: center; gap: 8px;
          background: #C0281E; color: #FAF8F4;
          padding: 13px 28px; border-radius: 3px;
          font-size: 13px; font-weight: 400; letter-spacing: 0.02em;
          cursor: pointer; border: 1.5px solid #C0281E;
          transition: background 0.2s;
        }
        .btn-red:hover { background: #A02318; border-color: #A02318; }

        .btn-outline {
          font-family: 'IBM Plex Sans', sans-serif;
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent; color: #0E0E0E;
          padding: 13px 28px; border-radius: 3px;
          font-size: 13px; font-weight: 400; letter-spacing: 0.02em;
          cursor: pointer; border: 1.5px solid #C5C0BA;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-outline:hover { border-color: #0E0E0E; }

        .divider { border: none; border-top: 1px solid #E2DDD7; }

        .card {
          background: #F5F3EE; border: 1px solid #E2DDD7;
          border-radius: 4px; padding: 32px;
          transition: border-color 0.2s;
        }
        .card:hover { border-color: #C5C0BA; }

        .card-green { background: #EBF3EE; border: 1px solid #B8D6C4; border-radius: 4px; padding: 32px; }
        .card-red { background: #F5EDEC; border: 1px solid #DDB8B5; border-radius: 4px; padding: 32px; }

        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }

        .tab-btn {
          font-family: 'IBM Plex Sans', sans-serif;
          padding: 9px 22px; border-radius: 3px;
          font-size: 13px; font-weight: 400; letter-spacing: 0.02em;
          cursor: pointer; border: 1.5px solid #E2DDD7;
          background: transparent; color: #6B6862;
          transition: all 0.2s;
        }
        .tab-btn.active { background: #0E0E0E; color: #FAF8F4; border-color: #0E0E0E; }

        .pill {
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 11px; font-weight: 400; letter-spacing: 0.08em;
          text-transform: uppercase; padding: 5px 13px;
          border-radius: 100px; border: 1px solid #E2DDD7; color: #6B6862;
          display: inline-block;
        }
        .pill-green { border-color: #B8D6C4; color: #1A5C3A; background: #EBF3EE; }
        .pill-red { border-color: #DDB8B5; color: #C0281E; background: #F5EDEC; }

        .nav-item {
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 13px; font-weight: 400; color: #6B6862;
          cursor: pointer; transition: color 0.2s; letter-spacing: 0.01em;
        }
        .nav-item:hover { color: #0E0E0E; }

        .check-row { display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; border-bottom: 1px solid #E2DDD7; }
        .check-row:last-child { border-bottom: none; }

        .number-hero { font-size: clamp(36px, 5vw, 56px); font-weight: 400; letter-spacing: -0.03em; line-height: 1; color: #0E0E0E; }

        .initials-badge {
          width: 46px; height: 46px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 12px; font-weight: 500; letter-spacing: 0.06em;
          flex-shrink: 0;
        }

        .accent-bar { width: 32px; height: 2px; margin-bottom: 20px; }
        .accent-bar-green { background: #1A5C3A; }
        .accent-bar-red { background: #C0281E; }

        .live-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #1A5C3A; display: inline-block;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; } 50% { opacity: 0.4; }
        }

        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: start; }
        @media (max-width: 860px) { .two-col { grid-template-columns: 1fr; gap: 48px; } }

        .footer-link {
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 13px; color: #6B6862; cursor: pointer;
          transition: color 0.2s;
        }
        .footer-link:hover { color: #0E0E0E; }

        .hero-rule { width: 1px; background: #E2DDD7; height: 56px; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(250,248,244,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid #E2DDD7" : "none",
        transition: "all 0.3s ease",
      }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div style={{ display: "flex", gap: 3 }}>
              <div style={{ width: 10, height: 22, background: "#C0281E", borderRadius: 1 }} />
              <div style={{ width: 10, height: 22, background: "#1A5C3A", borderRadius: 1 }} />
            </div>
            <div>
              <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: "0.06em", color: "#0E0E0E", lineHeight: 1.2 }}>DDA</div>
              <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 10, color: "#6B6862", letterSpacing: "0.05em", lineHeight: 1 }}>Direct Democracy Africa</div>
            </div>
          </div>

          {/* Nav links */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="sans">
            {NAV_LINKS.map(l => (
              <span key={l.href} className="nav-item" onClick={() => go(l.href)}>{l.label}</span>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-outline" style={{ padding: "8px 18px", fontSize: 12 }} onClick={() => go("#involved")}>Get Involved</button>
            <button className="btn-primary" style={{ padding: "8px 18px", fontSize: 12 }} onClick={() => go("#flagship")}>Our Work</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{ background: "#FAF8F4", paddingTop: 64, borderBottom: "1px solid #E2DDD7" }}>
        <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96 }}>
          {/* Labels */}
          <div style={{ display: "flex", gap: 10, marginBottom: 40, flexWrap: "wrap" }}>
            <span className="pill">Civic Technology</span>
            <span className="pill pill-green">Digital Public Infrastructure</span>
            <span className="pill pill-red">Pan-African</span>
          </div>

          {/* Headline */}
          <FadeIn>
            <h1 className="h1" style={{ maxWidth: 820, marginBottom: 32 }}>
              Building the governance{" "}
              <span style={{ color: "#1A5C3A", fontStyle: "italic" }}>infrastructure</span>
              <br />Africa needs.
            </h1>
          </FadeIn>

          <FadeIn delay={80}>
            <p className="body" style={{ maxWidth: 520, marginBottom: 48, fontSize: 17 }}>
              Direct Democracy Africa designs and deploys open digital systems that make governance legible, accountable, and participatory—at continental scale.
            </p>
          </FadeIn>

          <FadeIn delay={140}>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 72 }}>
              <button className="btn-primary" onClick={() => go("#what-we-do")}>
                Explore Our Work
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2.5 6.5h8M7 4l3.5 2.5L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <button className="btn-outline" onClick={() => go("#involved")}>Join the Mission</button>
              <button className="btn-red" onClick={() => go("#involved")}>Support the Work</button>
            </div>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={180}>
            <div style={{ borderTop: "1px solid #E2DDD7", paddingTop: 48, display: "flex", gap: 0, flexWrap: "wrap" }}>
              {STATS.map((s, i) => (
                <div key={i} style={{
                  flex: "1 1 180px",
                  paddingRight: 48, paddingBottom: 8,
                  borderRight: i < STATS.length - 1 ? "1px solid #E2DDD7" : "none",
                  marginRight: i < STATS.length - 1 ? 48 : 0,
                }}>
                  <div className="number-hero serif">{s.value}</div>
                  <div className="body-sm" style={{ marginTop: 6 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── WHAT WE BUILD ── */}
      <div id="what-we-do" style={{ background: "#F5F3EE", borderBottom: "1px solid #E2DDD7" }}>
        <div className="wrap sec">
          <FadeIn>
            <div className="two-col">
              <div>
                <div className="section-tag">What We Build</div>
                <h2 className="h2" style={{ marginBottom: 24 }}>
                  Not apps.<br />Infrastructure.
                </h2>
                <p className="body" style={{ marginBottom: 20 }}>
                  DDA creates open digital systems that governments and civil society can operate, audit, and build upon. Our work begins where governance fails: in the gap between what public institutions promise and what citizens experience.
                </p>
                <p className="body" style={{ marginBottom: 36 }}>
                  We start with healthcare accountability. Then public finance. Then participatory planning. Each platform is designed from day one to be federated, multi-jurisdictional, and publicly owned.
                </p>
                <button className="btn-primary" onClick={() => go("#flagship")}>
                  See Our Flagship Platform →
                </button>
              </div>

              <div>
                {[
                  { label: "Citizen-facing reporting and verification systems", color: "green" },
                  { label: "Institutional performance dashboards", color: "green" },
                  { label: "Public finance tracking and anomaly detection", color: "red" },
                  { label: "Participatory governance interfaces", color: "green" },
                  { label: "Open data pipelines for policy advocacy", color: "red" },
                ].map((item, i) => (
                  <div key={i} className="check-row">
                    <div style={{
                      width: 22, height: 22, borderRadius: 2, flexShrink: 0, marginTop: 1,
                      background: item.color === "green" ? "#EBF3EE" : "#F5EDEC",
                      border: `1px solid ${item.color === "green" ? "#B8D6C4" : "#DDB8B5"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4l2.5 3L9 1" stroke={item.color === "green" ? "#1A5C3A" : "#C0281E"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="body" style={{ fontSize: 15 }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── PILLARS ── */}
      <div id="approach" style={{ background: "#FAF8F4", borderBottom: "1px solid #E2DDD7" }}>
        <div className="wrap sec">
          <FadeIn>
            <div className="section-tag">Our Approach</div>
            <h2 className="h2" style={{ marginBottom: 12, maxWidth: 520 }}>Four pillars. One architecture.</h2>
            <p className="body" style={{ marginBottom: 56, maxWidth: 520 }}>Each dimension of our work reinforces the others. Together they form a coherent governance technology stack.</p>
          </FadeIn>
          <div className="grid-2">
            {PILLARS.map((p, i) => (
              <FadeIn key={p.id} delay={i * 70}>
                <div className={`card-${p.color}`} style={{ height: "100%", padding: 36 }}>
                  <div style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: 11, fontWeight: 500, letterSpacing: "0.1em",
                    color: p.color === "green" ? "#1A5C3A" : "#C0281E",
                    marginBottom: 20,
                  }}>{p.id}</div>
                  <div className={`accent-bar accent-bar-${p.color}`} />
                  <h3 className="h3" style={{ marginBottom: 14, fontSize: 17 }}>{p.title}</h3>
                  <p className="body-sm" style={{ lineHeight: 1.7 }}>{p.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* ── FLAGSHIP ── */}
      <div id="flagship" style={{ background: "#0E0E0E", borderBottom: "1px solid #1E1E1E" }}>
        <div className="wrap sec">
          <FadeIn>
            <div className="two-col">
              <div>
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 28 }}>
                  <div className="live-dot" />
                  <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1A5C3A" }}>In Development</span>
                </div>
                <h2 className="h2 serif" style={{ color: "#FAF8F4", marginBottom: 24 }}>
                  Healthcare<br />Accountability<br />Platform
                </h2>
                <p className="body" style={{ color: "rgba(245,243,238,0.6)", marginBottom: 20 }}>
                  A structured digital system for citizens to report, verify, and escalate failures in public healthcare delivery—creating a real-time, tamper-resistant record of institutional performance.
                </p>
                <p className="body" style={{ color: "rgba(245,243,238,0.6)", marginBottom: 40 }}>
                  Built initially for Kenya, designed to federate across African health systems. Every submission is geocoded, timestamped, and routed to the appropriate accountability layer.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    display: "inline-flex", alignItems: "center", gap: 8,
                    background: "#1A5C3A", color: "#FAF8F4",
                    padding: "13px 28px", borderRadius: 3,
                    fontSize: 13, fontWeight: 400,
                    cursor: "pointer", border: "1.5px solid #1A5C3A",
                    transition: "background 0.2s",
                  }}>
                    Platform Launching 2025
                  </button>
                  <button style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    display: "inline-flex", alignItems: "center", gap: 8,
                    background: "transparent", color: "rgba(245,243,238,0.55)",
                    padding: "13px 28px", borderRadius: 3,
                    fontSize: 13, fontWeight: 400,
                    cursor: "pointer", border: "1.5px solid rgba(245,243,238,0.15)",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(245,243,238,0.35)"; e.currentTarget.style.color = "#FAF8F4"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(245,243,238,0.15)"; e.currentTarget.style.color = "rgba(245,243,238,0.55)"; }}
                    onClick={() => go("#involved")}
                  >
                    Get Project Updates →
                  </button>
                </div>
              </div>

              <FadeIn delay={100}>
                <div style={{ background: "#161616", border: "1px solid #2A2A2A", borderRadius: 6, padding: 36 }}>
                  <div style={{ marginBottom: 32 }}>
                    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C0281E", marginBottom: 20 }}>The Problem</div>
                    {[
                      "No reliable mechanism for citizens to report healthcare failures",
                      "Data on service quality is controlled entirely by providers",
                      "Accountability loops are informal, slow, and easily captured",
                    ].map((item, i) => (
                      <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid #222" }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#C0281E", marginTop: 8, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 14, fontWeight: 300, color: "rgba(245,243,238,0.5)", lineHeight: 1.6 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1A5C3A", marginBottom: 20 }}>Our Solution</div>
                    {[
                      "Structured citizen reporting with verification layers",
                      "Institutional performance data owned by the public",
                      "Escalation pathways into formal accountability systems",
                    ].map((item, i) => (
                      <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid #222" }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#1A5C3A", marginTop: 8, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 14, fontWeight: 300, color: "rgba(245,243,238,0.5)", lineHeight: 1.6 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── WHY IT MATTERS ── */}
      <div id="why" style={{ background: "#FAF8F4", borderBottom: "1px solid #E2DDD7" }}>
        <div className="wrap sec">
          <FadeIn>
            <div className="section-tag">Why It Matters</div>
            <h2 className="h2" style={{ maxWidth: 640, marginBottom: 20 }}>
              Governance failures are infrastructure failures.
            </h2>
            <p className="body" style={{ maxWidth: 600, marginBottom: 64 }}>
              Across Africa, the gap between constitutional promise and service delivery reality is not primarily a funding problem. It is an information architecture problem. Citizens lack structured channels to document failures. Institutions lack reliable data on their own performance. Reformers lack the evidence to drive change.
            </p>
          </FadeIn>
          <div className="grid-3">
            {[
              { stat: "~600M", label: "Africans lack reliable healthcare access", detail: "Not because facilities don't exist—because accountability gaps allow chronic underperformance to go unrecorded.", color: "red" },
              { stat: "$148B", label: "Lost annually to corruption in African public sectors", detail: "Most of it invisible to citizens, traceable only if structured reporting infrastructure exists.", color: "green" },
              { stat: "0", label: "Pan-African citizen accountability platforms at scale", detail: "The infrastructure gap DDA is purpose-built to close.", color: "red" },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div style={{
                  background: item.color === "green" ? "#EBF3EE" : "#F5EDEC",
                  border: `1px solid ${item.color === "green" ? "#B8D6C4" : "#DDB8B5"}`,
                  borderRadius: 4, padding: 36,
                }}>
                  <div className="serif" style={{ fontSize: 48, fontWeight: 400, lineHeight: 1, color: item.color === "green" ? "#1A5C3A" : "#C0281E", marginBottom: 14 }}>{item.stat}</div>
                  <div className="sans" style={{ fontSize: 14, fontWeight: 500, color: "#0E0E0E", marginBottom: 12, lineHeight: 1.4 }}>{item.label}</div>
                  <p className="body-sm">{item.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* ── TEAM ── */}
      <div id="team" style={{ background: "#F5F3EE", borderBottom: "1px solid #E2DDD7" }}>
        <div className="wrap sec">
          <FadeIn>
            <div className="section-tag">The Team</div>
            <h2 className="h2" style={{ maxWidth: 480, marginBottom: 12 }}>Built by practitioners,<br />not observers.</h2>
            <p className="body" style={{ maxWidth: 560, marginBottom: 56 }}>
              DDA was founded by governance professionals who have worked inside African civic systems. We understand the constraints—and we are building around them.
            </p>
          </FadeIn>
          <div className="grid-3" style={{ marginBottom: 32 }}>
            {TEAM.map((m, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="card" style={{ height: "100%" }}>
                  <div className="initials-badge" style={{
                    background: i % 2 === 0 ? "#EBF3EE" : "#F5EDEC",
                    border: `1px solid ${i % 2 === 0 ? "#B8D6C4" : "#DDB8B5"}`,
                    color: i % 2 === 0 ? "#1A5C3A" : "#C0281E",
                    marginBottom: 20,
                  }}>{m.initials}</div>
                  <div className="sans" style={{ fontSize: 15, fontWeight: 500, color: "#0E0E0E", marginBottom: 4 }}>{m.name}</div>
                  <div className="sans" style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: i % 2 === 0 ? "#1A5C3A" : "#C0281E", marginBottom: 16 }}>{m.role}</div>
                  <p className="body-sm">{m.bio}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={200}>
            <div style={{ background: "#FAF8F4", border: "1px solid #E2DDD7", borderRadius: 4, padding: "28px 36px", display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ flex: 1 }}>
                <div className="sans" style={{ fontSize: 12, fontWeight: 500, color: "#6B6862", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>Advisory Board</div>
                <div className="sans" style={{ fontSize: 14, color: "#4A4643", lineHeight: 1.6 }}>We are actively building our advisory network. If you are a governance, technology, or policy expert and want to shape this work — we want to hear from you.</div>
              </div>
              <button className="btn-outline" style={{ flexShrink: 0, fontSize: 12 }} onClick={() => go("#involved")}>Express Interest →</button>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── GET INVOLVED ── */}
      <div id="involved" style={{ background: "#FAF8F4", borderBottom: "1px solid #E2DDD7" }}>
        <div className="wrap sec">
          <FadeIn>
            <div className="section-tag">Get Involved</div>
            <h2 className="h2" style={{ maxWidth: 500, marginBottom: 12 }}>
              This is infrastructure work.<br />It needs your expertise.
            </h2>
            <p className="body" style={{ maxWidth: 520, marginBottom: 40 }}>
              We are pre-scale and building for the long term. Every contributor and funder at this stage shapes the architecture before it is set.
            </p>
          </FadeIn>

          <FadeIn>
            <div style={{ display: "flex", gap: 8, marginBottom: 40, flexWrap: "wrap" }}>
              {[{ id: "contributors", label: "Contributors & Volunteers" }, { id: "donors", label: "Donors & Funders" }].map(t => (
                <button key={t.id} className={`tab-btn${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>
              ))}
            </div>
          </FadeIn>

          {tab === "contributors" && (
            <FadeIn>
              <div className="two-col">
                <div>
                  <p className="body" style={{ marginBottom: 20 }}>
                    DDA needs builders, researchers, and systems thinkers. If you have skills in technology, governance, data, communications, or operations—your contribution directly accelerates the infrastructure we are building.
                  </p>
                  <p className="body" style={{ marginBottom: 32 }}>
                    This is not volunteer work in the traditional sense. This is contribution to public digital infrastructure that will outlast any of us.
                  </p>
                  <div style={{ marginBottom: 36 }}>
                    {["Software Engineering (full-stack, mobile)", "UX / Product Design", "Data Science & Policy Research", "Legal & Governance", "Communications & Partnerships"].map((r, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 0", borderBottom: "1px solid #E2DDD7" }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#1A5C3A", flexShrink: 0 }} />
                        <span className="body" style={{ fontSize: 14 }}>{r}</span>
                      </div>
                    ))}
                  </div>
                  <button className="btn-primary">Apply to Contribute →</button>
                </div>
                <div className="card-green" style={{ padding: 36 }}>
                  <div className="sans" style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1A5C3A", marginBottom: 24 }}>Why This Matters Now</div>
                  {[
                    { q: "High leverage", a: "We are pre-scale. Every contributor shapes the architecture before it is set." },
                    { q: "Long-term impact", a: "This infrastructure will serve millions of citizens across multiple countries." },
                    { q: "Open by default", a: "All systems are designed to be open-source and publicly auditable." },
                  ].map((item, i) => (
                    <div key={i} style={{ padding: "16px 0", borderBottom: "1px solid #B8D6C4" }}>
                      <div className="sans" style={{ fontSize: 14, fontWeight: 500, color: "#0E0E0E", marginBottom: 6 }}>{item.q}</div>
                      <div className="sans" style={{ fontSize: 13, fontWeight: 300, color: "#4A4643", lineHeight: 1.6 }}>{item.a}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}

          {tab === "donors" && (
            <FadeIn>
              <div className="two-col">
                <div>
                  <p className="body" style={{ marginBottom: 20 }}>
                    DDA is building digital governance infrastructure—the kind that foundations, bilateral donors, and impact investors recognize as high-leverage, high-durability work.
                  </p>
                  <p className="body" style={{ marginBottom: 32 }}>
                    We are currently at the pre-institutional funding stage. Early investment goes directly into platform development, governance design, and operational capacity.
                  </p>
                  <div style={{ marginBottom: 36 }}>
                    {[
                      "Foundations focused on governance, health, or democracy",
                      "Bilateral and multilateral development programs",
                      "Impact-first technology investors",
                      "Corporate social investment programs",
                    ].map((r, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid #E2DDD7" }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#C0281E", flexShrink: 0, marginTop: 8 }} />
                        <span className="body" style={{ fontSize: 14 }}>{r}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <button className="btn-red">Request a Briefing</button>
                    <button className="btn-outline">Download Concept Note</button>
                  </div>
                </div>
                <div className="card-red" style={{ padding: 36 }}>
                  <div className="sans" style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C0281E", marginBottom: 24 }}>What You're Funding</div>
                  {[
                    { label: "Platform development", sub: "Healthcare accountability system, Phase 1" },
                    { label: "Governance architecture", sub: "Legal structure, institutional partnerships, data governance" },
                    { label: "Operational capacity", sub: "Core team, field partnerships, pilot deployment" },
                    { label: "Open infrastructure", sub: "All code and data governance documentation released publicly" },
                  ].map((item, i) => (
                    <div key={i} style={{ padding: "16px 0", borderBottom: "1px solid #DDB8B5" }}>
                      <div className="sans" style={{ fontSize: 14, fontWeight: 500, color: "#0E0E0E", marginBottom: 5 }}>{item.label}</div>
                      <div className="sans" style={{ fontSize: 13, fontWeight: 300, color: "#6B6862", lineHeight: 1.5 }}>{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </div>

      {/* ── FINAL CTA ── */}
      <div style={{ background: "#0E0E0E" }}>
        <div className="wrap" style={{ paddingTop: 112, paddingBottom: 112, textAlign: "center" }}>
          <FadeIn>
            <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 32 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#C0281E" }} />
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#1A5C3A" }} />
            </div>
            <h2 className="h2 serif" style={{ color: "#FAF8F4", maxWidth: 560, margin: "0 auto 20px" }}>
              Africa's governance infrastructure is being built. Now.
            </h2>
            <p className="body" style={{ color: "rgba(245,243,238,0.5)", maxWidth: 460, margin: "0 auto 48px" }}>
              DDA is early-stage, serious, and building for the long term. If you are a builder, funder, partner, or institution that wants to be part of this — we want to hear from you.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "#1A5C3A", color: "#FAF8F4",
                padding: "15px 32px", borderRadius: 3,
                fontSize: 14, fontWeight: 400,
                cursor: "pointer", border: "1.5px solid #1A5C3A",
                transition: "background 0.2s",
              }} onClick={() => go("#involved")}>
                Join the Mission →
              </button>
              <button style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "transparent", color: "rgba(245,243,238,0.6)",
                padding: "15px 32px", borderRadius: 3,
                fontSize: 14, fontWeight: 400,
                cursor: "pointer", border: "1.5px solid rgba(245,243,238,0.15)",
                transition: "border-color 0.2s, color 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(245,243,238,0.4)"; e.currentTarget.style.color = "#FAF8F4"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(245,243,230,0.15)"; e.currentTarget.style.color = "rgba(245,243,238,0.6)"; }}
              >
                Contact Us
              </button>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#070707", borderTop: "1px solid #1A1A1A", padding: "44px 0" }}>
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", gap: 3 }}>
              <div style={{ width: 8, height: 18, background: "#C0281E", borderRadius: 1 }} />
              <div style={{ width: 8, height: 18, background: "#1A5C3A", borderRadius: 1 }} />
            </div>
            <div>
              <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: "0.06em", color: "#FAF8F4", lineHeight: 1.2 }}>Direct Democracy Africa</div>
              <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 10, color: "#444", letterSpacing: "0.04em" }}>Nairobi, Kenya</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {NAV_LINKS.map(l => (
              <span key={l.href} className="footer-link" onClick={() => go(l.href)}>{l.label}</span>
            ))}
          </div>
          <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: "#333" }}>
            © 2025 DDA
          </div>
        </div>
      </footer>
    </div>
  );
}
