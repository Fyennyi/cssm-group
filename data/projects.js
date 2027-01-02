// Featured open-source projects. Descriptions live in public/locales (key project-<id>).
const github = (path) => `https://github.com/${path}`;

export const featured = {
  id: 'trypillia',
  name: 'Trypillia',
  site: 'https://tryp.pp.ua',
  url: github('trypillia'),
  repos: [
    { id: 'language', name: 'trypillia-language', url: github('trypillia/trypillia-language') },
    { id: 'tryppm', name: 'TrypPM', url: github('trypillia/tryppm') },
    { id: 'trypssg', name: 'TrypSSG', url: github('trypillia/trypssg') },
    { id: 'lsp', name: 'trypillia-lsp', url: github('trypillia/trypillia-lsp') },
    { id: 'vscode', name: 'vscode-trypillia', url: github('trypillia/vscode-trypillia') },
  ],
};

export const projects = [
  { id: 'cssm-health', name: 'CSSM Health', url: github('cssm-health') },
  { id: 'asynccache', name: 'Async Cache PHP', url: github('Fyennyi/async-cache-php'), package: 'fyennyi/async-cache-php' },
  { id: 'alerts', name: 'alerts.in.ua PHP', url: github('Fyennyi/alerts-in-ua-php'), package: 'fyennyi/alerts-in-ua-php' },
];
