import React, { useState } from 'react';
import { Menu, X, Search, Sun, Moon, ExternalLink, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { SITE_LINKS } from '../content/siteContent';
import { ASIDE_ITEMS, WorkspaceSectionId } from './SidebarNav';

interface NavbarProps {
  activeSection: WorkspaceSectionId;
  onSelectSection: (id: WorkspaceSectionId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenChat: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenChat,
  soundEnabled,
  onToggleSound,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const topQuickLinks: { label: string; id: WorkspaceSectionId }[] = [
    { label: 'Home Lounge', id: 'home' },
    { label: 'Speak Booth', id: 'booth' },
    { label: 'Immersion', id: 'immersion' },
    { label: 'Streak Arena', id: 'streak' },
    { label: 'Core Committee', id: 'committee' },
  ];

  const handleSelect = (id: WorkspaceSectionId) => {
    setMobileOpen(false);
    onSelectSection(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-900/10 bg-[#FAF8F4]/95 backdrop-blur-md dark:border-[#D4AF37]/15 dark:bg-[#050507]/95">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark on mobile/tablet (hidden on lg+ where aside shows brand, or shown cleanly) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] lg:hidden"
        >
          <img
            src="/assets/images/logo.png"
            alt="InteractUp Logo"
            className="h-8 w-8 rounded-lg object-contain"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
            INTERACT<span className="accent-gradient-text">UP</span>
          </span>
        </a>

        {/* Active Section Breadcrumb on xl+ where main content width is wide */}
        <div className="hidden xl:flex items-center gap-2 whitespace-nowrap text-xs font-medium text-slate-600 dark:text-stone-400">
          <span>InteractUp Ecosystem</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-slate-950 dark:text-[#FDE68A]">
            {ASIDE_ITEMS.find((i) => i.id === activeSection)?.label || 'Home Lounge'}
          </span>
        </div>

        {/* Zone 2: Max 5 Concise Single-Line Nav Links on lg+ desktop */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {topQuickLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 px-1 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded ${
                  isActive
                    ? 'text-amber-700 dark:text-[#F5D061]'
                    : 'text-slate-600 hover:text-slate-950 dark:text-stone-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1.5 h-0.5 rounded-full accent-gradient-bg"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action CTA on md+ + Mobile/Tablet Drawer Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SITE_LINKS.teamLogin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D061]"
          >
            <span>Team Login</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/15 text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-stone-200 dark:hover:bg-[#D4AF37]/10 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-down Drawer with ALL 12 Dedicated Sections */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-slate-900/10 bg-[#FAF8F4] px-4 pb-6 pt-4 dark:border-[#D4AF37]/15 dark:bg-[#050507] lg:hidden">
          <nav aria-label="Mobile Sections" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {ASIDE_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-[#D4AF37]/15 dark:text-[#FDE68A]'
                      : 'text-slate-800 hover:bg-slate-900/5 dark:text-stone-200 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-900/10 pt-4 dark:border-[#D4AF37]/15">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenChat();
              }}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-amber-700/25 bg-amber-500/10 px-3.5 text-sm font-semibold text-amber-900 dark:border-[#D4AF37]/30 dark:bg-[#D4AF37]/10 dark:text-[#FDE68A]"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                Ask AI Stage Guide
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSearch();
              }}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-900/15 px-3.5 text-sm font-medium text-slate-700 dark:border-[#D4AF37]/25 dark:text-stone-200"
            >
              <span className="flex items-center gap-2">
                <Search className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                Search InteractUp
              </span>
              <span className="font-mono-tabular text-xs text-slate-500 dark:text-stone-400">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-900/15 px-3.5 text-sm font-medium text-slate-700 dark:border-[#D4AF37]/25 dark:text-stone-200"
            >
              <span className="flex items-center gap-2">
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 text-stone-400" aria-hidden="true" />
                )}
                {soundEnabled ? 'Stage Audio: On' : 'Stage Audio: Muted'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-900/15 px-3.5 text-sm font-medium text-slate-700 dark:border-[#D4AF37]/25 dark:text-stone-200"
            >
              <span className="flex items-center gap-2">
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[#F5D061]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
                )}
                {theme === 'dark' ? 'Switch to Light Ivory' : 'Switch to Obsidian Gold'}
              </span>
            </button>

            <a
              href={SITE_LINKS.teamLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-[#050507] accent-gradient-bg"
            >
              <span>Team Login (interactup.in)</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
