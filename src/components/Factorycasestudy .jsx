import { useState, useEffect, useRef } from "react";

// ── Design Tokens ─────────────────────────────────────────
const T = {
  bg: "#FAFAF7", white: "#FFFFFF", ink: "#0F0F14",
  muted: "#6B6B80", dim: "#A5A5B8", border: "#E8E8F0",
  // Amber / Yellow accent (matches wc-yellow card theme)
  amber: "#FFF3C4", amberM: "#FFE066", amberD: "#C47F0A", amberDk: "#8B5500",
  // Supporting
  teal: "#D0F4EE", tealD: "#1A7A6A",
  rose: "#FFE4E4", roseD: "#C2336A",
  sky: "#D4EDFF", skyD: "#1A72B8",
  lav: "#E4DCFF", lavD: "#7C5CBF",
  mint: "#C8F0D8", mintD: "#2E9E5B",
};

// ── Reusables ─────────────────────────────────────────────
const Label = ({ children, color = T.amberD }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10,
    fontFamily: "'DM Mono',monospace", fontSize: 10,
    letterSpacing: ".22em", textTransform: "uppercase", color, marginBottom: 14 }}>
    <span style={{ width: 20, height: 2, background: color, display: "inline-block" }} />
    {children}
  </div>
);

const H2 = ({ children, style }) => (
  <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(28px,4vw,48px)",
    fontWeight: 900, letterSpacing: "-.03em", lineHeight: 1.05,
    color: T.ink, marginBottom: 18, ...style }}>
    {children}
  </h2>
);

const BodyP = ({ children, style }) => (
  <p style={{ fontSize: 15, lineHeight: 1.85, color: T.muted, marginBottom: 18, ...style }}>
    {children}
  </p>
);

const Chip = ({ children, color = T.amberD, bg = T.amber }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 4,
    padding: "5px 12px", borderRadius: 100, fontSize: 11, fontWeight: 700,
    color, background: bg, border: `1px solid ${color}22` }}>
    {children}
  </span>
);

// ── Reveal ────────────────────────────────────────────────
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold: 0.06 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : "translateY(20px)",
      transition: `opacity .55s ${delay}s ease, transform .55s ${delay}s cubic-bezier(.34,1.56,.64,1)`
    }}>
      {children}
    </div>
  );
}

// ── Card ──────────────────────────────────────────────────
const Card = ({ children, style, accent }) => (
  <div style={{
    background: T.white, border: `1.5px solid ${T.border}`,
    borderRadius: 16, padding: "20px 24px",
    borderLeft: accent ? `4px solid ${accent}` : undefined,
    ...style
  }}>
    {children}
  </div>
);

