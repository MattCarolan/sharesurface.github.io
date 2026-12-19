const pageName = page => page.title.replace(/ \| ShareSurface$/, '').replace(/^ShareSurface \| .*/, 'ShareSurface');

// Use the same names, descriptions and canonical URLs as the visible HTML.
export function structuredData(domain, pages, path) {
  const page = pages.get(path);
  const url = domain + path;
  const publisher = { '@id': domain + '/#publisher' };
  const site = { '@id': domain + '/#site' };
  const app = { '@id': domain + '/#product' };
  const current = {
    '@type': 'WebPage', '@id': url + '#page', url,
    name: pageName(page), description: page.description, inLanguage: 'en',
    isPartOf: site, publisher, about: app
  };
  const graph = [current];
  if (path === '/') {
    current.mainEntity = app;
    graph.push(
      { '@type':'Organization', ...publisher, name:'Untitled Software', url:'https://untitledsoftware.com/' },
      { '@type':'WebSite', ...site, name:'ShareSurface', url, publisher },
      { '@type':'WebApplication', ...app, name:'ShareSurface', url, publisher,
        applicationCategory:'BusinessApplication', operatingSystem:'Web',
        image:domain + '/images/icon.png', description:page.description,
        featureList:[...pages].filter(([route]) => /^\/features\/.+\/$/.test(route)).map(([,feature]) => pageName(feature)) }
    );
  } else {
    const parts = path.split('/').filter(Boolean);
    const trail = ['/', ...parts.map((_,i) => '/' + parts.slice(0,i+1).join('/') + '/')];
    const itemListElement = trail.map((route,i) => ({
      '@type':'ListItem', position:i+1, name:pageName(pages.get(route)), item:domain + route
    }));
    current.breadcrumb = { '@type':'BreadcrumbList', itemListElement };
  }
  const data = JSON.stringify({ '@context':'https://schema.org', '@graph':graph }).replaceAll('<','\\u003c');
  return `<script type="application/ld+json">${data}</script>`;
}

// A plain-text directory supplements the sitemap and ordinary links. It grants
// no access to the app and makes no assumptions about which crawlers use it.
export function pageIndex(domain, pages) {
  const lines = [
    '# ShareSurface', '', '> ' + pages.get('/').description, '',
    'A Surface is a collection selected by tags. Live sharing can include future matches. File storage regions do not determine where all processing happens. See the Trust Center for scope and limitations.'
  ];
  const remaining = new Map(pages);
  for (const [label, roots] of [
    ['Product and access', ['/', '/pricing/', '/storage/', '/downloads/', '/guides/', '/help/', '/updates/']],
    ['Security and privacy', ['/trust/', '/security/', '/privacy/', '/terms/', '/contact/', '/about/']],
    ['Workflows', ['/use-cases/', '/industries/']],
    ['Features', ['/features/']],
    ['Comparisons', ['/compare/']]
  ]) {
    lines.push('', '## ' + label, '');
    for (const root of roots) {
      for (const [path,page] of remaining) {
        if (path !== root && !(root !== '/' && path.startsWith(root))) continue;
        lines.push(`- [${pageName(page)}](${domain}${path}) ${page.description}`);
        remaining.delete(path);
      }
    }
  }
  if (remaining.size) throw Error('Classify pages for llms.txt: ' + [...remaining.keys()].join(', '));
  return lines.join('\n') + '\n';
}
