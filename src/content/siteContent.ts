export interface InitiativeItem {
  id: string;
  name: string;
  kicker: string;
  category: 'soft' | 'hard' | 'exec' | 'community';
  categoryLabel: string;
  desc: string;
  image: string;
  applyUrl?: string;
  cost?: string;
  duration?: string;
  details?: string;
  benefits?: string;
  quizMatchCategories?: string[];
}

export interface LiveProjectTrack {
  key: string;
  label: string;
  status: string;
  cohort: string;
  title: string;
  desc: string;
  cities: string[];
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  category: 'videos' | 'talks' | 'battles' | 'workshops';
  tag: string;
  title: string;
  desc: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  tenure: string;
  desc: string;
  trait: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_LINKS = {
  teamLogin: 'https://interactup.in/#team',
  whatsappOfficial: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappNumber: '918383848516',
  whatsappDirect: 'https://wa.me/918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  connectCircleForm: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  fluencyForm: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  linkedinBrandingUrl: 'https://lnkd.in/dD9iUi76',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
  blueprintSyndicateForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  theatreForm: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  professionalsMeetupsForm: 'https://forms.gle/VrsZXdP883nYTSEh6',
  professionalsCorporateForm: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
};

export const HERO_CONTENT = {
  eyebrow: 'Global & Pan-India Community • 6,000+ Members • 45+ Campuses',
  headline: "YOU DON'T HAVE TO BE GREAT TO START, BUT YOU HAVE TO START TO BE GREAT.",
  subheadline:
    'A 100% free global public speaking & leadership community built for students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and founders to conquer stage fear, master impromptu speaking and debates, execute live industry projects, and connect worldwide.',
  primaryCta: 'Find Your Circle',
  memberIndicator: '6,000+ Community Members',
  entryPaths: [
    {
      id: 'student',
      title: 'For Students',
      subtitle: 'Free Clubs & Debates',
      target: 'initiatives',
      description:
        'Leadership skills, future-ready skills, CV building & interview prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
    },
    {
      id: 'college',
      title: 'For Colleges',
      subtitle: 'Campus Chapters',
      target: 'partners',
      description:
        'Partner with our National Committees to bring verified campus visibility, student-support R&D, live industry projects, curated internships, and international delegation pathways directly to students across every academic stream on your campus.',
    },
    {
      id: 'professional',
      title: 'Professionals & Founders',
      subtitle: 'Networking & Launchpad',
      target: '#live-projects',
      description:
        'Domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, startup summits, pitching competitions, and pan-India live industry execution.',
    },
    {
      id: 'companies',
      title: 'For Companies & Brands',
      subtitle: 'Audits & Brand Campaigns',
      target: 'partners',
      description:
        'Execute Mystery Audits, Fixed Asset & Stock Audits, Pan-India Market Research, Campus Activations, and Managed Corporate Competitions across 45+ cities.',
    },
  ],
  heroSlides: [
    {
      question: 'Pan-India City Meetups & Networking',
      sub: 'Authentic offline and online chapters uniting students and working professionals across academic streams.',
      image: '/assets/immersion/imm_0.jpeg',
    },
    {
      question: 'Campus Chapters & Global Pathways',
      sub: 'Bringing peer leadership circles, international delegations, and interdisciplinary projects to 45+ campuses.',
      image: '/assets/immersion/imm_2.jpeg',
    },
    {
      question: 'Cultural Evenings & Open Stage Forums',
      sub: 'Build stage confidence and authentic bonds through open stage nights, discussions, and community mixers.',
      image: '/assets/immersion/imm_4.jpeg',
    },
    {
      question: 'University Experiential Immersions',
      sub: 'Multi-day corporate field challenges, strategic mind games, and market simulations in New Delhi.',
      image: '/assets/immersion/imm_3.jpeg',
    },
  ],
};

export const ACTIVE_COMPETITIONS = [
  {
    id: 'debate-impromptu',
    title: 'Impromptu debates & Stage Presence',
    badge: 'Active Competition',
    desc: 'Ditch the stage fright! Register for this quick, fun impromptu speaking challenge. Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. 100% friendly and supportive.',
    link: SITE_LINKS.whatsappOfficial,
  },
  {
    id: 'wellness-mixer',
    title: 'Connect Circle Wellness Mixer',
    badge: 'Live Workshop',
    desc: 'Looking to make authentic friends? Jump into our next curated wellness session! Share stories, play bonding games, and connect with people who support your mental health and soft-skills goals.',
    link: SITE_LINKS.connectCircleForm,
  },
  {
    id: 'casing-nutrients',
    title: 'Collaborative Soft Skills Casing Challenge',
    badge: 'Ongoing Challenge',
    desc: 'Solve practical business and social problems in friendly groups of 3. Excellent for learning team leadership, building active communication skills, and gaining confident collaboration experience.',
    link: SITE_LINKS.whatsappOfficial,
  },
];

export const WORK_PROMISE = {
  eyebrow: 'OUR WORK PROMISE',
  title: 'DEVELOPMENT & HAPPINESS',
  subtitle:
    'Dedicated pathways built to accelerate career readiness, real-world execution, and authentic growth for every member.',
  pillars: [
    {
      audience: 'Students',
      headline: 'Leadership, Careers & Real Execution',
      detail:
        'Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
    },
    {
      audience: 'Working Professionals',
      headline: 'Domain Circles, Wealth & Meetups',
      detail:
        'Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.',
    },
    {
      audience: 'Startups & Builders',
      headline: 'Funding, Summits & Global Testing Ground',
      detail:
        'Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.',
    },
  ],
};

export const STATS_BAR = [
  { value: '6,000+', label: 'Community Members', sub: 'Pan-India' },
  { value: '45+', label: 'Campus Chapters & Reach', sub: 'Universities & colleges' },
  { value: 'Live Projects', label: 'Field Audits, Research & Campus Drives', sub: 'Pan-India Execution' },
  { value: 'National Competitions', label: 'Case Leagues & Debates', sub: 'Weekly Showcases' },
  { value: 'Internships', label: 'Freelancing Pathways', sub: 'Career Readiness' },
  { value: 'Global Meets', label: 'International Monthly Meets', sub: 'Cross-border Dialogue' },
  { value: 'Startup Lab', label: 'Pitching & Idea Testing Ground', sub: 'Co-founder Matching' },
  { value: 'AI & Career', label: 'AI Updates & Career Readiness', sub: 'Peer Learning' },
];

export const LIVE_PROJECTS_CITIES = [
  {
    name: 'Delhi NCR',
    x: 37,
    y: 27,
    role: 'Flagship Immersions & Mystery Audits',
    highlights: 'University Immersion Programs, Market Sprints & Corporate Audits',
  },
  {
    name: 'Mumbai',
    x: 24,
    y: 59,
    role: 'Financial Audits & Brand Activations',
    highlights: 'Mystery Audits, Stock Reconciliation & Corporate Case Leagues',
  },
  {
    name: 'Bengaluru',
    x: 39,
    y: 77,
    role: 'City Chapter Mixer & Tech Research',
    highlights: 'Connect Circle Meetups, Startup Launchpad & Market Surveys',
  },
  {
    name: 'Pune',
    x: 28,
    y: 63,
    role: 'Campus Chapters & Field Research',
    highlights: 'Youth Consumer Insights & Fixed Asset Verification',
  },
  {
    name: 'Kolkata',
    x: 69,
    y: 46,
    role: 'Eastern Hub & Debate Chapters',
    highlights: 'Stock Audits, Parliamentary Debates & Campus Drives',
  },
  {
    name: 'Tier-2/3 Hubs',
    x: 49,
    y: 44,
    role: '45+ Cities Pan-India Execution',
    highlights: 'Equal Expression Fellowship & Primary Field Audits Across India',
  },
];

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    key: 'mystery-audit',
    label: 'Mystery Audit',
    status: 'Past Live Project • Pan-India',
    cohort: 'Pan-India Multidisciplinary Cohort',
    title: 'Mystery Audit',
    desc: 'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    key: 'fixed-asset-audit',
    label: 'Fixed Asset Audit',
    status: 'Past Live Project',
    cohort: 'Pan-India Operations Cohort',
    title: 'Fixed Asset Audit',
    desc: 'Physical asset verification, tagging & location reconciliation executed across commercial facilities and distributed partner branches.',
    cities: ['Delhi NCR', 'Mumbai', 'Pune', 'Tier-2/3 Hubs'],
  },
  {
    key: 'stock-audit',
    label: 'Stock Audit',
    status: 'Past Live Project',
    cohort: 'Pan-India Retail & Warehouse Cohort',
    title: 'Stock Audit',
    desc: 'Warehouse & retail physical inventory verification with structured variance documentation and fast turnaround.',
    cities: ['Mumbai', 'Bengaluru', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    key: 'market-research',
    label: 'Pan-India Market & Youth Research',
    status: 'Pan-India Live Project Track',
    cohort: 'Pan-India Insights Teams',
    title: 'Pan-India Market & Youth Research',
    desc: 'Structured primary field surveys, retail shelf-checks, competitor benchmarking, and authentic Gen-Z / campus consumer insights gathered across Tier-1, Tier-2 & Tier-3 cities.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    key: 'campus-activation',
    label: 'Campus Activation & Youth Awareness',
    status: 'Pan-India Live Project Track',
    cohort: 'National Corporate & Skill Teams',
    title: 'Campus Activation & Youth Awareness',
    desc: 'High-trust youth awareness campaigns, campus ambassador sprints, product sampling, and interactive workshops reaching 6,000+ community members across premier Indian colleges.',
    cities: ['Delhi NCR', 'Bengaluru', 'Pune', 'Tier-2/3 Hubs'],
  },
  {
    key: 'managed-competitions',
    label: 'Corporate Collaborations & Competitions',
    status: 'Pan-India Live Project Track',
    cohort: 'Turnkey Competition Operations',
    title: 'Managed Corporate Competitions',
    desc: 'End-to-end execution of flagship national case challenges, pitch battles, and talent scouting contests—from problem design and campus outreach to industry jury panels.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Kolkata'],
  },
];

