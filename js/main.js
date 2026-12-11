/* Behaviour adapted from bchiang7/v4 (MIT License, (c) 2018 Brittany Chiang) */
(function () {
  'use strict';

  var C = window.CONTENT;
  var root = document.getElementById('root');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var PAGE = document.body.getAttribute('data-page') || 'home'; // home | blog | post
  var IS_HOME = PAGE === 'home';
  var POSTS = (window.POSTS || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : -1;
  });

  var NAV_DELAY = 1000;
  var LOADER_DELAY = 2000;
  var GRID_LIMIT = 6;

  /* ---------- Icons ---------- */

  var LETTER_D =
    'M27,30.3 L37,30.3 C46,30.3 51,36.5 51,45.65 C51,54.8 46,61 37,61 L27,61 Z ' +
    'M32.1,34.8 L32.1,56.5 L36.8,56.5 C42.8,56.5 45.8,52.3 45.8,45.65 C45.8,39 42.8,34.8 36.8,34.8 Z';

  function feather(title, inner, strokeWidth) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
      (strokeWidth || 2) +
      '" stroke-linecap="round" stroke-linejoin="round" class="feather"><title>' +
      title +
      '</title>' +
      inner +
      '</svg>'
    );
  }

  var ICONS = {
    GitHub: feather(
      'GitHub',
      '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>'
    ),
    Linkedin: feather(
      'LinkedIn',
      '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>'
    ),
    Twitter: feather(
      'Twitter',
      '<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>'
    ),
    Instagram: feather(
      'Instagram',
      '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>'
    ),
    Codepen: feather(
      'CodePen',
      '<polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon><line x1="12" y1="22" x2="12" y2="15.5"></line><polyline points="22 8.5 12 15.5 2 8.5"></polyline><polyline points="2 15.5 12 8.5 22 15.5"></polyline><line x1="12" y1="2" x2="12" y2="8.5"></line>'
    ),
    DevTo: feather(
      'DEV Community',
      '<rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect><text x="12" y="14.6" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="700" fill="currentColor" stroke="none">DEV</text>'
    ),
    StackOverflow: feather(
      'Stack Overflow',
      '<polyline points="4 14 4 21 19 21 19 14"></polyline><line x1="7.5" y1="17.5" x2="15.5" y2="17.5"></line><line x1="7.8" y1="13.8" x2="15.6" y2="15.4"></line><line x1="8.7" y1="9.9" x2="16" y2="13.2"></line><line x1="10.8" y1="6.3" x2="17" y2="11.2"></line><line x1="14" y1="3" x2="18.6" y2="9.4"></line>'
    ),
    External: feather(
      'External Link',
      '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>'
    ),
    Folder: feather(
      'Folder',
      '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>',
      1
    ),
    Bookmark: feather(
      'Bookmark',
      '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>',
      1
    ),
    Hex:
      '<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 84 96"><title>Hexagon</title><g transform="translate(-8, -2)"><g transform="translate(11, 5)"><polygon stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" points="39 0 0 22 0 67 39 90 78 68 78 23" fill="currentColor"/></g></g></svg>',
    Logo:
      '<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 84 96"><title>Logo</title><g transform="translate(-8, -2)"><g transform="translate(11, 5)"><polygon stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" points="39 0 0 22 0 67 39 90 78 68 78 23"/><path d="' +
      LETTER_D +
      '" fill="currentColor" fill-rule="evenodd"/></g></g></svg>',
    Loader:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><title>Loader Logo</title><g><g class="loader-letter" transform="translate(11, 5)"><path d="' +
      LETTER_D +
      '" fill="currentColor" fill-rule="evenodd"/></g><path class="loader-hex" pathLength="1" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M 50, 5 L 11, 27 L 11, 72 L 50, 95 L 89, 73 L 89, 28 z"/></g></svg>',
  };

  /* ---------- Helpers ---------- */

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }
  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  // Mimics react-transition-group's <CSSTransition classNames={name}> "enter" phase
  function enter(el, name, delay) {
    if (!el) return;
    if (reducedMotion) {
      el.classList.remove('pre');
      return;
    }
    el.classList.add(name + '-enter');
    el.classList.remove('pre');
    if (delay) el.style.transitionDelay = delay + 'ms';
    void el.offsetWidth; // force reflow so the transition runs
    el.classList.add(name + '-enter-active');
    setTimeout(function () {
      el.classList.remove(name + '-enter', name + '-enter-active');
      el.style.transitionDelay = '';
    }, LOADER_DELAY + (delay || 0));
  }

  /* ---------- Templates ---------- */

  function socialItems() {
    return C.socialMedia
      .map(function (s) {
        return (
          '<li><a href="' + esc(s.url) + '" aria-label="' + esc(s.name) + '">' +
          (ICONS[s.name] || '') +
          '</a></li>'
        );
      })
      .join('');
  }

  // Section links (#about) need to point back at the home page from other pages
  function navUrl(url) {
    return !IS_HOME && url.charAt(0) === '#' ? 'index.html' + url : url;
  }

  function navTemplate() {
    var links = C.navLinks
      .map(function (l) {
        return '<li class="pre"><a href="' + esc(navUrl(l.url)) + '">' + esc(l.name) + '</a></li>';
      })
      .join('');
    var sideLinks = C.navLinks
      .map(function (l) {
        return '<li><a href="' + esc(navUrl(l.url)) + '">' + esc(l.name) + '</a></li>';
      })
      .join('');

    return (
      '<header class="site-header"><nav class="site-nav">' +
      '<div class="logo pre" tabindex="-1"><a href="index.html" aria-label="home">' +
      '<div class="hex-container">' + ICONS.Hex + '</div>' +
      '<div class="logo-container">' + ICONS.Logo + '</div>' +
      '</a></div>' +
      '<div class="nav-links"><ol>' + links + '</ol>' +
      '<div class="resume-wrap pre"><a class="resume-button btn-small" href="' + esc(C.resume) +
      '" target="_blank" rel="noopener noreferrer">Resume</a></div></div>' +
      '<div class="menu pre"><div class="menu-wrapper">' +
      '<button class="hamburger" aria-label="Menu" aria-expanded="false">' +
      '<div class="ham-box"><div class="ham-box-inner"></div></div></button>' +
      '<aside class="sidebar" aria-hidden="true" tabindex="-1"><nav><ol>' + sideLinks + '</ol>' +
      '<a href="' + esc(C.resume) + '" class="resume-link btn-big">Resume</a></nav></aside>' +
      '</div></div>' +
      '</nav></header>'
    );
  }

  function heroTemplate() {
    var h = C.hero;
    var items = [
      '<h1>' + esc(h.intro) + '</h1>',
      '<h2 class="big-heading">' + esc(C.name) + '.</h2>',
      '<h3 class="big-heading">' + esc(h.tagline) + '</h3>',
      '<p>' + h.description + '</p>',
      '<a class="email-link btn-big" href="' + esc(h.cta.url) + '">' + esc(h.cta.text) + '</a>',
    ];
    return (
      '<section class="hero">' +
      items
        .map(function (item) {
          return '<div class="hero-item pre">' + item + '</div>';
        })
        .join('') +
      '</section>'
    );
  }

  function aboutTemplate() {
    var a = C.about;
    return (
      '<section id="about" class="about" data-sr>' +
      '<h2 class="numbered-heading">' + esc(a.title) + '</h2>' +
      '<div class="inner"><div class="about-text"><div>' +
      a.paragraphs
        .map(function (p) {
          return '<p>' + p + '</p>';
        })
        .join('') +
      '</div><ul class="skills-list">' +
      a.skills
        .map(function (s) {
          return '<li>' + esc(s) + '</li>';
        })
        .join('') +
      '</ul></div>' +
      '<div class="about-pic"><div class="wrapper"><img class="img" src="' + esc(a.photo) +
      '" width="500" height="500" alt="Headshot" /></div></div>' +
      '</div></section>'
    );
  }

  function jobsTemplate() {
    var j = C.jobs;
    var tabs = j.items
      .map(function (job, i) {
        return (
          '<button class="tab-button' + (i === 0 ? ' active' : '') + '" id="tab-' + i +
          '" role="tab" tabindex="' + (i === 0 ? '0' : '-1') + '" aria-selected="' + (i === 0) +
          '" aria-controls="panel-' + i + '"><span>' + esc(job.company) + '</span></button>'
        );
      })
      .join('');
    var panels = j.items
      .map(function (job, i) {
        return (
          '<div class="tab-panel" id="panel-' + i + '" role="tabpanel" tabindex="' +
          (i === 0 ? '0' : '-1') + '" aria-labelledby="tab-' + i + '" aria-hidden="' + (i !== 0) + '"' +
          (i !== 0 ? ' hidden' : '') + '>' +
          '<h3><span>' + esc(job.title) + '</span><span class="company">&nbsp;@&nbsp;' +
          '<a href="' + esc(job.url) + '" class="inline-link">' + esc(job.company) + '</a></span></h3>' +
          '<p class="range">' + esc(job.range) + '</p>' +
          '<div><ul>' +
          job.bullets
            .map(function (b) {
              return '<li>' + b + '</li>';
            })
            .join('') +
          '</ul></div></div>'
        );
      })
      .join('');

    return (
      '<section id="jobs" class="jobs" data-sr>' +
      '<h2 class="numbered-heading">' + esc(j.title) + '</h2>' +
      '<div class="inner">' +
      '<div class="tab-list" role="tablist" aria-label="Job tabs">' + tabs +
      '<div class="tab-highlight"></div></div>' +
      '<div class="tab-panels">' + panels + '</div>' +
      '</div></section>'
    );
  }

  function featuredTemplate() {
    var f = C.featured;
    var items = f.items
      .map(function (p, i) {
        var href = p.external || p.github || '#';
        return (
          '<li class="featured-project" data-sr data-sr-delay="' + i * 100 + '">' +
          '<div class="project-content"><div>' +
          '<p class="project-overline">Featured Project</p>' +
          '<h3 class="project-title"><a href="' + esc(href) + '">' + esc(p.title) + '</a></h3>' +
          '<div class="project-description"><p>' + p.description + '</p></div>' +
          '<ul class="project-tech-list">' +
          (p.tech || [])
            .map(function (t) {
              return '<li>' + esc(t) + '</li>';
            })
            .join('') +
          '</ul>' +
          '<div class="project-links">' +
          (p.cta ? '<a href="' + esc(p.cta) + '" aria-label="Course Link" class="cta btn-small">Learn More</a>' : '') +
          (p.github ? '<a href="' + esc(p.github) + '" aria-label="GitHub Link">' + ICONS.GitHub + '</a>' : '') +
          (p.external && !p.cta
            ? '<a href="' + esc(p.external) + '" aria-label="External Link" class="external">' + ICONS.External + '</a>'
            : '') +
          '</div></div></div>' +
          '<div class="project-image"><a href="' + esc(href) + '">' +
          '<img class="img" src="' + esc(p.image) + '" width="700" height="438" alt="' + esc(p.title) + '" />' +
          '</a></div></li>'
        );
      })
      .join('');

    return (
      '<section id="projects">' +
      '<h2 class="numbered-heading" data-sr>' + esc(f.title) + '</h2>' +
      '<ul class="featured-grid">' + items + '</ul></section>'
    );
  }

  function projectCard(p) {
    var href = p.external || p.github || '';
    var title = href
      ? '<a href="' + esc(href) + '" target="_blank" rel="noreferrer">' + esc(p.title) + '</a>'
      : esc(p.title);
    return (
      '<div class="project-inner"><header>' +
      '<div class="project-top"><div class="folder">' + ICONS.Folder + '</div>' +
      '<div class="project-links">' +
      (p.github
        ? '<a href="' + esc(p.github) + '" aria-label="GitHub Link" target="_blank" rel="noreferrer">' + ICONS.GitHub + '</a>'
        : '') +
      (p.external
        ? '<a href="' + esc(p.external) + '" aria-label="External Link" class="external" target="_blank" rel="noreferrer">' + ICONS.External + '</a>'
        : '') +
      '</div></div>' +
      '<h3 class="project-title">' + title + '</h3>' +
      '<div class="project-description"><p>' + p.description + '</p></div>' +
      '</header><footer><ul class="project-tech-list">' +
      (p.tech || [])
        .map(function (t) {
          return '<li>' + esc(t) + '</li>';
        })
        .join('') +
      '</ul></footer></div>'
    );
  }

  function projectsTemplate() {
    var p = C.projects;
    var cards = p.items
      .slice(0, GRID_LIMIT)
      .map(function (item, i) {
        return '<li class="project-card" data-sr data-sr-delay="' + i * 100 + '">' + projectCard(item) + '</li>';
      })
      .join('');
    return (
      '<section class="projects">' +
      '<h2 data-sr>' + esc(p.title) + '</h2>' +
      (p.moreLink
        ? '<a class="inline-link archive-link" href="' + esc(p.moreLink.url) + '" target="_blank" rel="noreferrer" data-sr>' + esc(p.moreLink.text) + '</a>'
        : '') +
      '<ul class="projects-grid">' + cards + '</ul>' +
      (p.items.length > GRID_LIMIT ? '<button class="more-button btn">Show More</button>' : '') +
      '</section>'
    );
  }

  function contactTemplate() {
    var c = C.contact;
    return (
      '<section id="contact" class="contact" data-sr>' +
      '<h2 class="numbered-heading overline">' + esc(c.overline) + '</h2>' +
      '<h2 class="title">' + esc(c.title) + '</h2>' +
      '<p>' + c.text + '</p>' +
      '<a class="email-link btn-big" href="mailto:' + esc(C.email) + '">' + esc(c.button) + '</a>' +
      '</section>'
    );
  }

  function footerTemplate() {
    return (
      '<footer class="site-footer">' +
      '<div class="footer-social"><ul>' + socialItems() + '</ul></div>' +
      '<div class="footer-credit" tabindex="-1"><a href="https://github.com/bchiang7/v4">' +
      '<div>Built by ' + esc(C.name) + '</div>' +
      '<div>Design by Brittany Chiang</div>' +
      '</a></div></footer>'
    );
  }

  /* ---------- Blog ---------- */

  function formatDate(iso) {
    var parts = String(iso).split('-');
    var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    if (isNaN(d)) return esc(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function postUrl(post) {
    return 'post.html?slug=' + encodeURIComponent(post.slug);
  }

  function currentPost() {
    var match = /[?&]slug=([^&#]+)/.exec(window.location.search);
    var slug = match ? decodeURIComponent(match[1]) : '';
    return POSTS.filter(function (p) {
      return p.slug === slug;
    })[0];
  }

  function tagList(tags) {
    return (tags || [])
      .map(function (t) {
        return '<li><span class="tag">#' + esc(t) + '</span></li>';
      })
      .join('');
  }

  function shortDate(iso) {
    var parts = String(iso).split('-');
    if (parts.length !== 3) return esc(iso);
    return +parts[1] + '/' + +parts[2] + '/' + parts[0];
  }

  // Tags for the filter row: C.blog.filterTags if set, otherwise the most used ones
  function filterTags() {
    var b = C.blog || {};
    if (b.filterTags && b.filterTags.length) return b.filterTags;
    var counts = {};
    POSTS.forEach(function (post) {
      (post.tags || []).forEach(function (t) {
        counts[t] = (counts[t] || 0) + 1;
      });
    });
    return Object.keys(counts)
      .sort(function (a, b2) {
        return counts[b2] - counts[a] || a.localeCompare(b2);
      })
      .slice(0, 6);
  }

  function blogTemplate() {
    var b = C.blog || {};
    var rows = POSTS.map(function (post) {
      return (
        '<li class="post-row" data-tags="' + esc((post.tags || []).join('|')) + '">' +
        '<div class="post-row-main">' +
        '<h2 class="post-row-title"><a href="' + postUrl(post) + '">' + esc(post.title) + '</a></h2>' +
        '<p class="post-row-desc">' + esc(post.description) + '</p>' +
        '</div>' +
        '<div class="post-row-meta">' +
        '<time datetime="' + esc(post.date) + '">' + shortDate(post.date) + '</time>' +
        '<span class="post-row-read" data-slug="' + esc(post.slug) + '">' +
        (post.readTime ? esc(post.readTime) + ' min read' : '') + '</span>' +
        '<ul class="post-row-tags">' + tagList(post.tags) + '</ul>' +
        '</div></li>'
      );
    }).join('');

    var pills = ['All']
      .concat(filterTags())
      .map(function (t, i) {
        return (
          '<button type="button" class="tag-pill' + (i === 0 ? ' active' : '') + '" data-tag="' +
          (i === 0 ? '' : esc(t)) + '" aria-pressed="' + (i === 0) + '">' + esc(t) + '</button>'
        );
      })
      .join('');

    return (
      '<div class="blog-inner">' +
      '<header class="blog-header"><h1 class="big-heading">' + esc(b.title || 'Blog') + '</h1>' +
      '<p class="blog-subtitle">' + esc(b.subtitle || '') + '</p></header>' +
      (rows
        ? '<div class="tag-filter" role="group" aria-label="Filter posts by tag">' + pills + '</div>' +
          '<ul class="post-list">' + rows + '</ul>' +
          '<p class="blog-empty" hidden>No posts with that tag yet.</p>'
        : '<p class="blog-empty">No posts yet &mdash; check back soon.</p>') +
      '</div>'
    );
  }

  function initBlog() {
    var rows = $$('.post-row');
    var pills = $$('.tag-pill');
    var empty = $('.blog-empty');

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var tag = pill.getAttribute('data-tag');
        var shown = 0;
        pills.forEach(function (p) {
          p.classList.toggle('active', p === pill);
          p.setAttribute('aria-pressed', String(p === pill));
        });
        rows.forEach(function (row) {
          var match = !tag || row.getAttribute('data-tags').split('|').indexOf(tag) !== -1;
          row.hidden = !match;
          if (match) shown++;
        });
        if (empty) empty.hidden = shown > 0;
      });
    });

    // Fill in "N min read" from each post's word count (unless set in posts.js)
    $$('.post-row-read').forEach(function (el) {
      if (el.textContent) return;
      fetch('posts/' + encodeURIComponent(el.getAttribute('data-slug')) + '.md')
        .then(function (res) {
          return res.ok ? res.text() : '';
        })
        .then(function (text) {
          var words = text.split(/\s+/).filter(Boolean).length;
          if (words) el.textContent = Math.max(1, Math.round(words / 200)) + ' min read';
        })
        .catch(function () {});
    });
  }

  function postTemplate() {
    var post = currentPost();
    var crumb =
      '<span class="breadcrumb"><span class="arrow">&larr;</span><a href="blog.html">All posts</a></span>';
    if (!post) {
      return (
        '<div class="page-inner">' + crumb +
        '<header class="post-header"><h1 class="medium-heading">Post not found</h1>' +
        '<p class="subtitle">That post doesn’t exist (or has moved).</p></header></div>'
      );
    }
    return (
      '<div class="page-inner">' + crumb +
      '<header class="post-header"><h1 class="medium-heading">' + esc(post.title) + '</h1>' +
      '<p class="subtitle"><time>' + formatDate(post.date) + '</time>' +
      (post.tags && post.tags.length
        ? '<span>&nbsp;&mdash;&nbsp;</span>' +
          post.tags
            .map(function (t) {
              return '<span class="tag">#' + esc(t) + '</span>';
            })
            .join(' ')
        : '') +
      '</p></header>' +
      '<article class="post-content" id="post-content"><p>Loading&hellip;</p></article></div>'
    );
  }

  // Posts are Markdown files in posts/<slug>.md, rendered in the browser
  function loadPost() {
    var post = currentPost();
    var target = document.getElementById('post-content');
    if (!post || !target) return;
    document.title = post.title + ' | ' + C.name;

    fetch('posts/' + encodeURIComponent(post.slug) + '.md')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (markdown) {
        target.innerHTML = window.marked.parse(markdown);
        handleExternalLinks(target);
      })
      .catch(function () {
        target.innerHTML =
          '<p>Sorry, this post couldn’t be loaded.' +
          (window.location.protocol === 'file:'
            ? ' Posts need a web server &mdash; run <code>node dev-server.js</code> and open <code>http://localhost:3000</code>.'
            : '') +
          '</p>';
      });
  }

  function mainTemplate() {
    if (PAGE === 'blog') return '<main>' + blogTemplate() + '</main>';
    if (PAGE === 'post') return '<main>' + postTemplate() + '</main>';
    return (
      '<main class="fillHeight">' +
      heroTemplate() + aboutTemplate() + jobsTemplate() + featuredTemplate() + projectsTemplate() + contactTemplate() +
      '</main>'
    );
  }

  function siteTemplate() {
    return (
      '<div class="site-content">' +
      navTemplate() +
      '<div class="side side-left pre"><ul class="social-list">' + socialItems() + '</ul></div>' +
      '<div class="side side-right pre"><div class="email-side"><a href="mailto:' + esc(C.email) + '">' +
      esc(C.email) + '</a></div></div>' +
      '<div id="content">' + mainTemplate() + footerTemplate() + '</div></div>'
    );
  }

  /* ---------- Behaviours ---------- */

  function handleExternalLinks(ctx) {
    $$('a', ctx).forEach(function (link) {
      if (link.host && link.host !== window.location.host && link.protocol.indexOf('http') === 0) {
        link.setAttribute('rel', 'noopener noreferrer');
        link.setAttribute('target', '_blank');
      }
    });
  }

  function initHeaderScroll() {
    var header = $('.site-header');
    var lastY = window.pageYOffset;
    var ticking = false;

    function update() {
      var y = window.pageYOffset;
      var atTop = y < 50;
      if (atTop) {
        header.classList.remove('scroll-up', 'scroll-down');
      } else if (Math.abs(y - lastY) > 0) {
        var down = y > lastY;
        header.classList.toggle('scroll-down', down);
        header.classList.toggle('scroll-up', !down);
      }
      lastY = y > 0 ? y : 0;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  function initMenu() {
    var menu = $('.menu');
    var wrapper = $('.menu-wrapper');
    var button = $('.hamburger');
    var sidebar = $('.sidebar');
    var focusables = [button].concat($$('a', sidebar));
    var open = false;

    function setOpen(value) {
      open = value;
      menu.classList.toggle('open', open);
      document.body.classList.toggle('blur', open);
      button.setAttribute('aria-expanded', String(open));
      sidebar.setAttribute('aria-hidden', String(!open));
      sidebar.setAttribute('tabindex', open ? '1' : '-1');
    }

    button.addEventListener('click', function () {
      setOpen(!open);
    });
    $$('a', sidebar).forEach(function (a) {
      a.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!open) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        setOpen(false);
        button.focus();
      } else if (e.key === 'Tab') {
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && open) setOpen(false);
    });

    function outside(e) {
      if (open && !wrapper.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', outside);
    document.addEventListener('touchstart', outside, { passive: true });
  }

  function initTabs() {
    var list = $('.tab-list');
    if (!list) return;
    var tabs = $$('.tab-button', list);
    var panels = $$('.tab-panel');
    var highlight = $('.tab-highlight', list);
    var active = 0;

    function activate(i) {
      if (i === active) return;
      active = i;
      highlight.style.setProperty('--active-tab', i);
      tabs.forEach(function (tab, n) {
        var on = n === i;
        tab.classList.toggle('active', on);
        tab.setAttribute('aria-selected', String(on));
        tab.setAttribute('tabindex', on ? '0' : '-1');
      });
      panels.forEach(function (panel, n) {
        var on = n === i;
        panel.hidden = !on;
        panel.setAttribute('aria-hidden', String(!on));
        panel.setAttribute('tabindex', on ? '0' : '-1');
        panel.classList.remove('fade-enter', 'fade-enter-active');
        if (on && !reducedMotion) {
          panel.classList.add('fade-enter');
          void panel.offsetWidth;
          panel.classList.add('fade-enter-active');
          setTimeout(function () {
            panel.classList.remove('fade-enter', 'fade-enter-active');
          }, 300);
        }
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        activate(i);
      });
    });

    list.addEventListener('keydown', function (e) {
      var prev = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
      var next = e.key === 'ArrowDown' || e.key === 'ArrowRight';
      if (!prev && !next) return;
      e.preventDefault();
      var current = tabs.indexOf(document.activeElement);
      if (current < 0) current = active;
      var target = (current + (next ? 1 : -1) + tabs.length) % tabs.length;
      tabs[target].focus();
    });
  }

  function initShowMore() {
    var button = $('.more-button');
    if (!button) return;
    var grid = $('.projects-grid');
    var showMore = false;

    button.addEventListener('click', function () {
      showMore = !showMore;
      button.textContent = 'Show ' + (showMore ? 'Less' : 'More');

      if (showMore) {
        C.projects.items.slice(GRID_LIMIT).forEach(function (item, n) {
          var li = document.createElement('li');
          li.className = 'project-card extra pre';
          li.innerHTML = projectCard(item);
          grid.appendChild(li);
          handleExternalLinks(li);
          enter(li, 'fadeup', n * 100);
        });
      } else {
        $$('.project-card.extra', grid).forEach(function (li) {
          li.remove();
        });
      }
    });
  }

  // Lightweight stand-in for ScrollReveal with the original srConfig values
  function initScrollReveal() {
    var targets = $$('[data-sr]');
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    var thresholds = [];
    for (var t = 0; t <= 20; t++) thresholds.push(t / 20);

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var visibleEnough =
            entry.intersectionRatio >= 0.25 ||
            entry.intersectionRect.height >= window.innerHeight * 0.25;
          if (!visibleEnough) return;

          var el = entry.target;
          var delay = 200 + (parseInt(el.getAttribute('data-sr-delay'), 10) || 0);
          observer.unobserve(el);
          el.style.transitionDelay = delay + 'ms';
          el.classList.add('sr-in');
          setTimeout(function () {
            el.classList.remove('sr', 'sr-in');
            el.style.transitionDelay = '';
          }, delay + 550);
        });
      },
      { threshold: thresholds }
    );

    targets.forEach(function (el) {
      el.classList.add('sr');
      observer.observe(el);
    });
  }

  function scrollToHash() {
    if (!window.location.hash) return;
    var el = document.getElementById(window.location.hash.substring(1));
    if (el) el.scrollIntoView();
  }

  /* ---------- Boot ---------- */

  function mountSite() {
    var holder = document.createElement('div');
    holder.innerHTML = siteTemplate();
    root.appendChild(holder.firstChild);
    document.body.classList.remove('hidden');

    handleExternalLinks(root);
    initHeaderScroll();
    initMenu();
    initTabs();
    initShowMore();
    initScrollReveal();
    scrollToHash();
    if (PAGE === 'post') loadPost();
    if (PAGE === 'blog') initBlog();

    // Only the home page gets the staggered intro (as in the original)
    if (reducedMotion || !IS_HOME) {
      $$('.pre').forEach(function (el) {
        el.classList.remove('pre');
      });
      return;
    }

    // Nav: logo + menu fade, links fade down one by one
    setTimeout(function () {
      enter($('.site-nav .logo'), 'fade');
      $$('.nav-links ol li').forEach(function (li, i) {
        enter(li, 'fadedown', i * 100);
      });
      enter($('.resume-wrap'), 'fadedown', C.navLinks.length * 100);
      enter($('.menu'), 'fade');
    }, 100);

    // Hero: items fade up one by one
    setTimeout(function () {
      $$('.hero-item').forEach(function (item, i) {
        enter(item, 'fadeup', (i + 1) * 100);
      });
    }, NAV_DELAY);

    // Side elements
    setTimeout(function () {
      $$('.side').forEach(function (side) {
        enter(side, 'fade');
      });
    }, LOADER_DELAY);
  }

  function boot() {
    document.title = PAGE === 'blog' ? ((C.blog && C.blog.title) || 'Blog') + ' | ' + C.name : C.name;

    if (reducedMotion || !IS_HOME) {
      mountSite();
      return;
    }

    document.body.classList.add('hidden');
    var loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = '<div class="logo-wrapper">' + ICONS.Loader + '</div>';
    root.appendChild(loader);

    // 300 delay + 1500 draw + 700 letter + 500 hold + 300 shrink + 200 fade
    setTimeout(function () {
      loader.remove();
      mountSite();
    }, 3500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
