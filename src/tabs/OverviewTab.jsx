import React from 'react';

export default function OverviewTab() {
  return (
    <div className="overview-grid">
      
      {/* BIG INTRO CARD */}
      <div className="card c-lav span-2" style={{ padding: '32px' }}>
        <div className="card-eyebrow">Senior Product & Service Designer · Bangalore</div>
        <div className="card-title" style={{ fontSize: 'clamp(22px, 3vw, 40px)', maxWidth: '100%', lineHeight: '1.1' }}>
          Designing systems & services that <em style={{ color: 'var(--lav-d)' }}>move businesses</em> forward
        </div>
        <div className="card-desc" style={{ maxWidth: '100%', fontSize: '14px', marginTop: '10px' }}>
          From C-suite stakeholder interviews to final UI — I design end-to-end for enterprises where complexity is the norm and clarity is the goal.
        </div>
      </div>

      {/* GLOBAL REACH STAT CARD */}
      <div className="card c-mint">
        <div className="card-eyebrow">Global Reach</div>
        <div className="card-num">6,500+</div>
        <div className="card-num-label">Dealer outlets served</div>
      </div>

      {/* IMPACT STAT CARD */}
      <div className="card c-peach">
        <div className="card-eyebrow">Impact</div>
        <div className="card-num">14→2</div>
        <div className="card-num-label">Days approval time cut</div>
      </div>

      {/* PROCESS OUTLINE CARD */}
      <div className="card c-white" style={{ padding: '24px' }}>
        <div className="card-eyebrow">⚙️ How I Work</div>
        <div className="card-title" style={{ fontSize: '20px', marginBottom: '0' }}>My process</div>
        <div className="process-mini">
          <div className="pstep"><span className="pstep-icon">🔭</span>Discover & Align</div>
          <div className="pstep"><span className="pstep-icon">🔬</span>Research & Synthesize</div>
          <div className="pstep"><span className="pstep-icon">✏️</span>Design & Iterate</div>
          <div className="pstep"><span className="pstep-icon">🚀</span>Deliver & Measure</div>
        </div>
      </div>

      {/* TOOLKIT CARD */}
      <div className="card c-yellow">
        <div className="card-eyebrow">🛠️ My Toolkit</div>
        <div className="card-title" style={{ fontSize: '20px' }}>Tools I use</div>
        <div className="tools-wrap">
          <span className="tool">Figma</span>
          <span className="tool">FigJam</span>
          <span className="tool">Miro</span>
          <span className="tool">Adobe XD</span>
          <span className="tool">Notion</span>
          <span className="tool">Maze</span>
          <span className="tool">Hotjar</span>
          <span className="tool">Sketch</span>
        </div>
      </div>

    </div>
  );
}