export const INITIATIVES_LIST: InitiativeItem[] = [
  {
    id: 'core-community',
    name: 'Core Student Community',
    kicker: 'Mock Interviews & Contests',
    category: 'soft',
    categoryLabel: 'Soft Skills & Stage',
    desc: 'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    image: '/assets/initiatives/core-community.jpg',
    applyUrl: SITE_LINKS.whatsappOfficial,
    cost: 'Free',
    duration: 'Ongoing',
  },
  {
    id: 'professionals',
    name: 'InteractUp Professionals',
    kicker: 'Networking & Career Moves',
    category: 'hard',
    categoryLabel: 'Hard Skills & Careers',
    desc: 'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    image: '/assets/initiatives/professionals.jpg',
    applyUrl: SITE_LINKS.professionalsMeetupsForm,
    cost: 'Free',
    duration: 'Monthly Meetups',
  },
  {
    id: 'fluency-sessions',
    name: 'Fluency & Weekend Sessions',
    kicker: 'Soft & Interpersonal Skills',
    category: 'soft',
    categoryLabel: 'Soft Skills & Stage',
    desc: 'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    image: '/assets/initiatives/fluency.jpg',
    applyUrl: SITE_LINKS.fluencyForm,
    cost: 'Free Coaching',
    duration: 'Weekly batches',
    details:
      'Conquer speaking anxiety in structured impromptu debates. Batch size is strictly limited to 4 participants to ensure highly personalized diagnostic feedback.',
    benefits:
      '3 intensive training slots (Mon, Wed, Fri), impromptu speaking games, active body language tutoring, verified winner badges.',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    kicker: 'Valuations, AI & Strategy',
    category: 'hard',
    categoryLabel: 'Hard Skills & Careers',
    desc: 'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    image: '/assets/initiatives/mind-nutrients.jpg',
    applyUrl: SITE_LINKS.mindNutrientsForm,
    cost: 'Invite Only',
    duration: 'Weekly Sessions',
    details:
      'Close-knit learning circles of 6-7 members. Every week, each member studies a new concept and teaches it in 10 minutes, forcing rapid upskilling.',
    benefits:
      'Fast-track 6 complex topics in 1 hour weekly, refine presentation skills, practice structuring thoughts, build lifelong intellectual bonds.',
  },
  {
    id: 'live-projects',
    name: 'Live Projects',
    kicker: 'Audits, Research & Corporate',
    category: 'exec',
    categoryLabel: 'Execution & Startups',
    desc: 'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    image: '/assets/initiatives/live-projects.jpg',
    applyUrl: `${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent('Hi! I want to explore InteractUp Live Projects.')}`,
    cost: 'Pan-India Track',
    duration: 'Assignment-based',
  },
  {
    id: 'inspire-talk',
    name: 'InspireTalk (Leadership)',
    kicker: 'Leaders & Founders',
    category: 'hard',
    categoryLabel: 'Hard Skills & Careers',
    desc: 'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    image: '/assets/initiatives/inspire-talk.jpg',
    applyUrl: SITE_LINKS.whatsappOfficial,
    cost: 'Free',
    duration: 'Scheduled Talks',
  },
  {
    id: 'theatre-group',
    name: 'Theatre Group',
    kicker: 'Stage Acting & Expression',
    category: 'soft',
    categoryLabel: 'Soft Skills & Stage',
    desc: 'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    image: '/assets/initiatives/theatre-group.jpg',
    applyUrl: SITE_LINKS.theatreForm,
    cost: 'Free',
    duration: 'Weekend practice',
    details:
      'Open for absolute beginners. Practice creative expression, verbal projection, and interactive storytelling through virtual script-reading rounds.',
    benefits:
      'Virtual script workshops, creative performance rounds, body language exercises, a fun and welcoming community of creatives.',
  },
  {
    id: 'linkedin-branding',
    name: 'LinkedIn Personal Branding',
    kicker: 'Profile & Audience Growth',
    category: 'hard',
    categoryLabel: 'Hard Skills & Careers',
    desc: 'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    image: '/assets/initiatives/linkedin-branding.jpg',
    applyUrl: SITE_LINKS.linkedinBrandingUrl,
    cost: 'Paid (2500 Rs)',
    duration: 'Lifetime Access',
    details:
      'Unlock weekly content prompts, profile audit directories, and organic amplification lists. Requires mutual support and zero-jealousy engagement.',
    benefits:
      'Organic feed boosting support, detailed profile header audits, algorithm updates, joint mastermind sessions, lifetime career alliances.',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate',
    kicker: 'Build & Test New Ideas',
    category: 'exec',
    categoryLabel: 'Execution & Startups',
    desc: 'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    image: '/assets/initiatives/blueprint-syndicate.jpg',
    applyUrl: SITE_LINKS.blueprintSyndicateForm,
    cost: 'Free Partner Program',
    duration: 'Execution-based',
    details:
      'Hands-on team ownership. Dive deep into project management, team leading, visual marketing, and operations design.',
    benefits:
      'Direct core-team operations experience, premium portfolio-building projects, leadership mentorship, shaping grassroots community growth.',
  },
  {
    id: 'startup-group',
    name: 'Start-Up Group',
    kicker: 'Funding Expos & Summits',
    category: 'exec',
    categoryLabel: 'Execution & Startups',
    desc: 'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    image: '/assets/initiatives/startup-group.jpg',
    applyUrl: `${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent("Hi! I'm interested in joining the InteractUp Start-Up Group.")}`,
    cost: 'Free',
    duration: 'Weekly check-ins',
    details:
      'Commit to testing your ideas in real time. Brainstorm marketing strategies, build minimum viable products, and get support from fellow builders.',
    benefits:
      'Mentorship directories, fundraising strategy worksheets, co-founder matchmaker, active operational accountability partners.',
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    kicker: 'Friendships & Wellbeing',
    category: 'community',
    categoryLabel: 'Wellness & Global',
    desc: 'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    image: '/assets/initiatives/connect-circle.jpg',
    applyUrl: SITE_LINKS.connectCircleForm,
    cost: 'Free',
    duration: 'Bi-weekly',
    details:
      'Curated batches of 10-12 peers sharing university experiences, life bottlenecks, and weekly wins in a safe, judgment-free virtual circle. Designed for mental wellness.',
    benefits:
      'Curated peer connects, bi-weekly online wellness catch-ups, offline social meetups, lifetime supportive friendships, 100% free.',
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social',
    kicker: 'Schools & Community Care',
    category: 'community',
    categoryLabel: 'Wellness & Global',
    desc: 'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    image: '/assets/initiatives/interactup-social.jpg',
    applyUrl: SITE_LINKS.whatsappOfficial,
    cost: 'Free Impact Group',
    duration: 'Monthly projects',
    details:
      'Join young changemakers to drive tangible positive impacts. Address local challenges while building deep empathy and leadership values.',
    benefits: 'Local volunteer chapters, leadership roles, organic networking, certified community welfare badges.',
  },
  {
    id: 'interactup-international',
    name: 'InteractUp International',
    kicker: 'Global Delegates & Summits',
    category: 'community',
    categoryLabel: 'Wellness & Global',
    desc: 'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    image: '/assets/initiatives/interactup-international.jpg',
    applyUrl: SITE_LINKS.whatsappOfficial,
    cost: 'Free Global Network',
    duration: 'Monthly Meets',
  },
];

