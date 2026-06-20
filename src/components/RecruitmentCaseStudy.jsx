import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import RequestModal from "./RequestModal";

// ── Tokens ────────────────────────────────────────────────
const T = {
  bg: "#FAFAF7", white: "#FFFFFF", ink: "#0F0F14",
  muted: "#6B6B80", dim: "#A5A5B8", border: "#E8E8F0",
  lav: "#E4DCFF", lavD: "#7C5CBF",
  mint: "#C8F0D8", mintD: "#2E9E5B",
  peach: "#FFE4D0", peachD: "#D95F2A",
  sky: "#D4EDFF", skyD: "#1A72B8",
  yellow: "#FFF3C4", yellowD: "#C47F0A",
};

// ── Small reusables ───────────────────────────────────────
const Label = ({ children, color = T.lavD }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'DM Mono',monospace", fontSize: 10,
    letterSpacing: ".22em", textTransform: "uppercase", color, marginBottom: 14 }}>
    <span style={{ width: 20, height: 2, background: color, display: "inline-block" }} />
    {children}
  </div>
);

const H2 = ({ children, style }) => (
  <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(30px,4vw,50px)", fontWeight: 900,
    letterSpacing: "-.03em", lineHeight: 1.05, color: T.ink, marginBottom: 18, ...style }}>
    {children}
  </h2>
);

const BodyP = ({ children, style }) => (
  <p style={{ fontSize: 15, lineHeight: 1.85, color: T.muted, marginBottom: 18, ...style }}>
    {children}
  </p>
);

// ── Reveal wrapper ────────────────────────────────────────
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(22px)",
      transition: `opacity .6s ${delay}s ease, transform .6s ${delay}s cubic-bezier(.34,1.56,.64,1)` }}>
      {children}
    </div>
  );
}

// ── Screen frame ─────────────────────────────────────────
function ScreenFrame({ num, name, url, children, caption, annIcon, annText }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20,
          overflow: "hidden", marginBottom: 12,
          boxShadow: hovered ? "0 20px 56px rgba(0,0,0,.1)" : "0 8px 32px rgba(0,0,0,.06)",
          transform: hovered ? "translateY(-5px)" : "none",
          transition: "transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s",
          position: "relative" }}>
        {/* Top bar */}
        <div style={{ background: "#F2F2F5", borderBottom: `1.5px solid ${T.border}`, padding: "11px 16px",
          display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffbd2e" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c940" }} />
          <div style={{ flex: 1, background: T.white, borderRadius: 6, padding: "4px 12px", maxWidth: 300,
            margin: "0 auto", fontFamily: "'DM Mono',monospace", fontSize: 9, color: T.dim, textAlign: "center" }}>
            {url}
          </div>
        </div>
        {/* Label bar */}
        <div style={{ background: T.bg, borderBottom: `1.5px solid ${T.border}`, padding: "9px 18px",
          display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".12em",
            textTransform: "uppercase", color: T.lavD, fontWeight: 700 }}>{num}</span>
          <span style={{ fontSize: 11, fontWeight: 600, color: T.muted }}>{name}</span>
        </div>
        {/* Blur overlay */}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: 68,
          backdropFilter: hovered ? "blur(0px)" : "blur(5px)",
          WebkitBackdropFilter: hovered ? "blur(0px)" : "blur(5px)",
          background: hovered ? "transparent" : "rgba(250,250,247,.15)",
          zIndex: 10, pointerEvents: "none",
          transition: "backdrop-filter .4s, opacity .4s",
          opacity: hovered ? 0 : 1,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
          {!hovered && (
            <span style={{ fontFamily: "'Figtree',sans-serif", fontSize: 11, fontWeight: 700,
              color: "rgba(0,0,0,.35)", letterSpacing: ".08em", textTransform: "uppercase",
              background: "rgba(255,255,255,.8)", padding: "7px 18px", borderRadius: 100,
              border: "1px solid rgba(0,0,0,.07)" }}>Hover to preview</span>
          )}
        </div>
        {children}
        <div style={{ padding: "14px 20px", fontSize: 13, color: T.muted, lineHeight: 1.6,
          borderTop: `1.5px solid ${T.border}` }}>{caption}</div>
      </div>
      <div style={{ display: "flex", gap: 12, padding: "14px 18px", background: T.lav,
        borderRadius: 12, marginTop: 10 }}>
        <span style={{ fontSize: 16, flexShrink: 0, marginTop: 2 }}>{annIcon}</span>
        <span style={{ fontSize: 13, fontWeight: 500, color: T.ink, lineHeight: 1.6 }}>{annText}</span>
      </div>
    </Reveal>
  );
}

