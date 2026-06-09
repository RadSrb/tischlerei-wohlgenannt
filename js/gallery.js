'use strict';

/* ═══════════════════════════════════════════════════
   Gallery Data — echte Fotos der Tischlerei Wohlgenannt
     thumb: optimierte Vorschau für das Grid (schnelles Laden)
     src:   Vollbild für die Lightbox
   ═══════════════════════════════════════════════════ */
const GALLERY_ITEMS = [

  // ── Treppen ──────────────────────────────────────
  {
    id: 1,
    category: 'treppen',
    categoryLabel: 'Treppe',
    title: 'Gewendelte Treppe',
    subtitle: 'Massivholz, offene Bauweise',
    thumb: 'images/treppen/DSCN1730-thumb.jpg',
    src:   'images/treppen/DSCN1730.jpg',
    size:  'wide',
  },
  {
    id: 2,
    category: 'treppen',
    categoryLabel: 'Treppe',
    title: 'Halbgewendelte Treppe',
    subtitle: 'Naturholz, seitliche Ansicht',
    thumb: 'images/treppen/DSCN1721-thumb.jpg',
    src:   'images/treppen/DSCN1721.jpg',
    size:  'tall',
  },
  {
    id: 3,
    category: 'treppen',
    categoryLabel: 'Treppe',
    title: 'Treppe Detailansicht',
    subtitle: 'Helles Holz, klassische Linien',
    thumb: 'images/treppen/DSCN1729-thumb.jpg',
    src:   'images/treppen/DSCN1729.jpg',
    size:  'normal',
  },
  {
    id: 4,
    category: 'treppen',
    categoryLabel: 'Treppe',
    title: 'Buche gedämpft',
    subtitle: 'Halb gewendelt',
    thumb: 'images/treppen/Treppe-Modern03.jpg',
    src:   'images/treppen/Treppe-Modern03.jpg',
    size:  'normal',
  },

  // ── Geländer ─────────────────────────────────────
  {
    id: 5,
    category: 'gelaender',
    categoryLabel: 'Geländer',
    title: 'Treppengeländer',
    subtitle: 'Holz & Metall, individuelle Fertigung',
    thumb: 'images/gelaender/F1000032.jpg',
    src:   'images/gelaender/F1000032.jpg',
    size:  'wide',
  },
  {
    id: 6,
    category: 'gelaender',
    categoryLabel: 'Geländer',
    title: 'Innengeländer',
    subtitle: 'Verschiedene Materialien kombiniert',
    thumb: 'images/gelaender/F1000019.jpg',
    src:   'images/gelaender/F1000019.jpg',
    size:  'tall',
  },
  {
    id: 7,
    category: 'gelaender',
    categoryLabel: 'Geländer',
    title: 'Geländer Detailansicht',
    subtitle: 'Präzise Handarbeit',
    thumb: 'images/gelaender/F1000011.jpg',
    src:   'images/gelaender/F1000011.jpg',
    size:  'normal',
  },
  {
    id: 8,
    category: 'gelaender',
    categoryLabel: 'Geländer',
    title: 'Holzgeländer',
    subtitle: 'Feine Verarbeitung, Dornbirn',
    thumb: 'images/gelaender/F1000014.jpg',
    src:   'images/gelaender/F1000014.jpg',
    size:  'normal',
  },

  // ── Möbel ────────────────────────────────────────
  {
    id: 9,
    category: 'moebel',
    categoryLabel: 'Möbel',
    title: 'Eckbank',
    subtitle: 'Massivholz nach Maß',
    thumb: 'images/moebel/DSCN0925-thumb.jpg',
    src:   'images/moebel/DSCN0925.jpg',
    size:  'wide',
  },
  {
    id: 10,
    category: 'moebel',
    categoryLabel: 'Möbel',
    title: 'Eckbank Seitenansicht',
    subtitle: 'Hohe Verarbeitungsqualität',
    thumb: 'images/moebel/DSCN0929-thumb.jpg',
    src:   'images/moebel/DSCN0929.jpg',
    size:  'tall',
  },
  {
    id: 11,
    category: 'moebel',
    categoryLabel: 'Möbel',
    title: 'Eckbank Innenansicht',
    subtitle: 'Komfort und Funktionalität',
    thumb: 'images/moebel/DSCN0934-thumb.jpg',
    src:   'images/moebel/DSCN0934.jpg',
    size:  'normal',
  },
  {
    id: 12,
    category: 'moebel',
    categoryLabel: 'Möbel',
    title: 'Sitzmöbel nach Maß',
    subtitle: 'Für Ihr Zuhause gefertigt',
    thumb: 'images/moebel/DSCN0931-thumb.jpg',
    src:   'images/moebel/DSCN0931.jpg',
    size:  'normal',
  },

];