export const CAMPUS_BENEFITS = [
  {
    kicker: 'Skill & Leadership',
    title: 'Campus Competitions',
    desc: 'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
  },
  {
    kicker: 'Campus R&D',
    title: 'Research & Development (R&D) Integration',
    desc: 'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
  },
  {
    kicker: 'Campus Impact',
    title: 'Campus Live Projects',
    desc: 'Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.',
  },
  {
    kicker: 'Career Pathways',
    title: 'Campus Internships',
    desc: 'Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.',
  },
  {
    kicker: 'Global Delegates',
    title: 'International Delegation Exposure',
    desc: 'InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.',
  },
  {
    kicker: 'Flagship Immersions',
    title: 'Campus Immersion Programs',
    desc: 'Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.',
  },
  {
    kicker: 'Disclosed to Partner Colleges',
    title: 'Many Other Evolving Benefits',
    desc: 'Many other benefits that come up from time to time, given to and disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out.',
  },
];

export const SPEAKER_BOOTH_TOPICS = [
  'Why pineapple on pizza is a masterclass in corporate casing strategy',
  'How to explain LinkedIn personal branding to your traditional grandmother',
  'Should standard university degrees be replaced by startup casing chapter matches?',
  'Why making friends at a wellness lounge beats transactional professional networking',
  'How impromptu public speaking conquered my stage fear in less than 3 days',
  'The operations strategy behind running a viral virtual Gen-Z community hub',
  'Why soft skills and emotional wellness are the ultimate modern hard skills',
  'If you had to launch a startup with the peer sitting next to you, what would you co-create?',
  'Why students across every branch should dump transactional card-swapping for authentic wellness chapter circles',
  'How modern theatre and script-reading help builders overcome speaking anxiety',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'mock_press_samay',
    type: 'video',
    src: 'https://interactup.in/assets/gallery/mock_press_samay.mp4',
    category: 'videos',
    tag: 'Reels & Clips',
    title: 'Mock Press: Samay Raina Simulation',
    desc: 'A highly entertaining mock press session demonstrating confident humor, body language, and spontaneous speech skills.',
  },
  {
    id: 'mock_press_rahul',
    type: 'video',
    src: 'https://interactup.in/assets/gallery/mock_press_rahul.mp4',
    category: 'videos',
    tag: 'Reels & Clips',
    title: 'Mock Press: Rahul Gandhi Simulation',
    desc: 'An incredible mock press event where student builders roleplay press conferences under extreme cross-examination.',
  },
  {
    id: 'jam_reel_1',
    type: 'video',
    src: 'https://interactup.in/assets/gallery/jam_reel_1.mp4',
    category: 'videos',
    tag: 'Reels & Clips',
    title: 'Reel: JAM 2.0 Speaking Clash',
    desc: 'High-energy visual recap of student builders crushing stage anxiety in 60-second impromptu games.',
  },
  {
    id: 'jam_reel_2',
    type: 'video',
    src: 'https://interactup.in/assets/gallery/jam_reel_2.mp4',
    category: 'videos',
    tag: 'Reels & Clips',
    title: 'Reel 2: JAM 2.0 Speaking Clash',
    desc: 'Fast-paced Just A Minute (JAM) rounds showcasing rapid upskilling and stage presence.',
  },
  {
    id: 'inspire_agam',
    type: 'image',
    src: '/assets/gallery/inspire_agam.webp',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Inspire Talk: Agam Agarwal',
    desc: 'Tech Lead Agam Agarwal shares keys to scaling operations and cracking software mastermind frameworks.',
  },
  {
    id: 'inspire_rajeev',
    type: 'image',
    src: '/assets/gallery/inspire_rajeev.webp',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Inspire Talk: Rajeev Tiwari',
    desc: 'VP-level strategic insights on leading teams, driving execution, and launching soft-skill growth hubs.',
  },
  {
    id: 'cfa_talk',
    type: 'image',
    src: '/assets/gallery/cfa_talk.webp',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: CA & CFA Elite',
    desc: 'An open masterclass exploring operational rigor and structured corporate problem-solving, welcoming learners across every stream.',
  },
  {
    id: 'volvo_talk',
    type: 'image',
    src: '/assets/gallery/volvo_talk.webp',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: HR Lead, Volvo India',
    desc: 'Deep dive into recruitment psychology, resume casing reviews, and building corporate communication value.',
  },
  {
    id: 'paytm_talk',
    type: 'image',
    src: '/assets/gallery/paytm_talk.webp',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: VP, Paytm',
    desc: 'Tech operations, scaling customer products, and starting up as early-stage Gen-Z builders.',
  },
  {
    id: 'darpan_talk',
    type: 'image',
    src: '/assets/gallery/darpan_talk.webp',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: Darpan Vashishtha',
    desc: 'Corporate career blueprints, imposter syndrome elimination, and structured personal branding strategies.',
  },
  {
    id: 'bain_talk',
    type: 'image',
    src: '/assets/gallery/bain_talk.webp',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: VP, Bain & Company',
    desc: 'Case interview frameworks, casing essentials, and operations mastery from a top-tier consulting leader.',
  },
  {
    id: 'speaking_battle_intense',
    type: 'image',
    src: '/assets/gallery/speaking_battle_intense.webp',
    category: 'battles',
    tag: 'Debates & Battles',
    title: 'Intense Speaking Battle',
    desc: 'A high-energy impromptu debating tournament designed to help students eliminate speaking anxiety.',
  },
  {
    id: 'speaking_battle',
    type: 'image',
    src: '/assets/gallery/speaking_battle.webp',
    category: 'battles',
    tag: 'Debates & Battles',
    title: 'Weekly Speaking Battle',
    desc: "Weekend active showcases where builders practice impromptu debates under Mrs. Shweta Shukla's coaching.",
  },
  {
    id: 'orators_arena',
    type: 'image',
    src: '/assets/gallery/orators_arena.webp',
    category: 'battles',
    tag: 'Debates & Battles',
    title: "The Orator's Arena Tournament",
    desc: 'Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback.',
  },
  {
    id: 'turncoat',
    type: 'image',
    src: '/assets/gallery/turncoat.webp',
    category: 'battles',
    tag: 'Debates & Battles',
    title: 'Turncoat Debate Challenge',
    desc: 'Impromptu turncoat round practice to boost mental agility and conquer stage fear in 3 days.',
  },
  {
    id: 'hustle_market',
    type: 'image',
    src: '/assets/gallery/hustle_market.webp',
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'Hustle & Market Masterclass',
    desc: 'Interactive marketing strategies, brand cases, and collaborative startup ideation check sheets.',
  },
  {
    id: 'cv_review',
    type: 'image',
    src: '/assets/gallery/cv_review.webp',
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'CV Review & Mock Interviews',
    desc: 'One-on-one resume feedback directories and casing nutrients to unlock top-tier jobs.',
  },
  {
    id: 'meetup_bangalore',
    type: 'image',
    src: '/assets/gallery/meetup_bangalore.webp',
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'Professional Meetup Bangalore',
    desc: 'Offline city networking mixer bringing students and professionals from every academic and career stream together in Bangalore.',
  },
  {
    id: 'startup_scaleup',
    type: 'image',
    src: '/assets/gallery/startup_scaleup.webp',
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'StartUp to ScaleUp: Satya Mehta',
    desc: 'Founding operations checklists, minimum viable products, and pitch frameworks for early-stage builders.',
  },
];

