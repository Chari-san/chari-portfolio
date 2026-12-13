/* ==========================================================================
   Charles Nsenga — Model Portfolio Application Logic
   Zero external dependencies · Strict CSP compatible (no inline handlers)
   ========================================================================== */

import { DICTIONARY } from './i18n.js';

const state = {
  lang: 'en',
  unit: 'jpeu', // 'jpeu' (JP + EU cm) | 'usuk' (ft/in + US/UK)
  filter: 'all',
  profile: null,
  gallery: null,
  lightboxItems: [],
  lightboxIndex: 0,
  lastFocusedEl: null,
  touchStartX: 0
};

/* ==========================================================================
   Unit Conversion Helpers (JP / EU / US / UK)
   ========================================================================== */

function cmToFeetInches(cm) {
  const totalInches = Math.round(cm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}"`;
}

function cmToInches(cm) {
  const inches = Math.round((cm / 2.54) * 2) / 2;
  return `${inches}"`;
}

function getEmailAddress() {
  const { emailUser, emailDomain } = state.profile.contact;
  return `${emailUser}@${emailDomain}`;
}

function getPhotoById(id) {
  return (
    state.gallery.book.find((p) => p.id === id) ||
    state.gallery.digitals.find((p) => p.id === id) ||
    null
  );
}

/* ==========================================================================
   Responsive <picture> Builder (WebP srcset + JPEG Fallback)
   ========================================================================== */

function createPictureElement(photo, { eager = false, sizes = '(max-width: 600px) 100vw, (max-width: 1080px) 50vw, 46vw' } = {}) {
  const picture = document.createElement('picture');

  const sourceWebp = document.createElement('source');
  sourceWebp.type = 'image/webp';
  sourceWebp.srcset = [
    `assets/photos/${photo.id}-480.webp 480w`,
    `assets/photos/${photo.id}-960.webp 960w`,
    `assets/photos/${photo.id}-1600.webp 1600w`
  ].join(', ');
  sourceWebp.sizes = sizes;

  const img = document.createElement('img');
  img.src = `assets/photos/${photo.id}-1200.jpg`;
  img.alt = photo.alt[state.lang] || photo.alt.en;
  img.width = photo.width || 1200;
  img.height = photo.height || 1600;
  img.decoding = eager ? 'sync' : 'async';
  img.loading = eager ? 'eager' : 'lazy';
  if (eager) {
    img.setAttribute('fetchpriority', 'high');
  }

  picture.appendChild(sourceWebp);
  picture.appendChild(img);
  return picture;
}

/* ==========================================================================
   Rendering Functions
   ========================================================================== */

function applyStaticTranslations() {
  const dict = DICTIONARY[state.lang];
  document.documentElement.lang = state.lang === 'jp' ? 'ja' : state.lang;
  document.title = dict.metaTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const keyPath = el.getAttribute('data-i18n').split('.');
    let val = dict;
    for (const part of keyPath) {
      val = val?.[part];
    }
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  // Update active language buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Update form placeholders & select options
  const formDict = dict.contact.form;
  const select = document.getElementById('inquiry-type');
  const prevValue = select.value;
  select.innerHTML = '';
  formDict.typeOptions.forEach((opt) => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.label;
    select.appendChild(option);
  });
  if (prevValue && [...select.options].some((o) => o.value === prevValue)) {
    select.value = prevValue;
  }

  document.getElementById('sender-name').placeholder = formDict.namePlaceholder;
  document.getElementById('sender-email').placeholder = formDict.emailPlaceholder;
  document.getElementById('shoot-dates').placeholder = formDict.datesPlaceholder;
  document.getElementById('project-message').placeholder = formDict.messagePlaceholder;

  // Lightbox & Back-to-top ARIA labels
  document.getElementById('lightbox-close').setAttribute('aria-label', dict.lightbox.close);
  document.getElementById('lightbox-prev').setAttribute('aria-label', dict.lightbox.prev);
  document.getElementById('lightbox-next').setAttribute('aria-label', dict.lightbox.next);
  document.getElementById('back-to-top-fab')?.setAttribute('aria-label', dict.footer.backToTop);
  document.getElementById('footer-back-top')?.setAttribute('aria-label', dict.footer.backToTop);
}

