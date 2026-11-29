/* الإنشاءات */
(function () {
  var E = window.Extras, ui = E.ui, h = ui.h, S = E.store;

  function render(root, redraw) {
    var rows = S.list('construction').slice().sort(ui.byDateDesc);
    var cost = rows.reduce(function (a, r) { return a + r.cost; }, 0);
    var paid = rows.reduce(function (a, r) { return a + r.paid; }, 0);
    root.appendChild(ui.header('🏗️ الإنشاءات', 'تكلفة العنابر والخزانات والتجهيزات، وحساب كل عامل (له وعليه). المدفوع بيتخصم من الخزنة تلقائي'));
    root.appendChild(h('div', { class: 'grid stats' }, [
      ui.stat('🧱', 'عدد البنود', rows.length),
      ui.stat('💸', 'إجمالي التكلفة', ui.n(cost), 'ج.م'),
      ui.stat('✅', 'المدفوع', ui.n(paid), 'ج.م', 'good'),
      ui.stat('⏳', 'المتبقي', ui.n(cost - paid), 'ج.م', cost - paid > 0 ? 'bad' : 'good')
    ]));
    root.appendChild(ui.form('إضافة بند إنشاءات', [
      { name: 'date', label: 'التاريخ', type: 'date' },
      { name: 'item', label: 'البند', placeholder: 'عنبر 3 / مواسير / حفر' },
      { name: 'type', label: 'النوع', type: 'select', options: ['مواد', 'عمالة', 'معدات', 'أخرى'] },
      { name: 'contractor', label: 'المقاول / المورد' },
      { name: 'cost', label: 'التكلفة (ج.م)', type: 'number' },
      { name: 'paid', label: 'المدفوع (ج.م)', type: 'number' }
    ], function (v) {
      if (!v.item) return 'اكتب اسم البند';
      if (!(v.cost > 0)) return 'التكلفة لازم تكون أكبر من صفر';
      if (isNaN(v.paid)) v.paid = 0;
      if (v.paid > v.cost) return 'المدفوع أكبر من التكلفة';
      S.add('construction', { date: v.date, item: v.item, type: v.type, contractor: v.contractor, cost: v.cost, paid: v.paid });
      redraw();
    }));
    root.appendChild(ui.table('بنود الإنشاءات', [
      { label: 'التاريخ', cell: function (r) { return r.date; } },
      { label: 'البند', cell: function (r) { return r.item; } },
      { label: 'النوع', cell: function (r) { return r.type; } },
      { label: 'المقاول', cell: function (r) { return r.contractor || '—'; } },
      { label: 'التكلفة', cell: function (r) { return ui.money(r.cost); } },
      { label: 'المدفوع', cell: function (r) { return ui.money(r.paid); } },
      { label: 'الحالة', cell: function (r) {
        var left = r.cost - r.paid;
        return left > 0 ? ui.badge('متبقي ' + ui.n(left), 'closed') : ui.badge('مسدد', 'active');
      } }
    ], rows, function (r) { S.remove('construction', r.id); redraw(); }));
    accounts(root, redraw);
  }
  /* حساب كل عامل: له (أجر مستحق) وعليه (دفعات وسلف وخصومات) */
  var KINDS = ['أجر مستحق', 'دفعة', 'سلفة', 'خصم'];
  function accounts(root, redraw) {
    var ws = S.list('conWorkers'), tx = S.list('conTx');
    var sumFor = function (id, pred) {
      return tx.filter(function (t) { return t.workerId === id && pred(t); }).reduce(function (a, t) { return a + t.amount; }, 0);
    };
    var lah = function (id) { return sumFor(id, function (t) { return t.kind === 'أجر مستحق'; }); };
    var alaih = function (id) { return sumFor(id, function (t) { return t.kind !== 'أجر مستحق'; }); };
    var totalLah = ws.reduce(function (a, w) { return a + lah(w.id); }, 0);
    var totalAlaih = ws.reduce(function (a, w) { return a + alaih(w.id); }, 0);

    root.appendChild(h('div', { class: 'page-head', style: 'margin-top:28px' }, [h('h2', { style: 'font-size:22px;margin:0' }, '👷 حسابات عمال الإنشاءات'),
      h('p', {}, 'لكل عامل: له (أجره المستحق) وعليه (اللي أخده دفعات وسلف وخصومات) والصافي. الدفعات والسلف بتتخصم من الخزنة تلقائي.')]));
    root.appendChild(h('div', { class: 'grid stats' }, [
      ui.stat('📥', 'إجمالي له', ui.n(totalLah), 'ج.م'),
      ui.stat('📤', 'إجمالي عليه', ui.n(totalAlaih), 'ج.م'),
      ui.stat('⚖️', 'الصافي', ui.n(Math.abs(totalLah - totalAlaih)), totalLah >= totalAlaih ? 'ج.م (لهم)' : 'ج.م (عليهم)', totalLah >= totalAlaih ? 'bad' : 'good')
    ]));
    root.appendChild(h('div', { class: 'two-col' }, [
      ui.form('إضافة عامل إنشاءات', [
        { name: 'name', label: 'الاسم', placeholder: 'معلم / عامل' },
        { name: 'trade', label: 'الصنعة', placeholder: 'بنّاء / سباك / نجار' }
      ], function (v) {
        if (!v.name) return 'اكتب اسم العامل';
        S.add('conWorkers', { name: v.name, trade: v.trade });
        redraw();
      }),
      ws.length ? ui.form('تسجيل حركة على حساب عامل', [
        { name: 'worker', label: 'العامل', type: 'select', options: ws.map(function (w) { return w.name; }) },
        { name: 'date', label: 'التاريخ', type: 'date' },
        { name: 'kind', label: 'النوع', type: 'select', options: KINDS },
        { name: 'amount', label: 'المبلغ (ج.م)', type: 'number' },
        { name: 'note', label: 'ملاحظة' }
      ], function (v) {
        if (!(v.amount > 0)) return 'المبلغ لازم يكون أكبر من صفر';
        var w = ws.filter(function (x) { return x.name === v.worker; })[0];
        S.add('conTx', { workerId: w.id, date: v.date, kind: v.kind, amount: v.amount, note: v.note });
        redraw();
      }) : h('div')
    ]));

    ws.forEach(function (w) {
      var l = lah(w.id), a = alaih(w.id), net = l - a;
      var rows = tx.filter(function (t) { return t.workerId === w.id; }).sort(ui.byDateDesc);
      var verdict = net > 0 ? 'ليه عندنا ' + ui.money(net) : net < 0 ? 'عليه لينا ' + ui.money(-net) : 'الحساب متصفّي';
      var del = h('button', { class: 'btn danger', onclick: function () { if (confirm('تمسح حساب ' + w.name + ' بكل حركاته؟')) { S.removeConWorker(w.id); redraw(); } } }, 'حذف الحساب');
      var card = ui.table('حساب: ' + w.name + (w.trade ? ' (' + w.trade + ')' : ''), [
        { label: 'التاريخ', cell: function (t) { return t.date; } },
        { label: 'البيان', cell: function (t) { return t.kind + (t.note ? ' — ' + t.note : ''); } },
        { label: 'له', cell: function (t) { return t.kind === 'أجر مستحق' ? h('span', { class: 'money pos' }, ui.money(t.amount)) : ''; } },
        { label: 'عليه', cell: function (t) { return t.kind !== 'أجر مستحق' ? h('span', { class: 'money neg' }, ui.money(t.amount)) : ''; } }
      ], rows, function (t) { S.remove('conTx', t.id); redraw(); }, del);
      card.appendChild(h('div', { class: 'x-balance' }, [
        h('span', {}, 'له: ' + ui.money(l)), h('span', {}, 'عليه: ' + ui.money(a)),
        h('strong', { class: net > 0 ? 'neg' : 'pos' }, 'الصافي: ' + verdict)
      ]));
      root.appendChild(card);
    });
  }

  E.pages = E.pages || [];
  E.pages.push({ id: 'construction', icon: '🏗️', title: 'الإنشاءات', render: render });
})();