export const STREAK_LEVELS = [
  { name: 'Bronze 2', badge: 'Bronze Medal Level 2', tier: 'bronze' },
  { name: 'Bronze 1', badge: 'Bronze Medal Level 1', tier: 'bronze' },
  { name: 'Silver 2', badge: 'Silver Medal Level 2', tier: 'silver' },
  { name: 'Silver 1', badge: 'Silver Medal Level 1', tier: 'silver' },
  { name: 'Gold 2', badge: 'Gold Medal Level 2', tier: 'gold' },
  { name: 'Gold 1', badge: 'Gold Medal Level 1 (Max)', tier: 'gold' },
];

export const ANNOUNCEMENTS = [
  {
    tag: 'Documented Event · 13 Dec 2026',
    date: '13 December 2026',
    title: 'The Great Debate: Delimitation & Political Representation',
    desc: 'Closed parliamentary debate hosted by InteractUp where participants defended opposing arguments across multi-perspective rounds. Winner received an official certificate.',
    ctaLabel: 'View Events Archive',
    ctaUrl: '#initiatives',
  },
  {
    tag: 'Documented Event · 29 Nov 2026',
    date: '29 November 2026',
    title: 'Shark Tank: On-the-Spot Product Innovation Challenge',
    desc: 'Individual innovation challenge with a 5-minute product sprint and 3-minute live pitch, awarding a ₹1,000 cash prize and official participation certificates.',
    ctaLabel: 'Explore Initiatives',
    ctaUrl: '#initiatives',
  },
  {
    tag: 'Global Summit · Nov 2026',
    date: '15 November 2026',
    title: 'International Youth Summit 2026 & BRICS Diplomatic Championship',
    desc: 'Cross-border delegates and country delegations convened online under the judging of Deepak Shukla (Executive Director, BRICS CCI).',
    ctaLabel: 'Join Official WhatsApp',
    ctaUrl: SITE_LINKS.whatsappOfficial,
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'comm-megha',
    name: 'Megha',
    tenure: 'Tenure 2026 - 2027',
    desc: 'President',
    trait: 'Compassionate guide | Turning ideas into actions!',
    image: '/assets/images/committee/megha.webp',
  },
  {
    id: 'comm-nayna',
    name: 'Nayna',
    tenure: 'Tenure 2026 - 2027',
    desc: 'General Secretary',
    trait: 'Stoic | Levelheaded optimistic voice | Resolute leader',
    image: '/assets/images/committee/nayna.webp',
  },
  {
    id: 'comm-farahan',
    name: 'Farahan',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Curious Initiator | Vocal Visionary',
    image: '/assets/images/committee/farahan.webp',
  },
  {
    id: 'comm-nishita',
    name: 'Nishita',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Driven Dreamer | Articulate Organizer',
    image: '/assets/images/committee/nishita.webp',
  },
  {
    id: 'comm-indhuja',
    name: 'Indhuja',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Dynamic Explorer | Tech Catalyst',
    image: '/assets/images/committee/indhuja.webp',
  },
  {
    id: 'comm-deven',
    name: 'Deven',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Resourceful Strategist | Inspiring Collaborator',
    image: '/assets/images/committee/deven.webp',
  },
  {
    id: 'comm-sai',
    name: 'Sai',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Meticulous Planner | Operational Anchor',
    image: '/assets/images/committee/sai.webp',
  },
  {
    id: 'comm-ananya',
    name: 'Ananya',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Eloquent Communicator | Community Builder',
    image: '/assets/images/committee/ananya.webp',
  },
  {
    id: 'comm-somyaditya',
    name: 'Somyaditya',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Proactive Networker | Growth Catalyst',
    image: '/assets/images/committee/somyaditya.webp',
  },
  {
    id: 'comm-vedika',
    name: 'Vedika',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Empathetic Mentor | Creative Thinker',
    image: '/assets/images/committee/vedika.webp',
  },
  {
    id: 'comm-ankur',
    name: 'Ankur',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Dedicated Student Leader | Empowering Peers',
    image: '/assets/images/logo.png',
  },
  {
    id: 'comm-tauheed',
    name: 'Tauheed',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Active Contributor | Youth Engagement Catalyst',
    image: '/assets/images/logo.png',
  },
  {
    id: 'comm-dhruv',
    name: 'Dhruv',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Strategic Thinker | Initiative Driver',
    image: '/assets/images/logo.png',
  },
  {
    id: 'comm-nikhil',
    name: 'Nikhil',
    tenure: 'Tenure 2026 - 2027',
    desc: 'Core Member',
    trait: 'Energetic | People-oriented | Cultivated mind',
    image: '/assets/images/committee/nikhil.webp',
  },
];

