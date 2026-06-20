import { useState, useEffect } from "react";

const FORMSPREE = "https://formspree.io/f/maqzjbjb";

const T = {
  ink: "#0F0F14", muted: "#6B6B80", dim: "#A5A5B8",
  border: "#E8E8F0", bg: "#FAFAF7", white: "#FFFFFF",
  mint: "#C8F0D8", mintD: "#2E9E5B",
};

export default function ContactModal({ open, onClose }) {
  const [step, setStep]     = useState("form");
  const [name, setName]     = useState("");
  const [email, setEmail]   = useState("");
  const [msg, setMsg]       = useState("");
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setStep("form"); setName(""); setEmail(""); setMsg(""); setErrors({}); setCopied(false);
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
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
    if (!msg.trim())   e.msg   = "Please enter a message";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep("loading");
    try {
      const data = new FormData();
      data.append("name",     name);
      data.append("email",    email);
      data.append("message",  msg);
      data.append("_subject", `Portfolio Contact — ${name}`);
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
        .cm-input{width:100%;padding:11px 13px;border:1.5px solid #E8E8F0;border-radius:10px;
          font-family:'Figtree',sans-serif;font-size:14px;color:#0F0F14;
          background:#FAFAF7;outline:none;box-sizing:border-box;transition:border-color .15s;resize:none}
        .cm-input:focus{border-color:#0F0F14;background:#fff}
        .cm-input.err{border-color:#C2336A}
        .cm-err{font-size:11px;color:#C2336A;margin-top:3px}
        .cm-label{display:block;font-size:11px;font-weight:800;color:#6B6B80;
          margin-bottom:4px;text-transform:uppercase;letter-spacing:.08em}
        .cm-submit{width:100%;padding:13px;background:#0F0F14;border:none;border-radius:100px;
          font-family:'Figtree',sans-serif;font-size:14px;font-weight:800;
          color:#fff;cursor:pointer;transition:opacity .15s}
        .cm-submit:hover{opacity:.88}
        .cm-qbtn{flex:1;padding:11px 12px;border-radius:100px;border:1.5px solid #E8E8F0;
          background:#fff;font-family:'Figtree',sans-serif;font-size:12px;font-weight:800;
          color:#0F0F14;cursor:pointer;display:flex;align-items:center;
          justify-content:center;gap:6px;text-decoration:none;transition:background .15s}
        .cm-qbtn:hover{background:#FAFAF7;border-color:#0F0F14}
      `}</style>

      {/* Backdrop */}
      <div onClick={e => e.target === e.currentTarget && onClose()}
        style={{ position:"fixed", inset:0, zIndex:9000,
          background:"rgba(15,15,20,.7)", backdropFilter:"blur(8px)",
          display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>

        <div style={{ background:T.white, borderRadius:24, width:"100%", maxWidth:400,
          position:"relative", boxShadow:"0 32px 80px rgba(0,0,0,.2)",
          animation:"modalIn .35s cubic-bezier(.34,1.56,.64,1) both", overflow:"hidden" }}>

          {/* Close */}
          <button onClick={onClose}
            style={{ position:"absolute", top:14, right:14, width:28, height:28,
              borderRadius:"50%", background:"#F4F4F6", border:"none",
              cursor:"pointer", fontSize:13, color:T.muted }}>✕</button>

          {/* ── FORM ── */}
          {step === "form" && (
            <>
              {/* Header */}
              <div style={{ padding:"24px 24px 20px", borderBottom:`1px solid ${T.border}` }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                  {/* Avatar initials */}
                  <div style={{ width:44, height:44, borderRadius:"50%",
                    background:"linear-gradient(135deg,#a78bfa,#60a5fa)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:16, fontWeight:900, color:"white", flexShrink:0,
                    fontFamily:"'Fraunces',serif", fontStyle:"italic" }}>S</div>
                  <div>
                    <div style={{ fontSize:15, fontWeight:800, color:T.ink,
                      fontFamily:"'Fraunces',serif" }}>Shilpa Gupta</div>
                    <div style={{ display:"flex", alignItems:"center", gap:5,
                      fontSize:12, color:T.muted, marginTop:2 }}>
                      <span>📍</span>
                      <span>Bangalore, India</span>
                      <span style={{ color:T.border }}>·</span>
                      <span style={{ color:T.mintD, fontWeight:700 }}>● Open to work</span>
                    </div>
                  </div>
                </div>

                {/* Quick contact row */}
                <div style={{ display:"flex", gap:8 }}>
                  <button onClick={copyEmail} className="cm-qbtn">
                    {copied ? "✓ Copied!" : "✉️ Copy email"}
                  </button>
                  <a href="https://www.linkedin.com/in/shilpa-gupta-hfi-cua-45509781/"
                    target="_blank" rel="noreferrer" className="cm-qbtn">
                    🔗 LinkedIn
                  </a>
                </div>
              </div>

              {/* Divider with label */}
              <div style={{ display:"flex", alignItems:"center", gap:10, padding:"14px 24px 0" }}>
                <div style={{ flex:1, height:1, background:T.border }} />
                <span style={{ fontSize:11, color:T.dim, whiteSpace:"nowrap" }}>or send a message</span>
                <div style={{ flex:1, height:1, background:T.border }} />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ padding:"14px 24px", display:"flex", flexDirection:"column", gap:12 }}>
                  <div>
                    <label className="cm-label">Your name</label>
                    <input className={`cm-input${errors.name ? " err" : ""}`}
                      type="text" placeholder="e.g. Priya Sharma"
                      value={name}
                      onChange={e => { setName(e.target.value); setErrors(v => ({...v, name:""})); }} />
                    {errors.name && <div className="cm-err">{errors.name}</div>}
                  </div>

                  <div>
                    <label className="cm-label">Your email</label>
                    <input className={`cm-input${errors.email ? " err" : ""}`}
                      type="email" placeholder="name@email.com"
                      value={email}
                      onChange={e => { setEmail(e.target.value); setErrors(v => ({...v, email:""})); }} />
                    {errors.email && <div className="cm-err">{errors.email}</div>}
                  </div>

                  <div>
                    <label className="cm-label">Message</label>
                    <textarea className={`cm-input${errors.msg ? " err" : ""}`}
                      rows={3} placeholder="What's on your mind?"
                      value={msg}
                      onChange={e => { setMsg(e.target.value); setErrors(v => ({...v, msg:""})); }} />
                    {errors.msg && <div className="cm-err">{errors.msg}</div>}
                  </div>
                </div>

                <div style={{ padding:"0 24px 22px" }}>
                  <button type="submit" className="cm-submit">Send Message →</button>
                  <p style={{ fontSize:11, color:T.dim, textAlign:"center", marginTop:8 }}>
                    🔒 I'll reply directly to your email
                  </p>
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
              <p style={{ color:T.muted, fontSize:14 }}>Sending...</p>
            </div>
          )}

          {/* ── SUCCESS ── */}
          {step === "success" && (
            <div style={{ textAlign:"center", padding:"40px 28px" }}>
              <div style={{ width:64, height:64, borderRadius:"50%", background:T.mint,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:26, margin:"0 auto 18px",
                animation:"popIn .5s cubic-bezier(.34,1.56,.64,1)" }}>✓</div>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:22, fontWeight:900,
                color:T.ink, marginBottom:8 }}>Message sent!</div>
              <p style={{ fontSize:14, color:T.muted, lineHeight:1.7, marginBottom:24 }}>
                Thanks <strong style={{ color:T.ink }}>{name}</strong> — I'll get back to you at <strong style={{ color:T.ink }}>{email}</strong> soon.
              </p>
              <button onClick={onClose}
                style={{ padding:"11px 28px", background:T.ink, border:"none",
                  borderRadius:100, fontFamily:"'Figtree',sans-serif",
                  fontSize:13, fontWeight:800, color:"white", cursor:"pointer" }}>
                Close ✕
              </button>
            </div>
          )}

          {/* ── ERROR ── */}
          {step === "error" && (
            <div style={{ textAlign:"center", padding:"40px 28px" }}>
              <div style={{ width:64, height:64, borderRadius:"50%", background:"#FFE4E4",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:26, margin:"0 auto 18px" }}>✗</div>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:20, fontWeight:900,
                color:T.ink, marginBottom:8 }}>Something went wrong</div>
              <p style={{ fontSize:14, color:T.muted, lineHeight:1.7, marginBottom:20 }}>
                Email me directly at{" "}
                <a href="mailto:shilpagupta1508@gmail.com"
                  style={{ color:T.ink, fontWeight:800 }}>shilpagupta1508@gmail.com</a>
              </p>
              <button onClick={() => setStep("form")}
                style={{ padding:"11px 28px", background:T.ink, border:"none",
                  borderRadius:100, fontFamily:"'Figtree',sans-serif",
                  fontSize:13, fontWeight:800, color:"white", cursor:"pointer" }}>
                Try Again →
              </button>
            </div>
          )}

        </div>
      </div>
    </>
  );
}