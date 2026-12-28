/**
 * Ezhilarasan U / ezsnapps Portfolio — Raw Vanilla JavaScript (Zero Frameworks)
 * Powers theme switching, data-driven rendering, category filtering,
 * accessible <dialog> case studies, live scroll ruler, IST clock,
 * copy-to-clipboard actions, contact form, and print-ready CV export.
 */

(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const THEME_KEY = 'ezsn-portfolio-theme';
  let activeCategory = 'all';
  let activeView = 'grid';
  let activeProjectId = null;

  /* ----------------------------------------------------------------------
   * Utilities
   * -------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ----------------------------------------------------------------------
   * Theme Switcher (Light / Dark)
   * -------------------------------------------------------------------- */
  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', isDark ? '#121316' : '#f4f3ef');
    }

    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current);

    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.add('theme-transition');
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
      setTimeout(() => document.documentElement.classList.remove('theme-transition'), 380);
    });
  }

  /* ----------------------------------------------------------------------
   * Data-Driven Section Rendering
   * -------------------------------------------------------------------- */
  function renderKPIs() {
    const grid = document.getElementById('kpi-grid');
    if (!grid) return;

    grid.innerHTML = data.metrics
      .map(
        (m) => `
        <div class="kpi-cell">
          <span class="kpi-value">${escapeHtml(m.value)}</span>
          <span class="kpi-label mono">${escapeHtml(m.label)}</span>
          <span class="kpi-note">${escapeHtml(m.note)}</span>
        </div>`
      )
      .join('');
  }

  const allDialogProjects = [
    ...(data.enterpriseProjects || []),
    ...(data.projects || [])
  ];

  function renderEnterprise() {
    const grid = document.getElementById('enterprise-grid');
    if (!grid || !data.enterpriseProjects) return;

    grid.innerHTML = data.enterpriseProjects
      .map(
        (p) => `
        <article class="enterprise-row reveal" style="--card-accent: ${escapeHtml(p.accent)}" data-project-id="${escapeHtml(p.id)}">
          <button
            type="button"
            class="enterprise-row-media"
            data-open-project="${escapeHtml(p.id)}"
            aria-label="Inspect ${escapeHtml(p.name)} case study"
          >
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)} architecture schematic" loading="lazy">
          </button>

          <div class="enterprise-row-body">
            <div class="enterprise-row-meta">
              <span class="index-badge index-badge--sm mono" style="--badge-color: ${escapeHtml(p.accent)}">${escapeHtml(p.index)}</span>
              <span class="enterprise-row-org mono">TOCODE TECHNOLOGIES · ${escapeHtml(p.status)}</span>
            </div>

            <h3 class="enterprise-row-title">
              <button type="button" class="enterprise-title-btn" data-open-project="${escapeHtml(p.id)}">
                ${escapeHtml(p.name)}
              </button>
            </h3>

            <p class="enterprise-row-summary">${escapeHtml(p.summary)}</p>

            <div class="enterprise-row-impact mono">${escapeHtml(p.metric)}</div>

            <div class="enterprise-chips">
              ${p.stack.slice(0, 4).map((s) => `<span class="enterprise-chip mono">${escapeHtml(s)}</span>`).join('')}
            </div>

            <div class="enterprise-row-actions">
              <button type="button" class="btn btn-primary mono enterprise-cta" data-open-project="${escapeHtml(p.id)}">
                VIEW CASE STUDY <span aria-hidden="true">→</span>
              </button>
              ${p.url && !p.url.includes('linkedin.com') ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary mono enterprise-cta">LIVE SITE ↗</a>` : ''}
            </div>
          </div>
        </article>`
      )
      .join('');
  }

  function renderCredentials() {
    const eduEl = document.getElementById('education-list');
    if (eduEl && data.education) {
      eduEl.innerHTML = data.education
        .map(
          (e) => `
          <div class="cred-row">
            <span class="cred-period mono">${escapeHtml(e.period)}</span>
            <h3 class="cred-title">${escapeHtml(e.degree)}</h3>
            <p class="cred-sub">${escapeHtml(e.school)}</p>
          </div>`
        )
        .join('');
    }

    const certEl = document.getElementById('cert-list');
    if (certEl && data.certifications) {
      certEl.innerHTML = data.certifications
        .map(
          (c) => `
          <div class="cred-row">
            <span class="cred-period mono">${escapeHtml(c.year)}</span>
            <h3 class="cred-title">${escapeHtml(c.title)}</h3>
            <p class="cred-sub">${escapeHtml(c.detail)}</p>
          </div>`
        )
        .join('');
    }
  }

  function renderHighlights() {
    const grid = document.getElementById('highlights-grid');
    if (!grid) return;

    grid.innerHTML = data.highlights
      .map(
        (item) => `
        <article class="highlight-cell reveal">
          <span class="highlight-num mono">${escapeHtml(item.index)}</span>
          <h3 class="highlight-title">${escapeHtml(item.title)}</h3>
          <p class="highlight-desc">${escapeHtml(item.description)}</p>
        </article>`
      )
      .join('');
  }

  function renderFilters() {
    const bar = document.getElementById('filter-bar');
    if (!bar) return;

    bar.innerHTML = data.categories
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${cat.id === activeCategory}"
          class="filter-btn mono${cat.id === activeCategory ? ' is-active' : ''}"
          data-filter="${escapeHtml(cat.id)}"
        >${escapeHtml(cat.label)}</button>`
      )
      .join('');

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-filter');
      bar.querySelectorAll('.filter-btn').forEach((b) => {
        const isSelected = b.getAttribute('data-filter') === activeCategory;
        b.classList.toggle('is-active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });
      renderProjects();
    });

    document.querySelectorAll('.view-btn[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeView = btn.getAttribute('data-view');
        document.querySelectorAll('.view-btn[data-view]').forEach((b) => {
          const selected = b.getAttribute('data-view') === activeView;
          b.classList.toggle('is-active', selected);
          b.setAttribute('aria-pressed', String(selected));
        });
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const countEl = document.getElementById('visible-count');
    if (!grid) return;

    const list =
      activeCategory === 'all'
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    if (countEl) {
      countEl.textContent = String(list.length).padStart(2, '0');
    }

    grid.classList.toggle('is-list', activeView === 'list');

    if (activeView === 'list') {
      grid.innerHTML = list
        .map(
          (project) => `
          <article class="project-list-row" data-project-id="${escapeHtml(project.id)}">
            <span class="index-badge index-badge--sm mono" style="--badge-color: ${escapeHtml(project.accent)}">${escapeHtml(project.index)}</span>
            <button type="button" class="project-list-title" data-open-project="${escapeHtml(project.id)}">
              ${escapeHtml(project.name)}
            </button>
            <p class="project-list-desc">${escapeHtml(project.summary)}</p>
            <div class="project-list-actions">
              <span class="project-list-status mono">${escapeHtml(project.metric)}</span>
              <a
                href="${escapeHtml(project.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="mini-copy-btn mono"
                aria-label="Open ${escapeHtml(project.name)} live site"
              >OPEN ↗</a>
            </div>
          </article>`
        )
        .join('');
      return;
    }

    grid.innerHTML = list
      .map((project) => {
        const isSoon = project.status === 'COMING SOON';
        return `
        <article class="project-card" style="--card-accent: ${escapeHtml(project.accent)}" data-project-id="${escapeHtml(project.id)}">
          <div class="project-card-top">
            <span class="index-badge index-badge--sm mono" style="--badge-color: ${escapeHtml(project.accent)}">${escapeHtml(project.index)}</span>
            <span class="project-status mono${isSoon ? ' project-status--soon' : ''}">${escapeHtml(project.status)}</span>
          </div>

          <button
            type="button"
            class="project-media-btn"
            data-open-project="${escapeHtml(project.id)}"
            aria-label="Inspect ${escapeHtml(project.name)} details"
          >
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.name)} preview" loading="lazy">
          </button>

          <div class="project-body">
            <h3 class="project-title">
              <button type="button" class="project-title-btn" data-open-project="${escapeHtml(project.id)}">
                ${escapeHtml(project.name)}
              </button>
            </h3>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
          </div>

          <div class="project-card-foot">
            <button type="button" class="card-action-btn mono" data-open-project="${escapeHtml(project.id)}">
              DETAILS
            </button>
            <a
              href="${escapeHtml(project.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="card-ext-link card-ext-link--strong mono"
              aria-label="Open ${escapeHtml(project.name)} live app"
            >OPEN APP ↗</a>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderStack() {
    const grid = document.getElementById('stack-grid');
    if (!grid) return;

    grid.innerHTML = data.stack
      .map(
        (col) => `
        <div class="stack-col reveal">
          <div class="stack-col-head">
            <h3 class="stack-col-title">${escapeHtml(col.title)}</h3>
            <span class="stack-col-idx mono">${escapeHtml(col.index)}</span>
          </div>
          <div class="stack-tags">
            ${col.items.map((item) => `<span class="stack-tag">${escapeHtml(item)}</span>`).join('')}
          </div>
        </div>`
      )
      .join('');
  }

  function renderGuides() {
    const list = document.getElementById('guides-list');
    if (!list || !data.guides) return;

    list.innerHTML = data.guides
      .map(
        (g) => `
        <li class="guide-row">
          <span class="guide-tag mono">${escapeHtml(g.product)}</span>
          <a href="${escapeHtml(g.url)}" target="_blank" rel="noopener noreferrer" class="guide-link">
            ${escapeHtml(g.title)} ↗
          </a>
          <span class="guide-meta mono">${escapeHtml(g.readTime)}</span>
        </li>`
      )
      .join('');
  }

  function renderTimeline() {
    const list = document.getElementById('timeline-list');
    if (!list) return;

    list.innerHTML = data.timeline
      .map(
        (entry) => `
        <article class="timeline-row reveal">
          <div class="timeline-period mono">${escapeHtml(entry.period)}</div>
          <div>
            <h3 class="timeline-title">${escapeHtml(entry.title)}</h3>
            <p class="timeline-org mono">${escapeHtml(entry.org)}</p>
            <p class="timeline-detail">${escapeHtml(entry.detail)}</p>
          </div>
        </article>`
      )
      .join('');
  }

  /* ----------------------------------------------------------------------
   * Case Study <dialog> Modal
   * -------------------------------------------------------------------- */
  function initDialog() {
    const dialog = document.getElementById('case-dialog');
    const body = document.getElementById('dialog-body');
    const badge = document.getElementById('dialog-badge');
    const cat = document.getElementById('dialog-category');
    const closeBtn = document.getElementById('dialog-close');
    const prevBtn = document.getElementById('dialog-prev');
    const nextBtn = document.getElementById('dialog-next');

    if (!dialog || !body) return;

    function populateProject(id) {
      const idx = allDialogProjects.findIndex((p) => p.id === id);
      if (idx === -1) return false;
      const p = allDialogProjects[idx];
      activeProjectId = p.id;

      badge.textContent = p.index;
      badge.style.setProperty('--badge-color', p.accent);
      cat.textContent = `${p.categoryLabel} · ${p.status}`;

      const repoButton = p.repoUrl
        ? `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary mono">SOURCE CODE ↗</a>`
        : '';

      const isEnterprise = p.category === 'enterprise';
      const hasLiveProduct = p.url && !p.url.includes('linkedin.com');
      const primaryCta = isEnterprise
        ? `${hasLiveProduct ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary mono">VISIT PRODUCT ↗</a>` : ''}<a href="#contact" class="btn ${hasLiveProduct ? 'btn-secondary' : 'btn-primary'} mono" id="dialog-discuss-btn">DISCUSS IN INTERVIEW →</a>`
        : `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary mono">LAUNCH LIVE APP ↗</a>`;

      body.innerHTML = `
        <div class="dialog-hero">
          <div class="dialog-hero-img">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)} schematic">
          </div>
          <div class="dialog-hero-meta">
            <div>
              <h2 class="dialog-title" id="dialog-title">${escapeHtml(p.name)}</h2>
              <p class="dialog-summary">${escapeHtml(p.description)}</p>
            </div>
            <div class="dialog-facts">
              <div>
                <span class="dialog-fact-label mono">ROLE</span>
                <span class="dialog-fact-val">${escapeHtml(p.role)}</span>
              </div>
              <div>
                <span class="dialog-fact-label mono">KEY METRIC</span>
                <span class="dialog-fact-val mono">${escapeHtml(p.metric)}</span>
              </div>
              <div>
                <span class="dialog-fact-label mono">TIMELINE / STATUS</span>
                <span class="dialog-fact-val mono">${escapeHtml(p.status)}</span>
              </div>
              <div>
                <span class="dialog-fact-label mono">${isEnterprise ? 'ORGANIZATION' : 'LIVE URL'}</span>
                <span class="dialog-fact-val mono">${escapeHtml(isEnterprise ? 'TOCODE TECHNOLOGIES PRIVATE LIMITED' : p.url.replace(/^https?:\/\//, ''))}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="dialog-impact">
          ${p.impact
            .map(
              (m) => `
              <div class="dialog-impact-cell">
                <span class="dialog-impact-val">${escapeHtml(m.value)}</span>
                <span class="dialog-impact-lbl mono">${escapeHtml(m.label)}</span>
              </div>`
            )
            .join('')}
        </div>

        <div class="dialog-content-grid">
          <div class="dialog-panel">
            <h3 class="dialog-h3 mono">PROBLEM</h3>
            <p class="dialog-p">${escapeHtml(p.problem)}</p>
            <h3 class="dialog-h3 mono">ARCHITECTURE &amp; SOLUTION</h3>
            <p class="dialog-p">${escapeHtml(p.solution)}</p>
            <div class="dialog-tags">
              ${p.stack.map((s) => `<span class="dialog-tag mono">${escapeHtml(s)}</span>`).join('')}
            </div>
          </div>
          <div class="dialog-panel">
            <h3 class="dialog-h3 mono">KEY DELIVERABLES</h3>
            <ul class="dialog-features">
              ${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="dialog-actions">
          ${primaryCta}
          ${repoButton}
        </div>`;

      const discussBtn = body.querySelector('#dialog-discuss-btn');
      if (discussBtn) discussBtn.addEventListener('click', closeDialog);

      body.scrollTop = 0;
      return true;
    }

    function openProject(id) {
      if (!populateProject(id)) return;
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      document.body.style.overflow = 'hidden';
    }

    function closeDialog() {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }

    function stepProject(delta) {
      const idx = allDialogProjects.findIndex((p) => p.id === activeProjectId);
      if (idx === -1) return;
      const nextIdx = (idx + delta + allDialogProjects.length) % allDialogProjects.length;
      populateProject(allDialogProjects[nextIdx].id);
    }

    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-project]');
      if (openBtn) {
        openProject(openBtn.getAttribute('data-open-project'));
      }
    });

    closeBtn.addEventListener('click', closeDialog);
    prevBtn.addEventListener('click', () => stepProject(-1));
    nextBtn.addEventListener('click', () => stepProject(1));

    // Light dismiss on backdrop click
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeDialog();
    });

    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
    });

    // Keyboard prev/next navigation when modal is open
    document.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') stepProject(-1);
      if (e.key === 'ArrowRight') stepProject(1);
    });
  }

  /* ----------------------------------------------------------------------
   * Active Navigation Spy
   * -------------------------------------------------------------------- */
  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav-section]'));
    const sections = Array.from(document.querySelectorAll('section[data-section]'));

    function updateActive() {
      let currentId = sections[0]?.getAttribute('data-section') || 'profile';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160) {
          currentId = sec.getAttribute('data-section');
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-nav-section') === currentId);
      });
    }

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateActive();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateActive, { passive: true });
    updateActive();
  }

  /* ----------------------------------------------------------------------
   * Mobile Menu & Print CV
   * -------------------------------------------------------------------- */
  function initInteractions() {
    const menuBtn = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', () => {
        const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', String(!expanded));
        menuBtn.textContent = expanded ? 'MENU' : 'CLOSE';
        mobileNav.hidden = expanded;
      });
      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.textContent = 'MENU';
          mobileNav.hidden = true;
        });
      });
    }
  }

  /* ----------------------------------------------------------------------
   * Subtle Scroll Reveal (Respects Reduced Motion)
   * -------------------------------------------------------------------- */
  function initReveal() {
    const targets = document.querySelectorAll('.reveal');
    const bars = document.querySelectorAll('.section-bar');
    if (!targets.length && !bars.length) return;

    // Assign gentle sibling stagger inside grid containers
    document.querySelectorAll('.enterprise-grid, .highlights-grid, .stack-grid, .timeline-list').forEach((grid) => {
      Array.from(grid.querySelectorAll('.reveal')).forEach((el, idx) => {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 55, 220)}ms`);
      });
    });

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      bars.forEach((bar) => bar.classList.add('is-drawn'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains('section-bar')) {
              entry.target.classList.add('is-drawn');
            } else {
              entry.target.classList.add('is-visible');
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    bars.forEach((bar) => observer.observe(bar));
  }

  /* ----------------------------------------------------------------------
   * Boot
   * -------------------------------------------------------------------- */
  function init() {
    initTheme();
    renderKPIs();
    renderEnterprise();
    renderHighlights();
    renderFilters();
    renderProjects();
    renderStack();
    renderTimeline();
    renderCredentials();
    renderGuides();
    initDialog();
    initScrollSpy();
    initInteractions();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