// ── Screen: Dashboard ─────────────────────────────────────
function ScreenDashboard() {
  const sites = [
    { name: "Site Alpha", region: "North America", stage: "Construction Validation", pct: 62, sc: T.amberD, sb: T.amber },
    { name: "Site Beta",  region: "Europe",        stage: "Document Submission",     pct: 44, sc: T.skyD,   sb: T.sky },
    { name: "Site Gamma", region: "Asia Pacific",  stage: "Approval Cycles",         pct: 78, sc: T.tealD,  sb: T.teal },
    { name: "Site Delta", region: "Middle East",   stage: "Infrastructure Valid.",   pct: 31, sc: T.lavD,   sb: T.lav },
  ];
  return (
    <div style={{ background: "#0F1117", fontFamily: "'Figtree',sans-serif", minHeight: 420 }}>
      {/* Topbar */}
      <div style={{ background: "#0A0C12", borderBottom: "1px solid rgba(255,255,255,.07)",
        padding: "13px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: "white",
            fontFamily: "'Fraunces',serif", fontStyle: "italic" }}>DeployReady</div>
          {["Dashboard", "Sites", "Documents", "Approvals", "Tickets"].map((t, i) => (
            <div key={t} style={{ padding: "6px 12px",
              background: i === 0 ? "rgba(255,255,255,.08)" : "transparent",
              borderRadius: 6, fontSize: 12, fontWeight: 600,
              color: i === 0 ? "white" : "rgba(255,255,255,.35)" }}>{t}</div>
          ))}
        </div>
        <div style={{ width: 30, height: 30, borderRadius: "50%",
          background: `${T.amberD}33`, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 11, fontWeight: 800, color: T.amberD }}>SG</div>
      </div>

      {/* KPI strip */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr",
        borderBottom: "1px solid rgba(255,255,255,.06)" }}>
        {[["Total Sites", "12", T.amberD],
          ["Awaiting Approval", "5", "#C2336A"],
          ["Go-Live This Month", "3", T.tealD],
          ["Avg. Completion", "58%", T.skyD]].map(([l, v, c]) => (
          <div key={l} style={{ padding: "16px 22px", borderRight: "1px solid rgba(255,255,255,.05)" }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,.3)",
              textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 4 }}>{l}</div>
            <div style={{ fontSize: 24, fontWeight: 900, color: c,
              fontFamily: "'Fraunces',serif" }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Site table */}
      <div style={{ padding: "18px 22px" }}>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: ".18em",
          textTransform: "uppercase", color: "rgba(255,255,255,.25)", marginBottom: 12 }}>
          Active Deployments
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 110px 180px 1fr 70px",
          padding: "10px 14px", background: "rgba(255,255,255,.03)",
          borderRadius: "8px 8px 0 0", border: "1px solid rgba(255,255,255,.07)",
          borderBottom: "none" }}>
          {["Site", "Region", "Current Stage", "Progress", "Status"].map(h => (
            <span key={h} style={{ fontSize: 9, fontWeight: 700,
              color: "rgba(255,255,255,.25)", textTransform: "uppercase", letterSpacing: ".08em" }}>{h}</span>
          ))}
        </div>
        <div style={{ border: "1px solid rgba(255,255,255,.07)", borderRadius: "0 0 8px 8px", overflow: "hidden" }}>
          {sites.map((s, i) => (
            <div key={s.name} style={{ display: "grid", gridTemplateColumns: "1fr 110px 180px 1fr 70px",
              padding: "13px 14px", alignItems: "center",
              borderBottom: i < sites.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "white" }}>{s.name}</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,.4)" }}>{s.region}</span>
              <span style={{ display: "inline-block", padding: "3px 8px", background: s.sb + "22",
                borderRadius: 4, fontSize: 10, fontWeight: 700, color: s.sc }}>{s.stage}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,.08)", borderRadius: 4 }}>
                  <div style={{ width: `${s.pct}%`, height: "100%", background: s.sc, borderRadius: 4 }} />
                </div>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,.4)", width: 28 }}>{s.pct}%</span>
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, color: s.pct > 60 ? T.tealD : T.amberD }}>
                {s.pct > 60 ? "On Track" : "In Progress"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Screen: Workflow Config ───────────────────────────────
function ScreenWorkflow() {
  const stages = [
    { n: "01", name: "Business Approval",        docs: 2, approvers: 1, done: true },
    { n: "02", name: "Site Preparation",          docs: 3, approvers: 2, done: true },
    { n: "03", name: "Construction Validation",   docs: 4, approvers: 2, active: true },
    { n: "04", name: "Infrastructure Validation", docs: 5, approvers: 3, done: false },
    { n: "05", name: "Document Submission",       docs: 6, approvers: 2, done: false },
    { n: "06", name: "Approval Cycles",           docs: 2, approvers: 4, done: false },
    { n: "07", name: "Deployment Readiness",      docs: 1, approvers: 2, done: false },
    { n: "08", name: "Go Live",                   docs: 0, approvers: 1, done: false },
  ];
  return (
    <div style={{ background: "#FAFAF7", fontFamily: "'Figtree',sans-serif", minHeight: 420 }}>
      <div style={{ background: "white", borderBottom: `1.5px solid ${T.border}`,
        padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 10, fontFamily: "'DM Mono',monospace", letterSpacing: ".12em",
            textTransform: "uppercase", color: T.amberD, marginBottom: 2 }}>Workflow Configuration</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: T.ink }}>Site Alpha — North America Template</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ padding: "8px 16px", background: T.amber, border: `1px solid ${T.amberM}`,
            borderRadius: 8, fontSize: 12, fontWeight: 700, color: T.amberDk, cursor: "pointer" }}>
            + Add Stage
          </div>
          <div style={{ padding: "8px 16px", background: T.ink,
            borderRadius: 8, fontSize: 12, fontWeight: 700, color: "white", cursor: "pointer" }}>
            Save Template
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr" }}>
        {/* Sidebar */}
        <div style={{ background: "#F4F4F6", borderRight: `1.5px solid ${T.border}`, padding: "18px 16px" }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".15em",
            textTransform: "uppercase", color: T.dim, marginBottom: 14 }}>Stage Progress</div>
          {stages.map((s) => (
            <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 10,
              padding: "9px 10px", marginBottom: 3, borderRadius: 8,
              background: s.active ? "white" : s.done ? "rgba(26,122,106,.06)" : "transparent",
              border: s.active ? `1px solid ${T.border}` : s.done ? "1px solid rgba(26,122,106,.15)" : "1px solid transparent",
              boxShadow: s.active ? "0 1px 3px rgba(0,0,0,.05)" : "none" }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                background: s.done ? T.tealD : s.active ? T.amberD : T.border,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, fontWeight: 800, color: s.done || s.active ? "white" : T.dim }}>
                {s.done ? "✓" : s.n}
              </div>
              <span style={{ fontSize: 12, fontWeight: s.active ? 700 : 600,
                color: s.active ? T.ink : s.done ? T.tealD : T.muted, lineHeight: 1.3 }}>{s.name}</span>
            </div>
          ))}
        </div>

        {/* Stage detail */}
        <div style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 10, fontFamily: "'DM Mono',monospace",
                color: T.amberD, letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 4 }}>Stage 03</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: T.ink }}>Construction Validation</div>
            </div>
            <span style={{ padding: "4px 12px", background: T.amber, borderRadius: 100,
              fontSize: 11, fontWeight: 700, color: T.amberDk }}>Active</span>
          </div>

          {/* Config grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div style={{ background: "white", border: `1.5px solid ${T.border}`, borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 10, color: T.dim, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 8 }}>Required Documents</div>
              {["Site Survey Report", "Safety Compliance Cert.", "Structural Assessment", "Utility Readiness Form"].map((d, i) => (
                <div key={d} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 14, height: 14, borderRadius: 3,
                    background: i < 2 ? T.tealD : T.border,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 8, color: "white" }}>{i < 2 ? "✓" : ""}</div>
                  <span style={{ fontSize: 12, color: i < 2 ? T.ink : T.muted }}>{d}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "white", border: `1.5px solid ${T.border}`, borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 10, color: T.dim, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 8 }}>Approval Chain</div>
              {[
                { name: "Site Manager", status: "Approved", c: T.tealD },
                { name: "Regional Lead", status: "Approved", c: T.tealD },
                { name: "Safety Officer", status: "Pending", c: T.amberD },
                { name: "HQ Director", status: "Waiting", c: T.dim },
              ].map((a) => (
                <div key={a.name} style={{ display: "flex", justifyContent: "space-between",
                  alignItems: "center", marginBottom: 7 }}>
                  <span style={{ fontSize: 12, color: T.ink, fontWeight: 600 }}>{a.name}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: a.c }}>{a.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tickets */}
          <div style={{ background: "white", border: `1.5px solid ${T.border}`, borderRadius: 10, padding: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: T.ink, marginBottom: 10 }}>Open Issues</div>
            {[
              { id: "TKT-021", title: "Structural report missing page 4", priority: "High", color: "#C2336A" },
              { id: "TKT-022", title: "Utility form requires countersignature", priority: "Medium", color: T.amberD },
            ].map((t) => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10,
                padding: "8px 0", borderBottom: `1px solid ${T.border}` }}>
                <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.lavD }}>{t.id}</span>
                <span style={{ flex: 1, fontSize: 12, color: T.ink }}>{t.title}</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: t.color }}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Screen: Role & Permissions ────────────────────────────
