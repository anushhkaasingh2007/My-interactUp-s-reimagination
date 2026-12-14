import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  ECOSYSTEM_HIGHLIGHTS,
  GALLERY_ITEMS,
  GalleryItem,
  INITIATIVES_LIST,
  InitiativeItem,
  SITE_LINKS,
} from '../content/siteContent';
import {
  ATTACHED_EVENTS,
  ATTACHED_MEDIA_GALLERY,
  AttachedMediaGalleryItem,
} from '../content/knowledgeBase';

export const InitiativesAchievementsPage: React.FC = () => {
  const [initFilter, setInitFilter] = useState<'all' | 'soft' | 'hard' | 'exec' | 'community'>('all');
  const [selectedInit, setSelectedInit] = useState<InitiativeItem | null>(null);

  const [galleryFilter, setGalleryFilter] = useState<
    'all' | 'Speaking & Debate' | 'International Summit' | 'Innovation & Pitch'
  >('all');
  const [lightboxItem, setLightboxItem] = useState<AttachedMediaGalleryItem | null>(null);

  const [talksFilter, setTalksFilter] = useState<'all' | 'talks' | 'battles' | 'workshops'>('all');
  const [talkLightbox, setTalkLightbox] = useState<GalleryItem | null>(null);

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const timelineEvents = useMemo(() => {
    return [...ATTACHED_EVENTS].sort((a, b) => b.dateIso.localeCompare(a.dateIso));
  }, []);

  const filteredInitiatives = useMemo(() => {
    if (initFilter === 'all') return INITIATIVES_LIST;
    return INITIATIVES_LIST.filter((i) => i.category === initFilter);
  }, [initFilter]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'all') return ATTACHED_MEDIA_GALLERY;
    return ATTACHED_MEDIA_GALLERY.filter((g) => g.category === galleryFilter);
  }, [galleryFilter]);

  const speakerAndWorkshopItems = useMemo(() => {
    const photos = GALLERY_ITEMS.filter((g) => g.type === 'image');
    if (talksFilter === 'all') return photos;
    return photos.filter((g) => g.category === talksFilter);
  }, [talksFilter]);

  const openPosterBySrc = (eventId: string, src?: string) => {
    const found =
      (src && ATTACHED_MEDIA_GALLERY.find((g) => g.src === src)) ||
      ATTACHED_MEDIA_GALLERY.find((g) => g.eventId === eventId);
    if (found) setLightboxItem(found);
  };

  const lightboxIndex = lightboxItem
    ? ATTACHED_MEDIA_GALLERY.findIndex((g) => g.id === lightboxItem.id)
    : -1;

  const stepLightbox = (dir: -1 | 1) => {
    if (lightboxIndex < 0) return;
    const nextIdx =
      (lightboxIndex + dir + ATTACHED_MEDIA_GALLERY.length) % ATTACHED_MEDIA_GALLERY.length;
    setLightboxItem(ATTACHED_MEDIA_GALLERY[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem && !selectedInit && !talkLightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setSelectedInit(null);
        setTalkLightbox(null);
      } else if (lightboxItem && e.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (lightboxItem && e.key === 'ArrowRight') {
        stepLightbox(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem, selectedInit, talkLightbox, lightboxIndex]);

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Programs, National Challenges &amp; Official Archive
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-5xl">
                Initiatives &amp; Achievements
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Browse all 13 InteractUp community initiatives, chronological 2026 events and winners,
                corporate speaker sessions, national competitions across Unstop, LinkedIn, and
                Instagram, and all {ATTACHED_MEDIA_GALLERY.length} enhanced event posters.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
              >
                <span>InteractUp LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
              >
                <span>Instagram @interactup</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#attached-gallery-section"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163A5C]"
            >
              All {ATTACHED_MEDIA_GALLERY.length} Event Posters
            </a>
            <a
              href="#timeline-section"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
            >
              2026 Timeline
            </a>
            <a
              href="#ecosystem-highlights"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
            >
              LinkedIn, Instagram &amp; Talks
            </a>
            <a
              href="#all-initiatives"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
            >
              13 Initiatives Directory
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 1: FULL ENHANCED EVENT POSTER & DELEGATION GALLERY (UNCROPPED) */}
      <section
        id="attached-gallery-section"
        className="border-b border-slate-200 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Complete Event Visuals Archive
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Achievements, Winners &amp; Delegation Gallery ({ATTACHED_MEDIA_GALLERY.length})
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Every attached poster, winner announcement, judge spotlight, and delegation card—rendered uncropped and click-to-zoom.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                ['all', 'International Summit', 'Innovation & Pitch', 'Speaking & Debate'] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`min-h-[40px] whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    galleryFilter === cat
                      ? 'border-[#0F2942] bg-[#0F2942] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-600'
                  }`}
                >
                  {cat === 'all' ? `All Visuals (${ATTACHED_MEDIA_GALLERY.length})` : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left shadow-xs transition-all hover:border-blue-600 hover:shadow-md"
              >
                <div className="relative flex h-80 w-full items-center justify-center overflow-hidden bg-slate-100 p-3 sm:h-96">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-700 shadow-xs transition-colors group-hover:border-blue-600 group-hover:text-blue-700">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="border-t border-slate-200 bg-white p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-blue-700">
                    {item.displayDate} · {item.category}
                  </div>
                  <div className="mt-1 line-clamp-2 text-sm font-bold text-slate-900">
                    {item.caption}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: CHRONOLOGICAL ACHIEVEMENTS & EVENTS TIMELINE */}
      <section id="timeline-section" className="border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Chronological Timeline
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Documented 2026 Events &amp; Outcomes
              </h2>
            </div>
            <div className="font-mono-tabular text-xs font-medium text-slate-500">
              Schedule compared against today&apos;s date ({todayIso})
            </div>
          </div>

          <div className="relative mt-10 space-y-6 border-l-2 border-slate-200 pl-6 sm:pl-8">
            {timelineEvents.map((evt) => {
              const isUpcoming = evt.dateIso >= todayIso;
              return (
                <article
                  key={evt.id}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] top-7 h-4 w-4 rounded-full border-2 border-white sm:-left-[41px] ${
                      isUpcoming ? 'bg-blue-700' : 'bg-[#0F2942]'
                    }`}
                  />

                  <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#0F2942]">
                          <Calendar className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                          {evt.displayDate}
                          {evt.time ? ` · ${evt.time}` : ''}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {evt.mode}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            isUpcoming
                              ? 'bg-blue-50 text-blue-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {isUpcoming ? (
                            <Clock className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          )}
                          {isUpcoming ? 'Upcoming' : 'Completed'}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold text-slate-900">{evt.title}</h3>
                      <p className="mt-0.5 text-xs font-semibold text-blue-700">{evt.subtitle}</p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{evt.summary}</p>

                      {evt.guestOrJudge && (
                        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700">
                          <strong className="text-slate-900">Chief Guest &amp; Judge:</strong>{' '}
                          {evt.guestOrJudge}
                        </div>
                      )}

                      <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                        {evt.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {evt.winners && evt.winners.length > 0 && (
                        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Winners
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-2">
                            {evt.winners.map((w) => (
                              <span
                                key={w}
                                className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-900"
                              >
                                {w}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {evt.prizesOrRecognition && evt.prizesOrRecognition.length > 0 && (
                        <div className="mt-3 text-xs font-medium text-slate-700">
                          <strong className="text-slate-900">Recognition / Results:</strong>{' '}
                          {evt.prizesOrRecognition.join(' · ')}
                        </div>
                      )}

                      {evt.delegations && evt.delegations.length > 0 && (
                        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Featured Country Delegations
                          </div>
                          <div className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                            {evt.delegations.map((del) => (
                              <div key={del}>{del}</div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Full-clarity uncropped event poster cards */}
                    <div
                      className={`grid shrink-0 gap-3 ${
                        evt.images.length === 1
                          ? 'grid-cols-1 xl:w-64'
                          : 'grid-cols-2 sm:grid-cols-3 xl:w-[420px] xl:grid-cols-2'
                      }`}
                    >
                      {evt.images.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => openPosterBySrc(evt.id, img.src)}
                          aria-label={`Inspect ${img.caption || `poster ${i + 1} for ${evt.title}`}`}
                          className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-2 text-left transition-all hover:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <div className="flex h-44 w-full items-center justify-center sm:h-48">
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="eager"
                              decoding="async"
                              className="h-full w-full rounded object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <span className="mt-1.5 line-clamp-1 px-1 text-[11px] font-semibold text-slate-600 group-hover:text-blue-700">
                            Click to inspect
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: LINKEDIN, INSTAGRAM, UNSTOP & INSPIRETALK HIGHLIGHTS */}
      <section
        id="ecosystem-highlights"
        className="border-b border-slate-200 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Verified Activities Beyond Summits
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              National Challenges, Corporate Talks &amp; Social Highlights
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Key competitions, professional sessions, speaking formats, and pan-India audit
              assignments documented across InteractUp&apos;s LinkedIn, Instagram, and Unstop channels.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_HIGHLIGHTS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-blue-600 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-blue-700">{item.category}</span>
                    <span className="font-medium text-slate-500">{item.channel}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-blue-700">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 border-t border-slate-200 pt-3 text-xs font-semibold text-[#0F2942]">
                  <span>View Channel</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>

          {/* Documented Industry Speaker Talks, Speaking Battles & City Workshops */}
          <div className="mt-14">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Industry Leader Talks &amp; Speaking Format Highlights
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Featured sessions with Bain &amp; Company, Paytm, Volvo India, CA/CFA panels,
                  Bangalore meetups, and debate formats.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'all', label: 'All Sessions' },
                    { key: 'talks', label: 'Leader Talks' },
                    { key: 'battles', label: 'Debates & Battles' },
                    { key: 'workshops', label: 'Workshops & Meetups' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTalksFilter(t.key)}
                    className={`min-h-[38px] whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      talksFilter === t.key
                        ? 'border-[#0F2942] bg-[#0F2942] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-600'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {speakerAndWorkshopItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTalkLightbox(item)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left transition-all hover:border-blue-600 hover:bg-white"
                >
                  <div className="flex aspect-video w-full items-center justify-center overflow-hidden bg-slate-100 p-2">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="border-t border-slate-200 bg-white p-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-blue-700">
                      {item.tag}
                    </div>
                    <div className="mt-1 text-base font-bold text-slate-900">{item.title}</div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ALL 13 INTERACTUP INITIATIVES */}
      <section id="all-initiatives" className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                13 Specialized Programs
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Community Initiatives Directory
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All (13)' },
                { key: 'soft', label: 'Soft Skills & Stage' },
                { key: 'hard', label: 'Hard Skills & Careers' },
                { key: 'exec', label: 'Execution & Startups' },
                { key: 'community', label: 'Wellness & Global' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setInitFilter(t.key as typeof initFilter)}
                  className={`min-h-[40px] whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    initFilter === t.key
                      ? 'border-[#0F2942] bg-[#0F2942] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-blue-600'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredInitiatives.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedInit(item)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-colors hover:border-blue-600"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-1 flex-col bg-white p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-blue-700">{item.categoryLabel}</span>
                    <span className="font-medium text-slate-500">{item.cost || 'Free'}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{item.name}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#0F2942]">
                    <span>{item.duration || 'Ongoing'}</span>
                    <span className="text-blue-700">View Program Details</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Initiative Detail Modal */}
      {selectedInit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedInit.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setSelectedInit(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedInit.image}
              alt={selectedInit.name}
              className="h-48 w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                    {selectedInit.categoryLabel} · {selectedInit.cost || 'Free'}
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">{selectedInit.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedInit(null)}
                  aria-label="Close dialog"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{selectedInit.desc}</p>
              {selectedInit.details && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                  <strong className="text-slate-900">Structure:</strong> {selectedInit.details}
                </div>
              )}
              {selectedInit.benefits && (
                <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                  <strong className="text-slate-900">Included Benefits:</strong>{' '}
                  {selectedInit.benefits}
                </div>
              )}
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedInit(null)}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <a
                  href={selectedInit.applyUrl || SITE_LINKS.whatsappOfficial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2942] px-5 text-xs font-semibold text-white hover:bg-[#163A5C]"
                >
                  <span>Apply / Join Program</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event Material Lightbox with Prev / Next */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div className="min-w-0 pr-4">
                <div className="text-[11px] font-semibold text-blue-700">
                  {lightboxItem.displayDate} · {lightboxItem.category} ({lightboxIndex + 1}/
                  {ATTACHED_MEDIA_GALLERY.length})
                </div>
                <div className="truncate text-sm font-bold text-slate-900">
                  {lightboxItem.caption}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous visual"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next visual"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto bg-slate-100 p-4 text-center">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="mx-auto max-h-[76vh] w-auto rounded-lg object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Leader Talks / Workshop Photo Modal */}
      {talkLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={talkLightbox.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setTalkLightbox(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <div className="text-xs font-semibold text-blue-700">{talkLightbox.tag}</div>
                <h3 className="text-base font-bold text-slate-900">{talkLightbox.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setTalkLightbox(null)}
                aria-label="Close speaker lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-slate-100 p-4 text-center">
              <img
                src={talkLightbox.src}
                alt={talkLightbox.title}
                className="mx-auto max-h-[60vh] w-auto rounded-lg object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="px-5 py-4 text-sm leading-relaxed text-slate-600">
              {talkLightbox.desc}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
