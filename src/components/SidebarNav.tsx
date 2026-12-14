import React from 'react';
import {
  Award,
  Brain,
  ChevronLeft,
  ChevronRight,
  Compass,
  FolderOpen,
  GraduationCap,
  Handshake,
  Home,
  Images,
  Layers,
  Megaphone,
  MessageSquare,
  Mic,
  Rocket,
  Search,
  Users,
  X,
} from 'lucide-react';

export type WorkspaceSectionId =
  | 'home'
  | 'initiatives'
  | 'partners'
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

export interface WorkspaceNavItem {
  id: WorkspaceSectionId;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const WORKSPACE_NAV_ITEMS: WorkspaceNavItem[] = [
  { id: 'home', label: 'Overview', subtitle: 'Community, Cities & Impact', icon: Home },
  { id: 'initiatives', label: 'Initiatives & Achievements', subtitle: '13 Hubs, Timeline & Gallery', icon: Layers },
  { id: 'partners', label: 'Partner with Us', subtitle: 'Brands & Colleges', icon: Handshake },
  { id: 'immersion', label: 'University Immersion', subtitle: 'New Delhi Flagship', icon: GraduationCap },
  { id: 'booth', label: 'Speaker Booth', subtitle: '30s Practice & Voiceprint', icon: Mic },
  { id: 'gallery', label: 'Media & Talks', subtitle: 'Leader Sessions & Events', icon: Images },
  { id: 'streak', label: 'Streak & Portfolio', subtitle: 'Certificates & LinkedIn', icon: Award },
  { id: 'matchmaker', label: 'Circle Matchmaker', subtitle: 'Find Your Group', icon: Compass },
  { id: 'announcements', label: 'Updates', subtitle: 'Verified Announcements', icon: Megaphone },
  { id: 'committee', label: 'Core Committee', subtitle: 'Leadership & Charter', icon: Users },
  { id: 'startup', label: 'Startup Launchpad', subtitle: 'MVP & Pitching', icon: Rocket },
  { id: 'nutrients', label: 'Mind Nutrients', subtitle: 'Weekly Peer Learning', icon: Brain },
  { id: 'impact', label: 'Mission & FAQ', subtitle: 'Pillars & Answers', icon: Award },
  { id: 'portal', label: 'Application Portal', subtitle: 'All 9 Forms & Links', icon: FolderOpen },
];

interface SidebarNavProps {
  activeSection: WorkspaceSectionId;
  onSelectSection: (id: WorkspaceSectionId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenSearch: () => void;
  onOpenChat: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenSearch,
  onOpenChat,
}) => {
  const handleSelect = (id: WorkspaceSectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const navContent = (isMobileDrawer = false) => (
    <div className="flex h-full flex-col bg-white text-slate-900">
      <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-4">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="InteractUp Overview"
        >
          <img
            src="/assets/images/logo.png"
            alt="InteractUp Logo"
            className="h-8 w-8 rounded-lg border border-slate-200 bg-white object-contain"
          />
          {(!collapsed || isMobileDrawer) && (
            <span className="text-base font-extrabold tracking-tight text-[#0F2942]">
              INTERACT<span className="text-blue-700">UP</span>
            </span>
          )}
        </button>

        {isMobileDrawer ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-2.5 py-2" aria-label="Section Switcher">
        {WORKSPACE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              title={collapsed && !isMobileDrawer ? item.label : undefined}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                isActive
                  ? 'bg-[#0F2942] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-500 group-hover:text-blue-700'
                }`}
              />
              {(!collapsed || isMobileDrawer) && (
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-semibold leading-tight">
                    {item.label}
                  </div>
                  <div
                    className={`mt-0.5 truncate text-[11px] leading-tight ${
                      isActive ? 'text-slate-200' : 'text-slate-400'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-slate-200 bg-white p-3">
        <div className={`grid gap-2 ${collapsed && !isMobileDrawer ? 'grid-cols-1' : 'grid-cols-2'}`}>
          <button
            type="button"
            onClick={() => {
              onOpenChat();
              onCloseMobile();
            }}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-[#0F2942] hover:border-blue-600 hover:bg-blue-50"
            title="Stage Concierge"
          >
            <MessageSquare className="h-3.5 w-3.5 text-blue-700" />
            {(!collapsed || isMobileDrawer) && <span>Concierge</span>}
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenSearch();
              onCloseMobile();
            }}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700"
            title="Search site"
          >
            <Search className="h-3.5 w-3.5" />
            {(!collapsed || isMobileDrawer) && <span>Search</span>}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden border-r border-slate-200 bg-white transition-[width] duration-200 lg:block ${
          collapsed ? 'w-[76px]' : 'w-[264px]'
        }`}
        aria-label="InteractUp Workspace Navigation"
      >
        {navContent(false)}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw] border-r border-slate-200 bg-white shadow-xl">
            {navContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
