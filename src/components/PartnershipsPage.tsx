import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Layers,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CAMPUS_BENEFITS,
  LIVE_PROJECTS_CITIES,
  LIVE_PROJECT_TRACKS,
  SITE_LINKS,
} from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';

interface PartnershipsPageProps {
  onSelectSection: (id: WorkspaceSectionId) => void;
}

const REACH_PILLARS = [
  {
    value: '6,000+',
    label: 'Community Members',
    detail: 'Students across all streams & working professionals',
  },
  {
    value: '45+',
    label: 'Campuses & Cities',
    detail: 'Pan-India Tier-1, Tier-2 & Tier-3 execution reach',
  },
  {
    value: '6 Hubs',
    label: 'Regional Anchors',
    detail: 'Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata & Tier-2/3',
  },
  {
    value: '13',
    label: 'Active Ecosystems',
    detail: 'Soft skills, hard skills, execution & global summits',
  },
];

const DISCIPLINE_STREAMS = [
  'Engineering',
  'Medical',
  'Law',
  'Management',
  'Commerce',
  'Arts & Sciences',
  'Working Professionals',
  'Startup Founders',
];

const VALUE_EXCHANGE_MATRIX = [
  {
    dimension: 'Primary Objective',
    brands: 'Execute multi-city field audits, consumer research & national campus activations',
    colleges: 'Elevate student employability, speaking leadership, R&D integration & global exposure',
  },
  {
    dimension: 'Core Offerings',
    brands: 'Mystery Audits, Fixed Asset & Stock Audits, Market Research, Branded Case Competitions',
    colleges: 'Official Campus Chapters, Campus Live Projects, Internships, New Delhi Immersion, BRICS/Global Meets',
  },
  {
    dimension: 'Network Coverage',
    brands: 'Trained multidisciplinary observers across 45+ cities and Tier-1/2/3 hubs',
    colleges: 'All academic departments (Engineering, Medical, Law, Management, Commerce, Arts)',
  },
  {
    dimension: 'Execution Governance',
    brands: 'Single coordination point for briefing, compliance documentation & variance reporting',
    colleges: 'Coordinated directly with our National Committees, Deans, Placement Cells & Student Councils',
  },
];

const BRAND_BENEFITS = [
  {
    title: 'Distributed On-Ground Execution',
    desc: 'Deploy trained student and professional observers across Tier-1, Tier-2, and Tier-3 Indian markets without building fixed field overhead.',
  },
  {
    title: 'Authentic Youth & Campus Insights',
    desc: 'Collect direct, structured Gen-Z consumer benchmarks, product perception studies, and primary retail checks across 45+ institutions.',
  },
  {
    title: 'Turnkey Operations & Reporting',
    desc: 'Single point of coordination from scope calibration and observer briefing through standardized documentation and final variance review.',
  },
];

const BRAND_PROCESS = [
  {
    step: '01',
    title: 'Scope & City Alignment',
    desc: 'Define audit parameters, sample size, target cities, research questionnaire, or competition brief.',
  },
  {
    step: '02',
    title: 'Cohort Selection & Briefing',
    desc: 'Trained project observers and campus coordinators are matched by location, discipline, and rubric.',
  },
  {
    step: '03',
    title: 'Pan-India Field Execution',
    desc: 'Structured field checks, campus campaigns, or multi-round case competitions run simultaneously.',
  },
  {
    step: '04',
    title: 'Structured Reporting',
    desc: 'Receive organized field evidence, compliance logs, insights summaries, or competition outcomes.',
  },
];

const COLLEGE_PROCESS = [
  {
    step: '01',
    title: 'Institutional Inquiry',
    desc: 'Connect with our National Committee representatives via WhatsApp with your campus profile and academic priorities.',
  },
  {
    step: '02',
    title: 'Chapter & R&D Alignment',
    desc: 'Calibrate competition formats, student-support R&D workflows, and department-level immersion goals.',
  },
  {
    step: '03',
    title: 'Campus Activation & Access',
    desc: 'Open live projects, curated internships, fluency tracks, and international delegation pathways to students.',
  },
  {
    step: '04',
    title: 'Ongoing Academic Calendar',
    desc: 'Sustain year-round speaking rounds, New Delhi Immersion cohorts, and partner-only national opportunities.',
  },
];

