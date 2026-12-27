/* ================================================================
   main.js — Reads CONFIG and renders the entire portfolio.
   You should NOT need to edit this file.
   Edit config.js instead.
   ================================================================ */

// ── SVG Icons ────────────────────────────────────────────────────
const ICONS = {
  github:   `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.031 1.531 1.031.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.683-.103-.253-.447-1.27.097-2.646 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.376.202 2.393.1 2.646.64.699 1.028 1.592 1.028 2.683 0 3.842-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.337-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  twitter:  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  web:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  mail:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>`,
  copy:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
  location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  link:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  resume:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  arrow:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
};

// ── State ────────────────────────────────────────────────────────
let activeCategory = 'All';
let lastFocusedEl  = null;

// ── Helpers ──────────────────────────────────────────────────────
const $ = (id) => document.getElementById(id);

function esc(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function tag(items = [], limit = 0) {
  const shown = limit > 0 ? items.slice(0, limit) : items;
  const extra = limit > 0 && items.length > limit
    ? `<span class="tag tag-more">+${items.length - limit}</span>`
    : '';
  return shown.map(t => `<span class="tag">${esc(t)}</span>`).join('') + extra;
}

function initials(name) {
  return name.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

function catKey(category = '') {
  const c = category.toLowerCase();
  if (c.includes('ai') || c.includes('llm') || c.includes('rag')) return 'ai';
  if (c.includes('ml') || c.includes('data')) return 'ml';
  if (c.includes('backend') || c.includes('full')) return 'be';
  return 'default';
}

// ── Theme Switcher ───────────────────────────────────────────────
function initTheme() {
  const select = $('theme-select');
  const saved  = localStorage.getItem('portfolio-theme') || 'studio';

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (select) select.value = theme;
  };

  applyTheme(saved);
  if (select) {
    select.addEventListener('change', (e) => applyTheme(e.target.value));
  }
}

// ── Scroll Reveal Animations ─────────────────────────────────────
function initScrollReveal() {
  const sections = document.querySelectorAll('main > section:not(#hero)');
  if (!('IntersectionObserver' in window)) {
    sections.forEach(s => s.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  sections.forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
  });
}

// ── Navigation ───────────────────────────────────────────────────
function renderNav() {
  $('nav-logo').innerHTML = `<a href="#hero" class="nav-logo">${esc(CONFIG.name.split(' ')[0])}<span>.</span></a>`;

  const toggle = $('nav-toggle');
  const links  = $('nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── Hero & Highlights ────────────────────────────────────────────
function renderHero() {
  const avatarInner = CONFIG.avatar
    ? `<img src="${esc(CONFIG.avatar)}" alt="${esc(CONFIG.name)}">`
    : esc(initials(CONFIG.name));

  const statusPill = CONFIG.availability && CONFIG.availability.show
    ? `<div class="status-pill"><span class="status-dot"></span>${esc(CONFIG.availability.text)}</div>`
    : '';

  const socialBtns = [
    CONFIG.resumeUrl       && `<a href="${esc(CONFIG.resumeUrl)}"       target="_blank" rel="noopener" class="btn btn-primary">${ICONS.resume}   Resume</a>`,
    CONFIG.social.github   && `<a href="${esc(CONFIG.social.github)}"   target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.github}   GitHub</a>`,
    CONFIG.social.linkedin && `<a href="${esc(CONFIG.social.linkedin)}" target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.linkedin} LinkedIn</a>`,
    CONFIG.social.twitter  && `<a href="${esc(CONFIG.social.twitter)}"  target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.twitter}  Twitter</a>`,
    CONFIG.social.website  && `<a href="${esc(CONFIG.social.website)}"  target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.web}      Website</a>`,
  ].filter(Boolean).join('');

  $('hero').innerHTML = `
    <div class="hero-avatar">${avatarInner}</div>
    <div class="hero-text fade-up">
      ${statusPill}
      <h1>${esc(CONFIG.name)}</h1>
      <div class="role">${esc(CONFIG.role)}</div>
      <p class="tagline">${esc(CONFIG.tagline)}</p>
      <div class="hero-meta">
        ${CONFIG.location ? `<span>${ICONS.location} ${esc(CONFIG.location)}</span>` : ''}
        ${CONFIG.email    ? `<span>${ICONS.mail} ${esc(CONFIG.email)}</span>`        : ''}
      </div>
      <div class="hero-actions">${socialBtns}</div>
    </div>`;
}

function renderHighlights() {
  const el = $('highlights');
  if (!el || !Array.isArray(CONFIG.highlights) || !CONFIG.highlights.length) return;
  const accents = ['blue', 'mauve', 'teal', 'peach'];
  el.innerHTML = CONFIG.highlights.map((h, i) => `
    <div class="metric-card fade-up" data-accent="${accents[i % accents.length]}" style="animation-delay: ${i * 55}ms">
      <div class="metric-value">${esc(h.value)}</div>
      <div class="metric-label">${esc(h.label)}</div>
      <div class="metric-sub">${esc(h.sub)}</div>
    </div>`).join('');
}

// ── About ────────────────────────────────────────────────────────
function renderAbout() {
  $('about-content').innerHTML = `<p class="about-text">${esc(CONFIG.about)}</p>`;
}

// ── Skills ───────────────────────────────────────────────────────
function renderSkills() {
  const accents = ['mauve', 'teal', 'peach', 'blue', 'yellow', 'pink'];
  $('skills-grid').innerHTML = CONFIG.skills.map((g, i) => `
    <div class="card skill-card fade-up" data-accent="${accents[i % accents.length]}" style="animation-delay: ${i * 40}ms">
      <h4>${esc(g.category)}</h4>
      <div class="skill-tags">${tag(g.items)}</div>
    </div>`).join('');
}

// ── Experience ───────────────────────────────────────────────────
function renderExperience() {
  const accents = ['blue', 'teal', 'mauve'];
  $('experience-list').innerHTML = CONFIG.experience.map((e, i) => `
    <div class="card exp-card timeline-item fade-up" data-accent="${accents[i % accents.length]}">
      <div class="exp-header">
        <div class="exp-company">${esc(e.company)}</div>
        <span class="exp-period">${esc(e.period)}</span>
      </div>
      <div class="exp-role">${esc(e.role)}${e.location ? ` · ${esc(e.location)}` : ''}</div>
      <p class="exp-desc">${esc(e.description)}</p>
      ${Array.isArray(e.highlights) && e.highlights.length
        ? `<ul class="exp-highlights">${e.highlights.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>`
        : ''}
      <div class="exp-tech">${tag(e.tech)}</div>
    </div>`).join('');
}

// ── Projects (Filterable Tiles + Detail Modal) ───────────────────
function getCategories() {
  return ['All', ...new Set(CONFIG.projects.map(p => p.category).filter(Boolean))];
}

function renderProjectFilters() {
  const bar = $('project-filters');
  if (!bar) return;

  const categories = getCategories();
  bar.innerHTML = categories.map(cat => {
    const count = cat === 'All'
      ? CONFIG.projects.length
      : CONFIG.projects.filter(p => p.category === cat).length;
    const isActive = cat === activeCategory;
    const key = cat === 'All' ? 'all' : catKey(cat);
    return `
      <button
        type="button"
        class="filter-btn${isActive ? ' active' : ''}"
        data-category="${esc(cat)}"
        data-cat="${key}"
        aria-pressed="${isActive}"
      >
        ${esc(cat)} <span class="filter-count">${count}</span>
      </button>`;
  }).join('');

  bar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      renderProjectFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const grid = $('projects-grid');
  if (!grid) return;

  const indexed = CONFIG.projects.map((p, idx) => ({ ...p, _idx: idx }));
  const filtered = activeCategory === 'All'
    ? indexed
    : indexed.filter(p => p.category === activeCategory);

  grid.innerHTML = filtered.map((p, i) => {
    const summaryText = p.summary || p.description || '';
    const delay = Math.min(i * 45, 270);
    const key = catKey(p.category);
    return `
      <article class="card project-card${p.featured ? ' is-featured' : ''} fade-up" data-idx="${p._idx}" data-cat="${key}" style="animation-delay: ${delay}ms">
        <div class="project-top">
          <span class="project-category">${esc(p.category || 'Project')}</span>
          ${p.metric ? `<span class="project-metric">${esc(p.metric)}</span>` : ''}
        </div>
        <h3 class="project-name">${esc(p.name)}</h3>
        <p class="project-desc">${esc(summaryText)}</p>
        <div class="project-tech">${tag(p.tech, 4)}</div>
        <div class="project-footer">
          <button type="button" class="details-btn" data-open-idx="${p._idx}">
            Details ${ICONS.arrow}
          </button>
          <div class="project-links">
            ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener" class="icon-link" aria-label="${esc(p.name)} source code">${ICONS.github} Code</a>` : ''}
            ${p.live   ? `<a href="${esc(p.live)}"   target="_blank" rel="noopener" class="icon-link" aria-label="${esc(p.name)} live demo">${ICONS.link} Live</a>` : ''}
          </div>
        </div>
      </article>`;
  }).join('');

  // Clicking anywhere on a tile (except external links) opens the detail drawer
  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const idx = Number(card.dataset.idx);
      openProjectModal(idx, card.querySelector('.details-btn'));
    });
  });
}

function openProjectModal(idx, triggerEl = null) {
  const p     = CONFIG.projects[idx];
  const modal = $('project-modal');
  const panel = $('modal-panel');
  const body  = $('modal-body');
  if (!p || !modal || !panel || !body) return;

  lastFocusedEl = triggerEl || document.activeElement;
  panel.setAttribute('data-cat', catKey(p.category));

  const archHtml = Array.isArray(p.architecture) && p.architecture.length
    ? `
      <div class="modal-section">
        <div class="modal-label">Architecture / Pipeline</div>
        <div class="arch-flow">
          ${p.architecture.map((step, i) => `
            <span class="arch-step">${esc(step)}</span>
            ${i < p.architecture.length - 1 ? `<span class="arch-arrow" aria-hidden="true">→</span>` : ''}
          `).join('')}
        </div>
      </div>`
    : '';

  const highlightsHtml = Array.isArray(p.highlights) && p.highlights.length
    ? `
      <div class="modal-section">
        <div class="modal-label">Key Engineering Decisions &amp; Results</div>
        <ul class="modal-list">
          ${p.highlights.map(item => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </div>`
    : '';

  const linksHtml = [
    p.github && `<a href="${esc(p.github)}" target="_blank" rel="noopener" class="btn btn-primary">${ICONS.github} View Code</a>`,
    p.live   && `<a href="${esc(p.live)}"   target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.link} Live Demo</a>`,
  ].filter(Boolean).join('');

  body.innerHTML = `
    <div class="modal-meta">
      <span class="project-category">${esc(p.category || 'Project')}</span>
      ${p.metric ? `<span class="project-metric">${esc(p.metric)}</span>` : ''}
      ${p.featured ? `<span class="featured-badge">Featured</span>` : ''}
    </div>
    <h2 id="modal-title" class="modal-title">${esc(p.name)}</h2>
    <p class="modal-summary">${esc(p.summary || p.description || '')}</p>

    ${p.problem ? `
      <div class="modal-section">
        <div class="modal-label">Problem &amp; Constraints</div>
        <p class="modal-text">${esc(p.problem)}</p>
      </div>` : ''}

    ${archHtml}
    ${highlightsHtml}

    <div class="modal-section">
      <div class="modal-label">Tech Stack</div>
      <div class="project-tech">${tag(p.tech)}</div>
    </div>

    ${linksHtml
      ? `<div class="modal-actions">${linksHtml}</div>`
      : `<div class="modal-note">Repository link available on request or being cleaned up for public release.</div>`}`;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('modal-close').focus();
}

function closeProjectModal() {
  const modal = $('project-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

function bindModalEvents() {
  const closeBtn = $('modal-close');
  const backdrop = $('modal-backdrop');
  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  if (backdrop) backdrop.addEventListener('click', closeProjectModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

// ── Indie Builds & Writing ───────────────────────────────────────
function renderBuilds() {
  const grid = $('builds-grid');
  if (!grid || !Array.isArray(CONFIG.builds)) return;
  const accents = ['pink', 'peach'];
  grid.innerHTML = CONFIG.builds.map((b, i) => `
    <div class="card build-card fade-up" data-accent="${accents[i % accents.length]}">
      <div class="project-category">${esc(b.badge)}</div>
      <h3 class="project-name">${esc(b.name)}</h3>
      <p class="project-desc">${esc(b.description)}</p>
      <div class="project-tech">${tag(b.tech)}</div>
      ${b.link ? `<a href="${esc(b.link)}" target="_blank" rel="noopener" class="details-btn build-link">${esc(b.linkLabel || 'Learn more')} ${ICONS.arrow}</a>` : ''}
    </div>`).join('');
}

// ── Certifications & Memberships ─────────────────────────────────
function renderCertifications() {
  const grid = $('cert-grid');
  if (!grid || !Array.isArray(CONFIG.certifications)) return;
  grid.innerHTML = CONFIG.certifications.map(c => `
    <div class="card cert-card fade-up" data-accent="yellow">
      <div class="cert-main">
        <div class="cert-name">${esc(c.name)}</div>
        <div class="cert-issuer">${esc(c.issuer)}</div>
      </div>
      <span class="exp-period">${esc(c.year)}</span>
    </div>`).join('');
}

// ── Education ────────────────────────────────────────────────────
function renderEducation() {
  const accents = ['teal', 'blue', 'mauve'];
  $('education-list').innerHTML = CONFIG.education.map((e, i) => `
    <div class="card edu-card fade-up" data-accent="${accents[i % accents.length]}">
      <div class="exp-header">
        <div class="exp-company">${esc(e.institution)}</div>
        <span class="exp-period">${esc(e.period)}</span>
      </div>
      <div class="exp-role">${esc(e.degree)}</div>
    </div>`).join('');
}

// ── Contact ──────────────────────────────────────────────────────
function renderContact() {
  const links = [
    CONFIG.email           && `<a href="mailto:${esc(CONFIG.email)}" class="btn btn-primary">${ICONS.mail} Send Email</a>`,
    CONFIG.email           && `<button type="button" id="copy-email-btn" class="btn btn-ghost">${ICONS.copy} Copy Email</button>`,
    CONFIG.resumeUrl       && `<a href="${esc(CONFIG.resumeUrl)}" target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.resume} Resume</a>`,
    CONFIG.social.github   && `<a href="${esc(CONFIG.social.github)}" target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.github} GitHub</a>`,
    CONFIG.social.linkedin && `<a href="${esc(CONFIG.social.linkedin)}" target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.linkedin} LinkedIn</a>`,
  ].filter(Boolean).join('');

  $('contact-content').innerHTML = `
    <p>Available immediately for full-time fresher roles across Applied ML, AI Engineering, Data Science, and Python Backend Engineering — remote or Kolkata/India-based. Happy to talk systems, roles, or collaborations.</p>
    <div class="contact-links">${links}</div>`;

  const copyBtn = $('copy-email-btn');
  if (copyBtn && CONFIG.email) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.email);
        copyBtn.innerHTML = `${ICONS.check} Copied`;
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.innerHTML = `${ICONS.copy} Copy Email`;
          copyBtn.classList.remove('copied');
        }, 2000);
      } catch {
        const input = document.createElement('input');
        input.value = CONFIG.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        copyBtn.innerHTML = `${ICONS.check} Copied`;
        setTimeout(() => { copyBtn.innerHTML = `${ICONS.copy} Copy Email`; }, 2000);
      }
    });
  }
}

// ── Footer ───────────────────────────────────────────────────────
function renderFooter() {
  $('footer-name').textContent = CONFIG.name;
  $('footer-year').textContent = new Date().getFullYear();
}

// ── Init ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderNav();
  renderHero();
  renderHighlights();
  renderAbout();
  renderSkills();
  renderExperience();
  renderProjectFilters();
  renderProjects();
  bindModalEvents();
  renderBuilds();
  renderCertifications();
  renderEducation();
  renderContact();
  renderFooter();
  initScrollReveal();

  document.title = `${CONFIG.name} — ${CONFIG.role}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && CONFIG.tagline) metaDesc.setAttribute('content', CONFIG.tagline);
});