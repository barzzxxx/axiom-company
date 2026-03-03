import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Services", "Work", "Team", "Contact"];

const SERVICES = [
  { icon: "◈", title: "Strategic Design", desc: "We craft visual systems that resonate. From brand identity to UI/UX, every pixel has purpose.", color: "#FF4D00" },
  { icon: "⬡", title: "Digital Engineering", desc: "Full-stack development with modern architecture. Performant, scalable, and beautifully crafted code.", color: "#00E5FF" },
  { icon: "◭", title: "Growth Marketing", desc: "Data-driven campaigns that convert. We turn insights into revenue and audiences into advocates.", color: "#FFCE00" },
  { icon: "⬟", title: "AI Integration", desc: "Future-proof your business with intelligent automation. We embed AI that actually makes a difference.", color: "#B8FF3F" },
];

const PROJECTS = [
  { name: "NUVORA", cat: "Branding · Web", year: "2024", bg: "#0D0D0D", accent: "#FF4D00" },
  { name: "AXIOM", cat: "Product · Mobile", year: "2024", bg: "#111827", accent: "#00E5FF" },
  { name: "HELIX", cat: "Identity · Campaign", year: "2023", bg: "#0A0A14", accent: "#FFCE00" },
  { name: "PULSAR", cat: "AI · Platform", year: "2023", bg: "#080D08", accent: "#B8FF3F" },
];

const TEAM = [
  { name: "Aiko Tanaka", role: "CEO & Founder", initials: "AT", color: "#FF4D00" },
  { name: "Marcus Reid", role: "CTO", initials: "MR", color: "#00E5FF" },
  { name: "Priya Nair", role: "Head of Design", initials: "PN", color: "#FFCE00" },
  { name: "Leo Santos", role: "Lead Engineer", initials: "LS", color: "#B8FF3F" },
];

const STATS = [
  { num: "200+", label: "Projects Shipped" },
  { num: "98%", label: "Client Satisfaction" },
  { num: "12", label: "Years of Excellence" },
  { num: "40+", label: "Team Members" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Noise() {
  return (
    <svg style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 999, opacity: 0.03 }} xmlns="http://www.w3.org/2000/svg">
      <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  );
}

function Cursor() {
  const pos = useRef({ x: 0, y: 0 });
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dot.current) dot.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    };
    let raf;
    const animate = () => {
      if (ring.current) ring.current.style.transform = `translate(${pos.current.x - 16}px, ${pos.current.y - 16}px)`;
      raf = requestAnimationFrame(animate);
    };
    animate();
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={dot} style={{ position: "fixed", width: 8, height: 8, background: "#FF4D00", borderRadius: "50%", pointerEvents: "none", zIndex: 9999, top: 0, left: 0 }} />
      <div ref={ring} style={{ position: "fixed", width: 32, height: 32, border: "1px solid rgba(255,77,0,0.5)", borderRadius: "50%", pointerEvents: "none", zIndex: 9998, top: 0, left: 0, transition: "transform 0.12s ease-out" }} />
    </>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 48px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", background: scrolled ? "rgba(6,6,10,0.92)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none", transition: "all 0.4s ease" }}>
      <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 24, letterSpacing: 4, color: "#fff" }}>AXIOM<span style={{ color: "#FF4D00" }}>.</span></div>
      <div style={{ display: "flex", gap: 36 }}>
        {NAV_LINKS.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.6)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = "#FF4D00"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.6)"}
          >{l}</a>
        ))}
      </div>
      <a href="#contact" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#fff", background: "#FF4D00", padding: "10px 24px", textDecoration: "none", fontWeight: 700, transition: "all 0.2s" }}
        onMouseEnter={e => e.target.style.background = "#fff"}
        onMouseLeave={e => e.target.style.background = "#FF4D00"}
      >Get Started</a>
    </nav>
  );
}

