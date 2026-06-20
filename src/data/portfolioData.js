export const portfolioData = {
  profile: {
    firstName: "Shilpa",
    lastName: "Gupta",
    role: "Senior Product & Service Designer",
    location: "Bangalore",
    bio: "9 years designing enterprise systems for global brands — from German automotive to Fortune 10 tech. I make complexity feel effortlessly simple.",
    email: "shilpagupta509@gmail.com",
    stats: [
      { num: "9+", label: "Years UX" },
      { num: "5+", label: "Industries" },
      { num: "10k+", label: "Users" },
      { num: "34", label: "Countries" }
    ],
    companies: ["German Auto NDA", "Fortune 10 Tech", "US Workforce", "Digital Engineering", "BFSI NDA", "Global IT Services"]
  },
  work: [
    // ── Case Studies (factory first, then rest) ───────────────────
    {
      id: "digital-twin",
      type: "case study",
      badge: "🏭 Onboarding Process · Manufacturing",
      title: "Factory Intelligence Dashboard",
      desc: "Designed a real-time digital twin interface translating complex IoT data streams into clear, actionable views for floor managers and C-suite executives across manufacturing operations.",
      pills: ["Data Visualization", "Executive Reports", "IoT", "Real-time UI"],
      theme: "wc-yellow"
    },
    {
      id: "dealer-platform",
      type: "case study",
      badge: "🚗 Automotive · Featured",
      title: "Dealer Commerce Platform",
      desc: "Digitalised the entire bulk-purchasing journey for a leading German automotive brand — bulk ordering, vehicle configuration, pricing transparency, contract management & HQ oversight across 34 countries.",
      pills: ["Dealer Commerce", "Bulk Ordering UX", "C-suite Stakeholders", "Multi-country Rollout", "E2E Design"],
      theme: "wc-mint"
    },
    {
      id: "recruitment-platform",
      type: "case study",
      badge: "👥 Recruitment · US",
      title: "Recruitment Operations Hub",
      desc: "Replaced a fully manual requisition process with a unified platform — cutting approval time from 14 to 2 days across a US workforce solutions company serving 2,000+ global recruiters.",
      pills: ["Recruiter Dashboard", "Approval Workflow", "Candidate Tracking", "45-day Rollout"],
      theme: "wc-lav"
    },
    {
      id: "ai-tooling",
      type: "case study",
      badge: "🤖 AI · Fortune 10",
      title: "AI-Powered Enterprise Tooling",
      desc: "Designed AI-powered features for internal enterprise tools at a Fortune 10 global technology company — surfacing intelligent insights for factory setup and global operations teams.",
      pills: ["AI Feature Design", "Internal Tools", "Global Operations"],
      theme: "wc-peach"
    },

    // ── POC ───────────────────────────────────────────────────────
    {
      id: "ai-dashboard",
      type: "poc",
      badge: "🤖 AI · Enterprise · Global Engineering",
      title: "AI Executive Command Centre",
      desc: "A proof of concept for a global engineering firm — an AI-powered platform that lets a CEO go from signal to action in under 10 minutes, across Finance, HR, and Client Services.",
      pills: ["AI Design", "Executive UX", "Conversational AI", "Approved"],
      theme: "wc-peach",
      route: "/poc/ai-dashboard"
    },

    // ── Concepts — add your concept projects here when ready ──────
    // { id: "concept-example", type: "concept", badge: "...", title: "...", desc: "...", pills: [], theme: "wc-mint" },
  ],
  social: [
    { name: "Dribbble", url: "https://dribbble.com/shilpagupta1508", icon: "🏀", color: "#FFD6E8" },
    { name: "Behance", url: "https://www.behance.net/shilpagupta10", icon: "🎨", color: "#C0F4FF" },
    { name: "Medium", url: "https://medium.com/@shilpagupta1508", icon: "✍️", color: "#FFF9C0" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/shilpa-gupta-hfi-cua-45509781/", icon: "🔗", color: "#CCFCE8" }
  ]
};