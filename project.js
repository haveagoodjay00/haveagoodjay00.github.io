(function () {
  // ---- Section rail on the right (same look as the other pages) ----
  var hdr = document.querySelector('.top');
  function measure() {
    if (hdr) document.documentElement.style.setProperty('--hdr', hdr.offsetHeight + 'px');
    update();
  }
  var nav = document.createElement('nav');
  nav.className = 'rail';
  nav.setAttribute('aria-label', 'Sections on this page');
  var ul = document.createElement('ul');
  nav.appendChild(ul);
  var entries = [];
  function addRail(el, pj) {
    var h = el.querySelector('h2');
    var li = document.createElement('li');
    li.className = 'l1';
    var a = document.createElement('a');
    a.href = '#' + el.id;
    a.innerHTML = '<span class="lbl"></span><span class="dot"></span>';
    a.querySelector('.lbl').textContent = h ? h.textContent.trim() : 'Overview';
    li.appendChild(a); ul.appendChild(li);
    entries.push({ el: el, li: li, pj: pj });
  }
  document.querySelectorAll('.pj-panel[data-pj="power"] .pw-sec[id]').forEach(function (s) { addRail(s, 'power'); });
  document.querySelectorAll('.pj-panel[data-pj="t50"] .pagehead, .pj-panel[data-pj="t50"] .section[id]').forEach(function (s) { addRail(s, 't50'); });
  document.body.appendChild(nav);

  // ---- Project selector: one project open at a time ----
  var panels = document.querySelectorAll('.pj-panel');
  var btns = document.querySelectorAll('.pj-title');
  var current = null;
  function openProject(name, scroll) {
    current = name;
    panels.forEach(function (pn) { pn.hidden = pn.getAttribute('data-pj') !== name; });
    btns.forEach(function (b) { b.setAttribute('aria-expanded', String(b.getAttribute('data-pj') === name)); });
    entries.forEach(function (e) { e.li.hidden = e.pj !== name; });
    if (scroll && name) document.querySelector('.pj-title[data-pj="' + name + '"]').scrollIntoView({ block: 'start' });
    update();
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.getAttribute('data-pj');
      if (n === current) n = null;
      try { history.replaceState(null, '', n ? '#' + n : location.pathname); } catch (e) {}
      openProject(n, !!n);
    });
  });

  var ticking = false;
  function update() {
    ticking = false;
    nav.classList.toggle('show', window.scrollY > 160 && !!current);
    if (!current) return;
    var line = window.innerHeight * 0.35;
    var shown = entries.filter(function (e) { return e.pj === current; });
    var cur = 0;
    shown.forEach(function (e, i) { if (e.el.getBoundingClientRect().top <= line) cur = i; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = shown.length - 1;
    shown.forEach(function (e, i) { e.li.classList.toggle('on', i === cur); });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  measure();

  // Open the project named in the address, or the one that holds the linked section
  var hs = location.hash.slice(1);
  var target = hs && document.getElementById(hs);
  var panel = target && target.closest('.pj-panel');
  openProject(hs === 't50' || hs === 'power' ? hs : (panel ? panel.getAttribute('data-pj') : null), !!hs);
})();
