import { FAQ_ITEMS } from './siteContent.ts';

export type AppRoute = '/' | '/immersion' | '/immersion.html' | '/booth';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbName: string;
}

export const ROUTE_SEO_CONFIG: Record<AppRoute, RouteSeoMeta> = {
  '/': {
    title: 'InteractUp — Free Global Public Speaking, Debate & Leadership Community',
    description:
      'Free global public speaking & leadership community. Overcome stage fear, practice impromptu speaking and live debates online, and grow with 6,000+ speakers worldwide.',
    canonicalPath: '/',
    breadcrumbName: 'Home',
  },
  '/immersion': {
    title: 'InteractUp — University Immersion Program | New Delhi',
    description:
      'InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi—combining live market challenges, strategic mind games, and structured behavioural observation.',
    canonicalPath: '/immersion.html',
    breadcrumbName: 'University Immersion Program',
  },
  '/immersion.html': {
    title: 'InteractUp — University Immersion Program | New Delhi',
    description:
      'InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi—combining live market challenges, strategic mind games, and structured behavioural observation.',
    canonicalPath: '/immersion.html',
    breadcrumbName: 'University Immersion Program',
  },
  '/booth': {
    title: '30-Second Speaker Booth & Voiceprint Studio | InteractUp',
    description:
      'Practice impromptu public speaking free online with real-time speech pacing, filler-word tracking, stage confidence diagnostics, and on-device Voiceprint artwork.',
    canonicalPath: '/booth',
    breadcrumbName: '30-Second Speaker Booth',
  },
};

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.split('?')[0].replace(/\/+$/, '') || '/';
  if (clean === '/immersion.html') return '/immersion.html';
  if (clean === '/immersion') return '/immersion';
  if (clean === '/booth') return '/booth';
  return '/';
}

export function buildJsonLdGraph(siteUrl: string, route: AppRoute) {
  const base = siteUrl.replace(/\/+$/, '');
  const meta = ROUTE_SEO_CONFIG[route];
  const pageUrl = `${base}${meta.canonicalPath}`;

  const breadcrumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${base}/`,
    },
  ];
  if (route !== '/') {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.breadcrumbName,
      item: pageUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${base}/#organization`,
        name: 'InteractUp',
        alternateName: ['Interact Up', 'InteractUp Community', 'InteractUp International'],
        url: `${base}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${base}/assets/images/logo.png`,
        },
        description:
          'Free global public speaking, debate, and leadership community empowering students and professionals worldwide to conquer stage anxiety, master impromptu speaking, execute live projects, and build global networks.',
        areaServed: ['Worldwide', 'India'],
        sameAs: [
          'https://www.linkedin.com/company/interactup/',
          'https://www.instagram.com/interactup/',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: `${base}/`,
        name: 'InteractUp — Global Public Speaking & Leadership',
        inLanguage: 'en',
        publisher: {
          '@id': `${base}/#organization`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbs,
      },
      {
        '@type': 'FAQPage',
        '@id': `${base}/#faq`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
