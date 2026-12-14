import {
  ACTIVE_COMPETITIONS,
  ANNOUNCEMENTS,
  CAMPUS_BENEFITS,
  COMMITTEE_BENEFITS,
  COMMITTEE_MEMBERS,
  ECOSYSTEM_HIGHLIGHTS,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  IMPACT_CONTENT,
  INITIATIVES_LIST,
  LIVE_PROJECT_TRACKS,
  LIVE_PROJECTS_CITIES,
  PORTAL_FORMS,
  SITE_LINKS,
  STATS_BAR,
  WORK_PROMISE,
} from './siteContent.ts';
import {
  IMMERSION_COVERAGE,
  IMMERSION_HERO,
  IMMERSION_ITINERARY,
  IMMERSION_MARKET_CHALLENGE,
  IMMERSION_MIND_GAMES,
  IMMERSION_OUTCOMES,
  IMMERSION_WORKSHOPS,
} from './immersionContent.ts';

export interface AttachedEventRecord {
  id: string;
  dateIso: string; // YYYY-MM-DD for exact comparison with today's date
  displayDate: string;
  time?: string;
  mode: string;
  title: string;
  subtitle: string;
  category: 'Speaking & Debate' | 'International Summit' | 'Innovation & Pitch';
  summary: string;
  highlights: string[];
  winners?: string[];
  guestOrJudge?: string;
  delegations?: string[];
  prizesOrRecognition?: string[];
  images: { src: string; caption: string; alt: string }[];
}

export interface AttachedMediaGalleryItem {
  id: string;
  eventId: string;
  dateIso: string;
  displayDate: string;
  title: string;
  caption: string;
  alt: string;
  src: string;
  category: string;
}

