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
    ['bridal', 'Bridal Makeup', 'images/hero-bride.jpg'],
    ['bridal', 'Bridal Makeup', IMG.b],
    ['party', 'Party Makeup', IMG.f],
    ['hair', 'Hair Styling', IMG.d],
    ['academy', 'Academy', 'images/about-studio.jpg'],
    ['bridal', 'Bridal Makeup', 'images/about-hero.jpg'],
    ['bridal', 'Bridal Makeup', IMG.c],
    ['party', 'Party Makeup', IMG.a],
    ['hair', 'Hair Styling', IMG.e],
    ['academy', 'Academy', IMG.d],
    ['bridal', 'Bridal Makeup', IMG.a],
    ['party', 'Party Makeup', IMG.c],
    ['hair', 'Hair Styling', IMG.f],
    ['academy', 'Academy', IMG.b],
    ['academy', 'Academy', 'images/eyebrow-microblading.png']
  ];

  function fullSrc(id) {
    return id.indexOf('/') !== -1 ? id : U(id, 1200);
  }

  function galFigure(g, i) {
    return '<figure data-cat="' + g[0] + '" data-label="' + g[1] + '" data-big="' + fullSrc(g[2]) + '">' +
      imgTag(g[2], 600, g[1] + ' photo ' + (i + 1)) +
      '<figcaption class="gal-tag"><span>' + g[1] + '</span><i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i></figcaption></figure>';
  }

  var courseGrid = $('#courseGrid');
  if (courseGrid) {
    courseGrid.innerHTML = courses.map(function (c) {
      return '<article class="card course">' + imgTag(c[3], 600, c[0]) +
        '<div><h3>' + c[0] + '</h3><p class="meta"><i class="fa-regular fa-clock"></i> ' + c[1] + '</p>' +
        '<p>' + c[2] + '</p><a class="price wa-link" data-msg="Hi, I want details about the course: ' + c[0] +
        '." href="#" target="_blank" rel="noopener">Enquire Now &rarr;</a></div></article>';
    }).join('');
  }

  var galPreview = $('#galPreview');
  if (galPreview) {
    var previewItems = [gallery[0], gallery[2], gallery[3], gallery[4]];
    galPreview.innerHTML = previewItems.map(galFigure).join('');
  }

  var galGrid = $('#galGrid');
  if (galGrid) {
    galGrid.innerHTML = gallery.map(galFigure).join('');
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
  var dds = $$('.nav-dd');

  function closeDropdowns(except) {
    dds.forEach(function (dd) {
      if (dd !== except) dd.classList.remove('open');
    });
  }

  function setMenu(o) {
    if (!menu || !burger) return;
    menu.classList.toggle('open', o);
    burger.setAttribute('aria-expanded', o);
    burger.innerHTML = '<i class="fa-solid ' + (o ? 'fa-xmark' : 'fa-bars') + '"></i>';
    if (!o) closeDropdowns(null);
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  }
  $$('.dd-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      if (window.innerWidth <= 880) {
        var parent = toggle.closest('.nav-dd');
        if (parent && !parent.classList.contains('open')) {
          e.preventDefault();
          closeDropdowns(parent);
          parent.classList.add('open');
          return;
        }
      }
      setMenu(false);
    });
  });
  $$('#menu a:not(.dd-toggle)').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && menu.classList.contains('open')) setMenu(false);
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
  var lbCap = $('#lbCap');
  var lbPrev = $('#lbPrev');
  var lbNext = $('#lbNext');
  var lbClose = $('#lbClose');
  var galHost = galGrid || galPreview;

  if (galHost && lb && lbImg) {
    var activeFigures = [];
    var activeIndex = 0;

    function getVisibleFigures() {
      return $$('figure', galHost).filter(function (el) {
        return el.style.display !== 'none';
      });
    }

    function showSlide(idx) {
      if (!activeFigures.length) return;
      activeIndex = (idx + activeFigures.length) % activeFigures.length;
      var fig = activeFigures[activeIndex];
      lbImg.onerror = function () { lbImg.onerror = null; lbImg.src = FALL; };
      lbImg.style.animation = 'none';
      void lbImg.offsetWidth;
      lbImg.style.animation = '';
      lbImg.src = fig.dataset.big;
      lbImg.alt = ($('img', fig) && $('img', fig).alt) || 'Gallery photo';
      if (lbCap) {
        lbCap.textContent = (fig.dataset.label || 'Gallery') + ' — ' + (activeIndex + 1) + ' / ' + activeFigures.length;
      }
      var multi = activeFigures.length > 1;
      if (lbPrev) lbPrev.hidden = !multi;
      if (lbNext) lbNext.hidden = !multi;
    }

    function openLb(fig) {
      activeFigures = getVisibleFigures();
      var idx = activeFigures.indexOf(fig);
      showSlide(idx >= 0 ? idx : 0);
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeLb() {
      lb.hidden = true;
      lbImg.removeAttribute('src');
      document.body.style.overflow = '';
    }

    galHost.addEventListener('click', function (e) {
      var f = e.target.closest('figure');
      if (f) openLb(f);
    });

    if (lbPrev) lbPrev.addEventListener('click', function (e) { e.stopPropagation(); showSlide(activeIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function (e) { e.stopPropagation(); showSlide(activeIndex + 1); });
    if (lbClose) lbClose.addEventListener('click', function (e) { e.stopPropagation(); closeLb(); });

    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLb();
    });

    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') showSlide(activeIndex - 1);
      if (e.key === 'ArrowRight') showSlide(activeIndex + 1);
    });

    var touchStartX = 0;
    var touchStartY = 0;
    lb.addEventListener('touchstart', function (e) {
      if (e.changedTouches && e.changedTouches[0]) {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }
    }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (lb.hidden || !e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        showSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }, { passive: true });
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
  var heroEl = $('.hero, .about-hero');
  if (heroEl && !reducedMotion) {
    var spWrap = document.createElement('div');
    spWrap.className = 'hero-sparkles';
    spWrap.setAttribute('aria-hidden', 'true');
    for (var s = 0; s < 12; s++) {
      var dot = document.createElement('span');
      dot.className = 'sparkle';
      var sz = 4 + (s % 4) * 2;
      dot.style.width = sz + 'px';
      dot.style.height = sz + 'px';
      dot.style.left = (8 + ((s * 83) % 86)) + '%';
      dot.style.top = (16 + ((s * 57) % 72)) + '%';
      dot.style.setProperty('--d', (6 + (s % 5) * 1.4) + 's');
      dot.style.setProperty('--delay', ((s % 6) * 0.85) + 's');
      spWrap.appendChild(dot);
    }
    heroEl.insertBefore(spWrap, heroEl.firstChild);
  }

  var rev = $$('.sec-head,.card,.quote,.split>*,.highlights,.hl-item,.gal-preview figure,.gal-grid figure,.about-pillars>*,.why-strip,.journey-cta');
  var revItems = $$('.ticks li,.info li');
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
      if (el.parentElement && (el.parentElement.classList.contains('grid') || el.parentElement.classList.contains('gal-preview') || el.parentElement.classList.contains('gal-grid') || el.parentElement.classList.contains('highlights'))) {
        var idx = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.style.transitionDelay = ((idx % 4) * 90) + 'ms';
      }
      io.observe(el);
    });
    revItems.forEach(function (el) {
      el.classList.add('reveal-item');
      var idx = Array.prototype.indexOf.call(el.parentElement.children, el);
      el.style.transitionDelay = (idx * 75) + 'ms';
      io.observe(el);
    });
  } else {
    rev.forEach(function (el) { el.classList.add('in'); });
    revItems.forEach(function (el) { el.classList.add('in'); });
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
