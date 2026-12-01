/* الخزنة: وارد ومنصرف ورصيد */
(function () {
  var E = window.Extras, ui = E.ui, h = ui.h, S = E.store;

  /* every expense from the other sections, taken out of the box automatically */
  function autoOut() {
    var o = [], wn = {}, cn = {};
    S.list('workers').forEach(function (w) { wn[w.id] = w.name; });
    S.list('conWorkers').forEach(function (w) { cn[w.id] = w.name; });
    S.list('workerTx').forEach(function (t) {
      if (t.kind !== 'خصم') o.push({ date: t.date, amount: t.amount, desc: t.kind + ' عامل: ' + (wn[t.workerId] || ''), src: 'عمال المزرعة' });
    });
    S.list('construction').forEach(function (c) {
      if (c.paid > 0) o.push({ date: c.date, amount: c.paid, desc: c.item, src: 'الإنشاءات' });
    });
    S.list('conTx').forEach(function (t) {
      if (t.kind === 'دفعة' || t.kind === 'سلفة') o.push({ date: t.date, amount: t.amount, desc: t.kind + ' لـ ' + (cn[t.workerId] || ''), src: 'عمال الإنشاءات' });
    });
    S.list('feed').forEach(function (f) {
      if (f.paid > 0) o.push({ date: f.date, amount: f.paid, desc: 'علف ' + f.kind + (f.supplier ? ' — ' + f.supplier : ''), src: 'العلف' });
    });
    S.list('fuel').forEach(function (f) {
      if (f.kind === 'شراء') o.push({ date: f.date, amount: f.liters * f.pricePerLiter, desc: 'جاز ' + f.liters + ' لتر', src: 'الجاز' });
    });
    /* expenses typed in the main Expenses page, except the categories already covered above */
    S.mainExpenses().forEach(function (e) {
      if (['علف', 'عمالة', 'وقود وكهرباء'].indexOf(e.category) === -1) o.push({ date: e.date, amount: e.amount, desc: e.description, src: 'المصروفات' });
    });
    return o;
  }

  function render(root, redraw) {
    var manual = S.list('cash');
    var auto = autoOut();
    var rows = manual.map(function (r) { return { id: r.id, date: r.date, kind: r.kind, amount: r.amount, desc: r.desc, party: r.party }; })
      .concat(auto.map(function (r) { return { auto: true, date: r.date, kind: 'منصرف', amount: r.amount, desc: r.desc, party: r.src }; }))
      .sort(ui.byDateDesc);
    var autoTotal = auto.reduce(function (a, r) { return a + r.amount; }, 0);
    var inn = rows.filter(function (r) { return r.kind === 'وارد'; }).reduce(function (a, r) { return a + r.amount; }, 0);
    var out = rows.filter(function (r) { return r.kind === 'منصرف'; }).reduce(function (a, r) { return a + r.amount; }, 0);
    var bal = inn - out;
    root.appendChild(ui.header('🏦 الخزنة', 'الوارد والمنصرف ورصيد الخزنة. مصروفات العمال والإنشاءات والعلف والجاز بتتخصم هنا تلقائي'));
    root.appendChild(h('div', { class: 'grid stats' }, [
      ui.stat('⬇️', 'إجمالي الوارد', ui.n(inn), 'ج.م', 'good'),
      ui.stat('⬆️', 'إجمالي المنصرف', ui.n(out), 'ج.م', 'bad'),
      ui.stat('🤖', 'منها تلقائي', ui.n(autoTotal), 'ج.م'),
      ui.stat('💰', 'رصيد الخزنة', ui.n(bal), 'ج.م', bal < 0 ? 'bad' : 'good')
    ]));
    root.appendChild(ui.form('حركة جديدة', [
      { name: 'date', label: 'التاريخ', type: 'date' },
      { name: 'kind', label: 'النوع', type: 'select', options: ['وارد', 'منصرف'] },
      { name: 'amount', label: 'المبلغ (ج.م)', type: 'number' },
      { name: 'desc', label: 'البيان', placeholder: 'دفعة علف / مرتبات' },
      { name: 'party', label: 'الجهة', placeholder: 'اسم الشخص أو المورد' }
    ], function (v) {
      if (!v.desc) return 'اكتب البيان';
      if (!(v.amount > 0)) return 'المبلغ لازم يكون أكبر من صفر';
      if (v.kind === 'منصرف' && v.amount > bal) return 'المبلغ أكبر من رصيد الخزنة (' + ui.n(bal) + ' ج.م)';
      S.add('cash', { date: v.date, kind: v.kind, amount: v.amount, desc: v.desc, party: v.party });
      redraw();
    }));
    root.appendChild(ui.table('حركة الخزنة', [
      { label: 'التاريخ', cell: function (r) { return r.date; } },
      { label: 'النوع', cell: function (r) { return ui.badge(r.kind, r.kind === 'وارد' ? 'active' : 'closed'); } },
      { label: 'البيان', cell: function (r) { return r.auto ? [r.desc, ' ', ui.badge('تلقائي', 'active')] : r.desc; } },
      { label: 'الجهة', cell: function (r) { return r.party || '—'; } },
      { label: 'المبلغ', cell: function (r) { return h('span', { class: 'money ' + (r.kind === 'وارد' ? 'pos' : 'neg') }, (r.kind === 'وارد' ? '+' : '−') + ui.money(r.amount)); } }
    ], rows, function (r) { if (r.auto) { alert('الحركة دي تلقائية، امسحها من القسم الأصلي بتاعها'); return; } S.remove('cash', r.id); redraw(); }));
  }
  E.pages = E.pages || [];
  E.pages.push({ id: 'cash', icon: '🏦', title: 'الخزنة', render: render });
})();
