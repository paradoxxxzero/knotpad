(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const v of document.querySelectorAll('link[rel="modulepreload"]')) s(v);
  new MutationObserver((v) => {
    for (const g of v)
      if (g.type === "childList")
        for (const b of g.addedNodes)
          b.tagName === "LINK" && b.rel === "modulepreload" && s(b);
  }).observe(document, { childList: !0, subtree: !0 });
  function y(v) {
    const g = {};
    return (
      v.integrity && (g.integrity = v.integrity),
      v.referrerPolicy && (g.referrerPolicy = v.referrerPolicy),
      v.crossOrigin === "use-credentials"
        ? (g.credentials = "include")
        : v.crossOrigin === "anonymous"
          ? (g.credentials = "omit")
          : (g.credentials = "same-origin"),
      g
    );
  }
  function s(v) {
    if (v.ep) return;
    v.ep = !0;
    const g = y(v);
    fetch(v.href, g);
  }
})();
function rv(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default")
    ? c.default
    : c;
}
var Qs = { exports: {} },
  pu = {};
var Rm;
function dv() {
  if (Rm) return pu;
  Rm = 1;
  var c = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function y(s, v, g) {
    var b = null;
    if (
      (g !== void 0 && (b = "" + g),
      v.key !== void 0 && (b = "" + v.key),
      "key" in v)
    ) {
      g = {};
      for (var p in v) p !== "key" && (g[p] = v[p]);
    } else g = v;
    return (
      (v = g.ref),
      { $$typeof: c, type: s, key: b, ref: v !== void 0 ? v : null, props: g }
    );
  }
  return ((pu.Fragment = i), (pu.jsx = y), (pu.jsxs = y), pu);
}
var Cm;
function mv() {
  return (Cm || ((Cm = 1), (Qs.exports = dv())), Qs.exports);
}
var T = mv(),
  Zs = { exports: {} },
  bu = {},
  Ks = { exports: {} },
  Js = {};
var Om;
function hv() {
  return (
    Om ||
      ((Om = 1),
      (function (c) {
        function i(w, j) {
          var tt = w.length;
          w.push(j);
          t: for (; 0 < tt;) {
            var rt = (tt - 1) >>> 1,
              dt = w[rt];
            if (0 < v(dt, j)) ((w[rt] = j), (w[tt] = dt), (tt = rt));
            else break t;
          }
        }
        function y(w) {
          return w.length === 0 ? null : w[0];
        }
        function s(w) {
          if (w.length === 0) return null;
          var j = w[0],
            tt = w.pop();
          if (tt !== j) {
            w[0] = tt;
            t: for (var rt = 0, dt = w.length, bt = dt >>> 1; rt < bt;) {
              var Rt = 2 * (rt + 1) - 1,
                Gt = w[Rt],
                x = Rt + 1,
                X = w[x];
              if (0 > v(Gt, tt))
                x < dt && 0 > v(X, Gt)
                  ? ((w[rt] = X), (w[x] = tt), (rt = x))
                  : ((w[rt] = Gt), (w[Rt] = tt), (rt = Rt));
              else if (x < dt && 0 > v(X, tt))
                ((w[rt] = X), (w[x] = tt), (rt = x));
              else break t;
            }
          }
          return j;
        }
        function v(w, j) {
          var tt = w.sortIndex - j.sortIndex;
          return tt !== 0 ? tt : w.id - j.id;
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
          var b = Date,
            p = b.now();
          c.unstable_now = function () {
            return b.now() - p;
          };
        }
        var h = [],
          m = [],
          d = 1,
          r = null,
          S = 3,
          z = !1,
          C = !1,
          B = !1,
          U = !1,
          q = typeof setTimeout == "function" ? setTimeout : null,
          J = typeof clearTimeout == "function" ? clearTimeout : null,
          Q = typeof setImmediate < "u" ? setImmediate : null;
        function Y(w) {
          for (var j = y(m); j !== null;) {
            if (j.callback === null) s(m);
            else if (j.startTime <= w)
              (s(m), (j.sortIndex = j.expirationTime), i(h, j));
            else break;
            j = y(m);
          }
        }
        function I(w) {
          if (((B = !1), Y(w), !C))
            if (y(h) !== null) ((C = !0), W || ((W = !0), F()));
            else {
              var j = y(m);
              j !== null && Z(I, j.startTime - w);
            }
        }
        var W = !1,
          k = -1,
          L = 5,
          $ = -1;
        function K() {
          return U ? !0 : !(c.unstable_now() - $ < L);
        }
        function lt() {
          if (((U = !1), W)) {
            var w = c.unstable_now();
            $ = w;
            var j = !0;
            try {
              t: {
                ((C = !1), B && ((B = !1), J(k), (k = -1)), (z = !0));
                var tt = S;
                try {
                  e: {
                    for (
                      Y(w), r = y(h);
                      r !== null && !(r.expirationTime > w && K());
                    ) {
                      var rt = r.callback;
                      if (typeof rt == "function") {
                        ((r.callback = null), (S = r.priorityLevel));
                        var dt = rt(r.expirationTime <= w);
                        if (((w = c.unstable_now()), typeof dt == "function")) {
                          ((r.callback = dt), Y(w), (j = !0));
                          break e;
                        }
                        (r === y(h) && s(h), Y(w));
                      } else s(h);
                      r = y(h);
                    }
                    if (r !== null) j = !0;
                    else {
                      var bt = y(m);
                      (bt !== null && Z(I, bt.startTime - w), (j = !1));
                    }
                  }
                  break t;
                } finally {
                  ((r = null), (S = tt), (z = !1));
                }
                j = void 0;
              }
            } finally {
              j ? F() : (W = !1);
            }
          }
        }
        var F;
        if (typeof Q == "function")
          F = function () {
            Q(lt);
          };
        else if (typeof MessageChannel < "u") {
          var P = new MessageChannel(),
            H = P.port2;
          ((P.port1.onmessage = lt),
            (F = function () {
              H.postMessage(null);
            }));
        } else
          F = function () {
            q(lt, 0);
          };
        function Z(w, j) {
          k = q(function () {
            w(c.unstable_now());
          }, j);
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
              : (L = 0 < w ? Math.floor(1e3 / w) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return S;
          }),
          (c.unstable_next = function (w) {
            switch (S) {
              case 1:
              case 2:
              case 3:
                var j = 3;
                break;
              default:
                j = S;
            }
            var tt = S;
            S = j;
            try {
              return w();
            } finally {
              S = tt;
            }
          }),
          (c.unstable_requestPaint = function () {
            U = !0;
          }),
          (c.unstable_runWithPriority = function (w, j) {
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
            var tt = S;
            S = w;
            try {
              return j();
            } finally {
              S = tt;
            }
          }),
          (c.unstable_scheduleCallback = function (w, j, tt) {
            var rt = c.unstable_now();
            switch (
              (typeof tt == "object" && tt !== null
                ? ((tt = tt.delay),
                  (tt = typeof tt == "number" && 0 < tt ? rt + tt : rt))
                : (tt = rt),
              w)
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
              (dt = tt + dt),
              (w = {
                id: d++,
                callback: j,
                priorityLevel: w,
                startTime: tt,
                expirationTime: dt,
                sortIndex: -1,
              }),
              tt > rt
                ? ((w.sortIndex = tt),
                  i(m, w),
                  y(h) === null &&
                    w === y(m) &&
                    (B ? (J(k), (k = -1)) : (B = !0), Z(I, tt - rt)))
                : ((w.sortIndex = dt),
                  i(h, w),
                  C || z || ((C = !0), W || ((W = !0), F()))),
              w
            );
          }),
          (c.unstable_shouldYield = K),
          (c.unstable_wrapCallback = function (w) {
            var j = S;
            return function () {
              var tt = S;
              S = j;
              try {
                return w.apply(this, arguments);
              } finally {
                S = tt;
              }
            };
          }));
      })(Js)),
    Js
  );
}
var Dm;
function gv() {
  return (Dm || ((Dm = 1), (Ks.exports = hv())), Ks.exports);
}
var Fs = { exports: {} },
  gt = {};
