(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const h of document.querySelectorAll('link[rel="modulepreload"]')) s(h);
  new MutationObserver((h) => {
    for (const d of h)
      if (d.type === "childList")
        for (const p of d.addedNodes)
          p.tagName === "LINK" && p.rel === "modulepreload" && s(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function g(h) {
    const d = {};
    return (
      h.integrity && (d.integrity = h.integrity),
      h.referrerPolicy && (d.referrerPolicy = h.referrerPolicy),
      h.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : h.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function s(h) {
    if (h.ep) return;
    h.ep = !0;
    const d = g(h);
    fetch(h.href, d);
  }
})();
function rv(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default")
    ? c.default
    : c;
}
var Zs = { exports: {} },
  pu = {};
var Cm;
function dv() {
  if (Cm) return pu;
  Cm = 1;
  var c = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function g(s, h, d) {
    var p = null;
    if (
      (d !== void 0 && (p = "" + d),
      h.key !== void 0 && (p = "" + h.key),
      "key" in h)
    ) {
      d = {};
      for (var b in h) b !== "key" && (d[b] = h[b]);
    } else d = h;
    return (
      (h = d.ref),
      { $$typeof: c, type: s, key: p, ref: h !== void 0 ? h : null, props: d }
    );
  }
  return ((pu.Fragment = i), (pu.jsx = g), (pu.jsxs = g), pu);
}
var Om;
function mv() {
  return (Om || ((Om = 1), (Zs.exports = dv())), Zs.exports);
}
var T = mv(),
  Ks = { exports: {} },
  bu = {},
  Js = { exports: {} },
  Fs = {};
var Dm;
function hv() {
  return (
    Dm ||
      ((Dm = 1),
      (function (c) {
        function i(w, W) {
          var et = w.length;
          w.push(W);
          t: for (; 0 < et;) {
            var dt = (et - 1) >>> 1,
              mt = w[dt];
            if (0 < h(mt, W)) ((w[dt] = W), (w[et] = mt), (et = dt));
            else break t;
          }
        }
        function g(w) {
          return w.length === 0 ? null : w[0];
        }
        function s(w) {
          if (w.length === 0) return null;
          var W = w[0],
            et = w.pop();
          if (et !== W) {
            w[0] = et;
            t: for (var dt = 0, mt = w.length, Et = mt >>> 1; dt < Et;) {
              var Rt = 2 * (dt + 1) - 1,
                Gt = w[Rt],
                x = Rt + 1,
                Z = w[x];
              if (0 > h(Gt, et))
                x < mt && 0 > h(Z, Gt)
                  ? ((w[dt] = Z), (w[x] = et), (dt = x))
                  : ((w[dt] = Gt), (w[Rt] = et), (dt = Rt));
              else if (x < mt && 0 > h(Z, et))
                ((w[dt] = Z), (w[x] = et), (dt = x));
              else break t;
            }
          }
          return W;
        }
        function h(w, W) {
          var et = w.sortIndex - W.sortIndex;
          return et !== 0 ? et : w.id - W.id;
        }
        if (
          ((c.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          c.unstable_now = function () {
            return d.now();
          };
        } else {
          var p = Date,
            b = p.now();
          c.unstable_now = function () {
            return p.now() - b;
          };
        }
        var y = [],
          v = [],
          m = 1,
          r = null,
          E = 3,
          C = !1,
          U = !1,
          L = !1,
          B = !1,
          H = typeof setTimeout == "function" ? setTimeout : null,
          F = typeof clearTimeout == "function" ? clearTimeout : null,
          G = typeof setImmediate < "u" ? setImmediate : null;
        function V(w) {
          for (var W = g(v); W !== null;) {
            if (W.callback === null) s(v);
            else if (W.startTime <= w)
              (s(v), (W.sortIndex = W.expirationTime), i(y, W));
            else break;
            W = g(v);
          }
        }
        function $(w) {
          if (((L = !1), V(w), !U))
            if (g(y) !== null) ((U = !0), k || ((k = !0), P()));
            else {
              var W = g(v);
              W !== null && D($, W.startTime - w);
            }
        }
        var k = !1,
          K = -1,
          R = 5,
          q = -1;
        function Y() {
          return B ? !0 : !(c.unstable_now() - q < R);
        }
        function I() {
          if (((B = !1), k)) {
            var w = c.unstable_now();
            q = w;
            var W = !0;
            try {
              t: {
                ((U = !1), L && ((L = !1), F(K), (K = -1)), (C = !0));
                var et = E;
                try {
                  e: {
                    for (
                      V(w), r = g(y);
                      r !== null && !(r.expirationTime > w && Y());
                    ) {
                      var dt = r.callback;
                      if (typeof dt == "function") {
                        ((r.callback = null), (E = r.priorityLevel));
                        var mt = dt(r.expirationTime <= w);
                        if (((w = c.unstable_now()), typeof mt == "function")) {
                          ((r.callback = mt), V(w), (W = !0));
                          break e;
                        }
                        (r === g(y) && s(y), V(w));
                      } else s(y);
                      r = g(y);
                    }
                    if (r !== null) W = !0;
                    else {
                      var Et = g(v);
                      (Et !== null && D($, Et.startTime - w), (W = !1));
                    }
                  }
                  break t;
                } finally {
                  ((r = null), (E = et), (C = !1));
                }
                W = void 0;
              }
            } finally {
              W ? P() : (k = !1);
            }
          }
        }
        var P;
        if (typeof G == "function")
          P = function () {
            G(I);
          };
        else if (typeof MessageChannel < "u") {
          var ut = new MessageChannel(),
            J = ut.port2;
          ((ut.port1.onmessage = I),
            (P = function () {
              J.postMessage(null);
            }));
        } else
          P = function () {
            H(I, 0);
          };
        function D(w, W) {
          K = H(function () {
            w(c.unstable_now());
          }, W);
        }
        ((c.unstable_IdlePriority = 5),
          (c.unstable_ImmediatePriority = 1),
          (c.unstable_LowPriority = 4),
          (c.unstable_NormalPriority = 3),
          (c.unstable_Profiling = null),
          (c.unstable_UserBlockingPriority = 2),
          (c.unstable_cancelCallback = function (w) {
            w.callback = null;
          }),
          (c.unstable_forceFrameRate = function (w) {
            0 > w || 125 < w
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (R = 0 < w ? Math.floor(1e3 / w) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return E;
          }),
          (c.unstable_next = function (w) {
            switch (E) {
              case 1:
              case 2:
              case 3:
                var W = 3;
                break;
              default:
                W = E;
            }
            var et = E;
            E = W;
            try {
              return w();
            } finally {
              E = et;
            }
          }),
          (c.unstable_requestPaint = function () {
            B = !0;
          }),
          (c.unstable_runWithPriority = function (w, W) {
            switch (w) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                w = 3;
            }
            var et = E;
            E = w;
            try {
              return W();
            } finally {
              E = et;
            }
          }),
          (c.unstable_scheduleCallback = function (w, W, et) {
            var dt = c.unstable_now();
            switch (
              (typeof et == "object" && et !== null
                ? ((et = et.delay),
                  (et = typeof et == "number" && 0 < et ? dt + et : dt))
                : (et = dt),
              w)
            ) {
              case 1:
                var mt = -1;
                break;
              case 2:
                mt = 250;
                break;
              case 5:
                mt = 1073741823;
                break;
              case 4:
                mt = 1e4;
                break;
              default:
                mt = 5e3;
            }
            return (
              (mt = et + mt),
              (w = {
                id: m++,
                callback: W,
                priorityLevel: w,
                startTime: et,
                expirationTime: mt,
                sortIndex: -1,
              }),
              et > dt
                ? ((w.sortIndex = et),
                  i(v, w),
                  g(y) === null &&
                    w === g(v) &&
                    (L ? (F(K), (K = -1)) : (L = !0), D($, et - dt)))
                : ((w.sortIndex = mt),
                  i(y, w),
                  U || C || ((U = !0), k || ((k = !0), P()))),
              w
            );
          }),
          (c.unstable_shouldYield = Y),
          (c.unstable_wrapCallback = function (w) {
            var W = E;
            return function () {
              var et = E;
              E = W;
              try {
                return w.apply(this, arguments);
              } finally {
                E = et;
              }
            };
          }));
      })(Fs)),
    Fs
  );
}
var Um;
function gv() {
  return (Um || ((Um = 1), (Js.exports = hv())), Js.exports);
}
var $s = { exports: {} },
  ht = {};
var jm;
function vv() {
  if (jm) return ht;
  jm = 1;
  var c = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    g = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    h = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    p = Symbol.for("react.context"),
    b = Symbol.for("react.forward_ref"),
    y = Symbol.for("react.suspense"),
    v = Symbol.for("react.memo"),
    m = Symbol.for("react.lazy"),
    r = Symbol.for("react.activity"),
    E = Symbol.for("react.view_transition"),
    C = Symbol.iterator;
  function U(x) {
    return x === null || typeof x != "object"
      ? null
      : ((x = (C && x[C]) || x["@@iterator"]),
        typeof x == "function" ? x : null);
  }
  var L = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    B = Object.assign,
    H = {};
  function F(x, Z, it) {
    ((this.props = x),
      (this.context = Z),
      (this.refs = H),
      (this.updater = it || L));
  }
  ((F.prototype.isReactComponent = {}),
    (F.prototype.setState = function (x, Z) {
      if (typeof x != "object" && typeof x != "function" && x != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, x, Z, "setState");
    }),
    (F.prototype.forceUpdate = function (x) {
      this.updater.enqueueForceUpdate(this, x, "forceUpdate");
    }));
  function G() {}
  G.prototype = F.prototype;
  function V(x, Z, it) {
    ((this.props = x),
      (this.context = Z),
      (this.refs = H),
      (this.updater = it || L));
  }
  var $ = (V.prototype = new G());
  (($.constructor = V), B($, F.prototype), ($.isPureReactComponent = !0));
  var k = Array.isArray;
  function K() {}
  var R = { H: null, A: null, T: null, S: null },
    q = Object.prototype.hasOwnProperty;
  function Y(x, Z, it) {
    var ct = it.ref;
    return {
      $$typeof: c,
      type: x,
      key: Z,
      ref: ct !== void 0 ? ct : null,
      props: it,
    };
  }
  function I(x, Z) {
    return Y(x.type, Z, x.props);
  }
  function P(x) {
    return typeof x == "object" && x !== null && x.$$typeof === c;
  }
  function ut(x) {
    var Z = { "=": "=0", ":": "=2" };
    return (
      "$" +
      x.replace(/[=:]/g, function (it) {
        return Z[it];
      })
    );
  }
  var J = /\/+/g;
  function D(x, Z) {
    return typeof x == "object" && x !== null && x.key != null
      ? ut("" + x.key)
      : Z.toString(36);
  }
  function w(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (
          (typeof x.status == "string"
            ? x.then(K, K)
            : ((x.status = "pending"),
              x.then(
                function (Z) {
                  x.status === "pending" &&
                    ((x.status = "fulfilled"), (x.value = Z));
                },
                function (Z) {
                  x.status === "pending" &&
                    ((x.status = "rejected"), (x.reason = Z));
                },
              )),
          x.status)
        ) {
          case "fulfilled":
            return x.value;
          case "rejected":
            throw x.reason;
        }
    }
    throw x;
  }
  function W(x, Z, it, ct, xt) {
    var Nt = typeof x;
    (Nt === "undefined" || Nt === "boolean") && (x = null);
    var ot = !1;
    if (x === null) ot = !0;
    else
      switch (Nt) {
        case "bigint":
        case "string":
        case "number":
          ot = !0;
          break;
        case "object":
          switch (x.$$typeof) {
            case c:
            case i:
              ot = !0;
              break;
            case m:
              return ((ot = x._init), W(ot(x._payload), Z, it, ct, xt));
          }
      }
    if (ot)
      return (
        (xt = xt(x)),
        (ot = ct === "" ? "." + D(x, 0) : ct),
        k(xt)
          ? ((it = ""),
            ot != null && (it = ot.replace(J, "$&/") + "/"),
            W(xt, Z, it, "", function (te) {
              return te;
            }))
          : xt != null &&
            (P(xt) &&
              (xt = I(
                xt,
                it +
                  (xt.key == null || (x && x.key === xt.key)
                    ? ""
                    : ("" + xt.key).replace(J, "$&/") + "/") +
                  ot,
              )),
            Z.push(xt)),
        1
      );
    ot = 0;
    var lt = ct === "" ? "." : ct + ":";
    if (k(x))
      for (var ft = 0; ft < x.length; ft++)
        ((ct = x[ft]), (Nt = lt + D(ct, ft)), (ot += W(ct, Z, it, Nt, xt)));
    else if (((ft = U(x)), typeof ft == "function"))
      for (x = ft.call(x), ft = 0; !(ct = x.next()).done;)
        ((ct = ct.value),
          (Nt = lt + D(ct, ft++)),
          (ot += W(ct, Z, it, Nt, xt)));
    else if (Nt === "object") {
      if (typeof x.then == "function") return W(w(x), Z, it, ct, xt);
      throw (
        (Z = String(x)),
        Error(
          "Objects are not valid as a React child (found: " +
            (Z === "[object Object]"
              ? "object with keys {" + Object.keys(x).join(", ") + "}"
              : Z) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return ot;
  }
  function et(x, Z, it) {
    if (x == null) return x;
    var ct = [],
      xt = 0;
    return (
      W(x, ct, "", "", function (Nt) {
        return Z.call(it, Nt, xt++);
      }),
      ct
    );
  }
  function dt(x) {
    if (x._status === -1) {
      var Z = x._result,
        it = Z();
      (it.then(
        function (ct) {
          (x._status === 0 || x._status === -1) &&
            ((x._status = 1),
            (x._result = ct),
            it.status === void 0 &&
              ((it.status = "fulfilled"), (it.value = ct)));
        },
        function (ct) {
          (x._status === 0 || x._status === -1) &&
            ((x._status = 2),
            (x._result = ct),
            it.status === void 0 &&
              ((it.status = "rejected"), (it.reason = ct)));
        },
      ),
        x._status === -1 && ((x._status = 0), (x._result = it)));
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var mt =
    typeof reportError == "function"
      ? reportError
      : function (x) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var Z = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof x == "object" &&
                x !== null &&
                typeof x.message == "string"
                  ? String(x.message)
                  : String(x),
              error: x,
            });
            if (!window.dispatchEvent(Z)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", x);
            return;
          }
          console.error(x);
        };
  function Et(x) {
    var Z = R.T,
      it = {};
    ((it.types = Z !== null ? Z.types : null), (R.T = it));
    try {
      var ct = x(),
        xt = R.S;
      (xt !== null && xt(it, ct),
        typeof ct == "object" &&
          ct !== null &&
          typeof ct.then == "function" &&
          ct.then(K, mt));
    } catch (Nt) {
      mt(Nt);
    } finally {
      (Z !== null && it.types !== null && (Z.types = it.types), (R.T = Z));
    }
  }
  function Rt(x) {
    var Z = R.T;
    if (Z !== null) {
      var it = Z.types;
      it === null ? (Z.types = [x]) : it.indexOf(x) === -1 && it.push(x);
    } else Et(Rt.bind(null, x));
  }
  var Gt = {
    map: et,
    forEach: function (x, Z, it) {
      et(
        x,
        function () {
          Z.apply(this, arguments);
        },
        it,
      );
    },
    count: function (x) {
      var Z = 0;
      return (
        et(x, function () {
          Z++;
        }),
        Z
      );
    },
    toArray: function (x) {
      return (
        et(x, function (Z) {
          return Z;
        }) || []
      );
    },
    only: function (x) {
      if (!P(x))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return x;
    },
  };
  return (
    (ht.Activity = r),
    (ht.Children = Gt),
    (ht.Component = F),
    (ht.Fragment = g),
    (ht.Profiler = h),
    (ht.PureComponent = V),
    (ht.StrictMode = s),
    (ht.Suspense = y),
    (ht.ViewTransition = E),
    (ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = R),
    (ht.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (x) {
        return R.H.useMemoCache(x);
      },
    }),
    (ht.addTransitionType = Rt),
    (ht.cache = function (x) {
      return function () {
        return x.apply(null, arguments);
      };
    }),
    (ht.cacheSignal = function () {
      return null;
    }),
    (ht.cloneElement = function (x, Z, it) {
      if (x == null)
        throw Error(
          "The argument must be a React element, but you passed " + x + ".",
        );
      var ct = B({}, x.props),
        xt = x.key;
      if (Z != null)
        for (Nt in (Z.key !== void 0 && (xt = "" + Z.key), Z))
          !q.call(Z, Nt) ||
            Nt === "key" ||
            Nt === "__self" ||
            Nt === "__source" ||
            (Nt === "ref" && Z.ref === void 0) ||
            (ct[Nt] = Z[Nt]);
      var Nt = arguments.length - 2;
      if (Nt === 1) ct.children = it;
      else if (1 < Nt) {
        for (var ot = Array(Nt), lt = 0; lt < Nt; lt++)
          ot[lt] = arguments[lt + 2];
        ct.children = ot;
      }
      return Y(x.type, xt, ct);
    }),
    (ht.createContext = function (x) {
      return (
        (x = {
          $$typeof: p,
          _currentValue: x,
          _currentValue2: x,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (x.Provider = x),
        (x.Consumer = { $$typeof: d, _context: x }),
        x
      );
    }),
    (ht.createElement = function (x, Z, it) {
      var ct,
        xt = {},
        Nt = null;
      if (Z != null)
        for (ct in (Z.key !== void 0 && (Nt = "" + Z.key), Z))
          q.call(Z, ct) &&
            ct !== "key" &&
            ct !== "__self" &&
            ct !== "__source" &&
            (xt[ct] = Z[ct]);
      var ot = arguments.length - 2;
      if (ot === 1) xt.children = it;
      else if (1 < ot) {
        for (var lt = Array(ot), ft = 0; ft < ot; ft++)
          lt[ft] = arguments[ft + 2];
        xt.children = lt;
      }
      if (x && x.defaultProps)
        for (ct in ((ot = x.defaultProps), ot))
          xt[ct] === void 0 && (xt[ct] = ot[ct]);
      return Y(x, Nt, xt);
    }),
    (ht.createRef = function () {
      return { current: null };
    }),
    (ht.forwardRef = function (x) {
      return { $$typeof: b, render: x };
    }),
    (ht.isValidElement = P),
    (ht.lazy = function (x) {
      return { $$typeof: m, _payload: { _status: -1, _result: x }, _init: dt };
    }),
    (ht.memo = function (x, Z) {
      return { $$typeof: v, type: x, compare: Z === void 0 ? null : Z };
    }),
    (ht.startTransition = Et),
    (ht.unstable_useCacheRefresh = function () {
      return R.H.useCacheRefresh();
    }),
    (ht.use = function (x) {
      return R.H.use(x);
    }),
    (ht.useActionState = function (x, Z, it) {
      return R.H.useActionState(x, Z, it);
    }),
    (ht.useCallback = function (x, Z) {
      return R.H.useCallback(x, Z);
    }),
    (ht.useContext = function (x) {
      return R.H.useContext(x);
    }),
    (ht.useDebugValue = function () {}),
    (ht.useDeferredValue = function (x, Z) {
      return R.H.useDeferredValue(x, Z);
    }),
    (ht.useEffect = function (x, Z) {
      return R.H.useEffect(x, Z);
    }),
    (ht.useEffectEvent = function (x) {
      return R.H.useEffectEvent(x);
    }),
    (ht.useId = function () {
      return R.H.useId();
    }),
    (ht.useImperativeHandle = function (x, Z, it) {
      return R.H.useImperativeHandle(x, Z, it);
    }),
    (ht.useInsertionEffect = function (x, Z) {
      return R.H.useInsertionEffect(x, Z);
    }),
    (ht.useLayoutEffect = function (x, Z) {
      return R.H.useLayoutEffect(x, Z);
    }),
    (ht.useMemo = function (x, Z) {
      return R.H.useMemo(x, Z);
    }),
    (ht.useOptimistic = function (x, Z) {
      return R.H.useOptimistic(x, Z);
    }),
    (ht.useReducer = function (x, Z, it) {
      return R.H.useReducer(x, Z, it);
    }),
    (ht.useRef = function (x) {
      return R.H.useRef(x);
    }),
    (ht.useState = function (x) {
      return R.H.useState(x);
    }),
    (ht.useSyncExternalStore = function (x, Z, it) {
      return R.H.useSyncExternalStore(x, Z, it);
    }),
    (ht.useTransition = function () {
      return R.H.useTransition();
    }),
    (ht.version = "19.3.1"),
    ht
  );
}
var Bm;
function af() {
  return (Bm || ((Bm = 1), ($s.exports = vv())), $s.exports);
}
var ks = { exports: {} },
  oe = {};
var Hm;
function yv() {
  if (Hm) return oe;
  Hm = 1;
  var c = af();
  function i(m) {
    var r = "https://react.dev/errors/" + m;
    if (1 < arguments.length) {
      r += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        r += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return (
      "Minified React error #" +
      m +
      "; visit " +
      r +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function g() {}
  var s = {
      d: {
        f: g,
        r: function () {
          throw Error(i(522));
        },
        D: g,
        C: g,
        L: g,
        m: g,
        X: g,
        S: g,
        M: g,
      },
      p: 0,
      findDOMNode: null,
    },
    h = Symbol.for("react.portal"),
    d = Symbol.for("react.recoverable"),
    p = Symbol.for("react.optimistic_key");
  function b(m, r, E) {
    var C =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: C == null ? null : C === p ? p : "" + C,
      children: m,
      containerInfo: r,
      implementation: E,
    };
  }
  var y = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(m, r) {
    if (m === "font") return "";
    if (typeof r == "string") return r === "use-credentials" ? r : "";
  }
  return (
    (oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s),
    (oe.browser = function (m) {
      return { $$typeof: d, _reason: m };
    }),
    (oe.createPortal = function (m, r) {
      var E =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!r || (r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11))
        throw Error(i(299));
      return b(m, r, null, E);
    }),
    (oe.flushSync = function (m) {
      var r = y.T,
        E = s.p;
      try {
        if (((y.T = null), (s.p = 2), m)) return m();
      } finally {
        ((y.T = r), (s.p = E), s.d.f());
      }
    }),
    (oe.preconnect = function (m, r) {
      typeof m == "string" &&
        (r
          ? ((r = r.crossOrigin),
            (r =
              typeof r == "string"
                ? r === "use-credentials"
                  ? r
                  : ""
                : void 0))
          : (r = null),
        s.d.C(m, r));
    }),
    (oe.prefetchDNS = function (m) {
      typeof m == "string" && s.d.D(m);
    }),
    (oe.preinit = function (m, r) {
      if (typeof m == "string" && r && typeof r.as == "string") {
        var E = r.as,
          C = v(E, r.crossOrigin),
          U = typeof r.integrity == "string" ? r.integrity : void 0,
          L = typeof r.fetchPriority == "string" ? r.fetchPriority : void 0;
        E === "style"
          ? s.d.S(m, typeof r.precedence == "string" ? r.precedence : void 0, {
              crossOrigin: C,
              integrity: U,
              fetchPriority: L,
            })
          : E === "script" &&
            s.d.X(m, {
              crossOrigin: C,
              integrity: U,
              fetchPriority: L,
              nonce: typeof r.nonce == "string" ? r.nonce : void 0,
            });
      }
    }),
    (oe.preinitModule = function (m, r) {
      if (typeof m == "string")
        if (typeof r == "object" && r !== null) {
          if (r.as == null || r.as === "script") {
            var E = v(r.as, r.crossOrigin);
            s.d.M(m, {
              crossOrigin: E,
              integrity: typeof r.integrity == "string" ? r.integrity : void 0,
              nonce: typeof r.nonce == "string" ? r.nonce : void 0,
              fetchPriority:
                typeof r.fetchPriority == "string" ? r.fetchPriority : void 0,
            });
          }
        } else r == null && s.d.M(m);
    }),
    (oe.preload = function (m, r) {
      if (
        typeof m == "string" &&
        typeof r == "object" &&
        r !== null &&
        typeof r.as == "string"
      ) {
        var E = r.as,
          C = v(E, r.crossOrigin);
        s.d.L(m, E, {
          crossOrigin: C,
          integrity: typeof r.integrity == "string" ? r.integrity : void 0,
          nonce: typeof r.nonce == "string" ? r.nonce : void 0,
          type: typeof r.type == "string" ? r.type : void 0,
          fetchPriority:
            typeof r.fetchPriority == "string" ? r.fetchPriority : void 0,
          referrerPolicy:
            typeof r.referrerPolicy == "string" ? r.referrerPolicy : void 0,
          imageSrcSet:
            typeof r.imageSrcSet == "string" ? r.imageSrcSet : void 0,
          imageSizes: typeof r.imageSizes == "string" ? r.imageSizes : void 0,
          media: typeof r.media == "string" ? r.media : void 0,
        });
      }
    }),
    (oe.preloadModule = function (m, r) {
      if (typeof m == "string")
        if (r) {
          var E = v(r.as, r.crossOrigin);
          s.d.m(m, {
            as: typeof r.as == "string" && r.as !== "script" ? r.as : void 0,
            crossOrigin: E,
            integrity: typeof r.integrity == "string" ? r.integrity : void 0,
            nonce: typeof r.nonce == "string" ? r.nonce : void 0,
            fetchPriority:
              typeof r.fetchPriority == "string" ? r.fetchPriority : void 0,
          });
        } else s.d.m(m);
    }),
    (oe.requestFormReset = function (m) {
      s.d.r(m);
    }),
    (oe.unstable_batchedUpdates = function (m, r) {
      return m(r);
    }),
    (oe.useFormState = function (m, r, E) {
      return y.H.useFormState(m, r, E);
    }),
    (oe.useFormStatus = function () {
      return y.H.useHostTransitionStatus();
    }),
    (oe.version = "19.3.1"),
    oe
  );
}
var wm;
function pv() {
  if (wm) return ks.exports;
  wm = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (i) {
        console.error(i);
      }
  }
  return (c(), (ks.exports = yv()), ks.exports);
}
var Ym;
function bv() {
  if (Ym) return bu;
  Ym = 1;
  var c = gv(),
    i = af(),
    g = pv();
  function s(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function h(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function d(t) {
    for (var e = t, l = e; l && !l.alternate;)
      ((e = l), (e.flags & 4098) !== 0 && (t = e.return), (l = e.return));
    for (; e.return;) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function p(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function b(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (d(t) !== t) throw Error(s(188));
  }
  function v(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = d(t)), e === null)) throw Error(s(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ;) {
      var a = l.return;
      if (a === null) break;
      var u = a.alternate;
      if (u === null) {
        if (((n = a.return), n !== null)) {
          l = n;
          continue;
        }
        break;
      }
      if (a.child === u.child) {
        for (u = a.child; u;) {
          if (u === l) return (y(a), t);
          if (u === n) return (y(a), e);
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (l.return !== n.return) ((l = a), (n = u));
      else {
        for (var o = !1, f = a.child; f;) {
          if (f === l) {
            ((o = !0), (l = a), (n = u));
            break;
          }
          if (f === n) {
            ((o = !0), (n = a), (l = u));
            break;
          }
          f = f.sibling;
        }
        if (!o) {
          for (f = u.child; f;) {
            if (f === l) {
              ((o = !0), (l = u), (n = a));
              break;
            }
            if (f === n) {
              ((o = !0), (n = u), (l = a));
              break;
            }
            f = f.sibling;
          }
          if (!o) throw Error(s(189));
        }
      }
      if (l.alternate !== n) throw Error(s(190));
    }
    if (l.tag !== 3) throw Error(s(188));
    return l.stateNode.current === l ? t : e;
  }
  function m(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = m(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  function r(t, e, l, n, a, u) {
    for (; t !== null;) {
      if (
        ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, a, u)) ||
        ((t.tag !== 22 || t.memoizedState === null) &&
          (e || (t.tag !== 5 && t.tag !== 27)) &&
          r(t.child, e, l, n, a, u))
      )
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function E(t) {
    for (t = t.return; t !== null;) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function C(t) {
    var e = !1;
    for (
      t = t.return;
      t !== null &&
      (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));
    )
      t = t.return;
    return e;
  }
  function U(t) {
    var e = [null, null],
      l = E(t);
    return (l === null || L(e, t, l.child, { foundSelf: !1 }), e);
  }
  function L(t, e, l, n) {
    for (; l !== null;) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return ((t[1] = l), !0);
        t[0] = l;
      } else if (
        (l.tag !== 22 || l.memoizedState === null) &&
        L(t, e, l.child, n)
      )
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function B(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var H = null,
    F = null;
  function G(t, e, l) {
    return t === l ? !0 : t === e ? ((H = t), !0) : !1;
  }
  function V(t, e, l) {
    return t === l ? ((F = t), !1) : t === e ? (F !== null && (H = t), !0) : !1;
  }
  function $(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function k(t, e, l) {
    for (var n = 0, a = t; a; a = l(a)) n++;
    a = 0;
    for (var u = e; u; u = l(u)) a++;
    for (; 0 < n - a;) ((t = l(t)), n--);
    for (; 0 < a - n;) ((e = l(e)), a--);
    for (; n--;) {
      if (t === e || (e !== null && t === e.alternate)) return t;
      ((t = l(t)), (e = l(e)));
    }
    return null;
  }
  var K = Object.assign,
    R = Symbol.for("react.element"),
    q = Symbol.for("react.transitional.element"),
    Y = Symbol.for("react.portal"),
    I = Symbol.for("react.fragment"),
    P = Symbol.for("react.strict_mode"),
    ut = Symbol.for("react.profiler"),
    J = Symbol.for("react.consumer"),
    D = Symbol.for("react.context"),
    w = Symbol.for("react.forward_ref"),
    W = Symbol.for("react.suspense"),
    et = Symbol.for("react.suspense_list"),
    dt = Symbol.for("react.memo"),
    mt = Symbol.for("react.lazy"),
    Et = Symbol.for("react.activity"),
    Rt = Symbol.for("react.legacy_hidden"),
    Gt = Symbol.for("react.memo_cache_sentinel"),
    x = Symbol.for("react.view_transition"),
    Z = Symbol.for("react.recoverable"),
    it = Symbol.iterator;
  function ct(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (it && t[it]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var xt = Symbol.for("react.client.reference");
  function Nt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === xt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case I:
        return "Fragment";
      case ut:
        return "Profiler";
      case P:
        return "StrictMode";
      case W:
        return "Suspense";
      case et:
        return "SuspenseList";
      case Et:
        return "Activity";
      case x:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Y:
          return "Portal";
        case D:
          return t.displayName || "Context";
        case J:
          return (t._context.displayName || "Context") + ".Consumer";
        case w:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case dt:
          return (
            (e = t.displayName || null),
            e !== null ? e : Nt(t.type) || "Memo"
          );
        case mt:
          ((e = t._payload), (t = t._init));
          try {
            return Nt(t(e));
          } catch {}
      }
    return null;
  }
  var ot = Array.isArray,
    lt = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ft = g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    te = { pending: !1, data: null, method: null, action: null },
    $e = [],
    Ve = -1;
  function re(t) {
    return { current: t };
  }
  function ee(t) {
    0 > Ve || ((t.current = $e[Ve]), ($e[Ve] = null), Ve--);
  }
  function Ht(t, e) {
    (Ve++, ($e[Ve] = t.current), (t.current = e));
  }
  var ke = re(null),
    xa = re(null),
    Al = re(null),
    xu = re(null);
  function Nu(t, e) {
    switch ((Ht(Al, e), Ht(xa, t), Ht(ke, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? qd(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = qd(e)), (t = Ld(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (ee(ke), Ht(ke, t));
  }
  function Rn() {
    (ee(ke), ee(xa), ee(Al));
  }
  function fc(t) {
    var e = t.memoizedState;
    (e !== null && ((va._currentValue = e.memoizedState), Ht(xu, t)),
      (e = ke.current));
    var l = Ld(e, t.type);
    e !== l && (Ht(xa, t), Ht(ke, l));
  }
  function Mu(t) {
    (xa.current === t && (ee(ke), ee(xa)),
      xu.current === t && (ee(xu), (va._currentValue = te)));
  }
  var rc, uf;
  function xl(t) {
    if (rc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((rc = (e && e[1]) || ""),
          (uf =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      rc +
      t +
      uf
    );
  }
  var dc = !1;
  function mc(t, e) {
    if (!t || dc) return "";
    dc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var Q = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(Q.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(Q, []);
                } catch (tt) {
                  var N = tt;
                }
                Reflect.construct(t, [], Q);
              } else {
                try {
                  Q.call();
                } catch (tt) {
                  N = tt;
                }
                Q = !1;
                try {
                  var O = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  (Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (Q = !0),
                    new t());
                } finally {
                  Q &&
                    (O !== void 0
                      ? Object.defineProperty(t.prototype, "props", O)
                      : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (tt) {
                N = tt;
              }
              (Q = t()) &&
                typeof Q.catch == "function" &&
                Q.catch(function () {});
            }
          } catch (tt) {
            if (tt && N && typeof tt.stack == "string")
              return [tt.stack, N.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      a &&
        a.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = n.DetermineComponentFrameRoot(),
        o = u[0],
        f = u[1];
      if (o && f) {
        var S = o.split(`
`),
          _ = f.split(`
`);
        for (
          a = n = 0;
          n < S.length && !S[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; a < _.length && !_[a].includes("DetermineComponentFrameRoot");)
          a++;
        if (n === S.length || a === _.length)
          for (
            n = S.length - 1, a = _.length - 1;
            1 <= n && 0 <= a && S[n] !== _[a];
          )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (S[n] !== _[a]) {
            if (n !== 1 || a !== 1)
              do
                if ((n--, a--, 0 > a || S[n] !== _[a])) {
                  var j =
                    `
` + S[n].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      j.includes("<anonymous>") &&
                      (j = j.replace("<anonymous>", t.displayName)),
                    j
                  );
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      ((dc = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? xl(l) : "";
  }
  function gh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return xl(t.type);
      case 16:
        return xl("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? xl("Suspense Fallback")
          : xl("Suspense");
      case 19:
        return xl("SuspenseList");
      case 0:
      case 15:
        return mc(t.type, !1);
      case 11:
        return mc(t.type.render, !1);
      case 1:
        return mc(t.type, !0);
      case 31:
        return xl("Activity");
      case 30:
        return xl("ViewTransition");
      default:
        return "";
    }
  }
  function cf(t) {
    try {
      var e = "",
        l = null;
      do ((e += gh(t, l)), (l = t), (t = t.return));
      while (t);
      return e;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  var hc = Object.prototype.hasOwnProperty,
    gc = c.unstable_scheduleCallback,
    vc = c.unstable_cancelCallback,
    vh = c.unstable_shouldYield,
    yh = c.unstable_requestPaint,
    Te = c.unstable_now,
    ph = c.unstable_getCurrentPriorityLevel,
    of = c.unstable_ImmediatePriority,
    sf = c.unstable_UserBlockingPriority,
    _u = c.unstable_NormalPriority,
    bh = c.unstable_LowPriority,
    ff = c.unstable_IdlePriority,
    Sh = c.log,
    Eh = c.unstable_setDisableYieldValue,
    Na = null,
    Ae = null;
  function Nl(t) {
    if (
      (typeof Sh == "function" && Eh(t),
      Ae && typeof Ae.setStrictMode == "function")
    )
      try {
        Ae.setStrictMode(Na, t);
      } catch {}
  }
  var xe = Math.clz32 ? Math.clz32 : xh,
    Th = Math.log,
    Ah = Math.LN2;
  function xh(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Th(t) / Ah) | 0)) | 0);
  }
  var zu = 256,
    Ru = 262144,
    Cu = 4194304;
  function ln(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Ou(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0,
      u = t.suspendedLanes,
      o = t.pingedLanes;
    t = t.warmLanes;
    var f = n & 134217727;
    return (
      f !== 0
        ? ((n = f & ~u),
          n !== 0
            ? (a = ln(n))
            : ((o &= f),
              o !== 0
                ? (a = ln(o))
                : l || ((l = f & ~t), l !== 0 && (a = ln(l)))))
        : ((f = n & ~u),
          f !== 0
            ? (a = ln(f))
            : o !== 0
              ? (a = ln(o))
              : l || ((l = n & ~t), l !== 0 && (a = ln(l)))),
      a === 0
        ? 0
        : e !== 0 &&
            e !== a &&
            (e & u) === 0 &&
            ((u = a & -a),
            (l = e & -e),
            u >= l || (u === 32 && (l & 4194048) !== 0))
          ? e
          : a
    );
  }
  function Ma(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function rf(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l;) {
        var n = 31 - xe(l),
          a = 1 << n;
        ((e |= t[n]), (l &= ~a));
      }
    return e;
  }
  function Nh(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function df() {
    var t = Cu;
    return ((Cu <<= 1), (Cu & 62914560) === 0 && (Cu = 4194304), t);
  }
  function yc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function _a(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function Mh(t, e, l, n, a, u) {
    var o = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var f = t.entanglements,
      S = t.expirationTimes,
      _ = t.hiddenUpdates;
    for (l = o & ~l; 0 < l;) {
      var j = 31 - xe(l),
        Q = 1 << j;
      ((f[j] = 0), (S[j] = -1));
      var N = _[j];
      if (N !== null)
        for (_[j] = null, j = 0; j < N.length; j++) {
          var O = N[j];
          O !== null && (O.lane &= -536870913);
        }
      l &= ~Q;
    }
    (n !== 0 && mf(t, n, 0),
      u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(o & ~e)));
  }
  function mf(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var n = 31 - xe(e);
    ((t.entangledLanes |= e),
      (t.entanglements[n] = t.entanglements[n] | 1073741824 | (l & 261930)));
  }
  function hf(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var n = 31 - xe(l),
        a = 1 << n;
      ((a & e) | (t[n] & e) && (t[n] |= e), (l &= ~a));
    }
  }
  function gf(t, e) {
    var l = e & -e;
    return (
      (l = (l & 42) !== 0 ? 1 : pc(l)),
      (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    );
  }
  function pc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function bc(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function vf() {
    var t = ft.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Am(t.type));
  }
  function yf(t, e) {
    var l = ft.p;
    try {
      return ((ft.p = t), e());
    } finally {
      ft.p = l;
    }
  }
  var ol = Math.random().toString(36).slice(2),
    le = "__reactFiber$" + ol,
    ve = "__reactProps$" + ol,
    Cn = "__reactContainer$" + ol,
    pf = "__reactEvents$" + ol,
    _h = "__reactListeners$" + ol,
    zh = "__reactHandles$" + ol,
    bf = "__reactResources$" + ol,
    za = "__reactMarker$" + ol,
    Du = "__reactLoad$" + ol;
  function Uu(t) {
    (delete t[le], delete t[ve], delete t[_h], delete t[zh]);
  }
  function nn(t) {
    var e;
    if ((e = t[le])) return e;
    for (var l = t.parentNode; l;) {
      if ((e = l[Cn] || l[le])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = nm(t); t !== null;) {
            if ((l = t[le])) return l;
            t = nm(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function On(t) {
    if ((t = t[le] || t[Cn])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function Ra(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(s(33));
  }
  function Dn(t) {
    var e = t[bf];
    return (
      e ||
        (e = t[bf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function kt(t) {
    t[za] = !0;
  }
  function Sf(t) {
    t[Du] = void 0;
  }
  var Ef = new Set(),
    Tf = {};
  function an(t, e) {
    (Un(t, e), Un(t + "Capture", e));
  }
  function Un(t, e) {
    for (Tf[t] = e, t = 0; t < e.length; t++) Ef.add(e[t]);
  }
  var Rh = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Af = {},
    xf = {};
  function Ch(t) {
    return hc.call(xf, t)
      ? !0
      : hc.call(Af, t)
        ? !1
        : Rh.test(t)
          ? (xf[t] = !0)
          : ((Af[t] = !0), !1);
  }
  var _t = !1;
  function Nf() {
    var t = _t;
    return ((_t = !1), t);
  }
  function ju(t, e, l) {
    if (Ch(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Bu(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function sl(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, n);
    }
  }
  function Ne(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Mf(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Oh(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var a = n.get,
        u = n.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return a.call(this);
          },
          set: function (o) {
            ((l = "" + o), u.call(this, o));
          },
        }),
        Object.defineProperty(t, e, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (o) {
            l = "" + o;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function Sc(t) {
    if (!t._valueTracker) {
      var e = Mf(t) ? "checked" : "value";
      t._valueTracker = Oh(t, e, "" + t[e]);
    }
  }
  function _f(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      n = "";
    return (
      t && (n = Mf(t) ? (t.checked ? "true" : "false") : t.value),
      (t = n),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  var Dh = /[\n"\\]/g;
  function Ue(t) {
    return t.replace(Dh, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Ec(t, e, l, n, a, u, o, f) {
    ((t.name = ""),
      o != null &&
      typeof o != "function" &&
      typeof o != "symbol" &&
      typeof o != "boolean"
        ? (t.type = o)
        : t.removeAttribute("type"),
      e != null
        ? o === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Ne(e))
          : t.value !== "" + Ne(e) && (t.value = "" + Ne(e))
        : (o !== "submit" && o !== "reset") || t.removeAttribute("value"),
      e != null
        ? o === "number" && t.value == e
          ? Tc(t, Ne(t.value))
          : Tc(t, Ne(e))
        : l != null
          ? Tc(t, Ne(l))
          : n != null && t.removeAttribute("value"),
      a == null && u != null && (t.defaultChecked = !!u),
      a != null &&
        (t.checked = a && typeof a != "function" && typeof a != "symbol"),
      f != null &&
      typeof f != "function" &&
      typeof f != "symbol" &&
      typeof f != "boolean"
        ? (t.name = "" + Ne(f))
        : t.removeAttribute("name"));
  }
  function zf(t, e, l, n, a, u, o, f) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) {
        Sc(t);
        return;
      }
      ((l = l != null ? "" + Ne(l) : ""),
        (e = e != null ? "" + Ne(e) : l),
        f || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((n = n ?? a),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (t.checked = f ? t.checked : !!n),
      (t.defaultChecked = !!n),
      o != null &&
        typeof o != "function" &&
        typeof o != "symbol" &&
        typeof o != "boolean" &&
        (t.name = o),
      Sc(t));
  }
  function Tc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function jn(t, e, l, n) {
    if (((t = t.options), e)) {
      e = {};
      for (var a = 0; a < l.length; a++) e["$" + l[a]] = !0;
      for (l = 0; l < t.length; l++)
        ((a = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== a && (t[l].selected = a),
          a && n && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + Ne(l), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === l) {
          ((t[a].selected = !0), n && (t[a].defaultSelected = !0));
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Rf(t, e, l) {
    if (
      e != null &&
      ((e = "" + Ne(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ne(l) : "";
  }
  function Cf(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(s(92));
        if (ot(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        l = n;
      }
      (l == null && (l = ""), (e = l));
    }
    ((l = Ne(e)),
      (t.defaultValue = l),
      (n = t.textContent),
      n === l && n !== "" && n !== null && (t.value = n),
      Sc(t));
  }
  function Bn(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Uh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Of(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? n
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : n
        ? t.setProperty(e, l)
        : typeof l != "number" || l === 0 || Uh.has(e)
          ? e === "float"
            ? (t.cssFloat = l)
            : (t[e] = ("" + l).trim())
          : (t[e] = l + "px");
  }
  function Df(t, e, l) {
    if (e != null && typeof e != "object") throw Error(s(62));
    if (((t = t.style), l != null)) {
      for (var n in l)
        !l.hasOwnProperty(n) ||
          (e != null && e.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? t.setProperty(n, "")
            : n === "float"
              ? (t.cssFloat = "")
              : (t[n] = ""),
          (_t = !0));
      for (var a in e)
        ((n = e[a]),
          e.hasOwnProperty(a) && l[a] !== n && (Of(t, a, n), (_t = !0)));
    } else for (var u in e) e.hasOwnProperty(u) && Of(t, u, e[u]);
  }
  function Ac(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var jh = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["maskType", "mask-type"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Bh =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Hu(t) {
    return Bh.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function Ie() {}
  var xc = null;
  function Nc(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Hn = null,
    wn = null;
  function Uf(t) {
    var e = On(t);
    if (e && (t = e.stateNode)) {
      var l = t[ve] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Ec(
              t,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (e = l.name),
            l.type === "radio" && e != null)
          ) {
            for (l = t; l.parentNode;) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + Ue("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var a = n[ve] || null;
                if (!a) throw Error(s(90));
                Ec(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name,
                );
              }
            }
            for (e = 0; e < l.length; e++)
              ((n = l[e]), n.form === t.form && _f(n));
          }
          break t;
        case "textarea":
          Rf(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && jn(t, !!l.multiple, e, !1));
      }
    }
  }
  var Mc = !1;
  function jf(t, e, l) {
    if (Mc) return t(e, l);
    Mc = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (
        ((Mc = !1),
        (Hn !== null || wn !== null) &&
          (Hi(), Hn && ((e = Hn), (t = wn), (wn = Hn = null), Uf(e), t)))
      )
        for (e = 0; e < t.length; e++) Uf(t[e]);
    }
  }
  function Ca(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[ve] || null;
    if (n === null) return null;
    l = n[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((n = !n.disabled) ||
          ((t = t.type),
          (n = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !n));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(s(231, e, typeof l));
    return l;
  }
  var fl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    _c = !1;
  if (fl)
    try {
      var Oa = {};
      (Object.defineProperty(Oa, "passive", {
        get: function () {
          _c = !0;
        },
      }),
        window.addEventListener("test", Oa, Oa),
        window.removeEventListener("test", Oa, Oa));
    } catch {
      _c = !1;
    }
  var Ml = null,
    zc = null,
    wu = null;
  function Bf() {
    if (wu) return wu;
    var t,
      e = zc,
      l = e.length,
      n,
      a = "value" in Ml ? Ml.value : Ml.textContent,
      u = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++);
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === a[u - n]; n++);
    return (wu = a.slice(t, 1 < n ? 1 - n : void 0));
  }
  function Yu(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function qu() {
    return !0;
  }
  function Hf() {
    return !1;
  }
  function de(t) {
    function e(l, n, a, u, o) {
      ((this._reactName = l),
        (this._targetInst = a),
        (this.type = n),
        (this.nativeEvent = u),
        (this.target = o),
        (this.currentTarget = null));
      for (var f in t)
        t.hasOwnProperty(f) && ((l = t[f]), (this[f] = l ? l(u) : u[f]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? qu
          : Hf),
        (this.isPropagationStopped = Hf),
        this
      );
    }
    return (
      K(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = qu));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = qu));
        },
        persist: function () {},
        isPersistent: qu,
      }),
      e
    );
  }
  var _l = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Lu = de(_l),
    Da = K({}, _l, { view: 0, detail: 0 }),
    Hh = de(Da),
    Rc,
    Cc,
    Ua,
    Gu = K({}, Da, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Dc,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Ua &&
              (Ua && t.type === "mousemove"
                ? ((Rc = t.screenX - Ua.screenX), (Cc = t.screenY - Ua.screenY))
                : (Cc = Rc = 0),
              (Ua = t)),
            Rc);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Cc;
      },
    }),
    wf = de(Gu),
    wh = K({}, Gu, { dataTransfer: 0 }),
    Yh = de(wh),
    qh = K({}, Da, { relatedTarget: 0 }),
    Oc = de(qh),
    Lh = K({}, _l, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Gh = de(Lh),
    Vh = K({}, _l, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Xh = de(Vh),
    Qh = K({}, _l, { data: 0 }),
    Yf = de(Qh),
    Zh = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    Kh = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Jh = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Fh(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = Jh[t])
        ? !!e[t]
        : !1;
  }
  function Dc() {
    return Fh;
  }
  var $h = K({}, Da, {
      key: function (t) {
        if (t.key) {
          var e = Zh[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Yu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? Kh[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Dc,
      charCode: function (t) {
        return t.type === "keypress" ? Yu(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Yu(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    kh = de($h),
    Ih = K({}, Gu, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    qf = de(Ih),
    Wh = K({}, _l, { submitter: 0 }),
    Ph = de(Wh),
    t1 = K({}, Da, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Dc,
    }),
    e1 = de(t1),
    l1 = K({}, _l, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    n1 = de(l1),
    a1 = K({}, Gu, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    u1 = de(a1),
    i1 = K({}, _l, { newState: 0, oldState: 0, source: 0 }),
    c1 = de(i1),
    o1 = [9, 13, 27, 32],
    Uc = fl && "CompositionEvent" in window,
    ja = null;
  fl && "documentMode" in document && (ja = document.documentMode);
  var s1 = fl && "TextEvent" in window && !ja,
    Lf = fl && (!Uc || (ja && 8 < ja && 11 >= ja)),
    Gf = " ",
    Vf = !1;
  function Xf(t, e) {
    switch (t) {
      case "keyup":
        return o1.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Qf(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var Yn = !1;
  function f1(t, e) {
    switch (t) {
      case "compositionend":
        return Qf(e);
      case "keypress":
        return e.which !== 32 ? null : ((Vf = !0), Gf);
      case "textInput":
        return ((t = e.data), t === Gf && Vf ? null : t);
      default:
        return null;
    }
  }
  function r1(t, e) {
    if (Yn)
      return t === "compositionend" || (!Uc && Xf(t, e))
        ? ((t = Bf()), (wu = zc = Ml = null), (Yn = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Lf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var d1 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Zf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!d1[t.type] : e === "textarea";
  }
  function Kf(t, e, l, n) {
    (Hn ? (wn ? wn.push(n) : (wn = [n])) : (Hn = n),
      (e = Vi(e, "onChange")),
      0 < e.length &&
        ((l = new Lu("onChange", "change", null, l, n)),
        t.push({ event: l, listeners: e })));
  }
  var Ba = null,
    Ha = null;
  function m1(t) {
    Ud(t, 0);
  }
  function Vu(t) {
    var e = Ra(t);
    if (_f(e)) return t;
  }
  function Jf(t, e) {
    if (t === "change") return e;
  }
  var Ff = !1;
  if (fl) {
    var jc;
    if (fl) {
      var Bc = "oninput" in document;
      if (!Bc) {
        var $f = document.createElement("div");
        ($f.setAttribute("oninput", "return;"),
          (Bc = typeof $f.oninput == "function"));
      }
      jc = Bc;
    } else jc = !1;
    Ff = jc && (!document.documentMode || 9 < document.documentMode);
  }
  function kf() {
    Ba && (Ba.detachEvent("onpropertychange", If), (Ha = Ba = null));
  }
  function If(t) {
    if (t.propertyName === "value" && Vu(Ha)) {
      var e = [];
      (Kf(e, Ha, t, Nc(t)), jf(m1, e));
    }
  }
  function h1(t, e, l) {
    t === "focusin"
      ? (kf(), (Ba = e), (Ha = l), Ba.attachEvent("onpropertychange", If))
      : t === "focusout" && kf();
  }
  function g1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Vu(Ha);
  }
  function v1(t, e) {
    if (t === "click") return Vu(e);
  }
  function y1(t, e) {
    if (t === "input" || t === "change") return Vu(e);
  }
  function p1(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Me = typeof Object.is == "function" ? Object.is : p1;
  function wa(t, e) {
    if (Me(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var l = Object.keys(t),
      n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!hc.call(e, a) || !Me(t[a], e[a])) return !1;
    }
    return !0;
  }
  function Hc(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Wf(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function Pf(t, e) {
    var l = Wf(t);
    t = 0;
    for (var n; l;) {
      if (l.nodeType === 3) {
        if (((n = t + l.textContent.length), t <= e && n >= e))
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Wf(l);
    }
  }
  function tr(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? tr(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function er(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Hc(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Hc(t.document);
    }
    return e;
  }
  function wc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var b1 = fl && "documentMode" in document && 11 >= document.documentMode,
    qn = null,
    Yc = null,
    Ya = null,
    qc = !1;
  function lr(t, e, l) {
    var n =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    qc ||
      qn == null ||
      qn !== Hc(n) ||
      ((n = qn),
      "selectionStart" in n && wc(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (Ya && wa(Ya, n)) ||
        ((Ya = n),
        (n = Vi(Yc, "onSelect")),
        0 < n.length &&
          ((e = new Lu("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: n }),
          (e.target = qn))));
  }
  function un(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var Ln = {
      animationend: un("Animation", "AnimationEnd"),
      animationiteration: un("Animation", "AnimationIteration"),
      animationstart: un("Animation", "AnimationStart"),
      transitionrun: un("Transition", "TransitionRun"),
      transitionstart: un("Transition", "TransitionStart"),
      transitioncancel: un("Transition", "TransitionCancel"),
      transitionend: un("Transition", "TransitionEnd"),
    },
    Lc = {},
    nr = {};
  fl &&
    ((nr = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Ln.animationend.animation,
      delete Ln.animationiteration.animation,
      delete Ln.animationstart.animation),
    "TransitionEvent" in window || delete Ln.transitionend.transition);
  function cn(t) {
    if (Lc[t]) return Lc[t];
    if (!Ln[t]) return t;
    var e = Ln[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in nr) return (Lc[t] = e[l]);
    return t;
  }
  var ar = cn("animationend"),
    ur = cn("animationiteration"),
    ir = cn("animationstart"),
    S1 = cn("transitionrun"),
    E1 = cn("transitionstart"),
    T1 = cn("transitioncancel"),
    cr = cn("transitionend"),
    or = new Map(),
    Gc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Gc.push("scrollEnd");
  function Xe(t, e) {
    (or.set(t, e), an(e, [t]));
  }
  var A1 = 0;
  function rl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Je.identifierPrefix;
    var l = A1++;
    return ((t = "_" + t + "t_" + l.toString(32) + "_"), (e.autoName = t));
  }
  function sr(t) {
    if (t == null || typeof t == "string") return t;
    var e = null,
      l = ia;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = t[l[n]];
        if (a != null) {
          if (a === "none") return "none";
          e = e == null ? a : e + (" " + a);
        }
      }
    return e ?? t.default;
  }
  function dl(t, e) {
    return (
      (t = sr(t)),
      (e = sr(e)),
      e == null ? (t === "auto" ? null : t) : e === "auto" ? null : e
    );
  }
  var Xu =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    je = [],
    Gn = 0,
    Vc = 0;
  function Qu() {
    for (var t = Gn, e = (Vc = Gn = 0); e < t;) {
      var l = je[e];
      je[e++] = null;
      var n = je[e];
      je[e++] = null;
      var a = je[e];
      je[e++] = null;
      var u = je[e];
      if (((je[e++] = null), n !== null && a !== null)) {
        var o = n.pending;
        (o === null ? (a.next = a) : ((a.next = o.next), (o.next = a)),
          (n.pending = a));
      }
      u !== 0 && fr(l, a, u);
    }
  }
  function Zu(t, e, l, n) {
    ((je[Gn++] = t),
      (je[Gn++] = e),
      (je[Gn++] = l),
      (je[Gn++] = n),
      (Vc |= n),
      (t.lanes |= n),
      (t = t.alternate),
      t !== null && (t.lanes |= n));
  }
  function Xc(t, e, l, n) {
    return (Zu(t, e, l, n), Ku(t));
  }
  function on(t, e) {
    return (Zu(t, null, null, e), Ku(t));
  }
  function fr(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var a = !1, u = t.return; u !== null;)
      ((u.childLanes |= l),
        (n = u.alternate),
        n !== null && (n.childLanes |= l),
        u.tag === 22 &&
          ((t = u.stateNode), t === null || t._visibility & 1 || (a = !0)),
        (t = u),
        (u = u.return));
    return t.tag === 3
      ? ((u = t.stateNode),
        a &&
          e !== null &&
          ((a = 31 - xe(l)),
          (t = u.hiddenUpdates),
          (n = t[a]),
          n === null ? (t[a] = [e]) : n.push(e),
          (e.lane = l | 536870912)),
        u)
      : null;
  }
  function Ku(t) {
    if (50 < iu) throw ((iu = 0), (Bi = null), Error(s(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var Vn = {};
  function x1(t, e, l, n) {
    ((this.tag = t),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ye(t, e, l, n) {
    return new x1(t, e, l, n);
  }
  function Qc(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function ml(t, e) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = ye(t.tag, e, t.key, t.mode)),
          (l.elementType = t.elementType),
          (l.type = t.type),
          (l.stateNode = t.stateNode),
          (l.alternate = t),
          (t.alternate = l))
        : ((l.pendingProps = e),
          (l.type = t.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = t.flags & 1206910976),
      (l.childLanes = t.childLanes),
      (l.lanes = t.lanes),
      (l.child = t.child),
      (l.memoizedProps = t.memoizedProps),
      (l.memoizedState = t.memoizedState),
      (l.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (l.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (l.sibling = t.sibling),
      (l.index = t.index),
      (l.ref = t.ref),
      (l.refCleanup = t.refCleanup),
      l
    );
  }
  function rr(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return (
      l === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = l.childLanes),
          (t.lanes = l.lanes),
          (t.child = l.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = l.memoizedProps),
          (t.memoizedState = l.memoizedState),
          (t.updateQueue = l.updateQueue),
          (t.type = l.type),
          (e = l.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function Ju(t, e, l, n, a, u) {
    var o = 0;
    if (((n = t), typeof n == "function")) Qc(n) && (o = 1);
    else if (typeof n == "string")
      o = Wg(t, l, ke.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (n) {
        case Et:
          return (
            (t = ye(31, l, e, a)),
            (t.elementType = Et),
            (t.lanes = u),
            t
          );
        case I:
          return sn(l.children, a, u, e);
        case P:
          ((o = 8), (a |= 24));
          break;
        case ut:
          return (
            (t = ye(12, l, e, a | 2)),
            (t.elementType = ut),
            (t.lanes = u),
            t
          );
        case W:
          return ((t = ye(13, l, e, a)), (t.elementType = W), (t.lanes = u), t);
        case et:
          return (
            (t = ye(19, l, e, a)),
            (t.elementType = et),
            (t.lanes = u),
            t
          );
        case Rt:
        case x:
          return (
            (t = a | 32),
            (t = ye(30, l, e, t)),
            (t.elementType = x),
            (t.lanes = u),
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
            t
          );
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case D:
                o = 10;
                break t;
              case J:
                o = 9;
                break t;
              case w:
                o = 11;
                break t;
              case dt:
                o = 14;
                break t;
              case mt:
                ((o = 16), (n = null));
                break t;
            }
          ((o = 29),
            (l = Error(s(130, t === null ? "null" : typeof t, ""))),
            (n = null));
      }
    return (
      (e = ye(o, l, e, a)),
      (e.elementType = t),
      (e.type = n),
      (e.lanes = u),
      e
    );
  }
  function sn(t, e, l, n) {
    return ((t = ye(7, t, n, e)), (t.lanes = l), t);
  }
  function Zc(t, e, l) {
    return ((t = ye(6, t, null, e)), (t.lanes = l), t);
  }
  function dr(t) {
    var e = ye(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function Kc(t, e, l) {
    return (
      (e = ye(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = l),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var mr = new WeakMap();
  function Be(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = mr.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: cf(e) }), mr.set(t, e), e);
    }
    return { value: t, source: e, stack: cf(e) };
  }
  var Xn = [],
    Qn = 0,
    Fu = null,
    qa = 0,
    He = [],
    we = 0,
    zl = null,
    We = 1,
    Pe = "";
  function hl(t, e) {
    ((Xn[Qn++] = qa), (Xn[Qn++] = Fu), (Fu = t), (qa = e));
  }
  function hr(t, e, l) {
    ((He[we++] = We), (He[we++] = Pe), (He[we++] = zl), (zl = t));
    var n = We;
    t = Pe;
    var a = 32 - xe(n) - 1;
    ((n &= ~(1 << a)), (l += 1));
    var u = 32 - xe(e) + a;
    if (30 < u) {
      var o = a - (a % 5);
      ((u = (n & ((1 << o) - 1)).toString(32)),
        (n >>= o),
        (a -= o),
        (We = (1 << (32 - xe(e) + a)) | (l << a) | n),
        (Pe = u + t));
    } else ((We = (1 << u) | (l << a) | n), (Pe = t));
  }
  function $u(t) {
    t.return !== null && (hl(t, 1), hr(t, 1, 0));
  }
  function Jc(t) {
    for (; t === Fu;)
      ((Fu = Xn[--Qn]), (Xn[Qn] = null), (qa = Xn[--Qn]), (Xn[Qn] = null));
    for (; t === zl;)
      ((zl = He[--we]),
        (He[we] = null),
        (Pe = He[--we]),
        (He[we] = null),
        (We = He[--we]),
        (He[we] = null));
  }
  function gr(t, e) {
    ((He[we++] = We),
      (He[we++] = Pe),
      (He[we++] = zl),
      (We = e.id),
      (Pe = e.overflow),
      (zl = t));
  }
  var It = null,
    wt = null,
    pt = !1,
    Rl = null,
    Ye = !1,
    Fc = Error(s(519));
  function Cl(t) {
    var e = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (La(Be(e, t)), Fc);
  }
  function vr(t) {
    var e = t.stateNode,
      l = t.type,
      n = t.memoizedProps;
    switch (((e[le] = t), (e[ve] = n), l)) {
      case "dialog":
        (St("cancel", e), St("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        St("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ou.length; l++) St(ou[l], e);
        break;
      case "source":
        St("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (St("error", e), St("load", e));
        break;
      case "details":
        St("toggle", e);
        break;
      case "input":
        (St("invalid", e),
          zf(
            e,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0,
          ));
        break;
      case "select":
        St("invalid", e);
        break;
      case "textarea":
        (St("invalid", e), Cf(e, n.value, n.defaultValue, n.children));
    }
    ((l = n.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      n.suppressHydrationWarning === !0 ||
      wd(e.textContent, l)
        ? (n.popover != null && (St("beforetoggle", e), St("toggle", e)),
          n.onScroll != null && St("scroll", e),
          n.onScrollEnd != null && St("scrollend", e),
          n.onClick != null && (e.onclick = Ie),
          (e = !0))
        : (e = !1),
      e || Cl(t, !0));
  }
  function ku(t) {
    for (It = t.return; It;)
      switch (It.tag) {
        case 5:
        case 31:
        case 13:
          Ye = !1;
          return;
        case 27:
        case 3:
          Ye = !0;
          return;
        default:
          It = It.return;
      }
  }
  function Zn(t) {
    if (t !== It) return !1;
    if (!pt) return (ku(t), (pt = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || Ns(t.type, t.memoizedProps))),
        (l = !l)),
      l && wt && Cl(t),
      ku(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(s(317));
      wt = lm(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(s(317));
      wt = lm(t);
    } else
      e === 27
        ? ((e = wt), Kl(t.type) ? ((t = js), (js = null), (wt = t)) : (wt = e))
        : (wt = It ? Le(t.stateNode.nextSibling) : null);
    return !0;
  }
  function fn() {
    ((wt = It = null), (pt = !1));
  }
  function $c() {
    var t = Rl;
    return (
      t !== null &&
        (Se === null ? (Se = t) : Se.push.apply(Se, t), (Rl = null)),
      t
    );
  }
  function La(t) {
    Rl === null ? (Rl = [t]) : Rl.push(t);
  }
  var kc = re(null),
    rn = null,
    gl = null;
  function Ol(t, e, l) {
    (Ht(kc, e._currentValue), (e._currentValue = l));
  }
  function vl(t) {
    ((t._currentValue = kc.current), ee(kc));
  }
  function Iu(t, e, l) {
    for (; t !== null;) {
      var n = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), n !== null && (n.childLanes |= e))
          : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function Ic(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null;) {
      var u = a.dependencies;
      if (u !== null) {
        var o = a.child;
        u = u.firstContext;
        t: for (; u !== null;) {
          var f = u;
          u = a;
          for (var S = 0; S < e.length; S++)
            if (f.context === e[S]) {
              ((u.lanes |= l),
                (f = u.alternate),
                f !== null && (f.lanes |= l),
                Iu(u.return, l, t),
                n || (o = null));
              break t;
            }
          u = f.next;
        }
      } else if (a.tag === 18) {
        if (((o = a.return), o === null)) throw Error(s(341));
        ((o.lanes |= l),
          (u = o.alternate),
          u !== null && (u.lanes |= l),
          Iu(o, l, t),
          (o = null));
      } else
        a.tag === 13 &&
        a.memoizedState !== null &&
        a.memoizedState.dehydrated === null
          ? ((a.lanes |= l),
            (o = a.alternate),
            o !== null && (o.lanes |= l),
            Iu(a.return, l, t),
            (o = a.child),
            (o = o !== null ? o.sibling : null))
          : (o = a.child);
      if (o !== null) o.return = a;
      else
        for (o = a; o !== null;) {
          if (o === t) {
            o = null;
            break;
          }
          if (((a = o.sibling), a !== null)) {
            ((a.return = o.return), (o = a));
            break;
          }
          o = o.return;
        }
      a = o;
    }
  }
  function dn(t, e, l, n) {
    t = null;
    for (var a = e, u = !1; a !== null;) {
      if (!u) {
        if ((a.flags & 524288) !== 0) u = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var o = a.alternate;
        if (o === null) throw Error(s(387));
        if (((o = o.memoizedProps), o !== null)) {
          var f = a.type;
          Me(a.pendingProps.value, o.value) ||
            (t !== null ? t.push(f) : (t = [f]));
        }
      } else if (a === xu.current) {
        if (((o = a.alternate), o === null)) throw Error(s(387));
        o.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
          (t !== null ? t.push(va) : (t = [va]));
      }
      a = a.return;
    }
    return (t !== null && Ic(e, t, l, n), (e.flags |= 262144), t !== null);
  }
  function Wu(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Me(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function mn(t) {
    ((rn = t),
      (gl = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function ne(t) {
    return yr(rn, t);
  }
  function Pu(t, e) {
    return (rn === null && mn(t), yr(t, e));
  }
  function yr(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), gl === null)) {
      if (t === null) throw Error(s(308));
      ((gl = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else gl = gl.next = e;
    return l;
  }
  var N1 =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (l, n) {
                  t.push(n);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (l) {
                  return l();
                }));
            };
          },
    M1 = c.unstable_scheduleCallback,
    _1 = c.unstable_NormalPriority,
    Zt = {
      $$typeof: D,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Wc() {
    return { controller: new N1(), data: new Map(), refCount: 0 };
  }
  function Ga(t) {
    (t.refCount--,
      t.refCount === 0 &&
        M1(_1, function () {
          t.controller.abort();
        }));
  }
  function pr(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (
        l === null && (l = t.transitionTypes = []), t = 0;
        t < e.length;
        t++
      ) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var Va = null;
  function z1(t) {
    var e = t.transitionTypes;
    return ((t.transitionTypes = null), e);
  }
  var Xa = null,
    Pc = 0,
    hn = 0,
    Kn = null;
  function R1(t, e) {
    if (Xa === null) {
      var l = (Xa = []);
      ((Pc = 0),
        (hn = vs()),
        (Kn = {
          status: "pending",
          value: void 0,
          then: function (n) {
            l.push(n);
          },
        }));
    }
    return (Pc++, e.then(br, br), e);
  }
  function br() {
    if (--Pc === 0 && ((Va = null), Xa !== null)) {
      Kn !== null && (Kn.status = "fulfilled");
      var t = Xa;
      ((Xa = null), (hn = 0), (Kn = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function C1(t, e) {
    var l = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (a) {
          l.push(a);
        },
      };
    return (
      t.then(
        function () {
          ((n.status = "fulfilled"), (n.value = e));
          for (var a = 0; a < l.length; a++) (0, l[a])(e);
        },
        function (a) {
          for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)
            (0, l[a])(void 0);
        },
      ),
      n
    );
  }
  var Sr = lt.S;
  lt.S = function (t, e) {
    if (
      ((dd = Te()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        R1(t, e),
      Va !== null)
    )
      for (var l = fa; l !== null;) (pr(l, Va), (l = l.next));
    if (((l = t.types), l !== null)) {
      for (var n = fa; n !== null;) (pr(n, l), (n = n.next));
      if (hn !== 0) {
        ((n = Va), n === null && (n = Va = []));
        for (var a = 0; a < l.length; a++) {
          var u = l[a];
          n.indexOf(u) === -1 && n.push(u);
        }
      }
    }
    Sr !== null && Sr(t, e);
  };
  var gn = re(null);
  function to() {
    var t = gn.current;
    return t !== null ? t : Bt.pooledCache;
  }
  function ti(t, e) {
    e === null ? Ht(gn, gn.current) : Ht(gn, e.pool);
  }
  function Er() {
    var t = to();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var Jn = Error(s(460)),
    eo = Error(s(474)),
    ei = Error(s(542)),
    li = { then: function () {} };
  function Tr(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function Ar(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(Ie, Ie), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw (
          (t = e.reason),
          Nr(t),
          t === void 0 && !("reason" in e) ? Error(s(600)) : t
        );
      default:
        if (typeof e.status == "string") e.then(Ie, Ie);
        else {
          if (((t = Bt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(s(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (n) {
                if (e.status === "pending") {
                  var a = e;
                  ((a.status = "fulfilled"), (a.value = n));
                }
              },
              function (n) {
                if (e.status === "pending") {
                  var a = e;
                  ((a.status = "rejected"), (a.reason = n));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), Nr(t), t);
        }
        throw ((yn = e), Jn);
    }
  }
  function vn(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((yn = l), Jn)
        : l;
    }
  }
  var yn = null;
  function xr() {
    if (yn === null) throw Error(s(459));
    var t = yn;
    return ((yn = null), t);
  }
  function Nr(t) {
    if (t === Jn || t === ei) throw Error(s(483));
  }
  var Fn = null,
    Qa = 0;
  function ni(t) {
    var e = Qa;
    return ((Qa += 1), Fn === null && (Fn = []), Ar(Fn, t, e));
  }
  function Dl(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function ai(t, e) {
    throw e.$$typeof === R
      ? Error(s(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          s(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function Mr(t) {
    function e(M, A) {
      if (t) {
        var z = M.deletions;
        z === null ? ((M.deletions = [A]), (M.flags |= 16)) : z.push(A);
      }
    }
    function l(M, A) {
      if (!t) return null;
      for (; A !== null;) (e(M, A), (A = A.sibling));
      return null;
    }
    function n(M) {
      for (var A = new Map(); M !== null;)
        (M.key === null ? A.set(M.index, M) : A.set(M.key, M), (M = M.sibling));
      return A;
    }
    function a(M, A) {
      return ((M = ml(M, A)), (M.index = 0), (M.sibling = null), M);
    }
    function u(M, A, z) {
      return (
        (M.index = z),
        t
          ? ((z = M.alternate),
            z !== null
              ? ((z = z.index), z < A ? ((M.flags |= 2), A) : z)
              : ((M.flags |= 134217730), A))
          : ((M.flags |= 1048576), A)
      );
    }
    function o(M) {
      return (t && M.alternate === null && (M.flags |= 134217730), M);
    }
    function f(M, A, z, X) {
      return A === null || A.tag !== 6
        ? ((A = Zc(z, M.mode, X)), (A.return = M), A)
        : ((A = a(A, z)), (A.return = M), A);
    }
    function S(M, A, z, X) {
      var nt = z.type;
      return nt === I
        ? ((M = j(M, A, z.props.children, X, z.key)), Dl(M, z), M)
        : A !== null &&
            (A.elementType === nt ||
              (typeof nt == "object" &&
                nt !== null &&
                nt.$$typeof === mt &&
                vn(nt) === A.type))
          ? ((A = a(A, z.props)), Dl(A, z), (A.return = M), A)
          : ((A = Ju(z.type, z.key, z.props, null, M.mode, X)),
            Dl(A, z),
            (A.return = M),
            A);
    }
    function _(M, A, z, X) {
      return A === null ||
        A.tag !== 4 ||
        A.stateNode.containerInfo !== z.containerInfo ||
        A.stateNode.implementation !== z.implementation
        ? ((A = Kc(z, M.mode, X)), (A.return = M), A)
        : ((A = a(A, z.children || [])), (A.return = M), A);
    }
    function j(M, A, z, X, nt) {
      return A === null || A.tag !== 7
        ? ((A = sn(z, M.mode, X, nt)), (A.return = M), A)
        : ((A = a(A, z)), (A.return = M), A);
    }
    function Q(M, A, z) {
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return ((A = Zc("" + A, M.mode, z)), (A.return = M), A);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case q:
            return (
              (z = Ju(A.type, A.key, A.props, null, M.mode, z)),
              Dl(z, A),
              (z.return = M),
              z
            );
          case Y:
            return ((A = Kc(A, M.mode, z)), (A.return = M), A);
          case mt:
            return ((A = vn(A)), Q(M, A, z));
        }
        if (ot(A) || ct(A))
          return ((A = sn(A, M.mode, z, null)), (A.return = M), A);
        if (typeof A.then == "function") return Q(M, ni(A), z);
        if (A.$$typeof === D) return Q(M, Pu(M, A), z);
        ai(M, A);
      }
      return null;
    }
    function N(M, A, z, X) {
      var nt = A !== null ? A.key : null;
      if (
        (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
      )
        return nt !== null ? null : f(M, A, "" + z, X);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case q:
            return z.key === nt ? S(M, A, z, X) : null;
          case Y:
            return z.key === nt ? _(M, A, z, X) : null;
          case mt:
            return ((z = vn(z)), N(M, A, z, X));
        }
        if (ot(z) || ct(z)) return nt !== null ? null : j(M, A, z, X, null);
        if (typeof z.then == "function") return N(M, A, ni(z), X);
        if (z.$$typeof === D) return N(M, A, Pu(M, z), X);
        ai(M, z);
      }
      return null;
    }
    function O(M, A, z, X, nt) {
      if (
        (typeof X == "string" && X !== "") ||
        typeof X == "number" ||
        typeof X == "bigint"
      )
        return ((M = M.get(z) || null), f(A, M, "" + X, nt));
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case q:
            return (
              (M = M.get(X.key === null ? z : X.key) || null),
              S(A, M, X, nt)
            );
          case Y:
            return (
              (M = M.get(X.key === null ? z : X.key) || null),
              _(A, M, X, nt)
            );
          case mt:
            return ((X = vn(X)), O(M, A, z, X, nt));
        }
        if (ot(X) || ct(X))
          return ((M = M.get(z) || null), j(A, M, X, nt, null));
        if (typeof X.then == "function") return O(M, A, z, ni(X), nt);
        if (X.$$typeof === D) return O(M, A, z, Pu(A, X), nt);
        ai(A, X);
      }
      return null;
    }
    function tt(M, A, z, X) {
      for (
        var nt = null, At = null, st = A, rt = (A = 0), Ft = null;
        st !== null && rt < z.length;
        rt++
      ) {
        st.index > rt ? ((Ft = st), (st = null)) : (Ft = st.sibling);
        var Mt = N(M, st, z[rt], X);
        if (Mt === null) {
          st === null && (st = Ft);
          break;
        }
        (t && st && Mt.alternate === null && e(M, st),
          (A = u(Mt, A, rt)),
          At === null ? (nt = Mt) : (At.sibling = Mt),
          (At = Mt),
          (st = Ft));
      }
      if (rt === z.length) return (l(M, st), pt && hl(M, rt), nt);
      if (st === null) {
        for (; rt < z.length; rt++)
          ((st = Q(M, z[rt], X)),
            st !== null &&
              ((A = u(st, A, rt)),
              At === null ? (nt = st) : (At.sibling = st),
              (At = st)));
        return (pt && hl(M, rt), nt);
      }
      for (st = n(st); rt < z.length; rt++)
        ((Ft = O(st, M, rt, z[rt], X)),
          Ft !== null &&
            (t &&
              ((Mt = Ft.alternate),
              Mt !== null && st.delete(Mt.key === null ? rt : Mt.key)),
            (A = u(Ft, A, rt)),
            At === null ? (nt = Ft) : (At.sibling = Ft),
            (At = Ft)));
      return (
        t &&
          st.forEach(function (Il) {
            return e(M, Il);
          }),
        pt && hl(M, rt),
        nt
      );
    }
    function at(M, A, z, X) {
      if (z == null) throw Error(s(151));
      for (
        var nt = null,
          At = null,
          st = A,
          rt = (A = 0),
          Ft = null,
          Mt = z.next();
        st !== null && !Mt.done;
        rt++, Mt = z.next()
      ) {
        st.index > rt ? ((Ft = st), (st = null)) : (Ft = st.sibling);
        var Il = N(M, st, Mt.value, X);
        if (Il === null) {
          st === null && (st = Ft);
          break;
        }
        (t && st && Il.alternate === null && e(M, st),
          (A = u(Il, A, rt)),
          At === null ? (nt = Il) : (At.sibling = Il),
          (At = Il),
          (st = Ft));
      }
      if (Mt.done) return (l(M, st), pt && hl(M, rt), nt);
      if (st === null) {
        for (; !Mt.done; rt++, Mt = z.next())
          ((Mt = Q(M, Mt.value, X)),
            Mt !== null &&
              ((A = u(Mt, A, rt)),
              At === null ? (nt = Mt) : (At.sibling = Mt),
              (At = Mt)));
        return (pt && hl(M, rt), nt);
      }
      for (st = n(st); !Mt.done; rt++, Mt = z.next())
        ((Mt = O(st, M, rt, Mt.value, X)),
          Mt !== null &&
            (t &&
              ((Ft = Mt.alternate),
              Ft !== null && st.delete(Ft.key === null ? rt : Ft.key)),
            (A = u(Mt, A, rt)),
            At === null ? (nt = Mt) : (At.sibling = Mt),
            (At = Mt)));
      return (
        t &&
          st.forEach(function (fv) {
            return e(M, fv);
          }),
        pt && hl(M, rt),
        nt
      );
    }
    function yt(M, A, z, X) {
      if (
        (typeof z == "object" &&
          z !== null &&
          z.type === I &&
          z.key === null &&
          z.props.ref === void 0 &&
          (z = z.props.children),
        typeof z == "object" && z !== null)
      ) {
        switch (z.$$typeof) {
          case q:
            t: {
              for (var nt = z.key; A !== null;) {
                if (A.key === nt) {
                  if (((nt = z.type), nt === I)) {
                    if (A.tag === 7) {
                      (l(M, A.sibling),
                        (X = a(A, z.props.children)),
                        Dl(X, z),
                        (X.return = M),
                        (M = X));
                      break t;
                    }
                  } else if (
                    A.elementType === nt ||
                    (typeof nt == "object" &&
                      nt !== null &&
                      nt.$$typeof === mt &&
                      vn(nt) === A.type)
                  ) {
                    (l(M, A.sibling),
                      (X = a(A, z.props)),
                      Dl(X, z),
                      (X.return = M),
                      (M = X));
                    break t;
                  }
                  l(M, A);
                  break;
                } else e(M, A);
                A = A.sibling;
              }
              z.type === I
                ? ((X = sn(z.props.children, M.mode, X, z.key)),
                  Dl(X, z),
                  (X.return = M),
                  (M = X))
                : ((X = Ju(z.type, z.key, z.props, null, M.mode, X)),
                  Dl(X, z),
                  (X.return = M),
                  (M = X));
            }
            return o(M);
          case Y:
            t: {
              for (nt = z.key; A !== null;) {
                if (A.key === nt)
                  if (
                    A.tag === 4 &&
                    A.stateNode.containerInfo === z.containerInfo &&
                    A.stateNode.implementation === z.implementation
                  ) {
                    (l(M, A.sibling),
                      (X = a(A, z.children || [])),
                      (X.return = M),
                      (M = X));
                    break t;
                  } else {
                    l(M, A);
                    break;
                  }
                else e(M, A);
                A = A.sibling;
              }
              ((X = Kc(z, M.mode, X)), (X.return = M), (M = X));
            }
            return o(M);
          case mt:
            return ((z = vn(z)), yt(M, A, z, X));
        }
        if (ot(z)) return tt(M, A, z, X);
        if (ct(z)) {
          if (((nt = ct(z)), typeof nt != "function")) throw Error(s(150));
          return ((z = nt.call(z)), at(M, A, z, X));
        }
        if (typeof z.then == "function") return yt(M, A, ni(z), X);
        if (z.$$typeof === D) return yt(M, A, Pu(M, z), X);
        ai(M, z);
      }
      return (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
        ? ((z = "" + z),
          A !== null && A.tag === 6
            ? (l(M, A.sibling), (X = a(A, z)), (X.return = M), (M = X))
            : (l(M, A), (X = Zc(z, M.mode, X)), (X.return = M), (M = X)),
          o(M))
        : l(M, A);
    }
    return function (M, A, z, X) {
      try {
        Qa = 0;
        var nt = yt(M, A, z, X);
        return ((Fn = null), nt);
      } catch (st) {
        if (st === Jn || st === ei) throw st;
        var At = ye(29, st, null, M.mode);
        return ((At.lanes = X), (At.return = M), At);
      }
    };
  }
  var pn = Mr(!0),
    _r = Mr(!1),
    Ul = !1;
  function lo(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function no(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function jl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Bl(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (zt & 2) !== 0)) {
      var a = n.pending;
      return (
        a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
        (n.pending = e),
        (e = Ku(t)),
        fr(t, null, l),
        e
      );
    }
    return (Zu(t, n, e, l), Ku(t));
  }
  function Za(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), hf(t, l));
    }
  }
  function ao(t, e) {
    var l = t.updateQueue,
      n = t.alternate;
    if (n !== null && ((n = n.updateQueue), l === n)) {
      var a = null,
        u = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (u === null ? (a = u = o) : (u = u.next = o), (l = l.next));
        } while (l !== null);
        u === null ? (a = u = e) : (u = u.next = e);
      } else a = u = e;
      ((l = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: u,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (t.updateQueue = l));
      return;
    }
    ((t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = e) : (t.next = e),
      (l.lastBaseUpdate = e));
  }
  var uo = !1;
  function Ka() {
    if (uo) {
      var t = Kn;
      if (t !== null) throw t;
    }
  }
  function Ja(t, e, l, n) {
    uo = !1;
    var a = t.updateQueue;
    Ul = !1;
    var u = a.firstBaseUpdate,
      o = a.lastBaseUpdate,
      f = a.shared.pending;
    if (f !== null) {
      a.shared.pending = null;
      var S = f,
        _ = S.next;
      ((S.next = null), o === null ? (u = _) : (o.next = _), (o = S));
      var j = t.alternate;
      j !== null &&
        ((j = j.updateQueue),
        (f = j.lastBaseUpdate),
        f !== o &&
          (f === null ? (j.firstBaseUpdate = _) : (f.next = _),
          (j.lastBaseUpdate = S)));
    }
    if (u !== null) {
      var Q = a.baseState;
      ((o = 0), (j = _ = S = null), (f = u));
      do {
        var N = f.lane & -536870913,
          O = N !== f.lane;
        if (O ? (Tt & N) === N : (n & N) === N) {
          (N !== 0 && N === hn && (uo = !0),
            j !== null &&
              (j = j.next =
                {
                  lane: 0,
                  tag: f.tag,
                  payload: f.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var tt = t,
              at = f;
            N = e;
            var yt = l;
            switch (at.tag) {
              case 1:
                if (((tt = at.payload), typeof tt == "function")) {
                  Q = tt.call(yt, Q, N);
                  break t;
                }
                Q = tt;
                break t;
              case 3:
                tt.flags = (tt.flags & -65537) | 128;
              case 0:
                if (
                  ((tt = at.payload),
                  (N = typeof tt == "function" ? tt.call(yt, Q, N) : tt),
                  N == null)
                )
                  break t;
                Q = K({}, Q, N);
                break t;
              case 2:
                Ul = !0;
            }
          }
          ((N = f.callback),
            N !== null &&
              ((t.flags |= 64),
              O && (t.flags |= 8192),
              (O = a.callbacks),
              O === null ? (a.callbacks = [N]) : O.push(N)));
        } else
          ((O = {
            lane: N,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null,
          }),
            j === null ? ((_ = j = O), (S = Q)) : (j = j.next = O),
            (o |= N));
        if (((f = f.next), f === null)) {
          if (((f = a.shared.pending), f === null)) break;
          ((O = f),
            (f = O.next),
            (O.next = null),
            (a.lastBaseUpdate = O),
            (a.shared.pending = null));
        }
      } while (!0);
      (j === null && (S = Q),
        (a.baseState = S),
        (a.firstBaseUpdate = _),
        (a.lastBaseUpdate = j),
        u === null && (a.shared.lanes = 0),
        (Vl |= o),
        (t.lanes = o),
        (t.memoizedState = Q));
    }
  }
  function zr(t, e) {
    if (typeof t != "function") throw Error(s(191, t));
    t.call(e);
  }
  function Rr(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) zr(l[t], e);
  }
  var Hl = re(null),
    ui = re(0);
  function Cr(t, e) {
    ((t = El), Ht(ui, t), Ht(Hl, e), (El = t | e.baseLanes));
  }
  function io() {
    (Ht(ui, El), Ht(Hl, Hl.current));
  }
  function co() {
    ((El = ui.current), ee(Hl), ee(ui));
  }
  var ae = re(null),
    fe = null;
  function wl(t) {
    var e = t.alternate;
    (Ht(ue, ue.current & 1),
      Ht(ae, t),
      fe === null &&
        (e === null || Hl.current !== null || e.memoizedState !== null) &&
        (fe = t));
  }
  function oo(t) {
    (Ht(ue, ue.current), Ht(ae, t), fe === null && (fe = t));
  }
  function Or(t) {
    t.tag === 22
      ? (Ht(ue, ue.current), Ht(ae, t), fe === null && (fe = t))
      : Yl();
  }
  function Yl() {
    (Ht(ue, ue.current), Ht(ae, ae.current));
  }
  function _e(t) {
    (ee(ae), fe === t && (fe = null), ee(ue));
  }
  var ue = re(0);
  function Fa(t, e) {
    (Ht(ae, ae.current), Ht(ue, e));
  }
  function so(t) {
    (ee(ue), ee(ae), fe === t && (fe = null));
  }
  function ii(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Ds(l) || Us(l)))
          return e;
      } else if (
        e.tag === 19 &&
        e.memoizedProps.revealOrder !== "independent"
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  var yl = 0,
    vt = null,
    jt = null,
    Kt = null,
    ci = !1,
    $n = !1,
    bn = !1,
    oi = 0,
    $a = 0,
    kn = null,
    O1 = 0;
  function Vt() {
    throw Error(s(321));
  }
  function fo(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Me(t[l], e[l])) return !1;
    return !0;
  }
  function ro(t, e, l, n, a, u) {
    return (
      (yl = u),
      (vt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (lt.H = t === null || t.memoizedState === null ? h0 : g0),
      (bn = !1),
      (u = l(n, a)),
      (bn = !1),
      $n && (u = Ur(e, l, n, a)),
      Dr(t),
      u
    );
  }
  function Dr(t) {
    lt.H = gi;
    var e = jt !== null && jt.next !== null;
    if (((yl = 0), (Kt = jt = vt = null), (ci = !1), ($a = 0), (kn = null), e))
      throw Error(s(300));
    t === null ||
      Jt ||
      ((t = t.dependencies), t !== null && Wu(t) && (Jt = !0));
  }
  function Ur(t, e, l, n) {
    vt = t;
    var a = 0;
    do {
      if (($n && (kn = null), ($a = 0), ($n = !1), 25 <= a))
        throw Error(s(301));
      if (((a += 1), (Kt = jt = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((lt.H = q1), (u = e(l, n)));
    } while ($n);
    return u;
  }
  function D1() {
    var t = lt.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? ka(e) : e),
      (t = t.useState()[0]),
      (jt !== null ? jt.memoizedState : null) !== t && (vt.flags |= 1024),
      e
    );
  }
  function mo() {
    var t = oi !== 0;
    return ((oi = 0), t);
  }
  function ho(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function go(t) {
    if (ci) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      ci = !1;
    }
    ((yl = 0), (Kt = jt = vt = null), ($n = !1), ($a = oi = 0), (kn = null));
  }
  function me() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Kt === null ? (vt.memoizedState = Kt = t) : (Kt = Kt.next = t), Kt);
  }
  function Qt() {
    if (jt === null) {
      var t = vt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = jt.next;
    var e = Kt === null ? vt.memoizedState : Kt.next;
    if (e !== null) ((Kt = e), (jt = t));
    else {
      if (t === null)
        throw vt.alternate === null ? Error(s(467)) : Error(s(310));
      ((jt = t),
        (t = {
          memoizedState: jt.memoizedState,
          baseState: jt.baseState,
          baseQueue: jt.baseQueue,
          queue: jt.queue,
          next: null,
        }),
        Kt === null ? (vt.memoizedState = Kt = t) : (Kt = Kt.next = t));
    }
    return Kt;
  }
  function si() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ka(t) {
    var e = $a;
    return (
      ($a += 1),
      kn === null && (kn = []),
      (t = Ar(kn, t, e)),
      (e = vt),
      (Kt === null ? e.memoizedState : Kt.next) === null &&
        ((e = e.alternate),
        (lt.H = e === null || e.memoizedState === null ? h0 : g0)),
      t
    );
  }
  function fi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ka(t);
      if (t.$$typeof === Z) return;
      if (t.$$typeof === D) return ne(t);
    }
    throw Error(s(438, String(t)));
  }
  function vo(t) {
    var e = null,
      l = vt.updateQueue;
    if ((l !== null && (e = l.memoCache), e == null)) {
      var n = vt.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (e = {
              data: n.data.map(function (a) {
                return a.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      l === null && ((l = si()), (vt.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++) l[n] = Gt;
    return (e.index++, l);
  }
  function pl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ri(t) {
    var e = Qt();
    return yo(e, jt, t);
  }
  function yo(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = l;
    var a = t.baseQueue,
      u = n.pending;
    if (u !== null) {
      if (a !== null) {
        var o = a.next;
        ((a.next = u.next), (u.next = o));
      }
      ((e.baseQueue = a = u), (n.pending = null));
    }
    if (((u = t.baseState), a === null)) t.memoizedState = u;
    else {
      e = a.next;
      var f = (o = null),
        S = null,
        _ = e,
        j = !1;
      do {
        var Q = _.lane & -536870913;
        if (Q !== _.lane ? (Tt & Q) === Q : (yl & Q) === Q) {
          var N = _.revertLane;
          if (N === 0)
            (S !== null &&
              (S = S.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: _.action,
                  hasEagerState: _.hasEagerState,
                  eagerState: _.eagerState,
                  next: null,
                }),
              Q === hn && (j = !0));
          else if ((yl & N) === N) {
            ((_ = _.next), N === hn && (j = !0));
            continue;
          } else
            ((Q = {
              lane: 0,
              revertLane: _.revertLane,
              gesture: null,
              action: _.action,
              hasEagerState: _.hasEagerState,
              eagerState: _.eagerState,
              next: null,
            }),
              S === null ? ((f = S = Q), (o = u)) : (S = S.next = Q),
              (vt.lanes |= N),
              (Vl |= N));
          ((Q = _.action),
            bn && l(u, Q),
            (u = _.hasEagerState ? _.eagerState : l(u, Q)));
        } else
          ((N = {
            lane: Q,
            revertLane: _.revertLane,
            gesture: _.gesture,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null,
          }),
            S === null ? ((f = S = N), (o = u)) : (S = S.next = N),
            (vt.lanes |= Q),
            (Vl |= Q));
        _ = _.next;
      } while (_ !== null && _ !== e);
      if (
        (S === null ? (o = u) : (S.next = f),
        !Me(u, t.memoizedState) && ((Jt = !0), j && ((l = Kn), l !== null)))
      )
        throw l;
      ((t.memoizedState = u),
        (t.baseState = o),
        (t.baseQueue = S),
        (n.lastRenderedState = u));
    }
    return (a === null && (n.lanes = 0), [t.memoizedState, n.dispatch]);
  }
  function po(t) {
    var e = Qt(),
      l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch,
      a = l.pending,
      u = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var o = (a = a.next);
      do ((u = t(u, o.action)), (o = o.next));
      while (o !== a);
      (Me(u, e.memoizedState) || (Jt = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (l.lastRenderedState = u));
    }
    return [u, n];
  }
  function jr(t, e, l) {
    var n = vt,
      a = Qt(),
      u = pt;
    if (u) {
      if (l === void 0) throw Error(s(407));
      l = l();
    } else l = e();
    var o = !Me((jt || a).memoizedState, l);
    if (
      (o && ((a.memoizedState = l), (Jt = !0)),
      (a = a.queue),
      Eo(wr.bind(null, n, a, t), [t]),
      (t =
        a.getSnapshot !== e ||
        o ||
        (Kt !== null && (Kt.memoizedState.tag & 1) !== 0)),
      In(t ? 9 : 8, { destroy: void 0 }, Hr.bind(null, n, a, l, e), null),
      t)
    ) {
      if (((n.flags |= 2048), Bt === null)) throw Error(s(349));
      u || (yl & 127) !== 0 || Br(n, e, l);
    }
    return l;
  }
  function Br(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = vt.updateQueue),
      e === null
        ? ((e = si()), (vt.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function Hr(t, e, l, n) {
    ((e.value = l), (e.getSnapshot = n), Yr(e) && qr(t));
  }
  function wr(t, e, l) {
    return l(function () {
      Yr(e) && qr(t);
    });
  }
  function Yr(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Me(t, l);
    } catch {
      return !0;
    }
  }
  function qr(t) {
    var e = on(t, 2);
    e !== null && Ee(e, t, 2);
  }
  function bo(t) {
    var e = me();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), bn)) {
        Nl(!0);
        try {
          l();
        } finally {
          Nl(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: t,
      }),
      e
    );
  }
  function Lr(t, e, l, n) {
    return ((t.baseState = l), yo(t, jt, typeof n == "function" ? n : pl));
  }
  function U1(t, e, l, n, a) {
    if (hi(t)) throw Error(s(485));
    if (((t = e.action), t !== null)) {
      var u = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (o) {
          u.listeners.push(o);
        },
      };
      (lt.T !== null ? l(!0) : (u.isTransition = !1),
        n(u),
        (l = e.pending),
        l === null
          ? ((u.next = e.pending = u), Gr(e, u))
          : ((u.next = l.next), (e.pending = l.next = u)));
    }
  }
  function Gr(t, e) {
    var l = e.action,
      n = e.payload,
      a = t.state;
    if (e.isTransition) {
      var u = lt.T,
        o = {};
      ((o.types = u !== null ? u.types : null), (lt.T = o));
      try {
        var f = l(a, n),
          S = lt.S;
        (S !== null && S(o, f), Vr(t, e, f));
      } catch (_) {
        So(t, e, _);
      } finally {
        (u !== null && o.types !== null && (u.types = o.types), (lt.T = u));
      }
    } else
      try {
        ((u = l(a, n)), Vr(t, e, u));
      } catch (_) {
        So(t, e, _);
      }
  }
  function Vr(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (n) {
            Xr(t, e, n);
          },
          function (n) {
            return So(t, e, n);
          },
        )
      : Xr(t, e, l);
  }
  function Xr(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      Qr(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), Gr(t, l))));
  }
  function So(t, e, l) {
    var n = t.pending;
    if (((t.pending = null), n !== null)) {
      n = n.next;
      do ((e.status = "rejected"), (e.reason = l), Qr(e), (e = e.next));
      while (e !== n);
    }
    t.action = null;
  }
  function Qr(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Zr(t, e) {
    return e;
  }
  function Kr(t, e) {
    if (pt) {
      var l = Bt.formState;
      if (l !== null) {
        t: {
          var n = vt;
          if (pt) {
            if (wt) {
              e: {
                for (var a = wt, u = Ye; a.nodeType !== 8;) {
                  if (!u) {
                    a = null;
                    break e;
                  }
                  if (((a = Le(a.nextSibling)), a === null)) {
                    a = null;
                    break e;
                  }
                }
                ((u = a.data), (a = u === "F!" || u === "F" ? a : null));
              }
              if (a) {
                ((wt = Le(a.nextSibling)), (n = a.data === "F!"));
                break t;
              }
            }
            Cl(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return (
      (l = me()),
      (l.memoizedState = l.baseState = e),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zr,
        lastRenderedState: e,
      }),
      (l.queue = n),
      (l = r0.bind(null, vt, n)),
      (n.dispatch = l),
      (n = bo(!1)),
      (u = Mo.bind(null, vt, !1, n.queue)),
      (n = me()),
      (a = { state: e, dispatch: null, action: t, pending: null }),
      (n.queue = a),
      (l = U1.bind(null, vt, a, u, l)),
      (a.dispatch = l),
      (n.memoizedState = t),
      [e, l, !1]
    );
  }
  function Jr(t) {
    var e = Qt();
    return Fr(e, jt, t);
  }
  function Fr(t, e, l) {
    if (
      ((e = yo(t, e, Zr)[0]),
      (t = ri(pl)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var n = ka(e);
      } catch (o) {
        throw o === Jn ? ei : o;
      }
    else n = e;
    e = Qt();
    var a = e.queue,
      u = a.dispatch;
    return (
      l !== e.memoizedState &&
        ((vt.flags |= 2048),
        In(9, { destroy: void 0 }, j1.bind(null, a, l), null)),
      [n, u, t]
    );
  }
  function j1(t, e) {
    t.action = e;
  }
  function $r(t) {
    var e = Qt(),
      l = jt;
    if (l !== null) return Fr(e, l, t);
    (Qt(), (e = e.memoizedState), (l = Qt()));
    var n = l.queue.dispatch;
    return ((l.memoizedState = t), [e, n, !1]);
  }
  function In(t, e, l, n) {
    return (
      (t = { tag: t, create: l, deps: n, inst: e, next: null }),
      (e = vt.updateQueue),
      e === null && ((e = si()), (vt.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((n = l.next), (l.next = t), (t.next = n), (e.lastEffect = t)),
      t
    );
  }
  function kr() {
    return Qt().memoizedState;
  }
  function di(t, e, l, n) {
    var a = me();
    ((vt.flags |= t),
      (a.memoizedState = In(
        1 | e,
        { destroy: void 0 },
        l,
        n === void 0 ? null : n,
      )));
  }
  function mi(t, e, l, n) {
    var a = Qt();
    n = n === void 0 ? null : n;
    var u = a.memoizedState.inst;
    jt !== null && n !== null && fo(n, jt.memoizedState.deps)
      ? (a.memoizedState = In(e, u, l, n))
      : ((vt.flags |= t), (a.memoizedState = In(1 | e, u, l, n)));
  }
  function Ir(t, e) {
    di(8390656, 8, t, e);
  }
  function Eo(t, e) {
    mi(2048, 8, t, e);
  }
  function B1(t) {
    vt.flags |= 4;
    var e = vt.updateQueue;
    if (e === null) ((e = si()), (vt.updateQueue = e), (e.events = [t]));
    else {
      var l = e.events;
      l === null ? (e.events = [t]) : l.push(t);
    }
  }
  function Wr(t) {
    var e = Qt().memoizedState;
    return (
      B1({ ref: e, nextImpl: t }),
      function () {
        if ((zt & 2) !== 0) throw Error(s(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function Pr(t, e) {
    return mi(4, 2, t, e);
  }
  function t0(t, e) {
    return mi(4, 4, t, e);
  }
  function e0(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function () {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function l0(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), mi(4, 4, e0.bind(null, e, t), l));
  }
  function To() {}
  function n0(t, e) {
    var l = Qt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && fo(e, n[1]) ? n[0] : ((l.memoizedState = [t, e]), t);
  }
  function a0(t, e) {
    var l = Qt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && fo(e, n[1])) return n[0];
    if (((n = t()), bn)) {
      Nl(!0);
      try {
        t();
      } finally {
        Nl(!1);
      }
    }
    return ((l.memoizedState = [n, e]), n);
  }
  function Ao(t, e, l) {
    return l === void 0 || ((yl & 1073741824) !== 0 && (Tt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = hd()), (vt.lanes |= t), (Vl |= t), l);
  }
  function u0(t, e, l, n) {
    return Me(l, e)
      ? l
      : Hl.current !== null
        ? ((t = Ao(t, l, n)), Me(t, e) || (Jt = !0), t)
        : (yl & 106) === 0 || ((yl & 1073741824) !== 0 && (Tt & 261930) === 0)
          ? ((Jt = !0), (t.memoizedState = l))
          : ((t = hd()), (vt.lanes |= t), (Vl |= t), e);
  }
  function i0(t, e, l, n, a) {
    var u = ft.p;
    ft.p = u !== 0 && 8 > u ? u : 8;
    var o = lt.T,
      f = {};
    ((f.types = o !== null ? o.types : null), (lt.T = f), Mo(t, !1, e, l));
    try {
      var S = a(),
        _ = lt.S;
      if (
        (_ !== null && _(f, S),
        S !== null && typeof S == "object" && typeof S.then == "function")
      ) {
        var j = C1(S, n);
        Ia(t, e, j, Oe(t));
      } else Ia(t, e, n, Oe(t));
    } catch (Q) {
      Ia(t, e, { then: function () {}, status: "rejected", reason: Q }, Oe());
    } finally {
      ((ft.p = u),
        o !== null && f.types !== null && (o.types = f.types),
        (lt.T = o));
    }
  }
  function H1() {}
  function xo(t, e, l, n) {
    if (t.tag !== 5) throw Error(s(476));
    var a = c0(t).queue;
    i0(
      t,
      a,
      e,
      te,
      l === null
        ? H1
        : function () {
            return (o0(t), l(n));
          },
    );
  }
  function c0(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: te,
      baseState: te,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: te,
      },
      next: null,
    };
    var l = {};
    return (
      (e.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: pl,
          lastRenderedState: l,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function o0(t) {
    var e = c0(t);
    (e.next === null && (e = t.alternate.memoizedState),
      Ia(t, e.next.queue, {}, Oe()));
  }
  function No() {
    return ne(va);
  }
  function s0() {
    return Qt().memoizedState;
  }
  function f0() {
    return Qt().memoizedState;
  }
  function w1(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Oe();
          t = jl(l);
          var n = Bl(e, t, l);
          (n !== null && (Ee(n, e, l), Za(n, e, l)),
            (e = { cache: Wc() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function Y1(t, e, l) {
    var n = Oe();
    ((l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      hi(t)
        ? d0(e, l)
        : ((l = Xc(t, e, l, n)), l !== null && (Ee(l, t, n), m0(l, e, n))));
  }
  function r0(t, e, l) {
    var n = Oe();
    Ia(t, e, l, n);
  }
  function Ia(t, e, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (hi(t)) d0(e, a);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var o = e.lastRenderedState,
            f = u(o, l);
          if (((a.hasEagerState = !0), (a.eagerState = f), Me(f, o)))
            return (Zu(t, e, a, 0), Bt === null && Qu(), !1);
        } catch {}
      if (((l = Xc(t, e, a, n)), l !== null))
        return (Ee(l, t, n), m0(l, e, n), !0);
    }
    return !1;
  }
  function Mo(t, e, l, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: vs(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      hi(t))
    ) {
      if (e) throw Error(s(479));
    } else ((e = Xc(t, l, n, 2)), e !== null && Ee(e, t, 2));
  }
  function hi(t) {
    var e = t.alternate;
    return t === vt || (e !== null && e === vt);
  }
  function d0(t, e) {
    $n = ci = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function m0(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), hf(t, l));
    }
  }
  var gi = {
      readContext: ne,
      use: fi,
      useCallback: Vt,
      useContext: Vt,
      useEffect: Vt,
      useImperativeHandle: Vt,
      useLayoutEffect: Vt,
      useInsertionEffect: Vt,
      useMemo: Vt,
      useReducer: Vt,
      useRef: Vt,
      useState: Vt,
      useDebugValue: Vt,
      useDeferredValue: Vt,
      useTransition: Vt,
      useSyncExternalStore: Vt,
      useId: Vt,
      useHostTransitionStatus: Vt,
      useFormState: Vt,
      useActionState: Vt,
      useOptimistic: Vt,
      useMemoCache: Vt,
      useCacheRefresh: Vt,
      useEffectEvent: Vt,
    },
    h0 = {
      readContext: ne,
      use: fi,
      useCallback: function (t, e) {
        return ((me().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: ne,
      useEffect: Ir,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          di(4194308, 4, e0.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return di(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        di(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = me();
        e = e === void 0 ? null : e;
        var n = t();
        if (bn) {
          Nl(!0);
          try {
            t();
          } finally {
            Nl(!1);
          }
        }
        return ((l.memoizedState = [n, e]), n);
      },
      useReducer: function (t, e, l) {
        var n = me();
        if (l !== void 0) {
          var a = l(e);
          if (bn) {
            Nl(!0);
            try {
              l(e);
            } finally {
              Nl(!1);
            }
          }
        } else a = e;
        return (
          (n.memoizedState = n.baseState = a),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: a,
          }),
          (n.queue = t),
          (t = t.dispatch = Y1.bind(null, vt, t)),
          [n.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = me();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = bo(t);
        var e = t.queue,
          l = r0.bind(null, vt, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: To,
      useDeferredValue: function (t, e) {
        var l = me();
        return Ao(l, t, e);
      },
      useTransition: function () {
        var t = bo(!1);
        return (
          (t = i0.bind(null, vt, t.queue, !0, !1)),
          (me().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var n = vt,
          a = me();
        if (pt) {
          if (l === void 0) throw Error(s(407));
          l = l();
        } else {
          if (((l = e()), Bt === null)) throw Error(s(349));
          (Tt & 127) !== 0 || Br(n, e, l);
        }
        a.memoizedState = l;
        var u = { value: l, getSnapshot: e };
        return (
          (a.queue = u),
          Ir(wr.bind(null, n, u, t), [t]),
          (n.flags |= 2048),
          In(9, { destroy: void 0 }, Hr.bind(null, n, u, l, e), null),
          l
        );
      },
      useId: function () {
        var t = me(),
          e = Bt.identifierPrefix;
        if (pt) {
          var l = Pe,
            n = We;
          ((l = (n & ~(1 << (32 - xe(n) - 1))).toString(32) + l),
            (e = "_" + e + "R_" + l),
            (l = oi++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "_"));
        } else ((l = O1++), (e = "_" + e + "r_" + l.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: No,
      useFormState: Kr,
      useActionState: Kr,
      useOptimistic: function (t) {
        var e = me();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = l),
          (e = Mo.bind(null, vt, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: vo,
      useCacheRefresh: function () {
        return (me().memoizedState = w1.bind(null, vt));
      },
      useEffectEvent: function (t) {
        var e = me(),
          l = { impl: t };
        return (
          (e.memoizedState = l),
          function () {
            if ((zt & 2) !== 0) throw Error(s(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    g0 = {
      readContext: ne,
      use: fi,
      useCallback: n0,
      useContext: ne,
      useEffect: Eo,
      useImperativeHandle: l0,
      useInsertionEffect: Pr,
      useLayoutEffect: t0,
      useMemo: a0,
      useReducer: ri,
      useRef: kr,
      useState: function () {
        return ri(pl);
      },
      useDebugValue: To,
      useDeferredValue: function (t, e) {
        var l = Qt();
        return u0(l, jt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = ri(pl)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : ka(t), e];
      },
      useSyncExternalStore: jr,
      useId: s0,
      useHostTransitionStatus: No,
      useFormState: Jr,
      useActionState: Jr,
      useOptimistic: function (t, e) {
        var l = Qt();
        return Lr(l, jt, t, e);
      },
      useMemoCache: vo,
      useCacheRefresh: f0,
      useEffectEvent: Wr,
    },
    q1 = {
      readContext: ne,
      use: fi,
      useCallback: n0,
      useContext: ne,
      useEffect: Eo,
      useImperativeHandle: l0,
      useInsertionEffect: Pr,
      useLayoutEffect: t0,
      useMemo: a0,
      useReducer: po,
      useRef: kr,
      useState: function () {
        return po(pl);
      },
      useDebugValue: To,
      useDeferredValue: function (t, e) {
        var l = Qt();
        return jt === null ? Ao(l, t, e) : u0(l, jt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = po(pl)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : ka(t), e];
      },
      useSyncExternalStore: jr,
      useId: s0,
      useHostTransitionStatus: No,
      useFormState: $r,
      useActionState: $r,
      useOptimistic: function (t, e) {
        var l = Qt();
        return jt !== null
          ? Lr(l, jt, t, e)
          : ((l.baseState = t), [t, l.queue.dispatch]);
      },
      useMemoCache: vo,
      useCacheRefresh: f0,
      useEffectEvent: Wr,
    };
  function _o(t, e, l, n) {
    ((e = t.memoizedState),
      (l = l(n, e)),
      (l = l == null ? e : K({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var zo = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var n = Oe(),
        a = jl(n);
      ((a.payload = e),
        l != null && (a.callback = l),
        (e = Bl(t, a, n)),
        e !== null && (Ee(e, t, n), Za(e, t, n)));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var n = Oe(),
        a = jl(n);
      ((a.tag = 1),
        (a.payload = e),
        l != null && (a.callback = l),
        (e = Bl(t, a, n)),
        e !== null && (Ee(e, t, n), Za(e, t, n)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = Oe(),
        n = jl(l);
      ((n.tag = 2),
        e != null && (n.callback = e),
        (e = Bl(t, n, l)),
        e !== null && (Ee(e, t, l), Za(e, t, l)));
    },
  };
  function v0(t, e, l, n, a, u, o) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(n, u, o)
        : e.prototype && e.prototype.isPureReactComponent
          ? !wa(l, n) || !wa(a, u)
          : !0
    );
  }
  function y0(t, e, l, n) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, n),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, n),
      e.state !== t && zo.enqueueReplaceState(e, e.state, null));
  }
  function Sn(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e) n !== "ref" && (l[n] = e[n]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = K({}, l));
      for (var a in t) l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function p0(t) {
    Xu(t);
  }
  function b0(t) {
    console.error(t);
  }
  function S0(t) {
    Xu(t);
  }
  function vi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function E0(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function Ro(t, e, l) {
    return (
      (l = jl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        vi(t, e);
      }),
      l
    );
  }
  function T0(t) {
    return ((t = jl(t)), (t.tag = 3), t);
  }
  function A0(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = n.value;
      ((t.payload = function () {
        return a(u);
      }),
        (t.callback = function () {
          E0(e, l, n);
        }));
    }
    var o = l.stateNode;
    o !== null &&
      typeof o.componentDidCatch == "function" &&
      (t.callback = function () {
        (E0(e, l, n),
          typeof a != "function" &&
            (Xl === null ? (Xl = new Set([this])) : Xl.add(this)));
        var f = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: f !== null ? f : "",
        });
      });
  }
  function L1(t, e, l, n, a) {
    if (
      ((l.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && dn(e, l, a, !0),
        (l = ae.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return (
              fe === null ? wi() : l.alternate === null && Xt === 0 && (Xt = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = a),
              n === li
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([n])) : e.add(n),
                  ms(t, n, a)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              n === li
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (l.updateQueue = e))
                    : ((l = e.retryQueue),
                      l === null ? (e.retryQueue = new Set([n])) : l.add(n)),
                  ms(t, n, a)),
              !1
            );
        }
        throw Error(s(435, l.tag));
      }
      return (ms(t, n, a), wi(), !1);
    }
    if (pt)
      return (
        (e = ae.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = a),
            n !== Fc && ((t = Error(s(422), { cause: n })), La(Be(t, l))))
          : (n !== Fc && ((e = Error(s(423), { cause: n })), La(Be(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (a &= -a),
            (t.lanes |= a),
            (n = Be(n, l)),
            (a = Ro(t.stateNode, n, a)),
            ao(t, a),
            Xt !== 4 && (Xt = 2)),
        !1
      );
    var u = Error(s(520), { cause: n });
    if (
      ((u = Be(u, l)),
      uu === null ? (uu = [u]) : uu.push(u),
      Xt !== 4 && (Xt = 2),
      e === null)
    )
      return !0;
    ((n = Be(n, l)), (l = e));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = a & -a),
            (l.lanes |= t),
            (t = Ro(l.stateNode, n, t)),
            ao(l, t),
            !1
          );
        case 1:
          if (
            ((e = l.type),
            (u = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (Xl === null || !Xl.has(u)))))
          )
            return (
              (l.flags |= 65536),
              (a &= -a),
              (l.lanes |= a),
              (a = T0(a)),
              A0(a, t, l, n),
              ao(l, a),
              !1
            );
          break;
        case 22:
          if (l.memoizedState !== null) return ((l.flags |= 65536), !1);
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Co = Error(s(461)),
    Jt = !1;
  function $t(t, e, l, n) {
    e.child = t === null ? _r(e, null, l, n) : pn(e, t.child, l, n);
  }
  function x0(t, e, l, n, a) {
    l = l.render;
    var u = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var f in n) f !== "ref" && (o[f] = n[f]);
    } else o = n;
    return (
      mn(e),
      (n = ro(t, e, l, o, u, a)),
      (f = mo()),
      t !== null && !Jt
        ? (ho(t, e, a), bl(t, e, a))
        : (pt && f && $u(e), (e.flags |= 1), $t(t, e, n, a), e.child)
    );
  }
  function N0(t, e, l, n, a) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" &&
        !Qc(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = u), M0(t, e, u, n, a))
        : ((t = Ju(l.type, null, n, e, e.mode, a)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !Yo(t, a))) {
      var o = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : wa), l(o, n) && t.ref === e.ref)
      )
        return bl(t, e, a);
    }
    return (
      (e.flags |= 1),
      (t = ml(u, n)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function M0(t, e, l, n, a) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (wa(u, n) && t.ref === e.ref)
        if (((Jt = !1), (e.pendingProps = n = u), Yo(t, a)))
          (t.flags & 131072) !== 0 && (Jt = !0);
        else return ((e.lanes = t.lanes), bl(t, e, a));
    }
    return Oo(t, e, l, n, a);
  }
  function _0(t, e, l, n) {
    var a = n.children,
      u = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      n.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | l : l), t !== null)) {
          for (n = e.child = t.child, a = 0; n !== null;)
            ((a = a | n.lanes | n.childLanes), (n = n.sibling));
          n = a & ~u;
        } else ((n = 0), (e.child = null));
        return z0(t, e, u, l, n);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && ti(e, u !== null ? u.cachePool : null),
          u !== null ? Cr(e, u) : io(),
          Or(e));
      else
        return (
          (n = e.lanes = 536870912),
          z0(t, e, u !== null ? u.baseLanes | l : l, l, n)
        );
    } else
      u !== null
        ? (ti(e, u.cachePool), Cr(e, u), Yl(), (e.memoizedState = null))
        : (t !== null && ti(e, null), io(), Yl());
    return ($t(t, e, a, l), e.child);
  }
  function Wa(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function z0(t, e, l, n, a) {
    var u = to();
    return (
      (u = u === null ? null : { parent: Zt._currentValue, pool: u }),
      (e.memoizedState = { baseLanes: l, cachePool: u }),
      t !== null && ti(e, null),
      io(),
      Or(e),
      t !== null && dn(t, e, n, !0),
      (e.childLanes = a),
      null
    );
  }
  function yi(t, e) {
    return (
      (e = pi({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function R0(t, e, l) {
    return (
      pn(e, t.child, null, l),
      (t = yi(e, e.pendingProps)),
      (t.flags |= 2),
      _e(e),
      (e.memoizedState = null),
      t
    );
  }
  function G1(t, e, l) {
    var n = e.pendingProps,
      a = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (pt) {
        if (n.mode === "hidden")
          return (
            (t = yi(e, n)),
            (e.lanes = 536870912),
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
            Wa(null, t)
          );
        if (
          (oo(e),
          (t = wt)
            ? ((t = em(t, Ye)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: zl !== null ? { id: We, overflow: Pe } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = dr(t)),
                (l.return = e),
                (e.child = l),
                (It = e),
                (wt = null)))
            : (t = null),
          t === null)
        )
          throw Cl(e);
        return ((e.lanes = 536870912), null);
      }
      return yi(e, n);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var o = u.dehydrated;
      if ((oo(e), a))
        if (e.flags & 256) ((e.flags &= -257), (e = R0(t, e, l)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(s(558));
      else if (
        (Jt || dn(t, e, l, !1), (a = (l & t.childLanes) !== 0), Jt || a)
      ) {
        if (Hl.current === null) {
          if (
            ((n = Bt),
            n !== null && ((o = gf(n, l)), o !== 0 && o !== u.retryLane))
          )
            throw ((u.retryLane = o), on(t, o), Ee(n, t, o), Co);
          wi();
        }
        e = R0(t, e, l);
      } else
        ((t = u.treeContext),
          (wt = Le(o.nextSibling)),
          (It = e),
          (pt = !0),
          (Rl = null),
          (Ye = !1),
          t !== null && gr(e, t),
          (e = yi(e, n)),
          (e.flags |= 134221824));
      return e;
    }
    return (
      (t = ml(t.child, { mode: n.mode, children: n.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Wn(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(s(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Oo(t, e, l, n, a) {
    return (
      mn(e),
      (l = ro(t, e, l, n, void 0, a)),
      (n = mo()),
      t !== null && !Jt
        ? (ho(t, e, a), bl(t, e, a))
        : (pt && n && $u(e), (e.flags |= 1), $t(t, e, l, a), e.child)
    );
  }
  function C0(t, e, l, n, a, u) {
    return (
      mn(e),
      (e.updateQueue = null),
      (l = Ur(e, n, l, a)),
      Dr(t),
      (n = mo()),
      t !== null && !Jt
        ? (ho(t, e, u), bl(t, e, u))
        : (pt && n && $u(e), (e.flags |= 1), $t(t, e, l, u), e.child)
    );
  }
  function O0(t, e, l, n, a) {
    if ((mn(e), e.stateNode === null)) {
      var u = Vn,
        o = l.contextType;
      (typeof o == "object" && o !== null && (u = ne(o)),
        (u = new l(n, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = zo),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = n),
        (u.state = e.memoizedState),
        (u.refs = {}),
        lo(e),
        (o = l.contextType),
        (u.context = typeof o == "object" && o !== null ? ne(o) : Vn),
        (u.state = e.memoizedState),
        (o = l.getDerivedStateFromProps),
        typeof o == "function" && (_o(e, l, o, n), (u.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((o = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          o !== u.state && zo.enqueueReplaceState(u, u.state, null),
          Ja(e, n, u, a),
          Ka(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (n = !0));
    } else if (t === null) {
      u = e.stateNode;
      var f = e.memoizedProps,
        S = Sn(l, f);
      u.props = S;
      var _ = u.context,
        j = l.contextType;
      ((o = Vn), typeof j == "object" && j !== null && (o = ne(j)));
      var Q = l.getDerivedStateFromProps;
      ((j =
        typeof Q == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (f = e.pendingProps !== f),
        j ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((f || _ !== o) && y0(e, u, n, o)),
        (Ul = !1));
      var N = e.memoizedState;
      ((u.state = N),
        Ja(e, n, u, a),
        Ka(),
        (_ = e.memoizedState),
        f || N !== _ || Ul
          ? (typeof Q == "function" && (_o(e, l, Q, n), (_ = e.memoizedState)),
            (S = Ul || v0(e, l, S, n, N, _, o))
              ? (j ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = n),
                (e.memoizedState = _)),
            (u.props = n),
            (u.state = _),
            (u.context = o),
            (n = S))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (n = !1)));
    } else {
      ((u = e.stateNode),
        no(t, e),
        (o = e.memoizedProps),
        (j = Sn(l, o)),
        (u.props = j),
        (Q = e.pendingProps),
        (N = u.context),
        (_ = l.contextType),
        (S = Vn),
        typeof _ == "object" && _ !== null && (S = ne(_)),
        (f = l.getDerivedStateFromProps),
        (_ =
          typeof f == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((o !== Q || N !== S) && y0(e, u, n, S)),
        (Ul = !1),
        (N = e.memoizedState),
        (u.state = N),
        Ja(e, n, u, a),
        Ka());
      var O = e.memoizedState;
      o !== Q ||
      N !== O ||
      Ul ||
      (t !== null && t.dependencies !== null && Wu(t.dependencies))
        ? (typeof f == "function" && (_o(e, l, f, n), (O = e.memoizedState)),
          (j =
            Ul ||
            v0(e, l, j, n, N, O, S) ||
            (t !== null && t.dependencies !== null && Wu(t.dependencies)))
            ? (_ ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(n, O, S),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(n, O, S)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (o === t.memoizedProps && N === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (o === t.memoizedProps && N === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = n),
              (e.memoizedState = O)),
          (u.props = n),
          (u.state = O),
          (u.context = S),
          (n = j))
        : (typeof u.componentDidUpdate != "function" ||
            (o === t.memoizedProps && N === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (o === t.memoizedProps && N === t.memoizedState) ||
            (e.flags |= 1024),
          (n = !1));
    }
    return (
      (u = n),
      Wn(t, e),
      (n = (e.flags & 128) !== 0),
      u || n
        ? ((u = e.stateNode),
          (l =
            n && typeof l.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (e.flags |= 1),
          t !== null && n
            ? ((e.child = pn(e, t.child, null, a)),
              (e.child = pn(e, null, l, a)))
            : $t(t, e, l, a),
          (e.memoizedState = u.state),
          (t = e.child))
        : (t = bl(t, e, a)),
      t
    );
  }
  function D0(t, e, l, n) {
    return (fn(), (e.flags |= 256), $t(t, e, l, n), e.child);
  }
  var Do = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Uo(t) {
    return { baseLanes: t, cachePool: Er() };
  }
  function jo(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= Ce), t);
  }
  function U0(t, e, l) {
    var n = e.pendingProps,
      a = !1,
      u = (e.flags & 128) !== 0,
      o;
    if (
      ((o = u) ||
        (o =
          t !== null && t.memoizedState === null ? !1 : (ue.current & 2) !== 0),
      o && ((a = !0), (e.flags &= -129)),
      (o = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (pt) {
        if (
          (a ? wl(e) : Yl(),
          (t = wt)
            ? ((t = em(t, Ye)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: zl !== null ? { id: We, overflow: Pe } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = dr(t)),
                (l.return = e),
                (e.child = l),
                (It = e),
                (wt = null)))
            : (t = null),
          t === null)
        )
          throw Cl(e);
        return (Us(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      return (
        (u = n.children),
        (n = n.fallback),
        a
          ? (Yl(),
            (a = e.mode),
            (u = pi({ mode: "hidden", children: u }, a)),
            (n = sn(n, a, l, null)),
            (u.return = e),
            (n.return = e),
            (u.sibling = n),
            (e.child = u),
            (n = e.child),
            (n.memoizedState = Uo(l)),
            (n.childLanes = jo(t, o, l)),
            (e.memoizedState = Do),
            Wa(null, n))
          : (wl(e), Bo(e, u))
      );
    }
    var f = t.memoizedState;
    if (f !== null) {
      var S = f.dehydrated;
      if (S !== null) return V1(t, e, u, o, n, S, f, l);
    }
    return a
      ? (Yl(),
        (a = n.fallback),
        (u = e.mode),
        (f = t.child),
        (S = f.sibling),
        (n = ml(f, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = f.subtreeFlags & 1206910976),
        S !== null ? (a = ml(S, a)) : ((a = sn(a, u, l, null)), (a.flags |= 2)),
        (a.return = e),
        (n.return = e),
        (n.sibling = a),
        (e.child = n),
        Wa(null, n),
        (n = e.child),
        (a = t.child.memoizedState),
        a === null
          ? (a = Uo(l))
          : ((u = a.cachePool),
            u !== null
              ? ((f = Zt._currentValue),
                (u = u.parent !== f ? { parent: f, pool: f } : u))
              : (u = Er()),
            (a = { baseLanes: a.baseLanes | l, cachePool: u })),
        (n.memoizedState = a),
        (n.childLanes = jo(t, o, l)),
        (e.memoizedState = Do),
        Wa(t.child, n))
      : (wl(e),
        (l = t.child),
        (t = l.sibling),
        (l = ml(l, { mode: "visible", children: n.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((o = e.deletions),
          o === null ? ((e.deletions = [t]), (e.flags |= 16)) : o.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function Bo(t, e) {
    return (
      (e = pi({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function pi(t, e) {
    return ((t = ye(22, t, null, e)), (t.lanes = 0), t);
  }
  function bi(t, e, l) {
    return (
      pn(e, t.child, null, l),
      (t = Bo(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function V1(t, e, l, n, a, u, o, f) {
    if (l)
      return e.flags & 256
        ? (wl(e), (e.flags &= -257), bi(t, e, f))
        : e.memoizedState !== null
          ? (Yl(), (e.child = t.child), (e.flags |= 128), null)
          : (Yl(),
            (u = a.fallback),
            (o = e.mode),
            (a = pi({ mode: "visible", children: a.children }, o)),
            (u = sn(u, o, f, null)),
            (u.flags |= 2),
            (a.return = e),
            (u.return = e),
            (a.sibling = u),
            (e.child = a),
            pn(e, t.child, null, f),
            (a = e.child),
            (a.memoizedState = Uo(f)),
            (a.childLanes = jo(t, n, f)),
            (e.memoizedState = Do),
            Wa(null, a));
    if ((wl(e), Us(u))) {
      if (((n = u.nextSibling && u.nextSibling.dataset), n)) var S = n.dgst;
      return (
        (n = S),
        n !== "" &&
          ((a = Error(s(419))),
          (a.stack = ""),
          (a.digest = n),
          La({ value: a, source: null, stack: null })),
        bi(t, e, f)
      );
    }
    if ((Jt || dn(t, e, f, !1), (n = (f & t.childLanes) !== 0), Jt || n)) {
      if (Hl.current !== null) return bi(t, e, f);
      if (
        ((n = Bt), n !== null && ((a = gf(n, f)), a !== 0 && a !== o.retryLane))
      )
        throw ((o.retryLane = a), on(t, a), Ee(n, t, a), Co);
      return (Ds(u) || wi(), bi(t, e, f));
    }
    return Ds(u)
      ? ((e.flags |= 192), (e.child = t.child), null)
      : ((t = o.treeContext),
        (wt = Le(u.nextSibling)),
        (It = e),
        (pt = !0),
        (Rl = null),
        (Ye = !1),
        t !== null && gr(e, t),
        (e = Bo(e, a.children)),
        (e.flags |= 134221824),
        e);
  }
  function j0(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    (n !== null && (n.lanes |= e), Iu(t.return, e, l));
  }
  function B0(t) {
    for (var e = null; t !== null;) {
      var l = t.alternate;
      (l !== null && ii(l) === null && (e = t), (t = t.sibling));
    }
    return e;
  }
  function Si(t, e, l, n, a, u) {
    var o = t.memoizedState;
    o === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: l,
          tailMode: a,
          treeForkCount: u,
        })
      : ((o.isBackwards = e),
        (o.rendering = null),
        (o.renderingStartTime = 0),
        (o.last = n),
        (o.tail = l),
        (o.tailMode = a),
        (o.treeForkCount = u));
  }
  function Ho(t) {
    var e = t.child;
    for (t.child = null; e !== null;) {
      var l = e.sibling;
      ((e.sibling = t.child), (t.child = e), (e = l));
    }
  }
  function wo(t, e, l) {
    var n = e.pendingProps,
      a = n.revealOrder,
      u = n.tail;
    n = n.children;
    var o = ue.current;
    if (e.flags & 128) return (Fa(e, o), null);
    var f = (o & 2) !== 0;
    if (
      (f ? ((o = (o & 1) | 2), (e.flags |= 128)) : (o &= 1),
      Fa(e, o),
      a === "backwards" && t !== null
        ? (Ho(t), $t(t, e, n, l), Ho(t))
        : $t(t, e, n, l),
      (n = pt ? qa : 0),
      !f && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && j0(t, l, e);
        else if (t.tag === 19) j0(t, l, e);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (a) {
      case "backwards":
        ((l = B0(e.child)),
          l === null
            ? ((a = e.child), (e.child = null))
            : ((a = l.sibling), (l.sibling = null), Ho(e)),
          Si(e, !0, a, null, u, n));
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null;) {
          if (((t = a.alternate), t !== null && ii(t) === null)) {
            e.child = a;
            break;
          }
          ((t = a.sibling), (a.sibling = l), (l = a), (a = t));
        }
        Si(e, !0, l, null, u, n);
        break;
      case "together":
        Si(e, !1, null, null, void 0, n);
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        ((l = B0(e.child)),
          l === null
            ? ((a = e.child), (e.child = null))
            : ((a = l.sibling), (l.sibling = null)),
          Si(e, !1, a, l, u, n));
    }
    return e.child;
  }
  function H0(t, e, l) {
    var n = e.pendingProps;
    return (Ol(e, e.type, n.value), $t(t, e, n.children, l), e.child);
  }
  function bl(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Vl |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((dn(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(s(153));
    if (e.child !== null) {
      for (
        t = e.child, l = ml(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = ml(t, t.pendingProps)),
          (l.return = e));
      l.sibling = null;
    }
    return e.child;
  }
  function Yo(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Wu(t)));
  }
  function X1(t, e, l) {
    switch (e.tag) {
      case 3:
        (Nu(e, e.stateNode.containerInfo),
          Ol(e, Zt, t.memoizedState.cache),
          fn());
        break;
      case 27:
      case 5:
        fc(e);
        break;
      case 4:
        Nu(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ol(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), oo(e), null);
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null) return (wl(e), (e.flags |= 128), null);
          n = dn(t, e, l, !1);
          var a = e.child.childLanes;
          return n || (l & a) !== 0
            ? U0(t, e, l)
            : (wl(e), (t = bl(t, e, l)), t !== null ? t.sibling : null);
        }
        wl(e);
        break;
      case 19:
        if (e.flags & 128) return wo(t, e, l);
        if (
          ((a = (t.flags & 128) !== 0),
          (n = (l & e.childLanes) !== 0),
          n || (dn(t, e, l, !1), (n = (l & e.childLanes) !== 0)),
          a)
        ) {
          if (n) return wo(t, e, l);
          e.flags |= 128;
        }
        if (
          ((a = e.memoizedState),
          a !== null &&
            ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
          Fa(e, ue.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), _0(t, e, l, e.pendingProps));
      case 24:
        Ol(e, Zt, t.memoizedState.cache);
    }
    return bl(t, e, l);
  }
  function w0(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Jt = !0;
      else {
        if (!Yo(t, l) && (e.flags & 128) === 0) return ((Jt = !1), X1(t, e, l));
        Jt = (t.flags & 131072) !== 0;
      }
    else ((Jt = !1), pt && (e.flags & 1048576) !== 0 && hr(e, qa, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (((t = vn(e.elementType)), (e.type = t), typeof t == "function"))
            Qc(t)
              ? ((n = Sn(t, n)), (e.tag = 1), (e = O0(null, e, t, n, l)))
              : ((e.tag = 0), (e = Oo(null, e, t, n, l)));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === w) {
                ((e.tag = 11), (e = x0(null, e, t, n, l)));
                break t;
              } else if (a === dt) {
                ((e.tag = 14), (e = N0(null, e, t, n, l)));
                break t;
              } else if (a === D) {
                ((e.tag = 10), (e.type = t), (e = H0(null, e, l)));
                break t;
              }
            }
            throw ((e = Nt(t) || t), Error(s(306, e, "")));
          }
        }
        return e;
      case 0:
        return Oo(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((n = e.type), (a = Sn(n, e.pendingProps)), O0(t, e, n, a, l));
      case 3:
        t: {
          if ((Nu(e, e.stateNode.containerInfo), t === null))
            throw Error(s(387));
          n = e.pendingProps;
          var u = e.memoizedState;
          ((a = u.element), no(t, e), Ja(e, n, null, l));
          var o = e.memoizedState;
          if (
            ((n = o.cache),
            Ol(e, Zt, n),
            n !== u.cache && Ic(e, [Zt], l, !0),
            Ka(),
            (n = o.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: n, isDehydrated: !1, cache: o.cache }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              e = D0(t, e, n, l);
              break t;
            } else if (n !== a) {
              ((a = Be(Error(s(424)), e)), La(a), (e = D0(t, e, n, l)));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  wt = Le(t.firstChild),
                  It = e,
                  pt = !0,
                  Rl = null,
                  Ye = !0,
                  l = _r(e, null, n, l),
                  e.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 134221824), (l = l.sibling));
          else {
            if ((fn(), n === a)) {
              e = bl(t, e, l);
              break t;
            }
            $t(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          Wn(t, e),
          t === null
            ? (l = om(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : pt || (e.stateNode = Gd(e.type, e.pendingProps, Al.current, e))
            : (e.memoizedState = om(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          fc(e),
          t === null &&
            pt &&
            ((n = e.stateNode = am(e.type, e.pendingProps, Al.current)),
            (It = e),
            (Ye = !0),
            (a = wt),
            Kl(e.type) ? ((js = a), (wt = Le(n.firstChild))) : (wt = a)),
          $t(t, e, e.pendingProps.children, l),
          Wn(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            pt &&
            ((a = n = wt) &&
              ((n = wg(n, e.type, e.pendingProps, Ye)),
              n !== null
                ? ((e.stateNode = n),
                  (It = e),
                  (wt = Le(n.firstChild)),
                  (Ye = !1),
                  (a = !0))
                : (a = !1)),
            a || Cl(e)),
          fc(e),
          (a = e.type),
          (u = e.pendingProps),
          (o = t !== null ? t.memoizedProps : null),
          (n = u.children),
          Ns(a, u) ? (n = null) : o !== null && Ns(a, o) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((a = ro(t, e, D1, null, null, l)), (va._currentValue = a)),
          Wn(t, e),
          $t(t, e, n, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            pt &&
            ((t = l = wt) &&
              ((l = Yg(l, e.pendingProps, Ye)),
              l !== null
                ? ((e.stateNode = l), (It = e), (wt = null), (t = !0))
                : (t = !1)),
            t || Cl(e)),
          null
        );
      case 13:
        return U0(t, e, l);
      case 4:
        return (
          Nu(e, e.stateNode.containerInfo),
          (n = e.pendingProps),
          t === null ? (e.child = pn(e, null, n, l)) : $t(t, e, n, l),
          e.child
        );
      case 11:
        return x0(t, e, e.type, e.pendingProps, l);
      case 7:
        return ((n = e.pendingProps), Wn(t, e), $t(t, e, n, l), e.child);
      case 8:
        return ($t(t, e, e.pendingProps.children, l), e.child);
      case 12:
        return ($t(t, e, e.pendingProps.children, l), e.child);
      case 10:
        return H0(t, e, l);
      case 9:
        return (
          (a = e.type._context),
          (n = e.pendingProps.children),
          mn(e),
          (a = ne(a)),
          (n = n(a)),
          (e.flags |= 1),
          $t(t, e, n, l),
          e.child
        );
      case 14:
        return N0(t, e, e.type, e.pendingProps, l);
      case 15:
        return M0(t, e, e.type, e.pendingProps, l);
      case 19:
        return wo(t, e, l);
      case 31:
        return G1(t, e, l);
      case 22:
        return _0(t, e, l, e.pendingProps);
      case 24:
        return (
          mn(e),
          (n = ne(Zt)),
          t === null
            ? ((a = to()),
              a === null &&
                ((a = Bt),
                (u = Wc()),
                (a.pooledCache = u),
                u.refCount++,
                u !== null && (a.pooledCacheLanes |= l),
                (a = u)),
              (e.memoizedState = { parent: n, cache: a }),
              lo(e),
              Ol(e, Zt, a))
            : ((t.lanes & l) !== 0 && (no(t, e), Ja(e, null, null, l), Ka()),
              (a = t.memoizedState),
              (u = e.memoizedState),
              a.parent !== n
                ? ((a = { parent: n, cache: n }),
                  (e.memoizedState = a),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = a),
                  Ol(e, Zt, n))
                : ((n = u.cache),
                  Ol(e, Zt, n),
                  n !== a.cache && Ic(e, [Zt], l, !0))),
          $t(t, e, e.pendingProps.children, l),
          e.child
        );
      case 30:
        return (
          e.stateNode === null &&
            (e.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
          (n = e.pendingProps),
          n.name != null && n.name !== "auto"
            ? (e.flags |= t === null ? 18882560 : 18874368)
            : pt && $u(e),
          t !== null && t.memoizedProps.name !== n.name
            ? (e.flags |= 4194816)
            : Wn(t, e),
          $t(t, e, n.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(s(156, e.tag));
  }
  function Sl(t) {
    t.flags |= 4;
  }
  function qo(t, e, l, n, a) {
    var u;
    if (
      ((u = (t.mode & 32) !== 0) &&
        (u =
          l === null
            ? dm(e, n)
            : dm(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)),
      u)
    ) {
      if (((t.flags |= 16777216), (a & 335544128) === a))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (pd()) t.flags |= 8192;
        else throw ((yn = li), eo);
    } else t.flags &= -16777217;
  }
  function Y0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !mm(e)))
      if (pd()) t.flags |= 8192;
      else throw ((yn = li), eo);
  }
  function Ei(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? df() : 536870912), (t.lanes |= e), (na |= e)));
  }
  function Pa(t, e) {
    if (!pt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, n = null; l !== null;)
            (l.alternate !== null && (n = l), (l = l.sibling));
          n === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (n.sibling = null);
          break;
        default:
          for (e = t.tail, l = null; e !== null;)
            (e.alternate !== null && (l = e), (e = e.sibling));
          l === null ? (t.tail = null) : (l.sibling = null);
      }
  }
  function Yt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      n = 0;
    if (e)
      for (var a = t.child; a !== null;)
        ((l |= a.lanes | a.childLanes),
          (n |= a.subtreeFlags & 1206910976),
          (n |= a.flags & 1206910976),
          (a.return = t),
          (a = a.sibling));
    else
      for (a = t.child; a !== null;)
        ((l |= a.lanes | a.childLanes),
          (n |= a.subtreeFlags),
          (n |= a.flags),
          (a.return = t),
          (a = a.sibling));
    return ((t.subtreeFlags |= n), (t.childLanes = l), e);
  }
  function Q1(t, e, l) {
    var n = e.pendingProps;
    switch ((Jc(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Yt(e), null);
      case 1:
        return (Yt(e), null);
      case 3:
        return (
          (l = e.stateNode),
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          vl(Zt),
          Rn(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (Zn(e)
              ? Sl(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), $c())),
          Yt(e),
          null
        );
      case 26:
        var a = e.type,
          u = e.memoizedState;
        return (
          t === null
            ? (Sl(e),
              u !== null ? (Yt(e), Y0(e, u)) : (Yt(e), qo(e, a, null, n, l)))
            : u
              ? u !== t.memoizedState
                ? (Sl(e), Yt(e), Y0(e, u))
                : (Yt(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== n && Sl(e),
                Yt(e),
                qo(e, a, t, n, l)),
          null
        );
      case 27:
        if (
          (Mu(e),
          (l = Al.current),
          (a = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== n && Sl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(s(166));
            return (Yt(e), (e.subtreeFlags &= -33554433), null);
          }
          ((t = ke.current),
            Zn(e) ? vr(e) : ((t = am(a, n, l)), (e.stateNode = t), Sl(e)));
        }
        return (Yt(e), (e.subtreeFlags &= -33554433), null);
      case 5:
        if ((Mu(e), (a = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== n && Sl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(s(166));
            return (Yt(e), (e.subtreeFlags &= -33554433), null);
          }
          if (((u = ke.current), Zn(e))) vr(e);
          else {
            var o = fu(Al.current);
            switch (u) {
              case 1:
                u = o.createElementNS("http://www.w3.org/2000/svg", a);
                break;
              case 2:
                u = o.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                break;
              default:
                switch (a) {
                  case "svg":
                    u = o.createElementNS("http://www.w3.org/2000/svg", a);
                    break;
                  case "math":
                    u = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a,
                    );
                    break;
                  case "script":
                    ((u = o.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof n.is == "string"
                        ? o.createElement("select", { is: n.is })
                        : o.createElement("select")),
                      n.multiple
                        ? (u.multiple = !0)
                        : n.size && (u.size = n.size));
                    break;
                  default:
                    u =
                      typeof n.is == "string"
                        ? o.createElement(a, { is: n.is })
                        : o.createElement(a);
                }
            }
            ((u[le] = e), (u[ve] = n));
            t: for (o = e.child; o !== null;) {
              if (o.tag === 5 || o.tag === 6) u.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                ((o.child.return = o), (o = o.child));
                continue;
              }
              if (o === e) break t;
              for (; o.sibling === null;) {
                if (o.return === null || o.return === e) break t;
                o = o.return;
              }
              ((o.sibling.return = o.return), (o = o.sibling));
            }
            e.stateNode = u;
            t: switch ((ce(u, a, n), a)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && Sl(e);
          }
        }
        return (
          Yt(e),
          (e.subtreeFlags &= -33554433),
          qo(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && Sl(e);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(s(166));
          if (((t = Al.current), Zn(e))) {
            if (
              ((t = e.stateNode),
              (l = e.memoizedProps),
              (n = null),
              (a = It),
              a !== null)
            )
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            ((t[le] = e),
              (t = !!(
                t.nodeValue === l ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                wd(t.nodeValue, l)
              )),
              t || Cl(e, !0));
          } else
            ((t = fu(t).createTextNode(n)), (t[le] = e), (e.stateNode = t));
        }
        return (Yt(e), null);
      case 31:
        if (((l = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((n = Zn(e)), l !== null)) {
            if (t === null) {
              if (!n) throw Error(s(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(s(557));
              t[le] = e;
            } else
              (fn(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (Yt(e), (t = !1));
          } else
            ((l = $c()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = l),
              (t = !0));
          if (!t) return e.flags & 256 ? (_e(e), e) : (_e(e), null);
          if ((e.flags & 128) !== 0) throw Error(s(558));
        }
        return (Yt(e), null);
      case 13:
        if (
          ((n = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((a = Zn(e)), n !== null && n.dehydrated !== null)) {
            if (t === null) {
              if (!a) throw Error(s(318));
              if (
                ((a = e.memoizedState),
                (a = a !== null ? a.dehydrated : null),
                !a)
              )
                throw Error(s(317));
              a[le] = e;
            } else
              (fn(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (Yt(e), (a = !1));
          } else
            ((a = $c()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = a),
              (a = !0));
          if (!a) return e.flags & 256 ? (_e(e), e) : (_e(e), null);
        }
        return (
          _e(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = l), e)
            : ((l = n !== null),
              (t = t !== null && t.memoizedState !== null),
              l &&
                ((n = e.child),
                (a = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (a = n.alternate.memoizedState.cachePool.pool),
                (u = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (u = n.memoizedState.cachePool.pool),
                u !== a && (n.flags |= 2048)),
              l !== t && l && (e.child.flags |= 8192),
              Ei(e, e.updateQueue),
              Yt(e),
              null)
        );
      case 4:
        return (
          Rn(),
          t === null && Ss(e.stateNode.containerInfo),
          (e.flags |= 67108864),
          Yt(e),
          null
        );
      case 10:
        return (vl(e.type), Yt(e), null);
      case 19:
        if ((so(e), (n = e.memoizedState), n === null)) return (Yt(e), null);
        if (((a = (e.flags & 128) !== 0), (u = n.rendering), u === null))
          if (a) Pa(n, !1);
          else {
            if (Xt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((u = ii(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      Pa(n, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      Ei(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (rr(l, t), (l = l.sibling));
                  return (
                    Fa(e, (ue.current & 1) | 2),
                    pt && hl(e, n.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            n.tail !== null &&
              Te() > Ui &&
              ((e.flags |= 128), (a = !0), Pa(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!a)
            if (((t = ii(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (a = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Ei(e, t),
                Pa(n, !0),
                n.tail === null &&
                  n.tailMode !== "collapsed" &&
                  n.tailMode !== "visible" &&
                  !u.alternate &&
                  !pt)
              )
                return (Yt(e), null);
            } else
              2 * Te() - n.renderingStartTime > Ui &&
                l !== 536870912 &&
                ((e.flags |= 128), (a = !0), Pa(n, !1), (e.lanes = 4194304));
          n.isBackwards
            ? ((u.sibling = e.child), (e.child = u))
            : ((t = n.last),
              t !== null ? (t.sibling = u) : (e.child = u),
              (n.last = u));
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (l = t; l !== null;) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return (
            (n.rendering = t),
            (n.tail = t.sibling),
            (n.renderingStartTime = Te()),
            (t.sibling = null),
            (u = ue.current),
            (u = a ? (u & 1) | 2 : u & 1),
            n.tailMode === "visible" || n.tailMode === "collapsed" || !l || pt
              ? Fa(e, u)
              : ((l = u), Ht(ae, e), Ht(ue, l), fe === null && (fe = e)),
            pt && hl(e, n.treeForkCount),
            t
          );
        }
        return (Yt(e), null);
      case 22:
      case 23:
        return (
          _e(e),
          co(),
          (n = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== n && (e.flags |= 8192)
            : n && (e.flags |= 8192),
          n
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (Yt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : Yt(e),
          (l = e.updateQueue),
          l !== null && Ei(e, l.retryQueue),
          (l = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (l = t.memoizedState.cachePool.pool),
          (n = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (n = e.memoizedState.cachePool.pool),
          n !== l && (e.flags |= 2048),
          t !== null && ee(gn),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          vl(Zt),
          Yt(e),
          null
        );
      case 25:
        return null;
      case 30:
        return ((e.flags |= 33554432), Yt(e), null);
    }
    throw Error(s(156, e.tag));
  }
  function Z1(t, e) {
    switch ((Jc(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          vl(Zt),
          Rn(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Mu(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((_e(e), e.alternate === null)) throw Error(s(340));
          fn();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (_e(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(s(340));
          fn();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (
          so(e),
          (t = e.flags),
          t & 65536
            ? ((e.flags = (t & -65537) | 128),
              (t = e.memoizedState),
              t !== null && ((t.rendering = null), (t.tail = null)),
              (e.flags |= 4),
              e)
            : null
        );
      case 4:
        return (Rn(), null);
      case 10:
        return (vl(e.type), null);
      case 22:
      case 23:
        return (
          _e(e),
          co(),
          t !== null && ee(gn),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (vl(Zt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function q0(t, e) {
    switch ((Jc(e), e.tag)) {
      case 3:
        (vl(Zt), Rn());
        break;
      case 26:
      case 27:
      case 5:
        Mu(e);
        break;
      case 4:
        Rn();
        break;
      case 31:
        e.memoizedState !== null && _e(e);
        break;
      case 13:
        _e(e);
        break;
      case 19:
        so(e);
        break;
      case 10:
        vl(e.type);
        break;
      case 22:
      case 23:
        (_e(e), co(), t !== null && ee(gn));
        break;
      case 24:
        vl(Zt);
    }
  }
  function tu(t, e) {
    try {
      var l = e.updateQueue,
        n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        l = a;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var u = l.create,
              o = l.inst;
            ((n = u()), (o.destroy = n));
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (f) {
      Dt(e, e.return, f);
    }
  }
  function ql(t, e, l) {
    try {
      var n = e.updateQueue,
        a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & t) === t) {
            var o = n.inst,
              f = o.destroy;
            if (f !== void 0) {
              ((o.destroy = void 0), (a = e));
              var S = l,
                _ = f;
              try {
                _();
              } catch (j) {
                Dt(a, S, j);
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (j) {
      Dt(e, e.return, j);
    }
  }
  function L0(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Rr(e, l);
      } catch (n) {
        Dt(t, t.return, n);
      }
    }
  }
  function G0(t, e, l) {
    ((l.props = Sn(t.type, t.memoizedProps)), (l.state = t.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (n) {
      Dt(t, e, n);
    }
  }
  function tl(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var a = t.stateNode,
              u = rl(t.memoizedProps, a);
            ((a.ref === null || a.ref.name !== u) && (a.ref = Fd(u)),
              (n = a.ref));
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new De(t);
              (r(t.child, !1, Bg, o, void 0, void 0), (t.stateNode = o));
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(n)) : (l.current = n);
      }
    } catch (f) {
      Dt(t, e, f);
    }
  }
  function ie(t, e) {
    var l = t.ref,
      n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          Dt(t, e, a);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          Dt(t, e, a);
        }
      else l.current = null;
  }
  function Ti(t, e) {
    if (
      (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
      t.alternate === null &&
      e !== null
    )
      for (var l = 0; l < e.length; l++) tm(t.stateNode, e[l]);
  }
  function V0(t) {
    for (
      var e = t.return;
      e !== null && (Go(e) && tm(t.stateNode, e.stateNode), !Lo(e));
    )
      e = e.return;
  }
  function eu(t) {
    for (
      var e = t.return;
      e !== null && (Go(e) && Hg(t.stateNode, e.stateNode), !Lo(e));
    )
      e = e.return;
  }
  function Lo(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Go(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Vo(t) {
    var e = t.type,
      l = t.memoizedProps,
      n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? (n.src = l.src) : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (a) {
      Dt(t, t.return, a);
    }
  }
  function Xo(t, e, l) {
    try {
      var n = t.stateNode;
      (yg(n, t.type, l, e), (n[ve] = e));
    } catch (a) {
      Dt(t, t.return, a);
    }
  }
  function X0(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Kl(t.type)) ||
      t.tag === 4
    );
  }
  function Qo(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || X0(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && Kl(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Zo(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((a = t.stateNode),
        e
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(a, e)
          : ((e =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            e.appendChild(a),
            (l = l._reactRootContainer),
            l != null || e.onclick !== null || (e.onclick = Ie)),
        Ti(t, n),
        (_t = !0));
    else if (
      a !== 4 &&
      (a === 27 &&
        (Ti(t, n), (n = null), Kl(t.type) && ((l = t.stateNode), (e = null))),
      (t = t.child),
      t !== null)
    )
      for (Zo(t, e, l, n), t = t.sibling; t !== null;)
        (Zo(t, e, l, n), (t = t.sibling));
  }
  function Ai(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((a = t.stateNode),
        e ? l.insertBefore(a, e) : l.appendChild(a),
        Ti(t, n),
        (_t = !0));
    else if (
      a !== 4 &&
      (a === 27 && (Ti(t, n), (n = null), Kl(t.type) && (l = t.stateNode)),
      (t = t.child),
      t !== null)
    )
      for (Ai(t, e, l, n), t = t.sibling; t !== null;)
        (Ai(t, e, l, n), (t = t.sibling));
  }
  function Q0(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var n = t.type, a = e.attributes; a.length;)
        e.removeAttributeNode(a[0]);
      (ce(e, n, l), (e[le] = t), (e[ve] = l));
    } catch (u) {
      Dt(t, t.return, u);
    }
  }
  var xi = !1,
    ze = null;
  function Z0(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (xi = !0);
  }
  var el = null;
  function K0() {
    var t = el;
    return ((el = null), t);
  }
  var pe = 0;
  function Pn(t, e, l, n, a) {
    return ((pe = 0), J0(t.child, e, l, n, a));
  }
  function J0(t, e, l, n, a) {
    for (var u = !1; t !== null;) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var f = zs(o);
          (n.push(f), f.view && (u = !0));
        } else u || (zs(o).view && (u = !0));
        ((xi = !0), Kd(o, pe === 0 ? e : e + "_" + pe, l), pe++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && a) || (J0(t.child, e, l, n, a) && (u = !0)));
      t = t.sibling;
    }
    return u;
  }
  function ll(t, e) {
    for (; t !== null;)
      (t.tag === 5
        ? Jd(t.stateNode, t.memoizedProps)
        : (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && e) || ll(t.child, e)),
        (t = t.sibling));
  }
  function Ni(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (
          (t.tag !== 22 || t.memoizedState === null) &&
          (Ni(t),
          t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
        ) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto") throw Error(s(544));
          var l = e.name;
          ((e = dl(e.default, e.share)),
            e !== "none" && (Pn(t, l, e, null, !1) || ll(t.child, !1)));
        }
        t = t.sibling;
      }
  }
  function Ko(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode,
        n = t.memoizedProps,
        a = rl(n, l),
        u = dl(n.default, l.paired ? n.share : n.enter);
      u !== "none"
        ? Pn(t, a, u, null, !1)
          ? (Ni(t), l.paired || e || ca(t, n.onEnter))
          : ll(t.child, !1)
        : Ni(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Ko(t, e), (t = t.sibling));
    else Ni(t);
  }
  function Jo(t) {
    if (ze !== null && ze.size !== 0) {
      var e = ze;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps,
                n = l.name;
              if (n != null && n !== "auto") {
                var a = e.get(n);
                if (a !== void 0) {
                  var u = dl(l.default, l.share);
                  if (
                    (u !== "none" &&
                      (Pn(t, n, u, null, !1)
                        ? ((u = t.stateNode),
                          (a.paired = u),
                          (u.paired = a),
                          ca(t, l.onShare))
                        : ll(t.child, !1)),
                    e.delete(n),
                    e.size === 0)
                  )
                    break;
                }
              }
            }
            Jo(t);
          }
          t = t.sibling;
        }
    }
  }
  function Fo(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps,
        l = rl(e, t.stateNode),
        n = ze !== null ? ze.get(l) : void 0,
        a = dl(e.default, n !== void 0 ? e.share : e.exit);
      (a !== "none" &&
        (Pn(t, l, a, null, !1)
          ? n !== void 0
            ? ((a = t.stateNode),
              (n.paired = a),
              (a.paired = n),
              ze.delete(l),
              ca(t, e.onShare))
            : ca(t, e.onExit)
          : ll(t.child, !1)),
        ze !== null && Jo(t));
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Fo(t), (t = t.sibling));
    else ze !== null && Jo(t);
  }
  function F0(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          l = rl(e, t.stateNode);
        ((e = dl(e.default, e.update)),
          (t.flags &= -5),
          e !== "none" && Pn(t, l, e, (t.memoizedState = []), !1));
      } else (t.subtreeFlags & 33554432) !== 0 && F0(t);
      t = t.sibling;
    }
  }
  function $o(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && ((e.paired = null), ll(t.child, !1));
          }
          $o(t);
        }
        t = t.sibling;
      }
  }
  function Mi(t) {
    if (t.tag === 30) ((t.stateNode.paired = null), ll(t.child, !1), $o(t));
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Mi(t), (t = t.sibling));
    else $o(t);
  }
  function $0(t) {
    for (t = t.child; t !== null;)
      (t.tag === 30
        ? ll(t.child, !1)
        : (t.subtreeFlags & 33554432) !== 0 && $0(t),
        (t = t.sibling));
  }
  function ko(t, e, l, n, a, u, o) {
    for (var f = !1; e !== null;) {
      if (e.tag === 5) {
        var S = e.stateNode;
        if (u !== null && pe < u.length) {
          var _ = u[pe],
            j = zs(S);
          (_.view || j.view) && (f = !0);
          var Q;
          if ((Q = (t.flags & 4) === 0))
            if (j.clip) Q = !0;
            else {
              Q = _.rect;
              var N = j.rect;
              Q =
                Q.y !== N.y ||
                Q.x !== N.x ||
                Q.height !== N.height ||
                Q.width !== N.width;
            }
          (Q && (t.flags |= 4),
            j.abs
              ? (j = !_.abs)
              : ((_ = _.rect),
                (j = j.rect),
                (j = _.height !== j.height || _.width !== j.width)),
            j && (t.flags |= 32));
        } else t.flags |= 32;
        ((t.flags & 4) !== 0 && Kd(S, pe === 0 ? l : l + "_" + pe, a),
          (f && (t.flags & 4) !== 0) ||
            (el === null && (el = []),
            el.push(S, pe === 0 ? n : n + "_" + pe, e.memoizedProps)),
          pe++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          (e.tag === 30 && o
            ? (t.flags |= e.flags & 32)
            : ko(t, e.child, l, n, a, u, o) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function k0(t, e) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var l = t.memoizedProps,
          n = t.stateNode,
          a = rl(l, n),
          u = dl(l.default, l.update),
          o;
        ((o = t.memoizedState), (t.memoizedState = null), (n = t));
        var f = t.child;
        ((pe = 0),
          (a = ko(n, f, a, a, u, o, !1)),
          (t.flags & 4) !== 0 && a && ca(t, l.onUpdate));
      } else (t.subtreeFlags & 33554432) !== 0 && k0(t);
      t = t.sibling;
    }
  }
  var Wt = !1,
    Ct = !1,
    nl = !1,
    Io = !1,
    I0 = typeof WeakSet == "function" ? WeakSet : Set,
    Pt = null,
    al = !1,
    lu = !1,
    _i = !1,
    Wo = !1;
  function K1(t, e, l) {
    if (((t = t.containerInfo), (As = ya), (t = er(t)), wc(t))) {
      if ("selectionStart" in t)
        var n = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          n = ((n = t.ownerDocument) && n.defaultView) || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var u = a.anchorOffset,
              o = a.focusNode;
            a = a.focusOffset;
            try {
              (n.nodeType, o.nodeType);
            } catch {
              n = null;
              break t;
            }
            var f = 0,
              S = -1,
              _ = -1,
              j = 0,
              Q = 0,
              N = t,
              O = null;
            e: for (;;) {
              for (
                var tt;
                N !== n || (u !== 0 && N.nodeType !== 3) || (S = f + u),
                  N !== o || (a !== 0 && N.nodeType !== 3) || (_ = f + a),
                  N.nodeType === 3 && (f += N.nodeValue.length),
                  (tt = N.firstChild) !== null;
              )
                ((O = N), (N = tt));
              for (;;) {
                if (N === t) break e;
                if (
                  (O === n && ++j === u && (S = f),
                  O === o && ++Q === a && (_ = f),
                  (tt = N.nextSibling) !== null)
                )
                  break;
                ((N = O), (O = N.parentNode));
              }
              N = tt;
            }
            n = S === -1 || _ === -1 ? null : { start: S, end: _ };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      xs = { focusedElem: t, selectionRange: n },
        ya = !1,
        l = (l & 335544064) === l,
        Pt = e,
        e = l ? 9270 : 1024;
      Pt !== null;
    ) {
      if (((t = Pt), l && ((n = t.deletions), n !== null)))
        for (u = 0; u < n.length; u++) l && Fo(n[u]);
      if (t.alternate === null && (t.flags & 2) !== 0) (l && Z0(t), zi(l));
      else {
        if (t.tag === 22) {
          if (((n = t.alternate), t.memoizedState !== null)) {
            (n !== null && n.memoizedState === null && l && Fo(n), zi(l));
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            (l && Z0(t), zi(l));
            continue;
          }
        }
        ((n = t.child),
          (t.subtreeFlags & e) !== 0 && n !== null
            ? ((n.return = t), (Pt = n))
            : (l && F0(t), zi(l)));
      }
    }
    ze = null;
  }
  function zi(t) {
    for (; Pt !== null;) {
      var e = Pt,
        l = t,
        n = e.alternate,
        a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && n !== null) {
            ((l = void 0), (a = n.memoizedProps), (n = n.memoizedState));
            var u = e.stateNode;
            try {
              var o = Sn(e.type, a);
              ((l = u.getSnapshotBeforeUpdate(o, n)),
                (u.__reactInternalSnapshotBeforeUpdate = l));
            } catch (f) {
              Dt(e, e.return, f);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (((n = e.stateNode.containerInfo), (l = n.nodeType), l === 9))
              Os(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Os(n);
                  break;
                default:
                  n.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l &&
            n !== null &&
            ((l = rl(n.memoizedProps, n.stateNode)),
            (a = e.memoizedProps),
            (a = dl(a.default, a.update)),
            a !== "none" && Pn(n, l, a, (n.memoizedState = []), !0));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(s(163));
      }
      if (((n = e.sibling), n !== null)) {
        ((n.return = e.return), (Pt = n));
        break;
      }
      Pt = e.return;
    }
  }
  function W0(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (ul(t, l), n & 4 && tu(5, l));
        break;
      case 1:
        if ((ul(t, l), n & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (o) {
              Dt(l, l.return, o);
            }
          else {
            var a = Sn(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(a, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (o) {
              Dt(l, l.return, o);
            }
          }
        (n & 64 && L0(l), n & 512 && tl(l, l.return));
        break;
      case 3:
        if ((ul(t, l), n & 64 && ((t = l.updateQueue), t !== null))) {
          if (((e = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            Rr(t, e);
          } catch (o) {
            Dt(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && Q0(l);
      case 26:
      case 5:
        (ul(t, l), e === null && n & 4 && Vo(l), n & 512 && tl(l, l.return));
        break;
      case 12:
        ul(t, l);
        break;
      case 31:
        (ul(t, l), n & 4 && ld(t, l));
        break;
      case 13:
        (ul(t, l),
          n & 4 && nd(t, l),
          n & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = ag.bind(null, l)), qg(t, l)))));
        break;
      case 22:
        if (((n = l.memoizedState !== null || Wt), !n)) {
          var u = (e !== null && e.memoizedState !== null) || Ct;
          ((e = Wt),
            (a = Ct),
            (Wt = n),
            (Ct = u) && !a
              ? ((n = 2),
                (l.subtreeFlags & 8772) !== 0 && (n |= 1),
                Ke(t, l, n))
              : ul(t, l),
            (Wt = e),
            (Ct = a));
        }
        break;
      case 30:
        (ul(t, l), n & 512 && tl(l, l.return));
        break;
      case 7:
        n & 512 && tl(l, l.return);
      default:
        ul(t, l);
    }
  }
  function Po(t, e) {
    for (t = t.child; t !== null;) (P0(t, e), (t = t.sibling));
  }
  function P0(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function"
              ? n.setProperty("display", "none", "important")
              : (n.display = "none");
          } else {
            var a = t.stateNode,
              u = t.memoizedProps.style,
              o = u != null && u.hasOwnProperty("display") ? u.display : null;
            a.style.display =
              o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (S) {
          Dt(t, t.return, S);
        }
        ts(t, e);
        break;
      case 6:
        try {
          ((t.stateNode.nodeValue = e ? "" : t.memoizedProps), (_t = !0));
        } catch (S) {
          Dt(t, t.return, S);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          e ? Zd(f, !0) : Zd(t.stateNode, !1);
        } catch (S) {
          Dt(t, t.return, S);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Po(t, e);
        break;
      default:
        Po(t, e);
    }
  }
  function ts(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null;) {
        t: {
          var l = t,
            n = e;
          switch (l.tag) {
            case 4:
              P0(l, n);
              break t;
            case 22:
              l.memoizedState === null && ts(l, n);
              break t;
            default:
              ts(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function td(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), td(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Uu(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var qt = null,
    be = !1;
  function Qe(t, e, l) {
    for (l = l.child; l !== null;) (ed(t, e, l), (l = l.sibling));
  }
  function ed(t, e, l) {
    if (Ae && typeof Ae.onCommitFiberUnmount == "function")
      try {
        Ae.onCommitFiberUnmount(Na, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (Ct || ie(l, e),
          Qe(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode &&
              !Ct &&
              ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        (Ct || ie(l, e), eu(l));
        var n = qt,
          a = be;
        (Kl(l.type) && ((qt = l.stateNode), (be = !1)),
          Qe(t, e, l),
          um(l.stateNode, l.type, l.memoizedProps),
          (qt = n),
          (be = a));
        break;
      case 5:
        (Ct || ie(l, e), eu(l));
      case 6:
        if (
          (l.tag === 6 && eu(l),
          (n = qt),
          (a = be),
          (qt = null),
          Qe(t, e, l),
          (qt = n),
          (be = a),
          qt !== null)
        )
          if (be)
            try {
              ((qt.nodeType === 9
                ? qt.body
                : qt.nodeName === "HTML"
                  ? qt.ownerDocument.body
                  : qt
              ).removeChild(l.stateNode),
                (_t = !0));
            } catch (u) {
              Dt(l, e, u);
            }
          else
            try {
              (qt.removeChild(l.stateNode), (_t = !0));
            } catch (u) {
              Dt(l, e, u);
            }
        break;
      case 18:
        qt !== null &&
          (be
            ? ((t = qt),
              Qd(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              pa(t))
            : Qd(qt, l.stateNode));
        break;
      case 4:
        ((n = qt),
          (a = be),
          (qt = l.stateNode.containerInfo),
          (be = !0),
          Qe(t, e, l),
          (qt = n),
          (be = a));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (ql(2, l, e), Ct || ql(4, l, e), Qe(t, e, l));
        break;
      case 1:
        (Ct ||
          (ie(l, e),
          (n = l.stateNode),
          typeof n.componentWillUnmount == "function" && G0(l, e, n)),
          Qe(t, e, l));
        break;
      case 21:
        Qe(t, e, l);
        break;
      case 22:
        ((Ct = (n = Ct) || l.memoizedState !== null), Qe(t, e, l), (Ct = n));
        break;
      case 30:
        (ie(l, e), Qe(t, e, l));
        break;
      case 7:
        (Ct || ie(l, e), Qe(t, e, l));
        break;
      default:
        Qe(t, e, l);
    }
  }
  function ld(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        pa(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
    }
  }
  function nd(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        pa(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
  }
  function J1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new I0()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new I0()),
          e
        );
      default:
        throw Error(s(435, t.tag));
    }
  }
  function Ri(t, e) {
    var l = J1(t);
    e.forEach(function (n) {
      if (!l.has(n)) {
        l.add(n);
        var a = ug.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function he(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a],
          o = t,
          f = e,
          S = f;
        t: for (; S !== null;) {
          switch (S.tag) {
            case 27:
              if (Kl(S.type)) {
                ((qt = S.stateNode), (be = !1));
                break t;
              }
              break;
            case 5:
              ((qt = S.stateNode), (be = !1));
              break t;
            case 3:
            case 4:
              ((qt = S.stateNode.containerInfo), (be = !0));
              break t;
          }
          S = S.return;
        }
        if (qt === null) throw Error(s(160));
        (ed(o, f, u),
          (qt = null),
          (be = !1),
          (o = u.alternate),
          o !== null && (o.return = null),
          (u.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (ad(e, t, l), (e = e.sibling));
  }
  var Ze = null;
  function ad(t, e, l) {
    var n = t.alternate,
      a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          a & 4 &&
          ((n = t.updateQueue), (n = n !== null ? n.events : null), n !== null)
        )
          for (var u = 0; u < n.length; u++) {
            var o = n[u];
            o.ref.impl = o.nextImpl;
          }
        (he(e, t, l),
          ge(t),
          a & 4 && (ql(3, t, t.return), tu(3, t), ql(5, t, t.return)));
        break;
      case 1:
        (he(e, t, l),
          ge(t),
          a & 512 && (Ct || n === null || ie(n, n.return)),
          a & 64 &&
            Wt &&
            ((t = t.updateQueue),
            t !== null &&
              ((e = t.callbacks),
              e !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? e : l.concat(e))))));
        break;
      case 26:
        if (
          ((u = Ze),
          he(e, t, l),
          ge(t),
          a & 512 && (Ct || n === null || ie(n, n.return)),
          a & 4)
        )
          if (
            ((a = n !== null ? n.memoizedState : null),
            (l = t.memoizedState),
            n === null)
          )
            if (l === null)
              if (t.stateNode === null)
                if (Wt)
                  t.stateNode = Gd(t.type, t.memoizedProps, e.containerInfo, t);
                else {
                  t: {
                    ((e = t.type),
                      (l = t.memoizedProps),
                      (a = u.ownerDocument || u));
                    e: switch (e) {
                      case "title":
                        ((n = a.getElementsByTagName("title")[0]),
                          (!n ||
                            n[za] ||
                            n[le] ||
                            n.namespaceURI === "http://www.w3.org/2000/svg" ||
                            n.hasAttribute("itemprop")) &&
                            ((n = a.createElement(e)),
                            a.head.insertBefore(
                              n,
                              a.querySelector("head > title"),
                            )),
                          ce(n, e, l),
                          (n[le] = t),
                          kt(n),
                          (e = n));
                        break t;
                      case "link":
                        if (
                          (u = rm("link", "href", a).get(e + (l.href || "")))
                        ) {
                          for (o = 0; o < u.length; o++)
                            if (
                              ((n = u[o]),
                              n.getAttribute("href") ===
                                (l.href == null || l.href === ""
                                  ? null
                                  : l.href) &&
                                n.getAttribute("rel") ===
                                  (l.rel == null ? null : l.rel) &&
                                n.getAttribute("title") ===
                                  (l.title == null ? null : l.title) &&
                                n.getAttribute("crossorigin") ===
                                  (l.crossOrigin == null
                                    ? null
                                    : l.crossOrigin))
                            ) {
                              u.splice(o, 1);
                              break e;
                            }
                        }
                        ((n = a.createElement(e)),
                          ce(n, e, l),
                          a.head.appendChild(n));
                        break;
                      case "meta":
                        if (
                          (u = rm("meta", "content", a).get(
                            e + (l.content || ""),
                          ))
                        ) {
                          for (o = 0; o < u.length; o++)
                            if (
                              ((n = u[o]),
                              n.getAttribute("content") ===
                                (l.content == null ? null : "" + l.content) &&
                                n.getAttribute("name") ===
                                  (l.name == null ? null : l.name) &&
                                n.getAttribute("property") ===
                                  (l.property == null ? null : l.property) &&
                                n.getAttribute("http-equiv") ===
                                  (l.httpEquiv == null ? null : l.httpEquiv) &&
                                n.getAttribute("charset") ===
                                  (l.charSet == null ? null : l.charSet))
                            ) {
                              u.splice(o, 1);
                              break e;
                            }
                        }
                        ((n = a.createElement(e)),
                          ce(n, e, l),
                          a.head.appendChild(n));
                        break;
                      default:
                        throw Error(s(468, e));
                    }
                    ((n[le] = t), kt(n), (e = n));
                  }
                  t.stateNode = e;
                }
              else Wt || Ys(u, t.type, t.stateNode);
            else t.stateNode = fm(u, l, t.memoizedProps);
          else
            a !== l
              ? (a === null
                  ? ((e = n.stateNode),
                    e === null || Ct || e.parentNode.removeChild(e))
                  : a.count--,
                l === null
                  ? Wt || Ys(u, t.type, t.stateNode)
                  : fm(u, l, t.memoizedProps))
              : l === null &&
                t.stateNode !== null &&
                Xo(t, t.memoizedProps, n.memoizedProps);
        break;
      case 27:
        (he(e, t, l),
          ge(t),
          a & 512 && (Ct || n === null || ie(n, n.return)),
          n !== null && a & 4 && Xo(t, t.memoizedProps, n.memoizedProps));
        break;
      case 5:
        if (
          ((u = nl),
          (nl = !1),
          he(e, t, l),
          (nl = u),
          ge(t),
          a & 512 && (Ct || n === null || ie(n, n.return)),
          t.flags & 32)
        ) {
          e = t.stateNode;
          try {
            (Bn(e, ""), (_t = !0));
          } catch (j) {
            Dt(t, t.return, j);
          }
        }
        (a & 4 &&
          t.stateNode != null &&
          ((e = t.memoizedProps), Xo(t, e, n !== null ? n.memoizedProps : e)),
          a & 1024 && (Io = !0));
        break;
      case 6:
        if ((he(e, t, l), ge(t), a & 4)) {
          if (t.stateNode === null) throw Error(s(162));
          ((e = t.memoizedProps), (l = t.stateNode));
          try {
            ((l.nodeValue = e), (_t = !0));
          } catch (j) {
            Dt(t, t.return, j);
          }
        }
        break;
      case 3:
        if (
          ((_t = !1),
          (Qi = null),
          (u = Ze),
          (Ze = ru(e.containerInfo)),
          he(e, t, l),
          (Ze = u),
          ge(t),
          a & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            pa(e.containerInfo);
          } catch (j) {
            Dt(t, t.return, j);
          }
        (Io && ((Io = !1), ud(t)), (_t = !1));
        break;
      case 4:
        ((a = nl),
          (nl = Wt),
          (n = Nf()),
          (u = Ze),
          (Ze = ru(t.stateNode.containerInfo)),
          he(e, t, l),
          ge(t),
          (Ze = u),
          _t && lu && (_i = !0),
          (_t = n),
          (nl = a));
        break;
      case 12:
        (he(e, t, l), ge(t));
        break;
      case 31:
        (he(e, t, l),
          ge(t),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), Ri(t, e))));
        break;
      case 13:
        (he(e, t, l),
          ge(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (Di = Te()),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), Ri(t, e))));
        break;
      case 22:
        ((u = t.memoizedState !== null),
          (o = n !== null && n.memoizedState !== null));
        var f = Wt,
          S = Ct,
          _ = nl;
        ((Wt = f || u),
          (nl = _ || u),
          (Ct = S || o),
          he(e, t, l),
          (Ct = S),
          (nl = _),
          (Wt = f),
          ge(t),
          a & 8192 &&
            ((e = t.stateNode),
            (e._visibility = u ? e._visibility & -2 : e._visibility | 1),
            !u ||
              n === null ||
              o ||
              Wt ||
              Ct ||
              ((e = o || Ct),
              (l = Wt),
              (n = Ct),
              (Wt = u || Wt),
              (Ct = e),
              Ll(t, 2),
              (Wt = l),
              (Ct = n)),
            (!u && nl) || Po(t, u)),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null &&
              ((l = e.retryQueue),
              l !== null && ((e.retryQueue = null), Ri(t, l)))));
        break;
      case 19:
        (he(e, t, l),
          ge(t),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), Ri(t, e))));
        break;
      case 30:
        (a & 512 && (Ct || n === null || ie(n, n.return)),
          (a = Nf()),
          (u = lu),
          (o = (l & 335544064) === l),
          (f = t.memoizedProps),
          (lu = o && dl(f.default, f.update) !== "none"),
          he(e, t, l),
          ge(t),
          o && n !== null && _t && (t.flags |= 4),
          (lu = u),
          (_t = a));
        break;
      case 21:
        break;
      case 7:
        (a & 512 && (Ct || n === null || ie(n, n.return)),
          n && n.stateNode !== null && (n.stateNode._fragmentFiber = t));
      default:
        (he(e, t, l), ge(t));
    }
  }
  function ge(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null;) {
          if (X0(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var a = t.return; a !== null;) {
          if (Go(a)) {
            var u = a.stateNode;
            n === null ? (n = [u]) : n.push(u);
          }
          if (Lo(a)) break;
          a = a.return;
        }
        var o = n;
        if (l == null) throw Error(s(160));
        switch (l.tag) {
          case 27:
            var f = l.stateNode,
              S = Qo(t);
            Ai(t, S, f, o);
            break;
          case 5:
            var _ = l.stateNode;
            l.flags & 32 && (Bn(_, ""), (l.flags &= -33));
            var j = Qo(t);
            Ai(t, j, _, o);
            break;
          case 3:
          case 4:
            var Q = l.stateNode.containerInfo,
              N = Qo(t);
            Zo(t, N, Q, o);
            break;
          default:
            throw Error(s(161));
        }
      } catch (O) {
        Dt(t, t.return, O);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function ud(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (ud(e),
          e.tag === 5 &&
            e.flags & 1024 &&
            ((e = e.stateNode), (ya = !0), e.reset(), (ya = !1)),
          (t = t.sibling));
      }
  }
  function ta(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null;) (id(e, t), (e = e.sibling));
    else k0(e);
  }
  function id(t, e) {
    var l = t.alternate;
    if (l === null) Ko(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (((Wo = al = !1), K0(), ta(e, t), !al && !_i)) {
            if (((t = el), t !== null))
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                (Jd(l, t[n + 2]),
                  (l = l.ownerDocument.documentElement),
                  l !== null &&
                    l.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + a + ")",
                      },
                    ));
              }
            ((t = e.containerInfo),
              (t =
                t.nodeType === 9
                  ? t.documentElement
                  : t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "" &&
                ((t.style.viewTransitionName = "none"),
                t.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)",
                  },
                ),
                t.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition",
                  },
                )),
              (Wo = !0));
          }
          el = null;
          break;
        case 5:
          ta(e, t);
          break;
        case 4:
          ((n = al), (al = !1), ta(e, t), al && (_i = !0), (al = n));
          break;
        case 22:
          t.memoizedState === null &&
            (l.memoizedState !== null ? Ko(t, !1) : ta(e, t));
          break;
        case 30:
          ((n = al), (a = K0()), (al = !1), ta(e, t), al && (t.flags |= 4));
          var u = t.memoizedProps,
            o = t.stateNode;
          ((e = rl(u, o)), (o = rl(l.memoizedProps, o)));
          var f = dl(u.default, u.update);
          (f === "none"
            ? (e = !1)
            : ((u = l.memoizedState),
              (l.memoizedState = null),
              (l = t.child),
              (pe = 0),
              (e = ko(t, l, e, o, f, u, !0)),
              pe !== (u === null ? 0 : u.length) && (t.flags |= 32)),
            (t.flags & 4) !== 0 && e
              ? (ca(t, t.memoizedProps.onUpdate), (el = a))
              : a !== null && (a.push.apply(a, el), (el = a)),
            (al = (t.flags & 32) !== 0 ? !0 : n));
          break;
        default:
          ta(e, t);
      }
  }
  function ul(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (W0(t, e.alternate, e), (e = e.sibling));
  }
  function Ll(t, e) {
    for (t = t.child; t !== null;) {
      var l = t,
        n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (ql(4, l, l.return), Ll(l, n));
          break;
        case 1:
          ie(l, l.return);
          var a = l.stateNode;
          (typeof a.componentWillUnmount == "function" && G0(l, l.return, a),
            Ll(l, n));
          break;
        case 27:
          (n & 2) !== 0 && um(l.stateNode, l.type, l.memoizedProps);
        case 5:
          (ie(l, l.return), (l.tag !== 5 && l.tag !== 27) || eu(l), Ll(l, n));
          break;
        case 6:
          eu(l);
          break;
        case 26:
          (ie(l, l.return),
            (a = l.stateNode),
            l.memoizedState !== null ||
              a === null ||
              Ct ||
              a.parentNode.removeChild(a),
            Ll(l, n));
          break;
        case 22:
          l.memoizedState === null && Ll(l, n);
          break;
        case 30:
          (ie(l, l.return), Ll(l, n));
          break;
        case 7:
          ie(l, l.return);
        default:
          Ll(l, n);
      }
      t = t.sibling;
    }
  }
  function Ke(t, e, l) {
    for (
      l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child;
      e !== null;
    ) {
      var n = e.alternate,
        a = t,
        u = e,
        o = u.flags,
        f = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Ke(a, u, l), tu(4, u));
          break;
        case 1:
          if (
            (Ke(a, u, l),
            (n = u),
            (a = n.stateNode),
            typeof a.componentDidMount == "function")
          )
            try {
              a.componentDidMount();
            } catch (j) {
              Dt(n, n.return, j);
            }
          if (((n = u), (a = n.updateQueue), a !== null)) {
            var S = n.stateNode;
            try {
              var _ = a.shared.hiddenCallbacks;
              if (_ !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < _.length; a++)
                  zr(_[a], S);
            } catch (j) {
              Dt(n, n.return, j);
            }
          }
          (f && o & 64 && L0(u), tl(u, u.return));
          break;
        case 27:
          (l & 2) !== 0 && Q0(u);
        case 5:
          ((u.tag !== 5 && u.tag !== 27) || V0(u),
            Ke(a, u, l),
            f && n === null && o & 4 && Vo(u),
            tl(u, u.return));
          break;
        case 6:
          V0(u);
          break;
        case 26:
          ((S = u.stateNode),
            u.memoizedState !== null ||
              S === null ||
              Wt ||
              Ys(ru(S.ownerDocument), u.type, S),
            Ke(a, u, l),
            f && n === null && o & 4 && Vo(u),
            tl(u, u.return));
          break;
        case 12:
          Ke(a, u, l);
          break;
        case 31:
          (Ke(a, u, l), f && o & 4 && ld(a, u));
          break;
        case 13:
          (Ke(a, u, l), f && o & 4 && nd(a, u));
          break;
        case 22:
          (u.memoizedState === null && Ke(a, u, l), tl(u, u.return));
          break;
        case 30:
          (Ke(a, u, l), tl(u, u.return));
          break;
        case 7:
          tl(u, u.return);
        default:
          Ke(a, u, l);
      }
      e = e.sibling;
    }
  }
  function es(t, e) {
    var l = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && Ga(l)));
  }
  function ls(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && Ga(t)));
  }
  function qe(t, e, l, n) {
    var a = (l & 335544064) === l;
    if (e.subtreeFlags & (a ? 10262 : 10256))
      for (e = e.child; e !== null;) (cd(t, e, l, n), (e = e.sibling));
    else a && $0(e);
  }
  function cd(t, e, l, n) {
    var a = (l & 335544064) === l;
    a &&
      e.alternate === null &&
      e.return !== null &&
      e.return.alternate !== null &&
      Mi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (qe(t, e, l, n), u & 2048 && tu(9, e));
        break;
      case 1:
        qe(t, e, l, n);
        break;
      case 3:
        (qe(t, e, l, n),
          a &&
            Wo &&
            ((t = t.containerInfo),
            (t =
              t.nodeType === 9
                ? t.body
                : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t),
            t.style.viewTransitionName === "root" &&
              (t.style.viewTransitionName = ""),
            (t = t.ownerDocument.documentElement),
            t !== null &&
              t.style.viewTransitionName === "none" &&
              (t.style.viewTransitionName = "")),
          u & 2048 &&
            ((u = null),
            e.alternate !== null && (u = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== u && (e.refCount++, u != null && Ga(u))));
        break;
      case 12:
        if (u & 2048) {
          (qe(t, e, l, n), (u = e.stateNode));
          try {
            var o = e.memoizedProps,
              f = o.id,
              S = o.onPostCommit;
            typeof S == "function" &&
              S(
                f,
                e.alternate === null ? "mount" : "update",
                u.passiveEffectDuration,
                -0,
              );
          } catch (_) {
            Dt(e, e.return, _);
          }
        } else qe(t, e, l, n);
        break;
      case 31:
        qe(t, e, l, n);
        break;
      case 13:
        qe(t, e, l, n);
        break;
      case 23:
        break;
      case 22:
        ((o = e.stateNode),
          (f = e.alternate),
          e.memoizedState !== null
            ? (a && f !== null && f.memoizedState === null && Mi(f),
              o._visibility & 2 ? qe(t, e, l, n) : nu(t, e))
            : (a && f !== null && f.memoizedState !== null && Mi(e),
              o._visibility & 2
                ? qe(t, e, l, n)
                : ((o._visibility |= 2),
                  ea(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1))),
          u & 2048 && es(f, e));
        break;
      case 24:
        (qe(t, e, l, n), u & 2048 && ls(e.alternate, e));
        break;
      case 30:
        (a &&
          ((u = e.alternate), u !== null && (ll(u.child, !0), ll(e.child, !0))),
          qe(t, e, l, n));
        break;
      default:
        qe(t, e, l, n);
    }
  }
  function ea(t, e, l, n, a) {
    for (
      a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var u = t,
        o = e,
        f = l,
        S = n,
        _ = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          (ea(u, o, f, S, a), tu(8, o));
          break;
        case 23:
          break;
        case 22:
          var j = o.stateNode;
          (o.memoizedState !== null
            ? j._visibility & 2
              ? ea(u, o, f, S, a)
              : nu(u, o)
            : ((j._visibility |= 2), ea(u, o, f, S, a)),
            a && _ & 2048 && es(o.alternate, o));
          break;
        case 24:
          (ea(u, o, f, S, a), a && _ & 2048 && ls(o.alternate, o));
          break;
        default:
          ea(u, o, f, S, a);
      }
      e = e.sibling;
    }
  }
  function nu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var l = t,
          n = e,
          a = n.flags;
        switch (n.tag) {
          case 22:
            (nu(l, n), a & 2048 && es(n.alternate, n));
            break;
          case 24:
            (nu(l, n), a & 2048 && ls(n.alternate, n));
            break;
          default:
            nu(l, n);
        }
        e = e.sibling;
      }
  }
  var En = 8192;
  function Tn(t, e, l) {
    if (t.subtreeFlags & En)
      for (t = t.child; t !== null;) (od(t, e, l), (t = t.sibling));
  }
  function od(t, e, l) {
    switch (t.tag) {
      case 26:
        (Tn(t, e, l),
          t.flags & En &&
            (t.memoizedState !== null
              ? Pg(l, Ze, t.memoizedState, t.memoizedProps)
              : ((t = t.stateNode), (e & 335544128) === e && gm(l, t))));
        break;
      case 5:
        (Tn(t, e, l),
          t.flags & En &&
            ((t = t.stateNode), (e & 335544128) === e && gm(l, t)));
        break;
      case 3:
      case 4:
        var n = Ze;
        ((Ze = ru(t.stateNode.containerInfo)), Tn(t, e, l), (Ze = n));
        break;
      case 22:
        t.memoizedState === null &&
          ((n = t.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = En), (En = 16777216), Tn(t, e, l), (En = n))
            : Tn(t, e, l));
        break;
      case 30:
        if (
          (t.flags & En) !== 0 &&
          ((n = t.memoizedProps.name), n != null && n !== "auto")
        ) {
          var a = t.stateNode;
          ((a.paired = null), ze === null && (ze = new Map()), ze.set(n, a));
        }
        Tn(t, e, l);
        break;
      default:
        Tn(t, e, l);
    }
  }
  function sd(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function au(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ((Pt = n), rd(n, t));
        }
      sd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (fd(t), (t = t.sibling));
  }
  function fd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (au(t), t.flags & 2048 && ql(9, t, t.return));
        break;
      case 3:
        au(t);
        break;
      case 12:
        au(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), Ci(t))
          : au(t);
        break;
      default:
        au(t);
    }
  }
  function Ci(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ((Pt = n), rd(n, t));
        }
      sd(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (ql(8, e, e.return), Ci(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Ci(e)));
          break;
        default:
          Ci(e);
      }
      t = t.sibling;
    }
  }
  function rd(t, e) {
    for (; Pt !== null;) {
      var l = Pt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ql(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Ga(l.memoizedState.cache);
      }
      if (((n = l.child), n !== null)) ((n.return = l), (Pt = n));
      else
        t: for (l = t; Pt !== null;) {
          n = Pt;
          var a = n.sibling,
            u = n.return;
          if ((td(n), n === l)) {
            Pt = null;
            break t;
          }
          if (a !== null) {
            ((a.return = u), (Pt = a));
            break t;
          }
          Pt = u;
        }
    }
  }
  var F1 = {
      getCacheForType: function (t) {
        var e = ne(Zt),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
      cacheSignal: function () {
        return ne(Zt).controller.signal;
      },
    },
    $1 = typeof WeakMap == "function" ? WeakMap : Map,
    zt = 0,
    Bt = null,
    bt = null,
    Tt = 0,
    Ot = 0,
    Re = null,
    Gl = !1,
    la = !1,
    ns = !1,
    El = 0,
    Xt = 0,
    Vl = 0,
    An = 0,
    Oi = 0,
    Ce = 0,
    na = 0,
    uu = null,
    Se = null,
    as = !1,
    Di = 0,
    dd = 0,
    Ui = 1 / 0,
    ji = null,
    Xl = null,
    Lt = 0,
    Je = null,
    xn = null,
    il = 0,
    us = 0,
    is = null,
    md = null,
    aa = null,
    ua = null,
    ia = null,
    iu = 0,
    Bi = null;
  function Oe() {
    return (zt & 2) !== 0 && Tt !== 0 ? Tt & -Tt : lt.T !== null ? vs() : vf();
  }
  function hd() {
    if (Ce === 0)
      if ((Tt & 536870912) === 0 || pt) {
        var t = Ru;
        ((Ru <<= 1), (Ru & 3932160) === 0 && (Ru = 262144), (Ce = t));
      } else Ce = 536870912;
    return ((t = ae.current), t !== null && (t.flags |= 32), Ce);
  }
  function ca(t, e) {
    if (e != null) {
      var l = t.stateNode,
        n = l.ref;
      (n === null && (n = l.ref = Fd(rl(t.memoizedProps, l))),
        ua === null && (ua = []),
        ua.push(e.bind(null, n)));
    }
  }
  function Ee(t, e, l) {
    (((t === Bt && (Ot === 2 || Ot === 9)) || t.cancelPendingCommit !== null) &&
      (oa(t, 0), Ql(t, Tt, Ce, !1)),
      _a(t, l),
      ((zt & 2) === 0 || t !== Bt) &&
        (t === Bt &&
          ((zt & 2) === 0 && (An |= l), Xt === 4 && Ql(t, Tt, Ce, !1)),
        cl(t)));
  }
  function gd(t, e, l) {
    if ((zt & 6) !== 0) throw Error(s(327));
    var n = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Ma(t, e),
      a = n ? W1(t, e) : os(t, e, !0),
      u = n;
    do {
      if (a === 0) {
        la && !n && Ql(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), u && !k1(l))) {
          ((a = os(t, e, !1)), (u = !1));
          continue;
        }
        if (a === 2) {
          if (((u = e), t.errorRecoveryDisabledLanes & u)) var o = 0;
          else
            ((o = t.pendingLanes & -536870913),
              (o = o !== 0 ? o : o & 536870912 ? 536870912 : 0));
          if (o !== 0) {
            e = o;
            t: {
              var f = t;
              a = uu;
              var S = f.current.memoizedState.isDehydrated;
              if (
                (S && (oa(f, o).flags |= 256),
                (o = os(f, o, !1)),
                o !== 2 && o !== 6)
              ) {
                if (ns && !S) {
                  ((f.errorRecoveryDisabledLanes |= u), (An |= u), (a = 4));
                  break t;
                }
                ((u = Se),
                  (Se = a),
                  u !== null &&
                    (Se === null ? (Se = u) : Se.push.apply(Se, u)));
              }
              a = o;
            }
            if (((u = !1), a !== 2)) continue;
          }
        }
        if (a === 1) {
          (oa(t, 0), Ql(t, e, 0, !0));
          break;
        }
        t: {
          switch (((n = t), (u = a), u)) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e) break;
            case 6:
              Ql(n, e, Ce, !Gl);
              break t;
            case 2:
              Se = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((e & 62914560) === e && ((a = Di + 300 - Te()), 10 < a)) {
            if ((Ql(n, e, Ce, !Gl), Ou(n, 0, !0) !== 0)) break t;
            ((il = e),
              (n.timeoutHandle = _s(
                vd.bind(
                  null,
                  n,
                  l,
                  Se,
                  ji,
                  as,
                  e,
                  Ce,
                  An,
                  na,
                  Gl,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                a,
              )));
            break t;
          }
          vd(n, l, Se, ji, as, e, Ce, An, na, Gl, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    cl(t);
  }
  function vd(t, e, l, n, a, u, o, f, S, _, j, Q, N, O) {
    t.timeoutHandle = -1;
    var tt = e.subtreeFlags,
      at = (u & 335544064) === u;
    if (
      ((Q = null),
      (at || tt & 8192 || (tt & 16785408) === 16785408) &&
        ((Q = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Ie,
        }),
        (ze = null),
        od(e, u, Q),
        at &&
          ((tt = Q),
          (at = t.containerInfo),
          (at = (at.nodeType === 9 ? at : at.ownerDocument)
            .__reactViewTransition),
          at != null &&
            (tt.count++,
            (tt.waitingForViewTransition = !0),
            (tt = hu.bind(tt)),
            at.finished.then(tt, tt))),
        (tt =
          (u & 62914560) === u
            ? Di - Te()
            : (u & 4194048) === u
              ? dd - Te()
              : 0),
        (tt = tv(Q, tt)),
        tt !== null))
    ) {
      ((il = u),
        (t.cancelPendingCommit = tt(
          xd.bind(null, t, e, u, l, n, a, o, f, S, _, j, Q, null, N, O),
        )),
        Ql(t, u, o, !_));
      return;
    }
    xd(t, e, u, l, n, a, o, f, S, _, j, Q);
  }
  function k1(t) {
    for (var e = t; ;) {
      var l = e.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        e.flags & 16384 &&
        ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var n = 0; n < l.length; n++) {
          var a = l[n],
            u = a.getSnapshot;
          a = a.value;
          try {
            if (!Me(u(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = e.child), e.subtreeFlags & 16384 && l !== null))
        ((l.return = e), (e = l));
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function Ql(t, e, l, n) {
    ((e = rf(t, e)),
      (e &= ~Oi),
      (e &= ~An),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      n && (t.warmLanes |= e),
      (n = t.expirationTimes));
    for (var a = e; 0 < a;) {
      var u = 31 - xe(a),
        o = 1 << u;
      ((n[u] = -1), (a &= ~o));
    }
    l !== 0 && mf(t, l, e);
  }
  function Hi() {
    return (zt & 6) === 0 ? (cu(0), !1) : !0;
  }
  function cs() {
    if (bt !== null) {
      if (Ot === 0) var t = bt.return;
      else ((t = bt), (gl = rn = null), go(t), (Fn = null), (Qa = 0), (t = bt));
      for (; t !== null;) (q0(t.alternate, t), (t = t.return));
      bt = null;
    }
  }
  function oa(t, e) {
    var l = t.timeoutHandle;
    return (
      l !== -1 && ((t.timeoutHandle = -1), Sg(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (il = 0),
      cs(),
      (Bt = t),
      (bt = l = ml(t.current, null)),
      (Tt = e),
      (Ot = 0),
      (Re = null),
      (Gl = !1),
      (la = Ma(t, e)),
      (ns = !1),
      (na = Ce = Oi = An = Vl = Xt = 0),
      (Se = uu = null),
      (as = !1),
      (El = rf(t, e)),
      Qu(),
      l
    );
  }
  function yd(t, e) {
    ((vt = null),
      (lt.H = gi),
      e === Jn || e === ei
        ? ((e = xr()), (Ot = 3))
        : e === eo
          ? ((e = xr()), (Ot = 4))
          : (Ot =
              e === Co
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (Re = e),
      bt === null && ((Xt = 1), vi(t, Be(e, t.current))));
  }
  function pd() {
    var t = ae.current;
    return t === null
      ? !0
      : (Tt & 4194048) === Tt
        ? fe === null
        : (Tt & 62914560) === Tt || (Tt & 536870912) !== 0
          ? t === fe
          : !1;
  }
  function bd() {
    var t = lt.H;
    return ((lt.H = gi), t === null ? gi : t);
  }
  function Sd() {
    var t = lt.A;
    return ((lt.A = F1), t);
  }
  function wi() {
    ((Xt = 4),
      Gl || ((Tt & 4194048) !== Tt && ae.current !== null) || (la = !0),
      ((Vl & 134217727) === 0 && (An & 134217727) === 0) ||
        Bt === null ||
        Ql(Bt, Tt, Ce, !1));
  }
  function os(t, e, l) {
    var n = zt;
    zt |= 2;
    var a = bd(),
      u = Sd();
    ((Bt !== t || Tt !== e) && ((ji = null), oa(t, e)), (e = !1));
    var o = Xt;
    t: do
      try {
        if (Ot !== 0 && bt !== null) {
          var f = bt,
            S = Re;
          switch (Ot) {
            case 8:
              (cs(), (o = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ae.current === null && (e = !0);
              var _ = Ot;
              if (((Ot = 0), (Re = null), sa(t, f, S, _), l && la)) {
                o = 0;
                break t;
              }
              break;
            default:
              ((_ = Ot), (Ot = 0), (Re = null), sa(t, f, S, _));
          }
        }
        (I1(), (o = Xt));
        break;
      } catch (j) {
        yd(t, j);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (gl = rn = null),
      (zt = n),
      (lt.H = a),
      (lt.A = u),
      bt === null && ((Bt = null), (Tt = 0), Qu()),
      o
    );
  }
  function I1() {
    for (; bt !== null;) Ed(bt);
  }
  function W1(t, e) {
    var l = zt;
    zt |= 2;
    var n = bd(),
      a = Sd();
    Bt !== t || Tt !== e
      ? ((ji = null), (Ui = Te() + 500), oa(t, e))
      : (la = Ma(t, e));
    t: do
      try {
        if (Ot !== 0 && bt !== null) {
          e = bt;
          var u = Re;
          e: switch (Ot) {
            case 1:
              ((Ot = 0), (Re = null), sa(t, e, u, 1));
              break;
            case 2:
            case 9:
              if (Tr(u)) {
                ((Ot = 0), (Re = null), Td(e));
                break;
              }
              ((e = function () {
                ((Ot !== 2 && Ot !== 9) || Bt !== t || (Ot = 7), cl(t));
              }),
                u.then(e, e));
              break t;
            case 3:
              Ot = 7;
              break t;
            case 4:
              Ot = 5;
              break t;
            case 7:
              Tr(u)
                ? ((Ot = 0), (Re = null), Td(e))
                : ((Ot = 0), (Re = null), sa(t, e, u, 7));
              break;
            case 5:
              var o = null;
              switch (bt.tag) {
                case 26:
                  o = bt.memoizedState;
                case 5:
                case 27:
                  var f = bt;
                  if (o ? mm(o) : f.stateNode.complete) {
                    ((Ot = 0), (Re = null));
                    var S = f.sibling;
                    if (S !== null) bt = S;
                    else {
                      var _ = f.return;
                      _ !== null ? ((bt = _), Yi(_)) : (bt = null);
                    }
                    break e;
                  }
              }
              ((Ot = 0), (Re = null), sa(t, e, u, 5));
              break;
            case 6:
              ((Ot = 0), (Re = null), sa(t, e, u, 6));
              break;
            case 8:
              (cs(), (Xt = 6));
              break t;
            default:
              throw Error(s(462));
          }
        }
        P1();
        break;
      } catch (j) {
        yd(t, j);
      }
    while (!0);
    return (
      (gl = rn = null),
      (lt.H = n),
      (lt.A = a),
      (zt = l),
      bt !== null ? 0 : ((Bt = null), (Tt = 0), Qu(), Xt)
    );
  }
  function P1() {
    for (; bt !== null && !vh();) Ed(bt);
  }
  function Ed(t) {
    var e = w0(t.alternate, t, El);
    ((t.memoizedProps = t.pendingProps), e === null ? Yi(t) : (bt = e));
  }
  function Td(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = C0(l, e, e.pendingProps, e.type, void 0, Tt);
        break;
      case 11:
        e = C0(l, e, e.pendingProps, e.type.render, e.ref, Tt);
        break;
      case 5:
        go(e);
        var n = e;
        n === It &&
          (pt
            ? (ku(n), n.tag === 5 && n.stateNode != null && (wt = n.stateNode))
            : (ku(n), (pt = !0)));
      default:
        (q0(l, e), (e = bt = rr(e, El)), (e = w0(l, e, El)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Yi(t) : (bt = e));
  }
  function sa(t, e, l, n) {
    ((gl = rn = null), go(e), (Fn = null), (Qa = 0));
    var a = e.return;
    try {
      if (L1(t, a, e, l, Tt)) {
        ((Xt = 1), vi(t, Be(l, t.current)), (bt = null));
        return;
      }
    } catch (u) {
      if (a !== null) throw ((bt = a), u);
      ((Xt = 1), vi(t, Be(l, t.current)), (bt = null));
      return;
    }
    e.flags & 32768
      ? (pt || n === 1
          ? (t = !0)
          : la || (Tt & 536870912) !== 0
            ? (t = !1)
            : ((Gl = t = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = ae.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        Ad(e, t))
      : Yi(e);
  }
  function Yi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Ad(e, Gl);
        return;
      }
      t = e.return;
      var l = Q1(e.alternate, e, El);
      if (l !== null) {
        bt = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        bt = e;
        return;
      }
      bt = e = t;
    } while (e !== null);
    Xt === 0 && (Xt = 5);
  }
  function Ad(t, e) {
    do {
      var l = Z1(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (bt = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        bt = t;
        return;
      }
      bt = t = l;
    } while (t !== null);
    ((Xt = 6), (bt = null));
  }
  function xd(t, e, l, n, a, u, o, f, S, _, j, Q) {
    t.cancelPendingCommit = null;
    do qi();
    while (Lt !== 0);
    if ((zt & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      (t === Bt && ((bt = Bt = null), (Tt = 0)),
        (xn = e),
        (Je = t),
        (il = l),
        (is = a),
        (md = n),
        tg(t, e, l, o, f, S, Q));
    }
  }
  function tg(t, e, l, n, a, u, o) {
    var f = e.lanes | e.childLanes;
    if (
      ((us = f),
      (f |= Vc),
      Mh(t, l, f, n, a, u),
      (ua = null),
      (l & 335544064) === l
        ? ((ia = z1(t)), (n = 10262))
        : ((ia = null), (n = 10256)),
      (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0
        ? ((t.callbackNode = null),
          (t.callbackPriority = 0),
          ig(_u, function () {
            return (ds(), null);
          }))
        : ((t.callbackNode = null), (t.callbackPriority = 0)),
      (xi = !1),
      (n = (e.flags & 13878) !== 0),
      (e.subtreeFlags & 13878) !== 0 || n)
    ) {
      ((n = lt.T), (lt.T = null), (a = ft.p), (ft.p = 2), (u = zt), (zt |= 4));
      try {
        K1(t, e, l);
      } finally {
        ((zt = u), (ft.p = a), (lt.T = n));
      }
    }
    ((Lt = 1),
      xi
        ? (aa = Mg(o, t.containerInfo, ia, ss, fs, lg, rs, ds, eg))
        : (ss(), fs(), rs()));
  }
  function eg(t) {
    if (Lt !== 0) {
      var e = Je.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function lg() {
    Lt === 3 && ((Lt = 0), id(xn, Je), (Lt = 4));
  }
  function ss() {
    if (Lt === 1) {
      Lt = 0;
      var t = Je,
        e = xn,
        l = il,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        ((n = lt.T), (lt.T = null));
        var a = ft.p;
        ft.p = 2;
        var u = zt;
        zt |= 4;
        try {
          ((lu = _i = !1), ad(e, t, l), (l = xs));
          var o = er(t.containerInfo),
            f = l.focusedElem,
            S = l.selectionRange;
          if (
            o !== f &&
            f &&
            f.ownerDocument &&
            tr(f.ownerDocument.documentElement, f)
          ) {
            if (S !== null && wc(f)) {
              var _ = S.start,
                j = S.end;
              if ((j === void 0 && (j = _), "selectionStart" in f))
                ((f.selectionStart = _),
                  (f.selectionEnd = Math.min(j, f.value.length)));
              else {
                var Q = f.ownerDocument || document,
                  N = (Q && Q.defaultView) || window;
                if (N.getSelection) {
                  var O = N.getSelection(),
                    tt = f.textContent.length,
                    at = Math.min(S.start, tt),
                    yt = S.end === void 0 ? at : Math.min(S.end, tt);
                  !O.extend && at > yt && ((o = yt), (yt = at), (at = o));
                  var M = Pf(f, at),
                    A = Pf(f, yt);
                  if (
                    M &&
                    A &&
                    (O.rangeCount !== 1 ||
                      O.anchorNode !== M.node ||
                      O.anchorOffset !== M.offset ||
                      O.focusNode !== A.node ||
                      O.focusOffset !== A.offset)
                  ) {
                    var z = Q.createRange();
                    (z.setStart(M.node, M.offset),
                      O.removeAllRanges(),
                      at > yt
                        ? (O.addRange(z), O.extend(A.node, A.offset))
                        : (z.setEnd(A.node, A.offset), O.addRange(z)));
                  }
                }
              }
            }
            for (Q = [], O = f; (O = O.parentNode);)
              O.nodeType === 1 &&
                Q.push({ element: O, left: O.scrollLeft, top: O.scrollTop });
            for (
              typeof f.focus == "function" && f.focus(), f = 0;
              f < Q.length;
              f++
            ) {
              var X = Q[f];
              ((X.element.scrollLeft = X.left), (X.element.scrollTop = X.top));
            }
          }
          ((ya = !!As), (xs = As = null));
        } finally {
          ((zt = u), (ft.p = a), (lt.T = n));
        }
      }
      ((t.current = e), (Lt = 2));
    }
  }
  function fs() {
    if (Lt === 2) {
      Lt = 0;
      var t = Je,
        e = xn,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = lt.T), (lt.T = null));
        var n = ft.p;
        ft.p = 2;
        var a = zt;
        zt |= 4;
        try {
          W0(t, e.alternate, e);
        } finally {
          ((zt = a), (ft.p = n), (lt.T = l));
        }
      }
      Lt = 3;
    }
  }
  function rs() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0;
      var t = aa;
      ((aa = null), yh());
      var e = Je,
        l = xn,
        n = il,
        a = md,
        u = (n & 335544064) === n ? 10262 : 10256;
      if (
        ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
          ? (Lt = 5)
          : ((Lt = 0), (xn = Je = null), Nd(e, e.pendingLanes)),
        (u = e.pendingLanes),
        u === 0 && (Xl = null),
        bc(n),
        (l = l.stateNode),
        Ae && typeof Ae.onCommitFiberRoot == "function")
      )
        try {
          Ae.onCommitFiberRoot(Na, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((l = lt.T), (u = ft.p), (ft.p = 2), (lt.T = null));
        try {
          for (var o = e.onRecoverableError, f = 0; f < a.length; f++) {
            var S = a[f];
            o(S.value, { componentStack: S.stack });
          }
        } finally {
          ((lt.T = l), (ft.p = u));
        }
      }
      if (
        ((a = ua),
        (o = ia),
        (ia = null),
        a !== null && ((ua = null), o === null && (o = []), t !== null))
      )
        for (S = 0; S < a.length; S++)
          ((l = (0, a[S])(o)), l !== void 0 && t.finished.finally(l));
      ((il & 3) !== 0 && qi(),
        cl(e),
        (u = e.pendingLanes),
        (n & 261930) !== 0 && (u & 42) !== 0
          ? e === Bi
            ? iu++
            : ((iu = 0), (Bi = e))
          : ((iu = 0), (Bi = null)),
        cu(0));
    }
  }
  function Nd(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ga(e)));
  }
  function qi() {
    return (
      aa !== null && (aa.skipTransition(), (aa = null)),
      ss(),
      fs(),
      rs(),
      ds()
    );
  }
  function ds() {
    if (Lt !== 5) return !1;
    var t = Je,
      e = us;
    us = 0;
    var l = bc(il),
      n = lt.T,
      a = ft.p;
    try {
      ((ft.p = 32 > l ? 32 : l), (lt.T = null), (l = is), (is = null));
      var u = Je,
        o = il;
      if (((Lt = 0), (xn = Je = null), (il = 0), (zt & 6) !== 0))
        throw Error(s(331));
      var f = zt;
      if (
        ((zt |= 4),
        fd(u.current),
        cd(u, u.current, o, l),
        (zt = f),
        cu(0, !1),
        Ae && typeof Ae.onPostCommitFiberRoot == "function")
      )
        try {
          Ae.onPostCommitFiberRoot(Na, u);
        } catch {}
      return !0;
    } finally {
      ((ft.p = a), (lt.T = n), Nd(t, e));
    }
  }
  function Md(t, e, l) {
    ((e = Be(l, e)),
      (e = Ro(t.stateNode, e, 2)),
      (t = Bl(t, e, 2)),
      t !== null && (_a(t, 2), cl(t)));
  }
  function Dt(t, e, l) {
    if (t.tag === 3) Md(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Md(e, t, l);
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (Xl === null || !Xl.has(n)))
          ) {
            ((t = Be(l, t)),
              (l = T0(2)),
              (n = Bl(e, l, 2)),
              n !== null && (A0(l, n, e, t), _a(n, 2), cl(n)));
            break;
          }
        }
        e = e.return;
      }
  }
  function ms(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new $1();
      var a = new Set();
      n.set(e, a);
    } else ((a = n.get(e)), a === void 0 && ((a = new Set()), n.set(e, a)));
    a.has(l) ||
      ((ns = !0), a.add(l), (t = ng.bind(null, t, e, l)), e.then(t, t));
  }
  function ng(t, e, l) {
    var n = t.pingCache;
    (n !== null && n.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      Bt === t &&
        (Tt & l) === l &&
        ((Xt === 4 ||
          (Xt === 3 && (Tt & 62914560) === Tt && 300 > Te() - Di)) &&
        (zt & 2) === 0
          ? oa(t, 0)
          : (Oi |= l),
        na === Tt && (na = 0)),
      cl(t));
  }
  function _d(t, e) {
    (e === 0 && (e = df()), (t = on(t, e)), t !== null && (_a(t, e), cl(t)));
  }
  function ag(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), _d(t, l));
  }
  function ug(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode,
          a = t.memoizedState;
        a !== null && (l = a.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    (n !== null && n.delete(e), _d(t, l));
  }
  function ig(t, e) {
    return gc(t, e);
  }
  var fa = null,
    ra = null,
    hs = !1,
    Li = !1,
    gs = !1,
    Zl = 0;
  function cl(t) {
    (t !== ra &&
      t.next === null &&
      (ra === null ? (fa = ra = t) : (ra = ra.next = t)),
      (Li = !0),
      hs || ((hs = !0), og()));
  }
  function cu(t, e) {
    if (!gs && Li) {
      gs = !0;
      do
        for (var l = !1, n = fa; n !== null;) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var u = 0;
            else {
              var o = n.suspendedLanes,
                f = n.pingedLanes;
              ((u = (1 << (31 - xe(42 | t) + 1)) - 1),
                (u &= a & ~(o & ~f)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((l = !0), Od(n, u));
          } else
            ((u = Tt),
              (u = Ou(
                n,
                n === Bt ? u : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Ma(n, u) || ((l = !0), Od(n, u)));
          n = n.next;
        }
      while (l);
      gs = !1;
    }
  }
  function cg() {
    zd();
  }
  function zd() {
    Li = hs = !1;
    var t = 0;
    Zl !== 0 && bg() && (t = Zl);
    for (var e = Te(), l = null, n = fa; n !== null;) {
      var a = n.next,
        u = Rd(n, e);
      (u === 0
        ? ((n.next = null),
          l === null ? (fa = a) : (l.next = a),
          a === null && (ra = l))
        : ((l = n), (t !== 0 || (u & 3) !== 0) && (Li = !0)),
        (n = a));
    }
    ((Lt !== 0 && Lt !== 5) || cu(t), Zl !== 0 && (Zl = 0));
  }
  function Rd(t, e) {
    for (
      var l = t.suspendedLanes,
        n = t.pingedLanes,
        a = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var o = 31 - xe(u),
        f = 1 << o,
        S = a[o];
      (S === -1
        ? ((f & l) === 0 || (f & n) !== 0) && (a[o] = Nh(f, e))
        : S <= e && (t.expiredLanes |= f),
        (u &= ~f));
    }
    if (
      ((e = Bt),
      (l = Tt),
      (l = Ou(
        t,
        t === e ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (n = t.callbackNode),
      l === 0 ||
        (t === e && (Ot === 2 || Ot === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && vc(n),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Ma(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((n !== null && vc(n), bc(l))) {
        case 2:
        case 8:
          l = sf;
          break;
        case 32:
          l = _u;
          break;
        case 268435456:
          l = ff;
          break;
        default:
          l = _u;
      }
      return (
        (n = Cd.bind(null, t)),
        (l = gc(l, n)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      n !== null && n !== null && vc(n),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function Cd(t, e) {
    if (Lt !== 0 && Lt !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if (qi() && t.callbackNode !== l) return null;
    var n = Tt;
    return (
      (n = Ou(
        t,
        t === Bt ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (gd(t, n, e),
          Rd(t, Te()),
          t.callbackNode != null && t.callbackNode === l
            ? Cd.bind(null, t)
            : null)
    );
  }
  function Od(t, e) {
    if (qi()) return null;
    gd(t, e, !0);
  }
  function og() {
    Eg(function () {
      (zt & 6) !== 0 ? gc(of, cg) : zd();
    });
  }
  function vs() {
    if (Zl === 0) {
      var t = hn;
      (t === 0 && ((t = zu), (zu <<= 1), (zu & 261888) === 0 && (zu = 256)),
        (Zl = t));
    }
    return Zl;
  }
  function Dd(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Hu(t);
  }
  function sg(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var u = Dd((a[ve] || null).action),
        o = n.submitter;
      o &&
        ((e = (e = o[ve] || null)
          ? Dd(e.formAction)
          : o.getAttribute("formAction")),
        e !== null && ((u = e), (o = null)));
      var f = new Lu("action", "action", null, n, a);
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (Zl !== 0) {
                  var S = new FormData(a, o);
                  xo(
                    l,
                    { pending: !0, data: S, method: a.method, action: u },
                    null,
                    S,
                  );
                }
              } else
                typeof u == "function" &&
                  (f.preventDefault(),
                  (S = new FormData(a, o)),
                  xo(
                    l,
                    { pending: !0, data: S, method: a.method, action: u },
                    u,
                    S,
                  ));
            },
            currentTarget: a,
          },
        ],
      });
    }
  }
  for (var ys = 0; ys < Gc.length; ys++) {
    var ps = Gc[ys],
      fg = ps.toLowerCase(),
      rg = ps[0].toUpperCase() + ps.slice(1);
    Xe(fg, "on" + rg);
  }
  (Xe(ar, "onAnimationEnd"),
    Xe(ur, "onAnimationIteration"),
    Xe(ir, "onAnimationStart"),
    Xe("dblclick", "onDoubleClick"),
    Xe("focusin", "onFocus"),
    Xe("focusout", "onBlur"),
    Xe(S1, "onTransitionRun"),
    Xe(E1, "onTransitionStart"),
    Xe(T1, "onTransitionCancel"),
    Xe(cr, "onTransitionEnd"),
    Un("onMouseEnter", ["mouseout", "mouseover"]),
    Un("onMouseLeave", ["mouseout", "mouseover"]),
    Un("onPointerEnter", ["pointerout", "pointerover"]),
    Un("onPointerLeave", ["pointerout", "pointerover"]),
    an(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    an(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    an("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    an(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    an(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    an(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var ou =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    dg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(ou),
    );
  function Ud(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l],
        a = n.event;
      n = n.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var f = n[o],
              S = f.instance,
              _ = f.currentTarget;
            if (((f = f.listener), S !== u && a.isPropagationStopped()))
              break t;
            ((u = f), (a.currentTarget = _));
            try {
              u(a);
            } catch (j) {
              Xu(j);
            }
            ((a.currentTarget = null), (u = S));
          }
        else
          for (o = 0; o < n.length; o++) {
            if (
              ((f = n[o]),
              (S = f.instance),
              (_ = f.currentTarget),
              (f = f.listener),
              S !== u && a.isPropagationStopped())
            )
              break t;
            ((u = f), (a.currentTarget = _));
            try {
              u(a);
            } catch (j) {
              Xu(j);
            }
            ((a.currentTarget = null), (u = S));
          }
      }
    }
  }
  function St(t, e) {
    var l = e[pf];
    l === void 0 && (l = e[pf] = new Set());
    var n = t + "__bubble";
    l.has(n) || (jd(e, t, 2, !1), l.add(n));
  }
  function bs(t, e, l) {
    var n = 0;
    (e && (n |= 4), jd(l, t, n, e));
  }
  var Gi = "_reactListening" + Math.random().toString(36).slice(2);
  function Ss(t) {
    if (!t[Gi]) {
      ((t[Gi] = !0),
        Ef.forEach(function (l) {
          l !== "selectionchange" && (dg.has(l) || bs(l, !1, t), bs(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Gi] || ((e[Gi] = !0), bs("selectionchange", !1, e));
    }
  }
  function jd(t, e, l, n) {
    switch (Am(e)) {
      case 2:
        var a = av;
        break;
      case 8:
        a = uv;
        break;
      default:
        a = Ls;
    }
    ((l = a.bind(null, e, l, t)),
      (a = void 0),
      !_c ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (a = !0),
      n
        ? a !== void 0
          ? t.addEventListener(e, l, { capture: !0, passive: a })
          : t.addEventListener(e, l, !0)
        : a !== void 0
          ? t.addEventListener(e, l, { passive: a })
          : t.addEventListener(e, l, !1));
  }
  function Es(t, e, l, n, a) {
    var u = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (;;) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var f = n.stateNode.containerInfo;
          if (f === a) break;
          if (o === 4)
            for (o = n.return; o !== null;) {
              var S = o.tag;
              if ((S === 3 || S === 4) && o.stateNode.containerInfo === a)
                return;
              o = o.return;
            }
          for (; f !== null;) {
            if (((o = nn(f)), o === null)) return;
            if (((S = o.tag), S === 5 || S === 6 || S === 26 || S === 27)) {
              n = u = o;
              continue t;
            }
            f = f.parentNode;
          }
        }
        n = n.return;
      }
    jf(function () {
      var _ = u,
        j = Nc(l),
        Q = [];
      t: {
        var N = or.get(t);
        if (N !== void 0) {
          var O = Lu,
            tt = t;
          switch (t) {
            case "keypress":
              if (Yu(l) === 0) break t;
            case "keydown":
            case "keyup":
              O = kh;
              break;
            case "focusin":
              ((tt = "focus"), (O = Oc));
              break;
            case "focusout":
              ((tt = "blur"), (O = Oc));
              break;
            case "beforeblur":
            case "afterblur":
              O = Oc;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              O = wf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = Yh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = e1;
              break;
            case ar:
            case ur:
            case ir:
              O = Gh;
              break;
            case cr:
              O = n1;
              break;
            case "scroll":
            case "scrollend":
              O = Hh;
              break;
            case "wheel":
              O = u1;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = Xh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = qf;
              break;
            case "submit":
              O = Ph;
              break;
            case "toggle":
            case "beforetoggle":
              O = c1;
          }
          var at = (e & 4) !== 0,
            yt = !at && (t === "scroll" || t === "scrollend"),
            M = at ? (N !== null ? N + "Capture" : null) : N;
          at = [];
          for (var A = _, z; A !== null;) {
            var X = A;
            if (
              ((z = X.stateNode),
              (X = X.tag),
              (X !== 5 && X !== 26 && X !== 27) ||
                z === null ||
                M === null ||
                ((X = Ca(A, M)), X != null && at.push(su(A, X, z))),
              yt)
            )
              break;
            A = A.return;
          }
          0 < at.length &&
            ((N = new O(N, tt, null, l, j)),
            Q.push({ event: N, listeners: at }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((O = t === "mouseover" || t === "pointerover"),
            (N = t === "mouseout" || t === "pointerout"),
            O &&
              l !== xc &&
              (tt = l.relatedTarget || l.fromElement) &&
              (nn(tt) || tt[Cn]))
          )
            break t;
          (N || O) &&
            ((tt =
              j.window === j
                ? j
                : (O = j.ownerDocument)
                  ? O.defaultView || O.parentWindow
                  : window),
            N
              ? ((O = l.relatedTarget || l.toElement),
                (N = _),
                (O = O ? nn(O) : null),
                O !== null &&
                  ((yt = d(O)),
                  (at = O.tag),
                  O !== yt || (at !== 5 && at !== 27 && at !== 6)) &&
                  (O = null))
              : ((N = null), (O = _)),
            N !== O &&
              ((at = wf),
              (X = "onMouseLeave"),
              (M = "onMouseEnter"),
              (A = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((at = qf),
                (X = "onPointerLeave"),
                (M = "onPointerEnter"),
                (A = "pointer")),
              (yt = N == null ? tt : Ra(N)),
              (z = O == null ? tt : Ra(O)),
              (tt = new at(X, A + "leave", N, l, j)),
              (tt.target = yt),
              (tt.relatedTarget = z),
              (X = null),
              nn(j) === _ &&
                ((at = new at(M, A + "enter", O, l, j)),
                (at.target = z),
                (at.relatedTarget = yt),
                (X = at)),
              (yt = X),
              (at = N && O ? k(N, O, mg) : null),
              N !== null && Bd(Q, tt, N, at, !1),
              O !== null && yt !== null && Bd(Q, yt, O, at, !0)));
        }
        t: {
          if (
            ((N = _ ? Ra(_) : window),
            (O = N.nodeName && N.nodeName.toLowerCase()),
            O === "select" || (O === "input" && N.type === "file"))
          )
            var nt = Jf;
          else if (Zf(N))
            if (Ff) nt = y1;
            else {
              nt = g1;
              var At = h1;
            }
          else
            ((O = N.nodeName),
              !O ||
              O.toLowerCase() !== "input" ||
              (N.type !== "checkbox" && N.type !== "radio")
                ? _ && Ac(_.elementType) && (nt = Jf)
                : (nt = v1));
          if (nt && (nt = nt(t, _))) {
            Kf(Q, nt, l, j);
            break t;
          }
          At && At(t, N, _);
        }
        switch (((At = _ ? Ra(_) : window), t)) {
          case "focusin":
            (Zf(At) || At.contentEditable === "true") &&
              ((qn = At), (Yc = _), (Ya = null));
            break;
          case "focusout":
            Ya = Yc = qn = null;
            break;
          case "mousedown":
            qc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((qc = !1), lr(Q, l, j));
            break;
          case "selectionchange":
            if (b1) break;
          case "keydown":
          case "keyup":
            lr(Q, l, j);
        }
        var st;
        if (Uc)
          t: {
            switch (t) {
              case "compositionstart":
                var rt = "onCompositionStart";
                break t;
              case "compositionend":
                rt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                rt = "onCompositionUpdate";
                break t;
            }
            rt = void 0;
          }
        else
          Yn
            ? Xf(t, l) && (rt = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (rt = "onCompositionStart");
        (rt &&
          (Lf &&
            l.locale !== "ko" &&
            (Yn || rt !== "onCompositionStart"
              ? rt === "onCompositionEnd" && Yn && (st = Bf())
              : ((Ml = j),
                (zc = "value" in Ml ? Ml.value : Ml.textContent),
                (Yn = !0))),
          (At = Vi(_, rt)),
          0 < At.length &&
            ((rt = new Yf(rt, t, null, l, j)),
            Q.push({ event: rt, listeners: At }),
            st
              ? (rt.data = st)
              : ((st = Qf(l)), st !== null && (rt.data = st)))),
          (st = s1 ? f1(t, l) : r1(t, l)) &&
            ((rt = Vi(_, "onBeforeInput")),
            0 < rt.length &&
              ((At = new Yf("onBeforeInput", "beforeinput", null, l, j)),
              Q.push({ event: At, listeners: rt }),
              (At.data = st))),
          sg(Q, t, _, l, j));
      }
      Ud(Q, e);
    });
  }
  function su(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function Vi(t, e) {
    for (var l = e + "Capture", n = []; t !== null;) {
      var a = t,
        u = a.stateNode;
      if (
        ((a = a.tag),
        (a !== 5 && a !== 26 && a !== 27) ||
          u === null ||
          ((a = Ca(t, l)),
          a != null && n.unshift(su(t, a, u)),
          (a = Ca(t, e)),
          a != null && n.push(su(t, a, u))),
        t.tag === 3)
      )
        return n;
      t = t.return;
    }
    return [];
  }
  function mg(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Bd(t, e, l, n, a) {
    for (var u = e._reactName, o = []; l !== null && l !== n;) {
      var f = l,
        S = f.alternate,
        _ = f.stateNode;
      if (((f = f.tag), S !== null && S === n)) break;
      ((f !== 5 && f !== 26 && f !== 27) ||
        _ === null ||
        ((S = _),
        a
          ? ((_ = Ca(l, u)), _ != null && o.unshift(su(l, _, S)))
          : a || ((_ = Ca(l, u)), _ != null && o.push(su(l, _, S)))),
        (l = l.return));
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var hg = /\r\n?/g,
    gg = /\u0000|\uFFFD/g;
  function Hd(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        hg,
        `
`,
      )
      .replace(gg, "");
  }
  function wd(t, e) {
    return ((e = Hd(e)), Hd(t) === e);
  }
  function Ut(t, e, l, n, a, u) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || (e === "textarea" && n === "") || Bn(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Bn(t, "" + n);
        else return;
        break;
      case "className":
        Bu(t, "class", n);
        break;
      case "tabIndex":
        Bu(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Bu(t, l, n);
        break;
      case "style":
        Df(t, n, u);
        return;
      case "data":
        if (e !== "object") {
          Bu(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          t.removeAttribute(l);
          break;
        }
        ((n = Hu(n)), t.setAttribute(l, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (l === "formAction"
              ? (e !== "input" && Ut(t, e, "name", a.name, a, null),
                Ut(t, e, "formEncType", a.formEncType, a, null),
                Ut(t, e, "formMethod", a.formMethod, a, null),
                Ut(t, e, "formTarget", a.formTarget, a, null))
              : (Ut(t, e, "encType", a.encType, a, null),
                Ut(t, e, "method", a.method, a, null),
                Ut(t, e, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        ((n = Hu(n)), t.setAttribute(l, n));
        break;
      case "onClick":
        n != null && (t.onclick = Ie);
        return;
      case "onScroll":
        n != null && St("scroll", t);
        return;
      case "onScrollEnd":
        n != null && St("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(s(61));
          if (((l = n.__html), l != null)) {
            if (a.children != null) throw Error(s(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((l = Hu(n)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? t.setAttribute(l, n)
          : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol"
          ? t.setAttribute(l, "")
          : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0
          ? t.setAttribute(l, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? t.setAttribute(l, n)
            : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? t.setAttribute(l, n)
          : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? t.removeAttribute(l)
          : t.setAttribute(l, n);
        break;
      case "popover":
        (St("beforetoggle", t), St("toggle", t), ju(t, "popover", n));
        break;
      case "xlinkActuate":
        sl(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        sl(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        sl(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        sl(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        sl(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        sl(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        sl(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        sl(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        sl(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        ju(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")
        )
          ((l = jh.get(l) || l), ju(t, l, n));
        else return;
    }
    _t = !0;
  }
  function Ts(t, e, l, n, a, u) {
    switch (l) {
      case "style":
        Df(t, n, u);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(s(61));
          if (((l = n.__html), l != null)) {
            if (a.children != null) throw Error(s(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Bn(t, n);
        else if (typeof n == "number" || typeof n == "bigint") Bn(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && St("scroll", t);
        return;
      case "onScrollEnd":
        n != null && St("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = Ie);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Tf.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((a = l.endsWith("Capture")),
              (u = l.slice(2, a ? l.length - 7 : void 0)),
              (e = t[ve] || null),
              (e = e != null ? e[l] : null),
              typeof e == "function" && t.removeEventListener(u, e, a),
              typeof n == "function")
            ) {
              (typeof e != "function" &&
                e !== null &&
                (l in t
                  ? (t[l] = null)
                  : t.hasAttribute(l) && t.removeAttribute(l)),
                t.addEventListener(u, n, a));
              break t;
            }
            ((_t = !0),
              l in t
                ? (t[l] = n)
                : n === !0
                  ? t.setAttribute(l, "")
                  : ju(t, l, n));
          }
        return;
    }
    _t = !0;
  }
  function ce(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (St("error", t), St("load", t));
        var n = !1,
          a = !1,
          u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var o = l[u];
            if (o != null)
              switch (u) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, e));
                default:
                  Ut(t, e, u, o, l, null);
              }
          }
        (a && Ut(t, e, "srcSet", l.srcSet, l, null),
          n && Ut(t, e, "src", l.src, l, null));
        return;
      case "input":
        St("invalid", t);
        var f = (u = o = a = null),
          S = null,
          _ = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var j = l[n];
            if (j != null)
              switch (n) {
                case "name":
                  a = j;
                  break;
                case "type":
                  o = j;
                  break;
                case "checked":
                  S = j;
                  break;
                case "defaultChecked":
                  _ = j;
                  break;
                case "value":
                  u = j;
                  break;
                case "defaultValue":
                  f = j;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (j != null) throw Error(s(137, e));
                  break;
                default:
                  Ut(t, e, n, j, l, null);
              }
          }
        zf(t, u, f, S, _, o, a, !1);
        return;
      case "select":
        (St("invalid", t), (n = o = u = null));
        for (a in l)
          if (l.hasOwnProperty(a) && ((f = l[a]), f != null))
            switch (a) {
              case "value":
                u = f;
                break;
              case "defaultValue":
                o = f;
                break;
              case "multiple":
                n = f;
              default:
                Ut(t, e, a, f, l, null);
            }
        ((e = u),
          (l = o),
          (t.multiple = !!n),
          e != null ? jn(t, !!n, e, !1) : l != null && jn(t, !!n, l, !0));
        return;
      case "textarea":
        (St("invalid", t), (u = a = n = null));
        for (o in l)
          if (l.hasOwnProperty(o) && ((f = l[o]), f != null))
            switch (o) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                a = f;
                break;
              case "children":
                u = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(s(91));
                break;
              default:
                Ut(t, e, o, f, l, null);
            }
        Cf(t, n, a, u);
        return;
      case "option":
        for (S in l)
          l.hasOwnProperty(S) &&
            ((n = l[S]), n != null) &&
            (S === "selected"
              ? (t.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : Ut(t, e, S, n, l, null));
        return;
      case "dialog":
        (St("beforetoggle", t),
          St("toggle", t),
          St("cancel", t),
          St("close", t));
        break;
      case "iframe":
      case "object":
        St("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < ou.length; n++) St(ou[n], t);
        break;
      case "image":
        (St("error", t), St("load", t));
        break;
      case "details":
        St("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (St("error", t), St("load", t));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (_ in l)
          if (l.hasOwnProperty(_) && ((n = l[_]), n != null))
            switch (_) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, e));
              default:
                Ut(t, e, _, n, l, null);
            }
        return;
      default:
        if (Ac(e)) {
          for (j in l)
            l.hasOwnProperty(j) &&
              ((n = l[j]), n !== void 0 && Ts(t, e, j, n, l, void 0));
          return;
        }
    }
    for (f in l)
      l.hasOwnProperty(f) && ((n = l[f]), n != null && Ut(t, e, f, n, l, null));
  }
  var vg = {};
  function yg(t, e, l, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var a = null,
          u = null,
          o = null,
          f = null,
          S = null,
          _ = null,
          j = null;
        for (O in l) {
          var Q = l[O];
          if (l.hasOwnProperty(O) && Q != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = Q;
              default:
                n.hasOwnProperty(O) || Ut(t, e, O, null, n, Q);
            }
        }
        for (var N in n) {
          var O = n[N];
          if (((Q = l[N]), n.hasOwnProperty(N) && (O != null || Q != null)))
            switch (N) {
              case "type":
                (O !== Q && (_t = !0), (u = O));
                break;
              case "name":
                (O !== Q && (_t = !0), (a = O));
                break;
              case "checked":
                (O !== Q && (_t = !0), (_ = O));
                break;
              case "defaultChecked":
                (O !== Q && (_t = !0), (j = O));
                break;
              case "value":
                (O !== Q && (_t = !0), (o = O));
                break;
              case "defaultValue":
                (O !== Q && (_t = !0), (f = O));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null) throw Error(s(137, e));
                break;
              default:
                O !== Q && Ut(t, e, N, O, n, Q);
            }
        }
        Ec(t, o, f, S, _, j, u, a);
        return;
      case "select":
        O = o = f = N = null;
        for (u in l)
          if (((S = l[u]), l.hasOwnProperty(u) && S != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                O = S;
              default:
                n.hasOwnProperty(u) || Ut(t, e, u, null, n, S);
            }
        for (a in n)
          if (
            ((u = n[a]),
            (S = l[a]),
            n.hasOwnProperty(a) && (u != null || S != null))
          )
            switch (a) {
              case "value":
                (u !== S && (_t = !0), (N = u));
                break;
              case "defaultValue":
                (u !== S && (_t = !0), (f = u));
                break;
              case "multiple":
                (u !== S && (_t = !0), (o = u));
              default:
                u !== S && Ut(t, e, a, u, n, S);
            }
        ((e = f),
          (l = o),
          (n = O),
          N != null
            ? jn(t, !!l, N, !1)
            : !!n != !!l &&
              (e != null ? jn(t, !!l, e, !0) : jn(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        O = N = null;
        for (f in l)
          if (
            ((a = l[f]),
            l.hasOwnProperty(f) && a != null && !n.hasOwnProperty(f))
          )
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ut(t, e, f, null, n, a);
            }
        for (o in n)
          if (
            ((a = n[o]),
            (u = l[o]),
            n.hasOwnProperty(o) && (a != null || u != null))
          )
            switch (o) {
              case "value":
                (a !== u && (_t = !0), (N = a));
                break;
              case "defaultValue":
                (a !== u && (_t = !0), (O = a));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(s(91));
                break;
              default:
                a !== u && Ut(t, e, o, a, n, u);
            }
        Rf(t, N, O);
        return;
      case "option":
        for (var tt in l)
          ((N = l[tt]),
            l.hasOwnProperty(tt) &&
              N != null &&
              !n.hasOwnProperty(tt) &&
              (tt === "selected"
                ? (t.selected = !1)
                : Ut(t, e, tt, null, n, N)));
        for (S in n)
          ((N = n[S]),
            (O = l[S]),
            n.hasOwnProperty(S) &&
              N !== O &&
              (N != null || O != null) &&
              (S === "selected"
                ? (N !== O && (_t = !0),
                  (t.selected =
                    N && typeof N != "function" && typeof N != "symbol"))
                : Ut(t, e, S, N, n, O)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var at in l)
          ((N = l[at]),
            l.hasOwnProperty(at) &&
              N != null &&
              !n.hasOwnProperty(at) &&
              Ut(t, e, at, null, n, N));
        for (_ in n)
          if (
            ((N = n[_]),
            (O = l[_]),
            n.hasOwnProperty(_) && N !== O && (N != null || O != null))
          )
            switch (_) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null) throw Error(s(137, e));
                break;
              default:
                Ut(t, e, _, N, n, O);
            }
        return;
      default:
        if (Ac(e)) {
          for (var yt in l)
            ((N = l[yt]),
              l.hasOwnProperty(yt) &&
                N !== void 0 &&
                !n.hasOwnProperty(yt) &&
                Ts(t, e, yt, void 0, n, N));
          for (j in n)
            ((N = n[j]),
              (O = l[j]),
              !n.hasOwnProperty(j) ||
                N === O ||
                (N === void 0 && O === void 0) ||
                Ts(t, e, j, N, n, O));
          return;
        }
    }
    for (var M in l)
      ((N = l[M]),
        l.hasOwnProperty(M) &&
          N != null &&
          !n.hasOwnProperty(M) &&
          Ut(t, e, M, null, n, N));
    for (Q in n)
      ((N = n[Q]),
        (O = l[Q]),
        !n.hasOwnProperty(Q) ||
          N === O ||
          (N == null && O == null) ||
          Ut(t, e, Q, N, n, O));
  }
  function Yd(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function pg() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0;
        n < l.length;
        n++
      ) {
        var a = l[n],
          u = a.transferSize,
          o = a.initiatorType,
          f = a.duration;
        if (u && f && Yd(o)) {
          for (o = 0, f = a.responseEnd, n += 1; n < l.length; n++) {
            var S = l[n],
              _ = S.startTime;
            if (_ > f) break;
            var j = S.transferSize,
              Q = S.initiatorType;
            j &&
              Yd(Q) &&
              ((S = S.responseEnd), (o += j * (S < f ? 1 : (f - _) / (S - _))));
          }
          if ((--n, (e += (8 * (u + o)) / (a.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var As = null,
    xs = null;
  function fu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function qd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ld(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Gd(t, e, l, n) {
    return (
      (l = fu(l).createElement(t)),
      (l[le] = n),
      (l[ve] = e),
      ce(l, t, e),
      kt(l),
      l
    );
  }
  function Ns(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ms = null;
  function bg() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Ms
        ? !1
        : ((Ms = t), !0)
      : ((Ms = null), !1);
  }
  var _s = typeof setTimeout == "function" ? setTimeout : void 0,
    Sg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Vd = typeof Promise == "function" ? Promise : void 0,
    Xd =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : _s,
    Eg =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Vd < "u"
          ? function (t) {
              return Vd.resolve(null).then(t).catch(Tg);
            }
          : _s;
  function Tg(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Kl(t) {
    return t === "head";
  }
  function Qd(t, e) {
    var l = e,
      n = 0;
    do {
      var a = l.nextSibling;
      if ((t.removeChild(l), a && a.nodeType === 8))
        if (((l = a.data), l === "/$" || l === "/&")) {
          if (n === 0) {
            (t.removeChild(a), pa(e));
            return;
          }
          n--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          n++;
        else if (l === "html") Bs(t.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = t.ownerDocument.head), Bs(l));
          for (var u = l.firstChild; u;) {
            var o = u.nextSibling,
              f = u.nodeName;
            (u[za] ||
              f === "SCRIPT" ||
              f === "STYLE" ||
              (f === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(u),
              (u = o));
          }
        } else l === "body" && Bs(t.ownerDocument.body);
      l = a;
    } while (l);
    pa(e);
  }
  function Zd(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (
        (l.nodeType === 1
          ? e
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (e
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((l = n.data), l === "/$")) {
          if (t === 0) break;
          t--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || t++;
      l = n;
    } while (l);
  }
  function Kd(t, e, l) {
    if (
      ((e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e),
      (t.style.viewTransitionName = e),
      l != null && (t.style.viewTransitionClass = l),
      (l = getComputedStyle(t)),
      l.display === "inline")
    ) {
      if (((e = t.getClientRects()), e.length === 1)) var n = 1;
      else
        for (var a = (n = 0); a < e.length; a++) {
          var u = e[a];
          0 < u.width && 0 < u.height && n++;
        }
      n === 1 &&
        ((t = t.style),
        (t.display = e.length === 1 ? "inline-block" : "block"),
        (t.marginTop = "-" + l.paddingTop),
        (t.marginBottom = "-" + l.paddingBottom));
    }
  }
  function Jd(t, e) {
    ((t = t.style), (e = e.style));
    var l =
      e != null
        ? e.hasOwnProperty("viewTransitionName")
          ? e.viewTransitionName
          : e.hasOwnProperty("view-transition-name")
            ? e["view-transition-name"]
            : null
        : null;
    ((t.viewTransitionName =
      l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      (l =
        e != null
          ? e.hasOwnProperty("viewTransitionClass")
            ? e.viewTransitionClass
            : e.hasOwnProperty("view-transition-class")
              ? e["view-transition-class"]
              : null
          : null),
      (t.viewTransitionClass =
        l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      t.display === "inline-block" &&
        (e == null
          ? (t.display = t.margin = "")
          : ((l = e.display),
            (t.display = l == null || typeof l == "boolean" ? "" : l),
            (l = e.margin),
            l != null
              ? (t.margin = l)
              : ((l = e.hasOwnProperty("marginTop")
                  ? e.marginTop
                  : e["margin-top"]),
                (t.marginTop = l == null || typeof l == "boolean" ? "" : l),
                (e = e.hasOwnProperty("marginBottom")
                  ? e.marginBottom
                  : e["margin-bottom"]),
                (t.marginBottom =
                  e == null || typeof e == "boolean" ? "" : e)))));
  }
  function Ag(t, e, l) {
    return (
      (l = l.ownerDocument.defaultView),
      {
        rect: t,
        abs: e.position === "absolute" || e.position === "fixed",
        clip:
          e.clipPath !== "none" ||
          e.overflow !== "visible" ||
          e.filter !== "none" ||
          e.mask !== "none" ||
          e.mask !== "none" ||
          e.borderRadius !== "0px",
        view:
          0 <= t.bottom &&
          0 <= t.right &&
          t.top <= l.innerHeight &&
          t.left <= l.innerWidth,
      }
    );
  }
  function zs(t) {
    var e = t.getBoundingClientRect(),
      l = getComputedStyle(t);
    return Ag(e, l, t);
  }
  function xg(t) {
    return t.documentElement.clientHeight;
  }
  function Ng(t) {
    (this.addEventListener("load", t), this.addEventListener("error", t));
  }
  function Mg(t, e, l, n, a, u, o, f, S) {
    var _ = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var j = _.startViewTransition({
        update: function () {
          var N = _.defaultView,
            O = N.navigation && N.navigation.transition,
            tt = _.fonts.status;
          n();
          var at = [];
          if (
            (tt === "loaded" &&
              (xg(_), _.fonts.status === "loading" && at.push(_.fonts.ready)),
            (tt = at.length),
            t !== null)
          )
            for (var yt = t.suspenseyImages, M = 0, A = 0; A < yt.length; A++) {
              var z = yt[A];
              if (!z.complete) {
                var X = z.getBoundingClientRect();
                if (
                  0 < X.bottom &&
                  0 < X.right &&
                  X.top < N.innerHeight &&
                  X.left < N.innerWidth
                ) {
                  if (((M += hm(z)), M > Zi)) {
                    at.length = tt;
                    break;
                  }
                  ((z = new Promise(Ng.bind(z))), at.push(z));
                }
              }
            }
          if (0 < at.length)
            return (
              (N = Promise.race([
                Promise.all(at),
                new Promise(function (nt) {
                  return setTimeout(nt, 500);
                }),
              ]).then(a, a)),
              (O ? Promise.allSettled([O.finished, N]) : N).then(u, u)
            );
          if ((a(), O)) return O.finished.then(u, u);
          u();
        },
        types: l,
      });
      _.__reactViewTransition = j;
      var Q = [];
      return (
        j.ready.then(
          function () {
            for (
              var N = _.documentElement.getAnimations({ subtree: !0 }), O = 0;
              O < N.length;
              O++
            ) {
              var tt = N[O],
                at = tt.effect,
                yt = at.pseudoElement;
              if (yt != null && yt.startsWith("::view-transition")) {
                (Q.push(tt), (tt = at.getKeyframes()));
                for (var M = (yt = void 0), A = !0, z = 0; z < tt.length; z++) {
                  var X = tt[z],
                    nt = X.width;
                  if (yt === void 0) yt = nt;
                  else if (yt !== nt) {
                    A = !1;
                    break;
                  }
                  if (((nt = X.height), M === void 0)) M = nt;
                  else if (M !== nt) {
                    A = !1;
                    break;
                  }
                  (delete X.width,
                    delete X.height,
                    X.transform === "none" && delete X.transform);
                }
                A &&
                  yt !== void 0 &&
                  M !== void 0 &&
                  (at.setKeyframes(tt),
                  (A = getComputedStyle(at.target, at.pseudoElement)),
                  A.width !== yt || A.height !== M) &&
                  ((A = tt[0]),
                  (A.width = yt),
                  (A.height = M),
                  (A = tt[tt.length - 1]),
                  (A.width = yt),
                  (A.height = M),
                  at.setKeyframes(tt));
              }
            }
            o();
          },
          function (N) {
            _.__reactViewTransition === j && (_.__reactViewTransition = null);
            try {
              (typeof N == "object" &&
                N !== null &&
                N.name === "InvalidStateError" &&
                (N.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  N.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  N.message ===
                    "Skipping view transition because viewport size changed." ||
                  N.message ===
                    "Transition was aborted because of invalid state") &&
                (N = null),
                N !== null && S(N));
            } finally {
              (n(), a(), o());
            }
          },
        ),
        j.finished.finally(function () {
          for (var N = 0; N < Q.length; N++) Q[N].cancel();
          (_.__reactViewTransition === j && (_.__reactViewTransition = null),
            f());
        }),
        j
      );
    } catch {
      return (n(), a(), o(), null);
    }
  }
  function Nn(t, e) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + t + "(" + e + ")"));
  }
  ((Nn.prototype.animate = function (t, e) {
    return (
      (e = typeof e == "number" ? { duration: e } : K({}, e)),
      (e.pseudoElement = this._selector),
      this._scope.animate(t, e)
    );
  }),
    (Nn.prototype.getAnimations = function () {
      for (
        var t = this._scope,
          e = this._selector,
          l = t.getAnimations({ subtree: !0 }),
          n = [],
          a = 0;
        a < l.length;
        a++
      ) {
        var u = l[a].effect;
        u !== null && u.target === t && u.pseudoElement === e && n.push(l[a]);
      }
      return n;
    }),
    (Nn.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function Fd(t) {
    return {
      name: t,
      group: new Nn("group", t),
      imagePair: new Nn("image-pair", t),
      old: new Nn("old", t),
      new: new Nn("new", t),
    };
  }
  function De(t) {
    ((this._fragmentFiber = t),
      (this._observers = this._eventListeners = null));
  }
  De.prototype.addEventListener = function (t, e, l) {
    var n = null,
      a = null;
    if (!(
      l != null &&
      typeof l != "boolean" &&
      ((n = l.signal || null), n !== null && n.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (kd(u, t, e, l) === -1) {
        var o = this,
          f = e;
        (l != null &&
          typeof l != "boolean" &&
          l.once === !0 &&
          (f = function (S) {
            (o.removeEventListener(t, e, l),
              typeof e == "function" ? e.call(this, S) : e.handleEvent(S));
          }),
          n !== null &&
            ((a = o.removeEventListener.bind(o, t, e, l)),
            n.addEventListener("abort", a, { once: !0 }),
            (a = n.removeEventListener.bind(n, "abort", a))),
          (n = da(l)),
          u.push({
            type: t,
            listener: e,
            optionsOrUseCapture: l,
            attachedListener: f,
            cleanup: a,
          }),
          r(this._fragmentFiber.child, !1, _g, t, f, n));
      }
      this._eventListeners = u;
    }
  };
  function _g(t, e, l, n) {
    return (B(t).addEventListener(e, l, n), !1);
  }
  De.prototype.removeEventListener = function (t, e, l) {
    var n = this._eventListeners;
    if (n !== null && ((e = kd(n, t, e, l)), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var u = a.cleanup;
      ((a = da(a.optionsOrUseCapture)),
        r(this._fragmentFiber.child, !1, zg, t, l, a),
        n.splice(e, 1),
        u !== null && u());
    }
  };
  function zg(t, e, l, n) {
    return (B(t).removeEventListener(e, l, n), !1);
  }
  function da(t) {
    return t != null &&
      typeof t != "boolean" &&
      (t.once === !0 || t.signal instanceof AbortSignal)
      ? { capture: t.capture, passive: t.passive }
      : t;
  }
  function $d(t) {
    return t == null
      ? "c=0"
      : typeof t == "boolean"
        ? "c=" + (t ? "1" : "0")
        : "c=" + (t.capture ? "1" : "0");
  }
  function kd(t, e, l, n) {
    if (t.length === 0) return -1;
    n = $d(n);
    for (var a = 0; a < t.length; a++) {
      var u = t[a];
      if (u.type === e && u.listener === l && $d(u.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  ((De.prototype.dispatchEvent = function (t) {
    var e = E(this._fragmentFiber);
    if (e === null) return !0;
    e = B(e);
    var l = this._eventListeners;
    if ((l !== null && 0 < l.length) || !t.bubbles) {
      var n =
        e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var a = 0; a < l.length; a++) {
          var u = l[a];
          n.addEventListener(
            u.type,
            u.attachedListener,
            da(u.optionsOrUseCapture),
          );
        }
      if ((e.appendChild(n), (t = n.dispatchEvent(t)), l))
        for (a = 0; a < l.length; a++)
          ((u = l[a]),
            n.removeEventListener(
              u.type,
              u.attachedListener,
              da(u.optionsOrUseCapture),
            ));
      return (e.removeChild(n), t);
    }
    return e.dispatchEvent(t);
  }),
    (De.prototype.focus = function (t) {
      r(this._fragmentFiber.child, !0, Id, t, void 0, void 0);
    }));
  function Id(t, e) {
    return t.tag === 6 ? !1 : ((t = B(t)), Lg(t, e));
  }
  De.prototype.focusLast = function (t) {
    var e = [];
    r(this._fragmentFiber.child, !0, Rs, e, void 0, void 0);
    for (var l = e.length - 1; 0 <= l && !Id(e[l], t); l--);
  };
  function Rs(t, e) {
    return (e.push(t), !1);
  }
  De.prototype.blur = function () {
    var t = E(this._fragmentFiber);
    t !== null &&
      ((t = B(t)),
      (t = fu(t).activeElement),
      t !== null && r(this._fragmentFiber.child, !1, Rg, t, void 0, void 0));
  };
  function Rg(t, e) {
    return t.tag === 6
      ? !1
      : ((t = B(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  De.prototype.observeUsing = function (t) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(t),
      r(this._fragmentFiber.child, !1, Cg, t, void 0, void 0));
  };
  function Cg(t, e) {
    return (t.tag === 6 || ((t = B(t)), e.observe(t)), !1);
  }
  De.prototype.unobserveUsing = function (t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      (e.delete(t), r(this._fragmentFiber.child, !1, Og, t, void 0, void 0));
      for (var l = (e = 0); l < Fe.length; l++) {
        var n = Fe[l];
        n.fragmentInstance === this && n.observer === t
          ? t.unobserve(n.instance)
          : (Fe[e++] = n);
      }
      Fe.length = e;
    }
  };
  function Og(t, e) {
    return (t.tag === 6 || ((t = B(t)), e.unobserve(t)), !1);
  }
  var Fe = [],
    Cs = !1;
  function Dg(t, e, l) {
    (Fe.push({ fragmentInstance: t, observer: e, instance: l }),
      Cs ||
        ((Cs = !0),
        Gg(function () {
          Cs = !1;
          var n = Fe;
          Fe = [];
          for (var a = 0; a < n.length; a++) {
            var u = n[a];
            u.observer.unobserve(u.instance);
          }
        })));
  }
  De.prototype.getClientRects = function () {
    var t = [];
    return (r(this._fragmentFiber.child, !1, Ug, t, void 0, void 0), t);
  };
  function Ug(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      (l.selectNodeContents(t), e.push.apply(e, l.getClientRects()));
    } else ((t = B(t)), e.push.apply(e, t.getClientRects()));
    return !1;
  }
  ((De.prototype.getRootNode = function (t) {
    var e = E(this._fragmentFiber);
    return e === null ? this : B(e).getRootNode(t);
  }),
    (De.prototype.compareDocumentPosition = function (t) {
      var e = E(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      r(this._fragmentFiber.child, !1, Rs, l, void 0, void 0);
      var n = B(e);
      if (l.length === 0) {
        if (((l = n), C(this._fragmentFiber))) {
          t: {
            for (e = this._fragmentFiber.return; e !== null;) {
              if (e.tag === 4) {
                e = e.stateNode.containerInfo;
                break t;
              }
              if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
              e = e.return;
            }
            e = null;
          }
          e != null && (l = e);
        }
        e = this._fragmentFiber;
        var a = (n = l.compareDocumentPosition(t));
        return (
          l === t
            ? (a = Node.DOCUMENT_POSITION_CONTAINS)
            : n & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((l = U(e)[1]),
              l === null
                ? (a = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = B(l).compareDocumentPosition(t)),
                  (a =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((e = B(l[0])), (a = B(l[l.length - 1])));
      var u = C(this._fragmentFiber) ? e.parentElement : n;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((n = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var o = e.compareDocumentPosition(t),
        f = a.compareDocumentPosition(t),
        S =
          o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          f & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (f =
          n &&
          u &&
          o & Node.DOCUMENT_POSITION_FOLLOWING &&
          f & Node.DOCUMENT_POSITION_PRECEDING),
        (e =
          (n && e === t) || (u && a === t) || S || f
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!n && e === t) || (!u && a === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : o),
        e & Node.DOCUMENT_POSITION_DISCONNECTED ||
        e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        jg(e, this._fragmentFiber, l[0], l[l.length - 1], t)
          ? e
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function jg(t, e, l, n, a) {
    var u = nn(a);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((l = !!u))
        t: {
          for (; u !== null;) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return (
          (u = a.ownerDocument),
          a === u || a === u.documentElement || a === u.body
        );
      t: {
        for (u = e, e = E(e); u !== null;) {
          if (!(
            (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
            (u !== e && u.alternate !== e)
          )) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING
      ? ((e = !!u) &&
          !(e = u === l) &&
          ((e = k(l, u, $)),
          e === null
            ? (e = !1)
            : (r(e, !0, G, u, l), (u = H), (H = null), (e = u !== null))),
        e)
      : t & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((e = !!u) &&
            !(e = u === n) &&
            ((e = k(n, u, $)),
            e === null
              ? (e = !1)
              : (r(e, !0, V, u, n), (u = H), (F = H = null), (e = u !== null))),
          e)
        : !1;
  }
  function Wd(t, e) {
    var l = t.ownerDocument.createRange();
    (l.selectNodeContents(t),
      (t = l.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + t.left,
        e
          ? window.scrollY + t.top
          : window.scrollY + t.bottom - window.innerHeight,
      ));
  }
  De.prototype.scrollIntoView = function (t) {
    if (typeof t == "object") throw Error(s(566));
    var e = [];
    r(this._fragmentFiber.child, !1, Rs, e, void 0, void 0);
    var l = t !== !1;
    if (e.length === 0) {
      var n = U(this._fragmentFiber);
      if (
        ((n = l ? n[1] || n[0] || E(this._fragmentFiber) : n[0] || n[1]),
        n === null)
      )
        return;
      if (n.tag === 6) {
        ((t = B(n)), Wd(t, l));
        return;
      }
      if (((n = B(n)), n.nodeType !== 9)) {
        if (n.nodeType === 11) {
          ((l = "host" in n ? n.host : null),
            l !== null && l.scrollIntoView(t));
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length);) {
      var a = e[n];
      (a.tag === 6 ? ((a = B(a)), Wd(a, l)) : B(a).scrollIntoView(t),
        (n += l ? -1 : 1));
    }
  };
  function Bg(t, e) {
    return ((t = B(t)), Pd(t, e), !1);
  }
  function Pd(t, e) {
    (t.reactFragments == null && (t.reactFragments = new Set()),
      t.reactFragments.add(e));
  }
  function tm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          da(a.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((l = e._observers),
      l !== null &&
        l.forEach(function (u) {
          for (var o = 0, f = 0; f < Fe.length; f++) {
            var S = Fe[f];
            (S.fragmentInstance !== e ||
              S.observer !== u ||
              S.instance !== t) &&
              (Fe[o++] = S);
          }
          ((Fe.length = o), u.observe(t));
        }),
      Pd(t, e));
  }
  function Hg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          da(a.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((l = e._observers),
      l !== null &&
        l.forEach(function (u) {
          typeof u.rootMargin == "string" ? Dg(e, u, t) : u.unobserve(t);
        }),
      t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Os(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Os(l), Uu(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function wg(t, e, l, n) {
    for (; t.nodeType === 1;) {
      var a = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (n) {
        if (!t[za])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((u = t.getAttribute("rel")),
                u === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== a.rel ||
                t.getAttribute("href") !==
                  (a.href == null || a.href === "" ? null : a.href) ||
                t.getAttribute("crossorigin") !==
                  (a.crossOrigin == null ? null : a.crossOrigin) ||
                t.getAttribute("title") !== (a.title == null ? null : a.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (a.src == null ? null : a.src) ||
                  t.getAttribute("type") !== (a.type == null ? null : a.type) ||
                  t.getAttribute("crossorigin") !==
                    (a.crossOrigin == null ? null : a.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = Le(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Yg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = Le(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function em(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Le(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Ds(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Us(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function qg(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading") e();
    else {
      var n = function () {
        (e(), l.removeEventListener("DOMContentLoaded", n));
      };
      (l.addEventListener("DOMContentLoaded", n), (t._reactRetry = n));
    }
  }
  function Le(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var js = null;
  function lm(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0) return Le(t.nextSibling);
          e--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function nm(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else (l !== "/$" && l !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Lg(t, e) {
    function l() {
      n = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      (t.ownerDocument.addEventListener("focus", l, !0),
        (t.focus || HTMLElement.prototype.focus).call(t, e));
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return n;
  }
  function Gg(t) {
    Xd(function () {
      Xd(function (e) {
        return t(e);
      });
    });
  }
  function am(t, e, l) {
    switch (((e = fu(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(s(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(s(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(s(454));
        return t;
      default:
        throw Error(s(451));
    }
  }
  function um(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && Ut(t, e, n, null, vg, a);
    }
    (l.dangerouslySetInnerHTML != null && (t.textContent = ""),
      t.onclick === Ie && (t.onclick = null),
      Uu(t));
  }
  function Bs(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    Uu(t);
  }
  var Ge = new Map(),
    im = new Set();
  function ru(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Tl = ft.d;
  ft.d = { f: Vg, r: Xg, D: Qg, C: Zg, L: Kg, m: Jg, X: $g, S: Fg, M: kg };
  function Vg() {
    var t = Tl.f(),
      e = Hi();
    return t || e;
  }
  function Xg(t) {
    var e = On(t);
    e !== null && e.tag === 5 && e.type === "form" ? o0(e) : Tl.r(t);
  }
  var ma = typeof document > "u" ? null : document;
  function cm(t, e, l) {
    var n = ma;
    if (n && typeof e == "string" && e) {
      var a = Ue(e);
      ((a = 'link[rel="' + t + '"][href="' + a + '"]'),
        typeof l == "string" && (a += '[crossorigin="' + l + '"]'),
        im.has(a) ||
          (im.add(a),
          (t = { rel: t, crossOrigin: l, href: e }),
          n.querySelector(a) === null &&
            ((e = n.createElement("link")),
            ce(e, "link", t),
            kt(e),
            n.head.appendChild(e))));
    }
  }
  function Qg(t) {
    (Tl.D(t), cm("dns-prefetch", t, null));
  }
  function Zg(t, e) {
    (Tl.C(t, e), cm("preconnect", t, e));
  }
  function Kg(t, e, l) {
    Tl.L(t, e, l);
    var n = ma;
    if (n && t && e) {
      var a = 'link[rel="preload"][as="' + Ue(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((a += '[imagesrcset="' + Ue(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (a += '[imagesizes="' + Ue(l.imageSizes) + '"]'))
        : (a += '[href="' + Ue(t) + '"]');
      var u = a;
      switch (e) {
        case "style":
          u = ha(t);
          break;
        case "script":
          u = ga(t);
      }
      if (!(
        Ge.has(u) ||
        ((t = K(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l,
        )),
        Ge.set(u, t),
        n.querySelector(a) !== null ||
          (e === "style" && n.querySelector(du(u))) ||
          (e === "script" && n.querySelector(mu(u))))
      )) {
        var o = n.createElement("link");
        (ce(o, "link", t),
          e === "style" &&
            ((o[Du] = !0),
            (o.onload = o.onerror =
              function () {
                Sf(o);
              })),
          kt(o),
          n.head.appendChild(o));
      }
    }
  }
  function Jg(t, e) {
    Tl.m(t, e);
    var l = ma;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script",
        a =
          'link[rel="modulepreload"][as="' + Ue(n) + '"][href="' + Ue(t) + '"]',
        u = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = ga(t);
      }
      if (
        !Ge.has(u) &&
        ((t = K({ rel: "modulepreload", href: t }, e)),
        Ge.set(u, t),
        l.querySelector(a) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(mu(u))) return;
        }
        ((n = l.createElement("link")),
          ce(n, "link", t),
          kt(n),
          l.head.appendChild(n));
      }
    }
  }
  function Fg(t, e, l) {
    Tl.S(t, e, l);
    var n = ma;
    if (n && t) {
      var a = Dn(n).hoistableStyles,
        u = ha(t);
      e = e || "default";
      var o = a.get(u);
      if (!o) {
        var f = { loading: 0, preload: null };
        if ((o = n.querySelector(du(u)))) f.loading = 5;
        else {
          ((t = K({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Ge.get(u)) && Hs(t, l));
          var S = (o = n.createElement("link"));
          (kt(S),
            ce(S, "link", t),
            (S._p = new Promise(function (_, j) {
              ((S.onload = _), (S.onerror = j));
            })),
            S.addEventListener("load", function () {
              f.loading |= 1;
            }),
            S.addEventListener("error", function () {
              f.loading |= 2;
            }),
            (f.loading |= 4),
            Xi(o, e, n));
        }
        ((o = { type: "stylesheet", instance: o, count: 1, state: f }),
          a.set(u, o));
      }
    }
  }
  function $g(t, e) {
    Tl.X(t, e);
    var l = ma;
    if (l && t) {
      var n = Dn(l).hoistableScripts,
        a = ga(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(mu(a))),
        u ||
          ((t = K({ src: t, async: !0 }, e)),
          (e = Ge.get(a)) && ws(t, e),
          (u = l.createElement("script")),
          kt(u),
          ce(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function kg(t, e) {
    Tl.M(t, e);
    var l = ma;
    if (l && t) {
      var n = Dn(l).hoistableScripts,
        a = ga(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(mu(a))),
        u ||
          ((t = K({ src: t, async: !0, type: "module" }, e)),
          (e = Ge.get(a)) && ws(t, e),
          (u = l.createElement("script")),
          kt(u),
          ce(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function om(t, e, l, n) {
    var a = (a = Al.current) ? ru(a) : null;
    if (!a) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((l = ha(l.href)),
            (e = Dn(a).hoistableStyles),
            (n = e.get(l)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              e.set(l, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          t = ha(l.href);
          var u = Dn(a).hoistableStyles,
            o = u.get(t);
          if (
            (o ||
              ((a = a.ownerDocument || a),
              (o = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, o),
              (u = a.querySelector(du(t)))
                ? u._p || ((o.instance = u), (o.state.loading = 5))
                : ((u = Ge.get(t)),
                  u ||
                    ((u = {
                      rel: "preload",
                      as: "style",
                      href: l.href,
                      crossOrigin: l.crossOrigin,
                      integrity: l.integrity,
                      media: l.media,
                      hrefLang: l.hrefLang,
                      referrerPolicy: l.referrerPolicy,
                    }),
                    Ge.set(t, u)),
                  Ig(a, t, u, o.state))),
            e && n === null)
          )
            throw Error(s(528, ""));
          return o;
        }
        if (e && n !== null) throw Error(s(529, ""));
        return null;
      case "script":
        return (
          (e = l.async),
          (l = l.src),
          typeof l == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((l = ga(l)),
              (e = Dn(a).hoistableScripts),
              (n = e.get(l)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                e.set(l, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(s(444, t));
    }
  }
  function ha(t) {
    return 'href="' + Ue(t) + '"';
  }
  function du(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function sm(t) {
    return K({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Ig(t, e, l, n) {
    if ((e = t.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
      if (e[Du] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      ((e = t.createElement("link")),
        (e[Du] = !0),
        (e.onload = e.onerror = Sf.bind(null, e)),
        ce(e, "link", l),
        kt(e),
        t.head.appendChild(e));
    ((n.preload = e),
      e.addEventListener("load", function () {
        return (n.loading |= 1);
      }),
      e.addEventListener("error", function () {
        return (n.loading |= 2);
      }));
  }
  function ga(t) {
    return '[src="' + Ue(t) + '"]';
  }
  function mu(t) {
    return "script[async]" + t;
  }
  function fm(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var n = t.querySelector('style[data-href~="' + Ue(l.href) + '"]');
          if (n) return ((e.instance = n), kt(n), n);
          var a = K({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (t.ownerDocument || t).createElement("style")),
            kt(n),
            ce(n, "style", a),
            Xi(n, l.precedence, t),
            (e.instance = n)
          );
        case "stylesheet":
          a = ha(l.href);
          var u = t.querySelector(du(a));
          if (u) return ((e.state.loading |= 4), (e.instance = u), kt(u), u);
          ((n = sm(l)),
            (a = Ge.get(a)) && Hs(n, a),
            (u = (t.ownerDocument || t).createElement("link")),
            kt(u));
          var o = u;
          return (
            (o._p = new Promise(function (f, S) {
              ((o.onload = f), (o.onerror = S));
            })),
            ce(u, "link", n),
            (e.state.loading |= 4),
            Xi(u, l.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = ga(l.src)),
            (a = t.querySelector(mu(u)))
              ? ((e.instance = a), kt(a), a)
              : ((n = l),
                (a = Ge.get(u)) && ((n = K({}, l)), ws(n, a)),
                (t = t.ownerDocument || t),
                (a = t.createElement("script")),
                kt(a),
                ce(a, "link", n),
                t.head.appendChild(a),
                (e.instance = a))
          );
        case "void":
          return null;
        default:
          throw Error(s(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((n = e.instance), (e.state.loading |= 4), Xi(n, l.precedence, t));
    return e.instance;
  }
  function Xi(t, e, l) {
    for (
      var n = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        a = n.length ? n[n.length - 1] : null,
        u = a,
        o = 0;
      o < n.length;
      o++
    ) {
      var f = n[o];
      if (f.dataset.precedence === e) u = f;
      else if (u !== a) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function Hs(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function ws(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var Qi = null;
  function rm(t, e, l) {
    if (Qi === null) {
      var n = new Map(),
        a = (Qi = new Map());
      a.set(l, n);
    } else ((a = Qi), (n = a.get(l)), n || ((n = new Map()), a.set(l, n)));
    if (n.has(t)) return n;
    for (
      n.set(t, null), l = l.getElementsByTagName(t), a = 0;
      a < l.length;
      a++
    ) {
      var u = l[a];
      if (
        !(
          u[za] ||
          u[le] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var o = u.getAttribute(e) || "";
        o = t + o;
        var f = n.get(o);
        f ? f.push(u) : n.set(o, [u]);
      }
    }
    return n;
  }
  function Ys(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function Wg(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        return e.rel === "stylesheet"
          ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function dm(t, e) {
    return (
      t === "img" &&
      e.src != null &&
      e.src !== "" &&
      e.onLoad == null &&
      e.loading !== "lazy"
    );
  }
  function mm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function hm(t) {
    return (
      (t.width || 100) *
      (t.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function gm(t, e) {
    typeof e.decode == "function" &&
      (t.imgCount++,
      e.complete || ((t.imgBytes += hm(e)), t.suspenseyImages.push(e)),
      (t = ev.bind(t)),
      e.decode().then(t, t));
  }
  function Pg(t, e, l, n) {
    if (
      l.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var a = ha(n.href),
          u = e.querySelector(du(a));
        if (u) {
          ((e = u._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = hu.bind(t)), e.then(t, t)),
            (l.state.loading |= 4),
            (l.instance = u),
            kt(u));
          return;
        }
        ((u = e.ownerDocument || e),
          (n = sm(n)),
          (a = Ge.get(a)) && Hs(n, a),
          (u = u.createElement("link")),
          kt(u));
        var o = u;
        ((o._p = new Promise(function (f, S) {
          ((o.onload = f), (o.onerror = S));
        })),
          ce(u, "link", n),
          (l.instance = u));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(l, e),
        (e = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (t.count++,
          (l = hu.bind(t)),
          e.addEventListener("load", l),
          e.addEventListener("error", l)));
    }
  }
  var Zi = 0;
  function tv(t, e) {
    return (
      t.stylesheets && t.count === 0 && Ji(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (l) {
            var n = setTimeout(function () {
              if ((t.stylesheets && Ji(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                ((t.unsuspend = null), u());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Zi === 0 && (Zi = 62500 * pg());
            var a = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Ji(t, t.stylesheets), t.unsuspend))
                ) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              },
              (t.imgBytes > Zi ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = l),
              function () {
                ((t.unsuspend = null), clearTimeout(n), clearTimeout(a));
              }
            );
          }
        : null
    );
  }
  function vm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ji(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        ((t.unsuspend = null), e());
      }
    }
  }
  function hu() {
    (this.count--, vm(this));
  }
  function ev() {
    (this.imgCount--, vm(this));
  }
  var Ki = null;
  function Ji(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Ki = new Map()),
        e.forEach(lv, t),
        (Ki = null),
        hu.call(t)));
  }
  function lv(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ki.get(t);
      if (l) var n = l.get(null);
      else {
        ((l = new Map()), Ki.set(t, l));
        for (
          var a = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < a.length;
          u++
        ) {
          var o = a[u];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") &&
            (l.set(o.dataset.precedence, o), (n = o));
        }
        n && l.set(null, n);
      }
      ((a = e.instance),
        (o = a.getAttribute("data-precedence")),
        (u = l.get(o) || n),
        u === n && l.set(null, a),
        l.set(o, a),
        this.count++,
        (n = hu.bind(this)),
        a.addEventListener("load", n),
        a.addEventListener("error", n),
        u
          ? u.parentNode.insertBefore(a, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(a, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var va = {
    $$typeof: D,
    Provider: null,
    Consumer: null,
    _currentValue: te,
    _currentValue2: te,
    _threadCount: 0,
  };
  function nv(t, e, l, n, a, u, o, f, S) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = yc(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = yc(0)),
      (this.hiddenUpdates = yc(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = a),
      (this.onCaughtError = u),
      (this.onRecoverableError = o),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = S),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function ym(t, e, l, n, a, u, o, f, S, _, j, Q) {
    return (
      (t = new nv(t, e, l, o, S, _, j, Q, f)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = ye(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = Wc()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: n, isDehydrated: l, cache: e }),
      lo(u),
      t
    );
  }
  function pm(t) {
    return t ? ((t = Vn), t) : Vn;
  }
  function bm(t, e, l, n, a, u) {
    ((a = pm(a)),
      n.context === null ? (n.context = a) : (n.pendingContext = a),
      (n = jl(e)),
      (n.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (n.callback = u),
      (l = Bl(t, n, e)),
      l !== null && (Ee(l, t, e), Za(l, t, e)));
  }
  function Sm(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function qs(t, e) {
    (Sm(t, e), (t = t.alternate) && Sm(t, e));
  }
  function Em(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = on(t, 67108864);
      (e !== null && Ee(e, t, 67108864), qs(t, 67108864));
    }
  }
  function Tm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Oe();
      e = pc(e);
      var l = on(t, e);
      (l !== null && Ee(l, t, e), qs(t, e));
    }
  }
  var ya = !0;
  function av(t, e, l, n) {
    var a = lt.T;
    lt.T = null;
    var u = ft.p;
    try {
      ((ft.p = 2), Ls(t, e, l, n));
    } finally {
      ((ft.p = u), (lt.T = a));
    }
  }
  function uv(t, e, l, n) {
    var a = lt.T;
    lt.T = null;
    var u = ft.p;
    try {
      ((ft.p = 8), Ls(t, e, l, n));
    } finally {
      ((ft.p = u), (lt.T = a));
    }
  }
  function Ls(t, e, l, n) {
    if (ya) {
      var a = Gs(n);
      if (a === null) (Es(t, e, n, Fi, l), xm(t, n));
      else if (cv(a, t, e, l, n)) n.stopPropagation();
      else if ((xm(t, n), e & 4 && -1 < iv.indexOf(t))) {
        for (; a !== null;) {
          var u = On(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var o = ln(u.pendingLanes);
                  if (o !== 0) {
                    var f = u;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; o;) {
                      var S = 1 << (31 - xe(o));
                      ((f.entanglements[1] |= S), (o &= ~S));
                    }
                    (cl(u), (zt & 6) === 0 && ((Ui = Te() + 500), cu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((f = on(u, 2)), f !== null && Ee(f, u, 2), Hi(), qs(u, 2));
            }
          if (((u = Gs(n)), u === null && Es(t, e, n, Fi, l), u === a)) break;
          a = u;
        }
        a !== null && n.stopPropagation();
      } else Es(t, e, n, null, l);
    }
  }
  function Gs(t) {
    return ((t = Nc(t)), Vs(t));
  }
  var Fi = null;
  function Vs(t) {
    if (((Fi = null), (t = nn(t)), t !== null)) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = p(e)), t !== null)) return t;
          t = null;
        } else if (l === 31) {
          if (((t = b(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((Fi = t), null);
  }
  function Am(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ph()) {
          case of:
            return 2;
          case sf:
            return 8;
          case _u:
          case bh:
            return 32;
          case ff:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Xs = !1,
    Jl = null,
    Fl = null,
    $l = null,
    gu = new Map(),
    vu = new Map(),
    kl = [],
    iv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function xm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Jl = null;
        break;
      case "dragenter":
      case "dragleave":
        Fl = null;
        break;
      case "mouseover":
      case "mouseout":
        $l = null;
        break;
      case "pointerover":
      case "pointerout":
        gu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vu.delete(e.pointerId);
    }
  }
  function yu(t, e, l, n, a, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: n,
          nativeEvent: u,
          targetContainers: [a],
        }),
        e !== null && ((e = On(e)), e !== null && Em(e)),
        t)
      : ((t.eventSystemFlags |= n),
        (e = t.targetContainers),
        a !== null && e.indexOf(a) === -1 && e.push(a),
        t);
  }
  function cv(t, e, l, n, a) {
    switch (e) {
      case "focusin":
        return ((Jl = yu(Jl, t, e, l, n, a)), !0);
      case "dragenter":
        return ((Fl = yu(Fl, t, e, l, n, a)), !0);
      case "mouseover":
        return (($l = yu($l, t, e, l, n, a)), !0);
      case "pointerover":
        var u = a.pointerId;
        return (gu.set(u, yu(gu.get(u) || null, t, e, l, n, a)), !0);
      case "gotpointercapture":
        return (
          (u = a.pointerId),
          vu.set(u, yu(vu.get(u) || null, t, e, l, n, a)),
          !0
        );
    }
    return !1;
  }
  function Nm(t) {
    var e = nn(t.target);
    if (e !== null) {
      var l = d(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = p(l)), e !== null)) {
            ((t.blockedOn = e),
              yf(t.priority, function () {
                Tm(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = b(l)), e !== null)) {
            ((t.blockedOn = e),
              yf(t.priority, function () {
                Tm(l);
              }));
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function $i(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = Gs(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(l.type, l);
        ((xc = n), l.target.dispatchEvent(n), (xc = null));
      } else return ((e = On(l)), e !== null && Em(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function Mm(t, e, l) {
    $i(t) && l.delete(e);
  }
  function ov() {
    ((Xs = !1),
      Jl !== null && $i(Jl) && (Jl = null),
      Fl !== null && $i(Fl) && (Fl = null),
      $l !== null && $i($l) && ($l = null),
      gu.forEach(Mm),
      vu.forEach(Mm));
  }
  function ki(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Xs ||
        ((Xs = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, ov)));
  }
  var Ii = null;
  function _m(t) {
    Ii !== t &&
      ((Ii = t),
      c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
        Ii === t && (Ii = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            n = t[e + 1],
            a = t[e + 2];
          if (typeof n != "function") {
            if (Vs(n || l) === null) continue;
            break;
          }
          var u = On(l);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            xo(u, { pending: !0, data: a, method: l.method, action: n }, n, a));
        }
      }));
  }
  function pa(t) {
    function e(S) {
      return ki(S, t);
    }
    (Jl !== null && ki(Jl, t),
      Fl !== null && ki(Fl, t),
      $l !== null && ki($l, t),
      gu.forEach(e),
      vu.forEach(e));
    for (var l = 0; l < kl.length; l++) {
      var n = kl[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < kl.length && ((l = kl[0]), l.blockedOn === null);)
      (Nm(l), l.blockedOn === null && kl.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (n = 0; n < l.length; n += 3) {
        var a = l[n],
          u = l[n + 1],
          o = a[ve] || null;
        if (typeof u == "function") o || _m(l);
        else if (o) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (((a = u), (o = u[ve] || null))) f = o.formAction;
            else if (Vs(a) !== null) continue;
          } else f = o.action;
          (typeof f == "function" ? (l[n + 1] = f) : (l.splice(n, 3), (n -= 3)),
            _m(l));
        }
      }
  }
  function zm() {
    function t(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (o) {
              return (a = o);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (a !== null && (a(), (a = null)), n || setTimeout(l, 20));
    }
    function l() {
      if (!n && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        a = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(l, 100),
        function () {
          ((n = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            a !== null && (a(), (a = null)));
        }
      );
    }
  }
  function Qs(t) {
    this._internalRoot = t;
  }
  ((Wi.prototype.render = Qs.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(s(409));
      var l = e.current,
        n = Oe();
      bm(l, n, t, e, null, null);
    }),
    (Wi.prototype.unmount = Qs.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (bm(t.current, 2, null, t, null, null), Hi(), (e[Cn] = null));
        }
      }));
  function Wi(t) {
    this._internalRoot = t;
  }
  Wi.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = vf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < kl.length && e !== 0 && e < kl[l].priority; l++);
      (kl.splice(l, 0, t), l === 0 && Nm(t));
    }
  };
  var Rm = i.version;
  if (Rm !== "19.3.1") throw Error(s(527, Rm, "19.3.1"));
  ft.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(s(188))
        : ((t = Object.keys(t).join(",")), Error(s(268, t)));
    return (
      (t = v(e)),
      (t = t !== null ? m(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var sv = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: lt,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pi.isDisabled && Pi.supportsFiber)
      try {
        ((Na = Pi.inject(sv)), (Ae = Pi));
      } catch {}
  }
  return (
    (bu.createRoot = function (t, e) {
      if (!h(t)) throw Error(s(299));
      var l = !1,
        n = "",
        a = p0,
        u = b0,
        o = S0;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (a = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (o = e.onRecoverableError)),
        (e = ym(t, 1, !1, null, null, l, n, null, a, u, o, zm)),
        (t[Cn] = e.current),
        Ss(t),
        new Qs(e)
      );
    }),
    (bu.hydrateRoot = function (t, e, l) {
      if (!h(t)) throw Error(s(299));
      var n = !1,
        a = "",
        u = p0,
        o = b0,
        f = S0,
        S = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (n = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (o = l.onCaughtError),
          l.onRecoverableError !== void 0 && (f = l.onRecoverableError),
          l.formState !== void 0 && (S = l.formState)),
        (e = ym(t, 1, !0, e, l ?? null, n, a, S, u, o, f, zm)),
        (e.context = pm(null)),
        (l = e.current),
        (n = Oe()),
        (n = pc(n)),
        (a = jl(n)),
        (a.callback = null),
        Bl(l, a, n),
        (l = n),
        (e.current.lanes = l),
        _a(e, l),
        cl(e),
        (t[Cn] = e.current),
        Ss(t),
        new Wi(e)
      );
    }),
    (bu.version = "19.3.1"),
    bu
  );
}
var qm;
function Sv() {
  if (qm) return Ks.exports;
  qm = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (i) {
        console.error(i);
      }
  }
  return (c(), (Ks.exports = bv()), Ks.exports);
}
var Ev = Sv();
const Tv = rv(Ev);
var gt = af();
const Au = {
    neon: {
      label: "neon",
      background: [0.008, 0.012, 0.025],
      color: [0.35, 0.72, 1],
      ambient: 0.22,
      specular: 0.55,
      shininess: 40,
      metalness: 0.1,
      roughness: 0.6,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.4,
      glowThreshold: 0.5,
      glowBlur: 2.2,
      exposure: 1.05,
      shading: "ads",
    },
    disco: {
      label: "disco",
      background: [0.025, 0, 0.035],
      color: [0.95, 0.35, 0.8],
      ambient: 0.15,
      specular: 0.9,
      shininess: 72,
      metalness: 0.3,
      roughness: 0.4,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.6,
      glowThreshold: 0.45,
      glowBlur: 2.6,
      exposure: 1.1,
      shading: "ads",
    },
    synthwave: {
      label: "synthwave",
      background: [0.07, 0.02, 0.13],
      color: [0.95, 0.4, 0.85],
      ambient: 0.18,
      specular: 0.7,
      shininess: 28,
      metalness: 0.05,
      roughness: 0.7,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.7,
      glowThreshold: 0.4,
      glowBlur: 3,
      exposure: 1.15,
      shading: "cel",
    },
    monochrome: {
      label: "mono",
      background: [0.05, 0.05, 0.055],
      color: [1, 1, 1],
      ambient: 0.08,
      specular: 0.25,
      shininess: 18,
      metalness: 0.2,
      roughness: 0.5,
      emissive: [0, 0, 0],
      bloom: !1,
      glowStrength: 1,
      glowThreshold: 0.8,
      glowBlur: 2,
      exposure: 1,
      shading: "ads",
    },
    glass: {
      label: "glass",
      background: [0, 0.01, 0.02],
      color: [0.45, 0.85, 1],
      ambient: 0.06,
      specular: 1,
      shininess: 96,
      metalness: 0,
      roughness: 0.15,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.1,
      glowThreshold: 0.55,
      glowBlur: 2,
      exposure: 1,
      shading: "glass",
    },
    normals: {
      label: "normals",
      background: [0.2, 0.2, 0.2],
      color: [1, 1, 1],
      ambient: 1,
      specular: 0,
      shininess: 1,
      metalness: 0,
      roughness: 1,
      emissive: [0, 0, 0],
      bloom: !1,
      glowStrength: 1,
      glowThreshold: 0.8,
      glowBlur: 2,
      exposure: 1,
      shading: "normal",
    },
    manuscript: {
      label: "paper",
      background: [0.96, 0.95, 0.9],
      color: [0.12, 0.13, 0.16],
      ambient: 0.35,
      specular: 0,
      shininess: 1,
      metalness: 0,
      roughness: 1,
      emissive: [0, 0, 0],
      bloom: !1,
      glowStrength: 1,
      glowThreshold: 0.8,
      glowBlur: 2,
      exposure: 1,
      shading: "gouraud",
    },
    unlit: {
      label: "flat",
      background: [0.01, 0.02, 0.02],
      color: [0.4, 0.9, 0.65],
      ambient: 1,
      specular: 0,
      shininess: 1,
      metalness: 0,
      roughness: 1,
      emissive: [0, 0, 0],
      bloom: !1,
      glowStrength: 1,
      glowThreshold: 0.8,
      glowBlur: 2,
      exposure: 1,
      shading: "unlit",
    },
    aurora: {
      label: "aurora",
      background: [0.01, 0.03, 0.03],
      color: [0.3, 0.95, 0.7],
      ambient: 0.2,
      specular: 0.7,
      shininess: 55,
      metalness: 0.15,
      roughness: 0.5,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.5,
      glowThreshold: 0.45,
      glowBlur: 2.8,
      exposure: 1.05,
      shading: "ads",
    },
    inferno: {
      label: "inferno",
      background: [0.03, 0.008, 0.005],
      color: [1, 0.45, 0.15],
      ambient: 0.18,
      specular: 0.8,
      shininess: 30,
      metalness: 0.1,
      roughness: 0.55,
      emissive: [0.12, 0.03, 0],
      bloom: !0,
      glowStrength: 1.8,
      glowThreshold: 0.4,
      glowBlur: 3.2,
      exposure: 1.1,
      shading: "ads",
    },
    copper: {
      label: "copper",
      background: [0.02, 0.015, 0.012],
      color: [0.9, 0.55, 0.35],
      ambient: 0.25,
      specular: 1,
      shininess: 64,
      metalness: 0.95,
      roughness: 0.35,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1,
      glowThreshold: 0.55,
      glowBlur: 1.8,
      exposure: 1,
      shading: "pbr",
    },
    ultraviolet: {
      label: "ultraviolet",
      background: [0.02, 0, 0.04],
      color: [0.7, 0.4, 1],
      ambient: 0.2,
      specular: 0.85,
      shininess: 48,
      metalness: 0.2,
      roughness: 0.45,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.6,
      glowThreshold: 0.42,
      glowBlur: 2.6,
      exposure: 1.1,
      shading: "ads",
    },
    ice: {
      label: "ice",
      background: [0.01, 0.02, 0.035],
      color: [0.75, 0.9, 1],
      ambient: 0.3,
      specular: 0.9,
      shininess: 80,
      metalness: 0.05,
      roughness: 0.25,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.2,
      glowThreshold: 0.5,
      glowBlur: 2,
      exposure: 1,
      shading: "ads",
    },
    vapor: {
      label: "vapor",
      background: [0.04, 0.01, 0.06],
      color: [1, 0.55, 0.85],
      ambient: 0.22,
      specular: 0.75,
      shininess: 36,
      metalness: 0.1,
      roughness: 0.6,
      emissive: [0.08, 0.02, 0.06],
      bloom: !0,
      glowStrength: 1.6,
      glowThreshold: 0.4,
      glowBlur: 2.8,
      exposure: 1.1,
      shading: "ads",
    },
    gold: {
      label: "gold",
      background: [0.02, 0.015, 0.005],
      color: [1, 0.78, 0.35],
      ambient: 0.22,
      specular: 1.1,
      shininess: 90,
      metalness: 1,
      roughness: 0.28,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.1,
      glowThreshold: 0.55,
      glowBlur: 2,
      exposure: 1.05,
      shading: "pbr",
    },
    emerald: {
      label: "emerald",
      background: [0.005, 0.02, 0.012],
      color: [0.3, 0.9, 0.55],
      ambient: 0.2,
      specular: 0.9,
      shininess: 70,
      metalness: 0.55,
      roughness: 0.3,
      emissive: [0, 0, 0],
      bloom: !0,
      glowStrength: 1.4,
      glowThreshold: 0.45,
      glowBlur: 2.2,
      exposure: 1.05,
      shading: "ads",
    },
  },
  Av = Object.keys(Au);
var Is = 1e-6,
  Lm = typeof Float32Array < "u" ? Float32Array : Array;
function cc() {
  var c = new Lm(16);
  return (
    Lm != Float32Array &&
      ((c[1] = 0),
      (c[2] = 0),
      (c[3] = 0),
      (c[4] = 0),
      (c[6] = 0),
      (c[7] = 0),
      (c[8] = 0),
      (c[9] = 0),
      (c[11] = 0),
      (c[12] = 0),
      (c[13] = 0),
      (c[14] = 0)),
    (c[0] = 1),
    (c[5] = 1),
    (c[10] = 1),
    (c[15] = 1),
    c
  );
}
function xv(c) {
  return (
    (c[0] = 1),
    (c[1] = 0),
    (c[2] = 0),
    (c[3] = 0),
    (c[4] = 0),
    (c[5] = 1),
    (c[6] = 0),
    (c[7] = 0),
    (c[8] = 0),
    (c[9] = 0),
    (c[10] = 1),
    (c[11] = 0),
    (c[12] = 0),
    (c[13] = 0),
    (c[14] = 0),
    (c[15] = 1),
    c
  );
}
function Nv(c, i, g, s, h) {
  var d = 1 / Math.tan(i / 2);
  if (
    ((c[0] = d / g),
    (c[1] = 0),
    (c[2] = 0),
    (c[3] = 0),
    (c[4] = 0),
    (c[5] = d),
    (c[6] = 0),
    (c[7] = 0),
    (c[8] = 0),
    (c[9] = 0),
    (c[11] = -1),
    (c[12] = 0),
    (c[13] = 0),
    (c[15] = 0),
    h != null && h !== 1 / 0)
  ) {
    var p = 1 / (s - h);
    ((c[10] = (h + s) * p), (c[14] = 2 * h * s * p));
  } else ((c[10] = -1), (c[14] = -2 * s));
  return c;
}
var Mv = Nv;
function _v(c, i, g, s, h, d, p) {
  var b = 1 / (i - g),
    y = 1 / (s - h),
    v = 1 / (d - p);
  return (
    (c[0] = -2 * b),
    (c[1] = 0),
    (c[2] = 0),
    (c[3] = 0),
    (c[4] = 0),
    (c[5] = -2 * y),
    (c[6] = 0),
    (c[7] = 0),
    (c[8] = 0),
    (c[9] = 0),
    (c[10] = 2 * v),
    (c[11] = 0),
    (c[12] = (i + g) * b),
    (c[13] = (h + s) * y),
    (c[14] = (p + d) * v),
    (c[15] = 1),
    c
  );
}
var zv = _v;
function Rv(c, i, g, s) {
  var h,
    d,
    p,
    b,
    y,
    v,
    m,
    r,
    E,
    C,
    U = i[0],
    L = i[1],
    B = i[2],
    H = s[0],
    F = s[1],
    G = s[2],
    V = g[0],
    $ = g[1],
    k = g[2];
  return Math.abs(U - V) < Is && Math.abs(L - $) < Is && Math.abs(B - k) < Is
    ? xv(c)
    : ((m = U - V),
      (r = L - $),
      (E = B - k),
      (C = 1 / Math.sqrt(m * m + r * r + E * E)),
      (m *= C),
      (r *= C),
      (E *= C),
      (h = F * E - G * r),
      (d = G * m - H * E),
      (p = H * r - F * m),
      (C = Math.sqrt(h * h + d * d + p * p)),
      C
        ? ((C = 1 / C), (h *= C), (d *= C), (p *= C))
        : ((h = 0), (d = 0), (p = 0)),
      (b = r * p - E * d),
      (y = E * h - m * p),
      (v = m * d - r * h),
      (C = Math.sqrt(b * b + y * y + v * v)),
      C
        ? ((C = 1 / C), (b *= C), (y *= C), (v *= C))
        : ((b = 0), (y = 0), (v = 0)),
      (c[0] = h),
      (c[1] = b),
      (c[2] = m),
      (c[3] = 0),
      (c[4] = d),
      (c[5] = y),
      (c[6] = r),
      (c[7] = 0),
      (c[8] = p),
      (c[9] = v),
      (c[10] = E),
      (c[11] = 0),
      (c[12] = -(h * U + d * L + p * B)),
      (c[13] = -(b * U + y * L + v * B)),
      (c[14] = -(m * U + r * L + E * B)),
      (c[15] = 1),
      c);
}
function Cv() {
  return {
    yaw: 1,
    pitch: 0.25,
    distance: 7.5,
    fov: 48,
    projection: "perspective",
    target: [0, 0, 0],
  };
}
function Ov(c, i) {
  const g = Math.cos(c.pitch),
    s = [
      c.target[0] + c.distance * g * Math.sin(c.yaw),
      c.target[1] + c.distance * Math.sin(c.pitch),
      c.target[2] + c.distance * g * Math.cos(c.yaw),
    ],
    h = Rv(cc(), s, c.target, [0, 1, 0]);
  let d;
  if (c.projection === "orthographic") {
    const p = c.distance * Math.tan((c.fov * Math.PI) / 360);
    d = zv(cc(), -p * i, p * i, -p, p, -20, 100);
  } else d = Mv(cc(), (c.fov * Math.PI) / 180, i, 0.1, 100);
  return { eye: s, view: h, projection: d };
}
function Dv(c, i, g) {
  const s = new Map();
  let h = 0;
  const d = () => {
      const [m, r] = [...s.values()];
      return Math.hypot(m.x - r.x, m.y - r.y);
    },
    p = (m) => {
      if (m.button === 0) {
        (s.set(m.pointerId, { x: m.clientX, y: m.clientY }),
          s.size === 2 && (h = d()));
        try {
          c.setPointerCapture(m.pointerId);
        } catch {}
      }
    },
    b = (m) => {
      const r = s.get(m.pointerId);
      if (r) {
        if ((s.set(m.pointerId, { x: m.clientX, y: m.clientY }), s.size === 1))
          ((i.yaw -= (m.clientX - r.x) * 0.008),
            (i.pitch = Math.max(
              -1.45,
              Math.min(1.45, i.pitch + (m.clientY - r.y) * 0.008),
            )));
        else if (s.size === 2) {
          const E = d();
          (h > 0 &&
            E > 0 &&
            (i.distance = Math.max(2.5, Math.min(24, i.distance * (h / E)))),
            (h = E));
        }
      }
    },
    y = (m) => {
      (s.delete(m.pointerId), s.size < 2 && (h = 0));
      try {
        c.hasPointerCapture(m.pointerId) &&
          c.releasePointerCapture(m.pointerId);
      } catch {}
    },
    v = (m) => {
      (m.preventDefault(),
        (i.distance = Math.max(
          2.5,
          Math.min(24, i.distance * Math.exp(m.deltaY * 0.001)),
        )));
    };
  return (
    c.addEventListener("pointerdown", p),
    c.addEventListener("pointermove", b),
    c.addEventListener("pointerup", y),
    c.addEventListener("pointercancel", y),
    c.addEventListener("wheel", v, { passive: !1 }),
    () => {
      (c.removeEventListener("pointerdown", p),
        c.removeEventListener("pointermove", b),
        c.removeEventListener("pointerup", y),
        c.removeEventListener("pointercancel", y),
        c.removeEventListener("wheel", v));
    }
  );
}
const Uv = `#version 300 es
in vec3 aPosition;
in vec3 aNormal;
in vec3 aColor;
uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uModel;
uniform float uExpand;
out vec3 vNormal;
out vec3 vWorld;
out vec3 vColor;
void main() {
  vec3 pos = aPosition + aNormal * uExpand;
  vec4 world = uModel * vec4(pos, 1.0);
  vWorld = world.xyz;
  vNormal = mat3(uModel) * aNormal;
  vColor = aColor;
  gl_Position = uProjection * uView * world;
}
`,
  jv = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec3 vWorld;
in vec3 vColor;
uniform vec3 uColor;
uniform int uUseVertexColor;
uniform vec3 uCamera;
uniform float uAmbient;
uniform float uSpecular;
uniform float uShininess;
uniform int uShading;
uniform float uAlpha;
uniform float uMetalness;
uniform float uRoughness;
uniform vec3 uEmissive;
out vec4 fragColor;
void main() {
  vec3 base = uUseVertexColor == 1 ? vColor : uColor;
  if (uShading == 3) {
    fragColor = vec4(normalize(vNormal) * 0.5 + 0.5, uAlpha);
    return;
  }
  if (uShading == 2) {
    fragColor = vec4(base, uAlpha);
    return;
  }
  if (uShading == 5) {
    // Glass: fresnel-weighted transparency with sharp highlights.
    vec3 Ng = normalize(vNormal);
    vec3 Vg = normalize(uCamera - vWorld);
    if (dot(Ng, Vg) < 0.0) Ng = -Ng;
    float fresnel = pow(1.0 - max(dot(Ng, Vg), 0.0), 3.0);
    vec3 Lg = normalize(vec3(0.55, 0.8, 1.1));
    vec3 Hg = normalize(Lg + Vg);
    float specG = pow(max(dot(Ng, Hg), 0.0), max(1.0, uShininess)) * uSpecular * 1.6;
    vec3 colorG = base * (0.3 + 0.7 * fresnel) + vec3(specG) + base * 0.12 + uEmissive;
    float alphaG = mix(0.28, 0.9, fresnel) * uAlpha;
    fragColor = vec4(colorG, alphaG);
    return;
  }
  if (uShading == 6) {
    // Physically based: Cook-Torrance GGX with a metalness/roughness workflow.
    vec3 Np = normalize(vNormal);
    vec3 Vp = normalize(uCamera - vWorld);
    if (dot(Np, Vp) < 0.0) Np = -Np;
    vec3 Lp = normalize(vec3(0.55, 0.8, 1.1));
    vec3 L2p = normalize(vec3(-0.8, -0.35, -0.6));
    vec3 Hp = normalize(Lp + Vp);
    float NdotH = max(dot(Np, Hp), 0.0);
    float NdotV = max(dot(Np, Vp), 0.0);
    float NdotL = max(dot(Np, Lp), 0.0);
    float VdotH = max(dot(Vp, Hp), 0.0);
    float a = uRoughness * uRoughness;
    float a2 = a * a;
    float denoms = NdotH * NdotH * (a2 - 1.0) + 1.0;
    float D = a2 / (3.14159 * denoms * denoms);
    float k = (uRoughness + 1.0) * (uRoughness + 1.0) / 8.0;
    float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));
    vec3 F0 = mix(vec3(0.04), base, uMetalness);
    vec3 F = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);
    float visibility = G / max(0.001, 4.0 * NdotV * NdotL);
    vec3 spec = D * visibility * F;
    // Procedural environment so metals have something to reflect.
    vec3 R = reflect(-Vp, Np);
    vec3 env = mix(vec3(0.015, 0.02, 0.035), vec3(0.32, 0.4, 0.55), R.y * 0.5 + 0.5);
    env += vec3(1.0, 0.92, 0.8) * pow(max(dot(R, Lp), 0.0), 48.0) * 2.0;
    env += base * 0.15;
    float fill = max(dot(Np, L2p), 0.0) * 0.3;
    vec3 diffuse = base * (1.0 - uMetalness) * (uAmbient + (1.0 - uAmbient) * (NdotL * 0.85 + fill));
    vec3 color = diffuse + (spec + F * env * (1.0 - uRoughness * 0.6)) * max(uSpecular, 0.15) + uEmissive;
    fragColor = vec4(color, uAlpha);
    return;
  }
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamera - vWorld);
  if (dot(N, V) < 0.0) N = -N;
  vec3 L1 = normalize(vec3(0.55, 0.8, 1.1));
  vec3 L2 = normalize(vec3(-0.8, -0.35, -0.6));
  float light = max(dot(N, L1), 0.0) * 0.75 + max(dot(N, L2), 0.0) * 0.25;
  if (uShading == 4) light = floor(light * 4.0 + 0.5) / 4.0;
  float diffuse = uAmbient + (1.0 - uAmbient) * light;
  if (uShading == 1) {
    fragColor = vec4(base * diffuse + uEmissive, uAlpha);
    return;
  }
  vec3 H = normalize(L1 + V);
  float spec = pow(max(dot(N, H), 0.0), max(1.0, uShininess)) * uSpecular;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  
  // PBR-style specular with metalness/roughness
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.0);
  float NdotL = max(dot(N, L1), 0.0);
  float VdotH = max(dot(V, H), 0.0);
  float k = (uRoughness + 1.0) * (uRoughness + 1.0) / 8.0;
  float D = (uRoughness * uRoughness) / (max(0.001, 3.14159 * pow(NdotH * NdotH * (uRoughness * uRoughness - 1.0) + 1.0, 2.0)));
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));
  vec3 F0 = mix(vec3(0.04), base, uMetalness);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);
  float specPBR = D * G * (F.x + F.y + F.z) / 3.0 * uSpecular;
  
  vec3 color = base * diffuse + vec3(spec + specPBR) + base * rim * 0.5 + uEmissive;
  fragColor = vec4(color, uAlpha);
}
`,
  Bv = `#version 300 es
precision highp float;
in vec2 vTex;
uniform sampler2D uScene;
uniform float uThreshold;
out vec4 fragColor;
void main() {
  vec4 color = texture(uScene, vTex);
  float brightness = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
  fragColor = brightness > uThreshold ? color : vec4(0.0);
}
`,
  Hv = `#version 300 es
precision highp float;
in vec2 vTex;
uniform sampler2D uImage;
uniform vec2 uDirection;
uniform float uBlurSize;
out vec4 fragColor;
void main() {
  vec2 texel = 1.0 / vec2(textureSize(uImage, 0));
  vec4 color = vec4(0.0);
  float total = 0.0;
  for (int i = -4; i <= 4; i++) {
    float offset = float(i) * uBlurSize;
    vec2 uv = vTex + uDirection * offset * texel;
    float weight = 1.0 - abs(float(i)) * 0.2;
    color += texture(uImage, uv) * weight;
    total += weight;
  }
  fragColor = color / total;
}
`,
  wv = `#version 300 es
precision highp float;
in vec2 vTex;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomStrength;
uniform float uExposure;
out vec4 fragColor;
void main() {
  vec4 scene = texture(uScene, vTex);
  vec4 bloom = texture(uBloom, vTex);
  vec3 color = scene.rgb + bloom.rgb * uBloomStrength;
  color = vec3(1.0) - exp(-color * uExposure);
  fragColor = vec4(color, scene.a);
}
`,
  Gm = { ads: 0, gouraud: 1, unlit: 2, normal: 3, cel: 4, glass: 5, pbr: 6 };
function ba(c, i, g) {
  const s = c.createShader(i);
  if (
    (c.shaderSource(s, g),
    c.compileShader(s),
    !c.getShaderParameter(s, c.COMPILE_STATUS))
  ) {
    const h = c.getShaderInfoLog(s);
    throw (c.deleteShader(s), new Error(`Shader compile error: ${h}`));
  }
  return s;
}
function tc(c, i, g) {
  const s = c.createProgram();
  if (
    (c.attachShader(s, i),
    c.attachShader(s, g),
    c.linkProgram(s),
    !c.getProgramParameter(s, c.LINK_STATUS))
  )
    throw new Error(`Program link error: ${c.getProgramInfoLog(s)}`);
  return s;
}
function Yv(c) {
  const i = c.getContext("webgl2", { antialias: !0, alpha: !1 });
  if (!i) throw new Error("WebGL2 is not available in this browser");
  const g = !!(
      i.getExtension("EXT_color_buffer_float") ||
      i.getExtension("EXT_color_buffer_half_float")
    ),
    s = ba(i, i.VERTEX_SHADER, Uv),
    h = ba(i, i.FRAGMENT_SHADER, jv),
    d = tc(i, s, h);
  (i.deleteShader(s), i.deleteShader(h));
  const p = ba(
      i,
      i.VERTEX_SHADER,
      `#version 300 es
    in vec2 aPos; out vec2 vTex; void main() { vTex = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,
    ),
    b = ba(i, i.FRAGMENT_SHADER, Bv),
    y = tc(i, p, b),
    v = ba(i, i.FRAGMENT_SHADER, Hv),
    m = tc(i, p, v),
    r = ba(i, i.FRAGMENT_SHADER, wv),
    E = tc(i, p, r),
    C = i.createVertexArray();
  i.bindVertexArray(C);
  const U = i.createBuffer(),
    L = i.createBuffer(),
    B = i.createBuffer(),
    H = i.createBuffer(),
    F = i.createBuffer(),
    G = i.getAttribLocation(d, "aPosition"),
    V = i.getAttribLocation(d, "aNormal");
  (i.bindBuffer(i.ARRAY_BUFFER, U),
    i.enableVertexAttribArray(G),
    i.vertexAttribPointer(G, 3, i.FLOAT, !1, 0, 0),
    i.bindBuffer(i.ARRAY_BUFFER, L),
    i.enableVertexAttribArray(V),
    i.vertexAttribPointer(V, 3, i.FLOAT, !1, 0, 0));
  const $ = i.getAttribLocation(d, "aColor");
  (i.bindBuffer(i.ARRAY_BUFFER, B),
    i.enableVertexAttribArray($),
    i.vertexAttribPointer($, 3, i.FLOAT, !1, 0, 0),
    i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, H),
    i.bindVertexArray(null));
  const k = i.createVertexArray();
  i.bindVertexArray(k);
  const K = i.createBuffer();
  (i.bindBuffer(i.ARRAY_BUFFER, K),
    i.bufferData(
      i.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      i.STATIC_DRAW,
    ));
  const R = i.getAttribLocation(y, "aPos");
  (i.enableVertexAttribArray(R),
    i.vertexAttribPointer(R, 2, i.FLOAT, !1, 0, 0),
    i.bindVertexArray(null));
  const q = i.createFramebuffer(),
    Y = i.createTexture(),
    I = i.createRenderbuffer(),
    P = i.createFramebuffer(),
    ut = i.createRenderbuffer(),
    J = i.createRenderbuffer(),
    D = i.createFramebuffer(),
    w = i.createTexture(),
    W = i.createFramebuffer(),
    et = i.createTexture(),
    dt = Math.min(4, i.getParameter(i.MAX_SAMPLES) || 0);
  let mt = !1;
  const Et = {
    projection: i.getUniformLocation(d, "uProjection"),
    view: i.getUniformLocation(d, "uView"),
    model: i.getUniformLocation(d, "uModel"),
    color: i.getUniformLocation(d, "uColor"),
    camera: i.getUniformLocation(d, "uCamera"),
    ambient: i.getUniformLocation(d, "uAmbient"),
    specular: i.getUniformLocation(d, "uSpecular"),
    shininess: i.getUniformLocation(d, "uShininess"),
    shading: i.getUniformLocation(d, "uShading"),
    alpha: i.getUniformLocation(d, "uAlpha"),
    expand: i.getUniformLocation(d, "uExpand"),
    metalness: i.getUniformLocation(d, "uMetalness"),
    roughness: i.getUniformLocation(d, "uRoughness"),
    emissive: i.getUniformLocation(d, "uEmissive"),
    useVertexColor: i.getUniformLocation(d, "uUseVertexColor"),
  };
  let Rt = 0,
    Gt = 0,
    x = !1,
    Z = {
      color: [0.35, 0.72, 1],
      background: [0.008, 0.012, 0.025],
      ambient: 0.22,
      specular: 0.55,
      shininess: 40,
      metalness: 0,
      roughness: 0.85,
      emissive: [0, 0, 0],
      glowStrength: 1,
      glowThreshold: 0.8,
      glowBlur: 2,
      exposure: 1,
      wireframe: !1,
      shading: "ads",
      supersampling: 1,
      radius: 0.09,
      bloom: !1,
    };
  (i.enable(i.DEPTH_TEST), i.clearColor(...Z.background, 1));
  const it = (ot, lt) => {
      (i.bindFramebuffer(i.FRAMEBUFFER, ot),
        i.framebufferTexture2D(
          i.FRAMEBUFFER,
          i.COLOR_ATTACHMENT0,
          i.TEXTURE_2D,
          lt,
          0,
        ));
    },
    ct = (ot) => {
      i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE &&
        console.warn(`knotpad: incomplete framebuffer (${ot})`);
    },
    xt = (ot, lt) => {
      const ft = g ? i.RGBA16F : i.RGBA8,
        te = g ? i.HALF_FLOAT : i.UNSIGNED_BYTE;
      for (const $e of [Y, w, et])
        (i.bindTexture(i.TEXTURE_2D, $e),
          i.texImage2D(i.TEXTURE_2D, 0, ft, ot, lt, 0, i.RGBA, te, null),
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR),
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR));
      (it(q, Y),
        i.bindRenderbuffer(i.RENDERBUFFER, I),
        i.renderbufferStorage(i.RENDERBUFFER, i.DEPTH_COMPONENT24, ot, lt),
        i.framebufferRenderbuffer(
          i.FRAMEBUFFER,
          i.DEPTH_ATTACHMENT,
          i.RENDERBUFFER,
          I,
        ),
        ct("scene"),
        (mt = !1),
        dt > 1 &&
          (i.bindRenderbuffer(i.RENDERBUFFER, ut),
          i.renderbufferStorageMultisample(i.RENDERBUFFER, dt, ft, ot, lt),
          i.bindRenderbuffer(i.RENDERBUFFER, J),
          i.renderbufferStorageMultisample(
            i.RENDERBUFFER,
            dt,
            i.DEPTH_COMPONENT24,
            ot,
            lt,
          ),
          i.bindFramebuffer(i.FRAMEBUFFER, P),
          i.framebufferRenderbuffer(
            i.FRAMEBUFFER,
            i.COLOR_ATTACHMENT0,
            i.RENDERBUFFER,
            ut,
          ),
          i.framebufferRenderbuffer(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.RENDERBUFFER,
            J,
          ),
          (mt =
            i.checkFramebufferStatus(i.FRAMEBUFFER) ===
            i.FRAMEBUFFER_COMPLETE)),
        it(D, w),
        ct("bloom"),
        it(W, et),
        ct("blur"),
        i.bindFramebuffer(i.FRAMEBUFFER, null));
    },
    Nt = ({ eye: ot, view: lt, projection: ft }, te, $e, Ve, re) => {
      (i.uniformMatrix4fv(Et.projection, !1, ft),
        i.uniformMatrix4fv(Et.view, !1, lt),
        i.uniformMatrix4fv(Et.model, !1, cc()),
        i.uniform3fv(Et.color, te),
        i.uniform3fv(Et.camera, ot),
        i.uniform1f(Et.ambient, Z.ambient),
        i.uniform1f(Et.specular, Z.specular),
        i.uniform1f(Et.shininess, Z.shininess),
        i.uniform1f(Et.metalness, Z.metalness),
        i.uniform1f(Et.roughness, Z.roughness),
        i.uniform3fv(Et.emissive, Z.emissive),
        i.uniform1i(Et.shading, re),
        i.uniform1f(Et.alpha, $e),
        i.uniform1f(Et.expand, Ve),
        i.uniform1i(Et.useVertexColor, x ? 1 : 0));
    };
  return {
    gl: i,
    setMesh(ot) {
      (i.bindVertexArray(C),
        i.bindBuffer(i.ARRAY_BUFFER, U),
        i.bufferData(i.ARRAY_BUFFER, ot.positions, i.STATIC_DRAW),
        i.bindBuffer(i.ARRAY_BUFFER, L),
        i.bufferData(i.ARRAY_BUFFER, ot.normals, i.STATIC_DRAW),
        (x = !!ot.colors),
        i.bindBuffer(i.ARRAY_BUFFER, B),
        ot.colors
          ? i.bufferData(i.ARRAY_BUFFER, ot.colors, i.STATIC_DRAW)
          : i.bufferData(
              i.ARRAY_BUFFER,
              (ot.positions.length / 3) * 12,
              i.STATIC_DRAW,
            ),
        i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, H),
        i.bufferData(i.ELEMENT_ARRAY_BUFFER, ot.indices, i.STATIC_DRAW),
        i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, F),
        i.bufferData(i.ELEMENT_ARRAY_BUFFER, ot.wireIndices, i.STATIC_DRAW),
        (Rt = ot.indices.length),
        (Gt = ot.wireIndices.length),
        i.bindVertexArray(null));
    },
    setOptions(ot) {
      ((Z = { ...Z, ...ot }), i.clearColor(...Z.background, 1));
    },
    render(ot) {
      const lt = Math.max(0.5, Z.supersampling || 1);
      let ft = Math.max(1, Math.round(c.clientWidth * lt)),
        te = Math.max(1, Math.round(c.clientHeight * lt));
      ((c.width !== ft || c.height !== te) &&
        ((c.width = ft), (c.height = te), xt(ft, te)),
        i.viewport(0, 0, c.width, c.height));
      const $e = Z.bloom;
      (i.bindFramebuffer(i.FRAMEBUFFER, $e ? (mt ? P : q) : null),
        i.viewport(0, 0, c.width, c.height),
        i.clear(i.COLOR_BUFFER_BIT | i.DEPTH_BUFFER_BIT),
        i.useProgram(d),
        i.bindVertexArray(C));
      const Ve = Gm[Z.shading] ?? 0,
        re = Ve === Gm.glass;
      (re &&
        (i.enable(i.BLEND),
        i.blendFunc(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA),
        i.depthMask(!1)),
        Z.wireframe
          ? (i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, F),
            Nt(ot, Z.color, 1, 0, 2),
            i.drawElements(i.LINES, Gt, i.UNSIGNED_INT, 0))
          : (i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, H),
            Nt(ot, Z.color, 1, 0, Ve),
            i.drawElements(i.TRIANGLES, Rt, i.UNSIGNED_INT, 0)),
        i.bindVertexArray(null),
        re && (i.depthMask(!0), i.disable(i.BLEND)),
        $e &&
          (mt &&
            (i.bindFramebuffer(i.READ_FRAMEBUFFER, P),
            i.bindFramebuffer(i.DRAW_FRAMEBUFFER, q),
            i.blitFramebuffer(
              0,
              0,
              c.width,
              c.height,
              0,
              0,
              c.width,
              c.height,
              i.COLOR_BUFFER_BIT,
              i.NEAREST,
            )),
          i.bindFramebuffer(i.FRAMEBUFFER, D),
          i.viewport(0, 0, c.width, c.height),
          i.useProgram(y),
          i.bindVertexArray(k),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, Y),
          i.uniform1i(i.getUniformLocation(y, "uScene"), 0),
          i.uniform1f(i.getUniformLocation(y, "uThreshold"), Z.glowThreshold),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, W),
          i.useProgram(m),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, w),
          i.uniform1i(i.getUniformLocation(m, "uImage"), 0),
          i.uniform2f(i.getUniformLocation(m, "uDirection"), 1, 0),
          i.uniform1f(i.getUniformLocation(m, "uBlurSize"), Z.glowBlur),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, D),
          i.useProgram(m),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, et),
          i.uniform1i(i.getUniformLocation(m, "uImage"), 0),
          i.uniform2f(i.getUniformLocation(m, "uDirection"), 0, 1),
          i.uniform1f(i.getUniformLocation(m, "uBlurSize"), Z.glowBlur),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, null),
          i.viewport(0, 0, c.width, c.height),
          i.useProgram(E),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, Y),
          i.activeTexture(i.TEXTURE1),
          i.bindTexture(i.TEXTURE_2D, w),
          i.uniform1i(i.getUniformLocation(E, "uScene"), 0),
          i.uniform1i(i.getUniformLocation(E, "uBloom"), 1),
          i.uniform1f(
            i.getUniformLocation(E, "uBloomStrength"),
            Z.glowStrength,
          ),
          i.uniform1f(i.getUniformLocation(E, "uExposure"), Z.exposure),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindVertexArray(null)));
    },
    dispose() {
      (i.deleteBuffer(U),
        i.deleteBuffer(L),
        i.deleteBuffer(B),
        i.deleteBuffer(H),
        i.deleteBuffer(F),
        i.deleteVertexArray(C),
        i.deleteVertexArray(k),
        i.deleteBuffer(K),
        i.deleteFramebuffer(q),
        i.deleteFramebuffer(P),
        i.deleteFramebuffer(D),
        i.deleteFramebuffer(W),
        i.deleteTexture(Y),
        i.deleteTexture(w),
        i.deleteTexture(et),
        i.deleteRenderbuffer(I),
        i.deleteRenderbuffer(ut),
        i.deleteRenderbuffer(J),
        i.deleteProgram(d),
        i.deleteProgram(y),
        i.deleteProgram(m),
        i.deleteProgram(E));
    },
  };
}
function qv({ mesh: c, spin: i, cameraRef: g, options: s }) {
  const h = gt.useRef(null),
    d = gt.useRef(null),
    p = gt.useRef(Cv()),
    b = gt.useRef(i),
    y = gt.useRef(s),
    [v, m] = gt.useState(null);
  return (
    gt.useEffect(() => {
      b.current = i;
    }, [i]),
    gt.useEffect(() => {
      ((y.current = s),
        d.current?.setOptions(s),
        (p.current.fov = s.fov),
        (p.current.projection = s.projection));
    }, [s]),
    gt.useEffect(() => {
      try {
        const r = Yv(h.current);
        ((d.current = r), (g.current = p.current), r.setMesh(c));
        const E = Au[s.ambiance] ?? Au.neon;
        r.setOptions({ ...E, ...s, supersampling: s.supersampling });
        const C = Dv(h.current, p.current, () => {});
        let U;
        const L = () => {
          b.current && (p.current.yaw += 0.0025);
          const B = h.current,
            H = B ? B.clientWidth / Math.max(1, B.clientHeight) : 1;
          (r.render(Ov(p.current, H)), (U = requestAnimationFrame(L)));
        };
        return (
          L(),
          () => {
            (cancelAnimationFrame(U),
              C(),
              r.dispose(),
              (d.current = null),
              (g.current = null));
          }
        );
      } catch (r) {
        m(r.message);
      }
    }, []),
    gt.useEffect(() => {
      d.current?.setMesh(c);
    }, [c]),
    v
      ? T.jsx("aside", { className: "global-error", children: v })
      : T.jsx("canvas", { ref: h, className: "webgl-canvas" })
  );
}
function Vm({ allowNull: c, name: i, label: g, value: s, onChange: h }) {
  const d = gt.useCallback(
      (b) => {
        const { checked: y } = b.target;
        let v;
        (c ? (v = s === !1 ? !0 : s ? null : !1) : (v = y), h(i, v));
      },
      [c, h, s],
    ),
    p = gt.useRef(null);
  return (
    gt.useLayoutEffect(() => {
      c && p.current && (p.current.indeterminate = s === null);
    }, [s, c]),
    T.jsxs("label", {
      className: "boolean",
      children: [
        T.jsx("span", { className: "boolean-label", children: g }),
        T.jsx("input", {
          type: "checkbox",
          ref: p,
          name: i,
          checked: s || !1,
          onChange: d,
        }),
      ],
    })
  );
}
const oc = Math.PI * 2,
  Lv = Math.PI / 2,
  Xm = 16;
function Tu(c) {
  for (const i of String(c ?? "")) if (!/\s/.test(i)) return i === "[";
  return !1;
}
const Ws = (c) => ({ state: "incomplete", tokens: [], error: null, hint: c }),
  Mn = (c) => ({ state: "invalid", tokens: [], error: c, hint: null });
function lf(c) {
  const i = String(c ?? "")
    .trim()
    .replace(/−/g, "-");
  if (!i.startsWith("[")) return Mn("Gauss codes start with [");
  if (!i.endsWith("]")) return Ws("Need ] to close the Gauss code");
  const g = i.slice(1, -1),
    s = g.includes("{") || g.includes("}"),
    h = [];
  let d = !1;
  if (!s) h.push(g);
  else {
    let v = 0,
      m = "",
      r = "";
    for (const C of g) {
      if (C === "{") {
        if ((v++, v === 1)) {
          m = "";
          continue;
        }
      } else if (C === "}" && (v--, v === 0)) {
        (h.push(m), (m = ""));
        continue;
      }
      v === 0 ? (r += C) : (m += C);
    }
    v > 0 && ((d = !0), h.push(m));
    const E = r.replace(/[,\s]/g, "");
    if (E) return Mn(`Unexpected “${E}” outside braces — wrap it in { }`);
  }
  const p = [];
  for (const v of h) {
    const m = [];
    for (const r of v.split(/[,\s]+/).filter(Boolean)) {
      const E = /^([+-]?)(\d+)$/.exec(r);
      if (!E) return Mn(`“${r}” is not a signed crossing number`);
      const C = Number(E[2]);
      if (C < 1) return Mn("Crossing numbers start at 1");
      m.push({ cross: C, sign: E[1] === "-" ? -1 : 1 });
    }
    p.push(m);
  }
  if (!p.length) return Ws("Keep typing…");
  if (d) return Ws("Need } to close the component");
  const b = new Map();
  for (const v of p)
    for (const m of v) b.has(m.cross) || b.set(m.cross, b.size + 1);
  for (const v of p) for (const m of v) m.cross = b.get(m.cross);
  const y = Pm(p);
  return y
    ? Mn(y)
    : b.size > Xm
      ? Mn(`Too many crossings (max ${Xm}) for a Gauss code`)
      : Zv(th(p))
        ? { state: "ok", tokens: p, error: null, hint: null }
        : Mn(
            "No planar diagram realizes this code — the over/under pattern is not knot-like",
          );
}
function Pm(c) {
  const i = new Map();
  for (const g of c)
    for (const s of g)
      (i.has(s.cross) || i.set(s.cross, []), i.get(s.cross).push(s.sign));
  for (const [g, s] of i) {
    if (s.length > 2) return `Crossing ${g} is visited ${s.length} times`;
    if (s.length === 2 && s[0] === s[1])
      return `Crossing ${g} needs one over and one under visit`;
    if (s.length === 1) return `Crossing ${g} is visited once — needs two`;
  }
  for (const g of c)
    for (let s = 0; s < g.length; s++)
      if (g[s].cross === g[(s + 1) % g.length].cross)
        return `Crossing ${g[s].cross} is visited twice in a row — untwist that curl (Reidemeister I) first`;
  return null;
}
function th(c) {
  const i = [];
  c.forEach((v, m) =>
    v.forEach((r, E) =>
      i.push({ comp: m, cross: r.cross, sign: r.sign, pos: E, len: v.length }),
    ),
  );
  const g = new Map();
  for (const v of i)
    (g.has(v.cross) || g.set(v.cross, g.size), (v.vertex = g.get(v.cross)));
  const s = (v, m) => i.find((r) => r.comp === v && r.pos === m),
    h = [];
  for (const v of i) {
    const m = s(v.comp, (v.pos + 1) % v.len);
    ((v.outEdge = h.length), h.push({ from: v, to: m }));
  }
  for (const v of i) v.inEdge = s(v.comp, (v.pos - 1 + v.len) % v.len).outEdge;
  const d = [];
  h.forEach((v, m) => {
    (d.push({ id: `${m}:out`, edge: m, vertex: v.from.vertex, role: "out" }),
      d.push({ id: `${m}:in`, edge: m, vertex: v.to.vertex, role: "in" }));
  });
  const p = [],
    b = new Map(),
    y = new Map();
  for (const v of i) (v.sign > 0 ? b : y).set(v.vertex, v);
  for (let v = 0; v < g.size; v++) {
    const m = b.get(v),
      r = y.get(v);
    if (!m || !r) throw new Error("internal: crossing without both visits");
    const E = [
      `${r.inEdge}:in`,
      `${r.outEdge}:out`,
      `${m.inEdge}:in`,
      `${m.outEdge}:out`,
    ];
    if (new Set(E).size !== 4)
      throw new Error(`degenerate crossing at vertex ${v}`);
    p.push({ k: v, O: m, U: r, uIn: E[0], uOut: E[1], oIn: E[2], oOut: E[3] });
  }
  return { comps: c, visits: i, edges: h, halfEdges: d, vertices: p };
}
function Gv(c, i, g = Lv) {
  return i[c.k] > 0
    ? { [c.uIn]: 0, [c.oIn]: g, [c.uOut]: Math.PI, [c.oOut]: g + Math.PI }
    : { [c.uIn]: 0, [c.oOut]: g, [c.uOut]: Math.PI, [c.oIn]: g + Math.PI };
}
function Vv(c, i) {
  const { edges: g, vertices: s } = c,
    h = new Map();
  s.forEach((y, v) => i[v].forEach((m, r) => h.set(m, { k: v, i: r })));
  const d = (y, v) => {
      const { i: m } = h.get(y);
      return i[v][(m + 3) % 4];
    },
    p = new Set(),
    b = [];
  for (let y = 0; y < g.length; y++)
    for (const v of [1, -1]) {
      if (p.has(`${y}:${v}`)) continue;
      const m = [];
      let r = y,
        E = v;
      for (; !p.has(`${r}:${E}`);) {
        (p.add(`${r}:${E}`), m.push([r, E]));
        const C = g[r],
          U = E === 1 ? `${r}:in` : `${r}:out`,
          L = E === 1 ? C.to.vertex : C.from.vertex,
          B = d(U, L),
          [H, F] = B.split(":");
        ((r = Number(H)), (E = F === "out" ? 1 : -1));
      }
      b.push(m);
    }
  return b;
}
function Xv(c, i) {
  const g = c.vertices.map((y) => Qv(y, i)),
    s = Vv(c, g),
    h = c.vertices.map((y, v) => v),
    d = (y) => (h[y] === y ? y : (h[y] = d(h[y])));
  for (const y of c.edges) {
    const v = d(y.from.vertex),
      m = d(y.to.vertex);
    v !== m && (h[v] = m);
  }
  const p = new Map();
  c.vertices.forEach((y) => p.set(y.k, d(y.k)));
  const b = new Map();
  for (const y of c.vertices) {
    const v = p.get(y.k);
    (b.has(v) || b.set(v, { V: 0, E: 0, F: 0 }), b.get(v).V++);
  }
  for (const y of c.edges) b.get(p.get(y.from.vertex)).E++;
  for (const y of s) {
    const v = c.edges[y[0][0]];
    b.get(p.get(v.from.vertex)).F++;
  }
  for (const { V: y, E: v, F: m } of b.values())
    if ((2 - (y - v + m)) / 2 !== 0) return null;
  return { rotations: g, faces: s };
}
function Qv(c, i) {
  const { uIn: g, uOut: s, oIn: h, oOut: d } = c;
  return i[c.k] > 0 ? [g, h, s, d] : [g, d, s, h];
}
function eh(c, i) {
  const g = c.vertices.length,
    s = [];
  for (let h = (1 << g) - 1; h >= 0 && s.length < i; h--) {
    const d = [];
    for (let b = 0; b < g; b++) d.push(h & (1 << b) ? 1 : -1);
    const p = Xv(c, d);
    p && s.push({ eps: d, ...p });
  }
  return s;
}
function Zv(c) {
  return eh(c, 1)[0] ?? null;
}
function Kv(c, i, g, s = null) {
  const h = c.vertices.length,
    d = c.edges.map((G, V) => ({
      ei: V,
      u: G.from.vertex,
      v: G.to.vertex,
      fromHe: `${V}:out`,
      toHe: `${V}:in`,
    }));
  let p = g * 2654435761;
  const b = () => ((p = (p * 1103515245 + 12345) & 2147483647), p / 2147483647),
    y = 0.7 + 1.7 * b(),
    v = c.vertices.map((G) => Gv(G, i, y)),
    m = [];
  for (let G = 0; G < h; G++)
    if (s)
      m.push([
        s.pos[G][0] + (b() - 0.5) * 0.5,
        s.pos[G][1] + (b() - 0.5) * 0.5,
      ]);
    else {
      const V = (oc * G) / h + (b() - 0.5) * 0.9,
        $ = 1.3 + 0.9 * b();
      m.push([Math.cos(V) * $, Math.sin(V) * $]);
    }
  const r = c.vertices.map(() => b() * oc),
    E = new Array(h).fill(0),
    C = (G) => {
      const [V, $] = G.split(":"),
        k = c.edges[Number(V)];
      return $ === "out" ? k.to.vertex : k.from.vertex;
    },
    U = c.vertices.map(() => []);
  for (const G of c.halfEdges) U[G.vertex].push(G.id);
  const L = () => {
      for (let G = 0; G < h; G++) {
        let V = 0,
          $ = 0;
        for (const K of U[G]) {
          const R = C(K);
          if (R === G) continue;
          const Y = Math.atan2(m[R][1] - m[G][1], m[R][0] - m[G][0]) - v[G][K];
          ((V += Math.cos(Y)), ($ += Math.sin(Y)));
        }
        const k = Math.hypot(V, $);
        E[G] = k > 0.2 ? Math.atan2($, V) : r[G];
      }
    },
    B = d.map(() => 0.28 + 0.44 * b()),
    H = (G, V) => {
      const $ = m[G.u],
        k = m[G.v],
        K = E[G.u] + v[G.u][G.fromHe],
        R = E[G.v] + v[G.v][G.toHe],
        q = Math.hypot(k[0] - $[0], k[1] - $[1]),
        Y = Math.max(0.12, q * B[G.ei]),
        I = [$[0] + Math.cos(K) * Y, $[1] + Math.sin(K) * Y],
        P = [k[0] + Math.cos(R) * Y, k[1] + Math.sin(R) * Y],
        ut = [];
      for (let J = 0; J <= V; J++) {
        const D = J / V,
          w = 1 - D;
        ut.push([
          w ** 3 * $[0] +
            3 * w * w * D * I[0] +
            3 * w * D * D * P[0] +
            D ** 3 * k[0],
          w ** 3 * $[1] +
            3 * w * w * D * I[1] +
            3 * w * D * D * P[1] +
            D ** 3 * k[1],
        ]);
      }
      return ut;
    },
    F = h <= 6 ? 480 : 320;
  for (let G = 0; G < F; G++) {
    L();
    const $ = 0.64 * (1 - G / F) + 0.032,
      k = m.map(() => [0, 0]);
    for (let q = 0; q < h; q++)
      for (let Y = q + 1; Y < h; Y++) {
        const I = m[q][0] - m[Y][0],
          P = m[q][1] - m[Y][1],
          ut = Math.max(I * I + P * P, 0.04),
          J = Math.sqrt(ut),
          D = 0.6 / ut;
        ((k[q][0] += (I / J) * D),
          (k[q][1] += (P / J) * D),
          (k[Y][0] -= (I / J) * D),
          (k[Y][1] -= (P / J) * D));
      }
    for (const q of d) {
      if (q.u === q.v) continue;
      const Y = m[q.v][0] - m[q.u][0],
        I = m[q.v][1] - m[q.u][1],
        P = Math.max(Math.hypot(Y, I), 0.05),
        ut = (P - 1.5) * 0.25;
      ((k[q.u][0] += (Y / P) * ut),
        (k[q.u][1] += (I / P) * ut),
        (k[q.v][0] -= (Y / P) * ut),
        (k[q.v][1] -= (I / P) * ut));
    }
    const K = d.map((q) => H(q, 9)),
      R = 0.45;
    for (let q = 0; q < d.length; q++)
      for (let Y = q + 1; Y < d.length; Y++) {
        const I = d[q],
          P = d[Y],
          ut = [I.u, I.v].filter((w) => w === P.u || w === P.v);
        if (ut.length === 2) continue;
        const J = ut.length === 1 && I.u === ut[0] ? I.v : I.u,
          D = ut.length === 1 ? (P.u === ut[0] ? P.v : P.u) : P.v;
        for (const w of K[q])
          for (const W of K[Y]) {
            if (ut.length === 1) {
              const Gt = m[ut[0]];
              if (
                Math.hypot(w[0] - Gt[0], w[1] - Gt[1]) < 0.25 ||
                Math.hypot(W[0] - Gt[0], W[1] - Gt[1]) < 0.25
              )
                continue;
            }
            const et = w[0] - W[0],
              dt = w[1] - W[1],
              mt = et * et + dt * dt;
            if (mt > R * R || mt < 1e-12) continue;
            const Et = Math.sqrt(mt),
              Rt = (R - Et) * 1;
            ((k[J][0] += (et / Et) * Rt),
              (k[J][1] += (dt / Et) * Rt),
              (k[D][0] -= (et / Et) * Rt),
              (k[D][1] -= (dt / Et) * Rt));
          }
      }
    for (let q = 0; q < h; q++)
      ((m[q][0] += k[q][0] * $), (m[q][1] += k[q][1] * $));
  }
  return (L(), { pos: m, edges: d, offsets: v, theta: E, arcPoints: H });
}
function Jv(c, i, g = 36) {
  const s = i.edges.map((b) => i.arcPoints(b, g)),
    h = (b, y) => {
      const v = [b[1][0] - b[0][0], b[1][1] - b[0][1]],
        m = [y[1][0] - y[0][0], y[1][1] - y[0][1]],
        r = v[0] * m[1] - v[1] * m[0];
      if (Math.abs(r) < 1e-12) return null;
      const E = [y[0][0] - b[0][0], y[0][1] - b[0][1]],
        C = (E[0] * m[1] - E[1] * m[0]) / r,
        U = (E[0] * v[1] - E[1] * v[0]) / r;
      return C <= 0.02 || C >= 0.98 || U <= 0.02 || U >= 0.98
        ? null
        : [b[0][0] + v[0] * C, b[0][1] + v[1] * C];
    },
    d = (b) => {
      const y = [];
      for (let v = 0; v < b.length - 1; v++) y.push([b[v], b[v + 1]]);
      return y;
    },
    p = (b, y, v) => {
      for (const m of [y.u, y.v])
        if (
          (m === v.u || m === v.v) &&
          Math.hypot(b[0] - i.pos[m][0], b[1] - i.pos[m][1]) < 0.15
        )
          return !0;
      return !1;
    };
  for (let b = 0; b < s.length; b++)
    for (let y = b + 1; y < s.length; y++) {
      const v = i.edges[b],
        m = i.edges[y];
      for (const r of d(s[b]))
        for (const E of d(s[y])) {
          const C = h(r, E);
          if (C && !p(C, v, m)) return !1;
        }
    }
  for (const b of s) {
    const y = d(b);
    for (let v = 0; v < y.length; v++)
      for (let m = v + 2; m < y.length; m++) if (h(y[v], y[m])) return !1;
  }
  return !0;
}
const Fv = (c, i, g, s = 96) =>
    Array.from({ length: s }, (h, d) => [
      c + g * Math.cos((oc * d) / s),
      i + g * Math.sin((oc * d) / s),
    ]),
  $v = 0.07;
function lh(c, i = "Gauss code") {
  const g = Pm(c);
  if (g) throw new Error(g);
  const s = th(c),
    h = s.vertices.length,
    d = c.map(() => null),
    p = [];
  if (h > 0) {
    const y = eh(s, h <= 4 ? 4 : 2);
    if (!y.length)
      throw new Error(
        "No planar diagram realizes this code — the over/under pattern is not knot-like",
      );
    let v = null,
      m = null;
    const r = h <= 4 ? 48 : h <= 6 ? 24 : h <= 10 ? 16 : 8;
    for (const H of y) {
      let F = null;
      for (let G = 1; G <= r && !v; G++) {
        const V = Kv(s, H.eps, G, F);
        Jv(s, V) ? ((v = V), (m = H)) : (F = { pos: V.pos.map(($) => [...$]) });
      }
      if (v) break;
    }
    if (!v) throw new Error("Could not lay out this Gauss code in the plane");
    const E = m,
      C = (H, F) => {
        const G = F === "out" ? H.u : H.v,
          V = F === "out" ? H.fromHe : H.toHe;
        return v.theta[G] + v.offsets[G][V];
      },
      U = new Map();
    c.forEach((H, F) => {
      if (!H.length) return;
      const G = [];
      (H.forEach((V, $) => {
        const k = s.visits.find((ut) => ut.comp === F && ut.pos === $);
        (U.set(`${F}:${$}`, G.length), G.push([...v.pos[k.vertex]]));
        const K = v.edges[k.outEdge],
          R = v.arcPoints(K, 10).slice(1, -1),
          q = Math.hypot(
            v.pos[K.v][0] - v.pos[K.u][0],
            v.pos[K.v][1] - v.pos[K.u][1],
          ),
          Y = Math.min($v, 0.2 * Math.max(0.12, 0.42 * q)),
          I = C(K, "out"),
          P = C(K, "in");
        ((R[0] = [
          v.pos[K.u][0] + Y * Math.cos(I),
          v.pos[K.u][1] + Y * Math.sin(I),
        ]),
          (R[R.length - 1] = [
            v.pos[K.v][0] + Y * Math.cos(P),
            v.pos[K.v][1] + Y * Math.sin(P),
          ]),
          G.push(...R));
      }),
        (d[F] = { points: G }));
    });
    const L = d.map((H) => {
        const F = [0];
        for (let G = 1; G < H.points.length; G++)
          F.push(
            F[G - 1] +
              Math.hypot(
                H.points[G][0] - H.points[G - 1][0],
                H.points[G][1] - H.points[G - 1][1],
              ),
          );
        return F;
      }),
      B = (H) => {
        const F = U.get(`${H.comp}:${H.pos}`);
        return { comp: H.comp, arc: L[H.comp][F], pointIndex: F };
      };
    s.vertices.forEach((H) => {
      p.push({
        x: v.pos[H.k][0],
        y: v.pos[H.k][1],
        sign: E.eps[H.k],
        over: B(H.O),
        under: B(H.U),
      });
    });
  }
  const b = c.map((y, v) => (y.length ? -1 : v)).filter((y) => y >= 0);
  if (b.length) {
    let y = -1 / 0,
      v = 1 / 0,
      m = -1 / 0,
      r = !1;
    for (const U of d)
      if (U) {
        r = !0;
        for (const [L, B] of U.points)
          ((y = Math.max(y, L)), (v = Math.min(v, B)), (m = Math.max(m, B)));
      }
    const E = r ? 0.55 : 0.8,
      C = 2 * E + 0.5;
    b.forEach((U, L) => {
      const B = r ? y + 1.2 + E + L * C : (L - (b.length - 1) / 2) * C,
        H = r ? (v + m) / 2 : 0;
      d[U] = { points: Fv(B, H, E) };
    });
  }
  return {
    name: i,
    source: "gauss",
    braid: "",
    strands: c.length,
    crossingsCount: h,
    components: d,
    crossings: p,
  };
}
function kv({
  text: c,
  parse: i,
  knot: g,
  source: s,
  wordStale: h,
  onChange: d,
}) {
  const p = Tu(c),
    b =
      i.state === "invalid"
        ? i.error
        : i.state === "incomplete"
          ? i.hint
          : p && s !== "gauss"
            ? "could not reconstruct this code in the plane"
            : p
              ? `${g.components.length} ${g.components.length === 1 ? "component" : "components"} · ${g.crossingsCount} ${g.crossingsCount === 1 ? "crossing" : "crossings"}`
              : `${g.strands} ${g.strands === 1 ? "strand" : "strands"} · ${g.crossingsCount} ${g.crossingsCount === 1 ? "crossing" : "crossings"}`;
  return T.jsxs("div", {
    className: `formula ${i.state === "invalid" ? "invalid" : ""}`,
    children: [
      T.jsx("label", {
        className: "braid-label",
        htmlFor: "braid-input",
        children: p ? "G =" : "β =",
      }),
      T.jsxs("div", {
        className: "braid-main",
        children: [
          T.jsx("div", {
            className: "braid-field",
            children: T.jsx("input", {
              id: "braid-input",
              value: c,
              onChange: (y) => d(y.target.value),
              placeholder: p ? "[-1, 3, -2, 1, -3, 2]" : "1 -2 1 -2",
              spellCheck: !1,
              autoComplete: "off",
              autoCorrect: "off",
              "aria-invalid": i.state === "invalid",
            }),
          }),
          T.jsx("div", { className: `braid-status ${i.state}`, children: b }),
          s === "draw"
            ? T.jsx("span", {
                className: "source-tag",
                children: "custom diagram",
              })
            : s === "gauss"
              ? T.jsx("span", {
                  className: "source-tag",
                  title:
                    "Reconstructed from the Gauss code. The code fixes the diagram up to its mirror image, so the handedness shown is a convention.",
                  children: "reconstructed",
                })
              : h
                ? T.jsx("span", {
                    className: "source-tag stale",
                    title:
                      "A flipped crossing cannot be written as a braid word — the diagram no longer matches β. Retype the word to restore it.",
                    children: "crossings flipped",
                  })
                : null,
        ],
      }),
    ],
  });
}
const Ea = (c, i) => [c[0] - i[0], c[1] - i[1]],
  Qm = (c, i) => Math.hypot(c[0] - i[0], c[1] - i[1]),
  Ps = (c, i) => c[0] * i[1] - c[1] * i[0];
function nf(c, i, g, s) {
  const h = Ea(i, c),
    d = Ea(s, g),
    p = Ps(h, d);
  if (Math.abs(p) < 1e-10) return null;
  const b = Ea(g, c),
    y = Ps(b, d) / p,
    v = Ps(b, h) / p,
    m = 1e-6;
  return y < m || y > 1 - m || v < m || v > 1 - m
    ? null
    : { t: y, u: v, x: c[0] + h[0] * y, y: c[1] + h[1] * y };
}
function Iv(c, i = !0) {
  const g = [],
    s = c.length,
    h = i ? s : s - 1;
  for (let d = 0; d < h; d++) {
    const p = (d + 1) % s;
    for (let b = d + 2; b < h; b++) {
      if (d === 0 && b === h - 1) continue;
      const y = (b + 1) % s,
        v = nf(c[d], c[p], c[b], c[y]);
      v && g.push({ i: d, j: b, ...v });
    }
  }
  return g;
}
function en(c, i = !1) {
  const g = [0];
  for (let s = 1; s < c.length; s++) g.push(g[s - 1] + Qm(c[s - 1], c[s]));
  return (i && g.push(g[g.length - 1] + Qm(c.at(-1), c[0])), g);
}
function Wv(c, i = 4) {
  if (c.length < 3) return c.slice();
  const g = [],
    s = c.length;
  for (let h = 0; h < s; h++) {
    const d = c[(h - 1 + s) % s],
      p = c[h],
      b = c[(h + 1) % s],
      y = c[(h + 2) % s];
    for (let v = 0; v < i; v++) {
      const m = v / i,
        r = m * m,
        E = r * m,
        C = Array.from(
          { length: p.length },
          (U, L) =>
            0.5 *
            (2 * p[L] +
              (-d[L] + b[L]) * m +
              (2 * d[L] - 5 * p[L] + 4 * b[L] - y[L]) * r +
              (-d[L] + 3 * p[L] - 3 * b[L] + y[L]) * E),
        );
      g.push(C);
    }
  }
  return g;
}
function nh(c, i = 0.25, g = 1) {
  let s = c;
  for (let h = 0; h < g; h++) {
    const d = s.length;
    s = s.map((p, b) => {
      const y = s[(b - 1 + d) % d],
        v = s[(b + 1) % d];
      return p.map((m, r) => m * (1 - i) + ((y[r] + v[r]) / 2) * i);
    });
  }
  return s;
}
function ah(c, i) {
  if (c.length < 3) return c.slice();
  const g = en(c, !0),
    s = g.at(-1),
    h = Math.max(12, Math.round(s / i)),
    d = [];
  let p = 0;
  for (let b = 0; b < h; b++) {
    const y = (b / h) * s;
    for (; p < c.length && g[p + 1] < y;) p++;
    const v = c[p],
      m = c[(p + 1) % c.length],
      r = g[p + 1] - g[p] || 1,
      E = (y - g[p]) / r;
    d.push([v[0] + (m[0] - v[0]) * E, v[1] + (m[1] - v[1]) * E]);
  }
  return d;
}
function Pv(c, i, g) {
  const s = i.at(-1),
    h = ((g % s) + s) % s;
  let d = 0;
  for (; d < c.length - 1 && i[d + 1] < h;) d++;
  const p = c[d],
    b = c[(d + 1) % c.length],
    y = i[d + 1] - i[d] || 1,
    v = (h - i[d]) / y,
    m = [p[0] + (b[0] - p[0]) * v, p[1] + (b[1] - p[1]) * v],
    r = Ea(b, p),
    E = Math.hypot(r[0], r[1]) || 1;
  return { point: m, dir: [r[0] / E, r[1] / E] };
}
const uh = 4,
  ih = (c) => nh(Wv(c, uh), 0.12, 1);
function ch(c) {
  const i = c.length;
  if (i < 4) return null;
  const g = c[0],
    s = c[i - 1],
    h = Math.hypot(g[0] - s[0], g[1] - s[1]);
  if (h < 1e-9) return null;
  const d = (C, U) => {
      const L = [U[0] - C[0], U[1] - C[1]],
        B = Math.hypot(L[0], L[1]) || 1;
      return [L[0] / B, L[1] / B];
    },
    p = d(c[i - 3], s),
    b = d(g, c[2]),
    y = h * 0.4,
    v = [s[0] + p[0] * y, s[1] + p[1] * y],
    m = [g[0] - b[0] * y, g[1] - b[1] * y],
    r = Math.min(24, Math.max(6, Math.round(h * 6))),
    E = [];
  for (let C = 1; C < r; C++) {
    const U = C / r,
      L = 1 - U,
      B = L * L * L,
      H = 3 * L * L * U,
      F = 3 * L * U * U,
      G = U * U * U;
    E.push([
      B * s[0] + H * v[0] + F * m[0] + G * g[0],
      B * s[1] + H * v[1] + F * m[1] + G * g[1],
    ]);
  }
  return E;
}
function ty(c) {
  const i = ch(c);
  return i ? [...c, ...i] : c;
}
function Zm(c, i = null, { close: g = !0 } = {}) {
  const s = g ? ty(c) : c,
    h = ih(s),
    d = en(h, !0),
    p = Iv(h, !0).filter((m) => {
      const r = Math.abs(m.i - m.j);
      return Math.min(r, h.length - r) >= 4;
    }),
    y = (i?.crossings ?? []).map((m) => {
      const r = i.components[m.over.comp],
        E = r.display ?? r.points,
        C = en(E, !0);
      return { x: m.x, y: m.y, dir: Pv(E, C, m.over.arc).dir };
    }),
    v = p.map((m, r) => {
      const E = d[m.i] + m.t * (d[m.i + 1] - d[m.i]),
        C = d[m.j] + m.u * (d[m.j + 1] - d[m.j]),
        U = Ea(h[(m.i + 1) % h.length], h[m.i]),
        L = Ea(h[(m.j + 1) % h.length], h[m.j]),
        B = (R) => {
          const q = Math.hypot(R[0], R[1]) || 1;
          return [R[0] / q, R[1] / q];
        },
        H = B(U),
        F = B(L);
      let G = r % 2 === 0;
      if (y.length) {
        let R = -1,
          q = 1 / 0;
        if (
          (y.forEach((Y, I) => {
            const P = Math.hypot(Y.x - m.x, Y.y - m.y);
            P < q && ((q = P), (R = I));
          }),
          R >= 0 && q < 0.6)
        ) {
          const Y = y[R],
            I = Math.abs(Y.dir[0] * H[0] + Y.dir[1] * H[1]),
            P = Math.abs(Y.dir[0] * F[0] + Y.dir[1] * F[1]);
          G = I >= P;
        }
      }
      const V = { comp: 0, arc: E, pointIndex: m.i },
        $ = { comp: 0, arc: C, pointIndex: m.j },
        k = G ? V : $,
        K = G ? $ : V;
      return { x: m.x, y: m.y, sign: 1, over: k, under: K };
    });
  return {
    name: "Drawing",
    source: "draw",
    braid: "",
    strands: 1,
    crossingsCount: v.length,
    components: [{ points: s.map((m) => [...m]), display: h }],
    crossings: v,
  };
}
const ey = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0",
    }),
  }),
  ly = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", { fill: "currentColor", d: "M8 5.14v14l11-7z" }),
  }),
  ny = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", { fill: "currentColor", d: "M6 18V6h12v12z" }),
  }),
  ay = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M8.065 2.016A.13.13 0 0 0 8.002 2v11.983l6.856.017a.12.12 0 0 0 .066-.017a.162.162 0 0 0 .054-.06a.176.176 0 0 0-.002-.183L8.12 2.073a.146.146 0 0 0-.054-.057zm-1.043-.45a1.13 1.13 0 0 1 1.96 0l6.856 11.667c.458.778-.091 1.767-.98 1.767H1.146c-.889 0-1.437-.99-.98-1.767L7.022 1.566z",
    }),
  }),
  sc = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6L6.4 19Z",
    }),
  }),
  uy = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M12.003 21q-1.866 0-3.51-.708q-1.643-.709-2.859-1.924t-1.925-2.856T3 12.003t.709-3.51Q4.417 6.85 5.63 5.634t2.857-1.925T11.997 3t3.51.709q1.643.708 2.859 1.922t1.925 2.857t.709 3.509t-.708 3.51t-1.924 2.859t-2.856 1.925t-3.509.709m.497-1.017q3.09-.202 5.295-2.459T20 12t-2.185-5.505T12.5 4.017z",
    }),
  }),
  iy = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "m21.11 22.53l-3.508-3.507q-1.161.935-2.578 1.456T12 21q-1.868 0-3.51-.709t-2.857-1.923t-1.924-2.858T3 12q0-1.608.521-3.024q.521-1.417 1.456-2.578l-3.09-3.09l.713-.714l19.223 19.223zM12 20q1.394 0 2.628-.454t2.249-1.248L12 13.421zm7.625-3.192l-.744-.745q.544-.894.831-1.913T20 12q0-3.325-2.337-5.663T12 4v5.183L7.192 4.375q1.05-.656 2.262-1.016Q10.667 3 12 3q1.868 0 3.51.709t2.858 1.924T20.29 8.49T21 12q0 1.333-.36 2.546t-1.015 2.262",
    }),
  }),
  Aa = ({ children: c, size: i = "1em" }) =>
    T.jsx("svg", {
      width: i,
      height: i,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: c,
    }),
  cy = T.jsxs(Aa, {
    children: [
      T.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7" }),
      T.jsx("path", { d: "M3 4v5h5" }),
    ],
  }),
  oy = T.jsxs(Aa, {
    children: [
      T.jsx("path", { d: "M4 15c3-8 5-8 8 0s5 8 8 0" }),
      T.jsx("path", { d: "M4 9c3 8 5 8 8 0s5-8 8 0" }),
    ],
  }),
  sy = T.jsxs(Aa, {
    children: [
      T.jsx("path", { d: "M12 19H20" }),
      T.jsx("path", { d: "M16 4 4 16l4 4 12-12-4-4Z" }),
    ],
  }),
  fy = T.jsx(Aa, {
    children: T.jsx("path", { d: "M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" }),
  }),
  ry = T.jsxs(Aa, {
    children: [
      T.jsx("circle", { cx: "11", cy: "11", r: "6" }),
      T.jsx("path", { d: "m16 16 5 5" }),
    ],
  }),
  dy = T.jsxs(Aa, {
    children: [
      T.jsx("circle", { cx: "12", cy: "12", r: "9" }),
      T.jsx("path", { d: "M12 11v5" }),
      T.jsx("path", { d: "M12 8v.01" }),
    ],
  });
function my(c) {
  const i = c?.components?.flatMap((v) => v.points) ?? [];
  if (!i.length) return [-2, -2, 4, 4];
  const g = i.map((v) => v[0]),
    s = i.map((v) => v[1]),
    h = Math.min(...g),
    d = Math.max(...g),
    p = Math.min(...s),
    b = Math.max(...s),
    y = Math.max(0.6, (d - h) * 0.08);
  return [h - y, p - y, d - h + y * 2, b - p + y * 2];
}
const ec = (c) => `${c[0].toFixed(4)} ${c[1].toFixed(4)}`,
  Km = (c, i = !0) => {
    const g = c.length;
    if (g < 2) return "";
    let s = `M ${ec(c[0])}`;
    const h = i ? g : g - 1;
    for (let d = 0; d < h; d++) {
      const p = c[d % g],
        b = c[(d + 1) % g],
        y = i ? c[(d - 1 + g) % g] : c[Math.max(0, d - 1)],
        v = i ? c[(d + 2) % g] : c[Math.min(g - 1, d + 2)],
        m = [p[0] + (b[0] - y[0]) / 6, p[1] + (b[1] - y[1]) / 6],
        r = [b[0] - (v[0] - p[0]) / 6, b[1] - (v[1] - p[1]) / 6];
      s += ` C ${ec(m)} ${ec(r)} ${ec(b)}`;
    }
    return i ? `${s} Z` : s;
  };
function hy({
  diagram: c,
  mode: i,
  expanded: g,
  onMode: s,
  onExpand: h,
  onHide: d,
  onDraw: p,
  onFlip: b,
}) {
  const y = gt.useRef(null),
    [v, m] = gt.useState(null),
    r = gt.useRef(null),
    [E, C] = gt.useState(null),
    U = gt.useRef(null),
    L = gt.useRef(null);
  gt.useEffect(() => {
    const J = c.components[0]?.points?.map((D) => [...D]) ?? null;
    (C(J), (U.current = J));
  }, [c, i]);
  const B = my(c),
    H = Math.max(B[2], B[3]) * 0.016,
    F = (J) => {
      const D = y.current;
      if (!D) return [0, 0];
      const w = D.createSVGPoint();
      ((w.x = J.clientX), (w.y = J.clientY));
      const W = D.getScreenCTM();
      if (!W) return [0, 0];
      const et = w.matrixTransform(W.inverse());
      return [et.x, et.y];
    },
    G = (J) => {
      if (J.button !== 0) return;
      const D = F(J);
      if (i === "draw") {
        try {
          J.currentTarget.setPointerCapture(J.pointerId);
        } catch {}
        ((r.current = [D]), m([D]));
        return;
      }
      if (i === "edit" && E) {
        try {
          J.currentTarget.setPointerCapture(J.pointerId);
        } catch {}
        let w = -1,
          W = H * 5;
        (E.forEach((et, dt) => {
          const mt = Math.hypot(et[0] - D[0], et[1] - D[1]);
          mt < W && ((W = mt), (w = dt));
        }),
          (L.current = w));
      }
    },
    V = (J) => {
      const D = F(J);
      if (i === "draw" && r.current) {
        const w = r.current,
          W = w.at(-1);
        if (Math.hypot(D[0] - W[0], D[1] - W[1]) > H * 1.2) {
          const et = [...w, D];
          ((r.current = et), m(et));
        }
      } else if (i === "edit" && L.current >= 0 && U.current) {
        const w = U.current.map((W, et) => (et === L.current ? D : W));
        ((U.current = w), C(w));
      }
    },
    $ = (J) => {
      try {
        J.currentTarget.hasPointerCapture(J.pointerId) &&
          J.currentTarget.releasePointerCapture(J.pointerId);
      } catch {}
      if (i === "draw" && r.current) {
        const D = r.current;
        if (D.length >= 6) p(Zm(D, c.source === "draw" ? c : null));
        else {
          const [w, W] = D[0],
            et = c.crossings.findIndex(
              (dt) => Math.hypot(dt.x - w, dt.y - W) < H * 3.2,
            );
          et >= 0 && b(et);
        }
        ((r.current = null), m(null));
      } else
        i === "edit" &&
          L.current >= 0 &&
          U.current &&
          (p(Zm(U.current, c, { close: !1 })), (L.current = null));
    },
    k = uh,
    K = c.components.map((J) => J.display ?? ih(J.points)),
    R = K.map((J) => en(J, !0)),
    q = c.components.map((J) => en(J.points, !0)),
    Y = Math.max(
      0.06,
      Math.min(0.24, R[0].at(-1) / (c.crossingsCount * 6 + 6)),
    ),
    I = (J, D) => {
      if (J.comp !== D) return null;
      if (c.components[D].display) return J.arc;
      if (c.source !== "draw" && J.pointIndex !== void 0)
        return R[D][J.pointIndex * k] ?? J.arc;
      const w = q[D].at(-1) || 1;
      return (J.arc / w) * R[D].at(-1);
    },
    P = (J) => {
      const D = K[J],
        w = R[J],
        W = w.at(-1),
        et = c.crossings
          .map((Rt) => I(Rt.under, J))
          .filter((Rt) => Rt !== null),
        dt = D.map((Rt, Gt) =>
          et.some((x) => {
            const Z = Math.abs(w[Gt] - x);
            return Math.min(Z, W - Z) < Y;
          }),
        ),
        mt = dt.length;
      if (!dt.some(Boolean)) return [Km(D)];
      const Et = [];
      for (let Rt = 0; Rt < mt; Rt++)
        !dt[Rt] && dt[(Rt - 1 + mt) % mt] && Et.push(Rt);
      return Et.map((Rt) => {
        const Gt = [];
        let x = Rt;
        for (; !dt[x] && Gt.length <= mt;) (Gt.push(D[x]), (x = (x + 1) % mt));
        return Gt.length >= 2 ? Km(Gt, !1) : "";
      }).filter(Boolean);
    },
    ut = (J) => {
      const D = ch(J);
      if (!D) return null;
      const w = [J.at(-1), ...D, J[0]];
      return T.jsx("polyline", {
        points: w.map((W) => W.join(",")).join(" "),
        fill: "none",
        stroke: "rgba(80,200,255,0.4)",
        strokeWidth: H,
        strokeDasharray: `${H * 2.4} ${H * 2}`,
        pointerEvents: "none",
      });
    };
  return T.jsxs("section", {
    className: `diagram-panel ${g ? "expanded" : ""} mode-${i}`,
    children: [
      T.jsxs("header", {
        className: "diagram-header",
        children: [
          T.jsx("span", { className: "diagram-title", children: c.name }),
          T.jsx("span", { className: "diagram-spacer" }),
          ["view", "draw", "edit"].map((J) =>
            T.jsx(
              "button",
              {
                type: "button",
                className: `button small ${i === J ? "active" : ""}`,
                onClick: () => s(J),
                title:
                  J === "view"
                    ? "View crossings"
                    : J === "draw"
                      ? "Draw a new knot"
                      : "Drag points to edit",
                children: J === "view" ? "◉" : J === "draw" ? sy : "✥",
              },
              J,
            ),
          ),
          T.jsx("button", {
            type: "button",
            className: "button small",
            onClick: h,
            title: "Expand / shrink",
            children: fy,
          }),
          T.jsx("button", {
            type: "button",
            className: "button small",
            onClick: d,
            title: "Hide diagram",
            children: sc,
          }),
        ],
      }),
      T.jsx("div", {
        className: "diagram-hint",
        children:
          i === "view"
            ? "Click a crossing to flip it over / under."
            : i === "draw"
              ? "Drag to trace a closed curve — it closes itself along its own direction. Release to lift it into 3D."
              : "Drag a point, then release to rebuild crossings.",
      }),
      T.jsxs("svg", {
        ref: y,
        className: "diagram-svg",
        viewBox: B.join(" "),
        preserveAspectRatio: "xMidYMid meet",
        onPointerDown: G,
        onPointerMove: V,
        onPointerUp: $,
        onPointerCancel: $,
        children: [
          T.jsx("rect", {
            x: B[0],
            y: B[1],
            width: B[2],
            height: B[3],
            fill: "transparent",
          }),
          c.components.flatMap((J, D) =>
            P(D).map((w, W) =>
              T.jsx(
                "path",
                {
                  d: w,
                  fill: "none",
                  stroke: "rgba(255,255,255,0.94)",
                  strokeWidth: H,
                  strokeLinejoin: "round",
                  strokeLinecap: "round",
                  pointerEvents: "none",
                },
                `${D}-${W}`,
              ),
            ),
          ),
          i !== "edit"
            ? c.crossings.map((J, D) =>
                T.jsx(
                  "circle",
                  {
                    cx: J.x,
                    cy: J.y,
                    r: H * 3.2,
                    fill: "transparent",
                    style: { cursor: "pointer" },
                    onClick: () => b(D),
                    children: T.jsx("title", {
                      children: "Click to flip over / under",
                    }),
                  },
                  `hit-${D}`,
                ),
              )
            : null,
          i === "edit" && E
            ? E.map((J, D) =>
                T.jsx(
                  "circle",
                  {
                    cx: J[0],
                    cy: J[1],
                    r: H * 1.6,
                    fill: "rgba(80,180,255,0.7)",
                    pointerEvents: "none",
                  },
                  `pt-${D}`,
                ),
              )
            : null,
          v
            ? T.jsxs(T.Fragment, {
                children: [
                  T.jsx("polyline", {
                    points: v.map((J) => J.join(",")).join(" "),
                    fill: "none",
                    stroke: "rgba(80,200,255,0.9)",
                    strokeWidth: H,
                    pointerEvents: "none",
                  }),
                  ut(v),
                ],
              })
            : null,
        ],
      }),
    ],
  });
}
function se({
  label: c,
  value: i,
  onChange: g,
  step: s = 0.1,
  min: h = -1 / 0,
  max: d = 1 / 0,
  format: p,
}) {
  const b = (E) => Math.max(h, Math.min(d, E)),
    y = (E) => {
      Number.isNaN(E) || g(b(E));
    },
    m = 10 ** (String(s).split(".")[1] || "").length,
    r = (E) => y(Math.round((i + E * s) * m) / m);
  return T.jsxs("label", {
    className: "number",
    children: [
      T.jsx("span", { className: "number-label", children: c }),
      T.jsxs("span", {
        className: "number-control",
        children: [
          T.jsx("button", {
            className: "plusminus minus",
            onClick: () => r(-1),
            type: "button",
            children: "−",
          }),
          T.jsx("input", {
            type: "text",
            value: p ? p(i) : String(Math.round(i * 1e3) / 1e3),
            onChange: (E) => y(parseFloat(E.target.value)),
            spellCheck: !1,
          }),
          T.jsx("button", {
            className: "plusminus plus",
            onClick: () => r(1),
            type: "button",
            children: "+",
          }),
        ],
      }),
    ],
  });
}
const oh = (c, i) => Array(i).fill(c).join(" "),
  lc = (c, i = "") => ({
    name: `T(2,${c}) torus knot`,
    notation: i,
    braid: oh("1", c),
    group: "Torus knots",
    note: `Closure of ${c} positive twists — ${c} crossings.`,
    details: [
      `det ${c} · genus ${(c - 1) / 2} · chiral`,
      `The (2,${c}) torus knot — its determinant equals the crossing number.`,
    ],
  }),
  Su = (c) => ({
    name: `T(2,${c}) torus link`,
    notation: c === 2 ? "2²₁" : "",
    braid: oh("1", c),
    group: "Torus links",
    note: `Two linked components with ${c} crossings.`,
    details: [
      `2 components · linking number ${c / 2}`,
      c === 2
        ? "The Hopf link — the simplest nontrivial link; both components are unknots."
        : `Both components are unknots wound ${c / 2} times around each other.`,
    ],
  }),
  Ta = [
    {
      name: "Unknot",
      notation: "0₁",
      braid: "",
      group: "Basics",
      note: "The simplest knot — no crossings.",
      details: [
        "det 1 · genus 0",
        "Bounds an embedded disk — anything isotopic to a round circle is this knot.",
      ],
    },
    {
      name: "Trefoil",
      notation: "3₁",
      braid: "1 1 1",
      group: "Basics",
      note: "The smallest nontrivial knot.",
      details: [
        "det 3 · genus 1 · chiral",
        "The (2,3) torus knot; the smallest possible nontrivial determinant.",
        "Not equivalent to its mirror −3₁: chirality shows up in the signature and the Jones polynomial, even though both have det 3.",
      ],
    },
    {
      name: "Left trefoil",
      notation: "3₁ mirror",
      braid: "-1 -1 -1",
      group: "Basics",
      note: "The mirror image of the trefoil.",
      details: [
        "det 3 · genus 1 · chiral",
        "Mirror of 3₁ — a different knot (3₁ is chiral) with an identical determinant.",
      ],
    },
    {
      name: "Figure-eight",
      notation: "4₁",
      braid: "1 -2 1 -2",
      group: "Basics",
      note: "The simplest alternating knot.",
      details: [
        "det 5 · genus 1 · amphichiral",
        "The simplest hyperbolic knot; equivalent to its own mirror.",
        "Alexander polynomial −t + 3 − t⁻¹, so det = |Δ(−1)| = 5.",
      ],
    },
    {
      name: "Figure-eight mirror",
      notation: "4₁",
      braid: "-1 2 -1 2",
      group: "Basics",
      note: "Every crossing of 4₁ reversed.",
      details: [
        "The same knot as 4₁",
        "4₁ is amphichiral: reversing every crossing gives an equivalent diagram — det 5 either way.",
      ],
    },
    {
      name: "Cinquefoil",
      notation: "5₁",
      braid: "1 1 1 1 1",
      group: "Basics",
      note: "A five-crossing torus knot.",
      details: [
        "det 5 · genus 2 · chiral",
        "The (2,5) torus knot; genus (2−1)(5−1)/2 = 2.",
      ],
    },
    lc(7, "7₁"),
    lc(9, "9₁"),
    lc(11, "11a₃₆₇"),
    lc(13),
    Su(2),
    Su(4),
    Su(6),
    Su(8),
    Su(10),
    {
      name: "Bubbled trefoil",
      notation: "3₁",
      braid: "1 1 1 1 -1",
      group: "Equivalences",
      note: "The trefoil with a Reidemeister II bubble.",
      details: [
        "Same knot as 3₁ — det 3",
        "σ₁σ₁σ₁σ₁σ₁⁻¹ = σ₁³ in the braid group, so the closure is unchanged.",
        "The 5-crossing diagram is non-minimal and non-alternating, so the live determinant is suppressed.",
      ],
    },
    {
      name: "Stabilized trefoil",
      notation: "3₁",
      braid: "1 1 1 2",
      group: "Equivalences",
      note: "A nugatory crossing added by Markov stabilization.",
      details: [
        "Same knot as 3₁ — det 3, genus 1",
        "The extra σ₂ loop crosses no other strand: destabilization removes it.",
      ],
    },
    {
      name: "Conjugated figure-eight",
      notation: "4₁",
      braid: "1 1 -2 1 -2 -1",
      group: "Equivalences",
      note: "σ₁(σ₁σ₂⁻¹σ₁σ₂⁻¹)σ₁⁻¹ — the 4₁ braid conjugated.",
      details: [
        "Same knot as 4₁ — det 5",
        "Conjugate braid words have isotopic closures.",
        "A non-minimal 6-crossing diagram of a 4-crossing knot.",
      ],
    },
    {
      name: "Bubbled Hopf link",
      notation: "2²₁",
      braid: "1 -1 1 1",
      group: "Equivalences",
      note: "The Hopf link with a Reidemeister II bubble.",
      details: [
        "Same link as the Hopf link — linking number 1",
        "σ₁σ₁⁻¹σ₁σ₁ = σ₁² in the braid group.",
      ],
    },
    {
      name: "Hidden unknot",
      notation: "0₁",
      braid: "1 1 2 -1 -2 2",
      group: "Equivalences",
      note: "A six-crossing braid that is secretly the unknot.",
      details: [
        "Same knot as 0₁",
        "σ₂⁻¹σ₂ cancels, and cyclically rotating the closure leaves σ₁σ₂ — a two-crossing diagram of the unknot.",
        "That diagram has 3 Seifert circles and 2 crossings: its Seifert surface has Euler characteristic 1, a disk — so the knot bounds one.",
      ],
    },
    {
      name: "Six-crossing weave",
      notation: "6₃",
      braid: "1 -2 1 -2 -2 1",
      group: "Three-strand knots",
      note: "A six-crossing knot from a three-strand braid.",
      details: [
        "1 component · alternating · det 13",
        'det 13 is unique to 6₃ among six-crossing knots — "Twisted six" is a second diagram of the same knot.',
      ],
    },
    {
      name: "Twisted six",
      notation: "6₃",
      braid: "1 -2 -2 1 -2 1",
      group: "Three-strand knots",
      note: "Repeated inverse crossings on the second generator.",
      details: [
        "1 component · alternating · det 13",
        'Same knot as "Six-crossing weave" — a different 6-crossing diagram of 6₃.',
      ],
    },
    {
      name: "Eight-crossing weave",
      notation: "8₁₈",
      braid: "1 -2 1 -2 1 -2 1 -2",
      group: "Three-strand knots",
      note: "An alternating three-strand braid closure.",
      details: [
        "1 component · alternating · det 45",
        "det 45 is unique to 8₁₈ among eight-crossing knots — an amphichiral knot with signature 0.",
      ],
    },
    {
      name: "Triple twist",
      notation: "",
      braid: "1 2 -1 2 -1 2",
      group: "Three-strand links",
      note: "A three-component link with six crossings.",
      details: ["3 components · linking numbers 1, 0, 0"],
    },
    {
      name: "Inverse triple twist",
      notation: "",
      braid: "-1 2 -1 2 -1 2",
      group: "Three-strand links",
      note: "The mirrored version of the triple twist.",
      details: ["3 components · all linking numbers 0"],
    },
    {
      name: "Double clasp",
      notation: "",
      braid: "1 1 -2 -2 1 1 -2 -2",
      group: "Three-strand links",
      note: "Three components with paired twist regions.",
      details: ["3 components · linking numbers 2, 0, −2"],
    },
    {
      name: "Four-strand mix",
      notation: "",
      braid: "1 2 3 -1 -2 -3",
      group: "Four-strand braids",
      note: "A two-component link on four strands.",
      details: ["2 components · linking number 0"],
    },
    {
      name: "Four-strand weave",
      notation: "",
      braid: "1 -2 3 -1 2 -3",
      group: "Four-strand braids",
      note: "Crossing signs alternate across three generators.",
      details: ["2 components · linking number 0"],
    },
    {
      name: "Four-strand ripple",
      notation: "",
      braid: "1 2 -3 1 -2 3",
      group: "Four-strand braids",
      note: "A compact four-strand closure to explore.",
      details: ["2 components · linking number 1"],
    },
    {
      name: "Long four-strand weave",
      notation: "",
      braid: "1 -2 1 -3 2 -1 3 -2",
      group: "Four-strand braids",
      note: "Eight crossings spread over three generators.",
      details: ["2 components · linking number −1"],
    },
    {
      name: "Four-strand cascade",
      notation: "",
      braid: "1 1 2 2 3 3",
      group: "Four-strand braids",
      note: "Four linked components.",
      details: ["4 components · three pairs link once, the rest are unlinked"],
    },
    {
      name: "Four-strand tangle",
      notation: "",
      braid: "1 -2 -2 1 3 -1 -3 2",
      group: "Four-strand braids",
      note: "A two-component tangle with eight crossings that is secretly the unlink.",
      details: [
        "2 components · linking number 0",
        "σ₃σ₁⁻¹σ₃⁻¹ = σ₁⁻¹ because σ₁ and σ₃ commute, collapsing the word to σ₁σ₂⁻¹.",
        "The reduced closure is an unknot on the outer three strands beside an idle inner strand — the two-component unlink.",
      ],
    },
  ];
[...new Set(Ta.map((c) => c.group))];
const gy = {
    "₀": "0",
    "₁": "1",
    "₂": "2",
    "₃": "3",
    "₄": "4",
    "₅": "5",
    "₆": "6",
    "₇": "7",
    "₈": "8",
    "₉": "9",
  },
  vy = {
    "⁰": "0",
    "¹": "1",
    "²": "2",
    "³": "3",
    "⁴": "4",
    "⁵": "5",
    "⁶": "6",
    "⁷": "7",
    "⁸": "8",
    "⁹": "9",
    "⁻": "-",
    "⁺": "+",
  },
  yy = (c) => gy[c] ?? vy[c] ?? c,
  nc = (c) => c >= "0" && c <= "9",
  Eu = (c = "Keep typing…") => ({
    state: "incomplete",
    tokens: [],
    error: null,
    hint: c,
  }),
  Wl = (c) => ({ state: "invalid", tokens: [], error: c, hint: null }),
  py = (c) => ({ state: "ok", tokens: c, error: null, hint: null });
function tn(c) {
  const i = Array.from(c ?? "", yy).join(""),
    g = [];
  let s = 0;
  const h = i.length,
    d = () => {
      for (; s < h && /\s/.test(i[s]);) s++;
    },
    p = () => {
      const y = s;
      for (; s < h && nc(i[s]);) s++;
      return s > y ? i.slice(y, s) : null;
    },
    b = (y) => {
      if (s >= h) return [1, "none"];
      if (i[s] === "'") return (s++, [-1, "done"]);
      if (i[s] !== "^" && i[s] !== "⁻" && i[s] !== "-") return [1, "none"];
      if (!y && i[s] === "-" && s + 1 < h && nc(i[s + 1])) return [1, "none"];
      (s++, s < h && i[s] === "{" && s++);
      let v = 1;
      if (
        (s < h &&
          (i[s] === "-" || i[s] === "+") &&
          ((v = i[s] === "-" ? -1 : 1), s++),
        s >= h)
      )
        return [v, "incomplete"];
      const m = p();
      return m === null
        ? [v, "invalid"]
        : (s < h && i[s] === "}" && s++,
          [v * (Number(m) === 1 ? 1 : -1), "done"]);
    };
  for (; d(), !(s >= h);) {
    const y = i[s];
    if (y === "σ" || y === "Σ") {
      (s++, d());
      const v = p();
      if (v === null)
        return s >= h
          ? Eu("Need a generator index after σ")
          : Wl(`Unexpected “${i[s]}” after σ`);
      const [m, r] = b(!0);
      if (r === "incomplete") return Eu("Need the exponent after ^");
      if (r === "invalid") return Wl("Invalid exponent");
      const E = Number(v);
      if (E < 1) return Wl("Generator indices start at 1");
      g.push({ index: E, sign: m });
      continue;
    }
    if (nc(y) || y === "-" || y === "+") {
      let v = 1;
      if (y === "-" || y === "+") {
        if (((v = y === "-" ? -1 : 1), s++, s >= h))
          return Eu("Need a generator index");
        if (!nc(i[s])) return Wl(`Unexpected “${i[s]}” after ${y}`);
      }
      const m = p();
      if (m === null) return Wl("Expected a generator index");
      const [r, E] = b();
      if (E === "incomplete") return Eu("Need the exponent after ^");
      if (E === "invalid") return Wl("Invalid exponent");
      const C = Number(m);
      if (C < 1) return Wl("Generator indices start at 1");
      g.push({ index: C, sign: v * r });
      continue;
    }
    return Wl(`Unknown symbol “${y}” — use e.g. “1 -2 1 -2”`);
  }
  return g.length ? py(g) : Eu("Type a braid word, e.g. 1 1 1");
}
function sh(c) {
  return c.map((i) => (i.sign > 0 ? `${i.index}` : `-${i.index}`)).join(" ");
}
const tf = Math.PI * 2;
function zn(c, i = "Braid") {
  const g = c.length ? Math.max(...c.map((V) => V.index)) + 1 : 1,
    s = c.length,
    h = 1.45,
    d = 0.62,
    p = (V) => h + ((g - 1) / 2 - V) * d,
    b = (V) => (tf * (V + 0.5)) / Math.max(1, s),
    y = Math.min(900, Math.max(360, s * 120)),
    v = tf / y,
    m = Math.min(0.34, (tf / Math.max(1, s)) * 0.35),
    r = Array.from({ length: g }, (V, $) => $),
    E = Array.from({ length: g }, () => []),
    C = [];
  c.forEach((V, $) => {
    const k = V.index - 1,
      K = k + 1,
      R = r[k],
      q = r[K],
      Y = V.sign > 0 ? R : q,
      I = b($),
      P = p(k),
      ut = p(K);
    (E[R].push({ theta: I, from: P, to: ut, k: $, over: R === Y }),
      E[q].push({ theta: I, from: ut, to: P, k: $, over: q === Y }),
      C.push({ theta: I, r: (P + ut) / 2, sign: V.sign }),
      ([r[k], r[K]] = [r[K], r[k]]));
  });
  const U = [];
  for (let V = 0; V < g; V++) {
    const $ = E[V],
      k = [];
    for (let K = 0; K < y; K++) {
      const R = K * v;
      let q = p(V);
      for (const Y of $) {
        if (R < Y.theta - m) break;
        if (R <= Y.theta + m) {
          const I = (R - (Y.theta - m)) / (2 * m),
            P = I * I * (3 - 2 * I);
          q = Y.from + (Y.to - Y.from) * P;
          break;
        }
        q = Y.to;
      }
      k.push([q * Math.cos(R), q * Math.sin(R)]);
    }
    U.push(k);
  }
  const L = Array.from({ length: g }, (V, $) => $);
  for (let V = 0; V < g; V++) L[r[V]] = V;
  const B = [],
    H = new Map(),
    F = new Set();
  for (let V = 0; V < g; V++) {
    if (F.has(V)) continue;
    const $ = [],
      k = [];
    let K = V;
    do {
      F.add(K);
      const Y = $.length;
      $.push(...U[K]);
      for (const I of E[K])
        k.push({
          k: I.k,
          pointIndex: Y + (Math.round(I.theta / v) % y),
          over: I.over,
        });
      K = L[K];
    } while (K !== V && !F.has(K));
    const R = B.length;
    B.push({ points: $ });
    const q = en($, !0);
    for (const Y of k) {
      const I = H.get(Y.k) ?? {},
        P = Y.over ? "over" : "under";
      ((I[P] = {
        comp: R,
        arc: q[Y.pointIndex] ?? 0,
        pointIndex: Y.pointIndex,
      }),
        H.set(Y.k, I));
    }
  }
  const G = C.map((V, $) => {
    const k = H.get($) ?? {};
    return {
      x: V.r * Math.cos(V.theta),
      y: V.r * Math.sin(V.theta),
      sign: V.sign,
      over: k.over ?? { comp: 0, arc: 0, pointIndex: 0 },
      under: k.under ?? { comp: 0, arc: 0, pointIndex: 0 },
    };
  });
  return {
    name: i,
    source: "braid",
    braid: sh(c),
    strands: g,
    crossingsCount: s,
    components: B,
    crossings: G,
  };
}
function by({ braid: c }) {
  const i = gt.useMemo(() => {
      const v = tn(c);
      return zn(v.tokens, "thumb");
    }, [c]),
    g = i.components.flatMap((v) => v.points),
    s = g.map((v) => v[0]),
    h = g.map((v) => v[1]),
    d = Math.min(...s) - 0.4,
    p = Math.max(...s) + 0.4,
    b = Math.min(...h) - 0.4,
    y = Math.max(...h) + 0.4;
  return T.jsx("svg", {
    viewBox: `${d} ${b} ${p - d} ${y - b}`,
    preserveAspectRatio: "xMidYMid meet",
    children: i.components.map((v, m) =>
      T.jsx(
        "path",
        {
          d:
            v.points
              .map((r, E) => `${E ? "L" : "M"} ${r[0]} ${r[1]}`)
              .join(" ") + " Z",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 0.08,
          strokeLinejoin: "round",
        },
        m,
      ),
    ),
  });
}
function Sy({ open: c, current: i, onPreset: g, onClose: s }) {
  const [h, d] = gt.useState(""),
    p = Ta.filter((y) =>
      `${y.name} ${y.notation} ${y.braid} ${y.note}`
        .toLowerCase()
        .includes(h.toLowerCase()),
    ),
    b = [...new Set(p.map((y) => y.group))];
  return c
    ? T.jsxs(T.Fragment, {
        children: [
          T.jsx("div", { className: "presets-overlay", onClick: s }),
          T.jsx("section", {
            className: "presets",
            children: T.jsxs("div", {
              className: "presets-modal",
              children: [
                T.jsxs("header", {
                  className: "presets-header",
                  children: [
                    T.jsxs("div", {
                      className: "presets-search",
                      children: [
                        T.jsx("input", {
                          autoFocus: !0,
                          value: h,
                          onChange: (y) => d(y.target.value),
                          placeholder: "Search knots, braid words…",
                          spellCheck: !1,
                        }),
                        T.jsx("span", {
                          className: "presets-search-icon",
                          children: ry,
                        }),
                      ],
                    }),
                    T.jsx("div", {
                      className: "presets-actions",
                      children: T.jsx("button", {
                        type: "button",
                        className: "presets-action",
                        onClick: s,
                        title: "Close",
                        children: sc,
                      }),
                    }),
                  ],
                }),
                T.jsxs("div", {
                  className: "presets-list",
                  children: [
                    b.map((y) =>
                      T.jsxs(
                        "div",
                        {
                          children: [
                            T.jsx("h2", { children: y }),
                            p
                              .filter((v) => v.group === y)
                              .map((v, m) =>
                                T.jsxs(
                                  "button",
                                  {
                                    type: "button",
                                    className: `preset ${i === v.name ? "current" : ""}`,
                                    onClick: () => g(v),
                                    children: [
                                      T.jsx("span", {
                                        className: "preset-thumb",
                                        children: T.jsx(by, { braid: v.braid }),
                                      }),
                                      T.jsxs("span", {
                                        className: "preset-content",
                                        children: [
                                          T.jsxs("span", {
                                            className: "preset-name",
                                            children: [
                                              v.name,
                                              " ",
                                              T.jsx("span", {
                                                className: "preset-notation",
                                                children: v.notation,
                                              }),
                                            ],
                                          }),
                                          T.jsxs("span", {
                                            className: "preset-formula",
                                            children: [
                                              "β = ",
                                              v.braid || "(empty)",
                                            ],
                                          }),
                                          T.jsx("span", {
                                            className: "preset-note",
                                            children: v.note,
                                          }),
                                          v.details?.map((r, E) =>
                                            T.jsx(
                                              "span",
                                              {
                                                className: "preset-detail",
                                                children: r,
                                              },
                                              E,
                                            ),
                                          ),
                                        ],
                                      }),
                                    ],
                                  },
                                  `${y}-${m}`,
                                ),
                              ),
                          ],
                        },
                        y,
                      ),
                    ),
                    p.length
                      ? null
                      : T.jsx("div", {
                          className: "presets-empty",
                          children: "No matching braid words.",
                        }),
                  ],
                }),
              ],
            }),
          }),
        ],
      })
    : null;
}
const fh = Math.PI * 2,
  Jm = Math.PI,
  Fm = 0.05,
  rh = (c) => {
    const i = Math.atan2(c[1], c[0]);
    return i < 0 ? i + fh : i;
  },
  Ey = (c, i) => `${Math.round(c * 1e6)},${Math.round(i * 1e6)}`;
function Ty(c, i, g) {
  const s = i[0] - c[0],
    h = i[1] - c[1],
    d = s * s + h * h;
  if (d === 0) return { t: 0, dist: Math.hypot(g[0] - c[0], g[1] - c[1]) };
  let p = ((g[0] - c[0]) * s + (g[1] - c[1]) * h) / d;
  return (
    (p = Math.max(0, Math.min(1, p))),
    { t: p, dist: Math.hypot(g[0] - (c[0] + s * p), g[1] - (c[1] + h * p)) }
  );
}
function Ay(c, i) {
  const g = new Map(),
    s = [],
    h = (r, E) => {
      const C = Ey(r, E);
      let U = g.get(C);
      return (
        U ||
          ((U = {
            id: s.length,
            x: r,
            y: E,
            crossing: !1,
            out: [],
            incident: [],
          }),
          g.set(C, U),
          s.push(U)),
        U
      );
    },
    d = [],
    p = (r, E, C) => {
      if (r.id === E.id) return;
      const U = { id: d.length, v0: r, v1: E, comp: C };
      (d.push(U), r.incident.push(U), E.incident.push(U));
    },
    b = c.map(() => []),
    y = i.map(() => -1),
    v = (r, E) => {
      const C = c[r],
        U = C.length;
      return [C[E], C[(E + 1) % U]];
    },
    m = (r, E, C, U) => {
      if (r !== C) return !1;
      const L = c[r].length,
        B = Math.abs(E - U);
      return Math.min(B, L - B) < 2;
    };
  i.forEach((r, E) => {
    const C = r.over,
      U = r.under;
    if (C && U && Number.isInteger(C.comp) && Number.isInteger(U.comp)) {
      let H = !1;
      for (const F of [-1, 0, 1])
        for (const G of [-1, 0, 1]) {
          if (H) break;
          const V = C.pointIndex + F,
            $ = U.pointIndex + G;
          if (V < 0 || $ < 0 || m(C.comp, V, U.comp, $)) continue;
          const [k, K] = v(C.comp, V % c[C.comp].length),
            [R, q] = v(U.comp, $ % c[U.comp].length),
            Y = nf(k, K, R, q);
          Y &&
            (Math.hypot(Y.x - r.x, Y.y - r.y) > 0.1 ||
              (b[C.comp].push({ seg: V % c[C.comp].length, t: Y.t, cross: E }),
              b[U.comp].push({ seg: $ % c[U.comp].length, t: Y.u, cross: E }),
              (H = !0)));
        }
      if (H) return;
    }
    const L = [];
    for (let H = 0; H < c.length; H++) {
      const F = c[H],
        G = F.length;
      for (let V = 0; V < G; V++)
        Ty(F[V], F[(V + 1) % G], [r.x, r.y]).dist <= Fm &&
          L.push({ ci: H, s: V });
    }
    let B = null;
    for (let H = 0; H < L.length; H++)
      for (let F = H + 1; F < L.length; F++) {
        const G = L[H],
          V = L[F];
        if (m(G.ci, G.s, V.ci, V.s)) continue;
        const [$, k] = v(G.ci, G.s),
          [K, R] = v(V.ci, V.s),
          q = nf($, k, K, R);
        if (!q) continue;
        const Y = Math.hypot(q.x - r.x, q.y - r.y);
        Y > Fm || ((!B || Y < B.d) && (B = { d: Y, p: G, q: V, hit: q }));
      }
    B &&
      (b[B.p.ci].push({ seg: B.p.s, t: B.hit.t, cross: E }),
      b[B.q.ci].push({ seg: B.q.s, t: B.hit.u, cross: E }));
  });
  for (const r of b) r.sort((E, C) => E.seg - C.seg || E.t - C.t);
  for (let r = 0; r < c.length; r++) {
    const E = c[r],
      C = E.length,
      U = b[r];
    let L = 0;
    const B = [];
    for (let H = 0; H < C; H++)
      for (B.push(h(E[H][0], E[H][1])); L < U.length && U[L].seg === H;) {
        const F = U[L];
        let G;
        if (F.cross >= 0 && y[F.cross] >= 0) G = s[y[F.cross]];
        else {
          const V = F.t,
            $ = E[H],
            k = E[(H + 1) % C];
          G = h($[0] + (k[0] - $[0]) * V, $[1] + (k[1] - $[1]) * V);
        }
        (F.cross >= 0 && y[F.cross] < 0 && (y[F.cross] = G.id), B.push(G), L++);
      }
    for (let H = 0; H < B.length; H++) p(B[H], B[(H + 1) % B.length], r);
  }
  for (let r = 0; r < i.length; r++) {
    if (y[r] >= 0) {
      s[y[r]].crossing = !0;
      continue;
    }
    const E = i[r];
    let C = null,
      U = 0.06;
    for (const L of s) {
      const B = Math.hypot(L.x - E.x, L.y - E.y);
      B < U && ((U = B), (C = L));
    }
    C && ((C.crossing = !0), (y[r] = C.id));
  }
  for (const r of s) {
    for (const E of r.incident) {
      const C = E.v0 === r ? E.v1 : E.v0;
      r.out.push({
        edge: E,
        to: C,
        angle: rh([C.x - r.x, C.y - r.y]),
        dir: E.v0 === r ? 1 : -1,
        rev: null,
      });
    }
    r.out.sort((E, C) => E.angle - C.angle);
  }
  for (const r of s)
    for (const E of r.out)
      E.rev = E.to.out.find((C) => C.edge === E.edge && C.to === r) ?? null;
  return { vertices: s, edges: d, crossVertex: y };
}
function xy(c) {
  const { vertices: i } = c,
    g = new Set(),
    s = [];
  for (const h of i)
    for (const d of h.out) {
      const p = `${d.edge.id}>${d.to.id}`;
      if (g.has(p)) continue;
      const b = [];
      let y = d;
      for (; y;) {
        const v = `${y.edge.id}>${y.to.id}`;
        if (g.has(v)) break;
        (g.add(v), b.push(y));
        const m = y.to,
          r = y.edge.v0 === m ? y.edge.v1 : y.edge.v0,
          E = rh([r.x - m.x, r.y - m.y]);
        let C = null;
        for (const U of m.out)
          U.angle < E - 1e-9 && (!C || U.angle > C.angle) && (C = U);
        (C || (C = m.out[m.out.length - 1]), (y = C));
      }
      b.length && s.push(b);
    }
  return s;
}
function Ny(c) {
  if (c.out.length !== 4) return null;
  const i = c.out.map((h) => h.angle),
    g = new Set(),
    s = [];
  for (let h = 0; h < 4; h++) {
    if (g.has(h)) continue;
    let d = -1,
      p = 1 / 0;
    for (let b = h + 1; b < 4; b++) {
      if (g.has(b)) continue;
      let y = Math.abs(i[h] - i[b]);
      y > Jm && (y = fh - y);
      const v = Math.abs(y - Jm);
      v < p && ((p = v), (d = b));
    }
    if (d < 0 || p > 0.5) return null;
    (g.add(h), g.add(d), s.push([h, d]));
  }
  return s;
}
function My(c, i) {
  const g = new Map(),
    s = Array.isArray(i.crossings) ? i.crossings : [],
    h = (d) => {
      const p = i.components[d.comp];
      if (!p) return null;
      const b = p.display ?? p.points,
        y = b.length,
        v = b[d.pointIndex % y],
        m = b[(d.pointIndex + 1) % y];
      return Math.atan2(m[1] - v[1], m[0] - v[0]);
    };
  for (let d = 0; d < s.length; d++) {
    const p = c.crossVertex[d],
      b = s[d];
    if (p < 0 || !b.over || !b.under) return null;
    const y = h(b.over),
      v = h(b.under);
    if (y === null || v === null) return null;
    const m = Math.sin(y - v);
    if (Math.abs(m) < 1e-9) return null;
    g.set(p, m > 0 ? 1 : -1);
  }
  return g;
}
function _y(c) {
  const { vertices: i } = c,
    g = new Map();
  for (const p of i) {
    if (!p.crossing) continue;
    const b = Ny(p);
    if (!b) return null;
    g.set(
      p.id,
      b.map(([y, v]) => {
        const m = [p.out[y], p.out[v]];
        return {
          arrival: m.find((r) => r.dir === -1),
          departure: m.find((r) => r.dir === 1),
        };
      }),
    );
  }
  if (!g.size) return 0;
  const s = (p, b) => {
      const y = g.get(p),
        v = y.find((r) => r.arrival.edge === b || r.departure.edge === b);
      return y.find((r) => r !== v).departure;
    },
    h = new Set();
  let d = 0;
  for (const [p, b] of g)
    for (const { arrival: y } of b) {
      const v = `${p}:${y.edge.id}`;
      if (h.has(v)) continue;
      d++;
      let m = p,
        r = y.edge,
        E = 0;
      for (; !h.has(`${m}:${r.id}`);) {
        if (E++ > 1e6) return null;
        h.add(`${m}:${r.id}`);
        const C = s(m, r);
        let U = C.to,
          L = C.edge;
        for (; !U.crossing;) {
          const B = U.incident.find((H) => H !== L);
          if (!B) return null;
          ((L = B), (U = B.v0 === U ? B.v1 : B.v0));
        }
        ((m = U.id), (r = L));
      }
    }
  return d;
}
function zy(c) {
  const i = c.length;
  if (i === 0) return 1;
  const g = c.map((d) => [...d]);
  let s = 1,
    h = 1;
  for (let d = 0; d < i - 1; d++) {
    if (g[d][d] === 0) {
      let p = -1;
      for (let b = d + 1; b < i; b++)
        if (g[b][d] !== 0) {
          p = b;
          break;
        }
      if (p === -1) return 0;
      (([g[d], g[p]] = [g[p], g[d]]), (s = -s));
    }
    for (let p = d + 1; p < i; p++)
      for (let b = d + 1; b < i; b++)
        g[p][b] = (g[p][b] * g[d][d] - g[p][d] * g[d][b]) / h;
    h = g[d][d];
  }
  return s * g[i - 1][i - 1];
}
function Ry(c) {
  const i = c.length;
  if (i === 0) return 0;
  const g = Array.from({ length: i }, () => Array(i).fill(0));
  for (let h = 0; h < i; h++) {
    let d = 0;
    for (const p of c[h].crossings) {
      let b = 0;
      for (let y = 0; y < i; y++) y !== h && c[y].crossings.has(p) && b++;
      b > 0 && d++;
    }
    g[h][h] = d;
    for (let p = h + 1; p < i; p++) {
      let b = 0;
      for (const y of c[h].crossings) c[p].crossings.has(y) && b++;
      g[h][p] = g[p][h] = -b;
    }
  }
  const s = [];
  for (let h = 0; h < i; h++) {
    const d = g
      .filter((p, b) => b !== h)
      .map((p) => p.filter((b, y) => y !== h));
    s.push(Math.abs(zy(d)));
  }
  return s.every((h) => h === s[0]) ? s[0] : null;
}
function Cy(c) {
  const i = Array.isArray(c.crossings) ? c.crossings : [];
  if (!i.length) return !0;
  const g = c.components.map(() => []);
  for (const s of i)
    for (const [h, d] of [
      [s.over, !0],
      [s.under, !1],
    ])
      !h ||
        !Number.isInteger(h.comp) ||
        h.comp < 0 ||
        h.comp >= g.length ||
        g[h.comp].push({ at: h.pointIndex, isOver: d });
  for (const s of g)
    if (!(s.length < 2)) {
      s.sort((h, d) => h.at - d.at);
      for (let h = 0; h < s.length; h++)
        if (s[(h + 1) % s.length].isOver === s[h].isOver) return !1;
    }
  return !0;
}
function Oy(c) {
  const i = c.components.map((B) => B.display ?? B.points),
    g = Array.isArray(c.crossings) ? c.crossings : [],
    s = Ay(i, g),
    h = xy(s),
    d = My(s, c),
    p = [];
  let b = 0;
  if (d) for (const B of d.values()) b += B;
  else p.push("degenerate crossing geometry — signs unavailable");
  const y = i.map(() => Array(i.length).fill(0));
  d &&
    g.forEach((B, H) => {
      const F = s.crossVertex[H];
      if (F < 0) return;
      const G = B.over?.comp,
        V = B.under?.comp;
      if (
        !Number.isInteger(G) ||
        !Number.isInteger(V) ||
        G === V ||
        G < 0 ||
        V < 0 ||
        G >= i.length ||
        V >= i.length
      )
        return;
      const $ = d.get(F) ?? 0;
      ((y[G][V] += $ / 2), (y[V][G] += $ / 2));
    });
  const v = new Map();
  h.forEach((B, H) => {
    for (const F of B) {
      const G = v.get(F.edge.id);
      G ? G.push(H) : v.set(F.edge.id, [H]);
    }
  });
  const m = Array(h.length).fill(-1);
  for (let B = 0; B < h.length; B++) {
    if (m[B] !== -1) continue;
    m[B] = 0;
    const H = [B];
    for (; H.length;) {
      const F = H.pop();
      for (const G of h[F]) {
        const V = v.get(G.edge.id);
        if (V)
          for (const $ of V)
            $ !== F && m[$] === -1 && ((m[$] = 1 - m[F]), H.push($));
      }
    }
  }
  const r = g.length,
    E = i.length > 1;
  let C = null;
  if (E) r > 0 && p.push("link — determinant not computed");
  else if (r === 0) C = 1;
  else if (!Cy(c)) p.push("non-alternating diagram — determinant not computed");
  else {
    const B = (V) =>
        h
          .map(($, k) => ({ fi: k, boundary: $ }))
          .filter(($) => m[$.fi] === V)
          .map(($) => {
            const k = new Set();
            for (const K of $.boundary) K.to.crossing && k.add(K.to.id);
            return { crossings: k };
          }),
      H = B(0),
      F = B(1),
      G = H.length <= F.length ? H : F;
    ((C = Ry(G)),
      C === null && p.push("Tait graph degenerate — determinant uncertain"));
  }
  const U = r === 0 ? i.length : d ? _y(s) : null;
  let L = null;
  if (typeof U == "number" && !E) {
    const B = (1 - (U - r)) / 2;
    Number.isInteger(B) && B >= 0
      ? (L = B)
      : p.push("Seifert surface genus not integral — check diagram");
  }
  return {
    components: i.length,
    crossings: r,
    writhe: b,
    determinant: C,
    seifertCircles: U,
    genus: L,
    linkings: y.map((B) => B.map((H) => (Number.isInteger(H) ? H : null))),
    notes: p,
  };
}
const $m = (c) => {
  try {
    const i = tn(c);
    return i.state === "ok" ? sh(i.tokens) : null;
  } catch {
    return null;
  }
};
function Sa({ label: c, value: i }) {
  return T.jsxs("div", {
    className: "props-stat",
    children: [
      T.jsx("span", { className: "props-stat-label", children: c }),
      T.jsx("span", { className: "props-stat-value", children: i ?? "—" }),
    ],
  });
}
function Dy({ open: c, knot: i, braidText: g, source: s, onClose: h }) {
  const d = gt.useMemo(() => {
      if (!c) return null;
      try {
        return Oy(i);
      } catch {
        return { failed: !0 };
      }
    }, [c, i]),
    p = gt.useMemo(() => {
      if (!c || s === "draw" || s === "gauss") return null;
      const y = $m(g);
      return y ? (Ta.find((v) => $m(v.braid) === y) ?? null) : null;
    }, [c, g, s]);
  if (!c) return null;
  if (d.failed)
    return T.jsxs(T.Fragment, {
      children: [
        T.jsx("div", { className: "presets-overlay", onClick: h }),
        T.jsx("section", {
          className: "presets props",
          children: T.jsxs("div", {
            className: "presets-modal",
            children: [
              T.jsxs("header", {
                className: "presets-header props-header",
                children: [
                  T.jsx("h1", {
                    className: "props-title",
                    children: "Knot properties",
                  }),
                  T.jsx("div", {
                    className: "presets-actions",
                    children: T.jsx("button", {
                      type: "button",
                      className: "presets-action",
                      onClick: h,
                      title: "Close",
                      children: sc,
                    }),
                  }),
                ],
              }),
              T.jsx("div", {
                className: "presets-list props-body",
                children: T.jsx("p", {
                  className: "props-hint",
                  children:
                    "This diagram is too degenerate to analyse — add a few more points or crossings.",
                }),
              }),
            ],
          }),
        }),
      ],
    });
  const b = d.components > 1;
  return T.jsxs(T.Fragment, {
    children: [
      T.jsx("div", { className: "presets-overlay", onClick: h }),
      T.jsx("section", {
        className: "presets props",
        children: T.jsxs("div", {
          className: "presets-modal",
          children: [
            T.jsxs("header", {
              className: "presets-header props-header",
              children: [
                T.jsx("h1", {
                  className: "props-title",
                  children: "Knot properties",
                }),
                T.jsx("div", {
                  className: "presets-actions",
                  children: T.jsx("button", {
                    type: "button",
                    className: "presets-action",
                    onClick: h,
                    title: "Close",
                    children: sc,
                  }),
                }),
              ],
            }),
            T.jsxs("div", {
              className: "presets-list props-body",
              children: [
                T.jsxs("div", {
                  className: "props-section",
                  children: [
                    T.jsx("h2", { children: "Diagram — computed live" }),
                    T.jsxs("p", {
                      className: "props-name",
                      children: [
                        i.name,
                        p ? ` · library entry: ${p.name}` : "",
                      ],
                    }),
                    T.jsxs("div", {
                      className: "props-grid",
                      children: [
                        T.jsx(Sa, { label: "Components", value: d.components }),
                        T.jsx(Sa, { label: "Crossings", value: d.crossings }),
                        T.jsx(Sa, { label: "Writhe", value: d.writhe }),
                        T.jsx(Sa, {
                          label: "Determinant",
                          value: d.determinant,
                        }),
                        T.jsx(Sa, {
                          label: "Seifert circles",
                          value: d.seifertCircles,
                        }),
                        T.jsx(Sa, {
                          label: "Genus (Seifert surface)",
                          value: d.genus,
                        }),
                      ],
                    }),
                    b
                      ? T.jsxs("div", {
                          className: "props-linking",
                          children: [
                            T.jsx("span", {
                              className: "props-stat-label",
                              children: "Linking numbers",
                            }),
                            T.jsx("table", {
                              children: T.jsx("tbody", {
                                children: d.linkings.map((y, v) =>
                                  T.jsx(
                                    "tr",
                                    {
                                      children: y.map((m, r) =>
                                        T.jsx(
                                          "td",
                                          {
                                            children:
                                              v === r
                                                ? "·"
                                                : m === null
                                                  ? "?"
                                                  : m,
                                          },
                                          r,
                                        ),
                                      ),
                                    },
                                    v,
                                  ),
                                ),
                              }),
                            }),
                          ],
                        })
                      : null,
                    d.notes.length
                      ? T.jsx("ul", {
                          className: "props-notes",
                          children: d.notes.map((y, v) =>
                            T.jsx("li", { children: y }, v),
                          ),
                        })
                      : null,
                  ],
                }),
                p
                  ? T.jsxs("div", {
                      className: "props-section",
                      children: [
                        T.jsx("h2", { children: "Library notes" }),
                        T.jsx("p", {
                          className: "preset-note props-note",
                          children: p.note,
                        }),
                        p.details?.map((y, v) =>
                          T.jsx(
                            "p",
                            { className: "props-detail", children: y },
                            v,
                          ),
                        ),
                      ],
                    })
                  : T.jsx("div", {
                      className: "props-section",
                      children: T.jsx("p", {
                        className: "props-hint",
                        children:
                          "Invariants are computed from the planar diagram geometry. Determinant needs an alternating diagram; determinant and genus describe one-component diagrams — links report linking numbers instead.",
                      }),
                    }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function ac({ label: c, value: i, options: g, onChange: s }) {
  return T.jsxs("label", {
    className: "select-label",
    children: [
      T.jsx("span", { children: c }),
      T.jsx("select", {
        value: i,
        onChange: (h) => s(h.target.value),
        children: g.map((h) => {
          const d = typeof h == "string" ? h : h.value,
            p = typeof h == "string" ? h : h.label;
          return T.jsx("option", { value: d, children: p }, d);
        }),
      }),
    ],
  });
}
const Uy = 0.46,
  jy = 0.618033988749895,
  km = (c, i, g) => {
    const s = Math.floor(c * 6),
      h = c * 6 - s,
      d = g * (1 - i),
      p = g * (1 - h * i),
      b = g * (1 - (1 - h) * i);
    return [
      [g, b, d],
      [p, g, d],
      [d, g, b],
      [d, p, g],
      [b, d, g],
      [g, d, p],
    ][s % 6];
  },
  Im = (c, i, g) => [
    c[0] + (i[0] - c[0]) * g,
    c[1] + (i[1] - c[1]) * g,
    c[2] + (i[2] - c[2]) * g,
  ],
  By = (c, i, g) => {
    const s = Math.max(c, i, g),
      h = s - Math.min(c, i, g);
    let d = 0;
    return (
      h > 1e-12 &&
        (s === c
          ? (d = (i - g) / h)
          : s === i
            ? (d = (g - c) / h + 2)
            : (d = (c - i) / h + 4),
        d < 0 && (d += 6),
        (d /= 6)),
      [d, s > 0 ? h / s : 0, s]
    );
  },
  Hy = [
    { value: "none", label: "Off" },
    { value: "crossing", label: "Crossing sign" },
    { value: "component", label: "Component" },
    { value: "arc", label: "Arc position" },
  ];
function wy(
  c,
  { colorBy: i = "none", color: g = [0.35, 0.72, 1], sampleStep: s = 0.1 } = {},
) {
  if (i === "none") return null;
  const [h, d, p] = By(...g),
    b = [];
  for (let y = 0; y < c.components.length; y++) {
    const v = c.components[y].points;
    if (v.length < 3) continue;
    const m = c.components[y].display ?? v,
      r = ah(m, s),
      E = en(r, !0),
      C = E.at(-1) || 1,
      U = c.crossings.filter((L) => L.over.comp === y || L.under.comp === y);
    b.push(
      r.map((L, B) => {
        const H = E[B];
        if (i === "component") return km((h + y * jy) % 1, d, p);
        if (i === "arc") return km((H / C + y * 0.11) % 1, 0.8, 1);
        let F = 0;
        for (const V of U)
          for (const [$, k] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const K = V[$];
            if (K.comp !== y) continue;
            const R = Math.abs(H - K.arc),
              q = Math.min(R, C - R);
            F += k * Math.exp(-0.5 * (q / Uy) ** 2);
          }
        const G = Math.max(-1, Math.min(1, F));
        return G >= 0 ? Im(g, [1, 0.42, 0.22], G) : Im(g, [0.25, 0.62, 1], -G);
      }),
    );
  }
  return b;
}
const ef = ["simple", "advanced", "full", "empty"],
  Yy = [
    [0.35, 0.72, 1],
    [0.75, 0.45, 1],
    [0.35, 0.95, 0.7],
    [1, 0.62, 0.35],
  ],
  qy = ["ads", "gouraud", "unlit", "normal", "cel", "glass", "pbr"],
  Ly = ["perspective", "orthographic"];
function Gy({
  braidText: c,
  parse: i,
  knot: g,
  source: s,
  wordStale: h,
  options: d,
  setOption: p,
  onBraidChange: b,
  onPreset: y,
  onDraw: v,
  onFlip: m,
  onAmbiance: r,
  cameraRef: E,
}) {
  const {
      density: C,
      readable: U,
      spin: L,
      showDiagram: B,
      expanded: H,
      mode: F,
      height: G,
      radius: V,
      color: $,
      showPresets: k,
    } = d,
    K = C === "advanced" || C === "full",
    R = C !== "empty",
    q = B && R,
    [Y, I] = gt.useState(!1),
    P = g.components?.length ?? 1,
    ut = () => p("density", ef[(ef.indexOf(C) + 1) % ef.length]),
    J = () => {
      const D = E.current;
      D &&
        ((D.yaw = 1),
        (D.pitch = 0.25),
        (D.distance = 7.5),
        (D.fov = 48),
        (D.projection = "perspective"));
    };
  return (
    gt.useEffect(() => {
      const D = (w) => {
        if (w.target?.tagName !== "INPUT") {
          if (
            (w.key === "Escape" && (p("showPresets", !1), I(!1)),
            w.ctrlKey && (w.key === "ArrowLeft" || w.key === "ArrowRight"))
          ) {
            w.preventDefault();
            const W = Ta.findIndex((dt) => dt.name === g.name),
              et = Math.min(
                Ta.length - 1,
                Math.max(
                  0,
                  (W < 0 ? 0 : W) + (w.key === "ArrowRight" ? 1 : -1),
                ),
              );
            y(Ta[et]);
          }
          w.key === "h" && ut();
        }
      };
      return (
        window.addEventListener("keydown", D),
        () => window.removeEventListener("keydown", D)
      );
    }, [g.name, y, p, C]),
    T.jsxs(T.Fragment, {
      children: [
        T.jsx(Sy, {
          open: k,
          current: g.name,
          onPreset: y,
          onClose: () => p("showPresets", !1),
        }),
        T.jsx(Dy, {
          open: Y,
          knot: g,
          braidText: c,
          source: s,
          onClose: () => I(!1),
        }),
        T.jsxs("main", {
          className: `ui ${U ? "readable" : ""} ${q ? "has-diagram" : ""}`,
          children: [
            T.jsxs("div", {
              className: "ui-row ui-row-top",
              children: [
                T.jsx("aside", {
                  className: "controls",
                  children: T.jsxs("div", {
                    className: "subcontrols",
                    children: [
                      T.jsx("button", {
                        type: "button",
                        className: "button",
                        onClick: ut,
                        title: "UI density (H)",
                        children: ey,
                      }),
                      R
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: () => p("spin", !L),
                            title: L ? "Stop rotation" : "Auto-rotate",
                            children: L ? ny : ly,
                          })
                        : null,
                      R
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: J,
                            title: "Reset camera",
                            children: cy,
                          })
                        : null,
                      R
                        ? T.jsx("button", {
                            type: "button",
                            className: `button ${B ? "active" : ""}`,
                            onClick: () => p("showDiagram", !B),
                            title: "Toggle diagram panel",
                            children: oy,
                          })
                        : null,
                      K
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: () => p("readable", !U),
                            title: "Readable controls",
                            children: U ? uy : iy,
                          })
                        : null,
                    ],
                  }),
                }),
                R
                  ? T.jsx(kv, {
                      text: c,
                      parse: i,
                      knot: g,
                      source: s,
                      wordStale: h,
                      onChange: b,
                    })
                  : null,
              ],
            }),
            T.jsxs("div", {
              className: "ui-row ui-row-middle",
              children: [
                T.jsx("aside", {
                  className: "controls-full",
                  children: K
                    ? T.jsxs(T.Fragment, {
                        children: [
                          T.jsxs("div", {
                            className: "control-cluster",
                            children: [
                              T.jsx("span", {
                                className: "cluster-label",
                                children: "VIEW",
                              }),
                              T.jsx("div", {
                                className: "swatches",
                                children: Yy.map((D, w) =>
                                  T.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      className: `swatch ${$.join(",") === D.join(",") ? "active" : ""}`,
                                      style: {
                                        background: `rgb(${D.map((W) => Math.round(W * 255)).join(",")})`,
                                      },
                                      onClick: () => p("color", D),
                                      title: "Tube color",
                                    },
                                    w,
                                  ),
                                ),
                              }),
                            ],
                          }),
                          T.jsxs("div", {
                            className: "control-cluster",
                            children: [
                              T.jsx("span", {
                                className: "cluster-label",
                                children: "RENDER",
                              }),
                              T.jsx(ac, {
                                label: "Ambiance",
                                value: d.ambiance,
                                options: Av.map((D) => ({
                                  value: D,
                                  label: Au[D]?.label || D,
                                })),
                                onChange: r,
                              }),
                              T.jsx(ac, {
                                label: "Shading",
                                value: d.shading,
                                options: qy,
                                onChange: (D) => p("shading", D),
                              }),
                              T.jsx(ac, {
                                label: "Color by",
                                value: d.colorBy ?? "component",
                                options: Hy,
                                onChange: (D) => p("colorBy", D),
                              }),
                              T.jsx(ac, {
                                label: "Projection",
                                value: d.projection,
                                options: Ly,
                                onChange: (D) => p("projection", D),
                              }),
                              T.jsx(se, {
                                label: "FOV",
                                value: d.fov,
                                step: 1,
                                min: 10,
                                max: 120,
                                onChange: (D) => p("fov", D),
                              }),
                              T.jsx(se, {
                                label: "Supersampling",
                                value: d.supersampling,
                                step: 0.5,
                                min: 1,
                                max: 3,
                                onChange: (D) => p("supersampling", D),
                              }),
                              T.jsx(se, {
                                label: "Detail",
                                value: d.detail ?? 24,
                                step: 2,
                                min: 6,
                                max: 64,
                                onChange: (D) => p("detail", Math.round(D)),
                              }),
                            ],
                          }),
                        ],
                      })
                    : null,
                }),
                K
                  ? T.jsxs("aside", {
                      className: "controls-side",
                      children: [
                        T.jsxs("div", {
                          className: "control-cluster",
                          children: [
                            T.jsx("span", {
                              className: "cluster-label",
                              children: "LIGHT",
                            }),
                            T.jsx(se, {
                              label: "Ambient",
                              value: d.ambient,
                              step: 0.05,
                              min: 0,
                              max: 1,
                              onChange: (D) => p("ambient", D),
                            }),
                            T.jsx(se, {
                              label: "Specular",
                              value: d.specular,
                              step: 0.05,
                              min: 0,
                              max: 1.5,
                              onChange: (D) => p("specular", D),
                            }),
                            T.jsx(se, {
                              label: "Shininess",
                              value: d.shininess,
                              step: 1,
                              min: 1,
                              max: 128,
                              onChange: (D) => p("shininess", D),
                            }),
                            T.jsx(se, {
                              label: "Metalness",
                              value: d.metalness ?? 0,
                              step: 0.05,
                              min: 0,
                              max: 1,
                              onChange: (D) => p("metalness", D),
                            }),
                            T.jsx(se, {
                              label: "Roughness",
                              value: d.roughness ?? 0.85,
                              step: 0.05,
                              min: 0.05,
                              max: 1,
                              onChange: (D) => p("roughness", D),
                            }),
                            T.jsx(Vm, {
                              label: "Wireframe",
                              name: "wireframe",
                              value: d.wireframe,
                              onChange: p,
                            }),
                          ],
                        }),
                        T.jsxs("div", {
                          className: "control-cluster",
                          children: [
                            T.jsx("span", {
                              className: "cluster-label",
                              children: "BLOOM",
                            }),
                            T.jsx(Vm, {
                              label: "Bloom",
                              name: "bloom",
                              value: d.bloom,
                              onChange: p,
                            }),
                            T.jsx(se, {
                              label: "Strength",
                              value: d.glowStrength ?? 1,
                              step: 0.1,
                              min: 0,
                              max: 3,
                              onChange: (D) => p("glowStrength", D),
                            }),
                            T.jsx(se, {
                              label: "Threshold",
                              value: d.glowThreshold ?? 0.8,
                              step: 0.05,
                              min: 0,
                              max: 2,
                              onChange: (D) => p("glowThreshold", D),
                            }),
                            T.jsx(se, {
                              label: "Blur",
                              value: d.glowBlur ?? 2,
                              step: 0.5,
                              min: 0,
                              max: 8,
                              onChange: (D) => p("glowBlur", D),
                            }),
                            T.jsx(se, {
                              label: "Exposure",
                              value: d.exposure ?? 1,
                              step: 0.05,
                              min: 0.2,
                              max: 3,
                              onChange: (D) => p("exposure", D),
                            }),
                          ],
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            T.jsxs("div", {
              className: "ui-row ui-row-bottom",
              children: [
                R
                  ? T.jsx("button", {
                      type: "button",
                      className: "preset-button button",
                      onClick: () => p("showPresets", !0),
                      title: "Knot library",
                      children: ay,
                    })
                  : null,
                R
                  ? T.jsx("button", {
                      type: "button",
                      className: "preset-button button props-button",
                      onClick: () => I(!0),
                      title: "Knot properties",
                      children: dy,
                    })
                  : null,
                R
                  ? T.jsxs("div", {
                      className: "status",
                      children: [
                        g.name,
                        " · ",
                        g.strands,
                        " ",
                        s === "gauss"
                          ? g.strands === 1
                            ? "component"
                            : "components"
                          : g.strands === 1
                            ? "strand"
                            : "strands",
                        P !== g.strands
                          ? T.jsxs(T.Fragment, {
                              children: [
                                " · ",
                                P,
                                " ",
                                P === 1 ? "component" : "components",
                              ],
                            })
                          : null,
                        " ",
                        "· ",
                        g.crossingsCount,
                        " ",
                        g.crossingsCount === 1 ? "crossing" : "crossings",
                        T.jsx("span", {
                          className: "status-hint",
                          children:
                            "drag to rotate · scroll to zoom · click crossings to flip",
                        }),
                      ],
                    })
                  : null,
                K && R
                  ? T.jsx("div", {
                      className: "bottom-controls",
                      children: T.jsxs("div", {
                        className: "control-cluster",
                        children: [
                          T.jsx("span", {
                            className: "cluster-label",
                            children: "GEOMETRY",
                          }),
                          T.jsx(se, {
                            label: "Lift",
                            value: G,
                            step: 0.05,
                            min: 0,
                            max: 1.5,
                            onChange: (D) => p("height", D),
                          }),
                          T.jsx(se, {
                            label: "Tube",
                            value: V,
                            step: 0.01,
                            min: 0.02,
                            max: 0.3,
                            onChange: (D) => p("radius", D),
                          }),
                          T.jsx(se, {
                            label: "Lift Anim",
                            value: d.liftAnim || 0,
                            step: 0.1,
                            min: 0,
                            max: 3,
                            onChange: (D) => p("liftAnim", D),
                          }),
                          T.jsx(se, {
                            label: "Wave Scale",
                            value: d.liftSpeed ?? 0.5,
                            step: 0.05,
                            min: 0,
                            max: 2,
                            onChange: (D) => p("liftSpeed", D),
                          }),
                          T.jsx(se, {
                            label: "Lift Chaos",
                            value: d.liftChaos || 0.1,
                            step: 0.05,
                            min: 0,
                            max: 1,
                            onChange: (D) => p("liftChaos", D),
                          }),
                        ],
                      }),
                    })
                  : null,
                B && R
                  ? T.jsx(hy, {
                      diagram: g,
                      mode: F,
                      expanded: H,
                      onMode: (D) => p("mode", D),
                      onExpand: () => p("expanded", !H),
                      onHide: () => p("showDiagram", !1),
                      onDraw: v,
                      onFlip: m,
                    })
                  : null,
              ],
            }),
          ],
        }),
      ],
    })
  );
}
const dh = Math.PI * 2,
  Vy = (c) => c - Math.floor(c),
  Xy = (c) => Vy(Math.sin(c * 91.7) * 47453.7) * dh,
  Qy = 7,
  Zy = (c, i) => Math.exp(-0.5 * ((c - i) / 1.1) ** 2);
function Ky(
  c,
  {
    height: i = 0.45,
    time: g = 0,
    waveScale: s = 1,
    animChaos: h = 0,
    sampleStep: d = 0.1,
  } = {},
) {
  const b = [];
  for (let U = 0; U < c.components.length; U++) {
    const L = c.components[U].points;
    if (L.length < 3) continue;
    const B = c.components[U].display ?? L,
      H = ah(B, d),
      F = en(H, !0),
      G = F.at(-1),
      V = c.crossings.filter((k) => k.over.comp === U || k.under.comp === U),
      $ = H.map(([k, K], R) => {
        const q = F[R];
        let Y = 0;
        for (const I of V)
          for (const [P, ut] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const J = I[P];
            if (J.comp !== U) continue;
            const D = Math.abs(q - J.arc),
              w = Math.min(D, G - D),
              W = Math.exp(-0.5 * (w / 0.46) ** 2);
            Y += ut * i * W;
          }
        if (h > 0) {
          const I = (q / G) * dh,
            P = 1 + s * 2.5;
          let ut = 0,
            J = 0;
          for (let D = 1; D <= Qy; D++) {
            const w = Zy(D, P);
            if (w < 0.01) continue;
            const W = D * I + Xy(D),
              et = D * 1.9 * g;
            ((ut +=
              w *
              (0.65 * Math.sin(W) * Math.cos(et) + 0.35 * Math.sin(W - et))),
              (J += w));
          }
          Y += (ut / (J || 1)) * h * i;
        }
        return [k, K, Y];
      });
    b.push(nh($, 0.35, 6));
  }
  const y = b.flat();
  if (!y.length) return b;
  const v = [1 / 0, 1 / 0, 1 / 0],
    m = [-1 / 0, -1 / 0, -1 / 0];
  for (const U of y)
    for (let L = 0; L < 3; L++)
      ((v[L] = Math.min(v[L], U[L])), (m[L] = Math.max(m[L], U[L])));
  const r = v.map((U, L) => (U + m[L]) / 2),
    C = 3.4 / Math.max(...m.map((U, L) => U - v[L]), 0.001);
  return b.map((U) => U.map((L) => L.map((B, H) => (B - r[H]) * C)));
}
const _n = (c, i) => [
    c[1] * i[2] - c[2] * i[1],
    c[2] * i[0] - c[0] * i[2],
    c[0] * i[1] - c[1] * i[0],
  ],
  Pl = (c, i) => c[0] * i[0] + c[1] * i[1] + c[2] * i[2],
  uc = (c) => {
    const i = Math.hypot(c[0], c[1], c[2]) || 1;
    return [c[0] / i, c[1] / i, c[2] / i];
  },
  Wm = (c, i, g) => {
    const s = Math.cos(g),
      h = Math.sin(g),
      d = _n(i, c),
      p = Pl(i, c) * (1 - s);
    return [
      c[0] * s + d[0] * h + i[0] * p,
      c[1] * s + d[1] * h + i[1] * p,
      c[2] * s + d[2] * h + i[2] * p,
    ];
  };
function Jy(c, i = 0.09, g = 14, s = null) {
  const h = [],
    d = [],
    p = [],
    b = [],
    y = [];
  let v = 0;
  for (let m = 0; m < c.length; m++) {
    const r = c[m],
      E = r.length;
    if (E < 3) continue;
    const C = s?.[m] ?? null,
      U = r.map((R, q) =>
        uc([
          r[(q + 1) % E][0] - r[(q - 1 + E) % E][0],
          r[(q + 1) % E][1] - r[(q - 1 + E) % E][1],
          r[(q + 1) % E][2] - r[(q - 1 + E) % E][2],
        ]),
      ),
      L = (R, q, Y) => {
        const I = _n(U[q], U[Y]),
          P = Math.hypot(...I);
        if (P > 1e-8) {
          const J = Math.acos(Math.max(-1, Math.min(1, Pl(U[q], U[Y]))));
          R = Wm(
            R,
            I.map((D) => D / P),
            J,
          );
        }
        const ut = Pl(R, U[Y]);
        return uc([
          R[0] - U[Y][0] * ut,
          R[1] - U[Y][1] * ut,
          R[2] - U[Y][2] * ut,
        ]);
      },
      B = _n(U[0], [0, 0, 1]),
      H = uc(Math.hypot(...B) > 0.1 ? B : _n(U[0], [0, 1, 0]));
    let F = H;
    for (let R = 1; R < E; R++) F = L(F, R - 1, R);
    const G = U[0];
    let V = L(F, E - 1, 0);
    const $ = Math.atan2(Pl(_n(V, H), G), Pl(V, H)),
      k = [[H.slice(), _n(U[0], H)]];
    let K = H;
    for (let R = 1; R < E; R++)
      ((K = L(K, R - 1, R)),
        (K = Wm(K, U[R], $ / E)),
        (K = uc([
          K[0] - U[R][0] * Pl(K, U[R]),
          K[1] - U[R][1] * Pl(K, U[R]),
          K[2] - U[R][2] * Pl(K, U[R]),
        ])),
        k.push([K.slice(), _n(U[R], K)]));
    for (let R = 0; R < E; R++) {
      const q = r[R],
        [Y, I] = k[R],
        P = C?.[R];
      for (let ut = 0; ut < g; ut++) {
        const J = (ut / g) * Math.PI * 2,
          D = Y[0] * Math.cos(J) + I[0] * Math.sin(J),
          w = Y[1] * Math.cos(J) + I[1] * Math.sin(J),
          W = Y[2] * Math.cos(J) + I[2] * Math.sin(J);
        (h.push(q[0] + D * i, q[1] + w * i, q[2] + W * i),
          d.push(D, w, W),
          s && p.push(P ? P[0] : 1, P ? P[1] : 1, P ? P[2] : 1));
      }
    }
    for (let R = 0; R < E; R++) {
      const q = (R + 1) % E;
      for (let Y = 0; Y < g; Y++) {
        const I = (Y + 1) % g,
          P = v + R * g + Y,
          ut = v + R * g + I,
          J = v + q * g + Y,
          D = v + q * g + I;
        (b.push(P, J, ut, ut, J, D), Y % 3 !== 0 && y.push(P, ut, ut, J));
      }
    }
    v += E * g;
  }
  return {
    positions: new Float32Array(h),
    normals: new Float32Array(d),
    indices: new Uint32Array(b),
    wireIndices: new Uint32Array(y),
    colors: s ? new Float32Array(p) : null,
  };
}
const ic = "1 1 1",
  Fy = {
    density: "simple",
    readable: !1,
    spin: !0,
    showDiagram: !0,
    expanded: !1,
    mode: "view",
    height: 0.8,
    radius: 0.09,
    color: [0.35, 0.72, 1],
    colorBy: "component",
    ambiance: "neon",
    shading: "ads",
    projection: "perspective",
    fov: 48,
    bloom: !0,
    glowStrength: 1.4,
    glowThreshold: 0.5,
    glowBlur: 2.2,
    exposure: 1.05,
    wireframe: !1,
    ambient: 0.22,
    specular: 0.55,
    shininess: 40,
    metalness: 0.1,
    roughness: 0.6,
    supersampling: 1,
    detail: 24,
    liftAnim: 0,
    liftSpeed: 0.5,
    liftChaos: 0.1,
    showPresets: !1,
  },
  $y = (c) =>
    btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(c)))),
  mh = (c) =>
    JSON.parse(
      new TextDecoder().decode(
        Uint8Array.from(atob(c), (i) => i.charCodeAt(0)),
      ),
    );
function hh(c, i) {
  !i ||
    !("glow" in i) ||
    ((c.bloom = c.bloom !== !1 && i.glow !== !1), delete c.glow);
}
function ky() {
  let c = {};
  try {
    window.location.hash && (c = mh(window.location.hash.slice(1)));
  } catch (y) {
    console.warn("Ignoring invalid link state", y);
  }
  const i = typeof c.b == "string" ? c.b : ic,
    g = Tu(i),
    s = g ? lf(i) : tn(i),
    h = { ...Fy, ...(c.o ?? {}) };
  ((h.showPresets = !1), hh(h, c.o));
  const d = s.state === "ok";
  let p,
    b = "preset";
  if (d)
    try {
      ((p = g ? lh(s.tokens) : zn(s.tokens)), (b = g ? "gauss" : "preset"));
    } catch (y) {
      (console.warn("Ignoring unsolvable link state", y),
        (p = zn(tn(ic).tokens)));
    }
  else p = zn(tn(ic).tokens);
  return { braid: d ? i : ic, diagram: p, source: b, options: h };
}
function Iy() {
  const [c] = gt.useState(ky),
    [i, g] = gt.useState(c.braid),
    [s, h] = gt.useState(c.diagram),
    [d, p] = gt.useState(c.source),
    [b, y] = gt.useState(c.options),
    v = gt.useRef(null),
    m = gt.useMemo(() => (Tu(i) ? lf(i) : tn(i)), [i]),
    r = gt.useRef(0),
    [E, C] = gt.useState(0);
  gt.useEffect(() => {
    if (!b.liftAnim) return;
    let R = performance.now(),
      q;
    const Y = (I) => {
      const P = Math.min(0.1, (I - R) * 0.001);
      ((R = I),
        (r.current += P * b.liftAnim),
        C(r.current),
        (q = requestAnimationFrame(Y)));
    };
    return ((q = requestAnimationFrame(Y)), () => cancelAnimationFrame(q));
  }, [b.liftAnim]);
  const U = b.detail ?? 24,
    L = 2.4 / U,
    B = gt.useMemo(
      () =>
        Ky(s, {
          height: b.height,
          time: E,
          waveScale: b.liftSpeed ?? 1,
          animChaos: b.liftChaos ?? 0,
          sampleStep: L,
        }),
      [s, b.height, E, b.liftSpeed, b.liftChaos, L],
    ),
    H = gt.useMemo(() => {
      const R = wy(s, { colorBy: b.colorBy, color: b.color, sampleStep: L });
      return Jy(B, b.radius, U, R);
    }, [B, s, b.radius, b.colorBy, b.color, U, L]),
    F = gt.useMemo(() => {
      if (d === "draw" || d === "gauss" || Tu(i) || m.state !== "ok") return !1;
      const R = zn(m.tokens),
        q = s.crossings;
      return q.length !== R.crossings.length
        ? !0
        : q.some(
            (Y, I) =>
              Y.over.pointIndex !== R.crossings[I].over.pointIndex ||
              Y.under.pointIndex !== R.crossings[I].under.pointIndex,
          );
    }, [s, d, i, m]),
    G = gt.useCallback((R, q) => {
      y((Y) => (Y[R] === q ? Y : { ...Y, [R]: q }));
    }, []),
    V = gt.useCallback((R) => {
      if ((g(R), Tu(R))) {
        const Y = lf(R);
        if (Y.state === "ok")
          try {
            (h(lh(Y.tokens)), p("gauss"), y((I) => ({ ...I, mode: "view" })));
          } catch (I) {
            console.warn("Could not lay out this Gauss code", I);
          }
        return;
      }
      const q = tn(R);
      q.state === "ok" &&
        (h(zn(q.tokens)), p("braid"), y((Y) => ({ ...Y, mode: "view" })));
    }, []),
    $ = gt.useCallback((R) => {
      g(R.braid);
      const q = tn(R.braid).tokens;
      (h(zn(q, R.name)),
        p("preset"),
        y((Y) => ({ ...Y, showPresets: !1, mode: "view" })));
    }, []),
    k = gt.useCallback((R) => {
      (h(R), p("draw"));
    }, []),
    K = gt.useCallback((R) => {
      h((q) => ({
        ...q,
        crossings: q.crossings.map((Y, I) =>
          I === R ? { ...Y, over: Y.under, under: Y.over } : Y,
        ),
      }));
    }, []);
  return (
    gt.useEffect(() => {
      const R = { b: i, o: { ...b, showPresets: !1 } };
      try {
        window.history.replaceState(null, "", `#${$y(R)}`);
      } catch (q) {
        console.warn("Could not save link state", q);
      }
    }, [i, b]),
    gt.useEffect(() => {
      const R = () => {
        try {
          if (!window.location.hash) return;
          const q = mh(window.location.hash.slice(1));
          (typeof q.b == "string" && V(q.b),
            q.o &&
              y((Y) => {
                const I = { ...Y, ...q.o, showPresets: !1 };
                return (hh(I, q.o), I);
              }));
        } catch (q) {
          console.warn("Could not restore link state", q);
        }
      };
      return (
        window.addEventListener("popstate", R),
        () => window.removeEventListener("popstate", R)
      );
    }, [V]),
    T.jsxs(T.Fragment, {
      children: [
        T.jsx(qv, { mesh: H, spin: b.spin, options: b, cameraRef: v }),
        T.jsx(Gy, {
          braidText: i,
          parse: m,
          knot: s,
          source: d,
          wordStale: F,
          options: b,
          setOption: G,
          onBraidChange: V,
          onPreset: $,
          onDraw: k,
          onFlip: K,
          onAmbiance: (R) => {
            const q = Au[R];
            q &&
              y((Y) => ({
                ...Y,
                ...q,
                ambiance: R,
                supersampling: Y.supersampling,
              }));
          },
          cameraRef: v,
        }),
      ],
    })
  );
}
Tv.createRoot(document.getElementById("root")).render(T.jsx(Iy, {}));