function Hero() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const fn = () => setOffset(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden", paddingTop: 72 }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "80px 80px", transform: `translateY(${offset * 0.3}px)` }} />
      <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: 800, height: 400, background: "radial-gradient(ellipse, rgba(255,77,0,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "relative", padding: "0 48px", maxWidth: 1280, margin: "0 auto", width: "100%" }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: 4, color: "#FF4D00", textTransform: "uppercase", marginBottom: 32, opacity: 0, animation: "fadeUp 0.8s 0.2s forwards" }}>◈ Creative Studio · Est. 2012</div>
        <h1 style={{ margin: "0 0 32px", lineHeight: 0.9, fontFamily: "'Bebas Neue', cursive", letterSpacing: 2 }}>
          {["WE BUILD", "DIGITAL", "EXPERIENCES"].map((line, i) => (
            <div key={i} style={{ overflow: "hidden" }}>
              <span style={{ display: "block", fontSize: "clamp(72px, 12vw, 180px)", color: i === 1 ? "transparent" : "#fff", WebkitTextStroke: i === 1 ? "2px #FF4D00" : "none", opacity: 0, animation: `fadeUp 0.8s ${0.3 + i * 0.15}s forwards` }}>{line}</span>
            </div>
          ))}
        </h1>
        <div style={{ display: "flex", gap: 48, alignItems: "flex-end", flexWrap: "wrap" }}>
          <p style={{ maxWidth: 480, fontFamily: "'DM Sans', sans-serif", fontSize: 18, lineHeight: 1.7, color: "rgba(255,255,255,0.5)", margin: 0, opacity: 0, animation: "fadeUp 0.8s 0.75s forwards" }}>
            We are a full-service digital studio fusing strategy, design, and engineering to create brands and products that define industries.
          </p>
          <div style={{ display: "flex", gap: 16, opacity: 0, animation: "fadeUp 0.8s 0.9s forwards" }}>
            <a href="#work" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#06060A", background: "#fff", padding: "16px 36px", textDecoration: "none", fontWeight: 700, transition: "background 0.2s" }}
              onMouseEnter={e => e.target.style.background = "#FF4D00"}
              onMouseLeave={e => e.target.style.background = "#fff"}
            >View Our Work</a>
            <a href="#about" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#fff", padding: "16px 36px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)", transition: "all 0.2s" }}
              onMouseEnter={e => { e.target.style.borderColor = "#FF4D00"; e.target.style.color = "#FF4D00"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.color = "#fff"; }}
            >Our Story</a>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "14px 0", background: "rgba(255,77,0,0.06)" }}>
        <div style={{ display: "flex", animation: "marquee 20s linear infinite", whiteSpace: "nowrap" }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 14, letterSpacing: 4, color: "rgba(255,255,255,0.2)", paddingRight: 60 }}>
              DESIGN · ENGINEERING · STRATEGY · BRANDING · AI · MARKETING · GROWTH · INNOVATION · &nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
        {STATS.map((s, i) => (
          <div key={i} style={{ padding: "64px 48px", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(24px)", transition: `all 0.6s ${i * 0.1}s ease` }}>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(48px, 5vw, 80px)", color: "#FF4D00", lineHeight: 1 }}>{s.num}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: 2, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginTop: 8 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const [ref, inView] = useInView();
  return (
    <section id="about" ref={ref} style={{ padding: "140px 48px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 120, alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 4, color: "#FF4D00", textTransform: "uppercase", marginBottom: 24, opacity: inView ? 1 : 0, transition: "all 0.6s" }}>◈ About Us</div>
          <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(48px, 6vw, 96px)", lineHeight: 0.9, color: "#fff", margin: "0 0 40px", letterSpacing: 2, opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(32px)", transition: "all 0.8s 0.1s" }}>
            WE ARE<br /><span style={{ WebkitTextStroke: "2px #FF4D00", color: "transparent" }}>DIGITAL</span><br />PIONEERS
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, lineHeight: 1.8, color: "rgba(255,255,255,0.55)", margin: "0 0 24px", opacity: inView ? 1 : 0, transition: "all 0.8s 0.2s" }}>
            Since 2012, AXIOM Studio has been at the forefront of digital transformation — partnering with ambitious brands and startups to build experiences that captivate, convert, and endure.
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, lineHeight: 1.8, color: "rgba(255,255,255,0.55)", margin: "0 0 48px", opacity: inView ? 1 : 0, transition: "all 0.8s 0.3s" }}>
            We don't just build — we think, strategize, and create with intent. Our multidisciplinary team brings every vision to life with precision and passion.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", opacity: inView ? 1 : 0, transition: "all 0.8s 0.4s" }}>
            {["Strategy-First", "Design-Led", "Tech-Forward"].map((t, i) => (
              <span key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.1)", padding: "8px 16px" }}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ position: "relative", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateX(32px)", transition: "all 0.8s 0.2s" }}>
          <div style={{ aspectRatio: "4/5", background: "linear-gradient(135deg, #1a0a00, #0d0d0d)", border: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0 }}>
              <svg width="100%" height="100%" viewBox="0 0 400 500">
                <defs><radialGradient id="g1" cx="50%" cy="50%"><stop offset="0%" stopColor="#FF4D00" stopOpacity="0.3" /><stop offset="100%" stopColor="#FF4D00" stopOpacity="0" /></radialGradient></defs>
                <circle cx="200" cy="250" r="200" fill="url(#g1)" />
                <line x1="0" y1="0" x2="400" y2="500" stroke="rgba(255,77,0,0.15)" strokeWidth="1" />
                <line x1="400" y1="0" x2="0" y2="500" stroke="rgba(255,77,0,0.15)" strokeWidth="1" />
                <rect x="80" y="100" width="240" height="300" fill="none" stroke="rgba(255,77,0,0.2)" strokeWidth="1" />
                <rect x="120" y="140" width="160" height="220" fill="none" stroke="rgba(255,77,0,0.15)" strokeWidth="1" />
                <text x="200" y="265" textAnchor="middle" fontFamily="monospace" fontSize="72" fill="rgba(255,77,0,0.4)" letterSpacing="4">AX</text>
              </svg>
            </div>
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px", background: "linear-gradient(to top, rgba(6,6,10,0.95), transparent)" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>Founded in</div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 64, color: "#FF4D00", lineHeight: 1 }}>2012</div>
            </div>
          </div>
          <div style={{ position: "absolute", top: -24, right: -24, width: 120, height: 120, border: "1px solid rgba(255,77,0,0.3)", pointerEvents: "none" }} />
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(null);
  return (
    <section id="services" ref={ref} style={{ padding: "140px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 80, flexWrap: "wrap", gap: 32 }}>
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 4, color: "#FF4D00", textTransform: "uppercase", marginBottom: 16, opacity: inView ? 1 : 0, transition: "all 0.6s" }}>◈ Our Services</div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(48px, 6vw, 96px)", lineHeight: 0.9, color: "#fff", margin: 0, letterSpacing: 2, opacity: inView ? 1 : 0, transition: "all 0.8s 0.1s" }}>
              WHAT WE<br /><span style={{ WebkitTextStroke: "2px rgba(255,255,255,0.3)", color: "transparent" }}>DELIVER</span>
            </h2>
          </div>
          <p style={{ maxWidth: 360, fontFamily: "'DM Sans', sans-serif", fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.4)", margin: 0, opacity: inView ? 1 : 0, transition: "all 0.8s 0.2s" }}>
            End-to-end capabilities under one roof, ensuring seamless delivery from strategy to execution.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 2 }}>
          {SERVICES.map((s, i) => (
            <div key={i} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
              style={{ padding: "56px 48px", border: "1px solid rgba(255,255,255,0.05)", background: hovered === i ? "rgba(255,77,0,0.04)" : "transparent", cursor: "default", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(24px)", transition: `opacity 0.6s ${0.1 + i * 0.1}s, transform 0.6s ${0.1 + i * 0.1}s, background 0.3s` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32 }}>
                <span style={{ fontSize: 36, color: s.color, display: "inline-block", transition: "transform 0.3s", transform: hovered === i ? "scale(1.2) rotate(15deg)" : "none" }}>{s.icon}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 3, color: "rgba(255,255,255,0.2)", textTransform: "uppercase" }}>0{i + 1}</span>
              </div>
              <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 36, color: hovered === i ? s.color : "#fff", letterSpacing: 2, margin: "0 0 16px", transition: "color 0.3s" }}>{s.title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", margin: 0 }}>{s.desc}</p>
              {hovered === i && <div style={{ marginTop: 32, color: s.color, fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Learn More →</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(null);
  return (
    <section id="work" ref={ref} style={{ padding: "140px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>
        <div style={{ marginBottom: 80 }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 4, color: "#FF4D00", textTransform: "uppercase", marginBottom: 16, opacity: inView ? 1 : 0, transition: "all 0.6s" }}>◈ Selected Work</div>
          <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(48px, 6vw, 96px)", lineHeight: 0.9, color: "#fff", margin: 0, letterSpacing: 2, opacity: inView ? 1 : 0, transition: "all 0.8s 0.1s" }}>
            OUR<br /><span style={{ WebkitTextStroke: "2px rgba(255,255,255,0.3)", color: "transparent" }}>PROJECTS</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 2 }}>
          {PROJECTS.map((p, i) => (
            <div key={i} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
              style={{ aspectRatio: "4/3", background: p.bg, border: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden", cursor: "pointer", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(32px)", transition: `opacity 0.8s ${i * 0.1}s, transform 0.8s ${i * 0.1}s` }}>
              <div style={{ position: "absolute", inset: 0, opacity: hovered === i ? 1 : 0, background: `radial-gradient(ellipse at center, ${p.accent}22 0%, transparent 70%)`, transition: "opacity 0.4s" }} />
              <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.1 }} viewBox="0 0 400 300">
                <line x1="0" y1="150" x2="400" y2="150" stroke={p.accent} strokeWidth="1" />
                <line x1="200" y1="0" x2="200" y2="300" stroke={p.accent} strokeWidth="1" />
                <circle cx="200" cy="150" r="80" fill="none" stroke={p.accent} strokeWidth="1" />
                <circle cx="200" cy="150" r="40" fill="none" stroke={p.accent} strokeWidth="1" />
                <text x="200" y="165" textAnchor="middle" fontFamily="monospace" fontSize="48" fill={p.accent} opacity="0.5">{p.name[0]}</text>
              </svg>
              <div style={{ position: "absolute", inset: 0, padding: 40, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 3, color: "rgba(255,255,255,0.3)", textTransform: "uppercase" }}>{p.cat}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: p.accent }}>{p.year}</span>
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 64, color: hovered === i ? p.accent : "#fff", letterSpacing: 4, margin: "0 0 16px", transition: "color 0.3s" }}>{p.name}</h3>
                  <div style={{ width: hovered === i ? "100%" : "0%", height: 1, background: p.accent, transition: "width 0.4s ease" }} />
                </div>
              </div>
              {hovered === i && <div style={{ position: "absolute", top: 40, right: 40, width: 48, height: 48, background: p.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: "#000" }}>→</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(null);
  return (
    <section id="team" ref={ref} style={{ padding: "140px 0", borderTop: "1px solid rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.01)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>
        <div style={{ marginBottom: 80 }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 4, color: "#FF4D00", textTransform: "uppercase", marginBottom: 16, opacity: inView ? 1 : 0, transition: "all 0.6s" }}>◈ The Team</div>
          <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(48px, 6vw, 96px)", lineHeight: 0.9, color: "#fff", margin: 0, letterSpacing: 2, opacity: inView ? 1 : 0, transition: "all 0.8s 0.1s" }}>
            PEOPLE<br /><span style={{ WebkitTextStroke: "2px rgba(255,255,255,0.3)", color: "transparent" }}>BEHIND</span><br />THE WORK
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2 }}>
          {TEAM.map((m, i) => (
            <div key={i} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
              style={{ padding: "48px 32px", border: `1px solid ${hovered === i ? m.color + "30" : "rgba(255,255,255,0.05)"}`, background: hovered === i ? `${m.color}08` : "transparent", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(24px)", transition: `opacity 0.6s ${i * 0.1}s, transform 0.6s ${i * 0.1}s, background 0.3s, border-color 0.3s` }}>
              <div style={{ width: 80, height: 80, background: `${m.color}22`, border: `1px solid ${m.color}44`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32, transition: "transform 0.3s", transform: hovered === i ? "scale(1.05)" : "none" }}>
                <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 28, color: m.color, letterSpacing: 2 }}>{m.initials}</span>
              </div>
              <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 28, color: hovered === i ? m.color : "#fff", letterSpacing: 1, margin: "0 0 8px", transition: "color 0.3s" }}>{m.name}</h3>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 2, color: "rgba(255,255,255,0.35)", textTransform: "uppercase" }}>{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" ref={ref} style={{ padding: "140px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 120 }}>
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 4, color: "#FF4D00", textTransform: "uppercase", marginBottom: 24, opacity: inView ? 1 : 0, transition: "all 0.6s" }}>◈ Get In Touch</div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(48px, 6vw, 96px)", lineHeight: 0.9, color: "#fff", margin: "0 0 40px", letterSpacing: 2, opacity: inView ? 1 : 0, transition: "all 0.8s 0.1s" }}>
              LET'S<br /><span style={{ WebkitTextStroke: "2px #FF4D00", color: "transparent" }}>BUILD</span><br />TOGETHER
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", margin: "0 0 56px", opacity: inView ? 1 : 0, transition: "all 0.8s 0.2s" }}>
              Ready to elevate your brand? We'd love to hear about your project and explore what we can build together.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 24, opacity: inView ? 1 : 0, transition: "all 0.8s 0.3s" }}>
              {[{ label: "Email", val: "hello@axiomstudio.co" }, { label: "Phone", val: "+1 (555) 012-3456" }, { label: "Location", val: "New York · London · Singapore" }].map((c, i) => (
                <div key={i}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 3, color: "#FF4D00", textTransform: "uppercase", marginBottom: 4 }}>{c.label}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.7)" }}>{c.val}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateX(32px)", transition: "all 0.8s 0.2s" }}>
            {!sent ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[{ key: "name", label: "Your Name", type: "text" }, { key: "email", label: "Email Address", type: "email" }].map((f) => (
                  <div key={f.key}>
                    <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 3, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>{f.label}</label>
                    <input type={f.type} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "16px 20px", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: "none", boxSizing: "border-box" }}
                      onFocus={e => e.target.style.borderColor = "#FF4D00"}
                      onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 3, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Message</label>
                  <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} rows={5}
                    style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "16px 20px", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: "none", resize: "none", boxSizing: "border-box" }}
                    onFocus={e => e.target.style.borderColor = "#FF4D00"}
                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
                </div>
                <button onClick={() => { if (form.name && form.email) setSent(true); }}
                  style={{ background: "#FF4D00", color: "#fff", border: "none", padding: "18px 40px", fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, cursor: "pointer", alignSelf: "flex-start", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.background = "#fff"; e.target.style.color = "#06060A"; }}
                  onMouseLeave={e => { e.target.style.background = "#FF4D00"; e.target.style.color = "#fff"; }}
                >Send Message →</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 24, paddingTop: 80 }}>
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 80, color: "#FF4D00", lineHeight: 1 }}>✓</div>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 48, color: "#fff", margin: 0, letterSpacing: 2 }}>MESSAGE SENT!</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.45)", margin: 0 }}>We'll get back to you within 24 hours. Exciting things ahead!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "48px", maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
      <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 20, letterSpacing: 4, color: "rgba(255,255,255,0.3)" }}>AXIOM<span style={{ color: "#FF4D00" }}>.</span></div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 2, color: "rgba(255,255,255,0.2)", textTransform: "uppercase" }}>© 2024 Axiom Studio. All rights reserved.</div>
      <div style={{ display: "flex", gap: 24 }}>
        {["Twitter", "LinkedIn", "Instagram", "Dribbble"].map(s => (
          <a key={s} href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = "#FF4D00"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.3)"}
          >{s}</a>
        ))}
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ background: "#06060A", color: "#fff", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #06060A; cursor: none; }
        ::selection { background: #FF4D00; color: #fff; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #06060A; }
        ::-webkit-scrollbar-thumb { background: #FF4D00; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
      <Noise />
      <Cursor />
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Work />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
