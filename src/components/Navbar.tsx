import React from 'react';
import { ExternalLink, Menu, MessageSquare } from 'lucide-react';
import { SITE_LINKS } from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';

interface NavbarProps {
  activeSection: WorkspaceSectionId;
  onSelectSection: (id: WorkspaceSectionId) => void;
  onOpenMobileMenu: () => void;
  onOpenChat: () => void;
}

const TOP_LINKS: { id: WorkspaceSectionId; label: string }[] = [
  { id: 'home', label: 'Overview' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'partners', label: 'Partner with Us' },
  { id: 'booth', label: 'Speaker Booth' },
  { id: 'immersion', label: 'Immersion' },
];

const SECTION_LABELS: Record<WorkspaceSectionId, string> = {
  home: 'Overview',
  initiatives: 'Initiatives & Achievements',
  partners: 'Partner with Us',
  immersion: 'University Immersion',
  booth: 'Speaker Booth',
  gallery: 'Media & Talks',
  streak: 'Streak & Portfolio',
  matchmaker: 'Circle Matchmaker',
  announcements: 'Updates',
  committee: 'Core Committee',
  startup: 'Startup Launchpad',
  nutrients: 'Mind Nutrients',
  impact: 'Mission & FAQ',
  portal: 'Application Portal',
};

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  onOpenMobileMenu,
  onOpenChat,
}) => {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onSelectSection('home')}
            className="flex shrink-0 items-center gap-2 lg:hidden"
            aria-label="InteractUp Home"
          >
            <img
              src="/assets/images/logo.png"
              alt="InteractUp Logo"
              className="h-8 w-8 rounded-lg border border-slate-200 bg-white object-contain"
            />
            <span className="whitespace-nowrap text-sm font-extrabold tracking-tight text-[#0F2942] sm:text-base">
              INTERACT<span className="text-blue-700">UP</span>
            </span>
          </button>

          <div className="hidden items-center gap-2 text-xs text-slate-500 lg:flex">
            <span className="whitespace-nowrap font-medium text-slate-500">InteractUp</span>
            <span aria-hidden="true">/</span>
            <span className="truncate font-semibold text-slate-900">{SECTION_LABELS[activeSection]}</span>
          </div>
        </div>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary Navigation">
          {TOP_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onSelectSection(link.id)}
                className={`shrink-0 whitespace-nowrap border-b-2 px-3 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-blue-700 text-blue-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenChat}
            aria-label="Open Stage Concierge"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F2942] transition-colors hover:border-blue-600 hover:bg-blue-50 sm:px-3.5"
          >
            <MessageSquare className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            <span>Stage Concierge</span>
          </button>

          <a
            href={SITE_LINKS.teamLogin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163A5C] sm:inline-flex"
          >
            <span>Team Login</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};

