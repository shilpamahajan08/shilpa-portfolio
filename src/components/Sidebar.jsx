import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Sidebar() {
  // Extract your profile object from our central database file
  const { profile } = portfolioData;

  return (
    <aside className="sidebar">
      {/* Available Indicator */}
      <div className="available-dot">
        <div className="dot-pulse"></div>
        Open to roles
      </div>

      {/* Avatar Wrapper */}
      <div className="avatar-wrap">
        <div className="avatar">SG</div>
        <div className="avatar-badge">✨</div>
      </div>

      {/* Name and Role pulled dynamically */}
      <div className="sidebar-name">
        <em>{profile.firstName}</em><br />{profile.lastName}
      </div>
      <div className="sidebar-role">{profile.role}</div>

      {/* Professional Bio */}
      <p className="sidebar-bio">
        <strong>9 years</strong> {profile.bio.substring(7)}
      </p>

      {/* Badges Layout */}
      <div className="badges">
        <div className="badge b-mint"><span class="badge-icon">🏆</span> HFI-CUA Certified</div>
        <div className="badge b-peach"><span class="badge-icon">🚗</span> Automotive UX</div>
        <div className="badge b-lav"><span class="badge-icon">🤖</span> AI Feature Design</div>
        <div className="badge b-rose"><span class="badge-icon">🗺️</span> Service Design</div>
      </div>

      {/* Metric Grid Stats pulled from dynamic data array */}
      <div className="sidebar-stats">
        {profile.stats.map((stat, index) => (
          <div className="s-stat" key={index}>
            <div className="s-stat-num">{stat.num}</div>
            <div className="s-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Corporate Client Tags */}
      <div className="sidebar-companies">
        <div className="companies-title">Companies I've worked with</div>
        <div className="company-tags">
          {profile.companies.map((company, index) => (
            <span className="ctag" key={index}>{company}</span>
          ))}
        </div>
      </div>

      {/* Action CTA Links */}
      <div className="sidebar-ctas">
        <a href={`mailto:${profile.email}`} className="cta-primary">✉️ Get In Touch</a>
        <a href="#" className="cta-secondary">📄 Download Resume</a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="cta-secondary">🔗 LinkedIn</a>
      </div>
    </aside>
  );
}