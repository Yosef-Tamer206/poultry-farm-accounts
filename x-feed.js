/* العلف: المشتريات + المستهلك من السجل اليومي */
(function () {
  var E = window.Extras, ui = E.ui, h = ui.h, S = E.store;

  function render(root, redraw) {
    var rows = S.list('feed').slice().sort(ui.byDateDesc);
    var tons = rows.reduce(function (a, r) { return a + r.tons; }, 0);
    var cost = rows.reduce(function (a, r) { return a + r.tons * r.pricePerTon; }, 0);
    var paid = rows.reduce(function (a, r) { return a + r.paid; }, 0);
    var eatenKg = S.feedConsumedKg();
    var stockKg = tons * 1000 - eatenKg;
    root.appendChild(ui.header('🌾 العلف', 'مشتريات العلف والمدفوع للموردين والمخزون المتبقي'));
    root.appendChild(h('div', { class: 'grid stats' }, [
      ui.stat('🚚', 'إجمالي المشتريات', ui.n(tons), 'طن'),
      ui.stat('💸', 'إجمالي التكلفة', ui.n(cost), 'ج.م'),
      ui.stat('⏳', 'متبقي للموردين', ui.n(cost - paid), 'ج.م', cost - paid > 0 ? 'bad' : 'good'),
      ui.stat('🐔', 'المستهلك (من السجل اليومي)', ui.n(eatenKg), 'كجم'),
      ui.stat('📦', 'المخزون التقديري', ui.n(stockKg), 'كجم', stockKg < 0 ? 'bad' : 'good')
    ]));
    root.appendChild(ui.form('تسجيل شراء علف', [
      { name: 'date', label: 'التاريخ', type: 'date' },
      { name: 'kind', label: 'النوع', type: 'select', options: ['بادي 23%', 'نامي 21%', 'ناهي 19%', 'أخرى'] },
      { name: 'tons', label: 'الكمية (طن)', type: 'number' },
      { name: 'pricePerTon', label: 'سعر الطن (ج.م)', type: 'number' },
      { name: 'supplier', label: 'المورد' },
      { name: 'paid', label: 'المدفوع (ج.م)', type: 'number' }
    ], function (v) {
      if (!(v.tons > 0)) return 'الكمية لازم تكون أكبر من صفر';
      if (!(v.pricePerTon > 0)) return 'سعر الطن لازم يكون أكبر من صفر';
      if (isNaN(v.paid)) v.paid = 0;
      if (v.paid > v.tons * v.pricePerTon) return 'المدفوع أكبر من إجمالي الفاتورة';
      S.add('feed', { date: v.date, kind: v.kind, tons: v.tons, pricePerTon: v.pricePerTon, supplier: v.supplier, paid: v.paid });
      redraw();
    }));
    root.appendChild(ui.table('فواتير العلف', [
      { label: 'التاريخ', cell: function (r) { return r.date; } },
      { label: 'النوع', cell: function (r) { return r.kind; } },
      { label: 'الكمية (طن)', cell: function (r) { return ui.n(r.tons); } },
      { label: 'سعر الطن', cell: function (r) { return ui.money(r.pricePerTon); } },
      { label: 'الإجمالي', cell: function (r) { return h('span', { class: 'money' }, ui.money(r.tons * r.pricePerTon)); } },
      { label: 'المدفوع', cell: function (r) { return ui.money(r.paid); } },
      { label: 'المورد', cell: function (r) { return r.supplier || '—'; } }
    ], rows, function (r) { S.remove('feed', r.id); redraw(); }));
  }
  E.pages = E.pages || [];
  E.pages.push({ id: 'feed', icon: '🌾', title: 'العلف', render: render });
})();
