export interface MindGameItem {
  title: string;
  cat: 'strategy' | 'technical' | 'leadership';
  focus: string;
  fit: string;
  desc: string;
}

export interface MonumentItem {
  name: string;
  tag: string;
  desc: string;
  img?: string;
}

export interface ItineraryDay {
  key: '1' | '2' | '3' | 'ext';
  tabLabel: string;
  title: string;
  items: string[];
}

export const IMMERSION_HERO = {
  eyebrow: 'Institutional Experiential Learning • New Delhi',
  headline: 'Where academic theory meets real-world execution.',
  lead: 'InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi—combining live market challenges, strategic mind games, and structured behavioural observation.',
  stats: [
    { label: 'Duration', value: '2–7 Days (Flexible)' },
    { label: 'Cohort Size', value: '20+ Students' },
    { label: 'Location', value: 'New Delhi' },
    { label: 'Starting From', value: '₹3,000 / student / day' },
  ],
  tagline: 'Practical Learning • Real-World Exposure • Personal Growth — Customizable per department',
  photos: [
    {
      src: '/assets/immersion/imm_0.jpeg',
      alt: 'University students collaborating in an experiential leadership workshop',
    },
    {
      src: '/assets/immersion/imm_1.jpeg',
      alt: 'Student delivering a persuasive business pitch on stage',
    },
    {
      src: '/assets/immersion/imm_2.jpeg',
      alt: 'Students strategizing outdoors during the Real Delhi Market Challenge',
    },
    {
      src: '/assets/immersion/imm_3.jpeg',
      alt: 'Students solving strategic mind games and sealed briefs',
    },
    {
      src: '/assets/immersion/imm_4.jpeg',
      alt: 'University students at an acoustic live music evening and awards celebration',
    },
  ],
};

export const IMMERSION_PEDAGOGY = {
  kicker: '01 — Pedagogical Architecture',
  title: 'Designed for Deans, IQAC & Placement Cells',
  subtitle:
    'Every module follows a four-stage experiential learning cycle—ensuring students do not merely participate in activities, but internalize habits of leadership and rigour.',
  stages: [
    {
      num: '01',
      title: 'Applied Simulation',
      desc: 'Students navigate ambiguous briefs, live markets, and constrained resources.',
    },
    {
      num: '02',
      title: 'Facilitated Debrief',
      desc: 'External trainers dissect decision-making, biases, and team dynamics after each round.',
    },
    {
      num: '03',
      title: '360° Observation',
      desc: 'Continuous tracking of leadership, composure, and analytical clarity beyond grades.',
    },
    {
      num: '04',
      title: 'Faculty Insights',
      desc: 'Partner institutions receive a qualitative cohort summary of strengths and growth areas.',
    },
  ],
  competenciesSubtitle: 'Calibrated for Management, Engineering, Law & Liberal Arts cohorts',
  competencies: [
    'Leadership & Decision-Making',
    'Teamwork & Collaboration',
    'Critical Thinking & Logic',
    'Communication & Negotiation',
    'Creativity & Innovation',
    'Adaptability & Composure',
    'Entrepreneurial Initiative',
    'Analytical & Data Reasoning',
    'Digital & Technical Fluency',
    'Ethical Judgement',
    'Executive Stage Presence',
    'Crisis & Resource Management',
  ],
};

export const IMMERSION_WORKSHOPS = {
  kicker: '02 — Workshops & Performance Arenas',
  title: 'High-Accountability Stages',
  subtitle:
    'Expert-led sessions on Personality Development, Youth Empowerment, Soft Skills, and Personal Effectiveness paired with competitive formats:',
  items: [
    {
      title: 'Personality & Leadership Workshops',
      desc: 'Expert-led sessions with external trainers focused on self-awareness and executive presence.',
    },
    {
      title: 'AdMack',
      desc: 'Transform an unexpected product brief into a persuasive, high-impact advertising campaign.',
    },
    {
      title: 'Business Pitch',
      desc: 'Convert a raw concept into a structured, defensible business pitch under time constraints.',
    },
    {
      title: 'The Spotlight Arena & Creative Showdown',
      desc: 'Spontaneous public speaking on stage alongside unconventional team execution challenges.',
    },
  ],
  assessmentKicker: 'Assessment System',
  assessmentTitle: 'Individual Tracking & InteractUp Credits',
  assessmentDesc:
    'Participants are observed across behavioural dimensions beyond classroom exams. Performance across every round earns InteractUp Credits — our exclusive fictional currency driving strategic resource allocation, accountability, and final honours.',
  assessmentDimensions: [
    'Leadership & Ownership',
    'Confidence & Expression',
    'Initiative & Risk-Taking',
    'Emotional Intelligence',
    'Negotiation & Tact',
    'Pressure Decisions',
    'Team Accountability',
    'Final Standings & Awards',
  ],
};

