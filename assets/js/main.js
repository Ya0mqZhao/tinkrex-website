/* ==========================================================================
   TinkRex 8051 — page builder
   Reads window.SITE_CONTENT (see content.js) and fills in the lists.
   You normally do not need to edit this file: change content.js instead.
   ========================================================================== */
(function () {
  'use strict';

  var data = window.SITE_CONTENT;
  if (!data) { return; }

  var ICONS = {
    instagram: `<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='3' width='18' height='18' rx='5'/><circle cx='12' cy='12' r='4'/><circle cx='17.2' cy='6.9' r='0.9' fill='currentColor' stroke='none'/></svg>`,
    tiktok: `<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'><path d='M14 4v10.5a3.5 3.5 0 1 1-3-3.46'/><path d='M14 4c.6 2.2 2.2 3.6 4.4 3.9'/></svg>`,
    trophy: `<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'><path d='M8 4h8v5a4 4 0 0 1-8 0V4Z'/><path d='M8 5H5.5a2.5 2.5 0 0 0 2.5 4'/><path d='M16 5h2.5a2.5 2.5 0 0 1-2.5 4'/><path d='M12 13v4'/><path d='M9 20h6'/></svg>`,
    mail: `<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='5' width='18' height='14' rx='2'/><path d='m3.5 7 8.5 6 8.5-6'/></svg>`,
    link: `<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1'/></svg>`,
    arrow: `<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M7 17 17 7'/><path d='M8 7h9v9'/></svg>`
  };

  function byId(id) { return document.getElementById(id); }
  function make(tag, className) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    return node;
  }
  function text(tag, className, value) {
    var node = make(tag, className);
    node.textContent = value == null ? '' : value;
    return node;
  }
  function safeUrl(value) {
    var url = String(value || '').trim();
    return /^(https?:\/\/|mailto:|#|\/)/i.test(url) ? url : '#';
  }
  function isExternal(url) { return /^https?:/i.test(url); }
  function icon(name) {
    var span = make('span', 'icon');
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = ICONS[name] || ICONS.link;
    return span;
  }

  /* ---------- hero ---------- */
  var hero = data.hero || {};
  var kicker = byId('hero-kicker');
  if (kicker) { kicker.textContent = hero.kicker || ''; }
  var title = byId('hero-title');
  if (title) { title.textContent = hero.title || ''; }
  var accent = byId('hero-accent');
  if (accent) { accent.textContent = hero.accent || ''; }
  var blurb = byId('hero-blurb');
  if (blurb) { blurb.textContent = hero.blurb || ''; }

  var primary = byId('hero-primary');
  if (primary && hero.primaryCta) {
    primary.textContent = hero.primaryCta.label || 'Read more';
    primary.href = safeUrl(hero.primaryCta.href);
  }
  var secondary = byId('hero-secondary');
  if (secondary && hero.secondaryCta) {
    secondary.textContent = hero.secondaryCta.label || 'Learn more';
    secondary.href = safeUrl(hero.secondaryCta.href);
  }

  /* ---------- stats ---------- */
  var statList = byId('stat-list');
  if (statList) {
    (data.stats || []).forEach(function (stat) {
      var li = make('li', 'stat');
      li.appendChild(text('span', 'stat-value', stat.value));
      li.appendChild(text('span', 'stat-label', stat.label));
      statList.appendChild(li);
    });
  }

  /* ---------- purpose ---------- */
  var purposeList = byId('purpose-list');
  if (purposeList) {
    (data.purpose || []).forEach(function (paragraph, index) {
      var card = make('p', 'purpose-item');
      card.appendChild(text('span', 'purpose-num', String(index + 1).padStart(2, '0')));
      card.appendChild(text('span', 'purpose-text', paragraph));
      purposeList.appendChild(card);
    });
  }

  /* ---------- goal ---------- */
  var goalCopy = byId('goal-copy');
  if (goalCopy) { goalCopy.textContent = data.goal || ''; }

  /* ---------- achievements ---------- */
  var achievementList = byId('achievement-list');
  if (achievementList) {
    (data.achievements || []).forEach(function (item) {
      var li = make('li', 'timeline-item');
      li.appendChild(text('span', 'timeline-year', item.year));
      var body = make('div', 'timeline-body');
      body.appendChild(text('h3', null, item.title));
      if (item.detail) { body.appendChild(text('p', null, item.detail)); }
      li.appendChild(body);
      achievementList.appendChild(li);
    });
  }

  /* ---------- newsletters ---------- */
  var newsletterGrid = byId('newsletter-list');
  if (newsletterGrid) {
    (data.newsletters || []).forEach(function (item) {
      var card = make('a', 'newsletter');
      card.href = safeUrl(item.url);
      if (isExternal(card.href)) {
        card.target = '_blank';
        card.rel = 'noopener';
      }
      card.appendChild(text('span', 'newsletter-date', item.date));
      card.appendChild(text('span', 'newsletter-title', item.title || 'Team newsletter'));
      var go = make('span', 'newsletter-go');
      go.appendChild(document.createTextNode('Open in Google Docs '));
      go.appendChild(icon('arrow'));
      card.appendChild(go);
      newsletterGrid.appendChild(card);
    });
    if (!newsletterGrid.children.length) {
      newsletterGrid.appendChild(text('p', 'empty', 'No newsletters posted yet. Check back soon.'));
    }
  }

  /* ---------- socials + links ---------- */
  var socialList = byId('social-list');
  if (socialList) {
    (data.socials || []).forEach(function (item) {
      var link = make('a', 'social');
      link.href = safeUrl(item.url);
      if (isExternal(link.href)) {
        link.target = '_blank';
        link.rel = 'noopener';
      }
      link.appendChild(icon(item.icon));
      var body = make('span', 'social-text');
      body.appendChild(text('strong', null, item.name));
      if (item.handle) { body.appendChild(text('small', null, item.handle)); }
      link.appendChild(body);
      var arrow = icon('arrow');
      arrow.className = 'icon social-arrow';
      link.appendChild(arrow);
      socialList.appendChild(link);
    });
  }

  var links = data.links || {};
  var donate = byId('donate-link');
  if (donate) {
    donate.href = safeUrl(links.donate);
    donate.textContent = links.donateLabel || 'Donate';
    if (isExternal(donate.href)) {
      donate.target = '_blank';
      donate.rel = 'noopener';
    }
  }

  var email = byId('email-link');
  if (email && links.email) {
    email.href = 'mailto:' + links.email;
    email.textContent = links.email;
  }

  /* ---------- footer year ---------- */
  var year = byId('year');
  if (year) { year.textContent = '© ' + new Date().getFullYear(); }

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = byId('site-nav');
  function closeMenu() {
    if (!nav || !toggle) { return; }
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') { closeMenu(); }
    });
  }

  /* ---------- highlight the section you are reading ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var sections = {};
    navLinks.forEach(function (link) {
      sections[link.getAttribute('href').slice(1)] = link;
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        navLinks.forEach(function (link) { link.classList.remove('is-active'); });
        var active = sections[entry.target.id];
        if (active) { active.classList.add('is-active'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(sections).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) { observer.observe(section); }
    });
  }
})();
