/**
 * Interactive Controller for Dr. Sunita Dube — Medical & Humanitarian Archive
 * Includes proportional TimelineJS-style scrubber, animated story slider,
 * live archive search, dossier modals, and scrollspy navigation.
 */

(function () {
  'use strict';

  const data = window.ARCHIVE_DATA;
  if (!data) return;

  const ERA_MAP = {};
  data.eras.forEach((era) => {
    ERA_MAP[era.id] = era;
  });

  const MIN_YEAR = 2002.2;
  const MAX_YEAR = 2027.4;
  const YEAR_SPAN = MAX_YEAR - MIN_YEAR;

  // Elements
  const header = document.getElementById('header');
  const heroQuoteWrap = document.getElementById('hero-quote-wrap');
  const downArrow = document.getElementById('down-arrow');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mainMenu = document.getElementById('main-menu');

  // Timeline elements
  const storySlider = document.getElementById('timeline-story-slider');
  const tlSlideViewport = document.getElementById('tl-slide-viewport');
  const tlPrevBtn = document.getElementById('tl-prev-btn');
  const tlNextBtn = document.getElementById('tl-next-btn');
  const tlPrevTitle = document.getElementById('tl-prev-title');
  const tlPrevDate = document.getElementById('tl-prev-date');
  const tlNextTitle = document.getElementById('tl-next-title');
  const tlNextDate = document.getElementById('tl-next-date');
  const tlSlideMedia = document.getElementById('tl-slide-media');
  const tlMediaCaption = document.getElementById('tl-media-caption');
  const tlMediaCredit = document.getElementById('tl-media-credit');
  const tlDateEyebrow = document.getElementById('tl-date-eyebrow');
  const tlHeadline = document.getElementById('tl-headline');
  const tlSubhead = document.getElementById('tl-subhead');
  const tlBody = document.getElementById('tl-body');
  const tlTags = document.getElementById('tl-tags');

  const tlTrackContainer = document.getElementById('tl-track-container');
  const tlTimenavSlider = document.getElementById('tl-timenav-slider');
  const tlEraBands = document.getElementById('tl-era-bands');
  const tlMarkersRow = document.getElementById('tl-markers-row');
  const tlTimeaxisBar = document.getElementById('tl-timeaxis-bar');
  const tlZoomIn = document.getElementById('tl-zoom-in');
  const tlZoomOut = document.getElementById('tl-zoom-out');
  const tlReset = document.getElementById('tl-reset');
  const tlSlidePress = document.getElementById('tl-slide-press');
  const tlSlidePressLabel = document.getElementById('tl-slide-press-label');
  const tlSlidePressList = document.getElementById('tl-slide-press-list');

  // Portal & Mosaic elements
  const portalGrid = document.getElementById('portal-grid');
  const mosaicGrid = document.getElementById('mosaic-grid');
  const mosaicLoadMore = document.getElementById('mosaic-load-more');
  const marqueeTrack = document.getElementById('marquee-track');

  // Modals
  const dossierModal = document.getElementById('dossier-modal');
  const searchModal = document.getElementById('search-modal');
  const lightboxModal = document.getElementById('lightbox-modal');
  const searchForm = document.getElementById('archive-search-form');
  const searchInput = document.getElementById('archive-search-input');
  const mobileSearchForm = document.getElementById('mobile-search-form');
  const mobileSearchInput = document.getElementById('mobile-search-input');

  let activeTimelineIndex = 0;
  let zoomLevel = 1.0;
  let mosaicVisibleCount = data.mosaic.length;
  let lastModalTrigger = null;

  /* --------------------------------------------------------------------------
     Utilities: Colors, Safe Image & Archival Placeholder Binding
     -------------------------------------------------------------------------- */
  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function createArchivalPlaceholder(title, filePath) {
    const el = document.createElement('div');
    el.className = 'archival-placeholder';
    el.innerHTML =
      '<span class="archival-placeholder-icon" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="15" height="15"><rect x="3" y="5" width="18" height="14" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8.5" cy="10" r="1.5" fill="currentColor"/><path d="M5 17l4.5-4.5 3.5 3 2.5-2.2L19 17" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>' +
      '</span>' +
      '<span class="archival-placeholder-title"></span>' +
      '<span class="archival-placeholder-file"></span>';
    el.querySelector('.archival-placeholder-title').textContent = title;
    el.querySelector('.archival-placeholder-file').textContent = filePath;
    return el;
  }

  function mountArchivalImage(container, src, alt, placeholderTitle) {
    container.innerHTML = '';
    container.classList.remove('is-placeholder');

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    img.decoding = 'async';

    const placeholder = createArchivalPlaceholder(placeholderTitle, src);

    img.addEventListener('error', () => {
      container.classList.add('is-placeholder');
    });

    container.appendChild(img);
    container.appendChild(placeholder);
  }

  function initStaticImageContainers() {
    const heroMedia = document.querySelector('.hero-media');
    const heroImg = document.getElementById('hero-img');
    if (heroMedia && heroImg) {
      if (heroImg.complete && heroImg.naturalWidth === 0) {
        heroMedia.classList.add('is-placeholder');
      } else {
        heroImg.addEventListener('error', () => {
          heroMedia.classList.add('is-placeholder');
        });
      }
    }

    const previewCardInner = document.querySelector('.preview-card-inner');
    const previewImg = document.querySelector('.preview-photo');
    if (previewCardInner && previewImg) {
      if (previewImg.complete && previewImg.naturalWidth === 0) {
        previewCardInner.classList.add('is-placeholder');
      } else {
        previewImg.addEventListener('error', () => {
          previewCardInner.classList.add('is-placeholder');
        });
      }
    }
  }

  /* --------------------------------------------------------------------------
     Scroll Behavior & Active Nav Highlight (IntersectionObserver)
     -------------------------------------------------------------------------- */
  const scrollProgressBar = document.getElementById('scroll-progress-bar');

  function updateScrollState() {
    const y = window.scrollY || window.pageYOffset;
    if (y > 42) {
      header.classList.add('shrink');
    } else {
      header.classList.remove('shrink');
    }

    if (y > 180) {
      heroQuoteWrap.classList.add('is-faded');
      downArrow.classList.add('is-faded');
    } else {
      heroQuoteWrap.classList.remove('is-faded');
      downArrow.classList.remove('is-faded');
    }

    if (scrollProgressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      scrollProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }

  function handleScroll() {
    updateScrollState();
  }

  function initScrollSpy() {
    if (!('IntersectionObserver' in window) || !mainMenu) return;
    const sectionMap = [
      { id: 'initiatives-marquee', href: '#initiatives-marquee' },
      { id: 'timeline-section', href: '#timeline-section' },
      { id: 'collections', href: '#collections' },
      { id: 'gallery', href: '#gallery' },
      { id: 'press-archive', href: '#press-archive' },
      { id: 'medscape-banner', href: '#medscape-banner' },
      { id: 'footer-contact', href: '#footer-contact' }
    ];

    const navLinks = Array.from(mainMenu.querySelectorAll('a'));
    const clearActiveAtTop = () => {
      if ((window.scrollY || window.pageYOffset) < 180) {
        navLinks.forEach((a) => a.classList.remove('is-current'));
      }
    };
    window.addEventListener('scroll', clearActiveAtTop, { passive: true });
    clearActiveAtTop();

    const observer = new IntersectionObserver(
      (entries) => {
        if ((window.scrollY || window.pageYOffset) < 180) return;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const match = sectionMap.find((s) => s.id === entry.target.id);
          if (!match) return;
          let highlightedOne = false;
          navLinks.forEach((a) => {
            const isMatch =
              !highlightedOne &&
              a.getAttribute('href') === match.href &&
              !a.dataset.openDossier &&
              !a.dataset.openContact;
            if (isMatch) highlightedOne = true;
            a.classList.toggle('is-current', isMatch);
          });
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sectionMap.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation
     -------------------------------------------------------------------------- */
  if (mobileToggle && mainMenu) {
    mobileToggle.addEventListener('click', () => {
      const open = mainMenu.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    mainMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainMenu.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --------------------------------------------------------------------------
     Band 1B: Rolling Grayscale Missions & Initiatives Logo Marquee
     -------------------------------------------------------------------------- */
  function getInitiativeIconSvg(iconName) {
    switch (iconName) {
      case 'caduceus':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v18M8 7c0-2 8-2 8 0s-8 3.5-8 5.5 8 2 8 4-8 2.5-8 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M5 7c2.5-1 5 0 7 2 2-2 4.5-3 7-2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
      case 'hospital':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="4" y="4" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg>';
      case 'seal':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 1.5"/><path d="M12 7v10M8 12h8" stroke="currentColor" stroke-width="1.3"/></svg>';
      case 'pulse':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 12h4l2.5-6 4 12 2.5-6h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      case 'shield':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.5-3 8-7 9.5-4-1.5-7-5-7-9.5V6l7-3z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9.5 12l1.8 1.8 3.5-3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      case 'flame':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3c2.5 3.5 5.5 6 5.5 10a5.5 5.5 0 1 1-11 0c0-2.5 1.2-4.6 2.8-6.4 0 2 1 3 2 3 .3-2.5.4-4.5.7-6.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      case 'heart':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20s-7-4.5-8.5-9.2C2.3 7.4 4.8 4.5 8 4.5c1.9 0 3.4 1 4 2.2.6-1.2 2.1-2.2 4-2.2 3.2 0 5.7 2.9 4.5 6.3C19 15.5 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
      case 'ribbon':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 7a3 3 0 1 0-6 0c0 2.5 6 7 8 12M9 7c0 2.5-6 7-2 12l5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      case 'hands':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 19c1.5-4 4.2-6 7-6s5.5 2 7 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      case 'flag':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 20V4m0 1h11l-2 4 2 4H6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      case 'globe':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="3.8" ry="8.5" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="3.5" y1="12" x2="20.5" y2="12" stroke="currentColor" stroke-width="1.3"/></svg>';
      case 'compass':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="15,9 13,13 9,15 11,11" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
      case 'note':
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 17V6l9-2v11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7" cy="17" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="16" cy="15" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
      case 'mountain':
      default:
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 18L9.5 7l4 6.5 2.5-3.5L21 18H3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    }
  }

  function buildMarqueeGroup(items, isDuplicate) {
    const group = document.createElement('div');
    group.className = 'marquee-group';
    if (isDuplicate) group.setAttribute('aria-hidden', 'true');

    items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'marquee-logo-item';
      if (isDuplicate) btn.tabIndex = -1;
      btn.setAttribute('aria-label', `${item.name} — ${item.sub}`);

      const mark = document.createElement('span');
      mark.className = 'marquee-logo-mark';
      if (item.logoImage) {
        mark.classList.add('has-img');
        const img = document.createElement('img');
        img.src = item.logoImage;
        img.alt = `${item.name} logo`;
        img.className = 'marquee-logo-img';
        img.decoding = 'async';
        img.addEventListener('error', () => {
          mark.classList.remove('has-img');
          mark.innerHTML = getInitiativeIconSvg(item.icon);
        });
        mark.appendChild(img);
      } else {
        mark.innerHTML = getInitiativeIconSvg(item.icon);
      }

      const copy = document.createElement('span');
      copy.className = 'marquee-logo-copy';
      const nameSpan = document.createElement('span');
      nameSpan.className = 'marquee-logo-name';
      nameSpan.textContent = item.name;
      const subSpan = document.createElement('span');
      subSpan.className = 'marquee-logo-sub';
      subSpan.textContent = item.sub;
      copy.appendChild(nameSpan);
      copy.appendChild(subSpan);

      btn.appendChild(mark);
      btn.appendChild(copy);
      btn.addEventListener('click', () => {
        const dossier = data.dossiers.find((d) => d.id === item.dossierId);
        if (dossier) openDossierModal(dossier, btn);
      });

      group.appendChild(btn);

      if (idx < items.length - 1 || !isDuplicate) {
        const dot = document.createElement('span');
        dot.className = 'marquee-divider-dot';
        dot.setAttribute('aria-hidden', 'true');
        group.appendChild(dot);
      }
    });

    return group;
  }

  function renderInitiativesMarquee() {
    if (!marqueeTrack || !Array.isArray(data.initiativesMarquee)) return;
    marqueeTrack.innerHTML = '';
    marqueeTrack.appendChild(buildMarqueeGroup(data.initiativesMarquee, false));
    marqueeTrack.appendChild(buildMarqueeGroup(data.initiativesMarquee, true));
  }

  /* --------------------------------------------------------------------------
     Band 2: Authentic Proportional TimelineJS Scrubber & Story Slider
     -------------------------------------------------------------------------- */
  const MILESTONE_YEAR_RANGES = {
    'aryan-hospital-2003': [2003, 2005],
    'amet-trust-2007': [2006, 2007],
    'save-girl-child-2008': [2008, 2008],
    'state-honors-2009': [2009, 2010],
    'medscapeindia-2011': [2011, 2011],
    'aids-rally-2012': [2012, 2013],
    'bharat-lifesaver-2014': [2014, 2015],
    'fit-india-2016': [2016, 2017],
    'mumbai-marathon-2019': [2018, 2019],
    'we-doctors-2020': [2020, 2020],
    'fit-india-conclave-2021': [2021, 2021],
    'digi-health-2022': [2022, 2022],
    'vigyan-bhavan-2023': [2023, 2023],
    'red-flag-2024': [2024, 2025],
    'fit-india-2026': [2026, 2027]
  };

  const TOPIC_LABELS = {
    policy: 'Policy & Healthcare Budget',
    safety: 'Doctors’ Safety & Legal Protection',
    'womens-health': 'Women’s Health, Radiology & Early Detection',
    'fit-india': 'Fit India & Preventive Wellness',
    covid: 'COVID-19 Response, Tele-ICU & Digi Health',
    profiles: 'Leadership Profiles & Columns'
  };

  function getArticlesForMilestone(milestone) {
    const articles = Array.isArray(data.pressArchive) ? data.pressArchive : [];
    const range = MILESTONE_YEAR_RANGES[milestone.id];
    if (!range) return [];
    const [minY, maxY] = range;
    return articles.filter((a) => {
      const y = parseInt(a.year, 10);
      return !Number.isNaN(y) && y >= minY && y <= maxY;
    });
  }

  function findMilestoneForYear(yearNum) {
    const found = data.timeline.find((m) => {
      const r = MILESTONE_YEAR_RANGES[m.id];
      return r && yearNum >= r[0] && yearNum <= r[1];
    });
    return found || data.timeline[data.timeline.length - 1];
  }

  function parseArticleNumericYear(article) {
    const y = parseInt(article.year, 10) || 2020;
    const months = {
      jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
      jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
    };
    const dLow = (article.date || '').toLowerCase();
    let mIdx = 5;
    Object.keys(months).forEach((k) => {
      if (dLow.includes(k)) mIdx = months[k];
    });
    return y + (mIdx + 0.4) / 12;
  }

  function buildPressTimelineItems() {
    const rawArticles = Array.isArray(data.pressArchive) ? data.pressArchive : [];
    const enriched = rawArticles.map((article, origIdx) => {
      const numY = parseInt(article.year, 10) || 2020;
      const baseStart = parseArticleNumericYear(article);
      const refMilestone = findMilestoneForYear(numY);
      return {
        isPressArticle: true,
        id: article.id,
        year: article.year,
        dateLabel: `${article.date || article.year} · ${article.publication}`,
        startYear: baseStart,
        origIdx,
        era: refMilestone ? refMilestone.era : 'leadership',
        shortTitle: article.publication,
        title: article.title,
        subtitle: TOPIC_LABELS[article.topic] || 'Press Coverage',
        body: `Published in ${article.publication} (${article.date || article.year}) as part of Dr. Sunita Dube’s public health, policy, and clinical advocacy archive.`,
        image: refMilestone ? refMilestone.image : 'assets/images/timeline-2026-fit-india-2.jpg',
        placeholderLabel: article.publication,
        caption: `Archival context photo (${refMilestone ? refMilestone.dateLabel : article.year}) — ${article.publication}`,
        credit: article.publication,
        url: article.url,
        publication: article.publication,
        topic: article.topic
      };
    });

    enriched.sort((a, b) => a.startYear - b.startYear || b.origIdx - a.origIdx);
    // Spread same-year articles evenly inside their own calendar year so none bleed into the next year
    const byYear = {};
    enriched.forEach((item) => {
      const y = Math.floor(item.startYear);
      if (!byYear[y]) byYear[y] = [];
      byYear[y].push(item);
    });
    Object.keys(byYear).forEach((yk) => {
      const y = Number(yk);
      const list = byYear[yk];
      if (list.length === 1) {
        list[0].startYear = Math.min(y + 0.85, Math.max(y + 0.15, list[0].startYear));
      } else {
        list.forEach((item, i) => {
          item.startYear = y + 0.08 + (i / (list.length - 1)) * 0.84;
        });
      }
    });
    return enriched;
  }

  const pressTimelineItems = buildPressTimelineItems();
  const unifiedTimelineItems = [
    ...data.timeline.map((m) => Object.assign({}, m, { isPressArticle: false })),
    ...pressTimelineItems
  ].sort(
    (a, b) => a.startYear - b.startYear || (a.isPressArticle ? 1 : 0) - (b.isPressArticle ? 1 : 0)
  );

  // Dynamic density-weighted timeline scale: compresses empty years & expands dense years
  const SCALE_MIN_Y = 2002;
  const SCALE_MAX_Y = 2028;
  const yearScaleStops = (() => {
    const counts = {};
    for (let y = SCALE_MIN_Y; y < SCALE_MAX_Y; y += 1) counts[y] = 0;
    unifiedTimelineItems.forEach((item) => {
      const y = Math.max(SCALE_MIN_Y, Math.min(SCALE_MAX_Y - 1, Math.floor(item.startYear)));
      counts[y] += 1;
    });
    const stops = [0];
    let total = 0;
    for (let y = SCALE_MIN_Y; y < SCALE_MAX_Y; y += 1) {
      const weight = 1.0 + 1.15 * counts[y];
      total += weight;
      stops.push(total);
    }
    return { stops, total };
  })();

  function getCanvasWidth() {
    const viewportW = tlTrackContainer ? tlTrackContainer.clientWidth : 1680;
    const baseWidth = Math.max(viewportW, 7600);
    return Math.round(baseWidth * zoomLevel);
  }

  function yearToX(year, canvasWidth) {
    const padLeft = 28;
    const padRight = 172;
    const usable = Math.max(400, canvasWidth - padLeft - padRight);
    const clamped = Math.max(SCALE_MIN_Y, Math.min(SCALE_MAX_Y - 0.001, year));
    const idx = Math.floor(clamped) - SCALE_MIN_Y;
    const frac = clamped - Math.floor(clamped);
    const startW = yearScaleStops.stops[idx];
    const endW = yearScaleStops.stops[idx + 1];
    const interp = startW + frac * (endW - startW);
    const ratio = interp / yearScaleStops.total;
    return Math.round(padLeft + ratio * usable);
  }

  function renderTimelineScrubber() {
    const canvasWidth = getCanvasWidth();
    tlTimenavSlider.style.width = `${canvasWidth}px`;

    // 1. Era background bands positioned proportionally
    tlEraBands.innerHTML = '';
    data.eras.forEach((era) => {
      const left = yearToX(era.startYear, canvasWidth);
      const right = yearToX(era.endYear, canvasWidth);
      const band = document.createElement('div');
      band.className = 'tl-era-band';
      band.style.left = `${left}px`;
      band.style.width = `${Math.max(80, right - left)}px`;
      band.style.setProperty('--era-color', era.color);
      band.style.setProperty('--era-tint', hexToRgba(era.color, 0.09));
      band.textContent = era.label;
      tlEraBands.appendChild(band);
    });

    // 2. Proportional staggered markers across 4 collision-free rows (milestones + press articles)
    tlMarkersRow.innerHTML = '';
    const rowTops = [2, 34, 66, 98];
    const rowLastRight = rowTops.map(() => -Infinity);
    let lastDotX = -Infinity;
    const pressGlyphSvg =
      '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><rect x="2" y="2.5" width="12" height="11" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="4.5" y1="6" x2="11.5" y2="6" stroke="currentColor" stroke-width="1.3"/><line x1="4.5" y1="8.8" x2="11.5" y2="8.8" stroke="currentColor" stroke-width="1.3"/><line x1="4.5" y1="11.4" x2="8.5" y2="11.4" stroke="currentColor" stroke-width="1.3"/></svg>';

    unifiedTimelineItems.forEach((item, idx) => {
      const isPress = Boolean(item.isPressArticle);
      const flagWidth = isPress ? 146 : 154;
      const flagGap = 12;
      const eraColor = (ERA_MAP[item.era] && ERA_MAP[item.era].color) || '#164E46';
      let x = yearToX(item.startYear, canvasWidth);
      if (x < lastDotX + 14) {
        x = lastDotX + 14;
      }
      lastDotX = x;

      // Greedy row selection so adjacent flags never collide
      let chosenRow = rowLastRight.findIndex((endX) => x >= endX);
      if (chosenRow === -1) {
        chosenRow = rowLastRight.indexOf(Math.min(...rowLastRight));
      }
      rowLastRight[chosenRow] = x + flagWidth + flagGap;

      const marker = document.createElement('div');
      marker.className = 'tl-timemarker' + (idx === activeTimelineIndex ? ' is-active' : '');
      marker.style.left = `${x}px`;
      marker.style.setProperty('--era-color', eraColor);
      marker.dataset.index = String(idx);

      const line = document.createElement('div');
      line.className = 'tl-timemarker-line';
      const lineHeight = 138 - rowTops[chosenRow] - 2;
      line.style.height = `${lineHeight}px`;

      const dot = document.createElement('div');
      dot.className = 'tl-timemarker-dot';

      const flag = document.createElement('button');
      flag.type = 'button';
      flag.className = 'tl-timemarker-flag' + (isPress ? ' is-press-flag' : '');
      flag.style.top = `${rowTops[chosenRow]}px`;
      flag.setAttribute('aria-label', `${item.dateLabel}: ${item.title}`);

      if (isPress) {
        const iconSpan = document.createElement('span');
        iconSpan.className = 'tl-press-flag-icon';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.innerHTML = pressGlyphSvg;
        flag.appendChild(iconSpan);
      } else {
        const mediaBox = document.createElement('span');
        mediaBox.className = 'tl-timemarker-media';
        mediaBox.innerHTML =
          '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="2" y="3" width="12" height="10" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="5.5" cy="6.5" r="1.1" fill="currentColor"/><path d="M3 11.5l3-3 2.3 2 1.8-1.5L13 11.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';

        const thumbImg = document.createElement('img');
        thumbImg.src = item.image;
        thumbImg.alt = '';
        thumbImg.decoding = 'async';
        thumbImg.addEventListener('load', () => {
          mediaBox.innerHTML = '';
          mediaBox.appendChild(thumbImg);
        });
        flag.appendChild(mediaBox);
      }

      const textWrap = document.createElement('span');
      textWrap.className = 'tl-timemarker-text';
      const titleSpan = document.createElement('span');
      titleSpan.className = 'tl-timemarker-title';
      titleSpan.textContent = isPress ? `${item.year} · ${item.publication}` : (item.shortTitle || item.title);
      textWrap.appendChild(titleSpan);

      if (!isPress) {
        const count = getArticlesForMilestone(item).length;
        if (count > 0) {
          const pill = document.createElement('span');
          pill.className = 'tl-marker-press-pill';
          pill.textContent = `${count} press`;
          textWrap.appendChild(pill);
        }
      }

      flag.appendChild(textWrap);
      flag.addEventListener('click', () => {
        const direction = idx >= activeTimelineIndex ? 'next' : 'prev';
        setActiveTimeline(idx, direction);
      });

      marker.appendChild(line);
      marker.appendChild(dot);
      marker.appendChild(flag);
      tlMarkersRow.appendChild(marker);
    });

    // 3. Proportional chronological year ticks along the bottom axis (collision-free labels)
    tlTimeaxisBar.innerHTML = '';
    const majorYears = new Set([2003, 2006, 2009, 2012, 2015, 2018, 2021, 2024, 2026]);
    let lastLabelRight = -Infinity;
    for (let yr = 2003; yr <= 2026; yr += 1) {
      const tickX = yearToX(yr, canvasWidth);
      const tick = document.createElement('div');
      const isMajor = majorYears.has(yr);
      const showLabel = tickX >= lastLabelRight;
      tick.className =
        'tl-axis-tick' +
        (isMajor ? ' is-major' : '') +
        (!showLabel ? ' is-minor-notch' : '');
      tick.style.left = `${tickX}px`;
      if (showLabel) {
        const label = document.createElement('span');
        label.className = 'tl-axis-label';
        label.textContent = String(yr);
        tick.appendChild(label);
        lastLabelRight = tickX + 70;
      }
      tlTimeaxisBar.appendChild(tick);
    }
  }

  function centerActiveMarker(smooth) {
    const activeEl = tlMarkersRow.querySelector('.tl-timemarker.is-active');
    if (!activeEl || !tlTrackContainer) return;
    const targetLeft = parseFloat(activeEl.style.left || '0') + 73 - tlTrackContainer.clientWidth / 2;
    tlTrackContainer.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  function renderTimelineInlinePress(articles, headingLabel) {
    if (!tlSlidePress || !tlSlidePressList || !tlSlidePressLabel) return;
    tlSlidePressList.innerHTML = '';
    if (!articles || articles.length === 0) {
      tlSlidePress.hidden = true;
      return;
    }
    tlSlidePress.hidden = false;
    tlSlidePressLabel.textContent = headingLabel;

    articles.forEach((article) => {
      const li = document.createElement('li');
      li.className = 'tl-slide-press-item';

      const link = document.createElement('a');
      link.className = 'tl-slide-press-link';
      link.href = article.url;
      link.target = '_blank';
      link.rel = 'noopener';

      const meta = document.createElement('span');
      meta.className = 'tl-slide-press-meta';
      meta.textContent = `${article.publication} · ${article.date || article.year}`;

      const title = document.createElement('span');
      title.className = 'tl-slide-press-title';
      title.textContent = `${article.title} ↗`;

      link.appendChild(meta);
      link.appendChild(title);
      li.appendChild(link);
      tlSlidePressList.appendChild(li);
    });
  }

  function setActiveTimeline(index, direction) {
    const items = unifiedTimelineItems;
    const total = items.length;
    if (index < 0 || index >= total) return;

    const dir = direction || (index >= activeTimelineIndex ? 'next' : 'prev');
    activeTimelineIndex = index;
    const item = items[index];

    if (tlSlideViewport && dir) {
      tlSlideViewport.classList.remove('is-entering-next', 'is-entering-prev');
      void tlSlideViewport.offsetWidth;
      tlSlideViewport.classList.add(dir === 'next' ? 'is-entering-next' : 'is-entering-prev');
    }

    mountArchivalImage(tlSlideMedia, item.image, item.title, item.placeholderLabel);
    tlMediaCaption.textContent = item.caption || '';
    tlMediaCredit.textContent = item.credit || '';
    tlDateEyebrow.textContent = item.dateLabel;
    tlHeadline.textContent = item.title;
    tlSubhead.textContent = item.subtitle;
    tlBody.textContent = item.body;

    tlTags.innerHTML = '';
    if (item.isPressArticle) {
      const cta = document.createElement('a');
      cta.className = 'tl-article-cta';
      cta.href = item.url;
      cta.target = '_blank';
      cta.rel = 'noopener';
      cta.textContent = `Read Full Article (${item.publication}) ↗`;
      tlTags.appendChild(cta);

      const siblings = (data.pressArchive || []).filter(
        (a) => a.year === item.year && a.id !== item.id
      );
      renderTimelineInlinePress(
        siblings,
        siblings.length > 0 ? `More Press from ${item.year} (${siblings.length})` : ''
      );
    } else {
      (item.tags || []).forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'tl-tag';
        span.textContent = tag;
        tlTags.appendChild(span);
      });

      const periodArticles = getArticlesForMilestone(item);
      renderTimelineInlinePress(
        periodArticles,
        periodArticles.length > 0 ? `Media Coverage from This Period (${periodArticles.length})` : ''
      );
    }

    if (index > 0) {
      const prev = items[index - 1];
      tlPrevBtn.disabled = false;
      tlPrevTitle.textContent = prev.title;
      tlPrevDate.textContent = prev.isPressArticle ? `${prev.year} · ${prev.publication}` : prev.year;
    } else {
      tlPrevBtn.disabled = true;
      tlPrevTitle.textContent = '';
      tlPrevDate.textContent = '';
    }

    if (index < total - 1) {
      const next = items[index + 1];
      tlNextBtn.disabled = false;
      tlNextTitle.textContent = next.title;
      tlNextDate.textContent = next.isPressArticle ? `${next.year} · ${next.publication}` : next.year;
    } else {
      tlNextBtn.disabled = true;
      tlNextTitle.textContent = '';
      tlNextDate.textContent = '';
    }

    const markers = tlMarkersRow.querySelectorAll('.tl-timemarker');
    markers.forEach((m, i) => {
      const isActive = i === index;
      m.classList.toggle('is-active', isActive);
      const btn = m.querySelector('.tl-timemarker-flag');
      if (btn) btn.setAttribute('aria-current', isActive ? 'true' : 'false');
    });

    centerActiveMarker(true);
  }

  function initTimelineInteractions() {
    if (tlPrevBtn && tlNextBtn) {
      tlPrevBtn.addEventListener('click', () => setActiveTimeline(activeTimelineIndex - 1, 'prev'));
      tlNextBtn.addEventListener('click', () => setActiveTimeline(activeTimelineIndex + 1, 'next'));
    }

    if (tlZoomIn && tlZoomOut && tlReset) {
      tlZoomIn.addEventListener('click', () => {
        zoomLevel = Math.min(2.0, Number((zoomLevel + 0.25).toFixed(2)));
        renderTimelineScrubber();
        centerActiveMarker(false);
      });
      tlZoomOut.addEventListener('click', () => {
        zoomLevel = Math.max(0.75, Number((zoomLevel - 0.25).toFixed(2)));
        renderTimelineScrubber();
        centerActiveMarker(false);
      });
      tlReset.addEventListener('click', () => {
        zoomLevel = 1.0;
        renderTimelineScrubber();
        setActiveTimeline(0, 'prev');
      });
    }

    // Click-and-drag panning on scrubber track
    if (tlTrackContainer) {
      let isDragging = false;
      let startX = 0;
      let startScrollLeft = 0;

      tlTrackContainer.addEventListener('mousedown', (e) => {
        if (e.target.closest('.tl-timemarker-flag')) return;
        isDragging = true;
        startX = e.pageX;
        startScrollLeft = tlTrackContainer.scrollLeft;
        tlTrackContainer.classList.add('is-dragging');
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const dx = e.pageX - startX;
        tlTrackContainer.scrollLeft = startScrollLeft - dx;
      });

      window.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        tlTrackContainer.classList.remove('is-dragging');
      });
    }

    // Touch swipe on story slider
    if (storySlider) {
      let touchStartX = 0;
      storySlider.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );
      storySlider.addEventListener(
        'touchend',
        (e) => {
          const diff = e.changedTouches[0].screenX - touchStartX;
          if (Math.abs(diff) > 48) {
            if (diff < 0) setActiveTimeline(activeTimelineIndex + 1, 'next');
            else setActiveTimeline(activeTimelineIndex - 1, 'prev');
          }
        },
        { passive: true }
      );
    }

    // Re-layout proportional coordinates cleanly on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderTimelineScrubber();
        centerActiveMarker(false);
      }, 150);
    });
  }

  /* --------------------------------------------------------------------------
     Band 3: 2x3 Featured Portal Cards
     -------------------------------------------------------------------------- */
  function renderPortalGrid() {
    portalGrid.innerHTML = '';
    data.dossiers.forEach((dossier) => {
      const card = document.createElement('article');
      card.className = 'portal-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${dossier.title} — ${dossier.scrimLabel}`);

      const imgWrap = document.createElement('div');
      imgWrap.className = 'portal-box-img';
      mountArchivalImage(imgWrap, dossier.image, dossier.title, dossier.placeholderLabel);

      const scrim = document.createElement('div');
      scrim.className = 'portal-scrim';
      const scrimLabel = document.createElement('span');
      scrimLabel.className = 'portal-scrim-label';
      scrimLabel.textContent = dossier.scrimLabel;
      scrim.appendChild(scrimLabel);
      imgWrap.appendChild(scrim);

      const title = document.createElement('h2');
      title.className = 'portal-box-title';
      title.textContent = dossier.title;

      card.appendChild(imgWrap);
      card.appendChild(title);

      const openHandler = () => openDossierModal(dossier, card);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      portalGrid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     Band 4: Full-Bleed Windows Live-Tile Flipping Photo Mosaic
     -------------------------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mosaicFlipInterval = null;
  let mosaicResumeTimeout = null;
  let mosaicRevertTimers = new Map();
  let hoveredMosaicTile = null;

  function clearMosaicLiveTimers() {
    if (mosaicFlipInterval) {
      clearInterval(mosaicFlipInterval);
      mosaicFlipInterval = null;
    }
    if (mosaicResumeTimeout) {
      clearTimeout(mosaicResumeTimeout);
      mosaicResumeTimeout = null;
    }
    mosaicRevertTimers.forEach((tid) => clearTimeout(tid));
    mosaicRevertTimers.clear();
  }

  function scheduleTileAutoFlip(tile) {
    if (!tile || tile === hoveredMosaicTile || hoveredMosaicTile) return;
    tile.classList.add('is-flipped');

    const holdMs = 4600 + Math.floor(Math.random() * 2000);
    const existing = mosaicRevertTimers.get(tile);
    if (existing) clearTimeout(existing);

    const revertId = setTimeout(() => {
      mosaicRevertTimers.delete(tile);
      if (tile !== hoveredMosaicTile && !hoveredMosaicTile) {
        tile.classList.remove('is-flipped');
      }
    }, holdMs);

    mosaicRevertTimers.set(tile, revertId);
  }

  function startMosaicAutoFlip() {
    if (prefersReducedMotion || !mosaicGrid) return;
    if (mosaicFlipInterval) clearInterval(mosaicFlipInterval);

    mosaicFlipInterval = setInterval(() => {
      if (hoveredMosaicTile || document.hidden) return;
      const tiles = Array.from(mosaicGrid.querySelectorAll('.mosaic-tile'));
      if (tiles.length === 0) return;

      const flippedCount = tiles.filter((t) => t.classList.contains('is-flipped')).length;
      const maxSimultaneous = Math.max(2, Math.floor(tiles.length * 0.34));
      if (flippedCount >= maxSimultaneous) return;

      const candidates = tiles.filter((t) => !t.classList.contains('is-flipped'));
      if (candidates.length === 0) return;

      const burst = flippedCount === 0 && candidates.length >= 2 ? 2 : 1;
      for (let i = 0; i < burst; i += 1) {
        const pick = candidates.splice(Math.floor(Math.random() * candidates.length), 1)[0];
        if (pick) scheduleTileAutoFlip(pick);
      }
    }, 2200);
  }

  function handleMosaicTileEnter(tile) {
    if (hoveredMosaicTile === tile) return;
    hoveredMosaicTile = tile;
    clearMosaicLiveTimers();

    Array.from(mosaicGrid.querySelectorAll('.mosaic-tile')).forEach((t) => {
      const isTarget = t === tile;
      t.classList.toggle('is-hovered', isTarget);
      t.classList.toggle('is-flipped', isTarget);
    });
  }

  function handleMosaicGridLeave() {
    hoveredMosaicTile = null;
    Array.from(mosaicGrid.querySelectorAll('.mosaic-tile')).forEach((t) => {
      t.classList.remove('is-hovered', 'is-flipped');
    });

    if (mosaicResumeTimeout) clearTimeout(mosaicResumeTimeout);
    mosaicResumeTimeout = setTimeout(() => {
      if (!hoveredMosaicTile) startMosaicAutoFlip();
    }, 1200);
  }

  function renderMosaic() {
    clearMosaicLiveTimers();
    hoveredMosaicTile = null;
    mosaicGrid.innerHTML = '';

    const slice = data.mosaic.slice(0, mosaicVisibleCount);
    const tones = ['emerald', 'obsidian', 'saffron', 'indigo'];

    slice.forEach((item, idx) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      const useYAxis = idx % 4 === 2;
      tile.className =
        'mosaic-tile' +
        (item.featured ? ' is-featured' : '') +
        (useYAxis ? ' flip-axis-y' : '');
      tile.setAttribute('aria-label', `${item.title} (${item.year})`);

      const inner = document.createElement('div');
      inner.className = 'mosaic-tile-inner';

      // Front face (Photo + hover caption)
      const front = document.createElement('div');
      front.className = 'mosaic-face mosaic-face-front';
      mountArchivalImage(front, item.image, item.title, item.placeholderLabel);

      const hover = document.createElement('div');
      hover.className = 'mosaic-tile-hover';
      hover.innerHTML = '<small></small><strong></strong>';
      hover.querySelector('small').textContent = `${item.category} · ${item.year}`;
      hover.querySelector('strong').textContent = item.title;

      front.appendChild(hover);

      // Back face (Windows Live-Tile archival card)
      const back = document.createElement('div');
      const tone = item.tone || tones[idx % tones.length];
      back.className = `mosaic-face mosaic-face-back tone-${tone}`;

      const backTop = document.createElement('div');
      const eyebrow = document.createElement('div');
      eyebrow.className = 'mosaic-back-eyebrow';
      eyebrow.textContent = `${item.category} · ${item.year}`;

      const backTitle = document.createElement('h3');
      backTitle.className = 'mosaic-back-title';
      backTitle.textContent = item.title;

      const excerpt = document.createElement('p');
      excerpt.className = 'mosaic-back-excerpt';
      excerpt.textContent = item.excerpt || item.placeholderLabel;

      backTop.appendChild(eyebrow);
      backTop.appendChild(backTitle);
      backTop.appendChild(excerpt);

      const backCta = document.createElement('div');
      backCta.className = 'mosaic-back-cta';
      backCta.textContent = 'View Photo ↗';

      back.appendChild(backTop);
      back.appendChild(backCta);

      inner.appendChild(front);
      inner.appendChild(back);
      tile.appendChild(inner);

      tile.addEventListener('mouseenter', () => handleMosaicTileEnter(tile));
      tile.addEventListener('focus', () => handleMosaicTileEnter(tile));
      tile.addEventListener('click', () => openLightbox(item, tile));

      mosaicGrid.appendChild(tile);
    });

    mosaicLoadMore.hidden = mosaicVisibleCount >= data.mosaic.length;

    // Trigger an opening pair of live flips shortly after render, then continue autonomously
    if (!prefersReducedMotion) {
      setTimeout(() => {
        if (hoveredMosaicTile) return;
        const tiles = Array.from(mosaicGrid.querySelectorAll('.mosaic-tile'));
        if (tiles[1]) scheduleTileAutoFlip(tiles[1]);
        if (tiles[5]) scheduleTileAutoFlip(tiles[5]);
        if (tiles[9]) scheduleTileAutoFlip(tiles[9]);
      }, 900);
      startMosaicAutoFlip();
    }
  }

  if (mosaicGrid) {
    mosaicGrid.addEventListener('mouseleave', handleMosaicGridLeave);
    mosaicGrid.addEventListener('focusout', (e) => {
      if (!mosaicGrid.contains(e.relatedTarget)) {
        handleMosaicGridLeave();
      }
    });
  }

  if (mosaicLoadMore) {
    mosaicLoadMore.addEventListener('click', () => {
      mosaicVisibleCount = data.mosaic.length;
      renderMosaic();
    });
  }

  /* --------------------------------------------------------------------------
     Band 4B: Scrollable Live Social Media Gallery (Instagram, Facebook, LinkedIn)
     -------------------------------------------------------------------------- */
  function getPlatformIconSvg(platform) {
    switch (platform) {
      case 'instagram':
        return '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>';
      case 'facebook':
        return '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4v2H7v4h3v6h4v-6h3l.6-4H14V8c0-.6.3-1 1-1z" fill="currentColor"/></svg>';
      case 'linkedin':
        return '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M6.5 8.5A1.8 1.8 0 1 1 6.5 5a1.8 1.8 0 0 1 0 3.5zM5 10h3v9H5v-9zm5.5 0h2.9v1.3h.1c.5-.8 1.5-1.6 3-1.6 3 0 3.5 1.9 3.5 4.4V19h-3v-4.2c0-1.1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3V19h-3v-9z" fill="currentColor"/></svg>';
      case 'press':
        return '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="7" y1="9" x2="17" y2="9" stroke="currentColor" stroke-width="2"/><line x1="7" y1="13" x2="17" y2="13" stroke="currentColor" stroke-width="2"/><line x1="7" y1="17" x2="12" y2="17" stroke="currentColor" stroke-width="2"/></svg>';
      default:
        return '';
    }
  }

  function detectPlatform(rawItem) {
    const raw = (rawItem.platform || rawItem.network_name || rawItem.source || rawItem.url || rawItem.permalink || '').toLowerCase();
    if (raw.includes('instagram')) return 'instagram';
    if (raw.includes('facebook') || raw.includes('fb.com')) return 'facebook';
    if (raw.includes('linkedin')) return 'linkedin';
    return 'instagram';
  }

  function formatPostDate(rawDate) {
    if (!rawDate) return 'Recent';
    const parsed = new Date(rawDate);
    if (Number.isNaN(parsed.getTime())) return String(rawDate);
    return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function normalizeExternalPosts(payload, maxPosts) {
    const list = Array.isArray(payload)
      ? payload
      : Array.isArray(payload.posts)
      ? payload.posts
      : Array.isArray(payload.items)
      ? payload.items
      : [];

    return list
      .map((item, idx) => {
        const platform = detectPlatform(item);
        const image =
          item.mediaUrl ||
          item.thumbnailUrl ||
          item.image ||
          item.enclosure?.link ||
          item.attachments?.[0]?.url ||
          'assets/images/card-biography.jpg';
        const rawTime = item.timestamp || item.source_created_at || item.date_published || item.pubDate || '';
        const profiles = (window.SOCIAL_FEED_CONFIG && window.SOCIAL_FEED_CONFIG.profiles) || {};
        return {
          id: item.id || `live-${idx}`,
          platform,
          author: item.author?.name || item.user_full_name || item.user_screen_name || 'Dr. Sunita Dube',
          handle: item.handle || (platform === 'instagram' ? '@drsunitadube_official' : 'Official Channel'),
          date: item.date || formatPostDate(rawTime),
          timestamp: rawTime,
          caption: item.caption || item.text || item.content_text || item.title || '',
          image,
          url: item.permalink || item.url || item.link || profiles[platform] || '#'
        };
      })
      .sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0))
      .slice(0, maxPosts);
  }

  function initSocialGallery() {
    const track = document.getElementById('social-scroll-track');
    const statusEl = document.getElementById('social-sync-status');
    const prevBtn = document.getElementById('social-prev-btn');
    const nextBtn = document.getElementById('social-next-btn');
    const filterButtons = Array.from(document.querySelectorAll('.social-filter-btn'));
    if (!track) return;

    let activePlatform = 'all';
    let currentPosts = Array.isArray(data.socialPosts) ? [...data.socialPosts] : [];

    function renderPosts() {
      track.innerHTML = '';
      const filtered =
        activePlatform === 'all'
          ? currentPosts
          : currentPosts.filter((p) => p.platform === activePlatform);

      if (filtered.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'social-empty-state';
        empty.textContent = `No ${activePlatform} posts available in the feed yet.`;
        track.appendChild(empty);
        return;
      }

      filtered.forEach((post) => {
        const card = document.createElement('article');
        card.className = 'social-card';
        card.dataset.platform = post.platform;

        const media = document.createElement('div');
        media.className = 'social-card-media';
        mountArchivalImage(media, post.image, `${post.author} on ${post.platform}`, post.caption.slice(0, 60));

        const badge = document.createElement('span');
        badge.className = 'social-platform-badge';
        badge.innerHTML = `${getPlatformIconSvg(post.platform)}<span></span>`;
        badge.querySelector('span').textContent = post.platform;
        media.appendChild(badge);

        const body = document.createElement('div');
        body.className = 'social-card-body';

        const meta = document.createElement('div');
        meta.className = 'social-card-meta';
        const author = document.createElement('strong');
        author.className = 'social-card-author';
        author.textContent = post.author;
        const date = document.createElement('span');
        date.className = 'social-card-date';
        date.textContent = post.date;
        meta.appendChild(author);
        meta.appendChild(date);

        const handle = document.createElement('div');
        handle.className = 'social-card-handle';
        handle.textContent = post.handle;

        const caption = document.createElement('p');
        caption.className = 'social-card-caption';
        caption.textContent = post.caption;

        const link = document.createElement('a');
        link.className = 'social-card-link';
        link.href = post.url || '#';
        link.target = '_blank';
        link.rel = 'noopener';
        const labelPlatform = post.platform.charAt(0).toUpperCase() + post.platform.slice(1);
        link.textContent = post.ctaLabel || (post.platform === 'press' ? 'Read Article ↗' : `View on ${labelPlatform} ↗`);

        body.appendChild(meta);
        body.appendChild(handle);
        body.appendChild(caption);
        body.appendChild(link);

        card.appendChild(media);
        card.appendChild(body);
        track.appendChild(card);
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activePlatform = btn.dataset.platform || 'all';
        filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        track.scrollTo({ left: 0, behavior: 'smooth' });
        renderPosts();
      });
    });

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -330, behavior: 'smooth' });
      });
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: 330, behavior: 'smooth' });
      });
    }

    // Click-and-drag horizontal scrolling
    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;

    track.addEventListener('mousedown', (e) => {
      if (e.target.closest('a')) return;
      isDragging = true;
      startX = e.pageX;
      startScrollLeft = track.scrollLeft;
      track.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      track.scrollLeft = startScrollLeft - (e.pageX - startX);
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove('is-dragging');
    });

    renderPosts();

    // Auto-sync live social feed if SOCIAL_FEED_CONFIG has a Curator Free Plan ID or JSON URL
    const cfg = window.SOCIAL_FEED_CONFIG || {};
    const maxPosts = cfg.maxPosts || 16;
    const curatorSlot = document.getElementById('curator-feed-default-feed-layout');
    const controlsWrap = document.querySelector('.social-controls');

    if (cfg.curatorFeedId && curatorSlot) {
      const rawId = cfg.curatorFeedId.trim();
      const scriptUrl = rawId.startsWith('http')
        ? rawId
        : `https://cdn.curator.io/published/${encodeURIComponent(rawId)}.js`;

      curatorSlot.hidden = false;
      const script = document.createElement('script');
      script.async = true;
      script.charset = 'UTF-8';
      script.src = scriptUrl;

      script.addEventListener('load', () => {
        track.hidden = true;
        if (controlsWrap) controlsWrap.hidden = true;
        if (statusEl) {
          statusEl.classList.add('is-live');
          const txt = statusEl.querySelector('.sync-text');
          if (txt) txt.textContent = 'Live Feed Connected · Curator.io';
        }
      });

      script.addEventListener('error', () => {
        curatorSlot.hidden = true;
        track.hidden = false;
        if (controlsWrap) controlsWrap.hidden = false;
      });

      document.body.appendChild(script);
      return;
    }

    if (cfg.jsonFeedUrl) {
      fetch(cfg.jsonFeedUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((payload) => {
          const normalized = normalizeExternalPosts(payload, maxPosts);
          if (normalized.length > 0) {
            currentPosts = normalized;
            renderPosts();
            if (statusEl) {
              statusEl.classList.add('is-live');
              const txt = statusEl.querySelector('.sync-text');
              if (txt) txt.textContent = 'Live Social Feed Connected';
            }
          }
        })
        .catch(() => {
          // Graceful fallback to curated posts already rendered
        });
    }
  }

  /* --------------------------------------------------------------------------
     Band 4C: Searchable National & International Press Archive
     -------------------------------------------------------------------------- */
  function initPressArchive() {
    const listEl = document.getElementById('press-list');
    const countEl = document.getElementById('press-count-label');
    const searchEl = document.getElementById('press-filter-input');
    const toggleBtn = document.getElementById('press-toggle-all');
    const topicBtns = Array.from(document.querySelectorAll('.press-topic-btn'));
    const articles = Array.isArray(data.pressArchive) ? data.pressArchive : [];
    if (!listEl || articles.length === 0) return;

    let activeTopic = 'all';
    let query = '';
    let showAll = false;

    function renderPressList() {
      listEl.innerHTML = '';
      const q = query.trim().toLowerCase();
      const filtered = articles.filter((a) => {
        const matchesTopic = activeTopic === 'all' || a.topic === activeTopic;
        const matchesQuery =
          !q ||
          `${a.publication} ${a.title} ${a.date} ${a.year} ${a.topic}`.toLowerCase().includes(q);
        return matchesTopic && matchesQuery;
      });

      const isDefaultUnfiltered = activeTopic === 'all' && !q;
      const visible =
        isDefaultUnfiltered && !showAll ? filtered.slice(0, 12) : filtered;

      if (countEl) {
        if (isDefaultUnfiltered && !showAll && filtered.length > 12) {
          countEl.textContent = `Showing ${visible.length} of ${filtered.length} verified national & international articles (2012–2026).`;
        } else {
          countEl.textContent = `Showing ${visible.length} ${visible.length === 1 ? 'article' : 'articles'} across verified publications.`;
        }
      }

      if (toggleBtn) {
        if (isDefaultUnfiltered && filtered.length > 12) {
          toggleBtn.hidden = false;
          toggleBtn.textContent = showAll
            ? 'Show fewer articles'
            : `Show all ${filtered.length} articles`;
        } else {
          toggleBtn.hidden = true;
        }
      }

      if (visible.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'press-empty-state';
        empty.textContent = `No press articles matched “${query.trim()}”. Try clearing the filter or searching a publication like Times of India, Hindustan Times, ANI, or Mid-Day.`;
        listEl.appendChild(empty);
        return;
      }

      visible.forEach((article) => {
        const card = document.createElement('article');
        card.className = 'press-item';

        const meta = document.createElement('div');
        meta.className = 'press-item-meta';

        const pub = document.createElement('span');
        pub.className = 'press-item-pub';
        pub.textContent = article.publication;

        const date = document.createElement('span');
        date.className = 'press-item-date';
        date.textContent = article.date || article.year;

        meta.appendChild(pub);
        meta.appendChild(date);

        const title = document.createElement('h3');
        title.className = 'press-item-title';
        title.textContent = article.title;

        const link = document.createElement('a');
        link.className = 'press-item-link';
        link.href = article.url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Read Article ↗';

        card.appendChild(meta);
        card.appendChild(title);
        card.appendChild(link);
        listEl.appendChild(card);
      });
    }

    topicBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.topic || 'all';
        topicBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderPressList();
      });
    });

    if (searchEl) {
      searchEl.addEventListener('input', () => {
        query = searchEl.value || '';
        renderPressList();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        showAll = !showAll;
        renderPressList();
      });
    }

    renderPressList();
  }

  /* --------------------------------------------------------------------------
     Modals: Dossier, Contact, Search, Lightbox (with Focus Restoration)
     -------------------------------------------------------------------------- */
  function anyModalOpen() {
    return !dossierModal.hidden || !searchModal.hidden || !lightboxModal.hidden;
  }

  function openModal(modal, triggerEl) {
    if (triggerEl) lastModalTrigger = triggerEl;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (modal.hidden) return;
    modal.hidden = true;
    if (!anyModalOpen()) {
      document.body.style.overflow = '';
      if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
        lastModalTrigger.focus();
        lastModalTrigger = null;
      }
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = document.getElementById(el.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(dossierModal);
      closeModal(searchModal);
      closeModal(lightboxModal);
      return;
    }

    // Keyboard arrow navigation for timeline when no modal or input is focused
    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    if (!anyModalOpen() && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
      if (e.key === 'ArrowRight') {
        setActiveTimeline(activeTimelineIndex + 1, 'next');
      } else if (e.key === 'ArrowLeft') {
        setActiveTimeline(activeTimelineIndex - 1, 'prev');
      }
    }
  });

  function openDossierModal(dossier, triggerEl) {
    const mediaEl = document.getElementById('dossier-media');
    if (dossier.image) {
      mediaEl.hidden = false;
      mountArchivalImage(mediaEl, dossier.image, dossier.title, dossier.placeholderLabel || dossier.title);
    } else {
      mediaEl.hidden = true;
    }

    document.getElementById('dossier-eyebrow').textContent = dossier.eyebrow;
    document.getElementById('dossier-title').textContent = dossier.title;
    document.getElementById('dossier-lead').textContent = dossier.lead;

    const factsEl = document.getElementById('dossier-facts');
    factsEl.innerHTML = '';
    (dossier.facts || []).forEach((fact) => {
      const item = document.createElement('div');
      item.className = 'modal-fact-item';
      item.innerHTML = '<strong></strong><span></span>';
      item.querySelector('strong').textContent = fact.label;
      item.querySelector('span').textContent = fact.value;
      factsEl.appendChild(item);
    });

    const sectionsEl = document.getElementById('dossier-sections');
    sectionsEl.innerHTML = '';
    (dossier.sections || []).forEach((sec) => {
      const block = document.createElement('div');
      block.className = 'modal-section-block';
      block.innerHTML = '<h3></h3><p></p>';
      block.querySelector('h3').textContent = sec.heading;
      block.querySelector('p').textContent = sec.text;
      sectionsEl.appendChild(block);
    });

    openModal(dossierModal, triggerEl);
  }

  function openLightbox(item, triggerEl) {
    const mediaEl = document.getElementById('lightbox-media');
    mountArchivalImage(mediaEl, item.image, item.title, item.placeholderLabel);
    document.getElementById('lightbox-meta').textContent = `${item.category} · ${item.year}`;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-filename').textContent = item.excerpt || '';
    openModal(lightboxModal, triggerEl);
  }

  // Bind global dossier & contact triggers in nav, trust bar, banner, footer
  document.querySelectorAll('[data-open-dossier]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const id = trigger.dataset.openDossier;
      const found = data.dossiers.find((d) => d.id === id);
      if (found) {
        e.preventDefault();
        openDossierModal(found, trigger);
      }
    });
  });

  document.querySelectorAll('[data-open-contact]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openDossierModal(data.contactInfo, trigger);
    });
  });

  /* --------------------------------------------------------------------------
     Archive Search
     -------------------------------------------------------------------------- */
  function runArchiveSearch(rawQuery, triggerEl) {
    const raw = (rawQuery || '').trim();
    const q = raw.toLowerCase();
    if (!q) return;

    const results = [];

    data.timeline.forEach((item) => {
      const hay = `${item.year} ${item.title} ${item.subtitle} ${item.body} ${item.tags.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: `Timeline · ${item.year}`,
          title: item.title,
          snippet: item.body.slice(0, 150) + '…',
          action: () => {
            closeModal(searchModal);
            const targetIdx = unifiedTimelineItems.findIndex(
              (u) => !u.isPressArticle && u.id === item.id
            );
            setActiveTimeline(targetIdx >= 0 ? targetIdx : 0);
            document.getElementById('timeline-section').scrollIntoView({ behavior: 'smooth' });
          }
        });
      }
    });

    data.dossiers.forEach((dossier) => {
      const secText = dossier.sections.map((s) => `${s.heading} ${s.text}`).join(' ');
      const hay = `${dossier.title} ${dossier.eyebrow} ${dossier.lead} ${secText}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: 'Collection Dossier',
          title: dossier.title,
          snippet: dossier.lead.slice(0, 150) + '…',
          action: () => {
            closeModal(searchModal);
            openDossierModal(dossier);
          }
        });
      }
    });

    data.mosaic.forEach((m) => {
      const hay = `${m.title} ${m.year} ${m.category} ${m.excerpt || ''}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: `Archive Photo · ${m.year}`,
          title: m.title,
          snippet: m.excerpt || `Category: ${m.category}`,
          action: () => {
            closeModal(searchModal);
            openLightbox(m);
          }
        });
      }
    });

    (data.pressArchive || []).forEach((p) => {
      const hay = `${p.publication} ${p.title} ${p.date} ${p.year} ${p.topic}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: `Press · ${p.publication} · ${p.year}`,
          title: p.title,
          snippet: `Published ${p.date || p.year} — click to view on Timeline or open article.`,
          action: () => {
            closeModal(searchModal);
            const targetIdx = unifiedTimelineItems.findIndex(
              (u) => u.isPressArticle && u.id === p.id
            );
            if (targetIdx >= 0) {
              setActiveTimeline(targetIdx);
              document.getElementById('timeline-section').scrollIntoView({ behavior: 'smooth' });
            } else {
              window.open(p.url, '_blank', 'noopener');
            }
          }
        });
      }
    });

    const titleEl = document.getElementById('search-modal-title');
    const listEl = document.getElementById('search-results-list');
    titleEl.textContent = `${results.length} ${results.length === 1 ? 'record' : 'records'} for “${raw}”`;
    listEl.innerHTML = '';

    if (results.length === 0) {
      const empty = document.createElement('p');
      empty.textContent =
        'No matching archive records found. Try terms such as “Grant Thornton”, “Vigyan Bhavan”, “Save the Girl Child”, “MedscapeIndia”, “Kalam”, or “CPR”.';
      listEl.appendChild(empty);
    } else {
      results.forEach((res) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'search-result-item';
        btn.innerHTML =
          '<div class="search-result-type"></div>' +
          '<div class="search-result-title"></div>' +
          '<p class="search-result-snippet"></p>';
        btn.querySelector('.search-result-type').textContent = res.type;
        btn.querySelector('.search-result-title').textContent = res.title;
        btn.querySelector('.search-result-snippet').textContent = res.snippet;
        btn.addEventListener('click', res.action);
        listEl.appendChild(btn);
      });
    }

    if (mainMenu && mainMenu.classList.contains('is-open')) {
      mainMenu.classList.remove('is-open');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    }

    openModal(searchModal, triggerEl);
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runArchiveSearch(searchInput.value, searchInput);
    });
  }

  if (mobileSearchForm && mobileSearchInput) {
    mobileSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runArchiveSearch(mobileSearchInput.value, mobileSearchInput);
    });
  }

  /* --------------------------------------------------------------------------
     Editorial Scroll Reveals (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function initScrollReveals() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const groups = [
      { selector: '.impact-stat-card', step: 55, mod: 6 },
      { selector: '.timeline-header', step: 0 },
      { selector: '.timeline-viewport', step: 0 },
      { selector: '.collections-header', step: 0 },
      { selector: '.collection-card', step: 70, mod: 3 },
      { selector: '.mosaic-header', step: 0 },
      { selector: '.mosaic-tile', step: 40, mod: 6 },
      { selector: '.social-gallery-header', step: 0 },
      { selector: '.social-card', step: 65, mod: 4 },
      { selector: '.press-archive-header', step: 0 },
      { selector: '.press-archive-controls', step: 0 },
      { selector: '.archived-site-copy', step: 0 },
      { selector: '.archived-site-preview', step: 90 },
      { selector: '.footer-col', step: 75, mod: 4 }
    ];

    const targets = [];
    groups.forEach((group) => {
      const els = document.querySelectorAll(group.selector);
      els.forEach((el, idx) => {
        el.classList.add('reveal-on-scroll');
        if (group.step > 0) {
          const slot = group.mod ? idx % group.mod : idx;
          el.style.setProperty('--reveal-delay', `${slot * group.step}ms`);
        }
        targets.push(el);
      });
    });

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  function initImpactCounters() {
    const nums = Array.from(document.querySelectorAll('.impact-num[data-count-target]'));
    if (!nums.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const animateNum = (el) => {
      if (el.dataset.counted === '1') return;
      el.dataset.counted = '1';
      const target = Number(el.dataset.countTarget || 0);
      const suffix = el.dataset.countSuffix || '';
      const duration = 1150;
      const start = performance.now();

      const step = (now) => {
        const elapsed = Math.min(1, (now - start) / duration);
        const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
        const val = Math.round(eased * target);
        el.textContent = val.toLocaleString('en-US') + suffix;
        if (elapsed < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateNum(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    nums.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     Subtle Desktop 3D Card Tilt (Pointer Devices Only)
     -------------------------------------------------------------------------- */
  function initCardTilt() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    document.querySelectorAll('.portal-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* --------------------------------------------------------------------------
     Initialize
     -------------------------------------------------------------------------- */
  window.addEventListener('scroll', handleScroll, { passive: true });
  updateScrollState();
  initScrollSpy();
  initStaticImageContainers();
  renderInitiativesMarquee();
  renderTimelineScrubber();
  initTimelineInteractions();
  setActiveTimeline(0, 'next');
  renderPortalGrid();
  renderMosaic();
  initSocialGallery();
  initPressArchive();
  initScrollReveals();
  initImpactCounters();
  initCardTilt();
})();