export const IMMERSION_MARKET_CHALLENGE = {
  kicker: '03 — Flagship Field Simulation',
  title: 'The Real Delhi Market Challenge',
  desc: 'Teams receive a starting seed amount and are challenged to multiply its value through real-world tasks in a live market environment—applying unit economics, customer discovery, technical problem-solving, and live negotiation.',
  skills: [
    'Entrepreneurial Opportunity Spotting',
    'Quantitative Pricing & Margins',
    'Live Stakeholder Negotiation',
    'Resource & Capital Optimisation',
    'Customer & Market Discovery',
    'Digital & Pitch Analytics',
  ],
};

export const IMMERSION_MIND_GAMES: MindGameItem[] = [
  {
    title: 'The Sealed Brief',
    cat: 'strategy',
    focus: 'Information-Based Strategy',
    fit: 'All Disciplines',
    desc: 'Teams decode incomplete briefs under shifting constraints to formulate a coherent, defensible strategy.',
  },
  {
    title: 'Blind Commander',
    cat: 'leadership',
    focus: 'Communication & Coordination',
    fit: 'Management & Engineering',
    desc: 'Tests clarity, trust, and precision when operational instructions must flow without direct visual contact.',
  },
  {
    title: 'Survival Simulation',
    cat: 'strategy',
    focus: 'Resource Management',
    fit: 'All Disciplines',
    desc: 'Forces rapid prioritisation of scarce assets when every allocation carries an immediate trade-off.',
  },
  {
    title: 'Build Under Pressure',
    cat: 'technical',
    focus: 'Creative & Technical Execution',
    fit: 'Engineering & Design',
    desc: 'Combines rapid ideation with hands-on structural or workflow prototyping against a ticking clock.',
  },
  {
    title: 'The Great Negotiation',
    cat: 'leadership',
    focus: 'Strategic Decision-Making',
    fit: 'Management, Law & Policy',
    desc: 'Multi-party negotiation where teams balance competition, alliances, and InteractUp Credits.',
  },
  {
    title: 'The Final Code',
    cat: 'strategy',
    focus: 'Observation & Logic',
    fit: 'All Disciplines',
    desc: 'High-stakes analytical puzzle requiring sharp observation, pattern recognition, and teamwork.',
  },
  {
    title: 'The Market Pulse',
    cat: 'technical',
    focus: 'Quantitative & Pricing',
    fit: 'Commerce & Management',
    desc: 'Data-driven market simulation testing unit economics, demand forecasting, and margin strategy.',
  },
  {
    title: 'Digital & Tech Sprint',
    cat: 'technical',
    focus: 'Applied Technical Thinking',
    fit: 'Computer Science & STEM',
    desc: 'Teams architect a rapid digital workflow or AI-assisted solution for a real urban challenge.',
  },
  {
    title: 'Crisis Room Simulation',
    cat: 'leadership',
    focus: 'Crisis Leadership',
    fit: 'Management & Media',
    desc: 'Simulated PR, operational, and stakeholder emergencies requiring calm, decisive action.',
  },
  {
    title: 'Boardroom Ethics Dilemma',
    cat: 'leadership',
    focus: 'Ethical Judgement',
    fit: 'Law, Policy & MBA',
    desc: 'Evaluates principled decision-making when commercial incentives clash with stakeholder trust.',
  },
];

export const DELHI_FEATURED_MONUMENTS: MonumentItem[] = [
  {
    name: 'India Gate',
    tag: 'National Landmark',
    desc: 'Iconic civic monument along Kartavya Path offering historical context and evening reflection.',
    img: '/assets/immersion/imm_5.jpeg',
  },
  {
    name: 'Qutub Minar',
    tag: 'UNESCO World Heritage',
    desc: "12th-century sandstone tower and archaeological complex showcasing Delhi's architectural evolution.",
    img: '/assets/immersion/imm_6.jpeg',
  },
  {
    name: "Humayun's Tomb",
    tag: 'UNESCO World Heritage',
    desc: 'Celebrated Mughal garden-tomb architecture providing rich historical and design perspective.',
    img: '/assets/immersion/imm_7.jpeg',
  },
  {
    name: 'Lotus Temple',
    tag: 'Architectural Icon',
    desc: 'Expressionist white marble landmark surrounded by reflecting pools and quiet landscaped grounds.',
    img: '/assets/immersion/imm_8.jpeg',
  },
  {
    name: 'Red Fort (Lal Qila)',
    tag: 'UNESCO World Heritage',
    desc: "Historic Mughal citadel and national symbol of India's heritage (subject to itinerary timing).",
    img: '/assets/immersion/imm_9.jpeg',
  },
];

