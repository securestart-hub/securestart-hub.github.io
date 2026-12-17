/* SecureStart site script.
   Secure coding notes:
   - No inline scripts or event-handler attributes: the CSP allows scripts from this site only.
   - Data from shorts.json and data-* attributes is treated as untrusted: video IDs must match a strict
     pattern, text is inserted with textContent (never innerHTML), and image paths are built locally.
   - YouTube is "two-click": nothing is loaded from YouTube until the visitor confirms on a notice
     that says YouTube may set cookies. The choice is kept in memory only (no cookie, no localStorage).
*/
(function () {
  'use strict';

  var ID_RE = /^[A-Za-z0-9_-]{11}$/;
  var ytAllowed = false; // per page view only

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // 1) Fastwork link from <meta name="fastwork-url">
  var meta = document.querySelector('meta[name="fastwork-url"]');
  var fw = meta ? meta.getAttribute('content') : '';
  if (/^https:\/\/fastwork\.co\/user\/[A-Za-z0-9_-]+\/?$/.test(fw)) {
    document.querySelectorAll('a.js-fw').forEach(function (a) {
      a.href = fw;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  }

  // 2) Year (Buddhist Era)
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear() + 543);

  // 3) YouTube two-click player
  function loadIframe(frame, id, title) {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
    f.title = title;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation allow-popups');
    f.allowFullscreen = true;
    frame.replaceChildren(f);
  }

  function askThenPlay(frame, id, title) {
    if (ytAllowed) { loadIframe(frame, id, title); return; }
    var box = el('div', 'yt-consent');
    box.appendChild(el('p', '', 'คลิปนี้เล่นผ่าน YouTube ซึ่งอาจเก็บคุกกี้และข้อมูลการรับชมของคุณ'));
    var ok = el('button', 'btn btn-gold', 'เล่นคลิป');
    ok.type = 'button';
    var out = el('a', 'yt-out', 'ดูบน YouTube แทน');
    out.href = 'https://www.youtube.com/watch?v=' + id;
    out.target = '_blank';
    out.rel = 'noopener noreferrer';
    ok.addEventListener('click', function () { ytAllowed = true; loadIframe(frame, id, title); });
    box.appendChild(ok);
    box.appendChild(out);
    frame.appendChild(box);
    ok.focus();
  }

  function makePlayer(id, title, thumb) {
    var frame = el('div', 'frame');
    var btn = el('button', 'yt-btn');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'เล่นคลิป: ' + title);
    var img = el('img');
    img.src = thumb;
    img.alt = '';
    img.loading = 'lazy';
    btn.appendChild(img);
    btn.addEventListener('click', function () { btn.remove(); askThenPlay(frame, id, title); });
    frame.appendChild(btn);
    return frame;
  }

  // 3a) Videos placed in articles: <div class="yt-embed" data-id="..." data-title="..."></div>
  document.querySelectorAll('.yt-embed').forEach(function (box) {
    var id = box.getAttribute('data-id') || '';
    var title = (box.getAttribute('data-title') || 'คลิปจาก SecureStart TH').slice(0, 140);
    if (!ID_RE.test(id)) return;
    var local = '/assets/img/shorts/' + id + '.jpg';
    box.replaceChildren(makePlayer(id, title, local));
    var img = box.querySelector('img');
    // if the thumbnail is not stored locally yet, show a plain background instead of a broken image
    img.addEventListener('error', function () { img.remove(); }, { once: true });
  });

  // 3b) Shorts rail from assets/data/shorts.json
  var rail = document.getElementById('shorts-rail');
  if (rail) {
    var max = parseInt(rail.getAttribute('data-max') || '8', 10);
    fetch('/assets/data/shorts.json', { credentials: 'same-origin', cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (data) {
        var list = Array.isArray(data && data.items) ? data.items : [];
        var clean = list.filter(function (v) {
          return v && typeof v.id === 'string' && ID_RE.test(v.id) && typeof v.title === 'string';
        }).slice(0, max);
        if (!clean.length) return;
        rail.replaceChildren();
        clean.forEach(function (v) {
          var title = v.title.slice(0, 140);
          var card = el('article', 'short');
          card.appendChild(makePlayer(v.id, title, '/assets/img/shorts/' + v.id + '.jpg'));
          card.appendChild(el('div', 'cap', title));
          rail.appendChild(card);
        });
        var empty = document.getElementById('shorts-empty');
        if (empty) empty.hidden = true;
      })
      .catch(function () { /* keep the fallback link */ });

    document.querySelectorAll('[data-rail]').forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = b.getAttribute('data-rail') === 'next' ? 1 : -1;
        rail.scrollBy({ left: dir * Math.max(rail.clientWidth * 0.8, 220), behavior: 'smooth' });
      });
    });
  }

  // 4) Reading progress bar on articles
  var bar = document.getElementById('progress');
  var art = document.querySelector('.post-body');
  if (bar && art) {
    var tick = false;
    var update = function () {
      var r = art.getBoundingClientRect();
      var total = r.height - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      tick = false;
    };
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  // 4b) Table of contents from the article's h2 headings (ids come from kramdown)
  var toc = document.getElementById('toc');
  if (toc && art) {
    var hs = art.querySelectorAll('h2[id]');
    if (!hs.length) {
      toc.parentElement.hidden = true;
    } else {
      hs.forEach(function (h) {
        var li = el('li');
        var a = el('a', '', h.textContent);
        a.href = '#' + encodeURIComponent(h.id);
        li.appendChild(a);
        toc.appendChild(li);
      });
    }
  }

  // 5) Copy-link button
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var url = window.location.origin + window.location.pathname;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          b.textContent = 'คัดลอกแล้ว';
          setTimeout(function () { b.textContent = 'คัดลอกลิงก์'; }, 2000);
        });
      }
    });
  });
})();

/* Download page: start the file automatically (same-origin PDF only) */
(function () {
  'use strict';
  var a = document.querySelector('a[data-autodownload]');
  if (!a) return;
  var url;
  try { url = new URL(a.href, window.location.href); } catch (e) { return; }
  if (url.origin !== window.location.origin || !/\.pdf$/i.test(url.pathname)) return;
  setTimeout(function () { a.click(); }, 900);
})();
