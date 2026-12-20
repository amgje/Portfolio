(function () {
  // Builds the email links in the browser so the address is not sitting in the page source for spam bots.
  var addr = ['hello', 'pymatician.co.uk'].join('@');
  var body = 'Hello,\n\nAbout my data:\n- What the data is:\n- What I want to get from it:\n- Roughly how much there is, and the file format:\n';
  var cta = 'mailto:' + addr + '?subject=' + encodeURIComponent('Dataset enquiry') + '&body=' + encodeURIComponent(body);
  var els = document.querySelectorAll('[data-email]');
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    if (el.getAttribute('data-email') === 'text') {
      el.textContent = addr;
      el.href = 'mailto:' + addr;
    } else {
      el.href = cta;
    }
  }
})();

// Scroll reveals and the unscrambling headline. Everything is visible without JavaScript or with reduced motion.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on scroll
  var items = document.querySelectorAll('[data-reveal],.draw,.checklist,.entry,.margin-note');
  if (reduce || !('IntersectionObserver' in window)) {
    for (var i = 0; i < items.length; i++) items[i].classList.add('in');
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    for (var j = 0; j < items.length; j++) io.observe(items[j]);
  }

  // Unscramble the headline: each word starts as a jumble of its own letters, then sorts itself out.
  var h = document.querySelector('[data-unscramble]');
  if (!h || reduce) return;
  var text = h.textContent.replace(/\s+/g, ' ').trim();
  var run = function () {
    h.setAttribute('aria-label', text);
    h.textContent = '';
    var words = text.split(' ');
    var spans = words.map(function (w, i) {
      var s = document.createElement('span');
      s.className = 'w';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = w;
      h.appendChild(s);
      if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
      return s;
    });
    // fix each word's width so the layout does not jump while letters swap
    spans.forEach(function (s) { s.style.width = s.getBoundingClientRect().width + 'px'; });
    var glyphs = 'abcdefghijklmnopqrstuvwxyz';
    function shuffle(a) { for (var k = a.length - 1; k > 0; k--) { var r = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[r]; a[r] = t; } return a; }
    var state = words.map(function (w, wi) {
      var letters = w.split('');
      var idx = letters.map(function (c, ci) { return /[A-Za-z]/.test(c) ? ci : -1; }).filter(function (x) { return x >= 0; });
      var jumbled = shuffle(idx.map(function (ci) { return letters[ci]; }));
      var cur = letters.slice();
      idx.forEach(function (ci, n) { cur[ci] = jumbled[n]; });
      return { final: letters, cur: cur, idx: idx, wi: wi };
    });
    var start = performance.now() + 500, perWord = 210, flick = 700;
    spans.forEach(function (s, i) { s.textContent = state[i].cur.join(''); s.classList.add('scr'); });
    function frame(now) {
      var done = true;
      state.forEach(function (st, i) {
        var t = now - start - i * perWord;
        if (t < 0) { done = false; return; }
        var out = st.final.slice();
        st.idx.forEach(function (ci, n) {
          var at = flick * (0.35 + 0.65 * (n / Math.max(1, st.idx.length)));
          if (t < at) {
            out[ci] = Math.random() < 0.5 ? st.cur[ci] : glyphs.charAt(Math.floor(Math.random() * 26));
            done = false;
          }
        });
        spans[i].textContent = out.join('');
        if (t >= flick) spans[i].classList.remove('scr');
      });
      if (!done) requestAnimationFrame(frame);
      else spans.forEach(function (s) { s.classList.remove('scr'); s.style.width = ''; });
    }
    requestAnimationFrame(frame);
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run); else run();
})();
