(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const y of document.querySelectorAll('link[rel="modulepreload"]')) s(y);
  new MutationObserver((y) => {
    for (const g of y)
      if (g.type === "childList")
        for (const p of g.addedNodes)
          p.tagName === "LINK" && p.rel === "modulepreload" && s(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function h(y) {
    const g = {};
    return (
      y.integrity && (g.integrity = y.integrity),
      y.referrerPolicy && (g.referrerPolicy = y.referrerPolicy),
      y.crossOrigin === "use-credentials"
        ? (g.credentials = "include")
        : y.crossOrigin === "anonymous"
          ? (g.credentials = "omit")
          : (g.credentials = "same-origin"),
      g
    );
  }
  function s(y) {
    if (y.ep) return;
    y.ep = !0;
    const g = h(y);
    fetch(y.href, g);
  }
})();
function yv(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default")
    ? c.default
    : c;
}
var Qs = { exports: {} },
  pu = {};
var Ch;
function pv() {
  if (Ch) return pu;
  Ch = 1;
  var c = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function h(s, y, g) {
    var p = null;
    if (
      (g !== void 0 && (p = "" + g),
      y.key !== void 0 && (p = "" + y.key),
      "key" in y)
    ) {
      g = {};
      for (var b in y) b !== "key" && (g[b] = y[b]);
    } else g = y;
    return (
      (y = g.ref),
      { $$typeof: c, type: s, key: p, ref: y !== void 0 ? y : null, props: g }
    );
  }
  return ((pu.Fragment = i), (pu.jsx = h), (pu.jsxs = h), pu);
}
var Oh;
function bv() {
  return (Oh || ((Oh = 1), (Qs.exports = pv())), Qs.exports);
}
var T = bv(),
  Zs = { exports: {} },
  bu = {},
  Ks = { exports: {} },
  Js = {};
var Dh;
function Sv() {
  return (
    Dh ||
      ((Dh = 1),
      (function (c) {
        function i(V, j) {
          var et = V.length;
          V.push(j);
          t: for (; 0 < et;) {
            var rt = (et - 1) >>> 1,
              dt = V[rt];
            if (0 < y(dt, j)) ((V[rt] = j), (V[et] = dt), (et = rt));
            else break t;
          }
        }
        function h(V) {
          return V.length === 0 ? null : V[0];
        }
        function s(V) {
          if (V.length === 0) return null;
          var j = V[0],
            et = V.pop();
          if (et !== j) {
            V[0] = et;
            t: for (var rt = 0, dt = V.length, Et = dt >>> 1; rt < Et;) {
              var zt = 2 * (rt + 1) - 1,
                Gt = V[zt],
                x = zt + 1,
                $ = V[x];
              if (0 > y(Gt, et))
                x < dt && 0 > y($, Gt)
                  ? ((V[rt] = $), (V[x] = et), (rt = x))
                  : ((V[rt] = Gt), (V[zt] = et), (rt = zt));
              else if (x < dt && 0 > y($, et))
                ((V[rt] = $), (V[x] = et), (rt = x));
              else break t;
            }
          }
          return j;
        }
        function y(V, j) {
          var et = V.sortIndex - j.sortIndex;
          return et !== 0 ? et : V.id - j.id;
        }
        if (
          ((c.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var g = performance;
          c.unstable_now = function () {
            return g.now();
          };
        } else {
          var p = Date,
            b = p.now();
          c.unstable_now = function () {
            return p.now() - b;
          };
        }
        var m = [],
          d = [],
          v = 1,
          f = null,
          S = 3,
          N = !1,
          C = !1,
          H = !1,
          O = !1,
          L = typeof setTimeout == "function" ? setTimeout : null,
          J = typeof clearTimeout == "function" ? clearTimeout : null,
          F = typeof setImmediate < "u" ? setImmediate : null;
        function R(V) {
          for (var j = h(d); j !== null;) {
            if (j.callback === null) s(d);
            else if (j.startTime <= V)
              (s(d), (j.sortIndex = j.expirationTime), i(m, j));
            else break;
            j = h(d);
          }
        }
        function X(V) {
          if (((H = !1), R(V), !C))
            if (h(m) !== null) ((C = !0), Q || ((Q = !0), k()));
            else {
              var j = h(d);
              j !== null && I(X, j.startTime - V);
            }
        }
        var Q = !1,
          w = -1,
          q = 5,
          P = -1;
        function G() {
          return O ? !0 : !(c.unstable_now() - P < q);
        }
        function tt() {
          if (((O = !1), Q)) {
            var V = c.unstable_now();
            P = V;
            var j = !0;
            try {
              t: {
                ((C = !1), H && ((H = !1), J(w), (w = -1)), (N = !0));
                var et = S;
                try {
                  e: {
                    for (
                      R(V), f = h(m);
                      f !== null && !(f.expirationTime > V && G());
                    ) {
                      var rt = f.callback;
                      if (typeof rt == "function") {
                        ((f.callback = null), (S = f.priorityLevel));
                        var dt = rt(f.expirationTime <= V);
                        if (((V = c.unstable_now()), typeof dt == "function")) {
                          ((f.callback = dt), R(V), (j = !0));
                          break e;
                        }
                        (f === h(m) && s(m), R(V));
                      } else s(m);
                      f = h(m);
                    }
                    if (f !== null) j = !0;
                    else {
                      var Et = h(d);
                      (Et !== null && I(X, Et.startTime - V), (j = !1));
                    }
                  }
                  break t;
                } finally {
                  ((f = null), (S = et), (N = !1));
                }
                j = void 0;
              }
            } finally {
              j ? k() : (Q = !1);
            }
          }
        }
        var k;
        if (typeof F == "function")
          k = function () {
            F(tt);
          };
        else if (typeof MessageChannel < "u") {
          var W = new MessageChannel(),
            Y = W.port2;
          ((W.port1.onmessage = tt),
            (k = function () {
              Y.postMessage(null);
            }));
        } else
          k = function () {
            L(tt, 0);
          };
        function I(V, j) {
          w = L(function () {
            V(c.unstable_now());
          }, j);
        }
        ((c.unstable_IdlePriority = 5),
          (c.unstable_ImmediatePriority = 1),
          (c.unstable_LowPriority = 4),
          (c.unstable_NormalPriority = 3),
          (c.unstable_Profiling = null),
          (c.unstable_UserBlockingPriority = 2),
          (c.unstable_cancelCallback = function (V) {
            V.callback = null;
          }),
          (c.unstable_forceFrameRate = function (V) {
            0 > V || 125 < V
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (q = 0 < V ? Math.floor(1e3 / V) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return S;
          }),
          (c.unstable_next = function (V) {
            switch (S) {
              case 1:
              case 2:
              case 3:
                var j = 3;
                break;
              default:
                j = S;
            }
            var et = S;
            S = j;
            try {
              return V();
            } finally {
              S = et;
            }
          }),
          (c.unstable_requestPaint = function () {
            O = !0;
          }),
          (c.unstable_runWithPriority = function (V, j) {
            switch (V) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                V = 3;
            }
            var et = S;
            S = V;
            try {
              return j();
            } finally {
              S = et;
            }
          }),
          (c.unstable_scheduleCallback = function (V, j, et) {
            var rt = c.unstable_now();
            switch (
              (typeof et == "object" && et !== null
                ? ((et = et.delay),
                  (et = typeof et == "number" && 0 < et ? rt + et : rt))
                : (et = rt),
              V)
            ) {
              case 1:
                var dt = -1;
                break;
              case 2:
                dt = 250;
                break;
              case 5:
                dt = 1073741823;
                break;
              case 4:
                dt = 1e4;
                break;
              default:
                dt = 5e3;
            }
            return (
              (dt = et + dt),
              (V = {
                id: v++,
                callback: j,
                priorityLevel: V,
                startTime: et,
                expirationTime: dt,
                sortIndex: -1,
              }),
              et > rt
                ? ((V.sortIndex = et),
                  i(d, V),
                  h(m) === null &&
                    V === h(d) &&
                    (H ? (J(w), (w = -1)) : (H = !0), I(X, et - rt)))
                : ((V.sortIndex = dt),
                  i(m, V),
                  C || N || ((C = !0), Q || ((Q = !0), k()))),
              V
            );
          }),
          (c.unstable_shouldYield = G),
          (c.unstable_wrapCallback = function (V) {
            var j = S;
            return function () {
              var et = S;
              S = j;
              try {
                return V.apply(this, arguments);
              } finally {
                S = et;
              }
            };
          }));
      })(Js)),
    Js
  );
}
var Uh;
function Ev() {
  return (Uh || ((Uh = 1), (Ks.exports = Sv())), Ks.exports);
}
var Fs = { exports: {} },
  gt = {};
var jh;
function Tv() {
  if (jh) return gt;
  jh = 1;
  var c = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    h = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    y = Symbol.for("react.profiler"),
    g = Symbol.for("react.consumer"),
    p = Symbol.for("react.context"),
    b = Symbol.for("react.forward_ref"),
    m = Symbol.for("react.suspense"),
    d = Symbol.for("react.memo"),
    v = Symbol.for("react.lazy"),
    f = Symbol.for("react.activity"),
    S = Symbol.for("react.view_transition"),
    N = Symbol.iterator;
  function C(x) {
    return x === null || typeof x != "object"
      ? null
      : ((x = (N && x[N]) || x["@@iterator"]),
        typeof x == "function" ? x : null);
  }
  var H = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    O = Object.assign,
    L = {};
  function J(x, $, it) {
    ((this.props = x),
      (this.context = $),
      (this.refs = L),
      (this.updater = it || H));
  }
  ((J.prototype.isReactComponent = {}),
    (J.prototype.setState = function (x, $) {
      if (typeof x != "object" && typeof x != "function" && x != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, x, $, "setState");
    }),
    (J.prototype.forceUpdate = function (x) {
      this.updater.enqueueForceUpdate(this, x, "forceUpdate");
    }));
  function F() {}
  F.prototype = J.prototype;
  function R(x, $, it) {
    ((this.props = x),
      (this.context = $),
      (this.refs = L),
      (this.updater = it || H));
  }
  var X = (R.prototype = new F());
  ((X.constructor = R), O(X, J.prototype), (X.isPureReactComponent = !0));
  var Q = Array.isArray;
  function w() {}
  var q = { H: null, A: null, T: null, S: null },
    P = Object.prototype.hasOwnProperty;
  function G(x, $, it) {
    var ct = it.ref;
    return {
      $$typeof: c,
      type: x,
      key: $,
      ref: ct !== void 0 ? ct : null,
      props: it,
    };
  }
  function tt(x, $) {
    return G(x.type, $, x.props);
  }
  function k(x) {
    return typeof x == "object" && x !== null && x.$$typeof === c;
  }
  function W(x) {
    var $ = { "=": "=0", ":": "=2" };
    return (
      "$" +
      x.replace(/[=:]/g, function (it) {
        return $[it];
      })
    );
  }
  var Y = /\/+/g;
  function I(x, $) {
    return typeof x == "object" && x !== null && x.key != null
      ? W("" + x.key)
      : $.toString(36);
  }
  function V(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (
          (typeof x.status == "string"
            ? x.then(w, w)
            : ((x.status = "pending"),
              x.then(
                function ($) {
                  x.status === "pending" &&
                    ((x.status = "fulfilled"), (x.value = $));
                },
                function ($) {
                  x.status === "pending" &&
                    ((x.status = "rejected"), (x.reason = $));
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
  function j(x, $, it, ct, At) {
    var Mt = typeof x;
    (Mt === "undefined" || Mt === "boolean") && (x = null);
    var ot = !1;
    if (x === null) ot = !0;
    else
      switch (Mt) {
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
            case v:
              return ((ot = x._init), j(ot(x._payload), $, it, ct, At));
          }
      }
    if (ot)
      return (
        (At = At(x)),
        (ot = ct === "" ? "." + I(x, 0) : ct),
        Q(At)
          ? ((it = ""),
            ot != null && (it = ot.replace(Y, "$&/") + "/"),
            j(At, $, it, "", function (te) {
              return te;
            }))
          : At != null &&
            (k(At) &&
              (At = tt(
                At,
                it +
                  (At.key == null || (x && x.key === At.key)
                    ? ""
                    : ("" + At.key).replace(Y, "$&/") + "/") +
                  ot,
              )),
            $.push(At)),
        1
      );
    ot = 0;
    var nt = ct === "" ? "." : ct + ":";
    if (Q(x))
      for (var ft = 0; ft < x.length; ft++)
        ((ct = x[ft]), (Mt = nt + I(ct, ft)), (ot += j(ct, $, it, Mt, At)));
    else if (((ft = C(x)), typeof ft == "function"))
      for (x = ft.call(x), ft = 0; !(ct = x.next()).done;)
        ((ct = ct.value),
          (Mt = nt + I(ct, ft++)),
          (ot += j(ct, $, it, Mt, At)));
    else if (Mt === "object") {
      if (typeof x.then == "function") return j(V(x), $, it, ct, At);
      throw (
        ($ = String(x)),
        Error(
          "Objects are not valid as a React child (found: " +
            ($ === "[object Object]"
              ? "object with keys {" + Object.keys(x).join(", ") + "}"
              : $) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return ot;
  }
  function et(x, $, it) {
    if (x == null) return x;
    var ct = [],
      At = 0;
    return (
      j(x, ct, "", "", function (Mt) {
        return $.call(it, Mt, At++);
      }),
      ct
    );
  }
  function rt(x) {
    if (x._status === -1) {
      var $ = x._result,
        it = $();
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
  var dt =
    typeof reportError == "function"
      ? reportError
      : function (x) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var $ = new window.ErrorEvent("error", {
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
            if (!window.dispatchEvent($)) return;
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
    var $ = q.T,
      it = {};
    ((it.types = $ !== null ? $.types : null), (q.T = it));
    try {
      var ct = x(),
        At = q.S;
      (At !== null && At(it, ct),
        typeof ct == "object" &&
          ct !== null &&
          typeof ct.then == "function" &&
          ct.then(w, dt));
    } catch (Mt) {
      dt(Mt);
    } finally {
      ($ !== null && it.types !== null && ($.types = it.types), (q.T = $));
    }
  }
  function zt(x) {
    var $ = q.T;
    if ($ !== null) {
      var it = $.types;
      it === null ? ($.types = [x]) : it.indexOf(x) === -1 && it.push(x);
    } else Et(zt.bind(null, x));
  }
  var Gt = {
    map: et,
    forEach: function (x, $, it) {
      et(
        x,
        function () {
          $.apply(this, arguments);
        },
        it,
      );
    },
    count: function (x) {
      var $ = 0;
      return (
        et(x, function () {
          $++;
        }),
        $
      );
    },
    toArray: function (x) {
      return (
        et(x, function ($) {
          return $;
        }) || []
      );
    },
    only: function (x) {
      if (!k(x))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return x;
    },
  };
  return (
    (gt.Activity = f),
    (gt.Children = Gt),
    (gt.Component = J),
    (gt.Fragment = h),
    (gt.Profiler = y),
    (gt.PureComponent = R),
    (gt.StrictMode = s),
    (gt.Suspense = m),
    (gt.ViewTransition = S),
    (gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q),
    (gt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (x) {
        return q.H.useMemoCache(x);
      },
    }),
    (gt.addTransitionType = zt),
    (gt.cache = function (x) {
      return function () {
        return x.apply(null, arguments);
      };
    }),
    (gt.cacheSignal = function () {
      return null;
    }),
    (gt.cloneElement = function (x, $, it) {
      if (x == null)
        throw Error(
          "The argument must be a React element, but you passed " + x + ".",
        );
      var ct = O({}, x.props),
        At = x.key;
      if ($ != null)
        for (Mt in ($.key !== void 0 && (At = "" + $.key), $))
          !P.call($, Mt) ||
            Mt === "key" ||
            Mt === "__self" ||
            Mt === "__source" ||
            (Mt === "ref" && $.ref === void 0) ||
            (ct[Mt] = $[Mt]);
      var Mt = arguments.length - 2;
      if (Mt === 1) ct.children = it;
      else if (1 < Mt) {
        for (var ot = Array(Mt), nt = 0; nt < Mt; nt++)
          ot[nt] = arguments[nt + 2];
        ct.children = ot;
      }
      return G(x.type, At, ct);
    }),
    (gt.createContext = function (x) {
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
        (x.Consumer = { $$typeof: g, _context: x }),
        x
      );
    }),
    (gt.createElement = function (x, $, it) {
      var ct,
        At = {},
        Mt = null;
      if ($ != null)
        for (ct in ($.key !== void 0 && (Mt = "" + $.key), $))
          P.call($, ct) &&
            ct !== "key" &&
            ct !== "__self" &&
            ct !== "__source" &&
            (At[ct] = $[ct]);
      var ot = arguments.length - 2;
      if (ot === 1) At.children = it;
      else if (1 < ot) {
        for (var nt = Array(ot), ft = 0; ft < ot; ft++)
          nt[ft] = arguments[ft + 2];
        At.children = nt;
      }
      if (x && x.defaultProps)
        for (ct in ((ot = x.defaultProps), ot))
          At[ct] === void 0 && (At[ct] = ot[ct]);
      return G(x, Mt, At);
    }),
    (gt.createRef = function () {
      return { current: null };
    }),
    (gt.forwardRef = function (x) {
      return { $$typeof: b, render: x };
    }),
    (gt.isValidElement = k),
    (gt.lazy = function (x) {
      return { $$typeof: v, _payload: { _status: -1, _result: x }, _init: rt };
    }),
    (gt.memo = function (x, $) {
      return { $$typeof: d, type: x, compare: $ === void 0 ? null : $ };
    }),
    (gt.startTransition = Et),
    (gt.unstable_useCacheRefresh = function () {
      return q.H.useCacheRefresh();
    }),
    (gt.use = function (x) {
      return q.H.use(x);
    }),
    (gt.useActionState = function (x, $, it) {
      return q.H.useActionState(x, $, it);
    }),
    (gt.useCallback = function (x, $) {
      return q.H.useCallback(x, $);
    }),
    (gt.useContext = function (x) {
      return q.H.useContext(x);
    }),
    (gt.useDebugValue = function () {}),
    (gt.useDeferredValue = function (x, $) {
      return q.H.useDeferredValue(x, $);
    }),
    (gt.useEffect = function (x, $) {
      return q.H.useEffect(x, $);
    }),
    (gt.useEffectEvent = function (x) {
      return q.H.useEffectEvent(x);
    }),
    (gt.useId = function () {
      return q.H.useId();
    }),
    (gt.useImperativeHandle = function (x, $, it) {
      return q.H.useImperativeHandle(x, $, it);
    }),
    (gt.useInsertionEffect = function (x, $) {
      return q.H.useInsertionEffect(x, $);
    }),
    (gt.useLayoutEffect = function (x, $) {
      return q.H.useLayoutEffect(x, $);
    }),
    (gt.useMemo = function (x, $) {
      return q.H.useMemo(x, $);
    }),
    (gt.useOptimistic = function (x, $) {
      return q.H.useOptimistic(x, $);
    }),
    (gt.useReducer = function (x, $, it) {
      return q.H.useReducer(x, $, it);
    }),
    (gt.useRef = function (x) {
      return q.H.useRef(x);
    }),
    (gt.useState = function (x) {
      return q.H.useState(x);
    }),
    (gt.useSyncExternalStore = function (x, $, it) {
      return q.H.useSyncExternalStore(x, $, it);
    }),
    (gt.useTransition = function () {
      return q.H.useTransition();
    }),
    (gt.version = "19.3.1"),
    gt
  );
}
var Bh;
function nf() {
  return (Bh || ((Bh = 1), (Fs.exports = Tv())), Fs.exports);
}
var $s = { exports: {} },
  oe = {};
var Hh;
function xv() {
  if (Hh) return oe;
  Hh = 1;
  var c = nf();
  function i(v) {
    var f = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      f += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        f += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return (
      "Minified React error #" +
      v +
      "; visit " +
      f +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function h() {}
  var s = {
      d: {
        f: h,
        r: function () {
          throw Error(i(522));
        },
        D: h,
        C: h,
        L: h,
        m: h,
        X: h,
        S: h,
        M: h,
      },
      p: 0,
      findDOMNode: null,
    },
    y = Symbol.for("react.portal"),
    g = Symbol.for("react.recoverable"),
    p = Symbol.for("react.optimistic_key");
  function b(v, f, S) {
    var N =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: y,
      key: N == null ? null : N === p ? p : "" + N,
      children: v,
      containerInfo: f,
      implementation: S,
    };
  }
  var m = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function d(v, f) {
    if (v === "font") return "";
    if (typeof f == "string") return f === "use-credentials" ? f : "";
  }
  return (
    (oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s),
    (oe.browser = function (v) {
      return { $$typeof: g, _reason: v };
    }),
    (oe.createPortal = function (v, f) {
      var S =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!f || (f.nodeType !== 1 && f.nodeType !== 9 && f.nodeType !== 11))
        throw Error(i(299));
      return b(v, f, null, S);
    }),
    (oe.flushSync = function (v) {
      var f = m.T,
        S = s.p;
      try {
        if (((m.T = null), (s.p = 2), v)) return v();
      } finally {
        ((m.T = f), (s.p = S), s.d.f());
      }
    }),
    (oe.preconnect = function (v, f) {
      typeof v == "string" &&
        (f
          ? ((f = f.crossOrigin),
            (f =
              typeof f == "string"
                ? f === "use-credentials"
                  ? f
                  : ""
                : void 0))
          : (f = null),
        s.d.C(v, f));
    }),
    (oe.prefetchDNS = function (v) {
      typeof v == "string" && s.d.D(v);
    }),
    (oe.preinit = function (v, f) {
      if (typeof v == "string" && f && typeof f.as == "string") {
        var S = f.as,
          N = d(S, f.crossOrigin),
          C = typeof f.integrity == "string" ? f.integrity : void 0,
          H = typeof f.fetchPriority == "string" ? f.fetchPriority : void 0;
        S === "style"
          ? s.d.S(v, typeof f.precedence == "string" ? f.precedence : void 0, {
              crossOrigin: N,
              integrity: C,
              fetchPriority: H,
            })
          : S === "script" &&
            s.d.X(v, {
              crossOrigin: N,
              integrity: C,
              fetchPriority: H,
              nonce: typeof f.nonce == "string" ? f.nonce : void 0,
            });
      }
    }),
    (oe.preinitModule = function (v, f) {
      if (typeof v == "string")
        if (typeof f == "object" && f !== null) {
          if (f.as == null || f.as === "script") {
            var S = d(f.as, f.crossOrigin);
            s.d.M(v, {
              crossOrigin: S,
              integrity: typeof f.integrity == "string" ? f.integrity : void 0,
              nonce: typeof f.nonce == "string" ? f.nonce : void 0,
              fetchPriority:
                typeof f.fetchPriority == "string" ? f.fetchPriority : void 0,
            });
          }
        } else f == null && s.d.M(v);
    }),
    (oe.preload = function (v, f) {
      if (
        typeof v == "string" &&
        typeof f == "object" &&
        f !== null &&
        typeof f.as == "string"
      ) {
        var S = f.as,
          N = d(S, f.crossOrigin);
        s.d.L(v, S, {
          crossOrigin: N,
          integrity: typeof f.integrity == "string" ? f.integrity : void 0,
          nonce: typeof f.nonce == "string" ? f.nonce : void 0,
          type: typeof f.type == "string" ? f.type : void 0,
          fetchPriority:
            typeof f.fetchPriority == "string" ? f.fetchPriority : void 0,
          referrerPolicy:
            typeof f.referrerPolicy == "string" ? f.referrerPolicy : void 0,
          imageSrcSet:
            typeof f.imageSrcSet == "string" ? f.imageSrcSet : void 0,
          imageSizes: typeof f.imageSizes == "string" ? f.imageSizes : void 0,
          media: typeof f.media == "string" ? f.media : void 0,
        });
      }
    }),
    (oe.preloadModule = function (v, f) {
      if (typeof v == "string")
        if (f) {
          var S = d(f.as, f.crossOrigin);
          s.d.m(v, {
            as: typeof f.as == "string" && f.as !== "script" ? f.as : void 0,
            crossOrigin: S,
            integrity: typeof f.integrity == "string" ? f.integrity : void 0,
            nonce: typeof f.nonce == "string" ? f.nonce : void 0,
            fetchPriority:
              typeof f.fetchPriority == "string" ? f.fetchPriority : void 0,
          });
        } else s.d.m(v);
    }),
    (oe.requestFormReset = function (v) {
      s.d.r(v);
    }),
    (oe.unstable_batchedUpdates = function (v, f) {
      return v(f);
    }),
    (oe.useFormState = function (v, f, S) {
      return m.H.useFormState(v, f, S);
    }),
    (oe.useFormStatus = function () {
      return m.H.useHostTransitionStatus();
    }),
    (oe.version = "19.3.1"),
    oe
  );
}
var wh;
function Av() {
  if (wh) return $s.exports;
  wh = 1;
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
  return (c(), ($s.exports = xv()), $s.exports);
}
var Yh;
function Mv() {
  if (Yh) return bu;
  Yh = 1;
  var c = Ev(),
    i = nf(),
    h = Av();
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
  function y(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function g(t) {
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
  function m(t) {
    if (g(t) !== t) throw Error(s(188));
  }
  function d(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = g(t)), e === null)) throw Error(s(188));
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
          if (u === l) return (m(a), t);
          if (u === n) return (m(a), e);
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (l.return !== n.return) ((l = a), (n = u));
      else {
        for (var o = !1, r = a.child; r;) {
          if (r === l) {
            ((o = !0), (l = a), (n = u));
            break;
          }
          if (r === n) {
            ((o = !0), (n = a), (l = u));
            break;
          }
          r = r.sibling;
        }
        if (!o) {
          for (r = u.child; r;) {
            if (r === l) {
              ((o = !0), (l = u), (n = a));
              break;
            }
            if (r === n) {
              ((o = !0), (n = u), (l = a));
              break;
            }
            r = r.sibling;
          }
          if (!o) throw Error(s(189));
        }
      }
      if (l.alternate !== n) throw Error(s(190));
    }
    if (l.tag !== 3) throw Error(s(188));
    return l.stateNode.current === l ? t : e;
  }
  function v(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = v(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  function f(t, e, l, n, a, u) {
    for (; t !== null;) {
      if (
        ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, a, u)) ||
        ((t.tag !== 22 || t.memoizedState === null) &&
          (e || (t.tag !== 5 && t.tag !== 27)) &&
          f(t.child, e, l, n, a, u))
      )
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function S(t) {
    for (t = t.return; t !== null;) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function N(t) {
    var e = !1;
    for (
      t = t.return;
      t !== null &&
      (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));
    )
      t = t.return;
    return e;
  }
  function C(t) {
    var e = [null, null],
      l = S(t);
    return (l === null || H(e, t, l.child, { foundSelf: !1 }), e);
  }
  function H(t, e, l, n) {
    for (; l !== null;) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return ((t[1] = l), !0);
        t[0] = l;
      } else if (
        (l.tag !== 22 || l.memoizedState === null) &&
        H(t, e, l.child, n)
      )
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function O(t) {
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
  var L = null,
    J = null;
  function F(t, e, l) {
    return t === l ? !0 : t === e ? ((L = t), !0) : !1;
  }
  function R(t, e, l) {
    return t === l ? ((J = t), !1) : t === e ? (J !== null && (L = t), !0) : !1;
  }
  function X(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Q(t, e, l) {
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
  var w = Object.assign,
    q = Symbol.for("react.element"),
    P = Symbol.for("react.transitional.element"),
    G = Symbol.for("react.portal"),
    tt = Symbol.for("react.fragment"),
    k = Symbol.for("react.strict_mode"),
    W = Symbol.for("react.profiler"),
    Y = Symbol.for("react.consumer"),
    I = Symbol.for("react.context"),
    V = Symbol.for("react.forward_ref"),
    j = Symbol.for("react.suspense"),
    et = Symbol.for("react.suspense_list"),
    rt = Symbol.for("react.memo"),
    dt = Symbol.for("react.lazy"),
    Et = Symbol.for("react.activity"),
    zt = Symbol.for("react.legacy_hidden"),
    Gt = Symbol.for("react.memo_cache_sentinel"),
    x = Symbol.for("react.view_transition"),
    $ = Symbol.for("react.recoverable"),
    it = Symbol.iterator;
  function ct(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (it && t[it]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var At = Symbol.for("react.client.reference");
  function Mt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === At ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case tt:
        return "Fragment";
      case W:
        return "Profiler";
      case k:
        return "StrictMode";
      case j:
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
        case G:
          return "Portal";
        case I:
          return t.displayName || "Context";
        case Y:
          return (t._context.displayName || "Context") + ".Consumer";
        case V:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case rt:
          return (
            (e = t.displayName || null),
            e !== null ? e : Mt(t.type) || "Memo"
          );
        case dt:
          ((e = t._payload), (t = t._init));
          try {
            return Mt(t(e));
          } catch {}
      }
    return null;
  }
  var ot = Array.isArray,
    nt = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ft = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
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
    Aa = re(null),
    xl = re(null),
    Mu = re(null);
  function Nu(t, e) {
    switch ((Ht(xl, e), Ht(Aa, t), Ht(ke, null), e.nodeType)) {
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
  function zn() {
    (ee(ke), ee(Aa), ee(xl));
  }
  function sc(t) {
    var e = t.memoizedState;
    (e !== null && ((ga._currentValue = e.memoizedState), Ht(Mu, t)),
      (e = ke.current));
    var l = Ld(e, t.type);
    e !== l && (Ht(Aa, t), Ht(ke, l));
  }
  function _u(t) {
    (Aa.current === t && (ee(ke), ee(Aa)),
      Mu.current === t && (ee(Mu), (ga._currentValue = te)));
  }
  var fc, uf;
  function Al(t) {
    if (fc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((fc = (e && e[1]) || ""),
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
      fc +
      t +
      uf
    );
  }
  var rc = !1;
  function dc(t, e) {
    if (!t || rc) return "";
    rc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var K = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(K.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(K, []);
                } catch (lt) {
                  var M = lt;
                }
                Reflect.construct(t, [], K);
              } else {
                try {
                  K.call();
                } catch (lt) {
                  M = lt;
                }
                K = !1;
                try {
                  var U = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  (Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (K = !0),
                    new t());
                } finally {
                  K &&
                    (U !== void 0
                      ? Object.defineProperty(t.prototype, "props", U)
                      : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (lt) {
                M = lt;
              }
              (K = t()) &&
                typeof K.catch == "function" &&
                K.catch(function () {});
            }
          } catch (lt) {
            if (lt && M && typeof lt.stack == "string")
              return [lt.stack, M.stack];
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
        r = u[1];
      if (o && r) {
        var E = o.split(`
`),
          z = r.split(`
`);
        for (
          a = n = 0;
          n < E.length && !E[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; a < z.length && !z[a].includes("DetermineComponentFrameRoot");)
          a++;
        if (n === E.length || a === z.length)
          for (
            n = E.length - 1, a = z.length - 1;
            1 <= n && 0 <= a && E[n] !== z[a];
          )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (E[n] !== z[a]) {
            if (n !== 1 || a !== 1)
              do
                if ((n--, a--, 0 > a || E[n] !== z[a])) {
                  var B =
                    `
` + E[n].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      B.includes("<anonymous>") &&
                      (B = B.replace("<anonymous>", t.displayName)),
                    B
                  );
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      ((rc = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? Al(l) : "";
  }
  function Em(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Al(t.type);
      case 16:
        return Al("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Al("Suspense Fallback")
          : Al("Suspense");
      case 19:
        return Al("SuspenseList");
      case 0:
      case 15:
        return dc(t.type, !1);
      case 11:
        return dc(t.type.render, !1);
      case 1:
        return dc(t.type, !0);
      case 31:
        return Al("Activity");
      case 30:
        return Al("ViewTransition");
      default:
        return "";
    }
  }
  function cf(t) {
    try {
      var e = "",
        l = null;
      do ((e += Em(t, l)), (l = t), (t = t.return));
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
    mc = c.unstable_scheduleCallback,
    gc = c.unstable_cancelCallback,
    Tm = c.unstable_shouldYield,
    xm = c.unstable_requestPaint,
    Te = c.unstable_now,
    Am = c.unstable_getCurrentPriorityLevel,
    of = c.unstable_ImmediatePriority,
    sf = c.unstable_UserBlockingPriority,
    zu = c.unstable_NormalPriority,
    Mm = c.unstable_LowPriority,
    ff = c.unstable_IdlePriority,
    Nm = c.log,
    _m = c.unstable_setDisableYieldValue,
    Ma = null,
    xe = null;
  function Ml(t) {
    if (
      (typeof Nm == "function" && _m(t),
      xe && typeof xe.setStrictMode == "function")
    )
      try {
        xe.setStrictMode(Ma, t);
      } catch {}
  }
  var Ae = Math.clz32 ? Math.clz32 : Cm,
    zm = Math.log,
    Rm = Math.LN2;
  function Cm(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((zm(t) / Rm) | 0)) | 0);
  }
  var Ru = 256,
    Cu = 262144,
    Ou = 4194304;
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
  function Du(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0,
      u = t.suspendedLanes,
      o = t.pingedLanes;
    t = t.warmLanes;
    var r = n & 134217727;
    return (
      r !== 0
        ? ((n = r & ~u),
          n !== 0
            ? (a = ln(n))
            : ((o &= r),
              o !== 0
                ? (a = ln(o))
                : l || ((l = r & ~t), l !== 0 && (a = ln(l)))))
        : ((r = n & ~u),
          r !== 0
            ? (a = ln(r))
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
  function Na(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function rf(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l;) {
        var n = 31 - Ae(l),
          a = 1 << n;
        ((e |= t[n]), (l &= ~a));
      }
    return e;
  }
  function Om(t, e) {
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
    var t = Ou;
    return ((Ou <<= 1), (Ou & 62914560) === 0 && (Ou = 4194304), t);
  }
  function vc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function _a(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function Dm(t, e, l, n, a, u) {
    var o = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var r = t.entanglements,
      E = t.expirationTimes,
      z = t.hiddenUpdates;
    for (l = o & ~l; 0 < l;) {
      var B = 31 - Ae(l),
        K = 1 << B;
      ((r[B] = 0), (E[B] = -1));
      var M = z[B];
      if (M !== null)
        for (z[B] = null, B = 0; B < M.length; B++) {
          var U = M[B];
          U !== null && (U.lane &= -536870913);
        }
      l &= ~K;
    }
    (n !== 0 && hf(t, n, 0),
      u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(o & ~e)));
  }
  function hf(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var n = 31 - Ae(e);
    ((t.entangledLanes |= e),
      (t.entanglements[n] = t.entanglements[n] | 1073741824 | (l & 261930)));
  }
  function mf(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var n = 31 - Ae(l),
        a = 1 << n;
      ((a & e) | (t[n] & e) && (t[n] |= e), (l &= ~a));
    }
  }
  function gf(t, e) {
    var l = e & -e;
    return (
      (l = (l & 42) !== 0 ? 1 : yc(l)),
      (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    );
  }
  function yc(t) {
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
  function pc(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function vf() {
    var t = ft.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : xh(t.type));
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
    Rn = "__reactContainer$" + ol,
    pf = "__reactEvents$" + ol,
    Um = "__reactListeners$" + ol,
    jm = "__reactHandles$" + ol,
    bf = "__reactResources$" + ol,
    za = "__reactMarker$" + ol,
    Uu = "__reactLoad$" + ol;
  function ju(t) {
    (delete t[le], delete t[ve], delete t[Um], delete t[jm]);
  }
  function nn(t) {
    var e;
    if ((e = t[le])) return e;
    for (var l = t.parentNode; l;) {
      if ((e = l[Rn] || l[le])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = nh(t); t !== null;) {
            if ((l = t[le])) return l;
            t = nh(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function Cn(t) {
    if ((t = t[le] || t[Rn])) {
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
  function On(t) {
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
    t[Uu] = void 0;
  }
  var Ef = new Set(),
    Tf = {};
  function an(t, e) {
    (Dn(t, e), Dn(t + "Capture", e));
  }
  function Dn(t, e) {
    for (Tf[t] = e, t = 0; t < e.length; t++) Ef.add(e[t]);
  }
  var Bm = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    xf = {},
    Af = {};
  function Hm(t) {
    return hc.call(Af, t)
      ? !0
      : hc.call(xf, t)
        ? !1
        : Bm.test(t)
          ? (Af[t] = !0)
          : ((xf[t] = !0), !1);
  }
  var _t = !1;
  function Mf() {
    var t = _t;
    return ((_t = !1), t);
  }
  function Bu(t, e, l) {
    if (Hm(e))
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
  function Hu(t, e, l) {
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
  function Me(t) {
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
  function Nf(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function wm(t, e, l) {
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
  function bc(t) {
    if (!t._valueTracker) {
      var e = Nf(t) ? "checked" : "value";
      t._valueTracker = wm(t, e, "" + t[e]);
    }
  }
  function _f(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      n = "";
    return (
      t && (n = Nf(t) ? (t.checked ? "true" : "false") : t.value),
      (t = n),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  var Ym = /[\n"\\]/g;
  function Ue(t) {
    return t.replace(Ym, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Sc(t, e, l, n, a, u, o, r) {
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
            (t.value = "" + Me(e))
          : t.value !== "" + Me(e) && (t.value = "" + Me(e))
        : (o !== "submit" && o !== "reset") || t.removeAttribute("value"),
      e != null
        ? o === "number" && t.value == e
          ? Ec(t, Me(t.value))
          : Ec(t, Me(e))
        : l != null
          ? Ec(t, Me(l))
          : n != null && t.removeAttribute("value"),
      a == null && u != null && (t.defaultChecked = !!u),
      a != null &&
        (t.checked = a && typeof a != "function" && typeof a != "symbol"),
      r != null &&
      typeof r != "function" &&
      typeof r != "symbol" &&
      typeof r != "boolean"
        ? (t.name = "" + Me(r))
        : t.removeAttribute("name"));
  }
  function zf(t, e, l, n, a, u, o, r) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) {
        bc(t);
        return;
      }
      ((l = l != null ? "" + Me(l) : ""),
        (e = e != null ? "" + Me(e) : l),
        r || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((n = n ?? a),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (t.checked = r ? t.checked : !!n),
      (t.defaultChecked = !!n),
      o != null &&
        typeof o != "function" &&
        typeof o != "symbol" &&
        typeof o != "boolean" &&
        (t.name = o),
      bc(t));
  }
  function Ec(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Un(t, e, l, n) {
    if (((t = t.options), e)) {
      e = {};
      for (var a = 0; a < l.length; a++) e["$" + l[a]] = !0;
      for (l = 0; l < t.length; l++)
        ((a = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== a && (t[l].selected = a),
          a && n && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + Me(l), e = null, a = 0; a < t.length; a++) {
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
      ((e = "" + Me(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Me(l) : "";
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
    ((l = Me(e)),
      (t.defaultValue = l),
      (n = t.textContent),
      n === l && n !== "" && n !== null && (t.value = n),
      bc(t));
  }
  function jn(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var qm = new Set(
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
        : typeof l != "number" || l === 0 || qm.has(e)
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
  function Tc(t) {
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
  var Lm = new Map([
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
    Gm =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function wu(t) {
    return Gm.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function Ie() {}
  var xc = null;
  function Ac(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Bn = null,
    Hn = null;
  function Uf(t) {
    var e = Cn(t);
    if (e && (t = e.stateNode)) {
      var l = t[ve] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Sc(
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
                Sc(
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
          ((e = l.value), e != null && Un(t, !!l.multiple, e, !1));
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
        (Bn !== null || Hn !== null) &&
          (wi(), Bn && ((e = Bn), (t = Hn), (Hn = Bn = null), Uf(e), t)))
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
    Nc = !1;
  if (fl)
    try {
      var Oa = {};
      (Object.defineProperty(Oa, "passive", {
        get: function () {
          Nc = !0;
        },
      }),
        window.addEventListener("test", Oa, Oa),
        window.removeEventListener("test", Oa, Oa));
    } catch {
      Nc = !1;
    }
  var Nl = null,
    _c = null,
    Yu = null;
  function Bf() {
    if (Yu) return Yu;
    var t,
      e = _c,
      l = e.length,
      n,
      a = "value" in Nl ? Nl.value : Nl.textContent,
      u = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++);
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === a[u - n]; n++);
    return (Yu = a.slice(t, 1 < n ? 1 - n : void 0));
  }
  function qu(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Lu() {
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
      for (var r in t)
        t.hasOwnProperty(r) && ((l = t[r]), (this[r] = l ? l(u) : u[r]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? Lu
          : Hf),
        (this.isPropagationStopped = Hf),
        this
      );
    }
    return (
      w(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = Lu));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = Lu));
        },
        persist: function () {},
        isPersistent: Lu,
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
    Gu = de(_l),
    Da = w({}, _l, { view: 0, detail: 0 }),
    Vm = de(Da),
    zc,
    Rc,
    Ua,
    Vu = w({}, Da, {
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
      getModifierState: Oc,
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
                ? ((zc = t.screenX - Ua.screenX), (Rc = t.screenY - Ua.screenY))
                : (Rc = zc = 0),
              (Ua = t)),
            zc);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Rc;
      },
    }),
    wf = de(Vu),
    Xm = w({}, Vu, { dataTransfer: 0 }),
    Qm = de(Xm),
    Zm = w({}, Da, { relatedTarget: 0 }),
    Cc = de(Zm),
    Km = w({}, _l, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Jm = de(Km),
    Fm = w({}, _l, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    $m = de(Fm),
    km = w({}, _l, { data: 0 }),
    Yf = de(km),
    Im = {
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
    Wm = {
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
    Pm = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function t1(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = Pm[t])
        ? !!e[t]
        : !1;
  }
  function Oc() {
    return t1;
  }
  var e1 = w({}, Da, {
      key: function (t) {
        if (t.key) {
          var e = Im[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = qu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? Wm[t.keyCode] || "Unidentified"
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
      getModifierState: Oc,
      charCode: function (t) {
        return t.type === "keypress" ? qu(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? qu(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    l1 = de(e1),
    n1 = w({}, Vu, {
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
    qf = de(n1),
    a1 = w({}, _l, { submitter: 0 }),
    u1 = de(a1),
    i1 = w({}, Da, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Oc,
    }),
    c1 = de(i1),
    o1 = w({}, _l, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    s1 = de(o1),
    f1 = w({}, Vu, {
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
    r1 = de(f1),
    d1 = w({}, _l, { newState: 0, oldState: 0, source: 0 }),
    h1 = de(d1),
    m1 = [9, 13, 27, 32],
    Dc = fl && "CompositionEvent" in window,
    ja = null;
  fl && "documentMode" in document && (ja = document.documentMode);
  var g1 = fl && "TextEvent" in window && !ja,
    Lf = fl && (!Dc || (ja && 8 < ja && 11 >= ja)),
    Gf = " ",
    Vf = !1;
  function Xf(t, e) {
    switch (t) {
      case "keyup":
        return m1.indexOf(e.keyCode) !== -1;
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
  var wn = !1;
  function v1(t, e) {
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
  function y1(t, e) {
    if (wn)
      return t === "compositionend" || (!Dc && Xf(t, e))
        ? ((t = Bf()), (Yu = _c = Nl = null), (wn = !1), t)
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
  var p1 = {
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
    return e === "input" ? !!p1[t.type] : e === "textarea";
  }
  function Kf(t, e, l, n) {
    (Bn ? (Hn ? Hn.push(n) : (Hn = [n])) : (Bn = n),
      (e = Xi(e, "onChange")),
      0 < e.length &&
        ((l = new Gu("onChange", "change", null, l, n)),
        t.push({ event: l, listeners: e })));
  }
  var Ba = null,
    Ha = null;
  function b1(t) {
    Ud(t, 0);
  }
  function Xu(t) {
    var e = Ra(t);
    if (_f(e)) return t;
  }
  function Jf(t, e) {
    if (t === "change") return e;
  }
  var Ff = !1;
  if (fl) {
    var Uc;
    if (fl) {
      var jc = "oninput" in document;
      if (!jc) {
        var $f = document.createElement("div");
        ($f.setAttribute("oninput", "return;"),
          (jc = typeof $f.oninput == "function"));
      }
      Uc = jc;
    } else Uc = !1;
    Ff = Uc && (!document.documentMode || 9 < document.documentMode);
  }
  function kf() {
    Ba && (Ba.detachEvent("onpropertychange", If), (Ha = Ba = null));
  }
  function If(t) {
    if (t.propertyName === "value" && Xu(Ha)) {
      var e = [];
      (Kf(e, Ha, t, Ac(t)), jf(b1, e));
    }
  }
  function S1(t, e, l) {
    t === "focusin"
      ? (kf(), (Ba = e), (Ha = l), Ba.attachEvent("onpropertychange", If))
      : t === "focusout" && kf();
  }
  function E1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Xu(Ha);
  }
  function T1(t, e) {
    if (t === "click") return Xu(e);
  }
  function x1(t, e) {
    if (t === "input" || t === "change") return Xu(e);
  }
  function A1(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Ne = typeof Object.is == "function" ? Object.is : A1;
  function wa(t, e) {
    if (Ne(t, e)) return !0;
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
      if (!hc.call(e, a) || !Ne(t[a], e[a])) return !1;
    }
    return !0;
  }
  function Bc(t) {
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
    for (var e = Bc(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Bc(t.document);
    }
    return e;
  }
  function Hc(t) {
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
  var M1 = fl && "documentMode" in document && 11 >= document.documentMode,
    Yn = null,
    wc = null,
    Ya = null,
    Yc = !1;
  function lr(t, e, l) {
    var n =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Yc ||
      Yn == null ||
      Yn !== Bc(n) ||
      ((n = Yn),
      "selectionStart" in n && Hc(n)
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
        (n = Xi(wc, "onSelect")),
        0 < n.length &&
          ((e = new Gu("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: n }),
          (e.target = Yn))));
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
  var qn = {
      animationend: un("Animation", "AnimationEnd"),
      animationiteration: un("Animation", "AnimationIteration"),
      animationstart: un("Animation", "AnimationStart"),
      transitionrun: un("Transition", "TransitionRun"),
      transitionstart: un("Transition", "TransitionStart"),
      transitioncancel: un("Transition", "TransitionCancel"),
      transitionend: un("Transition", "TransitionEnd"),
    },
    qc = {},
    nr = {};
  fl &&
    ((nr = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete qn.animationend.animation,
      delete qn.animationiteration.animation,
      delete qn.animationstart.animation),
    "TransitionEvent" in window || delete qn.transitionend.transition);
  function cn(t) {
    if (qc[t]) return qc[t];
    if (!qn[t]) return t;
    var e = qn[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in nr) return (qc[t] = e[l]);
    return t;
  }
  var ar = cn("animationend"),
    ur = cn("animationiteration"),
    ir = cn("animationstart"),
    N1 = cn("transitionrun"),
    _1 = cn("transitionstart"),
    z1 = cn("transitioncancel"),
    cr = cn("transitionend"),
    or = new Map(),
    Lc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Lc.push("scrollEnd");
  function Xe(t, e) {
    (or.set(t, e), an(e, [t]));
  }
  var R1 = 0;
  function rl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Je.identifierPrefix;
    var l = R1++;
    return ((t = "_" + t + "t_" + l.toString(32) + "_"), (e.autoName = t));
  }
  function sr(t) {
    if (t == null || typeof t == "string") return t;
    var e = null,
      l = ua;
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
  var Qu =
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
    Ln = 0,
    Gc = 0;
  function Zu() {
    for (var t = Ln, e = (Gc = Ln = 0); e < t;) {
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
  function Ku(t, e, l, n) {
    ((je[Ln++] = t),
      (je[Ln++] = e),
      (je[Ln++] = l),
      (je[Ln++] = n),
      (Gc |= n),
      (t.lanes |= n),
      (t = t.alternate),
      t !== null && (t.lanes |= n));
  }
  function Vc(t, e, l, n) {
    return (Ku(t, e, l, n), Ju(t));
  }
  function on(t, e) {
    return (Ku(t, null, null, e), Ju(t));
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
          ((a = 31 - Ae(l)),
          (t = u.hiddenUpdates),
          (n = t[a]),
          n === null ? (t[a] = [e]) : n.push(e),
          (e.lane = l | 536870912)),
        u)
      : null;
  }
  function Ju(t) {
    if (50 < iu) throw ((iu = 0), (Hi = null), Error(s(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var Gn = {};
  function C1(t, e, l, n) {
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
    return new C1(t, e, l, n);
  }
  function Xc(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function hl(t, e) {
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
  function Fu(t, e, l, n, a, u) {
    var o = 0;
    if (((n = t), typeof n == "function")) Xc(n) && (o = 1);
    else if (typeof n == "string")
      o = av(t, l, ke.current)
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
        case tt:
          return sn(l.children, a, u, e);
        case k:
          ((o = 8), (a |= 24));
          break;
        case W:
          return (
            (t = ye(12, l, e, a | 2)),
            (t.elementType = W),
            (t.lanes = u),
            t
          );
        case j:
          return ((t = ye(13, l, e, a)), (t.elementType = j), (t.lanes = u), t);
        case et:
          return (
            (t = ye(19, l, e, a)),
            (t.elementType = et),
            (t.lanes = u),
            t
          );
        case zt:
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
              case I:
                o = 10;
                break t;
              case Y:
                o = 9;
                break t;
              case V:
                o = 11;
                break t;
              case rt:
                o = 14;
                break t;
              case dt:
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
  function Qc(t, e, l) {
    return ((t = ye(6, t, null, e)), (t.lanes = l), t);
  }
  function dr(t) {
    var e = ye(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function Zc(t, e, l) {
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
  var hr = new WeakMap();
  function Be(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = hr.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: cf(e) }), hr.set(t, e), e);
    }
    return { value: t, source: e, stack: cf(e) };
  }
  var Vn = [],
    Xn = 0,
    $u = null,
    qa = 0,
    He = [],
    we = 0,
    zl = null,
    We = 1,
    Pe = "";
  function ml(t, e) {
    ((Vn[Xn++] = qa), (Vn[Xn++] = $u), ($u = t), (qa = e));
  }
  function mr(t, e, l) {
    ((He[we++] = We), (He[we++] = Pe), (He[we++] = zl), (zl = t));
    var n = We;
    t = Pe;
    var a = 32 - Ae(n) - 1;
    ((n &= ~(1 << a)), (l += 1));
    var u = 32 - Ae(e) + a;
    if (30 < u) {
      var o = a - (a % 5);
      ((u = (n & ((1 << o) - 1)).toString(32)),
        (n >>= o),
        (a -= o),
        (We = (1 << (32 - Ae(e) + a)) | (l << a) | n),
        (Pe = u + t));
    } else ((We = (1 << u) | (l << a) | n), (Pe = t));
  }
  function ku(t) {
    t.return !== null && (ml(t, 1), mr(t, 1, 0));
  }
  function Kc(t) {
    for (; t === $u;)
      (($u = Vn[--Xn]), (Vn[Xn] = null), (qa = Vn[--Xn]), (Vn[Xn] = null));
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
    Jc = Error(s(519));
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
    throw (La(Be(e, t)), Jc);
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
  function Iu(t) {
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
  function Qn(t) {
    if (t !== It) return !1;
    if (!pt) return (Iu(t), (pt = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || As(t.type, t.memoizedProps))),
        (l = !l)),
      l && wt && Cl(t),
      Iu(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(s(317));
      wt = lh(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(s(317));
      wt = lh(t);
    } else
      e === 27
        ? ((e = wt), Kl(t.type) ? ((t = Us), (Us = null), (wt = t)) : (wt = e))
        : (wt = It ? Le(t.stateNode.nextSibling) : null);
    return !0;
  }
  function fn() {
    ((wt = It = null), (pt = !1));
  }
  function Fc() {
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
  var $c = re(null),
    rn = null,
    gl = null;
  function Ol(t, e, l) {
    (Ht($c, e._currentValue), (e._currentValue = l));
  }
  function vl(t) {
    ((t._currentValue = $c.current), ee($c));
  }
  function Wu(t, e, l) {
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
  function kc(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null;) {
      var u = a.dependencies;
      if (u !== null) {
        var o = a.child;
        u = u.firstContext;
        t: for (; u !== null;) {
          var r = u;
          u = a;
          for (var E = 0; E < e.length; E++)
            if (r.context === e[E]) {
              ((u.lanes |= l),
                (r = u.alternate),
                r !== null && (r.lanes |= l),
                Wu(u.return, l, t),
                n || (o = null));
              break t;
            }
          u = r.next;
        }
      } else if (a.tag === 18) {
        if (((o = a.return), o === null)) throw Error(s(341));
        ((o.lanes |= l),
          (u = o.alternate),
          u !== null && (u.lanes |= l),
          Wu(o, l, t),
          (o = null));
      } else
        a.tag === 13 &&
        a.memoizedState !== null &&
        a.memoizedState.dehydrated === null
          ? ((a.lanes |= l),
            (o = a.alternate),
            o !== null && (o.lanes |= l),
            Wu(a.return, l, t),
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
          var r = a.type;
          Ne(a.pendingProps.value, o.value) ||
            (t !== null ? t.push(r) : (t = [r]));
        }
      } else if (a === Mu.current) {
        if (((o = a.alternate), o === null)) throw Error(s(387));
        o.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
          (t !== null ? t.push(ga) : (t = [ga]));
      }
      a = a.return;
    }
    return (t !== null && kc(e, t, l, n), (e.flags |= 262144), t !== null);
  }
  function Pu(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Ne(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function hn(t) {
    ((rn = t),
      (gl = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function ne(t) {
    return yr(rn, t);
  }
  function ti(t, e) {
    return (rn === null && hn(t), yr(t, e));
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
  var O1 =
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
    D1 = c.unstable_scheduleCallback,
    U1 = c.unstable_NormalPriority,
    Zt = {
      $$typeof: I,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Ic() {
    return { controller: new O1(), data: new Map(), refCount: 0 };
  }
  function Ga(t) {
    (t.refCount--,
      t.refCount === 0 &&
        D1(U1, function () {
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
  function j1(t) {
    var e = t.transitionTypes;
    return ((t.transitionTypes = null), e);
  }
  var Xa = null,
    Wc = 0,
    mn = 0,
    Zn = null;
  function B1(t, e) {
    if (Xa === null) {
      var l = (Xa = []);
      ((Wc = 0),
        (mn = gs()),
        (Zn = {
          status: "pending",
          value: void 0,
          then: function (n) {
            l.push(n);
          },
        }));
    }
    return (Wc++, e.then(br, br), e);
  }
  function br() {
    if (--Wc === 0 && ((Va = null), Xa !== null)) {
      Zn !== null && (Zn.status = "fulfilled");
      var t = Xa;
      ((Xa = null), (mn = 0), (Zn = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function H1(t, e) {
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
  var Sr = nt.S;
  nt.S = function (t, e) {
    if (
      ((dd = Te()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        B1(t, e),
      Va !== null)
    )
      for (var l = sa; l !== null;) (pr(l, Va), (l = l.next));
    if (((l = t.types), l !== null)) {
      for (var n = sa; n !== null;) (pr(n, l), (n = n.next));
      if (mn !== 0) {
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
  function Pc() {
    var t = gn.current;
    return t !== null ? t : Bt.pooledCache;
  }
  function ei(t, e) {
    e === null ? Ht(gn, gn.current) : Ht(gn, e.pool);
  }
  function Er() {
    var t = Pc();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var Kn = Error(s(460)),
    to = Error(s(474)),
    li = Error(s(542)),
    ni = { then: function () {} };
  function Tr(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function xr(t, e, l) {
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
          Mr(t),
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
            throw ((t = e.reason), Mr(t), t);
        }
        throw ((yn = e), Kn);
    }
  }
  function vn(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((yn = l), Kn)
        : l;
    }
  }
  var yn = null;
  function Ar() {
    if (yn === null) throw Error(s(459));
    var t = yn;
    return ((yn = null), t);
  }
  function Mr(t) {
    if (t === Kn || t === li) throw Error(s(483));
  }
  var Jn = null,
    Qa = 0;
  function ai(t) {
    var e = Qa;
    return ((Qa += 1), Jn === null && (Jn = []), xr(Jn, t, e));
  }
  function Dl(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function ui(t, e) {
    throw e.$$typeof === q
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
  function Nr(t) {
    function e(_, A) {
      if (t) {
        var D = _.deletions;
        D === null ? ((_.deletions = [A]), (_.flags |= 16)) : D.push(A);
      }
    }
    function l(_, A) {
      if (!t) return null;
      for (; A !== null;) (e(_, A), (A = A.sibling));
      return null;
    }
    function n(_) {
      for (var A = new Map(); _ !== null;)
        (_.key === null ? A.set(_.index, _) : A.set(_.key, _), (_ = _.sibling));
      return A;
    }
    function a(_, A) {
      return ((_ = hl(_, A)), (_.index = 0), (_.sibling = null), _);
    }
    function u(_, A, D) {
      return (
        (_.index = D),
        t
          ? ((D = _.alternate),
            D !== null
              ? ((D = D.index), D < A ? ((_.flags |= 2), A) : D)
              : ((_.flags |= 134217730), A))
          : ((_.flags |= 1048576), A)
      );
    }
    function o(_) {
      return (t && _.alternate === null && (_.flags |= 134217730), _);
    }
    function r(_, A, D, Z) {
      return A === null || A.tag !== 6
        ? ((A = Qc(D, _.mode, Z)), (A.return = _), A)
        : ((A = a(A, D)), (A.return = _), A);
    }
    function E(_, A, D, Z) {
      var at = D.type;
      return at === tt
        ? ((_ = B(_, A, D.props.children, Z, D.key)), Dl(_, D), _)
        : A !== null &&
            (A.elementType === at ||
              (typeof at == "object" &&
                at !== null &&
                at.$$typeof === dt &&
                vn(at) === A.type))
          ? ((A = a(A, D.props)), Dl(A, D), (A.return = _), A)
          : ((A = Fu(D.type, D.key, D.props, null, _.mode, Z)),
            Dl(A, D),
            (A.return = _),
            A);
    }
    function z(_, A, D, Z) {
      return A === null ||
        A.tag !== 4 ||
        A.stateNode.containerInfo !== D.containerInfo ||
        A.stateNode.implementation !== D.implementation
        ? ((A = Zc(D, _.mode, Z)), (A.return = _), A)
        : ((A = a(A, D.children || [])), (A.return = _), A);
    }
    function B(_, A, D, Z, at) {
      return A === null || A.tag !== 7
        ? ((A = sn(D, _.mode, Z, at)), (A.return = _), A)
        : ((A = a(A, D)), (A.return = _), A);
    }
    function K(_, A, D) {
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return ((A = Qc("" + A, _.mode, D)), (A.return = _), A);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case P:
            return (
              (D = Fu(A.type, A.key, A.props, null, _.mode, D)),
              Dl(D, A),
              (D.return = _),
              D
            );
          case G:
            return ((A = Zc(A, _.mode, D)), (A.return = _), A);
          case dt:
            return ((A = vn(A)), K(_, A, D));
        }
        if (ot(A) || ct(A))
          return ((A = sn(A, _.mode, D, null)), (A.return = _), A);
        if (typeof A.then == "function") return K(_, ai(A), D);
        if (A.$$typeof === I) return K(_, ti(_, A), D);
        ui(_, A);
      }
      return null;
    }
    function M(_, A, D, Z) {
      var at = A !== null ? A.key : null;
      if (
        (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
      )
        return at !== null ? null : r(_, A, "" + D, Z);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case P:
            return D.key === at ? E(_, A, D, Z) : null;
          case G:
            return D.key === at ? z(_, A, D, Z) : null;
          case dt:
            return ((D = vn(D)), M(_, A, D, Z));
        }
        if (ot(D) || ct(D)) return at !== null ? null : B(_, A, D, Z, null);
        if (typeof D.then == "function") return M(_, A, ai(D), Z);
        if (D.$$typeof === I) return M(_, A, ti(_, D), Z);
        ui(_, D);
      }
      return null;
    }
    function U(_, A, D, Z, at) {
      if (
        (typeof Z == "string" && Z !== "") ||
        typeof Z == "number" ||
        typeof Z == "bigint"
      )
        return ((_ = _.get(D) || null), r(A, _, "" + Z, at));
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case P:
            return (
              (_ = _.get(Z.key === null ? D : Z.key) || null),
              E(A, _, Z, at)
            );
          case G:
            return (
              (_ = _.get(Z.key === null ? D : Z.key) || null),
              z(A, _, Z, at)
            );
          case dt:
            return ((Z = vn(Z)), U(_, A, D, Z, at));
        }
        if (ot(Z) || ct(Z))
          return ((_ = _.get(D) || null), B(A, _, Z, at, null));
        if (typeof Z.then == "function") return U(_, A, D, ai(Z), at);
        if (Z.$$typeof === I) return U(_, A, D, ti(A, Z), at);
        ui(A, Z);
      }
      return null;
    }
    function lt(_, A, D, Z) {
      for (
        var at = null, xt = null, st = A, ht = (A = 0), Ft = null;
        st !== null && ht < D.length;
        ht++
      ) {
        st.index > ht ? ((Ft = st), (st = null)) : (Ft = st.sibling);
        var Nt = M(_, st, D[ht], Z);
        if (Nt === null) {
          st === null && (st = Ft);
          break;
        }
        (t && st && Nt.alternate === null && e(_, st),
          (A = u(Nt, A, ht)),
          xt === null ? (at = Nt) : (xt.sibling = Nt),
          (xt = Nt),
          (st = Ft));
      }
      if (ht === D.length) return (l(_, st), pt && ml(_, ht), at);
      if (st === null) {
        for (; ht < D.length; ht++)
          ((st = K(_, D[ht], Z)),
            st !== null &&
              ((A = u(st, A, ht)),
              xt === null ? (at = st) : (xt.sibling = st),
              (xt = st)));
        return (pt && ml(_, ht), at);
      }
      for (st = n(st); ht < D.length; ht++)
        ((Ft = U(st, _, ht, D[ht], Z)),
          Ft !== null &&
            (t &&
              ((Nt = Ft.alternate),
              Nt !== null && st.delete(Nt.key === null ? ht : Nt.key)),
            (A = u(Ft, A, ht)),
            xt === null ? (at = Ft) : (xt.sibling = Ft),
            (xt = Ft)));
      return (
        t &&
          st.forEach(function (Il) {
            return e(_, Il);
          }),
        pt && ml(_, ht),
        at
      );
    }
    function ut(_, A, D, Z) {
      if (D == null) throw Error(s(151));
      for (
        var at = null,
          xt = null,
          st = A,
          ht = (A = 0),
          Ft = null,
          Nt = D.next();
        st !== null && !Nt.done;
        ht++, Nt = D.next()
      ) {
        st.index > ht ? ((Ft = st), (st = null)) : (Ft = st.sibling);
        var Il = M(_, st, Nt.value, Z);
        if (Il === null) {
          st === null && (st = Ft);
          break;
        }
        (t && st && Il.alternate === null && e(_, st),
          (A = u(Il, A, ht)),
          xt === null ? (at = Il) : (xt.sibling = Il),
          (xt = Il),
          (st = Ft));
      }
      if (Nt.done) return (l(_, st), pt && ml(_, ht), at);
      if (st === null) {
        for (; !Nt.done; ht++, Nt = D.next())
          ((Nt = K(_, Nt.value, Z)),
            Nt !== null &&
              ((A = u(Nt, A, ht)),
              xt === null ? (at = Nt) : (xt.sibling = Nt),
              (xt = Nt)));
        return (pt && ml(_, ht), at);
      }
      for (st = n(st); !Nt.done; ht++, Nt = D.next())
        ((Nt = U(st, _, ht, Nt.value, Z)),
          Nt !== null &&
            (t &&
              ((Ft = Nt.alternate),
              Ft !== null && st.delete(Ft.key === null ? ht : Ft.key)),
            (A = u(Nt, A, ht)),
            xt === null ? (at = Nt) : (xt.sibling = Nt),
            (xt = Nt)));
      return (
        t &&
          st.forEach(function (vv) {
            return e(_, vv);
          }),
        pt && ml(_, ht),
        at
      );
    }
    function yt(_, A, D, Z) {
      if (
        (typeof D == "object" &&
          D !== null &&
          D.type === tt &&
          D.key === null &&
          D.props.ref === void 0 &&
          (D = D.props.children),
        typeof D == "object" && D !== null)
      ) {
        switch (D.$$typeof) {
          case P:
            t: {
              for (var at = D.key; A !== null;) {
                if (A.key === at) {
                  if (((at = D.type), at === tt)) {
                    if (A.tag === 7) {
                      (l(_, A.sibling),
                        (Z = a(A, D.props.children)),
                        Dl(Z, D),
                        (Z.return = _),
                        (_ = Z));
                      break t;
                    }
                  } else if (
                    A.elementType === at ||
                    (typeof at == "object" &&
                      at !== null &&
                      at.$$typeof === dt &&
                      vn(at) === A.type)
                  ) {
                    (l(_, A.sibling),
                      (Z = a(A, D.props)),
                      Dl(Z, D),
                      (Z.return = _),
                      (_ = Z));
                    break t;
                  }
                  l(_, A);
                  break;
                } else e(_, A);
                A = A.sibling;
              }
              D.type === tt
                ? ((Z = sn(D.props.children, _.mode, Z, D.key)),
                  Dl(Z, D),
                  (Z.return = _),
                  (_ = Z))
                : ((Z = Fu(D.type, D.key, D.props, null, _.mode, Z)),
                  Dl(Z, D),
                  (Z.return = _),
                  (_ = Z));
            }
            return o(_);
          case G:
            t: {
              for (at = D.key; A !== null;) {
                if (A.key === at)
                  if (
                    A.tag === 4 &&
                    A.stateNode.containerInfo === D.containerInfo &&
                    A.stateNode.implementation === D.implementation
                  ) {
                    (l(_, A.sibling),
                      (Z = a(A, D.children || [])),
                      (Z.return = _),
                      (_ = Z));
                    break t;
                  } else {
                    l(_, A);
                    break;
                  }
                else e(_, A);
                A = A.sibling;
              }
              ((Z = Zc(D, _.mode, Z)), (Z.return = _), (_ = Z));
            }
            return o(_);
          case dt:
            return ((D = vn(D)), yt(_, A, D, Z));
        }
        if (ot(D)) return lt(_, A, D, Z);
        if (ct(D)) {
          if (((at = ct(D)), typeof at != "function")) throw Error(s(150));
          return ((D = at.call(D)), ut(_, A, D, Z));
        }
        if (typeof D.then == "function") return yt(_, A, ai(D), Z);
        if (D.$$typeof === I) return yt(_, A, ti(_, D), Z);
        ui(_, D);
      }
      return (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
        ? ((D = "" + D),
          A !== null && A.tag === 6
            ? (l(_, A.sibling), (Z = a(A, D)), (Z.return = _), (_ = Z))
            : (l(_, A), (Z = Qc(D, _.mode, Z)), (Z.return = _), (_ = Z)),
          o(_))
        : l(_, A);
    }
    return function (_, A, D, Z) {
      try {
        Qa = 0;
        var at = yt(_, A, D, Z);
        return ((Jn = null), at);
      } catch (st) {
        if (st === Kn || st === li) throw st;
        var xt = ye(29, st, null, _.mode);
        return ((xt.lanes = Z), (xt.return = _), xt);
      }
    };
  }
  var pn = Nr(!0),
    _r = Nr(!1),
    Ul = !1;
  function eo(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function lo(t, e) {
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
    if (((n = n.shared), (Rt & 2) !== 0)) {
      var a = n.pending;
      return (
        a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
        (n.pending = e),
        (e = Ju(t)),
        fr(t, null, l),
        e
      );
    }
    return (Ku(t, n, e, l), Ju(t));
  }
  function Za(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), mf(t, l));
    }
  }
  function no(t, e) {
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
  var ao = !1;
  function Ka() {
    if (ao) {
      var t = Zn;
      if (t !== null) throw t;
    }
  }
  function Ja(t, e, l, n) {
    ao = !1;
    var a = t.updateQueue;
    Ul = !1;
    var u = a.firstBaseUpdate,
      o = a.lastBaseUpdate,
      r = a.shared.pending;
    if (r !== null) {
      a.shared.pending = null;
      var E = r,
        z = E.next;
      ((E.next = null), o === null ? (u = z) : (o.next = z), (o = E));
      var B = t.alternate;
      B !== null &&
        ((B = B.updateQueue),
        (r = B.lastBaseUpdate),
        r !== o &&
          (r === null ? (B.firstBaseUpdate = z) : (r.next = z),
          (B.lastBaseUpdate = E)));
    }
    if (u !== null) {
      var K = a.baseState;
      ((o = 0), (B = z = E = null), (r = u));
      do {
        var M = r.lane & -536870913,
          U = M !== r.lane;
        if (U ? (Tt & M) === M : (n & M) === M) {
          (M !== 0 && M === mn && (ao = !0),
            B !== null &&
              (B = B.next =
                {
                  lane: 0,
                  tag: r.tag,
                  payload: r.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var lt = t,
              ut = r;
            M = e;
            var yt = l;
            switch (ut.tag) {
              case 1:
                if (((lt = ut.payload), typeof lt == "function")) {
                  K = lt.call(yt, K, M);
                  break t;
                }
                K = lt;
                break t;
              case 3:
                lt.flags = (lt.flags & -65537) | 128;
              case 0:
                if (
                  ((lt = ut.payload),
                  (M = typeof lt == "function" ? lt.call(yt, K, M) : lt),
                  M == null)
                )
                  break t;
                K = w({}, K, M);
                break t;
              case 2:
                Ul = !0;
            }
          }
          ((M = r.callback),
            M !== null &&
              ((t.flags |= 64),
              U && (t.flags |= 8192),
              (U = a.callbacks),
              U === null ? (a.callbacks = [M]) : U.push(M)));
        } else
          ((U = {
            lane: M,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null,
          }),
            B === null ? ((z = B = U), (E = K)) : (B = B.next = U),
            (o |= M));
        if (((r = r.next), r === null)) {
          if (((r = a.shared.pending), r === null)) break;
          ((U = r),
            (r = U.next),
            (U.next = null),
            (a.lastBaseUpdate = U),
            (a.shared.pending = null));
        }
      } while (!0);
      (B === null && (E = K),
        (a.baseState = E),
        (a.firstBaseUpdate = z),
        (a.lastBaseUpdate = B),
        u === null && (a.shared.lanes = 0),
        (Vl |= o),
        (t.lanes = o),
        (t.memoizedState = K));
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
    ii = re(0);
  function Cr(t, e) {
    ((t = El), Ht(ii, t), Ht(Hl, e), (El = t | e.baseLanes));
  }
  function uo() {
    (Ht(ii, El), Ht(Hl, Hl.current));
  }
  function io() {
    ((El = ii.current), ee(Hl), ee(ii));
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
  function co(t) {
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
  function oo(t) {
    (ee(ue), ee(ae), fe === t && (fe = null));
  }
  function ci(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Os(l) || Ds(l)))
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
    oi = !1,
    Fn = !1,
    bn = !1,
    si = 0,
    $a = 0,
    $n = null,
    w1 = 0;
  function Vt() {
    throw Error(s(321));
  }
  function so(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ne(t[l], e[l])) return !1;
    return !0;
  }
  function fo(t, e, l, n, a, u) {
    return (
      (yl = u),
      (vt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (nt.H = t === null || t.memoizedState === null ? m0 : g0),
      (bn = !1),
      (u = l(n, a)),
      (bn = !1),
      Fn && (u = Ur(e, l, n, a)),
      Dr(t),
      u
    );
  }
  function Dr(t) {
    nt.H = vi;
    var e = jt !== null && jt.next !== null;
    if (((yl = 0), (Kt = jt = vt = null), (oi = !1), ($a = 0), ($n = null), e))
      throw Error(s(300));
    t === null ||
      Jt ||
      ((t = t.dependencies), t !== null && Pu(t) && (Jt = !0));
  }
  function Ur(t, e, l, n) {
    vt = t;
    var a = 0;
    do {
      if ((Fn && ($n = null), ($a = 0), (Fn = !1), 25 <= a))
        throw Error(s(301));
      if (((a += 1), (Kt = jt = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((nt.H = Z1), (u = e(l, n)));
    } while (Fn);
    return u;
  }
  function Y1() {
    var t = nt.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? ka(e) : e),
      (t = t.useState()[0]),
      (jt !== null ? jt.memoizedState : null) !== t && (vt.flags |= 1024),
      e
    );
  }
  function ro() {
    var t = si !== 0;
    return ((si = 0), t);
  }
  function ho(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function mo(t) {
    if (oi) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      oi = !1;
    }
    ((yl = 0), (Kt = jt = vt = null), (Fn = !1), ($a = si = 0), ($n = null));
  }
  function he() {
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
  function fi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ka(t) {
    var e = $a;
    return (
      ($a += 1),
      $n === null && ($n = []),
      (t = xr($n, t, e)),
      (e = vt),
      (Kt === null ? e.memoizedState : Kt.next) === null &&
        ((e = e.alternate),
        (nt.H = e === null || e.memoizedState === null ? m0 : g0)),
      t
    );
  }
  function ri(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ka(t);
      if (t.$$typeof === $) return;
      if (t.$$typeof === I) return ne(t);
    }
    throw Error(s(438, String(t)));
  }
  function go(t) {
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
      l === null && ((l = fi()), (vt.updateQueue = l)),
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
  function di(t) {
    var e = Qt();
    return vo(e, jt, t);
  }
  function vo(t, e, l) {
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
      var r = (o = null),
        E = null,
        z = e,
        B = !1;
      do {
        var K = z.lane & -536870913;
        if (K !== z.lane ? (Tt & K) === K : (yl & K) === K) {
          var M = z.revertLane;
          if (M === 0)
            (E !== null &&
              (E = E.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: z.action,
                  hasEagerState: z.hasEagerState,
                  eagerState: z.eagerState,
                  next: null,
                }),
              K === mn && (B = !0));
          else if ((yl & M) === M) {
            ((z = z.next), M === mn && (B = !0));
            continue;
          } else
            ((K = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null,
            }),
              E === null ? ((r = E = K), (o = u)) : (E = E.next = K),
              (vt.lanes |= M),
              (Vl |= M));
          ((K = z.action),
            bn && l(u, K),
            (u = z.hasEagerState ? z.eagerState : l(u, K)));
        } else
          ((M = {
            lane: K,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null,
          }),
            E === null ? ((r = E = M), (o = u)) : (E = E.next = M),
            (vt.lanes |= K),
            (Vl |= K));
        z = z.next;
      } while (z !== null && z !== e);
      if (
        (E === null ? (o = u) : (E.next = r),
        !Ne(u, t.memoizedState) && ((Jt = !0), B && ((l = Zn), l !== null)))
      )
        throw l;
      ((t.memoizedState = u),
        (t.baseState = o),
        (t.baseQueue = E),
        (n.lastRenderedState = u));
    }
    return (a === null && (n.lanes = 0), [t.memoizedState, n.dispatch]);
  }
  function yo(t) {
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
      (Ne(u, e.memoizedState) || (Jt = !0),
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
    var o = !Ne((jt || a).memoizedState, l);
    if (
      (o && ((a.memoizedState = l), (Jt = !0)),
      (a = a.queue),
      So(wr.bind(null, n, a, t), [t]),
      (t =
        a.getSnapshot !== e ||
        o ||
        (Kt !== null && (Kt.memoizedState.tag & 1) !== 0)),
      kn(t ? 9 : 8, { destroy: void 0 }, Hr.bind(null, n, a, l, e), null),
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
        ? ((e = fi()), (vt.updateQueue = e), (e.stores = [t]))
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
      return !Ne(t, l);
    } catch {
      return !0;
    }
  }
  function qr(t) {
    var e = on(t, 2);
    e !== null && Ee(e, t, 2);
  }
  function po(t) {
    var e = he();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), bn)) {
        Ml(!0);
        try {
          l();
        } finally {
          Ml(!1);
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
    return ((t.baseState = l), vo(t, jt, typeof n == "function" ? n : pl));
  }
  function q1(t, e, l, n, a) {
    if (gi(t)) throw Error(s(485));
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
      (nt.T !== null ? l(!0) : (u.isTransition = !1),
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
      var u = nt.T,
        o = {};
      ((o.types = u !== null ? u.types : null), (nt.T = o));
      try {
        var r = l(a, n),
          E = nt.S;
        (E !== null && E(o, r), Vr(t, e, r));
      } catch (z) {
        bo(t, e, z);
      } finally {
        (u !== null && o.types !== null && (u.types = o.types), (nt.T = u));
      }
    } else
      try {
        ((u = l(a, n)), Vr(t, e, u));
      } catch (z) {
        bo(t, e, z);
      }
  }
  function Vr(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (n) {
            Xr(t, e, n);
          },
          function (n) {
            return bo(t, e, n);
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
  function bo(t, e, l) {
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
      (l = he()),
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
      (n = po(!1)),
      (u = Mo.bind(null, vt, !1, n.queue)),
      (n = he()),
      (a = { state: e, dispatch: null, action: t, pending: null }),
      (n.queue = a),
      (l = q1.bind(null, vt, a, u, l)),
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
      ((e = vo(t, e, Zr)[0]),
      (t = di(pl)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var n = ka(e);
      } catch (o) {
        throw o === Kn ? li : o;
      }
    else n = e;
    e = Qt();
    var a = e.queue,
      u = a.dispatch;
    return (
      l !== e.memoizedState &&
        ((vt.flags |= 2048),
        kn(9, { destroy: void 0 }, L1.bind(null, a, l), null)),
      [n, u, t]
    );
  }
  function L1(t, e) {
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
  function kn(t, e, l, n) {
    return (
      (t = { tag: t, create: l, deps: n, inst: e, next: null }),
      (e = vt.updateQueue),
      e === null && ((e = fi()), (vt.updateQueue = e)),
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
  function hi(t, e, l, n) {
    var a = he();
    ((vt.flags |= t),
      (a.memoizedState = kn(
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
    jt !== null && n !== null && so(n, jt.memoizedState.deps)
      ? (a.memoizedState = kn(e, u, l, n))
      : ((vt.flags |= t), (a.memoizedState = kn(1 | e, u, l, n)));
  }
  function Ir(t, e) {
    hi(8390656, 8, t, e);
  }
  function So(t, e) {
    mi(2048, 8, t, e);
  }
  function G1(t) {
    vt.flags |= 4;
    var e = vt.updateQueue;
    if (e === null) ((e = fi()), (vt.updateQueue = e), (e.events = [t]));
    else {
      var l = e.events;
      l === null ? (e.events = [t]) : l.push(t);
    }
  }
  function Wr(t) {
    var e = Qt().memoizedState;
    return (
      G1({ ref: e, nextImpl: t }),
      function () {
        if ((Rt & 2) !== 0) throw Error(s(440));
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
  function Eo() {}
  function n0(t, e) {
    var l = Qt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && so(e, n[1]) ? n[0] : ((l.memoizedState = [t, e]), t);
  }
  function a0(t, e) {
    var l = Qt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && so(e, n[1])) return n[0];
    if (((n = t()), bn)) {
      Ml(!0);
      try {
        t();
      } finally {
        Ml(!1);
      }
    }
    return ((l.memoizedState = [n, e]), n);
  }
  function To(t, e, l) {
    return l === void 0 || ((yl & 1073741824) !== 0 && (Tt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = md()), (vt.lanes |= t), (Vl |= t), l);
  }
  function u0(t, e, l, n) {
    return Ne(l, e)
      ? l
      : Hl.current !== null
        ? ((t = To(t, l, n)), Ne(t, e) || (Jt = !0), t)
        : (yl & 106) === 0 || ((yl & 1073741824) !== 0 && (Tt & 261930) === 0)
          ? ((Jt = !0), (t.memoizedState = l))
          : ((t = md()), (vt.lanes |= t), (Vl |= t), e);
  }
  function i0(t, e, l, n, a) {
    var u = ft.p;
    ft.p = u !== 0 && 8 > u ? u : 8;
    var o = nt.T,
      r = {};
    ((r.types = o !== null ? o.types : null), (nt.T = r), Mo(t, !1, e, l));
    try {
      var E = a(),
        z = nt.S;
      if (
        (z !== null && z(r, E),
        E !== null && typeof E == "object" && typeof E.then == "function")
      ) {
        var B = H1(E, n);
        Ia(t, e, B, Oe(t));
      } else Ia(t, e, n, Oe(t));
    } catch (K) {
      Ia(t, e, { then: function () {}, status: "rejected", reason: K }, Oe());
    } finally {
      ((ft.p = u),
        o !== null && r.types !== null && (o.types = r.types),
        (nt.T = o));
    }
  }
  function V1() {}
  function xo(t, e, l, n) {
    if (t.tag !== 5) throw Error(s(476));
    var a = c0(t).queue;
    i0(
      t,
      a,
      e,
      te,
      l === null
        ? V1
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
  function Ao() {
    return ne(ga);
  }
  function s0() {
    return Qt().memoizedState;
  }
  function f0() {
    return Qt().memoizedState;
  }
  function X1(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Oe();
          t = jl(l);
          var n = Bl(e, t, l);
          (n !== null && (Ee(n, e, l), Za(n, e, l)),
            (e = { cache: Ic() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function Q1(t, e, l) {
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
      gi(t)
        ? d0(e, l)
        : ((l = Vc(t, e, l, n)), l !== null && (Ee(l, t, n), h0(l, e, n))));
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
    if (gi(t)) d0(e, a);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var o = e.lastRenderedState,
            r = u(o, l);
          if (((a.hasEagerState = !0), (a.eagerState = r), Ne(r, o)))
            return (Ku(t, e, a, 0), Bt === null && Zu(), !1);
        } catch {}
      if (((l = Vc(t, e, a, n)), l !== null))
        return (Ee(l, t, n), h0(l, e, n), !0);
    }
    return !1;
  }
  function Mo(t, e, l, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: gs(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      gi(t))
    ) {
      if (e) throw Error(s(479));
    } else ((e = Vc(t, l, n, 2)), e !== null && Ee(e, t, 2));
  }
  function gi(t) {
    var e = t.alternate;
    return t === vt || (e !== null && e === vt);
  }
  function d0(t, e) {
    Fn = oi = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function h0(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), mf(t, l));
    }
  }
  var vi = {
      readContext: ne,
      use: ri,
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
    m0 = {
      readContext: ne,
      use: ri,
      useCallback: function (t, e) {
        return ((he().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: ne,
      useEffect: Ir,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          hi(4194308, 4, e0.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return hi(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        hi(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = he();
        e = e === void 0 ? null : e;
        var n = t();
        if (bn) {
          Ml(!0);
          try {
            t();
          } finally {
            Ml(!1);
          }
        }
        return ((l.memoizedState = [n, e]), n);
      },
      useReducer: function (t, e, l) {
        var n = he();
        if (l !== void 0) {
          var a = l(e);
          if (bn) {
            Ml(!0);
            try {
              l(e);
            } finally {
              Ml(!1);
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
          (t = t.dispatch = Q1.bind(null, vt, t)),
          [n.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = he();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = po(t);
        var e = t.queue,
          l = r0.bind(null, vt, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: Eo,
      useDeferredValue: function (t, e) {
        var l = he();
        return To(l, t, e);
      },
      useTransition: function () {
        var t = po(!1);
        return (
          (t = i0.bind(null, vt, t.queue, !0, !1)),
          (he().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var n = vt,
          a = he();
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
          kn(9, { destroy: void 0 }, Hr.bind(null, n, u, l, e), null),
          l
        );
      },
      useId: function () {
        var t = he(),
          e = Bt.identifierPrefix;
        if (pt) {
          var l = Pe,
            n = We;
          ((l = (n & ~(1 << (32 - Ae(n) - 1))).toString(32) + l),
            (e = "_" + e + "R_" + l),
            (l = si++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "_"));
        } else ((l = w1++), (e = "_" + e + "r_" + l.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Ao,
      useFormState: Kr,
      useActionState: Kr,
      useOptimistic: function (t) {
        var e = he();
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
      useMemoCache: go,
      useCacheRefresh: function () {
        return (he().memoizedState = X1.bind(null, vt));
      },
      useEffectEvent: function (t) {
        var e = he(),
          l = { impl: t };
        return (
          (e.memoizedState = l),
          function () {
            if ((Rt & 2) !== 0) throw Error(s(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    g0 = {
      readContext: ne,
      use: ri,
      useCallback: n0,
      useContext: ne,
      useEffect: So,
      useImperativeHandle: l0,
      useInsertionEffect: Pr,
      useLayoutEffect: t0,
      useMemo: a0,
      useReducer: di,
      useRef: kr,
      useState: function () {
        return di(pl);
      },
      useDebugValue: Eo,
      useDeferredValue: function (t, e) {
        var l = Qt();
        return u0(l, jt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = di(pl)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : ka(t), e];
      },
      useSyncExternalStore: jr,
      useId: s0,
      useHostTransitionStatus: Ao,
      useFormState: Jr,
      useActionState: Jr,
      useOptimistic: function (t, e) {
        var l = Qt();
        return Lr(l, jt, t, e);
      },
      useMemoCache: go,
      useCacheRefresh: f0,
      useEffectEvent: Wr,
    },
    Z1 = {
      readContext: ne,
      use: ri,
      useCallback: n0,
      useContext: ne,
      useEffect: So,
      useImperativeHandle: l0,
      useInsertionEffect: Pr,
      useLayoutEffect: t0,
      useMemo: a0,
      useReducer: yo,
      useRef: kr,
      useState: function () {
        return yo(pl);
      },
      useDebugValue: Eo,
      useDeferredValue: function (t, e) {
        var l = Qt();
        return jt === null ? To(l, t, e) : u0(l, jt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = yo(pl)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : ka(t), e];
      },
      useSyncExternalStore: jr,
      useId: s0,
      useHostTransitionStatus: Ao,
      useFormState: $r,
      useActionState: $r,
      useOptimistic: function (t, e) {
        var l = Qt();
        return jt !== null
          ? Lr(l, jt, t, e)
          : ((l.baseState = t), [t, l.queue.dispatch]);
      },
      useMemoCache: go,
      useCacheRefresh: f0,
      useEffectEvent: Wr,
    };
  function No(t, e, l, n) {
    ((e = t.memoizedState),
      (l = l(n, e)),
      (l = l == null ? e : w({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var _o = {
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
      e.state !== t && _o.enqueueReplaceState(e, e.state, null));
  }
  function Sn(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e) n !== "ref" && (l[n] = e[n]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = w({}, l));
      for (var a in t) l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function p0(t) {
    Qu(t);
  }
  function b0(t) {
    console.error(t);
  }
  function S0(t) {
    Qu(t);
  }
  function yi(t, e) {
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
  function zo(t, e, l) {
    return (
      (l = jl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        yi(t, e);
      }),
      l
    );
  }
  function T0(t) {
    return ((t = jl(t)), (t.tag = 3), t);
  }
  function x0(t, e, l, n) {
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
        var r = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: r !== null ? r : "",
        });
      });
  }
  function K1(t, e, l, n, a) {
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
              fe === null ? Yi() : l.alternate === null && Xt === 0 && (Xt = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = a),
              n === ni
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([n])) : e.add(n),
                  ds(t, n, a)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              n === ni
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
                  ds(t, n, a)),
              !1
            );
        }
        throw Error(s(435, l.tag));
      }
      return (ds(t, n, a), Yi(), !1);
    }
    if (pt)
      return (
        (e = ae.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = a),
            n !== Jc && ((t = Error(s(422), { cause: n })), La(Be(t, l))))
          : (n !== Jc && ((e = Error(s(423), { cause: n })), La(Be(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (a &= -a),
            (t.lanes |= a),
            (n = Be(n, l)),
            (a = zo(t.stateNode, n, a)),
            no(t, a),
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
            (t = zo(l.stateNode, n, t)),
            no(l, t),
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
              x0(a, t, l, n),
              no(l, a),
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
  var Ro = Error(s(461)),
    Jt = !1;
  function $t(t, e, l, n) {
    e.child = t === null ? _r(e, null, l, n) : pn(e, t.child, l, n);
  }
  function A0(t, e, l, n, a) {
    l = l.render;
    var u = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var r in n) r !== "ref" && (o[r] = n[r]);
    } else o = n;
    return (
      hn(e),
      (n = fo(t, e, l, o, u, a)),
      (r = ro()),
      t !== null && !Jt
        ? (ho(t, e, a), bl(t, e, a))
        : (pt && r && ku(e), (e.flags |= 1), $t(t, e, n, a), e.child)
    );
  }
  function M0(t, e, l, n, a) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" &&
        !Xc(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = u), N0(t, e, u, n, a))
        : ((t = Fu(l.type, null, n, e, e.mode, a)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !wo(t, a))) {
      var o = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : wa), l(o, n) && t.ref === e.ref)
      )
        return bl(t, e, a);
    }
    return (
      (e.flags |= 1),
      (t = hl(u, n)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function N0(t, e, l, n, a) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (wa(u, n) && t.ref === e.ref)
        if (((Jt = !1), (e.pendingProps = n = u), wo(t, a)))
          (t.flags & 131072) !== 0 && (Jt = !0);
        else return ((e.lanes = t.lanes), bl(t, e, a));
    }
    return Co(t, e, l, n, a);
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
          t !== null && ei(e, u !== null ? u.cachePool : null),
          u !== null ? Cr(e, u) : uo(),
          Or(e));
      else
        return (
          (n = e.lanes = 536870912),
          z0(t, e, u !== null ? u.baseLanes | l : l, l, n)
        );
    } else
      u !== null
        ? (ei(e, u.cachePool), Cr(e, u), Yl(), (e.memoizedState = null))
        : (t !== null && ei(e, null), uo(), Yl());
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
    var u = Pc();
    return (
      (u = u === null ? null : { parent: Zt._currentValue, pool: u }),
      (e.memoizedState = { baseLanes: l, cachePool: u }),
      t !== null && ei(e, null),
      uo(),
      Or(e),
      t !== null && dn(t, e, n, !0),
      (e.childLanes = a),
      null
    );
  }
  function pi(t, e) {
    return (
      (e = bi({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function R0(t, e, l) {
    return (
      pn(e, t.child, null, l),
      (t = pi(e, e.pendingProps)),
      (t.flags |= 2),
      _e(e),
      (e.memoizedState = null),
      t
    );
  }
  function J1(t, e, l) {
    var n = e.pendingProps,
      a = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (pt) {
        if (n.mode === "hidden")
          return (
            (t = pi(e, n)),
            (e.lanes = 536870912),
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
            Wa(null, t)
          );
        if (
          (co(e),
          (t = wt)
            ? ((t = eh(t, Ye)),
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
      return pi(e, n);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var o = u.dehydrated;
      if ((co(e), a))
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
            throw ((u.retryLane = o), on(t, o), Ee(n, t, o), Ro);
          Yi();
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
          (e = pi(e, n)),
          (e.flags |= 134221824));
      return e;
    }
    return (
      (t = hl(t.child, { mode: n.mode, children: n.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function In(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(s(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Co(t, e, l, n, a) {
    return (
      hn(e),
      (l = fo(t, e, l, n, void 0, a)),
      (n = ro()),
      t !== null && !Jt
        ? (ho(t, e, a), bl(t, e, a))
        : (pt && n && ku(e), (e.flags |= 1), $t(t, e, l, a), e.child)
    );
  }
  function C0(t, e, l, n, a, u) {
    return (
      hn(e),
      (e.updateQueue = null),
      (l = Ur(e, n, l, a)),
      Dr(t),
      (n = ro()),
      t !== null && !Jt
        ? (ho(t, e, u), bl(t, e, u))
        : (pt && n && ku(e), (e.flags |= 1), $t(t, e, l, u), e.child)
    );
  }
  function O0(t, e, l, n, a) {
    if ((hn(e), e.stateNode === null)) {
      var u = Gn,
        o = l.contextType;
      (typeof o == "object" && o !== null && (u = ne(o)),
        (u = new l(n, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = _o),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = n),
        (u.state = e.memoizedState),
        (u.refs = {}),
        eo(e),
        (o = l.contextType),
        (u.context = typeof o == "object" && o !== null ? ne(o) : Gn),
        (u.state = e.memoizedState),
        (o = l.getDerivedStateFromProps),
        typeof o == "function" && (No(e, l, o, n), (u.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((o = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          o !== u.state && _o.enqueueReplaceState(u, u.state, null),
          Ja(e, n, u, a),
          Ka(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (n = !0));
    } else if (t === null) {
      u = e.stateNode;
      var r = e.memoizedProps,
        E = Sn(l, r);
      u.props = E;
      var z = u.context,
        B = l.contextType;
      ((o = Gn), typeof B == "object" && B !== null && (o = ne(B)));
      var K = l.getDerivedStateFromProps;
      ((B =
        typeof K == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (r = e.pendingProps !== r),
        B ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((r || z !== o) && y0(e, u, n, o)),
        (Ul = !1));
      var M = e.memoizedState;
      ((u.state = M),
        Ja(e, n, u, a),
        Ka(),
        (z = e.memoizedState),
        r || M !== z || Ul
          ? (typeof K == "function" && (No(e, l, K, n), (z = e.memoizedState)),
            (E = Ul || v0(e, l, E, n, M, z, o))
              ? (B ||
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
                (e.memoizedState = z)),
            (u.props = n),
            (u.state = z),
            (u.context = o),
            (n = E))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (n = !1)));
    } else {
      ((u = e.stateNode),
        lo(t, e),
        (o = e.memoizedProps),
        (B = Sn(l, o)),
        (u.props = B),
        (K = e.pendingProps),
        (M = u.context),
        (z = l.contextType),
        (E = Gn),
        typeof z == "object" && z !== null && (E = ne(z)),
        (r = l.getDerivedStateFromProps),
        (z =
          typeof r == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((o !== K || M !== E) && y0(e, u, n, E)),
        (Ul = !1),
        (M = e.memoizedState),
        (u.state = M),
        Ja(e, n, u, a),
        Ka());
      var U = e.memoizedState;
      o !== K ||
      M !== U ||
      Ul ||
      (t !== null && t.dependencies !== null && Pu(t.dependencies))
        ? (typeof r == "function" && (No(e, l, r, n), (U = e.memoizedState)),
          (B =
            Ul ||
            v0(e, l, B, n, M, U, E) ||
            (t !== null && t.dependencies !== null && Pu(t.dependencies)))
            ? (z ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(n, U, E),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(n, U, E)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (o === t.memoizedProps && M === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (o === t.memoizedProps && M === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = n),
              (e.memoizedState = U)),
          (u.props = n),
          (u.state = U),
          (u.context = E),
          (n = B))
        : (typeof u.componentDidUpdate != "function" ||
            (o === t.memoizedProps && M === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (o === t.memoizedProps && M === t.memoizedState) ||
            (e.flags |= 1024),
          (n = !1));
    }
    return (
      (u = n),
      In(t, e),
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
  var Oo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Do(t) {
    return { baseLanes: t, cachePool: Er() };
  }
  function Uo(t, e, l) {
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
            ? ((t = eh(t, Ye)),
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
        return (Ds(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      return (
        (u = n.children),
        (n = n.fallback),
        a
          ? (Yl(),
            (a = e.mode),
            (u = bi({ mode: "hidden", children: u }, a)),
            (n = sn(n, a, l, null)),
            (u.return = e),
            (n.return = e),
            (u.sibling = n),
            (e.child = u),
            (n = e.child),
            (n.memoizedState = Do(l)),
            (n.childLanes = Uo(t, o, l)),
            (e.memoizedState = Oo),
            Wa(null, n))
          : (wl(e), jo(e, u))
      );
    }
    var r = t.memoizedState;
    if (r !== null) {
      var E = r.dehydrated;
      if (E !== null) return F1(t, e, u, o, n, E, r, l);
    }
    return a
      ? (Yl(),
        (a = n.fallback),
        (u = e.mode),
        (r = t.child),
        (E = r.sibling),
        (n = hl(r, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = r.subtreeFlags & 1206910976),
        E !== null ? (a = hl(E, a)) : ((a = sn(a, u, l, null)), (a.flags |= 2)),
        (a.return = e),
        (n.return = e),
        (n.sibling = a),
        (e.child = n),
        Wa(null, n),
        (n = e.child),
        (a = t.child.memoizedState),
        a === null
          ? (a = Do(l))
          : ((u = a.cachePool),
            u !== null
              ? ((r = Zt._currentValue),
                (u = u.parent !== r ? { parent: r, pool: r } : u))
              : (u = Er()),
            (a = { baseLanes: a.baseLanes | l, cachePool: u })),
        (n.memoizedState = a),
        (n.childLanes = Uo(t, o, l)),
        (e.memoizedState = Oo),
        Wa(t.child, n))
      : (wl(e),
        (l = t.child),
        (t = l.sibling),
        (l = hl(l, { mode: "visible", children: n.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((o = e.deletions),
          o === null ? ((e.deletions = [t]), (e.flags |= 16)) : o.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function jo(t, e) {
    return (
      (e = bi({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function bi(t, e) {
    return ((t = ye(22, t, null, e)), (t.lanes = 0), t);
  }
  function Si(t, e, l) {
    return (
      pn(e, t.child, null, l),
      (t = jo(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function F1(t, e, l, n, a, u, o, r) {
    if (l)
      return e.flags & 256
        ? (wl(e), (e.flags &= -257), Si(t, e, r))
        : e.memoizedState !== null
          ? (Yl(), (e.child = t.child), (e.flags |= 128), null)
          : (Yl(),
            (u = a.fallback),
            (o = e.mode),
            (a = bi({ mode: "visible", children: a.children }, o)),
            (u = sn(u, o, r, null)),
            (u.flags |= 2),
            (a.return = e),
            (u.return = e),
            (a.sibling = u),
            (e.child = a),
            pn(e, t.child, null, r),
            (a = e.child),
            (a.memoizedState = Do(r)),
            (a.childLanes = Uo(t, n, r)),
            (e.memoizedState = Oo),
            Wa(null, a));
    if ((wl(e), Ds(u))) {
      if (((n = u.nextSibling && u.nextSibling.dataset), n)) var E = n.dgst;
      return (
        (n = E),
        n !== "" &&
          ((a = Error(s(419))),
          (a.stack = ""),
          (a.digest = n),
          La({ value: a, source: null, stack: null })),
        Si(t, e, r)
      );
    }
    if ((Jt || dn(t, e, r, !1), (n = (r & t.childLanes) !== 0), Jt || n)) {
      if (Hl.current !== null) return Si(t, e, r);
      if (
        ((n = Bt), n !== null && ((a = gf(n, r)), a !== 0 && a !== o.retryLane))
      )
        throw ((o.retryLane = a), on(t, a), Ee(n, t, a), Ro);
      return (Os(u) || Yi(), Si(t, e, r));
    }
    return Os(u)
      ? ((e.flags |= 192), (e.child = t.child), null)
      : ((t = o.treeContext),
        (wt = Le(u.nextSibling)),
        (It = e),
        (pt = !0),
        (Rl = null),
        (Ye = !1),
        t !== null && gr(e, t),
        (e = jo(e, a.children)),
        (e.flags |= 134221824),
        e);
  }
  function j0(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    (n !== null && (n.lanes |= e), Wu(t.return, e, l));
  }
  function B0(t) {
    for (var e = null; t !== null;) {
      var l = t.alternate;
      (l !== null && ci(l) === null && (e = t), (t = t.sibling));
    }
    return e;
  }
  function Ei(t, e, l, n, a, u) {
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
  function Bo(t) {
    var e = t.child;
    for (t.child = null; e !== null;) {
      var l = e.sibling;
      ((e.sibling = t.child), (t.child = e), (e = l));
    }
  }
  function Ho(t, e, l) {
    var n = e.pendingProps,
      a = n.revealOrder,
      u = n.tail;
    n = n.children;
    var o = ue.current;
    if (e.flags & 128) return (Fa(e, o), null);
    var r = (o & 2) !== 0;
    if (
      (r ? ((o = (o & 1) | 2), (e.flags |= 128)) : (o &= 1),
      Fa(e, o),
      a === "backwards" && t !== null
        ? (Bo(t), $t(t, e, n, l), Bo(t))
        : $t(t, e, n, l),
      (n = pt ? qa : 0),
      !r && t !== null && (t.flags & 128) !== 0)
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
            : ((a = l.sibling), (l.sibling = null), Bo(e)),
          Ei(e, !0, a, null, u, n));
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null;) {
          if (((t = a.alternate), t !== null && ci(t) === null)) {
            e.child = a;
            break;
          }
          ((t = a.sibling), (a.sibling = l), (l = a), (a = t));
        }
        Ei(e, !0, l, null, u, n);
        break;
      case "together":
        Ei(e, !1, null, null, void 0, n);
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        ((l = B0(e.child)),
          l === null
            ? ((a = e.child), (e.child = null))
            : ((a = l.sibling), (l.sibling = null)),
          Ei(e, !1, a, l, u, n));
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
        t = e.child, l = hl(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = hl(t, t.pendingProps)),
          (l.return = e));
      l.sibling = null;
    }
    return e.child;
  }
  function wo(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Pu(t)));
  }
  function $1(t, e, l) {
    switch (e.tag) {
      case 3:
        (Nu(e, e.stateNode.containerInfo),
          Ol(e, Zt, t.memoizedState.cache),
          fn());
        break;
      case 27:
      case 5:
        sc(e);
        break;
      case 4:
        Nu(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ol(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), co(e), null);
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
        if (e.flags & 128) return Ho(t, e, l);
        if (
          ((a = (t.flags & 128) !== 0),
          (n = (l & e.childLanes) !== 0),
          n || (dn(t, e, l, !1), (n = (l & e.childLanes) !== 0)),
          a)
        ) {
          if (n) return Ho(t, e, l);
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
        if (!wo(t, l) && (e.flags & 128) === 0) return ((Jt = !1), $1(t, e, l));
        Jt = (t.flags & 131072) !== 0;
      }
    else ((Jt = !1), pt && (e.flags & 1048576) !== 0 && mr(e, qa, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (((t = vn(e.elementType)), (e.type = t), typeof t == "function"))
            Xc(t)
              ? ((n = Sn(t, n)), (e.tag = 1), (e = O0(null, e, t, n, l)))
              : ((e.tag = 0), (e = Co(null, e, t, n, l)));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === V) {
                ((e.tag = 11), (e = A0(null, e, t, n, l)));
                break t;
              } else if (a === rt) {
                ((e.tag = 14), (e = M0(null, e, t, n, l)));
                break t;
              } else if (a === I) {
                ((e.tag = 10), (e.type = t), (e = H0(null, e, l)));
                break t;
              }
            }
            throw ((e = Mt(t) || t), Error(s(306, e, "")));
          }
        }
        return e;
      case 0:
        return Co(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((n = e.type), (a = Sn(n, e.pendingProps)), O0(t, e, n, a, l));
      case 3:
        t: {
          if ((Nu(e, e.stateNode.containerInfo), t === null))
            throw Error(s(387));
          n = e.pendingProps;
          var u = e.memoizedState;
          ((a = u.element), lo(t, e), Ja(e, n, null, l));
          var o = e.memoizedState;
          if (
            ((n = o.cache),
            Ol(e, Zt, n),
            n !== u.cache && kc(e, [Zt], l, !0),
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
          In(t, e),
          t === null
            ? (l = oh(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : pt || (e.stateNode = Gd(e.type, e.pendingProps, xl.current, e))
            : (e.memoizedState = oh(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          sc(e),
          t === null &&
            pt &&
            ((n = e.stateNode = ah(e.type, e.pendingProps, xl.current)),
            (It = e),
            (Ye = !0),
            (a = wt),
            Kl(e.type) ? ((Us = a), (wt = Le(n.firstChild))) : (wt = a)),
          $t(t, e, e.pendingProps.children, l),
          In(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            pt &&
            ((a = n = wt) &&
              ((n = Xg(n, e.type, e.pendingProps, Ye)),
              n !== null
                ? ((e.stateNode = n),
                  (It = e),
                  (wt = Le(n.firstChild)),
                  (Ye = !1),
                  (a = !0))
                : (a = !1)),
            a || Cl(e)),
          sc(e),
          (a = e.type),
          (u = e.pendingProps),
          (o = t !== null ? t.memoizedProps : null),
          (n = u.children),
          As(a, u) ? (n = null) : o !== null && As(a, o) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((a = fo(t, e, Y1, null, null, l)), (ga._currentValue = a)),
          In(t, e),
          $t(t, e, n, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            pt &&
            ((t = l = wt) &&
              ((l = Qg(l, e.pendingProps, Ye)),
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
        return A0(t, e, e.type, e.pendingProps, l);
      case 7:
        return ((n = e.pendingProps), In(t, e), $t(t, e, n, l), e.child);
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
          hn(e),
          (a = ne(a)),
          (n = n(a)),
          (e.flags |= 1),
          $t(t, e, n, l),
          e.child
        );
      case 14:
        return M0(t, e, e.type, e.pendingProps, l);
      case 15:
        return N0(t, e, e.type, e.pendingProps, l);
      case 19:
        return Ho(t, e, l);
      case 31:
        return J1(t, e, l);
      case 22:
        return _0(t, e, l, e.pendingProps);
      case 24:
        return (
          hn(e),
          (n = ne(Zt)),
          t === null
            ? ((a = Pc()),
              a === null &&
                ((a = Bt),
                (u = Ic()),
                (a.pooledCache = u),
                u.refCount++,
                u !== null && (a.pooledCacheLanes |= l),
                (a = u)),
              (e.memoizedState = { parent: n, cache: a }),
              eo(e),
              Ol(e, Zt, a))
            : ((t.lanes & l) !== 0 && (lo(t, e), Ja(e, null, null, l), Ka()),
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
                  n !== a.cache && kc(e, [Zt], l, !0))),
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
            : pt && ku(e),
          t !== null && t.memoizedProps.name !== n.name
            ? (e.flags |= 4194816)
            : In(t, e),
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
  function Yo(t, e, l, n, a) {
    var u;
    if (
      ((u = (t.mode & 32) !== 0) &&
        (u =
          l === null
            ? dh(e, n)
            : dh(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)),
      u)
    ) {
      if (((t.flags |= 16777216), (a & 335544128) === a))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (pd()) t.flags |= 8192;
        else throw ((yn = ni), to);
    } else t.flags &= -16777217;
  }
  function Y0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !hh(e)))
      if (pd()) t.flags |= 8192;
      else throw ((yn = ni), to);
  }
  function Ti(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? df() : 536870912), (t.lanes |= e), (la |= e)));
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
  function k1(t, e, l) {
    var n = e.pendingProps;
    switch ((Kc(e), e.tag)) {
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
          zn(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (Qn(e)
              ? Sl(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Fc())),
          Yt(e),
          null
        );
      case 26:
        var a = e.type,
          u = e.memoizedState;
        return (
          t === null
            ? (Sl(e),
              u !== null ? (Yt(e), Y0(e, u)) : (Yt(e), Yo(e, a, null, n, l)))
            : u
              ? u !== t.memoizedState
                ? (Sl(e), Yt(e), Y0(e, u))
                : (Yt(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== n && Sl(e),
                Yt(e),
                Yo(e, a, t, n, l)),
          null
        );
      case 27:
        if (
          (_u(e),
          (l = xl.current),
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
            Qn(e) ? vr(e) : ((t = ah(a, n, l)), (e.stateNode = t), Sl(e)));
        }
        return (Yt(e), (e.subtreeFlags &= -33554433), null);
      case 5:
        if ((_u(e), (a = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== n && Sl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(s(166));
            return (Yt(e), (e.subtreeFlags &= -33554433), null);
          }
          if (((u = ke.current), Qn(e))) vr(e);
          else {
            var o = fu(xl.current);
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
          Yo(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && Sl(e);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(s(166));
          if (((t = xl.current), Qn(e))) {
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
          if (((n = Qn(e)), l !== null)) {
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
            ((l = Fc()),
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
          if (((a = Qn(e)), n !== null && n.dehydrated !== null)) {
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
            ((a = Fc()),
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
              Ti(e, e.updateQueue),
              Yt(e),
              null)
        );
      case 4:
        return (
          zn(),
          t === null && bs(e.stateNode.containerInfo),
          (e.flags |= 67108864),
          Yt(e),
          null
        );
      case 10:
        return (vl(e.type), Yt(e), null);
      case 19:
        if ((oo(e), (n = e.memoizedState), n === null)) return (Yt(e), null);
        if (((a = (e.flags & 128) !== 0), (u = n.rendering), u === null))
          if (a) Pa(n, !1);
          else {
            if (Xt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((u = ci(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      Pa(n, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      Ti(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (rr(l, t), (l = l.sibling));
                  return (
                    Fa(e, (ue.current & 1) | 2),
                    pt && ml(e, n.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            n.tail !== null &&
              Te() > ji &&
              ((e.flags |= 128), (a = !0), Pa(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!a)
            if (((t = ci(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (a = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Ti(e, t),
                Pa(n, !0),
                n.tail === null &&
                  n.tailMode !== "collapsed" &&
                  n.tailMode !== "visible" &&
                  !u.alternate &&
                  !pt)
              )
                return (Yt(e), null);
            } else
              2 * Te() - n.renderingStartTime > ji &&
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
            pt && ml(e, n.treeForkCount),
            t
          );
        }
        return (Yt(e), null);
      case 22:
      case 23:
        return (
          _e(e),
          io(),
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
          l !== null && Ti(e, l.retryQueue),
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
  function I1(t, e) {
    switch ((Kc(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          vl(Zt),
          zn(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (_u(e), null);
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
          oo(e),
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
        return (zn(), null);
      case 10:
        return (vl(e.type), null);
      case 22:
      case 23:
        return (
          _e(e),
          io(),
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
    switch ((Kc(e), e.tag)) {
      case 3:
        (vl(Zt), zn());
        break;
      case 26:
      case 27:
      case 5:
        _u(e);
        break;
      case 4:
        zn();
        break;
      case 31:
        e.memoizedState !== null && _e(e);
        break;
      case 13:
        _e(e);
        break;
      case 19:
        oo(e);
        break;
      case 10:
        vl(e.type);
        break;
      case 22:
      case 23:
        (_e(e), io(), t !== null && ee(gn));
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
    } catch (r) {
      Dt(e, e.return, r);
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
              r = o.destroy;
            if (r !== void 0) {
              ((o.destroy = void 0), (a = e));
              var E = l,
                z = r;
              try {
                z();
              } catch (B) {
                Dt(a, E, B);
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (B) {
      Dt(e, e.return, B);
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
              (f(t.child, !1, Gg, o, void 0, void 0), (t.stateNode = o));
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(n)) : (l.current = n);
      }
    } catch (r) {
      Dt(t, e, r);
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
  function xi(t, e) {
    if (
      (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
      t.alternate === null &&
      e !== null
    )
      for (var l = 0; l < e.length; l++) th(t.stateNode, e[l]);
  }
  function V0(t) {
    for (
      var e = t.return;
      e !== null && (Lo(e) && th(t.stateNode, e.stateNode), !qo(e));
    )
      e = e.return;
  }
  function eu(t) {
    for (
      var e = t.return;
      e !== null && (Lo(e) && Vg(t.stateNode, e.stateNode), !qo(e));
    )
      e = e.return;
  }
  function qo(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Lo(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Go(t) {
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
  function Vo(t, e, l) {
    try {
      var n = t.stateNode;
      (xg(n, t.type, l, e), (n[ve] = e));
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
  function Xo(t) {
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
  function Qo(t, e, l, n) {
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
        xi(t, n),
        (_t = !0));
    else if (
      a !== 4 &&
      (a === 27 &&
        (xi(t, n), (n = null), Kl(t.type) && ((l = t.stateNode), (e = null))),
      (t = t.child),
      t !== null)
    )
      for (Qo(t, e, l, n), t = t.sibling; t !== null;)
        (Qo(t, e, l, n), (t = t.sibling));
  }
  function Ai(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((a = t.stateNode),
        e ? l.insertBefore(a, e) : l.appendChild(a),
        xi(t, n),
        (_t = !0));
    else if (
      a !== 4 &&
      (a === 27 && (xi(t, n), (n = null), Kl(t.type) && (l = t.stateNode)),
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
  var Mi = !1,
    ze = null;
  function Z0(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Mi = !0);
  }
  var el = null;
  function K0() {
    var t = el;
    return ((el = null), t);
  }
  var pe = 0;
  function Wn(t, e, l, n, a) {
    return ((pe = 0), J0(t.child, e, l, n, a));
  }
  function J0(t, e, l, n, a) {
    for (var u = !1; t !== null;) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var r = _s(o);
          (n.push(r), r.view && (u = !0));
        } else u || (_s(o).view && (u = !0));
        ((Mi = !0), Kd(o, pe === 0 ? e : e + "_" + pe, l), pe++);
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
            e !== "none" && (Wn(t, l, e, null, !1) || ll(t.child, !1)));
        }
        t = t.sibling;
      }
  }
  function Zo(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode,
        n = t.memoizedProps,
        a = rl(n, l),
        u = dl(n.default, l.paired ? n.share : n.enter);
      u !== "none"
        ? Wn(t, a, u, null, !1)
          ? (Ni(t), l.paired || e || ia(t, n.onEnter))
          : ll(t.child, !1)
        : Ni(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Zo(t, e), (t = t.sibling));
    else Ni(t);
  }
  function Ko(t) {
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
                      (Wn(t, n, u, null, !1)
                        ? ((u = t.stateNode),
                          (a.paired = u),
                          (u.paired = a),
                          ia(t, l.onShare))
                        : ll(t.child, !1)),
                    e.delete(n),
                    e.size === 0)
                  )
                    break;
                }
              }
            }
            Ko(t);
          }
          t = t.sibling;
        }
    }
  }
  function Jo(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps,
        l = rl(e, t.stateNode),
        n = ze !== null ? ze.get(l) : void 0,
        a = dl(e.default, n !== void 0 ? e.share : e.exit);
      (a !== "none" &&
        (Wn(t, l, a, null, !1)
          ? n !== void 0
            ? ((a = t.stateNode),
              (n.paired = a),
              (a.paired = n),
              ze.delete(l),
              ia(t, e.onShare))
            : ia(t, e.onExit)
          : ll(t.child, !1)),
        ze !== null && Ko(t));
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Jo(t), (t = t.sibling));
    else ze !== null && Ko(t);
  }
  function F0(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          l = rl(e, t.stateNode);
        ((e = dl(e.default, e.update)),
          (t.flags &= -5),
          e !== "none" && Wn(t, l, e, (t.memoizedState = []), !1));
      } else (t.subtreeFlags & 33554432) !== 0 && F0(t);
      t = t.sibling;
    }
  }
  function Fo(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && ((e.paired = null), ll(t.child, !1));
          }
          Fo(t);
        }
        t = t.sibling;
      }
  }
  function _i(t) {
    if (t.tag === 30) ((t.stateNode.paired = null), ll(t.child, !1), Fo(t));
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (_i(t), (t = t.sibling));
    else Fo(t);
  }
  function $0(t) {
    for (t = t.child; t !== null;)
      (t.tag === 30
        ? ll(t.child, !1)
        : (t.subtreeFlags & 33554432) !== 0 && $0(t),
        (t = t.sibling));
  }
  function $o(t, e, l, n, a, u, o) {
    for (var r = !1; e !== null;) {
      if (e.tag === 5) {
        var E = e.stateNode;
        if (u !== null && pe < u.length) {
          var z = u[pe],
            B = _s(E);
          (z.view || B.view) && (r = !0);
          var K;
          if ((K = (t.flags & 4) === 0))
            if (B.clip) K = !0;
            else {
              K = z.rect;
              var M = B.rect;
              K =
                K.y !== M.y ||
                K.x !== M.x ||
                K.height !== M.height ||
                K.width !== M.width;
            }
          (K && (t.flags |= 4),
            B.abs
              ? (B = !z.abs)
              : ((z = z.rect),
                (B = B.rect),
                (B = z.height !== B.height || z.width !== B.width)),
            B && (t.flags |= 32));
        } else t.flags |= 32;
        ((t.flags & 4) !== 0 && Kd(E, pe === 0 ? l : l + "_" + pe, a),
          (r && (t.flags & 4) !== 0) ||
            (el === null && (el = []),
            el.push(E, pe === 0 ? n : n + "_" + pe, e.memoizedProps)),
          pe++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          (e.tag === 30 && o
            ? (t.flags |= e.flags & 32)
            : $o(t, e.child, l, n, a, u, o) && (r = !0));
      e = e.sibling;
    }
    return r;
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
        var r = t.child;
        ((pe = 0),
          (a = $o(n, r, a, a, u, o, !1)),
          (t.flags & 4) !== 0 && a && ia(t, l.onUpdate));
      } else (t.subtreeFlags & 33554432) !== 0 && k0(t);
      t = t.sibling;
    }
  }
  var Wt = !1,
    Ct = !1,
    nl = !1,
    ko = !1,
    I0 = typeof WeakSet == "function" ? WeakSet : Set,
    Pt = null,
    al = !1,
    lu = !1,
    zi = !1,
    Io = !1;
  function W1(t, e, l) {
    if (((t = t.containerInfo), (Ts = va), (t = er(t)), Hc(t))) {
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
            var r = 0,
              E = -1,
              z = -1,
              B = 0,
              K = 0,
              M = t,
              U = null;
            e: for (;;) {
              for (
                var lt;
                M !== n || (u !== 0 && M.nodeType !== 3) || (E = r + u),
                  M !== o || (a !== 0 && M.nodeType !== 3) || (z = r + a),
                  M.nodeType === 3 && (r += M.nodeValue.length),
                  (lt = M.firstChild) !== null;
              )
                ((U = M), (M = lt));
              for (;;) {
                if (M === t) break e;
                if (
                  (U === n && ++B === u && (E = r),
                  U === o && ++K === a && (z = r),
                  (lt = M.nextSibling) !== null)
                )
                  break;
                ((M = U), (U = M.parentNode));
              }
              M = lt;
            }
            n = E === -1 || z === -1 ? null : { start: E, end: z };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      xs = { focusedElem: t, selectionRange: n },
        va = !1,
        l = (l & 335544064) === l,
        Pt = e,
        e = l ? 9270 : 1024;
      Pt !== null;
    ) {
      if (((t = Pt), l && ((n = t.deletions), n !== null)))
        for (u = 0; u < n.length; u++) l && Jo(n[u]);
      if (t.alternate === null && (t.flags & 2) !== 0) (l && Z0(t), Ri(l));
      else {
        if (t.tag === 22) {
          if (((n = t.alternate), t.memoizedState !== null)) {
            (n !== null && n.memoizedState === null && l && Jo(n), Ri(l));
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            (l && Z0(t), Ri(l));
            continue;
          }
        }
        ((n = t.child),
          (t.subtreeFlags & e) !== 0 && n !== null
            ? ((n.return = t), (Pt = n))
            : (l && F0(t), Ri(l)));
      }
    }
    ze = null;
  }
  function Ri(t) {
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
            } catch (r) {
              Dt(e, e.return, r);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (((n = e.stateNode.containerInfo), (l = n.nodeType), l === 9))
              Cs(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Cs(n);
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
            a !== "none" && Wn(n, l, a, (n.memoizedState = []), !0));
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
        (ul(t, l), e === null && n & 4 && Go(l), n & 512 && tl(l, l.return));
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
              t !== null && ((l = fg.bind(null, l)), Zg(t, l)))));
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
  function Wo(t, e) {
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
        } catch (E) {
          Dt(t, t.return, E);
        }
        Po(t, e);
        break;
      case 6:
        try {
          ((t.stateNode.nodeValue = e ? "" : t.memoizedProps), (_t = !0));
        } catch (E) {
          Dt(t, t.return, E);
        }
        break;
      case 18:
        try {
          var r = t.stateNode;
          e ? Zd(r, !0) : Zd(t.stateNode, !1);
        } catch (E) {
          Dt(t, t.return, E);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Wo(t, e);
        break;
      default:
        Wo(t, e);
    }
  }
  function Po(t, e) {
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
              l.memoizedState === null && Po(l, n);
              break t;
            default:
              Po(l, n);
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
      t.tag === 5 && ((e = t.stateNode), e !== null && ju(e)),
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
    if (xe && typeof xe.onCommitFiberUnmount == "function")
      try {
        xe.onCommitFiberUnmount(Ma, l);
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
          uh(l.stateNode, l.type, l.memoizedProps),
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
              ya(t))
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
        ya(t);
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
        ya(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
  }
  function P1(t) {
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
  function Ci(t, e) {
    var l = P1(t);
    e.forEach(function (n) {
      if (!l.has(n)) {
        l.add(n);
        var a = rg.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function me(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a],
          o = t,
          r = e,
          E = r;
        t: for (; E !== null;) {
          switch (E.tag) {
            case 27:
              if (Kl(E.type)) {
                ((qt = E.stateNode), (be = !1));
                break t;
              }
              break;
            case 5:
              ((qt = E.stateNode), (be = !1));
              break t;
            case 3:
            case 4:
              ((qt = E.stateNode.containerInfo), (be = !0));
              break t;
          }
          E = E.return;
        }
        if (qt === null) throw Error(s(160));
        (ed(o, r, u),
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
        (me(e, t, l),
          ge(t),
          a & 4 && (ql(3, t, t.return), tu(3, t), ql(5, t, t.return)));
        break;
      case 1:
        (me(e, t, l),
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
          me(e, t, l),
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
                          (u = rh("link", "href", a).get(e + (l.href || "")))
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
                          (u = rh("meta", "content", a).get(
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
              else Wt || ws(u, t.type, t.stateNode);
            else t.stateNode = fh(u, l, t.memoizedProps);
          else
            a !== l
              ? (a === null
                  ? ((e = n.stateNode),
                    e === null || Ct || e.parentNode.removeChild(e))
                  : a.count--,
                l === null
                  ? Wt || ws(u, t.type, t.stateNode)
                  : fh(u, l, t.memoizedProps))
              : l === null &&
                t.stateNode !== null &&
                Vo(t, t.memoizedProps, n.memoizedProps);
        break;
      case 27:
        (me(e, t, l),
          ge(t),
          a & 512 && (Ct || n === null || ie(n, n.return)),
          n !== null && a & 4 && Vo(t, t.memoizedProps, n.memoizedProps));
        break;
      case 5:
        if (
          ((u = nl),
          (nl = !1),
          me(e, t, l),
          (nl = u),
          ge(t),
          a & 512 && (Ct || n === null || ie(n, n.return)),
          t.flags & 32)
        ) {
          e = t.stateNode;
          try {
            (jn(e, ""), (_t = !0));
          } catch (B) {
            Dt(t, t.return, B);
          }
        }
        (a & 4 &&
          t.stateNode != null &&
          ((e = t.memoizedProps), Vo(t, e, n !== null ? n.memoizedProps : e)),
          a & 1024 && (ko = !0));
        break;
      case 6:
        if ((me(e, t, l), ge(t), a & 4)) {
          if (t.stateNode === null) throw Error(s(162));
          ((e = t.memoizedProps), (l = t.stateNode));
          try {
            ((l.nodeValue = e), (_t = !0));
          } catch (B) {
            Dt(t, t.return, B);
          }
        }
        break;
      case 3:
        if (
          ((_t = !1),
          (Zi = null),
          (u = Ze),
          (Ze = ru(e.containerInfo)),
          me(e, t, l),
          (Ze = u),
          ge(t),
          a & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            ya(e.containerInfo);
          } catch (B) {
            Dt(t, t.return, B);
          }
        (ko && ((ko = !1), ud(t)), (_t = !1));
        break;
      case 4:
        ((a = nl),
          (nl = Wt),
          (n = Mf()),
          (u = Ze),
          (Ze = ru(t.stateNode.containerInfo)),
          me(e, t, l),
          ge(t),
          (Ze = u),
          _t && lu && (zi = !0),
          (_t = n),
          (nl = a));
        break;
      case 12:
        (me(e, t, l), ge(t));
        break;
      case 31:
        (me(e, t, l),
          ge(t),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), Ci(t, e))));
        break;
      case 13:
        (me(e, t, l),
          ge(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (Ui = Te()),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), Ci(t, e))));
        break;
      case 22:
        ((u = t.memoizedState !== null),
          (o = n !== null && n.memoizedState !== null));
        var r = Wt,
          E = Ct,
          z = nl;
        ((Wt = r || u),
          (nl = z || u),
          (Ct = E || o),
          me(e, t, l),
          (Ct = E),
          (nl = z),
          (Wt = r),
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
            (!u && nl) || Wo(t, u)),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null &&
              ((l = e.retryQueue),
              l !== null && ((e.retryQueue = null), Ci(t, l)))));
        break;
      case 19:
        (me(e, t, l),
          ge(t),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), Ci(t, e))));
        break;
      case 30:
        (a & 512 && (Ct || n === null || ie(n, n.return)),
          (a = Mf()),
          (u = lu),
          (o = (l & 335544064) === l),
          (r = t.memoizedProps),
          (lu = o && dl(r.default, r.update) !== "none"),
          me(e, t, l),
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
        (me(e, t, l), ge(t));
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
          if (Lo(a)) {
            var u = a.stateNode;
            n === null ? (n = [u]) : n.push(u);
          }
          if (qo(a)) break;
          a = a.return;
        }
        var o = n;
        if (l == null) throw Error(s(160));
        switch (l.tag) {
          case 27:
            var r = l.stateNode,
              E = Xo(t);
            Ai(t, E, r, o);
            break;
          case 5:
            var z = l.stateNode;
            l.flags & 32 && (jn(z, ""), (l.flags &= -33));
            var B = Xo(t);
            Ai(t, B, z, o);
            break;
          case 3:
          case 4:
            var K = l.stateNode.containerInfo,
              M = Xo(t);
            Qo(t, M, K, o);
            break;
          default:
            throw Error(s(161));
        }
      } catch (U) {
        Dt(t, t.return, U);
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
            ((e = e.stateNode), (va = !0), e.reset(), (va = !1)),
          (t = t.sibling));
      }
  }
  function Pn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null;) (id(e, t), (e = e.sibling));
    else k0(e);
  }
  function id(t, e) {
    var l = t.alternate;
    if (l === null) Zo(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (((Io = al = !1), K0(), Pn(e, t), !al && !zi)) {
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
              (Io = !0));
          }
          el = null;
          break;
        case 5:
          Pn(e, t);
          break;
        case 4:
          ((n = al), (al = !1), Pn(e, t), al && (zi = !0), (al = n));
          break;
        case 22:
          t.memoizedState === null &&
            (l.memoizedState !== null ? Zo(t, !1) : Pn(e, t));
          break;
        case 30:
          ((n = al), (a = K0()), (al = !1), Pn(e, t), al && (t.flags |= 4));
          var u = t.memoizedProps,
            o = t.stateNode;
          ((e = rl(u, o)), (o = rl(l.memoizedProps, o)));
          var r = dl(u.default, u.update);
          (r === "none"
            ? (e = !1)
            : ((u = l.memoizedState),
              (l.memoizedState = null),
              (l = t.child),
              (pe = 0),
              (e = $o(t, l, e, o, r, u, !0)),
              pe !== (u === null ? 0 : u.length) && (t.flags |= 32)),
            (t.flags & 4) !== 0 && e
              ? (ia(t, t.memoizedProps.onUpdate), (el = a))
              : a !== null && (a.push.apply(a, el), (el = a)),
            (al = (t.flags & 32) !== 0 ? !0 : n));
          break;
        default:
          Pn(e, t);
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
          (n & 2) !== 0 && uh(l.stateNode, l.type, l.memoizedProps);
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
        r = (l & 1) !== 0;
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
            } catch (B) {
              Dt(n, n.return, B);
            }
          if (((n = u), (a = n.updateQueue), a !== null)) {
            var E = n.stateNode;
            try {
              var z = a.shared.hiddenCallbacks;
              if (z !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < z.length; a++)
                  zr(z[a], E);
            } catch (B) {
              Dt(n, n.return, B);
            }
          }
          (r && o & 64 && L0(u), tl(u, u.return));
          break;
        case 27:
          (l & 2) !== 0 && Q0(u);
        case 5:
          ((u.tag !== 5 && u.tag !== 27) || V0(u),
            Ke(a, u, l),
            r && n === null && o & 4 && Go(u),
            tl(u, u.return));
          break;
        case 6:
          V0(u);
          break;
        case 26:
          ((E = u.stateNode),
            u.memoizedState !== null ||
              E === null ||
              Wt ||
              ws(ru(E.ownerDocument), u.type, E),
            Ke(a, u, l),
            r && n === null && o & 4 && Go(u),
            tl(u, u.return));
          break;
        case 12:
          Ke(a, u, l);
          break;
        case 31:
          (Ke(a, u, l), r && o & 4 && ld(a, u));
          break;
        case 13:
          (Ke(a, u, l), r && o & 4 && nd(a, u));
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
  function ts(t, e) {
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
  function es(t, e) {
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
      _i(e);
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
            Io &&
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
              r = o.id,
              E = o.onPostCommit;
            typeof E == "function" &&
              E(
                r,
                e.alternate === null ? "mount" : "update",
                u.passiveEffectDuration,
                -0,
              );
          } catch (z) {
            Dt(e, e.return, z);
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
          (r = e.alternate),
          e.memoizedState !== null
            ? (a && r !== null && r.memoizedState === null && _i(r),
              o._visibility & 2 ? qe(t, e, l, n) : nu(t, e))
            : (a && r !== null && r.memoizedState !== null && _i(e),
              o._visibility & 2
                ? qe(t, e, l, n)
                : ((o._visibility |= 2),
                  ta(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1))),
          u & 2048 && ts(r, e));
        break;
      case 24:
        (qe(t, e, l, n), u & 2048 && es(e.alternate, e));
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
  function ta(t, e, l, n, a) {
    for (
      a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var u = t,
        o = e,
        r = l,
        E = n,
        z = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          (ta(u, o, r, E, a), tu(8, o));
          break;
        case 23:
          break;
        case 22:
          var B = o.stateNode;
          (o.memoizedState !== null
            ? B._visibility & 2
              ? ta(u, o, r, E, a)
              : nu(u, o)
            : ((B._visibility |= 2), ta(u, o, r, E, a)),
            a && z & 2048 && ts(o.alternate, o));
          break;
        case 24:
          (ta(u, o, r, E, a), a && z & 2048 && es(o.alternate, o));
          break;
        default:
          ta(u, o, r, E, a);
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
            (nu(l, n), a & 2048 && ts(n.alternate, n));
            break;
          case 24:
            (nu(l, n), a & 2048 && es(n.alternate, n));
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
              ? uv(l, Ze, t.memoizedState, t.memoizedProps)
              : ((t = t.stateNode), (e & 335544128) === e && gh(l, t))));
        break;
      case 5:
        (Tn(t, e, l),
          t.flags & En &&
            ((t = t.stateNode), (e & 335544128) === e && gh(l, t)));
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
          ? ((e._visibility &= -3), Oi(t))
          : au(t);
        break;
      default:
        au(t);
    }
  }
  function Oi(t) {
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
          (ql(8, e, e.return), Oi(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Oi(e)));
          break;
        default:
          Oi(e);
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
  var tg = {
      getCacheForType: function (t) {
        var e = ne(Zt),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
      cacheSignal: function () {
        return ne(Zt).controller.signal;
      },
    },
    eg = typeof WeakMap == "function" ? WeakMap : Map,
    Rt = 0,
    Bt = null,
    bt = null,
    Tt = 0,
    Ot = 0,
    Re = null,
    Gl = !1,
    ea = !1,
    ls = !1,
    El = 0,
    Xt = 0,
    Vl = 0,
    xn = 0,
    Di = 0,
    Ce = 0,
    la = 0,
    uu = null,
    Se = null,
    ns = !1,
    Ui = 0,
    dd = 0,
    ji = 1 / 0,
    Bi = null,
    Xl = null,
    Lt = 0,
    Je = null,
    An = null,
    il = 0,
    as = 0,
    us = null,
    hd = null,
    na = null,
    aa = null,
    ua = null,
    iu = 0,
    Hi = null;
  function Oe() {
    return (Rt & 2) !== 0 && Tt !== 0 ? Tt & -Tt : nt.T !== null ? gs() : vf();
  }
  function md() {
    if (Ce === 0)
      if ((Tt & 536870912) === 0 || pt) {
        var t = Cu;
        ((Cu <<= 1), (Cu & 3932160) === 0 && (Cu = 262144), (Ce = t));
      } else Ce = 536870912;
    return ((t = ae.current), t !== null && (t.flags |= 32), Ce);
  }
  function ia(t, e) {
    if (e != null) {
      var l = t.stateNode,
        n = l.ref;
      (n === null && (n = l.ref = Fd(rl(t.memoizedProps, l))),
        aa === null && (aa = []),
        aa.push(e.bind(null, n)));
    }
  }
  function Ee(t, e, l) {
    (((t === Bt && (Ot === 2 || Ot === 9)) || t.cancelPendingCommit !== null) &&
      (ca(t, 0), Ql(t, Tt, Ce, !1)),
      _a(t, l),
      ((Rt & 2) === 0 || t !== Bt) &&
        (t === Bt &&
          ((Rt & 2) === 0 && (xn |= l), Xt === 4 && Ql(t, Tt, Ce, !1)),
        cl(t)));
  }
  function gd(t, e, l) {
    if ((Rt & 6) !== 0) throw Error(s(327));
    var n = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Na(t, e),
      a = n ? ag(t, e) : cs(t, e, !0),
      u = n;
    do {
      if (a === 0) {
        ea && !n && Ql(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), u && !lg(l))) {
          ((a = cs(t, e, !1)), (u = !1));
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
              var r = t;
              a = uu;
              var E = r.current.memoizedState.isDehydrated;
              if (
                (E && (ca(r, o).flags |= 256),
                (o = cs(r, o, !1)),
                o !== 2 && o !== 6)
              ) {
                if (ls && !E) {
                  ((r.errorRecoveryDisabledLanes |= u), (xn |= u), (a = 4));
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
          (ca(t, 0), Ql(t, e, 0, !0));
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
          if ((e & 62914560) === e && ((a = Ui + 300 - Te()), 10 < a)) {
            if ((Ql(n, e, Ce, !Gl), Du(n, 0, !0) !== 0)) break t;
            ((il = e),
              (n.timeoutHandle = Ns(
                vd.bind(
                  null,
                  n,
                  l,
                  Se,
                  Bi,
                  ns,
                  e,
                  Ce,
                  xn,
                  la,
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
          vd(n, l, Se, Bi, ns, e, Ce, xn, la, Gl, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    cl(t);
  }
  function vd(t, e, l, n, a, u, o, r, E, z, B, K, M, U) {
    t.timeoutHandle = -1;
    var lt = e.subtreeFlags,
      ut = (u & 335544064) === u;
    if (
      ((K = null),
      (ut || lt & 8192 || (lt & 16785408) === 16785408) &&
        ((K = {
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
        od(e, u, K),
        ut &&
          ((lt = K),
          (ut = t.containerInfo),
          (ut = (ut.nodeType === 9 ? ut : ut.ownerDocument)
            .__reactViewTransition),
          ut != null &&
            (lt.count++,
            (lt.waitingForViewTransition = !0),
            (lt = mu.bind(lt)),
            ut.finished.then(lt, lt))),
        (lt =
          (u & 62914560) === u
            ? Ui - Te()
            : (u & 4194048) === u
              ? dd - Te()
              : 0),
        (lt = iv(K, lt)),
        lt !== null))
    ) {
      ((il = u),
        (t.cancelPendingCommit = lt(
          Ad.bind(null, t, e, u, l, n, a, o, r, E, z, B, K, null, M, U),
        )),
        Ql(t, u, o, !z));
      return;
    }
    Ad(t, e, u, l, n, a, o, r, E, z, B, K);
  }
  function lg(t) {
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
            if (!Ne(u(), a)) return !1;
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
      (e &= ~Di),
      (e &= ~xn),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      n && (t.warmLanes |= e),
      (n = t.expirationTimes));
    for (var a = e; 0 < a;) {
      var u = 31 - Ae(a),
        o = 1 << u;
      ((n[u] = -1), (a &= ~o));
    }
    l !== 0 && hf(t, l, e);
  }
  function wi() {
    return (Rt & 6) === 0 ? (cu(0), !1) : !0;
  }
  function is() {
    if (bt !== null) {
      if (Ot === 0) var t = bt.return;
      else ((t = bt), (gl = rn = null), mo(t), (Jn = null), (Qa = 0), (t = bt));
      for (; t !== null;) (q0(t.alternate, t), (t = t.return));
      bt = null;
    }
  }
  function ca(t, e) {
    var l = t.timeoutHandle;
    return (
      l !== -1 && ((t.timeoutHandle = -1), Ng(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (il = 0),
      is(),
      (Bt = t),
      (bt = l = hl(t.current, null)),
      (Tt = e),
      (Ot = 0),
      (Re = null),
      (Gl = !1),
      (ea = Na(t, e)),
      (ls = !1),
      (la = Ce = Di = xn = Vl = Xt = 0),
      (Se = uu = null),
      (ns = !1),
      (El = rf(t, e)),
      Zu(),
      l
    );
  }
  function yd(t, e) {
    ((vt = null),
      (nt.H = vi),
      e === Kn || e === li
        ? ((e = Ar()), (Ot = 3))
        : e === to
          ? ((e = Ar()), (Ot = 4))
          : (Ot =
              e === Ro
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (Re = e),
      bt === null && ((Xt = 1), yi(t, Be(e, t.current))));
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
    var t = nt.H;
    return ((nt.H = vi), t === null ? vi : t);
  }
  function Sd() {
    var t = nt.A;
    return ((nt.A = tg), t);
  }
  function Yi() {
    ((Xt = 4),
      Gl || ((Tt & 4194048) !== Tt && ae.current !== null) || (ea = !0),
      ((Vl & 134217727) === 0 && (xn & 134217727) === 0) ||
        Bt === null ||
        Ql(Bt, Tt, Ce, !1));
  }
  function cs(t, e, l) {
    var n = Rt;
    Rt |= 2;
    var a = bd(),
      u = Sd();
    ((Bt !== t || Tt !== e) && ((Bi = null), ca(t, e)), (e = !1));
    var o = Xt;
    t: do
      try {
        if (Ot !== 0 && bt !== null) {
          var r = bt,
            E = Re;
          switch (Ot) {
            case 8:
              (is(), (o = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ae.current === null && (e = !0);
              var z = Ot;
              if (((Ot = 0), (Re = null), oa(t, r, E, z), l && ea)) {
                o = 0;
                break t;
              }
              break;
            default:
              ((z = Ot), (Ot = 0), (Re = null), oa(t, r, E, z));
          }
        }
        (ng(), (o = Xt));
        break;
      } catch (B) {
        yd(t, B);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (gl = rn = null),
      (Rt = n),
      (nt.H = a),
      (nt.A = u),
      bt === null && ((Bt = null), (Tt = 0), Zu()),
      o
    );
  }
  function ng() {
    for (; bt !== null;) Ed(bt);
  }
  function ag(t, e) {
    var l = Rt;
    Rt |= 2;
    var n = bd(),
      a = Sd();
    Bt !== t || Tt !== e
      ? ((Bi = null), (ji = Te() + 500), ca(t, e))
      : (ea = Na(t, e));
    t: do
      try {
        if (Ot !== 0 && bt !== null) {
          e = bt;
          var u = Re;
          e: switch (Ot) {
            case 1:
              ((Ot = 0), (Re = null), oa(t, e, u, 1));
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
                : ((Ot = 0), (Re = null), oa(t, e, u, 7));
              break;
            case 5:
              var o = null;
              switch (bt.tag) {
                case 26:
                  o = bt.memoizedState;
                case 5:
                case 27:
                  var r = bt;
                  if (o ? hh(o) : r.stateNode.complete) {
                    ((Ot = 0), (Re = null));
                    var E = r.sibling;
                    if (E !== null) bt = E;
                    else {
                      var z = r.return;
                      z !== null ? ((bt = z), qi(z)) : (bt = null);
                    }
                    break e;
                  }
              }
              ((Ot = 0), (Re = null), oa(t, e, u, 5));
              break;
            case 6:
              ((Ot = 0), (Re = null), oa(t, e, u, 6));
              break;
            case 8:
              (is(), (Xt = 6));
              break t;
            default:
              throw Error(s(462));
          }
        }
        ug();
        break;
      } catch (B) {
        yd(t, B);
      }
    while (!0);
    return (
      (gl = rn = null),
      (nt.H = n),
      (nt.A = a),
      (Rt = l),
      bt !== null ? 0 : ((Bt = null), (Tt = 0), Zu(), Xt)
    );
  }
  function ug() {
    for (; bt !== null && !Tm();) Ed(bt);
  }
  function Ed(t) {
    var e = w0(t.alternate, t, El);
    ((t.memoizedProps = t.pendingProps), e === null ? qi(t) : (bt = e));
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
        mo(e);
        var n = e;
        n === It &&
          (pt
            ? (Iu(n), n.tag === 5 && n.stateNode != null && (wt = n.stateNode))
            : (Iu(n), (pt = !0)));
      default:
        (q0(l, e), (e = bt = rr(e, El)), (e = w0(l, e, El)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? qi(t) : (bt = e));
  }
  function oa(t, e, l, n) {
    ((gl = rn = null), mo(e), (Jn = null), (Qa = 0));
    var a = e.return;
    try {
      if (K1(t, a, e, l, Tt)) {
        ((Xt = 1), yi(t, Be(l, t.current)), (bt = null));
        return;
      }
    } catch (u) {
      if (a !== null) throw ((bt = a), u);
      ((Xt = 1), yi(t, Be(l, t.current)), (bt = null));
      return;
    }
    e.flags & 32768
      ? (pt || n === 1
          ? (t = !0)
          : ea || (Tt & 536870912) !== 0
            ? (t = !1)
            : ((Gl = t = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = ae.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        xd(e, t))
      : qi(e);
  }
  function qi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        xd(e, Gl);
        return;
      }
      t = e.return;
      var l = k1(e.alternate, e, El);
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
  function xd(t, e) {
    do {
      var l = I1(t.alternate, t);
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
  function Ad(t, e, l, n, a, u, o, r, E, z, B, K) {
    t.cancelPendingCommit = null;
    do Li();
    while (Lt !== 0);
    if ((Rt & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      (t === Bt && ((bt = Bt = null), (Tt = 0)),
        (An = e),
        (Je = t),
        (il = l),
        (us = a),
        (hd = n),
        ig(t, e, l, o, r, E, K));
    }
  }
  function ig(t, e, l, n, a, u, o) {
    var r = e.lanes | e.childLanes;
    if (
      ((as = r),
      (r |= Gc),
      Dm(t, l, r, n, a, u),
      (aa = null),
      (l & 335544064) === l
        ? ((ua = j1(t)), (n = 10262))
        : ((ua = null), (n = 10256)),
      (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0
        ? ((t.callbackNode = null),
          (t.callbackPriority = 0),
          dg(zu, function () {
            return (rs(), null);
          }))
        : ((t.callbackNode = null), (t.callbackPriority = 0)),
      (Mi = !1),
      (n = (e.flags & 13878) !== 0),
      (e.subtreeFlags & 13878) !== 0 || n)
    ) {
      ((n = nt.T), (nt.T = null), (a = ft.p), (ft.p = 2), (u = Rt), (Rt |= 4));
      try {
        W1(t, e, l);
      } finally {
        ((Rt = u), (ft.p = a), (nt.T = n));
      }
    }
    ((Lt = 1),
      Mi
        ? (na = Dg(o, t.containerInfo, ua, os, ss, og, fs, rs, cg))
        : (os(), ss(), fs()));
  }
  function cg(t) {
    if (Lt !== 0) {
      var e = Je.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function og() {
    Lt === 3 && ((Lt = 0), id(An, Je), (Lt = 4));
  }
  function os() {
    if (Lt === 1) {
      Lt = 0;
      var t = Je,
        e = An,
        l = il,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        ((n = nt.T), (nt.T = null));
        var a = ft.p;
        ft.p = 2;
        var u = Rt;
        Rt |= 4;
        try {
          ((lu = zi = !1), ad(e, t, l), (l = xs));
          var o = er(t.containerInfo),
            r = l.focusedElem,
            E = l.selectionRange;
          if (
            o !== r &&
            r &&
            r.ownerDocument &&
            tr(r.ownerDocument.documentElement, r)
          ) {
            if (E !== null && Hc(r)) {
              var z = E.start,
                B = E.end;
              if ((B === void 0 && (B = z), "selectionStart" in r))
                ((r.selectionStart = z),
                  (r.selectionEnd = Math.min(B, r.value.length)));
              else {
                var K = r.ownerDocument || document,
                  M = (K && K.defaultView) || window;
                if (M.getSelection) {
                  var U = M.getSelection(),
                    lt = r.textContent.length,
                    ut = Math.min(E.start, lt),
                    yt = E.end === void 0 ? ut : Math.min(E.end, lt);
                  !U.extend && ut > yt && ((o = yt), (yt = ut), (ut = o));
                  var _ = Pf(r, ut),
                    A = Pf(r, yt);
                  if (
                    _ &&
                    A &&
                    (U.rangeCount !== 1 ||
                      U.anchorNode !== _.node ||
                      U.anchorOffset !== _.offset ||
                      U.focusNode !== A.node ||
                      U.focusOffset !== A.offset)
                  ) {
                    var D = K.createRange();
                    (D.setStart(_.node, _.offset),
                      U.removeAllRanges(),
                      ut > yt
                        ? (U.addRange(D), U.extend(A.node, A.offset))
                        : (D.setEnd(A.node, A.offset), U.addRange(D)));
                  }
                }
              }
            }
            for (K = [], U = r; (U = U.parentNode);)
              U.nodeType === 1 &&
                K.push({ element: U, left: U.scrollLeft, top: U.scrollTop });
            for (
              typeof r.focus == "function" && r.focus(), r = 0;
              r < K.length;
              r++
            ) {
              var Z = K[r];
              ((Z.element.scrollLeft = Z.left), (Z.element.scrollTop = Z.top));
            }
          }
          ((va = !!Ts), (xs = Ts = null));
        } finally {
          ((Rt = u), (ft.p = a), (nt.T = n));
        }
      }
      ((t.current = e), (Lt = 2));
    }
  }
  function ss() {
    if (Lt === 2) {
      Lt = 0;
      var t = Je,
        e = An,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = nt.T), (nt.T = null));
        var n = ft.p;
        ft.p = 2;
        var a = Rt;
        Rt |= 4;
        try {
          W0(t, e.alternate, e);
        } finally {
          ((Rt = a), (ft.p = n), (nt.T = l));
        }
      }
      Lt = 3;
    }
  }
  function fs() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0;
      var t = na;
      ((na = null), xm());
      var e = Je,
        l = An,
        n = il,
        a = hd,
        u = (n & 335544064) === n ? 10262 : 10256;
      if (
        ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
          ? (Lt = 5)
          : ((Lt = 0), (An = Je = null), Md(e, e.pendingLanes)),
        (u = e.pendingLanes),
        u === 0 && (Xl = null),
        pc(n),
        (l = l.stateNode),
        xe && typeof xe.onCommitFiberRoot == "function")
      )
        try {
          xe.onCommitFiberRoot(Ma, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((l = nt.T), (u = ft.p), (ft.p = 2), (nt.T = null));
        try {
          for (var o = e.onRecoverableError, r = 0; r < a.length; r++) {
            var E = a[r];
            o(E.value, { componentStack: E.stack });
          }
        } finally {
          ((nt.T = l), (ft.p = u));
        }
      }
      if (
        ((a = aa),
        (o = ua),
        (ua = null),
        a !== null && ((aa = null), o === null && (o = []), t !== null))
      )
        for (E = 0; E < a.length; E++)
          ((l = (0, a[E])(o)), l !== void 0 && t.finished.finally(l));
      ((il & 3) !== 0 && Li(),
        cl(e),
        (u = e.pendingLanes),
        (n & 261930) !== 0 && (u & 42) !== 0
          ? e === Hi
            ? iu++
            : ((iu = 0), (Hi = e))
          : ((iu = 0), (Hi = null)),
        cu(0));
    }
  }
  function Md(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ga(e)));
  }
  function Li() {
    return (
      na !== null && (na.skipTransition(), (na = null)),
      os(),
      ss(),
      fs(),
      rs()
    );
  }
  function rs() {
    if (Lt !== 5) return !1;
    var t = Je,
      e = as;
    as = 0;
    var l = pc(il),
      n = nt.T,
      a = ft.p;
    try {
      ((ft.p = 32 > l ? 32 : l), (nt.T = null), (l = us), (us = null));
      var u = Je,
        o = il;
      if (((Lt = 0), (An = Je = null), (il = 0), (Rt & 6) !== 0))
        throw Error(s(331));
      var r = Rt;
      if (
        ((Rt |= 4),
        fd(u.current),
        cd(u, u.current, o, l),
        (Rt = r),
        cu(0, !1),
        xe && typeof xe.onPostCommitFiberRoot == "function")
      )
        try {
          xe.onPostCommitFiberRoot(Ma, u);
        } catch {}
      return !0;
    } finally {
      ((ft.p = a), (nt.T = n), Md(t, e));
    }
  }
  function Nd(t, e, l) {
    ((e = Be(l, e)),
      (e = zo(t.stateNode, e, 2)),
      (t = Bl(t, e, 2)),
      t !== null && (_a(t, 2), cl(t)));
  }
  function Dt(t, e, l) {
    if (t.tag === 3) Nd(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Nd(e, t, l);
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
              n !== null && (x0(l, n, e, t), _a(n, 2), cl(n)));
            break;
          }
        }
        e = e.return;
      }
  }
  function ds(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new eg();
      var a = new Set();
      n.set(e, a);
    } else ((a = n.get(e)), a === void 0 && ((a = new Set()), n.set(e, a)));
    a.has(l) ||
      ((ls = !0), a.add(l), (t = sg.bind(null, t, e, l)), e.then(t, t));
  }
  function sg(t, e, l) {
    var n = t.pingCache;
    (n !== null && n.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      Bt === t &&
        (Tt & l) === l &&
        ((Xt === 4 ||
          (Xt === 3 && (Tt & 62914560) === Tt && 300 > Te() - Ui)) &&
        (Rt & 2) === 0
          ? ca(t, 0)
          : (Di |= l),
        la === Tt && (la = 0)),
      cl(t));
  }
  function _d(t, e) {
    (e === 0 && (e = df()), (t = on(t, e)), t !== null && (_a(t, e), cl(t)));
  }
  function fg(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), _d(t, l));
  }
  function rg(t, e) {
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
  function dg(t, e) {
    return mc(t, e);
  }
  var sa = null,
    fa = null,
    hs = !1,
    Gi = !1,
    ms = !1,
    Zl = 0;
  function cl(t) {
    (t !== fa &&
      t.next === null &&
      (fa === null ? (sa = fa = t) : (fa = fa.next = t)),
      (Gi = !0),
      hs || ((hs = !0), mg()));
  }
  function cu(t, e) {
    if (!ms && Gi) {
      ms = !0;
      do
        for (var l = !1, n = sa; n !== null;) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var u = 0;
            else {
              var o = n.suspendedLanes,
                r = n.pingedLanes;
              ((u = (1 << (31 - Ae(42 | t) + 1)) - 1),
                (u &= a & ~(o & ~r)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((l = !0), Od(n, u));
          } else
            ((u = Tt),
              (u = Du(
                n,
                n === Bt ? u : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Na(n, u) || ((l = !0), Od(n, u)));
          n = n.next;
        }
      while (l);
      ms = !1;
    }
  }
  function hg() {
    zd();
  }
  function zd() {
    Gi = hs = !1;
    var t = 0;
    Zl !== 0 && Mg() && (t = Zl);
    for (var e = Te(), l = null, n = sa; n !== null;) {
      var a = n.next,
        u = Rd(n, e);
      (u === 0
        ? ((n.next = null),
          l === null ? (sa = a) : (l.next = a),
          a === null && (fa = l))
        : ((l = n), (t !== 0 || (u & 3) !== 0) && (Gi = !0)),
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
      var o = 31 - Ae(u),
        r = 1 << o,
        E = a[o];
      (E === -1
        ? ((r & l) === 0 || (r & n) !== 0) && (a[o] = Om(r, e))
        : E <= e && (t.expiredLanes |= r),
        (u &= ~r));
    }
    if (
      ((e = Bt),
      (l = Tt),
      (l = Du(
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
        n !== null && n !== null && gc(n),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Na(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((n !== null && gc(n), pc(l))) {
        case 2:
        case 8:
          l = sf;
          break;
        case 32:
          l = zu;
          break;
        case 268435456:
          l = ff;
          break;
        default:
          l = zu;
      }
      return (
        (n = Cd.bind(null, t)),
        (l = mc(l, n)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      n !== null && n !== null && gc(n),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function Cd(t, e) {
    if (Lt !== 0 && Lt !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if (Li() && t.callbackNode !== l) return null;
    var n = Tt;
    return (
      (n = Du(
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
    if (Li()) return null;
    gd(t, e, !0);
  }
  function mg() {
    _g(function () {
      (Rt & 6) !== 0 ? mc(of, hg) : zd();
    });
  }
  function gs() {
    if (Zl === 0) {
      var t = mn;
      (t === 0 && ((t = Ru), (Ru <<= 1), (Ru & 261888) === 0 && (Ru = 256)),
        (Zl = t));
    }
    return Zl;
  }
  function Dd(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : wu(t);
  }
  function gg(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var u = Dd((a[ve] || null).action),
        o = n.submitter;
      o &&
        ((e = (e = o[ve] || null)
          ? Dd(e.formAction)
          : o.getAttribute("formAction")),
        e !== null && ((u = e), (o = null)));
      var r = new Gu("action", "action", null, n, a);
      t.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (Zl !== 0) {
                  var E = new FormData(a, o);
                  xo(
                    l,
                    { pending: !0, data: E, method: a.method, action: u },
                    null,
                    E,
                  );
                }
              } else
                typeof u == "function" &&
                  (r.preventDefault(),
                  (E = new FormData(a, o)),
                  xo(
                    l,
                    { pending: !0, data: E, method: a.method, action: u },
                    u,
                    E,
                  ));
            },
            currentTarget: a,
          },
        ],
      });
    }
  }
  for (var vs = 0; vs < Lc.length; vs++) {
    var ys = Lc[vs],
      vg = ys.toLowerCase(),
      yg = ys[0].toUpperCase() + ys.slice(1);
    Xe(vg, "on" + yg);
  }
  (Xe(ar, "onAnimationEnd"),
    Xe(ur, "onAnimationIteration"),
    Xe(ir, "onAnimationStart"),
    Xe("dblclick", "onDoubleClick"),
    Xe("focusin", "onFocus"),
    Xe("focusout", "onBlur"),
    Xe(N1, "onTransitionRun"),
    Xe(_1, "onTransitionStart"),
    Xe(z1, "onTransitionCancel"),
    Xe(cr, "onTransitionEnd"),
    Dn("onMouseEnter", ["mouseout", "mouseover"]),
    Dn("onMouseLeave", ["mouseout", "mouseover"]),
    Dn("onPointerEnter", ["pointerout", "pointerover"]),
    Dn("onPointerLeave", ["pointerout", "pointerover"]),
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
    pg = new Set(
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
            var r = n[o],
              E = r.instance,
              z = r.currentTarget;
            if (((r = r.listener), E !== u && a.isPropagationStopped()))
              break t;
            ((u = r), (a.currentTarget = z));
            try {
              u(a);
            } catch (B) {
              Qu(B);
            }
            ((a.currentTarget = null), (u = E));
          }
        else
          for (o = 0; o < n.length; o++) {
            if (
              ((r = n[o]),
              (E = r.instance),
              (z = r.currentTarget),
              (r = r.listener),
              E !== u && a.isPropagationStopped())
            )
              break t;
            ((u = r), (a.currentTarget = z));
            try {
              u(a);
            } catch (B) {
              Qu(B);
            }
            ((a.currentTarget = null), (u = E));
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
  function ps(t, e, l) {
    var n = 0;
    (e && (n |= 4), jd(l, t, n, e));
  }
  var Vi = "_reactListening" + Math.random().toString(36).slice(2);
  function bs(t) {
    if (!t[Vi]) {
      ((t[Vi] = !0),
        Ef.forEach(function (l) {
          l !== "selectionchange" && (pg.has(l) || ps(l, !1, t), ps(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Vi] || ((e[Vi] = !0), ps("selectionchange", !1, e));
    }
  }
  function jd(t, e, l, n) {
    switch (xh(e)) {
      case 2:
        var a = fv;
        break;
      case 8:
        a = rv;
        break;
      default:
        a = qs;
    }
    ((l = a.bind(null, e, l, t)),
      (a = void 0),
      !Nc ||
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
  function Ss(t, e, l, n, a) {
    var u = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (;;) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var r = n.stateNode.containerInfo;
          if (r === a) break;
          if (o === 4)
            for (o = n.return; o !== null;) {
              var E = o.tag;
              if ((E === 3 || E === 4) && o.stateNode.containerInfo === a)
                return;
              o = o.return;
            }
          for (; r !== null;) {
            if (((o = nn(r)), o === null)) return;
            if (((E = o.tag), E === 5 || E === 6 || E === 26 || E === 27)) {
              n = u = o;
              continue t;
            }
            r = r.parentNode;
          }
        }
        n = n.return;
      }
    jf(function () {
      var z = u,
        B = Ac(l),
        K = [];
      t: {
        var M = or.get(t);
        if (M !== void 0) {
          var U = Gu,
            lt = t;
          switch (t) {
            case "keypress":
              if (qu(l) === 0) break t;
            case "keydown":
            case "keyup":
              U = l1;
              break;
            case "focusin":
              ((lt = "focus"), (U = Cc));
              break;
            case "focusout":
              ((lt = "blur"), (U = Cc));
              break;
            case "beforeblur":
            case "afterblur":
              U = Cc;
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
              U = wf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = Qm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = c1;
              break;
            case ar:
            case ur:
            case ir:
              U = Jm;
              break;
            case cr:
              U = s1;
              break;
            case "scroll":
            case "scrollend":
              U = Vm;
              break;
            case "wheel":
              U = r1;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = $m;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = qf;
              break;
            case "submit":
              U = u1;
              break;
            case "toggle":
            case "beforetoggle":
              U = h1;
          }
          var ut = (e & 4) !== 0,
            yt = !ut && (t === "scroll" || t === "scrollend"),
            _ = ut ? (M !== null ? M + "Capture" : null) : M;
          ut = [];
          for (var A = z, D; A !== null;) {
            var Z = A;
            if (
              ((D = Z.stateNode),
              (Z = Z.tag),
              (Z !== 5 && Z !== 26 && Z !== 27) ||
                D === null ||
                _ === null ||
                ((Z = Ca(A, _)), Z != null && ut.push(su(A, Z, D))),
              yt)
            )
              break;
            A = A.return;
          }
          0 < ut.length &&
            ((M = new U(M, lt, null, l, B)),
            K.push({ event: M, listeners: ut }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((U = t === "mouseover" || t === "pointerover"),
            (M = t === "mouseout" || t === "pointerout"),
            U &&
              l !== xc &&
              (lt = l.relatedTarget || l.fromElement) &&
              (nn(lt) || lt[Rn]))
          )
            break t;
          (M || U) &&
            ((lt =
              B.window === B
                ? B
                : (U = B.ownerDocument)
                  ? U.defaultView || U.parentWindow
                  : window),
            M
              ? ((U = l.relatedTarget || l.toElement),
                (M = z),
                (U = U ? nn(U) : null),
                U !== null &&
                  ((yt = g(U)),
                  (ut = U.tag),
                  U !== yt || (ut !== 5 && ut !== 27 && ut !== 6)) &&
                  (U = null))
              : ((M = null), (U = z)),
            M !== U &&
              ((ut = wf),
              (Z = "onMouseLeave"),
              (_ = "onMouseEnter"),
              (A = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((ut = qf),
                (Z = "onPointerLeave"),
                (_ = "onPointerEnter"),
                (A = "pointer")),
              (yt = M == null ? lt : Ra(M)),
              (D = U == null ? lt : Ra(U)),
              (lt = new ut(Z, A + "leave", M, l, B)),
              (lt.target = yt),
              (lt.relatedTarget = D),
              (Z = null),
              nn(B) === z &&
                ((ut = new ut(_, A + "enter", U, l, B)),
                (ut.target = D),
                (ut.relatedTarget = yt),
                (Z = ut)),
              (yt = Z),
              (ut = M && U ? Q(M, U, bg) : null),
              M !== null && Bd(K, lt, M, ut, !1),
              U !== null && yt !== null && Bd(K, yt, U, ut, !0)));
        }
        t: {
          if (
            ((M = z ? Ra(z) : window),
            (U = M.nodeName && M.nodeName.toLowerCase()),
            U === "select" || (U === "input" && M.type === "file"))
          )
            var at = Jf;
          else if (Zf(M))
            if (Ff) at = x1;
            else {
              at = E1;
              var xt = S1;
            }
          else
            ((U = M.nodeName),
              !U ||
              U.toLowerCase() !== "input" ||
              (M.type !== "checkbox" && M.type !== "radio")
                ? z && Tc(z.elementType) && (at = Jf)
                : (at = T1));
          if (at && (at = at(t, z))) {
            Kf(K, at, l, B);
            break t;
          }
          xt && xt(t, M, z);
        }
        switch (((xt = z ? Ra(z) : window), t)) {
          case "focusin":
            (Zf(xt) || xt.contentEditable === "true") &&
              ((Yn = xt), (wc = z), (Ya = null));
            break;
          case "focusout":
            Ya = wc = Yn = null;
            break;
          case "mousedown":
            Yc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Yc = !1), lr(K, l, B));
            break;
          case "selectionchange":
            if (M1) break;
          case "keydown":
          case "keyup":
            lr(K, l, B);
        }
        var st;
        if (Dc)
          t: {
            switch (t) {
              case "compositionstart":
                var ht = "onCompositionStart";
                break t;
              case "compositionend":
                ht = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ht = "onCompositionUpdate";
                break t;
            }
            ht = void 0;
          }
        else
          wn
            ? Xf(t, l) && (ht = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (ht = "onCompositionStart");
        (ht &&
          (Lf &&
            l.locale !== "ko" &&
            (wn || ht !== "onCompositionStart"
              ? ht === "onCompositionEnd" && wn && (st = Bf())
              : ((Nl = B),
                (_c = "value" in Nl ? Nl.value : Nl.textContent),
                (wn = !0))),
          (xt = Xi(z, ht)),
          0 < xt.length &&
            ((ht = new Yf(ht, t, null, l, B)),
            K.push({ event: ht, listeners: xt }),
            st
              ? (ht.data = st)
              : ((st = Qf(l)), st !== null && (ht.data = st)))),
          (st = g1 ? v1(t, l) : y1(t, l)) &&
            ((ht = Xi(z, "onBeforeInput")),
            0 < ht.length &&
              ((xt = new Yf("onBeforeInput", "beforeinput", null, l, B)),
              K.push({ event: xt, listeners: ht }),
              (xt.data = st))),
          gg(K, t, z, l, B));
      }
      Ud(K, e);
    });
  }
  function su(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function Xi(t, e) {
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
  function bg(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Bd(t, e, l, n, a) {
    for (var u = e._reactName, o = []; l !== null && l !== n;) {
      var r = l,
        E = r.alternate,
        z = r.stateNode;
      if (((r = r.tag), E !== null && E === n)) break;
      ((r !== 5 && r !== 26 && r !== 27) ||
        z === null ||
        ((E = z),
        a
          ? ((z = Ca(l, u)), z != null && o.unshift(su(l, z, E)))
          : a || ((z = Ca(l, u)), z != null && o.push(su(l, z, E)))),
        (l = l.return));
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var Sg = /\r\n?/g,
    Eg = /\u0000|\uFFFD/g;
  function Hd(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Sg,
        `
`,
      )
      .replace(Eg, "");
  }
  function wd(t, e) {
    return ((e = Hd(e)), Hd(t) === e);
  }
  function Ut(t, e, l, n, a, u) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || (e === "textarea" && n === "") || jn(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && jn(t, "" + n);
        else return;
        break;
      case "className":
        Hu(t, "class", n);
        break;
      case "tabIndex":
        Hu(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Hu(t, l, n);
        break;
      case "style":
        Df(t, n, u);
        return;
      case "data":
        if (e !== "object") {
          Hu(t, "data", n);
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
        ((n = wu(n)), t.setAttribute(l, n));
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
        ((n = wu(n)), t.setAttribute(l, n));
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
        ((l = wu(n)),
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
        (St("beforetoggle", t), St("toggle", t), Bu(t, "popover", n));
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
        Bu(t, "is", n);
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
          ((l = Lm.get(l) || l), Bu(t, l, n));
        else return;
    }
    _t = !0;
  }
  function Es(t, e, l, n, a, u) {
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
        if (typeof n == "string") jn(t, n);
        else if (typeof n == "number" || typeof n == "bigint") jn(t, "" + n);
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
                  : Bu(t, l, n));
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
        var r = (u = o = a = null),
          E = null,
          z = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var B = l[n];
            if (B != null)
              switch (n) {
                case "name":
                  a = B;
                  break;
                case "type":
                  o = B;
                  break;
                case "checked":
                  E = B;
                  break;
                case "defaultChecked":
                  z = B;
                  break;
                case "value":
                  u = B;
                  break;
                case "defaultValue":
                  r = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null) throw Error(s(137, e));
                  break;
                default:
                  Ut(t, e, n, B, l, null);
              }
          }
        zf(t, u, r, E, z, o, a, !1);
        return;
      case "select":
        (St("invalid", t), (n = o = u = null));
        for (a in l)
          if (l.hasOwnProperty(a) && ((r = l[a]), r != null))
            switch (a) {
              case "value":
                u = r;
                break;
              case "defaultValue":
                o = r;
                break;
              case "multiple":
                n = r;
              default:
                Ut(t, e, a, r, l, null);
            }
        ((e = u),
          (l = o),
          (t.multiple = !!n),
          e != null ? Un(t, !!n, e, !1) : l != null && Un(t, !!n, l, !0));
        return;
      case "textarea":
        (St("invalid", t), (u = a = n = null));
        for (o in l)
          if (l.hasOwnProperty(o) && ((r = l[o]), r != null))
            switch (o) {
              case "value":
                n = r;
                break;
              case "defaultValue":
                a = r;
                break;
              case "children":
                u = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(s(91));
                break;
              default:
                Ut(t, e, o, r, l, null);
            }
        Cf(t, n, a, u);
        return;
      case "option":
        for (E in l)
          l.hasOwnProperty(E) &&
            ((n = l[E]), n != null) &&
            (E === "selected"
              ? (t.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : Ut(t, e, E, n, l, null));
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
        for (z in l)
          if (l.hasOwnProperty(z) && ((n = l[z]), n != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, e));
              default:
                Ut(t, e, z, n, l, null);
            }
        return;
      default:
        if (Tc(e)) {
          for (B in l)
            l.hasOwnProperty(B) &&
              ((n = l[B]), n !== void 0 && Es(t, e, B, n, l, void 0));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && ((n = l[r]), n != null && Ut(t, e, r, n, l, null));
  }
  var Tg = {};
  function xg(t, e, l, n) {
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
          r = null,
          E = null,
          z = null,
          B = null;
        for (U in l) {
          var K = l[U];
          if (l.hasOwnProperty(U) && K != null)
            switch (U) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = K;
              default:
                n.hasOwnProperty(U) || Ut(t, e, U, null, n, K);
            }
        }
        for (var M in n) {
          var U = n[M];
          if (((K = l[M]), n.hasOwnProperty(M) && (U != null || K != null)))
            switch (M) {
              case "type":
                (U !== K && (_t = !0), (u = U));
                break;
              case "name":
                (U !== K && (_t = !0), (a = U));
                break;
              case "checked":
                (U !== K && (_t = !0), (z = U));
                break;
              case "defaultChecked":
                (U !== K && (_t = !0), (B = U));
                break;
              case "value":
                (U !== K && (_t = !0), (o = U));
                break;
              case "defaultValue":
                (U !== K && (_t = !0), (r = U));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null) throw Error(s(137, e));
                break;
              default:
                U !== K && Ut(t, e, M, U, n, K);
            }
        }
        Sc(t, o, r, E, z, B, u, a);
        return;
      case "select":
        U = o = r = M = null;
        for (u in l)
          if (((E = l[u]), l.hasOwnProperty(u) && E != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                U = E;
              default:
                n.hasOwnProperty(u) || Ut(t, e, u, null, n, E);
            }
        for (a in n)
          if (
            ((u = n[a]),
            (E = l[a]),
            n.hasOwnProperty(a) && (u != null || E != null))
          )
            switch (a) {
              case "value":
                (u !== E && (_t = !0), (M = u));
                break;
              case "defaultValue":
                (u !== E && (_t = !0), (r = u));
                break;
              case "multiple":
                (u !== E && (_t = !0), (o = u));
              default:
                u !== E && Ut(t, e, a, u, n, E);
            }
        ((e = r),
          (l = o),
          (n = U),
          M != null
            ? Un(t, !!l, M, !1)
            : !!n != !!l &&
              (e != null ? Un(t, !!l, e, !0) : Un(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        U = M = null;
        for (r in l)
          if (
            ((a = l[r]),
            l.hasOwnProperty(r) && a != null && !n.hasOwnProperty(r))
          )
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ut(t, e, r, null, n, a);
            }
        for (o in n)
          if (
            ((a = n[o]),
            (u = l[o]),
            n.hasOwnProperty(o) && (a != null || u != null))
          )
            switch (o) {
              case "value":
                (a !== u && (_t = !0), (M = a));
                break;
              case "defaultValue":
                (a !== u && (_t = !0), (U = a));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(s(91));
                break;
              default:
                a !== u && Ut(t, e, o, a, n, u);
            }
        Rf(t, M, U);
        return;
      case "option":
        for (var lt in l)
          ((M = l[lt]),
            l.hasOwnProperty(lt) &&
              M != null &&
              !n.hasOwnProperty(lt) &&
              (lt === "selected"
                ? (t.selected = !1)
                : Ut(t, e, lt, null, n, M)));
        for (E in n)
          ((M = n[E]),
            (U = l[E]),
            n.hasOwnProperty(E) &&
              M !== U &&
              (M != null || U != null) &&
              (E === "selected"
                ? (M !== U && (_t = !0),
                  (t.selected =
                    M && typeof M != "function" && typeof M != "symbol"))
                : Ut(t, e, E, M, n, U)));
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
        for (var ut in l)
          ((M = l[ut]),
            l.hasOwnProperty(ut) &&
              M != null &&
              !n.hasOwnProperty(ut) &&
              Ut(t, e, ut, null, n, M));
        for (z in n)
          if (
            ((M = n[z]),
            (U = l[z]),
            n.hasOwnProperty(z) && M !== U && (M != null || U != null))
          )
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null) throw Error(s(137, e));
                break;
              default:
                Ut(t, e, z, M, n, U);
            }
        return;
      default:
        if (Tc(e)) {
          for (var yt in l)
            ((M = l[yt]),
              l.hasOwnProperty(yt) &&
                M !== void 0 &&
                !n.hasOwnProperty(yt) &&
                Es(t, e, yt, void 0, n, M));
          for (B in n)
            ((M = n[B]),
              (U = l[B]),
              !n.hasOwnProperty(B) ||
                M === U ||
                (M === void 0 && U === void 0) ||
                Es(t, e, B, M, n, U));
          return;
        }
    }
    for (var _ in l)
      ((M = l[_]),
        l.hasOwnProperty(_) &&
          M != null &&
          !n.hasOwnProperty(_) &&
          Ut(t, e, _, null, n, M));
    for (K in n)
      ((M = n[K]),
        (U = l[K]),
        !n.hasOwnProperty(K) ||
          M === U ||
          (M == null && U == null) ||
          Ut(t, e, K, M, n, U));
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
  function Ag() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0;
        n < l.length;
        n++
      ) {
        var a = l[n],
          u = a.transferSize,
          o = a.initiatorType,
          r = a.duration;
        if (u && r && Yd(o)) {
          for (o = 0, r = a.responseEnd, n += 1; n < l.length; n++) {
            var E = l[n],
              z = E.startTime;
            if (z > r) break;
            var B = E.transferSize,
              K = E.initiatorType;
            B &&
              Yd(K) &&
              ((E = E.responseEnd), (o += B * (E < r ? 1 : (r - z) / (E - z))));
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
  var Ts = null,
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
  function As(t, e) {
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
  function Mg() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Ms
        ? !1
        : ((Ms = t), !0)
      : ((Ms = null), !1);
  }
  var Ns = typeof setTimeout == "function" ? setTimeout : void 0,
    Ng = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Vd = typeof Promise == "function" ? Promise : void 0,
    Xd =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ns,
    _g =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Vd < "u"
          ? function (t) {
              return Vd.resolve(null).then(t).catch(zg);
            }
          : Ns;
  function zg(t) {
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
            (t.removeChild(a), ya(e));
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
        else if (l === "html") js(t.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = t.ownerDocument.head), js(l));
          for (var u = l.firstChild; u;) {
            var o = u.nextSibling,
              r = u.nodeName;
            (u[za] ||
              r === "SCRIPT" ||
              r === "STYLE" ||
              (r === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(u),
              (u = o));
          }
        } else l === "body" && js(t.ownerDocument.body);
      l = a;
    } while (l);
    ya(e);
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
  function Rg(t, e, l) {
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
  function _s(t) {
    var e = t.getBoundingClientRect(),
      l = getComputedStyle(t);
    return Rg(e, l, t);
  }
  function Cg(t) {
    return t.documentElement.clientHeight;
  }
  function Og(t) {
    (this.addEventListener("load", t), this.addEventListener("error", t));
  }
  function Dg(t, e, l, n, a, u, o, r, E) {
    var z = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var B = z.startViewTransition({
        update: function () {
          var M = z.defaultView,
            U = M.navigation && M.navigation.transition,
            lt = z.fonts.status;
          n();
          var ut = [];
          if (
            (lt === "loaded" &&
              (Cg(z), z.fonts.status === "loading" && ut.push(z.fonts.ready)),
            (lt = ut.length),
            t !== null)
          )
            for (var yt = t.suspenseyImages, _ = 0, A = 0; A < yt.length; A++) {
              var D = yt[A];
              if (!D.complete) {
                var Z = D.getBoundingClientRect();
                if (
                  0 < Z.bottom &&
                  0 < Z.right &&
                  Z.top < M.innerHeight &&
                  Z.left < M.innerWidth
                ) {
                  if (((_ += mh(D)), _ > Ki)) {
                    ut.length = lt;
                    break;
                  }
                  ((D = new Promise(Og.bind(D))), ut.push(D));
                }
              }
            }
          if (0 < ut.length)
            return (
              (M = Promise.race([
                Promise.all(ut),
                new Promise(function (at) {
                  return setTimeout(at, 500);
                }),
              ]).then(a, a)),
              (U ? Promise.allSettled([U.finished, M]) : M).then(u, u)
            );
          if ((a(), U)) return U.finished.then(u, u);
          u();
        },
        types: l,
      });
      z.__reactViewTransition = B;
      var K = [];
      return (
        B.ready.then(
          function () {
            for (
              var M = z.documentElement.getAnimations({ subtree: !0 }), U = 0;
              U < M.length;
              U++
            ) {
              var lt = M[U],
                ut = lt.effect,
                yt = ut.pseudoElement;
              if (yt != null && yt.startsWith("::view-transition")) {
                (K.push(lt), (lt = ut.getKeyframes()));
                for (var _ = (yt = void 0), A = !0, D = 0; D < lt.length; D++) {
                  var Z = lt[D],
                    at = Z.width;
                  if (yt === void 0) yt = at;
                  else if (yt !== at) {
                    A = !1;
                    break;
                  }
                  if (((at = Z.height), _ === void 0)) _ = at;
                  else if (_ !== at) {
                    A = !1;
                    break;
                  }
                  (delete Z.width,
                    delete Z.height,
                    Z.transform === "none" && delete Z.transform);
                }
                A &&
                  yt !== void 0 &&
                  _ !== void 0 &&
                  (ut.setKeyframes(lt),
                  (A = getComputedStyle(ut.target, ut.pseudoElement)),
                  A.width !== yt || A.height !== _) &&
                  ((A = lt[0]),
                  (A.width = yt),
                  (A.height = _),
                  (A = lt[lt.length - 1]),
                  (A.width = yt),
                  (A.height = _),
                  ut.setKeyframes(lt));
              }
            }
            o();
          },
          function (M) {
            z.__reactViewTransition === B && (z.__reactViewTransition = null);
            try {
              (typeof M == "object" &&
                M !== null &&
                M.name === "InvalidStateError" &&
                (M.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  M.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  M.message ===
                    "Skipping view transition because viewport size changed." ||
                  M.message ===
                    "Transition was aborted because of invalid state") &&
                (M = null),
                M !== null && E(M));
            } finally {
              (n(), a(), o());
            }
          },
        ),
        B.finished.finally(function () {
          for (var M = 0; M < K.length; M++) K[M].cancel();
          (z.__reactViewTransition === B && (z.__reactViewTransition = null),
            r());
        }),
        B
      );
    } catch {
      return (n(), a(), o(), null);
    }
  }
  function Mn(t, e) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + t + "(" + e + ")"));
  }
  ((Mn.prototype.animate = function (t, e) {
    return (
      (e = typeof e == "number" ? { duration: e } : w({}, e)),
      (e.pseudoElement = this._selector),
      this._scope.animate(t, e)
    );
  }),
    (Mn.prototype.getAnimations = function () {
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
    (Mn.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function Fd(t) {
    return {
      name: t,
      group: new Mn("group", t),
      imagePair: new Mn("image-pair", t),
      old: new Mn("old", t),
      new: new Mn("new", t),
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
          r = e;
        (l != null &&
          typeof l != "boolean" &&
          l.once === !0 &&
          (r = function (E) {
            (o.removeEventListener(t, e, l),
              typeof e == "function" ? e.call(this, E) : e.handleEvent(E));
          }),
          n !== null &&
            ((a = o.removeEventListener.bind(o, t, e, l)),
            n.addEventListener("abort", a, { once: !0 }),
            (a = n.removeEventListener.bind(n, "abort", a))),
          (n = ra(l)),
          u.push({
            type: t,
            listener: e,
            optionsOrUseCapture: l,
            attachedListener: r,
            cleanup: a,
          }),
          f(this._fragmentFiber.child, !1, Ug, t, r, n));
      }
      this._eventListeners = u;
    }
  };
  function Ug(t, e, l, n) {
    return (O(t).addEventListener(e, l, n), !1);
  }
  De.prototype.removeEventListener = function (t, e, l) {
    var n = this._eventListeners;
    if (n !== null && ((e = kd(n, t, e, l)), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var u = a.cleanup;
      ((a = ra(a.optionsOrUseCapture)),
        f(this._fragmentFiber.child, !1, jg, t, l, a),
        n.splice(e, 1),
        u !== null && u());
    }
  };
  function jg(t, e, l, n) {
    return (O(t).removeEventListener(e, l, n), !1);
  }
  function ra(t) {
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
    var e = S(this._fragmentFiber);
    if (e === null) return !0;
    e = O(e);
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
            ra(u.optionsOrUseCapture),
          );
        }
      if ((e.appendChild(n), (t = n.dispatchEvent(t)), l))
        for (a = 0; a < l.length; a++)
          ((u = l[a]),
            n.removeEventListener(
              u.type,
              u.attachedListener,
              ra(u.optionsOrUseCapture),
            ));
      return (e.removeChild(n), t);
    }
    return e.dispatchEvent(t);
  }),
    (De.prototype.focus = function (t) {
      f(this._fragmentFiber.child, !0, Id, t, void 0, void 0);
    }));
  function Id(t, e) {
    return t.tag === 6 ? !1 : ((t = O(t)), Kg(t, e));
  }
  De.prototype.focusLast = function (t) {
    var e = [];
    f(this._fragmentFiber.child, !0, zs, e, void 0, void 0);
    for (var l = e.length - 1; 0 <= l && !Id(e[l], t); l--);
  };
  function zs(t, e) {
    return (e.push(t), !1);
  }
  De.prototype.blur = function () {
    var t = S(this._fragmentFiber);
    t !== null &&
      ((t = O(t)),
      (t = fu(t).activeElement),
      t !== null && f(this._fragmentFiber.child, !1, Bg, t, void 0, void 0));
  };
  function Bg(t, e) {
    return t.tag === 6
      ? !1
      : ((t = O(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  De.prototype.observeUsing = function (t) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(t),
      f(this._fragmentFiber.child, !1, Hg, t, void 0, void 0));
  };
  function Hg(t, e) {
    return (t.tag === 6 || ((t = O(t)), e.observe(t)), !1);
  }
  De.prototype.unobserveUsing = function (t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      (e.delete(t), f(this._fragmentFiber.child, !1, wg, t, void 0, void 0));
      for (var l = (e = 0); l < Fe.length; l++) {
        var n = Fe[l];
        n.fragmentInstance === this && n.observer === t
          ? t.unobserve(n.instance)
          : (Fe[e++] = n);
      }
      Fe.length = e;
    }
  };
  function wg(t, e) {
    return (t.tag === 6 || ((t = O(t)), e.unobserve(t)), !1);
  }
  var Fe = [],
    Rs = !1;
  function Yg(t, e, l) {
    (Fe.push({ fragmentInstance: t, observer: e, instance: l }),
      Rs ||
        ((Rs = !0),
        Jg(function () {
          Rs = !1;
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
    return (f(this._fragmentFiber.child, !1, qg, t, void 0, void 0), t);
  };
  function qg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      (l.selectNodeContents(t), e.push.apply(e, l.getClientRects()));
    } else ((t = O(t)), e.push.apply(e, t.getClientRects()));
    return !1;
  }
  ((De.prototype.getRootNode = function (t) {
    var e = S(this._fragmentFiber);
    return e === null ? this : O(e).getRootNode(t);
  }),
    (De.prototype.compareDocumentPosition = function (t) {
      var e = S(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      f(this._fragmentFiber.child, !1, zs, l, void 0, void 0);
      var n = O(e);
      if (l.length === 0) {
        if (((l = n), N(this._fragmentFiber))) {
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
              ((l = C(e)[1]),
              l === null
                ? (a = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = O(l).compareDocumentPosition(t)),
                  (a =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((e = O(l[0])), (a = O(l[l.length - 1])));
      var u = N(this._fragmentFiber) ? e.parentElement : n;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((n = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var o = e.compareDocumentPosition(t),
        r = a.compareDocumentPosition(t),
        E =
          o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          r & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (r =
          n &&
          u &&
          o & Node.DOCUMENT_POSITION_FOLLOWING &&
          r & Node.DOCUMENT_POSITION_PRECEDING),
        (e =
          (n && e === t) || (u && a === t) || E || r
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!n && e === t) || (!u && a === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : o),
        e & Node.DOCUMENT_POSITION_DISCONNECTED ||
        e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        Lg(e, this._fragmentFiber, l[0], l[l.length - 1], t)
          ? e
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function Lg(t, e, l, n, a) {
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
        for (u = e, e = S(e); u !== null;) {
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
          ((e = Q(l, u, X)),
          e === null
            ? (e = !1)
            : (f(e, !0, F, u, l), (u = L), (L = null), (e = u !== null))),
        e)
      : t & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((e = !!u) &&
            !(e = u === n) &&
            ((e = Q(n, u, X)),
            e === null
              ? (e = !1)
              : (f(e, !0, R, u, n), (u = L), (J = L = null), (e = u !== null))),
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
    f(this._fragmentFiber.child, !1, zs, e, void 0, void 0);
    var l = t !== !1;
    if (e.length === 0) {
      var n = C(this._fragmentFiber);
      if (
        ((n = l ? n[1] || n[0] || S(this._fragmentFiber) : n[0] || n[1]),
        n === null)
      )
        return;
      if (n.tag === 6) {
        ((t = O(n)), Wd(t, l));
        return;
      }
      if (((n = O(n)), n.nodeType !== 9)) {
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
      (a.tag === 6 ? ((a = O(a)), Wd(a, l)) : O(a).scrollIntoView(t),
        (n += l ? -1 : 1));
    }
  };
  function Gg(t, e) {
    return ((t = O(t)), Pd(t, e), !1);
  }
  function Pd(t, e) {
    (t.reactFragments == null && (t.reactFragments = new Set()),
      t.reactFragments.add(e));
  }
  function th(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          ra(a.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((l = e._observers),
      l !== null &&
        l.forEach(function (u) {
          for (var o = 0, r = 0; r < Fe.length; r++) {
            var E = Fe[r];
            (E.fragmentInstance !== e ||
              E.observer !== u ||
              E.instance !== t) &&
              (Fe[o++] = E);
          }
          ((Fe.length = o), u.observe(t));
        }),
      Pd(t, e));
  }
  function Vg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          ra(a.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((l = e._observers),
      l !== null &&
        l.forEach(function (u) {
          typeof u.rootMargin == "string" ? Yg(e, u, t) : u.unobserve(t);
        }),
      t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Cs(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Cs(l), ju(l));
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
  function Xg(t, e, l, n) {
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
  function Qg(t, e, l) {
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
  function eh(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Le(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Os(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ds(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function Zg(t, e) {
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
  var Us = null;
  function lh(t) {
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
  function nh(t) {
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
  function Kg(t, e) {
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
  function Jg(t) {
    Xd(function () {
      Xd(function (e) {
        return t(e);
      });
    });
  }
  function ah(t, e, l) {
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
  function uh(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && Ut(t, e, n, null, Tg, a);
    }
    (l.dangerouslySetInnerHTML != null && (t.textContent = ""),
      t.onclick === Ie && (t.onclick = null),
      ju(t));
  }
  function js(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    ju(t);
  }
  var Ge = new Map(),
    ih = new Set();
  function ru(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Tl = ft.d;
  ft.d = { f: Fg, r: $g, D: kg, C: Ig, L: Wg, m: Pg, X: ev, S: tv, M: lv };
  function Fg() {
    var t = Tl.f(),
      e = wi();
    return t || e;
  }
  function $g(t) {
    var e = Cn(t);
    e !== null && e.tag === 5 && e.type === "form" ? o0(e) : Tl.r(t);
  }
  var da = typeof document > "u" ? null : document;
  function ch(t, e, l) {
    var n = da;
    if (n && typeof e == "string" && e) {
      var a = Ue(e);
      ((a = 'link[rel="' + t + '"][href="' + a + '"]'),
        typeof l == "string" && (a += '[crossorigin="' + l + '"]'),
        ih.has(a) ||
          (ih.add(a),
          (t = { rel: t, crossOrigin: l, href: e }),
          n.querySelector(a) === null &&
            ((e = n.createElement("link")),
            ce(e, "link", t),
            kt(e),
            n.head.appendChild(e))));
    }
  }
  function kg(t) {
    (Tl.D(t), ch("dns-prefetch", t, null));
  }
  function Ig(t, e) {
    (Tl.C(t, e), ch("preconnect", t, e));
  }
  function Wg(t, e, l) {
    Tl.L(t, e, l);
    var n = da;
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
          u = ma(t);
      }
      if (!(
        Ge.has(u) ||
        ((t = w(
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
          (e === "script" && n.querySelector(hu(u))))
      )) {
        var o = n.createElement("link");
        (ce(o, "link", t),
          e === "style" &&
            ((o[Uu] = !0),
            (o.onload = o.onerror =
              function () {
                Sf(o);
              })),
          kt(o),
          n.head.appendChild(o));
      }
    }
  }
  function Pg(t, e) {
    Tl.m(t, e);
    var l = da;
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
          u = ma(t);
      }
      if (
        !Ge.has(u) &&
        ((t = w({ rel: "modulepreload", href: t }, e)),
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
            if (l.querySelector(hu(u))) return;
        }
        ((n = l.createElement("link")),
          ce(n, "link", t),
          kt(n),
          l.head.appendChild(n));
      }
    }
  }
  function tv(t, e, l) {
    Tl.S(t, e, l);
    var n = da;
    if (n && t) {
      var a = On(n).hoistableStyles,
        u = ha(t);
      e = e || "default";
      var o = a.get(u);
      if (!o) {
        var r = { loading: 0, preload: null };
        if ((o = n.querySelector(du(u)))) r.loading = 5;
        else {
          ((t = w({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Ge.get(u)) && Bs(t, l));
          var E = (o = n.createElement("link"));
          (kt(E),
            ce(E, "link", t),
            (E._p = new Promise(function (z, B) {
              ((E.onload = z), (E.onerror = B));
            })),
            E.addEventListener("load", function () {
              r.loading |= 1;
            }),
            E.addEventListener("error", function () {
              r.loading |= 2;
            }),
            (r.loading |= 4),
            Qi(o, e, n));
        }
        ((o = { type: "stylesheet", instance: o, count: 1, state: r }),
          a.set(u, o));
      }
    }
  }
  function ev(t, e) {
    Tl.X(t, e);
    var l = da;
    if (l && t) {
      var n = On(l).hoistableScripts,
        a = ma(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(hu(a))),
        u ||
          ((t = w({ src: t, async: !0 }, e)),
          (e = Ge.get(a)) && Hs(t, e),
          (u = l.createElement("script")),
          kt(u),
          ce(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function lv(t, e) {
    Tl.M(t, e);
    var l = da;
    if (l && t) {
      var n = On(l).hoistableScripts,
        a = ma(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(hu(a))),
        u ||
          ((t = w({ src: t, async: !0, type: "module" }, e)),
          (e = Ge.get(a)) && Hs(t, e),
          (u = l.createElement("script")),
          kt(u),
          ce(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function oh(t, e, l, n) {
    var a = (a = xl.current) ? ru(a) : null;
    if (!a) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((l = ha(l.href)),
            (e = On(a).hoistableStyles),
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
          var u = On(a).hoistableStyles,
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
                  nv(a, t, u, o.state))),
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
            ? ((l = ma(l)),
              (e = On(a).hoistableScripts),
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
  function sh(t) {
    return w({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function nv(t, e, l, n) {
    if ((e = t.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
      if (e[Uu] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      ((e = t.createElement("link")),
        (e[Uu] = !0),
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
  function ma(t) {
    return '[src="' + Ue(t) + '"]';
  }
  function hu(t) {
    return "script[async]" + t;
  }
  function fh(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var n = t.querySelector('style[data-href~="' + Ue(l.href) + '"]');
          if (n) return ((e.instance = n), kt(n), n);
          var a = w({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (t.ownerDocument || t).createElement("style")),
            kt(n),
            ce(n, "style", a),
            Qi(n, l.precedence, t),
            (e.instance = n)
          );
        case "stylesheet":
          a = ha(l.href);
          var u = t.querySelector(du(a));
          if (u) return ((e.state.loading |= 4), (e.instance = u), kt(u), u);
          ((n = sh(l)),
            (a = Ge.get(a)) && Bs(n, a),
            (u = (t.ownerDocument || t).createElement("link")),
            kt(u));
          var o = u;
          return (
            (o._p = new Promise(function (r, E) {
              ((o.onload = r), (o.onerror = E));
            })),
            ce(u, "link", n),
            (e.state.loading |= 4),
            Qi(u, l.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = ma(l.src)),
            (a = t.querySelector(hu(u)))
              ? ((e.instance = a), kt(a), a)
              : ((n = l),
                (a = Ge.get(u)) && ((n = w({}, l)), Hs(n, a)),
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
        ((n = e.instance), (e.state.loading |= 4), Qi(n, l.precedence, t));
    return e.instance;
  }
  function Qi(t, e, l) {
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
      var r = n[o];
      if (r.dataset.precedence === e) u = r;
      else if (u !== a) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function Bs(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function Hs(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var Zi = null;
  function rh(t, e, l) {
    if (Zi === null) {
      var n = new Map(),
        a = (Zi = new Map());
      a.set(l, n);
    } else ((a = Zi), (n = a.get(l)), n || ((n = new Map()), a.set(l, n)));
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
        var r = n.get(o);
        r ? r.push(u) : n.set(o, [u]);
      }
    }
    return n;
  }
  function ws(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function av(t, e, l) {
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
  function dh(t, e) {
    return (
      t === "img" &&
      e.src != null &&
      e.src !== "" &&
      e.onLoad == null &&
      e.loading !== "lazy"
    );
  }
  function hh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function mh(t) {
    return (
      (t.width || 100) *
      (t.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function gh(t, e) {
    typeof e.decode == "function" &&
      (t.imgCount++,
      e.complete || ((t.imgBytes += mh(e)), t.suspenseyImages.push(e)),
      (t = cv.bind(t)),
      e.decode().then(t, t));
  }
  function uv(t, e, l, n) {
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
              (t.count++, (t = mu.bind(t)), e.then(t, t)),
            (l.state.loading |= 4),
            (l.instance = u),
            kt(u));
          return;
        }
        ((u = e.ownerDocument || e),
          (n = sh(n)),
          (a = Ge.get(a)) && Bs(n, a),
          (u = u.createElement("link")),
          kt(u));
        var o = u;
        ((o._p = new Promise(function (r, E) {
          ((o.onload = r), (o.onerror = E));
        })),
          ce(u, "link", n),
          (l.instance = u));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(l, e),
        (e = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (t.count++,
          (l = mu.bind(t)),
          e.addEventListener("load", l),
          e.addEventListener("error", l)));
    }
  }
  var Ki = 0;
  function iv(t, e) {
    return (
      t.stylesheets && t.count === 0 && Fi(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (l) {
            var n = setTimeout(function () {
              if ((t.stylesheets && Fi(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                ((t.unsuspend = null), u());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Ki === 0 && (Ki = 62500 * Ag());
            var a = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Fi(t, t.stylesheets), t.unsuspend))
                ) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              },
              (t.imgBytes > Ki ? 50 : 800) + e,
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
  function vh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Fi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        ((t.unsuspend = null), e());
      }
    }
  }
  function mu() {
    (this.count--, vh(this));
  }
  function cv() {
    (this.imgCount--, vh(this));
  }
  var Ji = null;
  function Fi(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Ji = new Map()),
        e.forEach(ov, t),
        (Ji = null),
        mu.call(t)));
  }
  function ov(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ji.get(t);
      if (l) var n = l.get(null);
      else {
        ((l = new Map()), Ji.set(t, l));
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
        (n = mu.bind(this)),
        a.addEventListener("load", n),
        a.addEventListener("error", n),
        u
          ? u.parentNode.insertBefore(a, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(a, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var ga = {
    $$typeof: I,
    Provider: null,
    Consumer: null,
    _currentValue: te,
    _currentValue2: te,
    _threadCount: 0,
  };
  function sv(t, e, l, n, a, u, o, r, E) {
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
      (this.expirationTimes = vc(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = vc(0)),
      (this.hiddenUpdates = vc(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = a),
      (this.onCaughtError = u),
      (this.onRecoverableError = o),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = E),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function yh(t, e, l, n, a, u, o, r, E, z, B, K) {
    return (
      (t = new sv(t, e, l, o, E, z, B, K, r)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = ye(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = Ic()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: n, isDehydrated: l, cache: e }),
      eo(u),
      t
    );
  }
  function ph(t) {
    return t ? ((t = Gn), t) : Gn;
  }
  function bh(t, e, l, n, a, u) {
    ((a = ph(a)),
      n.context === null ? (n.context = a) : (n.pendingContext = a),
      (n = jl(e)),
      (n.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (n.callback = u),
      (l = Bl(t, n, e)),
      l !== null && (Ee(l, t, e), Za(l, t, e)));
  }
  function Sh(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ys(t, e) {
    (Sh(t, e), (t = t.alternate) && Sh(t, e));
  }
  function Eh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = on(t, 67108864);
      (e !== null && Ee(e, t, 67108864), Ys(t, 67108864));
    }
  }
  function Th(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Oe();
      e = yc(e);
      var l = on(t, e);
      (l !== null && Ee(l, t, e), Ys(t, e));
    }
  }
  var va = !0;
  function fv(t, e, l, n) {
    var a = nt.T;
    nt.T = null;
    var u = ft.p;
    try {
      ((ft.p = 2), qs(t, e, l, n));
    } finally {
      ((ft.p = u), (nt.T = a));
    }
  }
  function rv(t, e, l, n) {
    var a = nt.T;
    nt.T = null;
    var u = ft.p;
    try {
      ((ft.p = 8), qs(t, e, l, n));
    } finally {
      ((ft.p = u), (nt.T = a));
    }
  }
  function qs(t, e, l, n) {
    if (va) {
      var a = Ls(n);
      if (a === null) (Ss(t, e, n, $i, l), Ah(t, n));
      else if (hv(a, t, e, l, n)) n.stopPropagation();
      else if ((Ah(t, n), e & 4 && -1 < dv.indexOf(t))) {
        for (; a !== null;) {
          var u = Cn(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var o = ln(u.pendingLanes);
                  if (o !== 0) {
                    var r = u;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; o;) {
                      var E = 1 << (31 - Ae(o));
                      ((r.entanglements[1] |= E), (o &= ~E));
                    }
                    (cl(u), (Rt & 6) === 0 && ((ji = Te() + 500), cu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((r = on(u, 2)), r !== null && Ee(r, u, 2), wi(), Ys(u, 2));
            }
          if (((u = Ls(n)), u === null && Ss(t, e, n, $i, l), u === a)) break;
          a = u;
        }
        a !== null && n.stopPropagation();
      } else Ss(t, e, n, null, l);
    }
  }
  function Ls(t) {
    return ((t = Ac(t)), Gs(t));
  }
  var $i = null;
  function Gs(t) {
    if ((($i = null), (t = nn(t)), t !== null)) {
      var e = g(t);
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
    return (($i = t), null);
  }
  function xh(t) {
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
        switch (Am()) {
          case of:
            return 2;
          case sf:
            return 8;
          case zu:
          case Mm:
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
  var Vs = !1,
    Jl = null,
    Fl = null,
    $l = null,
    gu = new Map(),
    vu = new Map(),
    kl = [],
    dv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function Ah(t, e) {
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
        e !== null && ((e = Cn(e)), e !== null && Eh(e)),
        t)
      : ((t.eventSystemFlags |= n),
        (e = t.targetContainers),
        a !== null && e.indexOf(a) === -1 && e.push(a),
        t);
  }
  function hv(t, e, l, n, a) {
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
  function Mh(t) {
    var e = nn(t.target);
    if (e !== null) {
      var l = g(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = p(l)), e !== null)) {
            ((t.blockedOn = e),
              yf(t.priority, function () {
                Th(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = b(l)), e !== null)) {
            ((t.blockedOn = e),
              yf(t.priority, function () {
                Th(l);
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
  function ki(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = Ls(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(l.type, l);
        ((xc = n), l.target.dispatchEvent(n), (xc = null));
      } else return ((e = Cn(l)), e !== null && Eh(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function Nh(t, e, l) {
    ki(t) && l.delete(e);
  }
  function mv() {
    ((Vs = !1),
      Jl !== null && ki(Jl) && (Jl = null),
      Fl !== null && ki(Fl) && (Fl = null),
      $l !== null && ki($l) && ($l = null),
      gu.forEach(Nh),
      vu.forEach(Nh));
  }
  function Ii(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Vs ||
        ((Vs = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, mv)));
  }
  var Wi = null;
  function _h(t) {
    Wi !== t &&
      ((Wi = t),
      c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
        Wi === t && (Wi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            n = t[e + 1],
            a = t[e + 2];
          if (typeof n != "function") {
            if (Gs(n || l) === null) continue;
            break;
          }
          var u = Cn(l);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            xo(u, { pending: !0, data: a, method: l.method, action: n }, n, a));
        }
      }));
  }
  function ya(t) {
    function e(E) {
      return Ii(E, t);
    }
    (Jl !== null && Ii(Jl, t),
      Fl !== null && Ii(Fl, t),
      $l !== null && Ii($l, t),
      gu.forEach(e),
      vu.forEach(e));
    for (var l = 0; l < kl.length; l++) {
      var n = kl[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < kl.length && ((l = kl[0]), l.blockedOn === null);)
      (Mh(l), l.blockedOn === null && kl.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (n = 0; n < l.length; n += 3) {
        var a = l[n],
          u = l[n + 1],
          o = a[ve] || null;
        if (typeof u == "function") o || _h(l);
        else if (o) {
          var r = null;
          if (u && u.hasAttribute("formAction")) {
            if (((a = u), (o = u[ve] || null))) r = o.formAction;
            else if (Gs(a) !== null) continue;
          } else r = o.action;
          (typeof r == "function" ? (l[n + 1] = r) : (l.splice(n, 3), (n -= 3)),
            _h(l));
        }
      }
  }
  function zh() {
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
  function Xs(t) {
    this._internalRoot = t;
  }
  ((Pi.prototype.render = Xs.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(s(409));
      var l = e.current,
        n = Oe();
      bh(l, n, t, e, null, null);
    }),
    (Pi.prototype.unmount = Xs.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (bh(t.current, 2, null, t, null, null), wi(), (e[Rn] = null));
        }
      }));
  function Pi(t) {
    this._internalRoot = t;
  }
  Pi.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = vf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < kl.length && e !== 0 && e < kl[l].priority; l++);
      (kl.splice(l, 0, t), l === 0 && Mh(t));
    }
  };
  var Rh = i.version;
  if (Rh !== "19.3.1") throw Error(s(527, Rh, "19.3.1"));
  ft.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(s(188))
        : ((t = Object.keys(t).join(",")), Error(s(268, t)));
    return (
      (t = d(e)),
      (t = t !== null ? v(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var gv = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: nt,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var tc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!tc.isDisabled && tc.supportsFiber)
      try {
        ((Ma = tc.inject(gv)), (xe = tc));
      } catch {}
  }
  return (
    (bu.createRoot = function (t, e) {
      if (!y(t)) throw Error(s(299));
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
        (e = yh(t, 1, !1, null, null, l, n, null, a, u, o, zh)),
        (t[Rn] = e.current),
        bs(t),
        new Xs(e)
      );
    }),
    (bu.hydrateRoot = function (t, e, l) {
      if (!y(t)) throw Error(s(299));
      var n = !1,
        a = "",
        u = p0,
        o = b0,
        r = S0,
        E = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (n = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (o = l.onCaughtError),
          l.onRecoverableError !== void 0 && (r = l.onRecoverableError),
          l.formState !== void 0 && (E = l.formState)),
        (e = yh(t, 1, !0, e, l ?? null, n, a, E, u, o, r, zh)),
        (e.context = ph(null)),
        (l = e.current),
        (n = Oe()),
        (n = yc(n)),
        (a = jl(n)),
        (a.callback = null),
        Bl(l, a, n),
        (l = n),
        (e.current.lanes = l),
        _a(e, l),
        cl(e),
        (t[Rn] = e.current),
        bs(t),
        new Pi(e)
      );
    }),
    (bu.version = "19.3.1"),
    bu
  );
}
var qh;
function Nv() {
  if (qh) return Zs.exports;
  qh = 1;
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
  return (c(), (Zs.exports = Mv()), Zs.exports);
}
var _v = Nv();
const zv = yv(_v);
var mt = nf();
const xu = {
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
  Rv = Object.keys(xu);
var ks = 1e-6,
  Lh = typeof Float32Array < "u" ? Float32Array : Array;
function cc() {
  var c = new Lh(16);
  return (
    Lh != Float32Array &&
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
function Cv(c) {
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
function Ov(c, i, h, s, y) {
  var g = 1 / Math.tan(i / 2);
  if (
    ((c[0] = g / h),
    (c[1] = 0),
    (c[2] = 0),
    (c[3] = 0),
    (c[4] = 0),
    (c[5] = g),
    (c[6] = 0),
    (c[7] = 0),
    (c[8] = 0),
    (c[9] = 0),
    (c[11] = -1),
    (c[12] = 0),
    (c[13] = 0),
    (c[15] = 0),
    y != null && y !== 1 / 0)
  ) {
    var p = 1 / (s - y);
    ((c[10] = (y + s) * p), (c[14] = 2 * y * s * p));
  } else ((c[10] = -1), (c[14] = -2 * s));
  return c;
}
var Dv = Ov;
function Uv(c, i, h, s, y, g, p) {
  var b = 1 / (i - h),
    m = 1 / (s - y),
    d = 1 / (g - p);
  return (
    (c[0] = -2 * b),
    (c[1] = 0),
    (c[2] = 0),
    (c[3] = 0),
    (c[4] = 0),
    (c[5] = -2 * m),
    (c[6] = 0),
    (c[7] = 0),
    (c[8] = 0),
    (c[9] = 0),
    (c[10] = 2 * d),
    (c[11] = 0),
    (c[12] = (i + h) * b),
    (c[13] = (y + s) * m),
    (c[14] = (p + g) * d),
    (c[15] = 1),
    c
  );
}
var jv = Uv;
function Bv(c, i, h, s) {
  var y,
    g,
    p,
    b,
    m,
    d,
    v,
    f,
    S,
    N,
    C = i[0],
    H = i[1],
    O = i[2],
    L = s[0],
    J = s[1],
    F = s[2],
    R = h[0],
    X = h[1],
    Q = h[2];
  return Math.abs(C - R) < ks && Math.abs(H - X) < ks && Math.abs(O - Q) < ks
    ? Cv(c)
    : ((v = C - R),
      (f = H - X),
      (S = O - Q),
      (N = 1 / Math.sqrt(v * v + f * f + S * S)),
      (v *= N),
      (f *= N),
      (S *= N),
      (y = J * S - F * f),
      (g = F * v - L * S),
      (p = L * f - J * v),
      (N = Math.sqrt(y * y + g * g + p * p)),
      N
        ? ((N = 1 / N), (y *= N), (g *= N), (p *= N))
        : ((y = 0), (g = 0), (p = 0)),
      (b = f * p - S * g),
      (m = S * y - v * p),
      (d = v * g - f * y),
      (N = Math.sqrt(b * b + m * m + d * d)),
      N
        ? ((N = 1 / N), (b *= N), (m *= N), (d *= N))
        : ((b = 0), (m = 0), (d = 0)),
      (c[0] = y),
      (c[1] = b),
      (c[2] = v),
      (c[3] = 0),
      (c[4] = g),
      (c[5] = m),
      (c[6] = f),
      (c[7] = 0),
      (c[8] = p),
      (c[9] = d),
      (c[10] = S),
      (c[11] = 0),
      (c[12] = -(y * C + g * H + p * O)),
      (c[13] = -(b * C + m * H + d * O)),
      (c[14] = -(v * C + f * H + S * O)),
      (c[15] = 1),
      c);
}
function Hv() {
  return {
    yaw: 1,
    pitch: 0.25,
    distance: 7.5,
    fov: 48,
    projection: "perspective",
    target: [0, 0, 0],
  };
}
function wv(c, i) {
  const h = Math.cos(c.pitch),
    s = [
      c.target[0] + c.distance * h * Math.sin(c.yaw),
      c.target[1] + c.distance * Math.sin(c.pitch),
      c.target[2] + c.distance * h * Math.cos(c.yaw),
    ],
    y = Bv(cc(), s, c.target, [0, 1, 0]);
  let g;
  if (c.projection === "orthographic") {
    const p = c.distance * Math.tan((c.fov * Math.PI) / 360);
    g = jv(cc(), -p * i, p * i, -p, p, -20, 100);
  } else g = Dv(cc(), (c.fov * Math.PI) / 180, i, 0.1, 100);
  return { eye: s, view: y, projection: g };
}
function Yv(c, i, h) {
  const s = new Map();
  let y = 0;
  const g = () => {
      const [v, f] = [...s.values()];
      return Math.hypot(v.x - f.x, v.y - f.y);
    },
    p = (v) => {
      if (v.button === 0) {
        (s.set(v.pointerId, { x: v.clientX, y: v.clientY }),
          s.size === 2 && (y = g()));
        try {
          c.setPointerCapture(v.pointerId);
        } catch {}
      }
    },
    b = (v) => {
      const f = s.get(v.pointerId);
      if (f) {
        if ((s.set(v.pointerId, { x: v.clientX, y: v.clientY }), s.size === 1))
          ((i.yaw -= (v.clientX - f.x) * 0.008),
            (i.pitch = Math.max(
              -1.45,
              Math.min(1.45, i.pitch + (v.clientY - f.y) * 0.008),
            )));
        else if (s.size === 2) {
          const S = g();
          (y > 0 &&
            S > 0 &&
            (i.distance = Math.max(2.5, Math.min(24, i.distance * (y / S)))),
            (y = S));
        }
      }
    },
    m = (v) => {
      (s.delete(v.pointerId), s.size < 2 && (y = 0));
      try {
        c.hasPointerCapture(v.pointerId) &&
          c.releasePointerCapture(v.pointerId);
      } catch {}
    },
    d = (v) => {
      (v.preventDefault(),
        (i.distance = Math.max(
          2.5,
          Math.min(24, i.distance * Math.exp(v.deltaY * 0.001)),
        )));
    };
  return (
    c.addEventListener("pointerdown", p),
    c.addEventListener("pointermove", b),
    c.addEventListener("pointerup", m),
    c.addEventListener("pointercancel", m),
    c.addEventListener("wheel", d, { passive: !1 }),
    () => {
      (c.removeEventListener("pointerdown", p),
        c.removeEventListener("pointermove", b),
        c.removeEventListener("pointerup", m),
        c.removeEventListener("pointercancel", m),
        c.removeEventListener("wheel", d));
    }
  );
}
const qv = `#version 300 es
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
  Lv = `#version 300 es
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
  Gv = `#version 300 es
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
  Vv = `#version 300 es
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
  Xv = `#version 300 es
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
  Gh = { ads: 0, gouraud: 1, unlit: 2, normal: 3, cel: 4, glass: 5, pbr: 6 };
function pa(c, i, h) {
  const s = c.createShader(i);
  if (
    (c.shaderSource(s, h),
    c.compileShader(s),
    !c.getShaderParameter(s, c.COMPILE_STATUS))
  ) {
    const y = c.getShaderInfoLog(s);
    throw (c.deleteShader(s), new Error(`Shader compile error: ${y}`));
  }
  return s;
}
function ec(c, i, h) {
  const s = c.createProgram();
  if (
    (c.attachShader(s, i),
    c.attachShader(s, h),
    c.linkProgram(s),
    !c.getProgramParameter(s, c.LINK_STATUS))
  )
    throw new Error(`Program link error: ${c.getProgramInfoLog(s)}`);
  return s;
}
function Qv(c) {
  const i = c.getContext("webgl2", { antialias: !0, alpha: !1 });
  if (!i) throw new Error("WebGL2 is not available in this browser");
  const h = !!(
      i.getExtension("EXT_color_buffer_float") ||
      i.getExtension("EXT_color_buffer_half_float")
    ),
    s = pa(i, i.VERTEX_SHADER, qv),
    y = pa(i, i.FRAGMENT_SHADER, Lv),
    g = ec(i, s, y);
  (i.deleteShader(s), i.deleteShader(y));
  const p = pa(
      i,
      i.VERTEX_SHADER,
      `#version 300 es
    in vec2 aPos; out vec2 vTex; void main() { vTex = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,
    ),
    b = pa(i, i.FRAGMENT_SHADER, Gv),
    m = ec(i, p, b),
    d = pa(i, i.FRAGMENT_SHADER, Vv),
    v = ec(i, p, d),
    f = pa(i, i.FRAGMENT_SHADER, Xv),
    S = ec(i, p, f),
    N = i.createVertexArray();
  i.bindVertexArray(N);
  const C = i.createBuffer(),
    H = i.createBuffer(),
    O = i.createBuffer(),
    L = i.createBuffer(),
    J = i.createBuffer(),
    F = i.getAttribLocation(g, "aPosition"),
    R = i.getAttribLocation(g, "aNormal");
  (i.bindBuffer(i.ARRAY_BUFFER, C),
    i.enableVertexAttribArray(F),
    i.vertexAttribPointer(F, 3, i.FLOAT, !1, 0, 0),
    i.bindBuffer(i.ARRAY_BUFFER, H),
    i.enableVertexAttribArray(R),
    i.vertexAttribPointer(R, 3, i.FLOAT, !1, 0, 0));
  const X = i.getAttribLocation(g, "aColor");
  (i.bindBuffer(i.ARRAY_BUFFER, O),
    i.enableVertexAttribArray(X),
    i.vertexAttribPointer(X, 3, i.FLOAT, !1, 0, 0),
    i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, L),
    i.bindVertexArray(null));
  const Q = i.createVertexArray();
  i.bindVertexArray(Q);
  const w = i.createBuffer();
  (i.bindBuffer(i.ARRAY_BUFFER, w),
    i.bufferData(
      i.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      i.STATIC_DRAW,
    ));
  const q = i.getAttribLocation(m, "aPos");
  (i.enableVertexAttribArray(q),
    i.vertexAttribPointer(q, 2, i.FLOAT, !1, 0, 0),
    i.bindVertexArray(null));
  const P = i.createFramebuffer(),
    G = i.createTexture(),
    tt = i.createRenderbuffer(),
    k = i.createFramebuffer(),
    W = i.createRenderbuffer(),
    Y = i.createRenderbuffer(),
    I = i.createFramebuffer(),
    V = i.createTexture(),
    j = i.createFramebuffer(),
    et = i.createTexture(),
    rt = Math.min(4, i.getParameter(i.MAX_SAMPLES) || 0);
  let dt = !1;
  const Et = {
    projection: i.getUniformLocation(g, "uProjection"),
    view: i.getUniformLocation(g, "uView"),
    model: i.getUniformLocation(g, "uModel"),
    color: i.getUniformLocation(g, "uColor"),
    camera: i.getUniformLocation(g, "uCamera"),
    ambient: i.getUniformLocation(g, "uAmbient"),
    specular: i.getUniformLocation(g, "uSpecular"),
    shininess: i.getUniformLocation(g, "uShininess"),
    shading: i.getUniformLocation(g, "uShading"),
    alpha: i.getUniformLocation(g, "uAlpha"),
    expand: i.getUniformLocation(g, "uExpand"),
    metalness: i.getUniformLocation(g, "uMetalness"),
    roughness: i.getUniformLocation(g, "uRoughness"),
    emissive: i.getUniformLocation(g, "uEmissive"),
    useVertexColor: i.getUniformLocation(g, "uUseVertexColor"),
  };
  let zt = 0,
    Gt = 0,
    x = !1,
    $ = {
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
  (i.enable(i.DEPTH_TEST), i.clearColor(...$.background, 1));
  const it = (ot, nt) => {
      (i.bindFramebuffer(i.FRAMEBUFFER, ot),
        i.framebufferTexture2D(
          i.FRAMEBUFFER,
          i.COLOR_ATTACHMENT0,
          i.TEXTURE_2D,
          nt,
          0,
        ));
    },
    ct = (ot) => {
      i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE &&
        console.warn(`knotpad: incomplete framebuffer (${ot})`);
    },
    At = (ot, nt) => {
      const ft = h ? i.RGBA16F : i.RGBA8,
        te = h ? i.HALF_FLOAT : i.UNSIGNED_BYTE;
      for (const $e of [G, V, et])
        (i.bindTexture(i.TEXTURE_2D, $e),
          i.texImage2D(i.TEXTURE_2D, 0, ft, ot, nt, 0, i.RGBA, te, null),
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR),
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR));
      (it(P, G),
        i.bindRenderbuffer(i.RENDERBUFFER, tt),
        i.renderbufferStorage(i.RENDERBUFFER, i.DEPTH_COMPONENT24, ot, nt),
        i.framebufferRenderbuffer(
          i.FRAMEBUFFER,
          i.DEPTH_ATTACHMENT,
          i.RENDERBUFFER,
          tt,
        ),
        ct("scene"),
        (dt = !1),
        rt > 1 &&
          (i.bindRenderbuffer(i.RENDERBUFFER, W),
          i.renderbufferStorageMultisample(i.RENDERBUFFER, rt, ft, ot, nt),
          i.bindRenderbuffer(i.RENDERBUFFER, Y),
          i.renderbufferStorageMultisample(
            i.RENDERBUFFER,
            rt,
            i.DEPTH_COMPONENT24,
            ot,
            nt,
          ),
          i.bindFramebuffer(i.FRAMEBUFFER, k),
          i.framebufferRenderbuffer(
            i.FRAMEBUFFER,
            i.COLOR_ATTACHMENT0,
            i.RENDERBUFFER,
            W,
          ),
          i.framebufferRenderbuffer(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.RENDERBUFFER,
            Y,
          ),
          (dt =
            i.checkFramebufferStatus(i.FRAMEBUFFER) ===
            i.FRAMEBUFFER_COMPLETE)),
        it(I, V),
        ct("bloom"),
        it(j, et),
        ct("blur"),
        i.bindFramebuffer(i.FRAMEBUFFER, null));
    },
    Mt = ({ eye: ot, view: nt, projection: ft }, te, $e, Ve, re) => {
      (i.uniformMatrix4fv(Et.projection, !1, ft),
        i.uniformMatrix4fv(Et.view, !1, nt),
        i.uniformMatrix4fv(Et.model, !1, cc()),
        i.uniform3fv(Et.color, te),
        i.uniform3fv(Et.camera, ot),
        i.uniform1f(Et.ambient, $.ambient),
        i.uniform1f(Et.specular, $.specular),
        i.uniform1f(Et.shininess, $.shininess),
        i.uniform1f(Et.metalness, $.metalness),
        i.uniform1f(Et.roughness, $.roughness),
        i.uniform3fv(Et.emissive, $.emissive),
        i.uniform1i(Et.shading, re),
        i.uniform1f(Et.alpha, $e),
        i.uniform1f(Et.expand, Ve),
        i.uniform1i(Et.useVertexColor, x ? 1 : 0));
    };
  return {
    gl: i,
    setMesh(ot) {
      (i.bindVertexArray(N),
        i.bindBuffer(i.ARRAY_BUFFER, C),
        i.bufferData(i.ARRAY_BUFFER, ot.positions, i.STATIC_DRAW),
        i.bindBuffer(i.ARRAY_BUFFER, H),
        i.bufferData(i.ARRAY_BUFFER, ot.normals, i.STATIC_DRAW),
        (x = !!ot.colors),
        i.bindBuffer(i.ARRAY_BUFFER, O),
        ot.colors
          ? i.bufferData(i.ARRAY_BUFFER, ot.colors, i.STATIC_DRAW)
          : i.bufferData(
              i.ARRAY_BUFFER,
              (ot.positions.length / 3) * 12,
              i.STATIC_DRAW,
            ),
        i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, L),
        i.bufferData(i.ELEMENT_ARRAY_BUFFER, ot.indices, i.STATIC_DRAW),
        i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, J),
        i.bufferData(i.ELEMENT_ARRAY_BUFFER, ot.wireIndices, i.STATIC_DRAW),
        (zt = ot.indices.length),
        (Gt = ot.wireIndices.length),
        i.bindVertexArray(null));
    },
    setOptions(ot) {
      (($ = { ...$, ...ot }), i.clearColor(...$.background, 1));
    },
    render(ot) {
      const nt = Math.max(0.5, $.supersampling || 1);
      let ft = Math.max(1, Math.round(c.clientWidth * nt)),
        te = Math.max(1, Math.round(c.clientHeight * nt));
      ((c.width !== ft || c.height !== te) &&
        ((c.width = ft), (c.height = te), At(ft, te)),
        i.viewport(0, 0, c.width, c.height));
      const $e = $.bloom;
      (i.bindFramebuffer(i.FRAMEBUFFER, $e ? (dt ? k : P) : null),
        i.viewport(0, 0, c.width, c.height),
        i.clear(i.COLOR_BUFFER_BIT | i.DEPTH_BUFFER_BIT),
        i.useProgram(g),
        i.bindVertexArray(N));
      const Ve = Gh[$.shading] ?? 0,
        re = Ve === Gh.glass;
      (re &&
        (i.enable(i.BLEND),
        i.blendFunc(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA),
        i.depthMask(!1)),
        $.wireframe
          ? (i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, J),
            Mt(ot, $.color, 1, 0, 2),
            i.drawElements(i.LINES, Gt, i.UNSIGNED_INT, 0))
          : (i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, L),
            Mt(ot, $.color, 1, 0, Ve),
            i.drawElements(i.TRIANGLES, zt, i.UNSIGNED_INT, 0)),
        i.bindVertexArray(null),
        re && (i.depthMask(!0), i.disable(i.BLEND)),
        $e &&
          (dt &&
            (i.bindFramebuffer(i.READ_FRAMEBUFFER, k),
            i.bindFramebuffer(i.DRAW_FRAMEBUFFER, P),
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
          i.bindFramebuffer(i.FRAMEBUFFER, I),
          i.viewport(0, 0, c.width, c.height),
          i.useProgram(m),
          i.bindVertexArray(Q),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, G),
          i.uniform1i(i.getUniformLocation(m, "uScene"), 0),
          i.uniform1f(i.getUniformLocation(m, "uThreshold"), $.glowThreshold),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, j),
          i.useProgram(v),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, V),
          i.uniform1i(i.getUniformLocation(v, "uImage"), 0),
          i.uniform2f(i.getUniformLocation(v, "uDirection"), 1, 0),
          i.uniform1f(i.getUniformLocation(v, "uBlurSize"), $.glowBlur),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, I),
          i.useProgram(v),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, et),
          i.uniform1i(i.getUniformLocation(v, "uImage"), 0),
          i.uniform2f(i.getUniformLocation(v, "uDirection"), 0, 1),
          i.uniform1f(i.getUniformLocation(v, "uBlurSize"), $.glowBlur),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, null),
          i.viewport(0, 0, c.width, c.height),
          i.useProgram(S),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, G),
          i.activeTexture(i.TEXTURE1),
          i.bindTexture(i.TEXTURE_2D, V),
          i.uniform1i(i.getUniformLocation(S, "uScene"), 0),
          i.uniform1i(i.getUniformLocation(S, "uBloom"), 1),
          i.uniform1f(
            i.getUniformLocation(S, "uBloomStrength"),
            $.glowStrength,
          ),
          i.uniform1f(i.getUniformLocation(S, "uExposure"), $.exposure),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindVertexArray(null)));
    },
    dispose() {
      (i.deleteBuffer(C),
        i.deleteBuffer(H),
        i.deleteBuffer(O),
        i.deleteBuffer(L),
        i.deleteBuffer(J),
        i.deleteVertexArray(N),
        i.deleteVertexArray(Q),
        i.deleteBuffer(w),
        i.deleteFramebuffer(P),
        i.deleteFramebuffer(k),
        i.deleteFramebuffer(I),
        i.deleteFramebuffer(j),
        i.deleteTexture(G),
        i.deleteTexture(V),
        i.deleteTexture(et),
        i.deleteRenderbuffer(tt),
        i.deleteRenderbuffer(W),
        i.deleteRenderbuffer(Y),
        i.deleteProgram(g),
        i.deleteProgram(m),
        i.deleteProgram(v),
        i.deleteProgram(S));
    },
  };
}
function Zv({ mesh: c, spin: i, cameraRef: h, options: s }) {
  const y = mt.useRef(null),
    g = mt.useRef(null),
    p = mt.useRef(Hv()),
    b = mt.useRef(i),
    m = mt.useRef(s),
    [d, v] = mt.useState(null);
  return (
    mt.useEffect(() => {
      b.current = i;
    }, [i]),
    mt.useEffect(() => {
      ((m.current = s),
        g.current?.setOptions(s),
        (p.current.fov = s.fov),
        (p.current.projection = s.projection));
    }, [s]),
    mt.useEffect(() => {
      try {
        const f = Qv(y.current);
        ((g.current = f), (h.current = p.current), f.setMesh(c));
        const S = xu[s.ambiance] ?? xu.neon;
        f.setOptions({ ...S, ...s, supersampling: s.supersampling });
        const N = Yv(y.current, p.current, () => {});
        let C;
        const H = () => {
          b.current && (p.current.yaw += 0.0025);
          const O = y.current,
            L = O ? O.clientWidth / Math.max(1, O.clientHeight) : 1;
          (f.render(wv(p.current, L)), (C = requestAnimationFrame(H)));
        };
        return (
          H(),
          () => {
            (cancelAnimationFrame(C),
              N(),
              f.dispose(),
              (g.current = null),
              (h.current = null));
          }
        );
      } catch (f) {
        v(f.message);
      }
    }, []),
    mt.useEffect(() => {
      g.current?.setMesh(c);
    }, [c]),
    d
      ? T.jsx("aside", { className: "global-error", children: d })
      : T.jsx("canvas", { ref: y, className: "webgl-canvas" })
  );
}
function Vh({ allowNull: c, name: i, label: h, value: s, onChange: y }) {
  const g = mt.useCallback(
      (b) => {
        const { checked: m } = b.target;
        let d;
        (c ? (d = s === !1 ? !0 : s ? null : !1) : (d = m), y(i, d));
      },
      [c, y, s],
    ),
    p = mt.useRef(null);
  return (
    mt.useLayoutEffect(() => {
      c && p.current && (p.current.indeterminate = s === null);
    }, [s, c]),
    T.jsxs("label", {
      className: "boolean",
      children: [
        T.jsx("span", { className: "boolean-label", children: h }),
        T.jsx("input", {
          type: "checkbox",
          ref: p,
          name: i,
          checked: s || !1,
          onChange: g,
        }),
      ],
    })
  );
}
function Kv({
  text: c,
  parse: i,
  knot: h,
  source: s,
  wordStale: y,
  inputMode: g,
  onChange: p,
  onToggleNotation: b,
}) {
  const m = g === "gauss",
    d =
      i.state === "invalid"
        ? i.error
        : i.state === "incomplete"
          ? i.hint
          : m && s !== "gauss"
            ? "could not reconstruct this code in the plane"
            : m
              ? `${h.components.length} ${h.components.length === 1 ? "component" : "components"} · ${h.crossingsCount} ${h.crossingsCount === 1 ? "crossing" : "crossings"}`
              : `${h.strands} ${h.strands === 1 ? "strand" : "strands"} · ${h.crossingsCount} ${h.crossingsCount === 1 ? "crossing" : "crossings"}`;
  return T.jsxs("div", {
    className: `formula ${i.state === "invalid" ? "invalid" : ""}`,
    children: [
      T.jsx("button", {
        type: "button",
        className: "braid-label",
        onClick: b,
        title: m ? "Switch to braid word" : "Switch to Gauss code",
        children: m ? "G =" : "β =",
      }),
      T.jsxs("div", {
        className: "braid-main",
        children: [
          T.jsx("div", {
            className: "braid-field",
            children: T.jsx("input", {
              id: "braid-input",
              value: c,
              onChange: (v) => p(v.target.value),
              placeholder: m ? "-1, 3, -2, 1, -3, 2" : "1 -2 1 -2",
              spellCheck: !1,
              autoComplete: "off",
              autoCorrect: "off",
              "aria-invalid": i.state === "invalid",
            }),
          }),
          T.jsx("div", {
            className: "braid-mode",
            children: m ? "Gauss code" : "braid word",
          }),
          T.jsx("div", { className: `braid-status ${i.state}`, children: d }),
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
              : y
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
  Xh = (c, i) => Math.hypot(c[0] - i[0], c[1] - i[1]),
  Is = (c, i) => c[0] * i[1] - c[1] * i[0];
function ef(c, i, h, s) {
  const y = Ea(i, c),
    g = Ea(s, h),
    p = Is(y, g);
  if (Math.abs(p) < 1e-10) return null;
  const b = Ea(h, c),
    m = Is(b, g) / p,
    d = Is(b, y) / p,
    v = 1e-6;
  return m < v || m > 1 - v || d < v || d > 1 - v
    ? null
    : { t: m, u: d, x: c[0] + y[0] * m, y: c[1] + y[1] * m };
}
function Jv(c, i = !0) {
  const h = [],
    s = c.length,
    y = i ? s : s - 1;
  for (let g = 0; g < y; g++) {
    const p = (g + 1) % s;
    for (let b = g + 2; b < y; b++) {
      if (g === 0 && b === y - 1) continue;
      const m = (b + 1) % s,
        d = ef(c[g], c[p], c[b], c[m]);
      d && h.push({ i: g, j: b, ...d });
    }
  }
  return h;
}
function en(c, i = !1) {
  const h = [0];
  for (let s = 1; s < c.length; s++) h.push(h[s - 1] + Xh(c[s - 1], c[s]));
  return (i && h.push(h[h.length - 1] + Xh(c.at(-1), c[0])), h);
}
function Fv(c, i = 4) {
  if (c.length < 3) return c.slice();
  const h = [],
    s = c.length;
  for (let y = 0; y < s; y++) {
    const g = c[(y - 1 + s) % s],
      p = c[y],
      b = c[(y + 1) % s],
      m = c[(y + 2) % s];
    for (let d = 0; d < i; d++) {
      const v = d / i,
        f = v * v,
        S = f * v,
        N = Array.from(
          { length: p.length },
          (C, H) =>
            0.5 *
            (2 * p[H] +
              (-g[H] + b[H]) * v +
              (2 * g[H] - 5 * p[H] + 4 * b[H] - m[H]) * f +
              (-g[H] + 3 * p[H] - 3 * b[H] + m[H]) * S),
        );
      h.push(N);
    }
  }
  return h;
}
function nm(c, i = 0.25, h = 1) {
  let s = c;
  for (let y = 0; y < h; y++) {
    const g = s.length;
    s = s.map((p, b) => {
      const m = s[(b - 1 + g) % g],
        d = s[(b + 1) % g];
      return p.map((v, f) => v * (1 - i) + ((m[f] + d[f]) / 2) * i);
    });
  }
  return s;
}
function am(c, i) {
  if (c.length < 3) return c.slice();
  const h = en(c, !0),
    s = h.at(-1),
    y = Math.max(12, Math.round(s / i)),
    g = [];
  let p = 0;
  for (let b = 0; b < y; b++) {
    const m = (b / y) * s;
    for (; p < c.length && h[p + 1] < m;) p++;
    const d = c[p],
      v = c[(p + 1) % c.length],
      f = h[p + 1] - h[p] || 1,
      S = (m - h[p]) / f;
    g.push([d[0] + (v[0] - d[0]) * S, d[1] + (v[1] - d[1]) * S]);
  }
  return g;
}
function $v(c, i, h) {
  const s = i.at(-1),
    y = ((h % s) + s) % s;
  let g = 0;
  for (; g < c.length - 1 && i[g + 1] < y;) g++;
  const p = c[g],
    b = c[(g + 1) % c.length],
    m = i[g + 1] - i[g] || 1,
    d = (y - i[g]) / m,
    v = [p[0] + (b[0] - p[0]) * d, p[1] + (b[1] - p[1]) * d],
    f = Ea(b, p),
    S = Math.hypot(f[0], f[1]) || 1;
  return { point: v, dir: [f[0] / S, f[1] / S] };
}
const um = 4,
  im = (c) => nm(Fv(c, um), 0.12, 1);
function cm(c) {
  const i = c.length;
  if (i < 4) return null;
  const h = c[0],
    s = c[i - 1],
    y = Math.hypot(h[0] - s[0], h[1] - s[1]);
  if (y < 1e-9) return null;
  const g = (N, C) => {
      const H = [C[0] - N[0], C[1] - N[1]],
        O = Math.hypot(H[0], H[1]) || 1;
      return [H[0] / O, H[1] / O];
    },
    p = g(c[i - 3], s),
    b = g(h, c[2]),
    m = y * 0.4,
    d = [s[0] + p[0] * m, s[1] + p[1] * m],
    v = [h[0] - b[0] * m, h[1] - b[1] * m],
    f = Math.min(24, Math.max(6, Math.round(y * 6))),
    S = [];
  for (let N = 1; N < f; N++) {
    const C = N / f,
      H = 1 - C,
      O = H * H * H,
      L = 3 * H * H * C,
      J = 3 * H * C * C,
      F = C * C * C;
    S.push([
      O * s[0] + L * d[0] + J * v[0] + F * h[0],
      O * s[1] + L * d[1] + J * v[1] + F * h[1],
    ]);
  }
  return S;
}
function kv(c) {
  const i = cm(c);
  return i ? [...c, ...i] : c;
}
function Qh(c, i = null, { close: h = !0 } = {}) {
  const s = h ? kv(c) : c,
    y = im(s),
    g = en(y, !0),
    p = Jv(y, !0).filter((v) => {
      const f = Math.abs(v.i - v.j);
      return Math.min(f, y.length - f) >= 4;
    }),
    m = (i?.crossings ?? []).map((v) => {
      const f = i.components[v.over.comp],
        S = f.display ?? f.points,
        N = en(S, !0);
      return { x: v.x, y: v.y, dir: $v(S, N, v.over.arc).dir };
    }),
    d = p.map((v, f) => {
      const S = g[v.i] + v.t * (g[v.i + 1] - g[v.i]),
        N = g[v.j] + v.u * (g[v.j + 1] - g[v.j]),
        C = Ea(y[(v.i + 1) % y.length], y[v.i]),
        H = Ea(y[(v.j + 1) % y.length], y[v.j]),
        O = (q) => {
          const P = Math.hypot(q[0], q[1]) || 1;
          return [q[0] / P, q[1] / P];
        },
        L = O(C),
        J = O(H);
      let F = f % 2 === 0;
      if (m.length) {
        let q = -1,
          P = 1 / 0;
        if (
          (m.forEach((G, tt) => {
            const k = Math.hypot(G.x - v.x, G.y - v.y);
            k < P && ((P = k), (q = tt));
          }),
          q >= 0 && P < 0.6)
        ) {
          const G = m[q],
            tt = Math.abs(G.dir[0] * L[0] + G.dir[1] * L[1]),
            k = Math.abs(G.dir[0] * J[0] + G.dir[1] * J[1]);
          F = tt >= k;
        }
      }
      const R = { comp: 0, arc: S, pointIndex: v.i },
        X = { comp: 0, arc: N, pointIndex: v.j },
        Q = F ? R : X,
        w = F ? X : R;
      return { x: v.x, y: v.y, sign: 1, over: Q, under: w };
    });
  return {
    name: "Drawing",
    source: "draw",
    braid: "",
    strands: 1,
    crossingsCount: d.length,
    components: [{ points: s.map((v) => [...v]), display: y }],
    crossings: d,
  };
}
const Iv = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0",
    }),
  }),
  Wv = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", { fill: "currentColor", d: "M8 5.14v14l11-7z" }),
  }),
  Pv = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", { fill: "currentColor", d: "M6 18V6h12v12z" }),
  }),
  ty = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M8.065 2.016A.13.13 0 0 0 8.002 2v11.983l6.856.017a.12.12 0 0 0 .066-.017a.162.162 0 0 0 .054-.06a.176.176 0 0 0-.002-.183L8.12 2.073a.146.146 0 0 0-.054-.057zm-1.043-.45a1.13 1.13 0 0 1 1.96 0l6.856 11.667c.458.778-.091 1.767-.98 1.767H1.146c-.889 0-1.437-.99-.98-1.767L7.022 1.566z",
    }),
  }),
  oc = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6L6.4 19Z",
    }),
  }),
  ey = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M12.003 21q-1.866 0-3.51-.708q-1.643-.709-2.859-1.924t-1.925-2.856T3 12.003t.709-3.51Q4.417 6.85 5.63 5.634t2.857-1.925T11.997 3t3.51.709q1.643.708 2.859 1.922t1.925 2.857t.709 3.509t-.708 3.51t-1.924 2.859t-2.856 1.925t-3.509.709m.497-1.017q3.09-.202 5.295-2.459T20 12t-2.185-5.505T12.5 4.017z",
    }),
  }),
  ly = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "m21.11 22.53l-3.508-3.507q-1.161.935-2.578 1.456T12 21q-1.868 0-3.51-.709t-2.857-1.923t-1.924-2.858T3 12q0-1.608.521-3.024q.521-1.417 1.456-2.578l-3.09-3.09l.713-.714l19.223 19.223zM12 20q1.394 0 2.628-.454t2.249-1.248L12 13.421zm7.625-3.192l-.744-.745q.544-.894.831-1.913T20 12q0-3.325-2.337-5.663T12 4v5.183L7.192 4.375q1.05-.656 2.262-1.016Q10.667 3 12 3q1.868 0 3.51.709t2.858 1.924T20.29 8.49T21 12q0 1.333-.36 2.546t-1.015 2.262",
    }),
  }),
  xa = ({ children: c, size: i = "1em" }) =>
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
  ny = T.jsxs(xa, {
    children: [
      T.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7" }),
      T.jsx("path", { d: "M3 4v5h5" }),
    ],
  }),
  ay = T.jsxs(xa, {
    children: [
      T.jsx("path", { d: "M4 15c3-8 5-8 8 0s5 8 8 0" }),
      T.jsx("path", { d: "M4 9c3 8 5 8 8 0s5-8 8 0" }),
    ],
  }),
  uy = T.jsxs(xa, {
    children: [
      T.jsx("path", { d: "M12 19H20" }),
      T.jsx("path", { d: "M16 4 4 16l4 4 12-12-4-4Z" }),
    ],
  }),
  iy = T.jsx(xa, {
    children: T.jsx("path", { d: "M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" }),
  }),
  cy = T.jsxs(xa, {
    children: [
      T.jsx("circle", { cx: "11", cy: "11", r: "6" }),
      T.jsx("path", { d: "m16 16 5 5" }),
    ],
  }),
  oy = T.jsxs(xa, {
    children: [
      T.jsx("circle", { cx: "12", cy: "12", r: "9" }),
      T.jsx("path", { d: "M12 11v5" }),
      T.jsx("path", { d: "M12 8v.01" }),
    ],
  });
function sy(c) {
  const i = c?.components?.flatMap((d) => d.points) ?? [];
  if (!i.length) return [-2, -2, 4, 4];
  const h = i.map((d) => d[0]),
    s = i.map((d) => d[1]),
    y = Math.min(...h),
    g = Math.max(...h),
    p = Math.min(...s),
    b = Math.max(...s),
    m = Math.max(0.6, (g - y) * 0.08);
  return [y - m, p - m, g - y + m * 2, b - p + m * 2];
}
const lc = (c) => `${c[0].toFixed(4)} ${c[1].toFixed(4)}`,
  Zh = (c, i = !0) => {
    const h = c.length;
    if (h < 2) return "";
    let s = `M ${lc(c[0])}`;
    const y = i ? h : h - 1;
    for (let g = 0; g < y; g++) {
      const p = c[g % h],
        b = c[(g + 1) % h],
        m = i ? c[(g - 1 + h) % h] : c[Math.max(0, g - 1)],
        d = i ? c[(g + 2) % h] : c[Math.min(h - 1, g + 2)],
        v = [p[0] + (b[0] - m[0]) / 6, p[1] + (b[1] - m[1]) / 6],
        f = [b[0] - (d[0] - p[0]) / 6, b[1] - (d[1] - p[1]) / 6];
      s += ` C ${lc(v)} ${lc(f)} ${lc(b)}`;
    }
    return i ? `${s} Z` : s;
  };
function fy({
  diagram: c,
  mode: i,
  expanded: h,
  onMode: s,
  onExpand: y,
  onHide: g,
  onDraw: p,
  onFlip: b,
}) {
  const m = mt.useRef(null),
    [d, v] = mt.useState(null),
    f = mt.useRef(null),
    [S, N] = mt.useState(null),
    C = mt.useRef(null),
    H = mt.useRef(null);
  mt.useEffect(() => {
    const Y = c.components[0]?.points?.map((I) => [...I]) ?? null;
    (N(Y), (C.current = Y));
  }, [c, i]);
  const O = sy(c),
    L = Math.max(O[2], O[3]) * 0.016,
    J = (Y) => {
      const I = m.current;
      if (!I) return [0, 0];
      const V = I.createSVGPoint();
      ((V.x = Y.clientX), (V.y = Y.clientY));
      const j = I.getScreenCTM();
      if (!j) return [0, 0];
      const et = V.matrixTransform(j.inverse());
      return [et.x, et.y];
    },
    F = (Y) => {
      if (Y.button !== 0) return;
      const I = J(Y);
      if (i === "draw") {
        try {
          Y.currentTarget.setPointerCapture(Y.pointerId);
        } catch {}
        ((f.current = [I]), v([I]));
        return;
      }
      if (i === "edit" && S) {
        try {
          Y.currentTarget.setPointerCapture(Y.pointerId);
        } catch {}
        let V = -1,
          j = L * 5;
        (S.forEach((et, rt) => {
          const dt = Math.hypot(et[0] - I[0], et[1] - I[1]);
          dt < j && ((j = dt), (V = rt));
        }),
          (H.current = V));
      }
    },
    R = (Y) => {
      const I = J(Y);
      if (i === "draw" && f.current) {
        const V = f.current,
          j = V.at(-1);
        if (Math.hypot(I[0] - j[0], I[1] - j[1]) > L * 1.2) {
          const et = [...V, I];
          ((f.current = et), v(et));
        }
      } else if (i === "edit" && H.current >= 0 && C.current) {
        const V = C.current.map((j, et) => (et === H.current ? I : j));
        ((C.current = V), N(V));
      }
    },
    X = (Y) => {
      try {
        Y.currentTarget.hasPointerCapture(Y.pointerId) &&
          Y.currentTarget.releasePointerCapture(Y.pointerId);
      } catch {}
      if (i === "draw" && f.current) {
        const I = f.current;
        if (I.length >= 6) p(Qh(I, c.source === "draw" ? c : null));
        else {
          const [V, j] = I[0],
            et = c.crossings.findIndex(
              (rt) => Math.hypot(rt.x - V, rt.y - j) < L * 3.2,
            );
          et >= 0 && b(et);
        }
        ((f.current = null), v(null));
      } else
        i === "edit" &&
          H.current >= 0 &&
          C.current &&
          (p(Qh(C.current, c, { close: !1 })), (H.current = null));
    },
    Q = um,
    w = c.components.map((Y) => Y.display ?? im(Y.points)),
    q = w.map((Y) => en(Y, !0)),
    P = c.components.map((Y) => en(Y.points, !0)),
    G = Math.max(
      0.06,
      Math.min(0.24, q[0].at(-1) / (c.crossingsCount * 6 + 6)),
    ),
    tt = (Y, I) => {
      if (Y.comp !== I) return null;
      if (c.components[I].display) return Y.arc;
      if (c.source !== "draw" && Y.pointIndex !== void 0)
        return q[I][Y.pointIndex * Q] ?? Y.arc;
      const V = P[I].at(-1) || 1;
      return (Y.arc / V) * q[I].at(-1);
    },
    k = (Y) => {
      const I = w[Y],
        V = q[Y],
        j = V.at(-1),
        et = c.crossings
          .map((zt) => tt(zt.under, Y))
          .filter((zt) => zt !== null),
        rt = I.map((zt, Gt) =>
          et.some((x) => {
            const $ = Math.abs(V[Gt] - x);
            return Math.min($, j - $) < G;
          }),
        ),
        dt = rt.length;
      if (!rt.some(Boolean)) return [Zh(I)];
      const Et = [];
      for (let zt = 0; zt < dt; zt++)
        !rt[zt] && rt[(zt - 1 + dt) % dt] && Et.push(zt);
      return Et.map((zt) => {
        const Gt = [];
        let x = zt;
        for (; !rt[x] && Gt.length <= dt;) (Gt.push(I[x]), (x = (x + 1) % dt));
        return Gt.length >= 2 ? Zh(Gt, !1) : "";
      }).filter(Boolean);
    },
    W = (Y) => {
      const I = cm(Y);
      if (!I) return null;
      const V = [Y.at(-1), ...I, Y[0]];
      return T.jsx("polyline", {
        points: V.map((j) => j.join(",")).join(" "),
        fill: "none",
        stroke: "rgba(80,200,255,0.4)",
        strokeWidth: L,
        strokeDasharray: `${L * 2.4} ${L * 2}`,
        pointerEvents: "none",
      });
    };
  return T.jsxs("section", {
    className: `diagram-panel ${h ? "expanded" : ""} mode-${i}`,
    children: [
      T.jsxs("header", {
        className: "diagram-header",
        children: [
          T.jsx("span", { className: "diagram-title", children: c.name }),
          T.jsx("span", { className: "diagram-spacer" }),
          ["view", "draw", "edit"].map((Y) =>
            T.jsx(
              "button",
              {
                type: "button",
                className: `button small ${i === Y ? "active" : ""}`,
                onClick: () => s(Y),
                title:
                  Y === "view"
                    ? "View crossings"
                    : Y === "draw"
                      ? "Draw a new knot"
                      : "Drag points to edit",
                children: Y === "view" ? "◉" : Y === "draw" ? uy : "✥",
              },
              Y,
            ),
          ),
          T.jsx("button", {
            type: "button",
            className: "button small",
            onClick: y,
            title: "Expand / shrink",
            children: iy,
          }),
          T.jsx("button", {
            type: "button",
            className: "button small",
            onClick: g,
            title: "Hide diagram",
            children: oc,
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
        ref: m,
        className: "diagram-svg",
        viewBox: O.join(" "),
        preserveAspectRatio: "xMidYMid meet",
        onPointerDown: F,
        onPointerMove: R,
        onPointerUp: X,
        onPointerCancel: X,
        children: [
          T.jsx("rect", {
            x: O[0],
            y: O[1],
            width: O[2],
            height: O[3],
            fill: "transparent",
          }),
          c.components.flatMap((Y, I) =>
            k(I).map((V, j) =>
              T.jsx(
                "path",
                {
                  d: V,
                  fill: "none",
                  stroke: "rgba(255,255,255,0.94)",
                  strokeWidth: L,
                  strokeLinejoin: "round",
                  strokeLinecap: "round",
                  pointerEvents: "none",
                },
                `${I}-${j}`,
              ),
            ),
          ),
          i !== "edit"
            ? c.crossings.map((Y, I) =>
                T.jsx(
                  "circle",
                  {
                    cx: Y.x,
                    cy: Y.y,
                    r: L * 3.2,
                    fill: "transparent",
                    style: { cursor: "pointer" },
                    onClick: () => b(I),
                    children: T.jsx("title", {
                      children: "Click to flip over / under",
                    }),
                  },
                  `hit-${I}`,
                ),
              )
            : null,
          i === "edit" && S
            ? S.map((Y, I) =>
                T.jsx(
                  "circle",
                  {
                    cx: Y[0],
                    cy: Y[1],
                    r: L * 1.6,
                    fill: "rgba(80,180,255,0.7)",
                    pointerEvents: "none",
                  },
                  `pt-${I}`,
                ),
              )
            : null,
          d
            ? T.jsxs(T.Fragment, {
                children: [
                  T.jsx("polyline", {
                    points: d.map((Y) => Y.join(",")).join(" "),
                    fill: "none",
                    stroke: "rgba(80,200,255,0.9)",
                    strokeWidth: L,
                    pointerEvents: "none",
                  }),
                  W(d),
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
  onChange: h,
  step: s = 0.1,
  min: y = -1 / 0,
  max: g = 1 / 0,
  format: p,
}) {
  const b = (S) => Math.max(y, Math.min(g, S)),
    m = (S) => {
      Number.isNaN(S) || h(b(S));
    },
    v = 10 ** (String(s).split(".")[1] || "").length,
    f = (S) => m(Math.round((i + S * s) * v) / v);
  return T.jsxs("label", {
    className: "number",
    children: [
      T.jsx("span", { className: "number-label", children: c }),
      T.jsxs("span", {
        className: "number-control",
        children: [
          T.jsx("button", {
            className: "plusminus minus",
            onClick: () => f(-1),
            type: "button",
            children: "−",
          }),
          T.jsx("input", {
            type: "text",
            value: p ? p(i) : String(Math.round(i * 1e3) / 1e3),
            onChange: (S) => m(parseFloat(S.target.value)),
            spellCheck: !1,
          }),
          T.jsx("button", {
            className: "plusminus plus",
            onClick: () => f(1),
            type: "button",
            children: "+",
          }),
        ],
      }),
    ],
  });
}
const om = (c, i) => Array(i).fill(c).join(" "),
  nc = (c, i = "") => ({
    name: `T(2,${c}) torus knot`,
    notation: i,
    braid: om("1", c),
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
    braid: om("1", c),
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
    nc(7, "7₁"),
    nc(9, "9₁"),
    nc(11, "11a₃₆₇"),
    nc(13),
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
const ry = {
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
  dy = {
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
  hy = (c) => ry[c] ?? dy[c] ?? c,
  ac = (c) => c >= "0" && c <= "9",
  Eu = (c = "Keep typing…") => ({
    state: "incomplete",
    tokens: [],
    error: null,
    hint: c,
  }),
  Wl = (c) => ({ state: "invalid", tokens: [], error: c, hint: null }),
  my = (c) => ({ state: "ok", tokens: c, error: null, hint: null });
function tn(c) {
  const i = Array.from(c ?? "", hy).join(""),
    h = [];
  let s = 0;
  const y = i.length,
    g = () => {
      for (; s < y && /\s/.test(i[s]);) s++;
    },
    p = () => {
      const m = s;
      for (; s < y && ac(i[s]);) s++;
      return s > m ? i.slice(m, s) : null;
    },
    b = (m) => {
      if (s >= y) return [1, "none"];
      if (i[s] === "'") return (s++, [-1, "done"]);
      if (i[s] !== "^" && i[s] !== "⁻" && i[s] !== "-") return [1, "none"];
      if (!m && i[s] === "-" && s + 1 < y && ac(i[s + 1])) return [1, "none"];
      (s++, s < y && i[s] === "{" && s++);
      let d = 1;
      if (
        (s < y &&
          (i[s] === "-" || i[s] === "+") &&
          ((d = i[s] === "-" ? -1 : 1), s++),
        s >= y)
      )
        return [d, "incomplete"];
      const v = p();
      return v === null
        ? [d, "invalid"]
        : (s < y && i[s] === "}" && s++,
          [d * (Number(v) === 1 ? 1 : -1), "done"]);
    };
  for (; g(), !(s >= y);) {
    const m = i[s];
    if (m === "σ" || m === "Σ") {
      (s++, g());
      const d = p();
      if (d === null)
        return s >= y
          ? Eu("Need a generator index after σ")
          : Wl(`Unexpected “${i[s]}” after σ`);
      const [v, f] = b(!0);
      if (f === "incomplete") return Eu("Need the exponent after ^");
      if (f === "invalid") return Wl("Invalid exponent");
      const S = Number(d);
      if (S < 1) return Wl("Generator indices start at 1");
      h.push({ index: S, sign: v });
      continue;
    }
    if (ac(m) || m === "-" || m === "+") {
      let d = 1;
      if (m === "-" || m === "+") {
        if (((d = m === "-" ? -1 : 1), s++, s >= y))
          return Eu("Need a generator index");
        if (!ac(i[s])) return Wl(`Unexpected “${i[s]}” after ${m}`);
      }
      const v = p();
      if (v === null) return Wl("Expected a generator index");
      const [f, S] = b();
      if (S === "incomplete") return Eu("Need the exponent after ^");
      if (S === "invalid") return Wl("Invalid exponent");
      const N = Number(v);
      if (N < 1) return Wl("Generator indices start at 1");
      h.push({ index: N, sign: d * f });
      continue;
    }
    return Wl(`Unknown symbol “${m}” — use e.g. “1 -2 1 -2”`);
  }
  return h.length ? my(h) : Eu("Type a braid word, e.g. 1 1 1");
}
function sm(c) {
  return c.map((i) => (i.sign > 0 ? `${i.index}` : `-${i.index}`)).join(" ");
}
const Ws = Math.PI * 2;
function _n(c, i = "Braid") {
  const h = c.length ? Math.max(...c.map((R) => R.index)) + 1 : 1,
    s = c.length,
    y = 1.45,
    g = 0.62,
    p = (R) => y + ((h - 1) / 2 - R) * g,
    b = (R) => (Ws * (R + 0.5)) / Math.max(1, s),
    m = Math.min(900, Math.max(360, s * 120)),
    d = Ws / m,
    v = Math.min(0.34, (Ws / Math.max(1, s)) * 0.35),
    f = Array.from({ length: h }, (R, X) => X),
    S = Array.from({ length: h }, () => []),
    N = [];
  c.forEach((R, X) => {
    const Q = R.index - 1,
      w = Q + 1,
      q = f[Q],
      P = f[w],
      G = R.sign > 0 ? q : P,
      tt = b(X),
      k = p(Q),
      W = p(w);
    (S[q].push({ theta: tt, from: k, to: W, k: X, over: q === G }),
      S[P].push({ theta: tt, from: W, to: k, k: X, over: P === G }),
      N.push({ theta: tt, r: (k + W) / 2, sign: R.sign }),
      ([f[Q], f[w]] = [f[w], f[Q]]));
  });
  const C = [];
  for (let R = 0; R < h; R++) {
    const X = S[R],
      Q = [];
    for (let w = 0; w < m; w++) {
      const q = w * d;
      let P = p(R);
      for (const G of X) {
        if (q < G.theta - v) break;
        if (q <= G.theta + v) {
          const tt = (q - (G.theta - v)) / (2 * v),
            k = tt * tt * (3 - 2 * tt);
          P = G.from + (G.to - G.from) * k;
          break;
        }
        P = G.to;
      }
      Q.push([P * Math.cos(q), P * Math.sin(q)]);
    }
    C.push(Q);
  }
  const H = Array.from({ length: h }, (R, X) => X);
  for (let R = 0; R < h; R++) H[f[R]] = R;
  const O = [],
    L = new Map(),
    J = new Set();
  for (let R = 0; R < h; R++) {
    if (J.has(R)) continue;
    const X = [],
      Q = [];
    let w = R;
    do {
      J.add(w);
      const G = X.length;
      X.push(...C[w]);
      for (const tt of S[w])
        Q.push({
          k: tt.k,
          pointIndex: G + (Math.round(tt.theta / d) % m),
          over: tt.over,
        });
      w = H[w];
    } while (w !== R && !J.has(w));
    const q = O.length;
    O.push({ points: X });
    const P = en(X, !0);
    for (const G of Q) {
      const tt = L.get(G.k) ?? {},
        k = G.over ? "over" : "under";
      ((tt[k] = {
        comp: q,
        arc: P[G.pointIndex] ?? 0,
        pointIndex: G.pointIndex,
      }),
        L.set(G.k, tt));
    }
  }
  const F = N.map((R, X) => {
    const Q = L.get(X) ?? {};
    return {
      x: R.r * Math.cos(R.theta),
      y: R.r * Math.sin(R.theta),
      sign: R.sign,
      over: Q.over ?? { comp: 0, arc: 0, pointIndex: 0 },
      under: Q.under ?? { comp: 0, arc: 0, pointIndex: 0 },
    };
  });
  return {
    name: i,
    source: "braid",
    braid: sm(c),
    strands: h,
    crossingsCount: s,
    components: O,
    crossings: F,
  };
}
function gy({ braid: c }) {
  const i = mt.useMemo(() => {
      const d = tn(c);
      return _n(d.tokens, "thumb");
    }, [c]),
    h = i.components.flatMap((d) => d.points),
    s = h.map((d) => d[0]),
    y = h.map((d) => d[1]),
    g = Math.min(...s) - 0.4,
    p = Math.max(...s) + 0.4,
    b = Math.min(...y) - 0.4,
    m = Math.max(...y) + 0.4;
  return T.jsx("svg", {
    viewBox: `${g} ${b} ${p - g} ${m - b}`,
    preserveAspectRatio: "xMidYMid meet",
    children: i.components.map((d, v) =>
      T.jsx(
        "path",
        {
          d:
            d.points
              .map((f, S) => `${S ? "L" : "M"} ${f[0]} ${f[1]}`)
              .join(" ") + " Z",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 0.08,
          strokeLinejoin: "round",
        },
        v,
      ),
    ),
  });
}
function vy({ open: c, current: i, onPreset: h, onClose: s }) {
  const [y, g] = mt.useState(""),
    p = Ta.filter((m) =>
      `${m.name} ${m.notation} ${m.braid} ${m.note}`
        .toLowerCase()
        .includes(y.toLowerCase()),
    ),
    b = [...new Set(p.map((m) => m.group))];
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
                          value: y,
                          onChange: (m) => g(m.target.value),
                          placeholder: "Search knots, braid words…",
                          spellCheck: !1,
                        }),
                        T.jsx("span", {
                          className: "presets-search-icon",
                          children: cy,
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
                        children: oc,
                      }),
                    }),
                  ],
                }),
                T.jsxs("div", {
                  className: "presets-list",
                  children: [
                    b.map((m) =>
                      T.jsxs(
                        "div",
                        {
                          children: [
                            T.jsx("h2", { children: m }),
                            p
                              .filter((d) => d.group === m)
                              .map((d, v) =>
                                T.jsxs(
                                  "button",
                                  {
                                    type: "button",
                                    className: `preset ${i === d.name ? "current" : ""}`,
                                    onClick: () => h(d),
                                    children: [
                                      T.jsx("span", {
                                        className: "preset-thumb",
                                        children: T.jsx(gy, { braid: d.braid }),
                                      }),
                                      T.jsxs("span", {
                                        className: "preset-content",
                                        children: [
                                          T.jsxs("span", {
                                            className: "preset-name",
                                            children: [
                                              d.name,
                                              " ",
                                              T.jsx("span", {
                                                className: "preset-notation",
                                                children: d.notation,
                                              }),
                                            ],
                                          }),
                                          T.jsxs("span", {
                                            className: "preset-formula",
                                            children: [
                                              "β = ",
                                              d.braid || "(empty)",
                                            ],
                                          }),
                                          T.jsx("span", {
                                            className: "preset-note",
                                            children: d.note,
                                          }),
                                          d.details?.map((f, S) =>
                                            T.jsx(
                                              "span",
                                              {
                                                className: "preset-detail",
                                                children: f,
                                              },
                                              S,
                                            ),
                                          ),
                                        ],
                                      }),
                                    ],
                                  },
                                  `${m}-${v}`,
                                ),
                              ),
                          ],
                        },
                        m,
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
const fm = Math.PI * 2,
  Kh = Math.PI,
  Jh = 0.05,
  rm = (c) => {
    const i = Math.atan2(c[1], c[0]);
    return i < 0 ? i + fm : i;
  },
  yy = (c, i) => `${Math.round(c * 1e6)},${Math.round(i * 1e6)}`;
function py(c, i, h) {
  const s = i[0] - c[0],
    y = i[1] - c[1],
    g = s * s + y * y;
  if (g === 0) return { t: 0, dist: Math.hypot(h[0] - c[0], h[1] - c[1]) };
  let p = ((h[0] - c[0]) * s + (h[1] - c[1]) * y) / g;
  return (
    (p = Math.max(0, Math.min(1, p))),
    { t: p, dist: Math.hypot(h[0] - (c[0] + s * p), h[1] - (c[1] + y * p)) }
  );
}
function by(c, i) {
  const h = new Map(),
    s = [],
    y = (f, S) => {
      const N = yy(f, S);
      let C = h.get(N);
      return (
        C ||
          ((C = {
            id: s.length,
            x: f,
            y: S,
            crossing: !1,
            out: [],
            incident: [],
          }),
          h.set(N, C),
          s.push(C)),
        C
      );
    },
    g = [],
    p = (f, S, N) => {
      if (f.id === S.id) return;
      const C = { id: g.length, v0: f, v1: S, comp: N };
      (g.push(C), f.incident.push(C), S.incident.push(C));
    },
    b = c.map(() => []),
    m = i.map(() => -1),
    d = (f, S) => {
      const N = c[f],
        C = N.length;
      return [N[S], N[(S + 1) % C]];
    },
    v = (f, S, N, C) => {
      if (f !== N) return !1;
      const H = c[f].length,
        O = Math.abs(S - C);
      return Math.min(O, H - O) < 2;
    };
  i.forEach((f, S) => {
    const N = f.over,
      C = f.under;
    if (N && C && Number.isInteger(N.comp) && Number.isInteger(C.comp)) {
      let L = !1;
      for (const J of [-1, 0, 1])
        for (const F of [-1, 0, 1]) {
          if (L) break;
          const R = N.pointIndex + J,
            X = C.pointIndex + F;
          if (R < 0 || X < 0 || v(N.comp, R, C.comp, X)) continue;
          const [Q, w] = d(N.comp, R % c[N.comp].length),
            [q, P] = d(C.comp, X % c[C.comp].length),
            G = ef(Q, w, q, P);
          G &&
            (Math.hypot(G.x - f.x, G.y - f.y) > 0.1 ||
              (b[N.comp].push({ seg: R % c[N.comp].length, t: G.t, cross: S }),
              b[C.comp].push({ seg: X % c[C.comp].length, t: G.u, cross: S }),
              (L = !0)));
        }
      if (L) return;
    }
    const H = [];
    for (let L = 0; L < c.length; L++) {
      const J = c[L],
        F = J.length;
      for (let R = 0; R < F; R++)
        py(J[R], J[(R + 1) % F], [f.x, f.y]).dist <= Jh &&
          H.push({ ci: L, s: R });
    }
    let O = null;
    for (let L = 0; L < H.length; L++)
      for (let J = L + 1; J < H.length; J++) {
        const F = H[L],
          R = H[J];
        if (v(F.ci, F.s, R.ci, R.s)) continue;
        const [X, Q] = d(F.ci, F.s),
          [w, q] = d(R.ci, R.s),
          P = ef(X, Q, w, q);
        if (!P) continue;
        const G = Math.hypot(P.x - f.x, P.y - f.y);
        G > Jh || ((!O || G < O.d) && (O = { d: G, p: F, q: R, hit: P }));
      }
    O &&
      (b[O.p.ci].push({ seg: O.p.s, t: O.hit.t, cross: S }),
      b[O.q.ci].push({ seg: O.q.s, t: O.hit.u, cross: S }));
  });
  for (const f of b) f.sort((S, N) => S.seg - N.seg || S.t - N.t);
  for (let f = 0; f < c.length; f++) {
    const S = c[f],
      N = S.length,
      C = b[f];
    let H = 0;
    const O = [];
    for (let L = 0; L < N; L++)
      for (O.push(y(S[L][0], S[L][1])); H < C.length && C[H].seg === L;) {
        const J = C[H];
        let F;
        if (J.cross >= 0 && m[J.cross] >= 0) F = s[m[J.cross]];
        else {
          const R = J.t,
            X = S[L],
            Q = S[(L + 1) % N];
          F = y(X[0] + (Q[0] - X[0]) * R, X[1] + (Q[1] - X[1]) * R);
        }
        (J.cross >= 0 && m[J.cross] < 0 && (m[J.cross] = F.id), O.push(F), H++);
      }
    for (let L = 0; L < O.length; L++) p(O[L], O[(L + 1) % O.length], f);
  }
  for (let f = 0; f < i.length; f++) {
    if (m[f] >= 0) {
      s[m[f]].crossing = !0;
      continue;
    }
    const S = i[f];
    let N = null,
      C = 0.06;
    for (const H of s) {
      const O = Math.hypot(H.x - S.x, H.y - S.y);
      O < C && ((C = O), (N = H));
    }
    N && ((N.crossing = !0), (m[f] = N.id));
  }
  for (const f of s) {
    for (const S of f.incident) {
      const N = S.v0 === f ? S.v1 : S.v0;
      f.out.push({
        edge: S,
        to: N,
        angle: rm([N.x - f.x, N.y - f.y]),
        dir: S.v0 === f ? 1 : -1,
        rev: null,
      });
    }
    f.out.sort((S, N) => S.angle - N.angle);
  }
  for (const f of s)
    for (const S of f.out)
      S.rev = S.to.out.find((N) => N.edge === S.edge && N.to === f) ?? null;
  return { vertices: s, edges: g, crossVertex: m };
}
function Sy(c) {
  const { vertices: i } = c,
    h = new Set(),
    s = [];
  for (const y of i)
    for (const g of y.out) {
      const p = `${g.edge.id}>${g.to.id}`;
      if (h.has(p)) continue;
      const b = [];
      let m = g;
      for (; m;) {
        const d = `${m.edge.id}>${m.to.id}`;
        if (h.has(d)) break;
        (h.add(d), b.push(m));
        const v = m.to,
          f = m.edge.v0 === v ? m.edge.v1 : m.edge.v0,
          S = rm([f.x - v.x, f.y - v.y]);
        let N = null;
        for (const C of v.out)
          C.angle < S - 1e-9 && (!N || C.angle > N.angle) && (N = C);
        (N || (N = v.out[v.out.length - 1]), (m = N));
      }
      b.length && s.push(b);
    }
  return s;
}
function Ey(c) {
  if (c.out.length !== 4) return null;
  const i = c.out.map((y) => y.angle),
    h = new Set(),
    s = [];
  for (let y = 0; y < 4; y++) {
    if (h.has(y)) continue;
    let g = -1,
      p = 1 / 0;
    for (let b = y + 1; b < 4; b++) {
      if (h.has(b)) continue;
      let m = Math.abs(i[y] - i[b]);
      m > Kh && (m = fm - m);
      const d = Math.abs(m - Kh);
      d < p && ((p = d), (g = b));
    }
    if (g < 0 || p > 0.5) return null;
    (h.add(y), h.add(g), s.push([y, g]));
  }
  return s;
}
function Ty(c, i) {
  const h = new Map(),
    s = Array.isArray(i.crossings) ? i.crossings : [],
    y = (g) => {
      const p = i.components[g.comp];
      if (!p) return null;
      const b = p.display ?? p.points,
        m = b.length,
        d = b[g.pointIndex % m],
        v = b[(g.pointIndex + 1) % m];
      return Math.atan2(v[1] - d[1], v[0] - d[0]);
    };
  for (let g = 0; g < s.length; g++) {
    const p = c.crossVertex[g],
      b = s[g];
    if (p < 0 || !b.over || !b.under) return null;
    const m = y(b.over),
      d = y(b.under);
    if (m === null || d === null) return null;
    const v = Math.sin(m - d);
    if (Math.abs(v) < 1e-9) return null;
    h.set(p, v > 0 ? 1 : -1);
  }
  return h;
}
function xy(c) {
  const { vertices: i } = c,
    h = new Map();
  for (const p of i) {
    if (!p.crossing) continue;
    const b = Ey(p);
    if (!b) return null;
    h.set(
      p.id,
      b.map(([m, d]) => {
        const v = [p.out[m], p.out[d]];
        return {
          arrival: v.find((f) => f.dir === -1),
          departure: v.find((f) => f.dir === 1),
        };
      }),
    );
  }
  if (!h.size) return 0;
  const s = (p, b) => {
      const m = h.get(p),
        d = m.find((f) => f.arrival.edge === b || f.departure.edge === b);
      return m.find((f) => f !== d).departure;
    },
    y = new Set();
  let g = 0;
  for (const [p, b] of h)
    for (const { arrival: m } of b) {
      const d = `${p}:${m.edge.id}`;
      if (y.has(d)) continue;
      g++;
      let v = p,
        f = m.edge,
        S = 0;
      for (; !y.has(`${v}:${f.id}`);) {
        if (S++ > 1e6) return null;
        y.add(`${v}:${f.id}`);
        const N = s(v, f);
        let C = N.to,
          H = N.edge;
        for (; !C.crossing;) {
          const O = C.incident.find((L) => L !== H);
          if (!O) return null;
          ((H = O), (C = O.v0 === C ? O.v1 : O.v0));
        }
        ((v = C.id), (f = H));
      }
    }
  return g;
}
function Ay(c) {
  const i = c.length;
  if (i === 0) return 1;
  const h = c.map((g) => [...g]);
  let s = 1,
    y = 1;
  for (let g = 0; g < i - 1; g++) {
    if (h[g][g] === 0) {
      let p = -1;
      for (let b = g + 1; b < i; b++)
        if (h[b][g] !== 0) {
          p = b;
          break;
        }
      if (p === -1) return 0;
      (([h[g], h[p]] = [h[p], h[g]]), (s = -s));
    }
    for (let p = g + 1; p < i; p++)
      for (let b = g + 1; b < i; b++)
        h[p][b] = (h[p][b] * h[g][g] - h[p][g] * h[g][b]) / y;
    y = h[g][g];
  }
  return s * h[i - 1][i - 1];
}
function My(c) {
  const i = c.length;
  if (i === 0) return 0;
  const h = Array.from({ length: i }, () => Array(i).fill(0));
  for (let y = 0; y < i; y++) {
    let g = 0;
    for (const p of c[y].crossings) {
      let b = 0;
      for (let m = 0; m < i; m++) m !== y && c[m].crossings.has(p) && b++;
      b > 0 && g++;
    }
    h[y][y] = g;
    for (let p = y + 1; p < i; p++) {
      let b = 0;
      for (const m of c[y].crossings) c[p].crossings.has(m) && b++;
      h[y][p] = h[p][y] = -b;
    }
  }
  const s = [];
  for (let y = 0; y < i; y++) {
    const g = h
      .filter((p, b) => b !== y)
      .map((p) => p.filter((b, m) => m !== y));
    s.push(Math.abs(Ay(g)));
  }
  return s.every((y) => y === s[0]) ? s[0] : null;
}
function Ny(c) {
  const i = Array.isArray(c.crossings) ? c.crossings : [];
  if (!i.length) return !0;
  const h = c.components.map(() => []);
  for (const s of i)
    for (const [y, g] of [
      [s.over, !0],
      [s.under, !1],
    ])
      !y ||
        !Number.isInteger(y.comp) ||
        y.comp < 0 ||
        y.comp >= h.length ||
        h[y.comp].push({ at: y.pointIndex, isOver: g });
  for (const s of h)
    if (!(s.length < 2)) {
      s.sort((y, g) => y.at - g.at);
      for (let y = 0; y < s.length; y++)
        if (s[(y + 1) % s.length].isOver === s[y].isOver) return !1;
    }
  return !0;
}
function _y(c) {
  const i = c.components.map((O) => O.display ?? O.points),
    h = Array.isArray(c.crossings) ? c.crossings : [],
    s = by(i, h),
    y = Sy(s),
    g = Ty(s, c),
    p = [];
  let b = 0;
  if (g) for (const O of g.values()) b += O;
  else p.push("degenerate crossing geometry — signs unavailable");
  const m = i.map(() => Array(i.length).fill(0));
  g &&
    h.forEach((O, L) => {
      const J = s.crossVertex[L];
      if (J < 0) return;
      const F = O.over?.comp,
        R = O.under?.comp;
      if (
        !Number.isInteger(F) ||
        !Number.isInteger(R) ||
        F === R ||
        F < 0 ||
        R < 0 ||
        F >= i.length ||
        R >= i.length
      )
        return;
      const X = g.get(J) ?? 0;
      ((m[F][R] += X / 2), (m[R][F] += X / 2));
    });
  const d = new Map();
  y.forEach((O, L) => {
    for (const J of O) {
      const F = d.get(J.edge.id);
      F ? F.push(L) : d.set(J.edge.id, [L]);
    }
  });
  const v = Array(y.length).fill(-1);
  for (let O = 0; O < y.length; O++) {
    if (v[O] !== -1) continue;
    v[O] = 0;
    const L = [O];
    for (; L.length;) {
      const J = L.pop();
      for (const F of y[J]) {
        const R = d.get(F.edge.id);
        if (R)
          for (const X of R)
            X !== J && v[X] === -1 && ((v[X] = 1 - v[J]), L.push(X));
      }
    }
  }
  const f = h.length,
    S = i.length > 1;
  let N = null;
  if (S) f > 0 && p.push("link — determinant not computed");
  else if (f === 0) N = 1;
  else if (!Ny(c)) p.push("non-alternating diagram — determinant not computed");
  else {
    const O = (R) =>
        y
          .map((X, Q) => ({ fi: Q, boundary: X }))
          .filter((X) => v[X.fi] === R)
          .map((X) => {
            const Q = new Set();
            for (const w of X.boundary) w.to.crossing && Q.add(w.to.id);
            return { crossings: Q };
          }),
      L = O(0),
      J = O(1),
      F = L.length <= J.length ? L : J;
    ((N = My(F)),
      N === null && p.push("Tait graph degenerate — determinant uncertain"));
  }
  const C = f === 0 ? i.length : g ? xy(s) : null;
  let H = null;
  if (typeof C == "number" && !S) {
    const O = (1 - (C - f)) / 2;
    Number.isInteger(O) && O >= 0
      ? (H = O)
      : p.push("Seifert surface genus not integral — check diagram");
  }
  return {
    components: i.length,
    crossings: f,
    writhe: b,
    determinant: N,
    seifertCircles: C,
    genus: H,
    linkings: m.map((O) => O.map((L) => (Number.isInteger(L) ? L : null))),
    notes: p,
  };
}
const Fh = (c) => {
  try {
    const i = tn(c);
    return i.state === "ok" ? sm(i.tokens) : null;
  } catch {
    return null;
  }
};
function ba({ label: c, value: i }) {
  return T.jsxs("div", {
    className: "props-stat",
    children: [
      T.jsx("span", { className: "props-stat-label", children: c }),
      T.jsx("span", { className: "props-stat-value", children: i ?? "—" }),
    ],
  });
}
function zy({ open: c, knot: i, braidText: h, source: s, onClose: y }) {
  const g = mt.useMemo(() => {
      if (!c) return null;
      try {
        return _y(i);
      } catch {
        return { failed: !0 };
      }
    }, [c, i]),
    p = mt.useMemo(() => {
      if (!c || s === "draw" || s === "gauss") return null;
      const m = Fh(h);
      return m ? (Ta.find((d) => Fh(d.braid) === m) ?? null) : null;
    }, [c, h, s]);
  if (!c) return null;
  if (g.failed)
    return T.jsxs(T.Fragment, {
      children: [
        T.jsx("div", { className: "presets-overlay", onClick: y }),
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
                      onClick: y,
                      title: "Close",
                      children: oc,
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
  const b = g.components > 1;
  return T.jsxs(T.Fragment, {
    children: [
      T.jsx("div", { className: "presets-overlay", onClick: y }),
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
                    onClick: y,
                    title: "Close",
                    children: oc,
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
                        T.jsx(ba, { label: "Components", value: g.components }),
                        T.jsx(ba, { label: "Crossings", value: g.crossings }),
                        T.jsx(ba, { label: "Writhe", value: g.writhe }),
                        T.jsx(ba, {
                          label: "Determinant",
                          value: g.determinant,
                        }),
                        T.jsx(ba, {
                          label: "Seifert circles",
                          value: g.seifertCircles,
                        }),
                        T.jsx(ba, {
                          label: "Genus (Seifert surface)",
                          value: g.genus,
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
                                children: g.linkings.map((m, d) =>
                                  T.jsx(
                                    "tr",
                                    {
                                      children: m.map((v, f) =>
                                        T.jsx(
                                          "td",
                                          {
                                            children:
                                              d === f
                                                ? "·"
                                                : v === null
                                                  ? "?"
                                                  : v,
                                          },
                                          f,
                                        ),
                                      ),
                                    },
                                    d,
                                  ),
                                ),
                              }),
                            }),
                          ],
                        })
                      : null,
                    g.notes.length
                      ? T.jsx("ul", {
                          className: "props-notes",
                          children: g.notes.map((m, d) =>
                            T.jsx("li", { children: m }, d),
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
                        p.details?.map((m, d) =>
                          T.jsx(
                            "p",
                            { className: "props-detail", children: m },
                            d,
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
function uc({ label: c, value: i, options: h, onChange: s }) {
  return T.jsxs("label", {
    className: "select-label",
    children: [
      T.jsx("span", { children: c }),
      T.jsx("select", {
        value: i,
        onChange: (y) => s(y.target.value),
        children: h.map((y) => {
          const g = typeof y == "string" ? y : y.value,
            p = typeof y == "string" ? y : y.label;
          return T.jsx("option", { value: g, children: p }, g);
        }),
      }),
    ],
  });
}
const Ry = 0.46,
  Cy = 0.618033988749895,
  $h = (c, i, h) => {
    const s = Math.floor(c * 6),
      y = c * 6 - s,
      g = h * (1 - i),
      p = h * (1 - y * i),
      b = h * (1 - (1 - y) * i);
    return [
      [h, b, g],
      [p, h, g],
      [g, h, b],
      [g, p, h],
      [b, g, h],
      [h, g, p],
    ][s % 6];
  },
  kh = (c, i, h) => [
    c[0] + (i[0] - c[0]) * h,
    c[1] + (i[1] - c[1]) * h,
    c[2] + (i[2] - c[2]) * h,
  ],
  Oy = (c, i, h) => {
    const s = Math.max(c, i, h),
      y = s - Math.min(c, i, h);
    let g = 0;
    return (
      y > 1e-12 &&
        (s === c
          ? (g = (i - h) / y)
          : s === i
            ? (g = (h - c) / y + 2)
            : (g = (c - i) / y + 4),
        g < 0 && (g += 6),
        (g /= 6)),
      [g, s > 0 ? y / s : 0, s]
    );
  },
  Dy = [
    { value: "none", label: "Off" },
    { value: "crossing", label: "Crossing sign" },
    { value: "component", label: "Component" },
    { value: "arc", label: "Arc position" },
  ];
function Uy(
  c,
  { colorBy: i = "none", color: h = [0.35, 0.72, 1], sampleStep: s = 0.1 } = {},
) {
  if (i === "none") return null;
  const [y, g, p] = Oy(...h),
    b = [];
  for (let m = 0; m < c.components.length; m++) {
    const d = c.components[m].points;
    if (d.length < 3) continue;
    const v = c.components[m].display ?? d,
      f = am(v, s),
      S = en(f, !0),
      N = S.at(-1) || 1,
      C = c.crossings.filter((H) => H.over.comp === m || H.under.comp === m);
    b.push(
      f.map((H, O) => {
        const L = S[O];
        if (i === "component") return $h((y + m * Cy) % 1, g, p);
        if (i === "arc") return $h((L / N + m * 0.11) % 1, 0.8, 1);
        let J = 0;
        for (const R of C)
          for (const [X, Q] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const w = R[X];
            if (w.comp !== m) continue;
            const q = Math.abs(L - w.arc),
              P = Math.min(q, N - q);
            J += Q * Math.exp(-0.5 * (P / Ry) ** 2);
          }
        const F = Math.max(-1, Math.min(1, J));
        return F >= 0 ? kh(h, [1, 0.42, 0.22], F) : kh(h, [0.25, 0.62, 1], -F);
      }),
    );
  }
  return b;
}
const Ps = ["simple", "advanced", "full", "empty"],
  jy = [
    [0.35, 0.72, 1],
    [0.75, 0.45, 1],
    [0.35, 0.95, 0.7],
    [1, 0.62, 0.35],
  ],
  By = ["ads", "gouraud", "unlit", "normal", "cel", "glass", "pbr"],
  Hy = ["perspective", "orthographic"];
function wy({
  braidText: c,
  parse: i,
  knot: h,
  source: s,
  wordStale: y,
  inputMode: g,
  options: p,
  setOption: b,
  onBraidChange: m,
  onToggleNotation: d,
  onPreset: v,
  onDraw: f,
  onFlip: S,
  onAmbiance: N,
  cameraRef: C,
}) {
  const {
      density: H,
      readable: O,
      spin: L,
      showDiagram: J,
      expanded: F,
      mode: R,
      height: X,
      radius: Q,
      color: w,
      showPresets: q,
    } = p,
    P = H === "advanced" || H === "full",
    G = H !== "empty",
    tt = J && G,
    [k, W] = mt.useState(!1),
    Y = h.components?.length ?? 1,
    I = () => b("density", Ps[(Ps.indexOf(H) + 1) % Ps.length]),
    V = () => {
      const j = C.current;
      j &&
        ((j.yaw = 1),
        (j.pitch = 0.25),
        (j.distance = 7.5),
        (j.fov = 48),
        (j.projection = "perspective"));
    };
  return (
    mt.useEffect(() => {
      const j = (et) => {
        if (et.target?.tagName !== "INPUT") {
          if (
            (et.key === "Escape" && (b("showPresets", !1), W(!1)),
            et.ctrlKey && (et.key === "ArrowLeft" || et.key === "ArrowRight"))
          ) {
            et.preventDefault();
            const rt = Ta.findIndex((Et) => Et.name === h.name),
              dt = Math.min(
                Ta.length - 1,
                Math.max(
                  0,
                  (rt < 0 ? 0 : rt) + (et.key === "ArrowRight" ? 1 : -1),
                ),
              );
            v(Ta[dt]);
          }
          et.key === "h" && I();
        }
      };
      return (
        window.addEventListener("keydown", j),
        () => window.removeEventListener("keydown", j)
      );
    }, [h.name, v, b, H]),
    T.jsxs(T.Fragment, {
      children: [
        T.jsx(vy, {
          open: q,
          current: h.name,
          onPreset: v,
          onClose: () => b("showPresets", !1),
        }),
        T.jsx(zy, {
          open: k,
          knot: h,
          braidText: c,
          source: s,
          onClose: () => W(!1),
        }),
        T.jsxs("main", {
          className: `ui ${O ? "readable" : ""} ${tt ? "has-diagram" : ""}`,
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
                        onClick: I,
                        title: "UI density (H)",
                        children: Iv,
                      }),
                      G
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: () => b("spin", !L),
                            title: L ? "Stop rotation" : "Auto-rotate",
                            children: L ? Pv : Wv,
                          })
                        : null,
                      G
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: V,
                            title: "Reset camera",
                            children: ny,
                          })
                        : null,
                      G
                        ? T.jsx("button", {
                            type: "button",
                            className: `button ${J ? "active" : ""}`,
                            onClick: () => b("showDiagram", !J),
                            title: "Toggle diagram panel",
                            children: ay,
                          })
                        : null,
                      P
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: () => b("readable", !O),
                            title: "Readable controls",
                            children: O ? ey : ly,
                          })
                        : null,
                    ],
                  }),
                }),
                G
                  ? T.jsx(Kv, {
                      text: c,
                      parse: i,
                      knot: h,
                      source: s,
                      wordStale: y,
                      inputMode: g,
                      onChange: m,
                      onToggleNotation: d,
                    })
                  : null,
              ],
            }),
            T.jsxs("div", {
              className: "ui-row ui-row-middle",
              children: [
                T.jsx("aside", {
                  className: "controls-full",
                  children: P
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
                                children: jy.map((j, et) =>
                                  T.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      className: `swatch ${w.join(",") === j.join(",") ? "active" : ""}`,
                                      style: {
                                        background: `rgb(${j.map((rt) => Math.round(rt * 255)).join(",")})`,
                                      },
                                      onClick: () => b("color", j),
                                      title: "Tube color",
                                    },
                                    et,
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
                              T.jsx(uc, {
                                label: "Ambiance",
                                value: p.ambiance,
                                options: Rv.map((j) => ({
                                  value: j,
                                  label: xu[j]?.label || j,
                                })),
                                onChange: N,
                              }),
                              T.jsx(uc, {
                                label: "Shading",
                                value: p.shading,
                                options: By,
                                onChange: (j) => b("shading", j),
                              }),
                              T.jsx(uc, {
                                label: "Color by",
                                value: p.colorBy ?? "component",
                                options: Dy,
                                onChange: (j) => b("colorBy", j),
                              }),
                              T.jsx(uc, {
                                label: "Projection",
                                value: p.projection,
                                options: Hy,
                                onChange: (j) => b("projection", j),
                              }),
                              T.jsx(se, {
                                label: "FOV",
                                value: p.fov,
                                step: 1,
                                min: 10,
                                max: 120,
                                onChange: (j) => b("fov", j),
                              }),
                              T.jsx(se, {
                                label: "Supersampling",
                                value: p.supersampling,
                                step: 0.5,
                                min: 1,
                                max: 3,
                                onChange: (j) => b("supersampling", j),
                              }),
                              T.jsx(se, {
                                label: "Detail",
                                value: p.detail ?? 24,
                                step: 2,
                                min: 6,
                                max: 64,
                                onChange: (j) => b("detail", Math.round(j)),
                              }),
                            ],
                          }),
                        ],
                      })
                    : null,
                }),
                P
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
                              value: p.ambient,
                              step: 0.05,
                              min: 0,
                              max: 1,
                              onChange: (j) => b("ambient", j),
                            }),
                            T.jsx(se, {
                              label: "Specular",
                              value: p.specular,
                              step: 0.05,
                              min: 0,
                              max: 1.5,
                              onChange: (j) => b("specular", j),
                            }),
                            T.jsx(se, {
                              label: "Shininess",
                              value: p.shininess,
                              step: 1,
                              min: 1,
                              max: 128,
                              onChange: (j) => b("shininess", j),
                            }),
                            T.jsx(se, {
                              label: "Metalness",
                              value: p.metalness ?? 0,
                              step: 0.05,
                              min: 0,
                              max: 1,
                              onChange: (j) => b("metalness", j),
                            }),
                            T.jsx(se, {
                              label: "Roughness",
                              value: p.roughness ?? 0.85,
                              step: 0.05,
                              min: 0.05,
                              max: 1,
                              onChange: (j) => b("roughness", j),
                            }),
                            T.jsx(Vh, {
                              label: "Wireframe",
                              name: "wireframe",
                              value: p.wireframe,
                              onChange: b,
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
                            T.jsx(Vh, {
                              label: "Bloom",
                              name: "bloom",
                              value: p.bloom,
                              onChange: b,
                            }),
                            T.jsx(se, {
                              label: "Strength",
                              value: p.glowStrength ?? 1,
                              step: 0.1,
                              min: 0,
                              max: 3,
                              onChange: (j) => b("glowStrength", j),
                            }),
                            T.jsx(se, {
                              label: "Threshold",
                              value: p.glowThreshold ?? 0.8,
                              step: 0.05,
                              min: 0,
                              max: 2,
                              onChange: (j) => b("glowThreshold", j),
                            }),
                            T.jsx(se, {
                              label: "Blur",
                              value: p.glowBlur ?? 2,
                              step: 0.5,
                              min: 0,
                              max: 8,
                              onChange: (j) => b("glowBlur", j),
                            }),
                            T.jsx(se, {
                              label: "Exposure",
                              value: p.exposure ?? 1,
                              step: 0.05,
                              min: 0.2,
                              max: 3,
                              onChange: (j) => b("exposure", j),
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
                G
                  ? T.jsx("button", {
                      type: "button",
                      className: "preset-button button",
                      onClick: () => b("showPresets", !0),
                      title: "Knot library",
                      children: ty,
                    })
                  : null,
                G
                  ? T.jsx("button", {
                      type: "button",
                      className: "preset-button button props-button",
                      onClick: () => W(!0),
                      title: "Knot properties",
                      children: oy,
                    })
                  : null,
                G
                  ? T.jsxs("div", {
                      className: "status",
                      children: [
                        h.name,
                        " · ",
                        h.strands,
                        " ",
                        s === "gauss"
                          ? h.strands === 1
                            ? "component"
                            : "components"
                          : h.strands === 1
                            ? "strand"
                            : "strands",
                        Y !== h.strands
                          ? T.jsxs(T.Fragment, {
                              children: [
                                " · ",
                                Y,
                                " ",
                                Y === 1 ? "component" : "components",
                              ],
                            })
                          : null,
                        " ",
                        "· ",
                        h.crossingsCount,
                        " ",
                        h.crossingsCount === 1 ? "crossing" : "crossings",
                        T.jsx("span", {
                          className: "status-hint",
                          children:
                            "drag to rotate · scroll to zoom · click crossings to flip",
                        }),
                      ],
                    })
                  : null,
                P && G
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
                            value: X,
                            step: 0.05,
                            min: 0,
                            max: 1.5,
                            onChange: (j) => b("height", j),
                          }),
                          T.jsx(se, {
                            label: "Tube",
                            value: Q,
                            step: 0.01,
                            min: 0.02,
                            max: 0.3,
                            onChange: (j) => b("radius", j),
                          }),
                          T.jsx(se, {
                            label: "Lift Anim",
                            value: p.liftAnim || 0,
                            step: 0.1,
                            min: 0,
                            max: 3,
                            onChange: (j) => b("liftAnim", j),
                          }),
                          T.jsx(se, {
                            label: "Wave Scale",
                            value: p.liftSpeed ?? 0.5,
                            step: 0.05,
                            min: 0,
                            max: 2,
                            onChange: (j) => b("liftSpeed", j),
                          }),
                          T.jsx(se, {
                            label: "Lift Chaos",
                            value: p.liftChaos || 0.1,
                            step: 0.05,
                            min: 0,
                            max: 1,
                            onChange: (j) => b("liftChaos", j),
                          }),
                        ],
                      }),
                    })
                  : null,
                J && G
                  ? T.jsx(fy, {
                      diagram: h,
                      mode: R,
                      expanded: F,
                      onMode: (j) => b("mode", j),
                      onExpand: () => b("expanded", !F),
                      onHide: () => b("showDiagram", !1),
                      onDraw: f,
                      onFlip: S,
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
const Au = Math.PI * 2,
  af = Math.PI / 2,
  Ih = 16;
function dm(c) {
  for (const i of String(c ?? "")) if (!/\s/.test(i)) return i === "[";
  return !1;
}
const Tu = (c) => ({ state: "incomplete", tokens: [], error: null, hint: c }),
  Sa = (c) => ({ state: "invalid", tokens: [], error: c, hint: null });
function lf(c) {
  const h = String(c ?? "")
    .trim()
    .replace(/[[\]]/g, "")
    .replace(/−/g, "-")
    .trim();
  if (!h) return Tu("Type a Gauss code, e.g. -1, 3, -2, 1, -3, 2");
  const s = h.includes("{") || h.includes("}"),
    y = [];
  let g = !1;
  if (!s) y.push(h);
  else {
    let d = 0,
      v = "",
      f = "";
    for (const N of h) {
      if (N === "{") {
        if ((d++, d === 1)) {
          v = "";
          continue;
        }
      } else if (N === "}" && (d--, d === 0)) {
        (y.push(v), (v = ""));
        continue;
      }
      d === 0 ? (f += N) : (v += N);
    }
    d > 0 && ((g = !0), y.push(v));
    const S = f.replace(/[,\s]/g, "");
    if (S) return Sa(`Unexpected “${S}” outside braces — wrap it in { }`);
  }
  const p = [];
  for (const d of y) {
    const v = [],
      f = d.split(/[,\s]+/).filter(Boolean);
    for (let S = 0; S < f.length; S++) {
      const N = f[S],
        C = /^([+-]?)(\d+)$/.exec(N);
      if (C) {
        const H = Number(C[2]);
        if (H < 1) return Sa("Crossing numbers start at 1");
        v.push({ cross: H, sign: C[1] === "-" ? -1 : 1 });
        continue;
      }
      return /^[+-]$/.test(N) && S === f.length - 1
        ? Tu("Need a crossing number after the sign")
        : Sa(`“${N}” is not a signed crossing number`);
    }
    p.push(v);
  }
  if (!p.length) return Tu("Keep typing…");
  if (g) return Tu("Need } to close the component");
  const b = new Map();
  for (const d of p)
    for (const v of d) b.has(v.cross) || b.set(v.cross, b.size + 1);
  for (const d of p) for (const v of d) v.cross = b.get(v.cross);
  const m = hm(p);
  return m
    ? m.level === "incomplete"
      ? Tu(m.message)
      : Sa(m.message)
    : b.size > Ih
      ? Sa(`Too many crossings (max ${Ih}) for a Gauss code`)
      : Gy(mm(p))
        ? { state: "ok", tokens: p, error: null, hint: null }
        : Sa(
            "No planar diagram realizes this code — the over/under pattern is not knot-like",
          );
}
function hm(c) {
  const i = new Map();
  for (const h of c)
    for (const s of h)
      (i.has(s.cross) || i.set(s.cross, []), i.get(s.cross).push(s.sign));
  for (const [h, s] of i) {
    if (s.length > 2)
      return {
        level: "invalid",
        message: `Crossing ${h} is visited ${s.length} times`,
      };
    if (s.length === 2 && s[0] === s[1])
      return {
        level: "invalid",
        message: `Crossing ${h} needs one over and one under visit`,
      };
    if (s.length === 1)
      return {
        level: "incomplete",
        message: `Crossing ${h} is visited once — needs two`,
      };
  }
  for (const h of c)
    for (let s = 0; s < h.length; s++)
      if (h[s].cross === h[(s + 1) % h.length].cross)
        return {
          level: "invalid",
          message: `Crossing ${h[s].cross} is visited twice in a row — untwist that curl (Reidemeister I) first`,
        };
  return null;
}
function mm(c) {
  const i = [];
  c.forEach((d, v) =>
    d.forEach((f, S) =>
      i.push({ comp: v, cross: f.cross, sign: f.sign, pos: S, len: d.length }),
    ),
  );
  const h = new Map();
  for (const d of i)
    (h.has(d.cross) || h.set(d.cross, h.size), (d.vertex = h.get(d.cross)));
  const s = (d, v) => i.find((f) => f.comp === d && f.pos === v),
    y = [];
  for (const d of i) {
    const v = s(d.comp, (d.pos + 1) % d.len);
    ((d.outEdge = y.length), y.push({ from: d, to: v }));
  }
  for (const d of i) d.inEdge = s(d.comp, (d.pos - 1 + d.len) % d.len).outEdge;
  const g = [];
  y.forEach((d, v) => {
    (g.push({ id: `${v}:out`, edge: v, vertex: d.from.vertex, role: "out" }),
      g.push({ id: `${v}:in`, edge: v, vertex: d.to.vertex, role: "in" }));
  });
  const p = [],
    b = new Map(),
    m = new Map();
  for (const d of i) (d.sign > 0 ? b : m).set(d.vertex, d);
  for (let d = 0; d < h.size; d++) {
    const v = b.get(d),
      f = m.get(d);
    if (!v || !f) throw new Error("internal: crossing without both visits");
    const S = [
      `${f.inEdge}:in`,
      `${f.outEdge}:out`,
      `${v.inEdge}:in`,
      `${v.outEdge}:out`,
    ];
    if (new Set(S).size !== 4)
      throw new Error(`degenerate crossing at vertex ${d}`);
    p.push({ k: d, O: v, U: f, uIn: S[0], uOut: S[1], oIn: S[2], oOut: S[3] });
  }
  return { comps: c, visits: i, edges: y, halfEdges: g, vertices: p };
}
function gm(c, i, h = af) {
  return i[c.k] > 0
    ? { [c.uIn]: 0, [c.oIn]: h, [c.uOut]: Math.PI, [c.oOut]: h + Math.PI }
    : { [c.uIn]: 0, [c.oOut]: h, [c.uOut]: Math.PI, [c.oIn]: h + Math.PI };
}
function Yy(c, i) {
  const { edges: h, vertices: s } = c,
    y = new Map();
  s.forEach((m, d) => i[d].forEach((v, f) => y.set(v, { k: d, i: f })));
  const g = (m, d) => {
      const { i: v } = y.get(m);
      return i[d][(v + 3) % 4];
    },
    p = new Set(),
    b = [];
  for (let m = 0; m < h.length; m++)
    for (const d of [1, -1]) {
      if (p.has(`${m}:${d}`)) continue;
      const v = [];
      let f = m,
        S = d;
      for (; !p.has(`${f}:${S}`);) {
        (p.add(`${f}:${S}`), v.push([f, S]));
        const N = h[f],
          C = S === 1 ? `${f}:in` : `${f}:out`,
          H = S === 1 ? N.to.vertex : N.from.vertex,
          O = g(C, H),
          [L, J] = O.split(":");
        ((f = Number(L)), (S = J === "out" ? 1 : -1));
      }
      b.push(v);
    }
  return b;
}
function qy(c, i) {
  const h = c.vertices.map((m) => Ly(m, i)),
    s = Yy(c, h),
    y = c.vertices.map((m, d) => d),
    g = (m) => (y[m] === m ? m : (y[m] = g(y[m])));
  for (const m of c.edges) {
    const d = g(m.from.vertex),
      v = g(m.to.vertex);
    d !== v && (y[d] = v);
  }
  const p = new Map();
  c.vertices.forEach((m) => p.set(m.k, g(m.k)));
  const b = new Map();
  for (const m of c.vertices) {
    const d = p.get(m.k);
    (b.has(d) || b.set(d, { V: 0, E: 0, F: 0 }), b.get(d).V++);
  }
  for (const m of c.edges) b.get(p.get(m.from.vertex)).E++;
  for (const m of s) {
    const d = c.edges[m[0][0]];
    b.get(p.get(d.from.vertex)).F++;
  }
  for (const { V: m, E: d, F: v } of b.values())
    if ((2 - (m - d + v)) / 2 !== 0) return null;
  return { rotations: h, faces: s };
}
function Ly(c, i) {
  const { uIn: h, uOut: s, oIn: y, oOut: g } = c;
  return i[c.k] > 0 ? [h, y, s, g] : [h, g, s, y];
}
function vm(c, i) {
  const h = c.vertices.length,
    s = [];
  for (let y = (1 << h) - 1; y >= 0 && s.length < i; y--) {
    const g = [];
    for (let b = 0; b < h; b++) g.push(y & (1 << b) ? 1 : -1);
    const p = qy(c, g);
    p && s.push({ eps: g, ...p });
  }
  return s;
}
function Gy(c) {
  return vm(c, 1)[0] ?? null;
}
function Wh(c, i, h, s = null, y = null) {
  const g = c.vertices.length,
    p = c.edges.map((R, X) => ({
      ei: X,
      u: R.from.vertex,
      v: R.to.vertex,
      fromHe: `${X}:out`,
      toHe: `${X}:in`,
    }));
  let b = h * 2654435761;
  const m = () => ((b = (b * 1103515245 + 12345) & 2147483647), b / 2147483647),
    d = 0.7 + 1.7 * m(),
    v = c.vertices.map((R) => gm(R, i, d)),
    f = [];
  for (let R = 0; R < g; R++)
    if (s)
      f.push([
        s.pos[R][0] + (m() - 0.5) * 0.5,
        s.pos[R][1] + (m() - 0.5) * 0.5,
      ]);
    else if (y) f.push([y[R][0], y[R][1]]);
    else {
      const X = (Au * R) / g + (m() - 0.5) * 0.9,
        Q = 1.3 + 0.9 * m();
      f.push([Math.cos(X) * Q, Math.sin(X) * Q]);
    }
  const S = c.vertices.map(() => m() * Au),
    N = new Array(g).fill(0),
    C = (R) => {
      const [X, Q] = R.split(":"),
        w = c.edges[Number(X)];
      return Q === "out" ? w.to.vertex : w.from.vertex;
    },
    H = c.vertices.map(() => []);
  for (const R of c.halfEdges) H[R.vertex].push(R.id);
  const O = () => {
      for (let R = 0; R < g; R++) {
        let X = 0,
          Q = 0;
        for (const q of H[R]) {
          const P = C(q);
          if (P === R) continue;
          const tt = Math.atan2(f[P][1] - f[R][1], f[P][0] - f[R][0]) - v[R][q];
          ((X += Math.cos(tt)), (Q += Math.sin(tt)));
        }
        const w = Math.hypot(X, Q);
        N[R] = w > 0.2 ? Math.atan2(Q, X) : S[R];
      }
    },
    L = p.map(() => 0.28 + 0.44 * m()),
    J = (R, X) => {
      const Q = f[R.u],
        w = f[R.v],
        q = N[R.u] + v[R.u][R.fromHe],
        P = N[R.v] + v[R.v][R.toHe],
        G = Math.hypot(w[0] - Q[0], w[1] - Q[1]),
        tt = Math.max(0.12, G * L[R.ei]),
        k = [Q[0] + Math.cos(q) * tt, Q[1] + Math.sin(q) * tt],
        W = [w[0] + Math.cos(P) * tt, w[1] + Math.sin(P) * tt],
        Y = [];
      for (let I = 0; I <= X; I++) {
        const V = I / X,
          j = 1 - V;
        Y.push([
          j ** 3 * Q[0] +
            3 * j * j * V * k[0] +
            3 * j * V * V * W[0] +
            V ** 3 * w[0],
          j ** 3 * Q[1] +
            3 * j * j * V * k[1] +
            3 * j * V * V * W[1] +
            V ** 3 * w[1],
        ]);
      }
      return Y;
    },
    F = g <= 6 ? 480 : 320;
  for (let R = 0; R < F; R++) {
    O();
    const Q = 0.64 * (1 - R / F) + 0.032,
      w = f.map(() => [0, 0]);
    for (let G = 0; G < g; G++)
      for (let tt = G + 1; tt < g; tt++) {
        const k = f[G][0] - f[tt][0],
          W = f[G][1] - f[tt][1],
          Y = Math.max(k * k + W * W, 0.04),
          I = Math.sqrt(Y),
          V = 0.6 / Y;
        ((w[G][0] += (k / I) * V),
          (w[G][1] += (W / I) * V),
          (w[tt][0] -= (k / I) * V),
          (w[tt][1] -= (W / I) * V));
      }
    for (const G of p) {
      if (G.u === G.v) continue;
      const tt = f[G.v][0] - f[G.u][0],
        k = f[G.v][1] - f[G.u][1],
        W = Math.max(Math.hypot(tt, k), 0.05),
        Y = (W - 1.5) * 0.25;
      ((w[G.u][0] += (tt / W) * Y),
        (w[G.u][1] += (k / W) * Y),
        (w[G.v][0] -= (tt / W) * Y),
        (w[G.v][1] -= (k / W) * Y));
    }
    const q = p.map((G) => J(G, 9)),
      P = 0.45;
    for (let G = 0; G < p.length; G++)
      for (let tt = G + 1; tt < p.length; tt++) {
        const k = p[G],
          W = p[tt],
          Y = [k.u, k.v].filter((j) => j === W.u || j === W.v);
        if (Y.length === 2) continue;
        const I = Y.length === 1 && k.u === Y[0] ? k.v : k.u,
          V = Y.length === 1 ? (W.u === Y[0] ? W.v : W.u) : W.v;
        for (const j of q[G])
          for (const et of q[tt]) {
            if (Y.length === 1) {
              const x = f[Y[0]];
              if (
                Math.hypot(j[0] - x[0], j[1] - x[1]) < 0.25 ||
                Math.hypot(et[0] - x[0], et[1] - x[1]) < 0.25
              )
                continue;
            }
            const rt = j[0] - et[0],
              dt = j[1] - et[1],
              Et = rt * rt + dt * dt;
            if (Et > P * P || Et < 1e-12) continue;
            const zt = Math.sqrt(Et),
              Gt = (P - zt) * 1;
            ((w[I][0] += (rt / zt) * Gt),
              (w[I][1] += (dt / zt) * Gt),
              (w[V][0] -= (rt / zt) * Gt),
              (w[V][1] -= (dt / zt) * Gt));
          }
      }
    for (let G = 0; G < g; G++)
      ((f[G][0] += w[G][0] * Q), (f[G][1] += w[G][1] * Q));
  }
  return (O(), { pos: f, edges: p, offsets: v, theta: N, arcPoints: J });
}
function Ph(c) {
  let i = c * 2654435761;
  return () => ((i = (i * 1103515245 + 12345) & 2147483647), i / 2147483647);
}
function Vy(c, i) {
  const h = [];
  for (const [s, y] of i) {
    const g = c.edges[s],
      p = y === 1 ? g.from.vertex : g.to.vertex;
    (!h.length || h[h.length - 1] !== p) && h.push(p);
  }
  return (h.length > 1 && h[0] === h[h.length - 1] && h.pop(), h);
}
function Xy(c) {
  const i = c.vertices.map(() => new Set());
  for (const h of c.edges)
    (i[h.from.vertex].add(h.to.vertex), i[h.to.vertex].add(h.from.vertex));
  return i.map((h) => [...h]);
}
function tm(c, i, h, s, y) {
  const g = Xy(c),
    p = Vy(c, h),
    b = new Set(p),
    m = c.vertices.length,
    d = new Array(m).fill(null);
  p.forEach((O, L) => {
    const J = (s * Au * L) / p.length + (y() - 0.5) * 0.06;
    d[O] = [Math.cos(J) * 1.25, Math.sin(J) * 1.25];
  });
  for (let O = 0; O < m; O++)
    d[O] || (d[O] = [(y() - 0.5) * 0.3, (y() - 0.5) * 0.3]);
  for (let O = 0; O < 800; O++) {
    let L = 0;
    for (let J = 0; J < m; J++) {
      if (b.has(J) || !g[J].length) continue;
      let F = 0,
        R = 0;
      for (const X of g[J]) ((F += d[X][0]), (R += d[X][1]));
      ((F /= g[J].length),
        (R /= g[J].length),
        (L = Math.max(L, Math.hypot(F - d[J][0], R - d[J][1]))),
        (d[J] = [F, R]));
    }
    if (L < 1e-9) break;
  }
  for (let O = 0; O < 4; O++) {
    let L = !1;
    for (let J = 0; J < m; J++)
      for (let F = J + 1; F < m; F++) {
        if (Math.hypot(d[F][0] - d[J][0], d[F][1] - d[J][1]) > 0.001) continue;
        L = !0;
        const R = (tt) => {
            if (!g[tt].length) return null;
            let k = 0,
              W = 0;
            for (const Y of g[tt]) ((k += d[Y][0]), (W += d[Y][1]));
            return [k / g[tt].length, W / g[tt].length];
          },
          X = R(J),
          Q = R(F);
        let w = 1,
          q = 0;
        if (X && Q) {
          ((w = Q[0] - X[0]), (q = Q[1] - X[1]));
          const tt = Math.hypot(w, q);
          tt < 1e-9 ? ((w = 1), (q = 0)) : ((w /= tt), (q /= tt));
        }
        const P = -q * 0.12 * (O + 1),
          G = w * 0.12 * (O + 1);
        ((d[J] = [d[J][0] - P, d[J][1] - G]),
          (d[F] = [d[F][0] + P, d[F][1] + G]));
      }
    if (!L) break;
  }
  const v = d.map((O) => O[0]),
    f = d.map((O) => O[1]),
    S = (Math.min(...v) + Math.max(...v)) / 2,
    N = (Math.min(...f) + Math.max(...f)) / 2,
    H =
      2.6 /
      Math.max(
        Math.max(...v) - Math.min(...v),
        Math.max(...f) - Math.min(...f),
        1e-6,
      );
  return d.map((O) => [(O[0] - S) * H, (O[1] - N) * H]);
}
const Qy = 0.12;
function em(c) {
  for (let i = 0; i < c.length; i++)
    for (let h = i + 1; h < c.length; h++)
      if (Math.hypot(c[h][0] - c[i][0], c[h][1] - c[i][1]) < Qy) return !1;
  return !0;
}
function Zy(c, i, h, s = af) {
  const y = c.vertices.length,
    g = c.edges.map((f, S) => ({
      ei: S,
      u: f.from.vertex,
      v: f.to.vertex,
      fromHe: `${S}:out`,
      toHe: `${S}:in`,
    })),
    p = c.vertices.map((f) => gm(f, i, s)),
    b = new Array(y).fill(0),
    m = (f) => {
      const [S, N] = f.split(":"),
        C = c.edges[Number(S)];
      return N === "out" ? C.to.vertex : C.from.vertex;
    };
  for (const f of c.vertices) {
    let S = 0,
      N = 0;
    for (const C of c.halfEdges) {
      if (C.vertex !== f.k) continue;
      const H = m(C.id);
      if (H === f.k) continue;
      const L =
        Math.atan2(h[H][1] - h[f.k][1], h[H][0] - h[f.k][0]) - p[f.k][C.id];
      ((S += Math.cos(L)), (N += Math.sin(L)));
    }
    Math.hypot(S, N) > 0.2 && (b[f.k] = Math.atan2(N, S));
  }
  const d = 0.4;
  return {
    pos: h,
    edges: g,
    offsets: p,
    theta: b,
    arcPoints: (f, S) => {
      const N = h[f.u],
        C = h[f.v],
        H = b[f.u] + p[f.u][f.fromHe],
        O = b[f.v] + p[f.v][f.toHe],
        L = Math.hypot(C[0] - N[0], C[1] - N[1]),
        J = Math.max(0.12, L * d),
        F = [N[0] + Math.cos(H) * J, N[1] + Math.sin(H) * J],
        R = [C[0] + Math.cos(O) * J, C[1] + Math.sin(O) * J],
        X = [];
      for (let Q = 0; Q <= S; Q++) {
        const w = Q / S,
          q = 1 - w;
        X.push([
          q ** 3 * N[0] +
            3 * q * q * w * F[0] +
            3 * q * w * w * R[0] +
            w ** 3 * C[0],
          q ** 3 * N[1] +
            3 * q * q * w * F[1] +
            3 * q * w * w * R[1] +
            w ** 3 * C[1],
        ]);
      }
      return X;
    },
  };
}
function Ky(c, i, h = 36) {
  const s = i.edges.map((b) => i.arcPoints(b, h)),
    y = (b, m) => {
      const d = [b[1][0] - b[0][0], b[1][1] - b[0][1]],
        v = [m[1][0] - m[0][0], m[1][1] - m[0][1]],
        f = d[0] * v[1] - d[1] * v[0];
      if (Math.abs(f) < 1e-12) return null;
      const S = [m[0][0] - b[0][0], m[0][1] - b[0][1]],
        N = (S[0] * v[1] - S[1] * v[0]) / f,
        C = (S[0] * d[1] - S[1] * d[0]) / f;
      return N <= 0.02 || N >= 0.98 || C <= 0.02 || C >= 0.98
        ? null
        : [b[0][0] + d[0] * N, b[0][1] + d[1] * N];
    },
    g = (b) => {
      const m = [];
      for (let d = 0; d < b.length - 1; d++) m.push([b[d], b[d + 1]]);
      return m;
    },
    p = (b, m, d) => {
      for (const v of [m.u, m.v])
        if (
          (v === d.u || v === d.v) &&
          Math.hypot(b[0] - i.pos[v][0], b[1] - i.pos[v][1]) < 0.15
        )
          return !0;
      return !1;
    };
  for (let b = 0; b < s.length; b++)
    for (let m = b + 1; m < s.length; m++) {
      const d = i.edges[b],
        v = i.edges[m];
      for (const f of g(s[b]))
        for (const S of g(s[m])) {
          const N = y(f, S);
          if (N && !p(N, d, v)) return !1;
        }
    }
  for (const b of s) {
    const m = g(b);
    for (let d = 0; d < m.length; d++)
      for (let v = d + 2; v < m.length; v++) if (y(m[d], m[v])) return !1;
  }
  return !0;
}
const Jy = (c, i, h, s = 96) =>
    Array.from({ length: s }, (y, g) => [
      c + h * Math.cos((Au * g) / s),
      i + h * Math.sin((Au * g) / s),
    ]),
  Fy = 0.07;
function $y(c, i, h) {
  const s = (p, b) => {
      const m = b === "out" ? p.u : p.v,
        d = b === "out" ? p.fromHe : p.toHe;
      return i.theta[m] + i.offsets[m][d];
    },
    y = new Map();
  return {
    polys: h.map((p, b) => {
      if (!p.length) return null;
      const m = [];
      return (
        p.forEach((d, v) => {
          const f = c.visits.find((J) => J.comp === b && J.pos === v);
          (y.set(`${b}:${v}`, m.length), m.push([...i.pos[f.vertex]]));
          const S = i.edges[f.outEdge],
            N = i.arcPoints(S, 10).slice(1, -1),
            C = Math.hypot(
              i.pos[S.v][0] - i.pos[S.u][0],
              i.pos[S.v][1] - i.pos[S.u][1],
            ),
            H = Math.min(Fy, 0.2 * Math.max(0.12, 0.42 * C)),
            O = s(S, "out"),
            L = s(S, "in");
          ((N[0] = [
            i.pos[S.u][0] + H * Math.cos(O),
            i.pos[S.u][1] + H * Math.sin(O),
          ]),
            (N[N.length - 1] = [
              i.pos[S.v][0] + H * Math.cos(L),
              i.pos[S.v][1] + H * Math.sin(L),
            ]),
            m.push(...N));
        }),
        m
      );
    }),
    pointIndexOf: y,
  };
}
function ky(c, i, h) {
  const s = c.vertices.map((b) => i.pos[b.k]),
    y = (b, m) => {
      const d = [b[1][0] - b[0][0], b[1][1] - b[0][1]],
        v = [m[1][0] - m[0][0], m[1][1] - m[0][1]],
        f = d[0] * v[1] - d[1] * v[0];
      if (Math.abs(f) < 1e-12) return null;
      const S = [m[0][0] - b[0][0], m[0][1] - b[0][1]],
        N = (S[0] * v[1] - S[1] * v[0]) / f,
        C = (S[0] * d[1] - S[1] * d[0]) / f;
      return N <= 0 || N >= 1 || C <= 0 || C >= 1
        ? null
        : [b[0][0] + d[0] * N, b[0][1] + d[1] * N];
    },
    g = (b) => b.map((m, d) => [m, b[(d + 1) % b.length]]),
    p = h.filter(Boolean).map(g);
  for (let b = 0; b < p.length; b++)
    for (let m = b; m < p.length; m++)
      for (let d = 0; d < p[b].length; d++)
        for (let v = m === b ? d + 1 : 0; v < p[m].length; v++) {
          if (b === m && (v === d + 1 || (d === 0 && v === p[b].length - 1)))
            continue;
          const f = y(p[b][d], p[m][v]);
          if (f && !s.some((S) => Math.hypot(f[0] - S[0], f[1] - S[1]) < 0.15))
            return !1;
        }
  return !0;
}
function ym(c, i = "Gauss code") {
  const h = hm(c);
  if (h) throw new Error(h.message);
  const s = mm(c),
    y = s.vertices.length,
    g = c.map(() => null),
    p = [];
  if (y > 0) {
    const m = vm(s, y <= 4 ? 4 : 2);
    if (!m.length)
      throw new Error(
        "No planar diagram realizes this code — the over/under pattern is not knot-like",
      );
    let d = null,
      v = null,
      f = null;
    const S = (F, R) => {
      if (!em(F.pos) || !Ky(s, F)) return !1;
      const X = $y(s, F, c);
      return ky(s, F, X.polys) ? ((d = F), (v = R), (f = X), !0) : !1;
    };
    if (
      (() => {
        const F = s.vertices.map(() => []);
        for (const Q of s.edges)
          (F[Q.from.vertex].push(Q.to.vertex),
            F[Q.to.vertex].push(Q.from.vertex));
        const R = new Set([0]),
          X = [0];
        for (; X.length;)
          for (const Q of F[X.pop()]) R.has(Q) || (R.add(Q), X.push(Q));
        return R.size === y;
      })()
    ) {
      const F = [af, 1.2, 2];
      t: for (const R of m) {
        const X = [...R.faces].sort((Q, w) => w.length - Q.length);
        for (let Q = 0; Q < X.length; Q++)
          for (const w of [1, -1]) {
            const q = Ph(Q * 2 + (w > 0 ? 0 : 1) + 1),
              P = tm(s, R, X[Q], w, q);
            if (em(P)) {
              for (const G of F) if (S(Zy(s, R.eps, P, G), R)) break t;
            }
          }
      }
      if (!d)
        t: for (const R of m) {
          const X = [...R.faces]
            .sort((Q, w) => w.length - Q.length)
            .slice(0, 6);
          for (let Q = 0; Q < X.length; Q++)
            for (const w of [1, -1]) {
              const q = Ph(Q * 2 + (w > 0 ? 1 : 2)),
                P = tm(s, R, X[Q], w, q),
                G = Q * 2 + (w > 0 ? 1 : 2);
              if (S(Wh(s, R.eps, G, null, P), R)) break t;
            }
        }
    }
    if (!d) {
      const F = y <= 4 ? 48 : y <= 6 ? 24 : y <= 10 ? 16 : 8;
      for (const R of m) {
        let X = null;
        for (let Q = 1; Q <= F && !d; Q++) {
          const w = Wh(s, R.eps, Q, X);
          S(w, R) || (X = { pos: w.pos.map((q) => [...q]) });
        }
      }
    }
    if (!d) throw new Error("Could not lay out this Gauss code in the plane");
    const C = v,
      { polys: H, pointIndexOf: O } = f;
    H.forEach((F, R) => {
      F && (g[R] = { points: F });
    });
    const L = g.map((F) => {
        const R = [0];
        for (let X = 1; X < F.points.length; X++)
          R.push(
            R[X - 1] +
              Math.hypot(
                F.points[X][0] - F.points[X - 1][0],
                F.points[X][1] - F.points[X - 1][1],
              ),
          );
        return R;
      }),
      J = (F) => {
        const R = O.get(`${F.comp}:${F.pos}`);
        return { comp: F.comp, arc: L[F.comp][R], pointIndex: R };
      };
    s.vertices.forEach((F) => {
      p.push({
        x: d.pos[F.k][0],
        y: d.pos[F.k][1],
        sign: C.eps[F.k],
        over: J(F.O),
        under: J(F.U),
      });
    });
  }
  const b = c.map((m, d) => (m.length ? -1 : d)).filter((m) => m >= 0);
  if (b.length) {
    let m = -1 / 0,
      d = 1 / 0,
      v = -1 / 0,
      f = !1;
    for (const C of g)
      if (C) {
        f = !0;
        for (const [H, O] of C.points)
          ((m = Math.max(m, H)), (d = Math.min(d, O)), (v = Math.max(v, O)));
      }
    const S = f ? 0.55 : 0.8,
      N = 2 * S + 0.5;
    b.forEach((C, H) => {
      const O = f ? m + 1.2 + S + H * N : (H - (b.length - 1) / 2) * N,
        L = f ? (d + v) / 2 : 0;
      g[C] = { points: Jy(O, L, S) };
    });
  }
  return {
    name: i,
    source: "gauss",
    braid: "",
    strands: c.length,
    crossingsCount: y,
    components: g,
    crossings: p,
  };
}
const pm = Math.PI * 2,
  Iy = (c) => c - Math.floor(c),
  Wy = (c) => Iy(Math.sin(c * 91.7) * 47453.7) * pm,
  Py = 7,
  t2 = (c, i) => Math.exp(-0.5 * ((c - i) / 1.1) ** 2);
function e2(
  c,
  {
    height: i = 0.45,
    time: h = 0,
    waveScale: s = 1,
    animChaos: y = 0,
    sampleStep: g = 0.1,
  } = {},
) {
  const b = [];
  for (let C = 0; C < c.components.length; C++) {
    const H = c.components[C].points;
    if (H.length < 3) continue;
    const O = c.components[C].display ?? H,
      L = am(O, g),
      J = en(L, !0),
      F = J.at(-1),
      R = c.crossings.filter((Q) => Q.over.comp === C || Q.under.comp === C),
      X = L.map(([Q, w], q) => {
        const P = J[q];
        let G = 0;
        for (const tt of R)
          for (const [k, W] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const Y = tt[k];
            if (Y.comp !== C) continue;
            const I = Math.abs(P - Y.arc),
              V = Math.min(I, F - I),
              j = Math.exp(-0.5 * (V / 0.46) ** 2);
            G += W * i * j;
          }
        if (y > 0) {
          const tt = (P / F) * pm,
            k = 1 + s * 2.5;
          let W = 0,
            Y = 0;
          for (let I = 1; I <= Py; I++) {
            const V = t2(I, k);
            if (V < 0.01) continue;
            const j = I * tt + Wy(I),
              et = I * 1.9 * h;
            ((W +=
              V *
              (0.65 * Math.sin(j) * Math.cos(et) + 0.35 * Math.sin(j - et))),
              (Y += V));
          }
          G += (W / (Y || 1)) * y * i;
        }
        return [Q, w, G];
      });
    b.push(nm(X, 0.35, 6));
  }
  const m = b.flat();
  if (!m.length) return b;
  const d = [1 / 0, 1 / 0, 1 / 0],
    v = [-1 / 0, -1 / 0, -1 / 0];
  for (const C of m)
    for (let H = 0; H < 3; H++)
      ((d[H] = Math.min(d[H], C[H])), (v[H] = Math.max(v[H], C[H])));
  const f = d.map((C, H) => (C + v[H]) / 2),
    N = 3.4 / Math.max(...v.map((C, H) => C - d[H]), 0.001);
  return b.map((C) => C.map((H) => H.map((O, L) => (O - f[L]) * N)));
}
const Nn = (c, i) => [
    c[1] * i[2] - c[2] * i[1],
    c[2] * i[0] - c[0] * i[2],
    c[0] * i[1] - c[1] * i[0],
  ],
  Pl = (c, i) => c[0] * i[0] + c[1] * i[1] + c[2] * i[2],
  ic = (c) => {
    const i = Math.hypot(c[0], c[1], c[2]) || 1;
    return [c[0] / i, c[1] / i, c[2] / i];
  },
  lm = (c, i, h) => {
    const s = Math.cos(h),
      y = Math.sin(h),
      g = Nn(i, c),
      p = Pl(i, c) * (1 - s);
    return [
      c[0] * s + g[0] * y + i[0] * p,
      c[1] * s + g[1] * y + i[1] * p,
      c[2] * s + g[2] * y + i[2] * p,
    ];
  };
function l2(c, i = 0.09, h = 14, s = null) {
  const y = [],
    g = [],
    p = [],
    b = [],
    m = [];
  let d = 0;
  for (let v = 0; v < c.length; v++) {
    const f = c[v],
      S = f.length;
    if (S < 3) continue;
    const N = s?.[v] ?? null,
      C = f.map((q, P) =>
        ic([
          f[(P + 1) % S][0] - f[(P - 1 + S) % S][0],
          f[(P + 1) % S][1] - f[(P - 1 + S) % S][1],
          f[(P + 1) % S][2] - f[(P - 1 + S) % S][2],
        ]),
      ),
      H = (q, P, G) => {
        const tt = Nn(C[P], C[G]),
          k = Math.hypot(...tt);
        if (k > 1e-8) {
          const Y = Math.acos(Math.max(-1, Math.min(1, Pl(C[P], C[G]))));
          q = lm(
            q,
            tt.map((I) => I / k),
            Y,
          );
        }
        const W = Pl(q, C[G]);
        return ic([q[0] - C[G][0] * W, q[1] - C[G][1] * W, q[2] - C[G][2] * W]);
      },
      O = Nn(C[0], [0, 0, 1]),
      L = ic(Math.hypot(...O) > 0.1 ? O : Nn(C[0], [0, 1, 0]));
    let J = L;
    for (let q = 1; q < S; q++) J = H(J, q - 1, q);
    const F = C[0];
    let R = H(J, S - 1, 0);
    const X = Math.atan2(Pl(Nn(R, L), F), Pl(R, L)),
      Q = [[L.slice(), Nn(C[0], L)]];
    let w = L;
    for (let q = 1; q < S; q++)
      ((w = H(w, q - 1, q)),
        (w = lm(w, C[q], X / S)),
        (w = ic([
          w[0] - C[q][0] * Pl(w, C[q]),
          w[1] - C[q][1] * Pl(w, C[q]),
          w[2] - C[q][2] * Pl(w, C[q]),
        ])),
        Q.push([w.slice(), Nn(C[q], w)]));
    for (let q = 0; q < S; q++) {
      const P = f[q],
        [G, tt] = Q[q],
        k = N?.[q];
      for (let W = 0; W < h; W++) {
        const Y = (W / h) * Math.PI * 2,
          I = G[0] * Math.cos(Y) + tt[0] * Math.sin(Y),
          V = G[1] * Math.cos(Y) + tt[1] * Math.sin(Y),
          j = G[2] * Math.cos(Y) + tt[2] * Math.sin(Y);
        (y.push(P[0] + I * i, P[1] + V * i, P[2] + j * i),
          g.push(I, V, j),
          s && p.push(k ? k[0] : 1, k ? k[1] : 1, k ? k[2] : 1));
      }
    }
    for (let q = 0; q < S; q++) {
      const P = (q + 1) % S;
      for (let G = 0; G < h; G++) {
        const tt = (G + 1) % h,
          k = d + q * h + G,
          W = d + q * h + tt,
          Y = d + P * h + G,
          I = d + P * h + tt;
        (b.push(k, Y, W, W, Y, I), G % 3 !== 0 && m.push(k, W, W, Y));
      }
    }
    d += S * h;
  }
  return {
    positions: new Float32Array(y),
    normals: new Float32Array(g),
    indices: new Uint32Array(b),
    wireIndices: new Uint32Array(m),
    colors: s ? new Float32Array(p) : null,
  };
}
const tf = "1 1 1",
  n2 = "-1, 3, -2, 1, -3, 2",
  a2 = {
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
  u2 = (c) =>
    btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(c)))),
  bm = (c) =>
    JSON.parse(
      new TextDecoder().decode(
        Uint8Array.from(atob(c), (i) => i.charCodeAt(0)),
      ),
    );
function Sm(c, i) {
  !i ||
    !("glow" in i) ||
    ((c.bloom = c.bloom !== !1 && i.glow !== !1), delete c.glow);
}
function i2() {
  let c = {};
  try {
    window.location.hash && (c = bm(window.location.hash.slice(1)));
  } catch (f) {
    console.warn("Ignoring invalid link state", f);
  }
  const i = typeof c.b == "string",
    h =
      c.m === "braid" || c.m === "gauss"
        ? c.m
        : i
          ? dm(c.b)
            ? "gauss"
            : "braid"
          : "gauss",
    s = h === "gauss" ? n2 : tf,
    y = i ? c.b : s,
    g = h === "gauss",
    p = g ? lf(y) : tn(y),
    b = { ...a2, ...(c.o ?? {}) };
  ((b.showPresets = !1), Sm(b, c.o));
  const m = p.state === "ok";
  let d,
    v = "preset";
  if (m)
    try {
      ((d = g ? ym(p.tokens) : _n(p.tokens)), (v = g ? "gauss" : "preset"));
    } catch (f) {
      (console.warn("Ignoring unsolvable link state", f),
        (d = _n(tn(tf).tokens)));
    }
  else d = _n(tn(tf).tokens);
  return { braid: m ? y : s, diagram: d, source: v, inputMode: h, options: b };
}
function c2() {
  const [c] = mt.useState(i2),
    [i, h] = mt.useState(c.braid),
    [s, y] = mt.useState(c.inputMode),
    [g, p] = mt.useState(c.diagram),
    [b, m] = mt.useState(c.source),
    [d, v] = mt.useState(c.options),
    f = mt.useRef(null),
    S = mt.useMemo(() => (s === "gauss" ? lf(i) : tn(i)), [i, s]),
    N = mt.useRef(0),
    [C, H] = mt.useState(0);
  mt.useEffect(() => {
    if (!d.liftAnim) return;
    let k = performance.now(),
      W;
    const Y = (I) => {
      const V = Math.min(0.1, (I - k) * 0.001);
      ((k = I),
        (N.current += V * d.liftAnim),
        H(N.current),
        (W = requestAnimationFrame(Y)));
    };
    return ((W = requestAnimationFrame(Y)), () => cancelAnimationFrame(W));
  }, [d.liftAnim]);
  const O = d.detail ?? 24,
    L = 2.4 / O,
    J = mt.useMemo(
      () =>
        e2(g, {
          height: d.height,
          time: C,
          waveScale: d.liftSpeed ?? 1,
          animChaos: d.liftChaos ?? 0,
          sampleStep: L,
        }),
      [g, d.height, C, d.liftSpeed, d.liftChaos, L],
    ),
    F = mt.useMemo(() => {
      const k = Uy(g, { colorBy: d.colorBy, color: d.color, sampleStep: L });
      return l2(J, d.radius, O, k);
    }, [J, g, d.radius, d.colorBy, d.color, O, L]),
    R = mt.useMemo(() => {
      if (b === "draw" || b === "gauss" || s !== "braid" || S.state !== "ok")
        return !1;
      const k = _n(S.tokens),
        W = g.crossings;
      return W.length !== k.crossings.length
        ? !0
        : W.some(
            (Y, I) =>
              Y.over.pointIndex !== k.crossings[I].over.pointIndex ||
              Y.under.pointIndex !== k.crossings[I].under.pointIndex,
          );
    }, [g, b, s, S]),
    X = mt.useCallback((k, W) => {
      v((Y) => (Y[k] === W ? Y : { ...Y, [k]: W }));
    }, []),
    Q = mt.useCallback((k, W) => {
      h(k);
      const Y = W === "gauss" ? lf(k) : tn(k);
      if (Y.state === "ok")
        try {
          (W === "gauss"
            ? (p(ym(Y.tokens)), m("gauss"))
            : (p(_n(Y.tokens)), m("braid")),
            v((I) => ({ ...I, mode: "view" })));
        } catch (I) {
          console.warn("Could not lay out this Gauss code", I);
        }
    }, []),
    w = mt.useCallback((k) => Q(k, s), [Q, s]),
    q = mt.useCallback(() => {
      const k = s === "gauss" ? "braid" : "gauss";
      (y(k), Q(i, k));
    }, [Q, s, i]),
    P = mt.useCallback((k) => {
      (h(k.braid), y("braid"));
      const W = tn(k.braid).tokens;
      (p(_n(W, k.name)),
        m("preset"),
        v((Y) => ({ ...Y, showPresets: !1, mode: "view" })));
    }, []),
    G = mt.useCallback((k) => {
      (p(k), m("draw"));
    }, []),
    tt = mt.useCallback((k) => {
      p((W) => ({
        ...W,
        crossings: W.crossings.map((Y, I) =>
          I === k ? { ...Y, over: Y.under, under: Y.over } : Y,
        ),
      }));
    }, []);
  return (
    mt.useEffect(() => {
      const k = { b: i, o: { ...d, showPresets: !1 }, m: s };
      try {
        window.history.replaceState(null, "", `#${u2(k)}`);
      } catch (W) {
        console.warn("Could not save link state", W);
      }
    }, [i, d, s]),
    mt.useEffect(() => {
      const k = () => {
        try {
          if (!window.location.hash) return;
          const W = bm(window.location.hash.slice(1));
          if (typeof W.b == "string") {
            const Y =
              W.m === "braid" || W.m === "gauss"
                ? W.m
                : dm(W.b)
                  ? "gauss"
                  : "braid";
            (y(Y), Q(W.b, Y));
          }
          W.o &&
            v((Y) => {
              const I = { ...Y, ...W.o, showPresets: !1 };
              return (Sm(I, W.o), I);
            });
        } catch (W) {
          console.warn("Could not restore link state", W);
        }
      };
      return (
        window.addEventListener("popstate", k),
        () => window.removeEventListener("popstate", k)
      );
    }, [Q]),
    T.jsxs(T.Fragment, {
      children: [
        T.jsx(Zv, { mesh: F, spin: d.spin, options: d, cameraRef: f }),
        T.jsx(wy, {
          braidText: i,
          parse: S,
          knot: g,
          source: b,
          wordStale: R,
          inputMode: s,
          options: d,
          setOption: X,
          onBraidChange: w,
          onToggleNotation: q,
          onPreset: P,
          onDraw: G,
          onFlip: tt,
          onAmbiance: (k) => {
            const W = xu[k];
            W &&
              v((Y) => ({
                ...Y,
                ...W,
                ambiance: k,
                supersampling: Y.supersampling,
              }));
          },
          cameraRef: f,
        }),
      ],
    })
  );
}
zv.createRoot(document.getElementById("root")).render(T.jsx(c2, {}));
