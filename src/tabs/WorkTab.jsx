import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { portfolioData } from "../data/portfolioData";

// Map project id to its case study route
const caseStudyRoutes = {
  "digital-twin": "/case-study/factory-platform",
  "dealer-platform": "/case-study/dealer-platform",
  "recruitment-platform": "/case-study/recruitment-platform",
};

// Sub-tab config
const WORK_TABS = [
  {
    id: "case study",
    label: "Case Studies",
    icon: "📋",
    desc: "End-to-end design process, research & outcomes",
    accent: "var(--purple-l)",
    accentD: "var(--sidebar)",
    bg: "linear-gradient(135deg, #f8f5ff 0%, #fff 100%)",
  },
  {
    id: "poc",
    label: "POC",
    icon: "⚗️",
    desc: "Proof of concept explorations & prototypes",
    accent: "#FFE566",
    accentD: "var(--yellow-d)",
    bg: "linear-gradient(135deg, #fffef5 0%, #fff 100%)",
  },
  {
    id: "concept",
    label: "Concept",
    icon: "💡",
    desc: "Speculative designs & future-thinking",
    accent: "var(--mint)",
    accentD: "var(--mint-d)",
    bg: "linear-gradient(135deg, #f0fdf9 0%, #fff 100%)",
  },
];

