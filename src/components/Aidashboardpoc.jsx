import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import RequestModal from "./RequestModal";

const T = {
  bg: "#FAFAF9", white: "#FFFFFF", ink: "#1A1A1A",
  muted: "#6B6B6B", dim: "#9A9A9A", border: "#E8E6E0",
  accent: "#1A1A1A", accentL: "#F0EEE8",
};

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(16px)",
      transition: `opacity .5s ${delay}s ease, transform .5s ${delay}s ease`
    }}>
      {children}
    </div>
  );
}

const Divider = () => (
  <div style={{ borderTop: `1px solid ${T.border}`, margin: "48px 0" }} />
);

const Tag = ({ children }) => (
  <span style={{
    display: "inline-block", padding: "4px 12px",
    borderRadius: "100px", border: `1px solid ${T.border}`,
    fontSize: "11px", fontWeight: "600", color: T.muted,
    background: T.white, marginRight: "6px", marginBottom: "6px",
  }}>{children}</span>
);

const SectionLabel = ({ children }) => (
  <div style={{
    fontFamily: "'DM Mono', monospace", fontSize: "10px",
    letterSpacing: ".2em", textTransform: "uppercase",
    color: T.dim, marginBottom: "20px",
  }}>{children}</div>
);

const InsightCard = ({ num, title, body }) => (
  <div style={{
    padding: "20px 22px", borderRadius: "12px",
    border: `1px solid ${T.border}`, background: T.white,
  }}>
    <div style={{
      fontFamily: "'DM Mono', monospace", fontSize: "10px",
      color: T.dim, marginBottom: "8px",
    }}>{num}</div>
    <div style={{ fontSize: "13px", fontWeight: "700", color: T.ink, marginBottom: "6px" }}>{title}</div>
    <div style={{ fontSize: "12px", color: T.muted, lineHeight: "1.65" }}>{body}</div>
  </div>
);

