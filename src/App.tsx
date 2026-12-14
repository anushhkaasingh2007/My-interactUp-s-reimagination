import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppRoute, normalizeRoute, ROUTE_SEO_CONFIG } from './content/seoConfig';
import { SidebarNav, WorkspaceSectionId } from './components/SidebarNav';
import { Navbar } from './components/Navbar';
import { CommandSearchModal } from './components/CommandSearchModal';
import { StageConciergeDrawer } from './components/StageConciergeDrawer';
import { HeroParticleStage } from './components/HeroParticleStage';
import { LiveProjectsIndiaMap } from './components/LiveProjectsIndiaMap';
import { InitiativesConstellation } from './components/InitiativesConstellation';
import { StreakAndPortfolio } from './components/StreakAndPortfolio';
import { SpeakerBooth } from './components/SpeakerBooth';
import { CommunityEcosystem, CommunityViewMode } from './components/CommunityEcosystem';
import { ImmersionPage } from './components/ImmersionPage';
import { PartnershipsPage } from './components/PartnershipsPage';
import { InitiativesAchievementsPage } from './components/InitiativesAchievementsPage';
import { Footer } from './components/Footer';
import {
  COMMITTEE_MEMBERS,
  GALLERY_ITEMS,
  HERO_CONTENT,
  INITIATIVES_LIST,
} from './content/siteContent';
import { DELHI_FEATURED_MONUMENTS, IMMERSION_HERO } from './content/immersionContent';
import { ATTACHED_MEDIA_GALLERY } from './content/knowledgeBase';

const VALID_SECTIONS: WorkspaceSectionId[] = [
  'home',
  'initiatives',
  'partners',
  'immersion',
  'booth',
  'gallery',
  'streak',
  'matchmaker',
  'announcements',
  'committee',
  'startup',
  'nutrients',
  'impact',
  'portal',
];

function deriveInitialSection(): WorkspaceSectionId {
  if (typeof window === 'undefined') return 'home';
  const r = normalizeRoute(window.location.pathname);
  if (r === '/initiatives') return 'initiatives';
  if (r === '/partners') return 'partners';
  if (r === '/booth') return 'booth';
  if (r === '/immersion' || r === '/immersion.html') return 'immersion';

  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (hash === 'community') return 'committee';
  if (hash === 'launchpad') return 'startup';
  if (VALID_SECTIONS.includes(hash as WorkspaceSectionId)) {
    return hash as WorkspaceSectionId;
  }
  return 'home';
}

