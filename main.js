(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/ng/main.js
  var require_main = __commonJS({
    "src/ng/main.js"() {
      var T0 = Object.defineProperty;
      var A0 = Object.defineProperties;
      var N0 = Object.getOwnPropertyDescriptors;
      var gp = Object.getOwnPropertySymbols;
      var R0 = Object.prototype.hasOwnProperty;
      var x0 = Object.prototype.propertyIsEnumerable;
      var mp = (e, t, n) => t in e ? T0(e, t, { enumerable: true, configurable: true, writable: true, value: n }) : e[t] = n;
      var D = (e, t) => {
        for (var n in t ||= {}) R0.call(t, n) && mp(e, n, t[n]);
        if (gp) for (var n of gp(t)) x0.call(t, n) && mp(e, n, t[n]);
        return e;
      };
      var T = (e, t) => A0(e, N0(t));
      var Uo = [null];
      var ms = [false];
      var Xn = 1;
      var O0 = null;
      var Ae = /* @__PURE__ */ Symbol("SIGNAL");
      function M(e) {
        let t = Uo[0];
        return Uo[0] = e, t;
      }
      function ys() {
        return Uo[0];
      }
      var In = { version: 0, lastCleanEpoch: 0, dirty: false, producers: void 0, producersTail: void 0, consumers: void 0, consumersTail: void 0, recomputing: false, consumerAllowSignalWrites: false, consumerIsAlwaysLive: false, kind: "unknown", producerMustRecompute: () => false, producerRecomputeValue: () => {
      }, consumerMarkedDirty: () => {
      }, consumerOnSignalRead: () => {
      } };
      function bn(e) {
        if (ms[0]) throw new Error("");
        let t = Uo[0];
        if (t === null) return;
        t.consumerOnSignalRead(e);
        let n = t.producersTail;
        if (n !== void 0 && n.producer === e) return;
        let r, o = t.recomputing;
        if (o && (r = n !== void 0 ? n.nextProducer : t.producers, r !== void 0 && r.producer === e)) {
          t.producersTail = r, r.lastReadVersion = e.version, r.knownValidAtEpoch = Xn;
          return;
        }
        let i = e.consumersTail;
        if (i !== void 0 && i.consumer === t && (!o || i.knownValidAtEpoch === Xn)) return;
        let s = $r(t), a = { producer: e, consumer: t, nextProducer: r, prevConsumer: void 0, knownValidAtEpoch: Xn, lastReadVersion: e.version, nextConsumer: void 0 };
        t.producersTail = a, n !== void 0 ? n.nextProducer = a : t.producers = a, s && Cp(e, a);
      }
      function yp() {
        Xn++;
      }
      function Sn(e) {
        if (!($r(e) && !e.dirty) && !(!e.dirty && e.lastCleanEpoch === Xn)) {
          if (!e.producerMustRecompute(e) && !Ho(e)) {
            Hr(e);
            return;
          }
          e.producerRecomputeValue(e), Hr(e);
        }
      }
      function hc(e) {
        if (e.consumers === void 0) return;
        let t = ms[0];
        ms[0] = true;
        try {
          for (let n = e.consumers; n !== void 0; n = n.nextConsumer) {
            let r = n.consumer;
            r.dirty || k0(r);
          }
        } finally {
          ms[0] = t;
        }
      }
      function gc() {
        return Uo[0]?.consumerAllowSignalWrites !== false;
      }
      function k0(e) {
        e.dirty = true, hc(e), e.consumerMarkedDirty?.(e);
      }
      function Hr(e) {
        e.dirty = false, e.lastCleanEpoch = Xn;
      }
      function wn(e) {
        return e && vp(e), M(e);
      }
      function vp(e) {
        if (e.producersTail?.knownValidAtEpoch === Xn) {
          let t = e.producers;
          for (; t !== void 0; ) t.knownValidAtEpoch = null, t = t.nextProducer;
        }
        e.producersTail = void 0, e.recomputing = true;
      }
      function tr(e, t) {
        M(t), e && Dp(e);
      }
      function Dp(e) {
        e.recomputing = false;
        let t = e.producersTail, n = t !== void 0 ? t.nextProducer : e.producers;
        if (n !== void 0) {
          if ($r(e)) do
            n = mc(n);
          while (n !== void 0);
          t !== void 0 ? t.nextProducer = void 0 : e.producers = void 0;
        }
      }
      function Ho(e) {
        for (let t = e.producers; t !== void 0; t = t.nextProducer) {
          let n = t.producer, r = t.lastReadVersion;
          if (r !== n.version || (Sn(n), r !== n.version)) return true;
        }
        return false;
      }
      function nr(e) {
        if ($r(e)) {
          let t = e.producers;
          for (; t !== void 0; ) t = mc(t);
        }
        e.producers = void 0, e.producersTail = void 0, e.consumers = void 0, e.consumersTail = void 0;
      }
      function Cp(e, t) {
        let n = e.consumersTail, r = $r(e);
        if (n !== void 0 ? (t.nextConsumer = n.nextConsumer, n.nextConsumer = t) : (t.nextConsumer = void 0, e.consumers = t), t.prevConsumer = n, e.consumersTail = t, !r) for (let o = e.producers; o !== void 0; o = o.nextProducer) Cp(o.producer, o);
      }
      function mc(e) {
        let t = e.producer, n = e.nextProducer, r = e.nextConsumer, o = e.prevConsumer;
        if (e.nextConsumer = void 0, e.prevConsumer = void 0, r !== void 0 ? r.prevConsumer = o : t.consumersTail = o, o !== void 0) o.nextConsumer = r;
        else if (t.consumers = r, !$r(t)) {
          let i = t.producers;
          for (; i !== void 0; ) i = mc(i);
        }
        return n;
      }
      function $r(e) {
        return e.consumerIsAlwaysLive || e.consumers !== void 0;
      }
      function $o(e) {
        O0?.(e);
      }
      function Go(e, t) {
        return Object.is(e, t);
      }
      function vs(e, t) {
        let n = Object.create(F0);
        n.computation = e, t !== void 0 && (n.equal = t);
        let r = () => {
          if (Sn(n), bn(n), n.value === lt) throw n.error;
          return n.value;
        };
        return r[Ae] = n, $o(n), r;
      }
      var Jn = /* @__PURE__ */ Symbol("UNSET");
      var er = /* @__PURE__ */ Symbol("COMPUTING");
      var lt = /* @__PURE__ */ Symbol("ERRORED");
      var F0 = T(D({}, In), { value: Jn, dirty: true, error: null, equal: Go, kind: "computed", producerMustRecompute(e) {
        return e.value === Jn || e.value === er;
      }, producerRecomputeValue(e) {
        if (e.value === er) throw new Error("");
        let t = e.value;
        e.value = er;
        let n = wn(e), r, o = false;
        try {
          r = e.computation(), M(null), o = t !== Jn && t !== lt && r !== lt && e.equal(t, r), e.error = null;
        } catch (i) {
          r = lt, e.error = i;
        } finally {
          tr(e, n);
        }
        if (o) {
          e.value = t;
          return;
        }
        e.value = r, e.version++;
      } });
      function P0() {
        throw new Error();
      }
      var Ep = P0;
      function _p(e) {
        Ep(e);
      }
      function yc(e) {
        Ep = e;
      }
      var L0 = null;
      function vc(e, t) {
        let n = Object.create(zo);
        n.value = e, t !== void 0 && (n.equal = t);
        let r = () => Ip(n);
        return r[Ae] = n, $o(n), [r, (s) => Mn(n, s), (s) => Ds(n, s)];
      }
      function Ip(e) {
        return bn(e), e.value;
      }
      function Mn(e, t) {
        gc() || _p(e), e.equal(e.value, t) || (e.value = t, V0(e));
      }
      function Ds(e, t) {
        gc() || _p(e), Mn(e, t(e.value));
      }
      var zo = T(D({}, In), { equal: Go, value: void 0, kind: "signal" });
      function V0(e) {
        e.version++, yp(), hc(e), L0?.(e);
      }
      var Dc = T(D({}, In), { consumerIsAlwaysLive: true, consumerAllowSignalWrites: true, dirty: true, kind: "effect" });
      function Cc(e) {
        if (e.dirty = false, e.version > 0 && !Ho(e)) return;
        e.version++;
        let t = wn(e);
        try {
          e.cleanup(), e.fn();
        } finally {
          tr(e, t);
        }
      }
      var Ec = [void 0];
      function Cs() {
        return Ec[0];
      }
      function Pt(e) {
        let t = Ec[0];
        return Ec[0] = e, t;
      }
      var bp = /* @__PURE__ */ Symbol("NotFound");
      function Gr(e) {
        return e === bp || e?.name === "\u0275NotFound";
      }
      function _c(e, t, n) {
        let r = Object.create(j0);
        r.source = e, r.computation = t, n != null && (r.equal = n);
        let i = () => {
          if (Sn(r), bn(r), r.value === lt) throw r.error;
          return r.value;
        };
        return i[Ae] = r, $o(r), i;
      }
      function Ic(e, t) {
        Sn(e), Mn(e, t), Hr(e), e.error = null;
      }
      function Sp(e, t) {
        if (Sn(e), e.value === lt) throw e.error;
        Ds(e, t), Hr(e);
      }
      var j0 = T(D({}, In), { value: Jn, dirty: true, error: null, equal: Go, kind: "linkedSignal", producerMustRecompute(e) {
        return e.value === Jn || e.value === er;
      }, producerRecomputeValue(e) {
        if (e.value === er) throw new Error("");
        let t = e.value;
        e.value = er;
        let n = wn(e), r, o = false;
        try {
          let i = e.source(), s = t !== Jn && t !== lt, a = s ? { source: e.sourceValue, value: t } : void 0;
          r = e.computation(i, a), e.sourceValue = i, M(null), o = s && r !== lt && e.equal(t, r), e.error = null;
        } catch (i) {
          r = lt, e.error = i;
        } finally {
          tr(e, n);
        }
        if (o) {
          e.value = t;
          return;
        }
        e.value = r, e.version++;
      } });
      function wp(e) {
        let t = M(null);
        try {
          return e();
        } finally {
          M(t);
        }
      }
      function F(e) {
        return typeof e == "function";
      }
      function zr(e) {
        let n = e((r) => {
          Error.call(r), r.stack = new Error().stack;
        });
        return n.prototype = Object.create(Error.prototype), n.prototype.constructor = n, n;
      }
      var Es = zr((e) => function(n) {
        e(this), this.message = n ? `${n.length} errors occurred during unsubscription:
${n.map((r, o) => `${o + 1}) ${r.toString()}`).join(`
  `)}` : "", this.name = "UnsubscriptionError", this.errors = n;
      });
      function Wo(e, t) {
        if (e) {
          let n = e.indexOf(t);
          0 <= n && e.splice(n, 1);
        }
      }
      var Se = class e {
        constructor(t) {
          this.initialTeardown = t, this.closed = false, this._parentage = null, this._finalizers = null;
        }
        unsubscribe() {
          let t;
          if (!this.closed) {
            this.closed = true;
            let { _parentage: n } = this;
            if (n) if (this._parentage = null, Array.isArray(n)) for (let i of n) i.remove(this);
            else n.remove(this);
            let { initialTeardown: r } = this;
            if (F(r)) try {
              r();
            } catch (i) {
              t = i instanceof Es ? i.errors : [i];
            }
            let { _finalizers: o } = this;
            if (o) {
              this._finalizers = null;
              for (let i of o) try {
                Mp(i);
              } catch (s) {
                t = t ?? [], s instanceof Es ? t = [...t, ...s.errors] : t.push(s);
              }
            }
            if (t) throw new Es(t);
          }
        }
        add(t) {
          var n;
          if (t && t !== this) if (this.closed) Mp(t);
          else {
            if (t instanceof e) {
              if (t.closed || t._hasParent(this)) return;
              t._addParent(this);
            }
            (this._finalizers = (n = this._finalizers) !== null && n !== void 0 ? n : []).push(t);
          }
        }
        _hasParent(t) {
          let { _parentage: n } = this;
          return n === t || Array.isArray(n) && n.includes(t);
        }
        _addParent(t) {
          let { _parentage: n } = this;
          this._parentage = Array.isArray(n) ? (n.push(t), n) : n ? [n, t] : t;
        }
        _removeParent(t) {
          let { _parentage: n } = this;
          n === t ? this._parentage = null : Array.isArray(n) && Wo(n, t);
        }
        remove(t) {
          let { _finalizers: n } = this;
          n && Wo(n, t), t instanceof e && t._removeParent(this);
        }
      };
      Se.EMPTY = (() => {
        let e = new Se();
        return e.closed = true, e;
      })();
      var bc = Se.EMPTY;
      function _s(e) {
        return e instanceof Se || e && "closed" in e && F(e.remove) && F(e.add) && F(e.unsubscribe);
      }
      function Mp(e) {
        F(e) ? e() : e.unsubscribe();
      }
      var _t = { onUnhandledError: null, onStoppedNotification: null, Promise: void 0, useDeprecatedSynchronousErrorHandling: false, useDeprecatedNextContext: false };
      var Wr = { setTimeout(e, t, ...n) {
        let { delegate: r } = Wr;
        return r?.setTimeout ? r.setTimeout(e, t, ...n) : setTimeout(e, t, ...n);
      }, clearTimeout(e) {
        let { delegate: t } = Wr;
        return (t?.clearTimeout || clearTimeout)(e);
      }, delegate: void 0 };
      function Is(e) {
        Wr.setTimeout(() => {
          let { onUnhandledError: t } = _t;
          if (t) t(e);
          else throw e;
        });
      }
      function qo() {
      }
      var Tp = Sc("C", void 0, void 0);
      function Ap(e) {
        return Sc("E", void 0, e);
      }
      function Np(e) {
        return Sc("N", e, void 0);
      }
      function Sc(e, t, n) {
        return { kind: e, value: t, error: n };
      }
      var rr = null;
      function qr(e) {
        if (_t.useDeprecatedSynchronousErrorHandling) {
          let t = !rr;
          if (t && (rr = { errorThrown: false, error: null }), e(), t) {
            let { errorThrown: n, error: r } = rr;
            if (rr = null, n) throw r;
          }
        } else e();
      }
      function Rp(e) {
        _t.useDeprecatedSynchronousErrorHandling && rr && (rr.errorThrown = true, rr.error = e);
      }
      var or = class extends Se {
        constructor(t) {
          super(), this.isStopped = false, t ? (this.destination = t, _s(t) && t.add(this)) : this.destination = H0;
        }
        static create(t, n, r) {
          return new Kr(t, n, r);
        }
        next(t) {
          this.isStopped ? Mc(Np(t), this) : this._next(t);
        }
        error(t) {
          this.isStopped ? Mc(Ap(t), this) : (this.isStopped = true, this._error(t));
        }
        complete() {
          this.isStopped ? Mc(Tp, this) : (this.isStopped = true, this._complete());
        }
        unsubscribe() {
          this.closed || (this.isStopped = true, super.unsubscribe(), this.destination = null);
        }
        _next(t) {
          this.destination.next(t);
        }
        _error(t) {
          try {
            this.destination.error(t);
          } finally {
            this.unsubscribe();
          }
        }
        _complete() {
          try {
            this.destination.complete();
          } finally {
            this.unsubscribe();
          }
        }
      };
      var B0 = Function.prototype.bind;
      function wc(e, t) {
        return B0.call(e, t);
      }
      var Tc = class {
        constructor(t) {
          this.partialObserver = t;
        }
        next(t) {
          let { partialObserver: n } = this;
          if (n.next) try {
            n.next(t);
          } catch (r) {
            bs(r);
          }
        }
        error(t) {
          let { partialObserver: n } = this;
          if (n.error) try {
            n.error(t);
          } catch (r) {
            bs(r);
          }
          else bs(t);
        }
        complete() {
          let { partialObserver: t } = this;
          if (t.complete) try {
            t.complete();
          } catch (n) {
            bs(n);
          }
        }
      };
      var Kr = class extends or {
        constructor(t, n, r) {
          super();
          let o;
          if (F(t) || !t) o = { next: t ?? void 0, error: n ?? void 0, complete: r ?? void 0 };
          else {
            let i;
            this && _t.useDeprecatedNextContext ? (i = Object.create(t), i.unsubscribe = () => this.unsubscribe(), o = { next: t.next && wc(t.next, i), error: t.error && wc(t.error, i), complete: t.complete && wc(t.complete, i) }) : o = t;
          }
          this.destination = new Tc(o);
        }
      };
      function bs(e) {
        _t.useDeprecatedSynchronousErrorHandling ? Rp(e) : Is(e);
      }
      function U0(e) {
        throw e;
      }
      function Mc(e, t) {
        let { onStoppedNotification: n } = _t;
        n && Wr.setTimeout(() => n(e, t));
      }
      var H0 = { closed: true, next: qo, error: U0, complete: qo };
      var Yr = typeof Symbol == "function" && Symbol.observable || "@@observable";
      function It(e) {
        return e;
      }
      function Ss(...e) {
        return Ac(e);
      }
      function Ac(e) {
        return e.length === 0 ? It : e.length === 1 ? e[0] : function(n) {
          return e.reduce((r, o) => o(r), n);
        };
      }
      var U = class e {
        constructor(t) {
          t && (this._subscribe = t);
        }
        lift(t) {
          let n = new e();
          return n.source = this, n.operator = t, n;
        }
        subscribe(t, n, r) {
          let o = G0(t) ? t : new Kr(t, n, r);
          return qr(() => {
            let { operator: i, source: s } = this;
            o.add(i ? i.call(o, s) : s ? this._subscribe(o) : this._trySubscribe(o));
          }), o;
        }
        _trySubscribe(t) {
          try {
            return this._subscribe(t);
          } catch (n) {
            t.error(n);
          }
        }
        forEach(t, n) {
          return n = xp(n), new n((r, o) => {
            let i = new Kr({ next: (s) => {
              try {
                t(s);
              } catch (a) {
                o(a), i.unsubscribe();
              }
            }, error: o, complete: r });
            this.subscribe(i);
          });
        }
        _subscribe(t) {
          var n;
          return (n = this.source) === null || n === void 0 ? void 0 : n.subscribe(t);
        }
        [Yr]() {
          return this;
        }
        pipe(...t) {
          return Ac(t)(this);
        }
        toPromise(t) {
          return t = xp(t), new t((n, r) => {
            let o;
            this.subscribe((i) => o = i, (i) => r(i), () => n(o));
          });
        }
      };
      U.create = (e) => new U(e);
      function xp(e) {
        var t;
        return (t = e ?? _t.Promise) !== null && t !== void 0 ? t : Promise;
      }
      function $0(e) {
        return e && F(e.next) && F(e.error) && F(e.complete);
      }
      function G0(e) {
        return e && e instanceof or || $0(e) && _s(e);
      }
      function z0(e) {
        return F(e?.lift);
      }
      function X(e) {
        return (t) => {
          if (z0(t)) return t.lift(function(n) {
            try {
              return e(n, this);
            } catch (r) {
              this.error(r);
            }
          });
          throw new TypeError("Unable to lift unknown Observable type");
        };
      }
      function J(e, t, n, r, o) {
        return new Nc(e, t, n, r, o);
      }
      var Nc = class extends or {
        constructor(t, n, r, o, i, s) {
          super(t), this.onFinalize = i, this.shouldUnsubscribe = s, this._next = n ? function(a) {
            try {
              n(a);
            } catch (u) {
              t.error(u);
            }
          } : super._next, this._error = o ? function(a) {
            try {
              o(a);
            } catch (u) {
              t.error(u);
            } finally {
              this.unsubscribe();
            }
          } : super._error, this._complete = r ? function() {
            try {
              r();
            } catch (a) {
              t.error(a);
            } finally {
              this.unsubscribe();
            }
          } : super._complete;
        }
        unsubscribe() {
          var t;
          if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
            let { closed: n } = this;
            super.unsubscribe(), !n && ((t = this.onFinalize) === null || t === void 0 || t.call(this));
          }
        }
      };
      var Op = zr((e) => function() {
        e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
      });
      var le = class extends U {
        constructor() {
          super(), this.closed = false, this.currentObservers = null, this.observers = [], this.isStopped = false, this.hasError = false, this.thrownError = null;
        }
        lift(t) {
          let n = new ws(this, this);
          return n.operator = t, n;
        }
        _throwIfClosed() {
          if (this.closed) throw new Op();
        }
        next(t) {
          qr(() => {
            if (this._throwIfClosed(), !this.isStopped) {
              this.currentObservers || (this.currentObservers = Array.from(this.observers));
              for (let n of this.currentObservers) n.next(t);
            }
          });
        }
        error(t) {
          qr(() => {
            if (this._throwIfClosed(), !this.isStopped) {
              this.hasError = this.isStopped = true, this.thrownError = t;
              let { observers: n } = this;
              for (; n.length; ) n.shift().error(t);
            }
          });
        }
        complete() {
          qr(() => {
            if (this._throwIfClosed(), !this.isStopped) {
              this.isStopped = true;
              let { observers: t } = this;
              for (; t.length; ) t.shift().complete();
            }
          });
        }
        unsubscribe() {
          this.isStopped = this.closed = true, this.observers = this.currentObservers = null;
        }
        get observed() {
          var t;
          return ((t = this.observers) === null || t === void 0 ? void 0 : t.length) > 0;
        }
        _trySubscribe(t) {
          return this._throwIfClosed(), super._trySubscribe(t);
        }
        _subscribe(t) {
          return this._throwIfClosed(), this._checkFinalizedStatuses(t), this._innerSubscribe(t);
        }
        _innerSubscribe(t) {
          let { hasError: n, isStopped: r, observers: o } = this;
          return n || r ? bc : (this.currentObservers = null, o.push(t), new Se(() => {
            this.currentObservers = null, Wo(o, t);
          }));
        }
        _checkFinalizedStatuses(t) {
          let { hasError: n, thrownError: r, isStopped: o } = this;
          n ? t.error(r) : o && t.complete();
        }
        asObservable() {
          let t = new U();
          return t.source = this, t;
        }
      };
      le.create = (e, t) => new ws(e, t);
      var ws = class extends le {
        constructor(t, n) {
          super(), this.destination = t, this.source = n;
        }
        next(t) {
          var n, r;
          (r = (n = this.destination) === null || n === void 0 ? void 0 : n.next) === null || r === void 0 || r.call(n, t);
        }
        error(t) {
          var n, r;
          (r = (n = this.destination) === null || n === void 0 ? void 0 : n.error) === null || r === void 0 || r.call(n, t);
        }
        complete() {
          var t, n;
          (n = (t = this.destination) === null || t === void 0 ? void 0 : t.complete) === null || n === void 0 || n.call(t);
        }
        _subscribe(t) {
          var n, r;
          return (r = (n = this.source) === null || n === void 0 ? void 0 : n.subscribe(t)) !== null && r !== void 0 ? r : bc;
        }
      };
      var xe = class extends le {
        constructor(t) {
          super(), this._value = t;
        }
        get value() {
          return this.getValue();
        }
        _subscribe(t) {
          let n = super._subscribe(t);
          return !n.closed && t.next(this._value), n;
        }
        getValue() {
          let { hasError: t, thrownError: n, _value: r } = this;
          if (t) throw n;
          return this._throwIfClosed(), r;
        }
        next(t) {
          super.next(this._value = t);
        }
      };
      var Oe = new U((e) => e.complete());
      function kp(e) {
        return e && F(e.schedule);
      }
      function Fp(e) {
        return e[e.length - 1];
      }
      function Ms(e) {
        return F(Fp(e)) ? e.pop() : void 0;
      }
      function Tn(e) {
        return kp(Fp(e)) ? e.pop() : void 0;
      }
      function Lp(e, t, n, r) {
        function o(i) {
          return i instanceof n ? i : new n(function(s) {
            s(i);
          });
        }
        return new (n || (n = Promise))(function(i, s) {
          function a(l) {
            try {
              c(r.next(l));
            } catch (d) {
              s(d);
            }
          }
          function u(l) {
            try {
              c(r.throw(l));
            } catch (d) {
              s(d);
            }
          }
          function c(l) {
            l.done ? i(l.value) : o(l.value).then(a, u);
          }
          c((r = r.apply(e, t || [])).next());
        });
      }
      function Pp(e) {
        var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], r = 0;
        if (n) return n.call(e);
        if (e && typeof e.length == "number") return { next: function() {
          return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e };
        } };
        throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
      }
      function ir(e) {
        return this instanceof ir ? (this.v = e, this) : new ir(e);
      }
      function Vp(e, t, n) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var r = n.apply(e, t || []), o, i = [];
        return o = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), a("next"), a("throw"), a("return", s), o[Symbol.asyncIterator] = function() {
          return this;
        }, o;
        function s(f) {
          return function(C) {
            return Promise.resolve(C).then(f, d);
          };
        }
        function a(f, C) {
          r[f] && (o[f] = function(b) {
            return new Promise(function(S, B) {
              i.push([f, b, S, B]) > 1 || u(f, b);
            });
          }, C && (o[f] = C(o[f])));
        }
        function u(f, C) {
          try {
            c(r[f](C));
          } catch (b) {
            h(i[0][3], b);
          }
        }
        function c(f) {
          f.value instanceof ir ? Promise.resolve(f.value.v).then(l, d) : h(i[0][2], f);
        }
        function l(f) {
          u("next", f);
        }
        function d(f) {
          u("throw", f);
        }
        function h(f, C) {
          f(C), i.shift(), i.length && u(i[0][0], i[0][1]);
        }
      }
      function jp(e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var t = e[Symbol.asyncIterator], n;
        return t ? t.call(e) : (e = typeof Pp == "function" ? Pp(e) : e[Symbol.iterator](), n = {}, r("next"), r("throw"), r("return"), n[Symbol.asyncIterator] = function() {
          return this;
        }, n);
        function r(i) {
          n[i] = e[i] && function(s) {
            return new Promise(function(a, u) {
              s = e[i](s), o(a, u, s.done, s.value);
            });
          };
        }
        function o(i, s, a, u) {
          Promise.resolve(u).then(function(c) {
            i({ value: c, done: a });
          }, s);
        }
      }
      var Ts = ((e) => e && typeof e.length == "number" && typeof e != "function");
      function As(e) {
        return F(e?.then);
      }
      function Ns(e) {
        return F(e[Yr]);
      }
      function Rs(e) {
        return Symbol.asyncIterator && F(e?.[Symbol.asyncIterator]);
      }
      function xs(e) {
        return new TypeError(`You provided ${e !== null && typeof e == "object" ? "an invalid object" : `'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
      }
      function W0() {
        return typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator;
      }
      var Os = W0();
      function ks(e) {
        return F(e?.[Os]);
      }
      function Fs(e) {
        return Vp(this, arguments, function* () {
          let n = e.getReader();
          try {
            for (; ; ) {
              let { value: r, done: o } = yield ir(n.read());
              if (o) return yield ir(void 0);
              yield yield ir(r);
            }
          } finally {
            n.releaseLock();
          }
        });
      }
      function Ps(e) {
        return F(e?.getReader);
      }
      function Ce(e) {
        if (e instanceof U) return e;
        if (e != null) {
          if (Ns(e)) return q0(e);
          if (Ts(e)) return K0(e);
          if (As(e)) return Y0(e);
          if (Rs(e)) return Bp(e);
          if (ks(e)) return Z0(e);
          if (Ps(e)) return Q0(e);
        }
        throw xs(e);
      }
      function q0(e) {
        return new U((t) => {
          let n = e[Yr]();
          if (F(n.subscribe)) return n.subscribe(t);
          throw new TypeError("Provided object does not correctly implement Symbol.observable");
        });
      }
      function K0(e) {
        return new U((t) => {
          for (let n = 0; n < e.length && !t.closed; n++) t.next(e[n]);
          t.complete();
        });
      }
      function Y0(e) {
        return new U((t) => {
          e.then((n) => {
            t.closed || (t.next(n), t.complete());
          }, (n) => t.error(n)).then(null, Is);
        });
      }
      function Z0(e) {
        return new U((t) => {
          for (let n of e) if (t.next(n), t.closed) return;
          t.complete();
        });
      }
      function Bp(e) {
        return new U((t) => {
          X0(e, t).catch((n) => t.error(n));
        });
      }
      function Q0(e) {
        return Bp(Fs(e));
      }
      function X0(e, t) {
        var n, r, o, i;
        return Lp(this, void 0, void 0, function* () {
          try {
            for (n = jp(e); r = yield n.next(), !r.done; ) {
              let s = r.value;
              if (t.next(s), t.closed) return;
            }
          } catch (s) {
            o = { error: s };
          } finally {
            try {
              r && !r.done && (i = n.return) && (yield i.call(n));
            } finally {
              if (o) throw o.error;
            }
          }
          t.complete();
        });
      }
      function Je(e, t, n, r = 0, o = false) {
        let i = t.schedule(function() {
          n(), o ? e.add(this.schedule(null, r)) : this.unsubscribe();
        }, r);
        if (e.add(i), !o) return i;
      }
      function Ls(e, t = 0) {
        return X((n, r) => {
          n.subscribe(J(r, (o) => Je(r, e, () => r.next(o), t), () => Je(r, e, () => r.complete(), t), (o) => Je(r, e, () => r.error(o), t)));
        });
      }
      function Vs(e, t = 0) {
        return X((n, r) => {
          r.add(e.schedule(() => n.subscribe(r), t));
        });
      }
      function Up(e, t) {
        return Ce(e).pipe(Vs(t), Ls(t));
      }
      function Hp(e, t) {
        return Ce(e).pipe(Vs(t), Ls(t));
      }
      function $p(e, t) {
        return new U((n) => {
          let r = 0;
          return t.schedule(function() {
            r === e.length ? n.complete() : (n.next(e[r++]), n.closed || this.schedule());
          });
        });
      }
      function Gp(e, t) {
        return new U((n) => {
          let r;
          return Je(n, t, () => {
            r = e[Os](), Je(n, t, () => {
              let o, i;
              try {
                ({ value: o, done: i } = r.next());
              } catch (s) {
                n.error(s);
                return;
              }
              i ? n.complete() : n.next(o);
            }, 0, true);
          }), () => F(r?.return) && r.return();
        });
      }
      function js(e, t) {
        if (!e) throw new Error("Iterable cannot be null");
        return new U((n) => {
          Je(n, t, () => {
            let r = e[Symbol.asyncIterator]();
            Je(n, t, () => {
              r.next().then((o) => {
                o.done ? n.complete() : n.next(o.value);
              });
            }, 0, true);
          });
        });
      }
      function zp(e, t) {
        return js(Fs(e), t);
      }
      function Wp(e, t) {
        if (e != null) {
          if (Ns(e)) return Up(e, t);
          if (Ts(e)) return $p(e, t);
          if (As(e)) return Hp(e, t);
          if (Rs(e)) return js(e, t);
          if (ks(e)) return Gp(e, t);
          if (Ps(e)) return zp(e, t);
        }
        throw xs(e);
      }
      function de(e, t) {
        return t ? Wp(e, t) : Ce(e);
      }
      function L(...e) {
        let t = Tn(e);
        return de(e, t);
      }
      function Rc(e, t) {
        let n = F(e) ? e : () => e, r = (o) => o.error(n());
        return new U(t ? (o) => t.schedule(r, 0, o) : r);
      }
      function Bs(e) {
        return !!e && (e instanceof U || F(e.lift) && F(e.subscribe));
      }
      var sr = zr((e) => function() {
        e(this), this.name = "EmptyError", this.message = "no elements in sequence";
      });
      function ue(e, t) {
        return X((n, r) => {
          let o = 0;
          n.subscribe(J(r, (i) => {
            r.next(e.call(t, i, o++));
          }));
        });
      }
      var { isArray: J0 } = Array;
      function eD(e, t) {
        return J0(t) ? e(...t) : e(t);
      }
      function Us(e) {
        return ue((t) => eD(e, t));
      }
      var { isArray: tD } = Array;
      var { getPrototypeOf: nD, prototype: rD, keys: oD } = Object;
      function Hs(e) {
        if (e.length === 1) {
          let t = e[0];
          if (tD(t)) return { args: t, keys: null };
          if (iD(t)) {
            let n = oD(t);
            return { args: n.map((r) => t[r]), keys: n };
          }
        }
        return { args: e, keys: null };
      }
      function iD(e) {
        return e && typeof e == "object" && nD(e) === rD;
      }
      function $s(e, t) {
        return e.reduce((n, r, o) => (n[r] = t[o], n), {});
      }
      function Gs(...e) {
        let t = Tn(e), n = Ms(e), { args: r, keys: o } = Hs(e);
        if (r.length === 0) return de([], t);
        let i = new U(sD(r, t, o ? (s) => $s(o, s) : It));
        return n ? i.pipe(Us(n)) : i;
      }
      function sD(e, t, n = It) {
        return (r) => {
          qp(t, () => {
            let { length: o } = e, i = new Array(o), s = o, a = o;
            for (let u = 0; u < o; u++) qp(t, () => {
              let c = de(e[u], t), l = false;
              c.subscribe(J(r, (d) => {
                i[u] = d, l || (l = true, a--), a || r.next(n(i.slice()));
              }, () => {
                --s || r.complete();
              }));
            }, r);
          }, r);
        };
      }
      function qp(e, t, n) {
        e ? Je(n, e, t) : t();
      }
      function Kp(e, t, n, r, o, i, s, a) {
        let u = [], c = 0, l = 0, d = false, h = () => {
          d && !u.length && !c && t.complete();
        }, f = (b) => c < r ? C(b) : u.push(b), C = (b) => {
          i && t.next(b), c++;
          let S = false;
          Ce(n(b, l++)).subscribe(J(t, (B) => {
            o?.(B), i ? f(B) : t.next(B);
          }, () => {
            S = true;
          }, void 0, () => {
            if (S) try {
              for (c--; u.length && c < r; ) {
                let B = u.shift();
                s ? Je(t, s, () => C(B)) : C(B);
              }
              h();
            } catch (B) {
              t.error(B);
            }
          }));
        };
        return e.subscribe(J(t, f, () => {
          d = true, h();
        })), () => {
          a?.();
        };
      }
      function $e(e, t, n = 1 / 0) {
        return F(t) ? $e((r, o) => ue((i, s) => t(r, i, o, s))(Ce(e(r, o))), n) : (typeof t == "number" && (n = t), X((r, o) => Kp(r, o, e, n)));
      }
      function Zr(e = 1 / 0) {
        return $e(It, e);
      }
      function Yp() {
        return Zr(1);
      }
      function Qr(...e) {
        return Yp()(de(e, Tn(e)));
      }
      function Ko(e) {
        return new U((t) => {
          Ce(e()).subscribe(t);
        });
      }
      function xc(...e) {
        let t = Ms(e), { args: n, keys: r } = Hs(e), o = new U((i) => {
          let { length: s } = n;
          if (!s) {
            i.complete();
            return;
          }
          let a = new Array(s), u = s, c = s;
          for (let l = 0; l < s; l++) {
            let d = false;
            Ce(n[l]).subscribe(J(i, (h) => {
              d || (d = true, c--), a[l] = h;
            }, () => u--, void 0, () => {
              (!u || !d) && (c || i.next(r ? $s(r, a) : a), i.complete());
            }));
          }
        });
        return t ? o.pipe(Us(t)) : o;
      }
      function Lt(e, t) {
        return X((n, r) => {
          let o = 0;
          n.subscribe(J(r, (i) => e.call(t, i, o++) && r.next(i)));
        });
      }
      function ar(e) {
        return X((t, n) => {
          let r = null, o = false, i;
          r = t.subscribe(J(n, void 0, void 0, (s) => {
            i = Ce(e(s, ar(e)(t))), r ? (r.unsubscribe(), r = null, i.subscribe(n)) : o = true;
          })), o && (r.unsubscribe(), r = null, i.subscribe(n));
        });
      }
      function Yo(e, t) {
        return F(t) ? $e(e, t, 1) : $e(e, 1);
      }
      function Zp(e) {
        return X((t, n) => {
          let r = false;
          t.subscribe(J(n, (o) => {
            r = true, n.next(o);
          }, () => {
            r || n.next(e), n.complete();
          }));
        });
      }
      function An(e) {
        return e <= 0 ? () => Oe : X((t, n) => {
          let r = 0;
          t.subscribe(J(n, (o) => {
            ++r <= e && (n.next(o), e <= r && n.complete());
          }));
        });
      }
      function Qp(e = aD) {
        return X((t, n) => {
          let r = false;
          t.subscribe(J(n, (o) => {
            r = true, n.next(o);
          }, () => r ? n.complete() : n.error(e())));
        });
      }
      function aD() {
        return new sr();
      }
      function Oc(e) {
        return X((t, n) => {
          try {
            t.subscribe(n);
          } finally {
            n.add(e);
          }
        });
      }
      function Jt(e, t) {
        let n = arguments.length >= 2;
        return (r) => r.pipe(e ? Lt((o, i) => e(o, i, r)) : It, An(1), n ? Zp(t) : Qp(() => new sr()));
      }
      function zs(e) {
        return e <= 0 ? () => Oe : X((t, n) => {
          let r = [];
          t.subscribe(J(n, (o) => {
            r.push(o), e < r.length && r.shift();
          }, () => {
            for (let o of r) n.next(o);
            n.complete();
          }, void 0, () => {
            r = null;
          }));
        });
      }
      function kc(...e) {
        let t = Tn(e);
        return X((n, r) => {
          (t ? Qr(e, n, t) : Qr(e, n)).subscribe(r);
        });
      }
      function et(e, t) {
        return X((n, r) => {
          let o = null, i = 0, s = false, a = () => s && !o && r.complete();
          n.subscribe(J(r, (u) => {
            o?.unsubscribe();
            let c = 0, l = i++;
            Ce(e(u, l)).subscribe(o = J(r, (d) => r.next(t ? t(u, d, l, c++) : d), () => {
              o = null, a();
            }));
          }, () => {
            s = true, a();
          }));
        });
      }
      function Zo(e) {
        return X((t, n) => {
          Ce(e).subscribe(J(n, () => n.complete(), qo)), !n.closed && t.subscribe(n);
        });
      }
      function dt(e, t, n) {
        let r = F(e) || t || n ? { next: e, error: t, complete: n } : e;
        return r ? X((o, i) => {
          var s;
          (s = r.subscribe) === null || s === void 0 || s.call(r);
          let a = true;
          o.subscribe(J(i, (u) => {
            var c;
            (c = r.next) === null || c === void 0 || c.call(r, u), i.next(u);
          }, () => {
            var u;
            a = false, (u = r.complete) === null || u === void 0 || u.call(r), i.complete();
          }, (u) => {
            var c;
            a = false, (c = r.error) === null || c === void 0 || c.call(r, u), i.error(u);
          }, () => {
            var u, c;
            a && ((u = r.unsubscribe) === null || u === void 0 || u.call(r)), (c = r.finalize) === null || c === void 0 || c.call(r);
          }));
        }) : It;
      }
      var Zc = "https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss";
      var _ = class extends Error {
        code;
        constructor(t, n) {
          super(On(t, n)), this.code = t;
        }
      };
      function uD(e) {
        return `NG0${Math.abs(e)}`;
      }
      function On(e, t) {
        return `${uD(e)}${t ? ": " + t : ""}`;
      }
      function ee(e) {
        for (let t in e) if (e[t] === ee) return t;
        throw Error("");
      }
      function rh(e, t) {
        for (let n in t) Object.hasOwn(t, n) && !Object.hasOwn(e, n) && (e[n] = t[n]);
      }
      function ni(e) {
        if (typeof e == "string") return e;
        if (Array.isArray(e)) return `[${e.map(ni).join(", ")}]`;
        if (e == null) return "" + e;
        let t = e.overriddenName || e.name;
        if (t) return `${t}`;
        let n = e.toString();
        if (n == null) return "" + n;
        let r = n.indexOf(`
`);
        return r >= 0 ? n.slice(0, r) : n;
      }
      function Qc(e, t) {
        return e ? t ? `${e} ${t}` : e : t || "";
      }
      var cD = ee({ __forward_ref__: ee });
      function it(e) {
        return e.__forward_ref__ = it, e;
      }
      function Fe(e) {
        return Xc(e) ? e() : e;
      }
      function Xc(e) {
        return typeof e == "function" && Object.hasOwn(e, cD) && e.__forward_ref__ === it;
      }
      function W(e) {
        return { token: e.token, providedIn: e.providedIn || null, factory: e.factory, value: void 0 };
      }
      function kn(e) {
        return { providers: e.providers || [], imports: e.imports || [] };
      }
      function ri(e) {
        return lD(e, Xs);
      }
      function Jc(e) {
        return ri(e) !== null;
      }
      function lD(e, t) {
        return Object.hasOwn(e, t) && e[t] || null;
      }
      function dD(e) {
        let t = e?.[Xs] ?? null;
        return t || null;
      }
      function Pc(e) {
        return e && Object.hasOwn(e, qs) ? e[qs] : null;
      }
      var Xs = ee({ \u0275prov: ee });
      var qs = ee({ \u0275inj: ee });
      var w = class {
        _desc;
        ngMetadataName = "InjectionToken";
        \u0275prov;
        constructor(t, n) {
          this._desc = t, this.\u0275prov = void 0, typeof n == "number" ? this.__NG_ELEMENT_ID__ = n : n !== void 0 && (this.\u0275prov = W({ token: this, providedIn: n.providedIn || "root", factory: n.factory }));
        }
        get multi() {
          return this;
        }
        toString() {
          return `InjectionToken ${this._desc}`;
        }
      };
      function el(e) {
        return e && !!e.\u0275providers;
      }
      var oi = ee({ \u0275cmp: ee });
      var ii = ee({ \u0275dir: ee });
      var tl = ee({ \u0275pipe: ee });
      var nl = ee({ \u0275mod: ee });
      var Jo = ee({ \u0275fac: ee });
      var pr = ee({ __NG_ELEMENT_ID__: ee });
      var Xp = ee({ __NG_ENV_ID__: ee });
      function oh(e) {
        return ea(e, "@NgModule"), e[nl] || null;
      }
      function hr(e) {
        return ea(e, "@Component"), e[oi] || null;
      }
      function Js(e) {
        return ea(e, "@Directive"), e[ii] || null;
      }
      function ih(e) {
        return ea(e, "@Pipe"), e[tl] || null;
      }
      function ea(e, t) {
        if (e == null) throw new _(-919, false);
      }
      function Vt(e) {
        return typeof e == "string" ? e : e == null ? "" : String(e);
      }
      var sh = ee({ ngErrorCode: ee });
      var fD = ee({ ngErrorMessage: ee });
      var pD = ee({ ngTokenPath: ee });
      function rl(e, t) {
        return ah("", -200, t);
      }
      function ta(e, t) {
        throw new _(-201, false);
      }
      function ah(e, t, n) {
        let r = new _(t, e);
        return r[sh] = t, r[fD] = e, n && (r[pD] = n), r;
      }
      function hD(e) {
        return e[sh];
      }
      var Lc;
      function uh() {
        return Lc;
      }
      function We(e) {
        let t = Lc;
        return Lc = e, t;
      }
      function ol(e, t, n) {
        let r = ri(e);
        if (r && r.providedIn == "root") return r.value === void 0 ? r.value = r.factory() : r.value;
        if (n & 8) return null;
        if (t !== void 0) return t;
        ta(e, "");
      }
      var rn = globalThis;
      var gD = {};
      var ur = gD;
      var mD = "__NG_DI_FLAG__";
      var Vc = class {
        injector;
        constructor(t) {
          this.injector = t;
        }
        retrieve(t, n) {
          let r = cr(n) || 0;
          try {
            return this.injector.get(t, r & 8 ? null : ur, r);
          } catch (o) {
            if (Gr(o)) return o;
            throw o;
          }
        }
      };
      function yD(e, t = 0) {
        let n = Cs();
        if (n === void 0) throw new _(-203, false);
        if (n === null) return ol(e, void 0, t);
        {
          let r = vD(t), o = n.retrieve(e, r);
          if (Gr(o)) {
            if (r.optional) return null;
            throw o;
          }
          return o;
        }
      }
      function O(e, t = 0) {
        return (uh() || yD)(Fe(e), t);
      }
      function v(e, t) {
        return O(e, cr(t));
      }
      function cr(e) {
        return typeof e > "u" || typeof e == "number" ? e : 0 | (e.optional && 8) | (e.host && 1) | (e.self && 2) | (e.skipSelf && 4);
      }
      function vD(e) {
        return { optional: !!(e & 8), host: !!(e & 1), self: !!(e & 2), skipSelf: !!(e & 4) };
      }
      function jc(e) {
        let t = [];
        for (let n = 0; n < e.length; n++) {
          let r = Fe(e[n]);
          if (Array.isArray(r)) {
            if (r.length === 0) throw new _(900, false);
            let o, i = 0;
            for (let s = 0; s < r.length; s++) {
              let a = r[s], u = DD(a);
              typeof u == "number" ? u === -1 ? o = a.token : i |= u : o = a;
            }
            t.push(O(o, i));
          } else t.push(O(r));
        }
        return t;
      }
      function DD(e) {
        return e[mD];
      }
      function Rn(e, t) {
        let n = Object.hasOwn(e, Jo);
        return n ? e[Jo] : null;
      }
      function ch(e, t, n) {
        if (e.length !== t.length) return false;
        for (let r = 0; r < e.length; r++) {
          let o = e[r], i = t[r];
          if (n && (o = n(o), i = n(i)), i !== o) return false;
        }
        return true;
      }
      function lh(e) {
        return e.flat(Number.POSITIVE_INFINITY);
      }
      function na(e, t) {
        e.forEach((n) => Array.isArray(n) ? na(n, t) : t(n));
      }
      function il(e, t, n) {
        t >= e.length ? e.push(n) : e.splice(t, 0, n);
      }
      function si(e, t) {
        return t >= e.length - 1 ? e.pop() : e.splice(t, 1)[0];
      }
      function dh(e, t, n, r) {
        let o = e.length;
        if (o == t) e.push(n, r);
        else if (o === 1) e.push(r, e[0]), e[0] = n;
        else {
          for (o--, e.push(e[o - 1], e[o]); o > t; ) {
            let i = o - 2;
            e[o] = e[i], o--;
          }
          e[t] = n, e[t + 1] = r;
        }
      }
      function fh(e, t, n) {
        let r = eo(e, t);
        return r >= 0 ? e[r | 1] = n : (r = ~r, dh(e, r, t, n)), r;
      }
      function ra(e, t) {
        let n = eo(e, t);
        if (n >= 0) return e[n | 1];
      }
      function eo(e, t) {
        return CD(e, t, 1);
      }
      function CD(e, t, n) {
        let r = 0, o = e.length >> n;
        for (; o !== r; ) {
          let i = r + (o - r >> 1), s = e[i << n];
          if (t === s) return i << n;
          s > t ? o = i : r = i + 1;
        }
        return ~(o << n);
      }
      var Fn = {};
      var ot = [];
      var to = new w("");
      var sl = new w("", -1);
      var al = new w("");
      var Jr = class {
        get(t, n = ur) {
          if (n === ur) {
            let o = ah("", -201);
            throw o.name = "\u0275NotFound", o;
          }
          return n;
        }
      };
      function gr(e) {
        return { \u0275providers: e };
      }
      function ph(e) {
        return gr([{ provide: to, multi: true, useValue: e }]);
      }
      function hh(...e) {
        return { \u0275providers: ul(true, e), \u0275fromNgModule: true };
      }
      function ul(e, ...t) {
        let n = [], r = /* @__PURE__ */ new Set(), o, i = (s) => {
          n.push(s);
        };
        return na(t, (s) => {
          let a = s;
          Ks(a, i, [], r) && (o ||= [], o.push(a));
        }), o !== void 0 && gh(o, i), n;
      }
      function gh(e, t) {
        for (let n = 0; n < e.length; n++) {
          let { ngModule: r, providers: o } = e[n];
          cl(o, (i) => {
            t(i, r);
          });
        }
      }
      function Ks(e, t, n, r) {
        if (e = Fe(e), !e) return false;
        let o = null, i = Pc(e), s = !i && hr(e);
        if (!i && !s) {
          let u = e.ngModule;
          if (i = Pc(u), i) o = u;
          else return false;
        } else {
          if (s && !s.standalone) return false;
          o = e;
        }
        let a = r.has(o);
        if (s) {
          if (a) return false;
          if (r.add(o), s.dependencies) {
            let u = typeof s.dependencies == "function" ? s.dependencies() : s.dependencies;
            for (let c of u) Ks(c, t, n, r);
          }
        } else if (i) {
          if (i.imports != null && !a) {
            r.add(o);
            let c;
            na(i.imports, (l) => {
              Ks(l, t, n, r) && (c ||= [], c.push(l));
            }), c !== void 0 && gh(c, t);
          }
          if (!a) {
            let c = Rn(o) || (() => new o());
            t({ provide: o, useFactory: c, deps: ot }, o), t({ provide: al, useValue: o, multi: true }, o), t({ provide: to, useValue: () => O(o), multi: true }, o);
          }
          let u = i.providers;
          if (u != null && !a) {
            let c = e;
            cl(u, (l) => {
              t(l, c);
            });
          }
        } else return false;
        return o !== e && e.providers !== void 0;
      }
      function cl(e, t) {
        for (let n of e) el(n) && (n = n.\u0275providers), Array.isArray(n) ? cl(n, t) : t(n);
      }
      var ED = ee({ provide: String, useValue: ee });
      function mh(e) {
        return e !== null && typeof e == "object" && ED in e;
      }
      function _D(e) {
        return !!(e && e.useExisting);
      }
      function ID(e) {
        return !!(e && e.useFactory);
      }
      function lr(e) {
        return typeof e == "function";
      }
      function yh(e) {
        return !!e.useClass;
      }
      var ai = new w("");
      var Ws = {};
      var Jp = {};
      var Fc;
      function ui() {
        return Fc === void 0 && (Fc = new Jr()), Fc;
      }
      var we = class {
      };
      var dr = class extends we {
        parent;
        source;
        scopes;
        records = /* @__PURE__ */ new Map();
        _ngOnDestroyHooks = /* @__PURE__ */ new Set();
        _onDestroyHooks = [];
        get destroyed() {
          return this._destroyed;
        }
        _destroyed = false;
        injectorDefTypes;
        constructor(t, n, r, o) {
          super(), this.parent = n, this.source = r, this.scopes = o, Uc(t, (s) => this.processProvider(s)), this.records.set(sl, Xr(void 0, this)), o.has("environment") && this.records.set(we, Xr(void 0, this));
          let i = this.records.get(ai);
          i != null && typeof i.value == "string" && this.scopes.add(i.value), this.injectorDefTypes = new Set(this.get(al, ot, { self: true }));
        }
        retrieve(t, n) {
          let r = cr(n) || 0;
          try {
            return this.get(t, ur, r);
          } catch (o) {
            if (Gr(o)) return o;
            throw o;
          }
        }
        destroy() {
          Qo(this), this._destroyed = true;
          let t = M(null);
          try {
            for (let r of this._ngOnDestroyHooks) r.ngOnDestroy();
            let n = this._onDestroyHooks;
            this._onDestroyHooks = [];
            for (let r of n) r();
          } finally {
            this.records.clear(), this._ngOnDestroyHooks.clear(), this.injectorDefTypes.clear(), M(t);
          }
        }
        onDestroy(t) {
          return Qo(this), this._onDestroyHooks.push(t), () => this.removeOnDestroy(t);
        }
        runInContext(t) {
          Qo(this);
          let n = Pt(this), r = We(void 0), o;
          try {
            return t();
          } finally {
            Pt(n), We(r);
          }
        }
        get(t, n = ur, r) {
          if (Qo(this), Object.hasOwn(t, Xp)) return t[Xp](this);
          let o = cr(r), i, s = Pt(this), a = We(void 0);
          try {
            if (!(o & 4)) {
              let c = this.records.get(t);
              if (c === void 0) {
                let l = TD(t) && ri(t);
                l && this.injectableDefInScope(l) ? c = Xr(Bc(t), Ws) : c = null, this.records.set(t, c);
              }
              if (c != null) return this.hydrate(t, c, o);
            }
            let u = o & 2 ? ui() : this.parent;
            return n = o & 8 && n === ur ? null : n, u.get(t, n);
          } catch (u) {
            let c = hD(u);
            throw c === -200 || c === -201 ? new _(c, null) : u;
          } finally {
            We(a), Pt(s);
          }
        }
        resolveInjectorInitializers() {
          let t = M(null), n = Pt(this), r = We(void 0), o;
          try {
            let i = this.get(to, ot, { self: true });
            for (let s of i) s();
          } finally {
            Pt(n), We(r), M(t);
          }
        }
        toString() {
          return "R3Injector[...]";
        }
        processProvider(t) {
          t = Fe(t);
          let n = lr(t) ? t : Fe(t && t.provide), r = SD(t);
          if (!lr(t) && t.multi === true) {
            let o = this.records.get(n);
            o || (o = Xr(void 0, Ws, true), o.factory = () => jc(o.multi), this.records.set(n, o)), n = t, o.multi.push(t);
          }
          this.records.set(n, r);
        }
        hydrate(t, n, r) {
          let o = M(null);
          try {
            if (n.value === Jp) throw rl("");
            return n.value === Ws && (n.value = Jp, n.value = n.factory(void 0, r)), typeof n.value == "object" && n.value && MD(n.value) && this._ngOnDestroyHooks.add(n.value), n.value;
          } finally {
            M(o);
          }
        }
        injectableDefInScope(t) {
          if (!t.providedIn) return false;
          let n = Fe(t.providedIn);
          return typeof n == "string" ? n === "any" || this.scopes.has(n) : this.injectorDefTypes.has(n);
        }
        removeOnDestroy(t) {
          let n = this._onDestroyHooks.indexOf(t);
          n !== -1 && this._onDestroyHooks.splice(n, 1);
        }
      };
      function Bc(e) {
        let t = ri(e), n = t !== null ? t.factory : Rn(e);
        if (n !== null) return n;
        if (e instanceof w) throw new _(-204, false);
        if (e instanceof Function) return bD(e);
        throw new _(-204, false);
      }
      function bD(e) {
        if (e.length > 0) throw new _(-204, false);
        let n = dD(e);
        return n !== null ? () => n.factory(e) : () => new e();
      }
      function SD(e) {
        if (mh(e)) return Xr(void 0, e.useValue);
        {
          let t = ll(e);
          return Xr(t, Ws);
        }
      }
      function ll(e, t, n) {
        let r;
        if (lr(e)) {
          let o = Fe(e);
          return Rn(o) || Bc(o);
        } else if (mh(e)) r = () => Fe(e.useValue);
        else if (ID(e)) r = () => e.useFactory(...jc(e.deps || []));
        else if (_D(e)) r = (o, i) => O(Fe(e.useExisting), i !== void 0 && i & 8 ? 8 : void 0);
        else {
          let o = Fe(e && (e.useClass || e.provide));
          if (wD(e)) r = () => new o(...jc(e.deps));
          else return Rn(o) || Bc(o);
        }
        return r;
      }
      function Qo(e) {
        if (e.destroyed) throw new _(-205, false);
      }
      function Xr(e, t, n = false) {
        return { factory: e, value: t, multi: n ? [] : void 0 };
      }
      function wD(e) {
        return !!e.deps;
      }
      function MD(e) {
        return e !== null && typeof e == "object" && typeof e.ngOnDestroy == "function";
      }
      function TD(e) {
        return typeof e == "function" || typeof e == "object" && e.ngMetadataName === "InjectionToken";
      }
      function Uc(e, t) {
        for (let n of e) Array.isArray(n) ? Uc(n, t) : n && el(n) ? Uc(n.\u0275providers, t) : t(n);
      }
      function Le(e, t) {
        let n;
        e instanceof dr ? (Qo(e), n = e) : n = new Vc(e);
        let r, o = Pt(n), i = We(void 0);
        try {
          return t();
        } finally {
          Pt(o), We(i);
        }
      }
      function vh() {
        return uh() !== void 0 || Cs() != null;
      }
      var St = 0;
      var A = 1;
      var N = 2;
      var De = 3;
      var ft = 4;
      var Ke = 5;
      var no = 6;
      var ro = 7;
      var pe = 8;
      var on = 9;
      var wt = 10;
      var fe = 11;
      var oo = 12;
      var dl = 13;
      var Pn = 14;
      var Ye = 15;
      var Ln = 16;
      var mr = 17;
      var jt = 18;
      var ci = 19;
      var fl = 20;
      var en = 21;
      var oa = 22;
      var tn = 23;
      var st = 24;
      var yr = 25;
      var Dh = 26;
      var li = 27;
      var Ee = 28;
      var Ch = 1;
      var pl = 6;
      var vr = 7;
      var di = 8;
      var Dr = 9;
      var he = 10;
      function sn(e) {
        return Array.isArray(e) && typeof e[Ch] == "object";
      }
      function pt(e) {
        return Array.isArray(e) && e[Ch] === true;
      }
      function hl(e) {
        return (e.flags & 4) !== 0;
      }
      function an(e) {
        return e.componentOffset > -1;
      }
      function ia(e) {
        return (e.flags & 1) === 1;
      }
      function un(e) {
        return !!e.template;
      }
      function io(e) {
        return (e[N] & 512) !== 0;
      }
      function Cr(e) {
        return (e[N] & 256) === 256;
      }
      var ke = (function(e) {
        return e[e.NONE = 0] = "NONE", e[e.HTML = 1] = "HTML", e[e.STYLE = 2] = "STYLE", e[e.SCRIPT = 3] = "SCRIPT", e[e.URL = 4] = "URL", e[e.RESOURCE_URL = 5] = "RESOURCE_URL", e[e.ATTRIBUTE_NO_BINDING = 6] = "ATTRIBUTE_NO_BINDING", e;
      })(ke || {});
      var Xo;
      var fr = "svg";
      var sa = "math";
      var Hc = "";
      var eh = "*";
      var $c = () => /* @__PURE__ */ Object.create(null);
      function AD() {
        return Xo || (Xo = $c(), Nn(ke.HTML, void 0, [["iframe", ["srcdoc"]], ["*", ["innerHTML", "outerHTML"]]]), Nn(ke.STYLE, void 0, [["*", ["style"]]]), Nn(ke.URL, void 0, [["*", ["formAction"]], ["area", ["href"]], ["a", ["href", "xlink:href"]], ["form", ["action"]]]), Nn(ke.URL, sa, [["*", ["href", "xlink:href"]]]), Nn(ke.RESOURCE_URL, void 0, [["base", ["href"]], ["embed", ["src"]], ["frame", ["src"]], ["iframe", ["src"]], ["link", ["href"]], ["object", ["codebase", "data"]]]), Nn(ke.URL, fr, [["a", ["href", "xlink:href"]]]), Nn(ke.ATTRIBUTE_NO_BINDING, fr, [["animate", ["attributeName", "values", "to", "from"]], ["set", ["to", "attributeName"]], ["animateMotion", ["attributeName"]], ["animateTransform", ["attributeName"]]]), Nn(ke.ATTRIBUTE_NO_BINDING, void 0, [["unknown", ["attributeName", "values", "to", "from", "sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority", "credentialless"]], ["iframe", ["sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority", "credentialless"]]]), Xo);
      }
      function Nn(e, t, n) {
        let r = t ?? Hc;
        for (let [o, i] of n) {
          let s = o.toLowerCase();
          for (let a of i) {
            let u = a.toLowerCase(), c = Xo[u] ??= $c(), l = c[r] ??= $c();
            l[s] = e;
          }
        }
      }
      function Eh(e, t, n) {
        let r = AD(), o = t.replace(/^:+/, "").toLowerCase(), i = r[o];
        if (!i) return ke.NONE;
        let s = e.toLowerCase(), a;
        if (n) {
          let u = i[n];
          u && (a = u[s] ?? u[eh]);
        }
        if (a === void 0) {
          let u = i[Hc];
          u && (a = u[s] ?? u[eh]);
        }
        if (a === void 0 && (!n || n === Hc)) {
          let u = i[fr];
          u && (a = u[s]);
        }
        return a ?? ke.NONE;
      }
      function Ve(e) {
        for (; Array.isArray(e); ) e = e[St];
        return e;
      }
      function gl(e, t) {
        return Ve(t[e]);
      }
      function at(e, t) {
        return Ve(t[e.index]);
      }
      function aa(e, t) {
        return e.data[t];
      }
      function ml(e, t) {
        return e[t];
      }
      function yl(e, t, n, r) {
        n >= e.data.length && (e.data[n] = null, e.blueprint[n] = null), t[n] = r;
      }
      function ht(e, t) {
        let n = t[e];
        return sn(n) ? n : n[St];
      }
      function _h(e) {
        return (e[N] & 4) === 4;
      }
      function ua(e) {
        return (e[N] & 128) === 128;
      }
      function Ih(e) {
        return pt(e[De]);
      }
      function Bt(e, t) {
        return t == null ? null : e[t];
      }
      function vl(e) {
        e[mr] = 0;
      }
      function Dl(e) {
        e[N] & 1024 || (e[N] |= 1024, ua(e) && Er(e));
      }
      function bh(e, t) {
        for (; e > 0; ) t = t[Pn], e--;
        return t;
      }
      function fi(e) {
        return !!(e[N] & 5120 || e[st]?.dirty);
      }
      function ca(e) {
        e[wt].changeDetectionScheduler?.notify(8), e[N] & 64 && (e[N] |= 1024), fi(e) && Er(e);
      }
      function Er(e) {
        e[wt].changeDetectionScheduler?.notify(0);
        let t = nn(e);
        for (; t !== null && !(t[N] & 4096 || (t[N] |= 4096, !ua(t))); ) t = nn(t);
      }
      function la(e, t) {
        if (Cr(e)) throw new _(911, false);
        e[en] === null && (e[en] = []), e[en].push(t);
      }
      function Sh(e, t) {
        if (e[en] === null) return;
        let n = e[en].indexOf(t);
        n !== -1 && e[en].splice(n, 1);
      }
      function nn(e) {
        let t = e[De];
        return pt(t) ? t[De] : t;
      }
      function Cl(e) {
        return e[ro] ??= [];
      }
      function El(e) {
        return e.cleanup ??= [];
      }
      function wh(e, t, n, r) {
        let o = Cl(t);
        o.push(n), e.firstCreatePass && El(e).push(r, o.length - 1);
      }
      var V = { lFrame: jh(null), bindingsEnabled: true, skipHydrationRootTNode: null };
      var Gc = false;
      function Mh() {
        return V.lFrame.elementDepthCount;
      }
      function Th() {
        V.lFrame.elementDepthCount++;
      }
      function _l() {
        V.lFrame.elementDepthCount--;
      }
      function Ah() {
        return V.bindingsEnabled;
      }
      function Nh() {
        return V.skipHydrationRootTNode !== null;
      }
      function Il(e) {
        return V.skipHydrationRootTNode === e;
      }
      function bl() {
        V.skipHydrationRootTNode = null;
      }
      function k() {
        return V.lFrame.lView;
      }
      function _e() {
        return V.lFrame.tView;
      }
      function gt(e) {
        return V.lFrame.contextLView = e, e[pe];
      }
      function mt(e) {
        return V.lFrame.contextLView = null, e;
      }
      function Ne() {
        let e = Sl();
        for (; e !== null && e.type === 64; ) e = e.parent;
        return e;
      }
      function Sl() {
        return V.lFrame.currentTNode;
      }
      function Rh() {
        let e = V.lFrame, t = e.currentTNode;
        return e.isParent ? t : t.parent;
      }
      function so(e, t) {
        let n = V.lFrame;
        n.currentTNode = e, n.isParent = t;
      }
      function wl() {
        return V.lFrame.isParent;
      }
      function xh() {
        V.lFrame.isParent = false;
      }
      function Ml() {
        return Gc;
      }
      function ei(e) {
        let t = Gc;
        return Gc = e, t;
      }
      function Tl() {
        let e = V.lFrame, t = e.bindingRootIndex;
        return t === -1 && (t = e.bindingRootIndex = e.tView.bindingStartIndex), t;
      }
      function Al() {
        return V.lFrame.bindingIndex;
      }
      function Oh(e) {
        return V.lFrame.bindingIndex = e;
      }
      function _r() {
        return V.lFrame.bindingIndex++;
      }
      function da(e) {
        let t = V.lFrame, n = t.bindingIndex;
        return t.bindingIndex = t.bindingIndex + e, n;
      }
      function kh() {
        return V.lFrame.inI18n;
      }
      function Fh(e, t) {
        let n = V.lFrame;
        n.bindingIndex = n.bindingRootIndex = e, fa(t);
      }
      function Ph() {
        return V.lFrame.currentDirectiveIndex;
      }
      function fa(e) {
        V.lFrame.currentDirectiveIndex = e;
      }
      function Lh(e) {
        let t = V.lFrame.currentDirectiveIndex;
        return t === -1 ? null : e[t];
      }
      function Nl() {
        return V.lFrame.currentQueryIndex;
      }
      function pa(e) {
        V.lFrame.currentQueryIndex = e;
      }
      function ND(e) {
        let t = e[A];
        return t.type === 2 ? t.declTNode : t.type === 1 ? e[Ke] : null;
      }
      function Rl(e, t, n) {
        if (n & 4) {
          let o = t, i = e;
          for (; o = o.parent, o === null && !(n & 1); ) if (o = ND(i), o === null || (i = i[Pn], o.type & 10)) break;
          if (o === null) return false;
          t = o, e = i;
        }
        let r = V.lFrame = Vh();
        return r.currentTNode = t, r.lView = e, true;
      }
      function ha(e) {
        let t = Vh(), n = e[A];
        V.lFrame = t, t.currentTNode = n.firstChild, t.lView = e, t.tView = n, t.contextLView = e, t.bindingIndex = n.bindingStartIndex, t.inI18n = false;
      }
      function Vh() {
        let e = V.lFrame, t = e === null ? null : e.child;
        return t === null ? jh(e) : t;
      }
      function jh(e) {
        let t = { currentTNode: null, isParent: true, lView: null, tView: null, selectedIndex: -1, contextLView: null, elementDepthCount: 0, currentNamespace: null, currentDirectiveIndex: -1, bindingRootIndex: -1, bindingIndex: -1, currentQueryIndex: 0, parent: e, child: null, inI18n: false };
        return e !== null && (e.child = t), t;
      }
      function Bh() {
        let e = V.lFrame;
        return V.lFrame = e.parent, e.currentTNode = null, e.lView = null, e;
      }
      var xl = Bh;
      function ga() {
        let e = Bh();
        e.isParent = true, e.tView = null, e.selectedIndex = -1, e.contextLView = null, e.elementDepthCount = 0, e.currentDirectiveIndex = -1, e.currentNamespace = null, e.bindingRootIndex = -1, e.bindingIndex = -1, e.currentQueryIndex = 0;
      }
      function Uh(e) {
        return (V.lFrame.contextLView = bh(e, V.lFrame.contextLView))[pe];
      }
      function Mt() {
        return V.lFrame.selectedIndex;
      }
      function Vn(e) {
        V.lFrame.selectedIndex = e;
      }
      function ao() {
        let e = V.lFrame;
        return aa(e.tView, e.selectedIndex);
      }
      function pi() {
        V.lFrame.currentNamespace = fr;
      }
      function ma() {
        RD();
      }
      function RD() {
        V.lFrame.currentNamespace = null;
      }
      function Ol() {
        return V.lFrame.currentNamespace;
      }
      var Hh = true;
      function ya() {
        return Hh;
      }
      function va(e) {
        Hh = e;
      }
      function zc(e, t = null, n = null, r) {
        let o = kl(e, t, n, r);
        return o.resolveInjectorInitializers(), o;
      }
      function kl(e, t = null, n = null, r, o = /* @__PURE__ */ new Set()) {
        let i = [n || ot, hh(e)], s;
        return new dr(i, t || ui(), s || null, o);
      }
      var Pe = class e {
        static THROW_IF_NOT_FOUND = ur;
        static NULL = new Jr();
        static create(t, n) {
          if (Array.isArray(t)) return zc({ name: "" }, n, t, "");
          {
            let r = t.name ?? "";
            return zc({ name: r }, t.parent, t.providers, r);
          }
        }
        static \u0275prov = W({ token: e, providedIn: "any", factory: () => O(sl) });
        static __NG_ELEMENT_ID__ = -1;
      };
      var Ie = new w("");
      var Ge = class {
        static __NG_ELEMENT_ID__ = xD;
        static __NG_ENV_ID__ = (t) => t;
      };
      var Ys = class extends Ge {
        _lView;
        constructor(t) {
          super(), this._lView = t;
        }
        get destroyed() {
          return Cr(this._lView);
        }
        onDestroy(t) {
          let n = this._lView;
          return la(n, t), () => Sh(n, t);
        }
      };
      function xD() {
        return new Ys(k());
      }
      var $h = false;
      var Gh = new w("");
      var jn = (() => {
        class e {
          taskId = 0;
          pendingTasks = /* @__PURE__ */ new Set();
          destroyed = false;
          pendingTask = new xe(false);
          debugTaskTracker = v(Gh, { optional: true });
          get hasPendingTasks() {
            return this.destroyed ? false : this.pendingTask.value;
          }
          get hasPendingTasksObservable() {
            return this.destroyed ? new U((n) => {
              n.next(false), n.complete();
            }) : this.pendingTask;
          }
          add() {
            !this.hasPendingTasks && !this.destroyed && this.pendingTask.next(true);
            let n = this.taskId++;
            return this.pendingTasks.add(n), this.debugTaskTracker?.add(n), n;
          }
          has(n) {
            return this.pendingTasks.has(n);
          }
          remove(n) {
            this.pendingTasks.delete(n), this.debugTaskTracker?.remove(n), this.pendingTasks.size === 0 && this.hasPendingTasks && this.pendingTask.next(false);
          }
          ngOnDestroy() {
            this.pendingTasks.clear(), this.hasPendingTasks && this.pendingTask.next(false), this.destroyed = true, this.pendingTask.unsubscribe();
          }
          static \u0275prov = W({ token: e, providedIn: "root", factory: () => new e() });
        }
        return e;
      })();
      var Wc = class extends le {
        __isAsync;
        destroyRef = void 0;
        pendingTasks = void 0;
        constructor(t = false) {
          super(), this.__isAsync = t, vh() && (this.destroyRef = v(Ge, { optional: true }) ?? void 0, this.pendingTasks = v(jn, { optional: true }) ?? void 0);
        }
        emit(t) {
          let n = M(null);
          try {
            super.next(t);
          } finally {
            M(n);
          }
        }
        subscribe(t, n, r) {
          let o = t, i = n || (() => null), s = r;
          if (t && typeof t == "object") {
            let u = t;
            o = u.next?.bind(u), i = u.error?.bind(u), s = u.complete?.bind(u);
          }
          this.__isAsync && (i = this.wrapInTimeout(i), o && (o = this.wrapInTimeout(o)), s && (s = this.wrapInTimeout(s)));
          let a = super.subscribe({ next: o, error: i, complete: s });
          return t instanceof Se && t.add(a), a;
        }
        wrapInTimeout(t) {
          return (n) => {
            let r = this.pendingTasks?.add();
            setTimeout(() => {
              try {
                t(n);
              } finally {
                r !== void 0 && this.pendingTasks?.remove(r);
              }
            });
          };
        }
      };
      var ve = Wc;
      function Zs(...e) {
      }
      function Fl(e) {
        let t, n;
        function r() {
          e = Zs;
          try {
            n !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(n), t !== void 0 && clearTimeout(t);
          } catch {
          }
        }
        return t = setTimeout(() => {
          e(), r();
        }), typeof requestAnimationFrame == "function" && (n = requestAnimationFrame(() => {
          e(), r();
        })), () => r();
      }
      function zh(e) {
        return queueMicrotask(() => e()), () => {
          e = Zs;
        };
      }
      var Wh = "isAngularZone";
      var qe = class e {
        hasPendingMacrotasks = false;
        hasPendingMicrotasks = false;
        isStable = true;
        onUnstable = new ve(false);
        onMicrotaskEmpty = new ve(false);
        onStable = new ve(false);
        onError = new ve(false);
        constructor(t) {
          let { enableLongStackTrace: n = false, shouldCoalesceEventChangeDetection: r = false, shouldCoalesceRunChangeDetection: o = false, scheduleInRootZone: i = $h } = t;
          if (typeof Zone > "u") throw new _(908, false);
          Zone.assertZonePatched();
          let s = this;
          s._nesting = 0, s._outer = s._inner = Zone.current, Zone.TaskTrackingZoneSpec && (s._inner = s._inner.fork(new Zone.TaskTrackingZoneSpec())), n && Zone.longStackTraceZoneSpec && (s._inner = s._inner.fork(Zone.longStackTraceZoneSpec)), s.shouldCoalesceEventChangeDetection = !o && r, s.shouldCoalesceRunChangeDetection = o, s.callbackScheduled = false, s.scheduleInRootZone = i, FD(s);
        }
        static isInAngularZone() {
          return typeof Zone < "u" && Zone.current.get(Wh) === true;
        }
        static assertInAngularZone() {
          if (!e.isInAngularZone()) throw new _(909, false);
        }
        static assertNotInAngularZone() {
          if (e.isInAngularZone()) throw new _(909, false);
        }
        run(t, n, r) {
          return this._inner.run(t, n, r);
        }
        runTask(t, n, r, o) {
          let i = this._inner, s = i.scheduleEventTask("NgZoneEvent: " + o, t, OD, Zs, Zs);
          try {
            return i.runTask(s, n, r);
          } finally {
            i.cancelTask(s);
          }
        }
        runGuarded(t, n, r) {
          return this._inner.runGuarded(t, n, r);
        }
        runOutsideAngular(t) {
          return this._outer.run(t);
        }
      };
      var OD = {};
      function Pl(e) {
        if (e._nesting == 0 && !e.hasPendingMicrotasks && !e.isStable) try {
          e._nesting++, e.onMicrotaskEmpty.emit(null);
        } finally {
          if (e._nesting--, !e.hasPendingMicrotasks) try {
            e.runOutsideAngular(() => e.onStable.emit(null));
          } finally {
            e.isStable = true;
          }
        }
      }
      function kD(e) {
        if (e.isCheckStableRunning || e.callbackScheduled) return;
        e.callbackScheduled = true;
        function t() {
          Fl(() => {
            e.callbackScheduled = false, qc(e), e.isCheckStableRunning = true, Pl(e), e.isCheckStableRunning = false;
          });
        }
        e.scheduleInRootZone ? Zone.root.run(() => {
          t();
        }) : e._outer.run(() => {
          t();
        }), qc(e);
      }
      function FD(e) {
        let t = () => {
          kD(e);
        };
        e._inner = e._inner.fork({ name: "angular", properties: { [Wh]: true }, onInvokeTask: (n, r, o, i, s, a) => {
          if (PD(a)) return n.invokeTask(o, i, s, a);
          try {
            return th(e), n.invokeTask(o, i, s, a);
          } finally {
            (e.shouldCoalesceEventChangeDetection && i.type === "eventTask" || e.shouldCoalesceRunChangeDetection) && t(), nh(e);
          }
        }, onInvoke: (n, r, o, i, s, a, u) => {
          try {
            return th(e), n.invoke(o, i, s, a, u);
          } finally {
            e.shouldCoalesceRunChangeDetection && !e.callbackScheduled && !LD(a) && t(), nh(e);
          }
        }, onHasTask: (n, r, o, i) => {
          n.hasTask(o, i), r === o && (i.change == "microTask" ? (e._hasPendingMicrotasks = i.microTask, qc(e), Pl(e)) : i.change == "macroTask" && (e.hasPendingMacrotasks = i.macroTask));
        }, onHandleError: (n, r, o, i) => (n.handleError(o, i), e.runOutsideAngular(() => e.onError.emit(i)), false) });
      }
      function qc(e) {
        e._hasPendingMicrotasks || (e.shouldCoalesceEventChangeDetection || e.shouldCoalesceRunChangeDetection) && e.callbackScheduled === true ? e.hasPendingMicrotasks = true : e.hasPendingMicrotasks = false;
      }
      function th(e) {
        e._nesting++, e.isStable && (e.isStable = false, e.onUnstable.emit(null));
      }
      function nh(e) {
        e._nesting--, Pl(e);
      }
      var ti = class {
        hasPendingMicrotasks = false;
        hasPendingMacrotasks = false;
        isStable = true;
        onUnstable = new ve();
        onMicrotaskEmpty = new ve();
        onStable = new ve();
        onError = new ve();
        run(t, n, r) {
          return t.apply(n, r);
        }
        runGuarded(t, n, r) {
          return t.apply(n, r);
        }
        runOutsideAngular(t) {
          return t();
        }
        runTask(t, n, r, o) {
          return t.apply(n, r);
        }
      };
      function PD(e) {
        return qh(e, "__ignore_ng_zone__");
      }
      function LD(e) {
        return qh(e, "__scheduler_tick__");
      }
      function qh(e, t) {
        return !Array.isArray(e) || e.length !== 1 ? false : e[0]?.data?.[t] === true;
      }
      var bt = class {
        _console = console;
        handleError(t) {
          this._console.error("ERROR", t);
        }
      };
      function Kh(e) {
        return Yh(e) ? e : new Kc(e);
      }
      function Yh(e) {
        return e instanceof Error || typeof e == "object" && e !== null && typeof e.name == "string" && typeof e.message == "string";
      }
      var Kc = class extends Error {
        constructor(t) {
          super(String(t), { cause: t }), this.name = "ErrorBoundaryWrappedError";
        }
      };
      var yt = new w("", { factory: () => {
        let e = v(qe), t = v(we), n;
        return (r) => {
          e.runOutsideAngular(() => {
            t.destroyed && !n ? setTimeout(() => {
              throw r;
            }) : (n ??= t.get(bt), n.handleError(r));
          });
        };
      } });
      var Zh = { provide: to, useValue: () => {
        let e = v(bt, { optional: true });
      }, multi: true };
      var VD = new w("", { factory: () => {
        let e = v(Ie).defaultView;
        if (!e) return;
        let t = v(yt), n = (i) => {
          t(i.reason), i.preventDefault();
        }, r = (i) => {
          i.error ? t(i.error) : t(new Error(i.message, { cause: i })), i.preventDefault();
        }, o = () => {
          e.addEventListener("unhandledrejection", n), e.addEventListener("error", r);
        };
        typeof Zone < "u" ? Zone.root.run(o) : o(), v(Ge).onDestroy(() => {
          e.removeEventListener("error", r), e.removeEventListener("unhandledrejection", n);
        });
      } });
      function Ll() {
        return gr([ph(() => {
          v(VD);
        })]);
      }
      function R(e, t) {
        let [n, r, o] = vc(e, t?.equal), i = n, s = i[Ae];
        return i.set = r, i.update = o, i.asReadonly = Da.bind(i), i;
      }
      function Da() {
        let e = this[Ae];
        if (e.readonlyFn === void 0) {
          let t = () => this();
          t[Ae] = e, e.readonlyFn = t;
        }
        return e.readonlyFn;
      }
      var hi = new w("", { factory: () => jD });
      var jD = "ng";
      var Ca = new w("");
      var gi = new w("", { providedIn: "platform", factory: () => "unknown" });
      var Ea = new w("", { factory: () => v(Ie).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null });
      var mi = /* @__PURE__ */ (() => {
        class e {
          view;
          node;
          constructor(n, r) {
            this.view = n, this.node = r;
          }
          static __NG_ELEMENT_ID__ = BD;
        }
        return e;
      })();
      function BD() {
        return new mi(k(), Ne());
      }
      var xn = class {
      };
      var yi = new w("", { factory: () => true });
      var Vl = new w("");
      var _a = (() => {
        class e {
          static \u0275prov = W({ token: e, providedIn: "root", factory: () => new Yc() });
        }
        return e;
      })();
      var Yc = class {
        dirtyEffectCount = 0;
        queues = /* @__PURE__ */ new Map();
        add(t) {
          this.enqueue(t), this.schedule(t);
        }
        schedule(t) {
          t.dirty && this.dirtyEffectCount++;
        }
        remove(t) {
          let n = t.zone, r = this.queues.get(n);
          r.has(t) && (r.delete(t), t.dirty && this.dirtyEffectCount--);
        }
        enqueue(t) {
          let n = t.zone;
          this.queues.has(n) || this.queues.set(n, /* @__PURE__ */ new Set());
          let r = this.queues.get(n);
          r.has(t) || r.add(t);
        }
        flush() {
          for (; this.dirtyEffectCount > 0; ) {
            let t = false;
            for (let [n, r] of this.queues) n === null ? t ||= this.flushQueue(r) : t ||= n.run(() => this.flushQueue(r));
            t || (this.dirtyEffectCount = 0);
          }
        }
        flushQueue(t) {
          let n = false;
          for (let r of t) r.dirty && (this.dirtyEffectCount--, n = true, r.run());
          return n;
        }
      };
      var Qs = class {
        constructor(t) {
          this[Ae] = t;
        }
        destroy() {
          this[Ae].destroy();
        }
      };
      function vi(e, t) {
        let n = t?.injector ?? v(Pe), r = t?.manualCleanup !== true ? n.get(Ge) : null, o, i = n.get(mi, null, { optional: true }), s = n.get(xn);
        return i !== null ? (o = Xh(i.view, s, e), r instanceof Ys && r._lView === i.view && (r = null)) : o = $D(e, n.get(_a), s), o.injector = n, r !== null && (o.onDestroyFns = [r.onDestroy(() => o.destroy())]), new Qs(o);
      }
      var Qh = T(D({}, Dc), { cleanupFns: void 0, zone: null, onDestroyFns: null, run() {
        let e = ei(false);
        try {
          Cc(this);
        } finally {
          ei(e);
        }
      }, cleanup() {
        if (!this.cleanupFns?.length) return;
        let e = M(null);
        try {
          for (; this.cleanupFns.length; ) this.cleanupFns.pop()();
        } finally {
          this.cleanupFns = [], M(e);
        }
      } });
      var UD = T(D({}, Qh), { consumerMarkedDirty() {
        this.scheduler.schedule(this), this.notifier.notify(12);
      }, destroy() {
        if (nr(this), this.onDestroyFns !== null) for (let e of this.onDestroyFns) e();
        this.cleanup(), this.scheduler.remove(this);
      } });
      var HD = T(D({}, Qh), { consumerMarkedDirty() {
        this.view[N] |= 4096, Er(this.view), this.notifier.notify(13);
      }, destroy() {
        if (nr(this), this.onDestroyFns !== null) for (let e of this.onDestroyFns) e();
        this.cleanup(), this.view[tn]?.delete(this);
      } });
      function Xh(e, t, n) {
        let r = Object.create(HD);
        return r.view = e, r.zone = typeof Zone < "u" ? Zone.current : null, r.notifier = t, r.userFn = n, r.fn = Jh(r, n), e[tn] ??= /* @__PURE__ */ new Set(), e[tn].add(r), r.consumerMarkedDirty(r), r;
      }
      function $D(e, t, n) {
        let r = Object.create(UD);
        return r.userFn = e, r.fn = Jh(r, e), r.scheduler = t, r.notifier = n, r.zone = typeof Zone < "u" ? Zone.current : null, r.scheduler.add(r), r.notifier.notify(12), r;
      }
      function Jh(e, t) {
        return () => {
          t((n) => (e.cleanupFns ??= []).push(n));
        };
      }
      function Di(e) {
        return typeof e == "function" && e[Ae] !== void 0;
      }
      function Ia(e) {
        return Di(e) && typeof e.set == "function";
      }
      var Za = /* @__PURE__ */ Symbol("InputSignalNode#UNSET");
      var Lg = T(D({}, zo), { transformFn: void 0, applyValueToInputSignal(e, t) {
        Mn(e, t);
      } });
      function Ri(e) {
        return { toString: e }.toString();
      }
      var Z = (function(e) {
        return e[e.TemplateCreateStart = 0] = "TemplateCreateStart", e[e.TemplateCreateEnd = 1] = "TemplateCreateEnd", e[e.TemplateUpdateStart = 2] = "TemplateUpdateStart", e[e.TemplateUpdateEnd = 3] = "TemplateUpdateEnd", e[e.LifecycleHookStart = 4] = "LifecycleHookStart", e[e.LifecycleHookEnd = 5] = "LifecycleHookEnd", e[e.OutputStart = 6] = "OutputStart", e[e.OutputEnd = 7] = "OutputEnd", e[e.BootstrapApplicationStart = 8] = "BootstrapApplicationStart", e[e.BootstrapApplicationEnd = 9] = "BootstrapApplicationEnd", e[e.BootstrapComponentStart = 10] = "BootstrapComponentStart", e[e.BootstrapComponentEnd = 11] = "BootstrapComponentEnd", e[e.ChangeDetectionStart = 12] = "ChangeDetectionStart", e[e.ChangeDetectionEnd = 13] = "ChangeDetectionEnd", e[e.ChangeDetectionSyncStart = 14] = "ChangeDetectionSyncStart", e[e.ChangeDetectionSyncEnd = 15] = "ChangeDetectionSyncEnd", e[e.AfterRenderHooksStart = 16] = "AfterRenderHooksStart", e[e.AfterRenderHooksEnd = 17] = "AfterRenderHooksEnd", e[e.ComponentStart = 18] = "ComponentStart", e[e.ComponentEnd = 19] = "ComponentEnd", e[e.DeferBlockStateStart = 20] = "DeferBlockStateStart", e[e.DeferBlockStateEnd = 21] = "DeferBlockStateEnd", e[e.DynamicComponentStart = 22] = "DynamicComponentStart", e[e.DynamicComponentEnd = 23] = "DynamicComponentEnd", e[e.HostBindingsUpdateStart = 24] = "HostBindingsUpdateStart", e[e.HostBindingsUpdateEnd = 25] = "HostBindingsUpdateEnd", e;
      })(Z || {});
      var Na = class {
        previousValue;
        currentValue;
        firstChange;
        constructor(t, n, r) {
          this.previousValue = t, this.currentValue = n, this.firstChange = r;
        }
        isFirstChange() {
          return this.firstChange;
        }
      };
      function Vg(e, t, n, r) {
        t !== null ? t.applyValueToInputSignal(t, r) : e[n] = r;
      }
      var jg = null;
      var Gt = (() => {
        jg = eg;
        let e = () => eg;
        return e.ngInherit = true, e;
      })();
      function XD() {
        return jg;
      }
      function eg(e) {
        return e.type.prototype.ngOnChanges && (e.setInput = eC), JD;
      }
      function JD() {
        let e = Bg(this), t = e?.current;
        if (t) {
          let n = e.previous;
          if (n === Fn) e.previous = t;
          else for (let r in t) n[r] = t[r];
          e.current = null, this.ngOnChanges(t);
        }
      }
      function eC(e, t, n, r, o) {
        let i = this.declaredInputs[r], s = Bg(e) || tC(e, { previous: Fn, current: null }), a = s.current || (s.current = {}), u = s.previous, c = u[i];
        a[i] = new Na(c && c.currentValue, n, u === Fn), Vg(e, t, o, n);
      }
      var Ql = "__ngSimpleChanges__";
      function Bg(e) {
        return Object.hasOwn(e, Ql) && e[Ql] || null;
      }
      function tC(e, t) {
        return e[Ql] = t;
      }
      var tg = [];
      var te = function(e, t = null, n) {
        for (let r = 0; r < tg.length; r++) {
          let o = tg[r];
          o(e, t, n);
        }
      };
      function nC(e, t, n) {
        let { ngOnChanges: r, ngOnInit: o, ngDoCheck: i } = t.type.prototype;
        if (r) {
          let s = XD()(t);
          (n.preOrderHooks ??= []).push(e, s), (n.preOrderCheckHooks ??= []).push(e, s);
        }
        o && (n.preOrderHooks ??= []).push(0 - e, o), i && ((n.preOrderHooks ??= []).push(e, i), (n.preOrderCheckHooks ??= []).push(e, i));
      }
      function rC(e, t) {
        for (let n = t.directiveStart, r = t.directiveEnd; n < r; n++) {
          let i = e.data[n].type.prototype, { ngAfterContentInit: s, ngAfterContentChecked: a, ngAfterViewInit: u, ngAfterViewChecked: c, ngOnDestroy: l } = i;
          s && (e.contentHooks ??= []).push(-n, s), a && ((e.contentHooks ??= []).push(n, a), (e.contentCheckHooks ??= []).push(n, a)), u && (e.viewHooks ??= []).push(-n, u), c && ((e.viewHooks ??= []).push(n, c), (e.viewCheckHooks ??= []).push(n, c)), l != null && (e.destroyHooks ??= []).push(n, l);
        }
      }
      function wa(e, t, n) {
        Ug(e, t, 3, n);
      }
      function Ma(e, t, n, r) {
        (e[N] & 3) === n && Ug(e, t, n, r);
      }
      function jl(e, t) {
        let n = e[N];
        (n & 3) === t && (n &= 8191, n += 1, e[N] = n);
      }
      function Ug(e, t, n, r) {
        let o = r !== void 0 ? e[mr] & 65535 : 0, i = r ?? -1, s = t.length - 1, a = 0;
        for (let u = o; u < s; u++) if (typeof t[u + 1] == "number") {
          if (a = t[u], r != null && a >= r) break;
        } else t[u] < 0 && (e[mr] += 65536), (a < i || i == -1) && (oC(e, n, t, u), e[mr] = (e[mr] & 4294901760) + u + 2), u++;
      }
      function ng(e, t) {
        te(Z.LifecycleHookStart, e, t);
        let n = M(null);
        try {
          t.call(e);
        } finally {
          M(n), te(Z.LifecycleHookEnd, e, t);
        }
      }
      function oC(e, t, n, r) {
        let o = n[r] < 0, i = n[r + 1], s = o ? -n[r] : n[r], a = e[s];
        o ? e[N] >> 13 < e[mr] >> 16 && (e[N] & 3) === t && (e[N] += 8192, ng(a, i)) : ng(a, i);
      }
      var lo = -1;
      var br = class {
        factory;
        name;
        injectImpl;
        resolving = false;
        canSeeViewProviders;
        multi;
        componentProviders;
        index;
        providerFactory;
        constructor(t, n, r, o) {
          this.factory = t, this.name = o, this.canSeeViewProviders = n, this.injectImpl = r;
        }
      };
      function iC(e) {
        return (e.flags & 8) !== 0;
      }
      function sC(e) {
        return (e.flags & 16) !== 0;
      }
      function aC(e, t, n) {
        let r = 0;
        for (; r < n.length; ) {
          let o = n[r];
          if (typeof o == "number") {
            if (o !== 0) break;
            r++;
            let i = n[r++], s = n[r++], a = n[r++];
            e.setAttribute(t, s, a, i);
          } else {
            let i = o, s = n[++r];
            uC(i) ? e.setProperty(t, i, s) : e.setAttribute(t, i, s), r++;
          }
        }
        return r;
      }
      function Hg(e) {
        return e === 3 || e === 4 || e === 6;
      }
      function uC(e) {
        return e.charCodeAt(0) === 64;
      }
      function fo(e, t) {
        if (!(t === null || t.length === 0)) if (e === null || e.length === 0) e = t.slice();
        else {
          let n = -1;
          for (let r = 0; r < t.length; r++) {
            let o = t[r];
            typeof o == "number" ? n = o : n === 0 || (n === -1 || n === 2 ? rg(e, n, o, null, t[++r]) : rg(e, n, o, null, null));
          }
        }
        return e;
      }
      function rg(e, t, n, r, o) {
        let i = 0, s = e.length;
        if (t === -1) s = -1;
        else for (; i < e.length; ) {
          let a = e[i++];
          if (typeof a == "number") {
            if (a === t) {
              s = -1;
              break;
            } else if (a > t) {
              s = i - 1;
              break;
            }
          }
        }
        for (; i < e.length; ) {
          let a = e[i];
          if (typeof a == "number") break;
          if (a === n) {
            o !== null && (e[i + 1] = o);
            return;
          }
          i++, o !== null && i++;
        }
        s !== -1 && (e.splice(s, 0, t), i = s + 1), e.splice(i++, 0, n), o !== null && e.splice(i++, 0, o);
      }
      function $g(e) {
        return e !== lo;
      }
      function Ra(e) {
        return e & 32767;
      }
      function cC(e) {
        return e >> 16;
      }
      function xa(e, t) {
        let n = cC(e), r = t;
        for (; n > 0; ) r = r[Pn], n--;
        return r;
      }
      var Xl = true;
      function Oa(e) {
        let t = Xl;
        return Xl = e, t;
      }
      var lC = 256;
      var Gg = lC - 1;
      var zg = 5;
      var dC = 0;
      var Ut = {};
      function fC(e, t, n) {
        let r;
        typeof n == "string" ? r = n.charCodeAt(0) || 0 : Object.hasOwn(n, pr) && (r = n[pr]), r == null && (r = n[pr] = dC++);
        let o = r & Gg, i = 1 << o;
        t.data[e + (o >> zg)] |= i;
      }
      function ka(e, t) {
        let n = Wg(e, t);
        if (n !== -1) return n;
        let r = t[A];
        r.firstCreatePass && (e.injectorIndex = t.length, Bl(r.data, e), Bl(t, null), Bl(r.blueprint, null));
        let o = wd(e, t), i = e.injectorIndex;
        if ($g(o)) {
          let s = Ra(o), a = xa(o, t), u = a[A].data;
          for (let c = 0; c < 8; c++) t[i + c] = a[s + c] | u[s + c];
        }
        return t[i + 8] = o, i;
      }
      function Bl(e, t) {
        e.push(0, 0, 0, 0, 0, 0, 0, 0, t);
      }
      function Wg(e, t) {
        return e.injectorIndex === -1 || e.parent && e.parent.injectorIndex === e.injectorIndex || t[e.injectorIndex + 8] === null ? -1 : e.injectorIndex;
      }
      function wd(e, t) {
        if (e.parent && e.parent.injectorIndex !== -1) return e.parent.injectorIndex;
        let n = 0, r = null, o = t;
        for (; o !== null; ) {
          if (r = Qg(o), r === null) return lo;
          if (n++, o = o[Pn], r.injectorIndex !== -1) return r.injectorIndex | n << 16;
        }
        return lo;
      }
      function Jl(e, t, n) {
        fC(e, t, n);
      }
      function pC(e, t) {
        if (t === "class") return e.classes;
        if (t === "style") return e.styles;
        let n = e.attrs;
        if (n) {
          let r = n.length, o = 0;
          for (; o < r; ) {
            let i = n[o];
            if (Hg(i)) break;
            if (i === 0) o = o + 2;
            else if (typeof i == "number") for (o++; o < r && typeof n[o] == "string"; ) o++;
            else {
              if (i === t) return n[o + 1];
              o = o + 2;
            }
          }
        }
        return null;
      }
      function qg(e, t, n) {
        if (n & 8 || e !== void 0) return e;
        ta(t, "NodeInjector");
      }
      function Kg(e, t, n, r) {
        if (n & 8 && r === void 0 && (r = null), (n & 3) === 0) {
          let o = e[on], i = We(void 0);
          try {
            return o ? o.get(t, r, n & 8) : ol(t, r, n & 8);
          } finally {
            We(i);
          }
        }
        return qg(r, t, n);
      }
      function Yg(e, t, n, r = 0, o) {
        if (e !== null) {
          if (t[N] & 2048 && !(r & 2)) {
            let s = yC(e, t, n, r, Ut);
            if (s !== Ut) return s;
          }
          let i = Zg(e, t, n, r, Ut);
          if (i !== Ut) return i;
        }
        return Kg(t, n, r, o);
      }
      function Zg(e, t, n, r, o) {
        let i = gC(n);
        if (typeof i == "function") {
          if (!Rl(t, e, r)) return r & 1 ? qg(o, n, r) : Kg(t, n, r, o);
          try {
            let s;
            if (s = i(r), s == null && !(r & 8)) ta(n);
            else return s;
          } finally {
            xl();
          }
        } else if (typeof i == "number") {
          let s = null, a = Wg(e, t), u = lo, c = r & 1 ? t[Ye][Ke] : null;
          for ((a === -1 || r & 4) && (u = a === -1 ? wd(e, t) : t[a + 8], u === lo || !ig(r, false) ? a = -1 : (s = t[A], a = Ra(u), t = xa(u, t))); a !== -1; ) {
            let l = t[A];
            if (og(i, a, l.data)) {
              let d = hC(a, t, n, s, r, c);
              if (d !== Ut) return d;
            }
            u = t[a + 8], u !== lo && ig(r, t[A].data[a + 8] === c) && og(i, a, t) ? (s = l, a = Ra(u), t = xa(u, t)) : a = -1;
          }
        }
        return o;
      }
      function hC(e, t, n, r, o, i) {
        let s = t[A], a = s.data[e + 8], u = r == null ? an(a) && Xl : r != s && (a.type & 3) !== 0, c = o & 1 && i === a, l = Ta(a, s, n, u, c);
        return l !== null ? bi(t, s, l, a, o) : Ut;
      }
      function Ta(e, t, n, r, o) {
        let i = e.providerIndexes, s = t.data, a = i & 1048575, u = e.directiveStart, c = e.directiveEnd, l = i >> 20, d = r ? a : a + l, h = o ? a + l : c;
        for (let f = d; f < h; f++) {
          let C = s[f];
          if (f < u && n === C || f >= u && C.type === n) return f;
        }
        if (o) {
          let f = s[u];
          if (f && un(f) && f.type === n) return u;
        }
        return null;
      }
      function bi(e, t, n, r, o) {
        let i = e[n], s = t.data;
        if (i instanceof br) {
          let a = i;
          if (a.resolving) throw rl("");
          let u = Oa(a.canSeeViewProviders);
          a.resolving = true;
          let c = s[n].type || s[n], l, d = a.injectImpl ? We(a.injectImpl) : null, h = Rl(e, r, 0);
          try {
            i = e[n] = a.factory(void 0, o, s, e, r), t.firstCreatePass && n >= r.directiveStart && nC(n, s[n], t);
          } finally {
            d !== null && We(d), Oa(u), a.resolving = false, xl();
          }
        }
        return i;
      }
      function gC(e) {
        if (typeof e == "string") return e.charCodeAt(0) || 0;
        let t = Object.hasOwn(e, pr) ? e[pr] : void 0;
        return typeof t == "number" ? t >= 0 ? t & Gg : mC : t;
      }
      function og(e, t, n) {
        let r = 1 << e;
        return !!(n[t + (e >> zg)] & r);
      }
      function ig(e, t) {
        return !(e & 2) && !(e & 1 && t);
      }
      var cn = class {
        _tNode;
        _lView;
        constructor(t, n) {
          this._tNode = t, this._lView = n;
        }
        get(t, n, r) {
          return Yg(this._tNode, this._lView, t, cr(r), n);
        }
      };
      function mC() {
        return new cn(Ne(), k());
      }
      function ln(e) {
        return Ri(() => {
          let t = e.prototype.constructor, n = t[Jo] || ed(t), r = Object.prototype, o = Object.getPrototypeOf(e.prototype).constructor;
          for (; o && o !== r; ) {
            let i = o[Jo] || ed(o);
            if (i && i !== n) return i;
            o = Object.getPrototypeOf(o);
          }
          return (i) => new i();
        });
      }
      function ed(e) {
        return Xc(e) ? () => {
          let t = ed(Fe(e));
          return t && t();
        } : Rn(e);
      }
      function yC(e, t, n, r, o) {
        let i = e, s = t, a = r & 1 ? t[Ye][Ke] : null;
        for (; i !== null && s !== null && s[N] & 2048 && !io(s); ) {
          let u = Zg(i, s, n, r | 2, Ut);
          if (u !== Ut) return u;
          if (r &= -5, r & 1 && i === a) return o;
          let c = i.parent;
          if (!c) {
            let l = s[fl];
            if (l) {
              let d = l.get(n, Ut, r);
              if (d !== Ut) return d;
            }
            c = Qg(s), s = s[Pn];
          }
          i = c;
        }
        return o;
      }
      function Qg(e) {
        let t = e[A], n = t.type;
        return n === 2 ? t.declTNode : n === 1 ? e[Ke] : null;
      }
      function xi(e) {
        return pC(Ne(), e);
      }
      function ge(e) {
        return { token: e.token, providedIn: e.autoProvided === false ? null : "root", factory: e.factory, value: void 0 };
      }
      function vC() {
        return yo(Ne(), k());
      }
      function yo(e, t) {
        return new tt(at(e, t));
      }
      var tt = /* @__PURE__ */ (() => {
        class e {
          nativeElement;
          constructor(n) {
            this.nativeElement = n;
          }
          static __NG_ELEMENT_ID__ = vC;
        }
        return e;
      })();
      function DC(e) {
        return e instanceof tt ? e.nativeElement : e;
      }
      function CC() {
        return this._results[Symbol.iterator]();
      }
      var Fa = class {
        _emitDistinctChangesOnly;
        dirty = true;
        _onDirty = void 0;
        _results = [];
        _changesDetected = false;
        _changes = void 0;
        length = 0;
        first = void 0;
        last = void 0;
        get changes() {
          return this._changes ??= new le();
        }
        constructor(t = false) {
          this._emitDistinctChangesOnly = t;
        }
        get(t) {
          return this._results[t];
        }
        map(t) {
          return this._results.map(t);
        }
        filter(t) {
          return this._results.filter(t);
        }
        find(t) {
          return this._results.find(t);
        }
        reduce(t, n) {
          return this._results.reduce(t, n);
        }
        forEach(t) {
          this._results.forEach(t);
        }
        some(t) {
          return this._results.some(t);
        }
        toArray() {
          return this._results.slice();
        }
        toString() {
          return this._results.toString();
        }
        reset(t, n) {
          this.dirty = false;
          let r = lh(t);
          (this._changesDetected = !ch(this._results, r, n)) && (this._results = r, this.length = r.length, this.last = r[this.length - 1], this.first = r[0]);
        }
        notifyOnChanges() {
          this._changes !== void 0 && (this._changesDetected || !this._emitDistinctChangesOnly) && this._changes.next(this);
        }
        onDirty(t) {
          this._onDirty = t;
        }
        setDirty() {
          this.dirty = true, this._onDirty?.();
        }
        destroy() {
          this._changes !== void 0 && (this._changes.complete(), this._changes.unsubscribe());
        }
        [Symbol.iterator] = CC;
      };
      function EC(e) {
        let t = e.nextSibling;
        if (t && e !== t.previousSibling) throw _C(t);
        return t;
      }
      function _C(e) {
        return new Error(`Action failed because the element is clobbered: ${e.outerHTML}`);
      }
      function Xg(e) {
        return (e.flags & 128) === 128;
      }
      var Md = (function(e) {
        return e[e.OnPush = 0] = "OnPush", e[e.Eager = 1] = "Eager", e[e.Default = 1] = "Default", e;
      })(Md || {});
      var Jg = /* @__PURE__ */ new Map();
      var IC = 0;
      function bC() {
        return IC++;
      }
      function SC(e) {
        Jg.set(e[ci], e);
      }
      function td(e) {
        Jg.delete(e[ci]);
      }
      var sg = "__ngContext__";
      function po(e, t) {
        sn(t) ? (e[sg] = t[ci], SC(t)) : e[sg] = t;
      }
      function em(e) {
        return nm(e[oo]);
      }
      function tm(e) {
        return nm(e[ft]);
      }
      function nm(e) {
        for (; e !== null && !pt(e); ) e = e[ft];
        return e;
      }
      var nd;
      function Td(e) {
        nd = e;
      }
      function rm() {
        if (nd !== void 0) return nd;
        if (typeof document < "u") return document;
        throw new _(210, false);
      }
      var om = "r";
      var im = "di";
      var sm = false;
      var am = new w("", { factory: () => sm });
      var ag = /* @__PURE__ */ new WeakMap();
      function wC(e, t) {
        if (e == null || typeof e != "object") return;
        let n = ag.get(e);
        n || (n = /* @__PURE__ */ new WeakSet(), ag.set(e, n)), n.add(t);
      }
      var MC = (e, t, n, r) => {
      };
      function TC(e, t, n, r) {
        MC(e, t, n, r);
      }
      function Ad(e) {
        return (e.flags & 32) === 32;
      }
      var AC = () => null;
      function um(e, t, n = false) {
        return AC(e, t, n);
      }
      function cm(e, t) {
        let n = e.contentQueries;
        if (n !== null) {
          let r = M(null);
          try {
            for (let o = 0; o < n.length; o += 2) {
              let i = n[o], s = n[o + 1];
              if (s !== -1) {
                let a = e.data[s];
                pa(i), a.contentQueries(2, t[s], s);
              }
            }
          } finally {
            M(r);
          }
        }
      }
      function rd(e, t, n) {
        pa(0);
        let r = M(null);
        try {
          t(e, n);
        } finally {
          M(r);
        }
      }
      function lm(e, t, n) {
        if (hl(t)) {
          let r = M(null);
          try {
            let o = t.directiveStart, i = t.directiveEnd;
            for (let s = o; s < i; s++) {
              let a = e.data[s];
              if (a.contentQueries) {
                let u = n[s];
                a.contentQueries(1, u, s);
              }
            }
          } finally {
            M(r);
          }
        }
      }
      var At = (function(e) {
        return e[e.Emulated = 0] = "Emulated", e[e.None = 2] = "None", e[e.ShadowDom = 3] = "ShadowDom", e[e.ExperimentalIsolatedShadowDom = 4] = "ExperimentalIsolatedShadowDom", e;
      })(At || {});
      var Pa = class {
        changingThisBreaksApplicationSecurity;
        constructor(t) {
          this.changingThisBreaksApplicationSecurity = t;
        }
        toString() {
          return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`;
        }
      };
      function ho(e) {
        return e instanceof Pa ? e.changingThisBreaksApplicationSecurity : e;
      }
      function Nd(e, t) {
        let n = dm(e);
        if (n != null && n !== t) {
          if (n === "ResourceURL" && t === "URL") return true;
          throw new Error(`Required a safe ${t}, got a ${n} (see ${Zc})`);
        }
        return n === t;
      }
      function dm(e) {
        return e instanceof Pa && e.getTypeName() || null;
      }
      var NC = { "http://www.w3.org/2000/svg": fr, "http://www.w3.org/1998/Math/MathML": sa };
      var ba;
      function RC() {
        if (ba === void 0 && (ba = null, rn.trustedTypes)) try {
          ba = rn.trustedTypes.createPolicy("angular#unsafe-bypass", { createHTML: (e) => e, createScript: (e) => e, createScriptURL: (e) => e });
        } catch {
        }
        return ba;
      }
      function Ul(e) {
        return RC()?.createScriptURL(e) || e;
      }
      var xC = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
      function fm(e) {
        return e = String(e), e.match(xC) ? e : "unsafe:" + e;
      }
      function OC(e, t) {
        return e.createText(t);
      }
      function kC(e, t, n) {
        e.setValue(t, n);
      }
      function pm(e, t, n) {
        return e.createElement(t, n);
      }
      function Ir(e, t, n, r, o) {
        e.insertBefore(t, n, r, o);
      }
      function hm(e, t, n) {
        e.appendChild(t, n);
      }
      function ug(e, t, n, r, o) {
        r !== null ? Ir(e, t, n, r, o) : hm(e, t, n);
      }
      function gm(e, t, n, r) {
        e.removeChild(null, t, n, r);
      }
      function FC(e, t, n, r, o, i, s) {
        if (i == null) s?.(i, r || "", o), e.removeAttribute(t, o, n);
        else {
          let a = s == null ? Vt(i) : s(i, r || "", o);
          e.setAttribute(t, o, a, n);
        }
      }
      function PC(e, t, n) {
        e.setAttribute(t, "style", n);
      }
      function LC(e, t, n) {
        n === "" ? e.removeAttribute(t, "class") : e.setAttribute(t, "class", n);
      }
      function mm(e, t, n) {
        let { mergedAttrs: r, classes: o, styles: i } = n;
        r !== null && aC(e, t, r), o !== null && LC(e, t, o), i !== null && PC(e, t, i);
      }
      function VC(e, t = true) {
        if (e[0] != ":") return [null, e];
        let n = e.indexOf(":", 1);
        if (n === -1 || n === 1) {
          if (t) throw new Error(`Unsupported format "${e}" expecting ":namespace:name"`);
          return [null, e];
        }
        return [e.slice(1, n), e.slice(n + 1)];
      }
      function ym(e) {
        let t = Dm();
        return t ? t.sanitize(ke.URL, e) || "" : Nd(e, "URL") ? ho(e) : fm(Vt(e));
      }
      function vm(e) {
        let t = Dm();
        if (t) return Ul(t.sanitize(ke.RESOURCE_URL, e) || "");
        if (e == null) return Ul("");
        if (Nd(e, "ResourceURL")) return Ul(ho(e));
        throw new _(-904, false);
      }
      function jC(e, t) {
        switch (BC(e, t)) {
          case ke.RESOURCE_URL:
            return vm;
          case ke.URL:
            return ym;
          default:
            return null;
        }
      }
      function Rd(e, t, n) {
        return jC(t, n)?.(e) ?? e;
      }
      function Dm() {
        let e = k();
        return e && e[wt].sanitizer;
      }
      function BC(e, t) {
        let [n, r] = UC(e);
        return Eh(r, t, n);
      }
      function UC(e) {
        e = e.toLowerCase();
        let t = VC(e, false);
        if (t[0]) return t;
        let r = Mt() === -1 ? null : ao(), o = r?.namespace;
        if (e === "#host" && r?.type === 2) {
          let i = at(r, k());
          if (i.tagName && (e = i.tagName.toLowerCase()), o == null) {
            let s = i.namespaceURI;
            o = s && NC[s];
          }
        }
        return [o, e];
      }
      function HC(e) {
        return e instanceof Function ? e() : e;
      }
      function $C(e, t, n) {
        let r = e.length;
        for (; ; ) {
          let o = e.indexOf(t, n);
          if (o === -1) return o;
          if (o === 0 || e.charCodeAt(o - 1) <= 32) {
            let i = t.length;
            if (o + i === r || e.charCodeAt(o + i) <= 32) return o;
          }
          n = o + 1;
        }
      }
      var Cm = "ng-template";
      function GC(e, t, n, r) {
        let o = 0;
        if (r) {
          for (; o < t.length && typeof t[o] == "string"; o += 2) if (t[o] === "class" && $C(t[o + 1].toLowerCase(), n, 0) !== -1) return true;
        } else if (xd(e)) return false;
        if (o = t.indexOf(1, o), o > -1) {
          let i;
          for (; ++o < t.length && typeof (i = t[o]) == "string"; ) if (i.toLowerCase() === n) return true;
        }
        return false;
      }
      function xd(e) {
        return e.type === 4 && e.value !== Cm;
      }
      function zC(e, t, n) {
        let r = e.type === 4 && !n ? Cm : e.value;
        return t === r;
      }
      function WC(e, t, n) {
        let r = 4, o = e.attrs, i = o !== null ? YC(o) : 0, s = false;
        for (let a = 0; a < t.length; a++) {
          let u = t[a];
          if (typeof u == "number") {
            if (!s && !Tt(r) && !Tt(u)) return false;
            if (s && Tt(u)) continue;
            s = false, r = u | r & 1;
            continue;
          }
          if (!s) if (r & 4) {
            if (r = 2 | r & 1, u !== "" && !zC(e, u, n) || u === "" && t.length === 1) {
              if (Tt(r)) return false;
              s = true;
            }
          } else if (r & 8) {
            if (o === null || !GC(e, o, u, n)) {
              if (Tt(r)) return false;
              s = true;
            }
          } else {
            let c = t[++a], l = qC(u, o, xd(e), n);
            if (l === -1) {
              if (Tt(r)) return false;
              s = true;
              continue;
            }
            if (c !== "") {
              let d;
              if (l > i ? d = "" : d = o[l + 1].toLowerCase(), r & 2 && c !== d) {
                if (Tt(r)) return false;
                s = true;
              }
            }
          }
        }
        return Tt(r) || s;
      }
      function Tt(e) {
        return (e & 1) === 0;
      }
      function qC(e, t, n, r) {
        if (t === null) return -1;
        let o = 0;
        if (r || !n) {
          let i = false;
          for (; o < t.length; ) {
            let s = t[o];
            if (s === e) return o;
            if (s === 3 || s === 6) i = true;
            else if (s === 1 || s === 2) {
              let a = t[++o];
              for (; typeof a == "string"; ) a = t[++o];
              continue;
            } else {
              if (s === 4) break;
              if (s === 0) {
                o += 4;
                continue;
              }
            }
            o += i ? 1 : 2;
          }
          return -1;
        } else return ZC(t, e);
      }
      function KC(e, t, n = false) {
        for (let r = 0; r < t.length; r++) if (WC(e, t[r], n)) return true;
        return false;
      }
      function YC(e) {
        for (let t = 0; t < e.length; t++) {
          let n = e[t];
          if (Hg(n)) return t;
        }
        return e.length;
      }
      function ZC(e, t) {
        let n = e.indexOf(4);
        if (n > -1) for (n++; n < e.length; ) {
          let r = e[n];
          if (typeof r == "number") return -1;
          if (r === t) return n;
          n++;
        }
        return -1;
      }
      function cg(e, t) {
        return e ? ":not(" + t.trim() + ")" : t;
      }
      function QC(e) {
        let t = e[0], n = 1, r = 2, o = "", i = false;
        for (; n < e.length; ) {
          let s = e[n];
          if (typeof s == "string") if (r & 2) {
            let a = e[++n];
            o += "[" + s + (a.length > 0 ? '="' + a + '"' : "") + "]";
          } else r & 8 ? o += "." + s : r & 4 && (o += " " + s);
          else o !== "" && !Tt(s) && (t += cg(i, o), o = ""), r = s, i = i || !Tt(r);
          n++;
        }
        return o !== "" && (t += cg(i, o)), t;
      }
      function XC(e) {
        return e.map(QC).join(",");
      }
      function JC(e) {
        let t = [], n = [], r = 1, o = 2;
        for (; r < e.length; ) {
          let i = e[r];
          if (typeof i == "string") o === 2 ? i !== "" && t.push(i, e[++r]) : o === 8 && n.push(i);
          else {
            if (!Tt(o)) break;
            o = i;
          }
          r++;
        }
        return n.length && t.push(1, ...n), t;
      }
      var nt = {};
      var Ht = (function(e) {
        return e[e.Important = 1] = "Important", e[e.DashCase = 2] = "DashCase", e;
      })(Ht || {});
      var eE;
      function Od(e, t) {
        return eE(e, t);
      }
      var kd = /* @__PURE__ */ new Set();
      var _k = typeof document < "u" && typeof document?.documentElement?.getAnimations == "function";
      var od = /* @__PURE__ */ new WeakMap();
      function Em(e) {
        return e ? e[Pn] ?? e : null;
      }
      var uo = /* @__PURE__ */ new WeakSet();
      function tE(e, t, n) {
        let r = od.get(e);
        if (!r || r.length === 0) return;
        let o = t.parentNode, i = t.previousSibling, s = Em(n);
        for (let a = r.length - 1; a >= 0; a--) {
          let { el: u, declarationView: c } = r[a], l = u.parentNode;
          u === t ? (r.splice(a, 1), uo.add(u), u.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: true } }))) : i && u === i ? (r.splice(a, 1), u.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: true } })), u.parentNode?.removeChild(u)) : l && o && l !== o && (s === null || c === null || s === c) && (r.splice(a, 1), u.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: true } })), u.parentNode?.removeChild(u));
        }
      }
      function nE(e, t, n) {
        let r = Em(n), o = od.get(e);
        o ? o.some((i) => i.el === t) || o.push({ el: t, declarationView: r }) : od.set(e, [{ el: t, declarationView: r }]);
      }
      var Qa = (function(e) {
        return e[e.CHANGE_DETECTION = 0] = "CHANGE_DETECTION", e[e.AFTER_NEXT_RENDER = 1] = "AFTER_NEXT_RENDER", e;
      })(Qa || {});
      var dn = new w("");
      var lg = /* @__PURE__ */ new Set();
      function fn(e) {
        lg.has(e) || (lg.add(e), performance?.mark?.("mark_feature_usage", { detail: { feature: e } }));
      }
      var Fd = (() => {
        class e {
          impl = null;
          execute() {
            this.impl?.execute();
          }
          static \u0275prov = W({ token: e, providedIn: "root", factory: () => new e() });
        }
        return e;
      })();
      var _m = [0, 1, 2, 3];
      var Im = (() => {
        class e {
          ngZone = v(qe);
          scheduler = v(xn);
          errorHandler = v(bt, { optional: true });
          sequences = /* @__PURE__ */ new Set();
          deferredRegistrations = /* @__PURE__ */ new Set();
          executing = false;
          constructor() {
            v(dn, { optional: true });
          }
          execute() {
            let n = this.sequences.size > 0;
            n && te(Z.AfterRenderHooksStart), this.executing = true;
            for (let r of _m) for (let o of this.sequences) if (!(o.erroredOrDestroyed || !o.hooks[r])) try {
              o.pipelinedValue = this.ngZone.runOutsideAngular(() => this.maybeTrace(() => {
                let i = o.hooks[r];
                return i(o.pipelinedValue);
              }, o.snapshot));
            } catch (i) {
              o.erroredOrDestroyed = true, this.errorHandler?.handleError(i);
            }
            this.executing = false;
            for (let r of this.sequences) r.afterRun(), r.once && (this.sequences.delete(r), r.destroy());
            for (let r of this.deferredRegistrations) this.sequences.add(r);
            this.deferredRegistrations.size > 0 && this.scheduler.notify(7), this.deferredRegistrations.clear(), n && te(Z.AfterRenderHooksEnd);
          }
          register(n) {
            let { view: r } = n;
            r !== void 0 ? ((r[yr] ??= []).push(n), Er(r), r[N] |= 4096) : this.addSequence(n);
          }
          addSequence(n) {
            this.executing ? this.deferredRegistrations.add(n) : this.sequences.add(n), this.scheduler.notify(7);
          }
          unregister(n) {
            this.executing && this.sequences.has(n) ? (n.erroredOrDestroyed = true, n.pipelinedValue = void 0, n.once = true) : (this.sequences.delete(n), this.deferredRegistrations.delete(n));
          }
          maybeTrace(n, r) {
            return r ? r.run(Qa.AFTER_NEXT_RENDER, n) : n();
          }
          static \u0275prov = W({ token: e, providedIn: "root", factory: () => new e() });
        }
        return e;
      })();
      var La = class {
        impl;
        hooks;
        view;
        once;
        snapshot;
        erroredOrDestroyed = false;
        pipelinedValue = void 0;
        unregisterOnDestroy;
        constructor(t, n, r, o, i, s = null) {
          this.impl = t, this.hooks = n, this.view = r, this.once = o, this.snapshot = s, this.unregisterOnDestroy = i?.onDestroy(() => this.destroy());
        }
        afterRun() {
          this.erroredOrDestroyed = false, this.pipelinedValue = void 0, this.snapshot?.dispose(), this.snapshot = null;
        }
        destroy() {
          this.impl.unregister(this), this.unregisterOnDestroy?.();
          let t = this.view?.[yr];
          t && (this.view[yr] = t.filter((n) => n !== this));
        }
      };
      function Oi(e, t) {
        let n = t?.injector ?? v(Pe);
        return fn("NgAfterNextRender"), oE(e, n, t, true);
      }
      function rE(e) {
        return e instanceof Function ? [void 0, void 0, e, void 0] : [e.earlyRead, e.write, e.mixedReadWrite, e.read];
      }
      function oE(e, t, n, r) {
        let o = t.get(Fd);
        o.impl ??= t.get(Im);
        let i = t.get(dn, null, { optional: true }), s = n?.manualCleanup !== true ? t.get(Ge) : null, a = t.get(mi, null, { optional: true }), u = new La(o.impl, rE(e), a?.view, r, s, i?.snapshot(null));
        return o.impl.register(u), u;
      }
      var id = null;
      var bm = null;
      function dg(e, t, n, r) {
        id?.maybeQueueEnterAnimation(e, t, n, r);
      }
      function fg(e, t, n, r) {
        id === null ? r(false) : id.runLeaveAnimationsWithCallback(e, t, n, r);
      }
      function iE(e) {
        bm?.initViewDetachAnimations(e);
      }
      function sE(e) {
        bm?.clearViewDetachAnimations(e);
      }
      function co(e, t, n, r, o, i, s, a) {
        if (o != null) {
          let u, c = false;
          pt(o) ? u = o : sn(o) && (c = true, o = o[St]);
          let l = Ve(o);
          e === 0 && r !== null ? (dg(a, r, i, n), s == null ? hm(t, r, l) : Ir(t, r, l, s || null, true)) : e === 1 && r !== null ? (Ir(t, r, l, s || null, true), tE(i, l, a), uo.has(l) || dg(a, r, i, n)) : e === 2 ? (a?.[Dh]?.leave?.has(i.index) && nE(i, l, a), uo.delete(l), fg(a, i, n, (d) => {
            if (uo.has(l)) {
              uo.delete(l);
              return;
            }
            gm(t, l, c, d);
          })) : e === 3 && (uo.delete(l), fg(a, i, n, () => {
            t.destroyNode(l);
          })), u != null && DE(t, e, n, u, i, r, s);
        }
      }
      function aE(e, t) {
        Sm(e, t), t[St] = null, t[Ke] = null;
      }
      function uE(e, t, n, r, o, i) {
        r[St] = o, r[Ke] = t, Ja(e, r, n, 1, o, i);
      }
      function Sm(e, t) {
        t[wt].changeDetectionScheduler?.notify(9), Ja(e, t, t[fe], 2, null, null);
      }
      function cE(e) {
        let t = e[oo];
        if (!t) return Hl(e[A], e);
        for (; t; ) {
          let n = null;
          if (sn(t)) n = t[oo];
          else {
            let r = t[he];
            r && (n = r);
          }
          if (!n) {
            for (; t && !t[ft] && t !== e; ) sn(t) && Hl(t[A], t), t = t[De];
            t === null && (t = e), sn(t) && Hl(t[A], t), n = t && t[ft];
          }
          t = n;
        }
      }
      function Pd(e, t) {
        let n = e[Dr], r = n.indexOf(t);
        n.splice(r, 1);
      }
      function Xa(e, t) {
        if (Cr(t)) return;
        let n = t[fe];
        n.destroyNode && Ja(e, t, n, 3, null, null), cE(t);
      }
      function Hl(e, t) {
        if (Cr(t)) return;
        let n = M(null);
        try {
          t[N] &= -129, t[N] |= 256, t[st] && nr(t[st]), dE(e, t), lE(e, t), t[A].type === 1 && t[fe].destroy();
          let r = t[Ln];
          if (r !== null && pt(t[De])) {
            r !== t[De] && Pd(r, t);
            let o = t[jt];
            o !== null && o.detachView(e);
          }
          td(t);
        } finally {
          M(n);
        }
      }
      function lE(e, t) {
        let n = e.cleanup, r = t[ro];
        if (n !== null) for (let s = 0; s < n.length - 1; s += 2) if (typeof n[s] == "string") {
          let a = n[s + 3];
          a >= 0 ? r[a]() : r[-a].unsubscribe(), s += 2;
        } else {
          let a = r[n[s + 1]];
          n[s].call(a);
        }
        r !== null && (t[ro] = null);
        let o = t[en];
        if (o !== null) {
          t[en] = null;
          for (let s = 0; s < o.length; s++) {
            let a = o[s];
            a();
          }
        }
        let i = t[tn];
        if (i !== null) {
          t[tn] = null;
          for (let s of i) s.destroy();
        }
      }
      function dE(e, t) {
        let n;
        if (e != null && (n = e.destroyHooks) != null) for (let r = 0; r < n.length; r += 2) {
          let o = t[n[r]];
          if (!(o instanceof br)) {
            let i = n[r + 1];
            if (Array.isArray(i)) for (let s = 0; s < i.length; s += 2) {
              let a = o[i[s]], u = i[s + 1];
              te(Z.LifecycleHookStart, a, u);
              try {
                u.call(a);
              } finally {
                te(Z.LifecycleHookEnd, a, u);
              }
            }
            else {
              te(Z.LifecycleHookStart, o, i);
              try {
                i.call(o);
              } finally {
                te(Z.LifecycleHookEnd, o, i);
              }
            }
          }
        }
      }
      function fE(e, t, n) {
        if (t === null) throw new _(510, false);
        return pE(e, t.parent, n);
      }
      function pE(e, t, n) {
        let r = t;
        for (; r !== null && r.type & 168; ) t = r, r = t.parent;
        if (r === null) return n[St];
        if (an(r)) {
          let { encapsulation: o } = e.data[r.directiveStart + r.componentOffset];
          if (o === At.None || o === At.Emulated) return null;
        }
        return at(r, n);
      }
      function hE(e, t, n) {
        return mE(e, t, n);
      }
      function gE(e, t, n) {
        return e.type & 40 ? at(e, n) : null;
      }
      var mE = gE;
      var pg;
      function Ld(e, t, n, r) {
        let o = fE(e, r, t), i = t[fe], s = r.parent || t[Ke], a = hE(s, r, t);
        if (o != null) if (Array.isArray(n)) for (let u = 0; u < n.length; u++) ug(i, o, n[u], a, false);
        else ug(i, o, n, a, false);
        pg !== void 0 && pg(i, r, t, n, o);
      }
      function Ei(e, t) {
        if (t !== null) {
          let n = t.type;
          if (n & 3) return at(t, e);
          if (n & 4) return sd(-1, e[t.index]);
          if (n & 8) {
            let r = t.child;
            if (r !== null) return Ei(e, r);
            {
              let o = e[t.index];
              return pt(o) ? sd(-1, o) : Ve(o);
            }
          } else {
            if (n & 128) return Ei(e, t.next);
            if (n & 32) return Od(t, e)() || Ve(e[t.index]);
            {
              let r = wm(e, t);
              if (r !== null) {
                if (Array.isArray(r)) return r[0];
                let o = nn(e[Ye]);
                return Ei(o, r);
              } else return Ei(e, t.next);
            }
          }
        }
        return null;
      }
      function wm(e, t) {
        if (t !== null) {
          let r = e[Ye][Ke], o = t.projection;
          return r.projection[o];
        }
        return null;
      }
      function sd(e, t) {
        let n = he + e + 1;
        if (n < t.length) {
          let r = t[n], o = r[A].firstChild;
          if (o !== null) return Ei(r, o);
        }
        return t[vr];
      }
      function Vd(e, t, n, r, o, i, s) {
        for (; n != null; ) {
          let a = r[on];
          if (n.type === 128) {
            n = n.next;
            continue;
          }
          let u = r[n.index], c = n.type;
          if (s && t === 0 && (u && po(Ve(u), r), n.flags |= 2), !Ad(n)) if (c & 8) Vd(e, t, n.child, r, o, i, false), co(t, e, a, o, u, n, i, r);
          else if (c & 32) {
            let l = Od(n, r), d;
            for (; d = l(); ) co(t, e, a, o, d, n, i, r);
            co(t, e, a, o, u, n, i, r);
          } else c & 16 ? vE(e, t, r, n, o, i) : co(t, e, a, o, u, n, i, r);
          n = s ? n.projectionNext : n.next;
        }
      }
      function Ja(e, t, n, r, o, i) {
        e.type === 3 ? yE(n, r, t, o, i) : Vd(n, r, e.firstChild, t, o, i, false);
      }
      function yE(e, t, n, r, o) {
        let s = n[A].firstChild, a = s.next, u = Ve(n[s.index]), c = Ve(n[a.index]), l = a.index + 1, d = n[l];
        if (t === 1 || t === 0) r !== null && (d && d.hasChildNodes() ? Ir(e, r, d, o, true) : (Ir(e, r, u, o, true), Ir(e, r, c, o, true)));
        else if (t === 2) {
          if (d || (d = document.createDocumentFragment(), n[l] = d), u && u.parentNode === d) return;
          let h = u;
          for (; h !== null; ) {
            let f = h.nextSibling;
            if (d.appendChild(h), h === c) break;
            h = f;
          }
        }
      }
      function vE(e, t, n, r, o, i) {
        let s = n[Ye], u = s[Ke].projection[r.projection];
        if (Array.isArray(u)) for (let c = 0; c < u.length; c++) {
          let l = u[c];
          co(t, e, n[on], o, l, r, i, n);
        }
        else {
          let c = u, l = s[De];
          Xg(r) && (c.flags |= 128), Vd(e, t, c, l, o, i, true);
        }
      }
      function DE(e, t, n, r, o, i, s) {
        let a = r[vr], u = Ve(r);
        if (a !== u && co(t, e, n, i, a, o, s), (r[N] & 4) === 0) for (let c = he; c < r.length; c++) {
          let l = r[c];
          Ja(l[A], l, e, t, i, a);
        }
      }
      function CE(e, t, n, r, o) {
        if (t) o ? e.addClass(n, r) : e.removeClass(n, r);
        else {
          let i = r.indexOf("-") === -1 ? void 0 : Ht.DashCase;
          o == null ? e.removeStyle(n, r, i) : (typeof o == "string" && o.endsWith("!important") && (o = o.slice(0, -10), i |= Ht.Important), e.setStyle(n, r, o, i));
        }
      }
      function jd(e, t, n, r, o, i, s, a, u, c, l) {
        let d = Ee + r, h = d + o, f = EE(d, h), C = typeof c == "function" ? c() : c;
        return f[A] = { type: e, blueprint: f, template: n, queries: null, viewQuery: a, declTNode: t, data: f.slice().fill(null, d), bindingStartIndex: d, expandoStartIndex: h, hostBindingOpCodes: null, firstCreatePass: true, firstUpdatePass: true, staticViewQueries: false, staticContentQueries: false, preOrderHooks: null, preOrderCheckHooks: null, contentHooks: null, contentCheckHooks: null, viewHooks: null, viewCheckHooks: null, destroyHooks: null, cleanup: null, contentQueries: null, components: null, directiveRegistry: typeof i == "function" ? i() : i, pipeRegistry: typeof s == "function" ? s() : s, firstChild: null, schemas: u, consts: C, incompleteFirstPass: false, ssrId: l };
      }
      function EE(e, t) {
        let n = [];
        for (let r = 0; r < t; r++) n.push(r < e ? null : nt);
        return n;
      }
      function _E(e) {
        let t = e.tView;
        return t === null || t.incompleteFirstPass ? e.tView = jd(1, null, e.template, e.decls, e.vars, e.directiveDefs, e.pipeDefs, e.viewQuery, e.schemas, e.consts, e.id) : t;
      }
      function Bd(e, t, n, r, o, i, s, a, u, c, l) {
        let d = t.blueprint.slice();
        return d[St] = o, d[N] = r | 4 | 128 | 8 | 64 | 1024, (c !== null || e && e[N] & 2048) && (d[N] |= 2048), vl(d), d[De] = d[Pn] = e, d[pe] = n, d[wt] = s || e && e[wt], d[fe] = a || e && e[fe], d[on] = u || e && e[on] || null, d[Ke] = i, d[ci] = bC(), d[no] = l, d[fl] = c, d[Ye] = t.type == 2 ? e[Ye] : d, d;
      }
      function IE(e, t, n) {
        let r = at(t, e), o = _E(n), i = e[wt].rendererFactory, s = Ud(e, Bd(e, o, null, Mm(n), r, t, null, i.createRenderer(r, n), null, null, null));
        return e[t.index] = s;
      }
      function Mm(e) {
        let t = 16;
        return e.onPush && (t = 64), t;
      }
      function Tm(e, t, n, r) {
        if (n === 0) return -1;
        let o = t.length;
        for (let i = 0; i < n; i++) t.push(r), e.blueprint.push(r), e.data.push(null);
        return o;
      }
      function Ud(e, t) {
        return e[oo] ? e[dl][ft] = t : e[oo] = t, e[dl] = t, t;
      }
      function y(e = 1) {
        Am(_e(), k(), Mt() + e, false);
      }
      function Am(e, t, n, r) {
        if (!r) if ((t[N] & 3) === 3) {
          let i = e.preOrderCheckHooks;
          i !== null && wa(t, i, n);
        } else {
          let i = e.preOrderHooks;
          i !== null && Ma(t, i, 0, n);
        }
        Vn(n);
      }
      var ki = (function(e) {
        return e[e.None = 0] = "None", e[e.SignalBased = 1] = "SignalBased", e[e.HasDecoratorInputTransform = 2] = "HasDecoratorInputTransform", e;
      })(ki || {});
      function Sr(e, t, n, r) {
        let o = M(null);
        try {
          let [i, s, a] = e.inputs[n], u = null;
          (s & ki.SignalBased) !== 0 && (u = t[i][Ae]), u !== null && u.transformFn !== void 0 ? r = u.transformFn(r) : a !== null && (r = a.call(t, r)), e.setInput !== null ? e.setInput(t, u, r, n, i) : Vg(t, u, i, r);
        } finally {
          M(o);
        }
      }
      function Nm(e, t, n, r, o) {
        let i = Mt(), s = r & 2;
        try {
          Vn(-1), s && t.length > Ee && Am(e, t, Ee, false);
          let a = s ? Z.TemplateUpdateStart : Z.TemplateCreateStart;
          te(a, o, n), n(r, o);
        } finally {
          Vn(i);
          let a = s ? Z.TemplateUpdateEnd : Z.TemplateCreateEnd;
          te(a, o, n);
        }
      }
      function Rm(e, t, n) {
        NE(e, t, n), (n.flags & 64) === 64 && RE(e, t, n);
      }
      function Hd(e, t, n = at) {
        let r = t.localNames;
        if (r !== null) {
          let o = t.index + 1;
          for (let i = 0; i < r.length; i += 2) {
            let s = r[i + 1], a = s === -1 ? n(t, e) : e[s];
            e[o++] = a;
          }
        }
      }
      function bE(e, t, n, r) {
        let i = r.get(am, sm) || n === At.ShadowDom || n === At.ExperimentalIsolatedShadowDom, s = e.selectRootElement(t, i);
        return SE(s), s;
      }
      function SE(e) {
        wE(e);
      }
      var wE = () => null;
      function ME(e) {
        return e === "class" ? "className" : e === "for" ? "htmlFor" : e === "formaction" ? "formAction" : e === "innerHtml" ? "innerHTML" : e === "readonly" ? "readOnly" : e === "tabindex" ? "tabIndex" : e;
      }
      function xm(e, t, n, r, o, i) {
        let s = t[A];
        if ($d(e, s, t, n, r)) {
          an(e) && AE(t, e.index);
          return;
        }
        e.type & 3 && (n = ME(n)), TE(e, t, n, r, o, i);
      }
      function TE(e, t, n, r, o, i) {
        if (e.type & 3) {
          let s = at(e, t);
          r = i != null ? i(r, e.value || "", n) : r, r = Om(n, s, r), o.setProperty(s, n, r);
        } else e.type & 12;
      }
      function Om(e, t, n, r = false) {
        return e === "src" && (t.tagName === "IMG" || t.tagName === "VIDEO") ? n == null ? r ? n : "" : ho(n) : n;
      }
      function AE(e, t) {
        let n = ht(t, e);
        n[N] & 16 || (n[N] |= 64);
      }
      function NE(e, t, n) {
        let r = n.directiveStart, o = n.directiveEnd;
        an(n) && IE(t, n, e.data[r + n.componentOffset]), e.firstCreatePass || ka(n, t);
        let i = n.initialInputs;
        for (let s = r; s < o; s++) {
          let a = e.data[s], u = bi(t, e, s, n);
          if (po(u, t), i !== null && FE(t, s - r, u, a, n, i), un(a)) {
            let c = ht(n.index, t);
            c[pe] = bi(t, e, s, n);
          }
        }
      }
      function RE(e, t, n) {
        let r = n.directiveStart, o = n.directiveEnd, i = n.index, s = Ph();
        try {
          Vn(i);
          for (let a = r; a < o; a++) {
            let u = e.data[a], c = t[a];
            fa(a), (u.hostBindings !== null || u.hostVars !== 0 || u.hostAttrs !== null) && xE(u, c);
          }
        } finally {
          Vn(-1), fa(s);
        }
      }
      function xE(e, t) {
        e.hostBindings !== null && e.hostBindings(1, t);
      }
      function OE(e, t) {
        let n = e.directiveRegistry, r = null;
        if (n) for (let o = 0; o < n.length; o++) {
          let i = n[o];
          KC(t, i.selectors, false) && (r ??= [], un(i) ? r.unshift(i) : r.push(i));
        }
        return r;
      }
      function kE(e, t, n, r, o, i) {
        let s = at(e, t);
        r = Om(n, s, r, true), FC(t[fe], s, i, e.value, n, r, o);
      }
      function FE(e, t, n, r, o, i) {
        let s = i[t];
        if (s !== null) for (let a = 0; a < s.length; a += 2) {
          let u = s[a], c = s[a + 1];
          Sr(r, n, u, c);
        }
      }
      function km(e, t, n, r, o) {
        let i = Ee + n, s = t[A], a = o(s, t, e, r, n);
        t[i] = a, so(e, true);
        let u = e.type === 2;
        return u ? (mm(t[fe], a, e), (Mh() === 0 || ia(e)) && po(a, t), Th()) : po(a, t), ya() && (!u || !Ad(e)) && Ld(s, t, a, e), e;
      }
      function Fm(e) {
        let t = e;
        return wl() ? xh() : (t = t.parent, so(t, false)), t;
      }
      function PE(e, t) {
        let n = e[on];
        if (!n) return;
        let r;
        try {
          r = n.get(yt, null);
        } catch {
          r = null;
        }
        r?.(t);
      }
      function $d(e, t, n, r, o) {
        let i = e.inputs?.[r], s = e.hostDirectiveInputs?.[r], a = false;
        if (s) for (let u = 0; u < s.length; u += 2) {
          let c = s[u], l = s[u + 1], d = t.data[c];
          Sr(d, n[c], l, o), a = true;
        }
        if (i) for (let u of i) {
          let c = n[u], l = t.data[u];
          Sr(l, c, r, o), a = true;
        }
        return a;
      }
      function LE(e, t, n, r, o, i) {
        let s = null, a = null, u = null, c = false, l = e.directiveToIndex.get(r.type);
        if (typeof l == "number" ? s = l : [s, a, u] = l, a !== null && u !== null && e.hostDirectiveInputs && Object.hasOwn(e.hostDirectiveInputs, o)) {
          let d = e.hostDirectiveInputs[o];
          for (let h = 0; h < d.length; h += 2) {
            let f = d[h];
            if (f >= a && f <= u) {
              let C = t.data[f], b = d[h + 1];
              Sr(C, n[f], b, i), c = true;
            } else if (f > u) break;
          }
        }
        return s !== null && Object.hasOwn(r.inputs, o) && (Sr(r, n[s], o, i), c = true), c;
      }
      function VE(e, t) {
        let n = ht(t, e), r = n[A];
        jE(r, n);
        let o = n[St];
        o !== null && n[no] === null && (n[no] = um(o, n[on])), te(Z.ComponentStart);
        try {
          Gd(r, n, n[pe]);
        } finally {
          te(Z.ComponentEnd, n[pe]);
        }
      }
      function jE(e, t) {
        for (let n = t.length; n < e.blueprint.length; n++) t.push(e.blueprint[n]);
      }
      function Gd(e, t, n) {
        ha(t);
        try {
          let r = e.viewQuery;
          r !== null && rd(1, r, n);
          let o = e.template;
          o !== null && Nm(e, t, o, 1, n), e.firstCreatePass && (e.firstCreatePass = false), t[jt]?.finishViewCreation(e), e.staticContentQueries && cm(e, t), e.staticViewQueries && rd(2, e.viewQuery, n);
          let i = e.components;
          i !== null && BE(t, i);
        } catch (r) {
          throw e.firstCreatePass && (e.incompleteFirstPass = true, e.firstCreatePass = false), r;
        } finally {
          t[N] &= -5, ga();
        }
      }
      function BE(e, t) {
        for (let n = 0; n < t.length; n++) VE(e, t[n]);
      }
      function eu(e, t, n, r) {
        let o = M(null);
        try {
          let i = t.tView, s = Bd(e, i, n, 16, null, t, null, null, r?.injector ?? null, r?.embeddedViewInjector ?? null, r?.dehydratedView ?? null), a = e[t.index];
          s[Ln] = a;
          let u = e[jt];
          return u !== null && (s[jt] = u.createEmbeddedView(i)), Gd(i, s, n), s;
        } finally {
          M(o);
        }
      }
      function Si(e, t) {
        return !t || t.firstChild === null || Xg(e);
      }
      function wi(e, t, n, r, o = false) {
        if (e.type === 3) {
          let i = e.firstChild, s = i.next, a = Ve(t[i.index]), u = Ve(t[s.index]), c = a;
          for (; c !== null && (r.push(c), c !== u); ) c = c.nextSibling;
          return r;
        }
        for (; n !== null; ) {
          if (n.type === 128) {
            n = o ? n.projectionNext : n.next;
            continue;
          }
          let i = t[n.index];
          if (i !== null) if (pt(i)) {
            let a = i[vr];
            a !== i[St] && r.push(Ve(i)), i[N] & 4 || Pm(i, r), r.push(a);
          } else r.push(Ve(i));
          let s = n.type;
          if (s & 8) wi(e, t, n.child, r);
          else if (s & 32) {
            let a = Od(n, t), u;
            for (; u = a(); ) r.push(u);
          } else if (s & 16) {
            let a = wm(t, n);
            if (Array.isArray(a)) r.push(...a);
            else {
              let u = nn(t[Ye]);
              wi(u[A], u, a, r, true);
            }
          }
          n = o ? n.projectionNext : n.next;
        }
        return r;
      }
      function Pm(e, t) {
        for (let n = he; n < e.length; n++) {
          let r = e[n], o = r[A].firstChild;
          o !== null && wi(r[A], r, o, t);
        }
      }
      function Lm(e) {
        if (e[yr] !== null) {
          for (let t of e[yr]) t.impl.addSequence(t);
          e[yr].length = 0;
        }
      }
      var Vm = [];
      function UE(e) {
        return e[st] ?? HE(e);
      }
      function HE(e) {
        let t = Vm.pop() ?? Object.create(GE);
        return t.lView = e, t;
      }
      function $E(e) {
        e.lView[st] !== e && (e.lView = null, Vm.push(e));
      }
      var GE = T(D({}, In), { consumerIsAlwaysLive: true, kind: "template", consumerMarkedDirty: (e) => {
        Er(e.lView);
      }, consumerOnSignalRead() {
        this.lView[st] = this;
      } });
      function zE(e) {
        let t = e[st] ?? Object.create(WE);
        return t.lView = e, t;
      }
      var WE = T(D({}, In), { consumerIsAlwaysLive: true, kind: "template", consumerMarkedDirty: (e) => {
        let t = nn(e.lView);
        for (; t && !jm(t[A]); ) t = nn(t);
        t && Dl(t);
      }, consumerOnSignalRead() {
        this.lView[st] = this;
      } });
      function jm(e) {
        return e.type !== 2;
      }
      function Bm(e) {
        if (e[tn] === null) return;
        let t = true;
        for (; t; ) {
          let n = false;
          for (let r of e[tn]) if (r.dirty && (n = true, r.zone === null || Zone.current === r.zone ? r.run() : r.zone.run(() => r.run()), e[tn] === null)) return;
          t = n && !!(e[N] & 4096);
        }
      }
      var qE = 100;
      function Um(e, t = 0) {
        let r = e[wt].rendererFactory, o = false;
        o || r.begin?.();
        try {
          KE(e, t);
        } finally {
          o || r.end?.();
        }
      }
      function KE(e, t) {
        let n = Ml();
        try {
          ei(true), ad(e, t);
          let r = 0;
          for (; fi(e); ) {
            if (r === qE) throw new _(103, false);
            r++, ad(e, 1);
          }
        } finally {
          ei(n);
        }
      }
      function YE(e, t, n, r) {
        if (Cr(t)) return;
        let o = t[N], i = false, s = false;
        ha(t);
        let a = true, u = null, c = null;
        i || (jm(e) ? (c = UE(t), u = wn(c)) : ys() === null ? (a = false, c = zE(t), u = wn(c)) : t[st] && (nr(t[st]), t[st] = null));
        try {
          vl(t), Oh(e.bindingStartIndex), n !== null && Nm(e, t, n, 2, r);
          let l = (o & 3) === 3;
          if (!i) if (l) {
            let f = e.preOrderCheckHooks;
            f !== null && wa(t, f, null);
          } else {
            let f = e.preOrderHooks;
            f !== null && Ma(t, f, 0, null), jl(t, 0);
          }
          if (s || ZE(t), Bm(t), $m(t, 0), e.contentQueries !== null && cm(e, t), !i) if (l) {
            let f = e.contentCheckHooks;
            f !== null && wa(t, f);
          } else {
            let f = e.contentHooks;
            f !== null && Ma(t, f, 1), jl(t, 1);
          }
          XE(e, t);
          let d = e.components;
          d !== null && zm(t, d, 0);
          let h = e.viewQuery;
          if (h !== null && rd(2, h, r), !i) if (l) {
            let f = e.viewCheckHooks;
            f !== null && wa(t, f);
          } else {
            let f = e.viewHooks;
            f !== null && Ma(t, f, 2), jl(t, 2);
          }
          if (e.firstUpdatePass === true && (e.firstUpdatePass = false), t[oa]) {
            for (let f of t[oa]) f();
            t[oa] = null;
          }
          i || (Lm(t), t[N] &= -73);
        } catch (l) {
          Hm(t, l, i);
        } finally {
          c !== null && (tr(c, u), a && $E(c)), ga();
        }
      }
      function Hm(e, t, n) {
        let r = false, o = t, i = e, s = M(null);
        try {
          for (; i !== null; ) {
            if (pt(i)) {
              i = i[De];
              continue;
            }
            let a = i[li];
            if (a) try {
              let u = e[Ye][pe], c = u?.constructor, l = { declarationInstance: u, declarationType: c, caughtBy: a }, d = M(null);
              try {
                a(Kh(o), l);
              } finally {
                M(d);
              }
              r = true;
              break;
            } catch (u) {
              o = u;
            }
            i = i[De];
          }
        } finally {
          M(s);
        }
        if (!r) throw n || Er(e), o;
      }
      function $m(e, t) {
        for (let n = em(e); n !== null; n = tm(n)) for (let r = he; r < n.length; r++) {
          let o = n[r];
          Gm(o, t);
        }
      }
      function ZE(e) {
        for (let t = em(e); t !== null; t = tm(t)) {
          if (!(t[N] & 2)) continue;
          let n = t[Dr];
          for (let r = 0; r < n.length; r++) {
            let o = n[r];
            Dl(o);
          }
        }
      }
      function QE(e, t, n) {
        te(Z.ComponentStart);
        let r = ht(t, e);
        try {
          Gm(r, n);
        } finally {
          te(Z.ComponentEnd, r[pe]);
        }
      }
      function Gm(e, t) {
        ua(e) && ad(e, t);
      }
      function ad(e, t) {
        let r = e[A], o = e[N], i = e[st], s = !!(t === 0 && o & 16);
        if (s ||= !!(o & 64 && t === 0), s ||= !!(o & 1024), s ||= !!(i?.dirty && Ho(i)), s ||= false, i && (i.dirty = false), e[N] &= -5121, s) YE(r, e, r.template, e[pe]);
        else if (o & 4096) {
          let a = M(null);
          try {
            try {
              Bm(e);
            } catch (c) {
              Hm(e, c, false);
            }
            $m(e, 1);
            let u = r.components;
            u !== null && zm(e, u, 1), Lm(e);
          } finally {
            M(a);
          }
        }
      }
      function zm(e, t, n) {
        for (let r = 0; r < t.length; r++) QE(e, t[r], n);
      }
      function XE(e, t) {
        let n = e.hostBindingOpCodes;
        if (n !== null) try {
          for (let r = 0; r < n.length; r++) {
            let o = n[r];
            if (o < 0) Vn(~o);
            else {
              let i = o, s = n[++r], a = n[++r];
              Fh(s, i);
              let u = t[i];
              te(Z.HostBindingsUpdateStart, u);
              try {
                a(2, u);
              } finally {
                te(Z.HostBindingsUpdateEnd, u);
              }
            }
          }
        } finally {
          Vn(-1);
        }
      }
      function zd(e, t) {
        let n = Ml() ? 64 : 1088;
        for (e[wt].changeDetectionScheduler?.notify(t); e; ) {
          e[N] |= n;
          let r = nn(e);
          if (io(e) && !r) return e;
          e = r;
        }
        return null;
      }
      function Wm(e, t, n, r) {
        return [e, true, 0, t, null, r, null, n, null, null];
      }
      function qm(e, t) {
        let n = he + t;
        if (n < e.length) return e[n];
      }
      function tu(e, t, n, r = true) {
        let o = t[A];
        if (JE(o, t, e, n), r) {
          let s = sd(n, e), a = t[fe], u = a.parentNode(e[vr]);
          u !== null && uE(o, e[Ke], a, t, u, s);
        }
        let i = t[no];
        i !== null && i.firstChild !== null && (i.firstChild = null);
      }
      function Km(e, t) {
        let n = Mi(e, t);
        return n !== void 0 && Xa(n[A], n), n;
      }
      function Mi(e, t) {
        if (e.length <= he) return;
        let n = he + t, r = e[n];
        if (r) {
          let o = r[Ln];
          o !== null && o !== e && Pd(o, r), t > 0 && (e[n - 1][ft] = r[ft]);
          let i = si(e, he + t);
          aE(r[A], r);
          let s = i[jt];
          s !== null && s.detachView(i[A]), r[De] = null, r[ft] = null, r[N] &= -129;
        }
        return r;
      }
      function JE(e, t, n, r) {
        let o = he + r, i = n.length;
        r > 0 && (n[o - 1][ft] = t), r < i - he ? (t[ft] = n[o], il(n, he + r, t)) : (n.push(t), t[ft] = null), t[De] = n;
        let s = t[Ln];
        s !== null && n !== s && Ym(s, t);
        let a = t[jt];
        a !== null && a.insertView(e), ca(t), t[N] |= 128;
      }
      function Ym(e, t) {
        let n = e[Dr], r = t[De];
        if (sn(r)) e[N] |= 2;
        else {
          let o = r[De][Ye];
          t[Ye] !== o && (e[N] |= 2);
        }
        n === null ? e[Dr] = [t] : n.push(t);
      }
      var Bn = class {
        _lView;
        _cdRefInjectingView;
        _appRef = null;
        _attachedToViewContainer = false;
        exhaustive;
        get rootNodes() {
          let t = this._lView, n = t[A];
          return wi(n, t, n.firstChild, []);
        }
        constructor(t, n) {
          this._lView = t, this._cdRefInjectingView = n;
        }
        get context() {
          return this._lView[pe];
        }
        set context(t) {
          this._lView[pe] = t;
        }
        get destroyed() {
          return Cr(this._lView);
        }
        destroy() {
          if (this._appRef) this._appRef.detachView(this);
          else if (this._attachedToViewContainer) {
            let t = this._lView[De];
            if (pt(t)) {
              let n = t[di], r = n ? n.indexOf(this) : -1;
              r > -1 && (Mi(t, r), si(n, r));
            }
            this._attachedToViewContainer = false;
          }
          Xa(this._lView[A], this._lView);
        }
        onDestroy(t) {
          la(this._lView, t);
        }
        markForCheck() {
          zd(this._cdRefInjectingView || this._lView, 4);
        }
        detach() {
          this._lView[N] &= -129;
        }
        reattach() {
          ca(this._lView), this._lView[N] |= 128;
        }
        detectChanges() {
          this._lView[N] |= 1024, Um(this._lView);
        }
        checkNoChanges() {
        }
        attachToViewContainerRef() {
          if (this._appRef) throw new _(902, false);
          this._attachedToViewContainer = true;
        }
        detachFromAppRef() {
          this._appRef = null;
          let t = io(this._lView), n = this._lView[Ln];
          n !== null && !t && Pd(n, this._lView), Sm(this._lView[A], this._lView);
        }
        attachToAppRef(t) {
          if (this._attachedToViewContainer) throw new _(902, false);
          this._appRef = t;
          let n = io(this._lView), r = this._lView[Ln];
          r !== null && !n && Ym(r, this._lView), ca(this._lView);
        }
      };
      var go = /* @__PURE__ */ (() => {
        class e {
          _declarationLView;
          _declarationTContainer;
          elementRef;
          static __NG_ELEMENT_ID__ = e_;
          constructor(n, r, o) {
            this._declarationLView = n, this._declarationTContainer = r, this.elementRef = o;
          }
          get ssrId() {
            return this._declarationTContainer.tView?.ssrId || null;
          }
          createEmbeddedView(n, r) {
            return this.createEmbeddedViewImpl(n, r);
          }
          createEmbeddedViewImpl(n, r, o) {
            let i = eu(this._declarationLView, this._declarationTContainer, n, { embeddedViewInjector: r, dehydratedView: o });
            return new Bn(i);
          }
        }
        return e;
      })();
      function e_() {
        return Wd(Ne(), k());
      }
      function Wd(e, t) {
        return e.type & 4 ? new go(t, e, yo(e, t)) : null;
      }
      function nu(e, t, n, r, o) {
        let i = e.data[t];
        if (i === null) i = t_(e, t, n, r, o), kh() && (i.flags |= 32);
        else if (i.type & 64) {
          i.type = n, i.value = r, i.attrs = o;
          let s = Rh();
          i.injectorIndex = s === null ? -1 : s.injectorIndex;
        }
        return so(i, true), i;
      }
      function t_(e, t, n, r, o) {
        let i = Sl(), s = wl(), a = s ? i : i && i.parent, u = e.data[t] = r_(e, a, n, t, r, o);
        return n_(e, u, i, s), u;
      }
      function n_(e, t, n, r) {
        e.firstChild === null && (e.firstChild = t), n !== null && (r ? n.child == null && t.parent !== null && (n.child = t) : n.next === null && (n.next = t, t.prev = n));
      }
      function r_(e, t, n, r, o, i) {
        let s = t ? t.injectorIndex : -1, a = 0;
        return Nh() && (a |= 128), { type: n, index: r, insertBeforeIndex: null, injectorIndex: s, directiveStart: -1, directiveEnd: -1, directiveStylingLast: -1, componentOffset: -1, controlDirectiveIndex: -1, customControlIndex: -1, propertyBindings: null, flags: a, providerIndexes: 0, value: o, namespace: Ol(), attrs: i, mergedAttrs: null, localNames: null, initialInputs: null, inputs: null, hostDirectiveInputs: null, outputs: null, hostDirectiveOutputs: null, directiveToIndex: null, tView: null, next: null, prev: null, projectionNext: null, child: null, parent: t, projection: null, styles: null, stylesWithoutHost: null, residualStyles: void 0, classes: null, classesWithoutHost: null, residualClasses: void 0, classBindings: 0, styleBindings: 0 };
      }
      function o_(e) {
        let t = e[pl] ?? [], r = e[De][fe], o = [];
        for (let i of t) i.data[im] !== void 0 ? o.push(i) : i_(i, r);
        e[pl] = o;
      }
      function i_(e, t) {
        let n = 0, r = e.firstChild;
        if (r) {
          let o = e.data[om];
          for (; n < o; ) {
            let i = EC(r);
            gm(t, r, false), r = i, n++;
          }
        }
      }
      var s_ = () => null;
      var a_ = () => null;
      function ud(e, t) {
        return s_(e, t);
      }
      function Zm(e, t, n) {
        return a_(e, t, n);
      }
      var Qm = class {
      };
      var wr = class {
      };
      var ut = class {
        destroyNode = null;
        static __NG_ELEMENT_ID__ = () => u_();
      };
      function u_() {
        let e = k(), t = Ne(), n = ht(t.index, e);
        return (sn(n) ? n : e)[fe];
      }
      var Xm = (() => {
        class e {
          static \u0275prov = W({ token: e, providedIn: "root", factory: () => null });
        }
        return e;
      })();
      function Jm(e) {
        return e.debugInfo?.className || e.type.name || null;
      }
      var Aa = {};
      var Va = class {
        injector;
        parentInjector;
        constructor(t, n) {
          this.injector = t, this.parentInjector = n;
        }
        get(t, n, r) {
          let o = this.injector.get(t, Aa, r);
          return o !== Aa || n === Aa ? o : this.parentInjector.get(t, n, r);
        }
      };
      function ey(e, t, n) {
        return e[t] = n;
      }
      function $t(e, t, n) {
        if (n === nt) return false;
        let r = e[t];
        return Object.is(r, n) ? false : (e[t] = n, true);
      }
      function ja(e, t, n, r) {
        let o = $t(e, t, n);
        return $t(e, t + 1, r) || o;
      }
      function c_(e, t, n, r, o, i) {
        let s = ja(e, t, n, r);
        return ja(e, t + 2, o, i) || s;
      }
      function _i(e, t, n) {
        return function r(o) {
          let i = r.__ngNativeEl__;
          i !== void 0 && wC(o, i);
          let s = an(e) ? ht(e.index, t) : t;
          zd(s, 5);
          let a = t[pe], u = hg(t, a, n, o), c = r.__ngNextListenerFn__;
          for (; c; ) u = hg(t, a, c, o) && u, c = c.__ngNextListenerFn__;
          return u;
        };
      }
      function hg(e, t, n, r) {
        let o = M(null);
        try {
          return te(Z.OutputStart, t, n), n(r) !== false;
        } catch (i) {
          return PE(e, i), false;
        } finally {
          te(Z.OutputEnd, t, n), M(o);
        }
      }
      function l_(e, t, n, r, o, i, s, a) {
        let u = ia(e), c = false, l = null;
        if (!r && u && (l = f_(t, n, i, e.index)), l !== null) {
          let d = l.__ngLastListenerFn__ || l;
          d.__ngNextListenerFn__ = s, l.__ngLastListenerFn__ = s, c = true;
        } else {
          let d = at(e, n), h = r ? r(d) : d;
          TC(n, h, i, a), r || (a.__ngNativeEl__ = d);
          let f = o.listen(h, i, a);
          if (!d_(i)) {
            let C = r ? (b) => r(Ve(b[e.index])) : e.index;
            ty(C, t, n, i, a, f, false);
          }
        }
        return c;
      }
      function d_(e) {
        return e.startsWith("animation") || e.startsWith("transition");
      }
      function f_(e, t, n, r) {
        let o = e.cleanup;
        if (o != null) for (let i = 0; i < o.length - 1; i += 2) {
          let s = o[i];
          if (s === n && o[i + 1] === r) {
            let a = t[ro], u = o[i + 2];
            return a && a.length > u ? a[u] : null;
          }
          typeof s == "string" && (i += 2);
        }
        return null;
      }
      function ty(e, t, n, r, o, i, s) {
        let a = t.firstCreatePass ? El(t) : null, u = Cl(n), c = u.length;
        u.push(o, i), a && a.push(r, e, c, (c + 1) * (s ? -1 : 1));
      }
      function gg(e, t, n, r, o) {
        let i = null, s = null, a = null, u = false, c = e.directiveToIndex.get(n.type);
        if (typeof c == "number" ? i = c : [i, s, a] = c, s !== null && a !== null && e.hostDirectiveOutputs && Object.hasOwn(e.hostDirectiveOutputs, r)) {
          let l = e.hostDirectiveOutputs[r];
          for (let d = 0; d < l.length; d += 2) {
            let h = l[d];
            if (h >= s && h <= a) u = true, Ba(e, t, h, l[d + 1], r, o);
            else if (h > a) break;
          }
        }
        return Object.hasOwn(n.outputs, r) && (u = true, Ba(e, t, i, r, r, o)), u;
      }
      function Ba(e, t, n, r, o, i) {
        let s = t[n], a = t[A], c = a.data[n].outputs[r], d = s[c].subscribe(i);
        ty(e.index, a, t, o, i, d, true);
      }
      function ie() {
        p_();
      }
      function p_() {
        let e = k(), t = _e(), n = Ne();
        if (t.firstCreatePass && g_(t, n), n.controlDirectiveIndex === -1) return;
        fn("NgSignalForms");
        let r = e[n.controlDirectiveIndex];
        t.data[n.controlDirectiveIndex].controlDef.create(r, new Ua(e, t, n));
      }
      function se() {
        h_();
      }
      function h_() {
        let e = k(), t = _e(), n = ao();
        if (n.controlDirectiveIndex === -1) return;
        let r = t.data[n.controlDirectiveIndex].controlDef, o = e[n.controlDirectiveIndex];
        r.update(o, new Ua(e, t, n));
      }
      var Ua = class {
        lView;
        tView;
        tNode;
        hasPassThrough;
        constructor(t, n, r) {
          this.lView = t, this.tView = n, this.tNode = r, this.hasPassThrough = !!(r.flags & 4096);
        }
        get customControl() {
          return this.tNode.customControlIndex !== -1 ? this.lView[this.tNode.customControlIndex] : void 0;
        }
        get nativeElement() {
          return at(this.tNode, this.lView);
        }
        get descriptor() {
          return `<${this.tNode.value}>`;
        }
        listenToCustomControlOutput(t, n) {
          let r = this.tView.data[this.tNode.customControlIndex];
          gg(this.tNode, this.lView, r, t, _i(this.tNode, this.lView, n));
        }
        listenToCustomControlModel(t) {
          let n = this.tNode.flags & 1024 ? "valueChange" : "checkedChange", r = this.tView.data[this.tNode.customControlIndex];
          gg(this.tNode, this.lView, r, n, _i(this.tNode, this.lView, t));
        }
        setInputOnDirectives(t, n, r) {
          let o = this.tNode.inputs?.[t], i = this.tNode.hostDirectiveInputs?.[t];
          if (!o && !i) return false;
          let s = false;
          if (o) for (let a of o) {
            if (a === this.tNode.controlDirectiveIndex) continue;
            let u = this.lView[a], c = this.tView.data[a];
            (!r || r(yg(u, c, t), u)) && (Sr(c, u, t, n), s = true);
          }
          if (i) for (let a = 0; a < i.length; a += 2) {
            let u = i[a];
            if (u === this.tNode.controlDirectiveIndex) continue;
            let c = this.lView[u], l = i[a + 1], d = this.tView.data[u];
            (!r || r(yg(c, d, t), c)) && (Sr(d, c, l, n), s = true);
          }
          return s;
        }
        setCustomControlModelInput(t) {
          let n = this.tView.data[this.tNode.customControlIndex], r = this.tNode.flags & 1024 ? "value" : "checked";
          LE(this.tNode, this.tView, this.lView, n, r, t);
        }
        customControlHasInput(t) {
          if (this.tNode.customControlIndex === -1) return false;
          let n = this.tView.data[this.tNode.customControlIndex];
          return (n.signalFormsInputPresence ??= this._buildCustomControlInputCache(n))[t] === true;
        }
        _buildCustomControlInputCache(t) {
          let n = {};
          for (let r in t.inputs) n[r] = true;
          if (t.hostDirectives !== null) {
            let r = [...t.hostDirectives];
            for (; r.length > 0; ) {
              let o = r.shift();
              if (typeof o != "function") {
                for (let s in o.inputs) n[o.inputs[s]] = true;
                let i = mg(o.directive);
                i !== null && r.push(...i);
                continue;
              }
              for (let i of o()) {
                if (typeof i == "function") continue;
                if (i.inputs) for (let a = 0; a < i.inputs.length; a += 2) {
                  let u = i.inputs[a + 1] || i.inputs[a];
                  n[u] = true;
                }
                let s = mg(i.directive);
                s !== null && r.push(...s);
              }
            }
          }
          return n;
        }
      };
      function mg(e) {
        return typeof e == "function" && "\u0275dir" in e ? e.\u0275dir.hostDirectives ?? null : null;
      }
      function yg(e, t, n) {
        if (!t.inputs || !Object.hasOwn(t.inputs, n)) return;
        let [r, o] = t.inputs[n];
        if ((o & ki.SignalBased) !== 0) {
          let s = e[r][Ae];
          return s.value === Za ? void 0 : s.value;
        }
        return e[r];
      }
      function g_(e, t, n) {
        for (let o = t.directiveStart; o < t.directiveEnd; o++) if (e.data[o].controlDef) {
          t.controlDirectiveIndex = o;
          break;
        }
        if (t.controlDirectiveIndex === -1) return;
        let r = e.data[t.controlDirectiveIndex].controlDef;
        if (r.passThroughInput && (t.inputs?.[r.passThroughInput]?.length ?? 0) > 1) {
          t.flags |= 4096;
          return;
        }
        m_(e, t);
      }
      function m_(e, t) {
        for (let n = t.directiveStart; n < t.directiveEnd; n++) {
          let r = e.data[n];
          if (!(t.directiveToIndex && !t.directiveToIndex.has(r.type))) {
            if (vg(r, "value")) {
              t.flags |= 1024, t.customControlIndex = n;
              return;
            }
            if (vg(r, "checked")) {
              t.flags |= 2048, t.customControlIndex = n;
              return;
            }
          }
        }
        if (t.hostDirectiveInputs !== null && t.hostDirectiveOutputs !== null && t.directiveToIndex !== null) {
          let n = (r, o) => {
            let i = t.hostDirectiveInputs[r], s = t.hostDirectiveOutputs[r + "Change"];
            if (!i || !s) return false;
            for (let a = 0; a < i.length; a += 2) {
              let u = i[a];
              for (let c = 0; c < s.length; c += 2) {
                let l = s[c];
                if (u === l) for (let d of t.directiveToIndex.values()) {
                  if (!Array.isArray(d)) continue;
                  let [h, f, C] = d;
                  if (u >= f && u <= C) return t.flags |= o, t.customControlIndex = h, true;
                }
              }
            }
            return false;
          };
          if (n("value", 1024) || n("checked", 2048)) return;
        }
      }
      function vg(e, t) {
        return y_(e, t) && v_(e, t + "Change");
      }
      function y_(e, t) {
        return t in e.inputs;
      }
      function v_(e, t) {
        return t in e.outputs;
      }
      var cd = /* @__PURE__ */ Symbol("BINDING");
      var Ar = new w("");
      function Ha(e, t, n) {
        let r = n ? e.styles : null, o = n ? e.classes : null, i = 0;
        if (t !== null) for (let s = 0; s < t.length; s++) {
          let a = t[s];
          if (typeof a == "number") i = a;
          else if (i == 1) o = Qc(o, a);
          else if (i == 2) {
            let u = a, c = t[++s];
            r = Qc(r, u + ": " + c + ";");
          }
        }
        n ? e.styles = r : e.stylesWithoutHost = r, n ? e.classes = o : e.classesWithoutHost = o;
      }
      function P(e, t = 0) {
        let n = k();
        if (n === null) return O(e, t);
        let r = Ne();
        return Yg(r, n, Fe(e), t);
      }
      function D_(e, t, n, r, o) {
        let i = r === null ? null : { "": -1 }, s = o(e, n);
        if (s !== null) {
          let a = s, u = null, c = null;
          for (let l of s) if (l.resolveHostDirectives !== null) {
            [a, u, c] = l.resolveHostDirectives(s);
            break;
          }
          __(e, t, n, a, i, u, c);
        }
        i !== null && r !== null && C_(n, r, i);
      }
      function C_(e, t, n) {
        let r = e.localNames = [];
        for (let o = 0; o < t.length; o += 2) {
          let i = n[t[o + 1]];
          if (i == null) throw new _(-301, false);
          r.push(t[o], i);
        }
      }
      function E_(e, t, n) {
        t.componentOffset = n, (e.components ??= []).push(t.index);
      }
      function __(e, t, n, r, o, i, s) {
        let a = r.length, u = null;
        for (let h = 0; h < a; h++) {
          let f = r[h];
          u === null && un(f) && (u = f, E_(e, n, h)), Jl(ka(n, t), e, f.type);
        }
        T_(n, e.data.length, a), u?.viewProvidersResolver && u.viewProvidersResolver(u);
        for (let h = 0; h < a; h++) {
          let f = r[h];
          f.providersResolver && f.providersResolver(f);
        }
        let c = false, l = false, d = Tm(e, t, a, null);
        a > 0 && (n.directiveToIndex = /* @__PURE__ */ new Map());
        for (let h = 0; h < a; h++) {
          let f = r[h];
          if (n.mergedAttrs = fo(n.mergedAttrs, f.hostAttrs), b_(e, n, t, d, f), M_(d, f, o), s !== null && s.has(f)) {
            let [b, S] = s.get(f);
            n.directiveToIndex.set(f.type, [d, b + n.directiveStart, S + n.directiveStart]);
          } else (i === null || !i.has(f)) && n.directiveToIndex.set(f.type, d);
          f.contentQueries !== null && (n.flags |= 4), (f.hostBindings !== null || f.hostAttrs !== null || f.hostVars !== 0) && (n.flags |= 64);
          let C = f.type.prototype;
          !c && (C.ngOnChanges || C.ngOnInit || C.ngDoCheck) && ((e.preOrderHooks ??= []).push(n.index), c = true), !l && (C.ngOnChanges || C.ngDoCheck) && ((e.preOrderCheckHooks ??= []).push(n.index), l = true), d++;
        }
        I_(e, n, i);
      }
      function I_(e, t, n) {
        for (let r = t.directiveStart; r < t.directiveEnd; r++) {
          let o = e.data[r];
          if (n === null || !n.has(o)) Dg(0, t, o, r), Dg(1, t, o, r), Eg(t, r, false);
          else {
            let i = n.get(o);
            Cg(0, t, i, r), Cg(1, t, i, r), Eg(t, r, true);
          }
        }
      }
      function Dg(e, t, n, r) {
        let o = e === 0 ? n.inputs : n.outputs;
        for (let i in o) if (Object.hasOwn(o, i)) {
          let s;
          e === 0 ? (s = t.inputs ??= {}, ny(t, i)) : s = t.outputs ??= {}, s[i] ??= [], s[i].push(r);
        }
      }
      function Cg(e, t, n, r) {
        let o = e === 0 ? n.inputs : n.outputs;
        for (let i in o) if (Object.hasOwn(o, i)) {
          let s = o[i], a;
          e === 0 ? (a = t.hostDirectiveInputs ??= {}, ny(t, s)) : a = t.hostDirectiveOutputs ??= {}, a[s] ??= [], a[s].push(r, i);
        }
      }
      function ny(e, t) {
        t === "class" ? e.flags |= 8 : t === "style" && (e.flags |= 16);
      }
      function Eg(e, t, n) {
        let { attrs: r, inputs: o, hostDirectiveInputs: i } = e;
        if (r === null || !n && o === null || n && i === null || xd(e)) {
          e.initialInputs ??= [], e.initialInputs.push(null);
          return;
        }
        let s = null, a = 0;
        for (; a < r.length; ) {
          let u = r[a];
          if (u === 0) {
            a += 4;
            continue;
          } else if (u === 5) {
            a += 2;
            continue;
          } else if (typeof u == "number") break;
          if (!n && Object.hasOwn(o, u)) {
            let c = o[u];
            for (let l of c) if (l === t) {
              s ??= [], s.push(u, r[a + 1]);
              break;
            }
          } else if (n && Object.hasOwn(i, u)) {
            let c = i[u];
            for (let l = 0; l < c.length; l += 2) if (c[l] === t) {
              s ??= [], s.push(c[l + 1], r[a + 1]);
              break;
            }
          }
          a += 2;
        }
        e.initialInputs ??= [], e.initialInputs.push(s);
      }
      function b_(e, t, n, r, o) {
        e.data[r] = o;
        let i = o.factory || (o.factory = Rn(o.type, true)), s = new br(i, un(o), P, null);
        e.blueprint[r] = s, n[r] = s, S_(e, t, r, Tm(e, n, o.hostVars, nt), o);
      }
      function S_(e, t, n, r, o) {
        let i = o.hostBindings;
        if (i) {
          let s = e.hostBindingOpCodes;
          s === null && (s = e.hostBindingOpCodes = []);
          let a = ~t.index;
          w_(s) != a && s.push(a), s.push(n, r, i);
        }
      }
      function w_(e) {
        let t = e.length;
        for (; t > 0; ) {
          let n = e[--t];
          if (typeof n == "number" && n < 0) return n;
        }
        return 0;
      }
      function M_(e, t, n) {
        if (n) {
          if (t.exportAs) for (let r = 0; r < t.exportAs.length; r++) n[t.exportAs[r]] = e;
          un(t) && (n[""] = e);
        }
      }
      function T_(e, t, n) {
        e.flags |= 1, e.directiveStart = t, e.directiveEnd = t + n, e.providerIndexes = t;
      }
      function ry(e, t, n, r, o, i, s, a) {
        let u = t[A], c = u.consts, l = Bt(c, s), d = nu(u, e, n, r, l);
        return i && D_(u, t, d, Bt(c, a), o), d.mergedAttrs = fo(d.mergedAttrs, d.attrs), d.attrs !== null && Ha(d, d.attrs, false), d.mergedAttrs !== null && Ha(d, d.mergedAttrs, true), u.queries !== null && u.queries.elementStart(u, d), d;
      }
      function oy(e, t) {
        rC(e, t), hl(t) && e.queries.elementEnd(t);
      }
      function A_(e, t, n, r, o, i) {
        let s = t.consts, a = Bt(s, o), u = nu(t, e, n, r, a);
        if (u.mergedAttrs = fo(u.mergedAttrs, u.attrs), i != null) {
          let c = Bt(s, i);
          u.localNames = [];
          for (let l = 0; l < c.length; l += 2) u.localNames.push(c[l], -1);
        }
        return u.attrs !== null && Ha(u, u.attrs, false), u.mergedAttrs !== null && Ha(u, u.mergedAttrs, true), t.queries !== null && t.queries.elementStart(t, u), u;
      }
      var Ci = void 0;
      function N_(e) {
        let t = Math.floor(Math.abs(e)), n = e.toString().replace(/^[^.]*\.?/, "").length;
        return t === 1 && n === 0 ? 1 : 5;
      }
      var R_ = ["en", [["a", "p"], ["AM", "PM"]], [["AM", "PM"]], [["S", "M", "T", "W", "T", "F", "S"], ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]], Ci, [["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]], Ci, [["B", "A"], ["BC", "AD"], ["Before Christ", "Anno Domini"]], 0, [6, 0], ["M/d/yy", "MMM d, y", "MMMM d, y", "EEEE, MMMM d, y"], ["h:mm\u202Fa", "h:mm:ss\u202Fa", "h:mm:ss\u202Fa z", "h:mm:ss\u202Fa zzzz"], ["{1}, {0}", Ci, Ci, Ci], [".", ",", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"], ["#,##0.###", "#,##0%", "\xA4#,##0.00", "#E0"], "USD", "$", "US Dollar", {}, "ltr", N_];
      var $l = /* @__PURE__ */ Object.create(null);
      function ru(e) {
        let t = x_(e), n = _g(t);
        if (n) return n;
        let r = t.split("-")[0];
        if (n = _g(r), n) return n;
        if (r === "en") return R_;
        throw new _(701, false);
      }
      function _g(e) {
        if (!(e in $l)) {
          let t = rn.ng && rn.ng.common && rn.ng.common.locales && rn.ng.common.locales[e];
          return t !== void 0 && ($l[e] = t), t;
        }
        return $l[e];
      }
      var vo = { LocaleId: 0, DayPeriodsFormat: 1, DayPeriodsStandalone: 2, DaysFormat: 3, DaysStandalone: 4, MonthsFormat: 5, MonthsStandalone: 6, Eras: 7, FirstDayOfWeek: 8, WeekendRange: 9, DateFormat: 10, TimeFormat: 11, DateTimeFormat: 12, NumberSymbols: 13, NumberFormats: 14, CurrencyCode: 15, CurrencySymbol: 16, CurrencyName: 17, Currencies: 18, Directionality: 19, PluralCase: 20, ExtraData: 21 };
      function x_(e) {
        return e.toLowerCase().replace(/_/g, "-");
      }
      var qd = "en-US";
      function O_() {
        return typeof $localize < "u" && $localize.locale || qd;
      }
      var Fi = new w("", { factory: () => v(Fi, { optional: true, skipSelf: true }) || O_() });
      var iy = typeof ShadowRoot < "u";
      var k_ = typeof Document < "u";
      function F_(e) {
        return Object.keys(e).map((t) => {
          let [n, r, o] = e[t], i = { propName: n, templateName: t, isSignal: (r & ki.SignalBased) !== 0 };
          return o && (i.transform = o), i;
        });
      }
      function P_(e) {
        return Object.keys(e).map((t) => ({ propName: e[t], templateName: t }));
      }
      function L_(e, t, n) {
        let r = t instanceof we ? t : t?.injector;
        return r && e.getStandaloneInjector !== null && (r = e.getStandaloneInjector(r) || r), r ? new Va(n, r) : n;
      }
      function V_(e) {
        let t = e.get(wr, null);
        if (t === null) throw new _(407, false);
        let n = e.get(Xm, null), r = e.get(xn, null), o = e.get(dn, null, { optional: true });
        return { rendererFactory: t, sanitizer: n, changeDetectionScheduler: r, ngReflect: false, tracingService: o, locale: e.get(Fi, qd) };
      }
      function j_(e, t, n) {
        let r = sy(e);
        return pm(t, r, r === "svg" ? fr : r === "math" ? sa : n);
      }
      function B_(e) {
        if ((e && "localName" in e && typeof e.localName == "string" ? e.localName : e?.tagName)?.toLowerCase() === "script") throw new _(905, false);
      }
      function sy(e) {
        return (e.selectors[0][0] || "div").toLowerCase();
      }
      var Ti = class {
        componentDef;
        ngModule;
        selector;
        componentType;
        ngContentSelectors;
        isBoundToModule;
        cachedInputs = null;
        cachedOutputs = null;
        get inputs() {
          return this.cachedInputs ??= F_(this.componentDef.inputs), this.cachedInputs;
        }
        get outputs() {
          return this.cachedOutputs ??= P_(this.componentDef.outputs), this.cachedOutputs;
        }
        constructor(t, n) {
          this.componentDef = t, this.ngModule = n, this.componentType = t.type, this.selector = XC(t.selectors), this.ngContentSelectors = t.ngContentSelectors ?? [], this.isBoundToModule = !!n;
        }
        create(t, n, r, o, i, s, a, u) {
          te(Z.DynamicComponentStart);
          let c = M(null);
          try {
            let l = this.componentDef, d = L_(l, o || this.ngModule, t), h = V_(d), f = h.tracingService;
            return f && f.componentCreate ? f.componentCreate(Jm(l), () => this.createComponentRef(h, d, n, r, i, s, a, u)) : this.createComponentRef(h, d, n, r, i, s, a, u);
          } finally {
            M(c);
          }
        }
        createComponentRef(t, n, r, o, i, s, a, u) {
          let c = this.componentDef, l = U_(o, c, s, i, u), d = t.rendererFactory.createRenderer(null, c), h = o ? bE(d, o, c.encapsulation, n) : j_(c, d, a ?? null);
          B_(h);
          let f = n.get(Ar, null), C = H_(h, () => n.get(Ie, null) ?? rm());
          f && f.addHost(C);
          let b = s?.some(Ig) || i?.some((Y) => typeof Y != "function" && Y.bindings.some(Ig)), S = Bd(null, l, null, 512 | Mm(c), null, null, t, d, n, null, um(h, n, true));
          f && iy && C instanceof ShadowRoot && la(S, () => {
            f.removeHost(C);
          }), S[Ee] = h, ha(S);
          let B = null;
          try {
            let Y = ry(Ee, S, 2, "#host", () => l.directiveRegistry, true, 0);
            mm(d, h, Y), po(h, S), Rm(l, S, Y), lm(l, Y, S), oy(l, Y), r !== void 0 && G_(Y, this.ngContentSelectors, r), B = ht(Y.index, S), S[pe] = B[pe], Gd(l, S, null);
          } catch (Y) {
            throw B !== null && td(B), td(S), Y;
          } finally {
            te(Z.DynamicComponentEnd), ga();
          }
          return new $a(this.componentType, S, !!b);
        }
      };
      function U_(e, t, n, r, o) {
        let i = e ? ["ng-version", "22.3.0"] : JC(t.selectors[0]), s = null, a = null, u = 0;
        if (n) for (let d of n) u += d[cd].requiredVars, d.create && (d.targetIdx = 0, (s ??= []).push(d)), d.update && (d.targetIdx = 0, (a ??= []).push(d));
        if (r) for (let d = 0; d < r.length; d++) {
          let h = r[d];
          if (typeof h != "function") for (let f of h.bindings) {
            u += f[cd].requiredVars;
            let C = d + 1;
            f.create && (f.targetIdx = C, (s ??= []).push(f)), f.update && (f.targetIdx = C, (a ??= []).push(f));
          }
        }
        let c = [t];
        if (r) for (let d of r) {
          let h = typeof d == "function" ? d : d.type, f = Js(h);
          c.push(f);
        }
        return jd(0, null, $_(s, a), 1, u, c, null, null, null, [i], null);
      }
      function H_(e, t) {
        let n = e.getRootNode?.();
        return k_ && n instanceof Document ? n.head : n && iy && n instanceof ShadowRoot ? n : t().head;
      }
      function $_(e, t) {
        return !e && !t ? null : (n) => {
          if (n & 1 && e) for (let r of e) r.create();
          if (n & 2 && t) for (let r of t) r.update();
        };
      }
      function Ig(e) {
        let t = e[cd].kind;
        return t === "input" || t === "twoWay";
      }
      var $a = class extends Qm {
        _rootLView;
        _hasInputBindings;
        instance;
        hostView;
        changeDetectorRef;
        componentType;
        location;
        previousInputValues = null;
        _tNode;
        constructor(t, n, r) {
          super(), this._rootLView = n, this._hasInputBindings = r, this._tNode = aa(n[A], Ee), this.location = yo(this._tNode, n), this.instance = ht(this._tNode.index, n)[pe], this.hostView = this.changeDetectorRef = new Bn(n, void 0), this.componentType = t;
        }
        setInput(t, n) {
          this._hasInputBindings;
          let r = this._tNode;
          if (this.previousInputValues ??= /* @__PURE__ */ new Map(), this.previousInputValues.has(t) && Object.is(this.previousInputValues.get(t), n)) return;
          let o = this._rootLView, i = $d(r, o[A], o, t, n);
          this.previousInputValues.set(t, n);
          let s = ht(r.index, o);
          zd(s, 1);
        }
        get injector() {
          return new cn(this._tNode, this._rootLView);
        }
        destroy() {
          this.hostView.destroy();
        }
        onDestroy(t) {
          this.hostView.onDestroy(t);
        }
      };
      function G_(e, t, n) {
        let r = e.projection = [];
        for (let o = 0; o < t.length; o++) {
          let i = n[o];
          r.push(i != null && i.length ? Array.from(i) : null);
        }
      }
      var Nr = /* @__PURE__ */ (() => {
        class e {
          static __NG_ELEMENT_ID__ = z_;
        }
        return e;
      })();
      function z_() {
        let e = Ne();
        return ay(e, k());
      }
      var ld = class e extends Nr {
        _lContainer;
        _hostTNode;
        _hostLView;
        constructor(t, n, r) {
          super(), this._lContainer = t, this._hostTNode = n, this._hostLView = r;
        }
        get element() {
          return yo(this._hostTNode, this._hostLView);
        }
        get injector() {
          return new cn(this._hostTNode, this._hostLView);
        }
        get parentInjector() {
          let t = wd(this._hostTNode, this._hostLView);
          if ($g(t)) {
            let n = xa(t, this._hostLView), r = Ra(t), o = n[A].data[r + 8];
            return new cn(o, n);
          } else return new cn(null, this._hostLView);
        }
        clear() {
          for (; this.length > 0; ) this.remove(this.length - 1);
        }
        get(t) {
          let n = bg(this._lContainer);
          return n !== null && n[t] || null;
        }
        get length() {
          return this._lContainer.length - he;
        }
        createEmbeddedView(t, n, r) {
          let o, i, s;
          typeof r == "number" ? o = r : r != null && (o = r.index, i = r.injector, s = r.onError);
          let a = ud(this._lContainer, t.ssrId), u = t.createEmbeddedViewImpl(n || {}, i, a);
          return s && (u._lView[li] = s), this.insertImpl(u, o, Si(this._hostTNode, a)), u;
        }
        createComponent(t, n, r, o, i, s, a) {
          let u, c, l = n || {};
          u = l.index, r = l.injector, o = l.projectableNodes, i = l.environmentInjector || l.ngModuleRef, s = l.directives, a = l.bindings, c = l.onError;
          let d = new Ti(hr(t)), h = r || this.parentInjector;
          if (!i && d.ngModule == null) {
            let Y = this.parentInjector.get(we, null);
            Y && (i = Y);
          }
          let f = hr(d.componentType ?? {}), C = ud(this._lContainer, f?.id ?? null), b = C?.firstChild ?? null, S = d.create(h, o, b, i, s, a, this._getHostElementNamespace());
          return c && (S.hostView._lView[li] = c), this.insertImpl(S.hostView, u, Si(this._hostTNode, C)), S;
        }
        _getHostElementNamespace() {
          if (this._hostTNode.type & 2) {
            let t = this._hostTNode.parent ?? this._hostLView[Ke];
            return t !== null && t.type & 2 && typeof t.value == "string" && t.value.toLowerCase() === "foreignobject" ? null : t?.namespace ?? null;
          }
          return this._hostTNode.namespace;
        }
        insert(t, n) {
          return this.insertImpl(t, n, true);
        }
        insertImpl(t, n, r) {
          let o = t._lView;
          if (Ih(o)) {
            let a = this.indexOf(t);
            if (a !== -1) this.detach(a);
            else {
              let u = o[De], c = new e(u, u[Ke], u[De]);
              c.detach(c.indexOf(t));
            }
          }
          let i = this._adjustIndex(n), s = this._lContainer;
          return tu(s, o, i, r), t.attachToViewContainerRef(), il(Gl(s), i, t), t;
        }
        move(t, n) {
          return this.insert(t, n);
        }
        indexOf(t) {
          let n = bg(this._lContainer);
          return n !== null ? n.indexOf(t) : -1;
        }
        remove(t) {
          let n = this._adjustIndex(t, -1), r = Mi(this._lContainer, n);
          r && (si(Gl(this._lContainer), n), Xa(r[A], r));
        }
        detach(t) {
          let n = this._adjustIndex(t, -1), r = Mi(this._lContainer, n);
          return r && si(Gl(this._lContainer), n) != null ? new Bn(r) : null;
        }
        _adjustIndex(t, n = 0) {
          return t ?? this.length + n;
        }
      };
      function bg(e) {
        return e[di];
      }
      function Gl(e) {
        return e[di] || (e[di] = []);
      }
      function ay(e, t) {
        let n, r = t[e.index];
        return pt(r) ? n = r : (n = Wm(r, t, null, e), t[e.index] = n, Ud(t, n)), q_(n, t, e, r), new ld(n, e, t);
      }
      function W_(e, t) {
        let n = e[fe], r = n.createComment(""), o = at(t, e), i = n.parentNode(o);
        return Ir(n, i, r, n.nextSibling(o), false), r;
      }
      var q_ = Z_;
      var K_ = () => false;
      function Y_(e, t, n) {
        return K_(e, t, n);
      }
      function Z_(e, t, n, r) {
        if (e[vr]) return;
        let o;
        n.type & 8 ? o = Ve(r) : o = W_(t, n), e[vr] = o;
      }
      var dd = class e {
        queryList;
        matches = null;
        constructor(t) {
          this.queryList = t;
        }
        clone() {
          return new e(this.queryList);
        }
        setDirty() {
          this.queryList.setDirty();
        }
      };
      var fd = class e {
        queries;
        constructor(t = []) {
          this.queries = t;
        }
        createEmbeddedView(t) {
          let n = t.queries;
          if (n !== null) {
            let r = t.contentQueries !== null ? t.contentQueries[0] : n.length, o = [];
            for (let i = 0; i < r; i++) {
              let s = n.getByIndex(i), a = this.queries[s.indexInDeclarationView];
              o.push(a.clone());
            }
            return new e(o);
          }
          return null;
        }
        insertView(t) {
          this.dirtyQueriesWithMatches(t);
        }
        detachView(t) {
          this.dirtyQueriesWithMatches(t);
        }
        finishViewCreation(t) {
          this.dirtyQueriesWithMatches(t);
        }
        dirtyQueriesWithMatches(t) {
          for (let n = 0; n < this.queries.length; n++) Kd(t, n).matches !== null && this.queries[n].setDirty();
        }
      };
      var pd = class {
        flags;
        read;
        predicate;
        constructor(t, n, r = null) {
          this.flags = n, this.read = r, typeof t == "string" ? this.predicate = oI(t) : this.predicate = t;
        }
      };
      var hd = class e {
        queries;
        constructor(t = []) {
          this.queries = t;
        }
        elementStart(t, n) {
          for (let r = 0; r < this.queries.length; r++) this.queries[r].elementStart(t, n);
        }
        elementEnd(t) {
          for (let n = 0; n < this.queries.length; n++) this.queries[n].elementEnd(t);
        }
        embeddedTView(t) {
          let n = null;
          for (let r = 0; r < this.length; r++) {
            let o = n !== null ? n.length : 0, i = this.getByIndex(r).embeddedTView(t, o);
            i && (i.indexInDeclarationView = r, n !== null ? n.push(i) : n = [i]);
          }
          return n !== null ? new e(n) : null;
        }
        template(t, n) {
          for (let r = 0; r < this.queries.length; r++) this.queries[r].template(t, n);
        }
        getByIndex(t) {
          return this.queries[t];
        }
        get length() {
          return this.queries.length;
        }
        track(t) {
          this.queries.push(t);
        }
      };
      var gd = class e {
        metadata;
        matches = null;
        indexInDeclarationView = -1;
        crossesNgTemplate = false;
        _declarationNodeIndex;
        _appliesToNextNode = true;
        constructor(t, n = -1) {
          this.metadata = t, this._declarationNodeIndex = n;
        }
        elementStart(t, n) {
          this.isApplyingToNode(n) && this.matchTNode(t, n);
        }
        elementEnd(t) {
          this._declarationNodeIndex === t.index && (this._appliesToNextNode = false);
        }
        template(t, n) {
          this.elementStart(t, n);
        }
        embeddedTView(t, n) {
          return this.isApplyingToNode(t) ? (this.crossesNgTemplate = true, this.addMatch(-t.index, n), new e(this.metadata)) : null;
        }
        isApplyingToNode(t) {
          if (this._appliesToNextNode && (this.metadata.flags & 1) !== 1) {
            let n = this._declarationNodeIndex, r = t.parent;
            for (; r !== null && r.type & 8 && r.index !== n; ) r = r.parent;
            return n === (r !== null ? r.index : -1);
          }
          return this._appliesToNextNode;
        }
        matchTNode(t, n) {
          let r = this.metadata.predicate;
          if (Array.isArray(r)) for (let o = 0; o < r.length; o++) {
            let i = r[o];
            this.matchTNodeWithReadOption(t, n, Q_(n, i)), this.matchTNodeWithReadOption(t, n, Ta(n, t, i, false, false));
          }
          else r === go ? n.type & 4 && this.matchTNodeWithReadOption(t, n, -1) : this.matchTNodeWithReadOption(t, n, Ta(n, t, r, false, false));
        }
        matchTNodeWithReadOption(t, n, r) {
          if (r !== null) {
            let o = this.metadata.read;
            if (o !== null) if (o === tt || o === Nr || o === Pe || o === go && n.type & 4) this.addMatch(n.index, -2);
            else {
              let i = Ta(n, t, o, false, false);
              i !== null && this.addMatch(n.index, i);
            }
            else this.addMatch(n.index, r);
          }
        }
        addMatch(t, n) {
          this.matches === null ? this.matches = [t, n] : this.matches.push(t, n);
        }
      };
      function Q_(e, t) {
        let n = e.localNames;
        if (n !== null) {
          for (let r = 0; r < n.length; r += 2) if (n[r] === t) return n[r + 1];
        }
        return null;
      }
      function X_(e, t) {
        return e.type & 11 ? yo(e, t) : e.type & 4 ? Wd(e, t) : null;
      }
      function J_(e, t, n, r) {
        return n === -1 ? X_(t, e) : n === -2 ? eI(e, t, r) : bi(e, e[A], n, t);
      }
      function eI(e, t, n) {
        if (n === tt) return yo(t, e);
        if (n === go) return Wd(t, e);
        if (n === Nr) return ay(t, e);
        if (n === Pe) return new cn(t, e);
      }
      function uy(e, t, n, r) {
        let o = t[jt].queries[r];
        if (o.matches === null) {
          let i = e.data, s = n.matches, a = [];
          for (let u = 0; s !== null && u < s.length; u += 2) {
            let c = s[u];
            if (c < 0) a.push(null);
            else {
              let l = i[c];
              a.push(J_(t, l, s[u + 1], n.metadata.read));
            }
          }
          o.matches = a;
        }
        return o.matches;
      }
      function md(e, t, n, r) {
        let o = e.queries.getByIndex(n), i = o.matches;
        if (i !== null) {
          let s = uy(e, t, o, n);
          for (let a = 0; a < i.length; a += 2) {
            let u = i[a];
            if (u > 0) r.push(s[a / 2]);
            else {
              let c = i[a + 1], l = t[-u];
              for (let d = he; d < l.length; d++) {
                let h = l[d];
                h[Ln] === h[De] && md(h[A], h, c, r);
              }
              if (l[Dr] !== null) {
                let d = l[Dr];
                for (let h = 0; h < d.length; h++) {
                  let f = d[h];
                  md(f[A], f, c, r);
                }
              }
            }
          }
        }
        return r;
      }
      function tI(e, t) {
        return e[jt].queries[t].queryList;
      }
      function nI(e, t, n) {
        let r = new Fa((n & 4) === 4);
        return wh(e, t, r, r.destroy), (t[jt] ??= new fd()).queries.push(new dd(r)) - 1;
      }
      function rI(e, t, n, r) {
        let o = _e();
        if (o.firstCreatePass) {
          let i = Ne();
          iI(o, new pd(t, n, r), i.index), sI(o, e), (n & 2) === 2 && (o.staticContentQueries = true);
        }
        return nI(o, k(), n);
      }
      function oI(e) {
        return e.split(",").map((t) => t.trim());
      }
      function iI(e, t, n) {
        e.queries === null && (e.queries = new hd()), e.queries.track(new gd(t, n));
      }
      function sI(e, t) {
        let n = e.contentQueries || (e.contentQueries = []), r = n.length ? n[n.length - 1] : -1;
        t !== r && n.push(e.queries.length - 1, t);
      }
      function Kd(e, t) {
        return e.queries.getByIndex(t);
      }
      function aI(e, t) {
        let n = e[A], r = Kd(n, t);
        return r.crossesNgTemplate ? md(n, e, t, []) : uy(n, e, r, t);
      }
      function Un(e) {
        return !!e && typeof e.then == "function";
      }
      function Yd(e) {
        return !!e && typeof e.subscribe == "function";
      }
      var Mr = class {
      };
      var ou = class {
      };
      var Ga = class extends Mr {
        ngModuleType;
        _parent;
        _bootstrapComponents = [];
        _r3Injector;
        instance;
        destroyCbs = [];
        constructor(t, n, r, o = true) {
          super(), this.ngModuleType = t, this._parent = n;
          let i = oh(t);
          this._bootstrapComponents = HC(i.bootstrap), this._r3Injector = kl(t, n, [{ provide: Mr, useValue: this }, ...r], ni(t), /* @__PURE__ */ new Set(["environment"])), o && this.resolveInjectorInitializers();
        }
        resolveInjectorInitializers() {
          this._r3Injector.resolveInjectorInitializers(), this.instance = this._r3Injector.get(this.ngModuleType);
        }
        get injector() {
          return this._r3Injector;
        }
        destroy() {
          let t = this._r3Injector;
          !t.destroyed && t.destroy(), this.destroyCbs.forEach((n) => n()), this.destroyCbs = null;
        }
        onDestroy(t) {
          this.destroyCbs.push(t);
        }
      };
      var za = class extends ou {
        moduleType;
        constructor(t) {
          super(), this.moduleType = t;
        }
        create(t) {
          return new Ga(this.moduleType, t, []);
        }
      };
      var Ai = class extends Mr {
        injector;
        instance = null;
        constructor(t) {
          super();
          let n = new dr([...t.providers, { provide: Mr, useValue: this }], t.parent || ui(), t.debugName, /* @__PURE__ */ new Set(["environment"]));
          this.injector = n, t.runEnvironmentInitializers && n.resolveInjectorInitializers();
        }
        destroy() {
          this.injector.destroy();
        }
        onDestroy(t) {
          this.injector.onDestroy(t);
        }
      };
      function Pi(e, t, n = null) {
        return new Ai({ providers: e, parent: t, debugName: n, runEnvironmentInitializers: true }).injector;
      }
      var uI = (() => {
        class e {
          _injector;
          cachedInjectors = /* @__PURE__ */ new Map();
          constructor(n) {
            this._injector = n;
          }
          getOrCreateStandaloneInjector(n) {
            if (!n.standalone) return null;
            if (!this.cachedInjectors.has(n)) {
              let r = ul(false, n.type), o = r.length > 0 ? Pi([r], this._injector, "") : null;
              this.cachedInjectors.set(n, o);
            }
            return this.cachedInjectors.get(n);
          }
          ngOnDestroy() {
            try {
              for (let n of this.cachedInjectors.values()) n !== null && n.destroy();
            } finally {
              this.cachedInjectors.clear();
            }
          }
          static \u0275prov = W({ token: e, providedIn: "environment", factory: () => new e(O(we)) });
        }
        return e;
      })();
      function je(e) {
        return Ri(() => {
          let t = cy(e), n = T(D({}, t), { decls: e.decls, vars: e.vars, template: e.template, consts: e.consts || null, ngContentSelectors: e.ngContentSelectors, onPush: e.changeDetection !== Md.Eager, directiveDefs: null, pipeDefs: null, dependencies: t.standalone && e.dependencies || null, getStandaloneInjector: t.standalone ? (o) => o.get(uI).getOrCreateStandaloneInjector(n) : null, getExternalStyles: null, data: e.data || {}, encapsulation: e.encapsulation || At.Emulated, styles: e.styles || ot, _: null, schemas: e.schemas || null, tView: null, id: "" });
          t.standalone && fn("NgStandalone"), ly(n);
          let r = e.dependencies;
          return n.directiveDefs = Sg(r, cI), n.pipeDefs = Sg(r, ih), n.id = fI(n), n;
        });
      }
      function cI(e) {
        return hr(e) || Js(e);
      }
      function Rr(e) {
        return Ri(() => ({ type: e.type, bootstrap: e.bootstrap || ot, declarations: e.declarations || ot, imports: e.imports || ot, exports: e.exports || ot, transitiveCompileScopes: null, schemas: e.schemas || null, id: e.id || null }));
      }
      function lI(e, t) {
        if (e == null) return Fn;
        let n = {};
        for (let r in e) if (Object.hasOwn(e, r)) {
          let o = e[r], i, s, a, u;
          Array.isArray(o) ? (a = o[0], i = o[1], s = o[2] ?? i, u = o[3] || null) : (i = o, s = o, a = ki.None, u = null), n[i] = [r, a, u], t[i] = s;
        }
        return n;
      }
      function dI(e) {
        if (e == null) return Fn;
        let t = {};
        for (let n in e) Object.hasOwn(e, n) && (t[e[n]] = n);
        return t;
      }
      function ce(e) {
        return Ri(() => {
          let t = cy(e);
          return ly(t), t;
        });
      }
      function Zd(e) {
        return { type: e.type, name: e.name, factory: null, pure: e.pure !== false, standalone: e.standalone ?? true, onDestroy: e.type.prototype.ngOnDestroy || null };
      }
      function cy(e) {
        let t = {};
        return { type: e.type, providersResolver: null, viewProvidersResolver: null, factory: null, hostBindings: e.hostBindings || null, hostVars: e.hostVars || 0, hostAttrs: e.hostAttrs || null, contentQueries: e.contentQueries || null, declaredInputs: t, inputConfig: e.inputs || Fn, exportAs: e.exportAs || null, standalone: e.standalone ?? true, selectors: e.selectors || ot, viewQuery: e.viewQuery || null, features: e.features || null, setInput: null, resolveHostDirectives: null, hostDirectives: null, controlDef: null, signalFormsInputPresence: null, inputs: lI(e.inputs, t), outputs: dI(e.outputs), debugInfo: null };
      }
      function ly(e) {
        e.features?.forEach((t) => t(e));
      }
      function Sg(e, t) {
        return e ? () => {
          let n = typeof e == "function" ? e() : e, r = [];
          for (let o of n) {
            let i = t(o);
            i !== null && r.push(i);
          }
          return r;
        } : null;
      }
      function fI(e) {
        let t = 0, n = typeof e.consts == "function" ? "" : e.consts, r = [e.selectors, e.ngContentSelectors, e.hostVars, e.hostAttrs, n, e.vars, e.decls, e.encapsulation, e.standalone, e.exportAs, JSON.stringify(e.inputs), JSON.stringify(e.outputs), Object.getOwnPropertyNames(e.type.prototype), !!e.contentQueries, !!e.viewQuery];
        for (let i of r.join("|")) t = Math.imul(31, t) + i.charCodeAt(0) << 0;
        return t += 2147483648, "c" + t;
      }
      var dy = new w("");
      var Qd = (() => {
        class e {
          resolve;
          reject;
          initialized = false;
          done = false;
          donePromise = new Promise((n, r) => {
            this.resolve = n, this.reject = r;
          });
          appInits = v(dy, { optional: true }) ?? [];
          injector = v(Pe);
          constructor() {
          }
          runInitializers() {
            if (this.initialized) return;
            let n = [];
            for (let o of this.appInits) {
              let i = Le(this.injector, o);
              if (Un(i)) n.push(i);
              else if (Yd(i)) {
                let s = new Promise((a, u) => {
                  i.subscribe({ complete: a, error: u });
                });
                n.push(s);
              }
            }
            let r = () => {
              this.done = true, this.resolve();
            };
            Promise.all(n).then(() => {
              r();
            }).catch((o) => {
              this.reject(o);
            }), n.length === 0 && r(), this.initialized = true;
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      function Xd(e) {
        return (t) => {
          t.controlDef = { create: (n, r) => {
            n?.\u0275ngControlCreate(r);
          }, update: (n, r) => {
            n?.\u0275ngControlUpdate?.(r);
          }, passThroughInput: e };
        };
      }
      function pI(e) {
        return Object.getPrototypeOf(e.prototype).constructor;
      }
      function rt(e) {
        let t = pI(e.type), n = true, r = [e];
        for (; t && t !== Function.prototype && t !== Object.prototype; ) {
          let o, i = Object.hasOwn(t, oi) ? t[oi] : void 0, s = Object.hasOwn(t, ii) ? t[ii] : void 0;
          if (un(e)) o = i ?? s;
          else {
            if (i && e.selectors && e.selectors.length > 0) throw new _(903, false);
            o = i ?? s;
          }
          if (o) {
            if (n) {
              r.push(o);
              let u = e;
              u.inputs = zl(e.inputs), u.declaredInputs = zl(e.declaredInputs), u.outputs = zl(e.outputs);
              let c = o.hostBindings;
              c && vI(e, c);
              let l = o.viewQuery, d = o.contentQueries;
              l && mI(e, l), d && yI(e, d), hI(e, o), rh(e.outputs, o.outputs);
              let h = o.data?.animation;
              if (h) {
                let f = e.data ??= {};
                f.animation = (f.animation || []).concat(h);
              }
            }
            let a = o.features;
            if (a) for (let u = 0; u < a.length; u++) {
              let c = a[u];
              c && c.ngInherit && c(e), c === rt && (n = false);
            }
          }
          t = Object.getPrototypeOf(t);
        }
        gI(r);
      }
      function hI(e, t) {
        for (let n in t.inputs) {
          if (!Object.hasOwn(t.inputs, n) || Object.hasOwn(e.inputs, n)) continue;
          let r = t.inputs[n];
          r !== void 0 && (e.inputs[n] = r, e.declaredInputs[n] = t.declaredInputs[n]);
        }
      }
      function gI(e) {
        let t = 0, n = null;
        for (let r = e.length - 1; r >= 0; r--) {
          let o = e[r];
          o.hostVars = t += o.hostVars, o.hostAttrs = fo(o.hostAttrs, n = fo(n, o.hostAttrs));
        }
      }
      function zl(e) {
        return e === Fn ? {} : e === ot ? [] : e;
      }
      function mI(e, t) {
        let n = e.viewQuery;
        n ? e.viewQuery = (r, o) => {
          t(r, o), n(r, o);
        } : e.viewQuery = t;
      }
      function yI(e, t) {
        let n = e.contentQueries;
        n ? e.contentQueries = (r, o, i) => {
          t(r, o, i), n(r, o, i);
        } : e.contentQueries = t;
      }
      function vI(e, t) {
        let n = e.hostBindings;
        n ? e.hostBindings = (r, o) => {
          t(r, o), n(r, o);
        } : e.hostBindings = t;
      }
      function DI(e, t, n, r, o, i, s, a) {
        if (n.firstCreatePass) {
          e.mergedAttrs = fo(e.mergedAttrs, e.attrs);
          let l = e.tView = jd(2, e, o, i, s, n.directiveRegistry, n.pipeRegistry, null, n.schemas, n.consts, null);
          n.queries !== null && (n.queries.template(n, e), l.queries = n.queries.embeddedTView(e));
        }
        a && (e.flags |= a), so(e, false);
        let u = CI(n, t, e, r);
        ya() && Ld(n, t, u, e), po(u, t);
        let c = Wm(u, t, u, e);
        t[r + Ee] = c, Ud(t, c), Y_(c, e, t);
      }
      function Wa(e, t, n, r, o, i, s, a, u, c, l) {
        let d = n + Ee, h;
        if (t.firstCreatePass) {
          if (h = nu(t, d, 4, s || null, a || null), c != null) {
            let f = Bt(t.consts, c);
            h.localNames = [];
            for (let C = 0; C < f.length; C += 2) h.localNames.push(f[C], -1);
          }
        } else h = t.data[d];
        return DI(h, e, t, n, r, o, i, u), c != null && Hd(e, h, l), h;
      }
      var CI = EI;
      function EI(e, t, n, r) {
        return va(true), t[fe].createComment("");
      }
      var Jd = (() => {
        class e {
          log(n) {
            console.log(n);
          }
          warn(n) {
            console.warn(n);
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac, providedIn: "platform" });
        }
        return e;
      })();
      var ef = new w("");
      var iu = new w("");
      function fy() {
        yc((e) => {
          let t = "";
          throw new _(-600, t);
        });
      }
      var _I = 10;
      var Hn = (() => {
        class e {
          _runningTick = false;
          _destroyed = false;
          _destroyListeners = [];
          _views = [];
          internalErrorHandler = v(yt);
          afterRenderManager = v(Fd);
          zonelessEnabled = v(yi);
          rootEffectScheduler = v(_a);
          dirtyFlags = 0;
          tracingSnapshot = null;
          allTestViews = /* @__PURE__ */ new Set();
          autoDetectTestViews = /* @__PURE__ */ new Set();
          includeAllTestViews = false;
          afterTick = new le();
          get allViews() {
            return [...(this.includeAllTestViews ? this.allTestViews : this.autoDetectTestViews).keys(), ...this._views];
          }
          get destroyed() {
            return this._destroyed;
          }
          componentTypes = [];
          components = [];
          internalPendingTask = v(jn);
          get isStable() {
            return this.internalPendingTask.hasPendingTasksObservable.pipe(ue((n) => !n));
          }
          constructor() {
            v(dn, { optional: true });
          }
          whenStable() {
            let n;
            return new Promise((r) => {
              n = this.isStable.subscribe({ next: (o) => {
                o && r();
              } });
            }).finally(() => {
              n.unsubscribe();
            });
          }
          _injector = v(we);
          _rendererFactory = null;
          get injector() {
            return this._injector;
          }
          bootstrap(n, r) {
            return this.bootstrapImpl(n, r);
          }
          bootstrapImpl(n, r, o = Pe.NULL) {
            return this._injector.get(qe).run(() => {
              if (te(Z.BootstrapComponentStart), !this._injector.get(Qd).done) {
                let B = "";
                throw new _(405, B);
              }
              let a = hr(n), u = this._injector.get(Mr), c = new Ti(a, u);
              this.componentTypes.push(n);
              let { hostElement: l, directives: d, bindings: h } = II(r), f = l || c.selector, C = c.create(o, [], f, u.injector, d, h), b = C.location.nativeElement, S = C.injector.get(ef, null);
              return S?.registerApplication(b), C.onDestroy(() => {
                this.detachView(C.hostView), Ii(this.components, C), S?.unregisterApplication(b);
              }), this._loadComponent(C), te(Z.BootstrapComponentEnd, C), C;
            });
          }
          tick() {
            this.zonelessEnabled || (this.dirtyFlags |= 1), this._tick();
          }
          _tick() {
            te(Z.ChangeDetectionStart), this.tracingSnapshot !== null ? this.tracingSnapshot.run(Qa.CHANGE_DETECTION, this.tickImpl) : this.tickImpl();
          }
          tickImpl = () => {
            if (this._runningTick) throw te(Z.ChangeDetectionEnd), new _(101, false);
            let n = M(null);
            try {
              this._runningTick = true, this.synchronize();
            } finally {
              this._runningTick = false, this.tracingSnapshot?.dispose(), this.tracingSnapshot = null, M(n), this.afterTick.next(), te(Z.ChangeDetectionEnd);
            }
          };
          synchronize() {
            this._rendererFactory === null && !this._injector.destroyed && (this._rendererFactory = this._injector.get(wr, null, { optional: true }));
            let n = 0;
            for (; this.dirtyFlags !== 0 && n++ < _I; ) {
              te(Z.ChangeDetectionSyncStart);
              try {
                this.synchronizeOnce();
              } finally {
                te(Z.ChangeDetectionSyncEnd);
              }
            }
          }
          synchronizeOnce() {
            this.dirtyFlags & 16 && (this.dirtyFlags &= -17, this.rootEffectScheduler.flush());
            let n = false;
            if (this.dirtyFlags & 7) {
              let r = !!(this.dirtyFlags & 1);
              this.dirtyFlags &= -8, this.dirtyFlags |= 8;
              for (let { _lView: o } of this.allViews) {
                if (!r && !fi(o)) continue;
                let i = r && !this.zonelessEnabled ? 0 : 1;
                Um(o, i), n = true;
              }
              if (this.dirtyFlags &= -5, this.syncDirtyFlagsWithViews(), this.dirtyFlags & 23) return;
            }
            n || (this._rendererFactory?.begin?.(), this._rendererFactory?.end?.()), this.dirtyFlags & 8 && (this.dirtyFlags &= -9, this.afterRenderManager.execute()), this.syncDirtyFlagsWithViews();
          }
          syncDirtyFlagsWithViews() {
            if (this.allViews.some(({ _lView: n }) => fi(n))) {
              this.dirtyFlags |= 2;
              return;
            } else this.dirtyFlags &= -8;
          }
          attachView(n) {
            let r = n;
            this._views.push(r), r.attachToAppRef(this);
          }
          detachView(n) {
            let r = n;
            Ii(this._views, r), r.detachFromAppRef();
          }
          _loadComponent(n) {
            this.attachView(n.hostView);
            try {
              this.tick();
            } catch (o) {
              this.internalErrorHandler(o);
            }
            this.components.push(n), this._injector.get(iu, []).forEach((o) => o(n));
          }
          ngOnDestroy() {
            if (!this._destroyed) try {
              this._destroyListeners.forEach((n) => n()), this._views.slice().forEach((n) => n.destroy());
            } finally {
              this._destroyed = true, this._views = [], this._destroyListeners = [];
            }
          }
          onDestroy(n) {
            return this._destroyListeners.push(n), () => Ii(this._destroyListeners, n);
          }
          destroy() {
            if (this._destroyed) throw new _(406, false);
            let n = this._injector;
            n.destroy && !n.destroyed && n.destroy();
          }
          get viewCount() {
            return this._views.length;
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      function II(e) {
        return e === void 0 || typeof e == "string" || e instanceof Element ? { hostElement: e } : e;
      }
      function Ii(e, t) {
        let n = e.indexOf(t);
        n > -1 && e.splice(n, 1);
      }
      function zt(e, t, n, r) {
        let o = k(), i = _r();
        if ($t(o, i, t)) {
          let s = _e(), a = ao();
          kE(a, o, e, t, n, r);
        }
        return zt;
      }
      var yd = class {
        destroy(t) {
        }
        updateValue(t, n) {
        }
        swap(t, n) {
          let r = Math.min(t, n), o = Math.max(t, n), i = this.detach(o);
          if (o - r > 1) {
            let s = this.detach(r);
            this.attach(r, i), this.attach(o, s);
          } else this.attach(r, i);
        }
        move(t, n) {
          this.attach(n, this.detach(t));
        }
      };
      function Wl(e, t, n, r, o) {
        return e === n && Object.is(t, r) ? 1 : Object.is(o(e, t), o(n, r)) ? -1 : 0;
      }
      function bI(e, t, n, r) {
        let o, i, s = 0, a = e.length - 1, u = void 0;
        if (Array.isArray(t)) {
          M(r);
          let c = t.length - 1;
          for (M(null); s <= a && s <= c; ) {
            let l = e.at(s), d = t[s], h = Wl(s, l, s, d, n);
            if (h !== 0) {
              h < 0 && e.updateValue(s, d), s++;
              continue;
            }
            let f = e.at(a), C = t[c], b = Wl(a, f, c, C, n);
            if (b !== 0) {
              b < 0 && e.updateValue(a, C), a--, c--;
              continue;
            }
            let S = n(s, l), B = n(a, f), Y = n(s, d);
            if (Object.is(Y, B)) {
              let Xe = n(c, C);
              Object.is(Xe, S) ? (e.swap(s, a), e.updateValue(a, C), c--, a--) : e.move(a, s), e.updateValue(s, d), s++;
              continue;
            }
            if (o ??= new qa(), i ??= Mg(e, s, a, n), vd(e, o, s, Y)) e.updateValue(s, d), s++, a++;
            else if (i.has(Y)) o.set(S, e.detach(s)), a--;
            else {
              let Xe = e.create(s, t[s]);
              e.attach(s, Xe), s++, a++;
            }
          }
          for (; s <= c; ) wg(e, o, n, s, t[s]), s++;
        } else if (t != null) {
          M(r);
          let c = t[Symbol.iterator]();
          M(null);
          let l = c.next();
          for (; !l.done && s <= a; ) {
            let d = e.at(s), h = l.value, f = Wl(s, d, s, h, n);
            if (f !== 0) f < 0 && e.updateValue(s, h), s++, l = c.next();
            else {
              o ??= new qa(), i ??= Mg(e, s, a, n);
              let C = n(s, h);
              if (vd(e, o, s, C)) e.updateValue(s, h), s++, a++, l = c.next();
              else if (!i.has(C)) e.attach(s, e.create(s, h)), s++, a++, l = c.next();
              else {
                let b = n(s, d);
                o.set(b, e.detach(s)), a--;
              }
            }
          }
          for (; !l.done; ) wg(e, o, n, e.length, l.value), l = c.next();
        }
        for (; s <= a; ) e.destroy(e.detach(a--));
        o?.forEach((c) => {
          e.destroy(c);
        });
      }
      function vd(e, t, n, r) {
        return t !== void 0 && t.has(r) ? (e.attach(n, t.get(r)), t.delete(r), true) : false;
      }
      function wg(e, t, n, r, o) {
        if (vd(e, t, r, n(r, o))) e.updateValue(r, o);
        else {
          let i = e.create(r, o);
          e.attach(r, i);
        }
      }
      function Mg(e, t, n, r) {
        let o = /* @__PURE__ */ new Set();
        for (let i = t; i <= n; i++) o.add(r(i, e.at(i)));
        return o;
      }
      var qa = class {
        kvMap = /* @__PURE__ */ new Map();
        _vMap = void 0;
        has(t) {
          return this.kvMap.has(t);
        }
        delete(t) {
          if (!this.has(t)) return false;
          let n = this.kvMap.get(t);
          return this._vMap !== void 0 && this._vMap.has(n) ? (this.kvMap.set(t, this._vMap.get(n)), this._vMap.delete(n)) : this.kvMap.delete(t), true;
        }
        get(t) {
          return this.kvMap.get(t);
        }
        set(t, n) {
          if (this.kvMap.has(t)) {
            let r = this.kvMap.get(t);
            this._vMap === void 0 && (this._vMap = /* @__PURE__ */ new Map());
            let o = this._vMap;
            for (; o.has(r); ) r = o.get(r);
            o.set(r, n);
          } else this.kvMap.set(t, n);
        }
        forEach(t) {
          for (let [n, r] of this.kvMap) if (t(r, n), this._vMap !== void 0) {
            let o = this._vMap;
            for (; o.has(r); ) r = o.get(r), t(r, n);
          }
        }
      };
      function me(e, t, n, r, o, i, s, a) {
        fn("NgControlFlow");
        let u = k(), c = _e(), l = Bt(c.consts, i);
        return Wa(u, c, e, t, n, r, o, l, 256, s, a), tf;
      }
      function tf(e, t, n, r, o, i, s, a) {
        return fn("NgControlFlow"), SI(e, t, n, r, o, i, s, a), tf;
      }
      function SI(e, t, n, r, o, i, s, a) {
        let u = k(), c = _e(), l = Bt(c.consts, i);
        Wa(u, c, e, t, n, r, o, l, 512, s, a);
      }
      function ye(e, t) {
        fn("NgControlFlow");
        let n = k(), r = _r(), o = n[r] !== nt ? n[r] : -1, i = o !== -1 ? Ka(n, Ee + o) : void 0, s = 0;
        if ($t(n, r, e)) {
          let a = M(null);
          try {
            if (i !== void 0 && Km(i, s), e !== -1) {
              let u = Ee + e, c = Ka(n, u), l = _d(n[A], u), d = Zm(c, l, n), h = eu(n, l, t, { dehydratedView: d });
              tu(c, h, s, Si(l, d));
            }
          } finally {
            M(a);
          }
        } else if (i !== void 0) {
          let a = qm(i, s);
          a !== void 0 && (a[pe] = t);
        }
      }
      var Dd = class {
        lContainer;
        $implicit;
        $index;
        constructor(t, n, r) {
          this.lContainer = t, this.$implicit = n, this.$index = r;
        }
        get $count() {
          return this.lContainer.length - he;
        }
      };
      function nf(e, t) {
        return t;
      }
      var Cd = class {
        hasEmptyBlock;
        trackByFn;
        liveCollection;
        constructor(t, n, r) {
          this.hasEmptyBlock = t, this.trackByFn = n, this.liveCollection = r;
        }
      };
      function Me(e, t, n, r, o, i, s, a, u, c, l, d, h) {
        fn("NgControlFlow");
        let f = k(), C = _e(), b = u !== void 0, S = k(), B = a ? s.bind(S[Ye][pe]) : s, Y = new Cd(b, B);
        S[Ee + e] = Y, Wa(f, C, e + 1, t, n, r, o, Bt(C.consts, i), 256), b && Wa(f, C, e + 2, u, c, l, d, Bt(C.consts, h), 512);
      }
      var Ed = class extends yd {
        lContainer;
        hostLView;
        templateTNode;
        operationsCounter = void 0;
        needsIndexUpdate = false;
        constructor(t, n, r) {
          super(), this.lContainer = t, this.hostLView = n, this.templateTNode = r;
        }
        get length() {
          return this.lContainer.length - he;
        }
        at(t) {
          return this.getLView(t)[pe].$implicit;
        }
        attach(t, n) {
          let r = n[no];
          this.needsIndexUpdate ||= t !== this.length, tu(this.lContainer, n, t, Si(this.templateTNode, r)), wI(this.lContainer, t);
        }
        detach(t) {
          return this.needsIndexUpdate ||= t !== this.length - 1, MI(this.lContainer, t), TI(this.lContainer, t);
        }
        create(t, n) {
          let r = ud(this.lContainer, this.templateTNode.tView.ssrId);
          return eu(this.hostLView, this.templateTNode, new Dd(this.lContainer, n, t), { dehydratedView: r });
        }
        destroy(t) {
          Xa(t[A], t);
        }
        updateValue(t, n) {
          this.getLView(t)[pe].$implicit = n;
        }
        reset() {
          this.needsIndexUpdate = false;
        }
        updateIndexes() {
          if (this.needsIndexUpdate) for (let t = 0; t < this.length; t++) this.getLView(t)[pe].$index = t;
        }
        getLView(t) {
          return AI(this.lContainer, t);
        }
      };
      function Te(e) {
        let t = M(null), n = Mt();
        try {
          let r = k(), o = r[A], i = r[n], s = n + 1, a = Ka(r, s);
          if (i.liveCollection === void 0) {
            let c = _d(o, s);
            i.liveCollection = new Ed(a, r, c);
          } else i.liveCollection.reset();
          let u = i.liveCollection;
          if (bI(u, e, i.trackByFn, t), u.updateIndexes(), i.hasEmptyBlock) {
            let c = _r(), l = u.length === 0;
            if ($t(r, c, l)) {
              let d = n + 2, h = Ka(r, d);
              if (l) {
                let f = _d(o, d), C = Zm(h, f, r), b = eu(r, f, void 0, { dehydratedView: C });
                tu(h, b, 0, Si(f, C));
              } else o.firstUpdatePass && o_(h), Km(h, 0);
            }
          }
        } finally {
          M(t);
        }
      }
      function Ka(e, t) {
        return e[t];
      }
      function wI(e, t) {
        if (e.length <= he) return;
        let n = he + t, r = e[n];
        r && sE(r);
      }
      function MI(e, t) {
        if (e.length <= he) return;
        let n = he + t, r = e[n];
        r && iE(r);
      }
      function TI(e, t) {
        return Mi(e, t);
      }
      function AI(e, t) {
        return qm(e, t);
      }
      function _d(e, t) {
        return aa(e, t);
      }
      function pn(e, t, n) {
        let r = k(), o = _r();
        if ($t(r, o, t)) {
          let i = _e(), s = ao();
          xm(s, r, e, t, r[fe], n);
        }
        return pn;
      }
      function Tg(e, t, n, r, o) {
        $d(t, e, n, o ? "class" : "style", r);
      }
      function g(e, t, n, r) {
        let o = k(), i = o[A], s = e + Ee, a = i.firstCreatePass ? ry(s, o, 2, t, OE, Ah(), n, r) : i.data[s];
        if (an(a)) {
          let u = o[wt].tracingService;
          if (u && u.componentCreate) {
            let c = i.data[a.directiveStart + a.componentOffset];
            return u.componentCreate(Jm(c), () => (Ag(e, t, o, a, r), g));
          }
        }
        return Ag(e, t, o, a, r), g;
      }
      function Ag(e, t, n, r, o) {
        if (km(r, n, e, t, py), ia(r)) {
          let i = n[A];
          Rm(i, n, r), lm(i, r, n);
        }
        o != null && Hd(n, r);
      }
      function m() {
        let e = _e(), t = Ne(), n = Fm(t);
        return e.firstCreatePass && oy(e, n), Il(n) && bl(), _l(), n.classesWithoutHost != null && iC(n) && Tg(e, n, k(), n.classesWithoutHost, true), n.stylesWithoutHost != null && sC(n) && Tg(e, n, k(), n.stylesWithoutHost, false), m;
      }
      function vt(e, t, n, r) {
        return g(e, t, n, r), m(), vt;
      }
      function E(e, t, n, r) {
        let o = k(), i = o[A], s = e + Ee, a = i.firstCreatePass ? A_(s, i, 2, t, n, r) : i.data[s];
        return km(a, o, e, t, py), r != null && Hd(o, a), E;
      }
      function I() {
        let e = Ne(), t = Fm(e);
        return Il(t) && bl(), _l(), I;
      }
      function Do(e, t, n, r) {
        return E(e, t, n, r), I(), Do;
      }
      var py = (e, t, n, r, o) => (va(true), pm(t[fe], r, Ol()));
      function Nt() {
        return k();
      }
      function q(e, t, n) {
        let r = k(), o = _e(), i = Ne();
        return hy(o, r, r[fe], i, e, t, n), q;
      }
      function hy(e, t, n, r, o, i, s) {
        let a = true, u = null;
        if ((r.type & 3 || s) && (u ??= _i(r, t, i), l_(r, e, t, s, n, o, i, u) && (a = false)), a) {
          let c = r.outputs?.[o], l = r.hostDirectiveOutputs?.[o];
          if (l && l.length) for (let d = 0; d < l.length; d += 2) {
            let h = l[d], f = l[d + 1];
            u ??= _i(r, t, i), Ba(r, t, h, f, o, u);
          }
          if (c && c.length) for (let d of c) u ??= _i(r, t, i), Ba(r, t, d, o, o, u);
        }
      }
      function ne(e = 1) {
        return Uh(e);
      }
      function su(e, t, n, r) {
        return rI(e, t, n, r), su;
      }
      function rf(e) {
        let t = k(), n = _e(), r = Nl();
        pa(r + 1);
        let o = Kd(n, r);
        if (e.dirty && _h(t) === ((o.metadata.flags & 2) === 2)) {
          if (o.matches === null) e.reset([]);
          else {
            let i = aI(t, r);
            e.reset(i, DC), e.notifyOnChanges();
          }
          return true;
        }
        return false;
      }
      function of() {
        return tI(k(), Nl());
      }
      function Sa(e, t) {
        return e << 17 | t << 2;
      }
      function Tr(e) {
        return e >> 17 & 32767;
      }
      function NI(e) {
        return (e & 2) == 2;
      }
      function RI(e, t) {
        return e & 131071 | t << 17;
      }
      function Id(e) {
        return e | 2;
      }
      function mo(e) {
        return (e & 131068) >> 2;
      }
      function ql(e, t) {
        return e & -131069 | t << 2;
      }
      function xI(e) {
        return (e & 1) === 1;
      }
      function bd(e) {
        return e | 1;
      }
      function OI(e, t, n, r, o, i) {
        let s = i ? t.classBindings : t.styleBindings, a = Tr(s), u = mo(s);
        e[r] = n;
        let c = false, l;
        if (Array.isArray(n)) {
          let d = n;
          l = d[1], (l === null || eo(d, l) > 0) && (c = true);
        } else l = n;
        if (o) if (u !== 0) {
          let h = Tr(e[a + 1]);
          e[r + 1] = Sa(h, a), h !== 0 && (e[h + 1] = ql(e[h + 1], r)), e[a + 1] = RI(e[a + 1], r);
        } else e[r + 1] = Sa(a, 0), a !== 0 && (e[a + 1] = ql(e[a + 1], r)), a = r;
        else e[r + 1] = Sa(u, 0), a === 0 ? a = r : e[u + 1] = ql(e[u + 1], r), u = r;
        c && (e[r + 1] = Id(e[r + 1])), Ng(e, l, r, true), Ng(e, l, r, false), kI(t, l, e, r, i), s = Sa(a, u), i ? t.classBindings = s : t.styleBindings = s;
      }
      function kI(e, t, n, r, o) {
        let i = o ? e.residualClasses : e.residualStyles;
        i != null && typeof t == "string" && eo(i, t) >= 0 && (n[r + 1] = bd(n[r + 1]));
      }
      function Ng(e, t, n, r) {
        let o = e[n + 1], i = t === null, s = r ? Tr(o) : mo(o), a = false;
        for (; s !== 0 && (a === false || i); ) {
          let u = e[s], c = e[s + 1];
          FI(u, t) && (a = true, e[s + 1] = r ? bd(c) : Id(c)), s = r ? Tr(c) : mo(c);
        }
        a && (e[n + 1] = r ? Id(o) : bd(o));
      }
      function FI(e, t) {
        return e === null || t == null || (Array.isArray(e) ? e[1] : e) === t ? true : Array.isArray(e) && typeof t == "string" ? eo(e, t) >= 0 : false;
      }
      function Li(e, t, n) {
        return gy(e, t, n, false), Li;
      }
      function Be(e, t) {
        return gy(e, t, null, true), Be;
      }
      function gy(e, t, n, r) {
        let o = k(), i = _e(), s = da(2);
        if (i.firstUpdatePass && LI(i, e, s, r), t !== nt && $t(o, s, t)) {
          let a = i.data[Mt()];
          HI(i, a, o, o[fe], e, o[s + 1] = $I(t, n), r, s);
        }
      }
      function PI(e, t) {
        return t >= e.expandoStartIndex;
      }
      function LI(e, t, n, r) {
        let o = e.data;
        if (o[n + 1] === null) {
          let i = o[Mt()], s = PI(e, n);
          GI(i, r) && t === null && !s && (t = false), t = VI(o, i, t, r), OI(o, i, t, n, s, r);
        }
      }
      function VI(e, t, n, r) {
        let o = Lh(e), i = r ? t.residualClasses : t.residualStyles;
        if (o === null) (r ? t.classBindings : t.styleBindings) === 0 && (n = Kl(null, e, t, n, r), n = Ni(n, t.attrs, r), i = null);
        else {
          let s = t.directiveStylingLast;
          if (s === -1 || e[s] !== o) if (n = Kl(o, e, t, n, r), i === null) {
            let u = jI(e, t, r);
            u !== void 0 && Array.isArray(u) && (u = Kl(null, e, t, u[1], r), u = Ni(u, t.attrs, r), BI(e, t, r, u));
          } else i = UI(e, t, r);
        }
        return i !== void 0 && (r ? t.residualClasses = i : t.residualStyles = i), n;
      }
      function jI(e, t, n) {
        let r = n ? t.classBindings : t.styleBindings;
        if (mo(r) !== 0) return e[Tr(r)];
      }
      function BI(e, t, n, r) {
        let o = n ? t.classBindings : t.styleBindings;
        e[Tr(o)] = r;
      }
      function UI(e, t, n) {
        let r, o = t.directiveEnd;
        for (let i = 1 + t.directiveStylingLast; i < o; i++) {
          let s = e[i].hostAttrs;
          r = Ni(r, s, n);
        }
        return Ni(r, t.attrs, n);
      }
      function Kl(e, t, n, r, o) {
        let i = null, s = n.directiveEnd, a = n.directiveStylingLast;
        for (a === -1 ? a = n.directiveStart : a++; a < s && (i = t[a], r = Ni(r, i.hostAttrs, o), i !== e); ) a++;
        return e !== null && (n.directiveStylingLast = a), r;
      }
      function Ni(e, t, n) {
        let r = n ? 1 : 2, o = -1;
        if (t !== null) for (let i = 0; i < t.length; i++) {
          let s = t[i];
          typeof s == "number" ? o = s : o === r && (Array.isArray(e) || (e = e === void 0 ? [] : ["", e]), fh(e, s, n ? true : t[++i]));
        }
        return e === void 0 ? null : e;
      }
      function HI(e, t, n, r, o, i, s, a) {
        if (!(t.type & 3)) return;
        let u = e.data, c = u[a + 1], l = xI(c) ? Rg(u, t, n, o, mo(c), s) : void 0;
        if (!Ya(l)) {
          Ya(i) || NI(c) && (i = Rg(u, null, n, o, a, s));
          let d = gl(Mt(), n);
          CE(r, s, d, o, i);
        }
      }
      function Rg(e, t, n, r, o, i) {
        let s = t === null, a;
        for (; o > 0; ) {
          let u = e[o], c = Array.isArray(u), l = c ? u[1] : u, d = l === null, h = n[o + 1];
          h === nt && (h = d ? ot : void 0);
          let f = d ? ra(h, r) : l === r ? h : void 0;
          if (c && !Ya(f) && (f = ra(u, r)), Ya(f) && (a = f, s)) return a;
          let C = e[o + 1];
          o = s ? Tr(C) : mo(C);
        }
        if (t !== null) {
          let u = i ? t.residualClasses : t.residualStyles;
          u != null && (a = ra(u, r));
        }
        return a;
      }
      function Ya(e) {
        return e !== void 0;
      }
      function $I(e, t) {
        return e == null || e === "" || (typeof t == "string" ? e = ho(e) + t : typeof e == "object" && (e = ni(ho(e)))), e;
      }
      function GI(e, t) {
        return (e.flags & (t ? 8 : 16)) !== 0;
      }
      function p(e, t = "") {
        let n = k(), r = _e(), o = e + Ee, i = r.firstCreatePass ? nu(r, o, 1, t, null) : r.data[o], s = zI(r, n, i, t);
        n[o] = s, ya() && Ld(r, n, s, i), so(i, false);
      }
      var zI = (e, t, n, r) => (va(true), OC(t[fe], r));
      function WI(e, t, n, r = "") {
        return $t(e, _r(), n) ? t + Vt(n) + r : nt;
      }
      function qI(e, t, n, r, o, i = "") {
        let s = Al(), a = ja(e, s, n, o);
        return da(2), a ? t + Vt(n) + r + Vt(o) + i : nt;
      }
      function KI(e, t, n, r, o, i, s, a, u, c = "") {
        let l = Al(), d = c_(e, l, n, o, s, u);
        return da(4), d ? t + Vt(n) + r + Vt(o) + i + Vt(s) + a + Vt(u) + c : nt;
      }
      function H(e) {
        return G("", e), H;
      }
      function G(e, t, n) {
        let r = k(), o = WI(r, e, t, n);
        return o !== nt && sf(r, Mt(), o), G;
      }
      function Dt(e, t, n, r, o) {
        let i = k(), s = qI(i, e, t, n, r, o);
        return s !== nt && sf(i, Mt(), s), Dt;
      }
      function au(e, t, n, r, o, i, s, a, u) {
        let c = k(), l = KI(c, e, t, n, r, o, i, s, a, u);
        return l !== nt && sf(c, Mt(), l), au;
      }
      function sf(e, t, n) {
        let r = gl(t, e);
        kC(e[fe], r, n);
      }
      function re(e, t, n) {
        Ia(t) && (t = t());
        let r = k(), o = _r();
        if ($t(r, o, t)) {
          let i = _e(), s = ao();
          xm(s, r, e, t, r[fe], n);
        }
        return re;
      }
      function ae(e, t) {
        let n = Ia(e);
        return n && e.set(t), n;
      }
      function oe(e, t) {
        let n = k(), r = _e(), o = Ne();
        return hy(r, n, n[fe], o, e, t), oe;
      }
      function xg(e, t, n) {
        let r = _e();
        r.firstCreatePass && my(t, r.data, r.blueprint, un(e), n);
      }
      function my(e, t, n, r, o) {
        if (e = Fe(e), Array.isArray(e)) for (let i = 0; i < e.length; i++) my(e[i], t, n, r, o);
        else {
          let i = _e(), s = k(), a = Ne(), u = lr(e) ? e : Fe(e.provide), c = ll(e), l = a.providerIndexes & 1048575, d = a.directiveStart, h = a.providerIndexes >> 20;
          if (lr(e) || !e.multi) {
            let f = new br(c, o, P, null), C = Zl(u, t, o ? l : l + h, d);
            C === -1 ? (Jl(ka(a, s), i, u), Yl(i, e, t.length), t.push(u), a.directiveStart++, a.directiveEnd++, o && (a.providerIndexes += 1048576), n.push(f), s.push(f)) : (n[C] = f, s[C] = f);
          } else {
            let f = Zl(u, t, l + h, d), C = Zl(u, t, l, l + h), b = f >= 0 && n[f], S = C >= 0 && n[C];
            if (o && !S || !o && !b) {
              Jl(ka(a, s), i, u);
              let B = QI(o ? ZI : YI, n.length, o, r, c, e);
              !o && S && (n[C].providerFactory = B), Yl(i, e, t.length, 0), t.push(u), a.directiveStart++, a.directiveEnd++, o && (a.providerIndexes += 1048576), n.push(B), s.push(B);
            } else {
              let B = yy(n[o ? C : f], c, !o && r);
              Yl(i, e, f > -1 ? f : C, B);
            }
            !o && r && S && n[C].componentProviders++;
          }
        }
      }
      function Yl(e, t, n, r) {
        let o = lr(t), i = yh(t);
        if (o || i) {
          let u = (i ? Fe(t.useClass) : t).prototype.ngOnDestroy;
          if (u) {
            let c = e.destroyHooks || (e.destroyHooks = []);
            if (!o && t.multi) {
              let l = c.indexOf(n);
              l === -1 ? c.push(n, [r, u]) : c[l + 1].push(r, u);
            } else c.push(n, u);
          }
        }
      }
      function yy(e, t, n) {
        return n && e.componentProviders++, e.multi.push(t) - 1;
      }
      function Zl(e, t, n, r) {
        for (let o = n; o < r; o++) if (t[o] === e) return o;
        return -1;
      }
      function YI(e, t, n, r, o) {
        return Sd(this.multi, []);
      }
      function ZI(e, t, n, r, o) {
        let i = this.multi, s;
        if (this.providerFactory) {
          let a = this.providerFactory.componentProviders, u = bi(r, r[A], this.providerFactory.index, o);
          s = u.slice(0, a), Sd(i, s);
          for (let c = a; c < u.length; c++) s.push(u[c]);
        } else s = [], Sd(i, s);
        return s;
      }
      function Sd(e, t) {
        for (let n = 0; n < e.length; n++) {
          let r = e[n];
          t.push(r());
        }
        return t;
      }
      function QI(e, t, n, r, o, i) {
        let s = new br(e, n, P, null);
        return s.multi = [], s.index = t, s.componentProviders = 0, yy(s, o, r && !n), s;
      }
      function Wt(e, t) {
        return (n) => {
          n.providersResolver = (r, o) => xg(r, o ? o(e) : e, false), t && (n.viewProvidersResolver = (r, o) => xg(r, o ? o(t) : t, true));
        };
      }
      function vy(e, t) {
        let n = e[t];
        return n === nt ? void 0 : n;
      }
      function XI(e, t, n, r, o, i) {
        let s = t + n;
        return $t(e, s, o) ? ey(e, s + 1, i ? r.call(i, o) : r(o)) : vy(e, s + 1);
      }
      function JI(e, t, n, r, o, i, s) {
        let a = t + n;
        return ja(e, a, o, i) ? ey(e, a + 2, s ? r.call(s, o, i) : r(o, i)) : vy(e, a + 2);
      }
      function j(e, t) {
        let n = _e(), r, o = e + Ee;
        n.firstCreatePass ? (r = eb(t, n.pipeRegistry), n.data[o] = r, r.onDestroy && (n.destroyHooks ??= []).push(o, r.onDestroy)) : r = n.data[o];
        let i = r.factory || (r.factory = Rn(r.type, true)), s, a = We(P);
        try {
          let u = Oa(false), c = i();
          return Oa(u), yl(n, k(), o, c), c;
        } finally {
          We(a);
        }
      }
      function eb(e, t) {
        if (t) for (let n = t.length - 1; n >= 0; n--) {
          let r = t[n];
          if (e === r.name) return r;
        }
      }
      function z(e, t, n) {
        let r = e + Ee, o = k(), i = ml(o, r);
        return Dy(o, r) ? XI(o, Tl(), t, i.transform, n, i) : i.transform(n);
      }
      function hn(e, t, n, r) {
        let o = e + Ee, i = k(), s = ml(i, o);
        return Dy(i, o) ? JI(i, Tl(), t, s.transform, n, r, s) : s.transform(n, r);
      }
      function Dy(e, t) {
        return e[A].data[t].pure;
      }
      var Cy = (() => {
        class e {
          applicationErrorHandler = v(yt);
          appRef = v(Hn);
          taskService = v(jn);
          ngZone = v(qe);
          zonelessEnabled = v(yi);
          tracing = v(dn, { optional: true });
          zoneIsDefined = typeof Zone < "u" && !!Zone.root.run;
          schedulerTickApplyArgs = [{ data: { __scheduler_tick__: true } }];
          subscriptions = new Se();
          innerNgZone = this.zoneIsDefined ? this.ngZone._inner ?? null : null;
          scheduleInRootZone = !this.zonelessEnabled && this.zoneIsDefined && (v(Vl, { optional: true }) ?? false);
          cancelScheduledCallback = null;
          useMicrotaskScheduler = false;
          runningTick = false;
          pendingRenderTaskId = null;
          constructor() {
            this.subscriptions.add(this.appRef.afterTick.subscribe(() => {
              let n = this.taskService.add();
              if (!this.runningTick && (this.cleanup(), !this.zonelessEnabled || this.appRef.includeAllTestViews)) {
                this.taskService.remove(n);
                return;
              }
              this.switchToMicrotaskScheduler(), this.taskService.remove(n);
            })), this.subscriptions.add(this.ngZone.onUnstable.subscribe(() => {
              this.runningTick || this.cleanup();
            }));
          }
          switchToMicrotaskScheduler() {
            this.ngZone.runOutsideAngular(() => {
              let n = this.taskService.add();
              this.useMicrotaskScheduler = true, queueMicrotask(() => {
                this.useMicrotaskScheduler = false, this.taskService.remove(n);
              });
            });
          }
          notify(n) {
            if (!this.zonelessEnabled && n === 5) return;
            switch (n) {
              case 0:
              case 2: {
                this.appRef.dirtyFlags |= 2;
                break;
              }
              case 3:
              case 4:
              case 5:
              case 1: {
                this.appRef.dirtyFlags |= 4;
                break;
              }
              case 6: {
                this.appRef.dirtyFlags |= 2;
                break;
              }
              case 12: {
                this.appRef.dirtyFlags |= 16;
                break;
              }
              case 13: {
                this.appRef.dirtyFlags |= 2;
                break;
              }
              case 11:
                break;
              default:
                this.appRef.dirtyFlags |= 8;
            }
            if (this.appRef.tracingSnapshot = this.tracing?.snapshot(this.appRef.tracingSnapshot) ?? null, !this.shouldScheduleTick()) return;
            let r = this.useMicrotaskScheduler ? zh : Fl;
            this.pendingRenderTaskId = this.taskService.add(), this.scheduleInRootZone ? this.cancelScheduledCallback = Zone.root.run(() => r(() => this.tick())) : this.cancelScheduledCallback = this.ngZone.runOutsideAngular(() => r(() => this.tick()));
          }
          shouldScheduleTick() {
            return !(this.appRef.destroyed || this.pendingRenderTaskId !== null || this.runningTick || this.appRef._runningTick || !this.zonelessEnabled && this.innerNgZone !== null && this.isInNgZone());
          }
          isInNgZone() {
            let n = Zone.current;
            for (; n; ) {
              if (n === this.innerNgZone) return true;
              n = n.parent;
            }
            return false;
          }
          tick() {
            if (this.runningTick || this.appRef.destroyed) return;
            if (this.appRef.dirtyFlags === 0) {
              this.cleanup();
              return;
            }
            !this.zonelessEnabled && this.appRef.dirtyFlags & 7 && (this.appRef.dirtyFlags |= 1);
            let n = this.taskService.add();
            try {
              this.ngZone.run(() => {
                this.runningTick = true, this.appRef._tick();
              }, void 0, this.schedulerTickApplyArgs);
            } catch (r) {
              this.applicationErrorHandler(r);
            } finally {
              this.taskService.remove(n), this.cleanup();
            }
          }
          ngOnDestroy() {
            this.subscriptions.unsubscribe(), this.cleanup();
          }
          cleanup() {
            if (this.runningTick = false, this.cancelScheduledCallback?.(), this.cancelScheduledCallback = null, this.pendingRenderTaskId !== null) {
              let n = this.pendingRenderTaskId;
              this.pendingRenderTaskId = null, this.taskService.remove(n);
            }
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      function Ey() {
        return [{ provide: xn, useExisting: Cy }, { provide: qe, useClass: ti }, { provide: yi, useValue: true }];
      }
      var af = (() => {
        class e {
          compileModuleSync(n) {
            return new za(n);
          }
          compileModuleAsync(n) {
            return Promise.resolve(this.compileModuleSync(n));
          }
          clearCache() {
          }
          clearCacheFor(n) {
          }
          getModuleId(n) {
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      function K(e, t) {
        return vs(e, t?.equal);
      }
      function $(e) {
        return wp(e);
      }
      var tb = (e) => e;
      function uf(e, t) {
        if (typeof e == "function") {
          let n = _c(e, tb, t?.equal);
          return _y(n, void 0, t?.set);
        } else {
          let n = _c(e.source, e.computation, e.equal);
          return _y(n, void 0, e.set);
        }
      }
      function _y(e, t, n) {
        let r = e[Ae], o = e;
        if (n !== void 0) {
          let i = (s) => Ic(r, s);
          o.set = (s) => n(s, i), o.update = (s) => n(s($(e)), i);
        } else o.set = (i) => Ic(r, i), o.update = (i) => Sp(r, i);
        return o.asReadonly = Da.bind(e), o;
      }
      function wy(e, t) {
        let n = Object.create(Lg);
        n.value = e, n.transformFn = t?.transform;
        function r() {
          if (bn(n), n.value === Za) {
            let o = null;
            throw new _(-950, o);
          }
          return n.value;
        }
        return r[Ae] = n, r;
      }
      var cu = class {
        attributeName;
        constructor(t) {
          this.attributeName = t;
        }
        __NG_ELEMENT_ID__ = () => xi(this.attributeName);
        toString() {
          return `HostAttributeToken ${this.attributeName}`;
        }
      };
      function lf(e) {
        return vb(e) ? e.default : e;
      }
      function vb(e) {
        return e && typeof e == "object" && "default" in e;
      }
      function Iy(e, t) {
        return wy(e, t);
      }
      function Db(e) {
        return wy(Za, e);
      }
      var ji = (Iy.required = Db, Iy);
      var Cb = 1e4;
      var ZV = Cb - 1e3;
      var Rt = /* @__PURE__ */ (() => {
        class e {
          static __NG_ELEMENT_ID__ = Eb;
        }
        return e;
      })();
      function Eb(e) {
        return _b(Ne(), k(), (e & 16) === 16);
      }
      function _b(e, t, n) {
        if (an(e) && !n) {
          let r = ht(e.index, t);
          return new Bn(r, r);
        } else if (e.type & 175) {
          let r = t[Ye];
          return new Bn(r, t);
        }
        return null;
      }
      var cf = new w("");
      var Ib = new w("");
      function Vi(e) {
        return !e.moduleRef;
      }
      function bb(e) {
        let t = Vi(e) ? e.r3Injector : e.moduleRef.injector, n = t.get(qe);
        return n.run(() => {
          Vi(e) ? e.r3Injector.resolveInjectorInitializers() : e.moduleRef.resolveInjectorInitializers();
          let r = t.get(yt), o;
          if (n.runOutsideAngular(() => {
            o = n.onError.subscribe({ next: r });
          }), Vi(e)) {
            let i = () => t.destroy(), s = e.platformInjector.get(cf);
            s.add(i), t.onDestroy(() => {
              o.unsubscribe(), s.delete(i);
            });
          } else {
            let i = () => e.moduleRef.destroy(), s = e.platformInjector.get(cf);
            s.add(i), e.moduleRef.onDestroy(() => {
              Ii(e.allPlatformModules, e.moduleRef), o.unsubscribe(), s.delete(i);
            });
          }
          return wb(r, n, () => {
            let i = t.get(jn), s = i.add(), a = t.get(Qd);
            return a.runInitializers(), a.donePromise.then(() => {
              if (!t.get(Ib, true)) return Vi(e) ? t.get(Hn) : (e.allPlatformModules.push(e.moduleRef), e.moduleRef);
              if (Vi(e)) {
                let c = t.get(Hn);
                return e.rootComponent !== void 0 && c.bootstrap(e.rootComponent), c;
              } else return Sb?.(e.moduleRef, e.allPlatformModules), e.moduleRef;
            }).finally(() => {
              i.remove(s);
            });
          });
        });
      }
      var Sb;
      function wb(e, t, n) {
        try {
          let r = n();
          return Un(r) ? r.catch((o) => {
            throw t.runOutsideAngular(() => e(o)), o;
          }) : r;
        } catch (r) {
          throw t.runOutsideAngular(() => e(r)), r;
        }
      }
      var uu = null;
      function Mb(e = [], t) {
        return Pe.create({ name: t, providers: [{ provide: ai, useValue: "platform" }, { provide: cf, useValue: /* @__PURE__ */ new Set([() => uu = null]) }, ...e] });
      }
      function Tb(e = []) {
        if (uu) return uu;
        let t = Mb(e);
        return uu = t, fy(), Ab(t), t;
      }
      function Ab(e) {
        let t = e.get(Ca, null);
        Le(e, () => {
          t?.forEach((n) => n());
        });
      }
      function My(e) {
        let { rootComponent: t, appProviders: n, platformProviders: r, platformRef: o } = e;
        te(Z.BootstrapApplicationStart);
        try {
          let i = o?.injector ?? Tb(r), s = [Ey(), Zh, ...n || []], a = new Ai({ providers: s, parent: i, debugName: "", runEnvironmentInitializers: false });
          return bb({ r3Injector: a.injector, platformInjector: i, rootComponent: t });
        } catch (i) {
          return Promise.reject(i);
        } finally {
          te(Z.BootstrapApplicationEnd);
        }
      }
      function Or(e) {
        return typeof e == "boolean" ? e : e != null && e !== "false";
      }
      var Ty = null;
      function Ct() {
        return Ty;
      }
      function df(e) {
        Ty ??= e;
      }
      var Bi = class {
      };
      var kr = (() => {
        class e {
          historyGo(n) {
            throw new Error("");
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = W({ token: e, factory: () => v(Ay), providedIn: "platform" });
        }
        return e;
      })();
      var Ay = (() => {
        class e extends kr {
          _location;
          _history;
          _doc = v(Ie);
          constructor() {
            super(), this._location = window.location, this._history = window.history;
          }
          getBaseHrefFromDOM() {
            return Ct().getBaseHref(this._doc);
          }
          onPopState(n) {
            let r = Ct().getGlobalEventTarget(this._doc, "window");
            return r.addEventListener("popstate", n, false), () => r.removeEventListener("popstate", n);
          }
          onHashChange(n) {
            let r = Ct().getGlobalEventTarget(this._doc, "window");
            return r.addEventListener("hashchange", n, false), () => r.removeEventListener("hashchange", n);
          }
          get href() {
            return this._location.href;
          }
          get protocol() {
            return this._location.protocol;
          }
          get hostname() {
            return this._location.hostname;
          }
          get port() {
            return this._location.port;
          }
          get pathname() {
            return this._location.pathname;
          }
          get search() {
            return this._location.search;
          }
          get hash() {
            return this._location.hash;
          }
          set pathname(n) {
            this._location.pathname = n;
          }
          pushState(n, r, o) {
            this._history.pushState(n, r, o);
          }
          replaceState(n, r, o) {
            this._history.replaceState(n, r, o);
          }
          forward() {
            this._history.forward();
          }
          back() {
            this._history.back();
          }
          historyGo(n = 0) {
            this._history.go(n);
          }
          getState() {
            return this._history.state;
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = W({ token: e, factory: () => new e(), providedIn: "platform" });
        }
        return e;
      })();
      function lu(e, t) {
        return e ? t ? e.endsWith("/") ? t.startsWith("/") ? e + t.slice(1) : e + t : t.startsWith("/") ? e + t : `${e}/${t}` : e : t;
      }
      function Ny(e) {
        let t = e.search(/#|\?|$/);
        return e[t - 1] === "/" ? e.slice(0, t - 1) + e.slice(t) : e;
      }
      function xt(e) {
        return e && e[0] !== "?" ? `?${e}` : e;
      }
      var qt = (() => {
        class e {
          historyGo(n) {
            throw new Error("");
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = W({ token: e, factory: () => v(xy), providedIn: "root" });
        }
        return e;
      })();
      var ff = new w("");
      var xy = (() => {
        class e extends qt {
          _platformLocation;
          _baseHref;
          _removeListenerFns = [];
          constructor(n, r) {
            super(), this._platformLocation = n, this._baseHref = r ?? this._platformLocation.getBaseHrefFromDOM() ?? v(Ie).location?.origin ?? "";
          }
          ngOnDestroy() {
            for (; this._removeListenerFns.length; ) this._removeListenerFns.pop()();
          }
          onPopState(n) {
            this._removeListenerFns.push(this._platformLocation.onPopState(n), this._platformLocation.onHashChange(n));
          }
          getBaseHref() {
            return this._baseHref;
          }
          prepareExternalUrl(n) {
            return lu(this._baseHref, n);
          }
          path(n = false) {
            let r = this._platformLocation.pathname + xt(this._platformLocation.search), o = this._platformLocation.hash;
            return o && n ? `${r}${o}` : r;
          }
          pushState(n, r, o, i) {
            let s = this.prepareExternalUrl(o + xt(i));
            this._platformLocation.pushState(n, r, s);
          }
          replaceState(n, r, o, i) {
            let s = this.prepareExternalUrl(o + xt(i));
            this._platformLocation.replaceState(n, r, s);
          }
          forward() {
            this._platformLocation.forward();
          }
          back() {
            this._platformLocation.back();
          }
          getState() {
            return this._platformLocation.getState();
          }
          historyGo(n = 0) {
            this._platformLocation.historyGo?.(n);
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(kr), O(ff, 8));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac, providedIn: "root" });
        }
        return e;
      })();
      var Fr = (() => {
        class e {
          _subject = new le();
          _basePath;
          _locationStrategy;
          _urlChangeListeners = [];
          _urlChangeSubscription = null;
          constructor(n) {
            this._locationStrategy = n;
            let r = this._locationStrategy.getBaseHref();
            this._basePath = xb(Ny(Ry(r))), this._locationStrategy.onPopState((o) => {
              let i = { url: this.path(true), pop: true, state: o.state, type: o.type };
              o.hasUAVisualTransition && (i.hasUAVisualTransition = true), this._subject.next(i);
            });
          }
          ngOnDestroy() {
            this._urlChangeSubscription?.unsubscribe(), this._urlChangeListeners = [];
          }
          path(n = false) {
            return this.normalize(this._locationStrategy.path(n));
          }
          getState() {
            return this._locationStrategy.getState();
          }
          isCurrentPathEqualTo(n, r = "") {
            return this.path() == this.normalize(n + xt(r));
          }
          normalize(n) {
            return e.stripTrailingSlash(Rb(this._basePath, Ry(n)));
          }
          prepareExternalUrl(n) {
            return n && n[0] !== "/" && (n = "/" + n), this._locationStrategy.prepareExternalUrl(n);
          }
          go(n, r = "", o = null) {
            this._locationStrategy.pushState(o, "", n, r), this._notifyUrlChangeListeners(this.prepareExternalUrl(n + xt(r)), o);
          }
          replaceState(n, r = "", o = null) {
            this._locationStrategy.replaceState(o, "", n, r), this._notifyUrlChangeListeners(this.prepareExternalUrl(n + xt(r)), o);
          }
          forward() {
            this._locationStrategy.forward();
          }
          back() {
            this._locationStrategy.back();
          }
          historyGo(n = 0) {
            this._locationStrategy.historyGo?.(n);
          }
          onUrlChange(n) {
            return this._urlChangeListeners.push(n), this._urlChangeSubscription ??= this.subscribe((r) => {
              this._notifyUrlChangeListeners(r.url, r.state);
            }), () => {
              let r = this._urlChangeListeners.indexOf(n);
              this._urlChangeListeners.splice(r, 1), this._urlChangeListeners.length === 0 && (this._urlChangeSubscription?.unsubscribe(), this._urlChangeSubscription = null);
            };
          }
          _notifyUrlChangeListeners(n = "", r) {
            this._urlChangeListeners.forEach((o) => o(n, r));
          }
          subscribe(n, r, o) {
            return this._subject.subscribe({ next: n, error: r ?? void 0, complete: o ?? void 0 });
          }
          static normalizeQueryParams = xt;
          static joinWithSlash = lu;
          static stripTrailingSlash = Ny;
          static \u0275fac = function(r) {
            return new (r || e)(O(qt));
          };
          static \u0275prov = W({ token: e, factory: () => Nb(), providedIn: "root" });
        }
        return e;
      })();
      function Nb() {
        return new Fr(O(qt));
      }
      function Rb(e, t) {
        if (!e || !t.startsWith(e)) return t;
        let n = t.substring(e.length);
        return n === "" || ["/", ";", "?", "#"].includes(n[0]) ? n : t;
      }
      function Ry(e) {
        return e.replace(/\/index\.html$/, "");
      }
      function xb(e) {
        if (new RegExp("^(https?:)?//").test(e)) {
          let [, n] = e.split(/\/\/[^\/]+/);
          return n;
        }
        return e;
      }
      var gf = (() => {
        class e extends qt {
          _platformLocation;
          _baseHref = "";
          _removeListenerFns = [];
          constructor(n, r) {
            super(), this._platformLocation = n, r != null && (this._baseHref = r);
          }
          ngOnDestroy() {
            for (; this._removeListenerFns.length; ) this._removeListenerFns.pop()();
          }
          onPopState(n) {
            this._removeListenerFns.push(this._platformLocation.onPopState(n), this._platformLocation.onHashChange(n));
          }
          getBaseHref() {
            return this._baseHref;
          }
          path(n = false) {
            let r = this._platformLocation.hash ?? "#";
            return r.length > 0 ? r.substring(1) : r;
          }
          prepareExternalUrl(n) {
            let r = lu(this._baseHref, n);
            return r.length > 0 ? "#" + r : r;
          }
          pushState(n, r, o, i) {
            let s = this.prepareExternalUrl(o + xt(i)) || this._platformLocation.pathname;
            this._platformLocation.pushState(n, r, s);
          }
          replaceState(n, r, o, i) {
            let s = this.prepareExternalUrl(o + xt(i)) || this._platformLocation.pathname;
            this._platformLocation.replaceState(n, r, s);
          }
          forward() {
            this._platformLocation.forward();
          }
          back() {
            this._platformLocation.back();
          }
          getState() {
            return this._platformLocation.getState();
          }
          historyGo(n = 0) {
            this._platformLocation.historyGo?.(n);
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(kr), O(ff, 8));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      var mf = (function(e) {
        return e[e.Decimal = 0] = "Decimal", e[e.Percent = 1] = "Percent", e[e.Currency = 2] = "Currency", e[e.Scientific = 3] = "Scientific", e;
      })(mf || {});
      var Ot = { Decimal: 0, Group: 1, List: 2, PercentSign: 3, PlusSign: 4, MinusSign: 5, Exponential: 6, SuperscriptingExponent: 7, PerMille: 8, Infinity: 9, NaN: 10, TimeSeparator: 11, CurrencyDecimal: 12, CurrencyGroup: 13 };
      function Co(e, t) {
        let n = ru(e), r = n[vo.NumberSymbols][t];
        if (typeof r > "u") {
          if (t === Ot.CurrencyDecimal) return n[vo.NumberSymbols][Ot.Decimal];
          if (t === Ot.CurrencyGroup) return n[vo.NumberSymbols][Ot.Group];
        }
        return r;
      }
      function ky(e, t) {
        return ru(e)[vo.NumberFormats][t];
      }
      var Ob = /^(\d+)?\.((\d+)(-(\d+))?)?$/;
      var Oy = 22;
      var du = ".";
      var Ui = "0";
      var kb = ";";
      var Fb = ",";
      var pf = "#";
      function Pb(e, t, n, r, o, i, s = false) {
        let a = "", u = false;
        if (!isFinite(e)) a = Co(n, Number.isNaN(e) ? Ot.NaN : Ot.Infinity);
        else {
          let c = jb(e);
          s && (c = Vb(c));
          let l = t.minInt, d = t.minFrac, h = t.maxFrac;
          if (i) {
            let Y = i.match(Ob);
            if (Y === null) throw new _(2306, false);
            let Xe = Y[1], fc = Y[3], hp = Y[5];
            Xe != null && (l = hf(Xe)), fc != null && (d = hf(fc)), hp != null ? h = hf(hp) : fc != null && d > h && (h = d);
            let pc = 100;
            if (l > pc || d > pc || h > pc) throw new _(2306, false);
          }
          Bb(c, d, h);
          let f = c.digits, C = c.integerLen, b = c.exponent, S = [];
          for (u = f.every((Y) => !Y); C < l; C++) f.unshift(0);
          for (; C < 0; C++) f.unshift(0);
          C > 0 ? S = f.splice(C, f.length) : (S = f, f = [0]);
          let B = [];
          for (f.length >= t.lgSize && B.unshift(f.splice(-t.lgSize, f.length).join("")); f.length > t.gSize; ) B.unshift(f.splice(-t.gSize, f.length).join(""));
          f.length && B.unshift(f.join("")), a = B.join(Co(n, r)), S.length && (a += Co(n, o) + S.join("")), b && (a += Co(n, Ot.Exponential) + "+" + b);
        }
        return e < 0 && !u ? a = t.negPre + a + t.negSuf : a = t.posPre + a + t.posSuf, a;
      }
      function Fy(e, t, n) {
        let r = ky(t, mf.Decimal), o = Lb(r, Co(t, Ot.MinusSign));
        return Pb(e, o, t, Ot.Group, Ot.Decimal, n);
      }
      function Lb(e, t = "-") {
        let n = { minInt: 1, minFrac: 0, maxFrac: 0, posPre: "", posSuf: "", negPre: "", negSuf: "", gSize: 0, lgSize: 0 }, r = e.split(kb), o = r[0], i = r[1], s = o.indexOf(du) !== -1 ? o.split(du) : [o.substring(0, o.lastIndexOf(Ui) + 1), o.substring(o.lastIndexOf(Ui) + 1)], a = s[0], u = s[1] || "";
        n.posPre = a.substring(0, a.indexOf(pf));
        for (let l = 0; l < u.length; l++) {
          let d = u.charAt(l);
          d === Ui ? n.minFrac = n.maxFrac = l + 1 : d === pf ? n.maxFrac = l + 1 : n.posSuf += d;
        }
        let c = a.split(Fb);
        if (n.gSize = c[1] ? c[1].length : 0, n.lgSize = c[2] || c[1] ? (c[2] || c[1]).length : 0, i) {
          let l = o.length - n.posPre.length - n.posSuf.length, d = i.indexOf(pf);
          n.negPre = i.substring(0, d).replace(/'/g, ""), n.negSuf = i.slice(d + l).replace(/'/g, "");
        } else n.negPre = t + n.posPre, n.negSuf = n.posSuf;
        return n;
      }
      function Vb(e) {
        if (e.digits[0] === 0) return e;
        let t = e.digits.length - e.integerLen;
        return e.exponent ? e.exponent += 2 : (t === 0 ? e.digits.push(0, 0) : t === 1 && e.digits.push(0), e.integerLen += 2), e;
      }
      function jb(e) {
        let t = Math.abs(e) + "", n = 0, r, o, i, s, a;
        for ((o = t.indexOf(du)) > -1 && (t = t.replace(du, "")), (i = t.search(/e/i)) > 0 ? (o < 0 && (o = i), o += +t.slice(i + 1), t = t.substring(0, i)) : o < 0 && (o = t.length), i = 0; t.charAt(i) === Ui; i++) ;
        if (i === (a = t.length)) r = [0], o = 1;
        else {
          for (a--; t.charAt(a) === Ui; ) a--;
          for (o -= i, r = [], s = 0; i <= a; i++, s++) r[s] = Number(t.charAt(i));
        }
        return o > Oy && (r = r.splice(0, Oy - 1), n = o - 1, o = 1), { digits: r, exponent: n, integerLen: o };
      }
      function Bb(e, t, n) {
        if (t > n) throw new _(2307, false);
        let r = e.digits, o = r.length - e.integerLen, i = Math.min(Math.max(t, o), n), s = i + e.integerLen, a = r[s];
        if (s > 0) {
          r.splice(Math.max(e.integerLen, s));
          for (let d = s; d < r.length; d++) r[d] = 0;
        } else {
          o = Math.max(0, o), e.integerLen = 1, r.length = Math.max(1, s = i + 1), r[0] = 0;
          for (let d = 1; d < s; d++) r[d] = 0;
        }
        if (a >= 5) if (s - 1 < 0) {
          for (let d = 0; d > s; d--) r.unshift(0), e.integerLen++;
          r.unshift(1), e.integerLen++;
        } else r[s - 1]++;
        for (; o < Math.max(0, i); o++) r.push(0);
        let u = i !== 0, c = t + e.integerLen, l = r.reduceRight(function(d, h, f, C) {
          return h = h + d, C[f] = h < 10 ? h : h - 10, u && (C[f] === 0 && f >= c ? C.pop() : u = false), h >= 10 ? 1 : 0;
        }, 0);
        l && (r.unshift(l), e.integerLen++);
      }
      function hf(e) {
        let t = parseInt(e);
        if (isNaN(t)) throw new _(2305, false);
        return t;
      }
      function Ub(e, t) {
        return new _(2100, false);
      }
      var kt = (() => {
        class e {
          _locale;
          constructor(n) {
            this._locale = n;
          }
          transform(n, r, o) {
            if (!Hb(n)) return null;
            o ||= this._locale;
            try {
              let i = $b(n);
              return Fy(i, o, r);
            } catch (i) {
              throw Ub(e, i.message);
            }
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(Fi, 16));
          };
          static \u0275pipe = Zd({ name: "number", type: e, pure: true });
        }
        return e;
      })();
      function Hb(e) {
        return !(e == null || e === "" || e !== e);
      }
      function $b(e) {
        if (typeof e == "string" && !isNaN(Number(e) - parseFloat(e))) return Number(e);
        if (typeof e != "number") throw new _(2309, false);
        return e;
      }
      function yf(e, t) {
        t = encodeURIComponent(t);
        for (let n of e.split(";")) {
          let r = n.indexOf("="), [o, i] = r == -1 ? [n, ""] : [n.slice(0, r), n.slice(r + 1)];
          if (o.trim() !== t) continue;
          let s = i;
          try {
            s = decodeURIComponent(i);
          } catch {
          }
          return s.length > 1 && s[0] === '"' && s[s.length - 1] === '"' && (s = s.slice(1, -1)), s;
        }
        return null;
      }
      var Py = "browser";
      var Hi = class {
        _doc;
        constructor(t) {
          this._doc = t;
        }
        manager;
      };
      var fu = (() => {
        class e extends Hi {
          constructor(n) {
            super(n);
          }
          supports(n) {
            return true;
          }
          addEventListener(n, r, o, i) {
            return n.addEventListener(r, o, i), () => this.removeEventListener(n, r, o, i);
          }
          removeEventListener(n, r, o, i) {
            return n.removeEventListener(r, o, i);
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(Ie));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      var gu = new w("");
      var Ef = (() => {
        class e {
          _zone;
          _plugins;
          _eventNameToPlugin = /* @__PURE__ */ new Map();
          constructor(n, r) {
            this._zone = r, n.forEach((s) => {
              s.manager = this;
            });
            let o = n.filter((s) => !(s instanceof fu));
            this._plugins = o.slice().reverse();
            let i = n.find((s) => s instanceof fu);
            i && this._plugins.push(i);
          }
          addEventListener(n, r, o, i) {
            return this._findPluginFor(r).addEventListener(n, r, o, i);
          }
          getZone() {
            return this._zone;
          }
          _findPluginFor(n) {
            let r = this._eventNameToPlugin.get(n);
            if (r) return r;
            if (r = this._plugins.find((i) => i.supports(n)), !r) throw new _(-5101, false);
            return this._eventNameToPlugin.set(n, r), r;
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(gu), O(qe));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      var vf = "ng-app-id";
      function Ly(e) {
        for (let t of e) t.remove();
      }
      function Vy(e, t) {
        let n = t.createElement("style");
        return n.textContent = e, n;
      }
      function Kb(e, t, n, r) {
        let o = e.head?.querySelectorAll(`style[${vf}="${t}"],link[${vf}="${t}"]`);
        if (!o || o.length === 0) return false;
        for (let i of o) i.removeAttribute(vf), i instanceof HTMLLinkElement ? r.set(i.href.slice(i.href.lastIndexOf("/") + 1), { usage: 0, elements: [i] }) : i.textContent && n.set(i.textContent, { usage: 0, elements: [i] });
        return true;
      }
      function Cf(e, t) {
        let n = t.createElement("link");
        return n.setAttribute("rel", "stylesheet"), n.setAttribute("href", e), n;
      }
      var _f = (() => {
        class e {
          doc;
          appId;
          nonce;
          inline = /* @__PURE__ */ new Map();
          external = /* @__PURE__ */ new Map();
          hosts = /* @__PURE__ */ new Set();
          constructor(n, r, o, i = {}) {
            this.doc = n, this.appId = r, this.nonce = o, Kb(n, r, this.inline, this.external) && this.hosts.add(n.head);
          }
          addStyles(n, r) {
            for (let o of n) this.addUsage(o, this.inline, Vy);
            r?.forEach((o) => this.addUsage(o, this.external, Cf));
          }
          removeStyles(n, r) {
            for (let o of n) this.removeUsage(o, this.inline);
            r?.forEach((o) => this.removeUsage(o, this.external));
          }
          addUsage(n, r, o) {
            let i = r.get(n);
            i ? i.usage++ : r.set(n, { usage: 1, elements: [...this.hosts].map((s) => this.addElement(s, o(n, this.doc))) });
          }
          removeUsage(n, r) {
            let o = r.get(n);
            o && (o.usage--, o.usage <= 0 && (Ly(o.elements), r.delete(n)));
          }
          ngOnDestroy() {
            for (let [, { elements: n }] of [...this.inline, ...this.external]) Ly(n);
            this.hosts.clear();
          }
          addHost(n) {
            if (!this.hosts.has(n)) {
              this.hosts.add(n);
              for (let [r, { elements: o }] of this.inline) o.push(this.addElement(n, Vy(r, this.doc)));
              for (let [r, { elements: o }] of this.external) o.push(this.addElement(n, Cf(r, this.doc)));
            }
          }
          removeHost(n) {
            this.hosts.delete(n);
            for (let r of [...this.inline.values(), ...this.external.values()]) {
              let o = [];
              for (let i of r.elements) i.parentNode === n ? i.remove() : o.push(i);
              r.elements = o;
            }
          }
          addElement(n, r) {
            return this.nonce && r.setAttribute("nonce", this.nonce), n.appendChild(r);
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(Ie), O(hi), O(Ea, 8), O(gi));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      var Df = { svg: "http://www.w3.org/2000/svg", xhtml: "http://www.w3.org/1999/xhtml", xlink: "http://www.w3.org/1999/xlink", xml: "http://www.w3.org/XML/1998/namespace", xmlns: "http://www.w3.org/2000/xmlns/", math: "http://www.w3.org/1998/Math/MathML" };
      var If = /%COMP%/g;
      var By = "%COMP%";
      var Yb = `_nghost-${By}`;
      var Zb = `_ngcontent-${By}`;
      var Qb = true;
      var Xb = new w("", { factory: () => Qb });
      var Jb = new w("");
      function eS(e) {
        return Zb.replace(If, e);
      }
      function tS(e) {
        return Yb.replace(If, e);
      }
      function Uy(e, t) {
        return t.map((n) => n.replace(If, e));
      }
      var bf = (() => {
        class e {
          eventManager;
          sharedStylesHost;
          appId;
          removeStylesOnCompDestroy;
          doc;
          ngZone;
          nonce;
          tracingService;
          rendererByCompId = /* @__PURE__ */ new Map();
          defaultRenderer;
          cssVarNamespace;
          constructor(n, r, o, i, s, a, u = null, c = null, l = null) {
            this.eventManager = n, this.sharedStylesHost = r, this.appId = o, this.removeStylesOnCompDestroy = i, this.doc = s, this.ngZone = a, this.nonce = u, this.tracingService = c, this.cssVarNamespace = l ?? "", this.defaultRenderer = new $i(n, s, a, this.tracingService, this.cssVarNamespace);
          }
          createRenderer(n, r) {
            if (!n || !r) return this.defaultRenderer;
            let o = this.getOrCreateRenderer(n, r);
            return o instanceof hu ? o.applyToHost(n) : o instanceof Gi && o.applyStyles(), o;
          }
          getOrCreateRenderer(n, r) {
            let o = this.rendererByCompId, i = o.get(r.id);
            if (!i) {
              let s = this.doc, a = this.ngZone, u = this.eventManager, c = this.sharedStylesHost, l = this.removeStylesOnCompDestroy, d = this.tracingService;
              switch (r.encapsulation) {
                case At.Emulated:
                  i = new hu(u, c, r, this.appId, l, s, a, d, this.cssVarNamespace);
                  break;
                case At.ShadowDom:
                  return new pu(u, n, r, s, a, this.nonce, d, this.cssVarNamespace, c);
                case At.ExperimentalIsolatedShadowDom:
                  return new pu(u, n, r, s, a, this.nonce, d, this.cssVarNamespace);
                default:
                  i = new Gi(u, c, r, l, s, a, d, this.cssVarNamespace);
                  break;
              }
              o.set(r.id, i);
            }
            return i;
          }
          ngOnDestroy() {
            this.rendererByCompId.clear();
          }
          componentReplaced(n) {
            this.rendererByCompId.delete(n);
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(Ef), O(Ar), O(hi), O(Xb), O(Ie), O(qe), O(Ea), O(dn, 8), O(Jb, 8));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      var $i = class {
        eventManager;
        doc;
        ngZone;
        tracingService;
        cssVarNamespace;
        data = /* @__PURE__ */ Object.create(null);
        throwOnSyntheticProps = true;
        constructor(t, n, r, o, i = "") {
          this.eventManager = t, this.doc = n, this.ngZone = r, this.tracingService = o, this.cssVarNamespace = i;
        }
        destroy() {
        }
        destroyNode = null;
        createElement(t, n) {
          return n ? this.doc.createElementNS(Df[n] || n, t) : this.doc.createElement(t);
        }
        createComment(t) {
          return this.doc.createComment(t);
        }
        createText(t) {
          return this.doc.createTextNode(t);
        }
        appendChild(t, n) {
          (jy(t) ? t.content : t).appendChild(n);
        }
        insertBefore(t, n, r) {
          if (t) {
            let o = jy(t) ? t.content : t;
            if (r != null && r.parentNode !== o) throw new _(-5106, false);
            o.insertBefore(n, r);
          }
        }
        removeChild(t, n) {
          n.remove();
        }
        selectRootElement(t, n) {
          let r = typeof t == "string" ? this.doc.querySelector(t) : t;
          if (!r) throw new _(-5104, false);
          return n || (r.textContent = ""), r;
        }
        parentNode(t) {
          return t.parentNode;
        }
        nextSibling(t) {
          return t.nextSibling;
        }
        setAttribute(t, n, r, o) {
          if (o) {
            n = o + ":" + n;
            let i = Df[o];
            i ? t.setAttributeNS(i, n, r) : t.setAttribute(n, r);
          } else t.setAttribute(n, r);
        }
        removeAttribute(t, n, r) {
          if (r) {
            let o = Df[r];
            o ? t.removeAttributeNS(o, n) : t.removeAttribute(`${r}:${n}`);
          } else t.removeAttribute(n);
        }
        addClass(t, n) {
          t.classList.add(n);
        }
        removeClass(t, n) {
          t.classList.remove(n);
        }
        setStyle(t, n, r, o) {
          let i = n.startsWith("--");
          i && (n = n.replace("%NS%", this.cssVarNamespace)), i || o & (Ht.DashCase | Ht.Important) ? t.style.setProperty(n, r, o & Ht.Important ? "important" : "") : t.style[n] = r;
        }
        removeStyle(t, n, r) {
          let o = n.startsWith("--");
          o && (n = n.replace("%NS%", this.cssVarNamespace)), o || r & Ht.DashCase ? t.style.removeProperty(n) : t.style[n] = "";
        }
        setProperty(t, n, r) {
          t != null && (t[n] = r);
        }
        setValue(t, n) {
          t.nodeValue = n;
        }
        listen(t, n, r, o) {
          if (typeof t == "string" && (t = Ct().getGlobalEventTarget(this.doc, t), !t)) throw new _(-5102, false);
          let i = this.decoratePreventDefault(r);
          return this.tracingService?.wrapEventListener && (i = this.tracingService.wrapEventListener(t, n, i)), this.eventManager.addEventListener(t, n, i, o);
        }
        decoratePreventDefault(t) {
          return (n) => {
            if (n === "__ngUnwrap__") return t;
            t(n) === false && n.preventDefault();
          };
        }
      };
      function jy(e) {
        return e.tagName === "TEMPLATE" && e.content !== void 0;
      }
      var pu = class extends $i {
        hostEl;
        sharedStylesHost;
        shadowRoot;
        constructor(t, n, r, o, i, s, a, u, c) {
          super(t, o, i, a, u), this.hostEl = n, this.sharedStylesHost = c, this.shadowRoot = n.attachShadow({ mode: "open" }), this.sharedStylesHost && this.sharedStylesHost.addHost(this.shadowRoot);
          let l = r.styles;
          l = Uy(r.id, l).map((h) => h.replace(/%NS%/g, u));
          for (let h of l) {
            let f = document.createElement("style");
            s && f.setAttribute("nonce", s), f.textContent = h, this.shadowRoot.appendChild(f);
          }
          let d = r.getExternalStyles?.();
          if (d) for (let h of d) {
            let f = Cf(h, o);
            s && f.setAttribute("nonce", s), this.shadowRoot.appendChild(f);
          }
        }
        nodeOrShadowRoot(t) {
          return t === this.hostEl ? this.shadowRoot : t;
        }
        appendChild(t, n) {
          return super.appendChild(this.nodeOrShadowRoot(t), n);
        }
        insertBefore(t, n, r) {
          return super.insertBefore(this.nodeOrShadowRoot(t), n, r);
        }
        removeChild(t, n) {
          return super.removeChild(null, n);
        }
        parentNode(t) {
          return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(t)));
        }
        destroy() {
          this.sharedStylesHost && this.sharedStylesHost.removeHost(this.shadowRoot);
        }
      };
      var Gi = class extends $i {
        sharedStylesHost;
        removeStylesOnCompDestroy;
        styles;
        styleUrls;
        constructor(t, n, r, o, i, s, a, u, c) {
          super(t, i, s, a, u), this.sharedStylesHost = n, this.removeStylesOnCompDestroy = o;
          let l = r.styles, d = c ? Uy(c, l) : l;
          this.styles = d.map((h) => h.replace(/%NS%/g, u)), this.styleUrls = r.getExternalStyles?.(c);
        }
        applyStyles() {
          this.sharedStylesHost.addStyles(this.styles, this.styleUrls);
        }
        destroy() {
          this.removeStylesOnCompDestroy && kd.size === 0 && this.sharedStylesHost.removeStyles(this.styles, this.styleUrls);
        }
      };
      var hu = class extends Gi {
        contentAttr;
        hostAttr;
        constructor(t, n, r, o, i, s, a, u, c) {
          let l = o + "-" + r.id;
          super(t, n, r, i, s, a, u, c, l), this.contentAttr = eS(l), this.hostAttr = tS(l);
        }
        applyToHost(t) {
          this.applyStyles(), this.setAttribute(t, this.hostAttr, "");
        }
        createElement(t, n) {
          let r = super.createElement(t, n);
          return super.setAttribute(r, this.contentAttr, ""), r;
        }
      };
      var mu = class e extends Bi {
        supportsDOMEvents = true;
        static makeCurrent() {
          df(new e());
        }
        onAndCancel(t, n, r, o) {
          return t.addEventListener(n, r, o), () => {
            t.removeEventListener(n, r, o);
          };
        }
        dispatchEvent(t, n) {
          t.dispatchEvent(n);
        }
        remove(t) {
          t.remove();
        }
        createElement(t, n) {
          return n = n || this.getDefaultDocument(), n.createElement(t);
        }
        createHtmlDocument() {
          return document.implementation.createHTMLDocument("fakeTitle");
        }
        getDefaultDocument() {
          return document;
        }
        isElementNode(t) {
          return t.nodeType === Node.ELEMENT_NODE;
        }
        isShadowRoot(t) {
          return t instanceof DocumentFragment;
        }
        getGlobalEventTarget(t, n) {
          return n === "window" ? window : n === "document" ? t : n === "body" ? t.body : null;
        }
        getBaseHref(t) {
          let n = nS();
          return n == null ? null : rS(n);
        }
        resetBaseElement() {
          zi = null;
        }
        getUserAgent() {
          return window.navigator.userAgent;
        }
        getCookie(t) {
          return yf(document.cookie, t);
        }
      };
      var zi = null;
      function nS() {
        return zi = zi || document.head.querySelector("base"), zi ? zi.getAttribute("href") : null;
      }
      function rS(e) {
        return new URL(e, document.baseURI).pathname;
      }
      var Hy = ["alt", "control", "meta", "shift"];
      var oS = { "\b": "Backspace", "	": "Tab", "\x7F": "Delete", "\x1B": "Escape", Del: "Delete", Esc: "Escape", Left: "ArrowLeft", Right: "ArrowRight", Up: "ArrowUp", Down: "ArrowDown", Menu: "ContextMenu", Scroll: "ScrollLock", Win: "OS" };
      var iS = { alt: (e) => e.altKey, control: (e) => e.ctrlKey, meta: (e) => e.metaKey, shift: (e) => e.shiftKey };
      var $y = (() => {
        class e extends Hi {
          constructor(n) {
            super(n);
          }
          supports(n) {
            return e.parseEventName(n) != null;
          }
          addEventListener(n, r, o, i) {
            let s = e.parseEventName(r), a = e.eventCallback(s.fullKey, o, this.manager.getZone());
            return this.manager.getZone().runOutsideAngular(() => Ct().onAndCancel(n, s.domEventName, a, i));
          }
          static parseEventName(n) {
            let r = n.toLowerCase().split("."), o = r.shift();
            if (r.length === 0 || !(o === "keydown" || o === "keyup")) return null;
            let i = e._normalizeKey(r.pop()), s = "", a = r.indexOf("code");
            if (a > -1 && (r.splice(a, 1), s = "code."), Hy.forEach((c) => {
              let l = r.indexOf(c);
              l > -1 && (r.splice(l, 1), s += c + ".");
            }), s += i, r.length != 0 || i.length === 0) return null;
            let u = {};
            return u.domEventName = o, u.fullKey = s, u;
          }
          static matchEventFullKeyCode(n, r) {
            let o = oS[n.key] || n.key, i = "";
            return r.indexOf("code.") > -1 && (o = n.code, i = "code."), o == null || !o ? false : (o = o.toLowerCase(), o === " " ? o = "space" : o === "." && (o = "dot"), Hy.forEach((s) => {
              if (s !== o) {
                let a = iS[s];
                a(n) && (i += s + ".");
              }
            }), i += o, i === r);
          }
          static eventCallback(n, r, o) {
            return (i) => {
              e.matchEventFullKeyCode(i, n) && o.runGuarded(() => r(i));
            };
          }
          static _normalizeKey(n) {
            return n === "esc" ? "escape" : n;
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(Ie));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      async function Sf(e, t, n) {
        let r = D({ rootComponent: e }, sS(t, n));
        return My(r);
      }
      function sS(e, t) {
        return { platformRef: t?.platformRef, appProviders: [...dS, ...e?.providers ?? []], platformProviders: lS };
      }
      function aS() {
        mu.makeCurrent();
      }
      function uS() {
        return new bt();
      }
      function cS() {
        return Td(document), document;
      }
      var lS = [{ provide: gi, useValue: Py }, { provide: Ca, useValue: aS, multi: true }, { provide: Ie, useFactory: cS }];
      var dS = [{ provide: ai, useValue: "root" }, { provide: bt, useFactory: uS }, { provide: gu, useClass: fu, multi: true }, { provide: gu, useClass: $y, multi: true }, bf, { provide: Ar, useClass: _f }, { provide: _f, useExisting: Ar }, Ef, { provide: wr, useExisting: bf }, []];
      var Gy = (() => {
        class e {
          _doc;
          constructor(n) {
            this._doc = n;
          }
          getTitle() {
            return this._doc.title;
          }
          setTitle(n) {
            this._doc.title = n || "";
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(Ie));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac, providedIn: "root" });
        }
        return e;
      })();
      var x = "primary";
      var is = /* @__PURE__ */ Symbol("RouteTitle");
      var Rf = class {
        params;
        constructor(t) {
          this.params = t || {};
        }
        has(t) {
          return Object.hasOwn(this.params, t);
        }
        get(t) {
          if (this.has(t)) {
            let n = this.params[t];
            return Array.isArray(n) ? n[0] : n;
          }
          return null;
        }
        getAll(t) {
          if (this.has(t)) {
            let n = this.params[t];
            return Array.isArray(n) ? n : [n];
          }
          return [];
        }
        get keys() {
          return Object.keys(this.params);
        }
      };
      function Lr(e) {
        return new Rf(e);
      }
      function wf(e, t, n) {
        for (let r = 0; r < e.length; r++) {
          let o = e[r], i = t[r];
          if (o[0] === ":") n[o.substring(1)] = i;
          else if (o !== i.path) return false;
        }
        return true;
      }
      function Xy(e, t, n) {
        let r = n.path.split("/"), o = r.indexOf("**");
        if (o === -1) {
          if (r.length > e.length || n.pathMatch === "full" && (t.hasChildren() || r.length < e.length)) return null;
          let u = {}, c = e.slice(0, r.length);
          return wf(r, c, u) ? { consumed: c, posParams: u } : null;
        }
        if (o !== r.lastIndexOf("**")) return null;
        let i = r.slice(0, o), s = r.slice(o + 1);
        if (i.length + s.length > e.length || n.pathMatch === "full" && t.hasChildren() && n.path !== "**") return null;
        let a = {};
        return !wf(i, e.slice(0, i.length), a) || !wf(s, e.slice(e.length - s.length), a) ? null : { consumed: e, posParams: a };
      }
      function _u(e) {
        return new Promise((t, n) => {
          e.pipe(Jt()).subscribe({ next: (r) => t(r), error: (r) => n(r) });
        });
      }
      function hS(e, t) {
        if (e.length !== t.length) return false;
        for (let n = 0; n < e.length; ++n) if (!Yt(e[n], t[n])) return false;
        return true;
      }
      function Yt(e, t) {
        let n = e ? xf(e) : void 0, r = t ? xf(t) : void 0;
        if (!n || !r || n.length != r.length) return false;
        let o;
        for (let i = 0; i < n.length; i++) if (o = n[i], !Jy(e[o], t[o])) return false;
        return true;
      }
      function xf(e) {
        return [...Object.keys(e), ...Object.getOwnPropertySymbols(e)];
      }
      function Jy(e, t) {
        if (Array.isArray(e) && Array.isArray(t)) {
          if (e.length !== t.length) return false;
          let n = [...e].sort(), r = [...t].sort();
          return n.every((o, i) => r[i] === o);
        } else return e === t;
      }
      function gS(e) {
        return e.length > 0 ? e[e.length - 1] : null;
      }
      function ss(e) {
        return Bs(e) ? e : Un(e) ? de(Promise.resolve(e)) : L(e);
      }
      function ev(e) {
        return Bs(e) ? _u(e) : Promise.resolve(e);
      }
      var mS = { exact: nv, subset: rv };
      var tv = { exact: yS, subset: vS, ignored: () => true };
      var zf = { paths: "exact", fragment: "ignored", matrixParams: "ignored", queryParams: "exact" };
      var So = { paths: "subset", fragment: "ignored", matrixParams: "ignored", queryParams: "subset" };
      function Wf(e, t, n) {
        let r = e instanceof Qe ? e : t.parseUrl(e);
        return K(() => Iu(t.lastSuccessfulNavigation()?.finalUrl ?? new Qe(), r, n));
      }
      function Iu(e, t, n) {
        let r = D(D({}, So), n || {});
        return mS[r.paths](e.root, t.root, r.matrixParams) && tv[r.queryParams](e.queryParams, t.queryParams) && !(r.fragment === "exact" && e.fragment !== t.fragment);
      }
      function yS(e, t) {
        return Yt(e, t);
      }
      function nv(e, t, n) {
        if (!Pr(e.segments, t.segments) || !Du(e.segments, t.segments, n) || e.numberOfChildren !== t.numberOfChildren) return false;
        for (let r in t.children) if (!e.children[r] || !nv(e.children[r], t.children[r], n)) return false;
        return true;
      }
      function vS(e, t) {
        return Object.keys(t).length <= Object.keys(e).length && Object.keys(t).every((n) => Jy(e[n], t[n]));
      }
      function rv(e, t, n) {
        return ov(e, t, t.segments, n);
      }
      function ov(e, t, n, r) {
        if (e.segments.length > n.length) {
          let o = e.segments.slice(0, n.length);
          return !(!Pr(o, n) || t.hasChildren() || !Du(o, n, r));
        } else if (e.segments.length === n.length) {
          if (!Pr(e.segments, n) || !Du(e.segments, n, r)) return false;
          for (let o in t.children) if (!e.children[o] || !rv(e.children[o], t.children[o], r)) return false;
          return true;
        } else {
          let o = n.slice(0, e.segments.length), i = n.slice(e.segments.length);
          return !Pr(e.segments, o) || !Du(e.segments, o, r) || !e.children[x] ? false : ov(e.children[x], t, i, r);
        }
      }
      function Du(e, t, n) {
        return t.every((r, o) => tv[n](e[o].parameters, r.parameters));
      }
      var Qe = class {
        root;
        queryParams;
        fragment;
        _queryParamMap;
        constructor(t = new Q([], {}), n = {}, r = null) {
          this.root = t, this.queryParams = n, this.fragment = r;
        }
        get queryParamMap() {
          return this._queryParamMap ??= Lr(this.queryParams), this._queryParamMap;
        }
        toString() {
          return _S.serialize(this);
        }
      };
      var Q = class {
        segments;
        children;
        parent = null;
        constructor(t, n) {
          this.segments = t, this.children = n, Object.values(n).forEach((r) => r.parent = this);
        }
        hasChildren() {
          return this.numberOfChildren > 0;
        }
        get numberOfChildren() {
          return Object.keys(this.children).length;
        }
        toString() {
          return Cu(this);
        }
      };
      var $n = class {
        path;
        parameters;
        _parameterMap;
        constructor(t, n) {
          this.path = t, this.parameters = n;
        }
        get parameterMap() {
          return this._parameterMap ??= Lr(this.parameters), this._parameterMap;
        }
        toString() {
          return sv(this);
        }
      };
      function DS(e, t) {
        return Pr(e, t) && e.every((n, r) => Yt(n.parameters, t[r].parameters));
      }
      function Pr(e, t) {
        return e.length !== t.length ? false : e.every((n, r) => n.path === t[r].path);
      }
      function CS(e, t) {
        let n = [];
        return Object.entries(e.children).forEach(([r, o]) => {
          r === x && (n = n.concat(t(o, r)));
        }), Object.entries(e.children).forEach(([r, o]) => {
          r !== x && (n = n.concat(t(o, r)));
        }), n;
      }
      var No = (() => {
        class e {
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: () => new Gn() });
        }
        return e;
      })();
      var Gn = class {
        parse(t) {
          let n = new kf(t);
          return new Qe(n.parseRootSegment(), n.parseQueryParams(), n.parseFragment());
        }
        serialize(t) {
          let n = `/${Eo(t.root, true)}`;
          ES(n) && (n = "/");
          let r = wS(t.queryParams), o = typeof t.fragment == "string" ? `#${bS(t.fragment)}` : "";
          return `${n}${r}${o}`;
        }
      };
      var zy = "http://fake";
      function ES(e) {
        try {
          let t = new URL(e, zy);
          return t.origin !== zy || t.pathname.startsWith("//");
        } catch {
          return true;
        }
      }
      var _S = new Gn();
      function Cu(e) {
        return e.segments.map((t) => sv(t)).join("/");
      }
      function Eo(e, t) {
        if (!e.hasChildren()) return Cu(e);
        if (t) {
          let n = e.children[x] ? Eo(e.children[x], false) : "", r = [];
          return Object.entries(e.children).forEach(([o, i]) => {
            o !== x && r.push(`${o}:${Eo(i, false)}`);
          }), r.length > 0 ? `${n}(${r.join("//")})` : n;
        } else {
          if (Object.keys(e.children).length === 1 && e.children[x] != null) return `${Cu(e)}/${Eo(e.children[x], false)}`;
          let n = CS(e, (r, o) => o === x ? [IS(Eo(e.children[x], false))] : [`${o}:${Eo(r, false)}`]);
          return `${Cu(e)}/(${n.join("//")})`;
        }
      }
      function IS(e) {
        return e.replace(av, (t) => t.replace(/:/g, "%3A"));
      }
      function iv(e) {
        return encodeURIComponent(e).replace(/%40/g, "@").replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",");
      }
      function yu(e) {
        return iv(e).replace(/%3B/gi, ";");
      }
      function bS(e) {
        return encodeURI(e);
      }
      function Of(e) {
        return iv(e).replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/%26/gi, "&");
      }
      function Eu(e) {
        return decodeURIComponent(e);
      }
      function Wy(e) {
        return Eu(e.replace(/\+/g, "%20"));
      }
      function sv(e) {
        return `${Of(e.path)}${SS(e.parameters)}`;
      }
      function SS(e) {
        return Object.entries(e).map(([t, n]) => `;${Of(t)}=${Of(n)}`).join("");
      }
      function wS(e) {
        let t = Object.entries(e).map(([n, r]) => Array.isArray(r) ? r.map((o) => `${yu(n)}=${yu(o)}`).join("&") : `${yu(n)}=${yu(r)}`).filter((n) => n);
        return t.length ? `?${t.join("&")}` : "";
      }
      var Mf = 1073741824;
      function bu(e, t, n) {
        Number(t) >= 32 && !Object.hasOwn(e, Mf) && (e[Mf] = n, delete e[Mf]), e[t] = n;
      }
      var av = /^[^\/()?;#]+/;
      function Tf(e) {
        let t = e.match(av);
        return t ? t[0] : "";
      }
      var MS = /^[^\/()?;=#]+/;
      function TS(e) {
        let t = e.match(MS);
        return t ? t[0] : "";
      }
      var AS = /^[^=?&#]+/;
      function NS(e) {
        let t = e.match(AS);
        return t ? t[0] : "";
      }
      var RS = /^[^&#]+/;
      function xS(e) {
        let t = e.match(RS);
        return t ? t[0] : "";
      }
      var kf = class {
        url;
        remaining;
        constructor(t) {
          this.url = t, this.remaining = t;
        }
        parseRootSegment() {
          for (; this.consumeOptional("/"); ) ;
          return this.remaining === "" || this.peekStartsWith("?") || this.peekStartsWith("#") ? new Q([], {}) : new Q([], this.parseChildren());
        }
        parseQueryParams() {
          let t = {};
          if (this.consumeOptional("?")) do
            this.parseQueryParam(t);
          while (this.consumeOptional("&"));
          return t;
        }
        parseFragment() {
          return this.consumeOptional("#") ? decodeURIComponent(this.remaining) : null;
        }
        parseChildren(t = 0) {
          if (t > 50) throw new _(4010, false);
          if (this.remaining === "") return {};
          this.consumeOptional("/");
          let n = [];
          for (this.peekStartsWith("(") || n.push(this.parseSegment()); this.peekStartsWith("/") && !this.peekStartsWith("//") && !this.peekStartsWith("/("); ) this.capture("/"), n.push(this.parseSegment());
          let r = {};
          this.peekStartsWith("/(") && (this.capture("/"), r = this.parseParens(true, t));
          let o = {};
          return this.peekStartsWith("(") && (o = this.parseParens(false, t)), (n.length > 0 || Object.keys(r).length > 0) && (o[x] = new Q(n, r)), o;
        }
        parseSegment() {
          let t = Tf(this.remaining);
          if (t === "" && this.peekStartsWith(";")) throw new _(4009, false);
          return this.capture(t), new $n(Eu(t), this.parseMatrixParams());
        }
        parseMatrixParams() {
          let t = {};
          for (; this.consumeOptional(";"); ) this.parseParam(t);
          return t;
        }
        parseParam(t) {
          let n = TS(this.remaining);
          if (!n) return;
          this.capture(n);
          let r = "";
          if (this.consumeOptional("=")) {
            let o = Tf(this.remaining);
            o && (r = o, this.capture(r));
          }
          bu(t, Eu(n), Eu(r));
        }
        parseQueryParam(t) {
          let n = NS(this.remaining);
          if (!n) return;
          this.capture(n);
          let r = "";
          if (this.consumeOptional("=")) {
            let s = xS(this.remaining);
            s && (r = s, this.capture(r));
          }
          let o = Wy(n), i = Wy(r);
          if (Object.hasOwn(t, o)) {
            let s = t[o];
            Array.isArray(s) || (s = [s], t[o] = s), s.push(i);
          } else t[o] = i;
        }
        parseParens(t, n) {
          let r = /* @__PURE__ */ Object.create(null);
          for (this.capture("("); !this.consumeOptional(")") && this.remaining.length > 0; ) {
            let o = Tf(this.remaining), i = this.remaining[o.length];
            if (i !== "/" && i !== ")" && i !== ";") throw new _(4010, false);
            let s;
            o.indexOf(":") > -1 ? (s = o.slice(0, o.indexOf(":")), this.capture(s), this.capture(":")) : t && (s = x);
            let a = this.parseChildren(n + 1), u = Object.keys(a).length === 1 && a[x] ? a[x] : new Q([], a);
            bu(r, s ?? x, u), this.consumeOptional("//");
          }
          return r;
        }
        peekStartsWith(t) {
          return this.remaining.startsWith(t);
        }
        consumeOptional(t) {
          return this.peekStartsWith(t) ? (this.remaining = this.remaining.substring(t.length), true) : false;
        }
        capture(t) {
          if (!this.consumeOptional(t)) throw new _(4011, false);
        }
      };
      function uv(e) {
        return e.segments.length > 0 ? new Q([], { [x]: e }) : e;
      }
      function cv(e) {
        let t = /* @__PURE__ */ Object.create(null);
        for (let [r, o] of Object.entries(e.children)) {
          let i = cv(o);
          if (r === x && i.segments.length === 0 && i.hasChildren()) for (let [s, a] of Object.entries(i.children)) bu(t, s, a);
          else (i.segments.length > 0 || i.hasChildren()) && bu(t, r, i);
        }
        let n = new Q(e.segments, t);
        return OS(n);
      }
      function OS(e) {
        if (e.numberOfChildren === 1 && e.children[x]) {
          let t = e.children[x];
          return new Q(e.segments.concat(t.segments), t.children);
        }
        return e;
      }
      function zn(e) {
        return e instanceof Qe;
      }
      function lv(e, t, n = null, r = null, o = new Gn()) {
        let i = dv(e);
        return fv(i, t, n, r, o);
      }
      function dv(e) {
        let t;
        function n(i) {
          let s = {};
          for (let u of i.children) {
            let c = n(u);
            s[u.outlet] = c;
          }
          let a = new Q(i.url, s);
          return i === e && (t = a), a;
        }
        let r = n(e.root), o = uv(r);
        return t ?? o;
      }
      function fv(e, t, n, r, o) {
        let i = e;
        for (; i.parent; ) i = i.parent;
        if (t.length === 0) return Af(i, i, i, n, r, o);
        let s = kS(t);
        if (s.toRoot()) return Af(i, i, new Q([], {}), n, r, o);
        let a = FS(s, i, e), u = a.processChildren ? qi(a.segmentGroup, a.index, s.commands) : hv(a.segmentGroup, a.index, s.commands);
        return Af(i, a.segmentGroup, u, n, r, o);
      }
      function Su(e) {
        return typeof e == "object" && e != null && !e.outlets && !e.segmentPath;
      }
      function Qi(e) {
        return typeof e == "object" && e != null && e.outlets;
      }
      function qy(e, t, n) {
        e ||= "\u0275";
        let r = new Qe();
        return r.queryParams = { [e]: t }, n.parse(n.serialize(r)).queryParams[e];
      }
      function Af(e, t, n, r, o, i) {
        let s = {};
        for (let [c, l] of Object.entries(r ?? {})) l != null && (s[c] = Array.isArray(l) ? l.map((d) => qy(c, d, i)) : qy(c, l, i));
        let a;
        e === t ? a = n : a = pv(e, t, n);
        let u = uv(cv(a));
        return new Qe(u, s, o);
      }
      function pv(e, t, n) {
        let r = /* @__PURE__ */ Object.create(null);
        return Object.entries(e.children).forEach(([o, i]) => {
          i === t ? r[o] = n : r[o] = pv(i, t, n);
        }), new Q(e.segments, r);
      }
      var wu = class {
        isAbsolute;
        numberOfDoubleDots;
        commands;
        constructor(t, n, r) {
          if (this.isAbsolute = t, this.numberOfDoubleDots = n, this.commands = r, t && r.length > 0 && Su(r[0])) throw new _(4003, false);
          let o = r.find(Qi);
          if (o && o !== gS(r)) throw new _(4004, false);
        }
        toRoot() {
          return this.isAbsolute && this.commands.length === 1 && this.commands[0] == "/";
        }
      };
      function kS(e) {
        if (typeof e[0] == "string" && e.length === 1 && e[0] === "/") return new wu(true, 0, e);
        let t = 0, n = false, r = e.reduce((o, i, s) => {
          if (typeof i == "object" && i != null) {
            if (i.outlets) {
              let a = {};
              return Object.entries(i.outlets).forEach(([u, c]) => {
                a[u] = typeof c == "string" ? c.split("/") : c;
              }), [...o, { outlets: a }];
            }
            if (i.segmentPath) return [...o, i.segmentPath];
          }
          return typeof i != "string" ? [...o, i] : s === 0 ? (i.split("/").forEach((a, u) => {
            u == 0 && a === "." || (u == 0 && a === "" ? n = true : a === ".." ? t++ : a != "" && o.push(a));
          }), o) : [...o, i];
        }, []);
        return new wu(n, t, r);
      }
      var Io = class {
        segmentGroup;
        processChildren;
        index;
        constructor(t, n, r) {
          this.segmentGroup = t, this.processChildren = n, this.index = r;
        }
      };
      function FS(e, t, n) {
        if (e.isAbsolute) return new Io(t, true, 0);
        if (!n) return new Io(t, false, NaN);
        if (n.parent === null) return new Io(n, true, 0);
        let r = Su(e.commands[0]) ? 0 : 1, o = n.segments.length - 1 + r;
        return PS(n, o, e.numberOfDoubleDots);
      }
      function PS(e, t, n) {
        let r = e, o = t, i = n;
        for (; i > o; ) {
          if (i -= o, r = r.parent, !r) throw new _(4005, false);
          o = r.segments.length;
        }
        return new Io(r, false, o - i);
      }
      function LS(e) {
        return Qi(e[0]) ? e[0].outlets : { [x]: e };
      }
      function hv(e, t, n) {
        if (e ??= new Q([], {}), e.segments.length === 0 && e.hasChildren()) return qi(e, t, n);
        let r = VS(e, t, n), o = n.slice(r.commandIndex);
        if (r.match && r.pathIndex < e.segments.length) {
          let i = new Q(e.segments.slice(0, r.pathIndex), {});
          return i.children[x] = new Q(e.segments.slice(r.pathIndex), e.children), qi(i, 0, o);
        } else return r.match && o.length === 0 ? new Q(e.segments, {}) : r.match && !e.hasChildren() ? Ff(e, t, n) : r.match ? qi(e, 0, o) : Ff(e, t, n);
      }
      function qi(e, t, n) {
        if (n.length === 0) return new Q(e.segments, {});
        {
          let r = LS(n), o = /* @__PURE__ */ Object.create(null);
          if (Object.keys(r).some((i) => i !== x) && e.children[x] && e.numberOfChildren === 1 && e.children[x].segments.length === 0) {
            let i = qi(e.children[x], t, n);
            return new Q(e.segments, i.children);
          }
          return Object.entries(r).forEach(([i, s]) => {
            typeof s == "string" && (s = [s]), s !== null && (o[i] = hv(e.children[i], t, s));
          }), Object.entries(e.children).forEach(([i, s]) => {
            r[i] === void 0 && (o[i] = s);
          }), new Q(e.segments, o);
        }
      }
      function VS(e, t, n) {
        let r = 0, o = t, i = { match: false, pathIndex: 0, commandIndex: 0 };
        for (; o < e.segments.length; ) {
          if (r >= n.length) return i;
          let s = e.segments[o], a = n[r];
          if (Qi(a)) break;
          let u = `${a}`, c = r < n.length - 1 ? n[r + 1] : null;
          if (o > 0 && u === void 0) break;
          if (u && c && typeof c == "object" && c.outlets === void 0) {
            if (!Yy(u, c, s)) return i;
            r += 2;
          } else {
            if (!Yy(u, {}, s)) return i;
            r++;
          }
          o++;
        }
        return { match: true, pathIndex: o, commandIndex: r };
      }
      function Ff(e, t, n) {
        let r = e.segments.slice(0, t), o = 0;
        for (; o < n.length; ) {
          let i = n[o];
          if (Qi(i)) {
            let u = jS(i.outlets);
            return new Q(r, u);
          }
          if (o === 0 && Su(n[0])) {
            let u = e.segments[t];
            r.push(new $n(u.path, Ky(n[0]))), o++;
            continue;
          }
          let s = Qi(i) ? i.outlets[x] : `${i}`, a = o < n.length - 1 ? n[o + 1] : null;
          s && a && Su(a) ? (r.push(new $n(s, Ky(a))), o += 2) : (r.push(new $n(s, {})), o++);
        }
        return new Q(r, {});
      }
      function jS(e) {
        let t = {};
        return Object.entries(e).forEach(([n, r]) => {
          typeof r == "string" && (r = [r]), r !== null && (t[n] = Ff(new Q([], {}), 0, r));
        }), t;
      }
      function Ky(e) {
        let t = {};
        return Object.entries(e).forEach(([n, r]) => t[n] = `${r}`), t;
      }
      function Yy(e, t, n) {
        return e == n.path && Yt(t, n.parameters);
      }
      var gv = new w("");
      var Mu = class {
        rootInjector;
        outlet = null;
        route = null;
        children;
        attachRef = null;
        get injector() {
          return this.route?.snapshot._environmentInjector ?? this.rootInjector;
        }
        constructor(t) {
          this.rootInjector = t, this.children = new Vr(this.rootInjector);
        }
        resetChildren() {
          this.children = new Vr(this.rootInjector);
        }
      };
      var Vr = (() => {
        class e {
          rootInjector;
          contexts = /* @__PURE__ */ new Map();
          constructor(n) {
            this.rootInjector = n;
          }
          onChildOutletCreated(n, r) {
            let o = this.getOrCreateContext(n);
            o.outlet = r, this.contexts.set(n, o);
          }
          onChildOutletDestroyed(n) {
            let r = this.getContext(n);
            r && (r.outlet = null, r.attachRef = null);
          }
          onOutletDeactivated() {
            let n = this.contexts;
            return this.contexts = /* @__PURE__ */ new Map(), n;
          }
          onOutletReAttached(n) {
            this.contexts = n;
          }
          getOrCreateContext(n) {
            let r = this.getContext(n);
            return r || (r = new Mu(this.rootInjector), this.contexts.set(n, r)), r;
          }
          getContext(n) {
            return this.contexts.get(n) || null;
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(we));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac, providedIn: "root" });
        }
        return e;
      })();
      var Tu = class {
        _root;
        constructor(t) {
          this._root = t;
        }
        get root() {
          return this._root.value;
        }
        parent(t) {
          let n = this.pathFromRoot(t);
          return n.length > 1 ? n[n.length - 2] : null;
        }
        children(t) {
          let n = Pf(t, this._root);
          return n ? n.children.map((r) => r.value) : [];
        }
        firstChild(t) {
          let n = Pf(t, this._root);
          return n && n.children.length > 0 ? n.children[0].value : null;
        }
        siblings(t) {
          let n = Lf(t, this._root);
          return n.length < 2 ? [] : n[n.length - 2].children.map((o) => o.value).filter((o) => o !== t);
        }
        pathFromRoot(t) {
          return Lf(t, this._root).map((n) => n.value);
        }
      };
      function Pf(e, t) {
        if (e === t.value) return t;
        for (let n of t.children) {
          let r = Pf(e, n);
          if (r) return r;
        }
        return null;
      }
      function Lf(e, t) {
        if (e === t.value) return [t];
        for (let n of t.children) {
          let r = Lf(e, n);
          if (r.length) return r.unshift(t), r;
        }
        return [];
      }
      var Ze = class {
        value;
        children;
        constructor(t, n) {
          this.value = t, this.children = n;
        }
        toString() {
          return `TreeNode(${this.value})`;
        }
      };
      function _o(e) {
        let t = {};
        return e && e.children.forEach((n) => t[n.value.outlet] = n), t;
      }
      var Xi = class extends Tu {
        snapshot;
        constructor(t, n) {
          super(t), this.snapshot = n;
        }
        toString() {
          return this.snapshot.toString();
        }
      };
      function mv(e, t) {
        let n = BS(e, t), r = new xe([new $n("", {})]), o = new xe({}), i = new xe({}), s = new xe({}), a = new xe(""), u = new mn(r, o, s, a, i, x, e, n.root);
        u.snapshot = n.root;
        let c = new Ze(u, []), l = new Xi(c, n);
        return Uu(l, c), l;
      }
      function BS(e, t) {
        let n = {}, r = {}, o = {}, s = new wo([], n, o, "", r, x, e, null, {}, t);
        return new Ji("", new Ze(s, []));
      }
      var mn = class {
        urlSubject;
        paramsSubject;
        queryParamsSubject;
        fragmentSubject;
        dataSubject;
        outlet;
        component;
        snapshot;
        _futureSnapshot;
        _routerState;
        _paramMap;
        _queryParamMap;
        title;
        url;
        params;
        queryParams;
        fragment;
        data;
        _ownResources;
        _ownRawResourcesSignal;
        _resourceContextSignal;
        resources;
        _localInjector;
        pending;
        paramsSignal;
        queryParamsSignal;
        paramMapSignal;
        queryParamMapSignal;
        fragmentSignal;
        dataSignal;
        constructor(t, n, r, o, i, s, a, u) {
          this.urlSubject = t, this.paramsSubject = n, this.queryParamsSubject = r, this.fragmentSubject = o, this.dataSubject = i, this.outlet = s, this.component = a, this._futureSnapshot = u, this.title = this.dataSubject?.pipe(ue((c) => c[is])) ?? L(void 0), this.url = t, this.params = n, this.queryParams = r, this.fragment = o, this.data = i;
        }
        get routeConfig() {
          return this._futureSnapshot.routeConfig;
        }
        get root() {
          return this._routerState.root;
        }
        get parent() {
          return this._routerState.parent(this);
        }
        get firstChild() {
          return this._routerState.firstChild(this);
        }
        get children() {
          return this._routerState.children(this);
        }
        get pathFromRoot() {
          return this._routerState.pathFromRoot(this);
        }
        get paramMap() {
          return this._paramMap ??= this.params.pipe(ue((t) => Lr(t))), this._paramMap;
        }
        get queryParamMap() {
          return this._queryParamMap ??= this.queryParams.pipe(ue((t) => Lr(t))), this._queryParamMap;
        }
        toString() {
          return this.snapshot ? this.snapshot.toString() : `Future(${this._futureSnapshot})`;
        }
        _setPending(t) {
          this._futureSnapshot = t, this.pending?.set(true);
        }
      };
      var US = "always";
      function qf(e, t, n) {
        let r, { routeConfig: o } = e;
        return t !== null && (n === "always" || o?.path === "" || !t.component && !t.routeConfig?.loadComponent) ? r = { params: Object.keys(e.params).length === 0 ? t.params : Object.freeze(D(D({}, t.params), e.params)), data: Object.freeze(D(D({}, t.data), e.data)), resolve: D(D(D(D({}, e.data), t.data), o?.data), e._resolvedData) } : r = { params: Object.freeze(D({}, e.params)), data: Object.freeze(D({}, e.data)), resolve: D(D({}, e.data), e._resolvedData ?? {}) }, o && vv(o) && (r.resolve[is] = o.title), r;
      }
      var wo = class {
        url;
        params;
        queryParams;
        fragment;
        data;
        outlet;
        component;
        routeConfig;
        _resolve;
        _resolvedData;
        _routerState;
        _paramMap;
        _queryParamMap;
        _environmentInjector;
        resources;
        get title() {
          return this.data?.[is];
        }
        constructor(t, n, r, o, i, s, a, u, c, l) {
          this.url = t, this.params = n, this.queryParams = r, this.fragment = o, this.data = i, this.outlet = s, this.component = a, this.routeConfig = u, this._resolve = c, this._environmentInjector = l;
        }
        get root() {
          return this._routerState.root;
        }
        get parent() {
          return this._routerState.parent(this);
        }
        get firstChild() {
          return this._routerState.firstChild(this);
        }
        get children() {
          return this._routerState.children(this);
        }
        get pathFromRoot() {
          return this._routerState.pathFromRoot(this);
        }
        get paramMap() {
          return this._paramMap ??= Lr(this.params), this._paramMap;
        }
        get queryParamMap() {
          return this._queryParamMap ??= Lr(this.queryParams), this._queryParamMap;
        }
        toString() {
          let t = this.url.map((r) => r.toString()).join("/"), n = this.routeConfig ? this.routeConfig.path : "";
          return `Route(url:'${t}', path:'${n}')`;
        }
      };
      var Ji = class extends Tu {
        url;
        constructor(t, n) {
          super(n), this.url = t, Uu(this, n);
        }
        toString() {
          return yv(this._root);
        }
      };
      function Uu(e, t) {
        t.value._routerState = e, t.children.forEach((n) => Uu(e, n));
      }
      function yv(e) {
        let t = e.children.length > 0 ? ` { ${e.children.map(yv).join(", ")} } ` : "";
        return `${e.value}${t}`;
      }
      function Nf(e) {
        if (e.snapshot) {
          let t = e.snapshot, n = e._futureSnapshot;
          e.snapshot = n, Yt(t.queryParams, n.queryParams) || e.queryParamsSubject.next(n.queryParams), t.fragment !== n.fragment && e.fragmentSubject.next(n.fragment), Yt(t.params, n.params) || e.paramsSubject.next(n.params), hS(t.url, n.url) || e.urlSubject.next(n.url), Yt(t.data, n.data) || e.dataSubject.next(n.data);
        } else e.snapshot = e._futureSnapshot, e.dataSubject.next(e._futureSnapshot.data);
      }
      function Vf(e, t) {
        let n = Yt(e.params, t.params) && DS(e.url, t.url), r = !e.parent != !t.parent;
        return n && !r && (!e.parent || Vf(e.parent, t.parent));
      }
      function vv(e) {
        return typeof e.title == "string" || e.title === null;
      }
      var Dv = new w("");
      var as = (() => {
        class e {
          activated = null;
          get activatedComponentRef() {
            return this.activated;
          }
          _activatedRoute = null;
          isErrorComponentActive = false;
          name = x;
          activateEvents = new ve();
          deactivateEvents = new ve();
          attachEvents = new ve();
          detachEvents = new ve();
          routerOutletData = ji();
          parentContexts = v(Vr);
          location = v(Nr);
          changeDetector = v(Rt);
          inputBinder = v(Hu, { optional: true });
          errorBoundaryHandler = v(gv, { optional: true });
          supportsBindingToComponentInputs = true;
          ngOnChanges(n) {
            if (n.name) {
              let { firstChange: r, previousValue: o } = n.name;
              if (r) return;
              this.isTrackedInParentContexts(o) && (this.deactivate(), this.parentContexts.onChildOutletDestroyed(o)), this.initializeOutletWithName();
            }
          }
          ngOnDestroy() {
            this.isTrackedInParentContexts(this.name) && this.parentContexts.onChildOutletDestroyed(this.name), this.inputBinder?.unsubscribeFromRouteData(this);
          }
          isTrackedInParentContexts(n) {
            return this.parentContexts.getContext(n)?.outlet === this;
          }
          ngOnInit() {
            this.initializeOutletWithName();
          }
          initializeOutletWithName() {
            if (this.parentContexts.onChildOutletCreated(this.name, this), this.activated) return;
            let n = this.parentContexts.getContext(this.name);
            n?.route && (n.attachRef ? this.attach(n.attachRef, n.route) : this.activateWith(n.route, n.injector));
          }
          get isActivated() {
            return !!this.activated;
          }
          get component() {
            if (!this.activated) throw new _(4012, false);
            return this.activated.instance;
          }
          get activatedRoute() {
            if (!this.activated) throw new _(4012, false);
            return this._activatedRoute;
          }
          get activatedRouteData() {
            return this._activatedRoute ? this._activatedRoute.snapshot.data : {};
          }
          detach() {
            if (!this.activated) throw new _(4012, false);
            this.isErrorComponentActive = false, this.location.detach();
            let n = this.activated;
            return this.activated = null, this._activatedRoute = null, this.detachEvents.emit(n.instance), n;
          }
          attach(n, r) {
            this.activated = n, this._activatedRoute = r, this.isErrorComponentActive = false, this.location.insert(n.hostView), this.inputBinder?.bindActivatedRouteToOutletComponent(this, this.location.injector), this.attachEvents.emit(n.instance);
          }
          deactivate() {
            this._activatedRoute = null, this.destroyActivatedComponent();
          }
          activateWith(n, r) {
            if (this.isActivated) throw new _(4013, false);
            this._activatedRoute = n, this.isErrorComponentActive = false;
            let i = n.snapshot.component, s = this.parentContexts.getOrCreateContext(this.name).children, a = this.errorBoundaryHandler, u = a ? (l, d) => {
              a.handleError(l, d, this, n, r, s);
            } : void 0, c;
            try {
              c = this.activateComponent(i, n, r, s, u);
            } catch (l) {
              if (u) {
                u(l);
                return;
              }
              throw l;
            }
            this.changeDetector.markForCheck(), this.activateEvents.emit(c.instance);
          }
          destroyActivatedComponent() {
            if (!this.activated) return;
            let n = this.component, r = this.isErrorComponentActive;
            this.inputBinder?.unsubscribeFromRouteData(this), this.activated.destroy(), this.activated = null, this.isErrorComponentActive = false, r || this.deactivateEvents.emit(n);
          }
          activateComponent(n, r, o, i, s) {
            let a = this.location.createComponent(n, { index: this.location.length, injector: new jf(r, i, this.location.injector, this.routerOutletData), environmentInjector: o, onError: s });
            return this.activated = a, this.inputBinder?.bindActivatedRouteToOutletComponent(this, this.location.injector), a;
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275dir = ce({ type: e, selectors: [["router-outlet"]], inputs: { name: "name", routerOutletData: [1, "routerOutletData"] }, outputs: { activateEvents: "activate", deactivateEvents: "deactivate", attachEvents: "attach", detachEvents: "detach" }, exportAs: ["outlet"], features: [Gt] });
        }
        return e;
      })();
      var jf = class {
        route;
        childContexts;
        parent;
        outletData;
        constructor(t, n, r, o) {
          this.route = t, this.childContexts = n, this.parent = r, this.outletData = o;
        }
        get(t, n) {
          return t === mn ? this.route : t === Vr ? this.childContexts : t === Dv ? this.outletData : this.parent.get(t, n);
        }
      };
      var Hu = new w("");
      var Kf = (() => {
        class e {
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275cmp = je({ type: e, selectors: [["ng-component"]], exportAs: ["emptyRouterOutlet"], decls: 1, vars: 0, template: function(r, o) {
            r & 1 && vt(0, "router-outlet");
          }, dependencies: [as], encapsulation: 2, changeDetection: 1 });
        }
        return e;
      })();
      function Yf(e) {
        let t = e.children && e.children.map(Yf), n = t ? T(D({}, e), { children: t }) : D({}, e);
        return !n.component && !n.loadComponent && (t || n.loadChildren) && n.outlet && n.outlet !== x && (n.component = Kf), n;
      }
      var Ki = "imperative";
      var Re = (function(e) {
        return e[e.NavigationStart = 0] = "NavigationStart", e[e.NavigationEnd = 1] = "NavigationEnd", e[e.NavigationCancel = 2] = "NavigationCancel", e[e.NavigationError = 3] = "NavigationError", e[e.RoutesRecognized = 4] = "RoutesRecognized", e[e.ResolveStart = 5] = "ResolveStart", e[e.ResolveEnd = 6] = "ResolveEnd", e[e.GuardsCheckStart = 7] = "GuardsCheckStart", e[e.GuardsCheckEnd = 8] = "GuardsCheckEnd", e[e.RouteConfigLoadStart = 9] = "RouteConfigLoadStart", e[e.RouteConfigLoadEnd = 10] = "RouteConfigLoadEnd", e[e.ChildActivationStart = 11] = "ChildActivationStart", e[e.ChildActivationEnd = 12] = "ChildActivationEnd", e[e.ActivationStart = 13] = "ActivationStart", e[e.ActivationEnd = 14] = "ActivationEnd", e[e.Scroll = 15] = "Scroll", e[e.NavigationSkipped = 16] = "NavigationSkipped", e;
      })(Re || {});
      var ct = class {
        id;
        url;
        constructor(t, n) {
          this.id = t, this.url = n;
        }
      };
      var jr = class extends ct {
        type = Re.NavigationStart;
        navigationTrigger;
        restoredState;
        constructor(t, n, r = "imperative", o = null) {
          super(t, n), this.navigationTrigger = r, this.restoredState = o;
        }
        toString() {
          return `NavigationStart(id: ${this.id}, url: '${this.url}')`;
        }
      };
      var Ft = class extends ct {
        urlAfterRedirects;
        type = Re.NavigationEnd;
        constructor(t, n, r) {
          super(t, n), this.urlAfterRedirects = r;
        }
        toString() {
          return `NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`;
        }
      };
      var He = (function(e) {
        return e[e.Redirect = 0] = "Redirect", e[e.SupersededByNewNavigation = 1] = "SupersededByNewNavigation", e[e.NoDataFromResolver = 2] = "NoDataFromResolver", e[e.GuardRejected = 3] = "GuardRejected", e[e.Aborted = 4] = "Aborted", e;
      })(He || {});
      var es = (function(e) {
        return e[e.IgnoredSameUrlNavigation = 0] = "IgnoredSameUrlNavigation", e[e.IgnoredByUrlHandlingStrategy = 1] = "IgnoredByUrlHandlingStrategy", e;
      })(es || {});
      var Et = class extends ct {
        reason;
        code;
        type = Re.NavigationCancel;
        constructor(t, n, r, o) {
          super(t, n), this.reason = r, this.code = o;
        }
        toString() {
          return `NavigationCancel(id: ${this.id}, url: '${this.url}')`;
        }
      };
      function Cv(e) {
        return e instanceof Et && (e.code === He.Redirect || e.code === He.SupersededByNewNavigation);
      }
      var yn = class extends ct {
        reason;
        code;
        type = Re.NavigationSkipped;
        constructor(t, n, r, o) {
          super(t, n), this.reason = r, this.code = o;
        }
      };
      var Br = class extends ct {
        error;
        target;
        type = Re.NavigationError;
        constructor(t, n, r, o) {
          super(t, n), this.error = r, this.target = o;
        }
        toString() {
          return `NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`;
        }
      };
      var ts = class extends ct {
        urlAfterRedirects;
        state;
        type = Re.RoutesRecognized;
        constructor(t, n, r, o) {
          super(t, n), this.urlAfterRedirects = r, this.state = o;
        }
        toString() {
          return `RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
        }
      };
      var Au = class extends ct {
        urlAfterRedirects;
        state;
        type = Re.GuardsCheckStart;
        constructor(t, n, r, o) {
          super(t, n), this.urlAfterRedirects = r, this.state = o;
        }
        toString() {
          return `GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
        }
      };
      var Nu = class extends ct {
        urlAfterRedirects;
        state;
        shouldActivate;
        type = Re.GuardsCheckEnd;
        constructor(t, n, r, o, i) {
          super(t, n), this.urlAfterRedirects = r, this.state = o, this.shouldActivate = i;
        }
        toString() {
          return `GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`;
        }
      };
      var Ru = class extends ct {
        urlAfterRedirects;
        state;
        type = Re.ResolveStart;
        constructor(t, n, r, o) {
          super(t, n), this.urlAfterRedirects = r, this.state = o;
        }
        toString() {
          return `ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
        }
      };
      var xu = class extends ct {
        urlAfterRedirects;
        state;
        type = Re.ResolveEnd;
        constructor(t, n, r, o) {
          super(t, n), this.urlAfterRedirects = r, this.state = o;
        }
        toString() {
          return `ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
        }
      };
      var Ou = class {
        route;
        type = Re.RouteConfigLoadStart;
        constructor(t) {
          this.route = t;
        }
        toString() {
          return `RouteConfigLoadStart(path: ${this.route.path})`;
        }
      };
      var ku = class {
        route;
        type = Re.RouteConfigLoadEnd;
        constructor(t) {
          this.route = t;
        }
        toString() {
          return `RouteConfigLoadEnd(path: ${this.route.path})`;
        }
      };
      var Fu = class {
        snapshot;
        type = Re.ChildActivationStart;
        constructor(t) {
          this.snapshot = t;
        }
        toString() {
          return `ChildActivationStart(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`;
        }
      };
      var Pu = class {
        snapshot;
        type = Re.ChildActivationEnd;
        constructor(t) {
          this.snapshot = t;
        }
        toString() {
          return `ChildActivationEnd(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`;
        }
      };
      var Lu = class {
        snapshot;
        type = Re.ActivationStart;
        constructor(t) {
          this.snapshot = t;
        }
        toString() {
          return `ActivationStart(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`;
        }
      };
      var Vu = class {
        snapshot;
        type = Re.ActivationEnd;
        constructor(t) {
          this.snapshot = t;
        }
        toString() {
          return `ActivationEnd(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`;
        }
      };
      var Mo = class {
      };
      var ns = class {
      };
      var To = class {
        url;
        navigationBehaviorOptions;
        constructor(t, n) {
          this.url = t, this.navigationBehaviorOptions = n;
        }
      };
      function HS(e) {
        return !(e instanceof Mo) && !(e instanceof To) && !(e instanceof ns);
      }
      function $S(e, t, n) {
        let r = /* @__PURE__ */ new Set(), o = rs(e, t._root, n ? n._root : void 0, r);
        return { newlyCreatedRoutes: r, state: new Xi(o, t) };
      }
      function rs(e, t, n, r) {
        if (n && e.shouldReuseRoute(t.value, n.value.snapshot)) {
          let o = n.value;
          o._setPending(t.value);
          let i = GS(e, t, n, r);
          return new Ze(o, i);
        } else {
          if (e.shouldAttach(t.value)) {
            let s = e.retrieve(t.value);
            if (s !== null) {
              let a = s.route;
              return a.value._setPending(t.value), a.children = t.children.map((u) => rs(e, u, void 0, r)), a;
            }
          }
          let o = zS(t.value);
          o._setPending(t.value), r.add(o);
          let i = t.children.map((s) => rs(e, s, void 0, r));
          return new Ze(o, i);
        }
      }
      function GS(e, t, n, r) {
        return t.children.map((o) => {
          for (let i of n.children) if (e.shouldReuseRoute(o.value, i.value.snapshot)) return rs(e, o, i, r);
          return rs(e, o, void 0, r);
        });
      }
      function zS(e) {
        return new mn(new xe(e.url), new xe(e.params), new xe(e.queryParams), new xe(e.fragment), new xe(e.data), e.outlet, e.component, e);
      }
      var vn = class e extends Error {
        redirectTo;
        navigationBehaviorOptions;
        constructor(t, n) {
          super(), this.redirectTo = t, this.navigationBehaviorOptions = n, Object.setPrototypeOf(this, e.prototype);
        }
      };
      var Ev = "ngNavigationCancelingError";
      function Yi(e, t) {
        let { redirectTo: n, navigationBehaviorOptions: r } = zn(t) ? { redirectTo: t, navigationBehaviorOptions: void 0 } : t, o = _v(false, He.Redirect);
        return o.url = n, o.navigationBehaviorOptions = r, o;
      }
      function _v(e, t) {
        let n = new Error(`NavigationCancelingError: ${e || ""}`);
        return n[Ev] = true, n.cancellationCode = t, n;
      }
      function WS(e) {
        return Iv(e) && zn(e.url);
      }
      function Iv(e) {
        return !!e && e[Ev];
      }
      var Bf = class {
        routeReuseStrategy;
        futureState;
        currState;
        forwardEvent;
        inputBindingEnabled;
        constructor(t, n, r, o, i) {
          this.routeReuseStrategy = t, this.futureState = n, this.currState = r, this.forwardEvent = o, this.inputBindingEnabled = i;
        }
        activate(t) {
          Uu(this.futureState, this.futureState._root);
          let n = this.futureState._root, r = this.currState ? this.currState._root : null;
          this.deactivateChildRoutes(n, r, t), Nf(this.futureState.root), this.activateChildRoutes(n, r, t);
        }
        deactivateChildRoutes(t, n, r) {
          let o = _o(n);
          t.children.forEach((i) => {
            let s = i.value.outlet;
            this.deactivateRoutes(i, o[s], r), delete o[s];
          }), Object.values(o).forEach((i) => {
            this.deactivateRouteAndItsChildren(i, r);
          });
        }
        deactivateRoutes(t, n, r) {
          let o = t.value, i = n ? n.value : null;
          if (o === i) if (o.component) {
            let s = r.getContext(o.outlet);
            s && this.deactivateChildRoutes(t, n, s.children);
          } else this.deactivateChildRoutes(t, n, r);
          else i && this.deactivateRouteAndItsChildren(n, r);
        }
        deactivateRouteAndItsChildren(t, n) {
          !n.getContext(t.value.outlet)?.outlet?.isErrorComponentActive && t.value.component && this.routeReuseStrategy.shouldDetach(t.value.snapshot) ? this.detachAndStoreRouteSubtree(t, n) : this.deactivateRouteAndOutlet(t, n);
        }
        detachAndStoreRouteSubtree(t, n) {
          let r = n.getContext(t.value.outlet), o = r && t.value.component ? r.children : n, i = _o(t);
          for (let s of Object.values(i)) this.deactivateRouteAndItsChildren(s, o);
          if (r && r.outlet) {
            let s = r.outlet.detach(), a = r.children.contexts;
            r.resetChildren(), this.routeReuseStrategy.store(t.value.snapshot, { componentRef: s, route: t, contexts: a });
          }
        }
        deactivateRouteAndOutlet(t, n) {
          let r = n.getContext(t.value.outlet), o = r && t.value.component ? r.children : n, i = _o(t);
          for (let s of Object.values(i)) this.deactivateRouteAndItsChildren(s, o);
          r && (r.outlet && (r.outlet.deactivate(), r.children.onOutletDeactivated()), r.attachRef = null, r.route = null), t.value._localInjector?.destroy();
        }
        activateChildRoutes(t, n, r) {
          let o = _o(n);
          t.children.forEach((i) => {
            this.activateRoutes(i, o[i.value.outlet], r), this.forwardEvent(new Vu(i.value.snapshot));
          }), t.children.length && this.forwardEvent(new Pu(t.value.snapshot));
        }
        activateRoutes(t, n, r) {
          let o = t.value, i = n ? n.value : null;
          if (Nf(o), o === i) if (o.component) {
            let s = r.getOrCreateContext(o.outlet);
            s.outlet?.isErrorComponentActive && (s.outlet.deactivate(), s.outlet.activateWith(o, s.injector)), this.activateChildRoutes(t, n, s.children);
          } else this.activateChildRoutes(t, n, r);
          else if (o.component) {
            let s = r.getOrCreateContext(o.outlet);
            if (this.routeReuseStrategy.shouldAttach(o.snapshot)) {
              let a = this.routeReuseStrategy.retrieve(o.snapshot);
              this.routeReuseStrategy.store(o.snapshot, null), s.children.onOutletReAttached(a.contexts), s.attachRef = a.componentRef, s.route = a.route.value, s.outlet && s.outlet.attach(a.componentRef, a.route.value), Nf(a.route.value), this.activateChildRoutes(t, null, s.children);
            } else s.attachRef = null, s.route = o, s.outlet && s.outlet.activateWith(o, s.injector), this.activateChildRoutes(t, null, s.children);
          } else this.activateChildRoutes(t, null, r);
        }
      };
      var ju = class {
        path;
        route;
        constructor(t) {
          this.path = t, this.route = this.path[this.path.length - 1];
        }
      };
      var bo = class {
        component;
        route;
        constructor(t, n) {
          this.component = t, this.route = n;
        }
      };
      function qS(e, t, n) {
        let r = e._root, o = t ? t._root : null;
        return Wi(r, o, n, [r.value]);
      }
      function KS(e) {
        let t = e.routeConfig ? e.routeConfig.canActivateChild : null;
        return !t || t.length === 0 ? null : { node: e, guards: t };
      }
      function Ro(e, t) {
        let n = /* @__PURE__ */ Symbol(), r = t.get(e, n);
        return r === n ? typeof e == "function" && !Jc(e) ? e : t.get(e) : r;
      }
      function Wi(e, t, n, r, o = { canDeactivateChecks: [], canActivateChecks: [] }) {
        let i = _o(t);
        return e.children.forEach((s) => {
          YS(s, i[s.value.outlet], n, r.concat([s.value]), o), delete i[s.value.outlet];
        }), Object.entries(i).forEach(([s, a]) => Zi(a, n.getContext(s), n, o)), o;
      }
      function YS(e, t, n, r, o = { canDeactivateChecks: [], canActivateChecks: [] }) {
        let i = e.value, s = t ? t.value : null, a = n ? n.getContext(e.value.outlet) : null;
        if (s && i.routeConfig === s.routeConfig) {
          let u = ZS(s, i, i.routeConfig.runGuardsAndResolvers);
          u ? o.canActivateChecks.push(new ju(r)) : (i.data = s.data, i._resolvedData = s._resolvedData), i.component ? Wi(e, t, a ? a.children : null, r, o) : Wi(e, t, n, r, o), u && a && a.outlet && a.outlet.isActivated && o.canDeactivateChecks.push(new bo(a.outlet.component, s));
        } else s && Zi(t, a, n, o), o.canActivateChecks.push(new ju(r)), i.component ? Wi(e, null, a ? a.children : null, r, o) : Wi(e, null, n, r, o);
        return o;
      }
      function ZS(e, t, n) {
        if (typeof n == "function") return Le(t._environmentInjector, () => n(e, t));
        switch (n) {
          case "pathParamsChange":
            return !Pr(e.url, t.url);
          case "pathParamsOrQueryParamsChange":
            return !Pr(e.url, t.url) || !Yt(e.queryParams, t.queryParams);
          case "always":
            return true;
          case "paramsOrQueryParamsChange":
            return !Vf(e, t) || !Yt(e.queryParams, t.queryParams);
          default:
            return !Vf(e, t);
        }
      }
      function Zi(e, t, n, r) {
        let o = _o(e), i = e.value;
        Object.entries(o).forEach(([s, a]) => {
          i.component ? t ? Zi(a, t.children.getContext(s), t.children, r) : Zi(a, null, null, r) : Zi(a, n ? n.getContext(s) : null, n, r);
        }), i.component ? t && t.outlet && t.outlet.isActivated ? r.canDeactivateChecks.push(new bo(t.outlet.component, i)) : r.canDeactivateChecks.push(new bo(null, i)) : r.canDeactivateChecks.push(new bo(null, i));
      }
      function us(e) {
        return typeof e == "function";
      }
      function QS(e) {
        return typeof e == "boolean";
      }
      function XS(e) {
        return e && us(e.canLoad);
      }
      function JS(e) {
        return e && us(e.canActivate);
      }
      function ew(e) {
        return e && us(e.canActivateChild);
      }
      function tw(e) {
        return e && us(e.canDeactivate);
      }
      function nw(e) {
        return e && us(e.canMatch);
      }
      function bv(e) {
        return e instanceof sr || e?.name === "EmptyError";
      }
      var vu = /* @__PURE__ */ Symbol("INITIAL_VALUE");
      function Ao() {
        return et((e) => Gs(e.map((t) => t.pipe(An(1), ar((n) => {
          if (n instanceof vn) return L(n);
          throw n;
        }), kc(vu)))).pipe(ue((t) => {
          for (let n of t) if (n !== true) {
            if (n === vu) return vu;
            if (n === false || rw(n)) return n;
          }
          return true;
        }), Lt((t) => t !== vu), An(1)));
      }
      function rw(e) {
        return zn(e) || e instanceof vn;
      }
      function Sv(e) {
        return new U((t) => {
          if (e.aborted) {
            t.next(), t.complete();
            return;
          }
          let n = () => {
            t.next(), t.complete();
          };
          return e.addEventListener("abort", n), () => e.removeEventListener("abort", n);
        });
      }
      function wv(e) {
        return Zo(Sv(e));
      }
      function ow(e) {
        return $e((t) => {
          let { targetSnapshot: n, currentSnapshot: r, guards: { canActivateChecks: o, canDeactivateChecks: i } } = t;
          return i.length === 0 && o.length === 0 ? L(T(D({}, t), { guardsResult: true })) : iw(i, n, r).pipe($e((s) => s && QS(s) ? sw(n, o, e) : L(s)), ue((s) => T(D({}, t), { guardsResult: s })));
        });
      }
      function iw(e, t, n) {
        return de(e).pipe($e((r) => dw(r.component, r.route, n, t)), Jt((r) => r !== true, true));
      }
      function sw(e, t, n) {
        return de(t).pipe(Yo((r) => Qr(uw(r.route.parent, n), aw(r.route, n), lw(e, r.path), cw(e, r.route))), Jt((r) => r !== true, true));
      }
      function aw(e, t) {
        return e !== null && t && t(new Lu(e)), L(true);
      }
      function uw(e, t) {
        return e !== null && t && t(new Fu(e)), L(true);
      }
      function cw(e, t) {
        let n = t.routeConfig ? t.routeConfig.canActivate : null;
        if (!n || n.length === 0) return L(true);
        let r = n.map((o) => Ko(() => {
          let i = t._environmentInjector, s = Ro(o, i), a = JS(s) ? s.canActivate(t, e) : Le(i, () => s(t, e));
          return ss(a).pipe(Jt());
        }));
        return L(r).pipe(Ao());
      }
      function lw(e, t) {
        let n = t[t.length - 1], o = t.slice(0, t.length - 1).reverse().map((i) => KS(i)).filter((i) => i !== null).map((i) => Ko(() => {
          let s = i.guards.map((a) => {
            let u = i.node._environmentInjector, c = Ro(a, u), l = ew(c) ? c.canActivateChild(n, e) : Le(u, () => c(n, e));
            return ss(l).pipe(Jt());
          });
          return L(s).pipe(Ao());
        }));
        return L(o).pipe(Ao());
      }
      function dw(e, t, n, r) {
        let o = t && t.routeConfig ? t.routeConfig.canDeactivate : null;
        if (!o || o.length === 0) return L(true);
        let i = o.map((s) => {
          let a = t._environmentInjector, u = Ro(s, a);
          return Zf(() => tw(u) ? u.canDeactivate(e, t, n, r) : Le(a, () => u(e, t, n, r))).pipe(Jt());
        });
        return L(i).pipe(Ao());
      }
      function fw(e, t, n, r, o) {
        let i = t.canLoad;
        if (i === void 0 || i.length === 0) return L(true);
        let s = i.map((a) => {
          let u = Ro(a, e), c = Zf(() => XS(u) ? u.canLoad(t, n) : Le(e, () => u(t, n)));
          return o ? c.pipe(wv(o)) : c;
        });
        return L(s).pipe(Ao(), Mv(r));
      }
      function Zf(e) {
        try {
          return ss(e());
        } catch (t) {
          return new U((n) => n.error(t));
        }
      }
      function Mv(e) {
        return Ss(dt((t) => {
          if (typeof t != "boolean") throw Yi(e, t);
        }), ue((t) => t === true));
      }
      function pw(e, t, n, r, o, i) {
        let s = t.canMatch;
        if (!s || s.length === 0) return L(true);
        let a = s.map((u) => {
          let c = Ro(u, e);
          return Zf(() => nw(c) ? c.canMatch(t, n, o) : Le(e, () => c(t, n, o))).pipe(wv(i));
        });
        return L(a).pipe(Ao(), Mv(r));
      }
      function hw(e) {
        return et((t) => {
          let n = Tv(t.targetRouterState._root, e);
          return n.length === 0 ? L(t) : de(Promise.all(n).then(() => t));
        });
      }
      function Tv(e, t) {
        let n = [], r = e.value, o = r._futureSnapshot;
        if (o.routeConfig?._loadedComponent) o.component = o.routeConfig._loadedComponent, r.component = o.routeConfig._loadedComponent;
        else if (o.routeConfig?.loadComponent) {
          let i = o._environmentInjector;
          n.push(t.loadComponent(i, o.routeConfig).then((s) => {
            o.component = s, r.component = s;
          }));
        }
        for (let i of e.children) n.push(...Tv(i, t));
        return n;
      }
      var Kt = class e extends Error {
        name = "NoMatch";
        segmentGroup;
        constructor(t) {
          super(), this.segmentGroup = t || null, Object.setPrototypeOf(this, e.prototype);
        }
      };
      var os = class e extends Error {
        urlTree;
        name = "AbsoluteRedirect";
        constructor(t) {
          super(), this.urlTree = t, Object.setPrototypeOf(this, e.prototype);
        }
      };
      function gw(e) {
        throw new _(4e3, false);
      }
      function mw(e) {
        throw _v(false, He.GuardRejected);
      }
      var Uf = class {
        urlSerializer;
        urlTree;
        constructor(t, n) {
          this.urlSerializer = t, this.urlTree = n;
        }
        async lineralizeSegments(t, n) {
          let r = [], o = n.root;
          for (; ; ) {
            if (r = r.concat(o.segments), o.numberOfChildren === 0) return r;
            if (o.numberOfChildren > 1 || !o.children[x]) throw gw(`${t.redirectTo}`);
            o = o.children[x];
          }
        }
        async applyRedirectCommands(t, n, r, o, i) {
          let s = await yw(n, o, i);
          if (s instanceof Qe) throw new os(s);
          let a = this.applyRedirectCreateUrlTree(s, this.urlSerializer.parse(s), t, r);
          if (s[0] === "/") throw new os(a);
          return a;
        }
        applyRedirectCreateUrlTree(t, n, r, o) {
          let i = this.createSegmentGroup(t, n.root, r, o);
          return new Qe(i, this.createQueryParams(n.queryParams, this.urlTree.queryParams), n.fragment);
        }
        createQueryParams(t, n) {
          let r = {};
          return Object.entries(t).forEach(([o, i]) => {
            if (typeof i == "string" && i[0] === ":") {
              let a = i.substring(1);
              r[o] = n[a];
            } else r[o] = i;
          }), r;
        }
        createSegmentGroup(t, n, r, o) {
          let i = this.createSegments(t, n.segments, r, o), s = /* @__PURE__ */ Object.create(null);
          return Object.entries(n.children).forEach(([a, u]) => {
            s[a] = this.createSegmentGroup(t, u, r, o);
          }), new Q(i, s);
        }
        createSegments(t, n, r, o) {
          return n.map((i) => i.path[0] === ":" ? this.findPosParam(t, i, o) : this.findOrReturn(i, r));
        }
        findPosParam(t, n, r) {
          let o = r[n.path.substring(1)];
          if (!o) throw new _(4001, false);
          return o;
        }
        findOrReturn(t, n) {
          let r = 0;
          for (let o of n) {
            if (o.path === t.path) return n.splice(r), o;
            r++;
          }
          return t;
        }
      };
      function yw(e, t, n) {
        if (typeof e == "string") return Promise.resolve(e);
        let r = e;
        return _u(ss(Le(n, () => r(t))));
      }
      function Av(e, t) {
        return e.providers && !e._injector && (e._injector = Pi(e.providers, t, `Route: ${e.path}`)), e._injector ?? t;
      }
      function Zt(e) {
        return e.outlet || x;
      }
      function vw(e, t) {
        let n = e.filter((r) => Zt(r) === t);
        return n.push(...e.filter((r) => Zt(r) !== t)), n;
      }
      var Hf = { matched: false, consumedSegments: [], remainingSegments: [], parameters: {}, positionalParamSegments: {} };
      function Nv(e) {
        return { routeConfig: e.routeConfig, url: e.url, params: e.params, queryParams: e.queryParams, fragment: e.fragment, data: e.data, outlet: e.outlet, title: e.title, paramMap: e.paramMap, queryParamMap: e.queryParamMap };
      }
      function Dw(e, t, n, r, o, i, s) {
        let a = Rv(e, t, n);
        if (!a.matched) return L(a);
        let u = Nv(i(a));
        return r = Av(t, r), pw(r, t, n, o, u, s).pipe(ue((c) => c === true ? a : D({}, Hf)));
      }
      function Rv(e, t, n) {
        if (t.path === "") return t.pathMatch === "full" && (e.hasChildren() || n.length > 0) ? D({}, Hf) : { matched: true, consumedSegments: [], remainingSegments: n, parameters: {}, positionalParamSegments: {} };
        let o = (t.matcher || Xy)(n, e, t);
        if (!o) return D({}, Hf);
        let i = {};
        Object.entries(o.posParams ?? {}).forEach(([a, u]) => {
          i[a] = u.path;
        });
        let s = o.consumed.length > 0 ? D(D({}, i), o.consumed[o.consumed.length - 1].parameters) : i;
        return { matched: true, consumedSegments: o.consumed, remainingSegments: n.slice(o.consumed.length), parameters: s, positionalParamSegments: o.posParams ?? {} };
      }
      function Zy(e, t, n, r) {
        return n.length > 0 && _w(e, n, r) ? { segmentGroup: new Q(t, Ew(r, new Q(n, e.children))), slicedSegments: [] } : n.length === 0 && Iw(e, n, r) ? { segmentGroup: new Q(e.segments, Cw(e, n, r, e.children)), slicedSegments: n } : { segmentGroup: new Q(e.segments, e.children), slicedSegments: n };
      }
      function Cw(e, t, n, r) {
        let o = {};
        for (let i of n) if ($u(e, t, i) && !r[Zt(i)]) {
          let s = new Q([], {});
          o[Zt(i)] = s;
        }
        return D(D({}, r), o);
      }
      function Ew(e, t) {
        let n = {};
        n[x] = t;
        for (let r of e) if (r.path === "" && Zt(r) !== x) {
          let o = new Q([], {});
          n[Zt(r)] = o;
        }
        return n;
      }
      function _w(e, t, n) {
        return n.some((r) => $u(e, t, r) && Zt(r) !== x);
      }
      function Iw(e, t, n) {
        return n.some((r) => $u(e, t, r));
      }
      function $u(e, t, n) {
        return (e.hasChildren() || t.length > 0) && n.pathMatch === "full" ? false : n.path === "";
      }
      function bw(e, t, n) {
        return t.length === 0 && !e.hasChildren();
      }
      var $f = class {
      };
      async function Sw(e, t, n, r, o, i, s, a) {
        return new Gf(e, t, n, r, o, s, i, a).recognize();
      }
      var ww = 31;
      var Gf = class {
        injector;
        configLoader;
        rootComponentType;
        config;
        urlTree;
        paramsInheritanceStrategy;
        urlSerializer;
        abortSignal;
        applyRedirects;
        absoluteRedirectCount = 0;
        allowRedirects = true;
        queryParams;
        constructor(t, n, r, o, i, s, a, u) {
          this.injector = t, this.configLoader = n, this.rootComponentType = r, this.config = o, this.urlTree = i, this.paramsInheritanceStrategy = s, this.urlSerializer = a, this.abortSignal = u, this.applyRedirects = new Uf(this.urlSerializer, this.urlTree), this.queryParams = Object.freeze(D({}, this.urlTree.queryParams));
        }
        noMatchError(t) {
          return new _(4002, `'${t.segmentGroup}'`);
        }
        async recognize() {
          let t = Zy(this.urlTree.root, [], [], this.config).segmentGroup, { children: n, rootSnapshot: r } = await this.match(t), o = new Ze(r, n), i = new Ji("", o), s = lv(r, [], this.urlTree.queryParams, this.urlTree.fragment);
          return s.queryParams = this.urlTree.queryParams, i.url = this.urlSerializer.serialize(s), { state: i, tree: s };
        }
        async match(t) {
          let n = new wo([], Object.freeze({}), this.queryParams, this.urlTree.fragment, Object.freeze({}), x, this.rootComponentType, null, {}, this.injector);
          try {
            return { children: await this.processSegmentGroup(this.injector, this.config, t, x, n), rootSnapshot: n };
          } catch (r) {
            if (r instanceof os) return this.absoluteRedirectCount++, this.absoluteRedirectCount > ww && (this.allowRedirects = false), this.urlTree = r.urlTree, this.queryParams = Object.freeze(D({}, this.urlTree.queryParams)), this.match(r.urlTree.root);
            throw r instanceof Kt ? this.noMatchError(r) : r;
          }
        }
        async processSegmentGroup(t, n, r, o, i) {
          if (r.segments.length === 0 && r.hasChildren()) return this.processChildren(t, n, r, i);
          let s = await this.processSegment(t, n, r, r.segments, o, true, i);
          return s instanceof Ze ? [s] : [];
        }
        async processChildren(t, n, r, o) {
          let i = [];
          for (let u of Object.keys(r.children)) u === "primary" ? i.unshift(u) : i.push(u);
          let s = [];
          for (let u of i) {
            let c = r.children[u], l = vw(n, u), d = await this.processSegment(t, l, c, c.segments, u, true, o);
            d instanceof Ze && s.push(d);
          }
          let a = xv(s);
          return Mw(a), a;
        }
        async processSegment(t, n, r, o, i, s, a) {
          for (let u of n) try {
            return await this.processSegmentAgainstRoute(u._injector ?? t, n, u, r, o, i, s, a);
          } catch (c) {
            if (c instanceof Kt || bv(c)) continue;
            throw c;
          }
          if (bw(r, o)) return new $f();
          throw new Kt(r);
        }
        async processSegmentAgainstRoute(t, n, r, o, i, s, a, u) {
          if (Zt(r) !== s && (s === x || !$u(o, i, r) || !r.children?.length && !r.loadChildren || i.length === 0 && !o.hasChildren())) throw new Kt(o);
          if (r.redirectTo === void 0) return this.matchSegmentAgainstRoute(t, o, r, i, s, u);
          if (this.allowRedirects && a) return this.expandSegmentAgainstRouteUsingRedirect(t, o, n, r, i, s, u);
          throw new Kt(o);
        }
        async expandSegmentAgainstRouteUsingRedirect(t, n, r, o, i, s, a) {
          let { matched: u, parameters: c, consumedSegments: l, positionalParamSegments: d, remainingSegments: h } = Rv(n, o, i);
          if (!u) throw new Kt(n);
          let f = this.createSnapshot(t, o, i, c, a);
          if (this.abortSignal.aborted) throw new Error(this.abortSignal.reason);
          let C = await this.applyRedirects.applyRedirectCommands(l, o.redirectTo, d, Nv(f), t), b = await this.applyRedirects.lineralizeSegments(o, C);
          return this.processSegment(t, r, n, b.concat(h), s, false, a);
        }
        createSnapshot(t, n, r, o, i) {
          let s = new wo(r, o, this.queryParams, this.urlTree.fragment, Nw(n), Zt(n), n.component ?? n._loadedComponent ?? null, n, Rw(n), t), a = qf(s, i, this.paramsInheritanceStrategy);
          return s.params = a.params, s.data = a.data, s;
        }
        async matchSegmentAgainstRoute(t, n, r, o, i, s) {
          if (this.abortSignal.aborted) throw new Error(this.abortSignal.reason);
          let a = (Xe) => this.createSnapshot(t, r, Xe.consumedSegments, Xe.parameters, s), u = await _u(Dw(n, r, o, t, this.urlSerializer, a, this.abortSignal));
          if (r.path === "**" && (n.children = {}), !u?.matched) throw new Kt(n);
          t = Av(r, t);
          let { routes: c } = await this.getChildConfig(t, r, o), l = r._loadedInjector ?? t, { parameters: d, consumedSegments: h, remainingSegments: f } = u, C = this.createSnapshot(t, r, h, d, s), b = Zt(r) === i, { segmentGroup: S, slicedSegments: B } = b ? Zy(n, h, f, c) : { segmentGroup: n, slicedSegments: f };
          if (b && B.length === 0 && S.hasChildren()) {
            let Xe = await this.processChildren(l, c, S, C);
            return new Ze(C, Xe);
          }
          if (b && c.length === 0 && B.length === 0) return new Ze(C, []);
          let Y = await this.processSegment(l, c, S, B, b ? x : i, true, C);
          if (!b && !(Y instanceof Ze)) throw new Kt(n);
          return new Ze(C, Y instanceof Ze ? [Y] : []);
        }
        async getChildConfig(t, n, r) {
          if (n.children) return { routes: n.children, injector: t };
          if (n.loadChildren) {
            if (n._loadedRoutes !== void 0) {
              let i = n._loadedNgModuleFactory;
              return i && !n._loadedInjector && (n._loadedInjector = i.create(t).injector), { routes: n._loadedRoutes, injector: n._loadedInjector };
            }
            if (this.abortSignal.aborted) throw new Error(this.abortSignal.reason);
            if (await _u(fw(t, n, r, this.urlSerializer, this.abortSignal))) {
              let i = await this.configLoader.loadChildren(t, n);
              return n._loadedRoutes = i.routes, n._loadedInjector = i.injector, n._loadedNgModuleFactory = i.factory, i;
            }
            throw mw(n);
          }
          return { routes: [], injector: t };
        }
      };
      function Mw(e) {
        e.sort((t, n) => t.value.outlet === x ? -1 : n.value.outlet === x ? 1 : t.value.outlet.localeCompare(n.value.outlet));
      }
      function Tw(e) {
        let t = e.value.routeConfig;
        return t && t.path === "";
      }
      function xv(e) {
        let t = [], n = /* @__PURE__ */ new Set();
        for (let o of e) {
          if (!Tw(o)) {
            t.push(o);
            continue;
          }
          let i = t.find((s) => o.value.routeConfig === s.value.routeConfig);
          i !== void 0 ? (i.children.push(...o.children), n.add(i)) : t.push(o);
        }
        for (let o of n) {
          let i = xv(o.children);
          t.push(new Ze(o.value, i));
        }
        let r = t.filter((o) => !n.has(o));
        return Aw(r), r;
      }
      function Aw(e) {
        let t = /* @__PURE__ */ Object.create(null);
        e.forEach((n) => {
          let r = t[n.value.outlet];
          if (r) {
            let o = r.url.map((s) => s.toString()).join("/"), i = n.value.url.map((s) => s.toString()).join("/");
            throw new _(4006, false);
          }
          t[n.value.outlet] = n.value;
        });
      }
      function Nw(e) {
        return e.data || {};
      }
      function Rw(e) {
        return e.resolve || {};
      }
      function xw(e, t, n, r, o, i, s) {
        return $e(async (a) => {
          let { state: u, tree: c } = await Sw(e, t, n, r, a.extractedUrl, o, i, s);
          return T(D({}, a), { targetSnapshot: u, urlAfterRedirects: c });
        });
      }
      function Ow(e) {
        return $e((t) => {
          let { targetSnapshot: n, guards: { canActivateChecks: r } } = t;
          if (!r.length) return L(t);
          let o = new Set(r.map((a) => a.route)), i = /* @__PURE__ */ new Set();
          for (let a of o) if (!i.has(a)) for (let u of Ov(a)) i.add(u);
          let s = 0;
          return de(i).pipe(Yo((a) => o.has(a) ? kw(a, n, e) : (a.data = qf(a, a.parent, e).resolve, L(void 0))), dt(() => s++), zs(1), $e((a) => s === i.size ? L(t) : Oe));
        });
      }
      function Ov(e) {
        let t = e.children.map((n) => Ov(n)).flat();
        return [e, ...t];
      }
      function kw(e, t, n) {
        let r = e.routeConfig, o = e._resolve;
        return r?.title !== void 0 && !vv(r) && (o[is] = r.title), Ko(() => (e.data = qf(e, e.parent, n).resolve, Fw(o, e, t).pipe(ue((i) => (e._resolvedData = i, e.data = D(D({}, e.data), i), null)))));
      }
      function Fw(e, t, n) {
        let r = xf(e);
        if (r.length === 0) return L({});
        let o = {};
        return de(r).pipe($e((i) => Pw(e[i], t, n).pipe(Jt(), dt((s) => {
          if (s instanceof vn) throw Yi(new Gn(), s);
          o[i] = s;
        }))), zs(1), ue(() => o), ar((i) => bv(i) ? Oe : Rc(i)));
      }
      function Pw(e, t, n) {
        let r = t._environmentInjector, o = Ro(e, r), i = o.resolve ? o.resolve(t, n) : Le(r, () => o(t, n));
        return ss(i);
      }
      var kv = new w("");
      function Fv(e) {
        return et((t) => {
          let n = e(t);
          return n ? de(n).pipe(ue(() => t)) : L(t);
        });
      }
      var Qf = (() => {
        class e {
          buildTitle(n) {
            let r, o = n.root;
            for (; o !== void 0; ) r = this.getResolvedTitleForRoute(o) ?? r, o = o.children.find((i) => i.outlet === x);
            return r;
          }
          getResolvedTitleForRoute(n) {
            return n.data[is];
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: () => v(Pv) });
        }
        return e;
      })();
      var Pv = (() => {
        class e extends Qf {
          title;
          constructor(n) {
            super(), this.title = n;
          }
          updateTitle(n) {
            let r = this.buildTitle(n);
            r !== void 0 && this.title.setTitle(r);
          }
          static \u0275fac = function(r) {
            return new (r || e)(O(Gy));
          };
          static \u0275prov = W({ token: e, factory: e.\u0275fac, providedIn: "root" });
        }
        return e;
      })();
      var xo = new w("", { factory: () => ({}) });
      var cs = new w("");
      var Lv = (() => {
        class e {
          componentLoaders = /* @__PURE__ */ new WeakMap();
          childrenLoaders = /* @__PURE__ */ new WeakMap();
          onLoadStartListener;
          onLoadEndListener;
          compiler = v(af);
          async loadComponent(n, r) {
            if (this.componentLoaders.get(r)) return this.componentLoaders.get(r);
            if (r._loadedComponent) return Promise.resolve(r._loadedComponent);
            this.onLoadStartListener && this.onLoadStartListener(r);
            let o = (async () => {
              try {
                let i = await ev(Le(n, () => r.loadComponent())), s = await jv(lf(i));
                return this.onLoadEndListener && this.onLoadEndListener(r), r._loadedComponent = s, s;
              } finally {
                this.componentLoaders.delete(r);
              }
            })();
            return this.componentLoaders.set(r, o), o;
          }
          loadChildren(n, r) {
            if (this.childrenLoaders.get(r)) return this.childrenLoaders.get(r);
            if (r._loadedRoutes) return Promise.resolve({ routes: r._loadedRoutes, injector: r._loadedInjector });
            this.onLoadStartListener && this.onLoadStartListener(r);
            let o = (async () => {
              try {
                let i = await Vv(r, this.compiler, n, this.onLoadEndListener);
                return r._loadedRoutes = i.routes, r._loadedInjector = i.injector, r._loadedNgModuleFactory = i.factory, i;
              } finally {
                this.childrenLoaders.delete(r);
              }
            })();
            return this.childrenLoaders.set(r, o), o;
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      async function Vv(e, t, n, r) {
        let o = await ev(Le(n, () => e.loadChildren())), i = await jv(lf(o)), s;
        i instanceof ou || Array.isArray(i) ? s = i : s = await t.compileModuleAsync(i), r && r(e);
        let a, u, c = false, l;
        return Array.isArray(s) ? (u = s, c = true) : (a = s.create(n).injector, l = s, u = a.get(cs, [], { optional: true, self: true }).flat()), { routes: u.map(Yf), injector: a, factory: l };
      }
      async function jv(e) {
        return e;
      }
      var Gu = (() => {
        class e {
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: () => v(Lw) });
        }
        return e;
      })();
      var Lw = (() => {
        class e {
          shouldProcessUrl(n) {
            return true;
          }
          extract(n) {
            return n;
          }
          merge(n, r) {
            return n;
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      var Bv = new w("");
      var Vw = () => {
      };
      var Uv = new w("");
      var Hv = (() => {
        class e {
          currentNavigation = R(null, { equal: () => false });
          currentTransition = null;
          lastSuccessfulNavigation = R(null);
          events = new le();
          transitionAbortWithErrorSubject = new le();
          configLoader = v(Lv);
          environmentInjector = v(we);
          destroyRef = v(Ge);
          urlSerializer = v(No);
          rootContexts = v(Vr);
          location = v(Fr);
          inputBindingEnabled = v(Hu, { optional: true }) !== null;
          titleStrategy = v(Qf);
          options = v(xo, { optional: true }) || {};
          paramsInheritanceStrategy = this.options.paramsInheritanceStrategy || US;
          urlHandlingStrategy = v(Gu);
          createViewTransition = v(Bv, { optional: true });
          navigationErrorHandler = v(Uv, { optional: true });
          routerResourcesFeature = v(kv, { optional: true });
          navigationId = 0;
          get hasRequestedNavigation() {
            return this.navigationId !== 0;
          }
          transitions;
          afterPreactivation = () => L(void 0);
          rootComponentType = null;
          destroyed = false;
          constructor() {
            let n = (o) => this.events.next(new Ou(o)), r = (o) => this.events.next(new ku(o));
            this.configLoader.onLoadEndListener = r, this.configLoader.onLoadStartListener = n, this.destroyRef.onDestroy(() => {
              this.destroyed = true;
            });
          }
          complete() {
            this.transitions?.complete();
          }
          handleNavigationRequest(n) {
            let r = ++this.navigationId;
            $(() => {
              this.transitions?.next(T(D({}, n), { extractedUrl: this.urlHandlingStrategy.extract(n.rawUrl), targetSnapshot: null, targetRouterState: null, guards: { canActivateChecks: [], canDeactivateChecks: [] }, guardsResult: null, id: r, routesRecognizeHandler: {}, beforeActivateHandler: {} }));
            });
          }
          setupNavigations(n) {
            return this.transitions = new xe(null), this.transitions.pipe(Lt((r) => r !== null), et((r) => {
              let o = true, i = false, s = new AbortController(), a = () => !i && this.currentTransition?.id === r.id;
              return L(r).pipe(et((u) => {
                if (this.navigationId > r.id) return this.cancelNavigationTransition(r, "", He.SupersededByNewNavigation), Oe;
                this.currentTransition = r;
                let c = this.lastSuccessfulNavigation();
                this.currentNavigation.set({ id: u.id, initialUrl: u.rawUrl, extractedUrl: u.extractedUrl, targetBrowserUrl: typeof u.extras.browserUrl == "string" ? this.urlSerializer.parse(u.extras.browserUrl) : u.extras.browserUrl, trigger: u.source, extras: u.extras, previousNavigation: c ? T(D({}, c), { previousNavigation: null }) : null, abort: () => s.abort(), routesRecognizeHandler: u.routesRecognizeHandler, beforeActivateHandler: u.beforeActivateHandler });
                let l = !n.navigated || this.isUpdatingInternalState() || this.isUpdatedBrowserUrl(), d = u.extras.onSameUrlNavigation ?? n.onSameUrlNavigation;
                if (!l && d !== "reload") return this.events.next(new yn(u.id, this.urlSerializer.serialize(u.rawUrl), "", es.IgnoredSameUrlNavigation)), u.resolve(false), Oe;
                if (this.urlHandlingStrategy.shouldProcessUrl(u.rawUrl)) return L(u).pipe(et((h) => (this.events.next(new jr(h.id, this.urlSerializer.serialize(h.extractedUrl), h.source, h.restoredState)), h.id !== this.navigationId ? Oe : Promise.resolve(h))), xw(this.environmentInjector, this.configLoader, this.rootComponentType, n.config, this.urlSerializer, this.paramsInheritanceStrategy, s.signal), dt((h) => {
                  r.targetSnapshot = h.targetSnapshot, r.urlAfterRedirects = h.urlAfterRedirects, this.currentNavigation.update((f) => (f.finalUrl = h.urlAfterRedirects, f)), this.events.next(new ns());
                }), et((h) => de(r.routesRecognizeHandler.deferredHandle ?? L(void 0)).pipe(ue(() => h))), dt(() => {
                  let h = new ts(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects), u.targetSnapshot);
                  this.events.next(h);
                }));
                if (l && this.urlHandlingStrategy.shouldProcessUrl(u.currentRawUrl)) {
                  let { id: h, extractedUrl: f, source: C, restoredState: b, extras: S } = u, B = new jr(h, this.urlSerializer.serialize(f), C, b);
                  this.events.next(B);
                  let Y = mv(this.rootComponentType, this.environmentInjector).snapshot;
                  return this.currentTransition = r = T(D({}, u), { targetSnapshot: Y, urlAfterRedirects: f, extras: T(D({}, S), { skipLocationChange: false, replaceUrl: false }) }), this.currentNavigation.update((Xe) => (Xe.finalUrl = f, Xe)), L(r);
                } else return this.events.next(new yn(u.id, this.urlSerializer.serialize(u.extractedUrl), "", es.IgnoredByUrlHandlingStrategy)), u.resolve(false), Oe;
              }), ue((u) => {
                let c = new Au(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects), u.targetSnapshot);
                return this.events.next(c), this.currentTransition = r = T(D({}, u), { guards: qS(u.targetSnapshot, u.currentSnapshot, this.rootContexts) }), r;
              }), ow((u) => this.events.next(u)), et((u) => {
                if (r.guardsResult = u.guardsResult, u.guardsResult && typeof u.guardsResult != "boolean") throw Yi(this.urlSerializer, u.guardsResult);
                let c = new Nu(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects), u.targetSnapshot, !!u.guardsResult);
                if (this.events.next(c), !a()) return Oe;
                if (!u.guardsResult) return this.cancelNavigationTransition(u, "", He.GuardRejected), Oe;
                if (u.guards.canActivateChecks.length === 0) return L(u);
                let l = new Ru(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects), u.targetSnapshot);
                if (this.events.next(l), !a()) return Oe;
                let d = false;
                return L(u).pipe(Ow(this.paramsInheritanceStrategy), dt({ next: () => {
                  d = true;
                  let h = new xu(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects), u.targetSnapshot);
                  this.events.next(h);
                }, complete: () => {
                  d || this.cancelNavigationTransition(u, "", He.NoDataFromResolver);
                } }));
              }), et((u) => {
                let { newlyCreatedRoutes: c, state: l } = $S(n.routeReuseStrategy, u.targetSnapshot, u.currentRouterState);
                return this.currentTransition = r = u = T(D({}, u), { targetRouterState: l, newlyCreatedRoutes: c }), this.currentNavigation.update((d) => (d.targetRouterState = l, d)), L(u);
              }), et((u) => {
                let c = L(u).pipe(hw(this.configLoader));
                if (!this.routerResourcesFeature) return c;
                let l = L(u).pipe(this.routerResourcesFeature.setupAndRunResources(s.signal));
                return Gs([c, l]).pipe(ue(() => u));
              }), Fv(() => this.afterPreactivation()), et(() => {
                let { currentSnapshot: u, targetSnapshot: c } = r, l = this.createViewTransition?.(this.environmentInjector, u.root, c.root, r.hasUAVisualTransition);
                return l ? de(l).pipe(ue(() => r)) : L(r);
              }), An(1), et((u) => {
                o = false, this.events.next(new Mo());
                let c = r.beforeActivateHandler.deferredHandle;
                return c ? de(c.then(() => u)) : L(u);
              }), dt((u) => {
                new Bf(n.routeReuseStrategy, r.targetRouterState, r.currentRouterState, (c) => this.events.next(c), this.inputBindingEnabled).activate(this.rootContexts), u.newlyCreatedRoutes?.clear(), a() && ($v(u.targetRouterState), i = true, this.currentNavigation.update((c) => (c.abort = Vw, c)), this.lastSuccessfulNavigation.set($(this.currentNavigation)), this.events.next(new Ft(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects))), this.titleStrategy?.updateTitle(u.targetRouterState.snapshot), u.resolve(true));
              }), Zo(Sv(s.signal).pipe(Lt(() => !i && o), dt(() => {
                this.cancelNavigationTransition(r, s.signal.reason + "", He.Aborted);
              }))), dt({ complete: () => {
                i = true;
              } }), Zo(this.transitionAbortWithErrorSubject.pipe(dt((u) => {
                throw u;
              }))), Oc(() => {
                s.abort(), i || this.cancelNavigationTransition(r, "", He.SupersededByNewNavigation), this.currentTransition?.id === r.id && (this.currentNavigation.set(null), this.currentTransition = null);
              }), ar((u) => {
                if (i = true, Qy(r), this.destroyed) return r.resolve(false), Oe;
                if (u instanceof vn && (u = Yi(this.urlSerializer, u)), Iv(u)) this.events.next(new Et(r.id, this.urlSerializer.serialize(r.extractedUrl), u.message, u.cancellationCode)), WS(u) ? this.events.next(new To(u.url, u.navigationBehaviorOptions)) : r.resolve(false);
                else {
                  let c = new Br(r.id, this.urlSerializer.serialize(r.extractedUrl), u, r.targetSnapshot ?? void 0);
                  try {
                    let l = Le(this.environmentInjector, () => this.navigationErrorHandler?.(c));
                    if (l instanceof vn) {
                      let { message: d, cancellationCode: h } = Yi(this.urlSerializer, l);
                      this.events.next(new Et(r.id, this.urlSerializer.serialize(r.extractedUrl), d, h)), this.events.next(new To(l.redirectTo, l.navigationBehaviorOptions));
                    } else throw this.events.next(c), u;
                  } catch (l) {
                    this.options.resolveNavigationPromiseOnError ? r.resolve(false) : r.reject(l);
                  }
                }
                return Oe;
              }));
            }));
          }
          cancelNavigationTransition(n, r, o) {
            Qy(n);
            let i = new Et(n.id, this.urlSerializer.serialize(n.extractedUrl), r, o);
            this.events.next(i), n.resolve(false);
          }
          isUpdatingInternalState() {
            return this.currentTransition?.extractedUrl.toString() !== this.currentTransition?.currentUrlTree.toString();
          }
          isUpdatedBrowserUrl() {
            let n = this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(true))), r = $(this.currentNavigation), o = r?.targetBrowserUrl ?? r?.extractedUrl;
            return n.toString() !== o?.toString() && !r?.extras.skipLocationChange;
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      function jw(e) {
        return e !== Ki;
      }
      function Qy(e) {
        for (let t of e.newlyCreatedRoutes ?? []) t._localInjector?.destroy(), t._localInjector = void 0;
        $v(e.targetRouterState);
      }
      function $v(e) {
        if (!e) return;
        let t = (n) => {
          n.value.pending?.set(false), n.children.forEach(t);
        };
        t(e._root);
      }
      var Gv = new w("");
      var zv = (() => {
        class e {
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: () => v(Bw) });
        }
        return e;
      })();
      var Bu = class {
        shouldDetach(t) {
          return false;
        }
        store(t, n) {
        }
        shouldAttach(t) {
          return false;
        }
        retrieve(t) {
          return null;
        }
        shouldReuseRoute(t, n) {
          return t.routeConfig === n.routeConfig;
        }
        shouldDestroyInjector(t) {
          return true;
        }
      };
      var Bw = (() => {
        class e extends Bu {
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      var zu = (() => {
        class e {
          urlSerializer = v(No);
          options = v(xo, { optional: true }) || {};
          canceledNavigationResolution = this.options.canceledNavigationResolution || "replace";
          location = v(Fr);
          urlHandlingStrategy = v(Gu);
          urlUpdateStrategy = this.options.urlUpdateStrategy || "deferred";
          currentUrlTree = new Qe();
          getCurrentUrlTree() {
            return this.currentUrlTree;
          }
          rawUrlTree = this.currentUrlTree;
          getRawUrlTree() {
            return this.rawUrlTree;
          }
          createBrowserPath({ finalUrl: n, initialUrl: r, targetBrowserUrl: o }) {
            let i = n !== void 0 ? this.urlHandlingStrategy.merge(n, r) : r, s = o ?? i;
            return s instanceof Qe ? this.urlSerializer.serialize(s) : s;
          }
          routerUrlState(n) {
            return n?.targetBrowserUrl === void 0 || n?.finalUrl === void 0 ? {} : { \u0275routerUrl: this.urlSerializer.serialize(n.finalUrl) };
          }
          commitTransition({ targetRouterState: n, finalUrl: r, initialUrl: o }) {
            r && n ? (this.currentUrlTree = r, this.rawUrlTree = this.urlHandlingStrategy.merge(r, o), this.routerState = n) : this.rawUrlTree = o;
          }
          routerState = mv(null, v(we));
          getRouterState() {
            return this.routerState;
          }
          _stateMemento = this.createStateMemento();
          get stateMemento() {
            return this._stateMemento;
          }
          updateStateMemento() {
            this._stateMemento = this.createStateMemento();
          }
          createStateMemento() {
            return { rawUrlTree: this.rawUrlTree, currentUrlTree: this.currentUrlTree, routerState: this.routerState };
          }
          restoredState() {
            return this.location.getState();
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: () => v(Uw) });
        }
        return e;
      })();
      var Uw = (() => {
        class e extends zu {
          currentPageId = 0;
          lastSuccessfulId = -1;
          get browserPageId() {
            return this.canceledNavigationResolution !== "computed" ? this.currentPageId : this.restoredState()?.\u0275routerPageId ?? this.currentPageId;
          }
          registerNonRouterCurrentEntryChangeListener(n) {
            return this.location.subscribe((r) => {
              r.type === "popstate" && setTimeout(() => {
                n(r.url, r.state, "popstate", { replaceUrl: true }, r.hasUAVisualTransition);
              });
            });
          }
          handleRouterEvent(n, r) {
            n instanceof jr ? this.updateStateMemento() : n instanceof yn ? this.commitTransition(r) : n instanceof ts ? this.urlUpdateStrategy === "eager" && (r.extras.skipLocationChange || this.setBrowserUrl(this.createBrowserPath(r), r)) : n instanceof Mo ? (this.commitTransition(r), this.urlUpdateStrategy === "deferred" && !r.extras.skipLocationChange && this.setBrowserUrl(this.createBrowserPath(r), r)) : n instanceof Et ? Cv(n) ? n.code === He.Redirect && this.routerState === r.targetRouterState && this.resetInternalState(r) : this.restoreHistory(r) : n instanceof Br ? this.restoreHistory(r, true) : n instanceof Ft && (this.lastSuccessfulId = n.id, this.currentPageId = this.browserPageId);
          }
          setBrowserUrl(n, r) {
            let { extras: o, id: i } = r, { replaceUrl: s, state: a } = o;
            if (this.location.isCurrentPathEqualTo(n) || s) {
              let u = this.browserPageId, c = D(D({}, a), this.generateNgRouterState(i, u, r));
              this.location.replaceState(n, "", c);
            } else {
              let u = D(D({}, a), this.generateNgRouterState(i, this.browserPageId + 1, r));
              this.location.go(n, "", u);
            }
          }
          restoreHistory(n, r = false) {
            if (this.canceledNavigationResolution === "computed") {
              let o = this.browserPageId, i = this.currentPageId - o;
              i !== 0 && this.lastSuccessfulId !== -1 ? this.location.historyGo(i) : this.getCurrentUrlTree() === n.finalUrl && i === 0 && (this.resetInternalState(n), this.resetUrlToCurrentUrlTree());
            } else this.canceledNavigationResolution === "replace" && (r && this.resetInternalState(n), this.resetUrlToCurrentUrlTree());
          }
          resetInternalState({ finalUrl: n }) {
            this.routerState = this.stateMemento.routerState, this.currentUrlTree = this.stateMemento.currentUrlTree, this.rawUrlTree = this.urlHandlingStrategy.merge(this.currentUrlTree, n ?? this.rawUrlTree);
          }
          resetUrlToCurrentUrlTree() {
            this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()), "", this.generateNgRouterState(this.lastSuccessfulId, this.currentPageId));
          }
          generateNgRouterState(n, r, o) {
            return this.canceledNavigationResolution === "computed" ? D({ navigationId: n, \u0275routerPageId: r }, this.routerUrlState(o)) : D({ navigationId: n }, this.routerUrlState(o));
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      function Xf(e, t) {
        e.events.pipe(Lt((n) => n instanceof Ft || n instanceof Et || n instanceof Br || n instanceof yn), ue((n) => n instanceof Ft || n instanceof yn ? 0 : (n instanceof Et ? n.code === He.Redirect || n.code === He.SupersededByNewNavigation : false) ? 2 : 1), Lt((n) => n !== 2), An(1)).subscribe(() => {
          t();
        });
      }
      var Ur = (() => {
        class e {
          get currentUrlTree() {
            return this.stateManager.getCurrentUrlTree();
          }
          get rawUrlTree() {
            return this.stateManager.getRawUrlTree();
          }
          disposed = false;
          nonRouterCurrentEntryChangeSubscription;
          console = v(Jd);
          stateManager = v(zu);
          options = v(xo, { optional: true }) || {};
          pendingTasks = v(jn);
          urlUpdateStrategy = this.options.urlUpdateStrategy || "deferred";
          navigationTransitions = v(Hv);
          urlSerializer = v(No);
          location = v(Fr);
          urlHandlingStrategy = v(Gu);
          injector = v(we);
          _events = new le();
          get events() {
            return this._events;
          }
          get routerState() {
            return this.stateManager.getRouterState();
          }
          navigated = false;
          routeReuseStrategy = v(zv);
          injectorCleanup = v(Gv, { optional: true });
          onSameUrlNavigation = this.options.onSameUrlNavigation || "ignore";
          config = v(cs, { optional: true })?.flat() ?? [];
          componentInputBindingEnabled = !!v(Hu, { optional: true });
          currentNavigation = this.navigationTransitions.currentNavigation.asReadonly();
          constructor() {
            this.resetConfig(this.config), this.navigationTransitions.setupNavigations(this).subscribe({ error: (n) => {
            } }), this.subscribeToNavigationEvents();
          }
          eventsSubscription = new Se();
          subscribeToNavigationEvents() {
            let n = this.navigationTransitions.events.subscribe((r) => {
              try {
                let o = this.navigationTransitions.currentTransition, i = $(this.navigationTransitions.currentNavigation);
                if (o !== null && i !== null) {
                  if (this.stateManager.handleRouterEvent(r, i), r instanceof Et && r.code !== He.Redirect && r.code !== He.SupersededByNewNavigation) this.navigated = true;
                  else if (r instanceof Ft) this.navigated = true, this.injectorCleanup?.(this.routeReuseStrategy, this.routerState, this.config);
                  else if (r instanceof To) {
                    let s = r.navigationBehaviorOptions, a = this.urlHandlingStrategy.merge(r.url, o.currentRawUrl), u = D({ scroll: o.extras.scroll, focusReset: o.extras.focusReset, browserUrl: o.extras.browserUrl, info: o.extras.info, skipLocationChange: o.extras.skipLocationChange, replaceUrl: o.extras.replaceUrl || this.urlUpdateStrategy === "eager" || jw(o.source) }, s);
                    this.scheduleNavigation(a, Ki, null, u, o.hasUAVisualTransition, { resolve: o.resolve, reject: o.reject, promise: o.promise });
                  }
                }
                HS(r) && this._events.next(r);
              } catch (o) {
                this.navigationTransitions.transitionAbortWithErrorSubject.next(o);
              }
            });
            this.eventsSubscription.add(n);
          }
          resetRootComponentType(n) {
            this.routerState.root.component = n, this.navigationTransitions.rootComponentType = n;
          }
          initialNavigation() {
            this.setUpLocationChangeListener(), this.navigationTransitions.hasRequestedNavigation || this.navigateToSyncWithBrowser(this.location.path(true), Ki, this.stateManager.restoredState(), { replaceUrl: true });
          }
          setUpLocationChangeListener() {
            this.nonRouterCurrentEntryChangeSubscription ??= this.stateManager.registerNonRouterCurrentEntryChangeListener((n, r, o, i, s) => {
              this.navigateToSyncWithBrowser(n, o, r, i, s);
            });
          }
          navigateToSyncWithBrowser(n, r, o, i, s) {
            let a = o?.navigationId ? o : null, u = o?.\u0275routerUrl ?? n;
            if (o?.\u0275routerUrl && (i = T(D({}, i), { browserUrl: n })), o) {
              let l = D({}, o);
              delete l.navigationId, delete l.\u0275routerPageId, delete l.\u0275routerUrl, Object.keys(l).length !== 0 && (i.state = l);
            }
            let c = this.parseUrl(u);
            this.scheduleNavigation(c, r, a, i, s).catch((l) => {
              this.disposed || this.injector.get(yt)(l);
            });
          }
          get url() {
            return this.serializeUrl(this.currentUrlTree);
          }
          getCurrentNavigation() {
            return $(this.navigationTransitions.currentNavigation);
          }
          get lastSuccessfulNavigation() {
            return this.navigationTransitions.lastSuccessfulNavigation;
          }
          resetConfig(n) {
            this.config = n.map(Yf), this.navigated = false;
          }
          ngOnDestroy() {
            this.dispose();
          }
          dispose() {
            this._events.unsubscribe(), this.navigationTransitions.complete(), this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(), this.nonRouterCurrentEntryChangeSubscription = void 0, this.disposed = true, this.eventsSubscription.unsubscribe();
          }
          createUrlTree(n, r = {}) {
            let { relativeTo: o, queryParams: i, fragment: s, queryParamsHandling: a, preserveFragment: u } = r, c = u ? this.currentUrlTree.fragment : s, l = null;
            switch (a ?? this.options.defaultQueryParamsHandling) {
              case "merge":
                l = D(D({}, this.currentUrlTree.queryParams), i);
                break;
              case "preserve":
                l = this.currentUrlTree.queryParams;
                break;
              default:
                l = i || null;
            }
            let d;
            try {
              let h = o ? o.snapshot : this.routerState.snapshot.root;
              d = dv(h);
            } catch {
              (typeof n[0] != "string" || n[0][0] !== "/") && (n = []), d = this.currentUrlTree.root;
            }
            return fv(d, n, l, c ?? null, this.urlSerializer);
          }
          navigateByUrl(n, r = { skipLocationChange: false }) {
            let o = zn(n) ? n : this.parseUrl(n), i = this.urlHandlingStrategy.merge(o, this.rawUrlTree);
            return this.scheduleNavigation(i, Ki, null, r);
          }
          navigate(n, r = { skipLocationChange: false }) {
            return Hw(n), this.navigateByUrl(this.createUrlTree(n, r), r);
          }
          serializeUrl(n) {
            return this.urlSerializer.serialize(n);
          }
          parseUrl(n) {
            try {
              return this.urlSerializer.parse(n);
            } catch {
              return this.console.warn(On(4018, false)), this.urlSerializer.parse("/");
            }
          }
          isActive(n, r) {
            let o;
            if (r === true ? o = D({}, zf) : r === false ? o = D({}, So) : o = D(D({}, So), r), zn(n)) return Iu(this.currentUrlTree, n, o);
            let i = this.parseUrl(n);
            return Iu(this.currentUrlTree, i, o);
          }
          scheduleNavigation(n, r, o, i, s, a) {
            if (this.disposed) return Promise.resolve(false);
            let u, c, l;
            a ? (u = a.resolve, c = a.reject, l = a.promise) : l = new Promise((h, f) => {
              u = h, c = f;
            });
            let d = this.pendingTasks.add();
            return Xf(this, () => {
              queueMicrotask(() => this.pendingTasks.remove(d));
            }), this.navigationTransitions.handleNavigationRequest({ source: r, restoredState: o, currentUrlTree: this.currentUrlTree, currentRawUrl: this.currentUrlTree, rawUrl: n, extras: i, hasUAVisualTransition: s, resolve: u, reject: c, promise: l, currentSnapshot: this.routerState.snapshot, currentRouterState: this.routerState }), l.catch(Promise.reject.bind(Promise));
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      function Hw(e) {
        for (let t = 0; t < e.length; t++) if (e[t] == null) throw new _(4008, false);
      }
      var Gw = (() => {
        class e {
          router = v(Ur);
          stateManager = v(zu);
          fragment = R("");
          queryParams = R({});
          path = R("");
          serializer = v(No);
          constructor() {
            this.updateState(), this.router.events?.subscribe((n) => {
              n instanceof Ft && this.updateState();
            });
          }
          updateState() {
            let { fragment: n, root: r, queryParams: o } = this.stateManager.getCurrentUrlTree();
            this.fragment.set(n), this.queryParams.set(o), this.path.set(this.serializer.serialize(new Qe(r)));
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275prov = ge({ token: e, factory: e.\u0275fac });
        }
        return e;
      })();
      var Oo = (() => {
        class e {
          router;
          route;
          tabIndexAttribute;
          renderer;
          el;
          locationStrategy;
          hrefAttributeValue = v(new cu("href"), { optional: true });
          reactiveHref = uf(() => {
            if (!this.isAnchorElement) return this.hrefAttributeValue;
            this.reactiveRouterState.path(), this._preserveFragment() && this.reactiveRouterState.fragment();
            let n = (r) => r === "preserve" || r === "merge";
            return (n(this._queryParamsHandling()) || n(this.options?.defaultQueryParamsHandling)) && this.reactiveRouterState.queryParams(), this.computeHref(this.createUrlTree());
          });
          get href() {
            return $(this.reactiveHref);
          }
          set href(n) {
            this.reactiveHref.set(n);
          }
          set target(n) {
            this._target.set(n);
          }
          get target() {
            return $(this._target);
          }
          _target = R(void 0);
          set queryParams(n) {
            this._queryParams.set(n);
          }
          get queryParams() {
            return $(this._queryParams);
          }
          _queryParams = R(void 0, { equal: () => false });
          set fragment(n) {
            this._fragment.set(n);
          }
          get fragment() {
            return $(this._fragment);
          }
          _fragment = R(void 0);
          set queryParamsHandling(n) {
            this._queryParamsHandling.set(n);
          }
          get queryParamsHandling() {
            return $(this._queryParamsHandling);
          }
          _queryParamsHandling = R(void 0);
          set state(n) {
            this._state.set(n);
          }
          get state() {
            return $(this._state);
          }
          _state = R(void 0, { equal: () => false });
          set info(n) {
            this._info.set(n);
          }
          get info() {
            return $(this._info);
          }
          _info = R(void 0, { equal: () => false });
          set relativeTo(n) {
            this._relativeTo.set(n);
          }
          get relativeTo() {
            return $(this._relativeTo);
          }
          _relativeTo = R(void 0);
          set preserveFragment(n) {
            this._preserveFragment.set(n);
          }
          get preserveFragment() {
            return $(this._preserveFragment);
          }
          _preserveFragment = R(false);
          set skipLocationChange(n) {
            this._skipLocationChange.set(n);
          }
          get skipLocationChange() {
            return $(this._skipLocationChange);
          }
          _skipLocationChange = R(false);
          set replaceUrl(n) {
            this._replaceUrl.set(n);
          }
          get replaceUrl() {
            return $(this._replaceUrl);
          }
          _replaceUrl = R(false);
          browserUrl = ji(void 0);
          scroll = ji(void 0);
          isAnchorElement;
          onChanges = new le();
          applicationErrorHandler = v(yt);
          options = v(xo, { optional: true });
          reactiveRouterState = v(Gw);
          constructor(n, r, o, i, s, a) {
            this.router = n, this.route = r, this.tabIndexAttribute = o, this.renderer = i, this.el = s, this.locationStrategy = a;
            let u = s.nativeElement.tagName?.toLowerCase();
            this.isAnchorElement = u === "a" || u === "area" || !!(typeof customElements == "object" && customElements.get(u)?.observedAttributes?.includes?.("href"));
          }
          setTabIndexIfNotOnNativeEl(n) {
            this.tabIndexAttribute != null || this.isAnchorElement || this.applyAttributeValue("tabindex", n);
          }
          ngOnChanges(n) {
            this.onChanges.next(this);
          }
          routerLinkInput = R(null);
          set routerLink(n) {
            n == null ? (this.routerLinkInput.set(null), this.setTabIndexIfNotOnNativeEl(null)) : (zn(n) ? this.routerLinkInput.set(n) : this.routerLinkInput.set(Array.isArray(n) ? n : [n]), this.setTabIndexIfNotOnNativeEl("0"));
          }
          onClick(n, r, o, i, s) {
            let a = this.urlTree;
            if (a === null || this.isAnchorElement && (n !== 0 || r || o || i || s || typeof this.target == "string" && this.target != "_self")) return true;
            let u = this.browserUrl(), c = this.scroll(), l = D(D({ skipLocationChange: this.skipLocationChange, replaceUrl: this.replaceUrl, state: this.state, info: this.info }, u !== void 0 && { browserUrl: u }), c !== void 0 && { scroll: c });
            return this.router.navigateByUrl(a, l)?.catch((d) => {
              this.applicationErrorHandler(d);
            }), !this.isAnchorElement;
          }
          ngOnDestroy() {
          }
          applyAttributeValue(n, r) {
            let o = this.renderer, i = this.el.nativeElement;
            r !== null ? o.setAttribute(i, n, r) : o.removeAttribute(i, n);
          }
          createUrlTree() {
            let n = this.routerLinkInput();
            return n === null || !this.router.createUrlTree ? null : zn(n) ? n : this.router.createUrlTree(n, { relativeTo: this._relativeTo() !== void 0 ? this._relativeTo() : this.route, queryParams: this._queryParams(), fragment: this._fragment(), queryParamsHandling: this._queryParamsHandling(), preserveFragment: this._preserveFragment() });
          }
          get urlTree() {
            return $(() => this.createUrlTree());
          }
          computeHref(n) {
            return n !== null && this.locationStrategy ? this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(n)) ?? "" : null;
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(Ur), P(mn), xi("tabindex"), P(ut), P(tt), P(qt));
          };
          static \u0275dir = ce({ type: e, selectors: [["", "routerLink", ""]], hostVars: 2, hostBindings: function(r, o) {
            r & 1 && q("click", function(s) {
              return o.onClick(s.button, s.ctrlKey, s.shiftKey, s.altKey, s.metaKey);
            }), r & 2 && zt("href", o.reactiveHref(), Rd)("target", o._target());
          }, inputs: { target: "target", queryParams: "queryParams", fragment: "fragment", queryParamsHandling: "queryParamsHandling", state: "state", info: "info", relativeTo: "relativeTo", preserveFragment: [2, "preserveFragment", "preserveFragment", Or], skipLocationChange: [2, "skipLocationChange", "skipLocationChange", Or], replaceUrl: [2, "replaceUrl", "replaceUrl", Or], browserUrl: [1, "browserUrl"], scroll: [1, "scroll"], routerLink: "routerLink" }, features: [Gt] });
        }
        return e;
      })();
      var Jf = (() => {
        class e {
          router;
          element;
          renderer;
          cdr;
          links;
          classes = [];
          routerEventsSubscription;
          linkInputChangesSubscription;
          _isActive = false;
          get isActive() {
            return this._isActive;
          }
          routerLinkActiveOptions = { exact: false };
          ariaCurrentWhenActive;
          isActiveChange = new ve();
          link = v(Oo, { optional: true });
          constructor(n, r, o, i) {
            this.router = n, this.element = r, this.renderer = o, this.cdr = i, this.routerEventsSubscription = n.events.subscribe((s) => {
              s instanceof Ft && this.update();
            });
          }
          ngAfterContentInit() {
            L(this.links.changes, L(null)).pipe(Zr()).subscribe((n) => {
              this.update(), this.subscribeToEachLinkOnChanges();
            });
          }
          subscribeToEachLinkOnChanges() {
            this.linkInputChangesSubscription?.unsubscribe();
            let n = [...this.links.toArray(), this.link].filter((r) => !!r).map((r) => r.onChanges);
            this.linkInputChangesSubscription = de(n).pipe(Zr()).subscribe((r) => {
              this._isActive !== this.isLinkActive(this.router)(r) && this.update();
            });
          }
          set routerLinkActive(n) {
            let r = n == null ? [] : (Array.isArray(n) ? n : n.split(" ")).filter((o) => !!o);
            for (let o of this.classes) r.includes(o) || this.renderer.removeClass(this.element.nativeElement, o);
            this.classes = r;
          }
          ngOnChanges(n) {
            this.update();
          }
          ngOnDestroy() {
            this.routerEventsSubscription.unsubscribe(), this.linkInputChangesSubscription?.unsubscribe();
          }
          update() {
            !this.links || !this.router.navigated || this.routerLinkActiveOptions === null && !this._isActive || queueMicrotask(() => {
              let n = this.hasActiveLinks();
              this.classes.forEach((r) => {
                n ? this.renderer.addClass(this.element.nativeElement, r) : this.renderer.removeClass(this.element.nativeElement, r);
              }), n && this.ariaCurrentWhenActive !== void 0 ? this.renderer.setAttribute(this.element.nativeElement, "aria-current", this.ariaCurrentWhenActive.toString()) : this.renderer.removeAttribute(this.element.nativeElement, "aria-current"), this._isActive !== n && (this._isActive = n, this.cdr.markForCheck(), this.isActiveChange.emit(n));
            });
          }
          isLinkActive(n) {
            let r = this.routerLinkActiveOptions;
            if (r === null) return () => false;
            let o;
            return r === void 0 ? o = D({}, So) : zw(r) ? o = r : r.exact ?? false ? o = D({}, zf) : o = D({}, So), (i) => {
              let s = i.urlTree;
              return s ? $(Wf(s, n, o)) : false;
            };
          }
          hasActiveLinks() {
            let n = this.isLinkActive(this.router);
            return this.link && n(this.link) || this.links.some(n);
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(Ur), P(tt), P(ut), P(Rt));
          };
          static \u0275dir = ce({ type: e, selectors: [["", "routerLinkActive", ""]], contentQueries: function(r, o, i) {
            if (r & 1 && su(i, Oo, 5), r & 2) {
              let s;
              rf(s = of()) && (o.links = s);
            }
          }, inputs: { routerLinkActiveOptions: "routerLinkActiveOptions", ariaCurrentWhenActive: "ariaCurrentWhenActive", routerLinkActive: "routerLinkActive" }, outputs: { isActiveChange: "isActiveChange" }, exportAs: ["routerLinkActive"], features: [Gt] });
        }
        return e;
      })();
      function zw(e) {
        let t = e;
        return !!(t.paths || t.matrixParams || t.queryParams || t.fragment);
      }
      var Ww = new w("");
      function ep(e, ...t) {
        return gr([{ provide: cs, multi: true, useValue: e }, { provide: mn, useFactory: qw }, { provide: iu, multi: true, useFactory: Yw }, t.map((n) => n.\u0275providers)]);
      }
      function qw() {
        return v(Ur).routerState.root;
      }
      function Kw(e, t) {
        return { \u0275kind: e, \u0275providers: t };
      }
      function Yw() {
        let e = v(Pe);
        return (t) => {
          let n = e.get(Hn);
          if (t !== n.components[0]) return;
          let r = e.get(Ur), o = e.get(Zw);
          e.get(Qw) === 1 && r.initialNavigation(), e.get(Xw, null, { optional: true })?.setUpPreloading(), e.get(Ww, null, { optional: true })?.init(), r.resetRootComponentType(n.componentTypes[0]), o.closed || (o.next(), o.complete(), o.unsubscribe());
        };
      }
      var Zw = new w("", { factory: () => new le() });
      var Qw = new w("", { factory: () => 1 });
      var Xw = new w("");
      function tp() {
        return Kw(6, [{ provide: qt, useClass: gf }]);
      }
      var Wu = "poultry-accounts-v1";
      function be() {
        return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      }
      function Jw(e, t) {
        return Math.round((new Date(t).getTime() - new Date(e).getTime()) / 864e5);
      }
      function Wv() {
        let e = [{ id: "f1", name: "\u062F\u0641\u0639\u0629 \u0646\u0648\u0641\u0645\u0628\u0631", breed: "\u0631\u0648\u0633 308", startDate: "2026-10-18", initialCount: 5e3, chickUnitPrice: 22, status: "active" }, { id: "f2", name: "\u062F\u0641\u0639\u0629 \u0623\u063A\u0633\u0637\u0633", breed: "\u0643\u0648\u0628 500", startDate: "2026-08-20", initialCount: 3e3, chickUnitPrice: 18, status: "closed" }], t = [], n = [92, 95, 98, 101, 104, 108, 112, 116, 120, 124, 128, 133, 138, 142];
        for (let i = 13; i >= 0; i--) {
          let a = new Date(2026, 10, 25 - i).toISOString().slice(0, 10);
          t.push({ id: be() + i, flockId: "f1", date: a, mortality: i % 4 === 0 ? 9 : 4 + i * 7 % 6, feedKg: n[13 - i], avgWeightG: 950 + (13 - i) * 55 });
        }
        t.push({ id: be(), flockId: "f2", date: "2026-09-30", mortality: 132, feedKg: 9600, avgWeightG: 2100, notes: "\u0625\u062C\u0645\u0627\u0644\u064A \u0645\u062C\u0645\u0639 \u0644\u0644\u062F\u0648\u0631\u0629" });
        let r = [{ id: be(), flockId: "f1", date: "2026-10-18", category: "\u0646\u0634\u0627\u0631\u0629 \u0648\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A", description: "\u0646\u0634\u0627\u0631\u0629 \u062E\u0634\u0628 + \u0641\u0631\u0634\u0629", amount: 4500 }, { id: be(), flockId: "f1", date: "2026-10-20", category: "\u0639\u0644\u0641", description: "\u0639\u0644\u0641 \u0628\u0627\u062F\u064A 23% \u2014 3 \u0637\u0646", amount: 58500 }, { id: be(), flockId: "f1", date: "2026-10-25", category: "\u0623\u062F\u0648\u064A\u0629 \u0648\u0644\u0642\u0627\u062D\u0627\u062A", description: "\u0644\u0642\u0627\u062D \u0646\u064A\u0648\u0643\u0627\u0633\u0644 + \u0641\u064A\u062A\u0627\u0645\u064A\u0646\u0627\u062A", amount: 3800 }, { id: be(), flockId: "f1", date: "2026-11-01", category: "\u0648\u0642\u0648\u062F \u0648\u0643\u0647\u0631\u0628\u0627\u0621", description: "\u0633\u0648\u0644\u0627\u0631 \u0644\u0644\u062A\u062F\u0641\u0626\u0629", amount: 6200 }, { id: be(), flockId: "f1", date: "2026-11-05", category: "\u0639\u0644\u0641", description: "\u0639\u0644\u0641 \u0646\u0627\u0645\u064A 21% \u2014 5 \u0637\u0646", amount: 93500 }, { id: be(), flockId: "f1", date: "2026-11-12", category: "\u0639\u0645\u0627\u0644\u0629", description: "\u0623\u062C\u0631\u0629 \u0639\u0645\u0627\u0644 \u0634\u0647\u0631\u064A\u0629", amount: 8e3 }, { id: be(), flockId: "f1", date: "2026-11-15", category: "\u0623\u062F\u0648\u064A\u0629 \u0648\u0644\u0642\u0627\u062D\u0627\u062A", description: "\u0645\u0636\u0627\u062F \u062D\u064A\u0648\u064A + \u0645\u062D\u0644\u0648\u0644 \u062C\u0641\u0627\u0641", amount: 2650 }, { id: be(), flockId: "f2", date: "2026-08-21", category: "\u0639\u0644\u0641", description: "\u0639\u0644\u0641 \u0628\u0627\u062F\u064A \u2014 2.5 \u0637\u0646", amount: 46250 }, { id: be(), flockId: "f2", date: "2026-09-05", category: "\u0639\u0644\u0641", description: "\u0639\u0644\u0641 \u0646\u0627\u0645\u064A \u2014 4 \u0637\u0646", amount: 72e3 }, { id: be(), flockId: "f2", date: "2026-09-20", category: "\u0639\u0644\u0641", description: "\u0639\u0644\u0641 \u0646\u0647\u0627\u0626\u064A \u2014 3.5 \u0637\u0646", amount: 61250 }, { id: be(), flockId: "f2", date: "2026-08-25", category: "\u0623\u062F\u0648\u064A\u0629 \u0648\u0644\u0642\u0627\u062D\u0627\u062A", description: "\u0644\u0642\u0627\u062D\u0627\u062A \u0648\u0623\u062F\u0648\u064A\u0629 \u0627\u0644\u062F\u0648\u0631\u0629", amount: 5900 }, { id: be(), flockId: "f2", date: "2026-09-28", category: "\u0639\u0645\u0627\u0644\u0629", description: "\u0639\u0645\u0627\u0644\u0629 \u0648\u062A\u062D\u0645\u064A\u0644", amount: 6500 }], o = [{ id: be(), flockId: "f2", date: "2026-10-02", buyer: "\u062A\u0627\u062C\u0631 \u0627\u0644\u062C\u0645\u0644\u0629 \u2014 \u0623\u0628\u0648 \u0627\u0644\u0633\u0639\u0648\u062F", birds: 1500, totalKg: 3300, pricePerKg: 78 }, { id: be(), flockId: "f2", date: "2026-10-03", buyer: "\u0645\u062D\u0644\u0627\u062A \u0627\u0644\u0637\u064A\u0648\u0631 \u0627\u0644\u0630\u0647\u0628\u064A\u0629", birds: 1368, totalKg: 2870, pricePerKg: 79 }];
        return { flocks: e, daily: t, expenses: r, sales: o };
      }
      var ze = class e {
        state = R(this.load());
        persistent = R(this.detectPersistence());
        detectPersistence() {
          try {
            let t = "__poultry_test";
            return localStorage.setItem(t, "1"), localStorage.removeItem(t), true;
          } catch {
            return false;
          }
        }
        flocks = K(() => this.state().flocks);
        daily = K(() => this.state().daily);
        expenses = K(() => this.state().expenses);
        sales = K(() => this.state().sales);
        activeFlock = K(() => this.state().flocks.find((t) => t.status === "active"));
        load() {
          try {
            let n = localStorage.getItem(Wu);
            if (n) return JSON.parse(n);
          } catch {
          }
          let t = Wv();
          try {
            localStorage.setItem(Wu, JSON.stringify(t));
          } catch {
          }
          return t;
        }
        save(t) {
          this.state.set(t);
          try {
            localStorage.setItem(Wu, JSON.stringify(t));
          } catch {
          }
        }
        statsFor(t) {
          let n = this.state().daily.filter((b) => b.flockId === t.id), r = this.state().expenses.filter((b) => b.flockId === t.id), o = this.state().sales.filter((b) => b.flockId === t.id), i = n.reduce((b, S) => b + S.mortality, 0), s = n.reduce((b, S) => b + S.feedKg, 0), a = o.reduce((b, S) => b + S.birds, 0), u = o.reduce((b, S) => b + S.totalKg, 0), c = o.reduce((b, S) => b + S.totalKg * S.pricePerKg, 0), l = r.reduce((b, S) => b + S.amount, 0), d = t.initialCount * t.chickUnitPrice, h = d + l, f = t.initialCount - i - a, C = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
          return { flock: t, ageDays: Jw(t.startDate, C), mortality: i, mortalityRate: t.initialCount ? i / t.initialCount * 100 : 0, soldBirds: a, alive: f, feedKg: s, soldKg: u, chickCost: d, expenseTotal: l, totalCost: h, revenue: c, profit: c - h, costPerKg: u > 0 ? h / u : null };
        }
        dailyFor(t) {
          return this.state().daily.filter((n) => n.flockId === t).sort((n, r) => r.date.localeCompare(n.date));
        }
        expensesFor(t) {
          return this.state().expenses.filter((n) => n.flockId === t).sort((n, r) => r.date.localeCompare(n.date));
        }
        salesFor(t) {
          return this.state().sales.filter((n) => n.flockId === t).sort((n, r) => r.date.localeCompare(n.date));
        }
        addFlock(t) {
          if (!t.name.trim()) return "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u062F\u0641\u0639\u0629";
          if (!t.breed.trim()) return "\u0627\u0643\u062A\u0628 \u0627\u0644\u0633\u0644\u0627\u0644\u0629";
          if (!Number.isFinite(t.initialCount) || t.initialCount < 1) return "\u0639\u062F\u062F \u0627\u0644\u0643\u062A\u0627\u0643\u064A\u062A \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 1 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644";
          if (!Number.isFinite(t.chickUnitPrice) || t.chickUnitPrice < 0) return "\u0633\u0639\u0631 \u0627\u0644\u0643\u062A\u0643\u0648\u062A \u0645\u0634 \u0645\u0645\u0643\u0646 \u064A\u0643\u0648\u0646 \u0628\u0627\u0644\u0633\u0627\u0644\u0628";
          let n = this.state();
          return this.save(T(D({}, n), { flocks: [...n.flocks, T(D({}, t), { id: be(), status: "active" })] })), null;
        }
        closeFlock(t) {
          let n = this.state();
          this.save(T(D({}, n), { flocks: n.flocks.map((r) => r.id === t ? T(D({}, r), { status: "closed" }) : r) }));
        }
        addDaily(t) {
          if (!Number.isFinite(t.mortality) || t.mortality < 0) return "\u0639\u062F\u062F \u0627\u0644\u0646\u0627\u0641\u0642 \u0645\u0634 \u0645\u0645\u0643\u0646 \u064A\u0643\u0648\u0646 \u0628\u0627\u0644\u0633\u0627\u0644\u0628";
          if (!Number.isFinite(t.feedKg) || t.feedKg < 0) return "\u0643\u0645\u064A\u0629 \u0627\u0644\u0639\u0644\u0641 \u0645\u0634 \u0645\u0645\u0643\u0646 \u062A\u0643\u0648\u0646 \u0628\u0627\u0644\u0633\u0627\u0644\u0628";
          if (t.avgWeightG != null && (!Number.isFinite(t.avgWeightG) || t.avgWeightG < 0)) return "\u0627\u0644\u0648\u0632\u0646 \u0645\u0634 \u0645\u0645\u0643\u0646 \u064A\u0643\u0648\u0646 \u0628\u0627\u0644\u0633\u0627\u0644\u0628";
          let n = this.state().flocks.find((o) => o.id === t.flockId);
          if (n) {
            let o = this.statsFor(n);
            if (o.alive - t.mortality < 0) return "\u0627\u0644\u0646\u0627\u0641\u0642 \u062F\u0647 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0637\u064A\u0648\u0631 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 (" + o.alive.toLocaleString("en") + " \u0637\u0627\u0626\u0631)";
          }
          let r = this.state();
          return this.save(T(D({}, r), { daily: [...r.daily, T(D({}, t), { id: be() })] })), null;
        }
        deleteDaily(t) {
          let n = this.state();
          this.save(T(D({}, n), { daily: n.daily.filter((r) => r.id !== t) }));
        }
        addExpense(t) {
          if (!t.description.trim()) return "\u0627\u0643\u062A\u0628 \u0648\u0635\u0641 \u0627\u0644\u0645\u0635\u0631\u0648\u0641";
          if (!Number.isFinite(t.amount) || t.amount <= 0) return "\u0627\u0644\u0645\u0628\u0644\u063A \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631";
          let n = this.state();
          return this.save(T(D({}, n), { expenses: [...n.expenses, T(D({}, t), { id: be() })] })), null;
        }
        deleteExpense(t) {
          let n = this.state();
          this.save(T(D({}, n), { expenses: n.expenses.filter((r) => r.id !== t) }));
        }
        addSale(t) {
          if (!t.buyer.trim()) return "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u062A\u0631\u064A";
          if (!Number.isFinite(t.birds) || t.birds < 1) return "\u0639\u062F\u062F \u0627\u0644\u0637\u064A\u0648\u0631 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 1 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644";
          if (!Number.isFinite(t.totalKg) || t.totalKg <= 0) return "\u0627\u0644\u0648\u0632\u0646 \u0627\u0644\u0643\u0644\u064A \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631";
          if (!Number.isFinite(t.pricePerKg) || t.pricePerKg <= 0) return "\u0633\u0639\u0631 \u0627\u0644\u0643\u064A\u0644\u0648 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631";
          let n = this.state().flocks.find((o) => o.id === t.flockId);
          if (n) {
            let o = this.statsFor(n);
            if (t.birds > o.alive) return "\u0627\u0644\u0639\u062F\u062F \u062F\u0647 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0637\u064A\u0648\u0631 \u0627\u0644\u062D\u064A\u0629 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 (" + o.alive.toLocaleString("en") + " \u0637\u0627\u0626\u0631)";
          }
          let r = this.state();
          return this.save(T(D({}, r), { sales: [...r.sales, T(D({}, t), { id: be() })] })), null;
        }
        deleteSale(t) {
          let n = this.state();
          this.save(T(D({}, n), { sales: n.sales.filter((r) => r.id !== t) }));
        }
        resetDemo() {
          try {
            localStorage.removeItem(Wu);
          } catch {
          }
          this.state.set(Wv());
        }
        static \u0275fac = function(n) {
          return new (n || e)();
        };
        static \u0275prov = W({ token: e, factory: e.\u0275fac, providedIn: "root" });
      };
      var qv = (e, t) => t.label;
      var eM = (e, t) => t.id;
      function tM(e, t) {
        if (e & 1 && (pi(), Do(0, "rect", 14), E(1, "text", 15), p(2), I()), e & 2) {
          let n = t.$implicit, r = t.$index;
          zt("x", r * 40 + 6)("y", 160 - n.pct * 1.3)("height", n.pct * 1.3), y(), zt("x", r * 40 + 19), y(), H(n.label);
        }
      }
      function nM(e, t) {
        if (e & 1 && (E(0, "span"), Do(1, "i", 16), p(2), j(3, "number"), I()), e & 2) {
          let n = t.$implicit;
          y(), Li("background", n.color), y(), Dt("", n.label, " \u2014 ", z(3, 4, n.value), " \u062C.\u0645");
        }
      }
      function rM(e, t) {
        if (e & 1 && (E(0, "tr")(1, "td"), p(2), I(), E(3, "td"), p(4), I(), E(5, "td"), p(6), I(), E(7, "td"), p(8), I()()), e & 2) {
          let n = t.$implicit;
          y(2), H(n.date), y(2), H(n.mortality), y(2), H(n.feedKg), y(2), H(n.avgWeightG ?? "\u2014");
        }
      }
      function oM(e, t) {
        if (e & 1 && (E(0, "p", 22), p(1), j(2, "number"), I()), e & 2) {
          let n = ne();
          y(), G("\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0643\u064A\u0644\u0648: ", hn(2, 1, n.costPerKg, "1.1-1"), " \u062C.\u0645");
        }
      }
      function iM(e, t) {
        if (e & 1 && (E(0, "p", 17)(1, "strong"), p(2), I(), E(3, "span", 18), p(4, "\u0645\u063A\u0644\u0642\u0629"), I()(), E(5, "p", 19), p(6), j(7, "number"), j(8, "number"), I(), E(9, "p", 20), p(10), E(11, "span", 21), p(12), j(13, "number"), I()(), me(14, oM, 3, 4, "p", 22)), e & 2) {
          let n = t, r = ne(2);
          y(2), H(n.flock.name), y(4), Dt("\u0628\u064A\u0639\u062A ", z(7, 10, n.soldKg), " \u0643\u062C\u0645 \u0628\u0625\u062C\u0645\u0627\u0644\u064A ", z(8, 12, n.revenue), " \u062C.\u0645"), y(3), Be("pos", n.profit >= 0)("neg", n.profit < 0), y(), G(" ", n.profit >= 0 ? "\u0631\u0628\u062D" : "\u062E\u0633\u0627\u0631\u0629", ": "), y(2), G("", z(13, 14, r.abs(n.profit)), " \u062C.\u0645"), y(2), ye(n.costPerKg ? 14 : -1);
        }
      }
      function sM(e, t) {
        if (e & 1 && (E(0, "div", 2)(1, "div", 3)(2, "div", 4), p(3, "\u{1F414}"), I(), E(4, "div", 5), p(5, "\u0627\u0644\u0637\u064A\u0648\u0631 \u0627\u0644\u062D\u064A\u0629"), I(), E(6, "div", 6), p(7), j(8, "number"), I()(), E(9, "div", 3)(10, "div", 4), p(11, "\u{1F4C5}"), I(), E(12, "div", 5), p(13, "\u0639\u0645\u0631 \u0627\u0644\u062F\u0641\u0639\u0629"), I(), E(14, "div", 6), p(15), E(16, "small"), p(17, "\u064A\u0648\u0645"), I()()(), E(18, "div", 3)(19, "div", 4), p(20, "\u{1F480}"), I(), E(21, "div", 5), p(22, "\u0646\u0633\u0628\u0629 \u0627\u0644\u0646\u0627\u0641\u0642"), I(), E(23, "div", 6), p(24), j(25, "number"), E(26, "small"), p(27, "%"), I()()(), E(28, "div", 3)(29, "div", 4), p(30, "\u{1F33E}"), I(), E(31, "div", 5), p(32, "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0639\u0644\u0641"), I(), E(33, "div", 6), p(34), j(35, "number"), E(36, "small"), p(37, "\u0643\u062C\u0645"), I()()(), E(38, "div", 3)(39, "div", 4), p(40, "\u{1F4B8}"), I(), E(41, "div", 5), p(42, "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062A\u0643\u0627\u0644\u064A\u0641"), I(), E(43, "div", 6), p(44), j(45, "number"), E(46, "small"), p(47, "\u062C.\u0645"), I()()(), E(48, "div", 3)(49, "div", 4), p(50, "\u{1F4B0}"), I(), E(51, "div", 5), p(52, "\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A"), I(), E(53, "div", 6), p(54), j(55, "number"), E(56, "small"), p(57, "\u062C.\u0645"), I()()()(), E(58, "div", 7)(59, "div", 8)(60, "h2"), p(61, "\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0639\u0644\u0641 \u2014 \u0622\u062E\u0631 14 \u064A\u0648\u0645"), I(), pi(), E(62, "svg", 9), Me(63, tM, 3, 5, null, null, qv), I()(), ma(), E(65, "div", 8)(66, "h2"), p(67, "\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0645\u0635\u0631\u0648\u0641\u0627\u062A"), I(), E(68, "div", 10), Do(69, "div", 11), E(70, "div", 12), Me(71, nM, 4, 6, "span", null, qv), I()()()(), E(73, "div", 7)(74, "div", 8)(75, "h2"), p(76, "\u0622\u062E\u0631 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0629"), I(), E(77, "div", 13)(78, "table")(79, "thead")(80, "tr")(81, "th"), p(82, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), I(), E(83, "th"), p(84, "\u0646\u0627\u0641\u0642"), I(), E(85, "th"), p(86, "\u0627\u0644\u0639\u0644\u0641 (\u0643\u062C\u0645)"), I(), E(87, "th"), p(88, "\u0627\u0644\u0648\u0632\u0646 (\u062C\u0645)"), I()()(), E(89, "tbody"), Me(90, rM, 9, 4, "tr", null, eM), I()()()(), E(92, "div", 8)(93, "h2"), p(94, "\u0627\u0644\u062F\u0648\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629"), I(), me(95, iM, 15, 16), I()()), e & 2) {
          let n, r = t, o = ne();
          y(7), H(z(8, 13, r.alive)), y(8), G("", r.ageDays, " "), y(3), Be("bad", r.mortalityRate > 5), y(6), H(hn(25, 15, r.mortalityRate, "1.1-1")), y(10), G("", z(35, 18, r.feedKg), " "), y(10), G("", z(45, 20, r.totalCost), " "), y(4), Be("good", r.revenue > 0), y(6), G("", z(55, 22, r.revenue), " "), y(9), Te(o.feedBars()), y(6), Li("background", o.donut()), y(2), Te(o.slices()), y(19), Te(o.latestDaily()), y(5), ye((n = o.lastClosed()) ? 95 : -1, n);
        }
      }
      function aM(e, t) {
        e & 1 && (E(0, "div", 1), p(1, "\u0645\u0641\u064A\u0634 \u062F\u0641\u0639\u0629 \u0646\u0634\u0637\u0629 \u062D\u0627\u0644\u064A\u064B\u0627 \u2014 \u0623\u0636\u0641 \u062F\u0641\u0639\u0629 \u062C\u062F\u064A\u062F\u0629 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u062F\u0641\u0639\u0627\u062A \u{1F423}"), I());
      }
      var Kv = ["#16a34a", "#f59e0b", "#0ea5e9", "#8b5cf6", "#ef4444", "#14b8a6"];
      var qu = class e {
        ds = v(ze);
        stats = K(() => {
          let t = this.ds.activeFlock();
          return t ? this.ds.statsFor(t) : null;
        });
        feedBars = K(() => {
          let t = this.ds.activeFlock();
          if (!t) return [];
          let n = this.ds.dailyFor(t.id).slice(0, 14).reverse(), r = Math.max(...n.map((o) => o.feedKg), 1);
          return n.map((o) => ({ label: o.date.slice(8), value: o.feedKg, pct: o.feedKg / r * 100 }));
        });
        slices = K(() => {
          let t = this.ds.activeFlock();
          if (!t) return [];
          let n = /* @__PURE__ */ new Map();
          for (let r of this.ds.expensesFor(t.id)) n.set(r.category, (n.get(r.category) ?? 0) + r.amount);
          return [...n.entries()].sort((r, o) => o[1] - r[1]).map(([r, o], i) => ({ label: r, value: o, color: Kv[i % Kv.length] }));
        });
        donut = K(() => {
          let t = this.slices(), n = t.reduce((i, s) => i + s.value, 0) || 1, r = 0;
          return "conic-gradient(" + t.map((i) => {
            let s = r / n * 360;
            r += i.value;
            let a = r / n * 360;
            return i.color + " " + s + "deg " + a + "deg";
          }).join(",") + ")";
        });
        latestDaily = K(() => {
          let t = this.ds.activeFlock();
          return t ? this.ds.dailyFor(t.id).slice(0, 5) : [];
        });
        lastClosed = K(() => {
          let t = this.ds.flocks().filter((n) => n.status === "closed");
          return t.length ? this.ds.statsFor(t[t.length - 1]) : null;
        });
        abs = Math.abs;
        static \u0275fac = function(n) {
          return new (n || e)();
        };
        static \u0275cmp = je({ type: e, selectors: [["app-dashboard"]], decls: 7, vars: 1, consts: [[1, "page-head"], [1, "card", "empty"], [1, "grid", "stats"], [1, "stat"], [1, "icon"], [1, "label"], [1, "value"], [1, "two-col"], [1, "card"], ["viewBox", "0 0 560 180", "width", "100%", "role", "img", "aria-label", "\u0631\u0633\u0645 \u0628\u064A\u0627\u0646\u064A \u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0639\u0644\u0641"], [2, "display", "flex", "gap", "18px", "align-items", "center", "flex-wrap", "wrap"], [2, "width", "130px", "height", "130px", "border-radius", "50%", "flex-shrink", "0"], [1, "legend"], [1, "table-wrap"], ["width", "26", "rx", "5", "fill", "#16a34a", "opacity", "0.85"], ["y", "176", "text-anchor", "middle", "font-size", "10", "fill", "#6b7280"], [1, "dot"], [2, "margin", "6px 0"], [1, "badge", "closed"], [1, "muted", 2, "margin", "6px 0"], [2, "font-size", "20px", "margin", "8px 0"], [1, "money"], [1, "muted"]], template: function(n, r) {
          if (n & 1 && (E(0, "div", 0)(1, "h1"), p(2, "\u0635\u0628\u0627\u062D \u0627\u0644\u0641\u0644\u0627\u062D \u{1F324}\uFE0F"), I(), E(3, "p"), p(4, "\u0646\u0638\u0631\u0629 \u0633\u0631\u064A\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647"), I()(), me(5, sM, 96, 24)(6, aM, 2, 0, "div", 1)), n & 2) {
            let o;
            y(5), ye((o = r.stats()) ? 5 : 6, o);
          }
        }, dependencies: [kt], encapsulation: 2 });
      };
      var i0 = (() => {
        class e {
          _renderer;
          _elementRef;
          onChange = (n) => {
          };
          onTouched = () => {
          };
          constructor(n, r) {
            this._renderer = n, this._elementRef = r;
          }
          setProperty(n, r) {
            this._renderer.setProperty(this._elementRef.nativeElement, n, r);
          }
          registerOnTouched(n) {
            this.onTouched = n;
          }
          registerOnChange(n) {
            this.onChange = n;
          }
          setDisabledState(n) {
            this.setProperty("disabled", n);
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(ut), P(tt));
          };
          static \u0275dir = ce({ type: e });
        }
        return e;
      })();
      var nc = (() => {
        class e extends i0 {
          static \u0275fac = /* @__PURE__ */ (() => {
            let n;
            return function(o) {
              return (n || (n = ln(e)))(o || e);
            };
          })();
          static \u0275dir = ce({ type: e, features: [rt] });
        }
        return e;
      })();
      var gs = new w("");
      var uM = { provide: gs, useExisting: it(() => Qt), multi: true };
      function cM() {
        let e = Ct() ? Ct().getUserAgent() : "";
        return /android (\d+)/.test(e.toLowerCase());
      }
      var lM = new w("");
      var Qt = (() => {
        class e extends i0 {
          _compositionMode;
          _composing = false;
          constructor(n, r, o) {
            super(n, r), this._compositionMode = o, this._compositionMode == null && (this._compositionMode = !cM());
          }
          writeValue(n) {
            let r = n ?? "";
            this.setProperty("value", r);
          }
          _handleInput(n) {
            (!this._compositionMode || this._compositionMode && !this._composing) && this.onChange(n);
          }
          _compositionStart() {
            this._composing = true;
          }
          _compositionEnd(n) {
            this._composing = false, this._compositionMode && this.onChange(n);
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(ut), P(tt), P(lM, 8));
          };
          static \u0275dir = ce({ type: e, selectors: [["input", "formControlName", "", 3, "type", "checkbox", 3, "ngNoCva", ""], ["textarea", "formControlName", "", 3, "ngNoCva", ""], ["input", "formControl", "", 3, "type", "checkbox", 3, "ngNoCva", ""], ["textarea", "formControl", "", 3, "ngNoCva", ""], ["input", "ngModel", "", 3, "type", "checkbox", 3, "ngNoCva", ""], ["textarea", "ngModel", "", 3, "ngNoCva", ""], ["", "ngDefaultControl", ""]], hostBindings: function(r, o) {
            r & 1 && q("input", function(s) {
              return o._handleInput(s.target.value);
            })("blur", function() {
              return o.onTouched();
            })("compositionstart", function() {
              return o._compositionStart();
            })("compositionend", function(s) {
              return o._compositionEnd(s.target.value);
            });
          }, standalone: false, features: [Wt([uM]), rt] });
        }
        return e;
      })();
      function sp(e) {
        return e == null || ap(e) === 0;
      }
      function ap(e) {
        return e == null ? null : Array.isArray(e) || typeof e == "string" ? e.length : e instanceof Set ? e.size : null;
      }
      var rc = new w("");
      var s0 = new w("");
      var dM = /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
      var np = class {
        static min(t) {
          return a0(t);
        }
        static max(t) {
          return fM(t);
        }
        static required(t) {
          return u0(t);
        }
        static requiredTrue(t) {
          return pM(t);
        }
        static email(t) {
          return hM(t);
        }
        static minLength(t) {
          return gM(t);
        }
        static maxLength(t) {
          return mM(t);
        }
        static pattern(t) {
          return yM(t);
        }
        static nullValidator(t) {
          return Yu();
        }
        static compose(t) {
          return h0(t);
        }
        static composeAsync(t) {
          return g0(t);
        }
      };
      function a0(e) {
        return (t) => {
          if (t.value == null || e == null) return null;
          let n = parseFloat(t.value);
          return !isNaN(n) && n < e ? { min: { min: e, actual: t.value } } : null;
        };
      }
      function fM(e) {
        return (t) => {
          if (t.value == null || e == null) return null;
          let n = parseFloat(t.value);
          return !isNaN(n) && n > e ? { max: { max: e, actual: t.value } } : null;
        };
      }
      function u0(e) {
        return sp(e.value) ? { required: true } : null;
      }
      function pM(e) {
        return e.value === true ? null : { required: true };
      }
      function hM(e) {
        return sp(e.value) || dM.test(e.value) ? null : { email: true };
      }
      function gM(e) {
        return (t) => {
          let n = t.value?.length ?? ap(t.value);
          return n === null || n === 0 ? null : n < e ? { minlength: { requiredLength: e, actualLength: n } } : null;
        };
      }
      function mM(e) {
        return (t) => {
          let n = t.value?.length ?? ap(t.value);
          return n !== null && n > e ? { maxlength: { requiredLength: e, actualLength: n } } : null;
        };
      }
      function yM(e) {
        if (!e) return Yu;
        let t, n;
        return typeof e == "string" ? (n = "", e.charAt(0) !== "^" && (n += "^"), n += e, e.charAt(e.length - 1) !== "$" && (n += "$"), t = new RegExp(n)) : (n = e.toString(), t = e), (r) => {
          if (sp(r.value)) return null;
          let o = r.value;
          return t.test(o) ? null : { pattern: { requiredPattern: n, actualValue: o } };
        };
      }
      function Yu(e) {
        return null;
      }
      function c0(e) {
        return e != null;
      }
      function l0(e) {
        return Un(e) ? de(e) : e;
      }
      function d0(e) {
        let t = {};
        return e.forEach((n) => {
          t = n != null ? D(D({}, t), n) : t;
        }), Object.keys(t).length === 0 ? null : t;
      }
      function f0(e, t) {
        return t.map((n) => n(e));
      }
      function vM(e) {
        return !e.validate;
      }
      function p0(e) {
        return e.map((t) => vM(t) ? t : (n) => t.validate(n));
      }
      function h0(e) {
        if (!e) return null;
        let t = e.filter(c0);
        return t.length == 0 ? null : function(n) {
          return d0(f0(n, t));
        };
      }
      function up(e) {
        return e != null ? h0(p0(e)) : null;
      }
      function g0(e) {
        if (!e) return null;
        let t = e.filter(c0);
        return t.length == 0 ? null : function(n) {
          let r = f0(n, t).map(l0);
          return xc(r).pipe(ue(d0));
        };
      }
      function cp(e) {
        return e != null ? g0(p0(e)) : null;
      }
      function Yv(e, t) {
        return e === null ? [t] : Array.isArray(e) ? [...e, t] : [e, t];
      }
      function DM(e) {
        return e._rawValidators;
      }
      function CM(e) {
        return e._rawAsyncValidators;
      }
      function rp(e) {
        return e ? Array.isArray(e) ? e : [e] : [];
      }
      function Zu(e, t) {
        return Array.isArray(e) ? e.includes(t) : e === t;
      }
      function Zv(e, t) {
        let n = rp(t);
        return rp(e).forEach((o) => {
          Zu(n, o) || n.push(o);
        }), n;
      }
      function Qv(e, t) {
        return rp(t).filter((n) => !Zu(e, n));
      }
      var Qu = class {
        get value() {
          return this.control ? this.control.value : null;
        }
        get valid() {
          return this.control ? this.control.valid : null;
        }
        get invalid() {
          return this.control ? this.control.invalid : null;
        }
        get pending() {
          return this.control ? this.control.pending : null;
        }
        get disabled() {
          return this.control ? this.control.disabled : null;
        }
        get enabled() {
          return this.control ? this.control.enabled : null;
        }
        get errors() {
          return this.control ? this.control.errors : null;
        }
        get pristine() {
          return this.control ? this.control.pristine : null;
        }
        get dirty() {
          return this.control ? this.control.dirty : null;
        }
        get touched() {
          return this.control ? this.control.touched : null;
        }
        get status() {
          return this.control ? this.control.status : null;
        }
        get untouched() {
          return this.control ? this.control.untouched : null;
        }
        get statusChanges() {
          return this.control ? this.control.statusChanges : null;
        }
        get valueChanges() {
          return this.control ? this.control.valueChanges : null;
        }
        get path() {
          return null;
        }
        _composedValidatorFn;
        _composedAsyncValidatorFn;
        _rawValidators = [];
        _rawAsyncValidators = [];
        _setValidators(t) {
          this._rawValidators = t || [], this._composedValidatorFn = up(this._rawValidators);
        }
        _setAsyncValidators(t) {
          this._rawAsyncValidators = t || [], this._composedAsyncValidatorFn = cp(this._rawAsyncValidators);
        }
        get validator() {
          return this._composedValidatorFn || null;
        }
        get asyncValidator() {
          return this._composedAsyncValidatorFn || null;
        }
        _onDestroyCallbacks = [];
        _registerOnDestroy(t) {
          this._onDestroyCallbacks.push(t);
        }
        _invokeOnDestroyCallbacks() {
          this._onDestroyCallbacks.forEach((t) => t()), this._onDestroyCallbacks = [];
        }
        reset(t = void 0) {
          this.control?.reset(t);
        }
        hasError(t, n) {
          return this.control ? this.control.hasError(t, n) : false;
        }
        getError(t, n) {
          return this.control ? this.control.getError(t, n) : null;
        }
      };
      var Po = class extends Qu {
        name;
        get formDirective() {
          return null;
        }
        get path() {
          return null;
        }
      };
      var ls = "VALID";
      var Ku = "INVALID";
      var ko = "PENDING";
      var ds = "DISABLED";
      var Wn = class {
      };
      var Xu = class extends Wn {
        value;
        source;
        constructor(t, n) {
          super(), this.value = t, this.source = n;
        }
      };
      var ps = class extends Wn {
        pristine;
        source;
        constructor(t, n) {
          super(), this.pristine = t, this.source = n;
        }
      };
      var hs = class extends Wn {
        touched;
        source;
        constructor(t, n) {
          super(), this.touched = t, this.source = n;
        }
      };
      var Fo = class extends Wn {
        status;
        source;
        constructor(t, n) {
          super(), this.status = t, this.source = n;
        }
      };
      var op = class extends Wn {
        source;
        constructor(t) {
          super(), this.source = t;
        }
      };
      var Lo = class extends Wn {
        source;
        constructor(t) {
          super(), this.source = t;
        }
      };
      function m0(e) {
        return (oc(e) ? e.validators : e) || null;
      }
      function EM(e) {
        return Array.isArray(e) ? up(e) : e || null;
      }
      function y0(e, t) {
        return (oc(t) ? t.asyncValidators : e) || null;
      }
      function _M(e) {
        return Array.isArray(e) ? cp(e) : e || null;
      }
      function oc(e) {
        return e != null && !Array.isArray(e) && typeof e == "object";
      }
      function IM(e, t, n) {
        let r = e.controls;
        if (!(t ? Object.keys(r) : r).length) throw new _(1e3, "");
        if (!v0(r, n)) throw new _(1001, "");
      }
      function bM(e, t, n) {
        e._forEachChild((r, o) => {
          if (n[o] === void 0) throw new _(-1002, "");
        });
      }
      var SM = /* @__PURE__ */ Symbol();
      var Ju = class {
        _pendingDirty = false;
        _hasOwnPendingAsyncValidator = null;
        _pendingTouched = false;
        _onCollectionChange = () => {
        };
        _updateOn;
        _hasRequired = R(false);
        _parent = null;
        _asyncValidationSubscription;
        _composedValidatorFn;
        _composedAsyncValidatorFn;
        _rawValidators;
        _rawAsyncValidators;
        value;
        constructor(t, n) {
          this[SM] = true, this._assignValidators(t), this._assignAsyncValidators(n);
        }
        get validator() {
          return this._composedValidatorFn;
        }
        set validator(t) {
          this._rawValidators = this._composedValidatorFn = t, this._updateHasRequiredValidator();
        }
        get asyncValidator() {
          return this._composedAsyncValidatorFn;
        }
        set asyncValidator(t) {
          this._rawAsyncValidators = this._composedAsyncValidatorFn = t;
        }
        get parent() {
          return this._parent;
        }
        get status() {
          return $(this.statusReactive);
        }
        set status(t) {
          $(() => this.statusReactive.set(t));
        }
        _status = K(() => this.statusReactive());
        statusReactive = R(void 0);
        get valid() {
          return this.status === ls;
        }
        get invalid() {
          return this.status === Ku;
        }
        get pending() {
          return this.status === ko;
        }
        get disabled() {
          return this.status === ds;
        }
        get enabled() {
          return this.status !== ds;
        }
        get errors() {
          return $(this.errorsReactive);
        }
        set errors(t) {
          $(() => this.errorsReactive.set(t));
        }
        _errors = K(() => this.errorsReactive());
        errorsReactive = R(null);
        get pristine() {
          return $(this.pristineReactive);
        }
        set pristine(t) {
          $(() => this.pristineReactive.set(t));
        }
        _pristine = K(() => this.pristineReactive());
        pristineReactive = R(true);
        get dirty() {
          return !this.pristine;
        }
        get touched() {
          return $(this.touchedReactive);
        }
        set touched(t) {
          $(() => this.touchedReactive.set(t));
        }
        _touched = K(() => this.touchedReactive());
        touchedReactive = R(false);
        get untouched() {
          return !this.touched;
        }
        _events = new le();
        events = this._events.asObservable();
        valueChanges;
        statusChanges;
        get updateOn() {
          return this._updateOn ? this._updateOn : this.parent ? this.parent.updateOn : "change";
        }
        setValidators(t) {
          this._assignValidators(t);
        }
        setAsyncValidators(t) {
          this._assignAsyncValidators(t);
        }
        addValidators(t) {
          this.setValidators(Zv(t, this._rawValidators));
        }
        addAsyncValidators(t) {
          this.setAsyncValidators(Zv(t, this._rawAsyncValidators));
        }
        removeValidators(t) {
          this.setValidators(Qv(t, this._rawValidators));
        }
        removeAsyncValidators(t) {
          this.setAsyncValidators(Qv(t, this._rawAsyncValidators));
        }
        hasValidator(t) {
          return Zu(this._rawValidators, t);
        }
        hasAsyncValidator(t) {
          return Zu(this._rawAsyncValidators, t);
        }
        clearValidators() {
          this.validator = null;
        }
        clearAsyncValidators() {
          this.asyncValidator = null;
        }
        markAsTouched(t = {}) {
          let n = this.touched === false;
          this.touched = true;
          let r = t.sourceControl ?? this;
          t.onlySelf || this._parent?.markAsTouched(T(D({}, t), { sourceControl: r })), n && t.emitEvent !== false && this._events.next(new hs(true, r));
        }
        markAllAsDirty(t = {}) {
          this.markAsDirty({ onlySelf: true, emitEvent: t.emitEvent, sourceControl: this }), this._forEachChild((n) => n.markAllAsDirty(t));
        }
        markAllAsTouched(t = {}) {
          this.markAsTouched({ onlySelf: true, emitEvent: t.emitEvent, sourceControl: this }), this._forEachChild((n) => n.markAllAsTouched(t));
        }
        markAsUntouched(t = {}) {
          let n = this.touched === true;
          this.touched = false, this._pendingTouched = false;
          let r = t.sourceControl ?? this;
          this._forEachChild((o) => {
            o.markAsUntouched({ onlySelf: true, emitEvent: t.emitEvent, sourceControl: r });
          }), t.onlySelf || this._parent?._updateTouched(t, r), n && t.emitEvent !== false && this._events.next(new hs(false, r));
        }
        markAsDirty(t = {}) {
          let n = this.pristine === true;
          this.pristine = false;
          let r = t.sourceControl ?? this;
          t.onlySelf || this._parent?.markAsDirty(T(D({}, t), { sourceControl: r })), n && t.emitEvent !== false && this._events.next(new ps(false, r));
        }
        markAsPristine(t = {}) {
          let n = this.pristine === false;
          this.pristine = true, this._pendingDirty = false;
          let r = t.sourceControl ?? this;
          this._forEachChild((o) => {
            o.markAsPristine({ onlySelf: true, emitEvent: t.emitEvent });
          }), t.onlySelf || this._parent?._updatePristine(t, r), n && t.emitEvent !== false && this._events.next(new ps(true, r));
        }
        markAsPending(t = {}) {
          this.status = ko;
          let n = t.sourceControl ?? this;
          t.emitEvent !== false && (this._events.next(new Fo(this.status, n)), this.statusChanges.emit(this.status)), t.onlySelf || this._parent?.markAsPending(T(D({}, t), { sourceControl: n }));
        }
        disable(t = {}) {
          let n = this._parentMarkedDirty(t.onlySelf);
          this.status = ds, this.errors = null, this._forEachChild((o) => {
            o.disable(T(D({}, t), { onlySelf: true }));
          }), this._updateValue();
          let r = t.sourceControl ?? this;
          t.emitEvent !== false && (this._events.next(new Xu(this.value, r)), this._events.next(new Fo(this.status, r)), this.valueChanges.emit(this.value), this.statusChanges.emit(this.status)), this._updateAncestors(T(D({}, t), { skipPristineCheck: n }), this), this._onDisabledChange.forEach((o) => o(true));
        }
        enable(t = {}) {
          let n = this._parentMarkedDirty(t.onlySelf);
          this.status = ls, this._forEachChild((r) => {
            r.enable(T(D({}, t), { onlySelf: true }));
          }), this.updateValueAndValidity({ onlySelf: true, emitEvent: t.emitEvent }), this._updateAncestors(T(D({}, t), { skipPristineCheck: n }), this), this._onDisabledChange.forEach((r) => r(false));
        }
        _updateAncestors(t, n) {
          t.onlySelf || (this._parent?.updateValueAndValidity(t), t.skipPristineCheck || this._parent?._updatePristine({}, n), this._parent?._updateTouched({}, n));
        }
        setParent(t) {
          this._parent = t;
        }
        getRawValue() {
          return this.value;
        }
        updateValueAndValidity(t = {}) {
          if (this._setInitialStatus(), this._updateValue(), this.enabled) {
            let r = this._cancelExistingSubscription();
            this.errors = this._runValidator(), this.status = this._calculateStatus(), (this.status === ls || this.status === ko) && this._runAsyncValidator(r, t.emitEvent);
          }
          let n = t.sourceControl ?? this;
          t.emitEvent !== false && (this._events.next(new Xu(this.value, n)), this._events.next(new Fo(this.status, n)), this.valueChanges.emit(this.value), this.statusChanges.emit(this.status)), t.onlySelf || this._parent?.updateValueAndValidity(T(D({}, t), { sourceControl: n }));
        }
        _updateTreeValidity(t = { emitEvent: true }) {
          this._forEachChild((n) => n._updateTreeValidity(t)), this.updateValueAndValidity({ onlySelf: true, emitEvent: t.emitEvent });
        }
        _setInitialStatus() {
          this.status = this._allControlsDisabled() ? ds : ls;
        }
        _runValidator() {
          return this.validator ? this.validator(this) : null;
        }
        _runAsyncValidator(t, n) {
          if (this.asyncValidator) {
            this.status = ko, this._hasOwnPendingAsyncValidator = { emitEvent: n !== false, shouldHaveEmitted: t !== false };
            let r = l0(this.asyncValidator(this));
            this._asyncValidationSubscription = r.subscribe((o) => {
              this._hasOwnPendingAsyncValidator = null, this.setErrors(o, { emitEvent: n, shouldHaveEmitted: t });
            });
          }
        }
        _cancelExistingSubscription() {
          if (this._asyncValidationSubscription) {
            this._asyncValidationSubscription.unsubscribe();
            let t = (this._hasOwnPendingAsyncValidator?.emitEvent || this._hasOwnPendingAsyncValidator?.shouldHaveEmitted) ?? false;
            return this._hasOwnPendingAsyncValidator = null, t;
          }
          return false;
        }
        setErrors(t, n = {}) {
          this.errors = t, this._updateControlsErrors(n.emitEvent !== false, this, n.shouldHaveEmitted);
        }
        get(t) {
          let n = t;
          return n == null || (Array.isArray(n) || (n = n.split(".")), n.length === 0) ? null : n.reduce((r, o) => r && r._find(o), this);
        }
        getError(t, n) {
          let r = n ? this.get(n) : this;
          return r?.errors ? r.errors[t] : null;
        }
        hasError(t, n) {
          return !!this.getError(t, n);
        }
        get root() {
          let t = this;
          for (; t._parent; ) t = t._parent;
          return t;
        }
        _updateControlsErrors(t, n, r) {
          this.status = this._calculateStatus(), t && this.statusChanges.emit(this.status), (t || r) && this._events.next(new Fo(this.status, n)), this._parent && this._parent._updateControlsErrors(t, n, r);
        }
        _initObservables() {
          this.valueChanges = new ve(), this.statusChanges = new ve();
        }
        _calculateStatus() {
          return this._allControlsDisabled() ? ds : this.errors ? Ku : this._hasOwnPendingAsyncValidator || this._anyControlsHaveStatus(ko) ? ko : this._anyControlsHaveStatus(Ku) ? Ku : ls;
        }
        _anyControlsHaveStatus(t) {
          return this._anyControls((n) => n.status === t);
        }
        _anyControlsDirty() {
          return this._anyControls((t) => t.dirty);
        }
        _anyControlsTouched() {
          return this._anyControls((t) => t.touched);
        }
        _updatePristine(t, n) {
          let r = !this._anyControlsDirty(), o = this.pristine !== r;
          this.pristine = r, t.onlySelf || this._parent?._updatePristine(t, n), o && this._events.next(new ps(this.pristine, n));
        }
        _updateTouched(t = {}, n) {
          this.touched = this._anyControlsTouched(), this._events.next(new hs(this.touched, n)), t.onlySelf || this._parent?._updateTouched(t, n);
        }
        _onDisabledChange = [];
        _registerOnCollectionChange(t) {
          this._onCollectionChange = t;
        }
        _setUpdateStrategy(t) {
          oc(t) && t.updateOn != null && (this._updateOn = t.updateOn);
        }
        _parentMarkedDirty(t) {
          return !t && !!this._parent?.dirty && !this._parent._anyControlsDirty();
        }
        _find(t) {
          return null;
        }
        _assignValidators(t) {
          this._rawValidators = Array.isArray(t) ? t.slice() : t, this._composedValidatorFn = EM(this._rawValidators), this._updateHasRequiredValidator();
        }
        _assignAsyncValidators(t) {
          this._rawAsyncValidators = Array.isArray(t) ? t.slice() : t, this._composedAsyncValidatorFn = _M(this._rawAsyncValidators);
        }
        _updateHasRequiredValidator() {
          $(() => this._hasRequired.set(this.hasValidator(np.required)));
        }
      };
      function v0(e, t) {
        return Object.hasOwn(e, t);
      }
      function wM(e) {
        return e.tagName === "INPUT" || e.tagName === "SELECT" || e.tagName === "TEXTAREA";
      }
      function MM(e, t, n, r) {
        switch (n) {
          case "name":
            e.setAttribute(t, n, r);
            break;
          case "disabled":
          case "readonly":
          case "required":
            r ? e.setAttribute(t, n, "") : e.removeAttribute(t, n);
            break;
          case "max":
          case "min":
          case "minLength":
          case "maxLength":
            r !== void 0 ? e.setAttribute(t, n, r.toString()) : e.removeAttribute(t, n);
            break;
        }
      }
      var ip = class {
        kind;
        context;
        control;
        message;
        constructor({ kind: t, context: n, control: r }) {
          this.kind = t, this.context = n, this.control = r;
        }
      };
      var TM = new w("");
      var lp = new w("", { factory: () => dp });
      var dp = "always";
      function AM(e, t) {
        return [...t.path, e];
      }
      function Xv(e, t, n = dp) {
        fp(e, t), t.valueAccessor.writeValue(e.value), (e.disabled || n === "always") && t.valueAccessor.setDisabledState?.(e.disabled), RM(e, t), OM(e, t), xM(e, t), NM(e, t);
      }
      function Jv(e, t) {
        e.forEach((n) => {
          n.registerOnValidatorChange && n.registerOnValidatorChange(t);
        });
      }
      function NM(e, t) {
        if (t.valueAccessor.setDisabledState) {
          let n = (r) => {
            t.valueAccessor.setDisabledState(r);
          };
          e.registerOnDisabledChange(n), t._registerOnDestroy(() => {
            e._unregisterOnDisabledChange(n);
          });
        }
      }
      function fp(e, t) {
        let n = DM(e);
        t.validator !== null ? e.setValidators(Yv(n, t.validator)) : typeof n == "function" && e.setValidators([n]);
        let r = CM(e);
        t.asyncValidator !== null ? e.setAsyncValidators(Yv(r, t.asyncValidator)) : typeof r == "function" && e.setAsyncValidators([r]);
        let o = () => e.updateValueAndValidity();
        Jv(t._rawValidators, o), Jv(t._rawAsyncValidators, o);
      }
      function RM(e, t) {
        t.valueAccessor.registerOnChange((n) => {
          e._pendingValue = n, e._pendingChange = true, e._pendingDirty = true, e.updateOn === "change" && D0(e, t);
        });
      }
      function xM(e, t) {
        t.valueAccessor.registerOnTouched(() => {
          e._pendingTouched = true, e.updateOn === "blur" && e._pendingChange && D0(e, t), e.updateOn !== "submit" && e.markAsTouched();
        });
      }
      function D0(e, t) {
        e._pendingDirty && e.markAsDirty(), e.setValue(e._pendingValue, { emitModelToViewChange: false }), t.viewToModelUpdate(e._pendingValue), e._pendingChange = false;
      }
      function OM(e, t) {
        let n = (r, o) => {
          t.valueAccessor.writeValue(r), o && t.viewToModelUpdate(r);
        };
        e.registerOnChange(n), t._registerOnDestroy(() => {
          e._unregisterOnChange(n);
        });
      }
      function kM(e, t) {
        e == null, fp(e, t);
      }
      function FM(e, t) {
        if (!Object.hasOwn(e, "model")) return false;
        let n = e.model;
        return n.isFirstChange() ? true : !Object.is(t, n.currentValue);
      }
      function PM(e) {
        return Object.getPrototypeOf(e.constructor) === nc;
      }
      function LM(e, t) {
        e._syncPendingControls(), t.forEach((n) => {
          let r = n.control;
          r.updateOn === "submit" && r._pendingChange && (n.viewToModelUpdate(r._pendingValue), r._pendingChange = false);
        });
      }
      function VM(e, t) {
        if (!t) return null;
        Array.isArray(t);
        let n, r, o;
        return t.forEach((i) => {
          i.constructor === Qt ? n = i : PM(i) ? r = i : o = i;
        }), o || r || n || null;
      }
      function jM(e) {
        return typeof e == "number" ? e : parseFloat(e);
      }
      var C0 = (() => {
        class e {
          _validator = Yu;
          _onChange;
          get _enabled() {
            return this.enabledReactive();
          }
          enabledReactive = R(void 0);
          ngOnChanges(n) {
            if (this.inputName in n) {
              let r = this.normalizeInput(n[this.inputName].currentValue), o = this.enabled(r);
              this.enabledReactive.set(o), this._validator = o ? this.createValidator(r) : Yu, this._onChange?.();
            }
          }
          validate(n) {
            return this._validator(n);
          }
          registerOnValidatorChange(n) {
            this._onChange = n;
          }
          enabled(n) {
            return n != null;
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275dir = ce({ type: e, features: [Gt] });
        }
        return e;
      })();
      var BM = { provide: rc, useExisting: it(() => Dn), multi: true };
      var Dn = (() => {
        class e extends C0 {
          min;
          inputName = "min";
          normalizeInput = (n) => jM(n);
          createValidator = (n) => a0(n);
          static \u0275fac = /* @__PURE__ */ (() => {
            let n;
            return function(o) {
              return (n || (n = ln(e)))(o || e);
            };
          })();
          static \u0275dir = ce({ type: e, selectors: [["input", "type", "number", "min", "", "formControlName", ""], ["input", "type", "number", "min", "", "formControl", ""], ["input", "type", "number", "min", "", "ngModel", ""]], hostVars: 1, hostBindings: function(r, o) {
            r & 2 && zt("min", o._enabled ? o.min : null);
          }, inputs: { min: "min" }, standalone: false, features: [Wt([BM]), rt] });
        }
        return e;
      })();
      var UM = { provide: rc, useExisting: it(() => Xt), multi: true };
      var Xt = (() => {
        class e extends C0 {
          required;
          inputName = "required";
          normalizeInput = Or;
          createValidator = (n) => u0;
          enabled(n) {
            return n;
          }
          static \u0275fac = /* @__PURE__ */ (() => {
            let n;
            return function(o) {
              return (n || (n = ln(e)))(o || e);
            };
          })();
          static \u0275dir = ce({ type: e, selectors: [["", "required", "", "formControlName", "", 3, "type", "checkbox"], ["", "required", "", "formControl", "", 3, "type", "checkbox"], ["", "required", "", "ngModel", "", 3, "type", "checkbox"]], hostVars: 1, hostBindings: function(r, o) {
            r & 2 && zt("required", o._enabled ? "" : null);
          }, inputs: { required: "required" }, standalone: false, features: [Wt([UM]), rt] });
        }
        return e;
      })();
      var HM = { provide: TM, useFactory: () => {
        let e = v(Vo, { self: true });
        return { setParseErrors: (t) => {
          e.setParseErrorSource(t);
        }, set onReset(t) {
          e.onReset = t;
        } };
      } };
      var Vo = class extends Qu {
        _parent = null;
        name = null;
        valueAccessor = null;
        isCustomControlBased = false;
        userOnReset;
        resetSubscription;
        set onReset(t) {
          this.userOnReset = t, this.resetSubscription?.unsubscribe(), this.resetSubscription = void 0, this.control && (this.resetSubscription = this.control.events.subscribe((n) => {
            n instanceof Lo && this.control && this.userOnReset?.(this.control.value);
          }), this.subscription?.add(this.resetSubscription));
        }
        isNativeFormElement = false;
        rawValueAccessors;
        _selectedValueAccessor = null;
        get selectedValueAccessor() {
          return this._selectedValueAccessor ??= VM(this, this.rawValueAccessors);
        }
        parseErrorsValidator = null;
        renderer;
        injector;
        requiredValidatorViaDi;
        subscription;
        customControlBindings = null;
        pendingCustomValue = void 0;
        hasPendingCustomValue = false;
        constructor(t, n, r) {
          super(), this.injector = t, this.renderer = n, this.rawValueAccessors = r, this.injector?.get(Ge)?.onDestroy(() => {
            this.removeParseErrorsValidator(this.control), this.subscription?.unsubscribe();
          });
        }
        setupCustomControl() {
          this.subscription?.unsubscribe();
          let t = this.control, n = this.injector?.get(Rt);
          if (!t || !n) return;
          fp(t, this);
          let r = n.markForCheck.bind(n);
          if (this.subscription = new Se(), this.subscription.add(() => this.discardPendingCustomValue(t)), typeof t.registerOnChange == "function") {
            let o = (i, s) => {
              this.discardPendingCustomValue(t), s && this.viewToModelUpdate(i), r();
            };
            t.registerOnChange(o), this.subscription.add(() => t._unregisterOnChange(o));
          }
          this.subscription.add(t.valueChanges.subscribe(r)), this.subscription.add(t.statusChanges.subscribe(r)), this.resetSubscription?.unsubscribe(), this.resetSubscription = void 0, this.userOnReset && (this.resetSubscription = t.events.subscribe((o) => {
            o instanceof Lo && this.control && this.userOnReset?.(this.control.value);
          }), this.subscription.add(this.resetSubscription)), this.parseErrorsValidator && t.addValidators(this.parseErrorsValidator);
        }
        ngControlCreate(t) {
          !t.nativeElement.hasAttribute?.("ngNoCva") && (this.rawValueAccessors && this.rawValueAccessors.length > 0 || this.valueAccessor !== null) || !t.customControl || (this.isCustomControlBased = true, t.listenToCustomControlModel((o) => {
            let i = this.control;
            i && (i._pendingValue = o, i._pendingChange = true, i._pendingDirty = true, this.pendingCustomValue = o, this.hasPendingCustomValue = true, i.updateOn === "change" && this.updateControlFromCustom(i));
          }), t.listenToCustomControlOutput("touch", () => {
            let o = this.control;
            o && (o._pendingTouched = true, o.updateOn === "blur" && o._pendingChange && this.updateControlFromCustom(o), o.updateOn !== "submit" && o.markAsTouched());
          }), this.customControlBindings = {}, this.isNativeFormElement = wM(t.nativeElement), this.requiredValidatorViaDi = this._rawValidators.find((o) => o instanceof Xt));
        }
        updateControlFromCustom(t) {
          let n = t._pendingValue;
          t._pendingChange = false, this.clearPendingCustomValue(), this.customControlBindings && (this.customControlBindings.value = n), t._pendingDirty && t.markAsDirty(), t.setValue(n, { emitModelToViewChange: false }), this.viewToModelUpdate(t.value);
        }
        discardPendingCustomValue(t) {
          this.hasPendingCustomValue && (this.customControlBindings && (this.customControlBindings.value = this.pendingCustomValue), this.clearPendingCustomValue(), t._pendingValue = t.value, t._pendingChange = false, t._pendingDirty = false);
        }
        clearPendingCustomValue() {
          this.pendingCustomValue = void 0, this.hasPendingCustomValue = false;
        }
        ngControlUpdate(t) {
          if (!this.isCustomControlBased) return;
          let n = this.control, r = this.customControlBindings;
          if (!n || !r) return;
          this.hasPendingCustomValue && !n._pendingChange && (r.value = this.pendingCustomValue, this.clearPendingCustomValue()), n._status(), n._errors(), Object.is(r.value, n.value) || (this.discardPendingCustomValue(n), r.value = n.value, t.setCustomControlModelInput(n.value)), this.bindControlProperty(t, r, "touched", n.touched), this.bindControlProperty(t, r, "dirty", n.dirty), this.bindControlProperty(t, r, "valid", n.valid), this.bindControlProperty(t, r, "invalid", n.invalid), this.bindControlProperty(t, r, "pending", n.pending), this.bindControlProperty(t, r, "disabled", n.disabled);
          let o = this.requiredValidatorViaDi;
          if (o) {
            let s = this.isRequired;
            t.setInputOnDirectives("required", s, (a, u) => u !== o && a !== s);
          } else this.bindControlProperty(t, r, "required", this.isRequired);
          let i = n.errors;
          if (r.errors !== i) {
            r.errors = i;
            let s = this._convertErrors(i);
            t.setInputOnDirectives("errors", s);
          }
        }
        get isRequired() {
          return (this.requiredValidatorViaDi?._enabled || this.control?._hasRequired()) ?? false;
        }
        bindControlProperty(t, n, r, o) {
          if (n[r] === o) return;
          n[r] = o;
          let i = t.setInputOnDirectives(r, o);
          this.isNativeFormElement && !i && (r === "disabled" || r === "required") && this.renderer && MM(this.renderer, t.nativeElement, r, o);
        }
        _convertErrors(t) {
          if (t === null) return [];
          let n = this.control;
          return Object.entries(t).map(([r, o]) => new ip({ context: o, kind: r, control: n }));
        }
        setParseErrorSource(t) {
          if (t === void 0) return;
          let n = null, r = K(() => {
            let o = t();
            return o.length === 0 ? null : o.reduce((i, s) => (i[s.kind] = s, i), {});
          });
          this.parseErrorsValidator = () => (n = $(r), n), vi(() => {
            let o = r();
            o !== n && (n = o, this.control?.updateValueAndValidity({ emitEvent: false }), this.injector?.get(Rt)?.markForCheck());
          }, { injector: this.injector });
        }
        removeParseErrorsValidator(t) {
          this.parseErrorsValidator && (t?.removeValidators(this.parseErrorsValidator), t?.updateValueAndValidity({ emitEvent: false }));
        }
      };
      var ec = class {
        _cd;
        constructor(t) {
          this._cd = t;
        }
        get isTouched() {
          return this._cd?.control?._touched?.(), !!this._cd?.control?.touched;
        }
        get isUntouched() {
          return !!this._cd?.control?.untouched;
        }
        get isPristine() {
          return this._cd?.control?._pristine?.(), !!this._cd?.control?.pristine;
        }
        get isDirty() {
          return !!this._cd?.control?.dirty;
        }
        get isValid() {
          return this._cd?.control?._status?.(), !!this._cd?.control?.valid;
        }
        get isInvalid() {
          return !!this._cd?.control?.invalid;
        }
        get isPending() {
          return !!this._cd?.control?.pending;
        }
        get isSubmitted() {
          return this._cd?._submitted?.(), !!this._cd?.submitted;
        }
      };
      var qn = (() => {
        class e extends ec {
          constructor(n) {
            super(n);
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(Vo, 2));
          };
          static \u0275dir = ce({ type: e, selectors: [["", "formControlName", ""], ["", "ngModel", ""], ["", "formControl", ""]], hostVars: 14, hostBindings: function(r, o) {
            r & 2 && Be("ng-untouched", o.isUntouched)("ng-touched", o.isTouched)("ng-pristine", o.isPristine)("ng-dirty", o.isDirty)("ng-valid", o.isValid)("ng-invalid", o.isInvalid)("ng-pending", o.isPending);
          }, standalone: false, features: [rt] });
        }
        return e;
      })();
      var Kn = (() => {
        class e extends ec {
          constructor(n) {
            super(n);
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(Po, 10));
          };
          static \u0275dir = ce({ type: e, selectors: [["", "formGroupName", ""], ["", "formArrayName", ""], ["", "ngModelGroup", ""], ["", "formGroup", ""], ["", "formArray", ""], ["form", 3, "ngNoForm", ""], ["", "ngForm", ""]], hostVars: 16, hostBindings: function(r, o) {
            r & 2 && Be("ng-untouched", o.isUntouched)("ng-touched", o.isTouched)("ng-pristine", o.isPristine)("ng-dirty", o.isDirty)("ng-valid", o.isValid)("ng-invalid", o.isInvalid)("ng-pending", o.isPending)("ng-submitted", o.isSubmitted);
          }, standalone: false, features: [rt] });
        }
        return e;
      })();
      var tc = class extends Ju {
        constructor(t, n, r) {
          super(m0(n), y0(r, n)), this.controls = t, this._initObservables(), this._setUpdateStrategy(n), this._setUpControls(), this.updateValueAndValidity({ onlySelf: true, emitEvent: !!this.asyncValidator });
        }
        controls;
        registerControl(t, n) {
          let r = this._find(t);
          return r || (this.controls[t] = n, n.setParent(this), n._registerOnCollectionChange(this._onCollectionChange), n);
        }
        addControl(t, n, r = {}) {
          this.registerControl(t, n), this.updateValueAndValidity({ emitEvent: r.emitEvent }), this._onCollectionChange();
        }
        removeControl(t, n = {}) {
          let r = this._find(t);
          r && r._registerOnCollectionChange(() => {
          }), delete this.controls[t], this.updateValueAndValidity({ emitEvent: n.emitEvent }), this._onCollectionChange();
        }
        setControl(t, n, r = {}) {
          let o = this._find(t);
          o && o._registerOnCollectionChange(() => {
          }), delete this.controls[t], n && this.registerControl(t, n), this.updateValueAndValidity({ emitEvent: r.emitEvent }), this._onCollectionChange();
        }
        contains(t) {
          return this._find(t)?.enabled === true;
        }
        setValue(t, n = {}) {
          $(() => {
            bM(this, true, t), Object.keys(t).forEach((r) => {
              IM(this, true, r), this.controls[r].setValue(t[r], { onlySelf: true, emitEvent: n.emitEvent });
            }), this.updateValueAndValidity(n);
          });
        }
        patchValue(t, n = {}) {
          t != null && (Object.keys(t).forEach((r) => {
            let o = this._find(r);
            o && o.patchValue(t[r], { onlySelf: true, emitEvent: n.emitEvent });
          }), this.updateValueAndValidity(n));
        }
        reset(t = {}, n = {}) {
          this._forEachChild((r, o) => {
            r.reset(t ? t[o] : null, T(D({}, n), { onlySelf: true }));
          }), this._updatePristine(n, this), this._updateTouched(n, this), this.updateValueAndValidity(n), n?.emitEvent !== false && this._events.next(new Lo(this));
        }
        getRawValue() {
          return this._reduceChildren({}, (t, n, r) => (t[r] = n.getRawValue(), t));
        }
        _syncPendingControls() {
          let t = this._reduceChildren(false, (n, r) => r._syncPendingControls() ? true : n);
          return t && this.updateValueAndValidity({ onlySelf: true }), t;
        }
        _forEachChild(t) {
          Object.keys(this.controls).forEach((n) => {
            let r = this.controls[n];
            r && t(r, n);
          });
        }
        _setUpControls() {
          this._forEachChild((t) => {
            t.setParent(this), t._registerOnCollectionChange(this._onCollectionChange);
          });
        }
        _updateValue() {
          this.value = this._reduceValue();
        }
        _anyControls(t) {
          for (let [n, r] of Object.entries(this.controls)) if (this.contains(n) && t(r)) return true;
          return false;
        }
        _reduceValue() {
          let t = {};
          return this._reduceChildren(t, (n, r, o) => ((r.enabled || this.disabled) && (n[o] = r.value), n));
        }
        _reduceChildren(t, n) {
          let r = t;
          return this._forEachChild((o, i) => {
            r = n(r, o, i);
          }), r;
        }
        _allControlsDisabled() {
          for (let t of Object.keys(this.controls)) if (this.controls[t].enabled) return false;
          return Object.keys(this.controls).length > 0 || this.disabled;
        }
        _find(t) {
          return v0(this.controls, t) ? this.controls[t] : null;
        }
      };
      var $M = { provide: Po, useExisting: it(() => Cn) };
      var fs = Promise.resolve();
      var Cn = (() => {
        class e extends Po {
          callSetDisabledState;
          get submitted() {
            return $(this.submittedReactive);
          }
          _submitted = K(() => this.submittedReactive());
          submittedReactive = R(false);
          _directives = /* @__PURE__ */ new Set();
          form;
          ngSubmit = new ve();
          options;
          constructor(n, r, o) {
            super(), this.callSetDisabledState = o, this.form = new tc({}, up(n), cp(r));
          }
          ngAfterViewInit() {
            this._setUpdateStrategy();
          }
          get formDirective() {
            return this;
          }
          get control() {
            return this.form;
          }
          get path() {
            return [];
          }
          get controls() {
            return this.form.controls;
          }
          addControl(n) {
            fs.then(() => {
              let r = this._findContainer(n.path);
              n.control = r.registerControl(n.name, n.control), n._setupWithForm(this.callSetDisabledState), n.control.updateValueAndValidity({ emitEvent: false }), this._directives.add(n);
            });
          }
          getControl(n) {
            return this.form.get(n.path);
          }
          removeControl(n) {
            fs.then(() => {
              this._findContainer(n.path)?.removeControl(n.name), this._directives.delete(n);
            });
          }
          addFormGroup(n) {
            fs.then(() => {
              let r = this._findContainer(n.path), o = new tc({});
              kM(o, n), r.registerControl(n.name, o), o.updateValueAndValidity({ emitEvent: false });
            });
          }
          removeFormGroup(n) {
            fs.then(() => {
              this._findContainer(n.path)?.removeControl?.(n.name);
            });
          }
          getFormGroup(n) {
            return this.form.get(n.path);
          }
          updateModel(n, r) {
            fs.then(() => {
              this.form.get(n.path).setValue(r);
            });
          }
          setValue(n) {
            this.control.setValue(n);
          }
          onSubmit(n) {
            return this.submittedReactive.set(true), LM(this.form, this._directives), this.ngSubmit.emit(n), this.form._events.next(new op(this.control)), n?.target?.method === "dialog";
          }
          onReset() {
            this.resetForm();
          }
          resetForm(n = void 0) {
            this.form.reset(n), this.submittedReactive.set(false);
          }
          _setUpdateStrategy() {
            this.options && this.options.updateOn != null && (this.form._updateOn = this.options.updateOn);
          }
          _findContainer(n) {
            return n.pop(), n.length ? this.form.get(n) : this.form;
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(rc, 10), P(s0, 10), P(lp, 8));
          };
          static \u0275dir = ce({ type: e, selectors: [["form", 3, "ngNoForm", "", 3, "formGroup", "", 3, "formArray", ""], ["ng-form"], ["", "ngForm", ""]], hostBindings: function(r, o) {
            r & 1 && q("submit", function(s) {
              return o.onSubmit(s);
            })("reset", function() {
              return o.onReset();
            });
          }, inputs: { options: [0, "ngFormOptions", "options"] }, outputs: { ngSubmit: "ngSubmit" }, exportAs: ["ngForm"], standalone: false, features: [Wt([$M]), rt] });
        }
        return e;
      })();
      function e0(e, t) {
        let n = e.indexOf(t);
        n > -1 && e.splice(n, 1);
      }
      function t0(e) {
        return typeof e == "object" && e !== null && Object.keys(e).length === 2 && "value" in e && "disabled" in e;
      }
      var GM = class extends Ju {
        defaultValue = null;
        _onChange = [];
        _pendingValue;
        _pendingChange = false;
        constructor(t = null, n, r) {
          super(m0(n), y0(r, n)), this._applyFormState(t), this._setUpdateStrategy(n), this._initObservables(), this.updateValueAndValidity({ onlySelf: true, emitEvent: !!this.asyncValidator }), oc(n) && (n.nonNullable || n.initialValueIsDefault) && (t0(t) ? this.defaultValue = t.value : this.defaultValue = t);
        }
        setValue(t, n = {}) {
          $(() => {
            this.value = this._pendingValue = t, this._onChange.length && n.emitModelToViewChange !== false && this._onChange.forEach((r) => r(this.value, n.emitViewToModelChange !== false)), this.updateValueAndValidity(n);
          });
        }
        patchValue(t, n = {}) {
          this.setValue(t, n);
        }
        reset(t = this.defaultValue, n = {}) {
          this._applyFormState(t), this.markAsPristine(n), this.markAsUntouched(n), this.setValue(this.value, n), n.overwriteDefaultValue && (this.defaultValue = this.value), this._pendingChange = false, n?.emitEvent !== false && this._events.next(new Lo(this));
        }
        _updateValue() {
        }
        _anyControls(t) {
          return false;
        }
        _allControlsDisabled() {
          return this.disabled;
        }
        registerOnChange(t) {
          this._onChange.push(t);
        }
        _unregisterOnChange(t) {
          e0(this._onChange, t);
        }
        registerOnDisabledChange(t) {
          this._onDisabledChange.push(t);
        }
        _unregisterOnDisabledChange(t) {
          e0(this._onDisabledChange, t);
        }
        _forEachChild(t) {
        }
        _syncPendingControls() {
          return this.updateOn === "submit" && (this._pendingDirty && this.markAsDirty(), this._pendingTouched && this.markAsTouched(), this._pendingChange) ? (this.setValue(this._pendingValue, { onlySelf: true, emitModelToViewChange: false }), true) : false;
        }
        _applyFormState(t) {
          t0(t) ? (this.value = this._pendingValue = t.value, t.disabled ? this.disable({ onlySelf: true, emitEvent: false }) : this.enable({ onlySelf: true, emitEvent: false })) : this.value = this._pendingValue = t;
        }
      };
      var zM = { provide: Vo, useExisting: it(() => En) };
      var n0 = Promise.resolve();
      var En = (() => {
        class e extends Vo {
          _changeDetectorRef;
          callSetDisabledState;
          control = new GM();
          static ngAcceptInputType_isDisabled;
          _registered = false;
          _ngModelInjector;
          viewModel;
          name = "";
          isDisabled;
          model;
          options;
          update = new ve();
          constructor(n, r, o, i, s, a, u, c) {
            super(u, c, i), this._changeDetectorRef = s, this.callSetDisabledState = a, this._parent = n, this._setValidators(r), this._setAsyncValidators(o);
          }
          ngOnChanges(n) {
            if (this._registered, this._checkForErrors(), !this._registered || "name" in n) {
              if (this._registered && (this._checkName(), this.formDirective)) {
                let r = n.name.previousValue;
                this.formDirective.removeControl({ name: r, path: this._getPath(r) });
              }
              this._setUpControl();
            }
            "isDisabled" in n && this._updateDisabled(n), FM(n, this.viewModel) && (this._updateValue(this.model), this.viewModel = this.model);
          }
          ngOnDestroy() {
            this.formDirective?.removeControl(this);
          }
          \u0275ngControlCreate(n) {
            super.ngControlCreate(n);
          }
          \u0275ngControlUpdate(n) {
            super.ngControlUpdate(n);
          }
          get path() {
            return this._getPath(this.name);
          }
          get formDirective() {
            return this._parent ? this._parent.formDirective : null;
          }
          viewToModelUpdate(n) {
            this.viewModel = n, this.update.emit(n);
          }
          _setUpControl() {
            this._setUpdateStrategy(), this._isStandalone() ? this._setUpStandalone() : this.formDirective.addControl(this), this._registered = true;
          }
          _setUpdateStrategy() {
            this.options && this.options.updateOn != null && (this.control._updateOn = this.options.updateOn);
          }
          _isStandalone() {
            return !this._parent || !!(this.options && this.options.standalone);
          }
          _setUpStandalone() {
            this.isCustomControlBased ? this.setupCustomControl() : (this.valueAccessor ??= this.selectedValueAccessor, Xv(this.control, this, this.callSetDisabledState)), this.control.updateValueAndValidity({ emitEvent: false });
          }
          _setupWithForm(n) {
            this.isCustomControlBased ? this.setupCustomControl() : (this.valueAccessor ??= this.selectedValueAccessor, Xv(this.control, this, n));
          }
          _checkForErrors() {
            this._checkName();
          }
          _checkName() {
            this.options && this.options.name && (this.name = this.options.name), !this._isStandalone() && this.name;
          }
          _updateValue(n) {
            n0.then(() => {
              this.control.setValue(n, { emitViewToModelChange: false }), this._changeDetectorRef?.markForCheck();
            });
          }
          _updateDisabled(n) {
            let r = n.isDisabled.currentValue, o = r !== 0 && Or(r);
            n0.then(() => {
              o && !this.control.disabled ? this.control.disable() : !o && this.control.disabled && this.control.enable(), this._changeDetectorRef?.markForCheck();
            });
          }
          _getPath(n) {
            return this._parent ? AM(n, this._parent) : [n];
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(Po, 9), P(rc, 10), P(s0, 10), P(gs, 10), P(Rt, 8), P(lp, 8), P(Pe, 8), P(ut, 8));
          };
          static \u0275dir = ce({ type: e, selectors: [["", "ngModel", "", 3, "formControlName", "", 3, "formControl", ""]], inputs: { name: "name", isDisabled: [0, "disabled", "isDisabled"], model: [0, "ngModel", "model"], options: [0, "ngModelOptions", "options"] }, outputs: { update: "ngModelChange" }, exportAs: ["ngModel"], standalone: false, features: [Wt([zM, HM]), rt, Gt, Xd(null)] });
        }
        return e;
      })();
      var Yn = (() => {
        class e {
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275dir = ce({ type: e, selectors: [["form", 3, "ngNoForm", "", 3, "ngNativeValidate", ""]], hostAttrs: ["novalidate", ""], standalone: false });
        }
        return e;
      })();
      var WM = { provide: gs, useExisting: it(() => _n), multi: true };
      var _n = (() => {
        class e extends nc {
          writeValue(n) {
            let r = n ?? "";
            this.setProperty("value", r);
          }
          registerOnChange(n) {
            this.onChange = (r) => {
              n(r == "" ? null : parseFloat(r));
            };
          }
          static \u0275fac = /* @__PURE__ */ (() => {
            let n;
            return function(o) {
              return (n || (n = ln(e)))(o || e);
            };
          })();
          static \u0275dir = ce({ type: e, selectors: [["input", "type", "number", "formControlName", "", 3, "ngNoCva", ""], ["input", "type", "number", "formControl", "", 3, "ngNoCva", ""], ["input", "type", "number", "ngModel", "", 3, "ngNoCva", ""]], hostBindings: function(r, o) {
            r & 1 && q("input", function(s) {
              return o.onChange(s.target.value);
            })("blur", function() {
              return o.onTouched();
            });
          }, standalone: false, features: [Wt([WM]), rt] });
        }
        return e;
      })();
      var qM = { provide: gs, useExisting: it(() => Zn), multi: true };
      function E0(e, t) {
        return e == null ? `${t}` : (t && typeof t == "object" && (t = "Object"), `${e}: ${t}`.slice(0, 50));
      }
      function KM(e) {
        return e.split(":")[0];
      }
      var Zn = (() => {
        class e extends nc {
          value;
          _optionMap = /* @__PURE__ */ new Map();
          _idCounter = 0;
          set compareWith(n) {
            this._compareWith = n;
          }
          _compareWith = Object.is;
          appRefInjector = v(Hn).injector;
          destroyRef = v(Ge);
          cdr = v(Rt);
          _queuedWrite = false;
          _writeValueAfterRender() {
            this._queuedWrite || this.appRefInjector.destroyed || (this._queuedWrite = true, Oi({ write: () => {
              this.destroyRef.destroyed || (this._queuedWrite = false, this.writeValue(this.value));
            } }, { injector: this.appRefInjector }));
          }
          writeValue(n) {
            this.cdr.markForCheck(), this.value = n;
            let r = this._getOptionId(n), o = E0(r, n);
            this.setProperty("value", o);
          }
          registerOnChange(n) {
            this.onChange = (r) => {
              this.value = this._getOptionValue(r), n(this.value);
            };
          }
          _registerOption() {
            return (this._idCounter++).toString();
          }
          _getOptionId(n) {
            for (let r of this._optionMap.keys()) if (this._compareWith(this._optionMap.get(r), n)) return r;
            return null;
          }
          _getOptionValue(n) {
            let r = KM(n);
            return this._optionMap.has(r) ? this._optionMap.get(r) : n;
          }
          static \u0275fac = /* @__PURE__ */ (() => {
            let n;
            return function(o) {
              return (n || (n = ln(e)))(o || e);
            };
          })();
          static \u0275dir = ce({ type: e, selectors: [["select", "formControlName", "", 3, "multiple", "", 3, "ngNoCva", ""], ["select", "formControl", "", 3, "multiple", "", 3, "ngNoCva", ""], ["select", "ngModel", "", 3, "multiple", "", 3, "ngNoCva", ""]], hostBindings: function(r, o) {
            r & 1 && q("change", function(s) {
              return o.onChange(s.target.value);
            })("blur", function() {
              return o.onTouched();
            });
          }, inputs: { compareWith: "compareWith" }, standalone: false, features: [Wt([qM]), rt] });
        }
        return e;
      })();
      var jo = (() => {
        class e {
          _element;
          _renderer;
          _select;
          id;
          constructor(n, r, o) {
            this._element = n, this._renderer = r, this._select = o, this._select && (this.id = this._select._registerOption());
          }
          set ngValue(n) {
            this._select != null && (this._select._optionMap.set(this.id, n), this._setElementValue(E0(this.id, n)), this._select._writeValueAfterRender());
          }
          set value(n) {
            this._setElementValue(n), this._select?._writeValueAfterRender();
          }
          _setElementValue(n) {
            this._renderer.setProperty(this._element.nativeElement, "value", n);
          }
          ngOnDestroy() {
            this._select?._optionMap.delete(this.id), this._select?._writeValueAfterRender();
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(tt), P(ut), P(Zn, 9));
          };
          static \u0275dir = ce({ type: e, selectors: [["option"]], inputs: { ngValue: "ngValue", value: "value" }, standalone: false });
        }
        return e;
      })();
      var r0 = /* @__PURE__ */ Symbol("negativeZero");
      var YM = { provide: gs, useExisting: it(() => _0), multi: true };
      function o0(e, t) {
        return e == null ? `${t}` : (typeof t == "string" && (t = `'${t}'`), t && typeof t == "object" && (t = "Object"), `${e}: ${t}`.slice(0, 50));
      }
      function ZM(e) {
        return e.split(":")[0];
      }
      var _0 = (() => {
        class e extends nc {
          value;
          _optionMap = /* @__PURE__ */ new Map();
          _idCounter = 0;
          set compareWith(n) {
            this._compareWith = n;
          }
          _compareWith = Object.is;
          writeValue(n) {
            this.value = n;
            let r;
            if (Array.isArray(n)) {
              let o = this._getOptionIds(n);
              r = (i, s) => {
                i._setSelected(o.has(s));
              };
            } else r = (o) => {
              o._setSelected(false);
            };
            this._optionMap.forEach(r);
          }
          registerOnChange(n) {
            this.onChange = (r) => {
              let o = [], i = r.selectedOptions;
              if (i !== void 0) {
                let s = i;
                for (let a = 0; a < s.length; a++) {
                  let u = s[a], c = this._getOptionValue(u.value);
                  o.push(c);
                }
              } else {
                let s = r.options;
                for (let a = 0; a < s.length; a++) {
                  let u = s[a];
                  if (u.selected) {
                    let c = this._getOptionValue(u.value);
                    o.push(c);
                  }
                }
              }
              this.value = o, n(o);
            };
          }
          _registerOption(n) {
            let r = (this._idCounter++).toString();
            return this._optionMap.set(r, n), r;
          }
          _getOptionIds(n) {
            if (this._compareWith !== Object.is || n.length < 2) return new Set(n.map((i) => this._getOptionId(i)).filter((i) => i !== null));
            let r = /* @__PURE__ */ new Set();
            n.forEach((i) => r.add(i === 0 && Object.is(i, -0) ? r0 : i));
            let o = /* @__PURE__ */ new Set();
            for (let [i, s] of this._optionMap) {
              if (r.size === 0) break;
              let a = s._value, u = a === 0 && Object.is(a, -0) ? r0 : a;
              r.delete(u) && o.add(i);
            }
            return o;
          }
          _getOptionId(n) {
            for (let r of this._optionMap.keys()) if (this._compareWith(this._optionMap.get(r)._value, n)) return r;
            return null;
          }
          _getOptionValue(n) {
            let r = ZM(n);
            return this._optionMap.has(r) ? this._optionMap.get(r)._value : n;
          }
          static \u0275fac = /* @__PURE__ */ (() => {
            let n;
            return function(o) {
              return (n || (n = ln(e)))(o || e);
            };
          })();
          static \u0275dir = ce({ type: e, selectors: [["select", "multiple", "", "formControlName", "", 3, "ngNoCva", ""], ["select", "multiple", "", "formControl", "", 3, "ngNoCva", ""], ["select", "multiple", "", "ngModel", "", 3, "ngNoCva", ""]], hostBindings: function(r, o) {
            r & 1 && q("change", function(s) {
              return o.onChange(s.target);
            })("blur", function() {
              return o.onTouched();
            });
          }, inputs: { compareWith: "compareWith" }, standalone: false, features: [Wt([YM]), rt] });
        }
        return e;
      })();
      var Bo = (() => {
        class e {
          _element;
          _renderer;
          _select;
          id;
          _value;
          constructor(n, r, o) {
            this._element = n, this._renderer = r, this._select = o, this._select && (this.id = this._select._registerOption(this));
          }
          set ngValue(n) {
            this._select != null && (this._value = n, this._setElementValue(o0(this.id, n)), this._select.writeValue(this._select.value));
          }
          set value(n) {
            this._select ? (this._value = n, this._setElementValue(o0(this.id, n)), this._select.writeValue(this._select.value)) : this._setElementValue(n);
          }
          _setElementValue(n) {
            this._renderer.setProperty(this._element.nativeElement, "value", n);
          }
          _setSelected(n) {
            this._renderer.setProperty(this._element.nativeElement, "selected", n);
          }
          ngOnDestroy() {
            this._select && (this._select._optionMap.delete(this.id), this._select.writeValue(this._select.value));
          }
          static \u0275fac = function(r) {
            return new (r || e)(P(tt), P(ut), P(_0, 9));
          };
          static \u0275dir = ce({ type: e, selectors: [["option"]], inputs: { ngValue: "ngValue", value: "value" }, standalone: false });
        }
        return e;
      })();
      var QM = (() => {
        class e {
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275mod = Rr({ type: e });
          static \u0275inj = kn({});
        }
        return e;
      })();
      var Qn = (() => {
        class e {
          static withConfig(n) {
            return { ngModule: e, providers: [{ provide: lp, useValue: n.callSetDisabledState ?? dp }] };
          }
          static \u0275fac = function(r) {
            return new (r || e)();
          };
          static \u0275mod = Rr({ type: e });
          static \u0275inj = kn({ imports: [QM] });
        }
        return e;
      })();
      var XM = (e, t) => t.id;
      function JM(e, t) {
        if (e & 1 && (g(0, "p", 9), p(1), m()), e & 2) {
          let n = ne();
          y(), G("\u26A0\uFE0F ", n.error());
        }
      }
      function eT(e, t) {
        if (e & 1 && (g(0, "tr")(1, "td"), p(2, "\u0635\u0627\u0641\u064A \u0627\u0644\u0646\u062A\u064A\u062C\u0629"), m(), g(3, "td", 17), p(4), j(5, "number"), m()()), e & 2) {
          let n = ne();
          y(3), Be("pos", n.profit >= 0)("neg", n.profit < 0), y(), G("", z(5, 5, n.profit), " \u062C.\u0645");
        }
      }
      function tT(e, t) {
        if (e & 1 && (g(0, "table")(1, "tr")(2, "td"), p(3, "\u0639\u062F\u062F \u0627\u0644\u0643\u062A\u0627\u0643\u064A\u062A"), m(), g(4, "td", 17), p(5), j(6, "number"), m()(), g(7, "tr")(8, "td"), p(9, "\u0627\u0644\u0637\u064A\u0648\u0631 \u0627\u0644\u062D\u064A\u0629"), m(), g(10, "td", 17), p(11), j(12, "number"), m()(), g(13, "tr")(14, "td"), p(15, "\u0627\u0644\u0646\u0627\u0641\u0642"), m(), g(16, "td", 17), p(17), j(18, "number"), j(19, "number"), m()(), g(20, "tr")(21, "td"), p(22, "\u0627\u0644\u062A\u0643\u0627\u0644\u064A\u0641"), m(), g(23, "td", 17), p(24), j(25, "number"), m()(), me(26, eT, 6, 7, "tr"), m()), e & 2) {
          let n = t, r = ne().$implicit;
          y(5), H(z(6, 6, r.initialCount)), y(6), H(z(12, 8, n.alive)), y(6), Dt("", z(18, 10, n.mortality), " (", hn(19, 12, n.mortalityRate, "1.1-1"), "%)"), y(7), G("", z(25, 15, n.totalCost), " \u062C.\u0645"), y(2), ye(n.revenue > 0 ? 26 : -1);
        }
      }
      function nT(e, t) {
        if (e & 1) {
          let n = Nt();
          g(0, "button", 18), q("click", function() {
            gt(n);
            let o = ne().$implicit, i = ne();
            return mt(i.ds.closeFlock(o.id));
          }), p(1, "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u062F\u0641\u0639\u0629"), m();
        }
      }
      function rT(e, t) {
        if (e & 1 && (g(0, "div", 11)(1, "div", 12)(2, "h2", 13), p(3), m(), g(4, "span", 14), p(5), m()(), g(6, "p", 15), p(7), m(), me(8, tT, 27, 17, "table"), me(9, nT, 2, 0, "button", 16), m()), e & 2) {
          let n, r = t.$implicit, o = ne();
          y(3), H(r.name), y(), Be("active", r.status === "active")("closed", r.status === "closed"), y(), H(r.status === "active" ? "\u0646\u0634\u0637\u0629" : "\u0645\u063A\u0644\u0642\u0629"), y(2), Dt("", r.breed, " \u2014 \u0628\u062F\u0623\u062A ", r.startDate), y(), ye((n = o.ds.statsFor(r)) ? 8 : -1, n), y(), ye(r.status === "active" ? 9 : -1);
        }
      }
      var sc = class e {
        ds = v(ze);
        form = { name: "", breed: "", startDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), initialCount: 1e3, chickUnitPrice: 20 };
        error = R("");
        add() {
          let t = this.ds.addFlock(D({}, this.form));
          this.error.set(t ?? ""), t || (this.form.name = "");
        }
        static \u0275fac = function(n) {
          return new (n || e)();
        };
        static \u0275cmp = je({ type: e, selectors: [["app-flocks"]], decls: 30, vars: 6, consts: [[1, "page-head"], [1, "card", 2, "margin-bottom", "18px"], [1, "entry", 3, "ngSubmit"], ["name", "name", "required", "", "placeholder", "\u062F\u0641\u0639\u0629 \u062F\u064A\u0633\u0645\u0628\u0631", 3, "ngModelChange", "ngModel"], ["name", "breed", "required", "", "placeholder", "\u0631\u0648\u0633 308", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "startDate", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "1", "name", "initialCount", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "0.5", "name", "chickUnitPrice", "required", "", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn", 3, "click"], [1, "form-error"], [1, "grid", 2, "grid-template-columns", "repeat(auto-fill,minmax(300px,1fr))"], [1, "card"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0"], [1, "badge"], [1, "muted", 2, "margin", "8px 0"], [1, "btn", "ghost", 2, "margin-top", "10px"], [1, "money"], [1, "btn", "ghost", 2, "margin-top", "10px", 3, "click"]], template: function(n, r) {
          n & 1 && (g(0, "div", 0)(1, "h1"), p(2, "\u0627\u0644\u062F\u0641\u0639\u0627\u062A \u{1F423}"), m(), g(3, "p"), p(4, "\u0643\u0644 \u062F\u0648\u0631\u0627\u062A \u0627\u0644\u062A\u0631\u0628\u064A\u0629\u060C \u0627\u0644\u0646\u0634\u0637\u0629 \u0648\u0627\u0644\u0645\u063A\u0644\u0642\u0629"), m()(), g(5, "div", 1)(6, "h2"), p(7, "\u0625\u0636\u0627\u0641\u0629 \u062F\u0641\u0639\u0629 \u062C\u062F\u064A\u062F\u0629"), m(), g(8, "form", 2), q("ngSubmit", function(i) {
            return i.preventDefault(), r.add();
          }), g(9, "label"), p(10, "\u0627\u0633\u0645 \u0627\u0644\u062F\u0641\u0639\u0629"), g(11, "input", 3), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.name, i) || (r.form.name = i), i;
          }), m()(), g(12, "label"), p(13, "\u0627\u0644\u0633\u0644\u0627\u0644\u0629"), g(14, "input", 4), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.breed, i) || (r.form.breed = i), i;
          }), m()(), g(15, "label"), p(16, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629"), g(17, "input", 5), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.startDate, i) || (r.form.startDate = i), i;
          }), m()(), g(18, "label"), p(19, "\u0639\u062F\u062F \u0627\u0644\u0643\u062A\u0627\u0643\u064A\u062A"), g(20, "input", 6), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.initialCount, i) || (r.form.initialCount = i), i;
          }), m()(), g(21, "label"), p(22, "\u0633\u0639\u0631 \u0627\u0644\u0643\u062A\u0643\u0648\u062A (\u062C.\u0645)"), g(23, "input", 7), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.chickUnitPrice, i) || (r.form.chickUnitPrice = i), i;
          }), m()(), g(24, "button", 8), q("click", function() {
            return r.add();
          }), p(25, "\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u062F\u0641\u0639\u0629"), m(), me(26, JM, 2, 1, "p", 9), m()(), g(27, "div", 10), Me(28, rT, 10, 10, "div", 11, XM), m()), n & 2 && (y(11), re("ngModel", r.form.name), se(), y(3), re("ngModel", r.form.breed), se(), y(3), re("ngModel", r.form.startDate), se(), y(3), re("ngModel", r.form.initialCount), se(), y(3), re("ngModel", r.form.chickUnitPrice), se(), y(3), ye(r.error() ? 26 : -1), y(2), Te(r.ds.flocks()));
        }, dependencies: [Qn, Yn, Qt, _n, qn, Kn, Xt, Dn, En, Cn, kt], encapsulation: 2 });
      };
      var I0 = (e, t) => t.id;
      function oT(e, t) {
        if (e & 1 && (g(0, "option", 4), p(1), m()), e & 2) {
          let n = t.$implicit;
          pn("value", n.id), y(), H(n.name);
        }
      }
      function iT(e, t) {
        if (e & 1 && (g(0, "p", 10), p(1), m()), e & 2) {
          let n = ne();
          y(), G("\u26A0\uFE0F ", n.error());
        }
      }
      function sT(e, t) {
        if (e & 1) {
          let n = Nt();
          g(0, "tr")(1, "td"), p(2), m(), g(3, "td"), p(4), m(), g(5, "td"), p(6), m(), g(7, "td"), p(8), m(), g(9, "td")(10, "button", 13), q("click", function() {
            let o = gt(n).$implicit, i = ne();
            return mt(i.ds.deleteDaily(o.id));
          }), p(11, "\u062D\u0630\u0641"), m()()();
        }
        if (e & 2) {
          let n = t.$implicit;
          y(2), H(n.date), y(2), H(n.mortality), y(2), H(n.feedKg), y(2), H(n.avgWeightG ?? "\u2014");
        }
      }
      function aT(e, t) {
        e & 1 && (g(0, "tr")(1, "td", 14), p(2, "\u0644\u0627 \u062A\u0648\u062C\u062F \u0633\u062C\u0644\u0627\u062A \u0628\u0639\u062F"), m()());
      }
      var ac = class e {
        ds = v(ze);
        flockId = R(this.ds.activeFlock()?.id ?? this.ds.flocks()[0]?.id ?? "");
        form = { date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), mortality: 0, feedKg: 0, avgWeightG: void 0 };
        rows = K(() => this.ds.dailyFor(this.flockId()));
        selectedName = K(() => this.ds.flocks().find((t) => t.id === this.flockId())?.name ?? "");
        error = R("");
        add() {
          this.error.set(this.ds.addDaily(D({ flockId: this.flockId() }, this.form)) ?? "");
        }
        static \u0275fac = function(n) {
          return new (n || e)();
        };
        static \u0275cmp = je({ type: e, selectors: [["app-daily-log"]], decls: 49, vars: 8, consts: [[1, "page-head"], [1, "card", 2, "margin-bottom", "18px"], [1, "entry", 3, "ngSubmit"], ["name", "flockId", 3, "ngModelChange", "ngModel"], [3, "value"], ["type", "date", "name", "date", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "name", "mortality", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "0.5", "name", "feedKg", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "name", "avgWeightG", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn", 3, "click"], [1, "form-error"], [1, "card"], [1, "table-wrap"], [1, "btn", "danger", 3, "click"], ["colspan", "5", 1, "empty"]], template: function(n, r) {
          n & 1 && (g(0, "div", 0)(1, "h1"), p(2, "\u0627\u0644\u0633\u062C\u0644 \u0627\u0644\u064A\u0648\u0645\u064A \u{1F4DD}"), m(), g(3, "p"), p(4, "\u0627\u0644\u0646\u0627\u0641\u0642 \u0648\u0627\u0644\u0639\u0644\u0641 \u0648\u0627\u0644\u0648\u0632\u0646 \u0644\u0643\u0644 \u064A\u0648\u0645"), m()(), g(5, "div", 1)(6, "h2"), p(7, "\u0625\u0636\u0627\u0641\u0629 \u0633\u062C\u0644"), m(), g(8, "form", 2), q("ngSubmit", function(i) {
            return i.preventDefault(), r.add();
          }), g(9, "label"), p(10, "\u0627\u0644\u062F\u0641\u0639\u0629 "), g(11, "select", 3), ie(), oe("ngModelChange", function(i) {
            return ae(r.flockId, i) || (r.flockId = i), i;
          }), Me(12, oT, 2, 2, "option", 4, I0), m()(), g(14, "label"), p(15, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), g(16, "input", 5), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.date, i) || (r.form.date = i), i;
          }), m()(), g(17, "label"), p(18, "\u0627\u0644\u0646\u0627\u0641\u0642 (\u0639\u062F\u062F)"), g(19, "input", 6), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.mortality, i) || (r.form.mortality = i), i;
          }), m()(), g(20, "label"), p(21, "\u0627\u0644\u0639\u0644\u0641 (\u0643\u062C\u0645)"), g(22, "input", 7), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.feedKg, i) || (r.form.feedKg = i), i;
          }), m()(), g(23, "label"), p(24, "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0648\u0632\u0646 (\u062C\u0645)"), g(25, "input", 8), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.avgWeightG, i) || (r.form.avgWeightG = i), i;
          }), m()(), g(26, "button", 9), q("click", function() {
            return r.add();
          }), p(27, "\u062D\u0641\u0638 \u0627\u0644\u0633\u062C\u0644"), m(), me(28, iT, 2, 1, "p", 10), m()(), g(29, "div", 11)(30, "h2"), p(31), m(), g(32, "div", 12)(33, "table")(34, "thead")(35, "tr")(36, "th"), p(37, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), m(), g(38, "th"), p(39, "\u0646\u0627\u0641\u0642"), m(), g(40, "th"), p(41, "\u0627\u0644\u0639\u0644\u0641 (\u0643\u062C\u0645)"), m(), g(42, "th"), p(43, "\u0627\u0644\u0648\u0632\u0646 (\u062C\u0645)"), m(), vt(44, "th"), m()(), g(45, "tbody"), Me(46, sT, 12, 4, "tr", null, I0, false, aT, 3, 0, "tr"), m()()()()), n & 2 && (y(11), re("ngModel", r.flockId), se(), y(), Te(r.ds.flocks()), y(4), re("ngModel", r.form.date), se(), y(3), re("ngModel", r.form.mortality), se(), y(3), re("ngModel", r.form.feedKg), se(), y(3), re("ngModel", r.form.avgWeightG), se(), y(3), ye(r.error() ? 28 : -1), y(3), G("\u0633\u062C\u0644\u0627\u062A ", r.selectedName()), y(15), Te(r.rows()));
        }, dependencies: [Qn, Yn, jo, Bo, Qt, _n, Zn, qn, Kn, Xt, Dn, En, Cn], encapsulation: 2 });
      };
      var pp = ["\u0639\u0644\u0641", "\u0623\u062F\u0648\u064A\u0629 \u0648\u0644\u0642\u0627\u062D\u0627\u062A", "\u0639\u0645\u0627\u0644\u0629", "\u0648\u0642\u0648\u062F \u0648\u0643\u0647\u0631\u0628\u0627\u0621", "\u0646\u0634\u0627\u0631\u0629 \u0648\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A", "\u0623\u062E\u0631\u0649"];
      var b0 = (e, t) => t.id;
      function uT(e, t) {
        if (e & 1 && (g(0, "option", 4), p(1), m()), e & 2) {
          let n = t.$implicit;
          pn("value", n.id), y(), H(n.name);
        }
      }
      function cT(e, t) {
        if (e & 1 && (g(0, "option", 4), p(1), m()), e & 2) {
          let n = t.$implicit;
          pn("value", n), y(), H(n);
        }
      }
      function lT(e, t) {
        if (e & 1 && (g(0, "p", 10), p(1), m()), e & 2) {
          let n = ne();
          y(), G("\u26A0\uFE0F ", n.error());
        }
      }
      function dT(e, t) {
        if (e & 1) {
          let n = Nt();
          g(0, "tr")(1, "td"), p(2), m(), g(3, "td"), p(4), m(), g(5, "td"), p(6), m(), g(7, "td", 14), p(8), j(9, "number"), m(), g(10, "td")(11, "button", 16), q("click", function() {
            let o = gt(n).$implicit, i = ne();
            return mt(i.ds.deleteExpense(o.id));
          }), p(12, "\u062D\u0630\u0641"), m()()();
        }
        if (e & 2) {
          let n = t.$implicit;
          y(2), H(n.date), y(2), H(n.category), y(2), H(n.description), y(2), G("", z(9, 4, n.amount), " \u062C.\u0645");
        }
      }
      function fT(e, t) {
        e & 1 && (g(0, "tr")(1, "td", 17), p(2, "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0635\u0631\u0648\u0641\u0627\u062A \u0628\u0639\u062F"), m()());
      }
      var uc = class e {
        ds = v(ze);
        categories = pp;
        flockId = R(this.ds.activeFlock()?.id ?? this.ds.flocks()[0]?.id ?? "");
        form = { date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), category: pp[0], description: "", amount: 0 };
        rows = K(() => this.ds.expensesFor(this.flockId()));
        total = K(() => this.rows().reduce((t, n) => t + n.amount, 0));
        selectedName = K(() => this.ds.flocks().find((t) => t.id === this.flockId())?.name ?? "");
        error = R("");
        add() {
          let t = this.ds.addExpense(D({ flockId: this.flockId() }, this.form));
          this.error.set(t ?? ""), t || (this.form.description = "", this.form.amount = 0);
        }
        static \u0275fac = function(n) {
          return new (n || e)();
        };
        static \u0275cmp = je({ type: e, selectors: [["app-expenses"]], decls: 55, vars: 11, consts: [[1, "page-head"], [1, "card", 2, "margin-bottom", "18px"], [1, "entry", 3, "ngSubmit"], ["name", "flockId", 3, "ngModelChange", "ngModel"], [3, "value"], ["type", "date", "name", "date", "required", "", 3, "ngModelChange", "ngModel"], ["name", "category", 3, "ngModelChange", "ngModel"], ["name", "description", "required", "", "placeholder", "\u0639\u0644\u0641 \u0646\u0627\u0645\u064A \u2014 2 \u0637\u0646", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "0.5", "name", "amount", "required", "", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn", 3, "click"], [1, "form-error"], [1, "card"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "flex-wrap", "wrap", "gap", "8px", "margin-bottom", "8px"], [2, "margin", "0"], [1, "money"], [1, "table-wrap"], [1, "btn", "danger", 3, "click"], ["colspan", "5", 1, "empty"]], template: function(n, r) {
          n & 1 && (g(0, "div", 0)(1, "h1"), p(2, "\u0627\u0644\u0645\u0635\u0631\u0648\u0641\u0627\u062A \u{1F4B8}"), m(), g(3, "p"), p(4, "\u0639\u0644\u0641 \u0648\u0623\u062F\u0648\u064A\u0629 \u0648\u0639\u0645\u0627\u0644\u0629 \u0648\u0643\u0644 \u0627\u0644\u0644\u064A \u0628\u064A\u062E\u0631\u062C \u0645\u0646 \u0627\u0644\u062C\u064A\u0628"), m()(), g(5, "div", 1)(6, "h2"), p(7, "\u0625\u0636\u0627\u0641\u0629 \u0645\u0635\u0631\u0648\u0641"), m(), g(8, "form", 2), q("ngSubmit", function(i) {
            return i.preventDefault(), r.add();
          }), g(9, "label"), p(10, "\u0627\u0644\u062F\u0641\u0639\u0629 "), g(11, "select", 3), ie(), oe("ngModelChange", function(i) {
            return ae(r.flockId, i) || (r.flockId = i), i;
          }), Me(12, uT, 2, 2, "option", 4, b0), m()(), g(14, "label"), p(15, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), g(16, "input", 5), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.date, i) || (r.form.date = i), i;
          }), m()(), g(17, "label"), p(18, "\u0627\u0644\u0628\u0646\u062F "), g(19, "select", 6), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.category, i) || (r.form.category = i), i;
          }), Me(20, cT, 2, 2, "option", 4, nf), m()(), g(22, "label"), p(23, "\u0627\u0644\u0648\u0635\u0641"), g(24, "input", 7), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.description, i) || (r.form.description = i), i;
          }), m()(), g(25, "label"), p(26, "\u0627\u0644\u0645\u0628\u0644\u063A (\u062C.\u0645)"), g(27, "input", 8), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.amount, i) || (r.form.amount = i), i;
          }), m()(), g(28, "button", 9), q("click", function() {
            return r.add();
          }), p(29, "\u062D\u0641\u0638 \u0627\u0644\u0645\u0635\u0631\u0648\u0641"), m(), me(30, lT, 2, 1, "p", 10), m()(), g(31, "div", 11)(32, "div", 12)(33, "h2", 13), p(34), m(), g(35, "span", 14), p(36), j(37, "number"), m()(), g(38, "div", 15)(39, "table")(40, "thead")(41, "tr")(42, "th"), p(43, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), m(), g(44, "th"), p(45, "\u0627\u0644\u0628\u0646\u062F"), m(), g(46, "th"), p(47, "\u0627\u0644\u0648\u0635\u0641"), m(), g(48, "th"), p(49, "\u0627\u0644\u0645\u0628\u0644\u063A"), m(), vt(50, "th"), m()(), g(51, "tbody"), Me(52, dT, 13, 6, "tr", null, b0, false, fT, 3, 0, "tr"), m()()()()), n & 2 && (y(11), re("ngModel", r.flockId), se(), y(), Te(r.ds.flocks()), y(4), re("ngModel", r.form.date), se(), y(3), re("ngModel", r.form.category), se(), y(), Te(r.categories), y(4), re("ngModel", r.form.description), se(), y(3), re("ngModel", r.form.amount), se(), y(3), ye(r.error() ? 30 : -1), y(4), G("\u0645\u0635\u0631\u0648\u0641\u0627\u062A ", r.selectedName()), y(2), G("\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: ", z(37, 9, r.total()), " \u062C.\u0645"), y(16), Te(r.rows()));
        }, dependencies: [Qn, Yn, jo, Bo, Qt, _n, Zn, qn, Kn, Xt, Dn, En, Cn, kt], encapsulation: 2 });
      };
      var S0 = (e, t) => t.id;
      function pT(e, t) {
        if (e & 1 && (g(0, "option", 4), p(1), m()), e & 2) {
          let n = t.$implicit;
          pn("value", n.id), y(), H(n.name);
        }
      }
      function hT(e, t) {
        if (e & 1 && (g(0, "p", 11), p(1), m()), e & 2) {
          let n = ne();
          y(), G("\u26A0\uFE0F ", n.error());
        }
      }
      function gT(e, t) {
        if (e & 1) {
          let n = Nt();
          g(0, "tr")(1, "td"), p(2), m(), g(3, "td"), p(4), m(), g(5, "td"), p(6), j(7, "number"), m(), g(8, "td"), p(9), j(10, "number"), m(), g(11, "td"), p(12), m(), g(13, "td", 17), p(14), j(15, "number"), m(), g(16, "td")(17, "button", 18), q("click", function() {
            let o = gt(n).$implicit, i = ne();
            return mt(i.ds.deleteSale(o.id));
          }), p(18, "\u062D\u0630\u0641"), m()()();
        }
        if (e & 2) {
          let n = t.$implicit;
          y(2), H(n.date), y(2), H(n.buyer), y(2), H(z(7, 6, n.birds)), y(3), H(z(10, 8, n.totalKg)), y(3), H(n.pricePerKg), y(2), G("", z(15, 10, n.totalKg * n.pricePerKg), " \u062C.\u0645");
        }
      }
      function mT(e, t) {
        e & 1 && (g(0, "tr")(1, "td", 19), p(2, "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0628\u064A\u0639\u0627\u062A \u0628\u0639\u062F"), m()());
      }
      var cc = class e {
        ds = v(ze);
        flockId = R(this.ds.activeFlock()?.id ?? this.ds.flocks()[0]?.id ?? "");
        form = { date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), buyer: "", birds: 100, totalKg: 0, pricePerKg: 0 };
        rows = K(() => this.ds.salesFor(this.flockId()));
        total = K(() => this.rows().reduce((t, n) => t + n.totalKg * n.pricePerKg, 0));
        selectedName = K(() => this.ds.flocks().find((t) => t.id === this.flockId())?.name ?? "");
        error = R("");
        add() {
          let t = this.ds.addSale(D({ flockId: this.flockId() }, this.form));
          this.error.set(t ?? ""), t || (this.form.buyer = "");
        }
        static \u0275fac = function(n) {
          return new (n || e)();
        };
        static \u0275cmp = je({ type: e, selectors: [["app-sales"]], decls: 60, vars: 12, consts: [[1, "page-head"], [1, "card", 2, "margin-bottom", "18px"], [1, "entry", 3, "ngSubmit"], ["name", "flockId", 3, "ngModelChange", "ngModel"], [3, "value"], ["type", "date", "name", "date", "required", "", 3, "ngModelChange", "ngModel"], ["name", "buyer", "required", "", "placeholder", "\u0627\u0633\u0645 \u0627\u0644\u062A\u0627\u062C\u0631 \u0623\u0648 \u0627\u0644\u0645\u062D\u0644", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "1", "name", "birds", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "0.5", "name", "totalKg", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "0.5", "name", "pricePerKg", "required", "", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn", 3, "click"], [1, "form-error"], [1, "card"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "flex-wrap", "wrap", "gap", "8px", "margin-bottom", "8px"], [2, "margin", "0"], [1, "money", "pos"], [1, "table-wrap"], [1, "money"], [1, "btn", "danger", 3, "click"], ["colspan", "7", 1, "empty"]], template: function(n, r) {
          n & 1 && (g(0, "div", 0)(1, "h1"), p(2, "\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u{1F4B0}"), m(), g(3, "p"), p(4, "\u0643\u0644 \u0627\u0644\u0644\u064A \u0627\u062A\u0628\u0627\u0639 \u0648\u0644\u0643\u0627\u0645"), m()(), g(5, "div", 1)(6, "h2"), p(7, "\u0625\u0636\u0627\u0641\u0629 \u0639\u0645\u0644\u064A\u0629 \u0628\u064A\u0639"), m(), g(8, "form", 2), q("ngSubmit", function(i) {
            return i.preventDefault(), r.add();
          }), g(9, "label"), p(10, "\u0627\u0644\u062F\u0641\u0639\u0629 "), g(11, "select", 3), ie(), oe("ngModelChange", function(i) {
            return ae(r.flockId, i) || (r.flockId = i), i;
          }), Me(12, pT, 2, 2, "option", 4, S0), m()(), g(14, "label"), p(15, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), g(16, "input", 5), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.date, i) || (r.form.date = i), i;
          }), m()(), g(17, "label"), p(18, "\u0627\u0644\u0645\u0634\u062A\u0631\u064A"), g(19, "input", 6), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.buyer, i) || (r.form.buyer = i), i;
          }), m()(), g(20, "label"), p(21, "\u0639\u062F\u062F \u0627\u0644\u0637\u064A\u0648\u0631"), g(22, "input", 7), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.birds, i) || (r.form.birds = i), i;
          }), m()(), g(23, "label"), p(24, "\u0627\u0644\u0648\u0632\u0646 \u0627\u0644\u0643\u0644\u064A (\u0643\u062C\u0645)"), g(25, "input", 8), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.totalKg, i) || (r.form.totalKg = i), i;
          }), m()(), g(26, "label"), p(27, "\u0633\u0639\u0631 \u0627\u0644\u0643\u064A\u0644\u0648 (\u062C.\u0645)"), g(28, "input", 9), ie(), oe("ngModelChange", function(i) {
            return ae(r.form.pricePerKg, i) || (r.form.pricePerKg = i), i;
          }), m()(), g(29, "button", 10), q("click", function() {
            return r.add();
          }), p(30, "\u062D\u0641\u0638 \u0627\u0644\u0628\u064A\u0639"), m(), me(31, hT, 2, 1, "p", 11), m()(), g(32, "div", 12)(33, "div", 13)(34, "h2", 14), p(35), m(), g(36, "span", 15), p(37), j(38, "number"), m()(), g(39, "div", 16)(40, "table")(41, "thead")(42, "tr")(43, "th"), p(44, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), m(), g(45, "th"), p(46, "\u0627\u0644\u0645\u0634\u062A\u0631\u064A"), m(), g(47, "th"), p(48, "\u0627\u0644\u0639\u062F\u062F"), m(), g(49, "th"), p(50, "\u0627\u0644\u0648\u0632\u0646 (\u0643\u062C\u0645)"), m(), g(51, "th"), p(52, "\u0633\u0639\u0631 \u0627\u0644\u0643\u064A\u0644\u0648"), m(), g(53, "th"), p(54, "\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A"), m(), vt(55, "th"), m()(), g(56, "tbody"), Me(57, gT, 19, 12, "tr", null, S0, false, mT, 3, 0, "tr"), m()()()()), n & 2 && (y(11), re("ngModel", r.flockId), se(), y(), Te(r.ds.flocks()), y(4), re("ngModel", r.form.date), se(), y(3), re("ngModel", r.form.buyer), se(), y(3), re("ngModel", r.form.birds), se(), y(3), re("ngModel", r.form.totalKg), se(), y(3), re("ngModel", r.form.pricePerKg), se(), y(3), ye(r.error() ? 31 : -1), y(4), G("\u0645\u0628\u064A\u0639\u0627\u062A ", r.selectedName()), y(2), G("\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: ", z(38, 10, r.total()), " \u062C.\u0645"), y(20), Te(r.rows()));
        }, dependencies: [Qn, Yn, jo, Bo, Qt, _n, Zn, qn, Kn, Xt, Dn, En, Cn, kt], encapsulation: 2 });
      };
      var yT = (e, t) => t.id;
      function vT(e, t) {
        if (e & 1 && (E(0, "tr")(1, "td"), p(2, "\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0643\u064A\u0644\u0648 \u0627\u0644\u0645\u0628\u0627\u0639"), I(), E(3, "td", 8), p(4), j(5, "number"), I()()), e & 2) {
          let n = ne();
          y(4), G("", hn(5, 1, n.costPerKg, "1.1-1"), " \u062C.\u0645");
        }
      }
      function DT(e, t) {
        if (e & 1 && (E(0, "div", 1)(1, "div", 2)(2, "h2", 3), p(3), E(4, "span", 4), p(5), I()(), E(6, "span", 5), p(7), I()(), E(8, "div", 6)(9, "div")(10, "h2", 7), p(11, "\u0627\u0644\u062A\u0643\u0627\u0644\u064A\u0641"), I(), E(12, "table")(13, "tr")(14, "td"), p(15), j(16, "number"), I(), E(17, "td", 8), p(18), j(19, "number"), I()(), E(20, "tr")(21, "td"), p(22, "\u0645\u0635\u0631\u0648\u0641\u0627\u062A \u062A\u0634\u063A\u064A\u0644"), I(), E(23, "td", 8), p(24), j(25, "number"), I()(), E(26, "tr")(27, "td")(28, "strong"), p(29, "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062A\u0643\u0627\u0644\u064A\u0641"), I()(), E(30, "td", 8), p(31), j(32, "number"), I()()()(), E(33, "div")(34, "h2", 7), p(35, "\u0627\u0644\u0625\u064A\u0631\u0627\u062F\u0627\u062A \u0648\u0627\u0644\u0646\u062A\u064A\u062C\u0629"), I(), E(36, "table")(37, "tr")(38, "td"), p(39), j(40, "number"), j(41, "number"), I(), E(42, "td", 8), p(43), j(44, "number"), I()(), me(45, vT, 6, 4, "tr"), E(46, "tr")(47, "td")(48, "strong"), p(49, "\u0635\u0627\u0641\u064A \u0627\u0644\u0646\u062A\u064A\u062C\u0629"), I()(), E(50, "td", 8), p(51), j(52, "number"), I()()()()(), E(53, "p", 9), p(54), j(55, "number"), j(56, "number"), j(57, "number"), j(58, "number"), I()()), e & 2) {
          let n = t, r = ne().$implicit;
          y(3), G("", r.name, " "), y(2), G("(", r.breed, ")"), y(), Be("active", r.status === "active")("closed", r.status === "closed"), y(), H(r.status === "active" ? "\u0646\u0634\u0637\u0629" : "\u0645\u063A\u0644\u0642\u0629"), y(8), Dt("\u0627\u0644\u0643\u062A\u0627\u0643\u064A\u062A (", z(16, 26, r.initialCount), " \xD7 ", r.chickUnitPrice, " \u062C.\u0645)"), y(3), G("", z(19, 28, n.chickCost), " \u062C.\u0645"), y(6), G("", z(25, 30, n.expenseTotal), " \u062C.\u0645"), y(7), G("", z(32, 32, n.totalCost), " \u062C.\u0645"), y(8), Dt("\u0645\u0628\u064A\u0639\u0627\u062A (", z(40, 34, n.soldBirds), " \u0637\u0627\u0626\u0631 / ", z(41, 36, n.soldKg), " \u0643\u062C\u0645)"), y(4), G("", z(44, 38, n.revenue), " \u062C.\u0645"), y(2), ye(n.costPerKg ? 45 : -1), y(5), Be("pos", n.profit >= 0)("neg", n.profit < 0), y(), Dt("", n.profit >= 0 ? "+" : "", "", z(52, 40, n.profit), " \u062C.\u0645"), y(3), au(" \u0637\u064A\u0648\u0631 \u062D\u064A\u0629: ", z(55, 42, n.alive), " \u2014 \u0646\u0627\u0641\u0642: ", z(56, 44, n.mortality), " (", hn(57, 46, n.mortalityRate, "1.1-1"), "%) \u2014 \u0639\u0644\u0641 \u0645\u0633\u062A\u0647\u0644\u0643: ", z(58, 49, n.feedKg), " \u0643\u062C\u0645 ");
        }
      }
      function CT(e, t) {
        if (e & 1 && me(0, DT, 59, 51, "div", 1), e & 2) {
          let n, r = t.$implicit, o = ne();
          ye((n = o.ds.statsFor(r)) ? 0 : -1, n);
        }
      }
      var lc = class e {
        ds = v(ze);
        static \u0275fac = function(n) {
          return new (n || e)();
        };
        static \u0275cmp = je({ type: e, selectors: [["app-reports"]], decls: 7, vars: 0, consts: [[1, "page-head"], [1, "card", 2, "margin-bottom", "16px"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "flex-wrap", "wrap", "gap", "8px"], [2, "margin", "0"], [1, "muted", 2, "font-weight", "400"], [1, "badge"], [1, "two-col", 2, "margin-top", "14px"], [2, "font-size", "15px"], [1, "money"], [1, "muted", 2, "margin", "10px 0 0"]], template: function(n, r) {
          n & 1 && (E(0, "div", 0)(1, "h1"), p(2, "\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u{1F4C8}"), I(), E(3, "p"), p(4, "\u0631\u0628\u062D \u0648\u062E\u0633\u0627\u0631\u0629 \u0643\u0644 \u062F\u0641\u0639\u0629 \u0628\u0627\u0644\u062A\u0641\u0635\u064A\u0644"), I()(), Me(5, CT, 1, 1, null, null, yT)), n & 2 && (y(5), Te(r.ds.flocks()));
        }, dependencies: [kt], encapsulation: 2 });
      };
      var w0 = [{ path: "", pathMatch: "full", redirectTo: "dashboard" }, { path: "dashboard", component: qu }, { path: "flocks", component: sc }, { path: "daily", component: ac }, { path: "expenses", component: uc }, { path: "sales", component: cc }, { path: "reports", component: lc }, { path: "**", redirectTo: "dashboard" }];
      var M0 = { providers: [Ll(), ep(w0, tp())] };
      function ET(e, t) {
        if (e & 1) {
          let n = Nt();
          g(0, "button", 18), q("click", function() {
            gt(n);
            let o = ne();
            return mt(o.closeMenu());
          }), m();
        }
      }
      function _T(e, t) {
        e & 1 && (g(0, "div", 16), p(1, "\u{1F4BE} \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0628\u062A\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u0648\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647 \u0628\u0633 \u2014 \u0645\u0641\u064A\u0634 \u0646\u0633\u062E\u0629 \u0633\u062D\u0627\u0628\u064A\u0629 \u0641\u064A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629."), m());
      }
      function IT(e, t) {
        e & 1 && (g(0, "div", 17), p(1, "\u26A0\uFE0F \u0646\u0633\u062E\u0629 \u0645\u0631\u0627\u062C\u0639\u0629: \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u0647\u062A\u0636\u064A\u0641\u0647\u0627 \u0647\u0646\u0627 \u0647\u062A\u062A\u0645\u0633\u062D \u0639\u0646\u062F \u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0645\u0646 \u0627\u0644\u0633\u0648\u0631\u0633 \u0628\u062A\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627."), m());
      }
      var dc = class e {
        ds = v(ze);
        menuOpen = R(false);
        toggleMenu() {
          this.menuOpen.update((t) => !t);
        }
        closeMenu() {
          this.menuOpen.set(false);
        }
        static \u0275fac = function(n) {
          return new (n || e)();
        };
        static \u0275cmp = je({ type: e, selectors: [["app-root"]], decls: 47, vars: 4, consts: [[1, "shell"], [1, "sidebar"], [1, "brand"], [1, "brand-icon"], ["routerLink", "/dashboard", "routerLinkActive", "active", 3, "click"], ["routerLink", "/flocks", "routerLinkActive", "active", 3, "click"], ["routerLink", "/daily", "routerLinkActive", "active", 3, "click"], ["routerLink", "/expenses", "routerLinkActive", "active", 3, "click"], ["routerLink", "/sales", "routerLinkActive", "active", 3, "click"], ["routerLink", "/reports", "routerLinkActive", "active", 3, "click"], [1, "side-foot"], ["aria-label", "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629", 1, "backdrop"], [1, "content"], [1, "topbar"], ["aria-label", "\u0627\u0644\u0642\u0627\u0626\u0645\u0629", 1, "hamburger", 3, "click"], [1, "topbar-title"], [1, "persist-info"], [1, "persist-warning"], ["aria-label", "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629", 1, "backdrop", 3, "click"]], template: function(n, r) {
          n & 1 && (g(0, "div", 0)(1, "aside", 1)(2, "div", 2)(3, "span", 3), p(4, "\u{1F414}"), m(), g(5, "div")(6, "strong"), p(7, "\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062F\u0648\u0627\u062C\u0646"), m(), g(8, "small"), p(9, "\u0625\u062F\u0627\u0631\u0629 \u0645\u0632\u0631\u0639\u062A\u0643 \u0628\u0630\u0643\u0627\u0621"), m()()(), g(10, "nav")(11, "a", 4), q("click", function() {
            return r.closeMenu();
          }), g(12, "span"), p(13, "\u{1F4CA}"), m(), p(14, " \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645"), m(), g(15, "a", 5), q("click", function() {
            return r.closeMenu();
          }), g(16, "span"), p(17, "\u{1F423}"), m(), p(18, " \u0627\u0644\u062F\u0641\u0639\u0627\u062A"), m(), g(19, "a", 6), q("click", function() {
            return r.closeMenu();
          }), g(20, "span"), p(21, "\u{1F4DD}"), m(), p(22, " \u0627\u0644\u0633\u062C\u0644 \u0627\u0644\u064A\u0648\u0645\u064A"), m(), g(23, "a", 7), q("click", function() {
            return r.closeMenu();
          }), g(24, "span"), p(25, "\u{1F4B8}"), m(), p(26, " \u0627\u0644\u0645\u0635\u0631\u0648\u0641\u0627\u062A"), m(), g(27, "a", 8), q("click", function() {
            return r.closeMenu();
          }), g(28, "span"), p(29, "\u{1F4B0}"), m(), p(30, " \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A"), m(), g(31, "a", 9), q("click", function() {
            return r.closeMenu();
          }), g(32, "span"), p(33, "\u{1F4C8}"), m(), p(34, " \u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631"), m()(), g(35, "div", 10), p(36, "\u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u{1F331}"), m()(), me(37, ET, 1, 0, "button", 11), g(38, "main", 12)(39, "header", 13)(40, "button", 14), q("click", function() {
            return r.toggleMenu();
          }), p(41, "\u2630"), m(), g(42, "span", 15), p(43, "\u{1F414} \u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062F\u0648\u0627\u062C\u0646"), m()(), me(44, _T, 2, 0, "div", 16)(45, IT, 2, 0, "div", 17), vt(46, "router-outlet"), m()()), n & 2 && (y(), Be("open", r.menuOpen()), y(36), ye(r.menuOpen() ? 37 : -1), y(7), ye(r.ds.persistent() ? 44 : 45));
        }, dependencies: [as, Oo, Jf], styles: [".shell[_ngcontent-%COMP%]{display:flex;min-height:100vh}.sidebar[_ngcontent-%COMP%]{width:250px;flex-shrink:0;background:linear-gradient(180deg,#14532d,#166534 60%,#15803d);color:#ecfdf5;padding:22px 16px;display:flex;flex-direction:column;gap:18px;position:sticky;top:0;height:100vh}.brand[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:4px 6px}.brand-icon[_ngcontent-%COMP%]{font-size:34px}.brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:18px}.brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#bbf7d0;font-size:12px}.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;color:#d1fae5;text-decoration:none;padding:11px 14px;border-radius:12px;font-size:15px;font-weight:600;transition:background .15s,color .15s}.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{background:#ffffff1f;color:#fff}.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]{background:#fbbf24;color:#422006}.side-foot[_ngcontent-%COMP%]{margin-top:auto;font-size:12px;color:#a7f3d0;text-align:center;padding:8px;border-top:1px solid rgba(255,255,255,.15)}.content[_ngcontent-%COMP%]{flex:1;min-width:0;padding:26px clamp(14px,3vw,34px) 60px}.topbar[_ngcontent-%COMP%], .backdrop[_ngcontent-%COMP%]{display:none}@media(max-width:860px){.sidebar[_ngcontent-%COMP%]{position:fixed;inset-inline-end:-270px;z-index:40;transition:inset-inline-end .25s;box-shadow:0 0 40px #00000059}.sidebar.open[_ngcontent-%COMP%]{inset-inline-end:0}.backdrop[_ngcontent-%COMP%]{display:block;position:fixed;inset:0;z-index:30;background:#0006;border:0}.content[_ngcontent-%COMP%]{padding-top:70px}.topbar[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;position:fixed;top:0;inset-inline:0;z-index:20;background:#14532d;color:#fff;padding:12px 16px}.hamburger[_ngcontent-%COMP%]{background:none;border:0;color:#fff;font-size:24px;cursor:pointer}.topbar-title[_ngcontent-%COMP%]{font-weight:700}}"] });
      };
      Sf(dc, M0).catch((e) => console.error(e));
    }
  });

  // src/ng/styles-text.ts
  var CSS = `:root{--green: #16a34a;--green-dark: #14532d;--amber: #f59e0b;--red: #dc2626;--ink: #1f2937;--muted: #6b7280;--line: #e5e7eb;--bg: #f6f7f4;--card: #ffffff}*{box-sizing:border-box}html{direction:rtl}body{margin:0;font-family:Cairo,Segoe UI,Tahoma,sans-serif;background:var(--bg);color:var(--ink)}h1{font-size:26px;margin:4px 0 2px}h2{font-size:19px;margin:0 0 14px}.page-head{margin-bottom:20px}.page-head p{margin:0;color:var(--muted)}.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;box-shadow:0 1px 3px #102a180d}.grid{display:grid;gap:14px}.stats{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));margin-bottom:18px}.stat{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px}.stat .icon{font-size:22px}.stat .label{color:var(--muted);font-size:13px;margin-top:2px}.stat .value{font-size:22px;font-weight:700;margin-top:2px}.stat .value small{font-size:13px;font-weight:400;color:var(--muted)}.stat.good .value{color:var(--green)}.stat.bad .value{color:var(--red)}.two-col{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px}@media(max-width:900px){.two-col{grid-template-columns:1fr}}table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:10px 8px;text-align:right;border-bottom:1px solid var(--line)}th{color:var(--muted);font-weight:700;font-size:13px}tr:last-child td{border-bottom:0}.table-wrap{overflow-x:auto}form.entry{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;align-items:end;margin-bottom:18px}label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:var(--muted);font-weight:600}input,select{font-family:inherit;font-size:14px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:#fbfbf9;color:var(--ink);width:100%}input:focus,select:focus{outline:2px solid #86efac;border-color:var(--green)}button.btn{font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;border:0;border-radius:10px;padding:11px 18px;background:var(--green);color:#fff;transition:filter .15s}button.btn:hover{filter:brightness(1.08)}button.btn.ghost{background:#eef2ec;color:var(--ink)}button.btn.danger{background:#fee2e2;color:var(--red);padding:6px 12px;font-size:13px}.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700}.badge.active{background:#dcfce7;color:#166534}.badge.closed{background:#e5e7eb;color:#4b5563}.muted{color:var(--muted)}.money{font-weight:700}.pos{color:var(--green)}.neg{color:var(--red)}.legend{display:flex;flex-wrap:wrap;gap:10px;font-size:13px;margin-top:10px}.legend span{display:inline-flex;align-items:center;gap:6px}.dot{width:10px;height:10px;border-radius:50%;display:inline-block}.empty{text-align:center;color:var(--muted);padding:30px 10px}.persist-warning{background:#fef3c7;color:#92400e;font-size:13px;font-weight:600;padding:8px 14px;border-radius:10px;margin-bottom:16px;border:1px solid #fcd34d}.persist-info{background:#ecfdf5;color:#166534;font-size:12.5px;padding:6px 14px;border-radius:10px;margin-bottom:16px;border:1px solid #bbf7d0}.form-error{color:var(--red);font-size:13px;font-weight:600;margin:0;grid-column:1/-1}
`;

  // src/main.tsx
  var boot = async () => {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    document.title = "\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062F\u0648\u0627\u062C\u0646";
    document.body.style.margin = "0";
    const style = document.createElement("style");
    style.textContent = CSS + "\n#root{padding:0!important;margin:0!important;max-width:none!important;background:transparent!important;}";
    document.head.appendChild(style);
    const host = document.getElementById("root") ?? document.body;
    const root = document.createElement("app-root");
    host.appendChild(root);
    await Promise.resolve().then(() => __toESM(require_main()));
  };
  void boot();
})();
