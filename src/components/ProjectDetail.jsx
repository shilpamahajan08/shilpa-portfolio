import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import RequestModal from "./RequestModal";

const T = {
  bg: "#FAFAF7", white: "#FFFFFF", ink: "#0F0F14",
  muted: "#6B6B80", dim: "#A5A5B8", border: "#E8E8F0",
  mint: "#C8F0D8", mintD: "#2E9E5B",
  lav: "#E4DCFF", lavD: "#7C5CBF",
  peach: "#FFE4D0", peachD: "#D95F2A",
  sky: "#D4EDFF", skyD: "#1A72B8",
  yellow: "#FFF3C4", yellowD: "#C47F0A",
};

const Label = ({ children, color = T.mintD }) => (
  <div style={{ display:"flex", alignItems:"center", gap:10, fontFamily:"'DM Mono',monospace", fontSize:10,
    letterSpacing:".22em", textTransform:"uppercase", color, marginBottom:14 }}>
    <span style={{ width:20, height:2, background:color, display:"inline-block" }} />
    {children}
  </div>
);

const H2 = ({ children, style }) => (
  <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(30px,4vw,50px)", fontWeight:900,
    letterSpacing:"-.03em", lineHeight:1.05, color:T.ink, marginBottom:18, ...style }}>
    {children}
  </h2>
);

const BodyP = ({ children, style }) => (
  <p style={{ fontSize:15, lineHeight:1.85, color:T.muted, marginBottom:18, ...style }}>
    {children}
  </p>
);

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.08 });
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

function ScreenFrame({ num, name, url, children, caption, annIcon, annText }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{ background:T.white, border:`1.5px solid ${T.border}`, borderRadius:20,
          overflow:"hidden", marginBottom:12,
          boxShadow: hovered ? "0 20px 56px rgba(0,0,0,.1)" : "0 8px 32px rgba(0,0,0,.06)",
          transform: hovered ? "translateY(-5px)" : "none",
          transition:"transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s",
          position:"relative" }}>
        <div style={{ background:"#F2F2F5", borderBottom:`1.5px solid ${T.border}`, padding:"11px 16px",
          display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:10, height:10, borderRadius:"50%", background:"#ff5f57" }} />
          <div style={{ width:10, height:10, borderRadius:"50%", background:"#ffbd2e" }} />
          <div style={{ width:10, height:10, borderRadius:"50%", background:"#28c940" }} />
          <div style={{ flex:1, background:T.white, borderRadius:6, padding:"4px 12px", maxWidth:300,
            margin:"0 auto", fontFamily:"'DM Mono',monospace", fontSize:9, color:T.dim, textAlign:"center" }}>
            {url}
          </div>
        </div>
        <div style={{ background:T.bg, borderBottom:`1.5px solid ${T.border}`, padding:"9px 18px",
          display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"'DM Mono',monospace", fontSize:10, letterSpacing:".12em",
            textTransform:"uppercase", color:T.lavD, fontWeight:700 }}>{num}</span>
          <span style={{ fontSize:11, fontWeight:600, color:T.muted }}>{name}</span>
        </div>
        <div style={{ position:"absolute", left:0, right:0, bottom:0, top:68,
          backdropFilter: hovered ? "blur(0px)" : "blur(5px)",
          WebkitBackdropFilter: hovered ? "blur(0px)" : "blur(5px)",
          background: hovered ? "transparent" : "rgba(250,250,247,.15)",
          zIndex:10, pointerEvents:"none",
          transition:"backdrop-filter .4s, opacity .4s",
          opacity: hovered ? 0 : 1,
          display:"flex", alignItems:"center", justifyContent:"center" }}>
          {!hovered && (
            <span style={{ fontFamily:"'Figtree',sans-serif", fontSize:11, fontWeight:700,
              color:"rgba(0,0,0,.35)", letterSpacing:".08em", textTransform:"uppercase",
              background:"rgba(255,255,255,.8)", padding:"7px 18px", borderRadius:100,
              border:"1px solid rgba(0,0,0,.07)" }}>Hover to preview</span>
          )}
        </div>
        <div style={{ overflowX:"auto" }}>{children}</div>
        <div style={{ padding:"14px 20px", fontSize:13, color:T.muted, lineHeight:1.6,
          borderTop:`1.5px solid ${T.border}` }}>{caption}</div>
      </div>
      <div style={{ display:"flex", gap:12, padding:"14px 18px", background:T.lav,
        borderRadius:12, marginTop:10 }}>
        <span style={{ fontSize:16, flexShrink:0, marginTop:2 }}>{annIcon}</span>
        <span style={{ fontSize:13, fontWeight:500, color:T.ink, lineHeight:1.6 }}>{annText}</span>
      </div>
    </Reveal>
  );
}