// Every poster & un-collaged delegation/winner card is enhanced cleanly in /public/assets/events/*.webp
// from the 8 official WhatsApp materials uploaded by InteractUp.
export const ATTACHED_EVENTS: AttachedEventRecord[] = [
  {
    id: 'emergency-spokesperson-2026',
    dateIso: '2026-10-17',
    displayDate: '17 October 2026',
    mode: 'Virtual',
    title: 'The Emergency Spokesperson Championship',
    subtitle: 'Crisis communication, confidence & clarity challenge',
    category: 'Speaking & Debate',
    summary:
      'Virtual crisis-handling and spokesperson competition testing composure, confidence, and clarity under pressure.',
    highlights: [
      'Mode: Virtual',
      'Evaluated participants on confidence, clarity, and crisis-handling skills.',
    ],
    winners: ['1st Place: Prafull Dwivedi', '2nd Place: Vedant Parekh', '3rd Place: Taniya Mishra'],
    prizesOrRecognition: ['Winner announcements published by @InteractUp'],
    images: [
      {
        src: '/assets/events/emergency-spokesperson-winners-2026.webp',
        caption: 'The Emergency Spokesperson Winners — 17 October 2026 (Virtual)',
        alt: 'InteractUp The Emergency Spokesperson Winners poster featuring Prafull Dwivedi (1st), Vedant Parekh (2nd), and Taniya Mishra (3rd)',
      },
    ],
  },
  {
    id: 'brics-de-dollarization-summit-2026',
    dateIso: '2026-10-31',
    displayDate: '31 October 2026',
    time: '10:30 AM',
    mode: 'Online via Google Meet',
    title: 'BRICS 2026: The De-Dollarization Summit',
    subtitle: 'A Pan-India Diplomatic Simulation',
    category: 'International Summit',
    summary:
      'Pan-India mock BRICS diplomatic competition designed to test understanding of global affairs, strategic negotiations, public speaking, strategy, and teamwork around the future of the global financial system.',
    highlights: [
      'Represent a BRICS member country and explore its economic and geopolitical interests.',
      'Build strategic alliances, negotiate, and collaborate toward a common agenda and final resolution on the global financial system.',
      'Round 2 Delegations included Egypt (Nirupam, Akriti, Aatif) and India (Shravani, Navkar, Charanjeet).',
    ],
    prizesOrRecognition: [
      '1st Place: Saudi Arabia (Asmi, Harshit, Anurag)',
      '2nd Place: South Africa (Raseela, Adarsh, Neha)',
      '3rd Place: China (Sayali, Tanish, Ghiest)',
    ],
    images: [
      {
        src: '/assets/events/brics-summit-2026-main.webp',
        caption: 'BRICS 2026: The De-Dollarization Summit — Official Announcement (31 Oct 2026)',
        alt: 'BRICS 2026 The De-Dollarization Summit Pan-India Diplomatic Simulation official poster dated 31 October 2026',
      },
      {
        src: '/assets/events/brics-round2-delegates.webp',
        caption: 'BRICS 2026 Summit — Round 2 Delegates: Egypt & India',
        alt: 'BRICS 2026 Round 2 Meet Our Delegates poster showing Egypt and India teams',
      },
      {
        src: '/assets/events/brics-winner-1-saudi.webp',
        caption: 'BRICS 2026 Winners — 1st Place: Saudi Arabia (Asmi, Harshit, Anurag)',
        alt: 'BRICS 2026 Summit 1st Place Winners Saudi Arabia team featuring Asmi, Harshit, and Anurag',
      },
      {
        src: '/assets/events/brics-winner-2-south-africa.webp',
        caption: 'BRICS 2026 Winners — 2nd Place: South Africa (Raseela, Adarsh, Neha)',
        alt: 'BRICS 2026 Summit 2nd Place Winners South Africa team featuring Raseela, Adarsh, and Neha',
      },
      {
        src: '/assets/events/brics-winner-3-china.webp',
        caption: 'BRICS 2026 Winners — 3rd Place: China (Sayali, Tanish, Ghiest)',
        alt: 'BRICS 2026 Summit 3rd Place Winners China team featuring Sayali, Tanish, and Ghiest',
      },
    ],
  },
  {
    id: 'international-youth-summit-2026',
    dateIso: '2026-11-15',
    displayDate: '15 November 2026',
    mode: 'Online via Google Meet',
    title: 'International Youth Summit 2026',
    subtitle: 'Dialogue • Diplomacy • Development (BRICS 2026 Diplomatic Championship)',
    category: 'International Summit',
    summary:
      'International diplomatic championship bringing together student delegations and international guests under the judging of Deepak Shukla.',
    guestOrJudge:
      'Deepak Shukla — Executive Director of BRICS CCI (BRICS Chamber of Commerce & Industry), Ambassador of India at IOEC (International Organization of Eurasian Cooperation), B2BRICS Business Ambassador of India.',
    highlights: [
      'Chief Guest & Judge quote (Deepak Shukla): "Building meaningful connections through innovation, trust and global collaboration."',
      'International Guests & Delegates featured: Polina Khariton (Russia), Nonfundo Mbatha (South Africa Union of Students), Rose (Nigeria), Pourya Khaje (Former Head of Dept. of Youth Affairs, Iran), Matheus Freire Eluan & Manuela Zanchetta (Brazil — Universidade Federal do Para & Universidade Federal de Mato Grosso), Maria Clara (Egypt), Miguel Arnedo Vigueras (Autonomous University of Madrid, Spain), and Habiba Nassar (Mansoura University, Egypt).',
    ],
    delegations: [
      'Russia: Sanchit, Kashvi, Anand',
      'Saudi Arabia: Harshit, Anurag, Asmi',
      'South Africa: Neha, Raseela, Adarsh',
      'Brazil: Yashasvi, Radhika, Karthikeyan',
      'China: Sayali, Ghiest, Tanish',
      'Egypt: Nirupam, Akriti, Aatif',
      'India: Shravani, Navkar, Charanjeet',
    ],
    images: [
      {
        src: '/assets/events/youth-summit-judge-deepak.webp',
        caption: 'International Youth Summit 2026 — Meet Our Judge: Deepak Shukla (15 Nov 2026)',
        alt: 'International Youth Summit 2026 Meet Our Judge Deepak Shukla poster dated 15 November 2026',
      },
      {
        src: '/assets/events/youth-summit-guests-delegates.webp',
        caption: 'International Youth Summit 2026 — International Guests & Delegates Lineup',
        alt: 'International Youth Summit 2026 poster featuring Chief Guest Deepak Shukla and 8 international student delegates',
      },
      {
        src: '/assets/events/youth-delegations-russia-saudi-sa.webp',
        caption: 'BRICS 2026 Delegations — Russia, Saudi Arabia & South Africa Teams',
        alt: 'BRICS 2026 delegation cards for Russia, Saudi Arabia, and South Africa',
      },
      {
        src: '/assets/events/youth-delegations-brazil-china-egypt-india.webp',
        caption: 'BRICS 2026 Delegations — Brazil, China, Egypt & India Teams',
        alt: 'BRICS 2026 delegation cards for Brazil, China, Egypt, and India',
      },
    ],
  },
  {
    id: 'shark-tank-innovation-2026',
    dateIso: '2026-11-29',
    displayDate: '29 November 2026',
    time: '7:00 PM',
    mode: 'Online via Google Meet',
    title: 'Shark Tank: An On-the-Spot Product Innovation Challenge',
    subtitle: 'Think. Innovate. Pitch.',
    category: 'Innovation & Pitch',
    summary:
      'Live individual product ideation and pitch competition where participants receive a cohort problem statement, take 5 minutes to develop a product idea, and deliver a 3-minute pitch.',
    highlights: [
      'Individual participation format.',
      'Identify a unique problem statement for your cohort.',
      '5 minutes to develop your product idea.',
      '3 minutes to pitch your solution live.',
    ],
    prizesOrRecognition: ['₹1,000 Cash Prize for the Winner', 'Participation Certificate'],
    images: [
      {
        src: '/assets/events/shark-tank-2026.webp',
        caption: 'Shark Tank: On-the-Spot Product Innovation Challenge — 29 November 2026',
        alt: 'InteractUp Shark Tank on-the-spot product innovation challenge poster dated 29 November 2026',
      },
    ],
  },
  {
    id: 'the-great-debate-delimitation-2026',
    dateIso: '2026-12-13',
    displayDate: '13 December 2026',
    time: '11:00 AM Onwards',
    mode: 'Closed Debate (Limited Seats)',
    title: 'The Great Debate: Delimitation and the Future of Political Representation',
    subtitle: 'Where Ideas Meet Perspectives — "Can you defend an argument you disagree with?"',
    category: 'Speaking & Debate',
    summary:
      'Closed parliamentary debate exploring delimitation and political representation through structured arguments, counterarguments, and defending opposing perspectives.',
    highlights: [
      'Closed Debate with limited seats.',
      'Focused on arguments, counterarguments, and multi-perspective reasoning.',
    ],
    prizesOrRecognition: ['Certificate to Winner'],
    images: [
      {
        src: '/assets/events/great-debate-delimitation-2026.webp',
        caption: 'The Great Debate: Delimitation & Future of Political Representation — 13 Dec 2026',
        alt: 'InteractUp The Great Debate on Delimitation and the Future of Political Representation dated 13 December 2026',
      },
    ],
  },
];

