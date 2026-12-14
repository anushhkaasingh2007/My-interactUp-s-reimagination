import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { buildJsonLdGraph, normalizeRoute, ROUTE_SEO_CONFIG } from './src/content/seoConfig.ts';
import { buildConciergeKnowledgePrompt } from './src/content/knowledgeBase.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const VALID_NAV_SECTIONS = [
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
] as const;

function resolveSiteUrl(req: express.Request): string {
  const configured = process.env.SITE_URL || process.env.APP_URL;
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`.replace(/\/+$/, '');
}

function escapeAttr(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function injectSeoMeta(template: string, siteUrl: string, pathname: string): string {
  const route = normalizeRoute(pathname);
  const meta = ROUTE_SEO_CONFIG[route];
  const canonicalUrl = `${siteUrl}${meta.canonicalPath}`;
  const ogImage = `${siteUrl}/assets/images/logo.png`;
  const jsonLd = JSON.stringify(buildJsonLdGraph(siteUrl, route));

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"[\s\S]*?\/>/,
    `<meta name="twitter:url" content="${escapeAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
  );
  html = html.replace(
    '<!--SSR_JSON_LD-->',
    `<script type="application/ld+json">${jsonLd}</script>`
  );
  return html;
}

async function generateWithFallback(
  ai: GoogleGenAI,
  buildRequest: (model: string, thinkingLevel: ThinkingLevel) => Parameters<GoogleGenAI['models']['generateContent']>[0]
) {
  try {
    return await ai.models.generateContent(buildRequest('gemini-4-hydrogen', ThinkingLevel.LOW));
  } catch (err) {
    const status = (err as { status?: number })?.status;
    const msg = err instanceof Error ? err.message : '';
    if (status === 503 || status === 429 || /503|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand/i.test(msg)) {
      return await ai.models.generateContent(buildRequest('gemini-3.5-flash-lite', ThinkingLevel.MINIMAL));
    }
    throw err;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  // Server-side Stage Concierge Route grounded strictly in knowledgeBase + server date
  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const activeSection =
      typeof req.body?.activeSection === 'string' ? req.body.activeSection.trim() : 'home';
    const rawHistory: unknown[] = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!rawMessage || rawMessage.length > 1000) {
      res.status(400).json({ error: 'Please provide a concise question between 1 and 1000 characters.' });
      return;
    }

    const todayIso = new Date().toISOString().slice(0, 10);
    const groundedSystemInstruction = buildConciergeKnowledgePrompt(todayIso);

    const conversationContext = rawHistory
      .slice(-6)
      .filter(
        (m: unknown): m is { role: string; text: string } =>
          Boolean(m && typeof m === 'object' && typeof (m as { text?: unknown }).text === 'string')
      )
      .map((m: { role: string; text: string }) => `${m.role === 'user' ? 'Visitor' : 'Concierge'}: ${m.text.slice(0, 500)}`)
      .join('\n');

    const promptText = `${
      conversationContext ? `Recent conversation:\n${conversationContext}\n\n` : ''
    }Today's Server Date: ${todayIso}
Visitor's current page section: ${activeSection}
Visitor's question: ${rawMessage}`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await generateWithFallback(ai, (model, thinkingLevel) => ({
        model,
        contents: promptText,
        config: {
          systemInstruction: groundedSystemInstruction,
          thinkingConfig: { thinkingLevel },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Concise factual answer strictly grounded in the Knowledge File.',
              },
              showWhatsAppLink: {
                type: Type.BOOLEAN,
                description:
                  'True whenever the Knowledge File lacks the requested answer or no upcoming dates exist after today.',
              },
              suggestedSections: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '1 to 3 relevant workspace section IDs to jump to.',
              },
            },
            required: ['reply', 'showWhatsAppLink', 'suggestedSections'],
          },
        },
      }));

      const rawJson = (response.text ?? '').trim();
      const parsed = JSON.parse(rawJson || '{}') as {
        reply?: string;
        showWhatsAppLink?: boolean;
        suggestedSections?: string[];
      };

      const filteredSections = Array.isArray(parsed.suggestedSections)
        ? parsed.suggestedSections
            .filter((s): s is (typeof VALID_NAV_SECTIONS)[number] =>
              VALID_NAV_SECTIONS.includes(s as (typeof VALID_NAV_SECTIONS)[number])
            )
            .slice(0, 3)
        : [];

      const cleanReply = (
        parsed.reply ||
        'I could not find that specific detail on our portal yet. Please connect directly with our team on WhatsApp for live schedules or custom inquiries.'
      )
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .trim();

      res.json({
        reply: cleanReply,
        showWhatsAppLink: Boolean(parsed.showWhatsAppLink),
        suggestedSections: filteredSections,
        serverDate: todayIso,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach Stage Concierge right now.';
      console.error('Gemini API error:', err);
      res.status(502).json({
        error: `Stage Concierge error: ${message}`,
      });
    }
  });

  // Server-side Stage Coach Scorecard Route for the 30-Second Speaker Booth
  app.post('/api/speech-coach', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim().slice(0, 260) : '';
    const transcript =
      typeof req.body?.transcript === 'string' ? req.body.transcript.trim().slice(0, 2500) : '';
    const wpm = typeof req.body?.wpm === 'number' ? Math.round(req.body.wpm) : 124;
    const fillerCount =
      typeof req.body?.fillerCount === 'number' ? Math.max(0, Math.round(req.body.fillerCount)) : 0;
    const wordCount =
      typeof req.body?.wordCount === 'number' ? Math.max(0, Math.round(req.body.wordCount)) : 0;
    const durationSec =
      typeof req.body?.durationSec === 'number' ? Math.max(5, Math.round(req.body.durationSec)) : 30;

    if (!topic) {
      res.status(400).json({ error: 'A Speaker Booth topic is required for coaching.' });
      return;
    }

    if (!transcript) {
      res.status(400).json({
        error:
          'Add your spoken transcript or 1–2 quick summary lines in the notes box above so Stage Coach can evaluate your speech.',
      });
      return;
    }

    const coachPrompt = `You are a constructive public speaking adjudicator inside InteractUp's "From Silence to Stage" 30-Second Speaker Booth.

Evaluate this 30-second impromptu speech:
- Topic: "${topic}"
- Duration: ${durationSec}s
- Pace: ${wpm} WPM | Word Count: ${wordCount} | Filler Words Detected: ${fillerCount}
- Transcript / Spoken Notes: "${transcript}"

Provide practical, concrete coaching focused on Hook (0-5s), Core Point (5-18s), Evidence (18-25s), Stage Close (25-30s), vocal pacing, and next-step practice inside InteractUp.`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await generateWithFallback(ai, (model, thinkingLevel) => ({
        model,
        contents: coachPrompt,
        config: {
          thinkingConfig: { thinkingLevel },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              clarityScore: {
                type: Type.NUMBER,
                description: 'Integer score from 55 to 99 evaluating clarity and structure.',
              },
              hookRating: {
                type: Type.STRING,
                description: 'Short label like "8.5/10 · Clear Opening Hook".',
              },
              stagePresence: {
                type: Type.STRING,
                description: '2-sentence practical stage presence evaluation tailored to the speech.',
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Exactly 2 crisp strengths observed in the speech.',
              },
              actionableTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Exactly 2 concrete improvement tips for the next 30s round.',
              },
              nextChallengeTopic: {
                type: Type.STRING,
                description: '1 crisp follow-up impromptu topic to try immediately in the booth.',
              },
            },
            required: [
              'clarityScore',
              'hookRating',
              'stagePresence',
              'strengths',
              'actionableTips',
              'nextChallengeTopic',
            ],
          },
        },
      }));

      const parsed = JSON.parse((response.text ?? '').trim() || '{}') as {
        clarityScore?: number;
        hookRating?: string;
        stagePresence?: string;
        strengths?: string[];
        actionableTips?: string[];
        nextChallengeTopic?: string;
      };

      res.json({
        clarityScore: Math.max(55, Math.min(99, Math.round(Number(parsed.clarityScore) || 82))),
        hookRating: parsed.hookRating || '8/10 · Direct Start',
        stagePresence:
          parsed.stagePresence || 'Steady delivery! Anchor your opening claim with one concrete example.',
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths.slice(0, 3) : [],
        actionableTips: Array.isArray(parsed.actionableTips) ? parsed.actionableTips.slice(0, 3) : [],
        nextChallengeTopic:
          parsed.nextChallengeTopic || 'Does structured preparation beat spontaneous confidence in leadership?',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach Stage Coach right now.';
      console.error('Gemini speech-coach error:', err);
      res.status(502).json({
        error: `Stage Coach error: ${message}`,
      });
    }
  });

  app.get('/robots.txt', (req, res) => {
    const siteUrl = resolveSiteUrl(req);
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const siteUrl = resolveSiteUrl(req);
    const today = new Date().toISOString().slice(0, 10);
    const urls = [
      { loc: `${siteUrl}/`, priority: '1.0', changefreq: 'weekly' },
      { loc: `${siteUrl}/initiatives`, priority: '0.9', changefreq: 'weekly' },
      { loc: `${siteUrl}/partners`, priority: '0.9', changefreq: 'weekly' },
      { loc: `${siteUrl}/booth`, priority: '0.9', changefreq: 'weekly' },
      { loc: `${siteUrl}/immersion.html`, priority: '0.9', changefreq: 'monthly' },
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url>\n    <loc>${escapeAttr(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(url, rawHtml);
        const siteUrl = resolveSiteUrl(req);
        const finalHtml = injectSeoMeta(transformed, siteUrl, req.path);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false, maxAge: '7d' }));

    app.use((req, res) => {
      const template = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
      const siteUrl = resolveSiteUrl(req);
      const finalHtml = injectSeoMeta(template, siteUrl, req.path);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`InteractUp server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
