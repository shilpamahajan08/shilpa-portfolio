import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import RequestModal from "./RequestModal";

const T = {
  bg: "#FAFAF7", white: "#FFFFFF", ink: "#0F0F14",
  muted: "#6B6B80", dim: "#A5A5B8", border: "#E8E8F0",
  amber: "#FFF3C4", amberM: "#FFE066", amberD: "#C47F0A", amberDk: "#8B5500",
  teal: "#D0F4EE", tealD: "#1A7A6A",
  rose: "#FFE4E4", roseD: "#C2336A",
  lav: "#E4DCFF", lavD: "#7C5CBF",
  mint: "#C8F0D8", mintD: "#2E9E5B",
};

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
      opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)",
      transition: `opacity .55s ${delay}s ease, transform .55s ${delay}s cubic-bezier(.34,1.56,.64,1)`
    }}>
      {children}
    </div>
  );
}


// ── Teaser screen (blurred, gated) ───────────────────────
function TeaserScreen({ onRequest }) {
  return (
    <div style={{ position:"relative", borderRadius:16, overflow:"hidden",
      border:`1.5px solid ${T.border}`,
      boxShadow:"0 8px 32px rgba(0,0,0,.06)" }}>
      {/* Browser chrome */}
      <div style={{ background:"#F2F2F5", borderBottom:`1px solid ${T.border}`,
        padding:"9px 14px", display:"flex", alignItems:"center", gap:7 }}>
        {["#ff5f57","#ffbd2e","#28c940"].map(c => (
          <div key={c} style={{ width:9, height:9, borderRadius:"50%", background:c }} />
        ))}
        <div style={{ flex:1, background:T.white, borderRadius:5, padding:"3px 10px",
          maxWidth:240, margin:"0 auto", fontFamily:"'DM Mono',monospace",
          fontSize:9, color:T.dim, textAlign:"center" }}>deployready.app/dashboard</div>
      </div>

      {/* Blurred screen content */}
      <div style={{ filter:"blur(6px)", pointerEvents:"none", userSelect:"none",
        background:"#0F1117", padding:"20px 24px" }}>
        {/* Fake KPI strip */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr",
          gap:0, marginBottom:16 }}>
          {[["Active Sites","12","#C47F0A"],["Awaiting Approval","5","#C2336A"],
            ["Go-Live This Month","3","#1A7A6A"],["Avg. Completion","58%","#1A72B8"]
          ].map(([l,v,c]) => (
            <div key={l} style={{ padding:"12px 16px", borderRight:"1px solid rgba(255,255,255,.05)" }}>
              <div style={{ fontSize:9, color:"rgba(255,255,255,.3)", marginBottom:3,
                textTransform:"uppercase", letterSpacing:".08em" }}>{l}</div>
              <div style={{ fontSize:20, fontWeight:900, color:c,
                fontFamily:"'Fraunces',serif" }}>{v}</div>
            </div>
          ))}
        </div>
        {/* Fake rows */}
        {["Site Alpha · North America","Site Beta · Europe","Site Gamma · Asia Pacific"].map((s,i) => (
          <div key={s} style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr",
            padding:"10px 0", borderBottom:"1px solid rgba(255,255,255,.04)",
            alignItems:"center", gap:12 }}>
            <span style={{ fontSize:12, fontWeight:700, color:"white" }}>{s.split("·")[0]}</span>
            <span style={{ fontSize:10, color:["#C47F0A","#1A72B8","#1A7A6A"][i],
              fontWeight:700 }}>{["Construction Valid.","Document Submission","Approval Cycles"][i]}</span>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ flex:1, height:3, background:"rgba(255,255,255,.08)", borderRadius:3 }}>
                <div style={{ width:[`62%`,`44%`,`78%`][i], height:"100%",
                  background:["#C47F0A","#1A72B8","#1A7A6A"][i], borderRadius:3 }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Gate overlay */}
      <div style={{ position:"absolute", inset:0, top:42,
        background:"linear-gradient(to bottom, rgba(15,15,20,.4) 0%, rgba(15,15,20,.85) 60%, rgba(15,15,20,.97) 100%)",
        display:"flex", flexDirection:"column", alignItems:"center",
        justifyContent:"flex-end", padding:"32px 24px" }}>
        <div style={{ textAlign:"center", maxWidth:340 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:6,
            background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.15)",
            borderRadius:100, padding:"5px 14px", marginBottom:14,
            fontSize:11, fontWeight:700, color:"rgba(255,255,255,.6)",
            letterSpacing:".06em", textTransform:"uppercase" }}>
            🔒 NDA Protected
          </div>
          <div style={{ fontFamily:"'Fraunces',serif", fontSize:20, fontWeight:900,
            color:"white", lineHeight:1.2, marginBottom:10 }}>
            Full screens available on request
          </div>
          <p style={{ fontSize:12, color:"rgba(255,255,255,.5)", lineHeight:1.6, marginBottom:20 }}>
            High-fidelity designs, complete workflow screens, and full process documentation shared privately during interviews or portfolio discussions.
          </p>
          <button onClick={onRequest}
            style={{ padding:"12px 28px", background:T.amber,
              border:"none", borderRadius:100, fontSize:13, fontWeight:800,
              color:T.amberDk, cursor:"pointer", letterSpacing:".02em" }}>
            Request Full Case Study →
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────
export default function FactoryCaseStudyShort() {
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const fn = () =>
      setScrollPct(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const S = { padding:"64px 24px", maxWidth:960, margin:"0 auto", position:"relative", zIndex:2 };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,900;1,9..144,900&family=Figtree:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'Figtree',sans-serif;background:${T.bg};color:${T.ink};overflow-x:hidden}
        @media(max-width:768px){
          .cs-two-col{grid-template-columns:1fr !important}
          .cs-meta{grid-template-columns:1fr 1fr !important}
          .cs-four-col{grid-template-columns:1fr 1fr !important}
          .cs-feat-grid{grid-template-columns:1fr 1fr !important}
          .cs-screen{min-width:100% !important}
        }
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes fadeDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
        @keyframes blob{0%,100%{transform:translate(0,0)}50%{transform:translate(20px,-18px)}}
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
      <div style={{ position:"fixed", top:0, left:0, height:3, background:T.amberD,
        zIndex:9999, width:`${scrollPct}%`, transition:"width .1s" }} />

      {/* Blobs */}
      {[
        { bg:T.amber, top:-160, left:-160, size:480, dur:18 },
        { bg:T.teal,  bottom:-80, right:-80, size:360, dur:22 },
      ].map((b,i) => (
        <div key={i} style={{ position:"fixed", borderRadius:"50%", filter:"blur(80px)",
          pointerEvents:"none", zIndex:0, opacity:.22,
          width:b.size, height:b.size, background:b.bg,
          top:b.top, left:b.left, bottom:b.bottom, right:b.right,
          animation:`blob ${b.dur}s ease-in-out infinite ${i*4}s` }} />
      ))}

      {/* Nav */}
      <nav style={{ position:"fixed", top:16, left:"50%", transform:"translateX(-50%)",
        zIndex:1000, display:"flex", alignItems:"center", gap:14,
        background:"rgba(255,255,255,.92)", backdropFilter:"blur(20px)",
        border:`1.5px solid ${T.border}`, borderRadius:100,
        padding:"10px 10px 10px 20px",
        boxShadow:"0 4px 20px rgba(0,0,0,.06)", whiteSpace:"nowrap",
        animation:"fadeDown .6s ease both" }}>
        <a href="/" style={{ fontFamily:"'Fraunces',serif", fontSize:15, fontWeight:900,
          fontStyle:"italic", color:T.ink, textDecoration:"none" }}>Shilpa.</a>
        <a href="/" style={{ padding:"7px 16px", background:T.ink, borderRadius:100,
          fontSize:12, fontWeight:700, color:"white", textDecoration:"none" }}>← All Work</a>
      </nav>

      {/* ══ HERO ══ */}
      <div style={{ ...S, paddingTop:120, paddingBottom:48 }}>
        <Reveal>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8,
            background:T.amber, borderRadius:100, padding:"6px 16px 6px 10px",
            marginBottom:20, fontSize:11, fontWeight:800, color:T.amberDk,
            letterSpacing:".06em", textTransform:"uppercase" }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:T.amberD,
              animation:"blink 2s ease-in-out infinite" }} />
            Manufacturing · 0→1 Platform · Enterprise UX
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 style={{ fontFamily:"'Fraunces',serif",
            fontSize:"clamp(44px,7vw,88px)", fontWeight:900,
            letterSpacing:"-.04em", lineHeight:.92, color:T.ink, marginBottom:20 }}>
            From <em style={{ fontStyle:"italic", color:T.amberD }}>Chaos</em><br/>to Control
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p style={{ fontSize:"clamp(15px,1.8vw,17px)", color:T.muted,
            maxWidth:520, lineHeight:1.8, marginBottom:32 }}>
            A deployment readiness platform built from scratch for a global manufacturing enterprise — replacing emails, spreadsheets, and tribal knowledge with a configurable, governed workflow system.
          </p>
        </Reveal>

        {/* Meta strip */}
        <Reveal delay={0.16}>
          <div className="cs-four-stat" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:2, marginBottom:32 }}>
            {[
              ["Role",        "UX Design Lead · HFI-CUA"],
              ["Duration",    "2 months design\n5 months implementation"],
              ["Users",       "Admins · CMs · Contributors"],
              ["Start Point", "BRD only · 0 existing product"],
            ].map(([k,v],i) => (
              <div key={k} style={{ background:T.white, border:`1.5px solid ${T.border}`,
                padding:"16px 20px",
                borderRadius: i===0?"14px 0 0 14px" : i===3?"0 14px 14px 0" : 0 }}>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:9, letterSpacing:".16em",
                  textTransform:"uppercase", color:T.dim, marginBottom:5 }}>{k}</div>
                <div style={{ fontSize:13, fontWeight:700, color:T.ink,
                  lineHeight:1.4, whiteSpace:"pre-line" }}>{v}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* NDA notice — prominent, right under meta */}
        <Reveal delay={0.2}>
          <div style={{ background:T.amber, border:`1px solid ${T.amberM}`,
            borderRadius:12, padding:"14px 20px",
            display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontSize:18, flexShrink:0 }}>🔒</span>
            <div>
              <div style={{ fontSize:12, fontWeight:800, color:T.amberDk, marginBottom:2 }}>
                NDA — Summary only
              </div>
              <div style={{ fontSize:12, color:T.amberDk, lineHeight:1.6, opacity:.8 }}>
                This page shows a hypothetical summary of the project context, challenge, and outcome. The full case study — research artifacts, design decisions, and screens — is available on request.
              </div>
            </div>
            <button onClick={() => setModalOpen(true)}
              style={{ flexShrink:0, padding:"10px 20px", background:T.amberDk,
                border:"none", borderRadius:100, fontSize:12, fontWeight:800,
                color:"white", cursor:"pointer", whiteSpace:"nowrap", marginLeft:"auto" }}>
              Request access →
            </button>
          </div>
        </Reveal>
      </div>

      {/* ══ HYPOTHETICAL SUMMARY ══ */}
      <div style={{ background:T.white, padding:"64px 0" }}>
        <div style={S}>

          {/* Section label */}
          <Reveal>
            <div style={{ display:"flex", alignItems:"center", gap:10,
              fontFamily:"'DM Mono',monospace", fontSize:10,
              letterSpacing:".22em", textTransform:"uppercase",
              color:T.amberD, marginBottom:14 }}>
              <span style={{ width:20, height:2, background:T.amberD, display:"inline-block" }} />
              Hypothetical Summary
            </div>
          </Reveal>

          <div className="cs-two-col" className="cs-two-col" style={{ display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:56, alignItems:"start" }}>
            <div>
              <Reveal delay={0.05}>
                <h2 style={{ fontFamily:"'Fraunces',serif",
                  fontSize:"clamp(26px,3.5vw,42px)", fontWeight:900,
                  letterSpacing:"-.03em", lineHeight:1.05, color:T.ink, marginBottom:16 }}>
                  An enterprise with<br/>no deployment<br/><em style={{ fontStyle:"italic", color:T.amberD }}>system at all</em>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                {/* Outcome pills */}
                <div style={{ display:"flex", flexDirection:"column", gap:10, marginTop:24 }}>
                  {[
                    { v:"70%", label:"Platform adoption at launch",    c:T.amberD, bg:T.amber },
                    { v:"0→1", label:"Built entirely from a BRD",      c:T.tealD,  bg:T.teal  },
                    { v:"7mo", label:"Research through delivery",       c:T.lavD,   bg:T.lav   },
                    { v:"3",   label:"User types in one unified system",c:T.roseD,  bg:T.rose  },
                  ].map(item => (
                    <div key={item.label} style={{ display:"flex", alignItems:"center", gap:16,
                      padding:"14px 18px", background:item.bg,
                      border:`1px solid ${item.c}22`, borderRadius:12 }}>
                      <div style={{ fontFamily:"'Fraunces',serif", fontSize:28,
                        fontWeight:900, color:item.c, lineHeight:1, flexShrink:0,
                        minWidth:52 }}>{item.v}</div>
                      <div style={{ fontSize:12, fontWeight:600, color:T.ink,
                        lineHeight:1.4 }}>{item.label}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08}>
              <p style={{ fontSize:15, lineHeight:1.85, color:T.muted, marginBottom:20 }}>
                A global manufacturing enterprise was coordinating complex factory deployment lifecycles entirely through emails, spreadsheets, and phone calls. Critical documents were scattered across tools with no version control. Approvals happened over messaging apps. If a key person was absent, the entire deployment stalled.
              </p>
              <p style={{ fontSize:15, lineHeight:1.85, color:T.muted, marginBottom:24 }}>
                I was brought in to design a platform from scratch — starting only from a business requirements document, with no existing product and an unfamiliar domain. I ran <strong style={{ color:T.ink }}>5+ stakeholder workshops before touching Figma</strong> and mapped the full deployment lifecycle across 9 stages before a single wireframe was drawn.
              </p>

              {/* Challenge callout */}
              <div style={{ background:T.bg, border:`1.5px solid ${T.border}`,
                borderLeft:`4px solid ${T.amberD}`, borderRadius:"0 12px 12px 0",
                padding:"18px 20px", marginBottom:20 }}>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:9,
                  letterSpacing:".18em", textTransform:"uppercase",
                  color:T.amberD, marginBottom:8 }}>Core design challenge</div>
                <div style={{ fontSize:14, fontWeight:700, color:T.ink,
                  marginBottom:6 }}>Flexibility vs Control</div>
                <div style={{ fontSize:13, color:T.muted, lineHeight:1.7 }}>
                  Different deployment scenarios needed different stages, approval chains, and document sets. But the business needed governance, security, and standardisation. The solution was a <strong style={{ color:T.ink }}>configurable workflow framework</strong> — not a fixed process, not total flexibility. Admins define the structure. The system enforces it.
                </div>
              </div>

              {/* What was built */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                {[
                  ["📊","Centralised Dashboard","Real-time deployment status across all sites"],
                  ["⚙️","Workflow Engine","Configurable stages, docs & approval chains per site type"],
                  ["🔒","Role-Based Access","Secure document access — eliminated insecure sharing"],
                  ["🎫","Native Ticketing","Issue tracking with assignment and resolution flow"],
                ].map(([icon,title,desc]) => (
                  <div key={title} style={{ background:T.white, border:`1px solid ${T.border}`,
                    borderRadius:10, padding:"14px 16px" }}>
                    <div style={{ fontSize:18, marginBottom:6 }}>{icon}</div>
                    <div style={{ fontSize:12, fontWeight:800, color:T.ink,
                      marginBottom:4 }}>{title}</div>
                    <div style={{ fontSize:11, color:T.muted, lineHeight:1.5 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ══ TEASER SCREEN ══ */}
      <div style={{ ...S, paddingTop:48, paddingBottom:48 }}>
        <Reveal>
          <div style={{ display:"flex", alignItems:"center", gap:10,
            fontFamily:"'DM Mono',monospace", fontSize:10,
            letterSpacing:".22em", textTransform:"uppercase",
            color:T.amberD, marginBottom:14 }}>
            <span style={{ width:20, height:2, background:T.amberD, display:"inline-block" }} />
            Preview — Platform Design
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <TeaserScreen onRequest={() => setModalOpen(true)} />
        </Reveal>
      </div>

      {/* ══ CLOSING CTA ══ */}
      <div style={{ padding:"0 24px 72px", maxWidth:960, margin:"0 auto",
        position:"relative", zIndex:2 }}>
        <Reveal>
          <div style={{ background:T.ink, borderRadius:22, padding:"48px 52px",
            display:"flex", alignItems:"center", justifyContent:"space-between",
            gap:32, flexWrap:"wrap" }}>
            <div>
              <div style={{ fontFamily:"'DM Mono',monospace", fontSize:10,
                letterSpacing:".2em", textTransform:"uppercase",
                color:"rgba(255,255,255,.35)", marginBottom:10 }}>
                Want to go deeper?
              </div>
              <h3 style={{ fontFamily:"'Fraunces',serif",
                fontSize:"clamp(22px,3vw,34px)", fontWeight:900,
                color:"white", lineHeight:1.1, marginBottom:10 }}>
                The full case study is<br/><em style={{ fontStyle:"italic", color:T.amberM }}>available on request</em>
              </h3>
              <p style={{ fontSize:14, color:"rgba(255,255,255,.45)", lineHeight:1.7,
                maxWidth:440 }}>
                Research artifacts, service blueprints, journey maps, all design decisions, and high-fidelity screens — shared privately during interviews or portfolio discussions.
              </p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10, flexShrink:0 }}>
              <button onClick={() => setModalOpen(true)}
                style={{ padding:"14px 28px", background:T.amber, borderRadius:100,
                  fontSize:13, fontWeight:800, color:T.amberDk,
                  border:"none", cursor:"pointer", textAlign:"center" }}>
                Request Full Case Study →
              </button>
              <a href="/" style={{ padding:"14px 28px",
                background:"rgba(255,255,255,.08)",
                border:"1.5px solid rgba(255,255,255,.15)", borderRadius:100,
                fontSize:13, fontWeight:700, color:"rgba(255,255,255,.65)",
                textDecoration:"none", textAlign:"center" }}>
                ← Back to All Work
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ══ BOTTOM NAV ══ */}
      <div style={{ padding:"32px 24px 64px", maxWidth:960, margin:"0 auto",
        display:"flex", justifyContent:"space-between", alignItems:"center",
        flexWrap:"wrap", gap:20, borderTop:`1.5px solid ${T.border}`,
        position:"relative", zIndex:2 }}>
        <a href="/" style={{ fontFamily:"'DM Mono',monospace", fontSize:10,
          letterSpacing:".12em", textTransform:"uppercase",
          color:T.muted, textDecoration:"none" }}>← All Projects</a>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:9,
            letterSpacing:".18em", textTransform:"uppercase",
            color:T.dim, marginBottom:5 }}>Next Case Study</div>
          <button onClick={() => navigate("/case-study/dealer-platform")}
            style={{ fontFamily:"'Fraunces',serif",
              fontSize:"clamp(16px,2.2vw,24px)", fontWeight:900,
              color:T.ink, textDecoration:"none", background:"none",
              border:"none", cursor:"pointer", padding:0 }}>
            Dealer Commerce <em style={{ fontStyle:"italic", color:T.amberD }}>Platform</em> →
          </button>
        </div>
      </div>

      <RequestModal open={modalOpen} onClose={() => setModalOpen(false)} project="Factory Deployment Platform" />
    </>
  );
}