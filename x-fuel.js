/* الجاز: شراء واستهلاك */
(function () {
  var E = window.Extras, ui = E.ui, h = ui.h, S = E.store;

  function render(root, redraw) {
    var rows = S.list('fuel').slice().sort(ui.byDateDesc);
    var buys = rows.filter(function (r) { return r.kind === 'شراء'; });
    var used = rows.filter(function (r) { return r.kind === 'استهلاك'; });
    var sum = function (a, f) { return a.reduce(function (t, r) { return t + f(r); }, 0); };
    var bought = sum(buys, function (r) { return r.liters; });
    var spent = sum(buys, function (r) { return r.liters * r.pricePerLiter; });
    var usedL = sum(used, function (r) { return r.liters; });
    var stock = bought - usedL;
    root.appendChild(ui.header('⛽ الجاز', 'شراء الجاز واستهلاكه في التدفئة والمولد والمخزون المتبقي'));
    root.appendChild(h('div', { class: 'grid stats' }, [
      ui.stat('🛢️', 'إجمالي المشتريات', ui.n(bought), 'لتر'),
      ui.stat('💸', 'إجمالي التكلفة', ui.n(spent), 'ج.م'),
      ui.stat('🔥', 'المستهلك', ui.n(usedL), 'لتر'),
      ui.stat('📦', 'المتبقي', ui.n(stock), 'لتر', stock < 0 ? 'bad' : 'good')
    ]));
    root.appendChild(ui.form('تسجيل جاز', [
      { name: 'date', label: 'التاريخ', type: 'date' },
      { name: 'kind', label: 'النوع', type: 'select', options: ['شراء', 'استهلاك'] },
      { name: 'liters', label: 'الكمية (لتر)', type: 'number' },
      { name: 'pricePerLiter', label: 'سعر اللتر (للشراء فقط)', type: 'number' },
      { name: 'note', label: 'ملاحظة', placeholder: 'تدفئة / مولد' }
    ], function (v) {
      if (!(v.liters > 0)) return 'الكمية لازم تكون أكبر من صفر';
      if (v.kind === 'شراء' && !(v.pricePerLiter > 0)) return 'اكتب سعر اللتر';
      if (v.kind === 'استهلاك') {
        v.pricePerLiter = 0;
        if (v.liters > stock) return 'الكمية أكبر من المتاح في المخزون (' + ui.n(stock) + ' لتر)';
      }
      S.add('fuel', { date: v.date, kind: v.kind, liters: v.liters, pricePerLiter: v.pricePerLiter, note: v.note });
      redraw();
    }));
    root.appendChild(ui.table('سجل الجاز', [
      { label: 'التاريخ', cell: function (r) { return r.date; } },
      { label: 'النوع', cell: function (r) { return ui.badge(r.kind, r.kind === 'شراء' ? 'active' : 'closed'); } },
      { label: 'الكمية (لتر)', cell: function (r) { return ui.n(r.liters); } },
      { label: 'سعر اللتر', cell: function (r) { return r.kind === 'شراء' ? ui.money(r.pricePerLiter) : '—'; } },
      { label: 'الإجمالي', cell: function (r) { return r.kind === 'شراء' ? h('span', { class: 'money' }, ui.money(r.liters * r.pricePerLiter)) : '—'; } },
      { label: 'ملاحظة', cell: function (r) { return r.note || '—'; } }
    ], rows, function (r) { S.remove('fuel', r.id); redraw(); }));
  }
  E.pages = E.pages || [];
  E.pages.push({ id: 'fuel', icon: '⛽', title: 'الجاز', render: render });
})();