function ScreenRoles() {
  const roles = ["Administrator", "Contract Manufacturer", "Contributor", "Viewer"];
  const perms = [
    { action: "Configure workflow stages",   access: [true,  false, false, false] },
    { action: "Create site templates",        access: [true,  false, false, false] },
    { action: "Manage user permissions",      access: [true,  false, false, false] },
    { action: "Upload documents",             access: [true,  true,  true,  false] },
    { action: "Submit for approval",          access: [true,  true,  false, false] },
    { action: "Approve / reject stages",      access: [true,  false, true,  false] },
    { action: "View deployment status",       access: [true,  true,  true,  true]  },
    { action: "Raise tickets",                access: [true,  true,  true,  false] },
    { action: "Export reports",               access: [true,  false, false, false] },
  ];
  return (
    <div style={{ background: "#FAFAF7", fontFamily: "'Figtree',sans-serif", minHeight: 420 }}>
      <div style={{ background: "white", borderBottom: `1.5px solid ${T.border}`,
        padding: "14px 24px" }}>
        <div style={{ fontSize: 10, fontFamily: "'DM Mono',monospace", letterSpacing: ".12em",
          textTransform: "uppercase", color: T.amberD, marginBottom: 2 }}>Access Control</div>
        <div style={{ fontSize: 15, fontWeight: 800, color: T.ink }}>Role & Permission Matrix</div>
      </div>
      <div style={{ padding: "20px 24px", overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 540 }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "10px 14px", fontSize: 11,
                fontWeight: 700, color: T.dim, background: "#F0F0F5",
                borderRadius: "8px 0 0 0", borderBottom: `1.5px solid ${T.border}` }}>Permission</th>
              {roles.map((r, i) => (
                <th key={r} style={{ padding: "10px 14px", fontSize: 11, fontWeight: 700,
                  color: [T.amberDk, T.skyD, T.lavD, T.dim][i],
                  background: ["#FFF9E6", "#EDF6FF", "#F3F0FF", "#F5F5F7"][i],
                  textAlign: "center", borderBottom: `1.5px solid ${T.border}`,
                  borderRadius: i === 3 ? "0 8px 0 0" : 0 }}>{r}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {perms.map((p, i) => (
              <tr key={p.action} style={{ background: i % 2 === 0 ? "white" : "#FAFAF7" }}>
                <td style={{ padding: "11px 14px", fontSize: 13, color: T.ink,
                  fontWeight: 600, borderBottom: `1px solid #F0F0F5` }}>{p.action}</td>
                {p.access.map((a, j) => (
                  <td key={j} style={{ textAlign: "center", padding: "11px 14px",
                    borderBottom: `1px solid #F0F0F5` }}>
                    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
                      width: 20, height: 20, borderRadius: "50%",
                      background: a ? [T.amber, T.sky, T.lav, T.border][j] : "transparent",
                      fontSize: 11, fontWeight: 800,
                      color: a ? [T.amberDk, T.skyD, T.lavD, T.dim][j] : T.border }}>
                      {a ? "✓" : "–"}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Screen frame wrapper ──────────────────────────────────
function ScreenFrame({ num, name, url, children, caption, annText }) {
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
        <div style={{ background: "#F2F2F5", borderBottom: `1.5px solid ${T.border}`,
          padding: "11px 16px", display: "flex", alignItems: "center", gap: 8 }}>
          {["#ff5f57","#ffbd2e","#28c940"].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
          ))}
          <div style={{ flex: 1, background: T.white, borderRadius: 6, padding: "4px 12px",
            maxWidth: 300, margin: "0 auto", fontFamily: "'DM Mono',monospace",
            fontSize: 9, color: T.dim, textAlign: "center" }}>{url}</div>
        </div>
        <div style={{ background: T.bg, borderBottom: `1.5px solid ${T.border}`, padding: "9px 18px",
          display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".12em",
            textTransform: "uppercase", color: T.amberD, fontWeight: 700 }}>{num}</span>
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
        <div style={{ padding: "14px 20px", fontSize: 13, color: T.muted,
          lineHeight: 1.6, borderTop: `1.5px solid ${T.border}` }}>{caption}</div>
      </div>
      <div style={{ display: "flex", gap: 12, padding: "14px 18px",
        background: T.amber, borderRadius: 12, marginTop: 10 }}>
        <span style={{ fontSize: 16, flexShrink: 0, marginTop: 2 }}>💡</span>
        <span style={{ fontSize: 13, fontWeight: 500, color: T.ink, lineHeight: 1.6 }}>{annText}</span>
      </div>
    </Reveal>
  );
}

// ── Main ──────────────────────────────────────────────────
export default function FactoryCaseStudy() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () =>
      setScrollPct(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const wrap = { padding: "80px 24px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,900;1,9..144,700;1,9..144,900&family=Figtree:wght@400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{font-family:'Figtree',sans-serif;background:${T.bg};color:${T.ink};overflow-x:hidden;}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes fadeDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
        @keyframes blob{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(24px,-20px) scale(1.05)}}
        @keyframes spin{to{transform:rotate(360deg)}}
      `}</style>

      {/* Reading bar */}
      <div style={{ position: "fixed", top: 0, left: 0, height: 3, background: T.amberD,
        zIndex: 9999, width: `${scrollPct}%`, transition: "width .1s" }} />

      {/* Blobs */}
      {[
        { bg: T.amber,  top: -180, left: -180, size: 520, dur: 18 },
        { bg: T.teal,   bottom: -80, right: -80, size: 380, dur: 22 },
        { bg: T.rose,   top: "40%", left: "35%", size: 260, dur: 15 },
      ].map((b, i) => (
        <div key={i} style={{ position: "fixed", borderRadius: "50%", filter: "blur(80px)",
          pointerEvents: "none", zIndex: 0, opacity: .28,
          width: b.size, height: b.size, background: b.bg,
          top: b.top, left: b.left, bottom: b.bottom, right: b.right,
          animation: `blob ${b.dur}s ease-in-out infinite ${i * 4}s` }} />
      ))}

      {/* Nav */}
      <nav style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)",
        zIndex: 1000, display: "flex", alignItems: "center", gap: 16,
        background: "rgba(255,255,255,.92)", backdropFilter: "blur(20px)",
        border: `1.5px solid ${T.border}`, borderRadius: 100,
        padding: "10px 10px 10px 22px",
        boxShadow: "0 4px 20px rgba(0,0,0,.06)", whiteSpace: "nowrap",
        animation: "fadeDown .6s ease both" }}>
        <a href="/" style={{ fontFamily: "'Fraunces',serif", fontSize: 16, fontWeight: 900,
          fontStyle: "italic", color: T.ink, textDecoration: "none" }}>Shilpa.</a>
        <a href="/" style={{ padding: "8px 18px", background: T.ink, borderRadius: 100,
          fontSize: 12, fontWeight: 700, color: "white", textDecoration: "none" }}>← All Work</a>
      </nav>

      {/* ══ HERO — split layout (different from other case studies) ══ */}
      <div style={{ ...wrap, paddingTop: 130, paddingBottom: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>

          {/* Left */}
          <div>
            <Reveal>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                background: T.amber, borderRadius: 100,
                padding: "6px 16px 6px 10px", marginBottom: 24,
                fontSize: 11, fontWeight: 800, color: T.amberDk,
                letterSpacing: ".06em", textTransform: "uppercase" }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%",
                  background: T.amberD, animation: "blink 2s ease-in-out infinite" }} />
                Manufacturing · 0→1 Platform · Enterprise UX
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 style={{ fontFamily: "'Fraunces',serif",
                fontSize: "clamp(42px,6vw,80px)", fontWeight: 900,
                letterSpacing: "-.04em", lineHeight: .92, color: T.ink, marginBottom: 24 }}>
                From<br/><em style={{ fontStyle: "italic", color: T.amberD }}>Chaos</em><br/>to Control
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p style={{ fontSize: "clamp(15px,1.8vw,17px)", color: T.muted,
                lineHeight: 1.8, marginBottom: 32, maxWidth: 440 }}>
                A deployment readiness platform built from scratch for a global manufacturing enterprise — replacing emails, spreadsheets, and tribal knowledge with a configurable, governed workflow system.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["0→1 Product", "7 months end-to-end", "HFI-CUA Certified Designer", "70% adoption at launch"].map(c => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right — visual meta cards */}
          <Reveal delay={0.25}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { icon: "🎯", label: "My Role", value: "Lead Product Designer\nResearch → Delivery" },
                { icon: "⏱", label: "Duration", value: "2 months design\n5 months implementation" },
                { icon: "👥", label: "Users", value: "Admins · CMs\nContributors" },
                { icon: "🏭", label: "Domain", value: "Manufacturing\nDeployment Operations" },
                { icon: "📋", label: "Start Point", value: "Only a BRD\nNo existing product" },
                { icon: "🚀", label: "Outcome", value: "MVP launched\n70% adoption" },
              ].map((m) => (
                <div key={m.label} style={{ background: T.white, border: `1.5px solid ${T.border}`,
                  borderRadius: 14, padding: "16px 18px" }}>
                  <div style={{ fontSize: 18, marginBottom: 6 }}>{m.icon}</div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9,
                    letterSpacing: ".14em", textTransform: "uppercase", color: T.dim, marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: T.ink,
                    lineHeight: 1.45, whiteSpace: "pre-line" }}>{m.value}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* ══ CONTEXT BANNER ══ */}
      <div style={{ padding: "48px 24px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <Reveal>
          <div style={{ background: T.ink, borderRadius: 24, padding: "40px 48px",
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
            {[
              { n: "5+", label: "Stakeholder workshops before any wireframe", c: T.amberD },
              { n: "9", label: "Deployment lifecycle stages mapped from scratch", c: T.tealD },
              { n: "0", label: "Existing digital product — built from a BRD only", c: "#C47F8A" },
            ].map((s) => (
              <div key={s.label} style={{ borderLeft: `2px solid ${s.c}33`, paddingLeft: 20 }}>
                <div style={{ fontFamily: "'Fraunces',serif", fontSize: 52,
                  fontWeight: 900, color: s.c, lineHeight: 1, marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)", lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ══ 01 PROBLEM ══ */}
      <div style={{ ...wrap, paddingTop: 40 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 64 }}>
          <div>
            <Reveal><Label>01 — Problem Statement</Label></Reveal>
            <Reveal delay={0.05}>
              <H2>A deployment lifecycle running on<br/><em style={{ fontStyle: "italic", color: T.amberD }}>goodwill</em></H2>
            </Reveal>
          </div>
          <Reveal>
            <BodyP>A global manufacturing enterprise was managing complex factory deployment lifecycles entirely through email threads, shared spreadsheets, messaging tools, and institutional knowledge held by specific individuals.</BodyP>
            <BodyP><strong>If a key person was unavailable, deployments stalled.</strong> There was no governance, no visibility, and no consistency — every site followed a slightly different process.</BodyP>
            <BodyP>I was handed a BRD and asked to design a platform from scratch. No existing product. No design precedent. Just a highly complex operational domain to unpack.</BodyP>
          </Reveal>
        </div>

        {/* Problem cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 40 }}>
          {[
            { icon: "📂", title: "Information Fragmentation", desc: "Critical documents scattered across emails, drives, spreadsheets, and messaging tools with no single source of truth." },
            { icon: "🔓", title: "Security Risks", desc: "Sensitive deployment documents shared over unsecured channels because users needed quick access while working remotely." },
            { icon: "👤", title: "Human Dependency", desc: "Deployment success relied on specific individuals. A single absence could block an entire site's progress for days." },
            { icon: "👁", title: "No Visibility", desc: "No one — not the operations team, not leadership — had a real-time view of where any deployment actually stood." },
            { icon: "🔄", title: "Manual Coordination", desc: "Every approval required chasing people over email. Every status update required a call. No automation, no audit trail." },
            { icon: "⚖️", title: "No Governance", desc: "Different sites followed different processes. There was no standard, no compliance framework, no way to enforce consistency." },
          ].map((p, i) => (
            <Reveal key={p.title} delay={i * 0.04}>
              <Card accent={T.amberD} style={{ height: "100%" }}>
                <div style={{ fontSize: 22, marginBottom: 10 }}>{p.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: T.ink, marginBottom: 6 }}>{p.title}</div>
                <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.65 }}>{p.desc}</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ══ 02 RESEARCH ══ */}
      <div style={{ background: T.white, padding: "80px 0", marginTop: 80 }}>
        <div style={wrap}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 64 }}>
            <div>
              <Reveal><Label>02 — Research & Discovery</Label></Reveal>
              <Reveal delay={0.05}>
                <H2>5 workshops before a single<br/><em style={{ fontStyle: "italic", color: T.amberD }}>wireframe</em></H2>
              </Reveal>
            </div>
            <Reveal>
              <BodyP>The domain was unfamiliar. The deployment lifecycle was undocumented. Parts of it were confidential. I couldn't visit the factory floor.</BodyP>
              <BodyP>So I did something that paid off enormously: I spent the first weeks entirely in discovery mode — embedded at the client office, running workshops, shadowing operations, and building an understanding from the inside out before touching Figma.</BodyP>
              <BodyP><strong>The biggest early insight:</strong> what stakeholders described as a single "deployment process" was actually 3–4 distinct processes depending on site type, region, and contract structure. Any fixed solution would have failed immediately.</BodyP>
            </Reveal>
          </div>

          {/* Methods grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 48 }}>
            {/* Methods */}
            <div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".18em",
                textTransform: "uppercase", color: T.amberD, marginBottom: 16 }}>Research Methods</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["🎤", "Stakeholder workshops", "5+ sessions before solution design"],
                  ["👥", "User interviews", "Across all 3 user types"],
                  ["📄", "Documentation review", "BRD, existing process docs, SOPs"],
                  ["📊", "Analytics review", "Existing usage patterns from manual tools"],
                  ["🗺️", "Process walkthroughs", "Stage-by-stage deployment mapping"],
                ].map(([icon, method, detail]) => (
                  <div key={method} style={{ display: "flex", gap: 12, padding: "12px 16px",
                    background: T.bg, borderRadius: 10, alignItems: "center",
                    border: `1px solid ${T.border}` }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: T.ink }}>{method}</div>
                      <div style={{ fontSize: 11, color: T.muted }}>{detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Artifacts */}
            <div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".18em",
                textTransform: "uppercase", color: T.amberD, marginBottom: 16 }}>Artifacts Produced</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["🗺️", "Current State Journey Maps", "Mapped all 3 user journeys across the full deployment lifecycle"],
                  ["🏊", "Swimlane Diagrams", "Cross-functional process flows showing handoffs and bottlenecks"],
                  ["🧩", "Service Blueprint", "Front-stage / back-stage view of the entire deployment operation"],
                  ["📐", "User Flows", "Task-level flows for all 3 user types across key scenarios"],
                  ["🏗️", "Information Architecture", "Full IA for the configurable workflow framework"],
                ].map(([icon, artifact, detail]) => (
                  <div key={artifact} style={{ display: "flex", gap: 12, padding: "12px 16px",
                    background: T.amber + "44", borderRadius: 10, alignItems: "center",
                    border: `1px solid ${T.amberM}55` }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: T.ink }}>{artifact}</div>
                      <div style={{ fontSize: 11, color: T.muted }}>{detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Key insights */}
          <div style={{ marginTop: 40 }}>
            <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".18em",
              textTransform: "uppercase", color: T.amberD, marginBottom: 16 }}>Key Insights</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                ["📎", "Documents were scattered across 4+ different tools with no version control or access governance."],
                ["⛓", "Multiple approvals were required before deployment readiness — but no one knew who had approved what."],
                ["🧍", "Deployment depended on specific people. Individual absence = deployment stoppage."],
                ["🔍", "No centralised visibility — even leadership couldn't see deployment status without making phone calls."],
                ["🔐", "Sensitive documents were shared over messaging apps because that's what was fastest for remote teams."],
              ].map(([icon, insight], i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <div style={{ display: "flex", gap: 14, padding: "16px 20px",
                    background: T.white, border: `1.5px solid ${T.border}`,
                    borderLeft: `4px solid ${T.amberD}`, borderRadius: "0 12px 12px 0" }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
                    <span style={{ fontSize: 13, color: T.ink, lineHeight: 1.65, fontWeight: 500 }}>{insight}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ 03 PERSONAS ══ */}
      <div style={wrap}>
        <Reveal><Label>03 — User Personas</Label></Reveal>
        <Reveal delay={0.05}><H2 style={{ marginBottom: 32 }}>Three users.<br/><em style={{ fontStyle: "italic", color: T.amberD }}>Three realities.</em></H2></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {[
            {
              role: "Administrator",
              icon: "👑",
              color: T.amberD, bg: T.amber,
              tagline: "The Orchestrator",
              goals: ["Configure workflows for different site types", "Manage user access and permissions", "Ensure compliance and governance across all sites"],
              pains: ["No tools to standardise the process", "Constantly firefighting approvals and escalations", "No audit trail for accountability"],
              quote: "I spend half my day chasing approvals that should happen automatically."
            },
            {
              role: "Contract Manufacturer",
              icon: "🏭",
              color: T.tealD, bg: T.teal,
              tagline: "The Executor",
              goals: ["Know exactly what's needed at each stage", "Upload documents in the right place", "See deployment progress clearly"],
              pains: ["Unclear document requirements per stage", "No single view of what's blocking progress", "Using personal email for sensitive files"],
              quote: "I don't always know what 'ready' means — it changes every time."
            },
            {
              role: "Contributor",
              icon: "🤝",
              color: T.lavD, bg: T.lav,
              tagline: "The Specialist",
              goals: ["Review and approve their specific stage", "Raise issues without disrupting the whole flow", "Collaborate without being overwhelmed"],
              pains: ["No notification when something needs their attention", "Reviewing documents over email with no context", "Hard to track what they've already reviewed"],
              quote: "By the time I'm looped in, we've already lost two days."
            },
          ].map((p) => (
            <Reveal key={p.role}>
              <div style={{ background: T.white, border: `1.5px solid ${T.border}`,
                borderRadius: 20, overflow: "hidden", height: "100%" }}>
                <div style={{ background: p.bg, padding: "24px 24px 20px", borderBottom: `1.5px solid ${T.border}` }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{p.icon}</div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: ".18em",
                    textTransform: "uppercase", color: p.color, marginBottom: 4 }}>{p.tagline}</div>
                  <div style={{ fontFamily: "'Fraunces',serif", fontSize: 20,
                    fontWeight: 900, color: T.ink }}>{p.role}</div>
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: T.ink, marginBottom: 8 }}>Goals</div>
                  {p.goals.map(g => (
                    <div key={g} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
                      <span style={{ color: p.color, fontSize: 12, marginTop: 1 }}>✓</span>
                      <span style={{ fontSize: 12, color: T.muted, lineHeight: 1.5 }}>{g}</span>
                    </div>
                  ))}
                  <div style={{ fontSize: 11, fontWeight: 800, color: T.ink, marginTop: 14, marginBottom: 8 }}>Pain Points</div>
                  {p.pains.map(pp => (
                    <div key={pp} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
                      <span style={{ color: "#C2336A", fontSize: 12, marginTop: 1 }}>✗</span>
                      <span style={{ fontSize: 12, color: T.muted, lineHeight: 1.5 }}>{pp}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 16, padding: "12px 14px", background: T.bg,
                    borderRadius: 10, borderLeft: `3px solid ${p.color}` }}>
                    <div style={{ fontSize: 11, fontStyle: "italic", color: T.muted, lineHeight: 1.6 }}>"{p.quote}"</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ══ 04 DESIGN CHALLENGE ══ */}
      <div style={{ background: T.ink, margin: "80px 0 0", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".22em",
              textTransform: "uppercase", color: T.amberD, marginBottom: 14 }}>
              <span style={{ width: 20, height: 2, background: T.amberD, display: "inline-block", marginRight: 10, verticalAlign: "middle" }} />
              04 — The Core Design Challenge
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(32px,5vw,60px)",
              fontWeight: 900, color: "white", lineHeight: 1, marginBottom: 32, letterSpacing: "-.03em" }}>
              Flexibility<br/><em style={{ color: T.amberD }}>vs</em><br/>Control
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {[
              { title: "The tension", desc: "Different deployment scenarios needed different stages, approval chains, and document requirements. But the business needed governance, security, and standardisation — across all of them.", c: T.amberD },
              { title: "The wrong answer", desc: "A fixed workflow would have broken immediately. A fully flexible system would have created the same chaos that existed before, just inside a new tool. Neither extreme was right.", c: "#C2336A" },
              { title: "The insight", desc: "The solution wasn't a fixed process or total flexibility — it was a configurable framework. Admins define the structure. The system enforces it. Users operate within it. Governance by design.", c: T.tealD },
            ].map((item) => (
              <Reveal key={item.title}>
                <div style={{ padding: "24px", background: "rgba(255,255,255,.06)",
                  border: `1px solid rgba(255,255,255,.1)`, borderRadius: 16,
                  borderTop: `3px solid ${item.c}` }}>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".12em",
                    textTransform: "uppercase", color: item.c, marginBottom: 10 }}>{item.title}</div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,.7)", lineHeight: 1.7 }}>{item.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ══ 05 SCREENS ══ */}
      <div style={{ ...wrap, paddingTop: 80 }}>
        <Reveal><Label>05 — The Solution</Label></Reveal>
        <Reveal delay={0.05}>
          <H2 style={{ marginBottom: 10 }}>A configurable deployment<br/><em style={{ fontStyle: "italic", color: T.amberD }}>readiness platform</em></H2>
        </Reveal>
        <Reveal>
          <BodyP style={{ maxWidth: 640, marginBottom: 44 }}>
            Three interconnected modules built around the principle that administrators set the rules, the system enforces them, and everyone else operates with clarity. Each screen designed for a specific user context and decision.
          </BodyP>
        </Reveal>
      </div>

      {/* Screen 1 */}
      <div style={{ padding: "0 24px 56px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <ScreenFrame num="Screen 01" name="Centralised Dashboard — Operations Overview"
          url="deployready.app/dashboard"
          caption={<><strong>Deployment at a glance:</strong> Real-time progress across all active sites, current stage, completion percentage, and on-track status. The KPI strip replaces the daily status-update calls that previously consumed operations time.</>}
          annText={<><strong>Design decision:</strong> A progress bar per site (not just a status label) was a deliberate choice after research showed teams didn't just want to know "what stage" — they wanted to feel how close a site was to go-live.</>}
        >
          <ScreenDashboard />
        </ScreenFrame>
      </div>

      {/* Screen 2 */}
      <div style={{ padding: "0 24px 56px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <ScreenFrame num="Screen 02" name="Workflow Management — Stage Configuration"
          url="deployready.app/sites/alpha/workflow"
          caption={<><strong>Configurable by design:</strong> Admins define stages, required documents, and approval chains per site type. The left panel gives stage-by-stage progress; the main view shows everything needed to complete the current stage — documents, approvers, and open tickets in one place.</>}
          annText={<><strong>The biggest design decision:</strong> Rather than a fixed workflow, I designed a template-based framework. Admins configure once per site type; the system applies it consistently across all deployments of that type. Governance without rigidity.</>}
        >
          <ScreenWorkflow />
        </ScreenFrame>
      </div>

      {/* Screen 3 */}
      <div style={{ padding: "0 24px 56px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <ScreenFrame num="Screen 03" name="Access Control — Role & Permission Matrix"
          url="deployready.app/admin/permissions"
          caption={<><strong>Governance by role:</strong> Admins control exactly what each user type can see and do. The matrix makes permissions scannable at a glance — reducing the admin overhead of one-off permission requests that previously happened over email.</>}
          annText={<><strong>Why this screen matters:</strong> Security was a major discovery finding. Sensitive documents were being shared unsecured because the right people didn't have structured access. Role-based permissions solved the root cause, not the symptom.</>}
        >
          <ScreenRoles />
        </ScreenFrame>
      </div>

      {/* ══ 06 DESIGN DECISIONS ══ */}
      <div style={{ background: T.white, padding: "80px 0" }}>
        <div style={wrap}>
          <Reveal><Label>06 — Design Thinking</Label></Reveal>
          <Reveal delay={0.05}><H2 style={{ marginBottom: 28 }}>Decisions that<br/><em style={{ fontStyle: "italic", color: T.amberD }}>shaped</em> the architecture</H2></Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              ["01", "Configurable workflow framework over a fixed process",
               "Different deployment scenarios required different stages and approval chains. A fixed workflow would have failed within weeks. The configurable framework was the core architectural decision — administrators define the rules, the system enforces them."],
              ["02", "Role-based access as a security solution, not a UX feature",
               "The discovery finding around insecure document sharing was serious. RBAC wasn't just about UX convenience — it was the security solution. Designing it to feel invisible to end users while being powerful for admins required careful information hierarchy."],
              ["03", "Integrated ticketing instead of external tool dependency",
               "Stakeholders wanted integration with existing ticketing tools. I recommended building lightweight native ticketing for MVP — external tool integration creates dependency risk during adoption. Get users comfortable with the platform first, then layer in integrations."],
              ["04", "Stakeholder change management as a design challenge",
               "The biggest adoption risk wasn't the interface — it was that stakeholders were deeply accustomed to people-driven processes. I worked with the PM to design onboarding flows and admin handover documentation as part of the design deliverable, not an afterthought."],
              ["05", "MVP scoping: dashboard + workflow + ticketing + documents only",
               "Analytics and external integrations were explicitly excluded from MVP. The principle: get people comfortable operating inside the platform before adding complexity. An under-used platform with great features is worse than a well-used platform with fewer."],
            ].map(([n, title, desc], i) => (
              <Reveal key={n} delay={i * 0.05}>
                <div style={{ background: T.bg, border: `1.5px solid ${T.border}`,
                  borderRadius: 14, padding: "20px 24px",
                  display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <div style={{ fontFamily: "'Fraunces',serif", fontSize: 32, fontWeight: 900,
                    color: T.amberD, opacity: .3, lineHeight: 1, flexShrink: 0, minWidth: 40 }}>{n}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: T.ink, marginBottom: 6 }}>{title}</div>
                    <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.7 }}>{desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ══ 07 BEFORE / AFTER ══ */}
      <div style={wrap}>
        <Reveal><Label>07 — Before vs After</Label></Reveal>
        <Reveal delay={0.05}><H2 style={{ marginBottom: 36 }}>What actually<br/><em style={{ fontStyle: "italic", color: T.amberD }}>changed</em></H2></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
          {/* Before */}
          <Reveal>
            <div style={{ background: "#fff5f5", border: `1.5px solid #ffd0d0`,
              borderRadius: "16px 0 0 16px", padding: "28px 28px" }}>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".18em",
                textTransform: "uppercase", color: "#C2336A", marginBottom: 20 }}>Before</div>
              {[
                "Deployment status tracked over WhatsApp and email",
                "Documents scattered across 4+ tools with no version control",
                "Approvals chased manually — average 7+ day delays",
                "Sensitive files shared over messaging apps",
                "One person's absence stalls an entire site",
                "No standardisation across sites or regions",
                "Zero audit trail for accountability",
              ].map(item => (
                <div key={item} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                  <span style={{ color: "#C2336A", fontSize: 14, flexShrink: 0 }}>✗</span>
                  <span style={{ fontSize: 13, color: T.muted, lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
          {/* After */}
          <Reveal delay={0.1}>
            <div style={{ background: T.teal, border: `1.5px solid #A3E6D8`,
              borderRadius: "0 16px 16px 0", padding: "28px 28px" }}>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".18em",
                textTransform: "uppercase", color: T.tealD, marginBottom: 20 }}>After</div>
              {[
                "Centralised dashboard with real-time deployment progress",
                "Single document repository with role-based access control",
                "Structured approval workflows with SLA tracking",
                "Secure, governed document access by role",
                "Process-driven — anyone can pick up any stage",
                "Configurable templates enforce site-type standards",
                "Full audit trail: who approved what and when",
              ].map(item => (
                <div key={item} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                  <span style={{ color: T.tealD, fontSize: 14, flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: 13, color: T.ink, lineHeight: 1.5, fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* ══ 08 OUTCOME ══ */}
      <div style={{ background: T.white, padding: "80px 0", marginTop: 80 }}>
        <div style={wrap}>
          <Reveal><Label>08 — Impact & Outcome</Label></Reveal>
          <Reveal delay={0.05}><H2 style={{ marginBottom: 40 }}>What changed<br/><em style={{ fontStyle: "italic", color: T.amberD }}>when it launched</em></H2></Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2, marginBottom: 40 }}>
            {[
              ["70%", T.amberD, "Platform adoption shortly after launch"],
              ["0→1", T.tealD, "Product built entirely from a BRD"],
              ["7mo", "#C47F8A", "Full end-to-end delivery"],
              ["3", T.lavD, "User types served in one unified system"],
            ].map(([v, c, l], i) => (
              <Reveal key={l} delay={i * 0.07}>
                <div style={{ background: T.bg, border: `1.5px solid ${T.border}`,
                  padding: "28px 22px", textAlign: "center",
                  borderRadius: i === 0 ? "16px 0 0 16px" : i === 3 ? "0 16px 16px 0" : 0 }}>
                  <div style={{ fontFamily: "'Fraunces',serif",
                    fontSize: "clamp(30px,3.5vw,46px)", fontWeight: 900,
                    color: c, lineHeight: 1, marginBottom: 8 }}>{v}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: T.dim,
                    textTransform: "uppercase", letterSpacing: ".06em", lineHeight: 1.4 }}>{l}</div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Design principles */}
          <div style={{ marginTop: 40 }}>
            <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: ".18em",
              textTransform: "uppercase", color: T.amberD, marginBottom: 20 }}>Design Principles That Guided This Project</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { icon: "🏗️", title: "Structure before simplicity", desc: "In an unstructured domain, the most valuable design move is creating the structure that makes simplicity possible." },
                { icon: "⚙️", title: "Configure, don't prescribe", desc: "Different contexts need different processes. Design the framework, not the answer." },
                { icon: "🔒", title: "Govern by design", desc: "Security and compliance built into the architecture — not bolted on as a feature at the end." },
                { icon: "🌱", title: "Adoption before capability", desc: "A platform people actually use beats a more powerful platform they don't. MVP = minimum lovable." },
                { icon: "👁️", title: "Visibility is a feature", desc: "Giving people a shared view of truth is itself a product feature — not just a nice-to-have UI element." },
                { icon: "🤝", title: "Change management is UX", desc: "Onboarding flows and admin documentation are part of the design deliverable, not someone else's problem." },
              ].map((p) => (
                <Reveal key={p.title}>
                  <div style={{ background: T.amber + "33", border: `1px solid ${T.amberM}66`,
                    borderRadius: 14, padding: "18px 20px" }}>
                    <div style={{ fontSize: 20, marginBottom: 8 }}>{p.icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: T.ink, marginBottom: 6 }}>{p.title}</div>
                    <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.6 }}>{p.desc}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ 09 REFLECTION ══ */}
      <div style={wrap}>
        <Reveal><Label>09 — Reflection & Learnings</Label></Reveal>
        <Reveal delay={0.05}><H2 style={{ marginBottom: 32 }}>What I'd do<br/><em style={{ fontStyle: "italic", color: T.amberD }}>differently</em></H2></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 48 }}>
          {[
            { icon: "🎯", label: "What worked", items: [
              "Running 5+ workshops before touching Figma — the domain was too complex to shortcut research",
              "Championing the configurable framework early, even when stakeholders wanted a fixed process",
              "Treating RBAC as a security solution, not just a UX pattern",
              "Scoping MVP conservatively and focusing on adoption over features",
            ], color: T.tealD, bg: T.teal },
            { icon: "🔄", label: "What I'd do differently", items: [
              "Push for earlier prototype testing with real CMs — we relied too long on stakeholder feedback alone",
              "Negotiate for even one factory floor visit — the physical context shapes mental models in ways interviews can't replicate",
              "Build a lightweight onboarding experience into the MVP scope from the start",
              "Document the configurable framework architecture earlier for smoother engineering handoff",
            ], color: T.amberD, bg: T.amber },
          ].map((section) => (
            <Reveal key={section.label}>
              <div style={{ background: section.bg + "55", border: `1.5px solid ${section.bg}`,
                borderRadius: 16, padding: "24px 26px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                  <span style={{ fontSize: 20 }}>{section.icon}</span>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10,
                    letterSpacing: ".18em", textTransform: "uppercase", color: section.color }}>{section.label}</div>
                </div>
                {section.items.map(item => (
                  <div key={item} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                    <span style={{ color: section.color, fontSize: 14, flexShrink: 0, marginTop: 1 }}>→</span>
                    <span style={{ fontSize: 13, color: T.muted, lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Closing quote */}
        <Reveal>
          <div style={{ background: T.ink, borderRadius: 24, padding: "48px 52px",
            position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -20, right: 28, fontFamily: "'Fraunces',serif",
              fontSize: 160, color: "white", opacity: .04, lineHeight: 1, fontWeight: 900 }}>"</div>
            <div style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(20px,2.5vw,28px)",
              fontWeight: 700, fontStyle: "italic", lineHeight: 1.45, color: "white", maxWidth: 700 }}>
              The hardest part of designing an enterprise platform from scratch isn't the interface — it's understanding a complex domain well enough to know what the interface should even do.
            </div>
            <div style={{ marginTop: 18, fontSize: 12, fontWeight: 700,
              color: "rgba(255,255,255,.3)", letterSpacing: ".06em" }}>— Shilpa Gupta, HFI-CUA · Product Designer</div>
          </div>
        </Reveal>
      </div>

      {/* ══ NDA ══ */}
      <div style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <Reveal>
          <div style={{ background: T.bg, border: `1.5px solid ${T.border}`, borderRadius: 14,
            padding: "20px 24px", display: "flex", gap: 14, alignItems: "flex-start" }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>🔒</span>
            <div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: ".18em",
                textTransform: "uppercase", color: T.amberD, marginBottom: 6, fontWeight: 700 }}>
                NDA — Confidentiality Notice
              </div>
              <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.7 }}>
                <strong style={{ color: T.ink }}>The design process, research approach, structural decisions, and outcomes described here are real.</strong> Company names, product names, and proprietary operational details have been anonymised throughout. Screen content is from prototype builds and does not represent any production system.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 10 }}>
                {[["✓","Real research & workshops", T.tealD],["✓","Real design decisions", T.tealD],["✓","Real adoption outcome", T.tealD],["◎","Anonymised client details", T.dim]].map(([ic, lb, cc]) => (
                  <div key={lb} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: T.dim }}>
                    <span style={{ color: cc }}>{ic}</span>{lb}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ══ BOTTOM NAV ══ */}
      <div style={{ padding: "40px 24px 80px", maxWidth: 1100, margin: "0 auto",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 24, borderTop: `1.5px solid ${T.border}`,
        position: "relative", zIndex: 2 }}>
        <a href="/" style={{ fontFamily: "'DM Mono',monospace", fontSize: 11,
          letterSpacing: ".12em", textTransform: "uppercase", color: T.muted, textDecoration: "none" }}>
          ← All Projects
        </a>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: ".18em",
            textTransform: "uppercase", color: T.dim, marginBottom: 6 }}>Next Case Study</div>
          <a href="/case-study/dealer-platform"
            style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(18px,2.5vw,26px)",
              fontWeight: 900, color: T.ink, textDecoration: "none" }}>
            Dealer Commerce <em style={{ fontStyle: "italic", color: T.amberD }}>Platform</em> →
          </a>
        </div>
      </div>
    </>
  );
}