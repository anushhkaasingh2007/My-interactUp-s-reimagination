import React from 'react';
import {
  Home,
  Mic,
  GraduationCap,
  Images,
  Trophy,
  Compass,
  Megaphone,
  Users,
  Rocket,
  Brain,
  Award,
  FolderOpen,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  Moon,
  ExternalLink,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SITE_LINKS } from '../content/siteContent';

export type WorkspaceSectionId =
  | 'home'
  | 'immersion'
  | 'booth'
  | 'gallery'
  | 'streak'
  | 'matchmaker'
  | 'announcements'
  | 'committee'
  | 'startup'
  | 'nutrients'
  | 'impact'
  | 'portal';

export interface AsideNavItem {
  id: WorkspaceSectionId;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const ASIDE_ITEMS: AsideNavItem[] = [
  { id: 'home', label: 'Home Lounge', sub: 'Overview, Cities & 13 Hubs', icon: Home },
  { id: 'immersion', label: 'Immersion', sub: 'New Delhi Flagship', icon: GraduationCap },
  { id: 'booth', label: 'Speak Booth', sub: '30s + Voiceprint', icon: Mic },
  { id: 'gallery', label: 'Event Gallery', sub: 'Archive & Reels', icon: Images },
  { id: 'streak', label: 'Streak Arena', sub: 'Ladder & LinkedIn', icon: Trophy },
  { id: 'matchmaker', label: 'Circle Matches', sub: '3-Step Quiz', icon: Compass },
  { id: 'announcements', label: 'Announcements', sub: 'Live Updates', icon: Megaphone },
  { id: 'committee', label: 'Core Committee', sub: 'Leaders & Charter', icon: Users },
  { id: 'startup', label: 'Startup Launch', sub: 'MVP & Pitching', icon: Rocket },
  { id: 'nutrients', label: 'Mind Nutrients', sub: 'Peer Micro-Learning', icon: Brain },
  { id: 'impact', label: 'Impact & Brand', sub: 'Metrics, Proof & FAQ', icon: Award },
  { id: 'portal', label: 'Application Portal', sub: 'All 9 Forms & Links', icon: FolderOpen },
];

interface SidebarNavProps {
  activeSection: WorkspaceSectionId;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onSelectSection: (id: WorkspaceSectionId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenChat: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeSection,
  collapsed,
  onToggleCollapse,
  onSelectSection,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenChat,
  soundEnabled,
  onToggleSound,
}) => {
  return (
    <aside
      aria-label="InteractUp Workspace Navigation"
      className={`sticky top-0 z-30 hidden h-dvh shrink-0 flex-col overflow-hidden border-r border-slate-900/10 bg-[#FAF8F4] transition-[width] duration-200 dark:border-[#D4AF37]/15 dark:bg-[#050507] lg:flex ${
        collapsed ? 'w-[78px]' : 'w-[280px]'
      }`}
    >
      {/* Top Brand + Collapse */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-slate-900/10 dark:border-[#D4AF37]/15 ${
          collapsed ? 'justify-center px-2' : 'justify-between gap-2 px-3.5'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelectSection('home')}
          aria-label="InteractUp Home Lounge"
          className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <img
            src="/assets/images/logo.png"
            alt="InteractUp Logo"
            className="h-8 w-8 shrink-0 rounded-lg object-contain"
            referrerPolicy="no-referrer"
          />
          {!collapsed && (
            <span className="font-display text-[15px] font-extrabold tracking-normal text-slate-950 whitespace-nowrap dark:text-white">
              INTERACT<span className="accent-gradient-text">UP</span>
            </span>
          )}
        </button>

        {!collapsed && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-900/5 hover:text-slate-950 dark:text-stone-400 dark:hover:bg-[#D4AF37]/10 dark:hover:text-[#F5D061]"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {collapsed && (
        <div className="flex shrink-0 justify-center pt-2">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-900/5 hover:text-slate-950 dark:text-stone-400 dark:hover:bg-[#D4AF37]/10 dark:hover:text-[#F5D061]"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Scrollable Section List (automatically fills available vertical space) */}
      <nav aria-label="Section Switcher" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-2.5 py-2.5">
        {ASIDE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              title={collapsed ? item.label : undefined}
              className={`group flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3 py-1.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-[#D4AF37]/15 dark:text-[#FDE68A] dark:ring-1 dark:ring-[#D4AF37]/40'
                  : 'text-slate-700 hover:bg-slate-900/5 hover:text-slate-950 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-white'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive
                    ? 'text-[#F5D061]'
                    : 'text-slate-500 group-hover:text-slate-900 dark:text-stone-400 dark:group-hover:text-[#F5D061]'
                }`}
              />
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold leading-tight">
                    {item.label}
                  </div>
                  <div
                    className={`truncate text-[10px] leading-tight mt-0.5 ${
                      isActive
                        ? 'text-slate-300 dark:text-[#F5D061]/80'
                        : 'text-slate-500 dark:text-stone-500'
                    }`}
                  >
                    {item.sub}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Controls (always anchored cleanly inside viewport) */}
      <div className="shrink-0 space-y-1.5 border-t border-slate-900/10 p-2.5 dark:border-[#D4AF37]/15">
        <div className={`grid gap-1.5 ${collapsed ? 'grid-cols-1' : 'grid-cols-2'}`}>
          <button
            type="button"
            onClick={onOpenChat}
            title="Ask Stage Guide AI"
            className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-amber-600/25 bg-amber-500/10 px-2.5 text-xs font-semibold text-amber-900 hover:bg-amber-500/15 dark:border-[#D4AF37]/30 dark:bg-[#D4AF37]/10 dark:text-[#FDE68A] dark:hover:bg-[#D4AF37]/20"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            {!collapsed && <span className="truncate">AI Guide</span>}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            title="Search (Ctrl+K)"
            className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-900/10 px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:text-stone-300 dark:hover:bg-[#D4AF37]/10"
          >
            <Search className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            {!collapsed && <span className="truncate">Search</span>}
          </button>
        </div>

        <div className={`grid gap-1.5 ${collapsed ? 'grid-cols-1' : 'grid-cols-2'}`}>
          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute stage chimes' : 'Enable stage chimes'}
            aria-label={soundEnabled ? 'Mute stage chimes' : 'Enable stage chimes'}
            className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-900/10 px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:text-stone-300 dark:hover:bg-[#D4AF37]/10"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
            )}
            {!collapsed && (
              <span className="truncate">{soundEnabled ? 'Audio On' : 'Muted'}</span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Light Ivory' : 'Switch to Obsidian Gold'}
            aria-label={theme === 'dark' ? 'Switch to Light Ivory' : 'Switch to Obsidian Gold'}
            className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-900/10 px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:text-stone-300 dark:hover:bg-[#D4AF37]/10"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 shrink-0 text-[#F5D061]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
            )}
            {!collapsed && (
              <span className="truncate">{theme === 'dark' ? 'Ivory' : 'Obsidian'}</span>
            )}
          </button>
        </div>

        <a
          href={SITE_LINKS.teamLogin}
          target="_blank"
          rel="noopener noreferrer"
          title="Team Login"
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-3 text-xs font-bold text-[#050507] accent-gradient-bg shadow-sm transition-transform hover:scale-[1.01]"
        >
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {!collapsed && <span>Team Login</span>}
        </a>
      </div>
    </aside>
  );
};
