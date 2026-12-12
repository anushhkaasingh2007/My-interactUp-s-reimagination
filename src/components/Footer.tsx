import React from 'react';
import { SITE_LINKS } from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';

interface FooterProps {
  onSelectSection: (id: WorkspaceSectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectSection }) => {
  return (
    <footer className="border-t border-slate-900/10 bg-[#FAF8F4] pt-14 pb-22 text-slate-700 dark:border-[#D4AF37]/15 dark:bg-[#050507] dark:text-stone-300 sm:pb-18">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-900/10 pb-10 dark:border-[#D4AF37]/15 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onSelectSection('home');
              }}
              className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold text-slate-950 dark:text-white"
            >
              <img
                src="/assets/images/logo.png"
                alt="InteractUp Logo"
                className="h-8 w-8 rounded-lg object-contain"
                referrerPolicy="no-referrer"
              />
              <span>
                INTERACT<span className="accent-gradient-text">UP</span>
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-stone-400">
              A global community of student builders and creative minds, upskilling, networking, and growing beyond limits.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-700 dark:hover:text-[#F5D061]"
              >
                LinkedIn
              </a>
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-700 dark:hover:text-[#F5D061]"
              >
                Instagram
              </a>
              <a
                href={SITE_LINKS.teamLogin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-700 dark:hover:text-[#F5D061]"
              >
                Team Login
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Quick Navigation
            </h2>
            <ul className="mt-2 space-y-0.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('home')}
                  className="inline-flex min-h-[44px] items-center hover:text-amber-700 dark:hover:text-[#F5D061]"
                >
                  Home Lounge &amp; 13 Hubs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('booth')}
                  className="inline-flex min-h-[44px] items-center hover:text-amber-700 dark:hover:text-[#F5D061]"
                >
                  30-Second Speaker Booth
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('immersion')}
                  className="inline-flex min-h-[44px] items-center hover:text-amber-700 dark:hover:text-[#F5D061]"
                >
                  University Immersion Program
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('streak')}
                  className="inline-flex min-h-[44px] items-center hover:text-amber-700 dark:hover:text-[#F5D061]"
                >
                  Streak Arena &amp; Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('committee')}
                  className="inline-flex min-h-[44px] items-center hover:text-amber-700 dark:hover:text-[#F5D061]"
                >
                  National Core Committee
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('portal')}
                  className="inline-flex min-h-[44px] items-center hover:text-amber-700 dark:hover:text-[#F5D061]"
                >
                  Application Portal (All 9 Forms)
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Join Ecosystem
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-stone-400">
              Have specific partnership queries? Reach our team:
            </p>
            <a
              href={SITE_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-[#FDE68A] dark:hover:bg-[#D4AF37]/10"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-stone-400">
          <p>© 2026 InteractUp Community. All rights reserved. Created for students and builders.</p>
          <p>Built on the &quot;From Silence to Stage&quot; interactive experience</p>
        </div>
      </div>
    </footer>
  );
};