function sectionToSeoRoute(section: WorkspaceSectionId): AppRoute {
  if (section === 'initiatives') return '/initiatives';
  if (section === 'partners') return '/partners';
  if (section === 'booth') return '/booth';
  if (section === 'immersion') return '/immersion.html';
  return '/';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<WorkspaceSectionId>(deriveInitialSection);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    const route = sectionToSeoRoute(activeSection);
    const meta = ROUTE_SEO_CONFIG[route];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', meta.title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${window.location.origin}${meta.canonicalPath}`);
    }
  }, [activeSection]);

  useEffect(() => {
    const onPop = () => {
      setActiveSection(deriveInitialSection());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Preload all key visual assets immediately on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urls = Array.from(
      new Set(
        [
          ...ATTACHED_MEDIA_GALLERY.map((g) => g.src),
          ...HERO_CONTENT.heroSlides.map((s) => s.image),
          ...COMMITTEE_MEMBERS.map((m) => m.image),
          ...INITIATIVES_LIST.map((i) => i.image),
          ...GALLERY_ITEMS.filter((g) => g.type === 'image').map((g) => g.src),
          ...IMMERSION_HERO.photos.map((g) => g.src),
          ...DELHI_FEATURED_MONUMENTS.map((d) => d.img),
        ].filter((src): src is string => typeof src === 'string' && src.length > 0)
      )
    );

    const preloaded: HTMLImageElement[] = [];
    const timer = window.setTimeout(() => {
      urls.forEach((src) => {
        const img = new window.Image();
        img.decoding = 'async';
        img.src = src;
        preloaded.push(img);
      });
    }, 0);

    return () => {
      window.clearTimeout(timer);
      preloaded.length = 0;
    };
  }, []);

  const handleSelectSection = useCallback((id: WorkspaceSectionId, hash?: string) => {
    setActiveSection(id);

    let nextUrl = '/';
    if (id === 'initiatives') nextUrl = '/initiatives';
    else if (id === 'partners') nextUrl = '/partners';
    else if (id === 'booth') nextUrl = '/booth';
    else if (id === 'immersion') nextUrl = '/immersion.html';
    else if (id === 'home') nextUrl = hash ? `/${hash}` : '/';
    else nextUrl = `/#${id}`;

    if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    if (hash) {
      window.setTimeout(() => {
        const target = document.getElementById(hash.replace(/^#/, ''));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const isCommunityView = (
    ['gallery', 'matchmaker', 'announcements', 'committee', 'startup', 'nutrients', 'impact', 'portal'] as WorkspaceSectionId[]
  ).includes(activeSection);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#0F2942] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <SidebarNav
        activeSection={activeSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSelectSection={(id) => handleSelectSection(id)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenChat={() => setChatOpen(true)}
      />

      {/* Right Main Column */}
      <div
        className={`flex min-w-0 flex-1 flex-col transition-[padding-left] duration-200 ${
          sidebarCollapsed ? 'lg:pl-[76px]' : 'lg:pl-[264px]'
        }`}
      >
        <Navbar
          activeSection={activeSection}
          onSelectSection={(id) => handleSelectSection(id)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenChat={() => setChatOpen(true)}
        />

        <main
          id="main-content"
          key={activeSection}
          className="animate-section-in min-w-0 flex-1 overflow-x-clip"
        >
          {activeSection === 'home' && (
            <>
              <HeroParticleStage onSelectSection={handleSelectSection} />
              <LiveProjectsIndiaMap onSelectSection={handleSelectSection} />
              <InitiativesConstellation />
              <SpeakerBooth
                compactPreview
                onOpenFullBooth={() => handleSelectSection('booth')}
              />
              <StreakAndPortfolio />
              <CommunityEcosystem
                view="home-tail"
                onSelectSection={handleSelectSection}
              />
            </>
          )}

          {activeSection === 'initiatives' && <InitiativesAchievementsPage />}

          {activeSection === 'partners' && (
            <PartnershipsPage onSelectSection={handleSelectSection} />
          )}

          {activeSection === 'immersion' && (
            <ImmersionPage onSelectSection={handleSelectSection} />
          )}

          {activeSection === 'booth' && (
            <div className="bg-slate-50">
              <div className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-6 lg:px-8">
                <button
                  type="button"
                  onClick={() => handleSelectSection('home')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Overview</span>
                </button>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-5xl">
                  30-Second Speaker Booth &amp; Voiceprint Studio
                </h1>
                <p className="mt-3 max-w-2xl text-base text-slate-600">
                  Practice impromptu public speaking free online with real-time speech pacing,
                  filler-word tracking, stage diagnostics, and on-device Voiceprint export.
                </p>
              </div>
              <SpeakerBooth />
            </div>
          )}

          {activeSection === 'streak' && (
            <div className="bg-slate-50">
              <div className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-6 lg:px-8">
                <button
                  type="button"
                  onClick={() => handleSelectSection('home')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Overview</span>
                </button>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-5xl">
                  Streak Simulator &amp; LinkedIn Portfolio Builder
                </h1>
                <p className="mt-3 max-w-2xl text-base text-slate-600">
                  Preview the Certificate Streak Ladder and turn your speaking wins into structured
                  LinkedIn milestone posts.
                </p>
              </div>
              <StreakAndPortfolio />
            </div>
          )}

          {isCommunityView && (
            <CommunityEcosystem
              view={activeSection as CommunityViewMode}
              onSelectSection={handleSelectSection}
            />
          )}
        </main>

        <Footer onSelectSection={handleSelectSection} />
      </div>

      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSection={handleSelectSection}
      />

      <StageConciergeDrawer
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        activeSection={activeSection}
        onSelectSection={(id) => handleSelectSection(id)}
      />
    </div>
  );
}
