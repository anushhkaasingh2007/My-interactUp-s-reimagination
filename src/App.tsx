import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppRoute, normalizeRoute, ROUTE_SEO_CONFIG } from './content/seoConfig';
import { SidebarNav, WorkspaceSectionId } from './components/SidebarNav';
import { Navbar } from './components/Navbar';
import { CommandSearchModal } from './components/CommandSearchModal';
import { StageConciergeDrawer } from './components/StageConciergeDrawer';
import { VoiceWaveSpine } from './components/VoiceWaveSpine';
import { HeroParticleStage } from './components/HeroParticleStage';
import { LiveProjectsIndiaMap } from './components/LiveProjectsIndiaMap';
import { InitiativesConstellation } from './components/InitiativesConstellation';
import { StreakAndPortfolio } from './components/StreakAndPortfolio';
import { SpeakerBooth } from './components/SpeakerBooth';
import { CommunityEcosystem, CommunityViewMode } from './components/CommunityEcosystem';
import { ImmersionPage } from './components/ImmersionPage';
import { Footer } from './components/Footer';
import {
  COMMITTEE_MEMBERS,
  GALLERY_ITEMS,
  HERO_CONTENT,
  INITIATIVES_LIST,
} from './content/siteContent';
import {
  DELHI_FEATURED_MONUMENTS,
  IMMERSION_HERO,
} from './content/immersionContent';
import {
  isStageSoundEnabled,
  playStageChime,
  setStageSoundEnabled,
} from './utils/stageAudio';

const VALID_SECTIONS: WorkspaceSectionId[] = [
  'home',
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
  if (section === 'booth') return '/booth';
  if (section === 'immersion') return '/immersion.html';
  return '/';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<WorkspaceSectionId>(deriveInitialSection);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('interactup_theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [voiceEnergy, setVoiceEnergy] = useState(0.15);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => isStageSoundEnabled());

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      setStageSoundEnabled(next);
      if (next) {
        playStageChime('star');
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('interactup_theme', theme);
  }, [theme]);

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

  // Preload Core Committee portraits, hero slides, initiatives, gallery, and immersion images immediately after mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urls = Array.from(
      new Set(
        [
          ...HERO_CONTENT.hologramSlides.map((s) => s.image),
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
    if (id === 'booth') nextUrl = '/booth';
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
    <div className="flex min-h-screen bg-[#FAF8F4] text-slate-900 dark:bg-[#050507] dark:text-stone-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#050507] accent-gradient-bg"
      >
        Skip to main content
      </a>

      {/* Left Collapsible Workspace Navigation Rail (lg+) */}
      <SidebarNav
        activeSection={activeSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        onSelectSection={(id) => handleSelectSection(id)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenChat={() => setChatOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Right Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          activeSection={activeSection}
          onSelectSection={(id) => handleSelectSection(id)}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenChat={() => setChatOpen(true)}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        {activeSection === 'home' && <VoiceWaveSpine voiceEnergy={voiceEnergy} />}

        <main id="main-content" key={activeSection} className="animate-section-in min-w-0 flex-1 overflow-x-clip">
          {activeSection === 'home' && (
            <>
              <HeroParticleStage
                onVoiceEnergyChange={setVoiceEnergy}
                onSelectSection={handleSelectSection}
              />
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

          {activeSection === 'immersion' && (
            <ImmersionPage onSelectSection={handleSelectSection} />
          )}

          {activeSection === 'booth' && (
            <div className="bg-[#FAF8F4] dark:bg-[#050507]">
              <div className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-6 lg:px-8">
                <button
                  type="button"
                  onClick={() => handleSelectSection('home')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 dark:text-stone-400 dark:hover:text-[#F5D061]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Home Lounge</span>
                </button>
                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance dark:text-white sm:text-5xl">
                  30-Second Speaker Booth &amp;{' '}
                  <span className="font-editorial font-normal italic accent-gradient-text">
                    Voiceprint Studio
                  </span>
                </h1>
                <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-stone-300">
                  Practice impromptu public speaking free online with real-time speech pacing, filler-word tracking, stage confidence diagnostics, and on-device Voiceprint artwork.
                </p>
              </div>
              <SpeakerBooth />
            </div>
          )}

          {activeSection === 'streak' && (
            <div className="bg-[#F3EFE6] dark:bg-[#050507]">
              <div className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-6 lg:px-8">
                <button
                  type="button"
                  onClick={() => handleSelectSection('home')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 dark:text-stone-400 dark:hover:text-[#F5D061]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Home Lounge</span>
                </button>
                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance dark:text-white sm:text-5xl">
                  Streak Arena &amp;{' '}
                  <span className="font-editorial font-normal italic accent-gradient-text">
                    LinkedIn Portfolio Studio
                  </span>
                </h1>
                <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-stone-300">
                  Simulate the lock-saved Certificate Streak Ladder and turn your speaking wins into verified LinkedIn portfolio posts.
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
        onOpenChange={setChatOpen}
        activeSection={activeSection}
        onSelectSection={(id) => handleSelectSection(id)}
      />
    </div>
  );
}
