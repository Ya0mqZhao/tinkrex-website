/* ============================================================
   TinkRex 8051 — page builder
   Reads window.SITE_CONTENT (see content.js) and fills in the
   page. You normally do not need to edit this file: change
   content.js instead.
   ============================================================ */
(function () {
  'use strict';

  var data = window.SITE_CONTENT;
  if (!data) { return; }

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
    return /^(https?:\/\/|mailto:)/i.test(url) ? url : '#';
  }

  function anchor(label, url, className) {
    var a = make('a', className);
    a.textContent = label == null ? '' : label;
    a.href = safeUrl(url);
    if (/^https?:/i.test(a.href)) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    return a;
  }

  /* ---- intro ---- */
  var intro = data.intro || {};
  var kicker = byId('intro-kicker');
  if (kicker) { kicker.textContent = intro.kicker || ''; }
  var title = byId('intro-title');
  if (title) { title.textContent = intro.title || ''; }

  /* ---- purpose ---- */
  var purpose = byId('purpose-body');
  if (purpose) {
    (data.purpose || []).forEach(function (paragraph) {
      purpose.appendChild(text('p', null, paragraph));
    });
  }

  /* ---- goal ---- */
  var goal = byId('goal-body');
  if (goal) { goal.textContent = data.goal || ''; }

  /* ---- achievements ---- */
  var achievements = byId('achievement-list');
  if (achievements) {
    (data.achievements || []).forEach(function (item) {
      achievements.appendChild(text('li', null, item));
    });
  }

  /* ---- newsletters ---- */
  var introLine = byId('newsletter-intro');
  if (introLine) { introLine.textContent = data.newslettersIntro || ''; }

  var newsletterList = byId('newsletter-list');
  if (newsletterList) {
    (data.newsletters || []).forEach(function (item) {
      var li = make('li');
      li.appendChild(anchor(item.date || 'Newsletter', item.url));
      newsletterList.appendChild(li);
    });
  }

  /* ---- support / donate ---- */
  var support = data.support || {};
  var donate = byId('donate-link');
  if (donate) {
    donate.href = safeUrl(support.donateUrl);
    donate.textContent = support.donateLabel || 'Donate';
    if (/^https?:/i.test(donate.href)) {
      donate.target = '_blank';
      donate.rel = 'noopener';
    }
  }

  /* ---- socials ---- */
  var socials = data.socials || {};
  var socialList = byId('social-list');
  if (socialList) {
    (socials.items || []).forEach(function (item) {
      var li = make('li');
      li.appendChild(text('span', 'social-label', (item.label || '') + ':'));
      li.appendChild(document.createTextNode(' '));
      li.appendChild(anchor(item.url, item.url));
      socialList.appendChild(li);
    });
  }

  /* ---- email ---- */
  var email = data.email || {};
  var emailLabel = byId('email-label');
  if (emailLabel) { emailLabel.textContent = email.label || 'Email:'; }
  var emailLink = byId('email-link');
  if (emailLink && email.address) {
    emailLink.href = 'mailto:' + email.address;
    emailLink.textContent = email.address;
  }
})();
