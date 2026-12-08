(function () {
  'use strict';
  var WA = '919080735933';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var U = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + w + '&q=75'; };
  var FALL = 'images/placeholder.svg';

  function waURL(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function imgTag(id, w, alt) {
    var src = id.indexOf('/') !== -1 ? id : U(id, w);
    return '<img src="' + src + '" alt="' + alt + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALL + '\'">';
  }

  var IMG = {
    a: '1487412947147-5cebf100ffc2',
    b: '1519741497674-611481863552',
    c: '1516975080664-ed2fc6a32937',
    d: '1522337360788-8b13dee7a37e',
    e: '1560066984-138dadb4c035',
    f: '1596462502278-27bfdc403348'
  };

  var courses = [
    ['Eyebrow Microblading & Microshading', '3 Days Master Class', 'Hair-stroke microblading, powder ombre shading, brow mapping & pigment theory.', 'images/eyebrow-microblading.png'],
    ['Lip Blush', '1 Week', 'Semi-permanent lip tinting, colour correction, lip mapping & aftercare techniques.', 'images/lip-blush.jpg'],
    ['Self Grooming', '5 Days', 'Everyday skincare, natural day-to-evening makeup, hair styling & personal grooming.', IMG.a],
    ['Advanced Bridal Artistry', '6 Weeks', 'South Indian bridal, HD & airbrush base, saree draping & client handling.', IMG.b]
  ];

  var gallery = [
    ['bridal', IMG.b], ['party', IMG.f], ['hair', IMG.d], ['academy', IMG.e],
    ['bridal', IMG.c], ['party', IMG.a], ['hair', IMG.e], ['academy', IMG.d],
    ['bridal', IMG.a], ['party', IMG.c], ['hair', IMG.f], ['academy', IMG.b]
  ];

  var courseGrid = $('#courseGrid');
  if (courseGrid) {
    courseGrid.innerHTML = courses.map(function (c) {
      return '<article class="card course">' + imgTag(c[3], 600, c[0]) +
        '<div><h3>' + c[0] + '</h3><p class="meta"><i class="fa-regular fa-clock"></i> ' + c[1] + '</p>' +
        '<p>' + c[2] + '</p><a class="price wa-link" data-msg="Hi, I want details about the course: ' + c[0] +
        '." href="#" target="_blank" rel="noopener">Enquire Now &rarr;</a></div></article>';
    }).join('');
  }

  var galGrid = $('#galGrid');
  if (galGrid) {
    galGrid.innerHTML = gallery.map(function (g, i) {
      return '<figure data-cat="' + g[0] + '" data-big="' + U(g[1], 1200) + '">' + imgTag(g[1], 500, g[0] + ' photo ' + (i + 1)) + '</figure>';
    }).join('');
  }

  $$('[data-img]').forEach(function (i) {
    i.onerror = function () { i.onerror = null; i.src = FALL; };
    i.src = U(i.dataset.img, i.dataset.w);
  });

  $$('.wa-link').forEach(function (a) {
    a.href = waURL(a.dataset.msg || 'Hello');
  });

  var header = $('#header');
  var toTop = $('#toTop');
  var topLinks = $$('#menu > a, #menu .dd-toggle');
  var isHome = !document.body.dataset.page || document.body.dataset.page === 'home';
  var secs = topLinks.map(function (a) {
    var href = a.getAttribute('href');
    return (href && href.charAt(0) === '#') ? $(href) : null;
  });

  function onScroll() {
    var y = window.scrollY;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    if (header) {
      header.classList.toggle('stuck', y > 30);
      header.style.setProperty('--scroll', (docH > 0 ? Math.min(100, (y / docH) * 100) : 0) + '%');
    }
    if (toTop) toTop.classList.toggle('show', y > 480);

    if (!isHome) return;

    var cur = 0;
    var best = -1e9;
    if (y > 40) {
      secs.forEach(function (s, i) {
        if (s) {
          var t = s.getBoundingClientRect().top;
          if (t <= 140 && t > best) {
            best = t;
            cur = i;
          }
        }
      });
    }
    topLinks.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var menu = $('#menu');
  var burger = $('#burger');
  function setMenu(o) {
    if (!menu || !burger) return;
    menu.classList.toggle('open', o);
    burger.setAttribute('aria-expanded', o);
    burger.innerHTML = '<i class="fa-solid ' + (o ? 'fa-xmark' : 'fa-bars') + '"></i>';
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  }
  $$('#menu a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  var galFilters = $('#galFilters');
  if (galFilters && galGrid) {
    galFilters.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      $$('button', galFilters).forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      $$('figure', galGrid).forEach(function (el) {
        var show = (b.dataset.f === 'all' || el.dataset.cat === b.dataset.f);
        el.style.display = show ? '' : 'none';
        if (show) {
          el.classList.remove('gal-pop');
          void el.offsetWidth;
          el.classList.add('gal-pop');
        }
      });
    });
  }

  var lb = $('#lightbox');
  var lbImg = lb ? $('img', lb) : null;
  if (galGrid && lb && lbImg) {
    galGrid.addEventListener('click', function (e) {
      var f = e.target.closest('figure');
      if (!f) return;
      lbImg.onerror = function () { lbImg.onerror = null; lbImg.src = FALL; };
      lbImg.src = f.dataset.big;
      lb.hidden = false;
    });
    function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); }
    lb.addEventListener('click', function (e) { if (e.target !== lbImg) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  }

  var form = $('#enqForm');
  var note = $('#formNote');
  if (form && note) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var ok = true;
      [f.name, f.phone].forEach(function (i) {
        var bad = !i.value.trim();
        i.classList.toggle('bad', bad);
        if (bad) ok = false;
      });
      if (f.phone.value.trim() && !/^[+\d\s-]{8,15}$/.test(f.phone.value.trim())) {
        f.phone.classList.add('bad');
        ok = false;
      }
      if (!ok) {
        note.textContent = 'Please enter your name and a valid phone number.';
        return;
      }
      var t = "Hello Dhanya's Makeover Academy,\nName: " + f.name.value.trim() +
        '\nPhone: ' + f.phone.value.trim() +
        '\nInterested in: ' + f.topic.value +
        (f.msg.value.trim() ? '\nMessage: ' + f.msg.value.trim() : '');
      note.textContent = 'Opening WhatsApp to send your enquiry...';
      window.open(waURL(t), '_blank', 'noopener');
      form.reset();
    });
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rev = $$('.sec-head,.card,.quote,.split>*,.highlights,.gal figure,.about-pillars>*,.why-strip,.journey-cta');
  if ('IntersectionObserver' in window && !reducedMotion) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add('in');
          io.unobserve(x.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    rev.forEach(function (el) {
      el.classList.add('reveal');
      if (el.parentElement && (el.parentElement.classList.contains('grid') || el.parentElement.classList.contains('gal'))) {
        var idx = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.style.transitionDelay = ((idx % 4) * 90) + 'ms';
      }
      io.observe(el);
    });
  } else {
    rev.forEach(function (el) { el.classList.add('in'); });
  }

  var statsBox = $('.stats');
  if (statsBox && 'IntersectionObserver' in window && !reducedMotion) {
    var statsObserver = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        $$('b', statsBox).forEach(function (el) {
          var raw = el.textContent.trim();
          var target = parseInt(raw, 10);
          var suffix = raw.replace(/\d+/g, '');
          if (isNaN(target)) return;
          var start = performance.now();
          var dur = 1100;
          function tick(now) {
            var p = Math.min(1, (now - start) / dur);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
        statsObserver.unobserve(statsBox);
      });
    }, { threshold: 0.35 });
    statsObserver.observe(statsBox);
  }

  var yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