function Screen1() {
  return (
    <div style={{ background:"#0F1117", display:"grid", gridTemplateColumns:"240px 1fr", minHeight:420, fontFamily:"'Figtree',sans-serif", minWidth:600 }}>
      <div style={{ background:"#0A0C12", borderRight:"1px solid rgba(255,255,255,.07)", padding:"20px 16px", display:"flex", flexDirection:"column", gap:4 }}>
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:".15em", textTransform:"uppercase", color:"rgba(255,255,255,.25)", marginBottom:12, padding:"0 8px" }}>Markets</div>
        {[
          { flag:"🇩🇪", name:"Central Europe", time:"2 hrs ago", active:true },
          { flag:"🇦🇪", name:"Middle East", time:"1 day ago", active:false },
          { flag:"🇬🇧", name:"UK & Ireland", time:"3 days ago", active:false },
          { flag:"🇫🇷", name:"France", time:"1 week ago", active:false },
          { flag:"🇮🇳", name:"South Asia", time:"2 weeks ago", active:false },
        ].map(m => (
          <div key={m.name} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px",
            background: m.active ? "rgba(46,158,91,.12)" : "transparent",
            border: m.active ? "1px solid rgba(46,158,91,.2)" : "1px solid transparent", borderRadius:8 }}>
            <span style={{ fontSize:14 }}>{m.flag}</span>
            <div>
              <div style={{ fontSize:12, fontWeight: m.active ? 700 : 600, color: m.active ? "white" : "rgba(255,255,255,.55)" }}>{m.name}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,.3)", marginTop:1 }}>{m.time}</div>
            </div>
            {m.active && <div style={{ marginLeft:"auto", width:6, height:6, borderRadius:"50%", background:"#2E9E5B" }} />}
          </div>
        ))}
      </div>
      <div style={{ padding:"24px 28px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:0, marginBottom:28, flexWrap:"wrap" }}>
          {[
            { n:"✓", label:"Product Setup", done:true, color:"#2E9E5B", bg:"rgba(46,158,91,.15)", border:"rgba(46,158,91,.3)" },
            { n:"2", label:"Vehicle Config", active:true, done:false, color:"#1A72B8", bg:"rgba(26,114,184,.15)", border:"rgba(26,114,184,.4)" },
            { n:"3", label:"Pricing", done:false, color:"rgba(255,255,255,.35)", bg:"rgba(255,255,255,.04)", border:"rgba(255,255,255,.08)" },
          ].map((s, i) => (
            <div key={s.label} style={{ display:"flex", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 16px",
                background:s.bg, borderRadius:8, border:`1px solid ${s.border}` }}>
                <div style={{ width:20, height:20, borderRadius:"50%",
                  background: s.done ? "#2E9E5B" : s.active ? "#1A72B8" : "rgba(255,255,255,.1)",
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:800, color:"white" }}>{s.n}</div>
                <span style={{ fontSize:12, fontWeight:700, color:s.color }}>{s.label}</span>
              </div>
              {i < 2 && <div style={{ width:36, height:2, background: i===0 ? "rgba(46,158,91,.4)" : "rgba(255,255,255,.1)" }} />}
            </div>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:10, marginBottom:22 }}>
          {[["Group Code","VG-0016"],["Vehicles Added","3"],["Usage Type","Long Distance"],["Created By","HQ Admin"]].map(([k,v]) => (
            <div key={k} style={{ background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.07)", borderRadius:10, padding:14 }}>
              <div style={{ fontSize:10, color:"rgba(255,255,255,.3)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:6 }}>{k}</div>
              <div style={{ fontSize:15, fontWeight:800, color:"white" }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.07)", borderRadius:12, overflow:"hidden" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr 1fr", padding:"10px 16px",
            background:"rgba(255,255,255,.04)", borderBottom:"1px solid rgba(255,255,255,.06)" }}>
            {["Model","Type","Config","Engine","Industry"].map(h => (
              <span key={h} style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,.3)", textTransform:"uppercase", letterSpacing:".1em" }}>{h}</span>
            ))}
          </div>
          {[
            { m:"HV-3232", t:"L DNA", c:"8×2/4", e:"OM 460", i:"Transport", ic:"rgba(46,158,91,.12)", tc:"#2E9E5B" },
            { m:"HV-2548", t:"S DNA", c:"4×2/2", e:"OM 380", i:"Logistics", ic:"rgba(26,114,184,.12)", tc:"#1A72B8" },
            { m:"HV-1810", t:"M DNA", c:"6×4/3", e:"OM 320", i:"Construction", ic:"rgba(217,95,42,.12)", tc:"#D95F2A" },
          ].map((r, idx) => (
            <div key={r.m} style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr 1fr",
              padding:"13px 16px", borderBottom: idx < 2 ? "1px solid rgba(255,255,255,.04)" : "none", alignItems:"center" }}>
              <span style={{ fontSize:13, fontWeight:700, color:"white" }}>{r.m}</span>
              <span style={{ fontSize:12, color:"rgba(255,255,255,.5)" }}>{r.t}</span>
              <span style={{ fontSize:12, color:"rgba(255,255,255,.5)" }}>{r.c}</span>
              <span style={{ fontSize:12, color:"rgba(255,255,255,.5)" }}>{r.e}</span>
              <span style={{ display:"inline-block", padding:"3px 8px", background:r.ic, borderRadius:4, fontSize:11, fontWeight:600, color:r.tc }}>{r.i}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Screen2() {
  const statuses = [
    { label:"Quotation Created", count:5, active:true, cc:"#2E9E5B", bc:"rgba(46,158,91,.12)" },
    { label:"Partially Active",  count:0, active:false, cc:T.muted, bc:"transparent" },
    { label:"Special Quotation", count:0, active:false, cc:T.muted, bc:"transparent" },
    { label:"Quotation Denied",  count:2, active:false, cc:"#C2336A", bc:"rgba(194,51,106,.08)" },
    { label:"Expired",           count:0, active:false, cc:"#C47F0A", bc:"transparent" },
  ];
  const rows = [
    { status:"Quotation Created", sc:"#2E9E5B", sb:"rgba(46,158,91,.1)", no:"QT-000024", code:"PD-963002", name:"Pro Extend", created:"11 Jul 2024", valid:"11 Oct 2024", val:"12,345" },
    { status:"Quotation Created", sc:"#2E9E5B", sb:"rgba(46,158,91,.1)", no:"QT-000023", code:"PD-963002", name:"Pro Select", created:"11 Jul 2024", valid:"11 Oct 2024", val:"567" },
    { status:"Quotation Created", sc:"#2E9E5B", sb:"rgba(46,158,91,.1)", no:"QT-000020", code:"PD-963004", name:"Essential Plus", created:"11 Jul 2024", valid:"11 Oct 2024", val:"45,000" },
    { status:"Quotation Denied",  sc:"#C2336A", sb:"rgba(194,51,106,.08)", no:"QT-000019", code:"PD-964018", name:"Complete Pack", created:"11 Jul 2024", valid:"11 Oct 2024", val:"—" },
    { status:"Quotation Denied",  sc:"#C2336A", sb:"rgba(194,51,106,.08)", no:"QT-000018", code:"PD-963005", name:"Pro Select", created:"11 Jul 2024", valid:"11 Oct 2024", val:"—" },
  ];
  return (
    <div style={{ background:"#FAFAFA", display:"grid", gridTemplateColumns:"220px 1fr", minHeight:420, fontFamily:"'Figtree',sans-serif", minWidth:600 }}>
      <div style={{ background:"#F4F4F6", borderRight:`1px solid ${T.border}`, padding:"20px 16px" }}>
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:".15em", textTransform:"uppercase", color:T.dim, marginBottom:14, padding:"0 4px" }}>Filter by Status</div>
        {statuses.map(s => (
          <div key={s.label} style={{ padding:"10px 12px", background: s.active ? "white" : s.bc,
            borderRadius:8, border:`1px solid ${s.active ? T.border : "transparent"}`, marginBottom:6 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontSize:12, fontWeight: s.active ? 700 : 600, color: s.active ? T.ink : s.cc }}>{s.label}</span>
              <span style={{ background: s.count>0 ? s.cc : T.border, color: s.count>0 ? "white" : T.muted,
                fontSize:10, fontWeight:800, padding:"2px 7px", borderRadius:10 }}>{s.count}</span>
            </div>
          </div>
        ))}
        <div style={{ marginTop:12, padding:"11px 16px", background:T.mintD, borderRadius:8, textAlign:"center", fontSize:12, fontWeight:800, color:"white" }}>Show Quotations</div>
      </div>
      <div style={{ padding:"20px 24px", overflowX:"auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"36px 130px 110px 100px 130px 100px 100px 70px",
          padding:"10px 14px", background:"#F0F0F5", borderRadius:"8px 8px 0 0",
          border:`1px solid ${T.border}`, borderBottom:"none", minWidth:700 }}>
          {["","Status","Contract No.","Prod. Code","Product Name","Created","Valid Until","Value (€)"].map(h => (
            <span key={h} style={{ fontSize:10, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".08em" }}>{h}</span>
          ))}
        </div>
        <div style={{ border:`1px solid ${T.border}`, borderRadius:"0 0 8px 8px", overflow:"hidden", minWidth:700 }}>
          {rows.map((r, i) => (
            <div key={r.no} style={{ display:"grid", gridTemplateColumns:"36px 130px 110px 100px 130px 100px 100px 70px",
              padding:"12px 14px", borderBottom: i<rows.length-1 ? `1px solid #F0F0F5` : "none", alignItems:"center" }}>
              <div style={{ width:14, height:14, border:`1.5px solid #D0D0E0`, borderRadius:3 }} />
              <span style={{ display:"inline-block", padding:"3px 8px", background:r.sb, borderRadius:4, fontSize:10, fontWeight:700, color:r.sc }}>{r.status}</span>
              <span style={{ fontSize:12, color:T.ink, fontWeight:600 }}>{r.no}</span>
              <span style={{ fontSize:12, color:T.muted }}>{r.code}</span>
              <span style={{ fontSize:12, color:T.ink, fontWeight:600 }}>{r.name}</span>
              <span style={{ fontSize:11, color:T.dim }}>{r.created}</span>
              <span style={{ fontSize:11, color: i<3 ? "#C47F0A" : T.dim, fontWeight: i<3 ? 600 : 400 }}>{r.valid}</span>
              <span style={{ fontSize:12, color:T.ink, fontWeight:700 }}>{r.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Screen3() {
  const filters = [
    { label:"Active", count:0, cc:"rgba(255,255,255,.4)", bc:"transparent", nc:"rgba(255,255,255,.2)" },
    { label:"Suspended", count:1, cc:"#C47F0A", bc:"rgba(196,127,10,.1)", nc:"rgba(196,127,10,.15)" },
    { label:"Rejected", count:1, cc:"#C2336A", bc:"rgba(194,51,106,.08)", nc:"rgba(194,51,106,.12)" },
    { label:"Reactivation Req.", count:0, cc:"rgba(255,255,255,.35)", bc:"transparent", nc:"rgba(255,255,255,.06)" },
    { label:"Terminated Early", count:3, cc:"#D95F2A", bc:"rgba(217,95,42,.08)", nc:"rgba(217,95,42,.12)" },
    { label:"Not Yet Active", count:0, cc:"rgba(255,255,255,.35)", bc:"transparent", nc:"rgba(255,255,255,.06)" },
    { label:"Approval Pending", count:2, cc:"#1A72B8", bc:"rgba(26,114,184,.08)", nc:"rgba(26,114,184,.12)" },
  ];
  const rows = [
    { status:"Suspended", sc:"#C47F0A", sb:"rgba(196,127,10,.12)", no:"CT-N000001", vid:"VH-963002-000001", prod:"Essential", start:"28 Apr 2024", end:"27 Apr 2028", mkt:"🇦🇪 ME" },
    { status:"Term. Early", sc:"#D95F2A", sb:"rgba(217,95,42,.1)", no:"CT-N000002", vid:"VH-963002-000002", prod:"Essential", start:"28 Apr 2024", end:"27 Apr 2028", mkt:"🇦🇪 ME" },
    { status:"Term. Early", sc:"#D95F2A", sb:"rgba(217,95,42,.1)", no:"CT-N000003", vid:"VH-963002-000003", prod:"Essential", start:"28 Apr 2024", end:"27 Apr 2028", mkt:"🇩🇪 CE" },
    { status:"Rejected", sc:"#C2336A", sb:"rgba(194,51,106,.1)", no:"CT-N000005", vid:"VH-963002-000004", prod:"Essential", start:"28 Apr 2024", end:"27 Apr 2028", mkt:"🇩🇪 CE" },
  ];
  return (
    <div style={{ background:"#0F1117", fontFamily:"'Figtree',sans-serif", minHeight:460, minWidth:600 }}>
      <div style={{ background:"#0A0C12", borderBottom:"1px solid rgba(255,255,255,.07)", padding:"13px 24px",
        display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:24 }}>
          <div style={{ fontSize:14, fontWeight:800, color:"white", fontFamily:"'Fraunces',serif", fontStyle:"italic" }}>FleetContract</div>
          <div style={{ display:"flex", gap:4 }}>
            {["Contracts","Pre-Contracts","Products"].map((t,i) => (
              <div key={t} style={{ padding:"6px 14px", background: i===0 ? "rgba(255,255,255,.08)" : "transparent",
                borderRadius:6, fontSize:12, fontWeight:600, color: i===0 ? "white" : "rgba(255,255,255,.4)" }}>{t}</div>
            ))}
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ padding:"6px 14px", background:"rgba(255,255,255,.06)", border:"1px solid rgba(255,255,255,.1)",
            borderRadius:6, fontSize:11, color:"rgba(255,255,255,.4)" }}>🔍 Search...</div>
          <div style={{ width:30, height:30, borderRadius:"50%", background:"rgba(46,158,91,.2)",
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#2E9E5B" }}>SG</div>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"200px 1fr" }}>
        <div style={{ background:"#0A0C12", borderRight:"1px solid rgba(255,255,255,.06)", padding:"18px 14px" }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:".15em", textTransform:"uppercase", color:"rgba(255,255,255,.2)", marginBottom:12 }}>Contract Status</div>
          {filters.map(f => (
            <div key={f.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
              padding:"8px 10px", background:f.bc, borderRadius:6, marginBottom:3,
              border: f.bc !== "transparent" ? `1px solid ${f.nc}` : "1px solid transparent" }}>
              <span style={{ fontSize:12, color:f.cc, fontWeight: f.count>0 ? 700 : 400 }}>{f.label}</span>
              {f.count > 0 && <span style={{ fontSize:10, fontWeight:800, color:f.cc, background:f.nc, padding:"2px 6px", borderRadius:4 }}>{f.count}</span>}
            </div>
          ))}
        </div>
        <div style={{ padding:"18px 22px", overflowX:"auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"120px 140px 160px 120px 100px 100px 80px",
            padding:"10px 14px", background:"rgba(255,255,255,.03)", borderRadius:"8px 8px 0 0",
            border:"1px solid rgba(255,255,255,.07)", borderBottom:"none", minWidth:700 }}>
            {["Status","Contract No.","Vehicle ID","Product","Start","End","Market"].map(h => (
              <span key={h} style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,.25)", textTransform:"uppercase", letterSpacing:".08em" }}>{h}</span>
            ))}
          </div>
          <div style={{ border:"1px solid rgba(255,255,255,.07)", borderRadius:"0 0 8px 8px", overflow:"hidden", minWidth:700 }}>
            {rows.map((r, i) => (
              <div key={r.no} style={{ display:"grid", gridTemplateColumns:"120px 140px 160px 120px 100px 100px 80px",
                padding:"13px 14px", borderBottom: i<rows.length-1 ? "1px solid rgba(255,255,255,.04)" : "none", alignItems:"center" }}>
                <span style={{ display:"inline-block", padding:"3px 8px", background:r.sb, borderRadius:4, fontSize:10, fontWeight:700, color:r.sc }}>{r.status}</span>
                <span style={{ fontSize:12, color:"#4A9EFF", fontWeight:600 }}>{r.no}</span>
                <span style={{ fontSize:10, color:"rgba(255,255,255,.45)", fontFamily:"monospace" }}>{r.vid}</span>
                <span style={{ fontSize:12, color:"rgba(255,255,255,.7)", fontWeight:600 }}>{r.prod}</span>
                <span style={{ fontSize:11, color:"rgba(255,255,255,.35)" }}>{r.start}</span>
                <span style={{ fontSize:11, color:"rgba(255,255,255,.35)" }}>{r.end}</span>
                <span style={{ fontSize:11, color:"rgba(255,255,255,.5)" }}>{r.mkt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AutomotiveCaseStudy() {
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPct(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const S = { padding:"80px 24px", maxWidth:1100, margin:"0 auto", position:"relative", zIndex:2 };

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
          .cs-two-col{grid-template-columns:1fr !important;gap:32px !important}
          .cs-four-col{grid-template-columns:1fr 1fr !important}
          .cs-problem-cards{grid-template-columns:1fr !important}
          .cs-cta-block{flex-direction:column !important;padding:32px 24px !important}
          .cs-cta-btns{flex-direction:column !important;width:100% !important}
          .cs-cta-btns a,.cs-cta-btns button{width:100% !important;box-sizing:border-box !important;text-align:center !important}
          .cs-bottom-nav{flex-direction:column !important;align-items:flex-start !important}
        }
      `}</style>

      <div style={{ position:"fixed", top:0, left:0, height:3, background:T.lavD, zIndex:9999, width:`${scrollPct}%`, transition:"width .1s" }} />

      {[
        { bg:T.lav, top:-150, left:-150, size:500, dur:16 },
        { bg:T.mint, bottom:-100, right:-100, size:400, dur:20 },
        { bg:T.peach, top:"45%", left:"40%", size:300, dur:14 },
      ].map((b, i) => (
        <div key={i} style={{ position:"fixed", borderRadius:"50%", filter:"blur(80px)", pointerEvents:"none", zIndex:0, opacity:.32,
          width:b.size, height:b.size, background:b.bg, top:b.top, left:b.left, bottom:b.bottom, right:b.right,
          animation:`blob ${b.dur}s ease-in-out infinite ${i * 3}s` }} />
      ))}

      <nav style={{ position:"fixed", top:16, left:"50%", transform:"translateX(-50%)", zIndex:1000,
        display:"flex", alignItems:"center", gap:16, background:"rgba(255,255,255,.92)",
        backdropFilter:"blur(20px)", border:`1.5px solid ${T.border}`, borderRadius:100,
        padding:"10px 10px 10px 22px", boxShadow:"0 4px 20px rgba(0,0,0,.06)", whiteSpace:"nowrap",
        animation:"fadeDown .6s ease both" }}>
        <a href="/" style={{ fontFamily:"'Fraunces',serif", fontSize:16, fontWeight:900, fontStyle:"italic", color:T.ink, textDecoration:"none" }}>Shilpa.</a>
        <a href="/" style={{ padding:"8px 18px", background:T.ink, borderRadius:100, fontSize:12, fontWeight:700, color:"white", textDecoration:"none" }}>← All Work</a>
      </nav>

      {/* ── HERO ── */}
      <div style={{ ...S, paddingTop:120, paddingBottom:80 }}>
        <Reveal>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:T.lav, borderRadius:100,
            padding:"6px 16px 6px 10px", marginBottom:24, fontSize:11, fontWeight:800,
            color:T.lavD, letterSpacing:".06em", textTransform:"uppercase" }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:T.lavD, animation:"blink 2s ease-in-out infinite" }} />
            Automotive · Fleet Commerce · Enterprise UX
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(40px,7vw,92px)", fontWeight:900,
            letterSpacing:"-.04em", lineHeight:.95, color:T.ink, marginBottom:22 }}>
            From Spreadsheets<br/>to a <em style={{ fontStyle:"italic", color:T.lavD }}>Platform</em><br/>Built for Scale
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize:"clamp(15px,2vw,19px)", color:T.muted, maxWidth:580, lineHeight:1.72, marginBottom:40 }}>
            A global commercial vehicle manufacturer needed to transform how their dealer network managed fleet products, quotations, and service contracts — across dozens of countries and two very different types of users. <strong style={{ color:T.ink }}>I worked directly on-site with the client team and redesigned it from the ground up.</strong>
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="cs-four-col" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:2 }}>
            {[
              ["My Role","UX Design Lead\nResearch → Delivery"],
              ["Duration","3 months design\n8–9 months delivery"],
              ["Users","Dealers & HQ teams\nacross global markets"],
              ["Platform","Desktop Web\nAdobe XD"],
            ].map(([k,v], i) => (
              <div key={k} style={{ background:T.white, border:`1.5px solid ${T.border}`, padding:"18px 20px",
                borderRadius: i===0 ? "16px 0 0 16px" : i===3 ? "0 16px 16px 0" : 0 }}>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:9, letterSpacing:".18em", textTransform:"uppercase", color:T.dim, marginBottom:6 }}>{k}</div>
                <div style={{ fontSize:13, fontWeight:700, color:T.ink, lineHeight:1.4, whiteSpace:"pre-line" }}>{v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ── QUOTE ── */}
      <div style={{ padding:"0 24px", maxWidth:1100, margin:"0 auto", position:"relative", zIndex:2, marginBottom:64 }}>
        <Reveal>
          <div style={{ background:T.mint, borderRadius:24, padding:"36px 40px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-20, left:24, fontFamily:"'Fraunces',serif", fontSize:140,
              color:T.mintD, opacity:.1, lineHeight:1, fontWeight:900, pointerEvents:"none" }}>"</div>
            <div style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(18px,2.8vw,28px)", fontWeight:700,
              fontStyle:"italic", lineHeight:1.35, color:T.ink, position:"relative", maxWidth:760 }}>
              A whiteboard every morning. A factory floor visit that changed everything. Weekly reviews where nothing was hidden and everything was challenged.
            </div>
            <div style={{ marginTop:14, fontSize:12, fontWeight:700, color:T.mintD, letterSpacing:".04em" }}>— Shilpa Gupta, on the on-site discovery sprint</div>
          </div>
        </Reveal>
      </div>

      {/* ── CHALLENGE ── */}
      <div style={S}>
        <div className="cs-two-col" style={{ display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:64, alignItems:"start" }}>
          <div>
            <Reveal><Label color={T.lavD}>01 — The Problem</Label></Reveal>
            <Reveal delay={0.05}><H2>A dealer network<br/>running on <em style={{ fontStyle:"italic", color:T.lavD }}>chaos</em></H2></Reveal>
          </div>
          <div>
            <Reveal>
              <BodyP>The client — a major commercial vehicle manufacturer — had dealers and fleet operators across multiple countries managing products, quotations, and service contracts through a patchwork of emails, spreadsheets, and disconnected internal tools.</BodyP>
              <BodyP><strong>Pricing errors were common. Contract tracking was reactive, not proactive.</strong> The ask was a unified 3-module platform bringing structure and clarity to the entire flow.</BodyP>
            </Reveal>
            <div className="cs-problem-cards" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:24 }}>
              {[
                ["No Visibility","HQ had no single view of active contracts, pending approvals, or early terminations."],
                ["Too Many Manual Steps","Every quotation and contract update required offline communication between teams."],
                ["Pricing Errors","Without structured product setup, pricing was entered incorrectly across dealers."],
                ["No Standard Flow","Dealers in different markets followed completely different processes."],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.05}>
                  <div style={{ background:T.white, border:`1.5px solid ${T.border}`, borderLeft:`4px solid ${T.peachD}`,
                    borderRadius:"0 14px 14px 0", padding:20 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:T.ink, marginBottom:6 }}>{t}</div>
                    <div style={{ fontSize:12, color:T.muted, lineHeight:1.6 }}>{d}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── DISCOVERY ── */}
      <div style={{ background:T.white, padding:"80px 0" }}>
        <div style={S}>
          <div className="cs-two-col" style={{ display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:64 }}>
            <div>
              <Reveal><Label color={T.lavD}>02 — Discovery</Label></Reveal>
              <Reveal delay={0.05}><H2>On-site.<br/>A whiteboard.<br/>And <em style={{ fontStyle:"italic", color:T.lavD }}>the factory floor</em></H2></Reveal>
            </div>
            <Reveal>
              <BodyP>Before any wireframes — I was on site. Working directly with the client team in an immersive sprint that pushed the project forward faster than any remote process could have.</BodyP>
              <BodyP>Every morning started at the whiteboard. Rough concepts, challenged assumptions, redrawn flows. <strong>No slides. No presentations. Just real conversations with real stakeholders.</strong></BodyP>
              <BodyP>The factory floor visit changed how I thought about the product entirely. Seeing the physical infrastructure — the vehicles, the spec sheets, the way teams actually communicated — made me realise the system had to fit the way people already worked.</BodyP>
            </Reveal>
          </div>
          <div style={{ maxWidth:640, marginTop:48, position:"relative" }}>
            <div style={{ position:"absolute", left:16, top:8, bottom:8, width:2, background:T.border }} />
            {[
              { icon:"🛬", period:"Week 1–2 · On-site", title:"Whiteboard sessions & stakeholder immersion", desc:"Daily co-design on whiteboards — understanding the business, users, and deeply technical domain.", bg:T.mint },
              { icon:"🏭", period:"Week 2–3 · Factory Visit", title:"Seeing the physical reality behind the data", desc:"A factory walkthrough that reframed everything. Seeing what vehicle codes and specs meant in physical context.", bg:T.sky },
              { icon:"📋", period:"Week 3–4 · Iteration", title:"Weekly reviews with the main stakeholder", desc:"Every week — however rough the design — we presented. Feedback was direct, fast, and exactly right.", bg:T.peach },
              { icon:"✈️", period:"Month 2–3 · Remote", title:"Full design completion across all 3 modules", desc:"Remote collaboration through many more iterations, until a first full draft the client approved in one review.", bg:T.lav },
              { icon:"🚀", period:"Month 3–9 · Delivery", title:"Development handoff, QA and full rollout", desc:"End-to-end through the build cycle — spec documentation, QA review, ensuring what was built matched what was designed.", bg:T.mint },
            ].map((t, i) => (
              <Reveal key={t.title} delay={i * 0.07}>
                <div style={{ display:"flex", gap:24, paddingBottom:28 }}>
                  <div style={{ width:34, height:34, borderRadius:"50%", background:t.bg, flexShrink:0,
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:14,
                    zIndex:1, border:`2px solid ${T.white}` }}>{t.icon}</div>
                  <div style={{ paddingTop:4 }}>
                    <div style={{ fontFamily:"'DM Mono',monospace", fontSize:10, letterSpacing:".1em", color:T.dim, marginBottom:4 }}>{t.period}</div>
                    <div style={{ fontSize:14, fontWeight:700, color:T.ink, marginBottom:5 }}>{t.title}</div>
                    <div style={{ fontSize:13, color:T.muted, lineHeight:1.65 }}>{t.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── SCREENS ── */}
      <div style={S}>
        <Reveal><Label color={T.lavD}>03 — The Solution</Label></Reveal>
        <Reveal delay={0.05}><H2 style={{ marginBottom:10 }}>Three modules.<br/>One <em style={{ fontStyle:"italic", color:T.lavD }}>connected</em> flow.</H2></Reveal>
        <Reveal><BodyP style={{ maxWidth:620, marginBottom:40 }}>A sequential, logical journey — create the product, raise the pre-contract quotation, manage the full service contract lifecycle.</BodyP></Reveal>
      </div>

      {[
        { num:"Screen 01", name:"Product Management — Vehicle Group Configuration", url:"fleet-platform.app/product-management",
          caption:<><strong>The 3-step flow:</strong> Product setup → Vehicle configuration → Pricing. Left panel shows product groups filtered by country.</>,
          annIcon:"💡", annText:<><strong>Design decision:</strong> The country flag system came directly from whiteboard sessions — users naturally referred to products by their market.</>,
          Screen: Screen1 },
        { num:"Screen 02", name:"Pre-Contract Management — Quotation Tracking", url:"fleet-platform.app/pre-contract",
          caption:<><strong>Status-first design:</strong> Left panel groups pre-contracts by status with running counts. The table gives dealers everything to act — contract number, product code, dates, and EUR value.</>,
          annIcon:"💡", annText:<><strong>Why the sidebar matters:</strong> Dealers had no way to see "how many quotations are expiring soon" without opening each one individually.</>,
          Screen: Screen2 },
        { num:"Screen 03", name:"Contract Management — Full Lifecycle View", url:"fleet-platform.app/contract-management",
          caption:<><strong>HQ's command view:</strong> Full contract registry across all markets. Every contract state surfaced in the filter panel with live counts.</>,
          annIcon:"💡", annText:<><strong>The filter panel came from pain:</strong> HQ users described spending significant time every morning understanding what was happening with contracts globally.</>,
          Screen: Screen3 },
      ].map(({ num, name, url, caption, annIcon, annText, Screen }) => (
        <div key={num} style={{ padding:"0 24px 48px", maxWidth:1100, margin:"0 auto", position:"relative", zIndex:2 }}>
          <ScreenFrame num={num} name={name} url={url} caption={caption} annIcon={annIcon} annText={annText}>
            <Screen />
          </ScreenFrame>
        </div>
      ))}

      {/* ── DECISIONS ── */}
      <div style={{ background:T.white, padding:"80px 0" }}>
        <div style={S}>
          <Reveal><Label color={T.lavD}>04 — Design Thinking</Label></Reveal>
          <Reveal delay={0.05}><H2 style={{ marginBottom:28 }}>Decisions that<br/><em style={{ fontStyle:"italic", color:T.lavD }}>shaped</em> the product</H2></Reveal>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[
              ["01","3-step sequential flow instead of a single long form","Product creation involved a lot of data — vehicle specs, pricing, group codes. Breaking it into three steps reduced cognitive load and made error recovery much easier."],
              ["02","Status-driven navigation over search-first navigation","Both dealers and HQ needed to triage their work — 'what needs my attention now?' Status filters as the primary navigation answered that before users even started searching."],
              ["03","Preserving domain-specific terminology","Early instinct was to simplify industry-specific labels into generic interface language. After the factory visit, I realised that would have been wrong."],
              ["04","Two distinct views for two distinct users","Dealers needed transactional clarity. HQ needed operational oversight. Same underlying data, completely different information hierarchy."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.06}>
                <div style={{ background:T.white, border:`1.5px solid ${T.border}`, borderRadius:14,
                  padding:"20px 24px", display:"flex", gap:16, alignItems:"flex-start" }}>
                  <div style={{ fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:900, color:T.lavD, opacity:.25, lineHeight:1, flexShrink:0 }}>{n}</div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:700, color:T.ink, marginBottom:4 }}>{t}</div>
                    <div style={{ fontSize:13, color:T.muted, lineHeight:1.6 }}>{d}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── OUTCOME ── */}
      <div style={S}>
        <Reveal><Label color={T.lavD}>05 — Outcome</Label></Reveal>
        <Reveal delay={0.05}><H2 style={{ marginBottom:36 }}>What changed<br/>when it <em style={{ fontStyle:"italic", color:T.lavD }}>shipped</em></H2></Reveal>
        <div className="cs-four-col" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:2, marginBottom:32 }}>
          {[
            ["3", T.lavD, "Modules unified into one platform"],
            ["25", T.mintD, "Days on-site with the client team"],
            ["1st", T.peachD, "Draft approved in one review"],
            ["9mo", T.skyD, "Full delivery end-to-end"],
          ].map(([v, c, l], i) => (
            <Reveal key={l} delay={i * 0.07}>
              <div style={{ background:T.white, border:`1.5px solid ${T.border}`, padding:"24px 18px", textAlign:"center",
                borderRadius: i===0 ? "16px 0 0 16px" : i===3 ? "0 16px 16px 0" : 0 }}>
                <div style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(30px,4vw,52px)", fontWeight:900, color:c, lineHeight:1, marginBottom:6 }}>{v}</div>
                <div style={{ fontSize:11, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".06em" }}>{l}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div style={{ background:T.ink, borderRadius:24, padding:"40px 44px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-20, right:28, fontFamily:"'Fraunces',serif", fontSize:140, color:"white", opacity:.04, lineHeight:1, fontWeight:900 }}>"</div>
            <div style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(18px,2.5vw,26px)", fontWeight:700,
              fontStyle:"italic", lineHeight:1.45, color:"white", maxWidth:700 }}>
              You can't design well for something you don't understand. The on-site sprint wasn't just research — it was the foundation everything else was built on.
            </div>
            <div style={{ marginTop:16, fontSize:12, fontWeight:700, color:"rgba(255,255,255,.3)", letterSpacing:".06em" }}>— Shilpa Gupta, UX Designer</div>
          </div>
        </Reveal>
      </div>

      {/* ── NDA + CTA ── */}
      <div style={{ padding:"0 24px 64px", maxWidth:1100, margin:"0 auto", position:"relative", zIndex:2 }}>
        <Reveal>
          <div style={{ background:T.bg, border:`1.5px solid ${T.border}`, borderRadius:14, padding:"18px 22px",
            display:"flex", gap:14, alignItems:"flex-start", marginBottom:20 }}>
            <span style={{ fontSize:18, flexShrink:0 }}>🔒</span>
            <div>
              <div style={{ fontFamily:"'DM Mono',monospace", fontSize:9, letterSpacing:".18em", textTransform:"uppercase", color:T.lavD, marginBottom:6, fontWeight:700 }}>NDA — Confidentiality Notice</div>
              <p style={{ fontSize:13, color:T.muted, lineHeight:1.7 }}>
                <strong style={{ color:T.ink }}>The design process, research approach, structural decisions, and outcomes described here are real.</strong> Screen content is from early-stage prototype builds. Client name and identifying details have been anonymised.
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className="cs-cta-block" style={{ background:T.ink, borderRadius:24, padding:"44px 48px",
            display:"flex", alignItems:"center", justifyContent:"space-between", gap:28, flexWrap:"wrap" }}>
            <div>
              <div style={{ fontFamily:"'DM Mono',monospace", fontSize:10, letterSpacing:".2em", textTransform:"uppercase", color:"rgba(255,255,255,.35)", marginBottom:10 }}>Want to go deeper?</div>
              <h3 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(20px,3vw,32px)", fontWeight:900, color:"white", lineHeight:1.1, marginBottom:10 }}>
                The real screens are<br/><em style={{ fontStyle:"italic", color:T.mint }}>available on request</em>
              </h3>
              <p style={{ fontSize:14, color:"rgba(255,255,255,.45)", lineHeight:1.7, maxWidth:420 }}>
                Due to NDA, the full design work — complete flows, high-fidelity screens, and prototype — can be shared privately during interviews or portfolio discussions.
              </p>
            </div>
            <div className="cs-cta-btns" style={{ display:"flex", flexDirection:"column", gap:10, flexShrink:0 }}>
              <button onClick={() => setModalOpen(true)}
                style={{ padding:"14px 28px", background:T.mint, borderRadius:100, fontSize:13, fontWeight:800,
                  color:T.ink, border:"none", cursor:"pointer", textAlign:"center" }}>
                Request Full Walkthrough →
              </button>
              <a href="/" style={{ padding:"14px 28px", background:"rgba(255,255,255,.08)",
                border:"1.5px solid rgba(255,255,255,.15)", borderRadius:100, fontSize:13, fontWeight:700,
                color:"rgba(255,255,255,.65)", textDecoration:"none", textAlign:"center" }}>
                ← Back to All Work
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ── BOTTOM NAV ── */}
      <div className="cs-bottom-nav" style={{ padding:"40px 24px 64px", maxWidth:1100, margin:"0 auto",
        display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:20,
        borderTop:`1.5px solid ${T.border}`, position:"relative", zIndex:2 }}>
        <a href="/" style={{ fontFamily:"'DM Mono',monospace", fontSize:11, letterSpacing:".12em",
          textTransform:"uppercase", color:T.muted, textDecoration:"none" }}>← All Projects</a>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:9, letterSpacing:".18em",
            textTransform:"uppercase", color:T.dim, marginBottom:6 }}>Next Case Study</div>
          <button onClick={() => navigate("/case-study/recruitment-platform")}
            style={{ fontFamily:"'Fraunces',serif",
              fontSize:"clamp(16px,2.5vw,26px)", fontWeight:900,
              color:T.ink, background:"none", border:"none",
              cursor:"pointer", padding:0 }}>
            Recruitment <em style={{ fontStyle:"italic", color:T.lavD }}>Operations Hub</em> →
          </button>
        </div>
      </div>

      <RequestModal open={modalOpen} onClose={() => setModalOpen(false)} project="Dealer Commerce Platform" />
    </>
  );
}