export default function WorkTab() {
  const [activeWorkTab, setActiveWorkTab] = useState("case study");
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const filteredProjects = portfolioData.work.filter(
    (p) => p.type === activeWorkTab
  );

  const activeTabConfig = WORK_TABS.find((t) => t.id === activeWorkTab);

  const handleProjectClick = (project) => {
    if (project.route) {
      navigate(project.route);
    } else if (project.type === "case study" && caseStudyRoutes[project.id]) {
      navigate(caseStudyRoutes[project.id]);
    }
  };

  return (
    <div
      className="wlist"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0",
        padding: "0",
      }}
    >
      <style>{`
        .wc-mint { border-left: 6px solid var(--mint-d) !important; background: linear-gradient(to right, #f0fdf9, #fff) !important; }
        .wc-lav { border-left: 6px solid var(--purple-l) !important; background: linear-gradient(to right, #f8f5ff, #fff) !important; }
        .wc-peach { border-left: 6px solid var(--peach-d) !important; background: linear-gradient(to right, #fffaf5, #fff) !important; }
        .wc-yellow { border-left: 6px solid var(--yellow-d) !important; background: linear-gradient(to right, #fffef5, #fff) !important; }

        .work-subtab-bar {
          display: flex;
          gap: 0;
          padding: 20px 20px 0;
          border-bottom: 1.5px solid var(--border);
          background: var(--bg);
        }

        .work-subtab {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px 14px;
          cursor: pointer;
          border: none;
          background: transparent;
          font-family: 'Figtree', sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: var(--muted);
          border-radius: 12px 12px 0 0;
          transition: color 0.2s, background 0.2s;
          white-space: nowrap;
          outline: none;
        }

        .work-subtab:hover {
          color: var(--ink);
          background: rgba(0,0,0,0.03);
        }

        .work-subtab.active {
          color: var(--ink);
          background: var(--white);
          border: 1.5px solid var(--border);
          border-bottom: 1.5px solid var(--white);
          margin-bottom: -1.5px;
          z-index: 1;
        }

        .work-subtab .tab-icon {
          font-size: 15px;
          line-height: 1;
        }

        .work-subtab .tab-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          font-size: 10px;
          font-weight: 800;
          background: var(--border);
          color: var(--muted);
          transition: background 0.2s, color 0.2s;
        }

        .work-subtab.active .tab-count {
          background: var(--ink);
          color: white;
        }

        .work-content {
          padding: 24px 20px 40px;
          background: var(--white);
        }

        .wcard-cs {
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: transform 0.25s cubic-bezier(.34,1.56,.64,1), box-shadow 0.25s;
        }

        .wcard-cs:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.08) !important;
        }

        .wcard-cs .cs-arrow {
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.2s, transform 0.2s;
        }

        .wcard-cs:hover .cs-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .wcard-poc {
          cursor: default;
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 64px 24px;
          text-align: center;
          gap: 12px;
        }

        @media (max-width: 600px) {
          .work-subtab { padding: 10px 14px 12px; font-size: 12px; }
          .work-subtab .tab-desc { display: none; }
        }
      `}</style>

      {/* ── Sub-tab bar ── */}
      <div className="work-subtab-bar">
        {WORK_TABS.map((tab) => {
          const count = portfolioData.work.filter(
            (p) => p.type === tab.id
          ).length;
          return (
            <button
              key={tab.id}
              className={`work-subtab ${activeWorkTab === tab.id ? "active" : ""}`}
              onClick={() => { setActiveWorkTab(tab.id); setShowAll(false); }}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span>{tab.label}</span>
              <span className="tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* ── Tab descriptor strip ── */}
      <div
        style={{
          padding: "10px 20px",
          background: activeTabConfig.bg,
          borderBottom: "1.5px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: activeTabConfig.accentD,
            flexShrink: 0,
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontSize: "12px",
            color: "var(--muted)",
            fontWeight: "500",
          }}
        >
          {activeTabConfig.desc}
        </span>
        {activeWorkTab === "case study" && (
          <span
            style={{
              marginLeft: "auto",
              fontSize: "11px",
              color: "var(--muted)",
              fontStyle: "italic",
            }}
          >
            Click any card to read the full case study →
          </span>
        )}
      </div>

      {/* ── Content ── */}
      <div className="work-content">
        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: "40px" }}>{activeTabConfig.icon}</div>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "20px",
                fontWeight: "900",
                color: "var(--ink)",
              }}
            >
              Coming soon
            </div>
            <p style={{ fontSize: "14px", color: "var(--muted)", maxWidth: "320px", lineHeight: "1.6" }}>
              {activeWorkTab === "concept"
                ? "Speculative and concept work will be added here soon."
                : "More projects in this category are on the way."}
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {(showAll ? filteredProjects : filteredProjects.slice(0, 3)).map((project) => {
              const isCaseStudy = project.type === "case study";
              const hasRoute = !!caseStudyRoutes[project.id];

              return (
                <div
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className={`wcard ${project.theme} ${(isCaseStudy || project.route) ? "wcard-cs" : "wcard-poc"}`}
                  style={{
                    background: "#fff",
                    border: "1px solid var(--border)",
                    borderRadius: "20px",
                    padding: "28px 32px",
                    cursor: (isCaseStudy && hasRoute) || project.route ? "pointer" : "default",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    textAlign: "left",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  {/* Top row: badge + arrow */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: "800",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--muted)",
                      }}
                    >
                      {project.badge}
                    </div>
                    {(isCaseStudy && hasRoute || project.route) && (
                      <div
                        className="cs-arrow"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "12px",
                          fontWeight: "700",
                          color: "var(--muted)",
                        }}
                      >
                        Read case study →
                      </div>
                    )}
                    {isCaseStudy && !hasRoute && (
                      <span
                        style={{
                          fontSize: "10px",
                          fontWeight: "700",
                          color: "var(--muted)",
                          background: "var(--border)",
                          padding: "3px 10px",
                          borderRadius: "100px",
                          letterSpacing: "0.05em",
                        }}
                      >
                        COMING SOON
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <div
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontSize: "26px",
                      fontWeight: "900",
                      color: "var(--ink)",
                      lineHeight: "1.1",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {project.title}
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      color: "var(--muted)",
                      margin: 0,
                      fontSize: "14px",
                      lineHeight: "1.7",
                    }}
                  >
                    {project.desc}
                  </p>

                  {/* Pills */}
                  {project.pills && (
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        flexWrap: "wrap",
                        marginTop: "4px",
                      }}
                    >
                      {project.pills.map((pill) => (
                        <span
                          key={pill}
                          style={{
                            fontSize: "11px",
                            fontWeight: "700",
                            color: "var(--muted)",
                            background: "var(--bg)",
                            border: "1px solid var(--border)",
                            padding: "4px 10px",
                            borderRadius: "100px",
                          }}
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Load More button ── */}
        {!showAll && filteredProjects.length > 3 && (
          <div style={{ textAlign: "center", marginTop: "8px" }}>
            <button
              onClick={() => setShowAll(true)}
              style={{
                padding: "12px 32px",
                borderRadius: "100px",
                border: "1.5px solid var(--border)",
                background: "var(--white)",
                fontFamily: "'Figtree', sans-serif",
                fontSize: "13px",
                fontWeight: "800",
                color: "var(--ink)",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--bg)"; e.currentTarget.style.borderColor = "var(--ink)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--white)"; e.currentTarget.style.borderColor = "var(--border)"; }}
            >
              Load {filteredProjects.length - 3} more
              <span style={{ fontSize: "16px" }}>↓</span>
            </button>
          </div>
        )}

        {/* ── Built with AI card ── */}
        {activeWorkTab === "case study" && (
          <div style={{
            marginTop: "32px",
            background: "var(--ink)",
            borderRadius: "20px",
            padding: "28px 32px",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Subtle grid pattern */}
            <div style={{
              position: "absolute", inset: 0, zIndex: 0,
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,.06) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              borderRadius: "20px",
            }} />

            <div style={{ position: "relative", zIndex: 1 }}>
              {/* Top row */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.15)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
                  }}>⚡</div>
                  <div>
                    <div style={{
                      fontFamily: "'DM Mono', monospace", fontSize: "9px",
                      letterSpacing: ".2em", textTransform: "uppercase",
                      color: "rgba(255,255,255,.4)", marginBottom: "2px",
                    }}>Meta</div>
                    <div style={{
                      fontFamily: "'Fraunces', serif", fontSize: "18px",
                      fontWeight: "900", color: "white", lineHeight: "1.1",
                    }}>Vibe coded from scratch</div>
                  </div>
                </div>

                {/* Tech stack pills */}
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {["React", "Cursor", "Claude AI", "Vercel"].map(t => (
                    <span key={t} style={{
                      padding: "4px 10px", borderRadius: "100px",
                      background: "rgba(255,255,255,.08)",
                      border: "1px solid rgba(255,255,255,.12)",
                      fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,.7)",
                    }}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p style={{
                fontSize: "13px", color: "rgba(255,255,255,.55)",
                lineHeight: "1.75", maxWidth: "560px", marginBottom: "20px",
              }}>
                I designed this. I also built it. Starting from an HTML/CSS/JS foundation, I used AI as my coding partner to write React, iterate fast, and ship to production. Ten years of design thinking — finally with no limits on execution.
              </p>

              {/* Bottom stats row */}
              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                {[
                  { icon: "🚀", label: "Deployed on Vercel", sub: "Live at shilpagupta.in" },
                  { icon: "⚛️", label: "Built in React", sub: "From HTML/CSS/JS to React" },
                  { icon: "🤖", label: "AI-assisted workflow", sub: "Cursor · Claude · Vercel" },
                ].map(item => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "16px" }}>{item.icon}</span>
                    <div>
                      <div style={{ fontSize: "12px", fontWeight: "800", color: "white" }}>{item.label}</div>
                      <div style={{ fontSize: "10px", color: "rgba(255,255,255,.35)", marginTop: "1px" }}>{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Featured Profiles (shown in all tabs) ── */}
        <div style={{ marginTop: "48px" }}>
          <div
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "20px",
              fontWeight: "900",
              marginBottom: "16px",
              color: "var(--ink)",
            }}
          >
            Featured Profiles
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
              gap: "12px",
            }}
          >
            {portfolioData.social.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  background: link.color,
                  borderRadius: "20px",
                  textDecoration: "none",
                }}
              >
                <div style={{ fontSize: "22px" }}>{link.icon}</div>
                <div
                  style={{
                    fontWeight: "900",
                    fontSize: "13px",
                    color: "var(--ink)",
                  }}
                >
                  {link.name}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}