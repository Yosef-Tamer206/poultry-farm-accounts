/* Adds the extra sections to the sidebar and shows them inside the existing layout. */
(function () {
  var E = window.Extras, current = null;

  function content() { return document.querySelector('main.content'); }
  function nav() { return document.querySelector('.sidebar nav'); }

  function show(id) {
    var page = E.pages.filter(function (p) { return p.id === id; })[0];
    var main = content(); if (!page || !main) return;
    current = id;
    var box = document.getElementById('x-page');
    if (!box) { box = document.createElement('div'); box.id = 'x-page'; main.appendChild(box); }
    box.innerHTML = '';
    page.render(box, function () { var y = window.scrollY; show(id); window.scrollTo(0, y); });
    main.classList.add('x-active');
    [].forEach.call(nav().querySelectorAll('a'), function (a) {
      a.classList.toggle('active', a.getAttribute('data-x') === id);
    });
    var bd = document.querySelector('button.backdrop'); if (bd) bd.click();
  }
  function hide() {
    current = null;
    var main = content(); if (main) main.classList.remove('x-active');
    var box = document.getElementById('x-page'); if (box) box.innerHTML = '';
    [].forEach.call(nav().querySelectorAll('a[data-x]'), function (a) { a.classList.remove('active'); });
  }

  function install() {
    var n = nav(); if (!n || n.querySelector('a[data-x]')) return !!n;
    var tpl = n.querySelector('a'); if (!tpl) return false;
    E.pages.forEach(function (p) {
      var a = tpl.cloneNode(false);            /* keeps Angular's scoped style attribute */
      a.removeAttribute('routerlink'); a.removeAttribute('href'); a.removeAttribute('tabindex');
      a.className = ''; a.setAttribute('data-x', p.id); a.style.cursor = 'pointer';
      var ic = document.createElement('span'); ic.textContent = p.icon;
      a.appendChild(ic); a.appendChild(document.createTextNode(' ' + p.title));
      a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); show(p.id); });
      n.appendChild(a);
    });
    /* any other sidebar link goes back to the normal pages */
    n.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (a && !a.hasAttribute('data-x') && current) hide();
    }, true);
    return true;
  }

  var wanted = decodeURIComponent(location.hash.slice(1)).replace(/^\/?x-/, '');
  var tries = 0, t = setInterval(function () {
    if (install()) { clearInterval(t); if (E.pages.some(function (p) { return p.id === wanted; })) setTimeout(function () { show(wanted); }, 300); } else if (++tries > 100) clearInterval(t);
  }, 100);
})();