// ── Screen 1 — Requisition Dashboard ─────────────────────
function Screen1() {
  const reqs = [
    { id: "REQ-4821", role: "Senior UX Designer", dept: "Product", status: "Pending Approval", sc: "#C47F0A", sb: "rgba(196,127,10,.1)", recruiter: "Jamie T.", date: "12 Aug", priority: "High" },
    { id: "REQ-4820", role: "Frontend Engineer", dept: "Engineering", status: "Approved", sc: "#2E9E5B", sb: "rgba(46,158,91,.1)", recruiter: "Priya M.", date: "11 Aug", priority: "Critical" },
    { id: "REQ-4819", role: "Data Analyst", dept: "Analytics", status: "In Review", sc: "#1A72B8", sb: "rgba(26,114,184,.1)", recruiter: "Sam K.", date: "10 Aug", priority: "Medium" },
    { id: "REQ-4818", role: "Product Manager", dept: "Product", status: "Approved", sc: "#2E9E5B", sb: "rgba(46,158,91,.1)", recruiter: "Riya D.", date: "9 Aug", priority: "High" },
    { id: "REQ-4817", role: "DevOps Engineer", dept: "Infrastructure", status: "Rejected", sc: "#C2336A", sb: "rgba(194,51,106,.08)", recruiter: "Alex W.", date: "8 Aug", priority: "Low" },
  ];
  return (
    <div style={{ background: "#0F1117", fontFamily: "'Figtree',sans-serif", minHeight: 420 }}>
      {/* Top nav */}
      <div style={{ background: "#0A0C12", borderBottom: "1px solid rgba(255,255,255,.07)", padding: "13px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: "white", fontFamily: "'Fraunces',serif", fontStyle: "italic" }}>RecruitOps</div>
          {["Requisitions", "Candidates", "Pipelines", "Reports"].map((t, i) => (
            <div key={t} style={{ padding: "6px 12px", background: i === 0 ? "rgba(255,255,255,.08)" : "transparent",
              borderRadius: 6, fontSize: 12, fontWeight: 600, color: i === 0 ? "white" : "rgba(255,255,255,.4)" }}>{t}</div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ padding: "6px 14px", background: "rgba(124,92,191,.15)", border: "1px solid rgba(124,92,191,.3)",
            borderRadius: 6, fontSize: 11, color: "#A78BF5" }}>+ New Requisition</div>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(124,92,191,.2)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#A78BF5" }}>SG</div>
        </div>
      </div>
      {/* Stats bar */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 0,
        borderBottom: "1px solid rgba(255,255,255,.06)" }}>
        {[["Total Open", "24", "#A78BF5"], ["Pending Approval", "8", "#C47F0A"], ["Approved Today", "3", "#2E9E5B"], ["Avg. Approval Time", "2 days", "#4A9EFF"]].map(([l, v, c]) => (
          <div key={l} style={{ padding: "16px 22px", borderRight: "1px solid rgba(255,255,255,.06)" }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,.3)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 4 }}>{l}</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: c, fontFamily: "'Fraunces',serif" }}>{v}</div>
          </div>
        ))}
      </div>
      {/* Table */}
      <div style={{ padding: "18px 22px", overflowX: "auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 110px 140px 90px 80px 70px",
          padding: "10px 14px", background: "rgba(255,255,255,.03)", borderRadius: "8px 8px 0 0",
          border: "1px solid rgba(255,255,255,.07)", borderBottom: "none", minWidth: 680 }}>
          {["Req. ID", "Role", "Dept.", "Status", "Recruiter", "Date", "Priority"].map(h => (
            <span key={h} style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,.25)", textTransform: "uppercase", letterSpacing: ".08em" }}>{h}</span>
          ))}
        </div>
        <div style={{ border: "1px solid rgba(255,255,255,.07)", borderRadius: "0 0 8px 8px", overflow: "hidden", minWidth: 680 }}>
          {reqs.map((r, i) => (
            <div key={r.id} style={{ display: "grid", gridTemplateColumns: "100px 1fr 110px 140px 90px 80px 70px",
              padding: "13px 14px", borderBottom: i < reqs.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#A78BF5", fontFamily: "monospace", fontWeight: 600 }}>{r.id}</span>
              <span style={{ fontSize: 13, color: "white", fontWeight: 700 }}>{r.role}</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,.45)" }}>{r.dept}</span>
              <span style={{ display: "inline-block", padding: "3px 8px", background: r.sb, borderRadius: 4, fontSize: 10, fontWeight: 700, color: r.sc }}>{r.status}</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>{r.recruiter}</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,.35)" }}>{r.date}</span>
              <span style={{ fontSize: 11, color: r.priority === "Critical" ? "#C2336A" : r.priority === "High" ? "#C47F0A" : "rgba(255,255,255,.4)", fontWeight: r.priority === "Critical" ? 800 : 400 }}>{r.priority}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Screen 2 — Approval Workflow ──────────────────────────
function Screen2() {
  const steps = [
    { n: "✓", label: "Recruiter Submit", done: true },
    { n: "2", label: "Manager Review", active: true },
    { n: "3", label: "HR Approval", active: false },
    { n: "4", label: "Finance Sign-off", active: false },
  ];
  return (
    <div style={{ background: "#FAFAF7", fontFamily: "'Figtree',sans-serif", minHeight: 420 }}>
      {/* Header */}
      <div style={{ background: "white", borderBottom: `1.5px solid ${T.border}`, padding: "16px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 10, fontFamily: "'DM Mono',monospace", letterSpacing: ".12em", textTransform: "uppercase", color: T.lavD, marginBottom: 2 }}>Approval Workflow</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: T.ink }}>REQ-4821 — Senior UX Designer</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ padding: "8px 18px", background: "#fff0f5", border: "1px solid #ffc0d0", borderRadius: 8, fontSize: 12, fontWeight: 700, color: "#C2336A", cursor: "pointer" }}>Reject</div>
          <div style={{ padding: "8px 18px", background: T.lavD, borderRadius: 8, fontSize: 12, fontWeight: 700, color: "white", cursor: "pointer" }}>Approve →</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 0, minHeight: 360 }}>
        {/* Main content */}
        <div style={{ padding: "24px" }}>
          {/* Stepper */}
          <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 28 }}>
            {steps.map((s, i) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px",
                  background: s.done ? "rgba(46,158,91,.08)" : s.active ? "rgba(124,92,191,.1)" : "transparent",
                  borderRadius: 8, border: s.done ? "1px solid rgba(46,158,91,.2)" : s.active ? "1px solid rgba(124,92,191,.25)" : `1px solid ${T.border}` }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%",
                    background: s.done ? T.mintD : s.active ? T.lavD : T.border,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: s.done || s.active ? "white" : T.dim }}>{s.n}</div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: s.done ? T.mintD : s.active ? T.lavD : T.dim }}>{s.label}</span>
                </div>
                {i < steps.length - 1 && <div style={{ width: 24, height: 2, background: s.done ? "rgba(46,158,91,.3)" : T.border }} />}
              </div>
            ))}
          </div>

          {/* Details grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
            {[["Department", "Product Design"], ["Location", "Remote / Bangalore"], ["Start Date", "01 Sep 2024"], ["Headcount", "1"], ["Budget Band", "₹28–36 LPA"], ["Job Level", "L5 — Senior"]].map(([k, v]) => (
              <div key={k} style={{ background: "white", border: `1.5px solid ${T.border}`, borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 10, color: T.dim, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 4 }}>{k}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: T.ink }}>{v}</div>
              </div>
            ))}
          </div>

          {/* JD Summary */}
          <div style={{ background: "white", border: `1.5px solid ${T.border}`, borderRadius: 12, padding: "18px 20px" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: T.ink, marginBottom: 10 }}>Job Description Summary</div>
            <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.7 }}>
              We're looking for a Senior UX Designer to lead product design for our core dashboard. You'll own research, interaction design, and design system contributions across 3 squads.
            </div>
          </div>
        </div>

        {/* Approval sidebar */}
        <div style={{ background: "white", borderLeft: `1.5px solid ${T.border}`, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: T.ink, marginBottom: 16 }}>Approval Chain</div>
          {[
            { name: "Priya Mehta", role: "Recruiter", status: "Submitted", color: T.mintD, done: true },
            { name: "Vikram Singh", role: "Hiring Manager", status: "Reviewing", color: T.lavD, active: true },
            { name: "Neha Sharma", role: "HR Director", status: "Waiting", color: T.dim, done: false },
            { name: "Ajay Kapoor", role: "Finance Head", status: "Waiting", color: T.dim, done: false },
          ].map((p) => (
            <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14,
              padding: "10px 12px", borderRadius: 10,
              background: p.active ? "rgba(124,92,191,.06)" : "transparent",
              border: p.active ? `1px solid rgba(124,92,191,.15)` : "1px solid transparent" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%",
                background: p.done ? T.mint : p.active ? T.lav : T.border,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 800, color: p.done ? T.mintD : p.active ? T.lavD : T.dim, flexShrink: 0 }}>
                {p.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: T.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                <div style={{ fontSize: 11, color: T.dim }}>{p.role}</div>
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, color: p.color, flexShrink: 0 }}>{p.status}</span>
            </div>
          ))}
          {/* SLA notice */}
          <div style={{ background: "rgba(196,127,10,.06)", border: "1px solid rgba(196,127,10,.2)", borderRadius: 10, padding: "12px 14px", marginTop: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#C47F0A", marginBottom: 2 }}>⏱ SLA Warning</div>
            <div style={{ fontSize: 11, color: T.muted, lineHeight: 1.5 }}>This requisition has been pending manager review for 18 hours. Target: 24 hours.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Screen 3 — Candidate Tracking ────────────────────────
function Screen3() {
  const stages = [
    { label: "Applied", count: 34, color: T.dim },
    { label: "Screened", count: 18, color: T.skyD },
    { label: "Interview", count: 9, color: T.lavD },
    { label: "Offer", count: 3, color: "#C47F0A" },
    { label: "Hired", count: 1, color: T.mintD },
  ];
  const candidates = [
    { name: "Rajan P.", role: "UX Designer, Swiggy", stage: "Interview", score: 88, tag: "#A78BF5", tagBg: "rgba(167,139,245,.12)" },
    { name: "Sneha M.", role: "Product Designer, Razorpay", stage: "Interview", score: 92, tag: "#A78BF5", tagBg: "rgba(167,139,245,.12)" },
    { name: "Arjun V.", role: "Interaction Designer, CRED", stage: "Screened", score: 74, tag: "#4A9EFF", tagBg: "rgba(74,158,255,.1)" },
    { name: "Diya K.", role: "UX Lead, PhonePe", stage: "Offer", score: 95, tag: "#C47F0A", tagBg: "rgba(196,127,10,.1)" },
  ];
  return (
    <div style={{ background: "#FAFAF7", fontFamily: "'Figtree',sans-serif", minHeight: 420 }}>
      <div style={{ background: "white", borderBottom: `1.5px solid ${T.border}`, padding: "16px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 10, fontFamily: "'DM Mono',monospace", letterSpacing: ".12em", textTransform: "uppercase", color: T.lavD, marginBottom: 2 }}>Candidate Pipeline</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: T.ink }}>Senior UX Designer — REQ-4821</div>
        </div>
        <div style={{ fontSize: 12, color: T.muted }}>34 applicants · Last updated 2h ago</div>
      </div>

      {/* Funnel strip */}
      <div style={{ display: "flex", gap: 0, background: "white", borderBottom: `1.5px solid ${T.border}` }}>
        {stages.map((s, i) => (
          <div key={s.label} style={{ flex: 1, padding: "14px 16px", borderRight: i < stages.length - 1 ? `1px solid ${T.border}` : "none",
            textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: s.color, fontFamily: "'Fraunces',serif" }}>{s.count}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.dim, marginTop: 2 }}>{s.label}</div>
            <div style={{ marginTop: 6, height: 3, borderRadius: 3, background: s.color, opacity: 0.3 + (s.count / 34) * 0.7 }} />
          </div>
        ))}
      </div>

      {/* Candidates */}
      <div style={{ padding: "18px 22px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 80px", gap: 0,
          padding: "10px 14px", background: "white", border: `1.5px solid ${T.border}`, borderRadius: "8px 8px 0 0",
          borderBottom: "none" }}>
          {["Candidate", "Current Role", "Stage", "Score"].map(h => (
            <span key={h} style={{ fontSize: 10, fontWeight: 700, color: T.dim, textTransform: "uppercase", letterSpacing: ".08em" }}>{h}</span>
          ))}
        </div>
        <div style={{ border: `1.5px solid ${T.border}`, borderRadius: "0 0 8px 8px", overflow: "hidden" }}>
          {candidates.map((c, i) => (
            <div key={c.name} style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 80px",
              padding: "14px 14px", borderBottom: i < candidates.length - 1 ? `1px solid #F0F0F5` : "none",
              alignItems: "center", background: "white" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: T.lav,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 800, color: T.lavD }}>
                  {c.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: T.ink }}>{c.name}</div>
                </div>
              </div>
              <span style={{ fontSize: 11, color: T.muted }}>{c.role}</span>
              <span style={{ display: "inline-block", padding: "3px 8px", background: c.tagBg, borderRadius: 4, fontSize: 10, fontWeight: 700, color: c.tag }}>{c.stage}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ flex: 1, height: 4, borderRadius: 4, background: T.border, overflow: "hidden" }}>
                  <div style={{ width: `${c.score}%`, height: "100%", background: c.score > 88 ? T.mintD : T.lavD, borderRadius: 4 }} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: T.ink }}>{c.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────
export default function RecruitmentCaseStudy() {
  const [scrollPct, setScrollPct] = useState(0);
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPct(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sectionStyle = { padding: "80px 24px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,900;1,9..144,700;1,9..144,900&family=Figtree:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{font-family:'Figtree',sans-serif;background:${T.bg};color:${T.ink};overflow-x:hidden;}
        button,input{font-family:'Figtree',sans-serif;}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes fadeDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
        @keyframes blob{0%,100%{transform:translate(0,0)}50%{transform:translate(20px,-20px)}}
        @media(max-width:768px){
          .case-study-wrap h1{font-size:clamp(36px,10vw,60px) !important;line-height:.95 !important}
          .cs-two-col{grid-template-columns:1fr !important;gap:32px !important}
          .cs-meta-strip{grid-template-columns:1fr 1fr !important;border-radius:14px !important}
          .cs-meta-strip>div:first-child{border-radius:10px 10px 0 0 !important}
          .cs-meta-strip>div:last-child{border-radius:0 0 10px 10px !important}
          .cs-four-stat{grid-template-columns:1fr 1fr !important}
          .cs-four-stat>div:first-child{border-radius:10px 10px 0 0 !important}
          .cs-four-stat>div:last-child{border-radius:0 0 10px 10px !important}
          .cs-before-after{grid-template-columns:1fr !important}
          .cs-before-after>div:first-child{border-radius:14px 14px 0 0 !important}
          .cs-before-after>div:last-child{border-radius:0 0 14px 14px !important}
          .cs-cards-2{grid-template-columns:1fr !important}
          .cs-cards-3{grid-template-columns:1fr !important}
          .cs-cta{flex-direction:column !important;padding:32px 24px !important}
          .cs-cta-btns{flex-direction:column !important;width:100% !important}
          .cs-cta-btns a,.cs-cta-btns button{width:100% !important;box-sizing:border-box !important}
          .cs-screen-frame{overflow-x:auto !important}
          .cs-timeline{max-width:100% !important}
        }
      `}</style>

      {/* Reading bar */}
      <div style={{ position: "fixed", top: 0, left: 0, height: 3, background: T.lavD, zIndex: 9999, width: `${scrollPct}%`, transition: "width .1s" }} />

      {/* Background blobs */}
      {[
        { bg: T.lav, top: -150, left: -150, size: 500, dur: 16 },
        { bg: T.mint, bottom: -100, right: -100, size: 400, dur: 20 },
        { bg: T.peach, top: "45%", left: "40%", size: 300, dur: 14 },
      ].map((b, i) => (
        <div key={i} style={{ position: "fixed", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none", zIndex: 0, opacity: .32,
          width: b.size, height: b.size, background: b.bg,
          top: b.top, left: b.left, bottom: b.bottom, right: b.right,
          animation: `blob ${b.dur}s ease-in-out infinite ${i * 3}s` }} />
      ))}

      {/* Nav */}
      <nav style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1000,
        display: "flex", alignItems: "center", gap: 16, background: "rgba(255,255,255,.92)",
        backdropFilter: "blur(20px)", border: `1.5px solid ${T.border}`, borderRadius: 100,
        padding: "10px 10px 10px 22px", boxShadow: "0 4px 20px rgba(0,0,0,.06)", whiteSpace: "nowrap",
        animation: "fadeDown .6s ease both" }}>
        <a href="/" style={{ fontFamily: "'Fraunces',serif", fontSize: 16, fontWeight: 900, fontStyle: "italic", color: T.ink, textDecoration: "none" }}>Shilpa.</a>
        <a href="/" style={{ padding: "8px 18px", background: T.ink, borderRadius: 100, fontSize: 12, fontWeight: 700, color: "white", textDecoration: "none" }}>← All Work</a>
      </nav>

      {/* ── HERO ── */}
      <div style={{ ...sectionStyle, paddingTop: 120, paddingBottom: 80 }}>
        <Reveal>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: T.lav, borderRadius: 100,
            padding: "6px 16px 6px 10px", marginBottom: 24, fontSize: 11, fontWeight: 800,
            color: T.lavD, letterSpacing: ".06em", textTransform: "uppercase" }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: T.lavD, animation: "blink 2s ease-in-out infinite" }} />
            Recruitment · Workforce · Enterprise UX
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(48px,7vw,92px)", fontWeight: 900,
            letterSpacing: "-.04em", lineHeight: .95, color: T.ink, marginBottom: 22 }}>
            From 14 Days<br/>to <em style={{ fontStyle: "italic", color: T.lavD }}>2 Days</em><br/>Approval Time
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: "clamp(16px,2vw,19px)", color: T.muted, maxWidth: 580, lineHeight: 1.72, marginBottom: 52 }}>
            A US workforce solutions company with 2,000+ global recruiters was running their entire hiring requisition process on email and spreadsheets. I designed the unified platform that replaced it — from problem discovery to a live 45-day rollout.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2 }}>
            {[
              ["My Role", "Lead UX Designer\nResearch → Delivery"],
              ["Duration", "6 weeks design\n45-day rollout"],
              ["Users", "2,000+ Recruiters\n& Hiring Managers"],
              ["Platform", "Desktop Web\nFigma"],
            ].map(([k, v], i) => (
              <div key={k} style={{ background: T.white, border: `1.5px solid ${T.border}`, padding: "20px 22px",
                borderRadius: i === 0 ? "16px 0 0 16px" : i === 3 ? "0 16px 16px 0" : 0 }}>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: ".18em", textTransform: "uppercase", color: T.dim, marginBottom: 6 }}>{k}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: T.ink, lineHeight: 1.4, whiteSpace: "pre-line" }}>{v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ── OPENER QUOTE ── */}
      <div style={{ padding: "0 24px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2, marginBottom: 72 }}>
        <Reveal>
          <div style={{ background: T.lav, borderRadius: 24, padding: "44px 48px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -20, left: 24, fontFamily: "'Fraunces',serif", fontSize: 160,
              color: T.lavD, opacity: .1, lineHeight: 1, fontWeight: 900, pointerEvents: "none" }}>"</div>
            <div style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(20px,2.8vw,30px)", fontWeight: 700,
              fontStyle: "italic", lineHeight: 1.35, color: T.ink, position: "relative", maxWidth: 760 }}>
              Recruiters were copy-pasting from emails into spreadsheets into emails again. Every approval was a chase. The whole thing ran on tribal knowledge and goodwill.
            </div>
            <div style={{ marginTop: 16, fontSize: 12, fontWeight: 700, color: T.lavD, letterSpacing: ".04em" }}>— Shilpa Gupta, on the discovery interviews</div>
          </div>
        </Reveal>
      </div>

      {/* ── CHALLENGE ── */}
      <div style={sectionStyle}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 64, alignItems: "start" }}>
          <div>
            <Reveal><Label>01 — The Problem</Label></Reveal>
            <Reveal delay={0.05}><H2>A process built on<br/><em style={{ fontStyle: "italic", color: T.lavD }}>workarounds</em></H2></Reveal>
          </div>
          <div>
            <Reveal>
              <BodyP>A leading US workforce solutions firm had grown rapidly — but their hiring operations hadn't kept pace. Requisitions were raised over email, approvals tracked in personal spreadsheets, and candidate pipelines lived in individual inboxes.</BodyP>
              <BodyP><strong>The average time from requisition submission to approval was 14 days.</strong> With over 2,000 recruiters across countries, the chaos compounded with every hire.</BodyP>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 24 }}>
              {[
                ["No Central System", "Every recruiter had their own way of tracking reqs. No shared source of truth."],
                ["Approval Bottlenecks", "Managers didn't know what was waiting for them. Things fell through cracks."],
                ["No Visibility for Leadership", "HR directors had no real-time view of open roles, pipeline health, or spend."],
                ["Candidate Data Scattered", "Candidate information lived across email threads, not a unified pipeline view."],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.05}>
                  <div style={{ background: T.white, border: `1.5px solid ${T.border}`, borderLeft: `4px solid ${T.lavD}`,
                    borderRadius: "0 14px 14px 0", padding: 20 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: T.ink, marginBottom: 6 }}>{t}</div>
                    <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.6 }}>{d}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── DISCOVERY ── */}
      <div style={{ background: T.white, padding: "80px 0" }}>
        <div style={sectionStyle}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 64 }}>
            <div>
              <Reveal><Label>02 — Discovery</Label></Reveal>
              <Reveal delay={0.05}><H2>Interviews.<br/>Shadowing.<br/>And a <em style={{ fontStyle: "italic", color: T.lavD }}>spreadsheet audit</em></H2></Reveal>
            </div>
            <Reveal>
              <BodyP>I started with 12 contextual interviews across three user groups — recruiters, hiring managers, and HR directors. Each had a radically different relationship with the problem.</BodyP>
              <BodyP>I then ran a spreadsheet audit: collected the actual files recruiters used day-to-day and mapped how information flowed (and got lost) between them.</BodyP>
              <BodyP><strong>The biggest insight wasn't about features — it was about trust.</strong> Recruiters had stopped expecting the process to work. They had built elaborate personal workarounds that the new system had to respect, not replace blindly.</BodyP>
            </Reveal>
          </div>

          {/* Timeline */}
          <div style={{ maxWidth: 640, marginTop: 56, position: "relative" }}>
            <div style={{ position: "absolute", left: 16, top: 8, bottom: 8, width: 2, background: T.border }} />
            {[
              { icon: "🎤", period: "Week 1 · Research", title: "12 contextual interviews", desc: "Recruiters, hiring managers, and HR leads. Mapped every pain point, workaround, and hidden dependency in the current process." },
              { icon: "📊", period: "Week 1–2 · Audit", title: "Spreadsheet archaeology", desc: "Collected and analysed 8 real spreadsheets used across the team. Found overlapping data, missing fields, and critical approval logic buried in cell comments." },
              { icon: "🗺️", period: "Week 2 · Synthesis", title: "Service blueprinting the current state", desc: "Mapped the full front-stage and back-stage process — from requisition creation to hire. Identified 14 handoff points that were breaking down." },
              { icon: "✏️", period: "Week 3–4 · Design", title: "Wireframes → High-fidelity in Figma", desc: "Iterated rapidly with 3 stakeholder review sessions per week. Two major pivots based on manager feedback before landing on the final structure." },
              { icon: "🚀", period: "Week 5–10 · Rollout", title: "45-day live deployment", desc: "Close collaboration with engineering during build. Three phased rollouts by team size — starting with a pilot group of 50 recruiters." },
            ].map((t, i) => (
              <Reveal key={t.title} delay={i * 0.07}>
                <div style={{ display: "flex", gap: 24, paddingBottom: 28 }}>
                  <div style={{ width: 34, height: 34, borderRadius: "50%", background: T.lav, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                    zIndex: 1, border: `2px solid ${T.white}` }}>{t.icon}</div>
                  <div style={{ paddingTop: 4 }}>
                    <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".1em", color: T.dim, marginBottom: 4 }}>{t.period}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: T.ink, marginBottom: 5 }}>{t.title}</div>
                    <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.65 }}>{t.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── SCREENS ── */}
      <div style={sectionStyle}>
        <Reveal><Label>03 — The Solution</Label></Reveal>
        <Reveal delay={0.05}><H2 style={{ marginBottom: 10 }}>Three views.<br/>One <em style={{ fontStyle: "italic", color: T.lavD }}>unified</em> truth.</H2></Reveal>
        <Reveal><BodyP style={{ maxWidth: 620, marginBottom: 44 }}>A platform designed around three distinct user contexts — recruiter operations, manager approvals, and candidate tracking. Each view optimised for the decisions that user needs to make.</BodyP></Reveal>
      </div>

      {/* Screen 1 */}
      <div style={{ padding: "0 24px 56px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <ScreenFrame num="Screen 01" name="Requisition Dashboard — Recruiter View"
          url="recruitops.app/requisitions"
          caption={<><strong>The command centre:</strong> Real-time stats, open requisitions, priority flags, and status at a glance. The top stats bar shows aggregate pipeline health — eliminating the need for status-update emails entirely.</>}
          annIcon="💡"
          annText={<><strong>Design decision:</strong> Priority labels (Critical / High / Medium / Low) were added after recruiters described spending the first 30 minutes of every day figuring out "what's on fire." A single scannable column replaced that.</>}>
          <Screen1 />
        </ScreenFrame>
      </div>

      {/* Screen 2 */}
      <div style={{ padding: "0 24px 56px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <ScreenFrame num="Screen 02" name="Approval Workflow — Manager View"
          url="recruitops.app/requisitions/REQ-4821/approve"
          caption={<><strong>Everything needed to decide:</strong> Role details, department, budget band, job level, and a live approval chain — all on one screen. SLA warnings surface automatically when a requisition is close to breaching its approval window.</>}
          annIcon="💡"
          annText={<><strong>Why a linear approval chain matters:</strong> Managers previously had no idea who had already approved or who was next. The visual chain eliminated "who do I chase?" calls entirely.</>}>
          <Screen2 />
        </ScreenFrame>
      </div>

      {/* Screen 3 */}
      <div style={{ padding: "0 24px 56px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <ScreenFrame num="Screen 03" name="Candidate Pipeline — Recruiter View"
          url="recruitops.app/requisitions/REQ-4821/candidates"
          caption={<><strong>Funnel at the top, candidates below:</strong> The stage counts give instant conversion visibility. Candidate scores normalise recruiter assessments into a comparable metric — reducing the bias introduced by inconsistent verbal ratings.</>}
          annIcon="💡"
          annText={<><strong>The score column replaced something painful:</strong> Recruiters were previously writing subjective notes in emails. A structured scoring field (1–100) gave hiring managers comparable data for the first time.</>}>
          <Screen3 />
        </ScreenFrame>
      </div>

      {/* ── DECISIONS ── */}
      <div style={{ background: T.white, padding: "80px 0" }}>
        <div style={sectionStyle}>
          <Reveal><Label>04 — Design Thinking</Label></Reveal>
          <Reveal delay={0.05}><H2 style={{ marginBottom: 28 }}>Decisions that<br/><em style={{ fontStyle: "italic", color: T.lavD }}>shaped</em> the product</H2></Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              ["01", "Role-based views over a single unified dashboard", "Recruiters, managers, and directors have fundamentally different mental models and goals. Trying to serve all three from one view would have meant serving none of them well."],
              ["02", "SLA warnings built into the approval workflow", "Approval delays were the primary pain. Rather than showing raw timestamps, we surfaced a contextual warning when a requisition was within 6 hours of breaching its SLA."],
              ["03", "Candidate scoring to replace unstructured email feedback", "Subjective email notes created inconsistency between recruiters. A normalised score (1–100) enabled genuine comparison without adding friction to the recruiter's assessment flow."],
              ["04", "Phased rollout instead of big-bang launch", "2,000 users switching overnight would have been catastrophic. A 3-phase rollout starting with 50 users allowed us to catch UX issues before they became systemic problems."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.06}>
                <div style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 14,
                  padding: "20px 24px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ fontFamily: "'Fraunces',serif", fontSize: 28, fontWeight: 900, color: T.lavD, opacity: .25, lineHeight: 1, flexShrink: 0 }}>{n}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: T.ink, marginBottom: 4 }}>{t}</div>
                    <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.6 }}>{d}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── OUTCOME ── */}
      <div style={sectionStyle}>
        <Reveal><Label>05 — Outcome</Label></Reveal>
        <Reveal delay={0.05}><H2 style={{ marginBottom: 40 }}>What changed<br/>when it <em style={{ fontStyle: "italic", color: T.lavD }}>shipped</em></H2></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2, marginBottom: 32 }}>
          {[
            ["14→2", T.lavD, "Days approval time reduced"],
            ["2,000+", T.mintD, "Recruiters onboarded"],
            ["45", T.peachD, "Day rollout timeline"],
            ["3", T.skyD, "Phased deployment stages"],
          ].map(([v, c, l], i) => (
            <Reveal key={l} delay={i * 0.07}>
              <div style={{ background: T.white, border: `1.5px solid ${T.border}`, padding: "28px 22px", textAlign: "center",
                borderRadius: i === 0 ? "16px 0 0 16px" : i === 3 ? "0 16px 16px 0" : 0 }}>
                <div style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 900, color: c, lineHeight: 1, marginBottom: 6 }}>{v}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: T.dim, textTransform: "uppercase", letterSpacing: ".06em" }}>{l}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Reflection */}
        <Reveal>
          <div style={{ background: T.ink, borderRadius: 24, padding: 48, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -20, right: 28, fontFamily: "'Fraunces',serif", fontSize: 160, color: "white", opacity: .04, lineHeight: 1, fontWeight: 900 }}>"</div>
            <div style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(20px,2.5vw,28px)", fontWeight: 700,
              fontStyle: "italic", lineHeight: 1.45, color: "white", maxWidth: 700 }}>
              The biggest design challenge wasn't the interface — it was respecting the workarounds people had built. Those workarounds were solving real problems. The product had to do the same.
            </div>
            <div style={{ marginTop: 18, fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,.3)", letterSpacing: ".06em" }}>— Shilpa Gupta, UX Designer</div>
          </div>
        </Reveal>
      </div>

      {/* ── REQUEST CTA ── */}
      <div style={{ padding: "0 24px 64px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <Reveal>
          <div style={{ background: T.ink, borderRadius: 24, padding: "48px 52px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            gap: 32, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".2em",
                textTransform: "uppercase", color: "rgba(255,255,255,.35)", marginBottom: 10 }}>
                Want to go deeper?
              </div>
              <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(22px,3vw,34px)",
                fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: 10 }}>
                The full case study is<br/>
                <em style={{ fontStyle: "italic", color: T.lav }}>available on request</em>
              </h3>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,.45)", lineHeight: 1.7, maxWidth: 440 }}>
                Complete research artifacts, service blueprints, all design decisions, and high-fidelity screens — shared privately during interviews or portfolio discussions.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, flexShrink: 0 }}>
              <button onClick={() => setModalOpen(true)}
                style={{ padding: "14px 28px", background: T.lav, borderRadius: 100,
                  fontSize: 13, fontWeight: 800, color: T.lavD,
                  border: "none", cursor: "pointer", textAlign: "center" }}>
                Request Full Walkthrough →
              </button>
              <a href="/" style={{ padding: "14px 28px", background: "rgba(255,255,255,.08)",
                border: "1.5px solid rgba(255,255,255,.15)", borderRadius: 100,
                fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.65)",
                textDecoration: "none", textAlign: "center" }}>
                ← Back to All Work
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ── BOTTOM NAV ── */}
      <div style={{ padding: "40px 24px 72px", maxWidth: 1100, margin: "0 auto", display: "flex",
        justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24,
        borderTop: `1.5px solid ${T.border}`, position: "relative", zIndex: 2 }}>
        <a href="/" style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, letterSpacing: ".12em",
          textTransform: "uppercase", color: T.muted, textDecoration: "none" }}>← All Projects</a>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: ".18em",
            textTransform: "uppercase", color: T.dim, marginBottom: 6 }}>Previous Case Study</div>
          <button onClick={() => navigate("/case-study/dealer-platform")}
            style={{ fontFamily: "'Fraunces',serif",
              fontSize: "clamp(18px,2.5vw,26px)", fontWeight: 900,
              color: T.ink, background: "none", border: "none",
              cursor: "pointer", padding: 0 }}>
            Dealer Commerce <em style={{ fontStyle: "italic", color: T.lavD }}>Platform</em> →
          </button>
        </div>
      </div>
      <RequestModal open={modalOpen} onClose={() => setModalOpen(false)} project="Recruitment Operations Hub" />
    </>
  );
}