// ── Affinity Map ──────────────────────────────────────────
function AffinityMap() {
  const cols = [
    {
      label: "Pain Points", color: "#FFF0F0", border: "#FECACA", dot: "#EF4444",
      items: [
        "Too many dashboards, no single truth",
        "By the time I see it, it's already a crisis",
        "Finance, HR, Sales never talk to each other",
        "2hrs in reports before every board meeting",
        "Can't predict — only react",
      ]
    },
    {
      label: "Needs", color: "#FFF7ED", border: "#FED7AA", dot: "#F97316",
      items: [
        "Tell me what needs attention NOW",
        "Cross-functional view in one place",
        "Simulate 'what if' before deciding",
        "Assign follow-up without leaving the screen",
        "Trust the data — no manual reconciliation",
      ]
    },
    {
      label: "Insights", color: "#F0FDF4", border: "#BBF7D0", dot: "#22C55E",
      items: [
        "CEO has max 10 min per platform session",
        "Anomaly = signal that something changed",
        "Action > insight. Insight alone = noise",
        "AI must explain itself — no black box",
        "Conversation > navigation for executives",
      ]
    },
    {
      label: "Opportunities", color: "#EFF6FF", border: "#BFDBFE", dot: "#3B82F6",
      items: [
        "Proactive anomaly surfacing",
        "Conversational AI as primary model",
        "Scenario simulation before decisions",
        "One-click task from insight to action",
      ]
    },
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        gap: "12px", minWidth: "720px",
      }}>
        {cols.map(col => (
          <div key={col.label} style={{
            background: col.color, border: `1px solid ${col.border}`,
            borderRadius: "12px", padding: "16px",
          }}>
            <div style={{
              display: "flex", alignItems: "center", gap: "6px",
              marginBottom: "12px",
            }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: col.dot }} />
              <div style={{ fontSize: "11px", fontWeight: "700", color: T.ink }}>{col.label}</div>
            </div>
            {col.items.map(item => (
              <div key={item} style={{
                background: T.white, borderRadius: "6px",
                padding: "8px 10px", marginBottom: "6px",
                fontSize: "11px", color: T.muted, lineHeight: "1.5",
                boxShadow: "0 1px 3px rgba(0,0,0,.04)",
              }}>{item}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── User Flow ─────────────────────────────────────────────
function UserFlow() {
  const phases = [
    {
      label: "Entry · 0–1 min", color: "#F5F5F5",
      steps: ["CEO logs in", "Command Panel — 6 tiles", "Quick Insights auto-highlighted", "Reviews anomalies"]
    },
    {
      label: "Anomaly Investigation · 1–4 min", color: "#FFF7ED",
      steps: ["Select anomaly", "Deep Dive: What · Why · Impact", "Visualise trend & root cause", "Act now or explore further?"]
    },
    {
      label: "AI Conversation · 4–7 min", color: "#F0F9FF",
      steps: ["Open ARK assistant", "\"What else needs attention?\"", "3 priority signals surfaced", "Drill down into contractor costs"]
    },
    {
      label: "Simulation & Action · 7–10 min", color: "#F0FDF4",
      steps: ["\"What if this continues?\"", "ARK models Q3 impact", "Create & assign task", "Session complete — action taken"]
    },
  ];

  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "8px", minWidth: "640px" }}>
        {phases.map((phase, pi) => (
          <div key={phase.label} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{
              background: phase.color, border: `1px solid ${T.border}`,
              borderRadius: "8px", padding: "10px 12px",
              fontSize: "10px", fontWeight: "700", color: T.ink,
              marginBottom: "4px",
            }}>{phase.label}</div>
            {phase.steps.map((step, si) => (
              <div key={step} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <div style={{
                  width: "18px", height: "18px", borderRadius: "50%",
                  background: T.border, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "9px", fontWeight: "700",
                  color: T.muted, flexShrink: 0, marginTop: "1px",
                }}>{si + 1}</div>
                <div style={{
                  background: T.white, border: `1px solid ${T.border}`,
                  borderRadius: "6px", padding: "7px 10px", flex: 1,
                  fontSize: "11px", color: T.muted, lineHeight: "1.4",
                }}>{step}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Screen Preview ────────────────────────────────────────
function ScreenPreview({ title, desc, onRequest }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ border: `1px solid ${T.border}`, borderRadius: "12px", overflow: "hidden" }}>
      {/* Chrome bar */}
      <div style={{
        background: "#F2F2F2", padding: "8px 12px",
        display: "flex", alignItems: "center", gap: "6px",
        borderBottom: `1px solid ${T.border}`,
      }}>
        {["#FF5F57","#FFBD2E","#28C840"].map(c => (
          <div key={c} style={{ width: "8px", height: "8px", borderRadius: "50%", background: c }} />
        ))}
        <div style={{
          flex: 1, background: T.white, borderRadius: "4px",
          padding: "3px 10px", maxWidth: "200px", margin: "0 auto",
          fontFamily: "'DM Mono', monospace", fontSize: "9px", color: T.dim, textAlign: "center",
        }}>ark-executive.app</div>
      </div>
      {/* Blurred content */}
      <div style={{ position: "relative", minHeight: "160px", background: "#0F0F18" }}>
        {/* Abstract UI suggestion */}
        <div style={{ padding: "16px", filter: "blur(4px)", opacity: 0.4 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "10px" }}>
            {["#FF6B6B","#4ECDC4","#45B7D1"].map((c,i) => (
              <div key={i} style={{ background: c, borderRadius: "6px", padding: "12px", opacity: 0.7 }}>
                <div style={{ height: "6px", background: "rgba(255,255,255,.3)", borderRadius: "3px", marginBottom: "6px" }} />
                <div style={{ height: "20px", background: "rgba(255,255,255,.5)", borderRadius: "3px" }} />
              </div>
            ))}
          </div>
          <div style={{ background: "rgba(255,255,255,.08)", borderRadius: "6px", padding: "12px" }}>
            <div style={{ height: "6px", background: "rgba(255,255,255,.15)", borderRadius: "3px", marginBottom: "8px", width: "60%" }} />
            <div style={{ height: "4px", background: "rgba(255,255,255,.1)", borderRadius: "3px", marginBottom: "4px" }} />
            <div style={{ height: "4px", background: "rgba(255,255,255,.1)", borderRadius: "3px", width: "80%" }} />
          </div>
        </div>
        {/* Overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(15,15,24,.3) 0%, rgba(15,15,24,.9) 100%)",
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "flex-end", padding: "20px 16px",
        }}>
          <div style={{ fontSize: "12px", fontWeight: "700", color: "white", marginBottom: "4px" }}>{title}</div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,.5)", textAlign: "center", marginBottom: "12px", lineHeight: "1.4" }}>{desc}</div>
          <button onClick={onRequest} style={{
            padding: "7px 18px", background: "rgba(255,255,255,.1)",
            border: "1px solid rgba(255,255,255,.2)", borderRadius: "100px",
            fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,.8)",
            cursor: "pointer",
          }}>Request screens →</button>
        </div>
      </div>
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────
export default function AIDashboardPOC() {
  const [modalOpen, setModalOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () =>
      setScrollPct(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const wrap = {
    maxWidth: "820px", margin: "0 auto",
    padding: "0 24px", position: "relative", zIndex: 2,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,900;1,9..144,900&family=Figtree:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Figtree', sans-serif; background: ${T.bg}; color: ${T.ink}; overflow-x: hidden; }
        @keyframes fadeDown { from { opacity:0; transform:translateY(-8px) } to { opacity:1; transform:none } }
      `}</style>

      {/* Reading bar */}
      <div style={{
        position: "fixed", top: 0, left: 0, height: "2px",
        background: T.ink, zIndex: 9999,
        width: `${scrollPct}%`, transition: "width .1s",
      }} />

      {/* Nav */}
      <nav style={{
        position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)",
        zIndex: 1000, display: "flex", alignItems: "center", gap: "12px",
        background: "rgba(255,255,255,.95)", backdropFilter: "blur(12px)",
        border: `1px solid ${T.border}`, borderRadius: "100px",
        padding: "8px 8px 8px 20px",
        boxShadow: "0 2px 12px rgba(0,0,0,.06)", whiteSpace: "nowrap",
        animation: "fadeDown .5s ease both",
      }}>
        <span style={{ fontFamily: "'Fraunces',serif", fontSize: "15px", fontWeight: "900", fontStyle: "italic", color: T.ink }}>Shilpa.</span>
        <button onClick={() => navigate("/")} style={{
          padding: "7px 16px", background: T.ink, borderRadius: "100px",
          fontSize: "12px", fontWeight: "700", color: "white",
          border: "none", cursor: "pointer",
        }}>← All Work</button>
      </nav>

      {/* ── HERO ── */}
      <div style={{ ...wrap, paddingTop: "110px", paddingBottom: "48px" }}>
        <Reveal>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
            <Tag>POC</Tag>
            <Tag>AI · Enterprise</Tag>
            <Tag>Global Engineering</Tag>
            <Tag>Confidential</Tag>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "5px",
              padding: "4px 12px", borderRadius: "100px",
              background: "#F0FDF4", border: "1px solid #BBF7D0",
              fontSize: "11px", fontWeight: "700", color: "#15803D",
              marginBottom: "6px",
            }}>✓ POC Approved</span>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(32px, 6vw, 56px)",
            fontWeight: "900", letterSpacing: "-.03em",
            lineHeight: "1.0", color: T.ink, marginBottom: "20px",
          }}>
            AI Executive<br />Command Centre
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p style={{
            fontSize: "16px", color: T.muted, lineHeight: "1.75",
            maxWidth: "560px", marginBottom: "32px",
          }}>
            A proof of concept for a global engineering firm — an AI-powered platform that lets a CEO go from signal to action in under 10 minutes, across Finance, HR, and Client Services.
          </p>
        </Reveal>

        {/* Meta row */}
        <Reveal delay={0.14}>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(5, auto)",
            gap: "0", width: "fit-content",
            border: `1px solid ${T.border}`, borderRadius: "12px",
            overflow: "hidden", background: T.white,
          }}>
            {[
              ["Role", "Solo Product Designer"],
              ["Duration", "5 weeks"],
              ["Type", "Proof of Concept"],
              ["Industry", "Global Engineering"],
              ["Tools", "Figma · FigJam · AI Research"],
            ].map(([k, v], i) => (
              <div key={k} style={{
                padding: "14px 18px",
                borderRight: i < 4 ? `1px solid ${T.border}` : "none",
              }}>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "9px", letterSpacing: ".14em", textTransform: "uppercase", color: T.dim, marginBottom: "4px" }}>{k}</div>
                <div style={{ fontSize: "12px", fontWeight: "700", color: T.ink }}>{v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Divider />

      {/* ── CONTEXT ── */}
      <div style={{ ...wrap, paddingBottom: "0" }}>
        <Reveal>
          <SectionLabel>Context</SectionLabel>
          <p style={{ fontSize: "15px", color: T.muted, lineHeight: "1.85", maxWidth: "600px", marginBottom: "16px" }}>
            A global engineering firm's leadership team had data everywhere but insight nowhere. Finance, HR, and Client Services each reported separately — creating blind spots at the executive level. By the time anomalies surfaced through traditional reporting, it was already too late to act.
          </p>
          <p style={{ fontSize: "15px", color: T.muted, lineHeight: "1.85", maxWidth: "600px" }}>
            I was brought in to design a proof of concept for an AI-powered executive decision platform — from brief to approved prototype in 5 weeks, with no existing product to reference.
          </p>
        </Reveal>
      </div>

      <Divider />

      {/* ── MY ROLE ── */}
      <div style={{ ...wrap }}>
        <Reveal>
          <SectionLabel>My Role</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {[
              ["Research", "Stakeholder interviews across Finance, HR, and Client Services. Synthesised undocumented pain points into empathy maps and insight frameworks from scratch."],
              ["Strategy", "Defined the design philosophy — anomaly-first over data-first, conversation over navigation — before any screen was designed. Challenged the brief to find the real problem."],
              ["IA & Flow", "Designed the complete information architecture and CEO user flow — 6-tile command panel, anomaly deep-dive, ARK AI conversation, and scenario simulation."],
              ["Visual Design & Prototype", "Built a complete component library with glassmorphism visual language. Delivered a fully interactive hi-fi prototype for a CEO demo — scripted for signal to action in under 10 minutes."],
            ].map(([title, desc]) => (
              <div key={title} style={{
                padding: "18px 20px", borderRadius: "10px",
                border: `1px solid ${T.border}`, background: T.white,
              }}>
                <div style={{ fontSize: "12px", fontWeight: "800", color: T.ink, marginBottom: "6px" }}>{title}</div>
                <div style={{ fontSize: "12px", color: T.muted, lineHeight: "1.65" }}>{desc}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Divider />

      {/* ── THE PROBLEM ── */}
      <div style={{ ...wrap }}>
        <Reveal>
          <SectionLabel>The Problem</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              ["No unified cross-functional view", "Finance, HR, and Client Services reported in silos. No single place to see what was happening across the organisation."],
              ["Reactive, not proactive", "Anomalies surfaced through monthly reports — by which time it was already too late to intervene meaningfully."],
              ["Action required too many steps", "From spotting a problem to assigning follow-up required switching across multiple tools and systems."],
              ["No simulation before decision", "Leaders could not model the downstream impact of a trend before deciding how to respond."],
            ].map(([title, desc], i) => (
              <div key={title} style={{
                display: "flex", gap: "16px", padding: "16px 18px",
                borderRadius: "10px", border: `1px solid ${T.border}`,
                background: T.white, alignItems: "flex-start",
              }}>
                <div style={{
                  fontFamily: "'DM Mono',monospace", fontSize: "10px",
                  color: T.dim, flexShrink: 0, marginTop: "2px", minWidth: "20px",
                }}>0{i + 1}</div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: T.ink, marginBottom: "4px" }}>{title}</div>
                  <div style={{ fontSize: "12px", color: T.muted, lineHeight: "1.6" }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Divider />

      {/* ── PROCESS ── */}
      <div style={{ ...wrap }}>
        <Reveal>
          <SectionLabel>Process</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {[
              ["01 · Discovery", "Challenge the brief", "Studied the organisational structure and enabling functions. Identified the real problem — not a dashboard, but a cross-functional blind spot at executive level."],
              ["02 · Research", "Listen before designing", "Stakeholder conversations across Finance, HR, and Client Services. Synthesised findings into empathy maps, pain points, and design opportunities."],
              ["03 · Define", "Design philosophy before screens", "Aligned on the fundamental approach — anomaly-first, conversation over navigation, signal to action in one flow — before any wireframing began."],
              ["04 · IA & Flow", "Structure the 10-minute session", "Designed the 6-tile command panel and complete CEO user flow — from login to action. Mapped the ARK AI conversation flow end to end."],
              ["05 · Visual Design", "Component system from scratch", "Built a complete design system — glassmorphism visual language, single component page reused across all surfaces, priority badge system for anomaly severity."],
              ["06 · Prototype", "CEO demo ready", "Delivered a fully interactive hi-fi prototype — command panel, anomaly deep-dive, ARK conversation, and scenario simulation. Designed for a live CEO demo."],
            ].map(([phase, title, desc], i) => (
              <div key={phase} style={{
                display: "grid", gridTemplateColumns: "140px 1fr",
                gap: "24px", paddingBottom: "24px",
                borderLeft: `1px solid ${T.border}`, paddingLeft: "24px",
                marginLeft: "12px", position: "relative",
              }}>
                {/* Dot */}
                <div style={{
                  position: "absolute", left: "-5px", top: "3px",
                  width: "10px", height: "10px", borderRadius: "50%",
                  background: T.white, border: `1.5px solid ${T.border}`,
                }} />
                <div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "9px", letterSpacing: ".12em", textTransform: "uppercase", color: T.dim, marginBottom: "4px" }}>{phase}</div>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: T.ink }}>{title}</div>
                </div>
                <div style={{ fontSize: "13px", color: T.muted, lineHeight: "1.7", paddingTop: "2px" }}>{desc}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Divider />

      {/* ── ARTIFACTS ── */}
      <div style={{ ...wrap }}>
        <Reveal>
          <SectionLabel>Design Artifacts</SectionLabel>
        </Reveal>

        {/* Affinity Map */}
        <Reveal delay={0.05}>
          <div style={{ marginBottom: "32px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: T.ink, marginBottom: "4px" }}>Workshop Findings — Affinity Map</div>
            <div style={{ fontSize: "12px", color: T.dim, marginBottom: "16px" }}>Synthesised from stakeholder interviews across Finance, HR, and Client Services</div>
            <AffinityMap />
          </div>
        </Reveal>

        {/* Key Research Insights */}
        <Reveal delay={0.08}>
          <div style={{ marginBottom: "32px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: T.ink, marginBottom: "4px" }}>Key Research Insights</div>
            <div style={{ fontSize: "12px", color: T.dim, marginBottom: "16px" }}>5 insights that shaped every design decision</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <InsightCard num="01" title="CEOs have maximum 10 minutes per platform session." body="Every design decision had to respect this constraint — no deep navigation, no multiple clicks to find what matters." />
              <InsightCard num="02" title="Leaders want anomalies, not data." body="They do not want more charts. They want to know what changed, why it matters, and what to do — in that order." />
              <InsightCard num="03" title="Conversation is the natural interaction model." body="Senior executives ask questions — they don't click through filters. The AI interface had to mirror how they naturally think." />
              <InsightCard num="04" title="Insight without action is noise." body="Every anomaly needed a clear recommended action and the ability to assign it without leaving the screen." />
            </div>
          </div>
        </Reveal>

        {/* CEO User Flow */}
        <Reveal delay={0.1}>
          <div style={{ marginBottom: "32px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: T.ink, marginBottom: "4px" }}>CEO User Flow — 10 Minute Session</div>
            <div style={{ fontSize: "12px", color: T.dim, marginBottom: "16px" }}>From login to action — designed around a 10-minute executive constraint</div>
            <UserFlow />
          </div>
        </Reveal>

        {/* Stakeholder quotes */}
        <Reveal delay={0.12}>
          <div style={{ marginBottom: "32px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: T.ink, marginBottom: "16px" }}>Direct quotes from stakeholder sessions</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                ["Senior Leader", "\"By the time I see a problem in the monthly report, it's already a crisis. I need to know earlier.\""],
                ["Finance Lead", "\"I don't want another dashboard. I want something that tells me what I actually need to act on today.\""],
              ].map(([role, quote]) => (
                <div key={role} style={{
                  padding: "16px 20px", borderRadius: "10px",
                  background: T.white, border: `1px solid ${T.border}`,
                  borderLeft: `3px solid ${T.border}`,
                }}>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "9px", letterSpacing: ".12em", textTransform: "uppercase", color: T.dim, marginBottom: "6px" }}>{role}</div>
                  <div style={{ fontSize: "13px", color: T.ink, fontStyle: "italic", lineHeight: "1.6" }}>{quote}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <Divider />

      {/* ── SCREENS (gated) ── */}
      <div style={{ ...wrap }}>
        <Reveal>
          <SectionLabel>Key Screens</SectionLabel>
          <p style={{ fontSize: "13px", color: T.dim, marginBottom: "20px", lineHeight: "1.6" }}>
            Due to client confidentiality, screens are available on request. Three key surfaces were designed — the CEO Command Panel, Anomaly Deep Dive, and ARK AI Conversation.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
            <ScreenPreview
              title="CEO Command Panel"
              desc="6-tile overview with AI anomaly surfacing"
              onRequest={() => setModalOpen(true)}
            />
            <ScreenPreview
              title="Anomaly Deep Dive"
              desc="What · Why · Impact · Action in one view"
              onRequest={() => setModalOpen(true)}
            />
            <ScreenPreview
              title="ARK AI Conversation"
              desc="Question → Insight → Simulation → Task"
              onRequest={() => setModalOpen(true)}
            />
          </div>
        </Reveal>
      </div>

      <Divider />

      {/* ── OUTCOME ── */}
      <div style={{ ...wrap, paddingBottom: "0" }}>
        <Reveal>
          <SectionLabel>Outcome</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2px", marginBottom: "32px" }}>
            {[
              ["✓", "POC approved by client stakeholders"],
              ["5w", "Brief to approved prototype"],
              ["3", "Functions unified in one view"],
              ["10m", "CEO session target achieved"],
            ].map(([v, l], i) => (
              <div key={l} style={{
                padding: "20px 16px", background: T.white,
                border: `1px solid ${T.border}`, textAlign: "center",
                borderRadius: i === 0 ? "10px 0 0 10px" : i === 3 ? "0 10px 10px 0" : "0",
              }}>
                <div style={{ fontFamily: "'Fraunces',serif", fontSize: "28px", fontWeight: "900", color: T.ink, marginBottom: "6px" }}>{v}</div>
                <div style={{ fontSize: "11px", color: T.dim, lineHeight: "1.4" }}>{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Divider />

      {/* ── CTA ── */}
      <div style={{ ...wrap, paddingBottom: "80px" }}>
        <Reveal>
          <div style={{
            padding: "32px 36px", borderRadius: "16px",
            border: `1px solid ${T.border}`, background: T.white,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            gap: "24px", flexWrap: "wrap",
          }}>
            <div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "9px", letterSpacing: ".18em", textTransform: "uppercase", color: T.dim, marginBottom: "6px" }}>Want to see the full prototype?</div>
              <div style={{ fontFamily: "'Fraunces',serif", fontSize: "22px", fontWeight: "900", color: T.ink, lineHeight: "1.2" }}>
                Screens & prototype available on request
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
              <button onClick={() => setModalOpen(true)} style={{
                padding: "12px 24px", background: T.ink, border: "none",
                borderRadius: "100px", fontSize: "13px", fontWeight: "700",
                color: "white", cursor: "pointer",
              }}>Request Access →</button>
              <button onClick={() => navigate("/")} style={{
                padding: "12px 24px", background: "transparent",
                border: `1px solid ${T.border}`, borderRadius: "100px",
                fontSize: "13px", fontWeight: "700", color: T.muted, cursor: "pointer",
              }}>← All Work</button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom nav */}
      <div style={{
        ...wrap, paddingBottom: "64px",
        display: "flex", justifyContent: "space-between",
        alignItems: "center", flexWrap: "wrap", gap: "16px",
        borderTop: `1px solid ${T.border}`, paddingTop: "32px",
      }}>
        <button onClick={() => navigate("/")} style={{
          fontFamily: "'DM Mono',monospace", fontSize: "10px",
          letterSpacing: ".12em", textTransform: "uppercase",
          color: T.dim, background: "none", border: "none", cursor: "pointer",
        }}>← All Projects</button>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "9px", letterSpacing: ".18em", textTransform: "uppercase", color: T.dim, marginBottom: "4px" }}>Next</div>
          <button onClick={() => navigate("/case-study/factory-platform")} style={{
            fontFamily: "'Fraunces',serif", fontSize: "20px", fontWeight: "900",
            color: T.ink, background: "none", border: "none", cursor: "pointer",
          }}>Factory Intelligence Dashboard →</button>
        </div>
      </div>

      <RequestModal open={modalOpen} onClose={() => setModalOpen(false)} project="AI Executive Dashboard POC" />
    </>
  );
}