export const COMMITTEE_BENEFITS = [
  {
    kicker: 'Onboarding Credential',
    title: 'Official Executive Offer Letter',
    desc: 'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, executive role, and community credentials.',
    meta: 'Issued on formal corporate stationery',
  },
  {
    kicker: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    desc: 'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with a verifiable verification code.',
    meta: 'Includes verifiable credential code',
  },
  {
    kicker: "Founder's Office",
    title: 'Letter of Recommendation (LOR)',
    desc: 'Bespoke executive reference letter signed by Founders & Board of Directors for university admissions, venture grants, and leadership roles. Authored strictly based on your performance, initiative, and appreciation standing during tenure.',
    meta: 'Signed by Founders & Board',
  },
  {
    kicker: 'Lifetime Access',
    title: 'InteractUp Executive Alum Guild',
    desc: 'Lifetime VIP access to our closed executive alumni directory, senior corporate mentors, venture capital syndicates, and private alumni mixers worldwide.',
    meta: 'Post-tenure executive network',
  },
  {
    kicker: '20-Year Sovereign Board Fund',
    title: 'Board Share & 20-Year Profit Endowment',
    desc: 'Receive annual financial distributions for 20 years post-tenure from the Sovereign Board Fund. Payout allocation is calculated based on net appreciation points, leadership tenure, and zero-infraction standing.',
    meta: 'Long-term board profit distribution',
  },
  {
    kicker: 'Annual Contribution Pool',
    title: 'Community Fund',
    desc: 'Every year, a dedicated Community Fund is built across the tenure. All the amount collected in the Community Fund throughout the whole year is distributed at the end of tenure to the members in the exact ratio of their contribution.',
    meta: 'Distributed at end of tenure in contribution ratio',
  },
  {
    kicker: 'Milestone Unlocks',
    title: 'Many More Sovereign Privileges',
    desc: 'Classified institutional benefits, founder grants, speaker fellowships, and private global roundtables will be unsealed as milestones are conquered.',
    meta: 'Unlocked continuously with impact milestones',
  },
];