/* ═══════════════════════════════════════════════════
   State
   ═══════════════════════════════════════════════════ */
let currentFilter   = 'alle';
let lightboxIndex   = 0;         // index within filteredItems
let filteredItems   = [];
let touchStartX     = 0;
let touchStartY     = 0;
let isAnimating     = false;

/* ═══════════════════════════════════════════════════
   Render Grid
   ═══════════════════════════════════════════════════ */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  grid.innerHTML = '';

  GALLERY_ITEMS.forEach((item, index) => {
    const el = document.createElement('article');
    el.className = `gallery-item ${item.size} reveal`;
    el.setAttribute('role', 'listitem');
    el.dataset.category = item.category;
    el.dataset.id = item.id;

    el.innerHTML = `
      <div class="gallery-img-wrap">
        <img
          src="${item.thumb}"
          alt="${item.title} — ${item.subtitle}"
          loading="lazy"
          decoding="async"
        />
        <div class="gallery-overlay" aria-hidden="true">
          <div class="gallery-overlay-top">
            <span class="gallery-cat-badge">${item.categoryLabel}</span>
          </div>
          <div class="gallery-overlay-bottom">
            <h3 class="gallery-item-title">${item.title}</h3>
            <p class="gallery-item-sub">${item.subtitle}</p>
          </div>
          <button
            class="gallery-zoom-btn"
            aria-label="${item.title} im Vollbild anzeigen"
            tabindex="-1"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              <line x1="11" y1="8" x2="11" y2="14"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    el.addEventListener('click', () => openLightbox(item.id));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item.id);
      }
    });
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `${item.title} vergrößern`);

    grid.appendChild(el);
  });

  updateFilteredItems();
  updateCounts();

  // Kick off scroll reveal for freshly-added items
  if (window._galleryRevealObserver) {
    grid.querySelectorAll('.reveal').forEach(el => {
      window._galleryRevealObserver.observe(el);
    });
  }
}

/* ═══════════════════════════════════════════════════
   Filter
   ═══════════════════════════════════════════════════ */
function updateFilteredItems() {
  filteredItems = GALLERY_ITEMS.filter(item =>
    currentFilter === 'alle' || item.category === currentFilter
  );
}

function applyFilter(category) {
  if (category === currentFilter) return;
  currentFilter = category;
  updateFilteredItems();

  const grid = document.getElementById('galleryGrid');
  const empty = document.getElementById('galleryEmpty');

  // Fade out
  grid.classList.add('filtering');

  setTimeout(() => {
    grid.querySelectorAll('.gallery-item').forEach(el => {
      const matches = category === 'alle' || el.dataset.category === category;
      el.style.display = matches ? '' : 'none';
    });

    const visibleCount = filteredItems.length;
    if (empty) empty.hidden = visibleCount > 0;

    // Force reflow then fade back in
    grid.offsetHeight;
    grid.classList.remove('filtering');
  }, 230);
}

function updateCounts() {
  const counts = { alle: GALLERY_ITEMS.length };
  GALLERY_ITEMS.forEach(item => {
    counts[item.category] = (counts[item.category] || 0) + 1;
  });
  Object.entries(counts).forEach(([key, val]) => {
    const el = document.getElementById(`count-${key}`);
    if (el) el.textContent = val;
  });
}

/* ═══════════════════════════════════════════════════
   Lightbox
   ═══════════════════════════════════════════════════ */
function openLightbox(itemId) {
  const idx = filteredItems.findIndex(i => i.id === itemId);
  if (idx === -1) {
    // Item not in current filter — temporarily use all items
    filteredItems = GALLERY_ITEMS;
    lightboxIndex = GALLERY_ITEMS.findIndex(i => i.id === itemId);
  } else {
    lightboxIndex = idx;
  }

  showLightboxImage(lightboxIndex, false);

  const lb = document.getElementById('lightbox');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Focus the close button
  setTimeout(() => document.getElementById('lbClose')?.focus(), 60);
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  // Re-sync filteredItems to current filter after closing
  updateFilteredItems();
}

function showLightboxImage(index, animate = true) {
  if (isAnimating) return;
  const item = filteredItems[index];
  if (!item) return;

  const img       = document.getElementById('lbImg');
  const loader    = document.getElementById('lbLoader');
  const cat       = document.getElementById('lbCat');
  const title     = document.getElementById('lbTitle');
  const sub       = document.getElementById('lbSub');
  const counter   = document.getElementById('lbCounter');

  if (animate) {
    isAnimating = true;
    img.classList.add('fading');
    setTimeout(() => doSwap(), 200);
  } else {
    doSwap();
  }

  function doSwap() {
    // Update caption immediately
    cat.textContent     = item.categoryLabel;
    title.textContent   = item.title;
    sub.textContent     = item.subtitle;
    counter.textContent = `${index + 1} / ${filteredItems.length}`;

    // Load image
    if (loader) loader.removeAttribute('hidden');
    img.style.opacity = '0';

    const tmp = new Image();
    tmp.onload = () => {
      img.src = item.src;
      img.alt = `${item.title} — ${item.subtitle}`;
      img.style.opacity = '1';
      img.classList.remove('fading');
      if (loader) loader.setAttribute('hidden', '');
      isAnimating = false;
    };
    tmp.onerror = () => {
      img.src = item.thumb;
      img.style.opacity = '1';
      img.classList.remove('fading');
      if (loader) loader.setAttribute('hidden', '');
      isAnimating = false;
    };
    tmp.src = item.src;
  }

  lightboxIndex = index;
}

function navigateLightbox(dir) {
  const next = (lightboxIndex + dir + filteredItems.length) % filteredItems.length;
  showLightboxImage(next, true);
}

/* ═══════════════════════════════════════════════════
   Card-Link → Filter shortcut
   (clicking "Treppen ansehen →" sets the gallery filter)
   ═══════════════════════════════════════════════════ */
function wireCardLinks() {
  document.querySelectorAll('.card-link[data-filter]').forEach(link => {
    link.addEventListener('click', (e) => {
      const filter = link.dataset.filter;
      // Activate the matching filter button
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
      });
      applyFilter(filter);
    });
  });
}

/* ═══════════════════════════════════════════════════
   Event Wiring
   ═══════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();
  wireCardLinks();

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });

  // Lightbox controls
  document.getElementById('lbBackdrop')?.addEventListener('click', closeLightbox);
  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lbNext')?.addEventListener('click', () => navigateLightbox(1));

  // Keyboard
  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (lb?.getAttribute('aria-hidden') !== 'false') return;

    switch (e.key) {
      case 'Escape':     closeLightbox();         break;
      case 'ArrowLeft':  navigateLightbox(-1);    break;
      case 'ArrowRight': navigateLightbox(1);     break;
    }
  });

  // Touch swipe
  const lb = document.getElementById('lightbox');
  lb?.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  lb?.addEventListener('touchend', (e) => {
    if (lb.getAttribute('aria-hidden') !== 'false') return;
    const dx = touchStartX - e.changedTouches[0].clientX;
    const dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 48) {
      navigateLightbox(dx > 0 ? 1 : -1);
    }
  }, { passive: true });
});
