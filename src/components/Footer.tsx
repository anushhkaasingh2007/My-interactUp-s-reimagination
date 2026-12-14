import React from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { SITE_LINKS } from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';

interface FooterProps {
  onSelectSection: (id: WorkspaceSectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectSection }) => {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onSelectSection('home')}
              className="flex items-center gap-2.5 text-left"
              aria-label="InteractUp Overview"
            >
              <img
                src="/assets/images/logo.png"
                alt="InteractUp Logo"
                className="h-9 w-9 rounded-lg border border-slate-200 bg-white object-contain"
              />
              <span className="text-lg font-extrabold tracking-tight text-[#0F2942]">
                INTERACT<span className="text-blue-700">UP</span>
              </span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              A global public speaking &amp; leadership community empowering students, professionals,
              and institutions across 45+ cities through structured fluency cohorts, live projects, and
              international summits.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 hover:border-blue-600 hover:text-blue-700"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 hover:border-blue-600 hover:text-blue-700"
              >
                <span>Instagram</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={SITE_LINKS.teamLogin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 hover:border-blue-600 hover:text-blue-700"
              >
                <span>Team Login</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Quick Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('home')}
                  className="text-slate-600 hover:text-blue-700"
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('initiatives')}
                  className="text-slate-600 hover:text-blue-700"
                >
                  Initiatives &amp; Achievements
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('partners')}
                  className="text-slate-600 hover:text-blue-700"
                >
                  Partner with Us (Brands &amp; Colleges)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('immersion')}
                  className="text-slate-600 hover:text-blue-700"
                >
                  University Immersion Program
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('booth')}
                  className="text-slate-600 hover:text-blue-700"
                >
                  30-Second Speaker Booth
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSection('portal')}
                  className="text-slate-600 hover:text-blue-700"
                >
                  Application Portal (All 9 Forms)
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Direct Contact
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Questions regarding brand live projects, campus chapters, or upcoming events?
            </p>
            <a
              href={SITE_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} InteractUp Community. All rights reserved.</p>
          <p>From Silence to Stage · Official Portal</p>
        </div>
      </div>
    </footer>
  );
};