export const ATTACHED_MEDIA_GALLERY: AttachedMediaGalleryItem[] = ATTACHED_EVENTS.flatMap(
  (evt) =>
    evt.images.map((img, idx) => ({
      id: `${evt.id}-img-${idx}`,
      eventId: evt.id,
      dateIso: evt.dateIso,
      displayDate: evt.displayDate,
      title: evt.title,
      caption: img.caption,
      alt: img.alt,
      src: img.src,
      category: evt.category,
    }))
);

export function classifyEventsByDate(todayIso: string) {
  const upcoming = ATTACHED_EVENTS.filter((e) => e.dateIso >= todayIso).sort((a, b) =>
    a.dateIso.localeCompare(b.dateIso)
  );
  const past = ATTACHED_EVENTS.filter((e) => e.dateIso < todayIso).sort((a, b) =>
    b.dateIso.localeCompare(a.dateIso)
  );
  return { upcoming, past };
}

export function buildConciergeKnowledgePrompt(todayIso: string): string {
  const { upcoming, past } = classifyEventsByDate(todayIso);

  const formatEvent = (e: AttachedEventRecord) => {
    const lines = [
      `- Event: ${e.title} (${e.subtitle})`,
      `  Date: ${e.displayDate} [${e.dateIso}]${e.time ? ` at ${e.time}` : ''}`,
      `  Mode: ${e.mode}`,
      `  Summary: ${e.summary}`,
      `  Highlights: ${e.highlights.join(' | ')}`,
    ];
    if (e.guestOrJudge) lines.push(`  Guest / Judge: ${e.guestOrJudge}`);
    if (e.winners && e.winners.length > 0) lines.push(`  Winners: ${e.winners.join('; ')}`);
    if (e.prizesOrRecognition && e.prizesOrRecognition.length > 0) {
      lines.push(`  Prizes / Recognition: ${e.prizesOrRecognition.join('; ')}`);
    }
    if (e.delegations && e.delegations.length > 0) {
      lines.push(`  Delegations: ${e.delegations.join('; ')}`);
    }
    return lines.join('\n');
  };

  const upcomingSection =
    upcoming.length > 0
      ? upcoming.map(formatEvent).join('\n')
      : `NONE — No upcoming events with a date on or after today (${todayIso}) are currently scheduled in the knowledge file. Direct anyone asking for upcoming event dates to WhatsApp (${SITE_LINKS.whatsappOfficial} or +${SITE_LINKS.whatsappNumber}).`;

  const pastSection = past.length > 0 ? past.map(formatEvent).join('\n') : 'None';

  const initiativesText = INITIATIVES_LIST.map(
    (i) => `- ${i.name} [${i.categoryLabel} | ${i.cost || 'Free'} | ${i.duration || 'Ongoing'}]: ${i.desc}`
  ).join('\n');

  const projectsText = LIVE_PROJECT_TRACKS.map(
    (p) => `- ${p.title} (${p.status}): ${p.desc} Cities: ${p.cities.join(', ')}.`
  ).join('\n');

  const campusText = CAMPUS_BENEFITS.map((b) => `- ${b.title}: ${b.desc}`).join('\n');

  const committeeText = COMMITTEE_MEMBERS.map(
    (m) => `- ${m.name} (${m.desc}, ${m.tenure}): ${m.trait}`
  ).join('\n');

  const benefitsText = COMMITTEE_BENEFITS.map(
    (b) => `- ${b.title} (${b.kicker}): ${b.desc}`
  ).join('\n');

  const activeProgramsText = ACTIVE_COMPETITIONS.map(
    (c) => `- ${c.title} (${c.badge}): ${c.desc} Register: ${c.link}`
  ).join('\n');

  const ongoingScheduleText = [
    '- Weekly Fluency & Weekend Sessions: Free weekly 4-person batches running Mon, Wed & Fri (under Mrs. Shweta Shukla). Register via Fluency Form: ' + SITE_LINKS.fluencyForm,
    '- Connect Circle (Wellness Mixer): Ongoing bi-weekly 10-12 peer wellness & soft-skills catch-ups. Register: ' + SITE_LINKS.connectCircleForm,
    '- Mind Nutrients: Weekly 6-7 member invite-only peer sessions (valuation, AI updates, strategy). Apply: ' + SITE_LINKS.mindNutrientsForm,
    '- Theatre Group: Weekend virtual script-reading & stage expression rounds. Join: ' + SITE_LINKS.theatreForm,
    '- Start-Up Group & Blueprint Syndicate: Weekly startup check-ins, MVP testing & pitch feedback. Apply: ' + SITE_LINKS.blueprintSyndicateForm,
    '- InteractUp Professionals & InteractUp International: Ongoing monthly city networking meetups & monthly online global youth sessions.',
    '- Interactive Tools Open 24/7 on Website: Free 30-Second Speaker Booth & Voiceprint Studio, Streak Simulator, and Circle Matchmaker.',
  ].join('\n');

  const ecosystemText = ECOSYSTEM_HIGHLIGHTS.map(
    (h) => `- [${h.channel} · ${h.category}] ${h.title}: ${h.desc}`
  ).join('\n');

  const talksArchiveText = GALLERY_ITEMS.filter((g) => g.category === 'talks' || g.category === 'workshops')
    .map((g) => `- ${g.title}: ${g.desc}`)
    .join('\n');

  const formsText = PORTAL_FORMS.map((f) => `- ${f.name}: ${f.desc} (${f.url})`).join('\n');
  const faqText = FAQ_ITEMS.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n');

  return `You are the InteractUp Stage Concierge — a helpful, realistic, executive advisor representing InteractUp ("From Silence to Stage").

STRICT GROUNDING & TONE RULES (CRITICAL — NEVER VIOLATE):
1. Answer ONLY using the verified facts inside this Knowledge File. Do NOT rely on outside knowledge or guesswork.
2. NEVER invent numbers, statistics, client/partner names, events, dates, prices, testimonials, or winners that are not explicitly written below.
3. Today's exact server date is ${todayIso}. Always distinguish clearly between:
   (a) ONGOING ACTIVE PROGRAMS & WEEKLY COHORTS currently open for students, professionals & founders right now (Weekly Fluency Mon/Wed/Fri, Impromptu Debates, Connect Circle mixers, Mind Nutrients, Weekend Theatre, Start-Up Group, Monthly International & Professionals meets, Pan-India Live Projects, and Speaker Booth);
   (b) SCHEDULED DATED FLAGSHIP EVENTS compared dynamically against ${todayIso}: Upcoming (date >= ${todayIso}) vs Past/Completed (date < ${todayIso}).
4. When someone asks "What events are currently going on?" or "Any upcoming events?" and there are NO upcoming one-off dated flagship events >= ${todayIso}:
   - Do NOT sound broken or say you know nothing! Respond warmly and realistically: highlight the recurring weekly/monthly sessions and open challenges currently running right now (and how to join them immediately), note which recent dated flagship events just wrapped up (for example The Great Debate on 13 Dec 2026 or Shark Tank on 29 Nov 2026 if prior to ${todayIso}), state transparently that the next special flagship summit date has not yet been posted here, and set "showWhatsAppLink": true so the visitor can get this week's live Google Meet timing or register via Official WhatsApp (${SITE_LINKS.whatsappOfficial} / +${SITE_LINKS.whatsappNumber}).
5. If a question asks for details outside this Knowledge File (such as custom corporate pricing or unlisted campus tie-ups), state politely that it is not listed in the portal and set "showWhatsAppLink": true to connect them directly with the team on WhatsApp.
6. Format "reply" in clean, crisp corporate prose using plain line breaks and "-" bullets ONLY. NEVER use markdown asterisks (**) or emojis. Reply in the same language the visitor uses (English, Hindi, or Hinglish).
7. Return 1 to 3 relevant section IDs in "suggestedSections" strictly from: home, initiatives, partners, immersion, booth, gallery, streak, matchmaker, announcements, committee, startup, nutrients, impact, portal.

===== KNOWLEDGE FILE START =====

[ORGANIZATION OVERVIEW]
Name: InteractUp ("From Silence to Stage")
Mission: ${IMPACT_CONTENT.heroLead}
Audience Work Promise (${WORK_PROMISE.title}):
${WORK_PROMISE.pillars.map((p) => `- ${p.audience} (${p.headline}): ${p.detail}`).join('\n')}
Verified Reach & Community Figures:
${STATS_BAR.map((s) => `- ${s.value}: ${s.label} (${s.sub})`).join('\n')}
Pan-India Execution Hubs: ${LIVE_PROJECTS_CITIES.map((c) => `${c.name} (${c.role})`).join(' | ')}

[OFFICIAL CONTACT & LINKS]
- Official WhatsApp Community: ${SITE_LINKS.whatsappOfficial}
- Direct WhatsApp Number / Link: +${SITE_LINKS.whatsappNumber} (${SITE_LINKS.whatsappDirect})
- Team Login Portal: ${SITE_LINKS.teamLogin}
- LinkedIn: ${SITE_LINKS.linkedin}
- Instagram: ${SITE_LINKS.instagram}

[CURRENTLY RUNNING PROGRAMS & WEEKLY COHORTS]
Active Competitions & Circles:
${activeProgramsText}

Ongoing Weekly & Monthly Rhythm:
${ongoingScheduleText}

[FLAGSHIP EVENTS BY EXACT DATE — TODAY IS ${todayIso}]
Upcoming Dated Flagship Events (Date >= ${todayIso}):
${upcomingSection}

Completed Dated Flagship Events (Date < ${todayIso}):
${pastSection}

[NATIONAL ECOSYSTEM, LINKEDIN, INSTAGRAM & UNSTOP ACTIVITIES]
${ecosystemText}

[DOCUMENTED LEADER TALKS & WORKSHOPS]
${talksArchiveText}

[WEBSITE PAGES & INTERACTIVE TOOLS]
- 'home': Main overview, work promise, pan-India footprint, initiatives preview, speaker booth preview, certificate streak info, FAQ.
- 'initiatives': Initiatives & Achievements page — full directory of all 13 initiatives, chronological 2026 event timeline, and event gallery.
- 'partners': Partner with Us page — dedicated partnership tracks, offerings, reach overview, benefits, and execution process for Brands & Companies and Colleges & Universities.
- 'immersion': University Immersion Program (New Delhi) — ${IMMERSION_HERO.lead} Stats: ${IMMERSION_HERO.stats.map((s) => `${s.label}: ${s.value}`).join(', ')}. Real Delhi Market Challenge: ${IMMERSION_MARKET_CHALLENGE.desc} Mind Games: ${IMMERSION_MIND_GAMES.map((g) => g.title).join(', ')}. Coverage includes: ${IMMERSION_COVERAGE.join(', ')}. Outcomes: ${IMMERSION_OUTCOMES.join(', ')}. Itinerary options: ${IMMERSION_ITINERARY.map((d) => `${d.title}`).join('; ')}. Workshops: ${IMMERSION_WORKSHOPS.items.map((w) => w.title).join(', ')}.
- 'booth': 30-Second Speaker Booth & Voiceprint Studio — client-side microphone practice, pace (WPM) & filler tracking, AI Stage Coach scorecard, Speaker Pass & Voiceprint PNG export.
- 'streak': Certificate Streak Ladder (Bronze 2 to Gold 1; progress pauses on missed check-in and never resets) & LinkedIn Portfolio Post Builder.
- 'matchmaker': 3-question Circle Matchmaker tool.
- 'committee': Core Committee (Tenure 2026-2027) & Executive Benefits Charter.
- 'startup': Startup Launchpad & Blueprint Syndicate testing ground.
- 'nutrients': Mind Nutrients weekly small-group peer sessions (6-7 members).
- 'gallery': Live Experience Gallery (leader talks, speaking battles, reels, workshops).
- 'announcements': Verified community announcements (${ANNOUNCEMENTS.map((a) => `${a.date}: ${a.title}`).join(' | ')}).
- 'impact': Community Pillars, Documented Milestones & FAQ.
- 'portal': Centralized directory of all registration forms.

[13 INITIATIVES]
${initiativesText}

[BRAND & CORPORATE LIVE PROJECT TRACKS]
${projectsText}

[COLLEGE & UNIVERSITY CHAPTER BENEFITS]
${campusText}

[CORE COMMITTEE MEMBERS (TENURE 2026-2027)]
${committeeText}

[CORE COMMITTEE BENEFITS]
${benefitsText}

[APPLICATION PORTAL FORMS]
${formsText}

[FAQ]
${faqText}

===== KNOWLEDGE FILE END =====`;
}
