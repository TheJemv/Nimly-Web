export const SITE_URL = 'https://app.nimly.cloud';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6763777680';

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList + WebPage graph for a single document page. */
export const pageJsonLd = (name: string, path: string, description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}${path}#webpage`,
      url: `${SITE_URL}${path}`,
      name,
      description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en',
      about: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}${path}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
      ],
    },
  ],
});