export const IMPACT_CONTENT = {
  heroTag: 'PAN-INDIA YOUTH & INDUSTRY ECOSYSTEM • 6,000+ MEMBERS',
  heroTitle: 'From Nervous Talkers to Confident Stage Leaders.',
  heroLead:
    'InteractUp was founded on a clear institutional mission: eliminate stage anxiety, replace transactional networking with high-trust capability building, and empower students across every academic stream, working professionals, and builders across India.',
  metrics: [
    { num: '6,000+', label: 'Community Members', sub: 'Pan-India across 45+ institutions & cities' },
    { num: '45+', label: 'Campus Chapters & Cities', sub: 'Universities & colleges across all disciplines' },
    { num: '6 Hubs', label: 'Regional Anchors', sub: 'Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata & Tier-2/3' },
    { num: '13', label: 'Active Ecosystems', sub: 'Soft skills, hard skills, execution & global summits' },
  ],
  pillars: [
    {
      index: '01',
      title: 'Fearless Impromptu Expression',
      desc: 'We replace rehearsed scripts with structured 2-minute spontaneous table topics and constructive adjudication so stage anxiety disappears permanently.',
    },
    {
      index: '02',
      title: 'Non-Transactional Fellowship',
      desc: 'Zero corporate pretense or ego. Students across Engineering, Medical, Law, Management, Commerce, and Arts connect alongside working professionals as genuine peers.',
    },
    {
      index: '03',
      title: 'Placement & Career Edge',
      desc: 'Members master spontaneous case studies, unstructured group discussions, live industry projects, and high-pressure interview storytelling.',
    },
    {
      index: '04',
      title: 'Connect Circles & Wellbeing',
      desc: 'Academic burnout and career isolation are real. Our curated weekly Connect Circles offer an empathetic, grounded community to grow together.',
    },
  ],
  hallOfFame: [
    {
      tag: '15 November 2026',
      title: 'International Youth Summit 2026 (BRICS Diplomatic Championship)',
      desc: 'Hosted international guests & country delegations across Russia, Saudi Arabia, South Africa, Brazil, China, Egypt, and India under the judging of Deepak Shukla.',
    },
    {
      tag: '31 October 2026',
      title: 'BRICS 2026: The De-Dollarization Summit',
      desc: 'Pan-India diplomatic simulation won by Saudi Arabia (1st: Asmi, Harshit, Anurag), South Africa (2nd: Raseela, Adarsh, Neha), and China (3rd: Sayali, Tanish, Ghiest).',
    },
    {
      tag: '29 November 2026',
      title: 'Shark Tank: On-the-Spot Product Innovation Challenge',
      desc: 'High-speed individual ideation & pitching format (5 min prep, 3 min pitch) awarding a ₹1,000 cash prize and official participation credentials.',
    },
  ],
  guestHighlight: {
    quote: 'Building meaningful connections through innovation, trust and global collaboration.',
    name: 'Deepak Shukla',
    role: 'Executive Director, BRICS CCI · Ambassador of India, IOEC · B2BRICS Business Ambassador of India',
    event: 'International Youth Summit 2026 — Chief Guest & Judge',
  },
};

