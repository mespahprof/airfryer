/* ==========================================================================
   تطبيق الويب التقدمي (PWA) لقلاية سوناي الهوائية: MAR-711
   Vanilla JS بدون أي اعتماديات خارجية — مسارات نسبية ./ فقط
   ========================================================================== */

(() => {
  'use strict';

  /* إعدادات حقوق الملكية */
  const APP_COPYRIGHT = {
    ownerName: 'محمد مصباح',
    ownerUrl: 'https://mespah.com',
    ownerDomain: 'mespah.com',
    year: 2026
  };

  const DATA_URL = './data/airfryer-data.json';
  const GEMINI_URL = 'https://gemini.google.com/app';
  const STORAGE_KEYS = {
    timer: 'sonai_mar711_timer_v1',
    cleaning: 'sonai_mar711_cleaning_v1',
    theme: 'sonai_mar711_theme_v1'
  };

  const RING_CIRCUMFERENCE = 2 * Math.PI * 104; // ≈ 653.45

  const PRESET_ICONS = {
    snowflake: '❄️',
    fries: '🍟',
    croissant: '🥐',
    nut: '🥜',
    drumstick: '🍗',
    steak: '🥩',
    fish: '🐟',
    chicken: '🔥'
  };

  const NAV_ITEMS = [
    {
      id: 'home',
      label: 'الرئيسية',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>'
    },
    {
      id: 'cooking',
      label: 'دليل الطهي',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a4 4 0 0 0-4 4v2h8V6a4 4 0 0 0-4-4z"/><rect x="4" y="8" width="16" height="13" rx="3"/><line x1="9" y1="13" x2="15" y2="13"/></svg>'
    },
    {
      id: 'timer',
      label: 'المؤقت',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/></svg>'
    },
    {
      id: 'parts',
      label: 'الأجزاء',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
    },
    {
      id: 'cleaning',
      label: 'التنظيف',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'
    },
    {
      id: 'troubleshooting',
      label: 'الأعطال',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
    },
    {
      id: 'support',
      label: 'السلامة والدعم',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    },
    {
      id: 'gemini',
      label: 'Gemini',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>'
    }
  ];

  const DEFAULT_TITLE = 'سوناي MAR-711 — دليل الطهي ومساعد المطبخ التفاعلي';

  /* حالة التطبيق */
  const state = {
    data: null,
    activeView: 'home',
    cookingCategory: 'الكل',
    cookingQuery: '',
    portionLevels: {}, // index -> 'small' | 'medium' | 'full'
    selectedIssueIdx: 0,
    cleaningChecked: loadJSON(STORAGE_KEYS.cleaning, {}),
    geminiTopic: 'general',
    deferredInstallPrompt: null,
    timerInterval: null,
    wakeLock: null,
    audioCtx: null,
    timer: {
      status: 'idle', // idle | running | paused | done
      label: 'ضبط يدوي',
      presetKey: '',
      tempC: 180,
      totalSec: 15 * 60,
      remainingSec: 15 * 60,
      endTimestamp: null,
      shake: false,
      soundOn: true,
      halfwayAlerted: false,
      doneAlerted: false,
      note: ''
    }
  };

  /* أدوات مساعدة عامة */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeArabic(text) {
    return String(text ?? '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .trim();
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // تجاهل أخطاء مساحة التخزين أو وضع التصفح الخاص
    }
  }

  function formatMMSS(totalSeconds) {
    const safe = Math.max(0, Math.ceil(totalSeconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function clamp(num, min, max) {
    return Math.min(max, Math.max(min, num));
  }

  function sanitizePhone(raw) {
    return String(raw ?? '').replace(/[^\d+]/g, '');
  }

  function toWhatsAppUrl(rawPhone) {
    let digits = String(rawPhone ?? '').replace(/\D/g, '');
    if (digits.startsWith('0')) {
      digits = '20' + digits.slice(1);
    }
    return `https://wa.me/${digits}`;
  }

  function applyFooterCopyright() {
    const container = document.getElementById('footer-copyright');
    if (!container) return;
    container.innerHTML = `© ${escapeHtml(APP_COPYRIGHT.year)} جميع الحقوق محفوظة للمطور ${escapeHtml(APP_COPYRIGHT.ownerName)} | <a href="${escapeHtml(APP_COPYRIGHT.ownerUrl)}" target="_blank" rel="noopener noreferrer" class="footer-link">${escapeHtml(APP_COPYRIGHT.ownerDomain)}</a>`;
  }

  /* Toast إشعارات */
  function showToast(message, options = {}) {
    const wrap = document.getElementById('toast-container');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    const textSpan = document.createElement('span');
    textSpan.textContent = message;
    el.appendChild(textSpan);

    if (options.linkHref && options.linkText) {
      const link = document.createElement('a');
      link.className = 'toast-link';
      link.href = options.linkHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = options.linkText;
      el.appendChild(link);
    }

    wrap.appendChild(el);
    const duration = options.duration || (options.linkHref ? 5500 : 3200);
    setTimeout(() => {
      el.remove();
    }, duration);
  }

  /* نسخ إلى الحافظة مع بديل للمتصفحات القديمة */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // نكمل بالبديل
      }
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }

  /* بناء القوائم الجانبية والسفلية */
  function renderNavigation() {
    const sideNav = document.getElementById('sidebar-nav');
    const bottomNav = document.getElementById('bottom-nav');

    const sideHtml = NAV_ITEMS.map(item => `
      <button type="button" class="sidebar-nav-btn" data-nav="${item.id}" aria-label="${escapeHtml(item.label)}">
        ${item.icon}
        <span>${escapeHtml(item.label)}</span>
      </button>
    `).join('');

    const bottomHtml = NAV_ITEMS.map(item => `
      <button type="button" class="bottom-nav-btn" data-nav="${item.id}" aria-label="${escapeHtml(item.label)}">
        ${item.icon}
        <span>${escapeHtml(item.label)}</span>
      </button>
    `).join('');

    sideNav.innerHTML = sideHtml;
    bottomNav.innerHTML = bottomHtml;

    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigateTo(btn.getAttribute('data-nav'));
      });
    });
  }

  function navigateTo(viewId, updateHash = true) {
    const valid = NAV_ITEMS.some(item => item.id === viewId);
    const target = valid ? viewId : 'home';
    state.activeView = target;

    document.querySelectorAll('.view').forEach(section => {
      section.hidden = section.getAttribute('data-view') !== target;
    });

    document.querySelectorAll('[data-nav]').forEach(btn => {
      const active = btn.getAttribute('data-nav') === target;
      btn.classList.toggle('is-active', active);
      if (active) {
        btn.setAttribute('aria-current', 'page');
        if (btn.classList.contains('bottom-nav-btn')) {
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    updateMiniTimerPill();

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ==========================================================================
     1. الرئيسية
     ========================================================================== */
  function renderHome() {
    const { product, presets } = state.data;
    const container = document.getElementById('home-container');

    const presetsHtml = presets.map(preset => {
      const emoji = PRESET_ICONS[preset.icon] || '🍽️';
      const isNuts = preset.id === 'nuts';
      return `
        <button type="button" class="preset-card ${isNuts ? 'has-warning' : ''}" data-preset-id="${escapeHtml(preset.id)}">
          <div class="preset-top">
            <span class="preset-emoji" aria-hidden="true">${emoji}</span>
            ${isNuts ? '<span class="preset-warn-dot">تحذير حرارة</span>' : ''}
          </div>
          <span class="preset-name">${escapeHtml(preset.name)}</span>
          <span class="preset-meta">
            <span>${preset.tempC}°C</span>
            <span>•</span>
            <span>${preset.timeMin} د</span>
            ${preset.shake ? '<span class="shake-mini">• يُحرَّك</span>' : ''}
          </span>
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <div class="hero-card">
        <div class="hero-top">
          <span class="hero-badge">${escapeHtml(product.brandAr)} • ${escapeHtml(product.model)}</span>
          <span class="hero-badge">ضمان ${product.warrantyYears} سنوات</span>
        </div>
        <h1 id="home-heading" class="hero-title">${escapeHtml(product.nameAr)}</h1>
        <p class="hero-sub">${escapeHtml(product.name)} — ${escapeHtml(product.colorVariant)} • تقليل دهون ${escapeHtml(product.fatReductionClaim)}</p>

        <div class="hero-specs-grid">
          <div class="spec-tile">
            <span class="spec-label">السعة</span>
            <span class="spec-value">${product.capacityLiters} لتر (${escapeHtml(product.servingsEstimate)})</span>
          </div>
          <div class="spec-tile">
            <span class="spec-label">القدرة</span>
            <span class="spec-value">${product.powerWatts} واط</span>
          </div>
          <div class="spec-tile">
            <span class="spec-label">الحرارة</span>
            <span class="spec-value silver">${product.tempRangeC.min}–${product.tempRangeC.max}°C</span>
          </div>
          <div class="spec-tile">
            <span class="spec-label">المؤقت وتدوير الهواء</span>
            <span class="spec-value silver">حتى ${product.maxTimerMinutes} د • ${escapeHtml(product.airCirculation)}</span>
          </div>
        </div>

        <div class="hero-actions">
          <button type="button" class="btn btn-primary" data-jump="cooking">تصفح دليل الطهي</button>
          <button type="button" class="btn btn-secondary" data-jump="timer">افتح المؤقت الذكي</button>
        </div>
      </div>

      <div class="alert-strip" role="region" aria-label="أهم تحذيرات الكتالوج">
        <div class="alert-strip-head">
          <span aria-hidden="true">⚠️</span>
          <span>أهم تحذيرات الكتالوج قبل التشغيل</span>
        </div>
        <div class="alert-pills">
          <div class="alert-item">
            <span aria-hidden="true">🥜</span>
            <span><strong>المكسرات:</strong> البرنامج المسبق 190°C/15د، لكن جدول الطهي يوصي بـ 150°C و10د لتفادي الاحتراق.</span>
          </div>
          <div class="alert-item">
            <span aria-hidden="true">⚡</span>
            <span><strong>كهرباء 2000W:</strong> وصّل القلاية بدائرة كهربائية منفصلة عن الكاتيل والأجهزة الثقيلة.</span>
          </div>
          <div class="alert-item">
            <span aria-hidden="true">🧽</span>
            <span><strong>ممنوع الغسيل الكاشط:</strong> لا تستخدم سلك مواعين أو أدوات معدنية لحماية طبقة منع الالتصاق.</span>
          </div>
        </div>
      </div>

      <div class="subhead-row">
        <h2 class="subhead-title">البرامج الـ 8 الجاهزة</h2>
        <span class="section-subtitle" style="margin:0;font-size:0.8rem;">ضغطة واحدة تفتح المؤقت</span>
      </div>
      <div class="presets-grid">${presetsHtml}</div>

      <div class="subhead-row">
        <h2 class="subhead-title">وصول سريع</h2>
      </div>
      <div class="quick-nav-grid">
        <button type="button" class="quick-nav-tile" data-jump="parts">
          <span class="quick-nav-icon" aria-hidden="true">⚙️</span>
          <span>الأجزاء (1–12)</span>
        </button>
        <button type="button" class="quick-nav-tile" data-jump="cleaning">
          <span class="quick-nav-icon" aria-hidden="true">✨</span>
          <span>التنظيف والصيانة</span>
        </button>
        <button type="button" class="quick-nav-tile" data-jump="troubleshooting">
          <span class="quick-nav-icon" aria-hidden="true">🔧</span>
          <span>حل الأعطال</span>
        </button>
        <button type="button" class="quick-nav-tile" data-jump="support">
          <span class="quick-nav-icon" aria-hidden="true">🛡️</span>
          <span>السلامة والدعم</span>
        </button>
      </div>
    `;

    container.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-jump')));
    });

    container.querySelectorAll('[data-preset-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-preset-id');
        const preset = state.data.presets.find(p => p.id === id);
        if (preset) {
          loadIntoTimer({
            label: preset.name,
            tempC: preset.tempC,
            timeMin: preset.timeMin,
            shake: Boolean(preset.shake),
            presetKey: `preset:${preset.id}`,
            note: preset.note || ''
          });
          navigateTo('timer');
          showToast(`تم تحميل برنامج "${preset.name}" في المؤقت`);
        }
      });
    });
  }

  /* ==========================================================================
     2. دليل الطهي التفاعلي
     ========================================================================== */
  function getPortionEstimate(item, level) {
    const hasTimeRange = item.minMin !== item.maxMin;
    const hasWeightRange = item.minG !== item.maxG;

    let ratio = 0.5;
    let levelLabel = 'متوسط';
    if (level === 'small') {
      ratio = 0;
      levelLabel = 'قليل';
    } else if (level === 'full') {
      ratio = 1;
      levelLabel = 'كامل';
    }

    const estMin = hasTimeRange
      ? Math.round(item.minMin + (item.maxMin - item.minMin) * ratio)
      : item.minMin;

    const estG = hasWeightRange
      ? Math.round((item.minG + (item.maxG - item.minG) * ratio) / 10) * 10
      : item.minG;

    return { hasTimeRange, hasWeightRange, estMin, estG, levelLabel };
  }

  function renderCookingFilters() {
    const wrap = document.getElementById('cooking-filters');
    const categories = ['الكل', ...new Set(state.data.cookingTable.map(i => i.category))];

    wrap.innerHTML = categories.map(cat => `
      <button type="button" role="tab" aria-selected="${cat === state.cookingCategory}" class="filter-pill ${cat === state.cookingCategory ? 'is-active' : ''}" data-category="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `).join('');

    wrap.querySelectorAll('[data-category]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cookingCategory = btn.getAttribute('data-category');
        renderCookingFilters();
        renderCookingGrid();
      });
    });
  }

  function buildDishGeminiPrompt(item, estimate) {
    const { product } = state.data;
    const shakeText = item.shake ? 'نعم (يُحرَّك/يُرجّ في منتصف الوقت)' : 'لا يشترط';
    const extraText = item.extra ? `\n- ملاحظة الكتالوج: ${item.extra}` : '';
    return `لدي قلاية سوناي الهوائية (${product.brandAr} ${product.name} - ${product.model}) بسعة ${product.capacityLiters} لتر وقدرة ${product.powerWatts} واط (حرارة ${product.tempRangeC.min}–${product.tempRangeC.max}°C، مؤقت حتى ${product.maxTimerMinutes} دقيقة).

أريد استشارة حول تحضير: "${item.name}" (${item.category}).
بيانات الكتالوج:
- الكمية: ${item.minG === item.maxG ? item.minG : `${item.minG}–${item.maxG}`} جم (اختياري التقريبي: ${estimate.levelLabel} ≈ ${estimate.estG} جم)
- الوقت: ${item.minMin === item.maxMin ? item.minMin : `${item.minMin}–${item.maxMin}`} دقيقة (مقترح حالي: ${estimate.estMin} دقيقة)
- الحرارة: ${item.tempC}°C
- التحريك في منتصف الوقت: ${shakeText}${extraText}

من فضلك اقترح عليّ:
1. خطوات تحضير سريعة للحصول على أفضل نتيجة وقرمشة.
2. هل أحتاج تسخين مسبق 3 دقائق أو مسحة زيت خفيفة؟
3. نصائح لتفادي الاحتراق أو الجفاف لهذه الأكلة تحديداً.`;
  }

  function renderCookingGrid() {
    const grid = document.getElementById('cooking-grid');
    const countEl = document.getElementById('cooking-count');
    const q = normalizeArabic(state.cookingQuery);

    const filtered = state.data.cookingTable
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        const matchCat = state.cookingCategory === 'الكل' || item.category === state.cookingCategory;
        if (!matchCat) return false;
        if (!q) return true;
        const haystack = normalizeArabic(`${item.name} ${item.category} ${item.extra}`);
        return haystack.includes(q);
      });

    countEl.textContent = `${filtered.length} أكلة`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>لا توجد نتائج مطابقة لبحثك <strong>"${escapeHtml(state.cookingQuery)}"</strong>.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-search-empty">عرض كل الأكلات</button>
        </div>
      `;
      const btn = document.getElementById('btn-clear-search-empty');
      if (btn) {
        btn.addEventListener('click', () => {
          state.cookingQuery = '';
          state.cookingCategory = 'الكل';
          document.getElementById('cooking-search').value = '';
          document.getElementById('cooking-search-clear').hidden = true;
          renderCookingFilters();
          renderCookingGrid();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map(({ item, idx }) => {
      const level = state.portionLevels[idx] || 'medium';
      const est = getPortionEstimate(item, level);
      const showCalc = est.hasTimeRange || est.hasWeightRange;
      const weightText = item.minG === item.maxG ? `${item.minG} جم` : `${item.minG}–${item.maxG} جم`;
      const timeText = item.minMin === item.maxMin ? `${item.minMin} د` : `${item.minMin}–${item.maxMin} د`;

      return `
        <article class="cook-card">
          <div class="cook-card-head">
            <div>
              <span class="cook-cat-badge">${escapeHtml(item.category)}</span>
              <h2 class="cook-name">${escapeHtml(item.name)}</h2>
            </div>
            ${item.shake ? '<span class="shake-badge">↻ يُحرَّك في منتصف الوقت</span>' : ''}
          </div>

          <div class="cook-stats">
            <div class="cook-stat">
              <span class="cook-stat-label">الحرارة</span>
              <span class="cook-stat-val amber">${item.tempC}°C</span>
            </div>
            <div class="cook-stat">
              <span class="cook-stat-label">الوقت</span>
              <span class="cook-stat-val">${timeText}</span>
            </div>
            <div class="cook-stat">
              <span class="cook-stat-label">الكمية</span>
              <span class="cook-stat-val">${weightText}</span>
            </div>
          </div>

          ${showCalc ? `
            <div class="portion-calc">
              <div class="portion-calc-head">
                <span>حاسبة تقريبية:</span>
                <strong>${est.estG} جم ≈ ${est.estMin} دقيقة</strong>
              </div>
              <div class="portion-btns" role="group" aria-label="اختيار الكمية التقريبية">
                <button type="button" class="portion-btn ${level === 'small' ? 'is-active' : ''}" data-calc-idx="${idx}" data-level="small">قليل</button>
                <button type="button" class="portion-btn ${level === 'medium' ? 'is-active' : ''}" data-calc-idx="${idx}" data-level="medium">متوسط</button>
                <button type="button" class="portion-btn ${level === 'full' ? 'is-active' : ''}" data-calc-idx="${idx}" data-level="full">كامل</button>
              </div>
            </div>
          ` : ''}

          ${item.extra ? `<p class="cook-extra">${escapeHtml(item.extra)}</p>` : ''}

          <div class="cook-actions">
            <button type="button" class="btn btn-primary btn-sm" data-start-idx="${idx}">
              ⏱ ابدأ المؤقت (${est.estMin}د)
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-gemini-idx="${idx}">
              ✨ اسأل Gemini
            </button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-calc-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-calc-idx'));
        state.portionLevels[idx] = btn.getAttribute('data-level');
        renderCookingGrid();
      });
    });

    grid.querySelectorAll('[data-start-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-start-idx'));
        const item = state.data.cookingTable[idx];
        const level = state.portionLevels[idx] || 'medium';
        const est = getPortionEstimate(item, level);
        loadIntoTimer({
          label: item.name,
          tempC: item.tempC,
          timeMin: est.estMin,
          shake: Boolean(item.shake),
          presetKey: `dish:${idx}`,
          note: item.extra || ''
        });
        navigateTo('timer');
        showToast(`تم ضبط المؤقت على "${item.name}" (${est.estMin} دقيقة / ${item.tempC}°C)`);
      });
    });

    grid.querySelectorAll('[data-gemini-idx]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.getAttribute('data-gemini-idx'));
        const item = state.data.cookingTable[idx];
        const level = state.portionLevels[idx] || 'medium';
        const est = getPortionEstimate(item, level);
        const prompt = buildDishGeminiPrompt(item, est);
        const ok = await copyText(prompt);
        showToast(
          ok ? 'تم نسخ برومبت الأكلة لـ Gemini! افتحه والصق السؤال.' : 'اضغط لفتح Gemini مباشرة (تعذر النسخ التلقائي).',
          { linkHref: GEMINI_URL, linkText: 'فتح Gemini ↗' }
        );
      });
    });
  }

  function setupCookingSearch() {
    const input = document.getElementById('cooking-search');
    const clearBtn = document.getElementById('cooking-search-clear');

    input.addEventListener('input', () => {
      state.cookingQuery = input.value;
      clearBtn.hidden = !input.value.trim();
      renderCookingGrid();
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      state.cookingQuery = '';
      clearBtn.hidden = true;
      renderCookingGrid();
      input.focus();
    });
  }

  /* ==========================================================================
     3. المؤقت الذكي (Web Audio + Vibrate + localStorage Timestamp Persistence)
     ========================================================================== */
  function populateTimerSelect() {
    const select = document.getElementById('timer-preset-select');
    const presetsGroup = document.createElement('optgroup');
    presetsGroup.label = 'البرامج الجاهزة (8)';
    state.data.presets.forEach(p => {
      const opt = document.createElement('option');
      opt.value = `preset:${p.id}`;
      opt.textContent = `${p.name} — ${p.tempC}°C / ${p.timeMin} د`;
      presetsGroup.appendChild(opt);
    });

    const dishesGroup = document.createElement('optgroup');
    dishesGroup.label = 'جدول الطهي';
    state.data.cookingTable.forEach((d, idx) => {
      const est = getPortionEstimate(d, 'medium');
      const opt = document.createElement('option');
      opt.value = `dish:${idx}`;
      opt.textContent = `${d.name} — ${d.tempC}°C / ${est.estMin} د`;
      dishesGroup.appendChild(opt);
    });

    select.appendChild(presetsGroup);
    select.appendChild(dishesGroup);
  }

  function persistTimer() {
    saveJSON(STORAGE_KEYS.timer, state.timer);
  }

  function restoreTimer() {
    const saved = loadJSON(STORAGE_KEYS.timer, null);
    if (!saved) return;

    state.timer = { ...state.timer, ...saved };

    if (state.timer.status === 'running' && state.timer.endTimestamp) {
      const diffSec = Math.ceil((state.timer.endTimestamp - Date.now()) / 1000);
      if (diffSec <= 0) {
        state.timer.remainingSec = 0;
        state.timer.status = 'done';
        state.timer.endTimestamp = null;
        if (!state.timer.doneAlerted) {
          state.timer.doneAlerted = true;
          showTimerBanner('انتهى الوقت! 🎉', `اكتمل مؤقت "${state.timer.label}". اسحب الحلة بحذر وأفرغ الطعام بملقاط.`);
        }
      } else {
        state.timer.remainingSec = diffSec;
        startTimerLoop();
        requestWakeLock();
      }
      persistTimer();
    }
  }

  function ensureAudioContext() {
    if (!state.timer.soundOn) return null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!state.audioCtx) {
        state.audioCtx = new AudioCtx();
      }
      if (state.audioCtx.state === 'suspended') {
        state.audioCtx.resume();
      }
      return state.audioCtx;
    } catch {
      return null;
    }
  }

  function playChime(type = 'done') {
    if (!state.timer.soundOn) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = type === 'halfway'
      ? [
          { freq: 660, start: 0, dur: 0.16 },
          { freq: 880, start: 0.22, dur: 0.22 }
        ]
      : type === 'test'
      ? [{ freq: 740, start: 0, dur: 0.15 }]
      : [
          { freq: 587.33, start: 0, dur: 0.18 },
          { freq: 783.99, start: 0.22, dur: 0.18 },
          { freq: 1046.5, start: 0.44, dur: 0.36 },
          { freq: 1046.5, start: 0.9, dur: 0.36 }
        ];

    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.exponentialRampToValueAtTime(0.22, now + start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    });
  }

  function vibrateDevice(pattern) {
    if (!state.timer.soundOn) return;
    if (typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // تجاهل
      }
    }
  }

  function showTimerBanner(title, body) {
    const banner = document.getElementById('timer-alert-banner');
    document.getElementById('timer-alert-title').textContent = title;
    document.getElementById('timer-alert-body').textContent = body;
    banner.hidden = false;
  }

  function hideTimerBanner() {
    document.getElementById('timer-alert-banner').hidden = true;
  }

  function loadIntoTimer({ label, tempC, timeMin, shake, presetKey = '', note = '' }) {
    stopTimerLoop();
    releaseWakeLock();
    const clampedTemp = clamp(Math.round(tempC), 65, 200);
    const clampedMin = clamp(Math.round(timeMin), 1, 60);
    state.timer = {
      ...state.timer,
      status: 'idle',
      label,
      presetKey,
      tempC: clampedTemp,
      totalSec: clampedMin * 60,
      remainingSec: clampedMin * 60,
      endTimestamp: null,
      shake: Boolean(shake),
      halfwayAlerted: false,
      doneAlerted: false,
      note
    };
    hideTimerBanner();
    persistTimer();
    renderTimerUI();
  }

  /* إبقاء الشاشة مضاءة أثناء عمل المؤقت (Wake Lock API) */
  async function requestWakeLock() {
    if (!('wakeLock' in navigator) || state.wakeLock) return;
    try {
      const sentinel = await navigator.wakeLock.request('screen');
      // المؤقت ممكن يكون وقف أو فيه قفل تاني اتاخد أثناء الانتظار
      if (state.timer.status !== 'running' || state.wakeLock) {
        sentinel.release();
        return;
      }
      state.wakeLock = sentinel;
      sentinel.addEventListener('release', () => {
        if (state.wakeLock === sentinel) {
          state.wakeLock = null;
        }
      });
    } catch {
      // المتصفح قد يرفض Wake Lock (مثلاً وضع توفير الطاقة أو تبويب بالخلفية)
    }
  }

  function releaseWakeLock() {
    if (!state.wakeLock) return;
    const sentinel = state.wakeLock;
    state.wakeLock = null;
    try {
      sentinel.release();
    } catch {
      // تجاهل
    }
  }

  function startTimer() {
    ensureAudioContext();
    if (state.timer.status === 'done' || state.timer.remainingSec <= 0) {
      state.timer.remainingSec = state.timer.totalSec;
      state.timer.halfwayAlerted = false;
      state.timer.doneAlerted = false;
    }
    state.timer.status = 'running';
    state.timer.endTimestamp = Date.now() + state.timer.remainingSec * 1000;
    hideTimerBanner();
    persistTimer();
    startTimerLoop();
    requestWakeLock();
    renderTimerUI();
  }

  function pauseTimer() {
    if (state.timer.status !== 'running') return;
    if (state.timer.endTimestamp) {
      state.timer.remainingSec = Math.max(0, Math.ceil((state.timer.endTimestamp - Date.now()) / 1000));
    }
    state.timer.status = 'paused';
    state.timer.endTimestamp = null;
    stopTimerLoop();
    releaseWakeLock();
    persistTimer();
    renderTimerUI();
  }

  function resetTimer() {
    stopTimerLoop();
    releaseWakeLock();
    state.timer.status = 'idle';
    state.timer.remainingSec = state.timer.totalSec;
    state.timer.endTimestamp = null;
    state.timer.halfwayAlerted = false;
    state.timer.doneAlerted = false;
    hideTimerBanner();
    persistTimer();
    renderTimerUI();
  }

  function addOneMinute() {
    if (state.timer.remainingSec >= 3600) {
      showToast('وصلت للحد الأقصى للمؤقت (60 دقيقة)');
      return;
    }
    const newTotal = Math.min(60 * 60, state.timer.totalSec + 60);
    const diff = newTotal - state.timer.totalSec;
    const added = diff > 0 ? diff : 60;
    state.timer.totalSec = Math.min(60 * 60, state.timer.totalSec + added);
    state.timer.remainingSec = Math.min(60 * 60, state.timer.remainingSec + 60);
    if (state.timer.status === 'running' && state.timer.endTimestamp) {
      state.timer.endTimestamp = Date.now() + state.timer.remainingSec * 1000;
    }
    if (state.timer.status === 'done') {
      state.timer.status = 'paused';
      state.timer.doneAlerted = false;
    }
    persistTimer();
    renderTimerUI();
    showToast('تمت إضافة دقيقة واحدة للمؤقت');
  }

  function startTimerLoop() {
    stopTimerLoop();
    state.timerInterval = setInterval(tickTimer, 400);
  }

  function stopTimerLoop() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function tickTimer() {
    if (state.timer.status !== 'running' || !state.timer.endTimestamp) return;
    const remaining = Math.max(0, Math.ceil((state.timer.endTimestamp - Date.now()) / 1000));
    state.timer.remainingSec = remaining;

    // تنبيه منتصف الوقت إذا كانت الأكلة تحتاج تحريك
    if (
      state.timer.shake &&
      !state.timer.halfwayAlerted &&
      state.timer.totalSec >= 60 &&
      remaining > 0 &&
      remaining <= Math.floor(state.timer.totalSec / 2)
    ) {
      state.timer.halfwayAlerted = true;
      playChime('halfway');
      vibrateDevice([250, 120, 250]);
      showTimerBanner(
        '↻ منتصف الوقت — حرّك السلة الآن!',
        `اسحب حلة "${state.timer.label}" ورجّها أو قلّب الطعام ثم أعدها فوراً لاستكمال الطهي بالتساوي.`
      );
      showToast('↻ حان وقت تحريك السلة في منتصف الوقت!');
      persistTimer();
    }

    if (remaining <= 0) {
      state.timer.status = 'done';
      state.timer.endTimestamp = null;
      stopTimerLoop();
      releaseWakeLock();
      if (!state.timer.doneAlerted) {
        state.timer.doneAlerted = true;
        playChime('done');
        vibrateDevice([350, 120, 350, 120, 500]);
        showTimerBanner(
          'انتهى الوقت! 🎉',
          `اكتمل "${state.timer.label}". اسحب الحلة بحذر وضعها على سطح مقاوم للحرارة وأفرغ السلة بملقاط.`
        );
        showToast(`انتهى مؤقت "${state.timer.label}"!`);
      }
      persistTimer();
    }

    renderTimerUI();
  }

  function updateMiniTimerPill() {
    const pill = document.getElementById('mini-timer-pill');
    const txt = document.getElementById('mini-timer-text');
    const show = (state.timer.status === 'running' || state.timer.status === 'paused') && state.activeView !== 'timer';
    pill.hidden = !show;
    if (show) {
      txt.textContent = formatMMSS(state.timer.remainingSec);
    }

    if (state.timer.status === 'running') {
      document.title = `(${formatMMSS(state.timer.remainingSec)}) ${state.timer.label} — سوناي MAR-711`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }

  function renderTimerUI() {
    const t = state.timer;
    const progressEl = document.getElementById('timer-ring-progress');
    const clockEl = document.getElementById('timer-clock');
    const statusEl = document.getElementById('timer-status-text');
    const labelEl = document.getElementById('timer-label-display');
    const tempBadge = document.getElementById('timer-temp-badge');
    const shakeInd = document.getElementById('timer-shake-indicator');
    const btnStart = document.getElementById('btn-timer-start');
    const btnPause = document.getElementById('btn-timer-pause');
    const select = document.getElementById('timer-preset-select');
    const tempRange = document.getElementById('timer-temp-range');
    const tempVal = document.getElementById('timer-temp-val');
    const minRange = document.getElementById('timer-min-range');
    const minVal = document.getElementById('timer-min-val');
    const shakeToggle = document.getElementById('timer-shake-toggle');
    const soundToggle = document.getElementById('timer-sound-toggle');
    const noteEl = document.getElementById('timer-preset-note');
    const nutsSafeBtn = document.getElementById('btn-nuts-safe');

    clockEl.textContent = formatMMSS(t.remainingSec);
    labelEl.textContent = t.label;
    tempBadge.textContent = `${t.tempC}°C`;
    shakeInd.hidden = !t.shake;

    const fraction = t.totalSec > 0 ? clamp(1 - t.remainingSec / t.totalSec, 0, 1) : 0;
    progressEl.style.strokeDashoffset = t.status === 'done' ? '0' : String(RING_CIRCUMFERENCE * fraction);
    progressEl.classList.toggle('is-done', t.status === 'done');

    if (t.status === 'running') {
      statusEl.textContent = 'يعمل الآن...';
      btnStart.hidden = true;
      btnPause.hidden = false;
    } else if (t.status === 'paused') {
      statusEl.textContent = 'متوقف مؤقتاً';
      btnStart.hidden = false;
      btnStart.textContent = 'استكمال المؤقت';
      btnPause.hidden = true;
    } else if (t.status === 'done') {
      statusEl.textContent = 'اكتمل الطهي ✓';
      btnStart.hidden = false;
      btnStart.textContent = 'تشغيل مجدداً';
      btnPause.hidden = true;
    } else {
      statusEl.textContent = 'جاهز للبدء';
      btnStart.hidden = false;
      btnStart.textContent = 'تشغيل المؤقت';
      btnPause.hidden = true;
    }

    select.value = t.presetKey || '';
    tempRange.value = String(t.tempC);
    tempVal.textContent = String(t.tempC);

    const minsValue = Math.max(1, Math.min(60, Math.round(t.totalSec / 60)));
    minRange.value = String(minsValue);
    minVal.textContent = String(minsValue);

    shakeToggle.checked = Boolean(t.shake);
    soundToggle.checked = Boolean(t.soundOn);

    if (t.note) {
      noteEl.textContent = `ملاحظة: ${t.note}`;
      noteEl.hidden = false;
    } else {
      noteEl.hidden = true;
    }

    if (nutsSafeBtn) {
      nutsSafeBtn.hidden = t.presetKey !== 'preset:nuts';
    }

    updateMiniTimerPill();
  }

  function setupTimerEvents() {
    document.getElementById('btn-timer-start').addEventListener('click', startTimer);
    document.getElementById('btn-timer-pause').addEventListener('click', pauseTimer);
    document.getElementById('btn-timer-reset').addEventListener('click', resetTimer);
    document.getElementById('btn-add-minute').addEventListener('click', addOneMinute);
    document.getElementById('btn-dismiss-alert').addEventListener('click', hideTimerBanner);
    document.getElementById('mini-timer-pill').addEventListener('click', () => navigateTo('timer'));

    document.getElementById('btn-preheat').addEventListener('click', () => {
      loadIntoTimer({
        label: 'تسخين مسبق (Preheat)',
        tempC: state.timer.tempC || 180,
        timeMin: 3,
        shake: false,
        presetKey: '',
        note: 'توصية المتاجر: التسخين المسبق 3 دقائق يساعد على قرمشة أفضل.'
      });
      startTimer();
      showToast('بدأ التسخين المسبق لمدة 3 دقائق 🔥');
    });

    document.getElementById('btn-test-sound').addEventListener('click', () => {
      ensureAudioContext();
      playChime('test');
      vibrateDevice([120]);
      showToast('تم تشغيل نغمة الاختبار');
    });

    document.getElementById('btn-nuts-safe').addEventListener('click', () => {
      loadIntoTimer({
        label: 'مكسرات (تحميص هادئ)',
        tempC: 150,
        timeMin: 10,
        shake: true,
        presetKey: '',
        note: 'إعداد جدول الطهي الآمن (150°C / 10د) لتفادي احتراق المكسرات.'
      });
      showToast('تم ضبط المؤقت على 150°م / 10 دقائق');
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && state.timer.status === 'running') {
        requestWakeLock();
      }
    });

    document.getElementById('timer-preset-select').addEventListener('change', e => {
      const val = e.target.value;
      if (!val) {
        loadIntoTimer({
          label: 'ضبط يدوي',
          tempC: state.timer.tempC,
          timeMin: Math.round(state.timer.totalSec / 60),
          shake: state.timer.shake,
          presetKey: '',
          note: ''
        });
        return;
      }
      if (val.startsWith('preset:')) {
        const id = val.slice(7);
        const p = state.data.presets.find(item => item.id === id);
        if (p) {
          loadIntoTimer({
            label: p.name,
            tempC: p.tempC,
            timeMin: p.timeMin,
            shake: Boolean(p.shake),
            presetKey: val,
            note: p.note || ''
          });
        }
      } else if (val.startsWith('dish:')) {
        const idx = Number(val.slice(5));
        const d = state.data.cookingTable[idx];
        if (d) {
          const est = getPortionEstimate(d, 'medium');
          loadIntoTimer({
            label: d.name,
            tempC: d.tempC,
            timeMin: est.estMin,
            shake: Boolean(d.shake),
            presetKey: val,
            note: d.extra || ''
          });
        }
      }
    });

    document.getElementById('timer-temp-range').addEventListener('input', e => {
      state.timer.tempC = clamp(Number(e.target.value), 65, 200);
      persistTimer();
      renderTimerUI();
    });

    document.getElementById('timer-min-range').addEventListener('input', e => {
      const mins = clamp(Number(e.target.value), 1, 60);
      state.timer.totalSec = mins * 60;
      state.timer.halfwayAlerted = false;
      state.timer.doneAlerted = false;
      if (state.timer.status === 'done') {
        state.timer.status = 'idle';
      }
      if (state.timer.status !== 'running') {
        state.timer.remainingSec = mins * 60;
      } else if (state.timer.endTimestamp) {
        state.timer.remainingSec = mins * 60;
        state.timer.endTimestamp = Date.now() + state.timer.remainingSec * 1000;
      }
      persistTimer();
      renderTimerUI();
    });

    document.querySelectorAll('.step-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');
        const delta = Number(btn.getAttribute('data-delta'));
        if (target === 'temp') {
          state.timer.tempC = clamp(state.timer.tempC + delta, 65, 200);
        } else {
          const currentMin = Math.round(state.timer.totalSec / 60);
          const nextMin = clamp(currentMin + delta, 1, 60);
          state.timer.totalSec = nextMin * 60;
          state.timer.remainingSec = nextMin * 60;
          state.timer.halfwayAlerted = false;
          state.timer.doneAlerted = false;
          if (state.timer.status === 'done') {
            state.timer.status = 'idle';
          }
          if (state.timer.status === 'running') {
            state.timer.endTimestamp = Date.now() + state.timer.remainingSec * 1000;
          }
        }
        persistTimer();
        renderTimerUI();
      });
    });

    document.getElementById('timer-shake-toggle').addEventListener('change', e => {
      state.timer.shake = e.target.checked;
      persistTimer();
      renderTimerUI();
    });

    document.getElementById('timer-sound-toggle').addEventListener('change', e => {
      state.timer.soundOn = e.target.checked;
      persistTimer();
    });
  }

  /* ==========================================================================
     4. الأجزاء والاستخدام
     ========================================================================== */
  function renderParts() {
    const { parts, firstUse, usageSteps, tips } = state.data;
    const container = document.getElementById('parts-container');

    container.innerHTML = `
      <h2 class="subhead-title" style="margin:0 0 10px;">أجزاء الجهاز (1–12)</h2>
      <div class="parts-grid">
        ${parts.map((part, idx) => `
          <details class="part-item" ${idx === 0 ? 'open' : ''}>
            <summary class="part-summary">
              <span class="part-num">${part.id}</span>
              <span>${escapeHtml(part.name)}</span>
              <span class="part-chevron" aria-hidden="true">▾</span>
            </summary>
            <p class="part-desc">${escapeHtml(part.desc)}</p>
          </details>
        `).join('')}
      </div>

      <div class="cards-grid" style="margin-bottom:14px;">
        <div class="card">
          <h2 class="card-title">✨ قبل أول استخدام</h2>
          <ol class="steps-list">
            ${firstUse.map((s, i) => `
              <li class="step-row">
                <span class="step-index">${i + 1}</span>
                <span>${escapeHtml(s)}</span>
              </li>
            `).join('')}
          </ol>
        </div>

        <div class="card">
          <h2 class="card-title">▶️ خطوات التشغيل (${usageSteps.length})</h2>
          <ol class="steps-list">
            ${usageSteps.map((s, i) => `
              <li class="step-row">
                <span class="step-index">${i + 1}</span>
                <span>${escapeHtml(s)}</span>
              </li>
            `).join('')}
          </ol>
        </div>

        <div class="card">
          <h2 class="card-title">🍟 نصائح القرمشة وأفضل نتيجة</h2>
          <ul class="tips-list">
            ${tips.map(t => `
              <li class="tip-row">
                <span aria-hidden="true">💡</span>
                <span>${escapeHtml(t)}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     5. التنظيف والصيانة (Checklists في localStorage)
     ========================================================================== */
  function renderCleaning() {
    const { cleaning } = state.data;
    const container = document.getElementById('cleaning-container');

    const groups = [
      { key: 'steps', title: '🧼 خطوات التنظيف بعد الطهي', items: cleaning.steps },
      { key: 'rules', title: '🛡️ قواعد حماية الطلاء والجهاز', items: cleaning.rules },
      { key: 'storage', title: '📦 خطوات التخزين السليم', items: cleaning.storage }
    ];

    const totalItems = groups.reduce((sum, g) => sum + g.items.length, 0);
    const doneItems = groups.reduce((sum, g) => (
      sum + g.items.filter((_, idx) => Boolean(state.cleaningChecked[`${g.key}:${idx}`])).length
    ), 0);
    const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

    container.innerHTML = `
      <div class="progress-card">
        <div class="progress-head">
          <span>تقدّم العناية اليوم</span>
          <span>${doneItems} من ${totalItems} (${pct}%)</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="conflict-callout" role="note">
        <strong>⚠️ تنبيه حول تعارض معلومة غسالة الأطباق</strong>
        بعض المتاجر تذكر إمكانية وضع الحلة والسلة في غسالة الأطباق، لكن الكتالوج يوصي بـ <b>الغسيل اليدوي</b> بالماء الدافئ وإسفنجة غير كاشطة للحفاظ على العمر الافتراضي لطبقة منع الالتصاق.
      </div>

      <div class="cards-grid">
        ${groups.map(group => `
          <div class="card">
            <h2 class="card-title">${group.title}</h2>
            <div class="checklist">
              ${group.items.map((text, idx) => {
                const id = `${group.key}:${idx}`;
                const checked = Boolean(state.cleaningChecked[id]);
                return `
                  <label class="check-item ${checked ? 'is-checked' : ''}">
                    <input type="checkbox" data-check-id="${id}" ${checked ? 'checked' : ''}>
                    <span class="check-text">${escapeHtml(text)}</span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('[data-check-id]').forEach(input => {
      input.addEventListener('change', () => {
        const id = input.getAttribute('data-check-id');
        if (input.checked) {
          state.cleaningChecked[id] = true;
        } else {
          delete state.cleaningChecked[id];
        }
        saveJSON(STORAGE_KEYS.cleaning, state.cleaningChecked);
        renderCleaning();
      });
    });
  }

  /* ==========================================================================
     6. معالج حل الأعطال (Wizard)
     ========================================================================== */
  function renderTroubleshooting() {
    const list = state.data.troubleshooting;
    const container = document.getElementById('troubleshooting-container');
    const selectedIdx = clamp(state.selectedIssueIdx, 0, Math.max(0, list.length - 1));
    const current = list[selectedIdx];

    container.innerHTML = `
      <div class="wizard-layout">
        <div class="issue-list" role="tablist" aria-label="اختر المشكلة">
          ${list.map((entry, idx) => `
            <button type="button" role="tab" aria-selected="${idx === selectedIdx}" class="issue-btn ${idx === selectedIdx ? 'is-active' : ''}" data-issue-idx="${idx}">
              <span>${escapeHtml(entry.issue)}</span>
              <span aria-hidden="true">←</span>
            </button>
          `).join('')}
        </div>

        <div class="card" role="tabpanel">
          <h2 class="card-title">🛠️ ${escapeHtml(current.issue)}</h2>
          <p class="section-subtitle" style="margin:0 0 12px;">الأسباب المحتملة والحل العملي خطوة بخطوة:</p>
          ${current.causes.map((c, i) => `
            <div class="cause-card">
              <h3 class="cause-title">${i + 1}. السبب: ${escapeHtml(c.cause)}</h3>
              <p class="cause-fix"><strong>الحل:</strong> ${escapeHtml(c.fix)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-issue-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedIssueIdx = Number(btn.getAttribute('data-issue-idx'));
        renderTroubleshooting();
      });
    });
  }

  /* ==========================================================================
     7. السلامة والضمان والدعم
     ========================================================================== */
  function renderSupport() {
    const { support, safety, product } = state.data;
    const container = document.getElementById('support-container');

    container.innerHTML = `
      <div class="contact-grid">
        <a class="contact-btn primary-hotline" href="tel:${escapeHtml(sanitizePhone(support.hotline))}">
          <span class="contact-icon" aria-hidden="true">📞</span>
          <span class="contact-meta">
            <span class="contact-label">الخط الساخن</span>
            <span class="contact-val">${escapeHtml(support.hotline)}</span>
          </span>
        </a>

        <a class="contact-btn primary-whatsapp" href="${escapeHtml(toWhatsAppUrl(support.whatsapp))}" target="_blank" rel="noopener noreferrer">
          <span class="contact-icon" aria-hidden="true">💬</span>
          <span class="contact-meta">
            <span class="contact-label">واتساب الدعم</span>
            <span class="contact-val">${escapeHtml(support.whatsapp)}</span>
          </span>
        </a>

        <a class="contact-btn" href="mailto:${escapeHtml(support.email)}">
          <span class="contact-icon" aria-hidden="true">✉️</span>
          <span class="contact-meta">
            <span class="contact-label">البريد الإلكتروني</span>
            <span class="contact-val">${escapeHtml(support.email)}</span>
          </span>
        </a>

        <a class="contact-btn" href="${escapeHtml(support.warrantyUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="contact-icon" aria-hidden="true">📝</span>
          <span class="contact-meta">
            <span class="contact-label">ضمان ${product.warrantyYears} سنوات</span>
            <span class="contact-val" style="direction:rtl;">تفعيل الضمان أونلاين ↗</span>
          </span>
        </a>

        <a class="contact-btn" href="${escapeHtml(support.serviceCentersUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="contact-icon" aria-hidden="true">📍</span>
          <span class="contact-meta">
            <span class="contact-label">الصيانة الرسمية</span>
            <span class="contact-val" style="direction:rtl;">مراكز ونقاط الصيانة ↗</span>
          </span>
        </a>

        <a class="contact-btn" href="${escapeHtml(support.manualPdfUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="contact-icon" aria-hidden="true">📄</span>
          <span class="contact-meta">
            <span class="contact-label">الكتالوج الرسمي</span>
            <span class="contact-val" style="direction:rtl;">فتح دليل الاستخدام PDF ↗</span>
          </span>
        </a>
      </div>

      <div class="card" style="margin-bottom:14px;">
        <h2 class="card-title">ℹ️ مواعيد العمل والعنوان</h2>
        <p style="margin:0 0 6px;font-size:0.9rem;"><strong>المواعيد:</strong> ${escapeHtml(support.workingHours)}</p>
        <p style="margin:0 0 6px;font-size:0.9rem;"><strong>هاتف إضافي:</strong> <a href="tel:${escapeHtml(sanitizePhone(support.phone))}" style="direction:ltr;display:inline-block;">${escapeHtml(support.phone)}</a></p>
        <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);"><strong>العنوان:</strong> ${escapeHtml(support.address)}</p>
      </div>

      <div class="card">
        <h2 class="card-title">🛡️ إرشادات السلامة (${safety.length})</h2>
        <div class="safety-grid">
          ${safety.map(rule => `
            <div class="safety-item">
              <span class="safety-badge" aria-hidden="true">✔</span>
              <span>${escapeHtml(rule)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     8. مساعد Gemini
     ========================================================================== */
  function buildContextPrompt(topicKey) {
    const { product, presets } = state.data;
    const presetLines = presets
      .map(p => `- ${p.name}: ${p.tempC}°C لمدة ${p.timeMin} دقيقة${p.shake ? ' (يُحرَّك في منتصف الوقت)' : ''}`)
      .join('\n');

    const questionByTopic = {
      general: 'سؤالي هو: [اكتب سؤالك هنا عن وصفة أو كمية أو ضبط مناسب]',
      dinner: 'اقترح عليّ 3 أفكار عشاء سريعة ومناسبة لقلاية سوناي 7 لتر مع الحرارة والوقت وهل أحتاج تحريك السلة.',
      oven: 'لدي وصفة فرن عادية (حرارة [اكتب حرارة الفرن] لمدة [اكتب الوقت]). كيف أحولها لقلاية سوناي MAR-711؟',
      crispy: 'البطاطس الطازجة لا تخرج مقرمشة بما يكفي. أعطني خطوات دقيقة متوافقة مع قلايتي 2000W و7 لتر.',
      nuts: 'أريد تحميص مكسرات بدون احتراق (علماً أن البرنامج المسبق 190°C/15د بينما جدول الطهي يوصي بـ 150°C/10د). ما الطريقة الأكثر أماناً؟',
      clean: 'ما أفضل روتين تنظيف أسبوعي لطلاء منع الالتصاق في قلايتي دون غسالة أطباق أو مواد كاشطة؟'
    };

    return `أنت مساعد مطبخ خبير بقلاية سوناي الهوائية:
- الموديل: ${product.brandAr} ${product.name} (${product.model})
- السعة: ${product.capacityLiters} لتر (تكفي ${product.servingsEstimate})
- القدرة: ${product.powerWatts} واط
- نطاق الحرارة: ${product.tempRangeC.min}–${product.tempRangeC.max}°C
- أقصى وقت للمؤقت: ${product.maxTimerMinutes} دقيقة
- تقنية الهواء: ${product.airCirculation}

البرامج الجاهزة في الجهاز:
${presetLines}

تنبيهات مهمة من الكتالوج:
- المكسرات: جدول الطهي يوصي بـ 150°C / 10 دقائق (أهدأ من البرنامج المسبق 190°C / 15 دقيقة).
- الكهرباء 2000W: تُوصل بدائرة منفصلة.
- التنظيف: الغسيل اليدوي بإسفنجة غير كاشطة موصى به لحماية طبقة منع الالتصاق.

${questionByTopic[topicKey] || questionByTopic.general}`;
  }

  function renderGemini() {
    const container = document.getElementById('gemini-container');
    const topics = [
      { id: 'general', label: 'سياق عام جاهز' },
      { id: 'dinner', label: 'أفكار عشاء سريعة' },
      { id: 'oven', label: 'تحويل وصفة فرن' },
      { id: 'crispy', label: 'قرمشة البطاطس' },
      { id: 'nuts', label: 'تحميص المكسرات بأمان' },
      { id: 'clean', label: 'روتين التنظيف' }
    ];

    const promptText = buildContextPrompt(state.geminiTopic);

    container.innerHTML = `
      <div class="card">
        <h2 class="card-title">✨ اختر نوع المساعدة</h2>
        <div class="prompt-chips">
          ${topics.map(t => `
            <button type="button" class="prompt-chip ${t.id === state.geminiTopic ? 'is-active' : ''}" data-gemini-topic="${t.id}">
              ${escapeHtml(t.label)}
            </button>
          `).join('')}
        </div>

        <label class="field-label" for="gemini-prompt-textarea">البرومبت الجاهز (يمكنك تعديله قبل النسخ):</label>
        <textarea id="gemini-prompt-textarea" class="prompt-box">${escapeHtml(promptText)}</textarea>

        <div class="hero-actions">
          <button type="button" class="btn btn-primary" id="btn-copy-gemini-prompt">
            📋 نسخ البرومبت
          </button>
          <a href="${GEMINI_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            فتح محادثة Gemini ↗
          </a>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-gemini-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.geminiTopic = btn.getAttribute('data-gemini-topic');
        renderGemini();
      });
    });

    document.getElementById('btn-copy-gemini-prompt').addEventListener('click', async () => {
      const value = document.getElementById('gemini-prompt-textarea').value;
      const ok = await copyText(value);
      showToast(
        ok ? 'تم نسخ برومبت سوناي MAR-711! افتح Gemini والصقه.' : 'تعذّر النسخ التلقائي — حدّد النص وانسخه يدوياً.',
        { linkHref: GEMINI_URL, linkText: 'فتح Gemini ↗' }
      );
    });
  }

  /* ==========================================================================
     PWA: Service Worker + تثبيت التطبيق + حالة الاتصال
     ========================================================================== */
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    const hadController = Boolean(navigator.serviceWorker.controller);

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then(reg => {
          if (reg.waiting) {
            showUpdateBanner(reg.waiting);
          }
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                showUpdateBanner(newWorker);
              }
            });
          });
        })
        .catch(() => {
          // قد يفشل التسجيل عند الفتح عبر file:// بدلاً من خادم محلي/HTTPS
        });
    });

    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  }

  function showUpdateBanner(worker) {
    const banner = document.getElementById('update-banner');
    const reloadBtn = document.getElementById('btn-reload-app');
    banner.hidden = false;
    reloadBtn.onclick = () => {
      worker.postMessage({ type: 'SKIP_WAITING' });
    };
  }

  function setupInstallPrompt() {
    const btnTop = document.getElementById('btn-install-top');
    const btnSide = document.getElementById('btn-install-side');

    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      btnTop.hidden = false;
      btnSide.hidden = false;
    });

    const handleInstall = async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      btnTop.hidden = true;
      btnSide.hidden = true;
    };

    btnTop.addEventListener('click', handleInstall);
    btnSide.addEventListener('click', handleInstall);

    window.addEventListener('appinstalled', () => {
      btnTop.hidden = true;
      btnSide.hidden = true;
      showToast('تم تثبيت التطبيق على جهازك بنجاح 🎉');
    });
  }

  function setupOnlineStatus() {
    const badge = document.getElementById('offline-badge');
    const sync = () => {
      badge.hidden = navigator.onLine;
    };
    window.addEventListener('online', sync);
    window.addEventListener('offline', sync);
    sync();
  }

  /* تبديل الوضع الفاتح / الداكن تلقائياً حسب النظام أو يدوياً */
  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch {
      return null;
    }
  }

  function applyTheme(theme, persist = false) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'light' ? '#f6f4f0' : '#121110');
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {
        // تجاهل أخطاء مساحة التخزين
      }
    }

    const icon = next === 'light' ? '🌙' : '☀️';
    const label = next === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح';
    const aria = next === 'light' ? 'تبديل إلى الوضع الداكن' : 'تبديل إلى الوضع الفاتح';

    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.setAttribute('aria-label', aria);
      btn.setAttribute('title', aria);
      const iconEl = btn.querySelector('.theme-icon');
      const labelEl = btn.querySelector('.theme-label');
      if (iconEl) iconEl.textContent = icon;
      if (labelEl) labelEl.textContent = label;
    });
  }

  function setupThemeToggle() {
    const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
    const saved = getSavedTheme();
    const initial = saved || (media && media.matches ? 'light' : 'dark');
    applyTheme(initial, false);

    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(current === 'light' ? 'dark' : 'light', true);
      });
    });

    if (media) {
      const handleSystemChange = e => {
        if (!getSavedTheme()) {
          applyTheme(e.matches ? 'light' : 'dark', false);
        }
      };
      if (typeof media.addEventListener === 'function') {
        media.addEventListener('change', handleSystemChange);
      } else if (typeof media.addListener === 'function') {
        media.addListener(handleSystemChange);
      }
    }
  }

  /* ==========================================================================
     تحميل البيانات وبدء التشغيل
     ========================================================================== */
  async function loadAppData() {
    const loadingEl = document.getElementById('loading-state');
    const errorEl = document.getElementById('error-state');
    const errorMsg = document.getElementById('error-message');

    loadingEl.hidden = false;
    errorEl.hidden = true;

    try {
      const res = await fetch(DATA_URL, { cache: 'default' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.product || !Array.isArray(json.cookingTable)) {
        throw new Error('بنية ملف البيانات غير مكتملة');
      }

      state.data = json;
      loadingEl.hidden = true;

      renderHome();
      renderCookingFilters();
      renderCookingGrid();
      populateTimerSelect();
      restoreTimer();
      renderTimerUI();
      renderParts();
      renderCleaning();
      renderTroubleshooting();
      renderSupport();
      renderGemini();

      const initialHash = window.location.hash.replace('#', '');
      navigateTo(initialHash || 'home', false);
    } catch (err) {
      loadingEl.hidden = true;
      errorEl.hidden = false;
      errorMsg.textContent = `تعذّر تحميل ملف البيانات (${DATA_URL}). تأكد من تشغيل التطبيق عبر GitHub Pages أو خادم محلي (HTTP).`;
      console.error('Failed to load airfryer data:', err);
    }
  }

  function init() {
    setupThemeToggle();
    applyFooterCopyright();
    renderNavigation();
    setupCookingSearch();
    setupTimerEvents();
    setupInstallPrompt();
    setupOnlineStatus();
    registerServiceWorker();

    document.getElementById('btn-reset-cleaning').addEventListener('click', () => {
      state.cleaningChecked = {};
      saveJSON(STORAGE_KEYS.cleaning, state.cleaningChecked);
      renderCleaning();
      showToast('تمت إعادة ضبط قوائم التنظيف ليوم جديد ✨');
    });

    document.getElementById('btn-retry-load').addEventListener('click', loadAppData);

    window.addEventListener('hashchange', () => {
      const next = window.location.hash.replace('#', '');
      if (next && next !== state.activeView) {
        navigateTo(next, false);
      }
    });

    loadAppData();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
