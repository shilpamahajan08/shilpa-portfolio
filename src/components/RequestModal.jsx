import { useState, useEffect } from "react";

const FORMSPREE = "https://formspree.io/f/maqzjbjb";

const T = {
  ink: "#0F0F14", muted: "#6B6B80", dim: "#A5A5B8",
  border: "#E8E8F0", bg: "#FAFAF7", white: "#FFFFFF",
  mint: "#C8F0D8", mintD: "#2E9E5B",
  amber: "#FFF3C4", amberD: "#C47F0A", amberDk: "#8B5500",
};

const INTENTS = [
  { id: "hiring",   icon: "🎯", label: "Hiring / Interview",   sub: "Evaluating Shilpa for a role"   },
  { id: "collab",   icon: "🤝", label: "Collaboration",        sub: "Have a project in mind"          },
  { id: "learning", icon: "📚", label: "Learning / Research",  sub: "Studying this design approach"   },
  { id: "curious",  icon: "💬", label: "Just curious",         sub: "Want to know more"               },
];

export default function RequestModal({ open, onClose, project = "Case Study" }) {
  const [step, setStep]       = useState("form");
  const [intent, setIntent]   = useState("hiring");
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [errors, setErrors]   = useState({});
  const [copied, setCopied]   = useState(false);

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setStep("form"); setIntent("hiring");
        setName(""); setEmail(""); setErrors({}); setCopied(false);
      }, 400);
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function copyEmail() {
    navigator.clipboard.writeText("shilpagupta509@gmail.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function validate() {
    const e = {};
    if (!name.trim())  e.name  = "Please enter your name";
    if (!email.trim()) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                       e.email = "Please enter a valid email";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep("loading");
    const intentLabel = INTENTS.find(i => i.id === intent)?.label || intent;
    try {
      const data = new FormData();
      data.append("name",     name);
      data.append("email",    email);
      data.append("intent",   intentLabel);
      data.append("project",  project);
      data.append("_subject", `Case Study Request — ${project} — ${name} (${intentLabel})`);
      data.append("_replyto", email);
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      setStep(res.ok ? "success" : "error");
    } catch {
      setStep("error");
    }
  }

  if (!open) return null;

  return (
    <>
      <style>{`
        @keyframes modalIn { from{opacity:0;transform:scale(.94) translateY(18px)} to{opacity:1;transform:none} }
        @keyframes spin    { to{transform:rotate(360deg)} }
        @keyframes popIn   { from{opacity:0;transform:scale(.7)} to{opacity:1;transform:scale(1)} }
        .rm-wrap{position:fixed;inset:0;z-index:9000;background:rgba(15,15,20,.7);
          backdrop-filter:blur(8px);display:flex;align-items:center;
          justify-content:center;padding:20px}
        .rm-card{background:#fff;border-radius:24px;width:100%;max-width:420px;
          position:relative;box-shadow:0 32px 80px rgba(0,0,0,.2);
          animation:modalIn .35s cubic-bezier(.34,1.56,.64,1) both;overflow:hidden}
        .rm-close{position:absolute;top:14px;right:14px;width:28px;height:28px;
          border-radius:50%;background:#F4F4F6;border:none;cursor:pointer;
          font-size:13px;color:#6B6B80;display:flex;align-items:center;
          justify-content:center;transition:background .15s}
        .rm-close:hover{background:#E8E8F0}
        .rm-top{padding:24px 24px 0}
        .rm-badge{display:inline-flex;align-items:center;gap:6px;background:#FFF3C4;
          border-radius:100px;padding:4px 12px 4px 8px;margin-bottom:14px;
          font-size:11px;font-weight:800;color:#8B5500;letter-spacing:.04em;
          text-transform:uppercase}
        .rm-badge-dot{width:6px;height:6px;border-radius:50%;background:#C47F0A}
        .rm-h{font-family:'Fraunces',serif;font-size:22px;font-weight:900;
          color:#0F0F14;letter-spacing:-.02em;line-height:1.15;margin-bottom:6px}
        .rm-sub{font-size:13px;color:#6B6B80;line-height:1.65;margin-bottom:18px}
        .intent-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:20px}
        .intent-btn{padding:11px 13px;border-radius:10px;
          border:1.5px solid #E8E8F0;background:#fff;cursor:pointer;
          text-align:left;transition:all .15s;font-family:'Figtree',sans-serif}
        .intent-btn:hover{border-color:#0F0F14;background:#FAFAF7}
        .intent-btn.sel{border-color:#0F0F14;background:#0F0F14}
        .intent-btn.sel .ib-label{color:#fff}
        .intent-btn.sel .ib-sub{color:rgba(255,255,255,.5)}
        .ib-icon{font-size:17px;margin-bottom:5px;display:block}
        .ib-label{font-size:12px;font-weight:800;color:#0F0F14;display:block}
        .ib-sub{font-size:10px;color:#6B6B80;margin-top:2px;display:block;line-height:1.4}
        .rm-divider{height:1px;background:#E8E8F0;margin:0 24px}
        .rm-fields{padding:16px 24px 0;display:flex;flex-direction:column;gap:12px}
        .rm-label{display:block;font-size:11px;font-weight:800;color:#6B6B80;
          margin-bottom:4px;text-transform:uppercase;letter-spacing:.08em}
        .rm-input{width:100%;padding:11px 13px;border:1.5px solid #E8E8F0;
          border-radius:10px;font-family:'Figtree',sans-serif;font-size:14px;
          color:#0F0F14;background:#FAFAF7;outline:none;
          box-sizing:border-box;transition:border-color .15s}
        .rm-input:focus{border-color:#0F0F14;background:#fff}
        .rm-input.err{border-color:#C2336A}
        .rm-err{font-size:11px;color:#C2336A;margin-top:3px}
        .rm-footer{padding:16px 24px 22px;display:flex;flex-direction:column;gap:10px}
        .rm-submit{width:100%;padding:13px;background:#0F0F14;border:none;
          border-radius:100px;font-family:'Figtree',sans-serif;font-size:14px;
          font-weight:800;color:#fff;cursor:pointer;transition:opacity .15s}
        .rm-submit:hover{opacity:.88}
        .rm-or{display:flex;align-items:center;gap:10px}
        .rm-or-line{flex:1;height:1px;background:#E8E8F0}
        .rm-or-txt{font-size:11px;color:#A5A5B8;white-space:nowrap}
        .rm-quick{display:grid;grid-template-columns:1fr 1fr;gap:8px}
        .rm-qbtn{padding:10px 12px;border-radius:100px;border:1.5px solid #E8E8F0;
          background:#fff;font-family:'Figtree',sans-serif;font-size:12px;
          font-weight:800;color:#0F0F14;cursor:pointer;display:flex;
          align-items:center;justify-content:center;gap:6px;
          text-decoration:none;transition:background .15s}
        .rm-qbtn:hover{background:#FAFAF7;border-color:#0F0F14}
        .rm-privacy{font-size:11px;color:#A5A5B8;text-align:center}
      `}</style>

      <div className="rm-wrap" onClick={e => e.target === e.currentTarget && onClose()}>
        <div className="rm-card">
          <button className="rm-close" onClick={onClose}>✕</button>

          {/* ── FORM ── */}
          {step === "form" && (
            <>
              <div className="rm-top">
                <div className="rm-badge">
                  <div className="rm-badge-dot" />
                  NDA Protected
                </div>
                <div className="rm-h">How can I help you?</div>
                <div className="rm-sub">
                  Pick what brings you here — I'll make sure you get exactly what you need.
                </div>

                {/* Intent cards */}
                <div className="intent-grid">
                  {INTENTS.map(it => (
                    <button key={it.id}
                      className={`intent-btn${intent === it.id ? " sel" : ""}`}
                      onClick={() => setIntent(it.id)}>
                      <span className="ib-icon">{it.icon}</span>
                      <span className="ib-label">{it.label}</span>
                      <span className="ib-sub">{it.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rm-divider" />

              {/* Fields */}
              <form onSubmit={handleSubmit} noValidate>
                <div className="rm-fields">
                  <div>
                    <label className="rm-label">Your name</label>
                    <input className={`rm-input${errors.name ? " err" : ""}`}
                      type="text" placeholder="e.g. Priya Sharma"
                      value={name}
                      onChange={e => { setName(e.target.value); setErrors(v => ({ ...v, name: "" })); }} />
                    {errors.name && <div className="rm-err">{errors.name}</div>}
                  </div>
                  <div>
                    <label className="rm-label">Your email</label>
                    <input className={`rm-input${errors.email ? " err" : ""}`}
                      type="email" placeholder="you@company.com"
                      value={email}
                      onChange={e => { setEmail(e.target.value); setErrors(v => ({ ...v, email: "" })); }} />
                    {errors.email && <div className="rm-err">{errors.email}</div>}
                  </div>
                </div>

                <div className="rm-footer">
                  <button type="submit" className="rm-submit">Send Request →</button>

                  <div className="rm-or">
                    <div className="rm-or-line" />
                    <span className="rm-or-txt">or reach me directly</span>
                    <div className="rm-or-line" />
                  </div>

                  <div className="rm-quick">
                    <button type="button" className="rm-qbtn" onClick={copyEmail}>
                      {copied ? "✓ Copied!" : "✉️ Copy email"}
                    </button>
                    <a href="https://www.linkedin.com/in/shilpa-gupta-hfi-cua-45509781/"
                      target="_blank" rel="noreferrer" className="rm-qbtn">
                      🔗 LinkedIn
                    </a>
                  </div>

                  <div className="rm-privacy">🔒 Only used to send you the case study</div>
                </div>
              </form>
            </>
          )}

          {/* ── LOADING ── */}
          {step === "loading" && (
            <div style={{ textAlign:"center", padding:"56px 24px" }}>
              <div style={{ width:40, height:40, border:`3px solid ${T.border}`,
                borderTopColor:T.mintD, borderRadius:"50%",
                margin:"0 auto 16px", animation:"spin .7s linear infinite" }} />
              <p style={{ color:T.muted, fontSize:14 }}>Sending your request...</p>
            </div>
          )}

          {/* ── SUCCESS ── */}
          {step === "success" && (
            <div style={{ padding:"32px 28px", textAlign:"center" }}>
              <div style={{ width:68, height:68, borderRadius:"50%",
                background:T.mint, display:"flex", alignItems:"center",
                justifyContent:"center", fontSize:28, margin:"0 auto 20px",
                animation:"popIn .5s cubic-bezier(.34,1.56,.64,1)" }}>✓</div>

              <div style={{ fontFamily:"'Fraunces',serif", fontSize:24, fontWeight:900,
                color:T.ink, marginBottom:8 }}>You're all set!</div>

              <p style={{ fontSize:14, color:T.muted, lineHeight:1.7, marginBottom:6 }}>
                Thanks <strong style={{ color:T.ink }}>{name}</strong> — I've received your request and will be in touch at
              </p>
              <p style={{ fontSize:14, fontWeight:800, color:T.ink, marginBottom:24 }}>
                {email}
              </p>

              {/* Summary card */}
              <div style={{ background:T.bg, borderRadius:12, padding:"14px 16px",
                marginBottom:24, textAlign:"left", border:`1px solid ${T.border}` }}>
                <div style={{ fontSize:10, fontWeight:800, color:T.muted,
                  marginBottom:10, textTransform:"uppercase", letterSpacing:".08em" }}>
                  Your request
                </div>
                {[
                  ["Project", project],
                  ["Intent",  INTENTS.find(i => i.id === intent)?.label],
                ].map(([k,v]) => (
                  <div key={k} style={{ display:"flex", gap:8, fontSize:13, marginBottom:5 }}>
                    <span style={{ color:T.dim, minWidth:52 }}>{k}</span>
                    <span style={{ color:T.ink, fontWeight:700 }}>{v}</span>
                  </div>
                ))}
              </div>

              <button onClick={onClose}
                style={{ width:"100%", padding:13, background:T.ink, border:"none",
                  borderRadius:100, fontFamily:"'Figtree',sans-serif",
                  fontSize:14, fontWeight:800, color:"white", cursor:"pointer" }}>
                Done ✕
              </button>
            </div>
          )}

          {/* ── ERROR ── */}
          {step === "error" && (
            <div style={{ padding:"32px 28px", textAlign:"center" }}>
              <div style={{ width:68, height:68, borderRadius:"50%",
                background:"#FFE4E4", display:"flex", alignItems:"center",
                justifyContent:"center", fontSize:28, margin:"0 auto 20px" }}>✗</div>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:22, fontWeight:900,
                color:T.ink, marginBottom:8 }}>Something went wrong</div>
              <p style={{ fontSize:14, color:T.muted, lineHeight:1.7, marginBottom:24 }}>
                Couldn't send your request. Reach me directly at{" "}
                <a href="mailto:shilpagupta509@gmail.com"
                  style={{ color:T.ink, fontWeight:800 }}>
                  shilpagupta509@gmail.com
                </a>
              </p>
              <button onClick={() => setStep("form")}
                style={{ width:"100%", padding:13, background:T.ink, border:"none",
                  borderRadius:100, fontFamily:"'Figtree',sans-serif",
                  fontSize:14, fontWeight:800, color:"white", cursor:"pointer" }}>
                Try Again →
              </button>
            </div>
          )}

        </div>
      </div>
    </>
  );
}