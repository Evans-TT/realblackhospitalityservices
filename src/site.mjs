import { gallery, services, site } from './content.mjs';

const paths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  left: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M3 8h18M3 16h18"/>',
  space: '<path d="M4 20V9l8-5 8 5v11M2 20h20M9 20v-6h6v6"/>',
  spark: '<path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  play: '<path d="m9 5 11 7-11 7z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};

const icon = name => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const eyebrow = label => `<p class="eyebrow"><span aria-hidden="true"></span>${label}</p>`;
const button = (link, label, variant = 'solid', symbol = 'diagonal') => `<a class="button ${variant}" href="${link}">${label}${icon(symbol)}</a>`;
const picture = (file, alt, className = '', eager = false) => `<img class="${className}" src="{{root}}media/${file}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const logo = (className = '') => `<a class="brand ${className}" href="{{root}}" aria-label="Real Black Hospitality Services home"><img src="{{root}}media/real-black-logo.png" width="834" height="200" alt="Real Black Hospitality Services"></a>`;

const navigation = [
  ['{{root}}', 'Home', 'home'],
  ['{{root}}about/', 'About', 'about'],
  ['{{root}}services/', 'Services', 'services'],
  ['{{root}}real-hair-studio/', 'Real Hair Studio', 'studio'],
];

function header(active) {
  return `<header class="site-header">
    <div class="shell header-inner">
      ${logo()}
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" hidden><span class="sr-only">Menu</span>${icon('menu')}${icon('close')}</button>
      <nav class="main-nav" aria-label="Main navigation" id="site-nav">
        ${navigation.map(([link, label, id]) => `<a href="${link}"${active === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
        <a class="mobile-contact" href="{{root}}contact/"${active === 'contact' ? ' aria-current="page"' : ''}>Contact</a>
      </nav>
      <a class="button outline header-contact" href="{{root}}contact/"${active === 'contact' ? ' aria-current="page"' : ''}>Let’s talk ${icon('diagonal')}</a>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="shell">
      <div class="footer-top">
        <div class="footer-brand">${logo()}<p>Hospitality and lifestyle concepts.<br>Based in Qatar.</p></div>
        <nav aria-label="Footer navigation">${navigation.slice(1).map(([link, label]) => `<a href="${link}">${label}</a>`).join('')}<a href="{{root}}contact/">Contact</a></nav>
        <a class="back-link" href="#top">Back to top ${icon('diagonal')}</a>
      </div>
      <div class="footer-bottom"><small>© ${new Date().getUTCFullYear()} Real Black Hospitality Services</small><small>${icon('pin')} Qatar</small></div>
    </div>
  </footer>`;
}

function servicesGrid(includeDetails = false) {
  return `<div class="services-grid">${services.map(service => `<article class="service-card">
    <div class="service-icon">${icon(service.icon)}</div>
    <h3>${service.title}</h3>
    <p>${includeDetails ? service.details : service.summary}</p>
  </article>`).join('')}</div>`;
}

function contactBand() {
  return `<section class="contact-band"><div class="shell band-inner">
    <div>${eyebrow('Work with us')}<h2>Have a project in mind?</h2></div>
    ${button('{{root}}contact/', 'Get in touch', 'light')}
  </div></section>`;
}

function pageIntro(label, headline, copy) {
  return `<section class="page-intro"><div class="shell page-intro-inner">
    <div>${eyebrow(label)}<h1>${headline}</h1></div>
    <p>${copy}</p>
  </div></section>`;
}

function home() {
  return `<section class="home-hero">
    <picture class="hero-image">
      <source media="(max-width: 760px)" srcset="{{root}}media/hospitality-lounge-small.jpg">
      ${picture('hospitality-lounge.jpg', '', '', true)}
    </picture>
    <div class="shell hero-shell">
      <div class="hero-copy">
        ${eyebrow('Hospitality & lifestyle · Qatar')}
        <h1>Hospitality,<br><em>with intention.</em></h1>
        <p>Real Black Hospitality Services develops service-led brands and experiences with a personal touch.</p>
        ${button('{{root}}services/', 'Explore our services', 'light')}
      </div>
    </div>
  </section>
  <section class="shell split-intro">
    <div>${eyebrow('About us')}<h2>Considered spaces.<br><em>Personal service.</em></h2></div>
    <div class="split-description">
      <p>We’re a Qatar-based hospitality group working across hospitality, beauty and lifestyle. We bring thoughtful design and attentive service together to create places people feel welcome in.</p>
      <a class="text-link" href="{{root}}about/">Get to know us ${icon('diagonal')}</a>
    </div>
  </section>
  <section class="services-section"><div class="shell">
    <div class="section-heading"><div>${eyebrow('What we do')}<h2>Our services</h2></div><a class="text-link" href="{{root}}services/">View services ${icon('diagonal')}</a></div>
    ${servicesGrid()}
  </div></section>
  <section class="studio-feature shell">
    <div class="feature-image">${picture('studio-interior.jpg', gallery[0].alt)}</div>
    <div class="feature-copy">
      ${eyebrow('Our brands')}<h2>Real Hair<br><em>Studio.</em></h2>
      <p>Our salon brand brings hair styling and grooming into a welcoming studio. Step inside to see the space and meet the brand.</p>
      ${button('{{root}}real-hair-studio/', 'Discover Real Hair Studio', 'light')}
    </div>
  </section>
  ${contactBand()}`;
}

function about() {
  return `${pageIntro('About us', 'The people behind <em>the welcome.</em>', 'Real Black Hospitality Services is a Qatar-based company developing hospitality and lifestyle brands with a focus on personal service.')}
  <section class="shell editorial-pair">
    <div class="editorial-image">${picture('hospitality-lounge.jpg', 'Concept image of a contemporary hospitality lounge in warm natural light')}</div>
    <div class="editorial-copy">
      ${eyebrow('Our approach')}
      <h2>Care in the <em>details.</em></h2>
      <p>We start by thinking about the guest. How do they find us, what do they notice when they arrive, and how can we make their visit feel easy from start to finish?</p>
      <p>That perspective shapes the brands we develop, the spaces they occupy and the way we deliver service. Real Hair Studio brings this approach to beauty and grooming.</p>
      <a href="{{root}}real-hair-studio/" class="text-link">Meet Real Hair Studio ${icon('diagonal')}</a>
    </div>
  </section>
  ${contactBand()}`;
}

function servicePage() {
  return `${pageIntro('Services', 'Designed around <em>the guest.</em>', 'We develop concepts, brands and service experiences across hospitality, beauty and lifestyle.')}
  <section class="shell inner-services" aria-label="Service areas">${servicesGrid(true)}</section>
  <section class="shell studio-feature services-feature">
    <div class="feature-image">${picture('styling-stations.jpg', gallery[1].alt)}</div>
    <div class="feature-copy">
      ${eyebrow('Our brands')}<h2>Real Hair <em>Studio.</em></h2>
      <p>Explore how we bring our approach to service into a salon environment.</p>
      ${button('{{root}}real-hair-studio/', 'Explore the studio', 'light')}
    </div>
  </section>
  ${contactBand()}`;
}

function studio() {
  return `<section class="studio-hero"><div class="shell studio-hero-inner">
    <div class="studio-lead">
      ${eyebrow('A Real Black brand')}<h1>Real Hair<br><em>Studio.</em></h1>
      <p>Hair styling and grooming in a studio designed to make you feel welcome.</p>
      <div class="studio-actions">
        ${button(site.studioWebsite, 'Visit website', 'light')}
        ${button('#studio-tour', 'Watch the studio tour', 'light-outline', 'play')}
      </div>
    </div>
    <div class="studio-hero-image">${picture('studio-interior.jpg', gallery[0].alt, '', true)}</div>
  </div></section>
  <section class="shell editorial-pair studio-story">
    <div class="studio-logo-wrap"><img src="{{root}}media/real-hair-studio-logo.png" alt="Real Hair Studio logo, with English and Arabic lettering" width="540" height="515" loading="lazy"></div>
    <div class="editorial-copy">${eyebrow('About the studio')}<h2>Hair care with <em>a personal touch.</em></h2><p>Real Hair Studio is the beauty and grooming brand within Real Black Hospitality Services. The studio brings hair styling, braiding and grooming into a space with dedicated styling stations and a warm, relaxed interior.</p></div>
  </section>
  <section class="gallery-section"><div class="shell">
    <div class="section-heading"><div>${eyebrow('Studio gallery')}<h2>Inside Real Hair Studio</h2></div></div>
    <div class="gallery-grid">${gallery.map((entry, index) => `<figure>
      <a class="gallery-item" href="{{root}}media/${entry.file}" data-gallery="${index}" aria-label="Enlarge photo: ${entry.label}">
        ${picture(entry.file, entry.alt)}<span class="zoom-icon">${icon('plus')}</span>
      </a>
      <figcaption>${entry.label}</figcaption>
    </figure>`).join('')}</div>
  </div></section>
  <section class="shell tour-section" id="studio-tour">
    <div>${eyebrow('Studio video')}<h2>Take a look <em>around.</em></h2><p>A walk through the studio, from the entrance to the styling stations.</p></div>
    <video controls playsinline preload="none" poster="{{root}}media/studio-floor.jpg" aria-label="Real Hair Studio video tour">
      <source src="{{root}}media/studio-tour.mp4" type="video/mp4">
      <a href="{{root}}media/studio-tour.mp4">Open the studio video</a>
    </video>
  </section>
  <dialog class="gallery-dialog" aria-label="Studio photo gallery">
    <div class="dialog-content">
      <button class="dialog-close icon-button" type="button" aria-label="Close gallery">${icon('close')}</button>
      <button class="gallery-prev icon-button" type="button" aria-label="Previous photo">${icon('left')}</button>
      <figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>
      <button class="gallery-next icon-button" type="button" aria-label="Next photo">${icon('arrow')}</button>
    </div>
  </dialog>
  ${contactBand()}`;
}

function contact() {
  const emailLink = `mailto:${site.email}?subject=Real%20Black%20Hospitality%20Services%20enquiry`;
  return `${pageIntro('Contact', 'Let’s <em>talk.</em>', 'Get in touch about a hospitality concept, a brand partnership or Real Hair Studio.')}
  <section class="shell contact-content" aria-label="Contact details">
    <div class="contact-card">
      ${eyebrow('Enquiries')}<h2>Tell us what you have in mind.</h2>
      <p>Share your name, your company if applicable, and a little about your enquiry.</p>
      ${site.email ? `${button(emailLink, 'Send an enquiry')}<p class="contact-address"><a href="${emailLink}">${site.email}</a></p>` : ''}
    </div>
    <div class="contact-card location-card">
      <div class="service-icon">${icon('pin')}</div><h2>Qatar</h2>
      <p>Real Black Hospitality Services is based in Qatar.</p>
    </div>
  </section>`;
}

function notFound() {
  return `${pageIntro('Page not found', 'We couldn’t find <em>that page.</em>', 'You can return to the homepage or explore our services.')}`
    + `<div class="shell error-actions">${button('{{root}}', 'Back to home')}${button('{{root}}services/', 'Explore services', 'outline')}</div>`;
}

export const pages = [
  { key: 'home', file: 'index.html', path: '', title: site.name, description: 'Real Black Hospitality Services is a Qatar-based group developing hospitality, beauty and lifestyle brands, including Real Hair Studio.', render: home },
  { key: 'about', file: 'about/index.html', path: 'about/', title: 'About', description: 'Get to know Real Black Hospitality Services and our approach to hospitality in Qatar.', render: about },
  { key: 'services', file: 'services/index.html', path: 'services/', title: 'Services', description: 'Explore hospitality concepts, guest experience and brand development at Real Black Hospitality Services.', render: servicePage },
  { key: 'studio', file: 'real-hair-studio/index.html', path: 'real-hair-studio/', title: 'Real Hair Studio', description: 'Meet Real Hair Studio, the beauty and grooming brand from Real Black Hospitality Services. Explore the salon gallery and video tour.', render: studio },
  { key: 'contact', file: 'contact/index.html', path: 'contact/', title: 'Contact', description: 'Get in touch with Real Black Hospitality Services in Qatar about hospitality, partnerships or Real Hair Studio.', render: contact },
  { key: 'error', file: '404.html', path: '404.html', title: 'Page not found', description: 'Return to Real Black Hospitality Services.', render: notFound },
];

export function renderPage(page) {
  const title = page.key === 'home' ? page.title : `${page.title} | ${site.name}`;
  const canonical = `${site.domain}/${page.path}`;
  const { file, width, height, alt } = site.shareImage;
  const shareImageUrl = `${site.domain}/media/${file}`;
  const root = page.key === 'error' ? '/' : page.path ? '../' : './';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f5f1e9">
  <title>${title}</title>
  <meta name="description" content="${page.description}">
  ${page.key === 'error' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${site.name}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${shareImageUrl}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="${width}">
  <meta property="og:image:height" content="${height}">
  <meta property="og:image:alt" content="${alt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${page.description}">
  <meta name="twitter:image" content="${shareImageUrl}">
  <meta name="twitter:image:alt" content="${alt}">
  <link rel="icon" href="{{root}}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="{{root}}site.css">
  <script src="{{root}}site.js" defer></script>
</head>
<body class="page-${page.key}" id="top">
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(page.key)}
  <main id="main">${page.render()}</main>
  ${footer()}
</body>
</html>`.replaceAll('{{root}}', root);
}
