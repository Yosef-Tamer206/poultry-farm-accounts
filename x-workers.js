/* حسابات عمال المزرعة */
(function () {
  var E = window.Extras, ui = E.ui, h = ui.h, S = E.store;
  var thisMonth = function () { return ui.today().slice(0, 7); };

  function render(root, redraw) {
    var workers = S.list('workers'), tx = S.list('workerTx');
    var name = function (id) { var w = workers.filter(function (x) { return x.id === id; })[0]; return w ? w.name : '—'; };
    var m = thisMonth();
    var sum = function (arr, f) { return arr.reduce(function (a, r) { return a + f(r); }, 0); };
    var monthTx = tx.filter(function (t) { return t.date.slice(0, 7) === m; });
    var payroll = sum(workers, function (w) { return w.salary; });
    var paidMonth = sum(monthTx, function (t) { return t.kind === 'خصم' ? 0 : t.amount; });
    var advances = sum(tx.filter(function (t) { return t.kind === 'سلفة'; }), function (t) { return t.amount; });

    root.appendChild(ui.header('👷 حسابات عمال المزرعة', 'المرتبات والسلف والمكافآت لكل عامل'));
    root.appendChild(h('div', { class: 'grid stats' }, [
      ui.stat('👥', 'عدد العمال', workers.length),
      ui.stat('🧾', 'المرتبات الشهرية', ui.n(payroll), 'ج.م'),
      ui.stat('💵', 'المدفوع الشهر ده', ui.n(paidMonth), 'ج.م', 'good'),
      ui.stat('🤝', 'إجمالي السلف', ui.n(advances), 'ج.م', advances ? 'bad' : '')
    ]));

    root.appendChild(h('div', { class: 'two-col' }, [
      ui.form('إضافة عامل', [
        { name: 'name', label: 'الاسم', placeholder: 'محمد أحمد' },
        { name: 'role', label: 'الوظيفة', placeholder: 'عامل' },
        { name: 'salary', label: 'المرتب الشهري (ج.م)', type: 'number' },
        { name: 'phone', label: 'الموبايل', placeholder: '01xxxxxxxxx' }
      ], function (v) {
        if (!v.name) return 'اكتب اسم العامل';
        if (!(v.salary >= 0)) return 'اكتب المرتب';
        S.add('workers', { name: v.name, role: v.role || 'عامل', salary: v.salary, phone: v.phone });
        redraw();
      }),
      workers.length ? ui.form('تسجيل دفعة لعامل', [
        { name: 'workerId', label: 'العامل', type: 'select', options: workers.map(function (w) { return w.name; }) },
        { name: 'date', label: 'التاريخ', type: 'date' },
        { name: 'kind', label: 'النوع', type: 'select', options: ['مرتب', 'سلفة', 'مكافأة', 'خصم'] },
        { name: 'amount', label: 'المبلغ (ج.م)', type: 'number' },
        { name: 'note', label: 'ملاحظة' }
      ], function (v) {
        if (!(v.amount > 0)) return 'المبلغ لازم يكون أكبر من صفر';
        var w = workers.filter(function (x) { return x.name === v.workerId; })[0];
        S.add('workerTx', { workerId: w.id, date: v.date, kind: v.kind, amount: v.amount, note: v.note });
        redraw();
      }) : h('div')
    ]));

    root.appendChild(ui.table('العمال', [
      { label: 'الاسم', cell: function (w) { return w.name; } },
      { label: 'الوظيفة', cell: function (w) { return w.role; } },
      { label: 'المرتب', cell: function (w) { return ui.money(w.salary); } },
      { label: 'المدفوع الشهر ده', cell: function (w) {
        return ui.money(sum(monthTx.filter(function (t) { return t.workerId === w.id && t.kind !== 'خصم'; }), function (t) { return t.amount; }));
      } },
      { label: 'المتبقي', cell: function (w) {
        var paid = sum(monthTx.filter(function (t) { return t.workerId === w.id; }), function (t) { return t.kind === 'خصم' ? -t.amount : (t.kind === 'مكافأة' ? 0 : t.amount); });
        var left = w.salary - paid;
        return h('span', { class: 'money ' + (left > 0 ? 'neg' : 'pos') }, ui.money(left));
      } },
      { label: 'الموبايل', cell: function (w) { return w.phone || '—'; } }
    ], workers, function (w) { S.removeWorker(w.id); redraw(); }));

    root.appendChild(ui.table('سجل الدفعات', [
      { label: 'التاريخ', cell: function (t) { return t.date; } },
      { label: 'العامل', cell: function (t) { return name(t.workerId); } },
      { label: 'النوع', cell: function (t) { return ui.badge(t.kind, t.kind === 'مرتب' ? 'active' : 'closed'); } },
      { label: 'المبلغ', cell: function (t) { return h('span', { class: 'money' }, ui.money(t.amount)); } },
      { label: 'ملاحظة', cell: function (t) { return t.note || '—'; } }
    ], tx.slice().sort(ui.byDateDesc), function (t) { S.remove('workerTx', t.id); redraw(); }));
  }
  E.pages = E.pages || [];
  E.pages.push({ id: 'workers', icon: '👷', title: 'عمال المزرعة', render: render });
})();