export const PartnershipsPage: React.FC<PartnershipsPageProps> = ({ onSelectSection }) => {
  const [selectedCity, setSelectedCity] = useState(LIVE_PROJECTS_CITIES[0].name);
  const currentCity =
    LIVE_PROJECTS_CITIES.find((c) => c.name === selectedCity) || LIVE_PROJECTS_CITIES[0];

  const brandWhatsappUrl = `${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent(
    'Hello InteractUp Team, we would like to explore a Brand / Corporate partnership.'
  )}`;
  const collegeWhatsappUrl = `${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent(
    'Hello InteractUp Team, we would like to explore a College / University chapter or Immersion partnership.'
  )}`;

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Page Hero */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Corporate &amp; Institutional Partnerships
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-5xl">
              Partner with InteractUp
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Dedicated collaboration models for companies executing pan-India field operations and
              colleges building career readiness, live projects, and international pathways across
              every academic stream.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#brands-partnerships"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163A5C]"
              >
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>For Brands &amp; Companies</span>
              </a>
              <a
                href="#colleges-partnerships"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>For Colleges &amp; Universities</span>
              </a>
            </div>
          </div>

          {/* EXECUTIVE INFOGRAPHIC 1: NETWORK REACH & STREAM ARCHITECTURE */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Pan-India Reach &amp; Multidisciplinary Footprint
                </h2>
                <p className="text-sm text-slate-600">
                  Operational architecture uniting campus talent and regional coordinators across India.
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Verified Baseline Architecture
              </span>
            </div>

            {/* KPI Ledger */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
              <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
                {REACH_PILLARS.map((item) => (
                  <div key={item.label} className="bg-white p-5">
                    <div className="font-mono-tabular text-2xl font-extrabold text-[#0F2942]">
                      {item.value}
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{item.label}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Flow SVG + Stream Breakdown */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Architectural Flow Diagram */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-6">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="uppercase tracking-wider text-blue-700">
                    Ecosystem Value Flow
                  </span>
                  <span>8 Streams · 6 Regional Hubs</span>
                </div>

                <svg
                  viewBox="0 0 660 186"
                  className="mt-4 h-auto w-full"
                  role="img"
                  aria-label="Diagram illustrating InteractUp value flow from campus talent and professionals through 6 hubs to brand audits and institutional chapters"
                >
                  {/* Node 1: Talent Pool */}
                  <rect x="6" y="24" width="176" height="138" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="20" y="50" className="fill-[#1D4ED8] text-[10px] font-bold">STAGE 01 · BASE</text>
                  <text x="20" y="74" className="fill-[#0F172A] text-[14px] font-extrabold">6,000+ Members</text>
                  <text x="20" y="97" className="fill-[#475569] text-[11px]">45+ Colleges &amp; Cities</text>
                  <text x="20" y="116" className="fill-[#475569] text-[11px]">All Academic Streams</text>
                  <text x="20" y="135" className="fill-[#475569] text-[11px]">Professionals &amp; Founders</text>

                  {/* Connector 1 -> 2 */}
                  <path d="M182 93 L214 93" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#arrow-blue)" />

                  {/* Node 2: Core Coordination */}
                  <rect x="218" y="24" width="194" height="138" rx="12" fill="#0F2942" />
                  <text x="234" y="50" className="fill-[#93C5FD] text-[10px] font-bold">STAGE 02 · GOVERNANCE</text>
                  <text x="234" y="74" className="fill-white text-[14px] font-extrabold">National Committees</text>
                  <text x="234" y="97" className="fill-[#E2E8F0] text-[11px]">Briefing &amp; QA Calibration</text>
                  <text x="234" y="116" className="fill-[#E2E8F0] text-[11px]">6 Regional Hubs</text>
                  <text x="234" y="135" className="fill-[#E2E8F0] text-[11px]">13 Execution Ecosystems</text>

                  {/* Connector 2 -> 3 */}
                  <path d="M412 64 L446 53" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#arrow-blue)" />
                  <path d="M412 122 L446 133" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#arrow-blue)" />

                  {/* Node 3A: Brand Delivery */}
                  <rect x="450" y="16" width="204" height="68" rx="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
                  <text x="464" y="38" className="fill-[#1D4ED8] text-[10px] font-bold">FOR BRANDS</text>
                  <text x="464" y="56" className="fill-[#0F172A] text-[11.5px] font-bold">Audits, Research &amp; Drives</text>
                  <text x="464" y="72" className="fill-[#475569] text-[10px]">Turnkey Multi-City Reports</text>

                  {/* Node 3B: Campus Delivery */}
                  <rect x="450" y="102" width="204" height="68" rx="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
                  <text x="464" y="124" className="fill-[#1D4ED8] text-[10px] font-bold">FOR COLLEGES</text>
                  <text x="464" y="142" className="fill-[#0F172A] text-[11.5px] font-bold">Chapters, R&amp;D &amp; Internships</text>
                  <text x="464" y="158" className="fill-[#475569] text-[10px]">Immersion &amp; Global Meets</text>

                  <defs>
                    <marker id="arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8" />
                    </marker>
                  </defs>
                </svg>

                <div className="mt-3 border-t border-slate-100 pt-3">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Active Disciplines &amp; Cohorts Represented:
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-700">
                    {DISCIPLINE_STREAMS.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Clean Regional Footprint Selector */}
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Pan-India Execution Hubs</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {LIVE_PROJECTS_CITIES.map((city) => {
                      const active = city.name === currentCity.name;
                      return (
                        <button
                          key={city.name}
                          type="button"
                          onClick={() => setSelectedCity(city.name)}
                          className={`min-h-[40px] whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#0F2942] bg-[#0F2942] text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-600'
                          }`}
                        >
                          {city.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Selected Operational Anchor
                  </div>
                  <div className="mt-1 text-lg font-bold text-slate-900">
                    {currentCity.name} — {currentCity.role}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {currentCity.highlights}
                  </p>
                </div>
              </div>
            </div>

            {/* EXECUTIVE INFOGRAPHIC 2: BRAND VS COLLEGE COMPARISON MATRIX */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-5 py-3.5">
                <h3 className="text-sm font-bold text-slate-900">
                  Partnership Matrix: Brands vs. Institutions at a Glance
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="w-44 px-5 py-3">Dimension</th>
                      <th className="px-5 py-3 text-[#0F2942]">For Brands &amp; Companies</th>
                      <th className="px-5 py-3 text-blue-700">For Colleges &amp; Universities</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {VALUE_EXCHANGE_MATRIX.map((row) => (
                      <tr key={row.dimension} className="align-top">
                        <td className="px-5 py-3.5 font-bold text-slate-900">{row.dimension}</td>
                        <td className="px-5 py-3.5 leading-relaxed text-slate-600">{row.brands}</td>
                        <td className="px-5 py-3.5 leading-relaxed text-slate-600">{row.colleges}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: FOR BRANDS & CORPORATE ORGANIZATIONS */}
      <section id="brands-partnerships" className="border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>01. Brands &amp; Corporate Organizations</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Field Audits, Research &amp; Campus Campaigns
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Execute verified commercial audits, market intelligence sprints, youth awareness
                activations, and managed corporate competitions across 45+ cities.
              </p>
            </div>
            <a
              href={brandWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0F2942] px-6 py-3 text-sm font-semibold text-white hover:bg-[#163A5C]"
            >
              <span>Contact for Brand Partnership</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Brand Offerings Grid */}
          <div className="mt-10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Brand Offerings
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {LIVE_PROJECT_TRACKS.map((track) => (
                <div
                  key={track.key}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="text-xs font-semibold text-blue-700">{track.status}</div>
                    <h4 className="mt-2 text-lg font-bold text-slate-900">{track.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{track.desc}</p>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                    Coverage: {track.cities.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Brands Work With Us + Execution Pipeline */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-5">
              <h3 className="text-base font-bold text-slate-900">Key Operational Benefits</h3>
              <ul className="mt-5 space-y-4">
                {BRAND_BENEFITS.map((b) => (
                  <li key={b.title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">{b.title}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-bold text-slate-900">Brand Engagement Pipeline</h3>
                <span className="font-mono-tabular text-xs font-semibold text-slate-500">
                  4-Stage Delivery
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {BRAND_PROCESS.map((p) => (
                  <div
                    key={p.step}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-blue-700">
                      <span className="font-mono-tabular">STEP {p.step}</span>
                      <Layers className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-slate-900">{p.title}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{p.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <span className="text-xs text-slate-600">
                  Ready to scope an audit, market study, or national competition?
                </span>
                <a
                  href={brandWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  <span>Discuss Brand Brief on WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FOR COLLEGES & UNIVERSITIES */}
      <section id="colleges-partnerships" className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>02. Colleges &amp; Universities</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Official Campus Chapters &amp; Student Capability
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Work alongside InteractUp&apos;s National Committees to deliver structured
                competitions, R&amp;D collaboration, live industry assignments, internships, and
                New Delhi Immersion programmes to your institution.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectSection('immersion')}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
              >
                <span>View Delhi Immersion</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={collegeWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0F2942] px-6 py-3 text-sm font-semibold text-white hover:bg-[#163A5C]"
              >
                <span>Contact for College Partnership</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Institutional Offerings & Benefits Grid */}
          <div className="mt-10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Campus Offerings &amp; Institutional Benefits
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {CAMPUS_BENEFITS.map((benefit, idx) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-blue-700">
                    <span>{benefit.kicker}</span>
                    <span className="font-mono-tabular text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4 className="mt-2 text-lg font-bold text-slate-900">{benefit.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* College Onboarding Process + Summary Callout */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-bold text-slate-900">College Onboarding Process</h3>
                <span className="text-xs font-semibold text-slate-500">Structured Rollout</span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {COLLEGE_PROCESS.map((p) => (
                  <div
                    key={p.step}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="font-mono-tabular text-xs font-bold text-blue-700">
                      STEP {p.step}
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{p.title}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#0F2942] p-6 text-white sm:p-8 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Multidisciplinary Scope</span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight">
                  Built for Deans, Placement Cells &amp; Student Councils
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Every partnership adapts to your department calendar across Engineering,
                  Management, Law, Medical, Commerce, and Humanities cohorts.
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs text-blue-100">
                  <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Minimum Immersion cohort size: 20+ students (New Delhi, 2–7 days)</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={collegeWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#0F2942] hover:bg-slate-100"
                >
                  <span>Schedule Chapter Call on WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
