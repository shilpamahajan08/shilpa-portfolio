import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import myProfilePhoto from "./assets/profile.jpg";
import WorkTab from "./tabs/WorkTab";
import ContactModal from "./components/ContactModal";
import AutomotiveCaseStudy from "./components/ProjectDetail";
import RecruitmentCaseStudy from "./components/RecruitmentCaseStudy";
import FactoryCaseStudyShort from "./components/FactoryCaseStudyShort";
import AIDashboardPOC from "./components/AIDashboardPOC";

// ── Scroll to top on every route change ──────────────────
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function MainLayout() {
  const [activeTab, setActiveTab] = useState("work");
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cards = document.querySelectorAll(".wcard, .extcard, .ai-card, .sgcard");

    const handleMouseMove = (e, card) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${y * -6}deg) rotateY(${x * 6}deg) scale(1.01) translateY(-3px)`;
    };

    const handleMouseLeave = (card) => {
      card.style.transform = "";
    };

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => handleMouseMove(e, card));
      card.addEventListener("mouseleave", () => handleMouseLeave(card));
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mousemove", (e) => handleMouseMove(e, card));
        card.removeEventListener("mouseleave", () => handleMouseLeave(card));
      });
    };
  }, [activeTab]);

  return (
    <div className="layout" style={{ display: "flex", flexWrap: "wrap", minHeight: "100vh", width: "100%", overflowX: "hidden" }}>
      <style>{`
        .layout { display: flex; flex-direction: row; width: 100%; }
        .sidebar { width: 340px; min-width: 340px; box-sizing: border-box; }
        .main { flex: 1; min-width: 0; }
        .about-grid-system { display: grid; grid-template-columns: minmax(280px, 340px) 1fr; gap: 40px; }
        .extgrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        .aitech-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .tabs { display: flex; flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .tab { white-space: nowrap; }
        @keyframes gradientSpin {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @media (max-width: 991px) {
          .layout { flex-direction: column !important; }
          .sidebar { width: 100% !important; min-width: 100% !important; border-right: none !important; border-bottom: 1.5px solid var(--border); padding: 32px 24px !important; }
          .about-grid-system { grid-template-columns: 1fr !important; gap: 24px !important; }
          .extgrid { grid-template-columns: repeat(2, 1fr) !important; }
          .aitech-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .tabs { padding: 12px 24px !important; gap: 8px !important; margin-bottom: 16px !important; border-bottom: 1px solid var(--border); }
          .panel { padding-left: 24px !important; padding-right: 24px !important; }
        }
        @media (max-width: 480px) {
          .extgrid { grid-template-columns: 1fr !important; }
          .about-editorial-card { padding: 24px !important; }
          .profile-photo-card { min-height: 320px !important; }
        }
      `}</style>

      {/* ===================== LEFT SIDEBAR ===================== */}
      <aside className="sidebar" style={{ padding: "40px 20px", boxSizing: "border-box" }}>
        {/* Avatar with shiny gradient border */}
        <div className="avatar-wrap" style={{ position:"relative", display:"inline-block" }}>
          <div style={{
            position:"absolute", inset:"-3px", borderRadius:"50%",
            background:"linear-gradient(135deg, #a78bfa, #60a5fa, #34d399, #fbbf24, #f472b6, #a78bfa)",
            backgroundSize:"300% 300%",
            animation:"gradientSpin 4s linear infinite",
            zIndex:0,
          }} />
          <div style={{
            position:"absolute", inset:"-1px", borderRadius:"50%",
            background:"var(--sidebar, #1e1b4b)",
            zIndex:1,
          }} />
          <div className="avatar" style={{
            position:"relative", zIndex:2,
            padding:0, overflow:"hidden",
            background:"transparent", border:"none",
          }}>
            <img src={myProfilePhoto} alt="Shilpa Gupta"
              style={{ width:"100%", height:"100%", objectFit:"cover", borderRadius:"50%" }} />
          </div>
          <div className="avatar-badge" style={{ zIndex:3 }}>✨</div>
        </div>

        <div className="sidebar-name"><em>Shilpa</em> Gupta</div>
        <div className="sidebar-role">
          Senior Product Designer &amp; Building Enterprise & AI-powered Digital Experiences
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", width: "100%", marginBottom: "24px" }}>
          <button onClick={() => setContactOpen(true)} className="cta-primary" style={{ padding: "12px 10px", fontSize: "12px", textAlign: "center", textDecoration: "none", cursor: "pointer", border: "none" }}>✉️ Contact</button>
          <a href="/Shilpa_Gupta_Resume.pdf" download="Shilpa_Gupta_Resume.pdf" className="cta-secondary" style={{ padding: "12px 10px", fontSize: "12px", textAlign: "center", textDecoration: "none" }}>↓ Resume</a>
        </div>

        <p className="sidebar-bio">
          <strong>10 years</strong> designing enterprise products for global organizations. I simplify complex business workflows by combining user research, systems thinking, and AI-assisted design to create measurable business impact.
        </p>

        <div className="sidebar-stats">
          <div className="s-stat">
            <div className="s-stat-num">10+</div>
            <div className="s-stat-label">Years Experience</div>
          </div>
          <div className="s-stat">
            <div className="s-stat-num">5+</div>
            <div className="s-stat-label">Industries</div>
          </div>
        </div>

        <div className="badges" style={{ marginBottom: "28px" }}>
          <div className="badge b-mint"><span className="badge-icon">🤖</span> AI-Native Designer</div>
          <div className="badge b-lav"><span className="badge-icon">⚡</span> AI-assisted Design</div>
          <div className="badge b-peach"><span className="badge-icon">🏆</span> HFI-CUA Certified</div>
          <div className="badge b-rose"><span className="badge-icon">🗺️</span> Service Design</div>
          <div className="badge b-mint"><span className="badge-icon">🚗</span> Automotive UX</div>
        </div>

        <div className="sidebar-companies" style={{ marginBottom: 0 }}>
          <div className="companies-title">Companies I've worked with</div>
          <div className="company-tags">
            <span className="ctag">Global Enterprise Products</span>
            <span className="ctag">Fortune Clients</span>
            <span className="ctag">US Workforce</span>
            <span className="ctag">Digital Engineering</span>
            <span className="ctag">BFSI NDA</span>
          </div>
        </div>
      </aside>

      {/* ===================== RIGHT MAIN DASHBOARD PANEL ===================== */}
      <main className="main" style={{ boxSizing: "border-box" }}>

        <div className="tabs">
          <button className={`tab ${activeTab === "work" ? "on" : ""}`} onClick={() => setActiveTab("work")}>Work</button>
          <button className={`tab ${activeTab === "about" ? "on" : ""}`} onClick={() => setActiveTab("about")}>About</button>
          <button className={`tab ${activeTab === "skills" ? "on" : ""}`} onClick={() => setActiveTab("skills")}>Skills</button>
          <button className={`tab ${activeTab === "aitech" ? "on" : ""}`} onClick={() => setActiveTab("aitech")} style={{ color: activeTab === "aitech" ? "var(--mint-d)" : "#007A30", fontWeight: "700" }}>
            ✦ AI &amp; Tech
          </button>
        </div>

        {activeTab === "work" && <WorkTab />}

        {/* ===================== ABOUT PANEL ===================== */}
        <div className={`panel ${activeTab === "about" ? "on" : ""}`} style={{ padding: "16px 24px 40px 24px" }}>
          <div className="about-editorial-card about-grid-system" style={{ background: "var(--white)", border: "1.5px solid var(--border)", borderRadius: "24px", padding: "40px", boxSizing: "border-box", width: "100%" }}>
            <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
              <div className="profile-photo-card" style={{ width: "100%", height: "100%", minHeight: "380px", borderRadius: "20px", border: "1px solid rgba(0,0,0,0.05)", position: "relative", overflow: "hidden", flex: 1 }}>
                <img src={myProfilePhoto} alt="Shilpa Gupta" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ marginTop: "20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", width: "100%" }}>
                <a href="/Shilpa_Gupta_Resume.pdf" download="Shilpa_Gupta_Resume.pdf" className="wf" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "12px", borderRadius: "100px", background: "var(--white)", textDecoration: "none", fontSize: "13px", fontWeight: "800", color: "var(--ink)", border: "1.5px solid var(--border)", textAlign: "center", cursor: "pointer" }}>
                  <span>📄</span> Resume
                </a>
                <a href="https://www.linkedin.com/in/shilpa-gupta-hfi-cua-45509781/" target="_blank" rel="noreferrer" className="wf" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "12px", borderRadius: "100px", background: "var(--ink)", textDecoration: "none", fontSize: "13px", fontWeight: "800", color: "#fff", border: "none", textAlign: "center", cursor: "pointer" }}>
                  <span>🔗</span> LinkedIn
                </a>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
              <div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: "38px", fontWeight: "900", color: "var(--ink)", letterSpacing: "-0.02em", marginBottom: "24px", lineHeight: "1.1" }}>
                  The human behind the work
                </h3>
                <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: "1.85", marginBottom: "20px" }}>
                  I've spent <strong style={{ color: "var(--ink)" }}>10 years</strong> inside the gap between what companies build and what customers actually need — across automotive, recruitment, manufacturing, and global technology. I've seen firsthand the tremendous difference between how the best companies produce products and how most companies produce them.
                </p>
                <div style={{ background: "var(--bg)", borderLeft: "3px solid var(--purple-l)", borderRadius: "0 12px 12px 0", padding: "14px 18px", marginBottom: "20px" }}>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: "13px", fontStyle: "italic", color: "var(--ink)", lineHeight: "1.7", marginBottom: "6px" }}>
                    "I wanted to work on products that customers love — products that inspire and provide real value."
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--muted)", fontWeight: "700", letterSpacing: "0.04em" }}>— Marty Cagan, Inspired · This is why I do this work.</div>
                </div>
                <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: "1.85", marginBottom: "20px" }}>
                  I don't just design interfaces. I work upstream in the problem space, with stakeholders, inside real constraints — to make sure what gets built is <strong style={{ color: "var(--ink)" }}>worth building</strong>. I've refused to put lipstick on the pig when the process was broken. I've run 5+ stakeholder workshops before touching Figma. I've shipped 0→1 platforms and seen them reach 70% adoption.
                </p>
                <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: "1.85", marginBottom: "28px" }}>
                  I work like a <strong style={{ color: "var(--ink)" }}>missionary, not a mercenary</strong> — driven by the mission, not the milestone. That's the standard I hold my work to.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                  <div>
                    <div style={{ fontWeight: "800", color: "var(--ink)", marginBottom: "12px", fontSize: "14px" }}>👑 Leadership</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {["Led end-to-end enterprise initiatives", "Partnered with C-suite stakeholders", "Mentored cross-functional teams"].map((item) => (
                        <span key={item} style={{ fontSize: "12px", color: "var(--muted)", paddingLeft: "10px", borderLeft: "2px solid var(--purple-l)" }}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontWeight: "800", color: "var(--ink)", marginBottom: "12px", fontSize: "14px" }}>🎯 Expertise</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {["Enterprise UX", "Product Strategy", "Design Systems", "Service Design", "AI Experiences"].map((item) => (
                        <span key={item} style={{ fontSize: "12px", color: "var(--muted)", paddingLeft: "10px", borderLeft: "2px solid var(--mint-d)" }}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontWeight: "800", color: "var(--ink)", marginBottom: "12px", fontSize: "14px" }}>⚡ Impact</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {["10+ Years Experience", "5+ Industries", "Global Product Teams", "Multi-country Rollouts"].map((item) => (
                        <span key={item} style={{ fontSize: "12px", color: "var(--muted)", paddingLeft: "10px", borderLeft: "2px solid var(--peach-d)" }}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===================== SKILLS PANEL ===================== */}
        <div className={`panel ${activeTab === "skills" ? "on" : ""}`} style={{ padding: "16px 24px 40px 24px" }}>
          <style>{`
            .sk-bar-track{flex:1;height:4px;background:var(--border);border-radius:2px;overflow:hidden;max-width:90px}
            .sk-bar-fill{height:100%;border-radius:2px;transition:width .6s cubic-bezier(.34,1.56,.64,1)}
            .sk-item{display:flex;align-items:center;gap:10px;margin-bottom:8px}
            .sk-item-label{font-size:12px;color:var(--ink);flex:1;font-weight:600}
            .sk-pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:100px;font-size:10px;font-weight:800;border:1px solid;white-space:nowrap}
            .sk-cert{background:var(--white);border:1.5px solid var(--border);border-radius:16px;padding:16px 18px;display:flex;align-items:center;gap:12px}
            .sk-cert-badge{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
            @media(max-width:768px){.sk-two-col{grid-template-columns:1fr !important}}
          `}</style>

          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <div className="sk-two-col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>

              {/* Design Practice */}
              <div style={{ background:"var(--white)", border:"1.5px solid var(--border)", borderRadius:"20px", overflow:"hidden" }}>
                <div style={{ padding:"16px 20px 12px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", gap:"10px" }}>
                  <div style={{ width:"32px", height:"32px", borderRadius:"8px", background:"#E4DCFF", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", flexShrink:0 }}>🎨</div>
                  <div>
                    <div style={{ fontSize:"13px", fontWeight:"800", color:"var(--ink)" }}>Design Practice</div>
                    <div style={{ fontSize:"11px", color:"var(--muted)" }}>Core UX capabilities</div>
                  </div>
                </div>
                <div style={{ padding:"14px 20px" }}>
                  {[["UX Strategy",95],["Service Design",90],["User Research",88],["Design Systems",85],["Journey Mapping",85],["Usability Testing",80],["Service Blueprinting",78]].map(([label,val]) => (
                    <div key={label} className="sk-item">
                      <span className="sk-item-label">{label}</span>
                      <div className="sk-bar-track"><div className="sk-bar-fill" style={{ width:`${val}%`, background:"#7C5CBF" }} /></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools & AI */}
              <div style={{ background:"var(--white)", border:"1.5px solid var(--border)", borderRadius:"20px", overflow:"hidden" }}>
                <div style={{ padding:"16px 20px 12px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", gap:"10px" }}>
                  <div style={{ width:"32px", height:"32px", borderRadius:"8px", background:"#C8F0D8", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", flexShrink:0 }}>🛠️</div>
                  <div>
                    <div style={{ fontSize:"13px", fontWeight:"800", color:"var(--ink)" }}>Tools & AI</div>
                    <div style={{ fontSize:"11px", color:"var(--muted)" }}>What I build with</div>
                  </div>
                </div>
                <div style={{ padding:"14px 20px" }}>
                  {[["Figma / Sketch / Adobe Suite",95],["FigJam / Miro",85],["AI Feature Design",82],["Prompt Engineering",88],["OpenAI API",78],["HTML / CSS",75],["Cursor / GitHub",72]].map(([label,val]) => (
                    <div key={label} className="sk-item">
                      <span className="sk-item-label">{label}</span>
                      <div className="sk-bar-track"><div className="sk-bar-fill" style={{ width:`${val}%`, background:"#2E9E5B" }} /></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership */}
              <div style={{ background:"var(--white)", border:"1.5px solid var(--border)", borderRadius:"20px", overflow:"hidden" }}>
                <div style={{ padding:"16px 20px 12px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", gap:"10px" }}>
                  <div style={{ width:"32px", height:"32px", borderRadius:"8px", background:"#FFF3C4", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", flexShrink:0 }}>👑</div>
                  <div>
                    <div style={{ fontSize:"13px", fontWeight:"800", color:"var(--ink)" }}>Leadership</div>
                    <div style={{ fontSize:"11px", color:"var(--muted)" }}>How I work with teams</div>
                  </div>
                </div>
                <div style={{ padding:"14px 20px" }}>
                  {[["Stakeholder Management",92],["Design Thinking",90],["Cross-platform Design",85],["Team Leadership",85],["Agile / Scrum",80],["Business Analysis",78]].map(([label,val]) => (
                    <div key={label} className="sk-item">
                      <span className="sk-item-label">{label}</span>
                      <div className="sk-bar-track"><div className="sk-bar-fill" style={{ width:`${val}%`, background:"#C47F0A" }} /></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
                <div className="sk-cert">
                  <div className="sk-cert-badge" style={{ background:"#E4DCFF" }}>🏆</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:"13px", fontWeight:"800", color:"var(--ink)" }}>HFI-CUA Certified</div>
                    <div style={{ fontSize:"11px", color:"var(--muted)", marginTop:"2px" }}>Human Factors International · Usability Analyst</div>
                  </div>
                  <span className="sk-pill" style={{ color:"#7C5CBF", borderColor:"#7C5CBF", background:"#E4DCFF", marginLeft:"8px" }}>Certified</span>
                </div>
                <div className="sk-cert">
                  <div className="sk-cert-badge" style={{ background:"#C8F0D8" }}>🤖</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:"13px", fontWeight:"800", color:"var(--ink)" }}>AI-Native Designer</div>
                    <div style={{ fontSize:"11px", color:"var(--muted)", marginTop:"2px" }}>Prompt Engineering · OpenAI API Dev</div>
                  </div>
                  <span className="sk-pill" style={{ color:"#2E9E5B", borderColor:"#2E9E5B", background:"#C8F0D8", marginLeft:"8px" }}>2 certs</span>
                </div>
                <div className="sk-cert">
                  <div className="sk-cert-badge" style={{ background:"#FFF3C4" }}>⚡</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:"13px", fontWeight:"800", color:"var(--ink)" }}>Vibe Coder</div>
                    <div style={{ fontSize:"11px", color:"var(--muted)", marginTop:"2px" }}>Cursor · React · Vercel · GitHub</div>
                  </div>
                  <span className="sk-pill" style={{ color:"#C47F0A", borderColor:"#C47F0A", background:"#FFF3C4", marginLeft:"8px" }}>Live</span>
                </div>
                <div style={{ background:"var(--ink)", borderRadius:"16px", padding:"18px 20px" }}>
                  <div style={{ fontFamily:"'Fraunces',serif", fontSize:"13px", fontStyle:"italic", color:"white", lineHeight:"1.6", marginBottom:"8px" }}>
                    "I work like a missionary, not a mercenary — driven by the mission, not the milestone."
                  </div>
                  <div style={{ fontSize:"10px", fontWeight:"700", color:"rgba(255,255,255,.4)", letterSpacing:".06em", textTransform:"uppercase" }}>Inspired by Marty Cagan</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ===================== AI & TECH PANEL ===================== */}
        <div className={`panel ${activeTab === "aitech" ? "on" : ""}`} style={{ padding: "28px 24px" }}>
          <div className="ai-hero" style={{ background: "#CCFCE8", border: "1.5px solid #A3EBC6", borderRadius: "24px", padding: "40px", marginBottom: "24px" }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", fontWeight: "800", color: "#007A30", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px" }}>✦ AI-Native Designer</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "44px", fontWeight: "900", color: "var(--ink)", lineHeight: "1.1", marginBottom: "16px", letterSpacing: "-0.03em" }}>
              I design <span style={{ fontStyle: "italic", color: "#007A30" }}>and</span> build With AI.
            </h2>
            <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: "1.7", fontWeight: "500" }}>
              While traditional design ends at a handoff, I focus on execution. Leveraging modern workflows like Cursor, GitHub, and Vercel, I use AI-assisted engineering to build and refine functional prototypes myself.
            </p>
          </div>

          <div className="aitech-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div className="ai-card" style={{ background: "var(--white)", border: "1.5px solid var(--border)", borderRadius: "22px", padding: "28px", borderLeft: "4px solid #007A30", boxSizing: "border-box" }}>
                <div style={{ fontSize: "24px", marginBottom: "14px" }}>🎓</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", fontWeight: "800", color: "var(--mint-d)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>Certification</div>
                <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: "19px", fontWeight: "900", color: "var(--ink)", marginBottom: "10px", lineHeight: "1.2" }}>Complete Prompt Engineering for AI Bootcamp</h4>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: "1.6" }}>Mastered prompt design, chain-of-thought reasoning, and advanced AI interaction patterns for real-world product use.</p>
              </div>
              <div className="ai-card" style={{ background: "#FFF9C0", border: "1.5px solid #FFE566", borderRadius: "22px", padding: "28px", boxSizing: "border-box" }}>
                <div style={{ fontSize: "24px", marginBottom: "14px" }}>🎸</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", fontWeight: "800", color: "var(--yellow-d)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>Superpower</div>
                <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: "20px", fontWeight: "900", color: "var(--ink)", marginBottom: "10px" }}>Vibe Coding</h4>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: "1.6", marginBottom: "16px" }}>Building real interfaces by describing what I want to AI — then iterating, shipping, and owning the output.</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {["Cursor IDE", "Claude AI", "ChatGPT"].map((p) => (
                    <span key={p} style={{ background: "rgba(255,255,255,0.6)", padding: "5px 12px", borderRadius: "100px", fontSize: "11px", fontWeight: "700", color: "var(--ink)", border: "1px solid rgba(0,0,0,0.05)" }}>{p}</span>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div className="ai-card" style={{ background: "var(--white)", border: "1.5px solid var(--border)", borderRadius: "22px", padding: "28px", borderLeft: "4px solid var(--purple-l)", boxSizing: "border-box" }}>
                <div style={{ fontSize: "24px", marginBottom: "14px" }}>⚡</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", fontWeight: "800", color: "var(--purple-l)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>Certification</div>
                <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: "19px", fontWeight: "900", color: "var(--ink)", marginBottom: "10px", lineHeight: "1.2" }}>Introduction to OpenAI &amp; ChatGPT API for Developers</h4>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: "1.6" }}>Hands-on with OpenAI API, GPT models, function calling, and building AI-powered applications from scratch.</p>
              </div>
              <div className="ai-card" style={{ background: "var(--white)", border: "1.5px solid var(--border)", borderRadius: "22px", padding: "28px", flex: 1, display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
                <div style={{ fontSize: "24px", marginBottom: "14px" }}>🛠️</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", fontWeight: "800", color: "var(--peach-d)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>Tech Stack</div>
                <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: "20px", fontWeight: "900", color: "var(--ink)", marginBottom: "16px" }}>I can build what I design</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", flex: 1 }}>
                  {[
                    { t: "HTML / CSS", d: "Structure & styling" },
                    { t: "Bootstrap", d: "Rapid UI building" },
                    { t: "Material Design", d: "Design systems" },
                    { t: "GitHub", d: "Version control" },
                    { t: "Vercel", d: "Deploy & ship" },
                    { t: "OpenAI API", d: "AI integration" }
                  ].map((st) => (
                    <div key={st.t} style={{ background: "var(--bg)", borderRadius: "14px", padding: "12px 16px" }}>
                      <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--ink)" }}>{st.t}</div>
                      <div style={{ fontSize: "11px", color: "var(--dim)", marginTop: "2px", fontWeight: "500" }}>{st.d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/case-study/dealer-platform" element={<AutomotiveCaseStudy />} />
        <Route path="/case-study/recruitment-platform" element={<RecruitmentCaseStudy />} />
        <Route path="/case-study/factory-platform" element={<FactoryCaseStudyShort />} />
        <Route path="/poc/ai-dashboard" element={<AIDashboardPOC />} />
      </Routes>
    </>
  );
}