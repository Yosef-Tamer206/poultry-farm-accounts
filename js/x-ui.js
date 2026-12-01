/* Small DOM helpers shared by the extra sections. */
(function () {
  var E = (window.Extras = window.Extras || {});

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') el.className = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    [].concat(kids == null ? [] : kids).forEach(function (c) {
      if (c == null || c === false) return;
      el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    });
    return el;
  }
  var n = function (v) { return Number(v || 0).toLocaleString('en', { maximumFractionDigits: 2 }); };
  var today = function () { return new Date().toISOString().slice(0, 10); };
  var money = function (v) { return n(v) + ' ج.م'; };

  function stat(icon, label, value, unit, cls) {
    return h('div', { class: 'stat ' + (cls || '') }, [
      h('div', { class: 'icon' }, icon),
      h('div', { class: 'label' }, label),
      h('div', { class: 'value' }, [value, unit ? h('small', {}, ' ' + unit) : null])
    ]);
  }
  function header(title, sub) {
    return h('div', { class: 'page-head' }, [h('h1', {}, title), h('p', {}, sub)]);
  }

  /* fields: [{name,label,type,options,placeholder,required,value,step}]  submit(values) -> error text or null */
  function form(title, fields, submit) {
    var err = h('p', { class: 'form-error' });
    var inputs = {};
    var f = h('form', { class: 'entry' });
    fields.forEach(function (fd) {
      var inp;
      if (fd.type === 'select') {
        inp = h('select', { name: fd.name }, fd.options.map(function (o) { return h('option', { value: o }, o); }));
      } else {
        inp = h('input', { name: fd.name, type: fd.type || 'text', placeholder: fd.placeholder || '' });
        if (fd.type === 'number') { inp.min = '0'; inp.step = fd.step || 'any'; }
        if (fd.type === 'date') inp.value = today();
      }
      inputs[fd.name] = inp;
      f.appendChild(h('label', {}, [fd.label, inp]));
    });
    var go = function () {
      var vals = {};
      fields.forEach(function (fd) {
        var v = inputs[fd.name].value;
        vals[fd.name] = fd.type === 'number' ? (v === '' ? NaN : parseFloat(v)) : v.trim();
      });
      var msg = submit(vals);
      if (msg) err.textContent = msg;
    };
    f.appendChild(h('button', { type: 'button', class: 'btn', onclick: go }, 'إضافة'));
    f.addEventListener('submit', function (e) { e.preventDefault(); go(); });
    f.appendChild(err);
    return h('div', { class: 'card', style: 'margin-bottom:18px' }, [h('h2', {}, title), f]);
  }

  /* cols: [{label, cell(row)}]  */
  function table(title, cols, rows, onDelete, extraHead) {
    var head = h('tr', {}, cols.map(function (c) { return h('th', {}, c.label); }).concat([h('th', {})]));
    var body = rows.length ? rows.map(function (r) {
      return h('tr', {}, cols.map(function (c) { return h('td', {}, c.cell(r)); }).concat([
        h('td', {}, r.auto ? badgeless() : h('button', { class: 'btn danger', onclick: function () { if (confirm('تمسح السجل ده؟')) onDelete(r); } }, 'حذف'))
      ]));
    }) : [h('tr', {}, h('td', { colspan: String(cols.length + 1), class: 'empty' }, 'مفيش سجلات لسه'))];
    return h('div', { class: 'card', style: 'margin-bottom:18px' }, [
      h('div', { class: 'x-card-head' }, [h('h2', { style: 'margin:0' }, title), extraHead || null]),
      h('div', { class: 'table-wrap' }, h('table', {}, [h('thead', {}, head), h('tbody', {}, body)]))
    ]);
  }
  function badgeless() { return document.createTextNode(''); }
  function byDateDesc(a, b) { return (b.date || '').localeCompare(a.date || ''); }
  function badge(text, cls) { return h('span', { class: 'badge ' + (cls || 'closed') }, text); }

  E.ui = { h: h, n: n, today: today, money: money, stat: stat, header: header, form: form, table: table, byDateDesc: byDateDesc, badge: badge };
})();
