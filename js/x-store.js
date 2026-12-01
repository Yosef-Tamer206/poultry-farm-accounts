/* Storage for the extra sections (workers, construction, feed, fuel, cash box). */
(function () {
  var KEY = 'poultry-extras-v1';
  var uid = function () { return Math.random().toString(36).slice(2, 9) + Date.now().toString(36); };

  function seed() {
    var w1 = uid(), w2 = uid(), w3 = uid(), c1 = uid(), c2 = uid();
    return {
      workers: [
        { id: w1, name: 'محمد عبد الله', role: 'مشرف العنبر', salary: 4500, phone: '01012345678' },
        { id: w2, name: 'سيد إبراهيم', role: 'عامل', salary: 3200, phone: '01123456789' },
        { id: w3, name: 'حسن علي', role: 'عامل', salary: 3200, phone: '01234567890' }
      ],
      workerTx: [
        { id: uid(), workerId: w1, date: '2026-11-05', kind: 'مرتب', amount: 4500, note: 'مرتب أكتوبر' },
        { id: uid(), workerId: w2, date: '2026-11-05', kind: 'مرتب', amount: 3200, note: 'مرتب أكتوبر' },
        { id: uid(), workerId: w3, date: '2026-11-05', kind: 'مرتب', amount: 3200, note: 'مرتب أكتوبر' },
        { id: uid(), workerId: w2, date: '2026-11-18', kind: 'سلفة', amount: 500, note: '' },
        { id: uid(), workerId: w1, date: '2026-11-22', kind: 'مكافأة', amount: 300, note: 'نسبة نفوق قليلة' }
      ],
      construction: [
        { id: uid(), date: '2026-10-05', item: 'تجهيز العنبر 1', type: 'مواد', contractor: 'مقاول الحاج رمضان', cost: 38000, paid: 38000 },
        { id: uid(), date: '2026-10-12', item: 'خزان مياه 5 طن', type: 'معدات', contractor: 'ورشة الفيوم', cost: 12500, paid: 8000 },
        { id: uid(), date: '2026-11-03', item: 'سقف وعزل العنبر 2', type: 'عمالة', contractor: 'معلم صلاح', cost: 21000, paid: 10000 }
      ],
      conWorkers: [
        { id: c1, name: 'معلم صلاح', trade: 'بنّاء' },
        { id: c2, name: 'عم رمضان', trade: 'نجار / حداد' }
      ],
      conTx: [
        { id: uid(), workerId: c1, date: '2026-11-03', kind: 'أجر مستحق', amount: 21000, note: 'سقف وعزل العنبر 2' },
        { id: uid(), workerId: c1, date: '2026-11-04', kind: 'سلفة', amount: 4000, note: '' },
        { id: uid(), workerId: c1, date: '2026-11-15', kind: 'دفعة', amount: 6000, note: '' },
        { id: uid(), workerId: c2, date: '2026-10-25', kind: 'أجر مستحق', amount: 7500, note: 'أبواب وشبابيك' },
        { id: uid(), workerId: c2, date: '2026-10-30', kind: 'دفعة', amount: 9000, note: 'دفع زيادة بالخطأ' }
      ],
      feed: [
        { id: uid(), date: '2026-10-20', kind: 'بادي 23%', tons: 3, pricePerTon: 19500, supplier: 'مصنع الصفا', paid: 58500 },
        { id: uid(), date: '2026-11-05', kind: 'نامي 21%', tons: 5, pricePerTon: 18700, supplier: 'مصنع الصفا', paid: 60000 },
        { id: uid(), date: '2026-11-20', kind: 'نامي 21%', tons: 4, pricePerTon: 18900, supplier: 'مصنع الصفا', paid: 75600 }
      ],
      fuel: [
        { id: uid(), date: '2026-10-18', kind: 'شراء', liters: 400, pricePerLiter: 15.5, note: 'جاز للتدفئة' },
        { id: uid(), date: '2026-11-01', kind: 'شراء', liters: 600, pricePerLiter: 15.5, note: 'جاز للتدفئة' },
        { id: uid(), date: '2026-11-10', kind: 'استهلاك', liters: 180, pricePerLiter: 0, note: 'دفايات العنبر' },
        { id: uid(), date: '2026-11-24', kind: 'استهلاك', liters: 210, pricePerLiter: 0, note: 'دفايات + مولد' }
      ],
      cash: [
        { id: uid(), date: '2026-10-15', kind: 'وارد', amount: 350000, desc: 'رصيد افتتاحي', party: 'صاحب المزرعة' },
        { id: uid(), date: '2026-11-12', kind: 'وارد', amount: 100000, desc: 'دفعة من المالك', party: 'صاحب المزرعة' }
      ]
    };
  }

  var state = null;
  function load() {
    if (state) return state;
    try { var raw = localStorage.getItem(KEY); if (raw) { state = JSON.parse(raw); return state; } } catch (e) {}
    state = seed();
    save();
    return state;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  window.Extras = window.Extras || {};
  window.Extras.store = {
    list: function (key) { return load()[key] || []; },
    add: function (key, row) { var s = load(); row.id = uid(); (s[key] = s[key] || []).push(row); save(); },
    remove: function (key, id) { var s = load(); s[key] = (s[key] || []).filter(function (r) { return r.id !== id; }); save(); },
    removeConWorker: function (id) {
      var s = load();
      s.conWorkers = s.conWorkers.filter(function (w) { return w.id !== id; });
      s.conTx = s.conTx.filter(function (t) { return t.workerId !== id; });
      save();
    },
    mainExpenses: function () {
      try { return JSON.parse(localStorage.getItem('poultry-accounts-v1')).expenses || []; } catch (e) { return []; }
    },
    removeWorker: function (id) {
      var s = load();
      s.workers = s.workers.filter(function (w) { return w.id !== id; });
      s.workerTx = s.workerTx.filter(function (t) { return t.workerId !== id; });
      save();
    },
    reset: function () { state = seed(); save(); },
    /* feed eaten by the flocks, taken from the main daily log */
    feedConsumedKg: function () {
      try {
        var d = JSON.parse(localStorage.getItem('poultry-accounts-v1'));
        return (d.daily || []).reduce(function (a, r) { return a + (r.feedKg || 0); }, 0);
      } catch (e) { return 0; }
    }
  };
})();