var Um;
function vv() {
  if (Um) return gt;
  Um = 1;
  var c = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    y = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    v = Symbol.for("react.profiler"),
    g = Symbol.for("react.consumer"),
    b = Symbol.for("react.context"),
    p = Symbol.for("react.forward_ref"),
    h = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    d = Symbol.for("react.lazy"),
    r = Symbol.for("react.activity"),
    S = Symbol.for("react.view_transition"),
    z = Symbol.iterator;
  function C(x) {
    return x === null || typeof x != "object"
      ? null
      : ((x = (z && x[z]) || x["@@iterator"]),
        typeof x == "function" ? x : null);
  }
  var B = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    U = Object.assign,
    q = {};
  function J(x, X, it) {
    ((this.props = x),
      (this.context = X),
      (this.refs = q),
      (this.updater = it || B));
  }
  ((J.prototype.isReactComponent = {}),
    (J.prototype.setState = function (x, X) {
      if (typeof x != "object" && typeof x != "function" && x != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, x, X, "setState");
    }),
    (J.prototype.forceUpdate = function (x) {
      this.updater.enqueueForceUpdate(this, x, "forceUpdate");
    }));
  function Q() {}
  Q.prototype = J.prototype;
  function Y(x, X, it) {
    ((this.props = x),
      (this.context = X),
      (this.refs = q),
      (this.updater = it || B));
  }
  var I = (Y.prototype = new Q());
  ((I.constructor = Y), U(I, J.prototype), (I.isPureReactComponent = !0));
  var W = Array.isArray;
  function k() {}
  var L = { H: null, A: null, T: null, S: null },
    $ = Object.prototype.hasOwnProperty;
  function K(x, X, it) {
    var ct = it.ref;
    return {
      $$typeof: c,
      type: x,
      key: X,
      ref: ct !== void 0 ? ct : null,
      props: it,
    };
  }
  function lt(x, X) {
    return K(x.type, X, x.props);
  }
  function F(x) {
    return typeof x == "object" && x !== null && x.$$typeof === c;
  }
  function P(x) {
    var X = { "=": "=0", ":": "=2" };
    return (
      "$" +
      x.replace(/[=:]/g, function (it) {
        return X[it];
      })
    );
  }
  var H = /\/+/g;
  function Z(x, X) {
    return typeof x == "object" && x !== null && x.key != null
      ? P("" + x.key)
      : X.toString(36);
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
            ? x.then(k, k)
            : ((x.status = "pending"),
              x.then(
                function (X) {
                  x.status === "pending" &&
                    ((x.status = "fulfilled"), (x.value = X));
                },
                function (X) {
                  x.status === "pending" &&
                    ((x.status = "rejected"), (x.reason = X));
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
  function j(x, X, it, ct, xt) {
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
            case d:
              return ((ot = x._init), j(ot(x._payload), X, it, ct, xt));
          }
      }
    if (ot)
      return (
        (xt = xt(x)),
        (ot = ct === "" ? "." + Z(x, 0) : ct),
        W(xt)
          ? ((it = ""),
            ot != null && (it = ot.replace(H, "$&/") + "/"),
            j(xt, X, it, "", function (te) {
              return te;
            }))
          : xt != null &&
            (F(xt) &&
              (xt = lt(
                xt,
                it +
                  (xt.key == null || (x && x.key === xt.key)
                    ? ""
                    : ("" + xt.key).replace(H, "$&/") + "/") +
                  ot,
              )),
            X.push(xt)),
        1
      );
    ot = 0;
    var nt = ct === "" ? "." : ct + ":";
    if (W(x))
      for (var ft = 0; ft < x.length; ft++)
        ((ct = x[ft]), (Nt = nt + Z(ct, ft)), (ot += j(ct, X, it, Nt, xt)));
    else if (((ft = C(x)), typeof ft == "function"))
      for (x = ft.call(x), ft = 0; !(ct = x.next()).done;)
        ((ct = ct.value),
          (Nt = nt + Z(ct, ft++)),
          (ot += j(ct, X, it, Nt, xt)));
    else if (Nt === "object") {
      if (typeof x.then == "function") return j(w(x), X, it, ct, xt);
      throw (
        (X = String(x)),
        Error(
          "Objects are not valid as a React child (found: " +
            (X === "[object Object]"
              ? "object with keys {" + Object.keys(x).join(", ") + "}"
              : X) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return ot;
  }
  function tt(x, X, it) {
    if (x == null) return x;
    var ct = [],
      xt = 0;
    return (
      j(x, ct, "", "", function (Nt) {
        return X.call(it, Nt, xt++);
      }),
      ct
    );
  }
  function rt(x) {
    if (x._status === -1) {
      var X = x._result,
        it = X();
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
            var X = new window.ErrorEvent("error", {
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
            if (!window.dispatchEvent(X)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", x);
            return;
          }
          console.error(x);
        };
  function bt(x) {
    var X = L.T,
      it = {};
    ((it.types = X !== null ? X.types : null), (L.T = it));
    try {
      var ct = x(),
        xt = L.S;
      (xt !== null && xt(it, ct),
        typeof ct == "object" &&
          ct !== null &&
          typeof ct.then == "function" &&
          ct.then(k, dt));
    } catch (Nt) {
      dt(Nt);
    } finally {
      (X !== null && it.types !== null && (X.types = it.types), (L.T = X));
    }
  }
  function Rt(x) {
    var X = L.T;
    if (X !== null) {
      var it = X.types;
      it === null ? (X.types = [x]) : it.indexOf(x) === -1 && it.push(x);
    } else bt(Rt.bind(null, x));
  }
  var Gt = {
    map: tt,
    forEach: function (x, X, it) {
      tt(
        x,
        function () {
          X.apply(this, arguments);
        },
        it,
      );
    },
    count: function (x) {
      var X = 0;
      return (
        tt(x, function () {
          X++;
        }),
        X
      );
    },
    toArray: function (x) {
      return (
        tt(x, function (X) {
          return X;
        }) || []
      );
    },
    only: function (x) {
      if (!F(x))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return x;
    },
  };
  return (
    (gt.Activity = r),
    (gt.Children = Gt),
    (gt.Component = J),
    (gt.Fragment = y),
    (gt.Profiler = v),
    (gt.PureComponent = Y),
    (gt.StrictMode = s),
    (gt.Suspense = h),
    (gt.ViewTransition = S),
    (gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L),
    (gt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (x) {
        return L.H.useMemoCache(x);
      },
    }),
    (gt.addTransitionType = Rt),
    (gt.cache = function (x) {
      return function () {
        return x.apply(null, arguments);
      };
    }),
    (gt.cacheSignal = function () {
      return null;
    }),
    (gt.cloneElement = function (x, X, it) {
      if (x == null)
        throw Error(
          "The argument must be a React element, but you passed " + x + ".",
        );
      var ct = U({}, x.props),
        xt = x.key;
      if (X != null)
        for (Nt in (X.key !== void 0 && (xt = "" + X.key), X))
          !$.call(X, Nt) ||
            Nt === "key" ||
            Nt === "__self" ||
            Nt === "__source" ||
            (Nt === "ref" && X.ref === void 0) ||
            (ct[Nt] = X[Nt]);
      var Nt = arguments.length - 2;
      if (Nt === 1) ct.children = it;
      else if (1 < Nt) {
        for (var ot = Array(Nt), nt = 0; nt < Nt; nt++)
          ot[nt] = arguments[nt + 2];
        ct.children = ot;
      }
      return K(x.type, xt, ct);
    }),
    (gt.createContext = function (x) {
      return (
        (x = {
          $$typeof: b,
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
    (gt.createElement = function (x, X, it) {
      var ct,
        xt = {},
        Nt = null;
      if (X != null)
        for (ct in (X.key !== void 0 && (Nt = "" + X.key), X))
          $.call(X, ct) &&
            ct !== "key" &&
            ct !== "__self" &&
            ct !== "__source" &&
            (xt[ct] = X[ct]);
      var ot = arguments.length - 2;
      if (ot === 1) xt.children = it;
      else if (1 < ot) {
        for (var nt = Array(ot), ft = 0; ft < ot; ft++)
          nt[ft] = arguments[ft + 2];
        xt.children = nt;
      }
      if (x && x.defaultProps)
        for (ct in ((ot = x.defaultProps), ot))
          xt[ct] === void 0 && (xt[ct] = ot[ct]);
      return K(x, Nt, xt);
    }),
    (gt.createRef = function () {
      return { current: null };
    }),
    (gt.forwardRef = function (x) {
      return { $$typeof: p, render: x };
    }),
    (gt.isValidElement = F),
    (gt.lazy = function (x) {
      return { $$typeof: d, _payload: { _status: -1, _result: x }, _init: rt };
    }),
    (gt.memo = function (x, X) {
      return { $$typeof: m, type: x, compare: X === void 0 ? null : X };
    }),
    (gt.startTransition = bt),
    (gt.unstable_useCacheRefresh = function () {
      return L.H.useCacheRefresh();
    }),
    (gt.use = function (x) {
      return L.H.use(x);
    }),
    (gt.useActionState = function (x, X, it) {
      return L.H.useActionState(x, X, it);
    }),
    (gt.useCallback = function (x, X) {
      return L.H.useCallback(x, X);
    }),
    (gt.useContext = function (x) {
      return L.H.useContext(x);
    }),
    (gt.useDebugValue = function () {}),
    (gt.useDeferredValue = function (x, X) {
      return L.H.useDeferredValue(x, X);
    }),
    (gt.useEffect = function (x, X) {
      return L.H.useEffect(x, X);
    }),
    (gt.useEffectEvent = function (x) {
      return L.H.useEffectEvent(x);
    }),
    (gt.useId = function () {
      return L.H.useId();
    }),
    (gt.useImperativeHandle = function (x, X, it) {
      return L.H.useImperativeHandle(x, X, it);
    }),
    (gt.useInsertionEffect = function (x, X) {
      return L.H.useInsertionEffect(x, X);
    }),
    (gt.useLayoutEffect = function (x, X) {
      return L.H.useLayoutEffect(x, X);
    }),
    (gt.useMemo = function (x, X) {
      return L.H.useMemo(x, X);
    }),
    (gt.useOptimistic = function (x, X) {
      return L.H.useOptimistic(x, X);
    }),
    (gt.useReducer = function (x, X, it) {
      return L.H.useReducer(x, X, it);
    }),
    (gt.useRef = function (x) {
      return L.H.useRef(x);
    }),
    (gt.useState = function (x) {
      return L.H.useState(x);
    }),
    (gt.useSyncExternalStore = function (x, X, it) {
      return L.H.useSyncExternalStore(x, X, it);
    }),
    (gt.useTransition = function () {
      return L.H.useTransition();
    }),
    (gt.version = "19.3.1"),
    gt
  );
}
var jm;
function nf() {
  return (jm || ((jm = 1), (Fs.exports = vv())), Fs.exports);
}
var $s = { exports: {} },
  oe = {};
var Bm;
function yv() {
  if (Bm) return oe;
  Bm = 1;
  var c = nf();
  function i(d) {
    var r = "https://react.dev/errors/" + d;
    if (1 < arguments.length) {
      r += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        r += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return (
      "Minified React error #" +
      d +
      "; visit " +
      r +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function y() {}
  var s = {
      d: {
        f: y,
        r: function () {
          throw Error(i(522));
        },
        D: y,
        C: y,
        L: y,
        m: y,
        X: y,
        S: y,
        M: y,
      },
      p: 0,
      findDOMNode: null,
    },
    v = Symbol.for("react.portal"),
    g = Symbol.for("react.recoverable"),
    b = Symbol.for("react.optimistic_key");
  function p(d, r, S) {
    var z =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: v,
      key: z == null ? null : z === b ? b : "" + z,
      children: d,
      containerInfo: r,
      implementation: S,
    };
  }
  var h = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(d, r) {
    if (d === "font") return "";
    if (typeof r == "string") return r === "use-credentials" ? r : "";
  }
  return (
    (oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s),
    (oe.browser = function (d) {
      return { $$typeof: g, _reason: d };
    }),
    (oe.createPortal = function (d, r) {
      var S =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!r || (r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11))
        throw Error(i(299));
      return p(d, r, null, S);
    }),
    (oe.flushSync = function (d) {
      var r = h.T,
        S = s.p;
      try {
        if (((h.T = null), (s.p = 2), d)) return d();
      } finally {
        ((h.T = r), (s.p = S), s.d.f());
      }
    }),
    (oe.preconnect = function (d, r) {
      typeof d == "string" &&
        (r
          ? ((r = r.crossOrigin),
            (r =
              typeof r == "string"
                ? r === "use-credentials"
                  ? r
                  : ""
                : void 0))
          : (r = null),
        s.d.C(d, r));
    }),
    (oe.prefetchDNS = function (d) {
      typeof d == "string" && s.d.D(d);
    }),
    (oe.preinit = function (d, r) {
      if (typeof d == "string" && r && typeof r.as == "string") {
        var S = r.as,
          z = m(S, r.crossOrigin),
          C = typeof r.integrity == "string" ? r.integrity : void 0,
          B = typeof r.fetchPriority == "string" ? r.fetchPriority : void 0;
        S === "style"
          ? s.d.S(d, typeof r.precedence == "string" ? r.precedence : void 0, {
              crossOrigin: z,
              integrity: C,
              fetchPriority: B,
            })
          : S === "script" &&
            s.d.X(d, {
              crossOrigin: z,
              integrity: C,
              fetchPriority: B,
              nonce: typeof r.nonce == "string" ? r.nonce : void 0,
            });
      }
    }),
    (oe.preinitModule = function (d, r) {
      if (typeof d == "string")
        if (typeof r == "object" && r !== null) {
          if (r.as == null || r.as === "script") {
            var S = m(r.as, r.crossOrigin);
            s.d.M(d, {
              crossOrigin: S,
              integrity: typeof r.integrity == "string" ? r.integrity : void 0,
              nonce: typeof r.nonce == "string" ? r.nonce : void 0,
              fetchPriority:
                typeof r.fetchPriority == "string" ? r.fetchPriority : void 0,
            });
          }
        } else r == null && s.d.M(d);
    }),
    (oe.preload = function (d, r) {
      if (
        typeof d == "string" &&
        typeof r == "object" &&
        r !== null &&
        typeof r.as == "string"
      ) {
        var S = r.as,
          z = m(S, r.crossOrigin);
        s.d.L(d, S, {
          crossOrigin: z,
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
    (oe.preloadModule = function (d, r) {
      if (typeof d == "string")
        if (r) {
          var S = m(r.as, r.crossOrigin);
          s.d.m(d, {
            as: typeof r.as == "string" && r.as !== "script" ? r.as : void 0,
            crossOrigin: S,
            integrity: typeof r.integrity == "string" ? r.integrity : void 0,
            nonce: typeof r.nonce == "string" ? r.nonce : void 0,
            fetchPriority:
              typeof r.fetchPriority == "string" ? r.fetchPriority : void 0,
          });
        } else s.d.m(d);
    }),
    (oe.requestFormReset = function (d) {
      s.d.r(d);
    }),
    (oe.unstable_batchedUpdates = function (d, r) {
      return d(r);
    }),
    (oe.useFormState = function (d, r, S) {
      return h.H.useFormState(d, r, S);
    }),
    (oe.useFormStatus = function () {
      return h.H.useHostTransitionStatus();
    }),
    (oe.version = "19.3.1"),
    oe
  );
}
var Hm;
function pv() {
  if (Hm) return $s.exports;
  Hm = 1;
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
  return (c(), ($s.exports = yv()), $s.exports);
}
var wm;
function bv() {
  if (wm) return bu;
  wm = 1;
  var c = gv(),
    i = nf(),
    y = pv();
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
  function v(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function g(t) {
    for (var e = t, l = e; l && !l.alternate;)
      ((e = l), (e.flags & 4098) !== 0 && (t = e.return), (l = e.return));
    for (; e.return;) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function b(t) {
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
  function p(t) {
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
  function h(t) {
    if (g(t) !== t) throw Error(s(188));
  }
  function m(t) {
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
          if (u === l) return (h(a), t);
          if (u === n) return (h(a), e);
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
  function d(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = d(t)), e !== null)) return e;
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
  function S(t) {
    for (t = t.return; t !== null;) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function z(t) {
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
    return (l === null || B(e, t, l.child, { foundSelf: !1 }), e);
  }
  function B(t, e, l, n) {
    for (; l !== null;) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return ((t[1] = l), !0);
        t[0] = l;
      } else if (
        (l.tag !== 22 || l.memoizedState === null) &&
        B(t, e, l.child, n)
      )
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function U(t) {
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
  var q = null,
    J = null;
  function Q(t, e, l) {
    return t === l ? !0 : t === e ? ((q = t), !0) : !1;
  }
  function Y(t, e, l) {
    return t === l ? ((J = t), !1) : t === e ? (J !== null && (q = t), !0) : !1;
  }
  function I(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function W(t, e, l) {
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
  var k = Object.assign,
    L = Symbol.for("react.element"),
    $ = Symbol.for("react.transitional.element"),
    K = Symbol.for("react.portal"),
    lt = Symbol.for("react.fragment"),
    F = Symbol.for("react.strict_mode"),
    P = Symbol.for("react.profiler"),
    H = Symbol.for("react.consumer"),
    Z = Symbol.for("react.context"),
    w = Symbol.for("react.forward_ref"),
    j = Symbol.for("react.suspense"),
    tt = Symbol.for("react.suspense_list"),
    rt = Symbol.for("react.memo"),
    dt = Symbol.for("react.lazy"),
    bt = Symbol.for("react.activity"),
    Rt = Symbol.for("react.legacy_hidden"),
    Gt = Symbol.for("react.memo_cache_sentinel"),
    x = Symbol.for("react.view_transition"),
    X = Symbol.for("react.recoverable"),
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
      case lt:
        return "Fragment";
      case P:
        return "Profiler";
      case F:
        return "StrictMode";
      case j:
        return "Suspense";
      case tt:
        return "SuspenseList";
      case bt:
        return "Activity";
      case x:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case K:
          return "Portal";
        case Z:
          return t.displayName || "Context";
        case H:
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
        case rt:
          return (
            (e = t.displayName || null),
            e !== null ? e : Nt(t.type) || "Memo"
          );
        case dt:
          ((e = t._payload), (t = t._init));
          try {
            return Nt(t(e));
          } catch {}
      }
    return null;
  }
  var ot = Array.isArray,
    nt = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ft = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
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
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Yd(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = Yd(e)), (t = qd(e, t)));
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
    (ee(ke), ee(xa), ee(Al));
  }
  function sc(t) {
    var e = t.memoizedState;
    (e !== null && ((ga._currentValue = e.memoizedState), Ht(xu, t)),
      (e = ke.current));
    var l = qd(e, t.type);
    e !== l && (Ht(xa, t), Ht(ke, l));
  }
  function Mu(t) {
    (xa.current === t && (ee(ke), ee(xa)),
      xu.current === t && (ee(xu), (ga._currentValue = te)));
  }
  var fc, af;
  function xl(t) {
    if (fc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((fc = (e && e[1]) || ""),
          (af =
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
      af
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
              var V = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(V.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(V, []);
                } catch (et) {
                  var N = et;
                }
                Reflect.construct(t, [], V);
              } else {
                try {
                  V.call();
                } catch (et) {
                  N = et;
                }
                V = !1;
                try {
                  var O = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  (Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (V = !0),
                    new t());
                } finally {
                  V &&
                    (O !== void 0
                      ? Object.defineProperty(t.prototype, "props", O)
                      : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (et) {
                N = et;
              }
              (V = t()) &&
                typeof V.catch == "function" &&
                V.catch(function () {});
            }
          } catch (et) {
            if (et && N && typeof et.stack == "string")
              return [et.stack, N.stack];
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
        var E = o.split(`
`),
          _ = f.split(`
`);
        for (
          a = n = 0;
          n < E.length && !E[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; a < _.length && !_[a].includes("DetermineComponentFrameRoot");)
          a++;
        if (n === E.length || a === _.length)
          for (
            n = E.length - 1, a = _.length - 1;
            1 <= n && 0 <= a && E[n] !== _[a];
          )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (E[n] !== _[a]) {
            if (n !== 1 || a !== 1)
              do
                if ((n--, a--, 0 > a || E[n] !== _[a])) {
                  var D =
                    `
` + E[n].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      D.includes("<anonymous>") &&
                      (D = D.replace("<anonymous>", t.displayName)),
                    D
                  );
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      ((rc = !1), (Error.prepareStackTrace = l));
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
        return dc(t.type, !1);
      case 11:
        return dc(t.type.render, !1);
      case 1:
        return dc(t.type, !0);
      case 31:
        return xl("Activity");
      case 30:
        return xl("ViewTransition");
      default:
        return "";
    }
  }
  function uf(t) {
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
  var mc = Object.prototype.hasOwnProperty,
    hc = c.unstable_scheduleCallback,
    gc = c.unstable_cancelCallback,
    vh = c.unstable_shouldYield,
    yh = c.unstable_requestPaint,
    Te = c.unstable_now,
    ph = c.unstable_getCurrentPriorityLevel,
    cf = c.unstable_ImmediatePriority,
    of = c.unstable_UserBlockingPriority,
    _u = c.unstable_NormalPriority,
    bh = c.unstable_LowPriority,
    sf = c.unstable_IdlePriority,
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
  function ff(t, e) {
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
  function rf() {
    var t = Cu;
    return ((Cu <<= 1), (Cu & 62914560) === 0 && (Cu = 4194304), t);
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
      E = t.expirationTimes,
      _ = t.hiddenUpdates;
    for (l = o & ~l; 0 < l;) {
      var D = 31 - xe(l),
        V = 1 << D;
      ((f[D] = 0), (E[D] = -1));
      var N = _[D];
      if (N !== null)
        for (_[D] = null, D = 0; D < N.length; D++) {
          var O = N[D];
          O !== null && (O.lane &= -536870913);
        }
      l &= ~V;
    }
    (n !== 0 && df(t, n, 0),
      u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(o & ~e)));
  }
  function df(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var n = 31 - xe(e);
    ((t.entangledLanes |= e),
      (t.entanglements[n] = t.entanglements[n] | 1073741824 | (l & 261930)));
  }
  function mf(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var n = 31 - xe(l),
        a = 1 << n;
      ((a & e) | (t[n] & e) && (t[n] |= e), (l &= ~a));
    }
  }
  function hf(t, e) {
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
  function gf() {
    var t = ft.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Tm(t.type));
  }
  function vf(t, e) {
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
    yf = "__reactEvents$" + ol,
    _h = "__reactListeners$" + ol,
    zh = "__reactHandles$" + ol,
    pf = "__reactResources$" + ol,
    za = "__reactMarker$" + ol,
    Du = "__reactLoad$" + ol;
  function Uu(t) {
    (delete t[le], delete t[ve], delete t[_h], delete t[zh]);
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
          for (t = lm(t); t !== null;) {
            if ((l = t[le])) return l;
            t = lm(t);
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
    var e = t[pf];
    return (
      e ||
        (e = t[pf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function kt(t) {
    t[za] = !0;
  }
  function bf(t) {
    t[Du] = void 0;
  }
  var Sf = new Set(),
    Ef = {};
  function an(t, e) {
    (Dn(t, e), Dn(t + "Capture", e));
  }
  function Dn(t, e) {
    for (Ef[t] = e, t = 0; t < e.length; t++) Sf.add(e[t]);
  }
  var Rh = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Tf = {},
    Af = {};
  function Ch(t) {
    return mc.call(Af, t)
      ? !0
      : mc.call(Tf, t)
        ? !1
        : Rh.test(t)
          ? (Af[t] = !0)
          : ((Tf[t] = !0), !1);
  }
  var _t = !1;
  function xf() {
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
  function Nf(t) {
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
  function bc(t) {
    if (!t._valueTracker) {
      var e = Nf(t) ? "checked" : "value";
      t._valueTracker = Oh(t, e, "" + t[e]);
    }
  }
  function Mf(t) {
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
  var Dh = /[\n"\\]/g;
  function Ue(t) {
    return t.replace(Dh, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Sc(t, e, l, n, a, u, o, f) {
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
          ? Ec(t, Ne(t.value))
          : Ec(t, Ne(e))
        : l != null
          ? Ec(t, Ne(l))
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
  function _f(t, e, l, n, a, u, o, f) {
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
  function zf(t, e, l) {
    if (
      e != null &&
      ((e = "" + Ne(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ne(l) : "";
  }
  function Rf(t, e, l, n) {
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
  var Uh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Cf(t, e, l) {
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
  function Of(t, e, l) {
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
          e.hasOwnProperty(a) && l[a] !== n && (Cf(t, a, n), (_t = !0)));
    } else for (var u in e) e.hasOwnProperty(u) && Cf(t, u, e[u]);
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
  var Ac = null;
  function xc(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Bn = null,
    Hn = null;
  function Df(t) {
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
              ((n = l[e]), n.form === t.form && Mf(n));
          }
          break t;
        case "textarea":
          zf(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && Un(t, !!l.multiple, e, !1));
      }
    }
  }
  var Nc = !1;
  function Uf(t, e, l) {
    if (Nc) return t(e, l);
    Nc = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (
        ((Nc = !1),
        (Bn !== null || Hn !== null) &&
          (Hi(), Bn && ((e = Bn), (t = Hn), (Hn = Bn = null), Df(e), t)))
      )
        for (e = 0; e < t.length; e++) Df(t[e]);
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
    Mc = !1;
  if (fl)
    try {
      var Oa = {};
      (Object.defineProperty(Oa, "passive", {
        get: function () {
          Mc = !0;
        },
      }),
        window.addEventListener("test", Oa, Oa),
        window.removeEventListener("test", Oa, Oa));
    } catch {
      Mc = !1;
    }
  var Ml = null,
    _c = null,
    wu = null;
  function jf() {
    if (wu) return wu;
    var t,
      e = _c,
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
  function Bf() {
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
          : Bf),
        (this.isPropagationStopped = Bf),
        this
      );
    }
    return (
      k(e.prototype, {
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
    Da = k({}, _l, { view: 0, detail: 0 }),
    Hh = de(Da),
    zc,
    Rc,
    Ua,
    Gu = k({}, Da, {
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
    Hf = de(Gu),
    wh = k({}, Gu, { dataTransfer: 0 }),
    Yh = de(wh),
    qh = k({}, Da, { relatedTarget: 0 }),
    Cc = de(qh),
    Lh = k({}, _l, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Gh = de(Lh),
    Vh = k({}, _l, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Xh = de(Vh),
    Qh = k({}, _l, { data: 0 }),
    wf = de(Qh),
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
  function Oc() {
    return Fh;
  }
  var $h = k({}, Da, {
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
      getModifierState: Oc,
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
    Ih = k({}, Gu, {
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
    Yf = de(Ih),
    Wh = k({}, _l, { submitter: 0 }),
    Ph = de(Wh),
    t1 = k({}, Da, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Oc,
    }),
    e1 = de(t1),
    l1 = k({}, _l, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    n1 = de(l1),
    a1 = k({}, Gu, {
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
    i1 = k({}, _l, { newState: 0, oldState: 0, source: 0 }),
    c1 = de(i1),
    o1 = [9, 13, 27, 32],
    Dc = fl && "CompositionEvent" in window,
    ja = null;
  fl && "documentMode" in document && (ja = document.documentMode);
  var s1 = fl && "TextEvent" in window && !ja,
    qf = fl && (!Dc || (ja && 8 < ja && 11 >= ja)),
    Lf = " ",
    Gf = !1;
  function Vf(t, e) {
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
  function Xf(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var wn = !1;
  function f1(t, e) {
    switch (t) {
      case "compositionend":
        return Xf(e);
      case "keypress":
        return e.which !== 32 ? null : ((Gf = !0), Lf);
      case "textInput":
        return ((t = e.data), t === Lf && Gf ? null : t);
      default:
        return null;
    }
  }
  function r1(t, e) {
    if (wn)
      return t === "compositionend" || (!Dc && Vf(t, e))
        ? ((t = jf()), (wu = _c = Ml = null), (wn = !1), t)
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
        return qf && e.locale !== "ko" ? null : e.data;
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
  function Qf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!d1[t.type] : e === "textarea";
  }
  function Zf(t, e, l, n) {
    (Bn ? (Hn ? Hn.push(n) : (Hn = [n])) : (Bn = n),
      (e = Vi(e, "onChange")),
      0 < e.length &&
        ((l = new Lu("onChange", "change", null, l, n)),
        t.push({ event: l, listeners: e })));
  }
  var Ba = null,
    Ha = null;
  function m1(t) {
    Dd(t, 0);
  }
  function Vu(t) {
    var e = Ra(t);
    if (Mf(e)) return t;
  }
  function Kf(t, e) {
    if (t === "change") return e;
  }
  var Jf = !1;
  if (fl) {
    var Uc;
    if (fl) {
      var jc = "oninput" in document;
      if (!jc) {
        var Ff = document.createElement("div");
        (Ff.setAttribute("oninput", "return;"),
          (jc = typeof Ff.oninput == "function"));
      }
      Uc = jc;
    } else Uc = !1;
    Jf = Uc && (!document.documentMode || 9 < document.documentMode);
  }
  function $f() {
    Ba && (Ba.detachEvent("onpropertychange", kf), (Ha = Ba = null));
  }
  function kf(t) {
    if (t.propertyName === "value" && Vu(Ha)) {
      var e = [];
      (Zf(e, Ha, t, xc(t)), Uf(m1, e));
    }
  }
  function h1(t, e, l) {
    t === "focusin"
      ? ($f(), (Ba = e), (Ha = l), Ba.attachEvent("onpropertychange", kf))
      : t === "focusout" && $f();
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
      if (!mc.call(e, a) || !Me(t[a], e[a])) return !1;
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
  function If(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function Wf(t, e) {
    var l = If(t);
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
      l = If(l);
    }
  }
  function Pf(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? Pf(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function tr(t) {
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
  var b1 = fl && "documentMode" in document && 11 >= document.documentMode,
    Yn = null,
    wc = null,
    Ya = null,
    Yc = !1;
  function er(t, e, l) {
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
        (n = Vi(wc, "onSelect")),
        0 < n.length &&
          ((e = new Lu("onSelect", "select", null, e, l)),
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
    lr = {};
  fl &&
    ((lr = document.createElement("div").style),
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
    for (l in e) if (e.hasOwnProperty(l) && l in lr) return (qc[t] = e[l]);
    return t;
  }
  var nr = cn("animationend"),
    ar = cn("animationiteration"),
    ur = cn("animationstart"),
    S1 = cn("transitionrun"),
    E1 = cn("transitionstart"),
    T1 = cn("transitioncancel"),
    ir = cn("transitionend"),
    cr = new Map(),
    Lc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Lc.push("scrollEnd");
  function Xe(t, e) {
    (cr.set(t, e), an(e, [t]));
  }
  var A1 = 0;
  function rl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Je.identifierPrefix;
    var l = A1++;
    return ((t = "_" + t + "t_" + l.toString(32) + "_"), (e.autoName = t));
  }
  function or(t) {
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
      (t = or(t)),
      (e = or(e)),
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
    Ln = 0,
    Gc = 0;
  function Qu() {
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
      u !== 0 && sr(l, a, u);
    }
  }
  function Zu(t, e, l, n) {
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
    return (Zu(t, e, l, n), Ku(t));
  }
  function on(t, e) {
    return (Zu(t, null, null, e), Ku(t));
  }
  function sr(t, e, l) {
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
  var Gn = {};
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
  function Xc(t) {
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
  function fr(t, e) {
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
    if (((n = t), typeof n == "function")) Xc(n) && (o = 1);
    else if (typeof n == "string")
      o = Wg(t, l, ke.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (n) {
        case bt:
          return (
            (t = ye(31, l, e, a)),
            (t.elementType = bt),
            (t.lanes = u),
            t
          );
        case lt:
          return sn(l.children, a, u, e);
        case F:
          ((o = 8), (a |= 24));
          break;
        case P:
          return (
            (t = ye(12, l, e, a | 2)),
            (t.elementType = P),
            (t.lanes = u),
            t
          );
        case j:
          return ((t = ye(13, l, e, a)), (t.elementType = j), (t.lanes = u), t);
        case tt:
          return (
            (t = ye(19, l, e, a)),
            (t.elementType = tt),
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
              case Z:
                o = 10;
                break t;
              case H:
                o = 9;
                break t;
              case w:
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
  function rr(t) {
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
  var dr = new WeakMap();
  function Be(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = dr.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: uf(e) }), dr.set(t, e), e);
    }
    return { value: t, source: e, stack: uf(e) };
  }
  var Vn = [],
    Xn = 0,
    Fu = null,
    qa = 0,
    He = [],
    we = 0,
    zl = null,
    We = 1,
    Pe = "";
  function hl(t, e) {
    ((Vn[Xn++] = qa), (Vn[Xn++] = Fu), (Fu = t), (qa = e));
  }
  function mr(t, e, l) {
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
    t.return !== null && (hl(t, 1), mr(t, 1, 0));
  }
  function Kc(t) {
    for (; t === Fu;)
      ((Fu = Vn[--Xn]), (Vn[Xn] = null), (qa = Vn[--Xn]), (Vn[Xn] = null));
    for (; t === zl;)
      ((zl = He[--we]),
        (He[we] = null),
        (Pe = He[--we]),
        (He[we] = null),
        (We = He[--we]),
        (He[we] = null));
  }
  function hr(t, e) {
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
  function gr(t) {
    var e = t.stateNode,
      l = t.type,
      n = t.memoizedProps;
    switch (((e[le] = t), (e[ve] = n), l)) {
      case "dialog":
        (Et("cancel", e), Et("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        Et("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ou.length; l++) Et(ou[l], e);
        break;
      case "source":
        Et("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (Et("error", e), Et("load", e));
        break;
      case "details":
        Et("toggle", e);
        break;
      case "input":
        (Et("invalid", e),
          _f(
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
        Et("invalid", e);
        break;
      case "textarea":
        (Et("invalid", e), Rf(e, n.value, n.defaultValue, n.children));
    }
    ((l = n.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      n.suppressHydrationWarning === !0 ||
      Hd(e.textContent, l)
        ? (n.popover != null && (Et("beforetoggle", e), Et("toggle", e)),
          n.onScroll != null && Et("scroll", e),
          n.onScrollEnd != null && Et("scrollend", e),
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
  function Qn(t) {
    if (t !== It) return !1;
    if (!pt) return (ku(t), (pt = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || xs(t.type, t.memoizedProps))),
        (l = !l)),
      l && wt && Cl(t),
      ku(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(s(317));
      wt = em(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(s(317));
      wt = em(t);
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
  function kc(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null;) {
      var u = a.dependencies;
      if (u !== null) {
        var o = a.child;
        u = u.firstContext;
        t: for (; u !== null;) {
          var f = u;
          u = a;
          for (var E = 0; E < e.length; E++)
            if (f.context === e[E]) {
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
          (t !== null ? t.push(ga) : (t = [ga]));
      }
      a = a.return;
    }
    return (t !== null && kc(e, t, l, n), (e.flags |= 262144), t !== null);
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
    return vr(rn, t);
  }
  function Pu(t, e) {
    return (rn === null && mn(t), vr(t, e));
  }
  function vr(t, e) {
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
      $$typeof: Z,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Ic() {
    return { controller: new N1(), data: new Map(), refCount: 0 };
  }
  function Ga(t) {
    (t.refCount--,
      t.refCount === 0 &&
        M1(_1, function () {
          t.controller.abort();
        }));
  }
  function yr(t, e) {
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
    Wc = 0,
    hn = 0,
    Zn = null;
  function R1(t, e) {
    if (Xa === null) {
      var l = (Xa = []);
      ((Wc = 0),
        (hn = gs()),
        (Zn = {
          status: "pending",
          value: void 0,
          then: function (n) {
            l.push(n);
          },
        }));
    }
    return (Wc++, e.then(pr, pr), e);
  }
  function pr() {
    if (--Wc === 0 && ((Va = null), Xa !== null)) {
      Zn !== null && (Zn.status = "fulfilled");
      var t = Xa;
      ((Xa = null), (hn = 0), (Zn = null));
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
  var br = nt.S;
  nt.S = function (t, e) {
    if (
      ((rd = Te()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        R1(t, e),
      Va !== null)
    )
      for (var l = sa; l !== null;) (yr(l, Va), (l = l.next));
    if (((l = t.types), l !== null)) {
      for (var n = sa; n !== null;) (yr(n, l), (n = n.next));
      if (hn !== 0) {
        ((n = Va), n === null && (n = Va = []));
        for (var a = 0; a < l.length; a++) {
          var u = l[a];
          n.indexOf(u) === -1 && n.push(u);
        }
      }
    }
    br !== null && br(t, e);
  };
  var gn = re(null);
  function Pc() {
    var t = gn.current;
    return t !== null ? t : Bt.pooledCache;
  }
  function ti(t, e) {
    e === null ? Ht(gn, gn.current) : Ht(gn, e.pool);
  }
  function Sr() {
    var t = Pc();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var Kn = Error(s(460)),
    to = Error(s(474)),
    ei = Error(s(542)),
    li = { then: function () {} };
  function Er(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function Tr(t, e, l) {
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
          xr(t),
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
            throw ((t = e.reason), xr(t), t);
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
  function xr(t) {
    if (t === Kn || t === ei) throw Error(s(483));
  }
  var Jn = null,
    Qa = 0;
  function ni(t) {
    var e = Qa;
    return ((Qa += 1), Jn === null && (Jn = []), Tr(Jn, t, e));
  }
  function Dl(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function ai(t, e) {
    throw e.$$typeof === L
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
    function e(M, A) {
      if (t) {
        var R = M.deletions;
        R === null ? ((M.deletions = [A]), (M.flags |= 16)) : R.push(A);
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
    function u(M, A, R) {
      return (
        (M.index = R),
        t
          ? ((R = M.alternate),
            R !== null
              ? ((R = R.index), R < A ? ((M.flags |= 2), A) : R)
              : ((M.flags |= 134217730), A))
          : ((M.flags |= 1048576), A)
      );
    }
    function o(M) {
      return (t && M.alternate === null && (M.flags |= 134217730), M);
    }
    function f(M, A, R, G) {
      return A === null || A.tag !== 6
        ? ((A = Qc(R, M.mode, G)), (A.return = M), A)
        : ((A = a(A, R)), (A.return = M), A);
    }
    function E(M, A, R, G) {
      var at = R.type;
      return at === lt
        ? ((M = D(M, A, R.props.children, G, R.key)), Dl(M, R), M)
        : A !== null &&
            (A.elementType === at ||
              (typeof at == "object" &&
                at !== null &&
                at.$$typeof === dt &&
                vn(at) === A.type))
          ? ((A = a(A, R.props)), Dl(A, R), (A.return = M), A)
          : ((A = Ju(R.type, R.key, R.props, null, M.mode, G)),
            Dl(A, R),
            (A.return = M),
            A);
    }
    function _(M, A, R, G) {
      return A === null ||
        A.tag !== 4 ||
        A.stateNode.containerInfo !== R.containerInfo ||
        A.stateNode.implementation !== R.implementation
        ? ((A = Zc(R, M.mode, G)), (A.return = M), A)
        : ((A = a(A, R.children || [])), (A.return = M), A);
    }
    function D(M, A, R, G, at) {
      return A === null || A.tag !== 7
        ? ((A = sn(R, M.mode, G, at)), (A.return = M), A)
        : ((A = a(A, R)), (A.return = M), A);
    }
    function V(M, A, R) {
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return ((A = Qc("" + A, M.mode, R)), (A.return = M), A);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case $:
            return (
              (R = Ju(A.type, A.key, A.props, null, M.mode, R)),
              Dl(R, A),
              (R.return = M),
              R
            );
          case K:
            return ((A = Zc(A, M.mode, R)), (A.return = M), A);
          case dt:
            return ((A = vn(A)), V(M, A, R));
        }
        if (ot(A) || ct(A))
          return ((A = sn(A, M.mode, R, null)), (A.return = M), A);
        if (typeof A.then == "function") return V(M, ni(A), R);
        if (A.$$typeof === Z) return V(M, Pu(M, A), R);
        ai(M, A);
      }
      return null;
    }
    function N(M, A, R, G) {
      var at = A !== null ? A.key : null;
      if (
        (typeof R == "string" && R !== "") ||
        typeof R == "number" ||
        typeof R == "bigint"
      )
        return at !== null ? null : f(M, A, "" + R, G);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case $:
            return R.key === at ? E(M, A, R, G) : null;
          case K:
            return R.key === at ? _(M, A, R, G) : null;
          case dt:
            return ((R = vn(R)), N(M, A, R, G));
        }
        if (ot(R) || ct(R)) return at !== null ? null : D(M, A, R, G, null);
        if (typeof R.then == "function") return N(M, A, ni(R), G);
        if (R.$$typeof === Z) return N(M, A, Pu(M, R), G);
        ai(M, R);
      }
      return null;
    }
    function O(M, A, R, G, at) {
      if (
        (typeof G == "string" && G !== "") ||
        typeof G == "number" ||
        typeof G == "bigint"
      )
        return ((M = M.get(R) || null), f(A, M, "" + G, at));
      if (typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case $:
            return (
              (M = M.get(G.key === null ? R : G.key) || null),
              E(A, M, G, at)
            );
          case K:
            return (
              (M = M.get(G.key === null ? R : G.key) || null),
              _(A, M, G, at)
            );
          case dt:
            return ((G = vn(G)), O(M, A, R, G, at));
        }
        if (ot(G) || ct(G))
          return ((M = M.get(R) || null), D(A, M, G, at, null));
        if (typeof G.then == "function") return O(M, A, R, ni(G), at);
        if (G.$$typeof === Z) return O(M, A, R, Pu(A, G), at);
        ai(A, G);
      }
      return null;
    }
    function et(M, A, R, G) {
      for (
        var at = null, At = null, st = A, mt = (A = 0), Ft = null;
        st !== null && mt < R.length;
        mt++
      ) {
        st.index > mt ? ((Ft = st), (st = null)) : (Ft = st.sibling);
        var Mt = N(M, st, R[mt], G);
        if (Mt === null) {
          st === null && (st = Ft);
          break;
        }
        (t && st && Mt.alternate === null && e(M, st),
          (A = u(Mt, A, mt)),
          At === null ? (at = Mt) : (At.sibling = Mt),
          (At = Mt),
          (st = Ft));
      }
      if (mt === R.length) return (l(M, st), pt && hl(M, mt), at);
      if (st === null) {
        for (; mt < R.length; mt++)
          ((st = V(M, R[mt], G)),
            st !== null &&
              ((A = u(st, A, mt)),
              At === null ? (at = st) : (At.sibling = st),
              (At = st)));
        return (pt && hl(M, mt), at);
      }
      for (st = n(st); mt < R.length; mt++)
        ((Ft = O(st, M, mt, R[mt], G)),
          Ft !== null &&
            (t &&
              ((Mt = Ft.alternate),
              Mt !== null && st.delete(Mt.key === null ? mt : Mt.key)),
            (A = u(Ft, A, mt)),
            At === null ? (at = Ft) : (At.sibling = Ft),
            (At = Ft)));
      return (
        t &&
          st.forEach(function (Il) {
            return e(M, Il);
          }),
        pt && hl(M, mt),
        at
      );
    }
    function ut(M, A, R, G) {
      if (R == null) throw Error(s(151));
      for (
        var at = null,
          At = null,
          st = A,
          mt = (A = 0),
          Ft = null,
          Mt = R.next();
        st !== null && !Mt.done;
        mt++, Mt = R.next()
      ) {
        st.index > mt ? ((Ft = st), (st = null)) : (Ft = st.sibling);
        var Il = N(M, st, Mt.value, G);
        if (Il === null) {
          st === null && (st = Ft);
          break;
        }
        (t && st && Il.alternate === null && e(M, st),
          (A = u(Il, A, mt)),
          At === null ? (at = Il) : (At.sibling = Il),
          (At = Il),
          (st = Ft));
      }
      if (Mt.done) return (l(M, st), pt && hl(M, mt), at);
      if (st === null) {
        for (; !Mt.done; mt++, Mt = R.next())
          ((Mt = V(M, Mt.value, G)),
            Mt !== null &&
              ((A = u(Mt, A, mt)),
              At === null ? (at = Mt) : (At.sibling = Mt),
              (At = Mt)));
        return (pt && hl(M, mt), at);
      }
      for (st = n(st); !Mt.done; mt++, Mt = R.next())
        ((Mt = O(st, M, mt, Mt.value, G)),
          Mt !== null &&
            (t &&
              ((Ft = Mt.alternate),
              Ft !== null && st.delete(Ft.key === null ? mt : Ft.key)),
            (A = u(Mt, A, mt)),
            At === null ? (at = Mt) : (At.sibling = Mt),
            (At = Mt)));
      return (
        t &&
          st.forEach(function (fv) {
            return e(M, fv);
          }),
        pt && hl(M, mt),
        at
      );
    }
    function yt(M, A, R, G) {
      if (
        (typeof R == "object" &&
          R !== null &&
          R.type === lt &&
          R.key === null &&
          R.props.ref === void 0 &&
          (R = R.props.children),
        typeof R == "object" && R !== null)
      ) {
        switch (R.$$typeof) {
          case $:
            t: {
              for (var at = R.key; A !== null;) {
                if (A.key === at) {
                  if (((at = R.type), at === lt)) {
                    if (A.tag === 7) {
                      (l(M, A.sibling),
                        (G = a(A, R.props.children)),
                        Dl(G, R),
                        (G.return = M),
                        (M = G));
                      break t;
                    }
                  } else if (
                    A.elementType === at ||
                    (typeof at == "object" &&
                      at !== null &&
                      at.$$typeof === dt &&
                      vn(at) === A.type)
                  ) {
                    (l(M, A.sibling),
                      (G = a(A, R.props)),
                      Dl(G, R),
                      (G.return = M),
                      (M = G));
                    break t;
                  }
                  l(M, A);
                  break;
                } else e(M, A);
                A = A.sibling;
              }
              R.type === lt
                ? ((G = sn(R.props.children, M.mode, G, R.key)),
                  Dl(G, R),
                  (G.return = M),
                  (M = G))
                : ((G = Ju(R.type, R.key, R.props, null, M.mode, G)),
                  Dl(G, R),
                  (G.return = M),
                  (M = G));
            }
            return o(M);
          case K:
            t: {
              for (at = R.key; A !== null;) {
                if (A.key === at)
                  if (
                    A.tag === 4 &&
                    A.stateNode.containerInfo === R.containerInfo &&
                    A.stateNode.implementation === R.implementation
                  ) {
                    (l(M, A.sibling),
                      (G = a(A, R.children || [])),
                      (G.return = M),
                      (M = G));
                    break t;
                  } else {
                    l(M, A);
                    break;
                  }
                else e(M, A);
                A = A.sibling;
              }
              ((G = Zc(R, M.mode, G)), (G.return = M), (M = G));
            }
            return o(M);
          case dt:
            return ((R = vn(R)), yt(M, A, R, G));
        }
        if (ot(R)) return et(M, A, R, G);
        if (ct(R)) {
          if (((at = ct(R)), typeof at != "function")) throw Error(s(150));
          return ((R = at.call(R)), ut(M, A, R, G));
        }
        if (typeof R.then == "function") return yt(M, A, ni(R), G);
        if (R.$$typeof === Z) return yt(M, A, Pu(M, R), G);
        ai(M, R);
      }
      return (typeof R == "string" && R !== "") ||
        typeof R == "number" ||
        typeof R == "bigint"
        ? ((R = "" + R),
          A !== null && A.tag === 6
            ? (l(M, A.sibling), (G = a(A, R)), (G.return = M), (M = G))
            : (l(M, A), (G = Qc(R, M.mode, G)), (G.return = M), (M = G)),
          o(M))
        : l(M, A);
    }
    return function (M, A, R, G) {
      try {
        Qa = 0;
        var at = yt(M, A, R, G);
        return ((Jn = null), at);
      } catch (st) {
        if (st === Kn || st === ei) throw st;
        var At = ye(29, st, null, M.mode);
        return ((At.lanes = G), (At.return = M), At);
      }
    };
  }
  var pn = Nr(!0),
    Mr = Nr(!1),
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
    if (((n = n.shared), (zt & 2) !== 0)) {
      var a = n.pending;
      return (
        a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
        (n.pending = e),
        (e = Ku(t)),
        sr(t, null, l),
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
      f = a.shared.pending;
    if (f !== null) {
      a.shared.pending = null;
      var E = f,
        _ = E.next;
      ((E.next = null), o === null ? (u = _) : (o.next = _), (o = E));
      var D = t.alternate;
      D !== null &&
        ((D = D.updateQueue),
        (f = D.lastBaseUpdate),
        f !== o &&
          (f === null ? (D.firstBaseUpdate = _) : (f.next = _),
          (D.lastBaseUpdate = E)));
    }
    if (u !== null) {
      var V = a.baseState;
      ((o = 0), (D = _ = E = null), (f = u));
      do {
        var N = f.lane & -536870913,
          O = N !== f.lane;
        if (O ? (Tt & N) === N : (n & N) === N) {
          (N !== 0 && N === hn && (ao = !0),
            D !== null &&
              (D = D.next =
                {
                  lane: 0,
                  tag: f.tag,
                  payload: f.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var et = t,
              ut = f;
            N = e;
            var yt = l;
            switch (ut.tag) {
              case 1:
                if (((et = ut.payload), typeof et == "function")) {
                  V = et.call(yt, V, N);
                  break t;
                }
                V = et;
                break t;
              case 3:
                et.flags = (et.flags & -65537) | 128;
              case 0:
                if (
                  ((et = ut.payload),
                  (N = typeof et == "function" ? et.call(yt, V, N) : et),
                  N == null)
                )
                  break t;
                V = k({}, V, N);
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
            D === null ? ((_ = D = O), (E = V)) : (D = D.next = O),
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
      (D === null && (E = V),
        (a.baseState = E),
        (a.firstBaseUpdate = _),
        (a.lastBaseUpdate = D),
        u === null && (a.shared.lanes = 0),
        (Vl |= o),
        (t.lanes = o),
        (t.memoizedState = V));
    }
  }
  function _r(t, e) {
    if (typeof t != "function") throw Error(s(191, t));
    t.call(e);
  }
  function zr(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) _r(l[t], e);
  }
  var Hl = re(null),
    ui = re(0);
  function Rr(t, e) {
    ((t = El), Ht(ui, t), Ht(Hl, e), (El = t | e.baseLanes));
  }
  function uo() {
    (Ht(ui, El), Ht(Hl, Hl.current));
  }
  function io() {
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
  function co(t) {
    (Ht(ue, ue.current), Ht(ae, t), fe === null && (fe = t));
  }
  function Cr(t) {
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
  function ii(t) {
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
    ci = !1,
    Fn = !1,
    bn = !1,
    oi = 0,
    $a = 0,
    $n = null,
    O1 = 0;
  function Vt() {
    throw Error(s(321));
  }
  function so(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Me(t[l], e[l])) return !1;
    return !0;
  }
  function fo(t, e, l, n, a, u) {
    return (
      (yl = u),
      (vt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (nt.H = t === null || t.memoizedState === null ? m0 : h0),
      (bn = !1),
      (u = l(n, a)),
      (bn = !1),
      Fn && (u = Dr(e, l, n, a)),
      Or(t),
      u
    );
  }
  function Or(t) {
    nt.H = gi;
    var e = jt !== null && jt.next !== null;
    if (((yl = 0), (Kt = jt = vt = null), (ci = !1), ($a = 0), ($n = null), e))
      throw Error(s(300));
    t === null ||
      Jt ||
      ((t = t.dependencies), t !== null && Wu(t) && (Jt = !0));
  }
  function Dr(t, e, l, n) {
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
      ((nt.H = q1), (u = e(l, n)));
    } while (Fn);
    return u;
  }
  function D1() {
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
    var t = oi !== 0;
    return ((oi = 0), t);
  }
  function mo(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function ho(t) {
    if (ci) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      ci = !1;
    }
    ((yl = 0), (Kt = jt = vt = null), (Fn = !1), ($a = oi = 0), ($n = null));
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
      $n === null && ($n = []),
      (t = Tr($n, t, e)),
      (e = vt),
      (Kt === null ? e.memoizedState : Kt.next) === null &&
        ((e = e.alternate),
        (nt.H = e === null || e.memoizedState === null ? m0 : h0)),
      t
    );
  }
  function fi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ka(t);
      if (t.$$typeof === X) return;
      if (t.$$typeof === Z) return ne(t);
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
      var f = (o = null),
        E = null,
        _ = e,
        D = !1;
      do {
        var V = _.lane & -536870913;
        if (V !== _.lane ? (Tt & V) === V : (yl & V) === V) {
          var N = _.revertLane;
          if (N === 0)
            (E !== null &&
              (E = E.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: _.action,
                  hasEagerState: _.hasEagerState,
                  eagerState: _.eagerState,
                  next: null,
                }),
              V === hn && (D = !0));
          else if ((yl & N) === N) {
            ((_ = _.next), N === hn && (D = !0));
            continue;
          } else
            ((V = {
              lane: 0,
              revertLane: _.revertLane,
              gesture: null,
              action: _.action,
              hasEagerState: _.hasEagerState,
              eagerState: _.eagerState,
              next: null,
            }),
              E === null ? ((f = E = V), (o = u)) : (E = E.next = V),
              (vt.lanes |= N),
              (Vl |= N));
          ((V = _.action),
            bn && l(u, V),
            (u = _.hasEagerState ? _.eagerState : l(u, V)));
        } else
          ((N = {
            lane: V,
            revertLane: _.revertLane,
            gesture: _.gesture,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null,
          }),
            E === null ? ((f = E = N), (o = u)) : (E = E.next = N),
            (vt.lanes |= V),
            (Vl |= V));
        _ = _.next;
      } while (_ !== null && _ !== e);
      if (
        (E === null ? (o = u) : (E.next = f),
        !Me(u, t.memoizedState) && ((Jt = !0), D && ((l = Zn), l !== null)))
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
      (Me(u, e.memoizedState) || (Jt = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (l.lastRenderedState = u));
    }
    return [u, n];
  }
  function Ur(t, e, l) {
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
      So(Hr.bind(null, n, a, t), [t]),
      (t =
        a.getSnapshot !== e ||
        o ||
        (Kt !== null && (Kt.memoizedState.tag & 1) !== 0)),
      kn(t ? 9 : 8, { destroy: void 0 }, Br.bind(null, n, a, l, e), null),
      t)
    ) {
      if (((n.flags |= 2048), Bt === null)) throw Error(s(349));
      u || (yl & 127) !== 0 || jr(n, e, l);
    }
    return l;
  }
  function jr(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = vt.updateQueue),
      e === null
        ? ((e = si()), (vt.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function Br(t, e, l, n) {
    ((e.value = l), (e.getSnapshot = n), wr(e) && Yr(t));
  }
  function Hr(t, e, l) {
    return l(function () {
      wr(e) && Yr(t);
    });
  }
  function wr(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Me(t, l);
    } catch {
      return !0;
    }
  }
  function Yr(t) {
    var e = on(t, 2);
    e !== null && Ee(e, t, 2);
  }
  function po(t) {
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
  function qr(t, e, l, n) {
    return ((t.baseState = l), vo(t, jt, typeof n == "function" ? n : pl));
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
      (nt.T !== null ? l(!0) : (u.isTransition = !1),
        n(u),
        (l = e.pending),
        l === null
          ? ((u.next = e.pending = u), Lr(e, u))
          : ((u.next = l.next), (e.pending = l.next = u)));
    }
  }
  function Lr(t, e) {
    var l = e.action,
      n = e.payload,
      a = t.state;
    if (e.isTransition) {
      var u = nt.T,
        o = {};
      ((o.types = u !== null ? u.types : null), (nt.T = o));
      try {
        var f = l(a, n),
          E = nt.S;
        (E !== null && E(o, f), Gr(t, e, f));
      } catch (_) {
        bo(t, e, _);
      } finally {
        (u !== null && o.types !== null && (u.types = o.types), (nt.T = u));
      }
    } else
      try {
        ((u = l(a, n)), Gr(t, e, u));
      } catch (_) {
        bo(t, e, _);
      }
  }
  function Gr(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (n) {
            Vr(t, e, n);
          },
          function (n) {
            return bo(t, e, n);
          },
        )
      : Vr(t, e, l);
  }
  function Vr(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      Xr(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), Lr(t, l))));
  }
  function bo(t, e, l) {
    var n = t.pending;
    if (((t.pending = null), n !== null)) {
      n = n.next;
      do ((e.status = "rejected"), (e.reason = l), Xr(e), (e = e.next));
      while (e !== n);
    }
    t.action = null;
  }
  function Xr(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Qr(t, e) {
    return e;
  }
  function Zr(t, e) {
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
        lastRenderedReducer: Qr,
        lastRenderedState: e,
      }),
      (l.queue = n),
      (l = f0.bind(null, vt, n)),
      (n.dispatch = l),
      (n = po(!1)),
      (u = No.bind(null, vt, !1, n.queue)),
      (n = me()),
      (a = { state: e, dispatch: null, action: t, pending: null }),
      (n.queue = a),
      (l = U1.bind(null, vt, a, u, l)),
      (a.dispatch = l),
      (n.memoizedState = t),
      [e, l, !1]
    );
  }
  function Kr(t) {
    var e = Qt();
    return Jr(e, jt, t);
  }
  function Jr(t, e, l) {
    if (
      ((e = vo(t, e, Qr)[0]),
      (t = ri(pl)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var n = ka(e);
      } catch (o) {
        throw o === Kn ? ei : o;
      }
    else n = e;
    e = Qt();
    var a = e.queue,
      u = a.dispatch;
    return (
      l !== e.memoizedState &&
        ((vt.flags |= 2048),
        kn(9, { destroy: void 0 }, j1.bind(null, a, l), null)),
      [n, u, t]
    );
  }
  function j1(t, e) {
    t.action = e;
  }
  function Fr(t) {
    var e = Qt(),
      l = jt;
    if (l !== null) return Jr(e, l, t);
    (Qt(), (e = e.memoizedState), (l = Qt()));
    var n = l.queue.dispatch;
    return ((l.memoizedState = t), [e, n, !1]);
  }
  function kn(t, e, l, n) {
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
  function $r() {
    return Qt().memoizedState;
  }
  function di(t, e, l, n) {
    var a = me();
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
  function kr(t, e) {
    di(8390656, 8, t, e);
  }
  function So(t, e) {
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
  function Ir(t) {
    var e = Qt().memoizedState;
    return (
      B1({ ref: e, nextImpl: t }),
      function () {
        if ((zt & 2) !== 0) throw Error(s(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function Wr(t, e) {
    return mi(4, 2, t, e);
  }
  function Pr(t, e) {
    return mi(4, 4, t, e);
  }
  function t0(t, e) {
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
  function e0(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), mi(4, 4, t0.bind(null, e, t), l));
  }
  function Eo() {}
  function l0(t, e) {
    var l = Qt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && so(e, n[1]) ? n[0] : ((l.memoizedState = [t, e]), t);
  }
  function n0(t, e) {
    var l = Qt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && so(e, n[1])) return n[0];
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
  function To(t, e, l) {
    return l === void 0 || ((yl & 1073741824) !== 0 && (Tt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = md()), (vt.lanes |= t), (Vl |= t), l);
  }
  function a0(t, e, l, n) {
    return Me(l, e)
      ? l
      : Hl.current !== null
        ? ((t = To(t, l, n)), Me(t, e) || (Jt = !0), t)
        : (yl & 106) === 0 || ((yl & 1073741824) !== 0 && (Tt & 261930) === 0)
          ? ((Jt = !0), (t.memoizedState = l))
          : ((t = md()), (vt.lanes |= t), (Vl |= t), e);
  }
  function u0(t, e, l, n, a) {
    var u = ft.p;
    ft.p = u !== 0 && 8 > u ? u : 8;
    var o = nt.T,
      f = {};
    ((f.types = o !== null ? o.types : null), (nt.T = f), No(t, !1, e, l));
    try {
      var E = a(),
        _ = nt.S;
      if (
        (_ !== null && _(f, E),
        E !== null && typeof E == "object" && typeof E.then == "function")
      ) {
        var D = C1(E, n);
        Ia(t, e, D, Oe(t));
      } else Ia(t, e, n, Oe(t));
    } catch (V) {
      Ia(t, e, { then: function () {}, status: "rejected", reason: V }, Oe());
    } finally {
      ((ft.p = u),
        o !== null && f.types !== null && (o.types = f.types),
        (nt.T = o));
    }
  }
  function H1() {}
  function Ao(t, e, l, n) {
    if (t.tag !== 5) throw Error(s(476));
    var a = i0(t).queue;
    u0(
      t,
      a,
      e,
      te,
      l === null
        ? H1
        : function () {
            return (c0(t), l(n));
          },
    );
  }
  function i0(t) {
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
  function c0(t) {
    var e = i0(t);
    (e.next === null && (e = t.alternate.memoizedState),
      Ia(t, e.next.queue, {}, Oe()));
  }
  function xo() {
    return ne(ga);
  }
  function o0() {
    return Qt().memoizedState;
  }
  function s0() {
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
            (e = { cache: Ic() }),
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
        ? r0(e, l)
        : ((l = Vc(t, e, l, n)), l !== null && (Ee(l, t, n), d0(l, e, n))));
  }
  function f0(t, e, l) {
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
    if (hi(t)) r0(e, a);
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
      if (((l = Vc(t, e, a, n)), l !== null))
        return (Ee(l, t, n), d0(l, e, n), !0);
    }
    return !1;
  }
  function No(t, e, l, n) {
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
      hi(t))
    ) {
      if (e) throw Error(s(479));
    } else ((e = Vc(t, l, n, 2)), e !== null && Ee(e, t, 2));
  }
  function hi(t) {
    var e = t.alternate;
    return t === vt || (e !== null && e === vt);
  }
  function r0(t, e) {
    Fn = ci = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function d0(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), mf(t, l));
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
    m0 = {
      readContext: ne,
      use: fi,
      useCallback: function (t, e) {
        return ((me().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: ne,
      useEffect: kr,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          di(4194308, 4, t0.bind(null, e, t), l));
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
        t = po(t);
        var e = t.queue,
          l = f0.bind(null, vt, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: Eo,
      useDeferredValue: function (t, e) {
        var l = me();
        return To(l, t, e);
      },
      useTransition: function () {
        var t = po(!1);
        return (
          (t = u0.bind(null, vt, t.queue, !0, !1)),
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
          (Tt & 127) !== 0 || jr(n, e, l);
        }
        a.memoizedState = l;
        var u = { value: l, getSnapshot: e };
        return (
          (a.queue = u),
          kr(Hr.bind(null, n, u, t), [t]),
          (n.flags |= 2048),
          kn(9, { destroy: void 0 }, Br.bind(null, n, u, l, e), null),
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
      useHostTransitionStatus: xo,
      useFormState: Zr,
      useActionState: Zr,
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
          (e = No.bind(null, vt, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: go,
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
    h0 = {
      readContext: ne,
      use: fi,
      useCallback: l0,
      useContext: ne,
      useEffect: So,
      useImperativeHandle: e0,
      useInsertionEffect: Wr,
      useLayoutEffect: Pr,
      useMemo: n0,
      useReducer: ri,
      useRef: $r,
      useState: function () {
        return ri(pl);
      },
      useDebugValue: Eo,
      useDeferredValue: function (t, e) {
        var l = Qt();
        return a0(l, jt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = ri(pl)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : ka(t), e];
      },
      useSyncExternalStore: Ur,
      useId: o0,
      useHostTransitionStatus: xo,
      useFormState: Kr,
      useActionState: Kr,
      useOptimistic: function (t, e) {
        var l = Qt();
        return qr(l, jt, t, e);
      },
      useMemoCache: go,
      useCacheRefresh: s0,
      useEffectEvent: Ir,
    },
    q1 = {
      readContext: ne,
      use: fi,
      useCallback: l0,
      useContext: ne,
      useEffect: So,
      useImperativeHandle: e0,
      useInsertionEffect: Wr,
      useLayoutEffect: Pr,
      useMemo: n0,
      useReducer: yo,
      useRef: $r,
      useState: function () {
        return yo(pl);
      },
      useDebugValue: Eo,
      useDeferredValue: function (t, e) {
        var l = Qt();
        return jt === null ? To(l, t, e) : a0(l, jt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = yo(pl)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : ka(t), e];
      },
      useSyncExternalStore: Ur,
      useId: o0,
      useHostTransitionStatus: xo,
      useFormState: Fr,
      useActionState: Fr,
      useOptimistic: function (t, e) {
        var l = Qt();
        return jt !== null
          ? qr(l, jt, t, e)
          : ((l.baseState = t), [t, l.queue.dispatch]);
      },
      useMemoCache: go,
      useCacheRefresh: s0,
      useEffectEvent: Ir,
    };
  function Mo(t, e, l, n) {
    ((e = t.memoizedState),
      (l = l(n, e)),
      (l = l == null ? e : k({}, e, l)),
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
  function g0(t, e, l, n, a, u, o) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(n, u, o)
        : e.prototype && e.prototype.isPureReactComponent
          ? !wa(l, n) || !wa(a, u)
          : !0
    );
  }
  function v0(t, e, l, n) {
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
      l === e && (l = k({}, l));
      for (var a in t) l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function y0(t) {
    Xu(t);
  }
  function p0(t) {
    console.error(t);
  }
  function b0(t) {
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
  function S0(t, e, l) {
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
        vi(t, e);
      }),
      l
    );
  }
  function E0(t) {
    return ((t = jl(t)), (t.tag = 3), t);
  }
  function T0(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = n.value;
      ((t.payload = function () {
        return a(u);
      }),
        (t.callback = function () {
          S0(e, l, n);
        }));
    }
    var o = l.stateNode;
    o !== null &&
      typeof o.componentDidCatch == "function" &&
      (t.callback = function () {
        (S0(e, l, n),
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
                  ds(t, n, a)),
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
                  ds(t, n, a)),
              !1
            );
        }
        throw Error(s(435, l.tag));
      }
      return (ds(t, n, a), wi(), !1);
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
              (a = E0(a)),
              T0(a, t, l, n),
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
    e.child = t === null ? Mr(e, null, l, n) : pn(e, t.child, l, n);
  }
  function A0(t, e, l, n, a) {
    l = l.render;
    var u = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var f in n) f !== "ref" && (o[f] = n[f]);
    } else o = n;
    return (
      mn(e),
      (n = fo(t, e, l, o, u, a)),
      (f = ro()),
      t !== null && !Jt
        ? (mo(t, e, a), bl(t, e, a))
        : (pt && f && $u(e), (e.flags |= 1), $t(t, e, n, a), e.child)
    );
  }
  function x0(t, e, l, n, a) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" &&
        !Xc(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = u), N0(t, e, u, n, a))
        : ((t = Ju(l.type, null, n, e, e.mode, a)),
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
      (t = ml(u, n)),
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
  function M0(t, e, l, n) {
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
        return _0(t, e, u, l, n);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && ti(e, u !== null ? u.cachePool : null),
          u !== null ? Rr(e, u) : uo(),
          Cr(e));
      else
        return (
          (n = e.lanes = 536870912),
          _0(t, e, u !== null ? u.baseLanes | l : l, l, n)
        );
    } else
      u !== null
        ? (ti(e, u.cachePool), Rr(e, u), Yl(), (e.memoizedState = null))
        : (t !== null && ti(e, null), uo(), Yl());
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
  function _0(t, e, l, n, a) {
    var u = Pc();
    return (
      (u = u === null ? null : { parent: Zt._currentValue, pool: u }),
      (e.memoizedState = { baseLanes: l, cachePool: u }),
      t !== null && ti(e, null),
      uo(),
      Cr(e),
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
  function z0(t, e, l) {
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
          (co(e),
          (t = wt)
            ? ((t = tm(t, Ye)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: zl !== null ? { id: We, overflow: Pe } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = rr(t)),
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
      if ((co(e), a))
        if (e.flags & 256) ((e.flags &= -257), (e = z0(t, e, l)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(s(558));
      else if (
        (Jt || dn(t, e, l, !1), (a = (l & t.childLanes) !== 0), Jt || a)
      ) {
        if (Hl.current === null) {
          if (
            ((n = Bt),
            n !== null && ((o = hf(n, l)), o !== 0 && o !== u.retryLane))
          )
            throw ((u.retryLane = o), on(t, o), Ee(n, t, o), Ro);
          wi();
        }
        e = z0(t, e, l);
      } else
        ((t = u.treeContext),
          (wt = Le(o.nextSibling)),
          (It = e),
          (pt = !0),
          (Rl = null),
          (Ye = !1),
          t !== null && hr(e, t),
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
      mn(e),
      (l = fo(t, e, l, n, void 0, a)),
      (n = ro()),
      t !== null && !Jt
        ? (mo(t, e, a), bl(t, e, a))
        : (pt && n && $u(e), (e.flags |= 1), $t(t, e, l, a), e.child)
    );
  }
  function R0(t, e, l, n, a, u) {
    return (
      mn(e),
      (e.updateQueue = null),
      (l = Dr(e, n, l, a)),
      Or(t),
      (n = ro()),
      t !== null && !Jt
        ? (mo(t, e, u), bl(t, e, u))
        : (pt && n && $u(e), (e.flags |= 1), $t(t, e, l, u), e.child)
    );
  }
  function C0(t, e, l, n, a) {
    if ((mn(e), e.stateNode === null)) {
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
        typeof o == "function" && (Mo(e, l, o, n), (u.state = e.memoizedState)),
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
      var f = e.memoizedProps,
        E = Sn(l, f);
      u.props = E;
      var _ = u.context,
        D = l.contextType;
      ((o = Gn), typeof D == "object" && D !== null && (o = ne(D)));
      var V = l.getDerivedStateFromProps;
      ((D =
        typeof V == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (f = e.pendingProps !== f),
        D ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((f || _ !== o) && v0(e, u, n, o)),
        (Ul = !1));
      var N = e.memoizedState;
      ((u.state = N),
        Ja(e, n, u, a),
        Ka(),
        (_ = e.memoizedState),
        f || N !== _ || Ul
          ? (typeof V == "function" && (Mo(e, l, V, n), (_ = e.memoizedState)),
            (E = Ul || g0(e, l, E, n, N, _, o))
              ? (D ||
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
            (n = E))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (n = !1)));
    } else {
      ((u = e.stateNode),
        lo(t, e),
        (o = e.memoizedProps),
        (D = Sn(l, o)),
        (u.props = D),
        (V = e.pendingProps),
        (N = u.context),
        (_ = l.contextType),
        (E = Gn),
        typeof _ == "object" && _ !== null && (E = ne(_)),
        (f = l.getDerivedStateFromProps),
        (_ =
          typeof f == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((o !== V || N !== E) && v0(e, u, n, E)),
        (Ul = !1),
        (N = e.memoizedState),
        (u.state = N),
        Ja(e, n, u, a),
        Ka());
      var O = e.memoizedState;
      o !== V ||
      N !== O ||
      Ul ||
      (t !== null && t.dependencies !== null && Wu(t.dependencies))
        ? (typeof f == "function" && (Mo(e, l, f, n), (O = e.memoizedState)),
          (D =
            Ul ||
            g0(e, l, D, n, N, O, E) ||
            (t !== null && t.dependencies !== null && Wu(t.dependencies)))
            ? (_ ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(n, O, E),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(n, O, E)),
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
          (u.context = E),
          (n = D))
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
  function O0(t, e, l, n) {
    return (fn(), (e.flags |= 256), $t(t, e, l, n), e.child);
  }
  var Oo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Do(t) {
    return { baseLanes: t, cachePool: Sr() };
  }
  function Uo(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= Ce), t);
  }
  function D0(t, e, l) {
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
            ? ((t = tm(t, Ye)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: zl !== null ? { id: We, overflow: Pe } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = rr(t)),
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
            (u = pi({ mode: "hidden", children: u }, a)),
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
    var f = t.memoizedState;
    if (f !== null) {
      var E = f.dehydrated;
      if (E !== null) return V1(t, e, u, o, n, E, f, l);
    }
    return a
      ? (Yl(),
        (a = n.fallback),
        (u = e.mode),
        (f = t.child),
        (E = f.sibling),
        (n = ml(f, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = f.subtreeFlags & 1206910976),
        E !== null ? (a = ml(E, a)) : ((a = sn(a, u, l, null)), (a.flags |= 2)),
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
              ? ((f = Zt._currentValue),
                (u = u.parent !== f ? { parent: f, pool: f } : u))
              : (u = Sr()),
            (a = { baseLanes: a.baseLanes | l, cachePool: u })),
        (n.memoizedState = a),
        (n.childLanes = Uo(t, o, l)),
        (e.memoizedState = Oo),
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
  function jo(t, e) {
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
      (t = jo(e, e.pendingProps.children)),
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
            (a.memoizedState = Do(f)),
            (a.childLanes = Uo(t, n, f)),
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
        bi(t, e, f)
      );
    }
    if ((Jt || dn(t, e, f, !1), (n = (f & t.childLanes) !== 0), Jt || n)) {
      if (Hl.current !== null) return bi(t, e, f);
      if (
        ((n = Bt), n !== null && ((a = hf(n, f)), a !== 0 && a !== o.retryLane))
      )
        throw ((o.retryLane = a), on(t, a), Ee(n, t, a), Ro);
      return (Os(u) || wi(), bi(t, e, f));
    }
    return Os(u)
      ? ((e.flags |= 192), (e.child = t.child), null)
      : ((t = o.treeContext),
        (wt = Le(u.nextSibling)),
        (It = e),
        (pt = !0),
        (Rl = null),
        (Ye = !1),
        t !== null && hr(e, t),
        (e = jo(e, a.children)),
        (e.flags |= 134221824),
        e);
  }
  function U0(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    (n !== null && (n.lanes |= e), Iu(t.return, e, l));
  }
  function j0(t) {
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
    var f = (o & 2) !== 0;
    if (
      (f ? ((o = (o & 1) | 2), (e.flags |= 128)) : (o &= 1),
      Fa(e, o),
      a === "backwards" && t !== null
        ? (Bo(t), $t(t, e, n, l), Bo(t))
        : $t(t, e, n, l),
      (n = pt ? qa : 0),
      !f && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && U0(t, l, e);
        else if (t.tag === 19) U0(t, l, e);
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
        ((l = j0(e.child)),
          l === null
            ? ((a = e.child), (e.child = null))
            : ((a = l.sibling), (l.sibling = null), Bo(e)),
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
        ((l = j0(e.child)),
          l === null
            ? ((a = e.child), (e.child = null))
            : ((a = l.sibling), (l.sibling = null)),
          Si(e, !1, a, l, u, n));
    }
    return e.child;
  }
  function B0(t, e, l) {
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
  function wo(t, e) {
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
            ? D0(t, e, l)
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
        return ((e.lanes = 0), M0(t, e, l, e.pendingProps));
      case 24:
        Ol(e, Zt, t.memoizedState.cache);
    }
    return bl(t, e, l);
  }
  function H0(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Jt = !0;
      else {
        if (!wo(t, l) && (e.flags & 128) === 0) return ((Jt = !1), X1(t, e, l));
        Jt = (t.flags & 131072) !== 0;
      }
    else ((Jt = !1), pt && (e.flags & 1048576) !== 0 && mr(e, qa, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (((t = vn(e.elementType)), (e.type = t), typeof t == "function"))
            Xc(t)
              ? ((n = Sn(t, n)), (e.tag = 1), (e = C0(null, e, t, n, l)))
              : ((e.tag = 0), (e = Co(null, e, t, n, l)));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === w) {
                ((e.tag = 11), (e = A0(null, e, t, n, l)));
                break t;
              } else if (a === rt) {
                ((e.tag = 14), (e = x0(null, e, t, n, l)));
                break t;
              } else if (a === Z) {
                ((e.tag = 10), (e.type = t), (e = B0(null, e, l)));
                break t;
              }
            }
            throw ((e = Nt(t) || t), Error(s(306, e, "")));
          }
        }
        return e;
      case 0:
        return Co(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((n = e.type), (a = Sn(n, e.pendingProps)), C0(t, e, n, a, l));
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
              e = O0(t, e, n, l);
              break t;
            } else if (n !== a) {
              ((a = Be(Error(s(424)), e)), La(a), (e = O0(t, e, n, l)));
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
                  l = Mr(e, null, n, l),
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
            ? (l = cm(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : pt || (e.stateNode = Ld(e.type, e.pendingProps, Al.current, e))
            : (e.memoizedState = cm(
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
            ((n = e.stateNode = nm(e.type, e.pendingProps, Al.current)),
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
              ((n = wg(n, e.type, e.pendingProps, Ye)),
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
          xs(a, u) ? (n = null) : o !== null && xs(a, o) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((a = fo(t, e, D1, null, null, l)), (ga._currentValue = a)),
          In(t, e),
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
        return D0(t, e, l);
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
        return B0(t, e, l);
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
        return x0(t, e, e.type, e.pendingProps, l);
      case 15:
        return N0(t, e, e.type, e.pendingProps, l);
      case 19:
        return Ho(t, e, l);
      case 31:
        return G1(t, e, l);
      case 22:
        return M0(t, e, l, e.pendingProps);
      case 24:
        return (
          mn(e),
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
            : pt && $u(e),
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
            ? rm(e, n)
            : rm(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)),
      u)
    ) {
      if (((t.flags |= 16777216), (a & 335544128) === a))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (yd()) t.flags |= 8192;
        else throw ((yn = li), to);
    } else t.flags &= -16777217;
  }
  function w0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !dm(e)))
      if (yd()) t.flags |= 8192;
      else throw ((yn = li), to);
  }
  function Ei(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? rf() : 536870912), (t.lanes |= e), (la |= e)));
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
              u !== null ? (Yt(e), w0(e, u)) : (Yt(e), Yo(e, a, null, n, l)))
            : u
              ? u !== t.memoizedState
                ? (Sl(e), Yt(e), w0(e, u))
                : (Yt(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== n && Sl(e),
                Yt(e),
                Yo(e, a, t, n, l)),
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
            Qn(e) ? gr(e) : ((t = nm(a, n, l)), (e.stateNode = t), Sl(e)));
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
          if (((u = ke.current), Qn(e))) gr(e);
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
          Yo(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && Sl(e);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(s(166));
          if (((t = Al.current), Qn(e))) {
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
                Hd(t.nodeValue, l)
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
              Ei(e, e.updateQueue),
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
                    (fr(l, t), (l = l.sibling));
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
  function Y0(t, e) {
    switch ((Kc(e), e.tag)) {
      case 3:
        (vl(Zt), zn());
        break;
      case 26:
      case 27:
      case 5:
        Mu(e);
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
              var E = l,
                _ = f;
              try {
                _();
              } catch (D) {
                Dt(a, E, D);
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (D) {
      Dt(e, e.return, D);
    }
  }
  function q0(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        zr(e, l);
      } catch (n) {
        Dt(t, t.return, n);
      }
    }
  }
  function L0(t, e, l) {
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
            ((a.ref === null || a.ref.name !== u) && (a.ref = Jd(u)),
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
      for (var l = 0; l < e.length; l++) Pd(t.stateNode, e[l]);
  }
  function G0(t) {
    for (
      var e = t.return;
      e !== null && (Lo(e) && Pd(t.stateNode, e.stateNode), !qo(e));
    )
      e = e.return;
  }
  function eu(t) {
    for (
      var e = t.return;
      e !== null && (Lo(e) && Hg(t.stateNode, e.stateNode), !qo(e));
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
      (yg(n, t.type, l, e), (n[ve] = e));
    } catch (a) {
      Dt(t, t.return, a);
    }
  }
  function V0(t) {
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
        if (t.return === null || V0(t.return)) return null;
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
        Ti(t, n),
        (_t = !0));
    else if (
      a !== 4 &&
      (a === 27 &&
        (Ti(t, n), (n = null), Kl(t.type) && ((l = t.stateNode), (e = null))),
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
  function X0(t) {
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
  function Q0(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (xi = !0);
  }
  var el = null;
  function Z0() {
    var t = el;
    return ((el = null), t);
  }
  var pe = 0;
  function Wn(t, e, l, n, a) {
    return ((pe = 0), K0(t.child, e, l, n, a));
  }
  function K0(t, e, l, n, a) {
    for (var u = !1; t !== null;) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var f = _s(o);
          (n.push(f), f.view && (u = !0));
        } else u || (_s(o).view && (u = !0));
        ((xi = !0), Zd(o, pe === 0 ? e : e + "_" + pe, l), pe++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && a) || (K0(t.child, e, l, n, a) && (u = !0)));
      t = t.sibling;
    }
    return u;
  }
  function ll(t, e) {
    for (; t !== null;)
      (t.tag === 5
        ? Kd(t.stateNode, t.memoizedProps)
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
  function J0(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          l = rl(e, t.stateNode);
        ((e = dl(e.default, e.update)),
          (t.flags &= -5),
          e !== "none" && Wn(t, l, e, (t.memoizedState = []), !1));
      } else (t.subtreeFlags & 33554432) !== 0 && J0(t);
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
  function Mi(t) {
    if (t.tag === 30) ((t.stateNode.paired = null), ll(t.child, !1), Fo(t));
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Mi(t), (t = t.sibling));
    else Fo(t);
  }
  function F0(t) {
    for (t = t.child; t !== null;)
      (t.tag === 30
        ? ll(t.child, !1)
        : (t.subtreeFlags & 33554432) !== 0 && F0(t),
        (t = t.sibling));
  }
  function $o(t, e, l, n, a, u, o) {
    for (var f = !1; e !== null;) {
      if (e.tag === 5) {
        var E = e.stateNode;
        if (u !== null && pe < u.length) {
          var _ = u[pe],
            D = _s(E);
          (_.view || D.view) && (f = !0);
          var V;
          if ((V = (t.flags & 4) === 0))
            if (D.clip) V = !0;
            else {
              V = _.rect;
              var N = D.rect;
              V =
                V.y !== N.y ||
                V.x !== N.x ||
                V.height !== N.height ||
                V.width !== N.width;
            }
          (V && (t.flags |= 4),
            D.abs
              ? (D = !_.abs)
              : ((_ = _.rect),
                (D = D.rect),
                (D = _.height !== D.height || _.width !== D.width)),
            D && (t.flags |= 32));
        } else t.flags |= 32;
        ((t.flags & 4) !== 0 && Zd(E, pe === 0 ? l : l + "_" + pe, a),
          (f && (t.flags & 4) !== 0) ||
            (el === null && (el = []),
            el.push(E, pe === 0 ? n : n + "_" + pe, e.memoizedProps)),
          pe++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          (e.tag === 30 && o
            ? (t.flags |= e.flags & 32)
            : $o(t, e.child, l, n, a, u, o) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function $0(t, e) {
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
          (a = $o(n, f, a, a, u, o, !1)),
          (t.flags & 4) !== 0 && a && ia(t, l.onUpdate));
      } else (t.subtreeFlags & 33554432) !== 0 && $0(t);
      t = t.sibling;
    }
  }
  var Wt = !1,
    Ct = !1,
    nl = !1,
    ko = !1,
    k0 = typeof WeakSet == "function" ? WeakSet : Set,
    Pt = null,
    al = !1,
    lu = !1,
    _i = !1,
    Io = !1;
  function K1(t, e, l) {
    if (((t = t.containerInfo), (Ts = va), (t = tr(t)), Hc(t))) {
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
              E = -1,
              _ = -1,
              D = 0,
              V = 0,
              N = t,
              O = null;
            e: for (;;) {
              for (
                var et;
                N !== n || (u !== 0 && N.nodeType !== 3) || (E = f + u),
                  N !== o || (a !== 0 && N.nodeType !== 3) || (_ = f + a),
                  N.nodeType === 3 && (f += N.nodeValue.length),
                  (et = N.firstChild) !== null;
              )
                ((O = N), (N = et));
              for (;;) {
                if (N === t) break e;
                if (
                  (O === n && ++D === u && (E = f),
                  O === o && ++V === a && (_ = f),
                  (et = N.nextSibling) !== null)
                )
                  break;
                ((N = O), (O = N.parentNode));
              }
              N = et;
            }
            n = E === -1 || _ === -1 ? null : { start: E, end: _ };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      As = { focusedElem: t, selectionRange: n },
        va = !1,
        l = (l & 335544064) === l,
        Pt = e,
        e = l ? 9270 : 1024;
      Pt !== null;
    ) {
      if (((t = Pt), l && ((n = t.deletions), n !== null)))
        for (u = 0; u < n.length; u++) l && Jo(n[u]);
      if (t.alternate === null && (t.flags & 2) !== 0) (l && Q0(t), zi(l));
      else {
        if (t.tag === 22) {
          if (((n = t.alternate), t.memoizedState !== null)) {
            (n !== null && n.memoizedState === null && l && Jo(n), zi(l));
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            (l && Q0(t), zi(l));
            continue;
          }
        }
        ((n = t.child),
          (t.subtreeFlags & e) !== 0 && n !== null
            ? ((n.return = t), (Pt = n))
            : (l && J0(t), zi(l)));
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
  function I0(t, e, l) {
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
        (n & 64 && q0(l), n & 512 && tl(l, l.return));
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
            zr(t, e);
          } catch (o) {
            Dt(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && X0(l);
      case 26:
      case 5:
        (ul(t, l), e === null && n & 4 && Go(l), n & 512 && tl(l, l.return));
        break;
      case 12:
        ul(t, l);
        break;
      case 31:
        (ul(t, l), n & 4 && ed(t, l));
        break;
      case 13:
        (ul(t, l),
          n & 4 && ld(t, l),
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
  function Wo(t, e) {
    for (t = t.child; t !== null;) (W0(t, e), (t = t.sibling));
  }
  function W0(t, e) {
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
          var f = t.stateNode;
          e ? Qd(f, !0) : Qd(t.stateNode, !1);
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
              W0(l, n);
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
  function P0(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), P0(e)),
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
    for (l = l.child; l !== null;) (td(t, e, l), (l = l.sibling));
  }
  function td(t, e, l) {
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
          am(l.stateNode, l.type, l.memoizedProps),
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
              Xd(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              ya(t))
            : Xd(qt, l.stateNode));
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
          typeof n.componentWillUnmount == "function" && L0(l, e, n)),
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
  function ed(t, e) {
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
  function ld(t, e) {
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
  function J1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new k0()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new k0()),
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
          E = f;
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
        (td(o, f, u),
          (qt = null),
          (be = !1),
          (o = u.alternate),
          o !== null && (o.return = null),
          (u.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (nd(e, t, l), (e = e.sibling));
  }
  var Ze = null;
  function nd(t, e, l) {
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
                  t.stateNode = Ld(t.type, t.memoizedProps, e.containerInfo, t);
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
                          (u = fm("link", "href", a).get(e + (l.href || "")))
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
                          (u = fm("meta", "content", a).get(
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
            else t.stateNode = sm(u, l, t.memoizedProps);
          else
            a !== l
              ? (a === null
                  ? ((e = n.stateNode),
                    e === null || Ct || e.parentNode.removeChild(e))
                  : a.count--,
                l === null
                  ? Wt || ws(u, t.type, t.stateNode)
                  : sm(u, l, t.memoizedProps))
              : l === null &&
                t.stateNode !== null &&
                Vo(t, t.memoizedProps, n.memoizedProps);
        break;
      case 27:
        (he(e, t, l),
          ge(t),
          a & 512 && (Ct || n === null || ie(n, n.return)),
          n !== null && a & 4 && Vo(t, t.memoizedProps, n.memoizedProps));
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
            (jn(e, ""), (_t = !0));
          } catch (D) {
            Dt(t, t.return, D);
          }
        }
        (a & 4 &&
          t.stateNode != null &&
          ((e = t.memoizedProps), Vo(t, e, n !== null ? n.memoizedProps : e)),
          a & 1024 && (ko = !0));
        break;
      case 6:
        if ((he(e, t, l), ge(t), a & 4)) {
          if (t.stateNode === null) throw Error(s(162));
          ((e = t.memoizedProps), (l = t.stateNode));
          try {
            ((l.nodeValue = e), (_t = !0));
          } catch (D) {
            Dt(t, t.return, D);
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
            ya(e.containerInfo);
          } catch (D) {
            Dt(t, t.return, D);
          }
        (ko && ((ko = !1), ad(t)), (_t = !1));
        break;
      case 4:
        ((a = nl),
          (nl = Wt),
          (n = xf()),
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
          E = Ct,
          _ = nl;
        ((Wt = f || u),
          (nl = _ || u),
          (Ct = E || o),
          he(e, t, l),
          (Ct = E),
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
            (!u && nl) || Wo(t, u)),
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
          (a = xf()),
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
          if (V0(n)) {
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
            var f = l.stateNode,
              E = Xo(t);
            Ai(t, E, f, o);
            break;
          case 5:
            var _ = l.stateNode;
            l.flags & 32 && (jn(_, ""), (l.flags &= -33));
            var D = Xo(t);
            Ai(t, D, _, o);
            break;
          case 3:
          case 4:
            var V = l.stateNode.containerInfo,
              N = Xo(t);
            Qo(t, N, V, o);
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
  function ad(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (ad(e),
          e.tag === 5 &&
            e.flags & 1024 &&
            ((e = e.stateNode), (va = !0), e.reset(), (va = !1)),
          (t = t.sibling));
      }
  }
  function Pn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null;) (ud(e, t), (e = e.sibling));
    else $0(e);
  }
  function ud(t, e) {
    var l = t.alternate;
    if (l === null) Zo(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (((Io = al = !1), Z0(), Pn(e, t), !al && !_i)) {
            if (((t = el), t !== null))
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                (Kd(l, t[n + 2]),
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
          ((n = al), (al = !1), Pn(e, t), al && (_i = !0), (al = n));
          break;
        case 22:
          t.memoizedState === null &&
            (l.memoizedState !== null ? Zo(t, !1) : Pn(e, t));
          break;
        case 30:
          ((n = al), (a = Z0()), (al = !1), Pn(e, t), al && (t.flags |= 4));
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
              (e = $o(t, l, e, o, f, u, !0)),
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
      for (e = e.child; e !== null;) (I0(t, e.alternate, e), (e = e.sibling));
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
          (typeof a.componentWillUnmount == "function" && L0(l, l.return, a),
            Ll(l, n));
          break;
        case 27:
          (n & 2) !== 0 && am(l.stateNode, l.type, l.memoizedProps);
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
            } catch (D) {
              Dt(n, n.return, D);
            }
          if (((n = u), (a = n.updateQueue), a !== null)) {
            var E = n.stateNode;
            try {
              var _ = a.shared.hiddenCallbacks;
              if (_ !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < _.length; a++)
                  _r(_[a], E);
            } catch (D) {
              Dt(n, n.return, D);
            }
          }
          (f && o & 64 && q0(u), tl(u, u.return));
          break;
        case 27:
          (l & 2) !== 0 && X0(u);
        case 5:
          ((u.tag !== 5 && u.tag !== 27) || G0(u),
            Ke(a, u, l),
            f && n === null && o & 4 && Go(u),
            tl(u, u.return));
          break;
        case 6:
          G0(u);
          break;
        case 26:
          ((E = u.stateNode),
            u.memoizedState !== null ||
              E === null ||
              Wt ||
              ws(ru(E.ownerDocument), u.type, E),
            Ke(a, u, l),
            f && n === null && o & 4 && Go(u),
            tl(u, u.return));
          break;
        case 12:
          Ke(a, u, l);
          break;
        case 31:
          (Ke(a, u, l), f && o & 4 && ed(a, u));
          break;
        case 13:
          (Ke(a, u, l), f && o & 4 && ld(a, u));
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
      for (e = e.child; e !== null;) (id(t, e, l, n), (e = e.sibling));
    else a && F0(e);
  }
  function id(t, e, l, n) {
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
              f = o.id,
              E = o.onPostCommit;
            typeof E == "function" &&
              E(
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
                  ta(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1))),
          u & 2048 && ts(f, e));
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
        f = l,
        E = n,
        _ = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          (ta(u, o, f, E, a), tu(8, o));
          break;
        case 23:
          break;
        case 22:
          var D = o.stateNode;
          (o.memoizedState !== null
            ? D._visibility & 2
              ? ta(u, o, f, E, a)
              : nu(u, o)
            : ((D._visibility |= 2), ta(u, o, f, E, a)),
            a && _ & 2048 && ts(o.alternate, o));
          break;
        case 24:
          (ta(u, o, f, E, a), a && _ & 2048 && es(o.alternate, o));
          break;
        default:
          ta(u, o, f, E, a);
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
      for (t = t.child; t !== null;) (cd(t, e, l), (t = t.sibling));
  }
  function cd(t, e, l) {
    switch (t.tag) {
      case 26:
        (Tn(t, e, l),
          t.flags & En &&
            (t.memoizedState !== null
              ? Pg(l, Ze, t.memoizedState, t.memoizedProps)
              : ((t = t.stateNode), (e & 335544128) === e && hm(l, t))));
        break;
      case 5:
        (Tn(t, e, l),
          t.flags & En &&
            ((t = t.stateNode), (e & 335544128) === e && hm(l, t)));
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
  function od(t) {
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
          ((Pt = n), fd(n, t));
        }
      od(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (sd(t), (t = t.sibling));
  }
  function sd(t) {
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
          ((Pt = n), fd(n, t));
        }
      od(t);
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
  function fd(t, e) {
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
          if ((P0(n), n === l)) {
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
    St = null,
    Tt = 0,
    Ot = 0,
    Re = null,
    Gl = !1,
    ea = !1,
    ls = !1,
    El = 0,
    Xt = 0,
    Vl = 0,
    An = 0,
    Oi = 0,
    Ce = 0,
    la = 0,
    uu = null,
    Se = null,
    ns = !1,
    Di = 0,
    rd = 0,
    Ui = 1 / 0,
    ji = null,
    Xl = null,
    Lt = 0,
    Je = null,
    xn = null,
    il = 0,
    as = 0,
    us = null,
    dd = null,
    na = null,
    aa = null,
    ua = null,
    iu = 0,
    Bi = null;
  function Oe() {
    return (zt & 2) !== 0 && Tt !== 0 ? Tt & -Tt : nt.T !== null ? gs() : gf();
  }
  function md() {
    if (Ce === 0)
      if ((Tt & 536870912) === 0 || pt) {
        var t = Ru;
        ((Ru <<= 1), (Ru & 3932160) === 0 && (Ru = 262144), (Ce = t));
      } else Ce = 536870912;
    return ((t = ae.current), t !== null && (t.flags |= 32), Ce);
  }
  function ia(t, e) {
    if (e != null) {
      var l = t.stateNode,
        n = l.ref;
      (n === null && (n = l.ref = Jd(rl(t.memoizedProps, l))),
        aa === null && (aa = []),
        aa.push(e.bind(null, n)));
    }
  }
  function Ee(t, e, l) {
    (((t === Bt && (Ot === 2 || Ot === 9)) || t.cancelPendingCommit !== null) &&
      (ca(t, 0), Ql(t, Tt, Ce, !1)),
      _a(t, l),
      ((zt & 2) === 0 || t !== Bt) &&
        (t === Bt &&
          ((zt & 2) === 0 && (An |= l), Xt === 4 && Ql(t, Tt, Ce, !1)),
        cl(t)));
  }
  function hd(t, e, l) {
    if ((zt & 6) !== 0) throw Error(s(327));
    var n = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Ma(t, e),
      a = n ? W1(t, e) : cs(t, e, !0),
      u = n;
    do {
      if (a === 0) {
        ea && !n && Ql(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), u && !k1(l))) {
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
              var f = t;
              a = uu;
              var E = f.current.memoizedState.isDehydrated;
              if (
                (E && (ca(f, o).flags |= 256),
                (o = cs(f, o, !1)),
                o !== 2 && o !== 6)
              ) {
                if (ls && !E) {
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
          if ((e & 62914560) === e && ((a = Di + 300 - Te()), 10 < a)) {
            if ((Ql(n, e, Ce, !Gl), Ou(n, 0, !0) !== 0)) break t;
            ((il = e),
              (n.timeoutHandle = Ms(
                gd.bind(
                  null,
                  n,
                  l,
                  Se,
                  ji,
                  ns,
                  e,
                  Ce,
                  An,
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
          gd(n, l, Se, ji, ns, e, Ce, An, la, Gl, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    cl(t);
  }
  function gd(t, e, l, n, a, u, o, f, E, _, D, V, N, O) {
    t.timeoutHandle = -1;
    var et = e.subtreeFlags,
      ut = (u & 335544064) === u;
    if (
      ((V = null),
      (ut || et & 8192 || (et & 16785408) === 16785408) &&
        ((V = {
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
        cd(e, u, V),
        ut &&
          ((et = V),
          (ut = t.containerInfo),
          (ut = (ut.nodeType === 9 ? ut : ut.ownerDocument)
            .__reactViewTransition),
          ut != null &&
            (et.count++,
            (et.waitingForViewTransition = !0),
            (et = hu.bind(et)),
            ut.finished.then(et, et))),
        (et =
          (u & 62914560) === u
            ? Di - Te()
            : (u & 4194048) === u
              ? rd - Te()
              : 0),
        (et = tv(V, et)),
        et !== null))
    ) {
      ((il = u),
        (t.cancelPendingCommit = et(
          Ad.bind(null, t, e, u, l, n, a, o, f, E, _, D, V, null, N, O),
        )),
        Ql(t, u, o, !_));
      return;
    }
    Ad(t, e, u, l, n, a, o, f, E, _, D, V);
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
    ((e = ff(t, e)),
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
    l !== 0 && df(t, l, e);
  }
  function Hi() {
    return (zt & 6) === 0 ? (cu(0), !1) : !0;
  }
  function is() {
    if (St !== null) {
      if (Ot === 0) var t = St.return;
      else ((t = St), (gl = rn = null), ho(t), (Jn = null), (Qa = 0), (t = St));
      for (; t !== null;) (Y0(t.alternate, t), (t = t.return));
      St = null;
    }
  }
  function ca(t, e) {
    var l = t.timeoutHandle;
    return (
      l !== -1 && ((t.timeoutHandle = -1), Sg(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (il = 0),
      is(),
      (Bt = t),
      (St = l = ml(t.current, null)),
      (Tt = e),
      (Ot = 0),
      (Re = null),
      (Gl = !1),
      (ea = Ma(t, e)),
      (ls = !1),
      (la = Ce = Oi = An = Vl = Xt = 0),
      (Se = uu = null),
      (ns = !1),
      (El = ff(t, e)),
      Qu(),
      l
    );
  }
  function vd(t, e) {
    ((vt = null),
      (nt.H = gi),
      e === Kn || e === ei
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
      St === null && ((Xt = 1), vi(t, Be(e, t.current))));
  }
  function yd() {
    var t = ae.current;
    return t === null
      ? !0
      : (Tt & 4194048) === Tt
        ? fe === null
        : (Tt & 62914560) === Tt || (Tt & 536870912) !== 0
          ? t === fe
          : !1;
  }
  function pd() {
    var t = nt.H;
    return ((nt.H = gi), t === null ? gi : t);
  }
  function bd() {
    var t = nt.A;
    return ((nt.A = F1), t);
  }
  function wi() {
    ((Xt = 4),
      Gl || ((Tt & 4194048) !== Tt && ae.current !== null) || (ea = !0),
      ((Vl & 134217727) === 0 && (An & 134217727) === 0) ||
        Bt === null ||
        Ql(Bt, Tt, Ce, !1));
  }
  function cs(t, e, l) {
    var n = zt;
    zt |= 2;
    var a = pd(),
      u = bd();
    ((Bt !== t || Tt !== e) && ((ji = null), ca(t, e)), (e = !1));
    var o = Xt;
    t: do
      try {
        if (Ot !== 0 && St !== null) {
          var f = St,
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
              var _ = Ot;
              if (((Ot = 0), (Re = null), oa(t, f, E, _), l && ea)) {
                o = 0;
                break t;
              }
              break;
            default:
              ((_ = Ot), (Ot = 0), (Re = null), oa(t, f, E, _));
          }
        }
        (I1(), (o = Xt));
        break;
      } catch (D) {
        vd(t, D);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (gl = rn = null),
      (zt = n),
      (nt.H = a),
      (nt.A = u),
      St === null && ((Bt = null), (Tt = 0), Qu()),
      o
    );
  }
  function I1() {
    for (; St !== null;) Sd(St);
  }
  function W1(t, e) {
    var l = zt;
    zt |= 2;
    var n = pd(),
      a = bd();
    Bt !== t || Tt !== e
      ? ((ji = null), (Ui = Te() + 500), ca(t, e))
      : (ea = Ma(t, e));
    t: do
      try {
        if (Ot !== 0 && St !== null) {
          e = St;
          var u = Re;
          e: switch (Ot) {
            case 1:
              ((Ot = 0), (Re = null), oa(t, e, u, 1));
              break;
            case 2:
            case 9:
              if (Er(u)) {
                ((Ot = 0), (Re = null), Ed(e));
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
              Er(u)
                ? ((Ot = 0), (Re = null), Ed(e))
                : ((Ot = 0), (Re = null), oa(t, e, u, 7));
              break;
            case 5:
              var o = null;
              switch (St.tag) {
                case 26:
                  o = St.memoizedState;
                case 5:
                case 27:
                  var f = St;
                  if (o ? dm(o) : f.stateNode.complete) {
                    ((Ot = 0), (Re = null));
                    var E = f.sibling;
                    if (E !== null) St = E;
                    else {
                      var _ = f.return;
                      _ !== null ? ((St = _), Yi(_)) : (St = null);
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
        P1();
        break;
      } catch (D) {
        vd(t, D);
      }
    while (!0);
    return (
      (gl = rn = null),
      (nt.H = n),
      (nt.A = a),
      (zt = l),
      St !== null ? 0 : ((Bt = null), (Tt = 0), Qu(), Xt)
    );
  }
  function P1() {
    for (; St !== null && !vh();) Sd(St);
  }
  function Sd(t) {
    var e = H0(t.alternate, t, El);
    ((t.memoizedProps = t.pendingProps), e === null ? Yi(t) : (St = e));
  }
  function Ed(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = R0(l, e, e.pendingProps, e.type, void 0, Tt);
        break;
      case 11:
        e = R0(l, e, e.pendingProps, e.type.render, e.ref, Tt);
        break;
      case 5:
        ho(e);
        var n = e;
        n === It &&
          (pt
            ? (ku(n), n.tag === 5 && n.stateNode != null && (wt = n.stateNode))
            : (ku(n), (pt = !0)));
      default:
        (Y0(l, e), (e = St = fr(e, El)), (e = H0(l, e, El)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Yi(t) : (St = e));
  }
  function oa(t, e, l, n) {
    ((gl = rn = null), ho(e), (Jn = null), (Qa = 0));
    var a = e.return;
    try {
      if (L1(t, a, e, l, Tt)) {
        ((Xt = 1), vi(t, Be(l, t.current)), (St = null));
        return;
      }
    } catch (u) {
      if (a !== null) throw ((St = a), u);
      ((Xt = 1), vi(t, Be(l, t.current)), (St = null));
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
        Td(e, t))
      : Yi(e);
  }
  function Yi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Td(e, Gl);
        return;
      }
      t = e.return;
      var l = Q1(e.alternate, e, El);
      if (l !== null) {
        St = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        St = e;
        return;
      }
      St = e = t;
    } while (e !== null);
    Xt === 0 && (Xt = 5);
  }
  function Td(t, e) {
    do {
      var l = Z1(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (St = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        St = t;
        return;
      }
      St = t = l;
    } while (t !== null);
    ((Xt = 6), (St = null));
  }
  function Ad(t, e, l, n, a, u, o, f, E, _, D, V) {
    t.cancelPendingCommit = null;
    do qi();
    while (Lt !== 0);
    if ((zt & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      (t === Bt && ((St = Bt = null), (Tt = 0)),
        (xn = e),
        (Je = t),
        (il = l),
        (us = a),
        (dd = n),
        tg(t, e, l, o, f, E, V));
    }
  }
  function tg(t, e, l, n, a, u, o) {
    var f = e.lanes | e.childLanes;
    if (
      ((as = f),
      (f |= Gc),
      Mh(t, l, f, n, a, u),
      (aa = null),
      (l & 335544064) === l
        ? ((ua = z1(t)), (n = 10262))
        : ((ua = null), (n = 10256)),
      (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0
        ? ((t.callbackNode = null),
          (t.callbackPriority = 0),
          ig(_u, function () {
            return (rs(), null);
          }))
        : ((t.callbackNode = null), (t.callbackPriority = 0)),
      (xi = !1),
      (n = (e.flags & 13878) !== 0),
      (e.subtreeFlags & 13878) !== 0 || n)
    ) {
      ((n = nt.T), (nt.T = null), (a = ft.p), (ft.p = 2), (u = zt), (zt |= 4));
      try {
        K1(t, e, l);
      } finally {
        ((zt = u), (ft.p = a), (nt.T = n));
      }
    }
    ((Lt = 1),
      xi
        ? (na = Mg(o, t.containerInfo, ua, os, ss, lg, fs, rs, eg))
        : (os(), ss(), fs()));
  }
  function eg(t) {
    if (Lt !== 0) {
      var e = Je.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function lg() {
    Lt === 3 && ((Lt = 0), ud(xn, Je), (Lt = 4));
  }
  function os() {
    if (Lt === 1) {
      Lt = 0;
      var t = Je,
        e = xn,
        l = il,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        ((n = nt.T), (nt.T = null));
        var a = ft.p;
        ft.p = 2;
        var u = zt;
        zt |= 4;
        try {
          ((lu = _i = !1), nd(e, t, l), (l = As));
          var o = tr(t.containerInfo),
            f = l.focusedElem,
            E = l.selectionRange;
          if (
            o !== f &&
            f &&
            f.ownerDocument &&
            Pf(f.ownerDocument.documentElement, f)
          ) {
            if (E !== null && Hc(f)) {
              var _ = E.start,
                D = E.end;
              if ((D === void 0 && (D = _), "selectionStart" in f))
                ((f.selectionStart = _),
                  (f.selectionEnd = Math.min(D, f.value.length)));
              else {
                var V = f.ownerDocument || document,
                  N = (V && V.defaultView) || window;
                if (N.getSelection) {
                  var O = N.getSelection(),
                    et = f.textContent.length,
                    ut = Math.min(E.start, et),
                    yt = E.end === void 0 ? ut : Math.min(E.end, et);
                  !O.extend && ut > yt && ((o = yt), (yt = ut), (ut = o));
                  var M = Wf(f, ut),
                    A = Wf(f, yt);
                  if (
                    M &&
                    A &&
                    (O.rangeCount !== 1 ||
                      O.anchorNode !== M.node ||
                      O.anchorOffset !== M.offset ||
                      O.focusNode !== A.node ||
                      O.focusOffset !== A.offset)
                  ) {
                    var R = V.createRange();
                    (R.setStart(M.node, M.offset),
                      O.removeAllRanges(),
                      ut > yt
                        ? (O.addRange(R), O.extend(A.node, A.offset))
                        : (R.setEnd(A.node, A.offset), O.addRange(R)));
                  }
                }
              }
            }
            for (V = [], O = f; (O = O.parentNode);)
              O.nodeType === 1 &&
                V.push({ element: O, left: O.scrollLeft, top: O.scrollTop });
            for (
              typeof f.focus == "function" && f.focus(), f = 0;
              f < V.length;
              f++
            ) {
              var G = V[f];
              ((G.element.scrollLeft = G.left), (G.element.scrollTop = G.top));
            }
          }
          ((va = !!Ts), (As = Ts = null));
        } finally {
          ((zt = u), (ft.p = a), (nt.T = n));
        }
      }
      ((t.current = e), (Lt = 2));
    }
  }
  function ss() {
    if (Lt === 2) {
      Lt = 0;
      var t = Je,
        e = xn,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = nt.T), (nt.T = null));
        var n = ft.p;
        ft.p = 2;
        var a = zt;
        zt |= 4;
        try {
          I0(t, e.alternate, e);
        } finally {
          ((zt = a), (ft.p = n), (nt.T = l));
        }
      }
      Lt = 3;
    }
  }
  function fs() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0;
      var t = na;
      ((na = null), yh());
      var e = Je,
        l = xn,
        n = il,
        a = dd,
        u = (n & 335544064) === n ? 10262 : 10256;
      if (
        ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
          ? (Lt = 5)
          : ((Lt = 0), (xn = Je = null), xd(e, e.pendingLanes)),
        (u = e.pendingLanes),
        u === 0 && (Xl = null),
        pc(n),
        (l = l.stateNode),
        Ae && typeof Ae.onCommitFiberRoot == "function")
      )
        try {
          Ae.onCommitFiberRoot(Na, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((l = nt.T), (u = ft.p), (ft.p = 2), (nt.T = null));
        try {
          for (var o = e.onRecoverableError, f = 0; f < a.length; f++) {
            var E = a[f];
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
  function xd(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ga(e)));
  }
  function qi() {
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
      if (((Lt = 0), (xn = Je = null), (il = 0), (zt & 6) !== 0))
        throw Error(s(331));
      var f = zt;
      if (
        ((zt |= 4),
        sd(u.current),
        id(u, u.current, o, l),
        (zt = f),
        cu(0, !1),
        Ae && typeof Ae.onPostCommitFiberRoot == "function")
      )
        try {
          Ae.onPostCommitFiberRoot(Na, u);
        } catch {}
      return !0;
    } finally {
      ((ft.p = a), (nt.T = n), xd(t, e));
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
              (l = E0(2)),
              (n = Bl(e, l, 2)),
              n !== null && (T0(l, n, e, t), _a(n, 2), cl(n)));
            break;
          }
        }
        e = e.return;
      }
  }
  function ds(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new $1();
      var a = new Set();
      n.set(e, a);
    } else ((a = n.get(e)), a === void 0 && ((a = new Set()), n.set(e, a)));
    a.has(l) ||
      ((ls = !0), a.add(l), (t = ng.bind(null, t, e, l)), e.then(t, t));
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
          ? ca(t, 0)
          : (Oi |= l),
        la === Tt && (la = 0)),
      cl(t));
  }
  function Md(t, e) {
    (e === 0 && (e = rf()), (t = on(t, e)), t !== null && (_a(t, e), cl(t)));
  }
  function ag(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), Md(t, l));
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
    (n !== null && n.delete(e), Md(t, l));
  }
  function ig(t, e) {
    return hc(t, e);
  }
  var sa = null,
    fa = null,
    ms = !1,
    Li = !1,
    hs = !1,
    Zl = 0;
  function cl(t) {
    (t !== fa &&
      t.next === null &&
      (fa === null ? (sa = fa = t) : (fa = fa.next = t)),
      (Li = !0),
      ms || ((ms = !0), og()));
  }
  function cu(t, e) {
    if (!hs && Li) {
      hs = !0;
      do
        for (var l = !1, n = sa; n !== null;) {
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
            u !== 0 && ((l = !0), Cd(n, u));
          } else
            ((u = Tt),
              (u = Ou(
                n,
                n === Bt ? u : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Ma(n, u) || ((l = !0), Cd(n, u)));
          n = n.next;
        }
      while (l);
      hs = !1;
    }
  }
  function cg() {
    _d();
  }
  function _d() {
    Li = ms = !1;
    var t = 0;
    Zl !== 0 && bg() && (t = Zl);
    for (var e = Te(), l = null, n = sa; n !== null;) {
      var a = n.next,
        u = zd(n, e);
      (u === 0
        ? ((n.next = null),
          l === null ? (sa = a) : (l.next = a),
          a === null && (fa = l))
        : ((l = n), (t !== 0 || (u & 3) !== 0) && (Li = !0)),
        (n = a));
    }
    ((Lt !== 0 && Lt !== 5) || cu(t), Zl !== 0 && (Zl = 0));
  }
  function zd(t, e) {
    for (
      var l = t.suspendedLanes,
        n = t.pingedLanes,
        a = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var o = 31 - xe(u),
        f = 1 << o,
        E = a[o];
      (E === -1
        ? ((f & l) === 0 || (f & n) !== 0) && (a[o] = Nh(f, e))
        : E <= e && (t.expiredLanes |= f),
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
        n !== null && n !== null && gc(n),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Ma(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((n !== null && gc(n), pc(l))) {
        case 2:
        case 8:
          l = of;
          break;
        case 32:
          l = _u;
          break;
        case 268435456:
          l = sf;
          break;
        default:
          l = _u;
      }
      return (
        (n = Rd.bind(null, t)),
        (l = hc(l, n)),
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
  function Rd(t, e) {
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
        : (hd(t, n, e),
          zd(t, Te()),
          t.callbackNode != null && t.callbackNode === l
            ? Rd.bind(null, t)
            : null)
    );
  }
  function Cd(t, e) {
    if (qi()) return null;
    hd(t, e, !0);
  }
  function og() {
    Eg(function () {
      (zt & 6) !== 0 ? hc(cf, cg) : _d();
    });
  }
  function gs() {
    if (Zl === 0) {
      var t = hn;
      (t === 0 && ((t = zu), (zu <<= 1), (zu & 261888) === 0 && (zu = 256)),
        (Zl = t));
    }
    return Zl;
  }
  function Od(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Hu(t);
  }
  function sg(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var u = Od((a[ve] || null).action),
        o = n.submitter;
      o &&
        ((e = (e = o[ve] || null)
          ? Od(e.formAction)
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
                  var E = new FormData(a, o);
                  Ao(
                    l,
                    { pending: !0, data: E, method: a.method, action: u },
                    null,
                    E,
                  );
                }
              } else
                typeof u == "function" &&
                  (f.preventDefault(),
                  (E = new FormData(a, o)),
                  Ao(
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
      fg = ys.toLowerCase(),
      rg = ys[0].toUpperCase() + ys.slice(1);
    Xe(fg, "on" + rg);
  }
  (Xe(nr, "onAnimationEnd"),
    Xe(ar, "onAnimationIteration"),
    Xe(ur, "onAnimationStart"),
    Xe("dblclick", "onDoubleClick"),
    Xe("focusin", "onFocus"),
    Xe("focusout", "onBlur"),
    Xe(S1, "onTransitionRun"),
    Xe(E1, "onTransitionStart"),
    Xe(T1, "onTransitionCancel"),
    Xe(ir, "onTransitionEnd"),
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
    dg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(ou),
    );
  function Dd(t, e) {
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
              E = f.instance,
              _ = f.currentTarget;
            if (((f = f.listener), E !== u && a.isPropagationStopped()))
              break t;
            ((u = f), (a.currentTarget = _));
            try {
              u(a);
            } catch (D) {
              Xu(D);
            }
            ((a.currentTarget = null), (u = E));
          }
        else
          for (o = 0; o < n.length; o++) {
            if (
              ((f = n[o]),
              (E = f.instance),
              (_ = f.currentTarget),
              (f = f.listener),
              E !== u && a.isPropagationStopped())
            )
              break t;
            ((u = f), (a.currentTarget = _));
            try {
              u(a);
            } catch (D) {
              Xu(D);
            }
            ((a.currentTarget = null), (u = E));
          }
      }
    }
  }
  function Et(t, e) {
    var l = e[yf];
    l === void 0 && (l = e[yf] = new Set());
    var n = t + "__bubble";
    l.has(n) || (Ud(e, t, 2, !1), l.add(n));
  }
  function ps(t, e, l) {
    var n = 0;
    (e && (n |= 4), Ud(l, t, n, e));
  }
  var Gi = "_reactListening" + Math.random().toString(36).slice(2);
  function bs(t) {
    if (!t[Gi]) {
      ((t[Gi] = !0),
        Sf.forEach(function (l) {
          l !== "selectionchange" && (dg.has(l) || ps(l, !1, t), ps(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Gi] || ((e[Gi] = !0), ps("selectionchange", !1, e));
    }
  }
  function Ud(t, e, l, n) {
    switch (Tm(e)) {
      case 2:
        var a = av;
        break;
      case 8:
        a = uv;
        break;
      default:
        a = qs;
    }
    ((l = a.bind(null, e, l, t)),
      (a = void 0),
      !Mc ||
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
          var f = n.stateNode.containerInfo;
          if (f === a) break;
          if (o === 4)
            for (o = n.return; o !== null;) {
              var E = o.tag;
              if ((E === 3 || E === 4) && o.stateNode.containerInfo === a)
                return;
              o = o.return;
            }
          for (; f !== null;) {
            if (((o = nn(f)), o === null)) return;
            if (((E = o.tag), E === 5 || E === 6 || E === 26 || E === 27)) {
              n = u = o;
              continue t;
            }
            f = f.parentNode;
          }
        }
        n = n.return;
      }
    Uf(function () {
      var _ = u,
        D = xc(l),
        V = [];
      t: {
        var N = cr.get(t);
        if (N !== void 0) {
          var O = Lu,
            et = t;
          switch (t) {
            case "keypress":
              if (Yu(l) === 0) break t;
            case "keydown":
            case "keyup":
              O = kh;
              break;
            case "focusin":
              ((et = "focus"), (O = Cc));
              break;
            case "focusout":
              ((et = "blur"), (O = Cc));
              break;
            case "beforeblur":
            case "afterblur":
              O = Cc;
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
              O = Hf;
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
            case nr:
            case ar:
            case ur:
              O = Gh;
              break;
            case ir:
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
              O = Yf;
              break;
            case "submit":
              O = Ph;
              break;
            case "toggle":
            case "beforetoggle":
              O = c1;
          }
          var ut = (e & 4) !== 0,
            yt = !ut && (t === "scroll" || t === "scrollend"),
            M = ut ? (N !== null ? N + "Capture" : null) : N;
          ut = [];
          for (var A = _, R; A !== null;) {
            var G = A;
            if (
              ((R = G.stateNode),
              (G = G.tag),
              (G !== 5 && G !== 26 && G !== 27) ||
                R === null ||
                M === null ||
                ((G = Ca(A, M)), G != null && ut.push(su(A, G, R))),
              yt)
            )
              break;
            A = A.return;
          }
          0 < ut.length &&
            ((N = new O(N, et, null, l, D)),
            V.push({ event: N, listeners: ut }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((O = t === "mouseover" || t === "pointerover"),
            (N = t === "mouseout" || t === "pointerout"),
            O &&
              l !== Ac &&
              (et = l.relatedTarget || l.fromElement) &&
              (nn(et) || et[Rn]))
          )
            break t;
          (N || O) &&
            ((et =
              D.window === D
                ? D
                : (O = D.ownerDocument)
                  ? O.defaultView || O.parentWindow
                  : window),
            N
              ? ((O = l.relatedTarget || l.toElement),
                (N = _),
                (O = O ? nn(O) : null),
                O !== null &&
                  ((yt = g(O)),
                  (ut = O.tag),
                  O !== yt || (ut !== 5 && ut !== 27 && ut !== 6)) &&
                  (O = null))
              : ((N = null), (O = _)),
            N !== O &&
              ((ut = Hf),
              (G = "onMouseLeave"),
              (M = "onMouseEnter"),
              (A = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((ut = Yf),
                (G = "onPointerLeave"),
                (M = "onPointerEnter"),
                (A = "pointer")),
              (yt = N == null ? et : Ra(N)),
              (R = O == null ? et : Ra(O)),
              (et = new ut(G, A + "leave", N, l, D)),
              (et.target = yt),
              (et.relatedTarget = R),
              (G = null),
              nn(D) === _ &&
                ((ut = new ut(M, A + "enter", O, l, D)),
                (ut.target = R),
                (ut.relatedTarget = yt),
                (G = ut)),
              (yt = G),
              (ut = N && O ? W(N, O, mg) : null),
              N !== null && jd(V, et, N, ut, !1),
              O !== null && yt !== null && jd(V, yt, O, ut, !0)));
        }
        t: {
          if (
            ((N = _ ? Ra(_) : window),
            (O = N.nodeName && N.nodeName.toLowerCase()),
            O === "select" || (O === "input" && N.type === "file"))
          )
            var at = Kf;
          else if (Qf(N))
            if (Jf) at = y1;
            else {
              at = g1;
              var At = h1;
            }
          else
            ((O = N.nodeName),
              !O ||
              O.toLowerCase() !== "input" ||
              (N.type !== "checkbox" && N.type !== "radio")
                ? _ && Tc(_.elementType) && (at = Kf)
                : (at = v1));
          if (at && (at = at(t, _))) {
            Zf(V, at, l, D);
            break t;
          }
          At && At(t, N, _);
        }
        switch (((At = _ ? Ra(_) : window), t)) {
          case "focusin":
            (Qf(At) || At.contentEditable === "true") &&
              ((Yn = At), (wc = _), (Ya = null));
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
            ((Yc = !1), er(V, l, D));
            break;
          case "selectionchange":
            if (b1) break;
          case "keydown":
          case "keyup":
            er(V, l, D);
        }
        var st;
        if (Dc)
          t: {
            switch (t) {
              case "compositionstart":
                var mt = "onCompositionStart";
                break t;
              case "compositionend":
                mt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                mt = "onCompositionUpdate";
                break t;
            }
            mt = void 0;
          }
        else
          wn
            ? Vf(t, l) && (mt = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (mt = "onCompositionStart");
        (mt &&
          (qf &&
            l.locale !== "ko" &&
            (wn || mt !== "onCompositionStart"
              ? mt === "onCompositionEnd" && wn && (st = jf())
              : ((Ml = D),
                (_c = "value" in Ml ? Ml.value : Ml.textContent),
                (wn = !0))),
          (At = Vi(_, mt)),
          0 < At.length &&
            ((mt = new wf(mt, t, null, l, D)),
            V.push({ event: mt, listeners: At }),
            st
              ? (mt.data = st)
              : ((st = Xf(l)), st !== null && (mt.data = st)))),
          (st = s1 ? f1(t, l) : r1(t, l)) &&
            ((mt = Vi(_, "onBeforeInput")),
            0 < mt.length &&
              ((At = new wf("onBeforeInput", "beforeinput", null, l, D)),
              V.push({ event: At, listeners: mt }),
              (At.data = st))),
          sg(V, t, _, l, D));
      }
      Dd(V, e);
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
  function jd(t, e, l, n, a) {
    for (var u = e._reactName, o = []; l !== null && l !== n;) {
      var f = l,
        E = f.alternate,
        _ = f.stateNode;
      if (((f = f.tag), E !== null && E === n)) break;
      ((f !== 5 && f !== 26 && f !== 27) ||
        _ === null ||
        ((E = _),
        a
          ? ((_ = Ca(l, u)), _ != null && o.unshift(su(l, _, E)))
          : a || ((_ = Ca(l, u)), _ != null && o.push(su(l, _, E)))),
        (l = l.return));
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var hg = /\r\n?/g,
    gg = /\u0000|\uFFFD/g;
  function Bd(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        hg,
        `
`,
      )
      .replace(gg, "");
  }
  function Hd(t, e) {
    return ((e = Bd(e)), Bd(t) === e);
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
        Of(t, n, u);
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
        n != null && Et("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Et("scrollend", t);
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
        (Et("beforetoggle", t), Et("toggle", t), ju(t, "popover", n));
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
  function Es(t, e, l, n, a, u) {
    switch (l) {
      case "style":
        Of(t, n, u);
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
        n != null && Et("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Et("scrollend", t);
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
        if (!Ef.hasOwnProperty(l))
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
        (Et("error", t), Et("load", t));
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
        Et("invalid", t);
        var f = (u = o = a = null),
          E = null,
          _ = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var D = l[n];
            if (D != null)
              switch (n) {
                case "name":
                  a = D;
                  break;
                case "type":
                  o = D;
                  break;
                case "checked":
                  E = D;
                  break;
                case "defaultChecked":
                  _ = D;
                  break;
                case "value":
                  u = D;
                  break;
                case "defaultValue":
                  f = D;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (D != null) throw Error(s(137, e));
                  break;
                default:
                  Ut(t, e, n, D, l, null);
              }
          }
        _f(t, u, f, E, _, o, a, !1);
        return;
      case "select":
        (Et("invalid", t), (n = o = u = null));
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
          e != null ? Un(t, !!n, e, !1) : l != null && Un(t, !!n, l, !0));
        return;
      case "textarea":
        (Et("invalid", t), (u = a = n = null));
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
        Rf(t, n, a, u);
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
        (Et("beforetoggle", t),
          Et("toggle", t),
          Et("cancel", t),
          Et("close", t));
        break;
      case "iframe":
      case "object":
        Et("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < ou.length; n++) Et(ou[n], t);
        break;
      case "image":
        (Et("error", t), Et("load", t));
        break;
      case "details":
        Et("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (Et("error", t), Et("load", t));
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
        if (Tc(e)) {
          for (D in l)
            l.hasOwnProperty(D) &&
              ((n = l[D]), n !== void 0 && Es(t, e, D, n, l, void 0));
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
          E = null,
          _ = null,
          D = null;
        for (O in l) {
          var V = l[O];
          if (l.hasOwnProperty(O) && V != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = V;
              default:
                n.hasOwnProperty(O) || Ut(t, e, O, null, n, V);
            }
        }
        for (var N in n) {
          var O = n[N];
          if (((V = l[N]), n.hasOwnProperty(N) && (O != null || V != null)))
            switch (N) {
              case "type":
                (O !== V && (_t = !0), (u = O));
                break;
              case "name":
                (O !== V && (_t = !0), (a = O));
                break;
              case "checked":
                (O !== V && (_t = !0), (_ = O));
                break;
              case "defaultChecked":
                (O !== V && (_t = !0), (D = O));
                break;
              case "value":
                (O !== V && (_t = !0), (o = O));
                break;
              case "defaultValue":
                (O !== V && (_t = !0), (f = O));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null) throw Error(s(137, e));
                break;
              default:
                O !== V && Ut(t, e, N, O, n, V);
            }
        }
        Sc(t, o, f, E, _, D, u, a);
        return;
      case "select":
        O = o = f = N = null;
        for (u in l)
          if (((E = l[u]), l.hasOwnProperty(u) && E != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                O = E;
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
                (u !== E && (_t = !0), (N = u));
                break;
              case "defaultValue":
                (u !== E && (_t = !0), (f = u));
                break;
              case "multiple":
                (u !== E && (_t = !0), (o = u));
              default:
                u !== E && Ut(t, e, a, u, n, E);
            }
        ((e = f),
          (l = o),
          (n = O),
          N != null
            ? Un(t, !!l, N, !1)
            : !!n != !!l &&
              (e != null ? Un(t, !!l, e, !0) : Un(t, !!l, l ? [] : "", !1)));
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
        zf(t, N, O);
        return;
      case "option":
        for (var et in l)
          ((N = l[et]),
            l.hasOwnProperty(et) &&
              N != null &&
              !n.hasOwnProperty(et) &&
              (et === "selected"
                ? (t.selected = !1)
                : Ut(t, e, et, null, n, N)));
        for (E in n)
          ((N = n[E]),
            (O = l[E]),
            n.hasOwnProperty(E) &&
              N !== O &&
              (N != null || O != null) &&
              (E === "selected"
                ? (N !== O && (_t = !0),
                  (t.selected =
                    N && typeof N != "function" && typeof N != "symbol"))
                : Ut(t, e, E, N, n, O)));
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
          ((N = l[ut]),
            l.hasOwnProperty(ut) &&
              N != null &&
              !n.hasOwnProperty(ut) &&
              Ut(t, e, ut, null, n, N));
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
        if (Tc(e)) {
          for (var yt in l)
            ((N = l[yt]),
              l.hasOwnProperty(yt) &&
                N !== void 0 &&
                !n.hasOwnProperty(yt) &&
                Es(t, e, yt, void 0, n, N));
          for (D in n)
            ((N = n[D]),
              (O = l[D]),
              !n.hasOwnProperty(D) ||
                N === O ||
                (N === void 0 && O === void 0) ||
                Es(t, e, D, N, n, O));
          return;
        }
    }
    for (var M in l)
      ((N = l[M]),
        l.hasOwnProperty(M) &&
          N != null &&
          !n.hasOwnProperty(M) &&
          Ut(t, e, M, null, n, N));
    for (V in n)
      ((N = n[V]),
        (O = l[V]),
        !n.hasOwnProperty(V) ||
          N === O ||
          (N == null && O == null) ||
          Ut(t, e, V, N, n, O));
  }
  function wd(t) {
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
        if (u && f && wd(o)) {
          for (o = 0, f = a.responseEnd, n += 1; n < l.length; n++) {
            var E = l[n],
              _ = E.startTime;
            if (_ > f) break;
            var D = E.transferSize,
              V = E.initiatorType;
            D &&
              wd(V) &&
              ((E = E.responseEnd), (o += D * (E < f ? 1 : (f - _) / (E - _))));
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
    As = null;
  function fu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Yd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function qd(t, e) {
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
  function Ld(t, e, l, n) {
    return (
      (l = fu(l).createElement(t)),
      (l[le] = n),
      (l[ve] = e),
      ce(l, t, e),
      kt(l),
      l
    );
  }
  function xs(t, e) {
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
  var Ns = null;
  function bg() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Ns
        ? !1
        : ((Ns = t), !0)
      : ((Ns = null), !1);
  }
  var Ms = typeof setTimeout == "function" ? setTimeout : void 0,
    Sg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Gd = typeof Promise == "function" ? Promise : void 0,
    Vd =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ms,
    Eg =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Gd < "u"
          ? function (t) {
              return Gd.resolve(null).then(t).catch(Tg);
            }
          : Ms;
  function Tg(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Kl(t) {
    return t === "head";
  }
  function Xd(t, e) {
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
              f = u.nodeName;
            (u[za] ||
              f === "SCRIPT" ||
              f === "STYLE" ||
              (f === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(u),
              (u = o));
          }
        } else l === "body" && js(t.ownerDocument.body);
      l = a;
    } while (l);
    ya(e);
  }
  function Qd(t, e) {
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
  function Zd(t, e, l) {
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
  function Kd(t, e) {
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
  function _s(t) {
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
  function Mg(t, e, l, n, a, u, o, f, E) {
    var _ = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var D = _.startViewTransition({
        update: function () {
          var N = _.defaultView,
            O = N.navigation && N.navigation.transition,
            et = _.fonts.status;
          n();
          var ut = [];
          if (
            (et === "loaded" &&
              (xg(_), _.fonts.status === "loading" && ut.push(_.fonts.ready)),
            (et = ut.length),
            t !== null)
          )
            for (var yt = t.suspenseyImages, M = 0, A = 0; A < yt.length; A++) {
              var R = yt[A];
              if (!R.complete) {
                var G = R.getBoundingClientRect();
                if (
                  0 < G.bottom &&
                  0 < G.right &&
                  G.top < N.innerHeight &&
                  G.left < N.innerWidth
                ) {
                  if (((M += mm(R)), M > Zi)) {
                    ut.length = et;
                    break;
                  }
                  ((R = new Promise(Ng.bind(R))), ut.push(R));
                }
              }
            }
          if (0 < ut.length)
            return (
              (N = Promise.race([
                Promise.all(ut),
                new Promise(function (at) {
                  return setTimeout(at, 500);
                }),
              ]).then(a, a)),
              (O ? Promise.allSettled([O.finished, N]) : N).then(u, u)
            );
          if ((a(), O)) return O.finished.then(u, u);
          u();
        },
        types: l,
      });
      _.__reactViewTransition = D;
      var V = [];
      return (
        D.ready.then(
          function () {
            for (
              var N = _.documentElement.getAnimations({ subtree: !0 }), O = 0;
              O < N.length;
              O++
            ) {
              var et = N[O],
                ut = et.effect,
                yt = ut.pseudoElement;
              if (yt != null && yt.startsWith("::view-transition")) {
                (V.push(et), (et = ut.getKeyframes()));
                for (var M = (yt = void 0), A = !0, R = 0; R < et.length; R++) {
                  var G = et[R],
                    at = G.width;
                  if (yt === void 0) yt = at;
                  else if (yt !== at) {
                    A = !1;
                    break;
                  }
                  if (((at = G.height), M === void 0)) M = at;
                  else if (M !== at) {
                    A = !1;
                    break;
                  }
                  (delete G.width,
                    delete G.height,
                    G.transform === "none" && delete G.transform);
                }
                A &&
                  yt !== void 0 &&
                  M !== void 0 &&
                  (ut.setKeyframes(et),
                  (A = getComputedStyle(ut.target, ut.pseudoElement)),
                  A.width !== yt || A.height !== M) &&
                  ((A = et[0]),
                  (A.width = yt),
                  (A.height = M),
                  (A = et[et.length - 1]),
                  (A.width = yt),
                  (A.height = M),
                  ut.setKeyframes(et));
              }
            }
            o();
          },
          function (N) {
            _.__reactViewTransition === D && (_.__reactViewTransition = null);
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
                N !== null && E(N));
            } finally {
              (n(), a(), o());
            }
          },
        ),
        D.finished.finally(function () {
          for (var N = 0; N < V.length; N++) V[N].cancel();
          (_.__reactViewTransition === D && (_.__reactViewTransition = null),
            f());
        }),
        D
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
      (e = typeof e == "number" ? { duration: e } : k({}, e)),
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
  function Jd(t) {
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
      if ($d(u, t, e, l) === -1) {
        var o = this,
          f = e;
        (l != null &&
          typeof l != "boolean" &&
          l.once === !0 &&
          (f = function (E) {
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
            attachedListener: f,
            cleanup: a,
          }),
          r(this._fragmentFiber.child, !1, _g, t, f, n));
      }
      this._eventListeners = u;
    }
  };
  function _g(t, e, l, n) {
    return (U(t).addEventListener(e, l, n), !1);
  }
  De.prototype.removeEventListener = function (t, e, l) {
    var n = this._eventListeners;
    if (n !== null && ((e = $d(n, t, e, l)), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var u = a.cleanup;
      ((a = ra(a.optionsOrUseCapture)),
        r(this._fragmentFiber.child, !1, zg, t, l, a),
        n.splice(e, 1),
        u !== null && u());
    }
  };
  function zg(t, e, l, n) {
    return (U(t).removeEventListener(e, l, n), !1);
  }
  function ra(t) {
    return t != null &&
      typeof t != "boolean" &&
      (t.once === !0 || t.signal instanceof AbortSignal)
      ? { capture: t.capture, passive: t.passive }
      : t;
  }
  function Fd(t) {
    return t == null
      ? "c=0"
      : typeof t == "boolean"
        ? "c=" + (t ? "1" : "0")
        : "c=" + (t.capture ? "1" : "0");
  }
  function $d(t, e, l, n) {
    if (t.length === 0) return -1;
    n = Fd(n);
    for (var a = 0; a < t.length; a++) {
      var u = t[a];
      if (u.type === e && u.listener === l && Fd(u.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  ((De.prototype.dispatchEvent = function (t) {
    var e = S(this._fragmentFiber);
    if (e === null) return !0;
    e = U(e);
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
      r(this._fragmentFiber.child, !0, kd, t, void 0, void 0);
    }));
  function kd(t, e) {
    return t.tag === 6 ? !1 : ((t = U(t)), Lg(t, e));
  }
  De.prototype.focusLast = function (t) {
    var e = [];
    r(this._fragmentFiber.child, !0, zs, e, void 0, void 0);
    for (var l = e.length - 1; 0 <= l && !kd(e[l], t); l--);
  };
  function zs(t, e) {
    return (e.push(t), !1);
  }
  De.prototype.blur = function () {
    var t = S(this._fragmentFiber);
    t !== null &&
      ((t = U(t)),
      (t = fu(t).activeElement),
      t !== null && r(this._fragmentFiber.child, !1, Rg, t, void 0, void 0));
  };
  function Rg(t, e) {
    return t.tag === 6
      ? !1
      : ((t = U(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  De.prototype.observeUsing = function (t) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(t),
      r(this._fragmentFiber.child, !1, Cg, t, void 0, void 0));
  };
  function Cg(t, e) {
    return (t.tag === 6 || ((t = U(t)), e.observe(t)), !1);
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
    return (t.tag === 6 || ((t = U(t)), e.unobserve(t)), !1);
  }
  var Fe = [],
    Rs = !1;
  function Dg(t, e, l) {
    (Fe.push({ fragmentInstance: t, observer: e, instance: l }),
      Rs ||
        ((Rs = !0),
        Gg(function () {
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
    return (r(this._fragmentFiber.child, !1, Ug, t, void 0, void 0), t);
  };
  function Ug(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      (l.selectNodeContents(t), e.push.apply(e, l.getClientRects()));
    } else ((t = U(t)), e.push.apply(e, t.getClientRects()));
    return !1;
  }
  ((De.prototype.getRootNode = function (t) {
    var e = S(this._fragmentFiber);
    return e === null ? this : U(e).getRootNode(t);
  }),
    (De.prototype.compareDocumentPosition = function (t) {
      var e = S(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      r(this._fragmentFiber.child, !1, zs, l, void 0, void 0);
      var n = U(e);
      if (l.length === 0) {
        if (((l = n), z(this._fragmentFiber))) {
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
                : ((t = U(l).compareDocumentPosition(t)),
                  (a =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((e = U(l[0])), (a = U(l[l.length - 1])));
      var u = z(this._fragmentFiber) ? e.parentElement : n;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((n = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var o = e.compareDocumentPosition(t),
        f = a.compareDocumentPosition(t),
        E =
          o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          f & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (f =
          n &&
          u &&
          o & Node.DOCUMENT_POSITION_FOLLOWING &&
          f & Node.DOCUMENT_POSITION_PRECEDING),
        (e =
          (n && e === t) || (u && a === t) || E || f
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
          ((e = W(l, u, I)),
          e === null
            ? (e = !1)
            : (r(e, !0, Q, u, l), (u = q), (q = null), (e = u !== null))),
        e)
      : t & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((e = !!u) &&
            !(e = u === n) &&
            ((e = W(n, u, I)),
            e === null
              ? (e = !1)
              : (r(e, !0, Y, u, n), (u = q), (J = q = null), (e = u !== null))),
          e)
        : !1;
  }
  function Id(t, e) {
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
    r(this._fragmentFiber.child, !1, zs, e, void 0, void 0);
    var l = t !== !1;
    if (e.length === 0) {
      var n = C(this._fragmentFiber);
      if (
        ((n = l ? n[1] || n[0] || S(this._fragmentFiber) : n[0] || n[1]),
        n === null)
      )
        return;
      if (n.tag === 6) {
        ((t = U(n)), Id(t, l));
        return;
      }
      if (((n = U(n)), n.nodeType !== 9)) {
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
      (a.tag === 6 ? ((a = U(a)), Id(a, l)) : U(a).scrollIntoView(t),
        (n += l ? -1 : 1));
    }
  };
  function Bg(t, e) {
    return ((t = U(t)), Wd(t, e), !1);
  }
  function Wd(t, e) {
    (t.reactFragments == null && (t.reactFragments = new Set()),
      t.reactFragments.add(e));
  }
  function Pd(t, e) {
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
          for (var o = 0, f = 0; f < Fe.length; f++) {
            var E = Fe[f];
            (E.fragmentInstance !== e ||
              E.observer !== u ||
              E.instance !== t) &&
              (Fe[o++] = E);
          }
          ((Fe.length = o), u.observe(t));
        }),
      Wd(t, e));
  }
  function Hg(t, e) {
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
          typeof u.rootMargin == "string" ? Dg(e, u, t) : u.unobserve(t);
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
          (Cs(l), Uu(l));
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
  function tm(t, e) {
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
  var Us = null;
  function em(t) {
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
  function lm(t) {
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
    Vd(function () {
      Vd(function (e) {
        return t(e);
      });
    });
  }
  function nm(t, e, l) {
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
  function am(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && Ut(t, e, n, null, vg, a);
    }
    (l.dangerouslySetInnerHTML != null && (t.textContent = ""),
      t.onclick === Ie && (t.onclick = null),
      Uu(t));
  }
  function js(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    Uu(t);
  }
  var Ge = new Map(),
    um = new Set();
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
    var e = Cn(t);
    e !== null && e.tag === 5 && e.type === "form" ? c0(e) : Tl.r(t);
  }
  var da = typeof document > "u" ? null : document;
  function im(t, e, l) {
    var n = da;
    if (n && typeof e == "string" && e) {
      var a = Ue(e);
      ((a = 'link[rel="' + t + '"][href="' + a + '"]'),
        typeof l == "string" && (a += '[crossorigin="' + l + '"]'),
        um.has(a) ||
          (um.add(a),
          (t = { rel: t, crossOrigin: l, href: e }),
          n.querySelector(a) === null &&
            ((e = n.createElement("link")),
            ce(e, "link", t),
            kt(e),
            n.head.appendChild(e))));
    }
  }
  function Qg(t) {
    (Tl.D(t), im("dns-prefetch", t, null));
  }
  function Zg(t, e) {
    (Tl.C(t, e), im("preconnect", t, e));
  }
  function Kg(t, e, l) {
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
          u = ma(t);
          break;
        case "script":
          u = ha(t);
      }
      if (!(
        Ge.has(u) ||
        ((t = k(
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
                bf(o);
              })),
          kt(o),
          n.head.appendChild(o));
      }
    }
  }
  function Jg(t, e) {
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
          u = ha(t);
      }
      if (
        !Ge.has(u) &&
        ((t = k({ rel: "modulepreload", href: t }, e)),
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
    var n = da;
    if (n && t) {
      var a = On(n).hoistableStyles,
        u = ma(t);
      e = e || "default";
      var o = a.get(u);
      if (!o) {
        var f = { loading: 0, preload: null };
        if ((o = n.querySelector(du(u)))) f.loading = 5;
        else {
          ((t = k({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Ge.get(u)) && Bs(t, l));
          var E = (o = n.createElement("link"));
          (kt(E),
            ce(E, "link", t),
            (E._p = new Promise(function (_, D) {
              ((E.onload = _), (E.onerror = D));
            })),
            E.addEventListener("load", function () {
              f.loading |= 1;
            }),
            E.addEventListener("error", function () {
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
    var l = da;
    if (l && t) {
      var n = On(l).hoistableScripts,
        a = ha(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(mu(a))),
        u ||
          ((t = k({ src: t, async: !0 }, e)),
          (e = Ge.get(a)) && Hs(t, e),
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
    var l = da;
    if (l && t) {
      var n = On(l).hoistableScripts,
        a = ha(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(mu(a))),
        u ||
          ((t = k({ src: t, async: !0, type: "module" }, e)),
          (e = Ge.get(a)) && Hs(t, e),
          (u = l.createElement("script")),
          kt(u),
          ce(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function cm(t, e, l, n) {
    var a = (a = Al.current) ? ru(a) : null;
    if (!a) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((l = ma(l.href)),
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
          t = ma(l.href);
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
            ? ((l = ha(l)),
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
  function ma(t) {
    return 'href="' + Ue(t) + '"';
  }
  function du(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function om(t) {
    return k({}, t, { "data-precedence": t.precedence, precedence: null });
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
        (e.onload = e.onerror = bf.bind(null, e)),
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
  function ha(t) {
    return '[src="' + Ue(t) + '"]';
  }
  function mu(t) {
    return "script[async]" + t;
  }
  function sm(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var n = t.querySelector('style[data-href~="' + Ue(l.href) + '"]');
          if (n) return ((e.instance = n), kt(n), n);
          var a = k({}, l, {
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
          a = ma(l.href);
          var u = t.querySelector(du(a));
          if (u) return ((e.state.loading |= 4), (e.instance = u), kt(u), u);
          ((n = om(l)),
            (a = Ge.get(a)) && Bs(n, a),
            (u = (t.ownerDocument || t).createElement("link")),
            kt(u));
          var o = u;
          return (
            (o._p = new Promise(function (f, E) {
              ((o.onload = f), (o.onerror = E));
            })),
            ce(u, "link", n),
            (e.state.loading |= 4),
            Xi(u, l.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = ha(l.src)),
            (a = t.querySelector(mu(u)))
              ? ((e.instance = a), kt(a), a)
              : ((n = l),
                (a = Ge.get(u)) && ((n = k({}, l)), Hs(n, a)),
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
  var Qi = null;
  function fm(t, e, l) {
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
  function ws(t, e, l) {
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
  function rm(t, e) {
    return (
      t === "img" &&
      e.src != null &&
      e.src !== "" &&
      e.onLoad == null &&
      e.loading !== "lazy"
    );
  }
  function dm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function mm(t) {
    return (
      (t.width || 100) *
      (t.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function hm(t, e) {
    typeof e.decode == "function" &&
      (t.imgCount++,
      e.complete || ((t.imgBytes += mm(e)), t.suspenseyImages.push(e)),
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
        var a = ma(n.href),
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
          (n = om(n)),
          (a = Ge.get(a)) && Bs(n, a),
          (u = u.createElement("link")),
          kt(u));
        var o = u;
        ((o._p = new Promise(function (f, E) {
          ((o.onload = f), (o.onerror = E));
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
  function gm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ji(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        ((t.unsuspend = null), e());
      }
    }
  }
  function hu() {
    (this.count--, gm(this));
  }
  function ev() {
    (this.imgCount--, gm(this));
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
  var ga = {
    $$typeof: Z,
    Provider: null,
    Consumer: null,
    _currentValue: te,
    _currentValue2: te,
    _threadCount: 0,
  };
  function nv(t, e, l, n, a, u, o, f, E) {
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
  function vm(t, e, l, n, a, u, o, f, E, _, D, V) {
    return (
      (t = new nv(t, e, l, o, E, _, D, V, f)),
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
  function ym(t) {
    return t ? ((t = Gn), t) : Gn;
  }
  function pm(t, e, l, n, a, u) {
    ((a = ym(a)),
      n.context === null ? (n.context = a) : (n.pendingContext = a),
      (n = jl(e)),
      (n.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (n.callback = u),
      (l = Bl(t, n, e)),
      l !== null && (Ee(l, t, e), Za(l, t, e)));
  }
  function bm(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ys(t, e) {
    (bm(t, e), (t = t.alternate) && bm(t, e));
  }
  function Sm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = on(t, 67108864);
      (e !== null && Ee(e, t, 67108864), Ys(t, 67108864));
    }
  }
  function Em(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Oe();
      e = yc(e);
      var l = on(t, e);
      (l !== null && Ee(l, t, e), Ys(t, e));
    }
  }
  var va = !0;
  function av(t, e, l, n) {
    var a = nt.T;
    nt.T = null;
    var u = ft.p;
    try {
      ((ft.p = 2), qs(t, e, l, n));
    } finally {
      ((ft.p = u), (nt.T = a));
    }
  }
  function uv(t, e, l, n) {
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
      if (a === null) (Ss(t, e, n, Fi, l), Am(t, n));
      else if (cv(a, t, e, l, n)) n.stopPropagation();
      else if ((Am(t, n), e & 4 && -1 < iv.indexOf(t))) {
        for (; a !== null;) {
          var u = Cn(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var o = ln(u.pendingLanes);
                  if (o !== 0) {
                    var f = u;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; o;) {
                      var E = 1 << (31 - xe(o));
                      ((f.entanglements[1] |= E), (o &= ~E));
                    }
                    (cl(u), (zt & 6) === 0 && ((Ui = Te() + 500), cu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((f = on(u, 2)), f !== null && Ee(f, u, 2), Hi(), Ys(u, 2));
            }
          if (((u = Ls(n)), u === null && Ss(t, e, n, Fi, l), u === a)) break;
          a = u;
        }
        a !== null && n.stopPropagation();
      } else Ss(t, e, n, null, l);
    }
  }
  function Ls(t) {
    return ((t = xc(t)), Gs(t));
  }
  var Fi = null;
  function Gs(t) {
    if (((Fi = null), (t = nn(t)), t !== null)) {
      var e = g(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = b(e)), t !== null)) return t;
          t = null;
        } else if (l === 31) {
          if (((t = p(e)), t !== null)) return t;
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
  function Tm(t) {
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
          case cf:
            return 2;
          case of:
            return 8;
          case _u:
          case bh:
            return 32;
          case sf:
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
    iv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function Am(t, e) {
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
        e !== null && ((e = Cn(e)), e !== null && Sm(e)),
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
  function xm(t) {
    var e = nn(t.target);
    if (e !== null) {
      var l = g(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = b(l)), e !== null)) {
            ((t.blockedOn = e),
              vf(t.priority, function () {
                Em(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = p(l)), e !== null)) {
            ((t.blockedOn = e),
              vf(t.priority, function () {
                Em(l);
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
      var l = Ls(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(l.type, l);
        ((Ac = n), l.target.dispatchEvent(n), (Ac = null));
      } else return ((e = Cn(l)), e !== null && Sm(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function Nm(t, e, l) {
    $i(t) && l.delete(e);
  }
  function ov() {
    ((Vs = !1),
      Jl !== null && $i(Jl) && (Jl = null),
      Fl !== null && $i(Fl) && (Fl = null),
      $l !== null && $i($l) && ($l = null),
      gu.forEach(Nm),
      vu.forEach(Nm));
  }
  function ki(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Vs ||
        ((Vs = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, ov)));
  }
  var Ii = null;
  function Mm(t) {
    Ii !== t &&
      ((Ii = t),
      c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
        Ii === t && (Ii = null);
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
            Ao(u, { pending: !0, data: a, method: l.method, action: n }, n, a));
        }
      }));
  }
  function ya(t) {
    function e(E) {
      return ki(E, t);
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
      (xm(l), l.blockedOn === null && kl.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (n = 0; n < l.length; n += 3) {
        var a = l[n],
          u = l[n + 1],
          o = a[ve] || null;
        if (typeof u == "function") o || Mm(l);
        else if (o) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (((a = u), (o = u[ve] || null))) f = o.formAction;
            else if (Gs(a) !== null) continue;
          } else f = o.action;
          (typeof f == "function" ? (l[n + 1] = f) : (l.splice(n, 3), (n -= 3)),
            Mm(l));
        }
      }
  }
  function _m() {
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
  ((Wi.prototype.render = Xs.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(s(409));
      var l = e.current,
        n = Oe();
      pm(l, n, t, e, null, null);
    }),
    (Wi.prototype.unmount = Xs.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (pm(t.current, 2, null, t, null, null), Hi(), (e[Rn] = null));
        }
      }));
  function Wi(t) {
    this._internalRoot = t;
  }
  Wi.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = gf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < kl.length && e !== 0 && e < kl[l].priority; l++);
      (kl.splice(l, 0, t), l === 0 && xm(t));
    }
  };
  var zm = i.version;
  if (zm !== "19.3.1") throw Error(s(527, zm, "19.3.1"));
  ft.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(s(188))
        : ((t = Object.keys(t).join(",")), Error(s(268, t)));
    return (
      (t = m(e)),
      (t = t !== null ? d(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var sv = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: nt,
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
      if (!v(t)) throw Error(s(299));
      var l = !1,
        n = "",
        a = y0,
        u = p0,
        o = b0;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (a = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (o = e.onRecoverableError)),
        (e = vm(t, 1, !1, null, null, l, n, null, a, u, o, _m)),
        (t[Rn] = e.current),
        bs(t),
        new Xs(e)
      );
    }),
    (bu.hydrateRoot = function (t, e, l) {
      if (!v(t)) throw Error(s(299));
      var n = !1,
        a = "",
        u = y0,
        o = p0,
        f = b0,
        E = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (n = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (o = l.onCaughtError),
          l.onRecoverableError !== void 0 && (f = l.onRecoverableError),
          l.formState !== void 0 && (E = l.formState)),
        (e = vm(t, 1, !0, e, l ?? null, n, a, E, u, o, f, _m)),
        (e.context = ym(null)),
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
        new Wi(e)
      );
    }),
    (bu.version = "19.3.1"),
    bu
  );
}
var Ym;
function Sv() {
  if (Ym) return Zs.exports;
  Ym = 1;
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
  return (c(), (Zs.exports = bv()), Zs.exports);
}
var Ev = Sv();
const Tv = rv(Ev);
var ht = nf();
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
var ks = 1e-6,
  qm = typeof Float32Array < "u" ? Float32Array : Array;
function ic() {
  var c = new qm(16);
  return (
    qm != Float32Array &&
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
function Nv(c, i, y, s, v) {
  var g = 1 / Math.tan(i / 2);
  if (
    ((c[0] = g / y),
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
    v != null && v !== 1 / 0)
  ) {
    var b = 1 / (s - v);
    ((c[10] = (v + s) * b), (c[14] = 2 * v * s * b));
  } else ((c[10] = -1), (c[14] = -2 * s));
  return c;
}
var Mv = Nv;
function _v(c, i, y, s, v, g, b) {
  var p = 1 / (i - y),
    h = 1 / (s - v),
    m = 1 / (g - b);
  return (
    (c[0] = -2 * p),
    (c[1] = 0),
    (c[2] = 0),
    (c[3] = 0),
    (c[4] = 0),
    (c[5] = -2 * h),
    (c[6] = 0),
    (c[7] = 0),
    (c[8] = 0),
    (c[9] = 0),
    (c[10] = 2 * m),
    (c[11] = 0),
    (c[12] = (i + y) * p),
    (c[13] = (v + s) * h),
    (c[14] = (b + g) * m),
    (c[15] = 1),
    c
  );
}
var zv = _v;
function Rv(c, i, y, s) {
  var v,
    g,
    b,
    p,
    h,
    m,
    d,
    r,
    S,
    z,
    C = i[0],
    B = i[1],
    U = i[2],
    q = s[0],
    J = s[1],
    Q = s[2],
    Y = y[0],
    I = y[1],
    W = y[2];
  return Math.abs(C - Y) < ks && Math.abs(B - I) < ks && Math.abs(U - W) < ks
    ? xv(c)
    : ((d = C - Y),
      (r = B - I),
      (S = U - W),
      (z = 1 / Math.sqrt(d * d + r * r + S * S)),
      (d *= z),
      (r *= z),
      (S *= z),
      (v = J * S - Q * r),
      (g = Q * d - q * S),
      (b = q * r - J * d),
      (z = Math.sqrt(v * v + g * g + b * b)),
      z
        ? ((z = 1 / z), (v *= z), (g *= z), (b *= z))
        : ((v = 0), (g = 0), (b = 0)),
      (p = r * b - S * g),
      (h = S * v - d * b),
      (m = d * g - r * v),
      (z = Math.sqrt(p * p + h * h + m * m)),
      z
        ? ((z = 1 / z), (p *= z), (h *= z), (m *= z))
        : ((p = 0), (h = 0), (m = 0)),
      (c[0] = v),
      (c[1] = p),
      (c[2] = d),
      (c[3] = 0),
      (c[4] = g),
      (c[5] = h),
      (c[6] = r),
      (c[7] = 0),
      (c[8] = b),
      (c[9] = m),
      (c[10] = S),
      (c[11] = 0),
      (c[12] = -(v * C + g * B + b * U)),
      (c[13] = -(p * C + h * B + m * U)),
      (c[14] = -(d * C + r * B + S * U)),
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
  const y = Math.cos(c.pitch),
    s = [
      c.target[0] + c.distance * y * Math.sin(c.yaw),
      c.target[1] + c.distance * Math.sin(c.pitch),
      c.target[2] + c.distance * y * Math.cos(c.yaw),
    ],
    v = Rv(ic(), s, c.target, [0, 1, 0]);
  let g;
  if (c.projection === "orthographic") {
    const b = c.distance * Math.tan((c.fov * Math.PI) / 360);
    g = zv(ic(), -b * i, b * i, -b, b, -20, 100);
  } else g = Mv(ic(), (c.fov * Math.PI) / 180, i, 0.1, 100);
  return { eye: s, view: v, projection: g };
}
function Dv(c, i, y) {
  const s = new Map();
  let v = 0;
  const g = () => {
      const [d, r] = [...s.values()];
      return Math.hypot(d.x - r.x, d.y - r.y);
    },
    b = (d) => {
      if (d.button === 0) {
        (s.set(d.pointerId, { x: d.clientX, y: d.clientY }),
          s.size === 2 && (v = g()));
        try {
          c.setPointerCapture(d.pointerId);
        } catch {}
      }
    },
    p = (d) => {
      const r = s.get(d.pointerId);
      if (r) {
        if ((s.set(d.pointerId, { x: d.clientX, y: d.clientY }), s.size === 1))
          ((i.yaw -= (d.clientX - r.x) * 0.008),
            (i.pitch = Math.max(
              -1.45,
              Math.min(1.45, i.pitch + (d.clientY - r.y) * 0.008),
            )));
        else if (s.size === 2) {
          const S = g();
          (v > 0 &&
            S > 0 &&
            (i.distance = Math.max(2.5, Math.min(24, i.distance * (v / S)))),
            (v = S));
        }
      }
    },
    h = (d) => {
      (s.delete(d.pointerId), s.size < 2 && (v = 0));
      try {
        c.hasPointerCapture(d.pointerId) &&
          c.releasePointerCapture(d.pointerId);
      } catch {}
    },
    m = (d) => {
      (d.preventDefault(),
        (i.distance = Math.max(
          2.5,
          Math.min(24, i.distance * Math.exp(d.deltaY * 0.001)),
        )));
    };
  return (
    c.addEventListener("pointerdown", b),
    c.addEventListener("pointermove", p),
    c.addEventListener("pointerup", h),
    c.addEventListener("pointercancel", h),
    c.addEventListener("wheel", m, { passive: !1 }),
    () => {
      (c.removeEventListener("pointerdown", b),
        c.removeEventListener("pointermove", p),
        c.removeEventListener("pointerup", h),
        c.removeEventListener("pointercancel", h),
        c.removeEventListener("wheel", m));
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
  Lm = { ads: 0, gouraud: 1, unlit: 2, normal: 3, cel: 4, glass: 5, pbr: 6 };
function pa(c, i, y) {
  const s = c.createShader(i);
  if (
    (c.shaderSource(s, y),
    c.compileShader(s),
    !c.getShaderParameter(s, c.COMPILE_STATUS))
  ) {
    const v = c.getShaderInfoLog(s);
    throw (c.deleteShader(s), new Error(`Shader compile error: ${v}`));
  }
  return s;
}
function tc(c, i, y) {
  const s = c.createProgram();
  if (
    (c.attachShader(s, i),
    c.attachShader(s, y),
    c.linkProgram(s),
    !c.getProgramParameter(s, c.LINK_STATUS))
  )
    throw new Error(`Program link error: ${c.getProgramInfoLog(s)}`);
  return s;
}
function Yv(c) {
  const i = c.getContext("webgl2", { antialias: !0, alpha: !1 });
  if (!i) throw new Error("WebGL2 is not available in this browser");
  const y = !!(
      i.getExtension("EXT_color_buffer_float") ||
      i.getExtension("EXT_color_buffer_half_float")
    ),
    s = pa(i, i.VERTEX_SHADER, Uv),
    v = pa(i, i.FRAGMENT_SHADER, jv),
    g = tc(i, s, v);
  (i.deleteShader(s), i.deleteShader(v));
  const b = pa(
      i,
      i.VERTEX_SHADER,
      `#version 300 es
    in vec2 aPos; out vec2 vTex; void main() { vTex = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,
    ),
    p = pa(i, i.FRAGMENT_SHADER, Bv),
    h = tc(i, b, p),
    m = pa(i, i.FRAGMENT_SHADER, Hv),
    d = tc(i, b, m),
    r = pa(i, i.FRAGMENT_SHADER, wv),
    S = tc(i, b, r),
    z = i.createVertexArray();
  i.bindVertexArray(z);
  const C = i.createBuffer(),
    B = i.createBuffer(),
    U = i.createBuffer(),
    q = i.createBuffer(),
    J = i.createBuffer(),
    Q = i.getAttribLocation(g, "aPosition"),
    Y = i.getAttribLocation(g, "aNormal");
  (i.bindBuffer(i.ARRAY_BUFFER, C),
    i.enableVertexAttribArray(Q),
    i.vertexAttribPointer(Q, 3, i.FLOAT, !1, 0, 0),
    i.bindBuffer(i.ARRAY_BUFFER, B),
    i.enableVertexAttribArray(Y),
    i.vertexAttribPointer(Y, 3, i.FLOAT, !1, 0, 0));
  const I = i.getAttribLocation(g, "aColor");
  (i.bindBuffer(i.ARRAY_BUFFER, U),
    i.enableVertexAttribArray(I),
    i.vertexAttribPointer(I, 3, i.FLOAT, !1, 0, 0),
    i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, q),
    i.bindVertexArray(null));
  const W = i.createVertexArray();
  i.bindVertexArray(W);
  const k = i.createBuffer();
  (i.bindBuffer(i.ARRAY_BUFFER, k),
    i.bufferData(
      i.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      i.STATIC_DRAW,
    ));
  const L = i.getAttribLocation(h, "aPos");
  (i.enableVertexAttribArray(L),
    i.vertexAttribPointer(L, 2, i.FLOAT, !1, 0, 0),
    i.bindVertexArray(null));
  const $ = i.createFramebuffer(),
    K = i.createTexture(),
    lt = i.createRenderbuffer(),
    F = i.createFramebuffer(),
    P = i.createRenderbuffer(),
    H = i.createRenderbuffer(),
    Z = i.createFramebuffer(),
    w = i.createTexture(),
    j = i.createFramebuffer(),
    tt = i.createTexture(),
    rt = Math.min(4, i.getParameter(i.MAX_SAMPLES) || 0);
  let dt = !1;
  const bt = {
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
  let Rt = 0,
    Gt = 0,
    x = !1,
    X = {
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
  (i.enable(i.DEPTH_TEST), i.clearColor(...X.background, 1));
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
    xt = (ot, nt) => {
      const ft = y ? i.RGBA16F : i.RGBA8,
        te = y ? i.HALF_FLOAT : i.UNSIGNED_BYTE;
      for (const $e of [K, w, tt])
        (i.bindTexture(i.TEXTURE_2D, $e),
          i.texImage2D(i.TEXTURE_2D, 0, ft, ot, nt, 0, i.RGBA, te, null),
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR),
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR));
      (it($, K),
        i.bindRenderbuffer(i.RENDERBUFFER, lt),
        i.renderbufferStorage(i.RENDERBUFFER, i.DEPTH_COMPONENT24, ot, nt),
        i.framebufferRenderbuffer(
          i.FRAMEBUFFER,
          i.DEPTH_ATTACHMENT,
          i.RENDERBUFFER,
          lt,
        ),
        ct("scene"),
        (dt = !1),
        rt > 1 &&
          (i.bindRenderbuffer(i.RENDERBUFFER, P),
          i.renderbufferStorageMultisample(i.RENDERBUFFER, rt, ft, ot, nt),
          i.bindRenderbuffer(i.RENDERBUFFER, H),
          i.renderbufferStorageMultisample(
            i.RENDERBUFFER,
            rt,
            i.DEPTH_COMPONENT24,
            ot,
            nt,
          ),
          i.bindFramebuffer(i.FRAMEBUFFER, F),
          i.framebufferRenderbuffer(
            i.FRAMEBUFFER,
            i.COLOR_ATTACHMENT0,
            i.RENDERBUFFER,
            P,
          ),
          i.framebufferRenderbuffer(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.RENDERBUFFER,
            H,
          ),
          (dt =
            i.checkFramebufferStatus(i.FRAMEBUFFER) ===
            i.FRAMEBUFFER_COMPLETE)),
        it(Z, w),
        ct("bloom"),
        it(j, tt),
        ct("blur"),
        i.bindFramebuffer(i.FRAMEBUFFER, null));
    },
    Nt = ({ eye: ot, view: nt, projection: ft }, te, $e, Ve, re) => {
      (i.uniformMatrix4fv(bt.projection, !1, ft),
        i.uniformMatrix4fv(bt.view, !1, nt),
        i.uniformMatrix4fv(bt.model, !1, ic()),
        i.uniform3fv(bt.color, te),
        i.uniform3fv(bt.camera, ot),
        i.uniform1f(bt.ambient, X.ambient),
        i.uniform1f(bt.specular, X.specular),
        i.uniform1f(bt.shininess, X.shininess),
        i.uniform1f(bt.metalness, X.metalness),
        i.uniform1f(bt.roughness, X.roughness),
        i.uniform3fv(bt.emissive, X.emissive),
        i.uniform1i(bt.shading, re),
        i.uniform1f(bt.alpha, $e),
        i.uniform1f(bt.expand, Ve),
        i.uniform1i(bt.useVertexColor, x ? 1 : 0));
    };
  return {
    gl: i,
    setMesh(ot) {
      (i.bindVertexArray(z),
        i.bindBuffer(i.ARRAY_BUFFER, C),
        i.bufferData(i.ARRAY_BUFFER, ot.positions, i.STATIC_DRAW),
        i.bindBuffer(i.ARRAY_BUFFER, B),
        i.bufferData(i.ARRAY_BUFFER, ot.normals, i.STATIC_DRAW),
        (x = !!ot.colors),
        i.bindBuffer(i.ARRAY_BUFFER, U),
        ot.colors
          ? i.bufferData(i.ARRAY_BUFFER, ot.colors, i.STATIC_DRAW)
          : i.bufferData(
              i.ARRAY_BUFFER,
              (ot.positions.length / 3) * 12,
              i.STATIC_DRAW,
            ),
        i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, q),
        i.bufferData(i.ELEMENT_ARRAY_BUFFER, ot.indices, i.STATIC_DRAW),
        i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, J),
        i.bufferData(i.ELEMENT_ARRAY_BUFFER, ot.wireIndices, i.STATIC_DRAW),
        (Rt = ot.indices.length),
        (Gt = ot.wireIndices.length),
        i.bindVertexArray(null));
    },
    setOptions(ot) {
      ((X = { ...X, ...ot }), i.clearColor(...X.background, 1));
    },
    render(ot) {
      const nt = Math.max(0.5, X.supersampling || 1);
      let ft = Math.max(1, Math.round(c.clientWidth * nt)),
        te = Math.max(1, Math.round(c.clientHeight * nt));
      ((c.width !== ft || c.height !== te) &&
        ((c.width = ft), (c.height = te), xt(ft, te)),
        i.viewport(0, 0, c.width, c.height));
      const $e = X.bloom;
      (i.bindFramebuffer(i.FRAMEBUFFER, $e ? (dt ? F : $) : null),
        i.viewport(0, 0, c.width, c.height),
        i.clear(i.COLOR_BUFFER_BIT | i.DEPTH_BUFFER_BIT),
        i.useProgram(g),
        i.bindVertexArray(z));
      const Ve = Lm[X.shading] ?? 0,
        re = Ve === Lm.glass;
      (re &&
        (i.enable(i.BLEND),
        i.blendFunc(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA),
        i.depthMask(!1)),
        X.wireframe
          ? (i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, J),
            Nt(ot, X.color, 1, 0, 2),
            i.drawElements(i.LINES, Gt, i.UNSIGNED_INT, 0))
          : (i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, q),
            Nt(ot, X.color, 1, 0, Ve),
            i.drawElements(i.TRIANGLES, Rt, i.UNSIGNED_INT, 0)),
        i.bindVertexArray(null),
        re && (i.depthMask(!0), i.disable(i.BLEND)),
        $e &&
          (dt &&
            (i.bindFramebuffer(i.READ_FRAMEBUFFER, F),
            i.bindFramebuffer(i.DRAW_FRAMEBUFFER, $),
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
          i.bindFramebuffer(i.FRAMEBUFFER, Z),
          i.viewport(0, 0, c.width, c.height),
          i.useProgram(h),
          i.bindVertexArray(W),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, K),
          i.uniform1i(i.getUniformLocation(h, "uScene"), 0),
          i.uniform1f(i.getUniformLocation(h, "uThreshold"), X.glowThreshold),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, j),
          i.useProgram(d),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, w),
          i.uniform1i(i.getUniformLocation(d, "uImage"), 0),
          i.uniform2f(i.getUniformLocation(d, "uDirection"), 1, 0),
          i.uniform1f(i.getUniformLocation(d, "uBlurSize"), X.glowBlur),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, Z),
          i.useProgram(d),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, tt),
          i.uniform1i(i.getUniformLocation(d, "uImage"), 0),
          i.uniform2f(i.getUniformLocation(d, "uDirection"), 0, 1),
          i.uniform1f(i.getUniformLocation(d, "uBlurSize"), X.glowBlur),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, null),
          i.viewport(0, 0, c.width, c.height),
          i.useProgram(S),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, K),
          i.activeTexture(i.TEXTURE1),
          i.bindTexture(i.TEXTURE_2D, w),
          i.uniform1i(i.getUniformLocation(S, "uScene"), 0),
          i.uniform1i(i.getUniformLocation(S, "uBloom"), 1),
          i.uniform1f(
            i.getUniformLocation(S, "uBloomStrength"),
            X.glowStrength,
          ),
          i.uniform1f(i.getUniformLocation(S, "uExposure"), X.exposure),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindVertexArray(null)));
    },
    dispose() {
      (i.deleteBuffer(C),
        i.deleteBuffer(B),
        i.deleteBuffer(U),
        i.deleteBuffer(q),
        i.deleteBuffer(J),
        i.deleteVertexArray(z),
        i.deleteVertexArray(W),
        i.deleteBuffer(k),
        i.deleteFramebuffer($),
        i.deleteFramebuffer(F),
        i.deleteFramebuffer(Z),
        i.deleteFramebuffer(j),
        i.deleteTexture(K),
        i.deleteTexture(w),
        i.deleteTexture(tt),
        i.deleteRenderbuffer(lt),
        i.deleteRenderbuffer(P),
        i.deleteRenderbuffer(H),
        i.deleteProgram(g),
        i.deleteProgram(h),
        i.deleteProgram(d),
        i.deleteProgram(S));
    },
  };
}
function qv({ mesh: c, spin: i, cameraRef: y, options: s }) {
  const v = ht.useRef(null),
    g = ht.useRef(null),
    b = ht.useRef(Cv()),
    p = ht.useRef(i),
    h = ht.useRef(s),
    [m, d] = ht.useState(null);
  return (
    ht.useEffect(() => {
      p.current = i;
    }, [i]),
    ht.useEffect(() => {
      ((h.current = s),
        g.current?.setOptions(s),
        (b.current.fov = s.fov),
        (b.current.projection = s.projection));
    }, [s]),
    ht.useEffect(() => {
      try {
        const r = Yv(v.current);
        ((g.current = r), (y.current = b.current), r.setMesh(c));
        const S = Au[s.ambiance] ?? Au.neon;
        r.setOptions({ ...S, ...s, supersampling: s.supersampling });
        const z = Dv(v.current, b.current, () => {});
        let C;
        const B = () => {
          p.current && (b.current.yaw += 0.0025);
          const U = v.current,
            q = U ? U.clientWidth / Math.max(1, U.clientHeight) : 1;
          (r.render(Ov(b.current, q)), (C = requestAnimationFrame(B)));
        };
        return (
          B(),
          () => {
            (cancelAnimationFrame(C),
              z(),
              r.dispose(),
              (g.current = null),
              (y.current = null));
          }
        );
      } catch (r) {
        d(r.message);
      }
    }, []),
    ht.useEffect(() => {
      g.current?.setMesh(c);
    }, [c]),
    m
      ? T.jsx("aside", { className: "global-error", children: m })
      : T.jsx("canvas", { ref: v, className: "webgl-canvas" })
  );
}
function Gm({ allowNull: c, name: i, label: y, value: s, onChange: v }) {
  const g = ht.useCallback(
      (p) => {
        const { checked: h } = p.target;
        let m;
        (c ? (m = s === !1 ? !0 : s ? null : !1) : (m = h), v(i, m));
      },
      [c, v, s],
    ),
    b = ht.useRef(null);
  return (
    ht.useLayoutEffect(() => {
      c && b.current && (b.current.indeterminate = s === null);
    }, [s, c]),
    T.jsxs("label", {
      className: "boolean",
      children: [
        T.jsx("span", { className: "boolean-label", children: y }),
        T.jsx("input", {
          type: "checkbox",
          ref: b,
          name: i,
          checked: s || !1,
          onChange: g,
        }),
      ],
    })
  );
}
function Lv({
  text: c,
  parse: i,
  knot: y,
  source: s,
  wordStale: v,
  inputMode: g,
  onChange: b,
  onToggleNotation: p,
}) {
  const h = g === "gauss",
    m =
      i.state === "invalid"
        ? i.error
        : i.state === "incomplete"
          ? i.hint
          : h && s !== "gauss"
            ? "could not reconstruct this code in the plane"
            : h
              ? `${y.components.length} ${y.components.length === 1 ? "component" : "components"} · ${y.crossingsCount} ${y.crossingsCount === 1 ? "crossing" : "crossings"}`
              : `${y.strands} ${y.strands === 1 ? "strand" : "strands"} · ${y.crossingsCount} ${y.crossingsCount === 1 ? "crossing" : "crossings"}`;
  return T.jsxs("div", {
    className: `formula ${i.state === "invalid" ? "invalid" : ""}`,
    children: [
      T.jsx("button", {
        type: "button",
        className: "braid-label",
        onClick: p,
        title: h ? "Switch to braid word" : "Switch to Gauss code",
        children: h ? "G =" : "β =",
      }),
      T.jsxs("div", {
        className: "braid-main",
        children: [
          T.jsx("div", {
            className: "braid-field",
            children: T.jsx("input", {
              id: "braid-input",
              value: c,
              onChange: (d) => b(d.target.value),
              placeholder: h ? "-1, 3, -2, 1, -3, 2" : "1 -2 1 -2",
              spellCheck: !1,
              autoComplete: "off",
              autoCorrect: "off",
              "aria-invalid": i.state === "invalid",
            }),
          }),
          T.jsx("div", {
            className: "braid-mode",
            children: h ? "Gauss code" : "braid word",
          }),
          T.jsx("div", { className: `braid-status ${i.state}`, children: m }),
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
              : v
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
  Vm = (c, i) => Math.hypot(c[0] - i[0], c[1] - i[1]),
  Is = (c, i) => c[0] * i[1] - c[1] * i[0];
function ef(c, i, y, s) {
  const v = Ea(i, c),
    g = Ea(s, y),
    b = Is(v, g);
  if (Math.abs(b) < 1e-10) return null;
  const p = Ea(y, c),
    h = Is(p, g) / b,
    m = Is(p, v) / b,
    d = 1e-6;
  return h < d || h > 1 - d || m < d || m > 1 - d
    ? null
    : { t: h, u: m, x: c[0] + v[0] * h, y: c[1] + v[1] * h };
}
function Gv(c, i = !0) {
  const y = [],
    s = c.length,
    v = i ? s : s - 1;
  for (let g = 0; g < v; g++) {
    const b = (g + 1) % s;
    for (let p = g + 2; p < v; p++) {
      if (g === 0 && p === v - 1) continue;
      const h = (p + 1) % s,
        m = ef(c[g], c[b], c[p], c[h]);
      m && y.push({ i: g, j: p, ...m });
    }
  }
  return y;
}
function en(c, i = !1) {
  const y = [0];
  for (let s = 1; s < c.length; s++) y.push(y[s - 1] + Vm(c[s - 1], c[s]));
  return (i && y.push(y[y.length - 1] + Vm(c.at(-1), c[0])), y);
}
function Vv(c, i = 4) {
  if (c.length < 3) return c.slice();
  const y = [],
    s = c.length;
  for (let v = 0; v < s; v++) {
    const g = c[(v - 1 + s) % s],
      b = c[v],
      p = c[(v + 1) % s],
      h = c[(v + 2) % s];
    for (let m = 0; m < i; m++) {
      const d = m / i,
        r = d * d,
        S = r * d,
        z = Array.from(
          { length: b.length },
          (C, B) =>
            0.5 *
            (2 * b[B] +
              (-g[B] + p[B]) * d +
              (2 * g[B] - 5 * b[B] + 4 * p[B] - h[B]) * r +
              (-g[B] + 3 * b[B] - 3 * p[B] + h[B]) * S),
        );
      y.push(z);
    }
  }
  return y;
}
function Wm(c, i = 0.25, y = 1) {
  let s = c;
  for (let v = 0; v < y; v++) {
    const g = s.length;
    s = s.map((b, p) => {
      const h = s[(p - 1 + g) % g],
        m = s[(p + 1) % g];
      return b.map((d, r) => d * (1 - i) + ((h[r] + m[r]) / 2) * i);
    });
  }
  return s;
}
function Pm(c, i) {
  if (c.length < 3) return c.slice();
  const y = en(c, !0),
    s = y.at(-1),
    v = Math.max(12, Math.round(s / i)),
    g = [];
  let b = 0;
  for (let p = 0; p < v; p++) {
    const h = (p / v) * s;
    for (; b < c.length && y[b + 1] < h;) b++;
    const m = c[b],
      d = c[(b + 1) % c.length],
      r = y[b + 1] - y[b] || 1,
      S = (h - y[b]) / r;
    g.push([m[0] + (d[0] - m[0]) * S, m[1] + (d[1] - m[1]) * S]);
  }
  return g;
}
function Xv(c, i, y) {
  const s = i.at(-1),
    v = ((y % s) + s) % s;
  let g = 0;
  for (; g < c.length - 1 && i[g + 1] < v;) g++;
  const b = c[g],
    p = c[(g + 1) % c.length],
    h = i[g + 1] - i[g] || 1,
    m = (v - i[g]) / h,
    d = [b[0] + (p[0] - b[0]) * m, b[1] + (p[1] - b[1]) * m],
    r = Ea(p, b),
    S = Math.hypot(r[0], r[1]) || 1;
  return { point: d, dir: [r[0] / S, r[1] / S] };
}
const th = 4,
  eh = (c) => Wm(Vv(c, th), 0.12, 1);
function lh(c) {
  const i = c.length;
  if (i < 4) return null;
  const y = c[0],
    s = c[i - 1],
    v = Math.hypot(y[0] - s[0], y[1] - s[1]);
  if (v < 1e-9) return null;
  const g = (z, C) => {
      const B = [C[0] - z[0], C[1] - z[1]],
        U = Math.hypot(B[0], B[1]) || 1;
      return [B[0] / U, B[1] / U];
    },
    b = g(c[i - 3], s),
    p = g(y, c[2]),
    h = v * 0.4,
    m = [s[0] + b[0] * h, s[1] + b[1] * h],
    d = [y[0] - p[0] * h, y[1] - p[1] * h],
    r = Math.min(24, Math.max(6, Math.round(v * 6))),
    S = [];
  for (let z = 1; z < r; z++) {
    const C = z / r,
      B = 1 - C,
      U = B * B * B,
      q = 3 * B * B * C,
      J = 3 * B * C * C,
      Q = C * C * C;
    S.push([
      U * s[0] + q * m[0] + J * d[0] + Q * y[0],
      U * s[1] + q * m[1] + J * d[1] + Q * y[1],
    ]);
  }
  return S;
}
function Qv(c) {
  const i = lh(c);
  return i ? [...c, ...i] : c;
}
function Xm(c, i = null, { close: y = !0 } = {}) {
  const s = y ? Qv(c) : c,
    v = eh(s),
    g = en(v, !0),
    b = Gv(v, !0).filter((d) => {
      const r = Math.abs(d.i - d.j);
      return Math.min(r, v.length - r) >= 4;
    }),
    h = (i?.crossings ?? []).map((d) => {
      const r = i.components[d.over.comp],
        S = r.display ?? r.points,
        z = en(S, !0);
      return { x: d.x, y: d.y, dir: Xv(S, z, d.over.arc).dir };
    }),
    m = b.map((d, r) => {
      const S = g[d.i] + d.t * (g[d.i + 1] - g[d.i]),
        z = g[d.j] + d.u * (g[d.j + 1] - g[d.j]),
        C = Ea(v[(d.i + 1) % v.length], v[d.i]),
        B = Ea(v[(d.j + 1) % v.length], v[d.j]),
        U = (L) => {
          const $ = Math.hypot(L[0], L[1]) || 1;
          return [L[0] / $, L[1] / $];
        },
        q = U(C),
        J = U(B);
      let Q = r % 2 === 0;
      if (h.length) {
        let L = -1,
          $ = 1 / 0;
        if (
          (h.forEach((K, lt) => {
            const F = Math.hypot(K.x - d.x, K.y - d.y);
            F < $ && (($ = F), (L = lt));
          }),
          L >= 0 && $ < 0.6)
        ) {
          const K = h[L],
            lt = Math.abs(K.dir[0] * q[0] + K.dir[1] * q[1]),
            F = Math.abs(K.dir[0] * J[0] + K.dir[1] * J[1]);
          Q = lt >= F;
        }
      }
      const Y = { comp: 0, arc: S, pointIndex: d.i },
        I = { comp: 0, arc: z, pointIndex: d.j },
        W = Q ? Y : I,
        k = Q ? I : Y;
      return { x: d.x, y: d.y, sign: 1, over: W, under: k };
    });
  return {
    name: "Drawing",
    source: "draw",
    braid: "",
    strands: 1,
    crossingsCount: m.length,
    components: [{ points: s.map((d) => [...d]), display: v }],
    crossings: m,
  };
}
const Zv = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0",
    }),
  }),
  Kv = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", { fill: "currentColor", d: "M8 5.14v14l11-7z" }),
  }),
  Jv = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", { fill: "currentColor", d: "M6 18V6h12v12z" }),
  }),
  Fv = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M8.065 2.016A.13.13 0 0 0 8.002 2v11.983l6.856.017a.12.12 0 0 0 .066-.017a.162.162 0 0 0 .054-.06a.176.176 0 0 0-.002-.183L8.12 2.073a.146.146 0 0 0-.054-.057zm-1.043-.45a1.13 1.13 0 0 1 1.96 0l6.856 11.667c.458.778-.091 1.767-.98 1.767H1.146c-.889 0-1.437-.99-.98-1.767L7.022 1.566z",
    }),
  }),
  cc = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6L6.4 19Z",
    }),
  }),
  $v = T.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: T.jsx("path", {
      fill: "currentColor",
      d: "M12.003 21q-1.866 0-3.51-.708q-1.643-.709-2.859-1.924t-1.925-2.856T3 12.003t.709-3.51Q4.417 6.85 5.63 5.634t2.857-1.925T11.997 3t3.51.709q1.643.708 2.859 1.922t1.925 2.857t.709 3.509t-.708 3.51t-1.924 2.859t-2.856 1.925t-3.509.709m.497-1.017q3.09-.202 5.295-2.459T20 12t-2.185-5.505T12.5 4.017z",
    }),
  }),
  kv = T.jsx("svg", {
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
  Iv = T.jsxs(Aa, {
    children: [
      T.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7" }),
      T.jsx("path", { d: "M3 4v5h5" }),
    ],
  }),
  Wv = T.jsxs(Aa, {
    children: [
      T.jsx("path", { d: "M4 15c3-8 5-8 8 0s5 8 8 0" }),
      T.jsx("path", { d: "M4 9c3 8 5 8 8 0s5-8 8 0" }),
    ],
  }),
  Pv = T.jsxs(Aa, {
    children: [
      T.jsx("path", { d: "M12 19H20" }),
      T.jsx("path", { d: "M16 4 4 16l4 4 12-12-4-4Z" }),
    ],
  }),
  ty = T.jsx(Aa, {
    children: T.jsx("path", { d: "M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" }),
  }),
  ey = T.jsxs(Aa, {
    children: [
      T.jsx("circle", { cx: "11", cy: "11", r: "6" }),
      T.jsx("path", { d: "m16 16 5 5" }),
    ],
  }),
  ly = T.jsxs(Aa, {
    children: [
      T.jsx("circle", { cx: "12", cy: "12", r: "9" }),
      T.jsx("path", { d: "M12 11v5" }),
      T.jsx("path", { d: "M12 8v.01" }),
    ],
  });
function ny(c) {
  const i = c?.components?.flatMap((m) => m.points) ?? [];
  if (!i.length) return [-2, -2, 4, 4];
  const y = i.map((m) => m[0]),
    s = i.map((m) => m[1]),
    v = Math.min(...y),
    g = Math.max(...y),
    b = Math.min(...s),
    p = Math.max(...s),
    h = Math.max(0.6, (g - v) * 0.08);
  return [v - h, b - h, g - v + h * 2, p - b + h * 2];
}
const ec = (c) => `${c[0].toFixed(4)} ${c[1].toFixed(4)}`,
  Qm = (c, i = !0) => {
    const y = c.length;
    if (y < 2) return "";
    let s = `M ${ec(c[0])}`;
    const v = i ? y : y - 1;
    for (let g = 0; g < v; g++) {
      const b = c[g % y],
        p = c[(g + 1) % y],
        h = i ? c[(g - 1 + y) % y] : c[Math.max(0, g - 1)],
        m = i ? c[(g + 2) % y] : c[Math.min(y - 1, g + 2)],
        d = [b[0] + (p[0] - h[0]) / 6, b[1] + (p[1] - h[1]) / 6],
        r = [p[0] - (m[0] - b[0]) / 6, p[1] - (m[1] - b[1]) / 6];
      s += ` C ${ec(d)} ${ec(r)} ${ec(p)}`;
    }
    return i ? `${s} Z` : s;
  };
function ay({
  diagram: c,
  mode: i,
  expanded: y,
  onMode: s,
  onExpand: v,
  onHide: g,
  onDraw: b,
  onFlip: p,
}) {
  const h = ht.useRef(null),
    [m, d] = ht.useState(null),
    r = ht.useRef(null),
    [S, z] = ht.useState(null),
    C = ht.useRef(null),
    B = ht.useRef(null);
  ht.useEffect(() => {
    const H = c.components[0]?.points?.map((Z) => [...Z]) ?? null;
    (z(H), (C.current = H));
  }, [c, i]);
  const U = ny(c),
    q = Math.max(U[2], U[3]) * 0.016,
    J = (H) => {
      const Z = h.current;
      if (!Z) return [0, 0];
      const w = Z.createSVGPoint();
      ((w.x = H.clientX), (w.y = H.clientY));
      const j = Z.getScreenCTM();
      if (!j) return [0, 0];
      const tt = w.matrixTransform(j.inverse());
      return [tt.x, tt.y];
    },
    Q = (H) => {
      if (H.button !== 0) return;
      const Z = J(H);
      if (i === "draw") {
        try {
          H.currentTarget.setPointerCapture(H.pointerId);
        } catch {}
        ((r.current = [Z]), d([Z]));
        return;
      }
      if (i === "edit" && S) {
        try {
          H.currentTarget.setPointerCapture(H.pointerId);
        } catch {}
        let w = -1,
          j = q * 5;
        (S.forEach((tt, rt) => {
          const dt = Math.hypot(tt[0] - Z[0], tt[1] - Z[1]);
          dt < j && ((j = dt), (w = rt));
        }),
          (B.current = w));
      }
    },
    Y = (H) => {
      const Z = J(H);
      if (i === "draw" && r.current) {
        const w = r.current,
          j = w.at(-1);
        if (Math.hypot(Z[0] - j[0], Z[1] - j[1]) > q * 1.2) {
          const tt = [...w, Z];
          ((r.current = tt), d(tt));
        }
      } else if (i === "edit" && B.current >= 0 && C.current) {
        const w = C.current.map((j, tt) => (tt === B.current ? Z : j));
        ((C.current = w), z(w));
      }
    },
    I = (H) => {
      try {
        H.currentTarget.hasPointerCapture(H.pointerId) &&
          H.currentTarget.releasePointerCapture(H.pointerId);
      } catch {}
      if (i === "draw" && r.current) {
        const Z = r.current;
        if (Z.length >= 6) b(Xm(Z, c.source === "draw" ? c : null));
        else {
          const [w, j] = Z[0],
            tt = c.crossings.findIndex(
              (rt) => Math.hypot(rt.x - w, rt.y - j) < q * 3.2,
            );
          tt >= 0 && p(tt);
        }
        ((r.current = null), d(null));
      } else
        i === "edit" &&
          B.current >= 0 &&
          C.current &&
          (b(Xm(C.current, c, { close: !1 })), (B.current = null));
    },
    W = th,
    k = c.components.map((H) => H.display ?? eh(H.points)),
    L = k.map((H) => en(H, !0)),
    $ = c.components.map((H) => en(H.points, !0)),
    K = Math.max(
      0.06,
      Math.min(0.24, L[0].at(-1) / (c.crossingsCount * 6 + 6)),
    ),
    lt = (H, Z) => {
      if (H.comp !== Z) return null;
      if (c.components[Z].display) return H.arc;
      if (c.source !== "draw" && H.pointIndex !== void 0)
        return L[Z][H.pointIndex * W] ?? H.arc;
      const w = $[Z].at(-1) || 1;
      return (H.arc / w) * L[Z].at(-1);
    },
    F = (H) => {
      const Z = k[H],
        w = L[H],
        j = w.at(-1),
        tt = c.crossings
          .map((Rt) => lt(Rt.under, H))
          .filter((Rt) => Rt !== null),
        rt = Z.map((Rt, Gt) =>
          tt.some((x) => {
            const X = Math.abs(w[Gt] - x);
            return Math.min(X, j - X) < K;
          }),
        ),
        dt = rt.length;
      if (!rt.some(Boolean)) return [Qm(Z)];
      const bt = [];
      for (let Rt = 0; Rt < dt; Rt++)
        !rt[Rt] && rt[(Rt - 1 + dt) % dt] && bt.push(Rt);
      return bt
        .map((Rt) => {
          const Gt = [];
          let x = Rt;
          for (; !rt[x] && Gt.length <= dt;)
            (Gt.push(Z[x]), (x = (x + 1) % dt));
          return Gt.length >= 2 ? Qm(Gt, !1) : "";
        })
        .filter(Boolean);
    },
    P = (H) => {
      const Z = lh(H);
      if (!Z) return null;
      const w = [H.at(-1), ...Z, H[0]];
      return T.jsx("polyline", {
        points: w.map((j) => j.join(",")).join(" "),
        fill: "none",
        stroke: "rgba(80,200,255,0.4)",
        strokeWidth: q,
        strokeDasharray: `${q * 2.4} ${q * 2}`,
        pointerEvents: "none",
      });
    };
  return T.jsxs("section", {
    className: `diagram-panel ${y ? "expanded" : ""} mode-${i}`,
    children: [
      T.jsxs("header", {
        className: "diagram-header",
        children: [
          T.jsx("span", { className: "diagram-title", children: c.name }),
          T.jsx("span", { className: "diagram-spacer" }),
          ["view", "draw", "edit"].map((H) =>
            T.jsx(
              "button",
              {
                type: "button",
                className: `button small ${i === H ? "active" : ""}`,
                onClick: () => s(H),
                title:
                  H === "view"
                    ? "View crossings"
                    : H === "draw"
                      ? "Draw a new knot"
                      : "Drag points to edit",
                children: H === "view" ? "◉" : H === "draw" ? Pv : "✥",
              },
              H,
            ),
          ),
          T.jsx("button", {
            type: "button",
            className: "button small",
            onClick: v,
            title: "Expand / shrink",
            children: ty,
          }),
          T.jsx("button", {
            type: "button",
            className: "button small",
            onClick: g,
            title: "Hide diagram",
            children: cc,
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
        ref: h,
        className: "diagram-svg",
        viewBox: U.join(" "),
        preserveAspectRatio: "xMidYMid meet",
        onPointerDown: Q,
        onPointerMove: Y,
        onPointerUp: I,
        onPointerCancel: I,
        children: [
          T.jsx("rect", {
            x: U[0],
            y: U[1],
            width: U[2],
            height: U[3],
            fill: "transparent",
          }),
          c.components.flatMap((H, Z) =>
            F(Z).map((w, j) =>
              T.jsx(
                "path",
                {
                  d: w,
                  fill: "none",
                  stroke: "rgba(255,255,255,0.94)",
                  strokeWidth: q,
                  strokeLinejoin: "round",
                  strokeLinecap: "round",
                  pointerEvents: "none",
                },
                `${Z}-${j}`,
              ),
            ),
          ),
          i !== "edit"
            ? c.crossings.map((H, Z) =>
                T.jsx(
                  "circle",
                  {
                    cx: H.x,
                    cy: H.y,
                    r: q * 3.2,
                    fill: "transparent",
                    style: { cursor: "pointer" },
                    onClick: () => p(Z),
                    children: T.jsx("title", {
                      children: "Click to flip over / under",
                    }),
                  },
                  `hit-${Z}`,
                ),
              )
            : null,
          i === "edit" && S
            ? S.map((H, Z) =>
                T.jsx(
                  "circle",
                  {
                    cx: H[0],
                    cy: H[1],
                    r: q * 1.6,
                    fill: "rgba(80,180,255,0.7)",
                    pointerEvents: "none",
                  },
                  `pt-${Z}`,
                ),
              )
            : null,
          m
            ? T.jsxs(T.Fragment, {
                children: [
                  T.jsx("polyline", {
                    points: m.map((H) => H.join(",")).join(" "),
                    fill: "none",
                    stroke: "rgba(80,200,255,0.9)",
                    strokeWidth: q,
                    pointerEvents: "none",
                  }),
                  P(m),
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
  onChange: y,
  step: s = 0.1,
  min: v = -1 / 0,
  max: g = 1 / 0,
  format: b,
}) {
  const p = (S) => Math.max(v, Math.min(g, S)),
    h = (S) => {
      Number.isNaN(S) || y(p(S));
    },
    d = 10 ** (String(s).split(".")[1] || "").length,
    r = (S) => h(Math.round((i + S * s) * d) / d);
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
            value: b ? b(i) : String(Math.round(i * 1e3) / 1e3),
            onChange: (S) => h(parseFloat(S.target.value)),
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
const nh = (c, i) => Array(i).fill(c).join(" "),
  lc = (c, i = "") => ({
    name: `T(2,${c}) torus knot`,
    notation: i,
    braid: nh("1", c),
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
    braid: nh("1", c),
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
const uy = {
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
  iy = {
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
  cy = (c) => uy[c] ?? iy[c] ?? c,
  nc = (c) => c >= "0" && c <= "9",
  Eu = (c = "Keep typing…") => ({
    state: "incomplete",
    tokens: [],
    error: null,
    hint: c,
  }),
  Wl = (c) => ({ state: "invalid", tokens: [], error: c, hint: null }),
  oy = (c) => ({ state: "ok", tokens: c, error: null, hint: null });
function tn(c) {
  const i = Array.from(c ?? "", cy).join(""),
    y = [];
  let s = 0;
  const v = i.length,
    g = () => {
      for (; s < v && /\s/.test(i[s]);) s++;
    },
    b = () => {
      const h = s;
      for (; s < v && nc(i[s]);) s++;
      return s > h ? i.slice(h, s) : null;
    },
    p = (h) => {
      if (s >= v) return [1, "none"];
      if (i[s] === "'") return (s++, [-1, "done"]);
      if (i[s] !== "^" && i[s] !== "⁻" && i[s] !== "-") return [1, "none"];
      if (!h && i[s] === "-" && s + 1 < v && nc(i[s + 1])) return [1, "none"];
      (s++, s < v && i[s] === "{" && s++);
      let m = 1;
      if (
        (s < v &&
          (i[s] === "-" || i[s] === "+") &&
          ((m = i[s] === "-" ? -1 : 1), s++),
        s >= v)
      )
        return [m, "incomplete"];
      const d = b();
      return d === null
        ? [m, "invalid"]
        : (s < v && i[s] === "}" && s++,
          [m * (Number(d) === 1 ? 1 : -1), "done"]);
    };
  for (; g(), !(s >= v);) {
    const h = i[s];
    if (h === "σ" || h === "Σ") {
      (s++, g());
      const m = b();
      if (m === null)
        return s >= v
          ? Eu("Need a generator index after σ")
          : Wl(`Unexpected “${i[s]}” after σ`);
      const [d, r] = p(!0);
      if (r === "incomplete") return Eu("Need the exponent after ^");
      if (r === "invalid") return Wl("Invalid exponent");
      const S = Number(m);
      if (S < 1) return Wl("Generator indices start at 1");
      y.push({ index: S, sign: d });
      continue;
    }
    if (nc(h) || h === "-" || h === "+") {
      let m = 1;
      if (h === "-" || h === "+") {
        if (((m = h === "-" ? -1 : 1), s++, s >= v))
          return Eu("Need a generator index");
        if (!nc(i[s])) return Wl(`Unexpected “${i[s]}” after ${h}`);
      }
      const d = b();
      if (d === null) return Wl("Expected a generator index");
      const [r, S] = p();
      if (S === "incomplete") return Eu("Need the exponent after ^");
      if (S === "invalid") return Wl("Invalid exponent");
      const z = Number(d);
      if (z < 1) return Wl("Generator indices start at 1");
      y.push({ index: z, sign: m * r });
      continue;
    }
    return Wl(`Unknown symbol “${h}” — use e.g. “1 -2 1 -2”`);
  }
  return y.length ? oy(y) : Eu("Type a braid word, e.g. 1 1 1");
}
function ah(c) {
  return c.map((i) => (i.sign > 0 ? `${i.index}` : `-${i.index}`)).join(" ");
}
const Ws = Math.PI * 2;
function _n(c, i = "Braid") {
  const y = c.length ? Math.max(...c.map((Y) => Y.index)) + 1 : 1,
    s = c.length,
    v = 1.45,
    g = 0.62,
    b = (Y) => v + ((y - 1) / 2 - Y) * g,
    p = (Y) => (Ws * (Y + 0.5)) / Math.max(1, s),
    h = Math.min(900, Math.max(360, s * 120)),
    m = Ws / h,
    d = Math.min(0.34, (Ws / Math.max(1, s)) * 0.35),
    r = Array.from({ length: y }, (Y, I) => I),
    S = Array.from({ length: y }, () => []),
    z = [];
  c.forEach((Y, I) => {
    const W = Y.index - 1,
      k = W + 1,
      L = r[W],
      $ = r[k],
      K = Y.sign > 0 ? L : $,
      lt = p(I),
      F = b(W),
      P = b(k);
    (S[L].push({ theta: lt, from: F, to: P, k: I, over: L === K }),
      S[$].push({ theta: lt, from: P, to: F, k: I, over: $ === K }),
      z.push({ theta: lt, r: (F + P) / 2, sign: Y.sign }),
      ([r[W], r[k]] = [r[k], r[W]]));
  });
  const C = [];
  for (let Y = 0; Y < y; Y++) {
    const I = S[Y],
      W = [];
    for (let k = 0; k < h; k++) {
      const L = k * m;
      let $ = b(Y);
      for (const K of I) {
        if (L < K.theta - d) break;
        if (L <= K.theta + d) {
          const lt = (L - (K.theta - d)) / (2 * d),
            F = lt * lt * (3 - 2 * lt);
          $ = K.from + (K.to - K.from) * F;
          break;
        }
        $ = K.to;
      }
      W.push([$ * Math.cos(L), $ * Math.sin(L)]);
    }
    C.push(W);
  }
  const B = Array.from({ length: y }, (Y, I) => I);
  for (let Y = 0; Y < y; Y++) B[r[Y]] = Y;
  const U = [],
    q = new Map(),
    J = new Set();
  for (let Y = 0; Y < y; Y++) {
    if (J.has(Y)) continue;
    const I = [],
      W = [];
    let k = Y;
    do {
      J.add(k);
      const K = I.length;
      I.push(...C[k]);
      for (const lt of S[k])
        W.push({
          k: lt.k,
          pointIndex: K + (Math.round(lt.theta / m) % h),
          over: lt.over,
        });
      k = B[k];
    } while (k !== Y && !J.has(k));
    const L = U.length;
    U.push({ points: I });
    const $ = en(I, !0);
    for (const K of W) {
      const lt = q.get(K.k) ?? {},
        F = K.over ? "over" : "under";
      ((lt[F] = {
        comp: L,
        arc: $[K.pointIndex] ?? 0,
        pointIndex: K.pointIndex,
      }),
        q.set(K.k, lt));
    }
  }
  const Q = z.map((Y, I) => {
    const W = q.get(I) ?? {};
    return {
      x: Y.r * Math.cos(Y.theta),
      y: Y.r * Math.sin(Y.theta),
      sign: Y.sign,
      over: W.over ?? { comp: 0, arc: 0, pointIndex: 0 },
      under: W.under ?? { comp: 0, arc: 0, pointIndex: 0 },
    };
  });
  return {
    name: i,
    source: "braid",
    braid: ah(c),
    strands: y,
    crossingsCount: s,
    components: U,
    crossings: Q,
  };
}
function sy({ braid: c }) {
  const i = ht.useMemo(() => {
      const m = tn(c);
      return _n(m.tokens, "thumb");
    }, [c]),
    y = i.components.flatMap((m) => m.points),
    s = y.map((m) => m[0]),
    v = y.map((m) => m[1]),
    g = Math.min(...s) - 0.4,
    b = Math.max(...s) + 0.4,
    p = Math.min(...v) - 0.4,
    h = Math.max(...v) + 0.4;
  return T.jsx("svg", {
    viewBox: `${g} ${p} ${b - g} ${h - p}`,
    preserveAspectRatio: "xMidYMid meet",
    children: i.components.map((m, d) =>
      T.jsx(
        "path",
        {
          d:
            m.points
              .map((r, S) => `${S ? "L" : "M"} ${r[0]} ${r[1]}`)
              .join(" ") + " Z",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 0.08,
          strokeLinejoin: "round",
        },
        d,
      ),
    ),
  });
}
function fy({ open: c, current: i, onPreset: y, onClose: s }) {
  const [v, g] = ht.useState(""),
    b = Ta.filter((h) =>
      `${h.name} ${h.notation} ${h.braid} ${h.note}`
        .toLowerCase()
        .includes(v.toLowerCase()),
    ),
    p = [...new Set(b.map((h) => h.group))];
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
                          value: v,
                          onChange: (h) => g(h.target.value),
                          placeholder: "Search knots, braid words…",
                          spellCheck: !1,
                        }),
                        T.jsx("span", {
                          className: "presets-search-icon",
                          children: ey,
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
                        children: cc,
                      }),
                    }),
                  ],
                }),
                T.jsxs("div", {
                  className: "presets-list",
                  children: [
                    p.map((h) =>
                      T.jsxs(
                        "div",
                        {
                          children: [
                            T.jsx("h2", { children: h }),
                            b
                              .filter((m) => m.group === h)
                              .map((m, d) =>
                                T.jsxs(
                                  "button",
                                  {
                                    type: "button",
                                    className: `preset ${i === m.name ? "current" : ""}`,
                                    onClick: () => y(m),
                                    children: [
                                      T.jsx("span", {
                                        className: "preset-thumb",
                                        children: T.jsx(sy, { braid: m.braid }),
                                      }),
                                      T.jsxs("span", {
                                        className: "preset-content",
                                        children: [
                                          T.jsxs("span", {
                                            className: "preset-name",
                                            children: [
                                              m.name,
                                              " ",
                                              T.jsx("span", {
                                                className: "preset-notation",
                                                children: m.notation,
                                              }),
                                            ],
                                          }),
                                          T.jsxs("span", {
                                            className: "preset-formula",
                                            children: [
                                              "β = ",
                                              m.braid || "(empty)",
                                            ],
                                          }),
                                          T.jsx("span", {
                                            className: "preset-note",
                                            children: m.note,
                                          }),
                                          m.details?.map((r, S) =>
                                            T.jsx(
                                              "span",
                                              {
                                                className: "preset-detail",
                                                children: r,
                                              },
                                              S,
                                            ),
                                          ),
                                        ],
                                      }),
                                    ],
                                  },
                                  `${h}-${d}`,
                                ),
                              ),
                          ],
                        },
                        h,
                      ),
                    ),
                    b.length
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
const uh = Math.PI * 2,
  Zm = Math.PI,
  Km = 0.05,
  ih = (c) => {
    const i = Math.atan2(c[1], c[0]);
    return i < 0 ? i + uh : i;
  },
  ry = (c, i) => `${Math.round(c * 1e6)},${Math.round(i * 1e6)}`;
function dy(c, i, y) {
  const s = i[0] - c[0],
    v = i[1] - c[1],
    g = s * s + v * v;
  if (g === 0) return { t: 0, dist: Math.hypot(y[0] - c[0], y[1] - c[1]) };
  let b = ((y[0] - c[0]) * s + (y[1] - c[1]) * v) / g;
  return (
    (b = Math.max(0, Math.min(1, b))),
    { t: b, dist: Math.hypot(y[0] - (c[0] + s * b), y[1] - (c[1] + v * b)) }
  );
}
function my(c, i) {
  const y = new Map(),
    s = [],
    v = (r, S) => {
      const z = ry(r, S);
      let C = y.get(z);
      return (
        C ||
          ((C = {
            id: s.length,
            x: r,
            y: S,
            crossing: !1,
            out: [],
            incident: [],
          }),
          y.set(z, C),
          s.push(C)),
        C
      );
    },
    g = [],
    b = (r, S, z) => {
      if (r.id === S.id) return;
      const C = { id: g.length, v0: r, v1: S, comp: z };
      (g.push(C), r.incident.push(C), S.incident.push(C));
    },
    p = c.map(() => []),
    h = i.map(() => -1),
    m = (r, S) => {
      const z = c[r],
        C = z.length;
      return [z[S], z[(S + 1) % C]];
    },
    d = (r, S, z, C) => {
      if (r !== z) return !1;
      const B = c[r].length,
        U = Math.abs(S - C);
      return Math.min(U, B - U) < 2;
    };
  i.forEach((r, S) => {
    const z = r.over,
      C = r.under;
    if (z && C && Number.isInteger(z.comp) && Number.isInteger(C.comp)) {
      let q = !1;
      for (const J of [-1, 0, 1])
        for (const Q of [-1, 0, 1]) {
          if (q) break;
          const Y = z.pointIndex + J,
            I = C.pointIndex + Q;
          if (Y < 0 || I < 0 || d(z.comp, Y, C.comp, I)) continue;
          const [W, k] = m(z.comp, Y % c[z.comp].length),
            [L, $] = m(C.comp, I % c[C.comp].length),
            K = ef(W, k, L, $);
          K &&
            (Math.hypot(K.x - r.x, K.y - r.y) > 0.1 ||
              (p[z.comp].push({ seg: Y % c[z.comp].length, t: K.t, cross: S }),
              p[C.comp].push({ seg: I % c[C.comp].length, t: K.u, cross: S }),
              (q = !0)));
        }
      if (q) return;
    }
    const B = [];
    for (let q = 0; q < c.length; q++) {
      const J = c[q],
        Q = J.length;
      for (let Y = 0; Y < Q; Y++)
        dy(J[Y], J[(Y + 1) % Q], [r.x, r.y]).dist <= Km &&
          B.push({ ci: q, s: Y });
    }
    let U = null;
    for (let q = 0; q < B.length; q++)
      for (let J = q + 1; J < B.length; J++) {
        const Q = B[q],
          Y = B[J];
        if (d(Q.ci, Q.s, Y.ci, Y.s)) continue;
        const [I, W] = m(Q.ci, Q.s),
          [k, L] = m(Y.ci, Y.s),
          $ = ef(I, W, k, L);
        if (!$) continue;
        const K = Math.hypot($.x - r.x, $.y - r.y);
        K > Km || ((!U || K < U.d) && (U = { d: K, p: Q, q: Y, hit: $ }));
      }
    U &&
      (p[U.p.ci].push({ seg: U.p.s, t: U.hit.t, cross: S }),
      p[U.q.ci].push({ seg: U.q.s, t: U.hit.u, cross: S }));
  });
  for (const r of p) r.sort((S, z) => S.seg - z.seg || S.t - z.t);
  for (let r = 0; r < c.length; r++) {
    const S = c[r],
      z = S.length,
      C = p[r];
    let B = 0;
    const U = [];
    for (let q = 0; q < z; q++)
      for (U.push(v(S[q][0], S[q][1])); B < C.length && C[B].seg === q;) {
        const J = C[B];
        let Q;
        if (J.cross >= 0 && h[J.cross] >= 0) Q = s[h[J.cross]];
        else {
          const Y = J.t,
            I = S[q],
            W = S[(q + 1) % z];
          Q = v(I[0] + (W[0] - I[0]) * Y, I[1] + (W[1] - I[1]) * Y);
        }
        (J.cross >= 0 && h[J.cross] < 0 && (h[J.cross] = Q.id), U.push(Q), B++);
      }
    for (let q = 0; q < U.length; q++) b(U[q], U[(q + 1) % U.length], r);
  }
  for (let r = 0; r < i.length; r++) {
    if (h[r] >= 0) {
      s[h[r]].crossing = !0;
      continue;
    }
    const S = i[r];
    let z = null,
      C = 0.06;
    for (const B of s) {
      const U = Math.hypot(B.x - S.x, B.y - S.y);
      U < C && ((C = U), (z = B));
    }
    z && ((z.crossing = !0), (h[r] = z.id));
  }
  for (const r of s) {
    for (const S of r.incident) {
      const z = S.v0 === r ? S.v1 : S.v0;
      r.out.push({
        edge: S,
        to: z,
        angle: ih([z.x - r.x, z.y - r.y]),
        dir: S.v0 === r ? 1 : -1,
        rev: null,
      });
    }
    r.out.sort((S, z) => S.angle - z.angle);
  }
  for (const r of s)
    for (const S of r.out)
      S.rev = S.to.out.find((z) => z.edge === S.edge && z.to === r) ?? null;
  return { vertices: s, edges: g, crossVertex: h };
}
function hy(c) {
  const { vertices: i } = c,
    y = new Set(),
    s = [];
  for (const v of i)
    for (const g of v.out) {
      const b = `${g.edge.id}>${g.to.id}`;
      if (y.has(b)) continue;
      const p = [];
      let h = g;
      for (; h;) {
        const m = `${h.edge.id}>${h.to.id}`;
        if (y.has(m)) break;
        (y.add(m), p.push(h));
        const d = h.to,
          r = h.edge.v0 === d ? h.edge.v1 : h.edge.v0,
          S = ih([r.x - d.x, r.y - d.y]);
        let z = null;
        for (const C of d.out)
          C.angle < S - 1e-9 && (!z || C.angle > z.angle) && (z = C);
        (z || (z = d.out[d.out.length - 1]), (h = z));
      }
      p.length && s.push(p);
    }
  return s;
}
function gy(c) {
  if (c.out.length !== 4) return null;
  const i = c.out.map((v) => v.angle),
    y = new Set(),
    s = [];
  for (let v = 0; v < 4; v++) {
    if (y.has(v)) continue;
    let g = -1,
      b = 1 / 0;
    for (let p = v + 1; p < 4; p++) {
      if (y.has(p)) continue;
      let h = Math.abs(i[v] - i[p]);
      h > Zm && (h = uh - h);
      const m = Math.abs(h - Zm);
      m < b && ((b = m), (g = p));
    }
    if (g < 0 || b > 0.5) return null;
    (y.add(v), y.add(g), s.push([v, g]));
  }
  return s;
}
function vy(c, i) {
  const y = new Map(),
    s = Array.isArray(i.crossings) ? i.crossings : [],
    v = (g) => {
      const b = i.components[g.comp];
      if (!b) return null;
      const p = b.display ?? b.points,
        h = p.length,
        m = p[g.pointIndex % h],
        d = p[(g.pointIndex + 1) % h];
      return Math.atan2(d[1] - m[1], d[0] - m[0]);
    };
  for (let g = 0; g < s.length; g++) {
    const b = c.crossVertex[g],
      p = s[g];
    if (b < 0 || !p.over || !p.under) return null;
    const h = v(p.over),
      m = v(p.under);
    if (h === null || m === null) return null;
    const d = Math.sin(h - m);
    if (Math.abs(d) < 1e-9) return null;
    y.set(b, d > 0 ? 1 : -1);
  }
  return y;
}
function yy(c) {
  const { vertices: i } = c,
    y = new Map();
  for (const b of i) {
    if (!b.crossing) continue;
    const p = gy(b);
    if (!p) return null;
    y.set(
      b.id,
      p.map(([h, m]) => {
        const d = [b.out[h], b.out[m]];
        return {
          arrival: d.find((r) => r.dir === -1),
          departure: d.find((r) => r.dir === 1),
        };
      }),
    );
  }
  if (!y.size) return 0;
  const s = (b, p) => {
      const h = y.get(b),
        m = h.find((r) => r.arrival.edge === p || r.departure.edge === p);
      return h.find((r) => r !== m).departure;
    },
    v = new Set();
  let g = 0;
  for (const [b, p] of y)
    for (const { arrival: h } of p) {
      const m = `${b}:${h.edge.id}`;
      if (v.has(m)) continue;
      g++;
      let d = b,
        r = h.edge,
        S = 0;
      for (; !v.has(`${d}:${r.id}`);) {
        if (S++ > 1e6) return null;
        v.add(`${d}:${r.id}`);
        const z = s(d, r);
        let C = z.to,
          B = z.edge;
        for (; !C.crossing;) {
          const U = C.incident.find((q) => q !== B);
          if (!U) return null;
          ((B = U), (C = U.v0 === C ? U.v1 : U.v0));
        }
        ((d = C.id), (r = B));
      }
    }
  return g;
}
function py(c) {
  const i = c.length;
  if (i === 0) return 1;
  const y = c.map((g) => [...g]);
  let s = 1,
    v = 1;
  for (let g = 0; g < i - 1; g++) {
    if (y[g][g] === 0) {
      let b = -1;
      for (let p = g + 1; p < i; p++)
        if (y[p][g] !== 0) {
          b = p;
          break;
        }
      if (b === -1) return 0;
      (([y[g], y[b]] = [y[b], y[g]]), (s = -s));
    }
    for (let b = g + 1; b < i; b++)
      for (let p = g + 1; p < i; p++)
        y[b][p] = (y[b][p] * y[g][g] - y[b][g] * y[g][p]) / v;
    v = y[g][g];
  }
  return s * y[i - 1][i - 1];
}
function by(c) {
  const i = c.length;
  if (i === 0) return 0;
  const y = Array.from({ length: i }, () => Array(i).fill(0));
  for (let v = 0; v < i; v++) {
    let g = 0;
    for (const b of c[v].crossings) {
      let p = 0;
      for (let h = 0; h < i; h++) h !== v && c[h].crossings.has(b) && p++;
      p > 0 && g++;
    }
    y[v][v] = g;
    for (let b = v + 1; b < i; b++) {
      let p = 0;
      for (const h of c[v].crossings) c[b].crossings.has(h) && p++;
      y[v][b] = y[b][v] = -p;
    }
  }
  const s = [];
  for (let v = 0; v < i; v++) {
    const g = y
      .filter((b, p) => p !== v)
      .map((b) => b.filter((p, h) => h !== v));
    s.push(Math.abs(py(g)));
  }
  return s.every((v) => v === s[0]) ? s[0] : null;
}
function Sy(c) {
  const i = Array.isArray(c.crossings) ? c.crossings : [];
  if (!i.length) return !0;
  const y = c.components.map(() => []);
  for (const s of i)
    for (const [v, g] of [
      [s.over, !0],
      [s.under, !1],
    ])
      !v ||
        !Number.isInteger(v.comp) ||
        v.comp < 0 ||
        v.comp >= y.length ||
        y[v.comp].push({ at: v.pointIndex, isOver: g });
  for (const s of y)
    if (!(s.length < 2)) {
      s.sort((v, g) => v.at - g.at);
      for (let v = 0; v < s.length; v++)
        if (s[(v + 1) % s.length].isOver === s[v].isOver) return !1;
    }
  return !0;
}
function Ey(c) {
  const i = c.components.map((U) => U.display ?? U.points),
    y = Array.isArray(c.crossings) ? c.crossings : [],
    s = my(i, y),
    v = hy(s),
    g = vy(s, c),
    b = [];
  let p = 0;
  if (g) for (const U of g.values()) p += U;
  else b.push("degenerate crossing geometry — signs unavailable");
  const h = i.map(() => Array(i.length).fill(0));
  g &&
    y.forEach((U, q) => {
      const J = s.crossVertex[q];
      if (J < 0) return;
      const Q = U.over?.comp,
        Y = U.under?.comp;
      if (
        !Number.isInteger(Q) ||
        !Number.isInteger(Y) ||
        Q === Y ||
        Q < 0 ||
        Y < 0 ||
        Q >= i.length ||
        Y >= i.length
      )
        return;
      const I = g.get(J) ?? 0;
      ((h[Q][Y] += I / 2), (h[Y][Q] += I / 2));
    });
  const m = new Map();
  v.forEach((U, q) => {
    for (const J of U) {
      const Q = m.get(J.edge.id);
      Q ? Q.push(q) : m.set(J.edge.id, [q]);
    }
  });
  const d = Array(v.length).fill(-1);
  for (let U = 0; U < v.length; U++) {
    if (d[U] !== -1) continue;
    d[U] = 0;
    const q = [U];
    for (; q.length;) {
      const J = q.pop();
      for (const Q of v[J]) {
        const Y = m.get(Q.edge.id);
        if (Y)
          for (const I of Y)
            I !== J && d[I] === -1 && ((d[I] = 1 - d[J]), q.push(I));
      }
    }
  }
  const r = y.length,
    S = i.length > 1;
  let z = null;
  if (S) r > 0 && b.push("link — determinant not computed");
  else if (r === 0) z = 1;
  else if (!Sy(c)) b.push("non-alternating diagram — determinant not computed");
  else {
    const U = (Y) =>
        v
          .map((I, W) => ({ fi: W, boundary: I }))
          .filter((I) => d[I.fi] === Y)
          .map((I) => {
            const W = new Set();
            for (const k of I.boundary) k.to.crossing && W.add(k.to.id);
            return { crossings: W };
          }),
      q = U(0),
      J = U(1),
      Q = q.length <= J.length ? q : J;
    ((z = by(Q)),
      z === null && b.push("Tait graph degenerate — determinant uncertain"));
  }
  const C = r === 0 ? i.length : g ? yy(s) : null;
  let B = null;
  if (typeof C == "number" && !S) {
    const U = (1 - (C - r)) / 2;
    Number.isInteger(U) && U >= 0
      ? (B = U)
      : b.push("Seifert surface genus not integral — check diagram");
  }
  return {
    components: i.length,
    crossings: r,
    writhe: p,
    determinant: z,
    seifertCircles: C,
    genus: B,
    linkings: h.map((U) => U.map((q) => (Number.isInteger(q) ? q : null))),
    notes: b,
  };
}
const Jm = (c) => {
  try {
    const i = tn(c);
    return i.state === "ok" ? ah(i.tokens) : null;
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
function Ty({ open: c, knot: i, braidText: y, source: s, onClose: v }) {
  const g = ht.useMemo(() => {
      if (!c) return null;
      try {
        return Ey(i);
      } catch {
        return { failed: !0 };
      }
    }, [c, i]),
    b = ht.useMemo(() => {
      if (!c || s === "draw" || s === "gauss") return null;
      const h = Jm(y);
      return h ? (Ta.find((m) => Jm(m.braid) === h) ?? null) : null;
    }, [c, y, s]);
  if (!c) return null;
  if (g.failed)
    return T.jsxs(T.Fragment, {
      children: [
        T.jsx("div", { className: "presets-overlay", onClick: v }),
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
                      onClick: v,
                      title: "Close",
                      children: cc,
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
  const p = g.components > 1;
  return T.jsxs(T.Fragment, {
    children: [
      T.jsx("div", { className: "presets-overlay", onClick: v }),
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
                    onClick: v,
                    title: "Close",
                    children: cc,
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
                        b ? ` · library entry: ${b.name}` : "",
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
                    p
                      ? T.jsxs("div", {
                          className: "props-linking",
                          children: [
                            T.jsx("span", {
                              className: "props-stat-label",
                              children: "Linking numbers",
                            }),
                            T.jsx("table", {
                              children: T.jsx("tbody", {
                                children: g.linkings.map((h, m) =>
                                  T.jsx(
                                    "tr",
                                    {
                                      children: h.map((d, r) =>
                                        T.jsx(
                                          "td",
                                          {
                                            children:
                                              m === r
                                                ? "·"
                                                : d === null
                                                  ? "?"
                                                  : d,
                                          },
                                          r,
                                        ),
                                      ),
                                    },
                                    m,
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
                          children: g.notes.map((h, m) =>
                            T.jsx("li", { children: h }, m),
                          ),
                        })
                      : null,
                  ],
                }),
                b
                  ? T.jsxs("div", {
                      className: "props-section",
                      children: [
                        T.jsx("h2", { children: "Library notes" }),
                        T.jsx("p", {
                          className: "preset-note props-note",
                          children: b.note,
                        }),
                        b.details?.map((h, m) =>
                          T.jsx(
                            "p",
                            { className: "props-detail", children: h },
                            m,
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
function ac({ label: c, value: i, options: y, onChange: s }) {
  return T.jsxs("label", {
    className: "select-label",
    children: [
      T.jsx("span", { children: c }),
      T.jsx("select", {
        value: i,
        onChange: (v) => s(v.target.value),
        children: y.map((v) => {
          const g = typeof v == "string" ? v : v.value,
            b = typeof v == "string" ? v : v.label;
          return T.jsx("option", { value: g, children: b }, g);
        }),
      }),
    ],
  });
}
const Ay = 0.46,
  xy = 0.618033988749895,
  Fm = (c, i, y) => {
    const s = Math.floor(c * 6),
      v = c * 6 - s,
      g = y * (1 - i),
      b = y * (1 - v * i),
      p = y * (1 - (1 - v) * i);
    return [
      [y, p, g],
      [b, y, g],
      [g, y, p],
      [g, b, y],
      [p, g, y],
      [y, g, b],
    ][s % 6];
  },
  $m = (c, i, y) => [
    c[0] + (i[0] - c[0]) * y,
    c[1] + (i[1] - c[1]) * y,
    c[2] + (i[2] - c[2]) * y,
  ],
  Ny = (c, i, y) => {
    const s = Math.max(c, i, y),
      v = s - Math.min(c, i, y);
    let g = 0;
    return (
      v > 1e-12 &&
        (s === c
          ? (g = (i - y) / v)
          : s === i
            ? (g = (y - c) / v + 2)
            : (g = (c - i) / v + 4),
        g < 0 && (g += 6),
        (g /= 6)),
      [g, s > 0 ? v / s : 0, s]
    );
  },
  My = [
    { value: "none", label: "Off" },
    { value: "crossing", label: "Crossing sign" },
    { value: "component", label: "Component" },
    { value: "arc", label: "Arc position" },
  ];
function _y(
  c,
  { colorBy: i = "none", color: y = [0.35, 0.72, 1], sampleStep: s = 0.1 } = {},
) {
  if (i === "none") return null;
  const [v, g, b] = Ny(...y),
    p = [];
  for (let h = 0; h < c.components.length; h++) {
    const m = c.components[h].points;
    if (m.length < 3) continue;
    const d = c.components[h].display ?? m,
      r = Pm(d, s),
      S = en(r, !0),
      z = S.at(-1) || 1,
      C = c.crossings.filter((B) => B.over.comp === h || B.under.comp === h);
    p.push(
      r.map((B, U) => {
        const q = S[U];
        if (i === "component") return Fm((v + h * xy) % 1, g, b);
        if (i === "arc") return Fm((q / z + h * 0.11) % 1, 0.8, 1);
        let J = 0;
        for (const Y of C)
          for (const [I, W] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const k = Y[I];
            if (k.comp !== h) continue;
            const L = Math.abs(q - k.arc),
              $ = Math.min(L, z - L);
            J += W * Math.exp(-0.5 * ($ / Ay) ** 2);
          }
        const Q = Math.max(-1, Math.min(1, J));
        return Q >= 0 ? $m(y, [1, 0.42, 0.22], Q) : $m(y, [0.25, 0.62, 1], -Q);
      }),
    );
  }
  return p;
}
const Ps = ["simple", "advanced", "full", "empty"],
  zy = [
    [0.35, 0.72, 1],
    [0.75, 0.45, 1],
    [0.35, 0.95, 0.7],
    [1, 0.62, 0.35],
  ],
  Ry = ["ads", "gouraud", "unlit", "normal", "cel", "glass", "pbr"],
  Cy = ["perspective", "orthographic"];
function Oy({
  braidText: c,
  parse: i,
  knot: y,
  source: s,
  wordStale: v,
  inputMode: g,
  options: b,
  setOption: p,
  onBraidChange: h,
  onToggleNotation: m,
  onPreset: d,
  onDraw: r,
  onFlip: S,
  onAmbiance: z,
  cameraRef: C,
}) {
  const {
      density: B,
      readable: U,
      spin: q,
      showDiagram: J,
      expanded: Q,
      mode: Y,
      height: I,
      radius: W,
      color: k,
      showPresets: L,
    } = b,
    $ = B === "advanced" || B === "full",
    K = B !== "empty",
    lt = J && K,
    [F, P] = ht.useState(!1),
    H = y.components?.length ?? 1,
    Z = () => p("density", Ps[(Ps.indexOf(B) + 1) % Ps.length]),
    w = () => {
      const j = C.current;
      j &&
        ((j.yaw = 1),
        (j.pitch = 0.25),
        (j.distance = 7.5),
        (j.fov = 48),
        (j.projection = "perspective"));
    };
  return (
    ht.useEffect(() => {
      const j = (tt) => {
        if (tt.target?.tagName !== "INPUT") {
          if (
            (tt.key === "Escape" && (p("showPresets", !1), P(!1)),
            tt.ctrlKey && (tt.key === "ArrowLeft" || tt.key === "ArrowRight"))
          ) {
            tt.preventDefault();
            const rt = Ta.findIndex((bt) => bt.name === y.name),
              dt = Math.min(
                Ta.length - 1,
                Math.max(
                  0,
                  (rt < 0 ? 0 : rt) + (tt.key === "ArrowRight" ? 1 : -1),
                ),
              );
            d(Ta[dt]);
          }
          tt.key === "h" && Z();
        }
      };
      return (
        window.addEventListener("keydown", j),
        () => window.removeEventListener("keydown", j)
      );
    }, [y.name, d, p, B]),
    T.jsxs(T.Fragment, {
      children: [
        T.jsx(fy, {
          open: L,
          current: y.name,
          onPreset: d,
          onClose: () => p("showPresets", !1),
        }),
        T.jsx(Ty, {
          open: F,
          knot: y,
          braidText: c,
          source: s,
          onClose: () => P(!1),
        }),
        T.jsxs("main", {
          className: `ui ${U ? "readable" : ""} ${lt ? "has-diagram" : ""}`,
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
                        onClick: Z,
                        title: "UI density (H)",
                        children: Zv,
                      }),
                      K
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: () => p("spin", !q),
                            title: q ? "Stop rotation" : "Auto-rotate",
                            children: q ? Jv : Kv,
                          })
                        : null,
                      K
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: w,
                            title: "Reset camera",
                            children: Iv,
                          })
                        : null,
                      K
                        ? T.jsx("button", {
                            type: "button",
                            className: `button ${J ? "active" : ""}`,
                            onClick: () => p("showDiagram", !J),
                            title: "Toggle diagram panel",
                            children: Wv,
                          })
                        : null,
                      $
                        ? T.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: () => p("readable", !U),
                            title: "Readable controls",
                            children: U ? $v : kv,
                          })
                        : null,
                    ],
                  }),
                }),
                K
                  ? T.jsx(Lv, {
                      text: c,
                      parse: i,
                      knot: y,
                      source: s,
                      wordStale: v,
                      inputMode: g,
                      onChange: h,
                      onToggleNotation: m,
                    })
                  : null,
              ],
            }),
            T.jsxs("div", {
              className: "ui-row ui-row-middle",
              children: [
                T.jsx("aside", {
                  className: "controls-full",
                  children: $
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
                                children: zy.map((j, tt) =>
                                  T.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      className: `swatch ${k.join(",") === j.join(",") ? "active" : ""}`,
                                      style: {
                                        background: `rgb(${j.map((rt) => Math.round(rt * 255)).join(",")})`,
                                      },
                                      onClick: () => p("color", j),
                                      title: "Tube color",
                                    },
                                    tt,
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
                                value: b.ambiance,
                                options: Av.map((j) => ({
                                  value: j,
                                  label: Au[j]?.label || j,
                                })),
                                onChange: z,
                              }),
                              T.jsx(ac, {
                                label: "Shading",
                                value: b.shading,
                                options: Ry,
                                onChange: (j) => p("shading", j),
                              }),
                              T.jsx(ac, {
                                label: "Color by",
                                value: b.colorBy ?? "component",
                                options: My,
                                onChange: (j) => p("colorBy", j),
                              }),
                              T.jsx(ac, {
                                label: "Projection",
                                value: b.projection,
                                options: Cy,
                                onChange: (j) => p("projection", j),
                              }),
                              T.jsx(se, {
                                label: "FOV",
                                value: b.fov,
                                step: 1,
                                min: 10,
                                max: 120,
                                onChange: (j) => p("fov", j),
                              }),
                              T.jsx(se, {
                                label: "Supersampling",
                                value: b.supersampling,
                                step: 0.5,
                                min: 1,
                                max: 3,
                                onChange: (j) => p("supersampling", j),
                              }),
                              T.jsx(se, {
                                label: "Detail",
                                value: b.detail ?? 24,
                                step: 2,
                                min: 6,
                                max: 64,
                                onChange: (j) => p("detail", Math.round(j)),
                              }),
                            ],
                          }),
                        ],
                      })
                    : null,
                }),
                $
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
                              value: b.ambient,
                              step: 0.05,
                              min: 0,
                              max: 1,
                              onChange: (j) => p("ambient", j),
                            }),
                            T.jsx(se, {
                              label: "Specular",
                              value: b.specular,
                              step: 0.05,
                              min: 0,
                              max: 1.5,
                              onChange: (j) => p("specular", j),
                            }),
                            T.jsx(se, {
                              label: "Shininess",
                              value: b.shininess,
                              step: 1,
                              min: 1,
                              max: 128,
                              onChange: (j) => p("shininess", j),
                            }),
                            T.jsx(se, {
                              label: "Metalness",
                              value: b.metalness ?? 0,
                              step: 0.05,
                              min: 0,
                              max: 1,
                              onChange: (j) => p("metalness", j),
                            }),
                            T.jsx(se, {
                              label: "Roughness",
                              value: b.roughness ?? 0.85,
                              step: 0.05,
                              min: 0.05,
                              max: 1,
                              onChange: (j) => p("roughness", j),
                            }),
                            T.jsx(Gm, {
                              label: "Wireframe",
                              name: "wireframe",
                              value: b.wireframe,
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
                            T.jsx(Gm, {
                              label: "Bloom",
                              name: "bloom",
                              value: b.bloom,
                              onChange: p,
                            }),
                            T.jsx(se, {
                              label: "Strength",
                              value: b.glowStrength ?? 1,
                              step: 0.1,
                              min: 0,
                              max: 3,
                              onChange: (j) => p("glowStrength", j),
                            }),
                            T.jsx(se, {
                              label: "Threshold",
                              value: b.glowThreshold ?? 0.8,
                              step: 0.05,
                              min: 0,
                              max: 2,
                              onChange: (j) => p("glowThreshold", j),
                            }),
                            T.jsx(se, {
                              label: "Blur",
                              value: b.glowBlur ?? 2,
                              step: 0.5,
                              min: 0,
                              max: 8,
                              onChange: (j) => p("glowBlur", j),
                            }),
                            T.jsx(se, {
                              label: "Exposure",
                              value: b.exposure ?? 1,
                              step: 0.05,
                              min: 0.2,
                              max: 3,
                              onChange: (j) => p("exposure", j),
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
                K
                  ? T.jsx("button", {
                      type: "button",
                      className: "preset-button button",
                      onClick: () => p("showPresets", !0),
                      title: "Knot library",
                      children: Fv,
                    })
                  : null,
                K
                  ? T.jsx("button", {
                      type: "button",
                      className: "preset-button button props-button",
                      onClick: () => P(!0),
                      title: "Knot properties",
                      children: ly,
                    })
                  : null,
                K
                  ? T.jsxs("div", {
                      className: "status",
                      children: [
                        y.name,
                        " · ",
                        y.strands,
                        " ",
                        s === "gauss"
                          ? y.strands === 1
                            ? "component"
                            : "components"
                          : y.strands === 1
                            ? "strand"
                            : "strands",
                        H !== y.strands
                          ? T.jsxs(T.Fragment, {
                              children: [
                                " · ",
                                H,
                                " ",
                                H === 1 ? "component" : "components",
                              ],
                            })
                          : null,
                        " ",
                        "· ",
                        y.crossingsCount,
                        " ",
                        y.crossingsCount === 1 ? "crossing" : "crossings",
                        T.jsx("span", {
                          className: "status-hint",
                          children:
                            "drag to rotate · scroll to zoom · click crossings to flip",
                        }),
                      ],
                    })
                  : null,
                $ && K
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
                            value: I,
                            step: 0.05,
                            min: 0,
                            max: 1.5,
                            onChange: (j) => p("height", j),
                          }),
                          T.jsx(se, {
                            label: "Tube",
                            value: W,
                            step: 0.01,
                            min: 0.02,
                            max: 0.3,
                            onChange: (j) => p("radius", j),
                          }),
                          T.jsx(se, {
                            label: "Lift Anim",
                            value: b.liftAnim || 0,
                            step: 0.1,
                            min: 0,
                            max: 3,
                            onChange: (j) => p("liftAnim", j),
                          }),
                          T.jsx(se, {
                            label: "Wave Scale",
                            value: b.liftSpeed ?? 0.5,
                            step: 0.05,
                            min: 0,
                            max: 2,
                            onChange: (j) => p("liftSpeed", j),
                          }),
                          T.jsx(se, {
                            label: "Lift Chaos",
                            value: b.liftChaos || 0.1,
                            step: 0.05,
                            min: 0,
                            max: 1,
                            onChange: (j) => p("liftChaos", j),
                          }),
                        ],
                      }),
                    })
                  : null,
                J && K
                  ? T.jsx(ay, {
                      diagram: y,
                      mode: Y,
                      expanded: Q,
                      onMode: (j) => p("mode", j),
                      onExpand: () => p("expanded", !Q),
                      onHide: () => p("showDiagram", !1),
                      onDraw: r,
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
const oc = Math.PI * 2,
  Dy = Math.PI / 2,
  km = 16;
function ch(c) {
  for (const i of String(c ?? "")) if (!/\s/.test(i)) return i === "[";
  return !1;
}
const Tu = (c) => ({ state: "incomplete", tokens: [], error: null, hint: c }),
  Sa = (c) => ({ state: "invalid", tokens: [], error: c, hint: null });
function lf(c) {
  const y = String(c ?? "")
    .trim()
    .replace(/[[\]]/g, "")
    .replace(/−/g, "-")
    .trim();
  if (!y) return Tu("Type a Gauss code, e.g. -1, 3, -2, 1, -3, 2");
  const s = y.includes("{") || y.includes("}"),
    v = [];
  let g = !1;
  if (!s) v.push(y);
  else {
    let m = 0,
      d = "",
      r = "";
    for (const z of y) {
      if (z === "{") {
        if ((m++, m === 1)) {
          d = "";
          continue;
        }
      } else if (z === "}" && (m--, m === 0)) {
        (v.push(d), (d = ""));
        continue;
      }
      m === 0 ? (r += z) : (d += z);
    }
    m > 0 && ((g = !0), v.push(d));
    const S = r.replace(/[,\s]/g, "");
    if (S) return Sa(`Unexpected “${S}” outside braces — wrap it in { }`);
  }
  const b = [];
  for (const m of v) {
    const d = [],
      r = m.split(/[,\s]+/).filter(Boolean);
    for (let S = 0; S < r.length; S++) {
      const z = r[S],
        C = /^([+-]?)(\d+)$/.exec(z);
      if (C) {
        const B = Number(C[2]);
        if (B < 1) return Sa("Crossing numbers start at 1");
        d.push({ cross: B, sign: C[1] === "-" ? -1 : 1 });
        continue;
      }
      return /^[+-]$/.test(z) && S === r.length - 1
        ? Tu("Need a crossing number after the sign")
        : Sa(`“${z}” is not a signed crossing number`);
    }
    b.push(d);
  }
  if (!b.length) return Tu("Keep typing…");
  if (g) return Tu("Need } to close the component");
  const p = new Map();
  for (const m of b)
    for (const d of m) p.has(d.cross) || p.set(d.cross, p.size + 1);
  for (const m of b) for (const d of m) d.cross = p.get(d.cross);
  const h = oh(b);
  return h
    ? h.level === "incomplete"
      ? Tu(h.message)
      : Sa(h.message)
    : p.size > km
      ? Sa(`Too many crossings (max ${km}) for a Gauss code`)
      : wy(sh(b))
        ? { state: "ok", tokens: b, error: null, hint: null }
        : Sa(
            "No planar diagram realizes this code — the over/under pattern is not knot-like",
          );
}
function oh(c) {
  const i = new Map();
  for (const y of c)
    for (const s of y)
      (i.has(s.cross) || i.set(s.cross, []), i.get(s.cross).push(s.sign));
  for (const [y, s] of i) {
    if (s.length > 2)
      return {
        level: "invalid",
        message: `Crossing ${y} is visited ${s.length} times`,
      };
    if (s.length === 2 && s[0] === s[1])
      return {
        level: "invalid",
        message: `Crossing ${y} needs one over and one under visit`,
      };
    if (s.length === 1)
      return {
        level: "incomplete",
        message: `Crossing ${y} is visited once — needs two`,
      };
  }
  for (const y of c)
    for (let s = 0; s < y.length; s++)
      if (y[s].cross === y[(s + 1) % y.length].cross)
        return {
          level: "invalid",
          message: `Crossing ${y[s].cross} is visited twice in a row — untwist that curl (Reidemeister I) first`,
        };
  return null;
}
function sh(c) {
  const i = [];
  c.forEach((m, d) =>
    m.forEach((r, S) =>
      i.push({ comp: d, cross: r.cross, sign: r.sign, pos: S, len: m.length }),
    ),
  );
  const y = new Map();
  for (const m of i)
    (y.has(m.cross) || y.set(m.cross, y.size), (m.vertex = y.get(m.cross)));
  const s = (m, d) => i.find((r) => r.comp === m && r.pos === d),
    v = [];
  for (const m of i) {
    const d = s(m.comp, (m.pos + 1) % m.len);
    ((m.outEdge = v.length), v.push({ from: m, to: d }));
  }
  for (const m of i) m.inEdge = s(m.comp, (m.pos - 1 + m.len) % m.len).outEdge;
  const g = [];
  v.forEach((m, d) => {
    (g.push({ id: `${d}:out`, edge: d, vertex: m.from.vertex, role: "out" }),
      g.push({ id: `${d}:in`, edge: d, vertex: m.to.vertex, role: "in" }));
  });
  const b = [],
    p = new Map(),
    h = new Map();
  for (const m of i) (m.sign > 0 ? p : h).set(m.vertex, m);
  for (let m = 0; m < y.size; m++) {
    const d = p.get(m),
      r = h.get(m);
    if (!d || !r) throw new Error("internal: crossing without both visits");
    const S = [
      `${r.inEdge}:in`,
      `${r.outEdge}:out`,
      `${d.inEdge}:in`,
      `${d.outEdge}:out`,
    ];
    if (new Set(S).size !== 4)
      throw new Error(`degenerate crossing at vertex ${m}`);
    b.push({ k: m, O: d, U: r, uIn: S[0], uOut: S[1], oIn: S[2], oOut: S[3] });
  }
  return { comps: c, visits: i, edges: v, halfEdges: g, vertices: b };
}
function Uy(c, i, y = Dy) {
  return i[c.k] > 0
    ? { [c.uIn]: 0, [c.oIn]: y, [c.uOut]: Math.PI, [c.oOut]: y + Math.PI }
    : { [c.uIn]: 0, [c.oOut]: y, [c.uOut]: Math.PI, [c.oIn]: y + Math.PI };
}
function jy(c, i) {
  const { edges: y, vertices: s } = c,
    v = new Map();
  s.forEach((h, m) => i[m].forEach((d, r) => v.set(d, { k: m, i: r })));
  const g = (h, m) => {
      const { i: d } = v.get(h);
      return i[m][(d + 3) % 4];
    },
    b = new Set(),
    p = [];
  for (let h = 0; h < y.length; h++)
    for (const m of [1, -1]) {
      if (b.has(`${h}:${m}`)) continue;
      const d = [];
      let r = h,
        S = m;
      for (; !b.has(`${r}:${S}`);) {
        (b.add(`${r}:${S}`), d.push([r, S]));
        const z = y[r],
          C = S === 1 ? `${r}:in` : `${r}:out`,
          B = S === 1 ? z.to.vertex : z.from.vertex,
          U = g(C, B),
          [q, J] = U.split(":");
        ((r = Number(q)), (S = J === "out" ? 1 : -1));
      }
      p.push(d);
    }
  return p;
}
function By(c, i) {
  const y = c.vertices.map((h) => Hy(h, i)),
    s = jy(c, y),
    v = c.vertices.map((h, m) => m),
    g = (h) => (v[h] === h ? h : (v[h] = g(v[h])));
  for (const h of c.edges) {
    const m = g(h.from.vertex),
      d = g(h.to.vertex);
    m !== d && (v[m] = d);
  }
  const b = new Map();
  c.vertices.forEach((h) => b.set(h.k, g(h.k)));
  const p = new Map();
  for (const h of c.vertices) {
    const m = b.get(h.k);
    (p.has(m) || p.set(m, { V: 0, E: 0, F: 0 }), p.get(m).V++);
  }
  for (const h of c.edges) p.get(b.get(h.from.vertex)).E++;
  for (const h of s) {
    const m = c.edges[h[0][0]];
    p.get(b.get(m.from.vertex)).F++;
  }
  for (const { V: h, E: m, F: d } of p.values())
    if ((2 - (h - m + d)) / 2 !== 0) return null;
  return { rotations: y, faces: s };
}
function Hy(c, i) {
  const { uIn: y, uOut: s, oIn: v, oOut: g } = c;
  return i[c.k] > 0 ? [y, v, s, g] : [y, g, s, v];
}
function fh(c, i) {
  const y = c.vertices.length,
    s = [];
  for (let v = (1 << y) - 1; v >= 0 && s.length < i; v--) {
    const g = [];
    for (let p = 0; p < y; p++) g.push(v & (1 << p) ? 1 : -1);
    const b = By(c, g);
    b && s.push({ eps: g, ...b });
  }
  return s;
}
function wy(c) {
  return fh(c, 1)[0] ?? null;
}
function Yy(c, i, y, s = null) {
  const v = c.vertices.length,
    g = c.edges.map((Q, Y) => ({
      ei: Y,
      u: Q.from.vertex,
      v: Q.to.vertex,
      fromHe: `${Y}:out`,
      toHe: `${Y}:in`,
    }));
  let b = y * 2654435761;
  const p = () => ((b = (b * 1103515245 + 12345) & 2147483647), b / 2147483647),
    h = 0.7 + 1.7 * p(),
    m = c.vertices.map((Q) => Uy(Q, i, h)),
    d = [];
  for (let Q = 0; Q < v; Q++)
    if (s)
      d.push([
        s.pos[Q][0] + (p() - 0.5) * 0.5,
        s.pos[Q][1] + (p() - 0.5) * 0.5,
      ]);
    else {
      const Y = (oc * Q) / v + (p() - 0.5) * 0.9,
        I = 1.3 + 0.9 * p();
      d.push([Math.cos(Y) * I, Math.sin(Y) * I]);
    }
  const r = c.vertices.map(() => p() * oc),
    S = new Array(v).fill(0),
    z = (Q) => {
      const [Y, I] = Q.split(":"),
        W = c.edges[Number(Y)];
      return I === "out" ? W.to.vertex : W.from.vertex;
    },
    C = c.vertices.map(() => []);
  for (const Q of c.halfEdges) C[Q.vertex].push(Q.id);
  const B = () => {
      for (let Q = 0; Q < v; Q++) {
        let Y = 0,
          I = 0;
        for (const k of C[Q]) {
          const L = z(k);
          if (L === Q) continue;
          const K = Math.atan2(d[L][1] - d[Q][1], d[L][0] - d[Q][0]) - m[Q][k];
          ((Y += Math.cos(K)), (I += Math.sin(K)));
        }
        const W = Math.hypot(Y, I);
        S[Q] = W > 0.2 ? Math.atan2(I, Y) : r[Q];
      }
    },
    U = g.map(() => 0.28 + 0.44 * p()),
    q = (Q, Y) => {
      const I = d[Q.u],
        W = d[Q.v],
        k = S[Q.u] + m[Q.u][Q.fromHe],
        L = S[Q.v] + m[Q.v][Q.toHe],
        $ = Math.hypot(W[0] - I[0], W[1] - I[1]),
        K = Math.max(0.12, $ * U[Q.ei]),
        lt = [I[0] + Math.cos(k) * K, I[1] + Math.sin(k) * K],
        F = [W[0] + Math.cos(L) * K, W[1] + Math.sin(L) * K],
        P = [];
      for (let H = 0; H <= Y; H++) {
        const Z = H / Y,
          w = 1 - Z;
        P.push([
          w ** 3 * I[0] +
            3 * w * w * Z * lt[0] +
            3 * w * Z * Z * F[0] +
            Z ** 3 * W[0],
          w ** 3 * I[1] +
            3 * w * w * Z * lt[1] +
            3 * w * Z * Z * F[1] +
            Z ** 3 * W[1],
        ]);
      }
      return P;
    },
    J = v <= 6 ? 480 : 320;
  for (let Q = 0; Q < J; Q++) {
    B();
    const I = 0.64 * (1 - Q / J) + 0.032,
      W = d.map(() => [0, 0]);
    for (let $ = 0; $ < v; $++)
      for (let K = $ + 1; K < v; K++) {
        const lt = d[$][0] - d[K][0],
          F = d[$][1] - d[K][1],
          P = Math.max(lt * lt + F * F, 0.04),
          H = Math.sqrt(P),
          Z = 0.6 / P;
        ((W[$][0] += (lt / H) * Z),
          (W[$][1] += (F / H) * Z),
          (W[K][0] -= (lt / H) * Z),
          (W[K][1] -= (F / H) * Z));
      }
    for (const $ of g) {
      if ($.u === $.v) continue;
      const K = d[$.v][0] - d[$.u][0],
        lt = d[$.v][1] - d[$.u][1],
        F = Math.max(Math.hypot(K, lt), 0.05),
        P = (F - 1.5) * 0.25;
      ((W[$.u][0] += (K / F) * P),
        (W[$.u][1] += (lt / F) * P),
        (W[$.v][0] -= (K / F) * P),
        (W[$.v][1] -= (lt / F) * P));
    }
    const k = g.map(($) => q($, 9)),
      L = 0.45;
    for (let $ = 0; $ < g.length; $++)
      for (let K = $ + 1; K < g.length; K++) {
        const lt = g[$],
          F = g[K],
          P = [lt.u, lt.v].filter((w) => w === F.u || w === F.v);
        if (P.length === 2) continue;
        const H = P.length === 1 && lt.u === P[0] ? lt.v : lt.u,
          Z = P.length === 1 ? (F.u === P[0] ? F.v : F.u) : F.v;
        for (const w of k[$])
          for (const j of k[K]) {
            if (P.length === 1) {
              const Gt = d[P[0]];
              if (
                Math.hypot(w[0] - Gt[0], w[1] - Gt[1]) < 0.25 ||
                Math.hypot(j[0] - Gt[0], j[1] - Gt[1]) < 0.25
              )
                continue;
            }
            const tt = w[0] - j[0],
              rt = w[1] - j[1],
              dt = tt * tt + rt * rt;
            if (dt > L * L || dt < 1e-12) continue;
            const bt = Math.sqrt(dt),
              Rt = (L - bt) * 1;
            ((W[H][0] += (tt / bt) * Rt),
              (W[H][1] += (rt / bt) * Rt),
              (W[Z][0] -= (tt / bt) * Rt),
              (W[Z][1] -= (rt / bt) * Rt));
          }
      }
    for (let $ = 0; $ < v; $++)
      ((d[$][0] += W[$][0] * I), (d[$][1] += W[$][1] * I));
  }
  return (B(), { pos: d, edges: g, offsets: m, theta: S, arcPoints: q });
}
function qy(c, i, y = 36) {
  const s = i.edges.map((p) => i.arcPoints(p, y)),
    v = (p, h) => {
      const m = [p[1][0] - p[0][0], p[1][1] - p[0][1]],
        d = [h[1][0] - h[0][0], h[1][1] - h[0][1]],
        r = m[0] * d[1] - m[1] * d[0];
      if (Math.abs(r) < 1e-12) return null;
      const S = [h[0][0] - p[0][0], h[0][1] - p[0][1]],
        z = (S[0] * d[1] - S[1] * d[0]) / r,
        C = (S[0] * m[1] - S[1] * m[0]) / r;
      return z <= 0.02 || z >= 0.98 || C <= 0.02 || C >= 0.98
        ? null
        : [p[0][0] + m[0] * z, p[0][1] + m[1] * z];
    },
    g = (p) => {
      const h = [];
      for (let m = 0; m < p.length - 1; m++) h.push([p[m], p[m + 1]]);
      return h;
    },
    b = (p, h, m) => {
      for (const d of [h.u, h.v])
        if (
          (d === m.u || d === m.v) &&
          Math.hypot(p[0] - i.pos[d][0], p[1] - i.pos[d][1]) < 0.15
        )
          return !0;
      return !1;
    };
  for (let p = 0; p < s.length; p++)
    for (let h = p + 1; h < s.length; h++) {
      const m = i.edges[p],
        d = i.edges[h];
      for (const r of g(s[p]))
        for (const S of g(s[h])) {
          const z = v(r, S);
          if (z && !b(z, m, d)) return !1;
        }
    }
  for (const p of s) {
    const h = g(p);
    for (let m = 0; m < h.length; m++)
      for (let d = m + 2; d < h.length; d++) if (v(h[m], h[d])) return !1;
  }
  return !0;
}
const Ly = (c, i, y, s = 96) =>
    Array.from({ length: s }, (v, g) => [
      c + y * Math.cos((oc * g) / s),
      i + y * Math.sin((oc * g) / s),
    ]),
  Gy = 0.07;
function Vy(c, i, y) {
  const s = (b, p) => {
      const h = p === "out" ? b.u : b.v,
        m = p === "out" ? b.fromHe : b.toHe;
      return i.theta[h] + i.offsets[h][m];
    },
    v = new Map();
  return {
    polys: y.map((b, p) => {
      if (!b.length) return null;
      const h = [];
      return (
        b.forEach((m, d) => {
          const r = c.visits.find((J) => J.comp === p && J.pos === d);
          (v.set(`${p}:${d}`, h.length), h.push([...i.pos[r.vertex]]));
          const S = i.edges[r.outEdge],
            z = i.arcPoints(S, 10).slice(1, -1),
            C = Math.hypot(
              i.pos[S.v][0] - i.pos[S.u][0],
              i.pos[S.v][1] - i.pos[S.u][1],
            ),
            B = Math.min(Gy, 0.2 * Math.max(0.12, 0.42 * C)),
            U = s(S, "out"),
            q = s(S, "in");
          ((z[0] = [
            i.pos[S.u][0] + B * Math.cos(U),
            i.pos[S.u][1] + B * Math.sin(U),
          ]),
            (z[z.length - 1] = [
              i.pos[S.v][0] + B * Math.cos(q),
              i.pos[S.v][1] + B * Math.sin(q),
            ]),
            h.push(...z));
        }),
        h
      );
    }),
    pointIndexOf: v,
  };
}
function Xy(c, i, y) {
  const s = c.vertices.map((p) => i.pos[p.k]),
    v = (p, h) => {
      const m = [p[1][0] - p[0][0], p[1][1] - p[0][1]],
        d = [h[1][0] - h[0][0], h[1][1] - h[0][1]],
        r = m[0] * d[1] - m[1] * d[0];
      if (Math.abs(r) < 1e-12) return null;
      const S = [h[0][0] - p[0][0], h[0][1] - p[0][1]],
        z = (S[0] * d[1] - S[1] * d[0]) / r,
        C = (S[0] * m[1] - S[1] * m[0]) / r;
      return z <= 0 || z >= 1 || C <= 0 || C >= 1
        ? null
        : [p[0][0] + m[0] * z, p[0][1] + m[1] * z];
    },
    g = (p) => p.map((h, m) => [h, p[(m + 1) % p.length]]),
    b = y.filter(Boolean).map(g);
  for (let p = 0; p < b.length; p++)
    for (let h = p; h < b.length; h++)
      for (let m = 0; m < b[p].length; m++)
        for (let d = h === p ? m + 1 : 0; d < b[h].length; d++) {
          if (p === h && (d === m + 1 || (m === 0 && d === b[p].length - 1)))
            continue;
          const r = v(b[p][m], b[h][d]);
          if (r && !s.some((S) => Math.hypot(r[0] - S[0], r[1] - S[1]) < 0.15))
            return !1;
        }
  return !0;
}
function rh(c, i = "Gauss code") {
  const y = oh(c);
  if (y) throw new Error(y.message);
  const s = sh(c),
    v = s.vertices.length,
    g = c.map(() => null),
    b = [];
  if (v > 0) {
    const h = fh(s, v <= 4 ? 4 : 2);
    if (!h.length)
      throw new Error(
        "No planar diagram realizes this code — the over/under pattern is not knot-like",
      );
    let m = null,
      d = null,
      r = null;
    const S = v <= 4 ? 48 : v <= 6 ? 24 : v <= 10 ? 16 : 8;
    for (const J of h) {
      let Q = null;
      for (let Y = 1; Y <= S && !m; Y++) {
        const I = Yy(s, J.eps, Y, Q),
          W = () => {
            Q = { pos: I.pos.map((L) => [...L]) };
          };
        if (!qy(s, I)) {
          W();
          continue;
        }
        const k = Vy(s, I, c);
        Xy(s, I, k.polys) ? ((m = I), (d = J), (r = k)) : W();
      }
      if (m) break;
    }
    if (!m) throw new Error("Could not lay out this Gauss code in the plane");
    const z = d,
      { polys: C, pointIndexOf: B } = r;
    C.forEach((J, Q) => {
      J && (g[Q] = { points: J });
    });
    const U = g.map((J) => {
        const Q = [0];
        for (let Y = 1; Y < J.points.length; Y++)
          Q.push(
            Q[Y - 1] +
              Math.hypot(
                J.points[Y][0] - J.points[Y - 1][0],
                J.points[Y][1] - J.points[Y - 1][1],
              ),
          );
        return Q;
      }),
      q = (J) => {
        const Q = B.get(`${J.comp}:${J.pos}`);
        return { comp: J.comp, arc: U[J.comp][Q], pointIndex: Q };
      };
    s.vertices.forEach((J) => {
      b.push({
        x: m.pos[J.k][0],
        y: m.pos[J.k][1],
        sign: z.eps[J.k],
        over: q(J.O),
        under: q(J.U),
      });
    });
  }
  const p = c.map((h, m) => (h.length ? -1 : m)).filter((h) => h >= 0);
  if (p.length) {
    let h = -1 / 0,
      m = 1 / 0,
      d = -1 / 0,
      r = !1;
    for (const C of g)
      if (C) {
        r = !0;
        for (const [B, U] of C.points)
          ((h = Math.max(h, B)), (m = Math.min(m, U)), (d = Math.max(d, U)));
      }
    const S = r ? 0.55 : 0.8,
      z = 2 * S + 0.5;
    p.forEach((C, B) => {
      const U = r ? h + 1.2 + S + B * z : (B - (p.length - 1) / 2) * z,
        q = r ? (m + d) / 2 : 0;
      g[C] = { points: Ly(U, q, S) };
    });
  }
  return {
    name: i,
    source: "gauss",
    braid: "",
    strands: c.length,
    crossingsCount: v,
    components: g,
    crossings: b,
  };
}
const dh = Math.PI * 2,
  Qy = (c) => c - Math.floor(c),
  Zy = (c) => Qy(Math.sin(c * 91.7) * 47453.7) * dh,
  Ky = 7,
  Jy = (c, i) => Math.exp(-0.5 * ((c - i) / 1.1) ** 2);
function Fy(
  c,
  {
    height: i = 0.45,
    time: y = 0,
    waveScale: s = 1,
    animChaos: v = 0,
    sampleStep: g = 0.1,
  } = {},
) {
  const p = [];
  for (let C = 0; C < c.components.length; C++) {
    const B = c.components[C].points;
    if (B.length < 3) continue;
    const U = c.components[C].display ?? B,
      q = Pm(U, g),
      J = en(q, !0),
      Q = J.at(-1),
      Y = c.crossings.filter((W) => W.over.comp === C || W.under.comp === C),
      I = q.map(([W, k], L) => {
        const $ = J[L];
        let K = 0;
        for (const lt of Y)
          for (const [F, P] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const H = lt[F];
            if (H.comp !== C) continue;
            const Z = Math.abs($ - H.arc),
              w = Math.min(Z, Q - Z),
              j = Math.exp(-0.5 * (w / 0.46) ** 2);
            K += P * i * j;
          }
        if (v > 0) {
          const lt = ($ / Q) * dh,
            F = 1 + s * 2.5;
          let P = 0,
            H = 0;
          for (let Z = 1; Z <= Ky; Z++) {
            const w = Jy(Z, F);
            if (w < 0.01) continue;
            const j = Z * lt + Zy(Z),
              tt = Z * 1.9 * y;
            ((P +=
              w *
              (0.65 * Math.sin(j) * Math.cos(tt) + 0.35 * Math.sin(j - tt))),
              (H += w));
          }
          K += (P / (H || 1)) * v * i;
        }
        return [W, k, K];
      });
    p.push(Wm(I, 0.35, 6));
  }
  const h = p.flat();
  if (!h.length) return p;
  const m = [1 / 0, 1 / 0, 1 / 0],
    d = [-1 / 0, -1 / 0, -1 / 0];
  for (const C of h)
    for (let B = 0; B < 3; B++)
      ((m[B] = Math.min(m[B], C[B])), (d[B] = Math.max(d[B], C[B])));
  const r = m.map((C, B) => (C + d[B]) / 2),
    z = 3.4 / Math.max(...d.map((C, B) => C - m[B]), 0.001);
  return p.map((C) => C.map((B) => B.map((U, q) => (U - r[q]) * z)));
}
const Mn = (c, i) => [
    c[1] * i[2] - c[2] * i[1],
    c[2] * i[0] - c[0] * i[2],
    c[0] * i[1] - c[1] * i[0],
  ],
  Pl = (c, i) => c[0] * i[0] + c[1] * i[1] + c[2] * i[2],
  uc = (c) => {
    const i = Math.hypot(c[0], c[1], c[2]) || 1;
    return [c[0] / i, c[1] / i, c[2] / i];
  },
  Im = (c, i, y) => {
    const s = Math.cos(y),
      v = Math.sin(y),
      g = Mn(i, c),
      b = Pl(i, c) * (1 - s);
    return [
      c[0] * s + g[0] * v + i[0] * b,
      c[1] * s + g[1] * v + i[1] * b,
      c[2] * s + g[2] * v + i[2] * b,
    ];
  };
function $y(c, i = 0.09, y = 14, s = null) {
  const v = [],
    g = [],
    b = [],
    p = [],
    h = [];
  let m = 0;
  for (let d = 0; d < c.length; d++) {
    const r = c[d],
      S = r.length;
    if (S < 3) continue;
    const z = s?.[d] ?? null,
      C = r.map((L, $) =>
        uc([
          r[($ + 1) % S][0] - r[($ - 1 + S) % S][0],
          r[($ + 1) % S][1] - r[($ - 1 + S) % S][1],
          r[($ + 1) % S][2] - r[($ - 1 + S) % S][2],
        ]),
      ),
      B = (L, $, K) => {
        const lt = Mn(C[$], C[K]),
          F = Math.hypot(...lt);
        if (F > 1e-8) {
          const H = Math.acos(Math.max(-1, Math.min(1, Pl(C[$], C[K]))));
          L = Im(
            L,
            lt.map((Z) => Z / F),
            H,
          );
        }
        const P = Pl(L, C[K]);
        return uc([L[0] - C[K][0] * P, L[1] - C[K][1] * P, L[2] - C[K][2] * P]);
      },
      U = Mn(C[0], [0, 0, 1]),
      q = uc(Math.hypot(...U) > 0.1 ? U : Mn(C[0], [0, 1, 0]));
    let J = q;
    for (let L = 1; L < S; L++) J = B(J, L - 1, L);
    const Q = C[0];
    let Y = B(J, S - 1, 0);
    const I = Math.atan2(Pl(Mn(Y, q), Q), Pl(Y, q)),
      W = [[q.slice(), Mn(C[0], q)]];
    let k = q;
    for (let L = 1; L < S; L++)
      ((k = B(k, L - 1, L)),
        (k = Im(k, C[L], I / S)),
        (k = uc([
          k[0] - C[L][0] * Pl(k, C[L]),
          k[1] - C[L][1] * Pl(k, C[L]),
          k[2] - C[L][2] * Pl(k, C[L]),
        ])),
        W.push([k.slice(), Mn(C[L], k)]));
    for (let L = 0; L < S; L++) {
      const $ = r[L],
        [K, lt] = W[L],
        F = z?.[L];
      for (let P = 0; P < y; P++) {
        const H = (P / y) * Math.PI * 2,
          Z = K[0] * Math.cos(H) + lt[0] * Math.sin(H),
          w = K[1] * Math.cos(H) + lt[1] * Math.sin(H),
          j = K[2] * Math.cos(H) + lt[2] * Math.sin(H);
        (v.push($[0] + Z * i, $[1] + w * i, $[2] + j * i),
          g.push(Z, w, j),
          s && b.push(F ? F[0] : 1, F ? F[1] : 1, F ? F[2] : 1));
      }
    }
    for (let L = 0; L < S; L++) {
      const $ = (L + 1) % S;
      for (let K = 0; K < y; K++) {
        const lt = (K + 1) % y,
          F = m + L * y + K,
          P = m + L * y + lt,
          H = m + $ * y + K,
          Z = m + $ * y + lt;
        (p.push(F, H, P, P, H, Z), K % 3 !== 0 && h.push(F, P, P, H));
      }
    }
    m += S * y;
  }
  return {
    positions: new Float32Array(v),
    normals: new Float32Array(g),
    indices: new Uint32Array(p),
    wireIndices: new Uint32Array(h),
    colors: s ? new Float32Array(b) : null,
  };
}
const tf = "1 1 1",
  ky = "-1, 3, -2, 1, -3, 2",
  Iy = {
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
  Wy = (c) =>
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
function Py() {
  let c = {};
  try {
    window.location.hash && (c = mh(window.location.hash.slice(1)));
  } catch (r) {
    console.warn("Ignoring invalid link state", r);
  }
  const i = typeof c.b == "string",
    y =
      c.m === "braid" || c.m === "gauss"
        ? c.m
        : i
          ? ch(c.b)
            ? "gauss"
            : "braid"
          : "gauss",
    s = y === "gauss" ? ky : tf,
    v = i ? c.b : s,
    g = y === "gauss",
    b = g ? lf(v) : tn(v),
    p = { ...Iy, ...(c.o ?? {}) };
  ((p.showPresets = !1), hh(p, c.o));
  const h = b.state === "ok";
  let m,
    d = "preset";
  if (h)
    try {
      ((m = g ? rh(b.tokens) : _n(b.tokens)), (d = g ? "gauss" : "preset"));
    } catch (r) {
      (console.warn("Ignoring unsolvable link state", r),
        (m = _n(tn(tf).tokens)));
    }
  else m = _n(tn(tf).tokens);
  return { braid: h ? v : s, diagram: m, source: d, inputMode: y, options: p };
}
function t2() {
  const [c] = ht.useState(Py),
    [i, y] = ht.useState(c.braid),
    [s, v] = ht.useState(c.inputMode),
    [g, b] = ht.useState(c.diagram),
    [p, h] = ht.useState(c.source),
    [m, d] = ht.useState(c.options),
    r = ht.useRef(null),
    S = ht.useMemo(() => (s === "gauss" ? lf(i) : tn(i)), [i, s]),
    z = ht.useRef(0),
    [C, B] = ht.useState(0);
  ht.useEffect(() => {
    if (!m.liftAnim) return;
    let F = performance.now(),
      P;
    const H = (Z) => {
      const w = Math.min(0.1, (Z - F) * 0.001);
      ((F = Z),
        (z.current += w * m.liftAnim),
        B(z.current),
        (P = requestAnimationFrame(H)));
    };
    return ((P = requestAnimationFrame(H)), () => cancelAnimationFrame(P));
  }, [m.liftAnim]);
  const U = m.detail ?? 24,
    q = 2.4 / U,
    J = ht.useMemo(
      () =>
        Fy(g, {
          height: m.height,
          time: C,
          waveScale: m.liftSpeed ?? 1,
          animChaos: m.liftChaos ?? 0,
          sampleStep: q,
        }),
      [g, m.height, C, m.liftSpeed, m.liftChaos, q],
    ),
    Q = ht.useMemo(() => {
      const F = _y(g, { colorBy: m.colorBy, color: m.color, sampleStep: q });
      return $y(J, m.radius, U, F);
    }, [J, g, m.radius, m.colorBy, m.color, U, q]),
    Y = ht.useMemo(() => {
      if (p === "draw" || p === "gauss" || s !== "braid" || S.state !== "ok")
        return !1;
      const F = _n(S.tokens),
        P = g.crossings;
      return P.length !== F.crossings.length
        ? !0
        : P.some(
            (H, Z) =>
              H.over.pointIndex !== F.crossings[Z].over.pointIndex ||
              H.under.pointIndex !== F.crossings[Z].under.pointIndex,
          );
    }, [g, p, s, S]),
    I = ht.useCallback((F, P) => {
      d((H) => (H[F] === P ? H : { ...H, [F]: P }));
    }, []),
    W = ht.useCallback((F, P) => {
      y(F);
      const H = P === "gauss" ? lf(F) : tn(F);
      if (H.state === "ok")
        try {
          (P === "gauss"
            ? (b(rh(H.tokens)), h("gauss"))
            : (b(_n(H.tokens)), h("braid")),
            d((Z) => ({ ...Z, mode: "view" })));
        } catch (Z) {
          console.warn("Could not lay out this Gauss code", Z);
        }
    }, []),
    k = ht.useCallback((F) => W(F, s), [W, s]),
    L = ht.useCallback(() => {
      const F = s === "gauss" ? "braid" : "gauss";
      (v(F), W(i, F));
    }, [W, s, i]),
    $ = ht.useCallback((F) => {
      (y(F.braid), v("braid"));
      const P = tn(F.braid).tokens;
      (b(_n(P, F.name)),
        h("preset"),
        d((H) => ({ ...H, showPresets: !1, mode: "view" })));
    }, []),
    K = ht.useCallback((F) => {
      (b(F), h("draw"));
    }, []),
    lt = ht.useCallback((F) => {
      b((P) => ({
        ...P,
        crossings: P.crossings.map((H, Z) =>
          Z === F ? { ...H, over: H.under, under: H.over } : H,
        ),
      }));
    }, []);
  return (
    ht.useEffect(() => {
      const F = { b: i, o: { ...m, showPresets: !1 }, m: s };
      try {
        window.history.replaceState(null, "", `#${Wy(F)}`);
      } catch (P) {
        console.warn("Could not save link state", P);
      }
    }, [i, m, s]),
    ht.useEffect(() => {
      const F = () => {
        try {
          if (!window.location.hash) return;
          const P = mh(window.location.hash.slice(1));
          if (typeof P.b == "string") {
            const H =
              P.m === "braid" || P.m === "gauss"
                ? P.m
                : ch(P.b)
                  ? "gauss"
                  : "braid";
            (v(H), W(P.b, H));
          }
          P.o &&
            d((H) => {
              const Z = { ...H, ...P.o, showPresets: !1 };
              return (hh(Z, P.o), Z);
            });
        } catch (P) {
          console.warn("Could not restore link state", P);
        }
      };
      return (
        window.addEventListener("popstate", F),
        () => window.removeEventListener("popstate", F)
      );
    }, [W]),
    T.jsxs(T.Fragment, {
      children: [
        T.jsx(qv, { mesh: Q, spin: m.spin, options: m, cameraRef: r }),
        T.jsx(Oy, {
          braidText: i,
          parse: S,
          knot: g,
          source: p,
          wordStale: Y,
          inputMode: s,
          options: m,
          setOption: I,
          onBraidChange: k,
          onToggleNotation: L,
          onPreset: $,
          onDraw: K,
          onFlip: lt,
          onAmbiance: (F) => {
            const P = Au[F];
            P &&
              d((H) => ({
                ...H,
                ...P,
                ambiance: F,
                supersampling: H.supersampling,
              }));
          },
          cameraRef: r,
        }),
      ],
    })
  );
}
Tv.createRoot(document.getElementById("root")).render(T.jsx(t2, {}));
