# InteractUp — From Silence to Stage

> An immersive digital reimagination of **InteractUp** built for the **InteractUp Nexus National Hackathon (Website Reimagination Challenge)**.

Built around the interactive narrative **"From Silence to Stage"**, this platform transforms InteractUp into a multi-audience experience designed for **Students**, **Colleges**, **Professionals & Founders**, and **Companies & Brands**—available in **Obsidian Gold** and **Light Ivory** themes.

---

## Key Features & Experiences

### 1. Interactive 3D Hero Stage
- **Three.js Gold Particle Stage** reacting live to cursor tilt, mic volume, and Press-and-Hold / Spacebar input.
- Switch particle geometry live between **Voice Ribbon**, **3D Orbital Stage**, and **Double Helix** (with automatic 2D / reduced-motion fallbacks).
- Above-the-fold **4-Pathway Architectural Gateway** routing directly to Students, Colleges, Professionals & Founders, and Companies & Brands.

### 2. 30-Second Speaker Booth & On-Device Voiceprint Studio (`/booth`)
- Live 30-second impromptu speaking timer with 4 real-time structure cues (**Hook -> Core Point -> Evidence -> Stage Close**).
- Mirrored acoustic waveform canvas, browser speech-to-text transcription, and on-device **WPM & filler-word** diagnostics.
- **AI Stage Coach Scorecard** (`POST /api/speech-coach`) delivering clarity scores, hook ratings, actionable tips, and next practice topics.
- Export personalized **Voiceprint Artwork** or **InteractUp Speaker Pass** cards as downloadable PNGs in Obsidian Gold, Royal Bronze, or Warm Ivory editions (processed 100% client-side).

### 3. Pan-India Live Projects Map & 13-Star Constellation
- Interactive **Pan-India Execution Map** highlighting 45+ cities and tracks including **Mystery Audits**, **Fixed Asset Audits**, **Stock Audits**, **Market Research**, **Campus Activations**, and **Managed Competitions**.
- **13-Star Voice-Wave Constellation** with category filters covering all 13 InteractUp student and professional hubs.

### 4. University Immersion (`/immersion.html`) & Streak Arena
- Dedicated **New Delhi Immersion Program** showcase featuring pedagogy pillars, Mind Games explorer, 12 Delhi landmarks, modular itinerary tabs, and an interactive **Cohort Budget Estimator**.
- **Certificate Streak Simulator** demonstrating InteractUp's pause-on-loss progression alongside a **LinkedIn Portfolio Post Builder**.

### 5. Navigation, Accessibility & SEO
- **Workspace Navigation:** Collapsible desktop sidebar, tablet/mobile drawers, floating **AI Stage Guide** (`POST /api/chat`), `Ctrl+K` command search, and optional Web Audio stage chimes.
- **Technical SEO & SSR:** Server-side dynamic meta tags, canonical URLs, Open Graph / Twitter cards, `robots.txt`, `sitemap.xml`, and Schema.org JSON-LD (`EducationalOrganization`, `WebSite`, `BreadcrumbList`, `FAQPage`) served across `/`, `/booth`, and `/immersion.html`.

---

## Tech Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Three.js, GSAP ScrollTrigger, Motion, Lucide Icons
- **Backend & AI:** Node.js, Express, `@google/genai` (server-side AI Stage Concierge & Speech Coach)
- **Build & Tooling:** Vite, `tsx`

---

## Getting Started

### Local Development

    npm install
    cp .env.example .env
    npm run dev

### Production Build & Start

    npm run lint
    npm run build
    npm start