export const DELHI_MORE_PLACES: MonumentItem[] = [
  {
    name: 'Connaught Place',
    tag: 'Commercial Hub',
    desc: 'Premier business, retail, and architectural centre in the heart of New Delhi.',
  },
  {
    name: 'Janpath Market',
    tag: 'Street Market',
    desc: 'Vibrant street-market environment ideal for real-world negotiation and observation.',
  },
  {
    name: 'Pradhanmantri Sangrahalaya',
    tag: 'Intellectual Hub',
    desc: 'Interactive national museum chronicling modern Indian governance and leadership.',
  },
  {
    name: 'National Museum',
    tag: 'Cultural Archive',
    desc: 'Curated galleries spanning five millennia of art, history, and civilisational heritage.',
  },
  {
    name: 'Dilli Haat',
    tag: 'Craft & Enterprise',
    desc: 'Open-air craft bazaar showcasing regional artisans, micro-enterprise, and culinary diversity.',
  },
  {
    name: 'Lodhi Garden',
    tag: 'Heritage Park',
    desc: '15th-century architectural park suited to outdoor reflection and group engagement.',
  },
  {
    name: 'Purana Qila & Rajghat',
    tag: 'Historical Circuit',
    desc: "Additional heritage and memorial destinations tailored to your department's focus.",
  },
];

export const IMMERSION_EVENINGS = {
  title: 'Live Music, Jam & Grand Finale',
  items: [
    'Live Singer & Jamming: Invited artist performance followed by an interactive student sing-along.',
    'Open-Stage Showcase: Informal platform for student expression and cross-team bonding.',
    'Grand Finale & Awards: Recognition of standout performers and InteractUp Credit honours.',
  ],
  pathwaysTitle: 'Post-Immersion Pathways',
  pathways: [
    'International Youth Summit (Dec Edition): Global themes, discussions, and cross-university collaboration.',
    "Special Winners' Arena: Top performers compete alongside winners from other InteractUp platforms.",
  ],
  footnote: 'Subject to respective event eligibility & selection.',
};

export const IMMERSION_ITINERARY: ItineraryDay[] = [
  {
    key: '1',
    tabLabel: 'Day 1',
    title: 'Day 1 — Arrival, Workshops & Market Kickoff',
    items: [
      'Early-morning arrival in New Delhi & accommodation check-in',
      'Orientation, icebreakers, and introductory team-building challenges',
      'Expert-led interactive workshop & personality-based activities',
      'Strategic competitions and initial Real Delhi Market Challenge',
      'Evening live singer performance with interactive jamming session',
    ],
  },
  {
    key: '2',
    tabLabel: 'Day 2',
    title: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
    items: [
      'Practical market-based challenge execution & team competitions',
      'Curated mind games, technical sprints, and decision-making arenas',
      'Guided Delhi sightseeing & city exposure across key landmarks',
      'Open-stage student talent showcase & fun performances',
      'Grand Finale closing ceremony with awards, prizes & InteractUp Credits',
    ],
  },
  {
    key: '3',
    tabLabel: 'Day 3 (Standard Check-Out)',
    title: 'Day 3 — Morning Check-Out (For 2-Day Cohorts)',
    items: [
      'Accommodation check-out by 11:00 AM',
      'Group departure with faculty cohort debrief and post-immersion pathways',
    ],
  },
  {
    key: 'ext',
    tabLabel: 'Extendable Days (Day 3–7+)',
    title: 'Extendable Days (Day 3 to Day 7+) — Deep Immersion Modules',
    items: [
      'Corporate, startup, or NCR industry visits tailored to your academic department',
      'Extended multi-round hackathons, policy debates, or quantitative case competitions',
      'Additional Delhi cultural & intellectual circuits (Pradhanmantri Sangrahalaya, National Museum, Dilli Haat)',
      'Final-day Grand Finale, faculty feedback debrief, and departure',
    ],
  },
];

export const IMMERSION_COVERAGE = [
  'Student accommodation arrangements',
  'Meals throughout the programme',
  'Structured immersion & market challenges',
  'Expert-led workshops & facilitators',
  'Behavioural tracking & InteractUp Credits',
  'Curated mind games & technical sprints',
  'Guided Delhi sightseeing itinerary',
  'On-ground coordination & all materials',
];

export const IMMERSION_OUTCOMES = [
  '01. Stronger confidence & public communication',
  '02. Practical teamwork & leadership',
  '03. Sharper analytical decision-making',
  '04. Adaptability in unfamiliar environments',
  '05. Entrepreneurial & quantitative thinking',
  '06. Clear awareness of personal strengths',
  '07. Cross-campus & metropolitan exposure',
  '08. Access to future summits & arenas',
];