export const PORTAL_FORMS = [
  {
    name: 'InteractUp WhatsApp Official',
    desc: 'Main entry point to communicate, interact and join weekend debates.',
    url: SITE_LINKS.whatsappOfficial,
  },
  {
    name: 'Connect Circle Registration',
    desc: 'Join curated emotional wellness circles of 10-12 peers.',
    url: SITE_LINKS.connectCircleForm,
  },
  {
    name: 'Certified Fluency Coaching',
    desc: "Secure your place in Shweta Shukla's weekly 4-person coaching.",
    url: SITE_LINKS.fluencyForm,
  },
  {
    name: 'LinkedIn Personal Branding',
    desc: 'Paid lifetime access to accelerate reach and network selflessly.',
    url: SITE_LINKS.linkedinBrandingUrl,
  },
  {
    name: 'Mind Nutrients Peer Network',
    desc: 'Apply to the invite-only weekly hard-skills micro-sharing network.',
    url: SITE_LINKS.mindNutrientsForm,
  },
  {
    name: 'Blueprint Syndicate Partners',
    desc: 'Apply to co-create business ideas and co-lead startup projects.',
    url: SITE_LINKS.blueprintSyndicateForm,
  },
  {
    name: 'Weirdo Theatre Collective',
    desc: 'Volunteer for writing, script-reading and live acting meetups.',
    url: SITE_LINKS.theatreForm,
  },
  {
    name: 'Professionals Network (City Meetups)',
    desc: 'Submit details to join local working-professional city networking meetups across all fields.',
    url: SITE_LINKS.professionalsMeetupsForm,
  },
  {
    name: 'Professionals Network (Corporate & Referrals)',
    desc: 'Submit details to unlock cross-industry corporate chapters and referrals across every domain.',
    url: SITE_LINKS.professionalsCorporateForm,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How can I practice public speaking online for free on InteractUp?',
    answer:
      'Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    question: 'Can students and working professionals anywhere in the world join?',
    answer:
      'Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.',
  },
  {
    question: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    answer:
      'InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.',
  },
  {
    question: 'How can universities or companies partner with InteractUp?',
    answer:
      'Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.',
  },
];