function isSafeHttpsUrl(value) {
  if (!value || typeof value !== 'string') return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function getVisibility() {
  const v = state.profile.visibility || {};
  const m = v.measurements || {};
  return {
    showMeasurements: v.showMeasurements !== false,
    showDigitals: v.showDigitals !== false,
    showCompCard: v.showCompCard !== false,
    showBookingForm: v.showBookingForm !== false,
    measurements: {
      height: m.height !== false,
      chest: m.chest !== false,
      waist: m.waist !== false,
      hips: m.hips !== false,
      inseam: m.inseam !== false,
      suit: m.suit !== false,
      top: m.top !== false,
      pants: m.pants !== false,
      shoes: m.shoes !== false,
      hairEyes: m.hairEyes !== false
    }
  };
}

function toggleNavHref(href, visible) {
  document.querySelectorAll(`a[href="${href}"]`).forEach((link) => {
    link.hidden = !visible;
  });
}

function applySectionVisibility() {
  const vis = getVisibility();

  const measurementsSection = document.getElementById('measurements');
  const digitalsSection = document.getElementById('digitals');
  const compCardSection = document.getElementById('comp-card');
  const bookingForm = document.getElementById('booking-form');

  const hasVisibleMeasurement = vis.showMeasurements && Object.values(vis.measurements).some(Boolean);
  measurementsSection.hidden = !hasVisibleMeasurement;
  toggleNavHref('#measurements', hasVisibleMeasurement);

  digitalsSection.hidden = !vis.showDigitals;
  toggleNavHref('#digitals', vis.showDigitals);

  compCardSection.hidden = !vis.showCompCard;
  toggleNavHref('#comp-card', vis.showCompCard);

  bookingForm.hidden = !vis.showBookingForm;
}

function renderStageName() {
  const stageName = state.profile.name?.display || 'Chari';
  document.querySelectorAll('.brand-name, .hero-title, .compcard-name').forEach((el) => {
    el.textContent = stageName;
  });
  const suffixByLang = {
    en: 'Model Portfolio',
    jp: 'モデルポートフォリオ',
    fr: 'Portfolio Mannequin'
  };
  document.title = `${stageName} — ${suffixByLang[state.lang] || suffixByLang.en}`;
}

function renderDraftNotice() {
  const ribbon = document.getElementById('draft-ribbon');
  const notice = state.profile.draftNotice;
  let dismissed = false;
  try {
    dismissed = sessionStorage.getItem('draftRibbonDismissed') === '1';
  } catch {
    dismissed = false;
  }
  if (!notice?.showPlaceholderBadge || dismissed) {
    ribbon.hidden = true;
    return;
  }
  document.getElementById('draft-ribbon-text').textContent = notice[state.lang] || notice.en;
  ribbon.hidden = false;
}

function renderHero() {
  const p = state.profile;
  const m = p.measurements;
  const vis = getVisibility();

  document.getElementById('hero-tagline').textContent = p.tagline[state.lang];
  const heightEl = document.getElementById('hero-height');
  heightEl.textContent = `${m.heightCm} cm · ${cmToFeetInches(m.heightCm)}`;
  heightEl.closest('.hero-spec-item').hidden = !(vis.showMeasurements && vis.measurements.height);

  const shoesEl = document.getElementById('hero-shoes');
  shoesEl.textContent = `${m.shoesJp} JP · ${m.shoesEu} EU`;
  shoesEl.closest('.hero-spec-item').hidden = !(vis.showMeasurements && vis.measurements.shoes);

  document.getElementById('hero-base').textContent = p.location.base[state.lang];
  document.getElementById('hero-status').textContent = p.status.representation[state.lang];

  const primaryFrame = document.getElementById('hero-primary-frame');
  const secondaryFrame = document.getElementById('hero-secondary-frame');
  const primaryPhoto = getPhotoById(state.gallery.heroPhotoId);
  const secondaryPhoto = getPhotoById(state.gallery.heroSecondaryPhotoId);

  if (primaryPhoto) {
    primaryFrame.innerHTML = '';
    primaryFrame.appendChild(createPictureElement(primaryPhoto, { eager: true, sizes: '(max-width: 1080px) 92vw, 46vw' }));
  }
  if (secondaryPhoto) {
    secondaryFrame.innerHTML = '';
    secondaryFrame.appendChild(createPictureElement(secondaryPhoto, { eager: true, sizes: '(max-width: 1080px) 50vw, 38vw' }));
  }
}

function getFormattedMeasurements() {
  const m = state.profile.measurements;
  const vis = getVisibility().measurements;
  const t = DICTIONARY[state.lang].stats;
  const isJpEu = state.unit === 'jpeu';

  const allRows = [
    {
      key: 'height',
      label: t.height,
      value: isJpEu ? `${m.heightCm} cm` : cmToFeetInches(m.heightCm),
      sub: isJpEu ? cmToFeetInches(m.heightCm) : `${m.heightCm} cm`
    },
    {
      key: 'chest',
      label: t.chest,
      value: isJpEu ? `${m.chestCm} cm` : cmToInches(m.chestCm),
      sub: isJpEu ? cmToInches(m.chestCm) : `${m.chestCm} cm`
    },
    {
      key: 'waist',
      label: t.waist,
      value: isJpEu ? `${m.waistCm} cm` : cmToInches(m.waistCm),
      sub: isJpEu ? cmToInches(m.waistCm) : `${m.waistCm} cm`
    },
    {
      key: 'hips',
      label: t.hips,
      value: isJpEu ? `${m.hipsCm} cm` : cmToInches(m.hipsCm),
      sub: isJpEu ? cmToInches(m.hipsCm) : `${m.hipsCm} cm`
    },
    {
      key: 'inseam',
      label: t.inseam,
      value: isJpEu ? `${m.inseamCm} cm` : cmToInches(m.inseamCm),
      sub: isJpEu ? cmToInches(m.inseamCm) : `${m.inseamCm} cm`
    },
    {
      key: 'suit',
      label: t.suit,
      value: isJpEu ? `JP ${m.suitJp}` : `US ${m.suitUs}`,
      sub: isJpEu ? `EU ${m.suitEu}` : `JP ${m.suitJp} · EU ${m.suitEu}`
    },
    {
      key: 'top',
      label: t.top,
      value: isJpEu ? `JP ${m.topJp} / EU ${m.topEu}` : `US ${m.topUs}`,
      sub: isJpEu ? `US ${m.topUs}` : `JP ${m.topJp} / EU ${m.topEu}`
    },
    {
      key: 'pants',
      label: t.pants,
      value: isJpEu ? `JP ${m.pantsJp}` : `US ${m.pantsUs}`,
      sub: isJpEu ? `EU ${m.pantsEu}` : `JP ${m.pantsJp} · EU ${m.pantsEu}`
    },
    {
      key: 'shoes',
      label: t.shoes,
      value: isJpEu ? `${m.shoesJp} (JP)` : m.shoesUs,
      sub: isJpEu ? `EU ${m.shoesEu}` : `${m.shoesJp} JP · EU ${m.shoesEu}`
    },
    {
      key: 'hairEyes',
      label: `${t.hair} / ${t.eyes}`,
      value: `${m.hair[state.lang]}`,
      sub: `${t.eyes}: ${m.eyes[state.lang]}`
    }
  ];

  return allRows.filter((row) => vis[row.key]);
}

function renderMeasurements() {
  const grid = document.getElementById('specs-grid');
  grid.innerHTML = '';

  const rows = getFormattedMeasurements();
  rows.forEach((row) => {
    const cell = document.createElement('div');
    cell.className = 'spec-cell';

    const dt = document.createElement('dt');
    dt.textContent = row.label;

    const dd = document.createElement('dd');
    dd.className = 'mono-num';
    dd.textContent = row.value;

    if (row.sub) {
      const sub = document.createElement('span');
      sub.className = 'spec-sub';
      sub.textContent = row.sub;
      dd.appendChild(sub);
    }

    cell.appendChild(dt);
    cell.appendChild(dd);
    grid.appendChild(cell);
  });

  document.querySelectorAll('.unit-btn').forEach((btn) => {
    const active = btn.dataset.unit === state.unit;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function renderBook() {
  const grid = document.getElementById('book-grid');
  const dict = DICTIONARY[state.lang].book;
  const items = state.filter === 'all'
    ? state.gallery.book
    : state.gallery.book.filter((item) => item.category === state.filter);

  document.getElementById('book-counter').textContent = dict.photoCount(items.length);
  grid.innerHTML = '';

  items.forEach((photo, idx) => {
    const card = document.createElement('article');
    card.className = 'photo-card';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'photo-trigger';
    trigger.setAttribute('aria-label', `${dict.openLightbox}: ${photo.title[state.lang]}`);
    trigger.addEventListener('click', () => openLightbox(items, idx));

    const picture = createPictureElement(photo);
    const overlay = document.createElement('span');
    overlay.className = 'photo-trigger-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    const pill = document.createElement('span');
    pill.className = 'photo-zoom-pill';
    pill.textContent = '+';
    overlay.appendChild(pill);

    trigger.appendChild(picture);
    trigger.appendChild(overlay);

    const meta = document.createElement('div');
    meta.className = 'photo-meta';

    const title = document.createElement('h3');
    title.className = 'photo-title';
    title.textContent = photo.title[state.lang];

    const caption = document.createElement('p');
    caption.className = 'photo-caption';
    caption.textContent = photo.caption[state.lang];

    meta.appendChild(title);
    meta.appendChild(caption);

    card.appendChild(trigger);
    card.appendChild(meta);
    grid.appendChild(card);
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    const active = btn.dataset.filter === state.filter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function renderDigitals() {
  const grid = document.getElementById('digitals-grid');
  const items = state.gallery.digitals;
  const dict = DICTIONARY[state.lang];

  document.getElementById('digitals-date').textContent = state.profile.digitalsUpdated[state.lang];
  grid.innerHTML = '';

  items.forEach((photo, idx) => {
    const card = document.createElement('figure');
    card.className = 'digital-card';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'photo-trigger';
    trigger.setAttribute('aria-label', `${dict.book.openLightbox}: ${photo.angle[state.lang]}`);
    trigger.addEventListener('click', () => openLightbox(items, idx));

    trigger.appendChild(createPictureElement(photo));

    const caption = document.createElement('figcaption');
    caption.className = 'digital-angle';
    caption.textContent = photo.angle[state.lang];

    card.appendChild(trigger);
    card.appendChild(caption);
    grid.appendChild(card);
  });
}

function renderCompCard() {
  const p = state.profile;
  const m = p.measurements;
  const vis = getVisibility();
  const t = DICTIONARY[state.lang].stats;

  // Front
  const frontEl = document.getElementById('compcard-front-photo');
  const frontPhoto = getPhotoById(state.gallery.compCard.frontId);
  if (frontPhoto) {
    frontEl.innerHTML = '';
    frontEl.appendChild(createPictureElement(frontPhoto, { eager: true, sizes: '(max-width: 1080px) 90vw, 46vw' }));
  }

  document.getElementById('compcard-sub').textContent =
    vis.showMeasurements && vis.measurements.height
      ? `${m.heightCm} cm · ${cmToFeetInches(m.heightCm)}`
      : p.location.base[state.lang];

  // Back 4-photo grid
  const backGrid = document.getElementById('compcard-back-grid');
  backGrid.innerHTML = '';
  state.gallery.compCard.backIds.forEach((id) => {
    const photo = getPhotoById(id);
    if (!photo) return;
    const fig = document.createElement('figure');
    fig.appendChild(createPictureElement(photo, { eager: true, sizes: '(max-width: 1080px) 46vw, 35vw' }));
    backGrid.appendChild(fig);
  });

  // Compact Comp Card Measurements Table (respects visibility flags)
  const statsContainer = document.getElementById('compcard-stats');
  statsContainer.innerHTML = '';
  const compactStats = vis.showMeasurements
    ? [
        { key: 'height', label: t.height, value: `${m.heightCm} cm / ${cmToFeetInches(m.heightCm)}` },
        { key: 'chest', label: t.chest, value: `${m.chestCm} cm / ${cmToInches(m.chestCm)}` },
        { key: 'waist', label: t.waist, value: `${m.waistCm} cm / ${cmToInches(m.waistCm)}` },
        { key: 'hips', label: t.hips, value: `${m.hipsCm} cm / ${cmToInches(m.hipsCm)}` },
        { key: 'suit', label: t.suit, value: `JP ${m.suitJp} · EU ${m.suitEu}` },
        { key: 'shoes', label: t.shoes, value: `${m.shoesJp} JP · EU ${m.shoesEu}` },
        { key: 'hairEyes', label: t.hair, value: m.hair[state.lang] },
        { key: 'hairEyes', label: t.eyes, value: m.eyes[state.lang] },
        { key: 'inseam', label: t.inseam, value: `${m.inseamCm} cm / ${cmToInches(m.inseamCm)}` }
      ].filter((item) => vis.measurements[item.key])
    : [];

  statsContainer.hidden = compactStats.length === 0;
  compactStats.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'compcard-stat-row';

    const lbl = document.createElement('span');
    lbl.className = 'compcard-stat-label';
    lbl.textContent = item.label;

    const val = document.createElement('span');
    val.className = 'compcard-stat-val';
    val.textContent = item.value;

    row.appendChild(lbl);
    row.appendChild(val);
    statsContainer.appendChild(row);
  });

  const email = getEmailAddress();
  document.getElementById('compcard-contact-line').textContent =
    `${email} · ${p.contact.instagramHandle} · ${p.contact.websiteDisplay}`;
}

function renderAboutAndContact() {
  const p = state.profile;
  document.getElementById('about-bio').textContent = p.bio[state.lang];
  document.getElementById('about-representation').textContent = p.status.representation[state.lang];
  document.getElementById('about-mobility').textContent = p.location.mobility[state.lang];

  const langList = document.getElementById('about-languages');
  langList.innerHTML = '';
  p.languages[state.lang].forEach((entry) => {
    const li = document.createElement('li');
    li.textContent = entry;
    langList.appendChild(li);
  });

  const specList = document.getElementById('about-specialties');
  specList.innerHTML = '';
  p.specialties[state.lang].forEach((entry) => {
    const li = document.createElement('li');
    li.textContent = entry;
    specList.appendChild(li);
  });

  // Assemble email strictly via JS to reduce static HTML scraper exposure
  const email = getEmailAddress();
  document.getElementById('obfuscated-email').textContent = email;
  const mailLink = document.getElementById('mailto-direct-link');
  mailLink.href = `mailto:${email}?subject=${encodeURIComponent(`Booking / Agency Inquiry — ${p.name.display}`)}`;

  const igLink = document.getElementById('instagram-link');
  igLink.textContent = p.contact.instagramHandle;
  igLink.href = isSafeHttpsUrl(p.contact.instagramUrl) ? p.contact.instagramUrl : 'https://instagram.com/';

  document.getElementById('footer-year').textContent = String(new Date().getFullYear());
}

function renderAll() {
  applyStaticTranslations();
  renderStageName();
  applySectionVisibility();
  renderDraftNotice();
  renderHero();
  renderMeasurements();
  renderBook();
  renderDigitals();
  renderCompCard();
  renderAboutAndContact();
  refreshScrollReveals();
}

/* ==========================================================================
   Lightbox Modal Logic (Keyboard, Focus Management, Touch Swipe)
   ========================================================================== */

function updateLightboxSlide() {
  const item = state.lightboxItems[state.lightboxIndex];
  if (!item) return;

  const img = document.getElementById('lightbox-img');
  img.src = `assets/photos/${item.id}-1600.webp`;
  img.onerror = () => {
    img.onerror = null;
    img.src = `assets/photos/${item.id}-1200.jpg`;
  };
  img.alt = item.alt[state.lang] || item.alt.en;

  const captionText = item.title
    ? `${item.title[state.lang]} — ${item.caption[state.lang]}`
    : item.angle[state.lang];
  document.getElementById('lightbox-caption').textContent = captionText;

  const cur = String(state.lightboxIndex + 1).padStart(2, '0');
  const tot = String(state.lightboxItems.length).padStart(2, '0');
  document.getElementById('lightbox-counter').textContent = `${cur} / ${tot}`;
}

function openLightbox(items, startIndex) {
  state.lastFocusedEl = document.activeElement;
  state.lightboxItems = items;
  state.lightboxIndex = startIndex;

  const modal = document.getElementById('lightbox');
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  updateLightboxSlide();
  document.getElementById('lightbox-close').focus();
}

function closeLightbox() {
  const modal = document.getElementById('lightbox');
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
    state.lastFocusedEl.focus();
  }
}

function stepLightbox(delta) {
  const len = state.lightboxItems.length;
  if (!len) return;
  state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
  updateLightboxSlide();
}

/* ==========================================================================
   Toast & Clipboard Utility
   ========================================================================== */

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    // Fallback for restricted clipboard contexts
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(successMsg);
  }
}

/* ==========================================================================
   Booking Form Handler (Honeypot + Static Endpoint or Safe Mailto Composer)
   ========================================================================== */

function setupBookingForm() {
  const form = document.getElementById('booking-form');
  const resultBox = document.getElementById('form-result');
  const resultTitle = document.getElementById('form-result-title');
  const resultBody = document.getElementById('form-result-body');
  const resultSummary = document.getElementById('form-result-summary');
  const copySummaryBtn = document.getElementById('copy-summary-btn');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Anti-spam honeypot check
    const honey = document.getElementById('company-website').value.trim();
    if (honey) {
      form.reset();
      return;
    }

    if (!form.reportValidity()) return;

    const formDict = DICTIONARY[state.lang].contact.form;
    const typeSelect = document.getElementById('inquiry-type');
    const typeLabel = typeSelect.options[typeSelect.selectedIndex]?.textContent || typeSelect.value;
    const name = document.getElementById('sender-name').value.trim();
    const senderEmail = document.getElementById('sender-email').value.trim();
    const dates = document.getElementById('shoot-dates').value.trim();
    const message = document.getElementById('project-message').value.trim();

    const summaryLines = [
      `Type: ${typeLabel}`,
      `From: ${name} <${senderEmail}>`,
      dates ? `Dates / Location: ${dates}` : null,
      '',
      message
    ].filter((line) => line !== null);

    const summaryText = summaryLines.join('\n');
    const endpoint = state.profile.contact.formEndpoint?.trim();
    const isAllowedEndpoint =
      isSafeHttpsUrl(endpoint) &&
      ['formspree.io', 'api.web3forms.com'].includes(new URL(endpoint).hostname);

    if (isAllowedEndpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ inquiryType: typeLabel, name, email: senderEmail, dates, message })
        });
        if (!res.ok) throw new Error('Submission failed');
        resultTitle.textContent = formDict.fallbackTitle;
        resultBody.textContent = '✓';
        resultSummary.textContent = summaryText;
        resultBox.hidden = false;
        form.reset();
        return;
      } catch {
        // Fall back gracefully to mailto + copy summary
      }
    }

    const toEmail = getEmailAddress();
    const subject = `[Portfolio Booking] ${typeLabel} — ${name}`;
    resultTitle.textContent = formDict.fallbackTitle;
    resultBody.textContent = formDict.fallbackBody;
    resultSummary.textContent = `To: ${toEmail}\nSubject: ${subject}\n\n${summaryText}`;
    resultBox.hidden = false;

    const mailtoUrl = `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;
    window.location.href = mailtoUrl;
  });

  copySummaryBtn.addEventListener('click', () => {
    const msg = DICTIONARY[state.lang].contact.form.summaryCopied;
    copyText(resultSummary.textContent, msg);
  });
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */

function bindEvents() {
  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (!DICTIONARY[nextLang] || nextLang === state.lang) return;
      state.lang = nextLang;
      try {
        localStorage.setItem('portfolioLang', nextLang);
      } catch {
        // ignore storage errors
      }
      renderAll();
    });
  });

  // Measurement unit switcher
  document.querySelectorAll('.unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextUnit = btn.dataset.unit;
      if (nextUnit === state.unit) return;
      state.unit = nextUnit;
      renderMeasurements();
      refreshScrollReveals();
    });
  });

  // Book category filters
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      renderBook();
      refreshScrollReveals();
    });
  });

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    drawer.hidden = expanded;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    });
  });

  // Dismiss draft ribbon
  document.getElementById('draft-ribbon-dismiss').addEventListener('click', () => {
    document.getElementById('draft-ribbon').hidden = true;
    try {
      sessionStorage.setItem('draftRibbonDismissed', '1');
    } catch {
      // ignore
    }
  });

  // Print / Download Comp Card PDF
  document.getElementById('print-compcard-btn').addEventListener('click', () => {
    window.print();
  });

  // Copy direct email
  document.getElementById('copy-email-btn').addEventListener('click', () => {
    copyText(getEmailAddress(), DICTIONARY[state.lang].contact.emailCopied);
  });

  // Lightbox controls
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-backdrop').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightbox-next').addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('lightbox');
    if (modal.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  const lightbox = document.getElementById('lightbox');
  lightbox.addEventListener('touchstart', (e) => {
    state.touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - state.touchStartX;
    if (Math.abs(diff) > 48) {
      stepLightbox(diff > 0 ? -1 : 1);
    }
  }, { passive: true });

  // Back-to-top controls (floating arrow + footer editorial button)
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };
  document.getElementById('back-to-top-fab')?.addEventListener('click', scrollToTop);
  document.getElementById('footer-back-top')?.addEventListener('click', scrollToTop);

  setupBookingForm();
}

/* ==========================================================================
   Scroll Choreography, Parallax Depth & Back-to-Top Progress Ring
   ========================================================================== */

let revealObserver = null;

function initRevealObserver() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    return null;
  }

  return new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
}

function refreshScrollReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  if (!revealObserver) {
    revealObserver = initRevealObserver();
  }

  const register = (elements, className, staggerStepMs = 60, maxCycle = 6) => {
    elements.forEach((el, idx) => {
      if (el.classList.contains('is-revealed')) return;
      el.classList.add(className);
      const delay = (idx % maxCycle) * staggerStepMs;
      el.style.setProperty('--reveal-delay', `${delay}ms`);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-revealed');
      } else if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add('is-revealed');
      }
    });
  };

  register(document.querySelectorAll('.section-header, .about-lead, .about-block, .contact-intro, .contact-form, .compcard-sheet'), 'reveal', 70, 4);
  register(document.querySelectorAll('.spec-cell'), 'reveal', 45, 5);
  register(document.querySelectorAll('.photo-card, .digital-card'), 'reveal-photo', 85, 3);
}

function setupScrollEffects() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const fab = document.getElementById('back-to-top-fab');
  const ring = document.getElementById('back-to-top-ring-progress');
  const heroSection = document.getElementById('top');
  const ringCircumference = 2 * Math.PI * 21; // r=21 -> 131.95

  document.documentElement.classList.add('motion-ready');
  requestAnimationFrame(() => {
    document.documentElement.classList.add('hero-entered');
    if (!prefersReduced) {
      setTimeout(() => {
        document.documentElement.classList.add('hero-settled');
      }, 1150);
    }
  });

  let ticking = false;
  const updateOnScroll = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 18);
    }
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (ring) {
      ring.style.strokeDashoffset = String((ringCircumference * (1 - ratio)).toFixed(2));
    }
    if (fab) {
      const footer = document.querySelector('.site-footer');
      const footerVisible = footer ? footer.getBoundingClientRect().top < window.innerHeight - 24 : false;
      const showFab = (scrollY > 360 || ratio > 0.35) && !footerVisible;
      fab.classList.toggle('is-visible', showFab);
    }

    // Subtle Apple-style counter-depth parallax on Hero frames while Hero is in view
    if (!prefersReduced && heroSection && window.innerWidth > 900) {
      const heroHeight = heroSection.offsetHeight || 720;
      if (scrollY <= heroHeight * 1.2) {
        const clamped = Math.min(1, scrollY / heroHeight);
        heroSection.style.setProperty('--parallax-main', `${(clamped * 26).toFixed(1)}px`);
        heroSection.style.setProperty('--parallax-accent', `${(clamped * -32).toFixed(1)}px`);
      }
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateOnScroll();
}

async function init() {
  try {
    const [profileRes, galleryRes] = await Promise.all([
      fetch('data/profile.json'),
      fetch('data/gallery.json')
    ]);
    if (!profileRes.ok || !galleryRes.ok) {
      throw new Error('Failed to load portfolio data');
    }
    state.profile = await profileRes.json();
    state.gallery = await galleryRes.json();

    // Respect user's saved language choice, otherwise default to English ('en')
    let initialLang = state.profile.defaultLanguage || 'en';
    try {
      const saved = localStorage.getItem('portfolioLang');
      if (saved && DICTIONARY[saved]) {
        initialLang = saved;
      }
    } catch {
      // ignore
    }
    state.lang = initialLang;

    bindEvents();
    renderAll();
    setupScrollEffects();
    refreshScrollReveals();
  } catch (err) {
    console.error('Portfolio initialization error:', err);
  }
}

init();
