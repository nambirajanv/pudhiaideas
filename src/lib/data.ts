// ---------------------------------------------------------------------------
// Site content. This is the ONLY file you should need to edit to swap in
// your real name, bio, work history and case studies. Replace the
// placeholder copy and image paths below with your own.
// ---------------------------------------------------------------------------

export type CaseStudySection = {
  heading: string;
  body: string[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  year: string;
  company: string;
  tags: string[];
  cover: {
    className: string; // gradient used as an image placeholder
  };
  overview: string;
  sections: CaseStudySection[];
  outcomes: string[];
  nextSlug?: string;
};

export const profile = {
  name: "Nambirajan V",
  initials: "NV",
  role: "Senior Product Designer",
  location: "Bengaluru, India",
  tagline:
    "I design product experiences that make complex software feel obvious — for fintech, B2B SaaS, and platform teams shipping at scale.",
  shortBio:
    "Senior Product Designer with 8+ years turning ambiguous 0→1 problems and messy legacy systems into products people actually enjoy using. I work end to end — research, systems thinking, interaction design, and the messy handoff into engineering — and I care as much about the 3am edge case as the pixel-perfect hero shot.",
  longBio: [
    "I'm a product designer based in Bengaluru, currently focused on design systems and core product flows for B2B platforms. Over the last eight years I've worked across fintech, developer tools, and marketplace products, usually joining early enough to help define what “good” looks like before the team has a shared vocabulary for it.",
    "My approach starts with getting uncomfortably close to the problem — sitting in support calls, reading churn interviews, pairing with engineers on the data model — before a single wireframe gets drawn. I've found the best product decisions rarely come from the design tool; they come from noticing the thing nobody wrote down.",
    "I've led design for products used by millions of monthly active users, built and scaled design systems adopted by 40+ engineers, and mentored designers moving into senior and lead roles. I'm equally comfortable presenting a strategy deck to a VP and debugging spacing tokens in a component library.",
    "Outside of work I write about design systems and craft, sketch furniture I'll probably never build, and am a slow but stubborn distance runner.",
  ],
  email: "hello@nambirajan.work",
  resumeUrl: "/resume.pdf",
  social: [
    { label: "Email", href: "mailto:hello@nambirajan.work" },
    { label: "LinkedIn", href: "https://linkedin.com/in/nambirajan" },
    { label: "Twitter / X", href: "https://twitter.com/nambirajan" },
    { label: "Dribbble", href: "https://dribbble.com/nambirajan" },
    { label: "Readésumé", href: "/resume.pdf" },
  ],
};

export const skills = {
  focus: [
    "Product strategy & 0→1",
    "Design systems",
    "Interaction & UX design",
    "User research",
    "Cross-functional leadership",
    "Design mentorship",
  ],
  tools: [
    "Figma",
    "Framer",
    "Linear",
    "Notion",
    "Principle",
    "HTML / CSS",
  ],
};

export const experience = [
  {
    company: "Ledgerly",
    role: "Senior Product Designer",
    period: "2022 — Present",
    summary:
      "Leading design for the core ledger and reconciliation product used by 12,000+ finance teams. Own the design system and mentor two mid-level designers.",
  },
  {
    company: "Fintrace",
    role: "Product Designer",
    period: "2019 — 2022",
    summary:
      "First design hire. Built the product's design language from zero, shipped the onboarding and payments flows, and grew the design team to four.",
  },
  {
    company: "Studio Loop",
    role: "Product Designer, Client Projects",
    period: "2017 — 2019",
    summary:
      "Designed web and mobile products for early-stage startups across healthtech, logistics, and consumer social.",
  },
  {
    company: "Freelance",
    role: "Visual & UI Designer",
    period: "2015 — 2017",
    summary:
      "Branding, marketing sites and UI design for small businesses and startups while finishing my design degree.",
  },
];

export const projects: Project[] = [
  {
    slug: "ledgerly-reconciliation",
    title: "Redesigning reconciliation for finance teams",
    tagline:
      "Turned a spreadsheet-shaped workflow into a guided product surface, cutting monthly close time by 38%.",
    role: "Lead Product Designer",
    year: "2023 — 2024",
    company: "Ledgerly",
    tags: ["0→1", "B2B SaaS", "Fintech", "Design systems"],
    cover: { className: "from-indigo-500 via-violet-500 to-fuchsia-500" },
    overview:
      "Finance teams using Ledgerly were still doing account reconciliation in exported spreadsheets because the in-app tool couldn't handle real-world messiness — partial matches, multi-currency entries, and manual adjustments. I led the redesign of reconciliation from research through to a phased rollout across our largest accounts.",
    sections: [
      {
        heading: "The problem",
        body: [
          "Our largest customers — finance teams closing books for companies with $50M+ in revenue — had quietly abandoned the in-product reconciliation tool. Support tickets and churn interviews kept surfacing the same pattern: the tool assumed transactions matched 1:1, but real accounting rarely works that way.",
          "I spent three weeks shadowing finance analysts during month-end close, watching them reconcile in spreadsheets they'd built themselves, each with their own ad-hoc logic for handling partial matches and adjustments.",
        ],
      },
      {
        heading: "Reframing the problem",
        body: [
          "The insight that unlocked the redesign: analysts weren't trying to match transactions, they were trying to explain differences. Once we reframed the core interaction from “match these two rows” to “explain this variance,” the whole information architecture fell into place.",
          "I worked closely with two engineers to prototype a matching engine that could suggest likely groupings, then designed the review surface so an analyst's job became confirming or correcting a suggestion rather than starting from a blank slate.",
        ],
      },
      {
        heading: "Design & systems work",
        body: [
          "The new reconciliation workspace introduced a handful of new components — grouped transaction cards, an inline variance explainer, and a confidence indicator for suggested matches — all of which we contributed back into the shared design system so other teams could reuse the patterns.",
          "We ran three rounds of usability testing with finance analysts at existing customers before the first phased rollout, iterating on density and keyboard-first interaction since power users were doing this work for hours at a stretch.",
        ],
      },
    ],
    outcomes: [
      "38% reduction in average monthly close time across pilot accounts",
      "Reconciliation tool usage went from 12% to 74% of eligible accounts within two quarters",
      "New matching and variance components adopted by 3 other product teams",
    ],
    nextSlug: "fintrace-onboarding",
  },
  {
    slug: "fintrace-onboarding",
    title: "Rebuilding onboarding to fix a 61% drop-off",
    tagline:
      "Rebuilt first-run onboarding around a single moment of value, lifting activation from 39% to 68%.",
    role: "Product Designer",
    year: "2021",
    company: "Fintrace",
    tags: ["Activation", "Fintech", "0→1"],
    cover: { className: "from-emerald-500 via-teal-500 to-cyan-500" },
    overview:
      "New signups at Fintrace were dropping off before connecting their first bank account — the single action that unlocked the product's core value. I redesigned onboarding around getting a user to that moment as directly as possible.",
    sections: [
      {
        heading: "Finding where trust broke down",
        body: [
          "Funnel data showed the biggest drop happened on the bank-connection screen, but analytics couldn't tell us why. Five moderated sessions later, the pattern was obvious: users didn't trust an unfamiliar fintech product with their bank credentials before they understood what they'd get in return.",
        ],
      },
      {
        heading: "Sequencing value before the ask",
        body: [
          "I restructured onboarding so users saw a preview of their own data — populated with a sample account — before being asked to connect anything real. The bank connection step moved from screen one to screen three, now framed as “finish setting up your real account” rather than a cold ask.",
          "I also worked with our security team to design a trust panel addressing the specific concerns that came up in research — read-only access, bank-level encryption, and a visible logo of the aggregator we used — placed directly next to the connect button.",
        ],
      },
    ],
    outcomes: [
      "Activation (users who connected an account) rose from 39% to 68%",
      "Time to first value dropped from 6m 40s to 2m 10s on average",
      "Onboarding pattern reused for two subsequent product launches",
    ],
    nextSlug: "studio-loop-triage",
  },
  {
    slug: "studio-loop-triage",
    title: "A triage system for a healthtech startup's care team",
    tagline:
      "Designed a queue-based triage tool that let a 6-person care team handle 3x patient volume without adding headcount.",
    role: "Product Designer (Client Project)",
    year: "2018",
    company: "Studio Loop × Confidential Healthtech Client",
    tags: ["Healthtech", "Internal tools", "0→1"],
    cover: { className: "from-amber-500 via-orange-500 to-rose-500" },
    overview:
      "A telehealth startup's care coordination team was managing incoming patient messages through a shared inbox, and it was falling over as patient volume grew. I designed a purpose-built triage tool from scratch.",
    sections: [
      {
        heading: "Understanding the care team's mental model",
        body: [
          "I spent two days embedded with the care team, watching how they mentally prioritized messages — urgency, patient history, and message type all factored in, but none of it was visible in their shared inbox tool.",
        ],
      },
      {
        heading: "Designing for triage, not inbox zero",
        body: [
          "The core design move was replacing a flat inbox with a queue model: messages were auto-tagged by urgency and type, and the interface made the next-best action explicit rather than asking coordinators to scan and decide every time.",
          "I designed the system to work well on a single monitor with keyboard shortcuts, since coordinators were handling upwards of 200 messages a day and every extra click compounded.",
        ],
      },
    ],
    outcomes: [
      "Care team handled 3x message volume with the same headcount",
      "Average response time to urgent messages dropped from 47 to 9 minutes",
      "Tool became the template for two other internal ops products at the company",
    ],
    nextSlug: "ledgerly-design-system",
  },
  {
    slug: "ledgerly-design-system",
    title: "Building a design system for a 40-engineer product org",
    tagline:
      "Took a fragmented component library from 30% to 92% adoption across five product teams.",
    role: "Design Systems Lead",
    year: "2022 — 2023",
    company: "Ledgerly",
    tags: ["Design systems", "B2B SaaS", "Cross-functional"],
    cover: { className: "from-slate-600 via-slate-500 to-zinc-400" },
    overview:
      "Ledgerly's five product teams had each built their own version of common components — five different date pickers, four different empty states. I led the effort to consolidate them into a single design system engineers actually wanted to use.",
    sections: [
      {
        heading: "Why adoption was the real problem",
        body: [
          "An earlier attempt at a design system had good components but low adoption — engineers found it faster to build their own than to figure out how to use what existed. I treated this as an adoption problem first and a component-quality problem second.",
        ],
      },
      {
        heading: "Designing the system, and the system for shipping it",
        body: [
          "I paired with a senior engineer for the entire project, co-designing every component's API alongside its visual design so implementation friction stayed low. We shipped in thin vertical slices — one component, documented and adopted in a real feature, before moving to the next — instead of a big upfront library.",
          "I also set up a lightweight contribution process and office hours so other designers and engineers could propose additions, which turned the system into something teams felt ownership over rather than a mandate from above.",
        ],
      },
    ],
    outcomes: [
      "Component adoption rose from ~30% to 92% across five product teams",
      "New feature UI build time dropped by an estimated 35%",
      "System now maintained by a rotating group of 3 engineers and 2 designers",
    ],
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