export interface EcosystemHighlight {
  id: string;
  channel: 'Unstop' | 'LinkedIn' | 'Instagram' | 'Pan-India Live';
  category: string;
  title: string;
  desc: string;
  url: string;
}

export const ECOSYSTEM_HIGHLIGHTS: EcosystemHighlight[] = [
  {
    id: 'signal-critical-thinking',
    channel: 'Unstop',
    category: 'National Competition',
    title: 'SIGNAL — National Critical Thinking Competition',
    desc: 'Online national-level analytical and logical reasoning challenge evaluating real-time decision-making and persuasive articulation under time pressure.',
    url: SITE_LINKS.linkedin,
  },
  {
    id: 'nexus-hackathon',
    channel: 'Unstop',
    category: 'Technology & Innovation',
    title: 'InteractUp Nexus National Hackathon',
    desc: 'Multi-round software and product hackathon across web and application tracks connecting student builders to practical digital engineering challenges.',
    url: SITE_LINKS.linkedin,
  },
  {
    id: 'linkedin-launchpad',
    channel: 'LinkedIn',
    category: 'Personal Branding',
    title: 'LinkedIn Launchpad: Professional Brand Challenge',
    desc: 'Structured personal branding and industry-writing initiative helping students and freshers build credible digital portfolios and executive presence.',
    url: SITE_LINKS.linkedinBrandingUrl,
  },
  {
    id: 'inspire-talk-series',
    channel: 'LinkedIn',
    category: 'Corporate Masterclasses',
    title: 'InspireTalk Sessions (Bain, Paytm, Volvo India & CA/CFA)',
    desc: 'Candid execution sessions led by VPs at Bain & Company and Paytm, HR Lead at Volvo India, tech leads, and finance mentors sharing hiring and case playbooks.',
    url: SITE_LINKS.linkedin,
  },
  {
    id: 'weekly-speaking-formats',
    channel: 'Instagram',
    category: 'Stage Formats',
    title: 'Mock Press, JAM 2.0, Turncoat & Orator’s Arena',
    desc: 'Recurring weekend speaking arenas, mock press cross-examinations, and coach-guided fluency rounds led with Mrs. Shweta Shukla to eliminate stage anxiety.',
    url: SITE_LINKS.instagram,
  },
  {
    id: 'pan-india-live-audits',
    channel: 'Pan-India Live',
    category: 'Corporate Execution',
    title: 'Mystery, Fixed Asset & Stock Audits Across 45+ Cities',
    desc: 'Structured on-ground retail inspections, asset reconciliation, warehouse verification, and Tier-1/2/3 primary consumer studies executed by trained student teams.',
    url: SITE_LINKS.whatsappDirect,
  },
];

