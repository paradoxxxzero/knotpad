(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const m of document.querySelectorAll('link[rel="modulepreload"]')) o(m);
  new MutationObserver((m) => {
    for (const d of m)
      if (d.type === "childList")
        for (const g of d.addedNodes)
          g.tagName === "LINK" && g.rel === "modulepreload" && o(g);
  }).observe(document, { childList: !0, subtree: !0 });
  function h(m) {
    const d = {};
    return (
      m.integrity && (d.integrity = m.integrity),
      m.referrerPolicy && (d.referrerPolicy = m.referrerPolicy),
      m.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : m.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function o(m) {
    if (m.ep) return;
    m.ep = !0;
    const d = h(m);
    fetch(m.href, d);
  }
})();
function eg(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default")
    ? f.default
    : f;
}
var Vo = { exports: {} },
  gu = {};
var xm;
function lg() {
  if (xm) return gu;
  xm = 1;
  var f = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function h(o, m, d) {
    var g = null;
    if (
      (d !== void 0 && (g = "" + d),
      m.key !== void 0 && (g = "" + m.key),
      "key" in m)
    ) {
      d = {};
      for (var N in m) N !== "key" && (d[N] = m[N]);
    } else d = m;
    return (
      (m = d.ref),
      { $$typeof: f, type: o, key: g, ref: m !== void 0 ? m : null, props: d }
    );
  }
  return ((gu.Fragment = i), (gu.jsx = h), (gu.jsxs = h), gu);
}
var Mm;
function ng() {
  return (Mm || ((Mm = 1), (Vo.exports = lg())), Vo.exports);
}
var b = ng(),
  Xo = { exports: {} },
  yu = {},
  Qo = { exports: {} },
  Zo = {};
var _m;
function ag() {
  return (
    _m ||
      ((_m = 1),
      (function (f) {
        function i(Y, J) {
          var W = Y.length;
          Y.push(J);
          t: for (; 0 < W;) {
            var mt = (W - 1) >>> 1,
              ht = Y[mt];
            if (0 < m(ht, J)) ((Y[mt] = J), (Y[W] = ht), (W = mt));
            else break t;
          }
        }
        function h(Y) {
          return Y.length === 0 ? null : Y[0];
        }
        function o(Y) {
          if (Y.length === 0) return null;
          var J = Y[0],
            W = Y.pop();
          if (W !== J) {
            Y[0] = W;
            t: for (var mt = 0, ht = Y.length, zt = ht >>> 1; mt < zt;) {
              var Yt = 2 * (mt + 1) - 1,
                ee = Y[Yt],
                T = Yt + 1,
                L = Y[T];
              if (0 > m(ee, W))
                T < ht && 0 > m(L, ee)
                  ? ((Y[mt] = L), (Y[T] = W), (mt = T))
                  : ((Y[mt] = ee), (Y[Yt] = W), (mt = Yt));
              else if (T < ht && 0 > m(L, W))
                ((Y[mt] = L), (Y[T] = W), (mt = T));
              else break t;
            }
          }
          return J;
        }
        function m(Y, J) {
          var W = Y.sortIndex - J.sortIndex;
          return W !== 0 ? W : Y.id - J.id;
        }
        if (
          ((f.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          f.unstable_now = function () {
            return d.now();
          };
        } else {
          var g = Date,
            N = g.now();
          f.unstable_now = function () {
            return g.now() - N;
          };
        }
        var S = [],
          _ = [],
          y = 1,
          r = null,
          E = 3,
          j = !1,
          D = !1,
          q = !1,
          B = !1,
          G = typeof setTimeout == "function" ? setTimeout : null,
          $ = typeof clearTimeout == "function" ? clearTimeout : null,
          tt = typeof setImmediate < "u" ? setImmediate : null;
        function X(Y) {
          for (var J = h(_); J !== null;) {
            if (J.callback === null) o(_);
            else if (J.startTime <= Y)
              (o(_), (J.sortIndex = J.expirationTime), i(S, J));
            else break;
            J = h(_);
          }
        }
        function k(Y) {
          if (((q = !1), X(Y), !D))
            if (h(S) !== null) ((D = !0), lt || ((lt = !0), ot()));
            else {
              var J = h(_);
              J !== null && U(k, J.startTime - Y);
            }
        }
        var lt = !1,
          Z = -1,
          O = 5,
          Q = -1;
        function V() {
          return B ? !0 : !(f.unstable_now() - Q < O);
        }
        function et() {
          if (((B = !1), lt)) {
            var Y = f.unstable_now();
            Q = Y;
            var J = !0;
            try {
              t: {
                ((D = !1), q && ((q = !1), $(Z), (Z = -1)), (j = !0));
                var W = E;
                try {
                  e: {
                    for (
                      X(Y), r = h(S);
                      r !== null && !(r.expirationTime > Y && V());
                    ) {
                      var mt = r.callback;
                      if (typeof mt == "function") {
                        ((r.callback = null), (E = r.priorityLevel));
                        var ht = mt(r.expirationTime <= Y);
                        if (((Y = f.unstable_now()), typeof ht == "function")) {
                          ((r.callback = ht), X(Y), (J = !0));
                          break e;
                        }
                        (r === h(S) && o(S), X(Y));
                      } else o(S);
                      r = h(S);
                    }
                    if (r !== null) J = !0;
                    else {
                      var zt = h(_);
                      (zt !== null && U(k, zt.startTime - Y), (J = !1));
                    }
                  }
                  break t;
                } finally {
                  ((r = null), (E = W), (j = !1));
                }
                J = void 0;
              }
            } finally {
              J ? ot() : (lt = !1);
            }
          }
        }
        var ot;
        if (typeof tt == "function")
          ot = function () {
            tt(et);
          };
        else if (typeof MessageChannel < "u") {
          var yt = new MessageChannel(),
            K = yt.port2;
          ((yt.port1.onmessage = et),
            (ot = function () {
              K.postMessage(null);
            }));
        } else
          ot = function () {
            G(et, 0);
          };
        function U(Y, J) {
          Z = G(function () {
            Y(f.unstable_now());
          }, J);
        }
        ((f.unstable_IdlePriority = 5),
          (f.unstable_ImmediatePriority = 1),
          (f.unstable_LowPriority = 4),
          (f.unstable_NormalPriority = 3),
          (f.unstable_Profiling = null),
          (f.unstable_UserBlockingPriority = 2),
          (f.unstable_cancelCallback = function (Y) {
            Y.callback = null;
          }),
          (f.unstable_forceFrameRate = function (Y) {
            0 > Y || 125 < Y
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (O = 0 < Y ? Math.floor(1e3 / Y) : 5);
          }),
          (f.unstable_getCurrentPriorityLevel = function () {
            return E;
          }),
          (f.unstable_next = function (Y) {
            switch (E) {
              case 1:
              case 2:
              case 3:
                var J = 3;
                break;
              default:
                J = E;
            }
            var W = E;
            E = J;
            try {
              return Y();
            } finally {
              E = W;
            }
          }),
          (f.unstable_requestPaint = function () {
            B = !0;
          }),
          (f.unstable_runWithPriority = function (Y, J) {
            switch (Y) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                Y = 3;
            }
            var W = E;
            E = Y;
            try {
              return J();
            } finally {
              E = W;
            }
          }),
          (f.unstable_scheduleCallback = function (Y, J, W) {
            var mt = f.unstable_now();
            switch (
              (typeof W == "object" && W !== null
                ? ((W = W.delay),
                  (W = typeof W == "number" && 0 < W ? mt + W : mt))
                : (W = mt),
              Y)
            ) {
              case 1:
                var ht = -1;
                break;
              case 2:
                ht = 250;
                break;
              case 5:
                ht = 1073741823;
                break;
              case 4:
                ht = 1e4;
                break;
              default:
                ht = 5e3;
            }
            return (
              (ht = W + ht),
              (Y = {
                id: y++,
                callback: J,
                priorityLevel: Y,
                startTime: W,
                expirationTime: ht,
                sortIndex: -1,
              }),
              W > mt
                ? ((Y.sortIndex = W),
                  i(_, Y),
                  h(S) === null &&
                    Y === h(_) &&
                    (q ? ($(Z), (Z = -1)) : (q = !0), U(k, W - mt)))
                : ((Y.sortIndex = ht),
                  i(S, Y),
                  D || j || ((D = !0), lt || ((lt = !0), ot()))),
              Y
            );
          }),
          (f.unstable_shouldYield = V),
          (f.unstable_wrapCallback = function (Y) {
            var J = E;
            return function () {
              var W = E;
              E = J;
              try {
                return Y.apply(this, arguments);
              } finally {
                E = W;
              }
            };
          }));
      })(Zo)),
    Zo
  );
}
var zm;
function ug() {
  return (zm || ((zm = 1), (Qo.exports = ag())), Qo.exports);
}
var Ko = { exports: {} },
  rt = {};
var Rm;
function ig() {
  if (Rm) return rt;
  Rm = 1;
  var f = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    h = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    m = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    g = Symbol.for("react.context"),
    N = Symbol.for("react.forward_ref"),
    S = Symbol.for("react.suspense"),
    _ = Symbol.for("react.memo"),
    y = Symbol.for("react.lazy"),
    r = Symbol.for("react.activity"),
    E = Symbol.for("react.view_transition"),
    j = Symbol.iterator;
  function D(T) {
    return T === null || typeof T != "object"
      ? null
      : ((T = (j && T[j]) || T["@@iterator"]),
        typeof T == "function" ? T : null);
  }
  var q = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    B = Object.assign,
    G = {};
  function $(T, L, at) {
    ((this.props = T),
      (this.context = L),
      (this.refs = G),
      (this.updater = at || q));
  }
  (($.prototype.isReactComponent = {}),
    ($.prototype.setState = function (T, L) {
      if (typeof T != "object" && typeof T != "function" && T != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, T, L, "setState");
    }),
    ($.prototype.forceUpdate = function (T) {
      this.updater.enqueueForceUpdate(this, T, "forceUpdate");
    }));
  function tt() {}
  tt.prototype = $.prototype;
  function X(T, L, at) {
    ((this.props = T),
      (this.context = L),
      (this.refs = G),
      (this.updater = at || q));
  }
  var k = (X.prototype = new tt());
  ((k.constructor = X), B(k, $.prototype), (k.isPureReactComponent = !0));
  var lt = Array.isArray;
  function Z() {}
  var O = { H: null, A: null, T: null, S: null },
    Q = Object.prototype.hasOwnProperty;
  function V(T, L, at) {
    var ut = at.ref;
    return {
      $$typeof: f,
      type: T,
      key: L,
      ref: ut !== void 0 ? ut : null,
      props: at,
    };
  }
  function et(T, L) {
    return V(T.type, L, T.props);
  }
  function ot(T) {
    return typeof T == "object" && T !== null && T.$$typeof === f;
  }
  function yt(T) {
    var L = { "=": "=0", ":": "=2" };
    return (
      "$" +
      T.replace(/[=:]/g, function (at) {
        return L[at];
      })
    );
  }
  var K = /\/+/g;
  function U(T, L) {
    return typeof T == "object" && T !== null && T.key != null
      ? yt("" + T.key)
      : L.toString(36);
  }
  function Y(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (
          (typeof T.status == "string"
            ? T.then(Z, Z)
            : ((T.status = "pending"),
              T.then(
                function (L) {
                  T.status === "pending" &&
                    ((T.status = "fulfilled"), (T.value = L));
                },
                function (L) {
                  T.status === "pending" &&
                    ((T.status = "rejected"), (T.reason = L));
                },
              )),
          T.status)
        ) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function J(T, L, at, ut, At) {
    var Nt = typeof T;
    (Nt === "undefined" || Nt === "boolean") && (T = null);
    var it = !1;
    if (T === null) it = !0;
    else
      switch (Nt) {
        case "bigint":
        case "string":
        case "number":
          it = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case f:
            case i:
              it = !0;
              break;
            case y:
              return ((it = T._init), J(it(T._payload), L, at, ut, At));
          }
      }
    if (it)
      return (
        (At = At(T)),
        (it = ut === "" ? "." + U(T, 0) : ut),
        lt(At)
          ? ((at = ""),
            it != null && (at = it.replace(K, "$&/") + "/"),
            J(At, L, at, "", function (Qt) {
              return Qt;
            }))
          : At != null &&
            (ot(At) &&
              (At = et(
                At,
                at +
                  (At.key == null || (T && T.key === At.key)
                    ? ""
                    : ("" + At.key).replace(K, "$&/") + "/") +
                  it,
              )),
            L.push(At)),
        1
      );
    it = 0;
    var I = ut === "" ? "." : ut + ":";
    if (lt(T))
      for (var ct = 0; ct < T.length; ct++)
        ((ut = T[ct]), (Nt = I + U(ut, ct)), (it += J(ut, L, at, Nt, At)));
    else if (((ct = D(T)), typeof ct == "function"))
      for (T = ct.call(T), ct = 0; !(ut = T.next()).done;)
        ((ut = ut.value), (Nt = I + U(ut, ct++)), (it += J(ut, L, at, Nt, At)));
    else if (Nt === "object") {
      if (typeof T.then == "function") return J(Y(T), L, at, ut, At);
      throw (
        (L = String(T)),
        Error(
          "Objects are not valid as a React child (found: " +
            (L === "[object Object]"
              ? "object with keys {" + Object.keys(T).join(", ") + "}"
              : L) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return it;
  }
  function W(T, L, at) {
    if (T == null) return T;
    var ut = [],
      At = 0;
    return (
      J(T, ut, "", "", function (Nt) {
        return L.call(at, Nt, At++);
      }),
      ut
    );
  }
  function mt(T) {
    if (T._status === -1) {
      var L = T._result,
        at = L();
      (at.then(
        function (ut) {
          (T._status === 0 || T._status === -1) &&
            ((T._status = 1),
            (T._result = ut),
            at.status === void 0 &&
              ((at.status = "fulfilled"), (at.value = ut)));
        },
        function (ut) {
          (T._status === 0 || T._status === -1) &&
            ((T._status = 2),
            (T._result = ut),
            at.status === void 0 &&
              ((at.status = "rejected"), (at.reason = ut)));
        },
      ),
        T._status === -1 && ((T._status = 0), (T._result = at)));
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var ht =
    typeof reportError == "function"
      ? reportError
      : function (T) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var L = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof T == "object" &&
                T !== null &&
                typeof T.message == "string"
                  ? String(T.message)
                  : String(T),
              error: T,
            });
            if (!window.dispatchEvent(L)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", T);
            return;
          }
          console.error(T);
        };
  function zt(T) {
    var L = O.T,
      at = {};
    ((at.types = L !== null ? L.types : null), (O.T = at));
    try {
      var ut = T(),
        At = O.S;
      (At !== null && At(at, ut),
        typeof ut == "object" &&
          ut !== null &&
          typeof ut.then == "function" &&
          ut.then(Z, ht));
    } catch (Nt) {
      ht(Nt);
    } finally {
      (L !== null && at.types !== null && (L.types = at.types), (O.T = L));
    }
  }
  function Yt(T) {
    var L = O.T;
    if (L !== null) {
      var at = L.types;
      at === null ? (L.types = [T]) : at.indexOf(T) === -1 && at.push(T);
    } else zt(Yt.bind(null, T));
  }
  var ee = {
    map: W,
    forEach: function (T, L, at) {
      W(
        T,
        function () {
          L.apply(this, arguments);
        },
        at,
      );
    },
    count: function (T) {
      var L = 0;
      return (
        W(T, function () {
          L++;
        }),
        L
      );
    },
    toArray: function (T) {
      return (
        W(T, function (L) {
          return L;
        }) || []
      );
    },
    only: function (T) {
      if (!ot(T))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return T;
    },
  };
  return (
    (rt.Activity = r),
    (rt.Children = ee),
    (rt.Component = $),
    (rt.Fragment = h),
    (rt.Profiler = m),
    (rt.PureComponent = X),
    (rt.StrictMode = o),
    (rt.Suspense = S),
    (rt.ViewTransition = E),
    (rt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = O),
    (rt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (T) {
        return O.H.useMemoCache(T);
      },
    }),
    (rt.addTransitionType = Yt),
    (rt.cache = function (T) {
      return function () {
        return T.apply(null, arguments);
      };
    }),
    (rt.cacheSignal = function () {
      return null;
    }),
    (rt.cloneElement = function (T, L, at) {
      if (T == null)
        throw Error(
          "The argument must be a React element, but you passed " + T + ".",
        );
      var ut = B({}, T.props),
        At = T.key;
      if (L != null)
        for (Nt in (L.key !== void 0 && (At = "" + L.key), L))
          !Q.call(L, Nt) ||
            Nt === "key" ||
            Nt === "__self" ||
            Nt === "__source" ||
            (Nt === "ref" && L.ref === void 0) ||
            (ut[Nt] = L[Nt]);
      var Nt = arguments.length - 2;
      if (Nt === 1) ut.children = at;
      else if (1 < Nt) {
        for (var it = Array(Nt), I = 0; I < Nt; I++) it[I] = arguments[I + 2];
        ut.children = it;
      }
      return V(T.type, At, ut);
    }),
    (rt.createContext = function (T) {
      return (
        (T = {
          $$typeof: g,
          _currentValue: T,
          _currentValue2: T,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (T.Provider = T),
        (T.Consumer = { $$typeof: d, _context: T }),
        T
      );
    }),
    (rt.createElement = function (T, L, at) {
      var ut,
        At = {},
        Nt = null;
      if (L != null)
        for (ut in (L.key !== void 0 && (Nt = "" + L.key), L))
          Q.call(L, ut) &&
            ut !== "key" &&
            ut !== "__self" &&
            ut !== "__source" &&
            (At[ut] = L[ut]);
      var it = arguments.length - 2;
      if (it === 1) At.children = at;
      else if (1 < it) {
        for (var I = Array(it), ct = 0; ct < it; ct++)
          I[ct] = arguments[ct + 2];
        At.children = I;
      }
      if (T && T.defaultProps)
        for (ut in ((it = T.defaultProps), it))
          At[ut] === void 0 && (At[ut] = it[ut]);
      return V(T, Nt, At);
    }),
    (rt.createRef = function () {
      return { current: null };
    }),
    (rt.forwardRef = function (T) {
      return { $$typeof: N, render: T };
    }),
    (rt.isValidElement = ot),
    (rt.lazy = function (T) {
      return { $$typeof: y, _payload: { _status: -1, _result: T }, _init: mt };
    }),
    (rt.memo = function (T, L) {
      return { $$typeof: _, type: T, compare: L === void 0 ? null : L };
    }),
    (rt.startTransition = zt),
    (rt.unstable_useCacheRefresh = function () {
      return O.H.useCacheRefresh();
    }),
    (rt.use = function (T) {
      return O.H.use(T);
    }),
    (rt.useActionState = function (T, L, at) {
      return O.H.useActionState(T, L, at);
    }),
    (rt.useCallback = function (T, L) {
      return O.H.useCallback(T, L);
    }),
    (rt.useContext = function (T) {
      return O.H.useContext(T);
    }),
    (rt.useDebugValue = function () {}),
    (rt.useDeferredValue = function (T, L) {
      return O.H.useDeferredValue(T, L);
    }),
    (rt.useEffect = function (T, L) {
      return O.H.useEffect(T, L);
    }),
    (rt.useEffectEvent = function (T) {
      return O.H.useEffectEvent(T);
    }),
    (rt.useId = function () {
      return O.H.useId();
    }),
    (rt.useImperativeHandle = function (T, L, at) {
      return O.H.useImperativeHandle(T, L, at);
    }),
    (rt.useInsertionEffect = function (T, L) {
      return O.H.useInsertionEffect(T, L);
    }),
    (rt.useLayoutEffect = function (T, L) {
      return O.H.useLayoutEffect(T, L);
    }),
    (rt.useMemo = function (T, L) {
      return O.H.useMemo(T, L);
    }),
    (rt.useOptimistic = function (T, L) {
      return O.H.useOptimistic(T, L);
    }),
    (rt.useReducer = function (T, L, at) {
      return O.H.useReducer(T, L, at);
    }),
    (rt.useRef = function (T) {
      return O.H.useRef(T);
    }),
    (rt.useState = function (T) {
      return O.H.useState(T);
    }),
    (rt.useSyncExternalStore = function (T, L, at) {
      return O.H.useSyncExternalStore(T, L, at);
    }),
    (rt.useTransition = function () {
      return O.H.useTransition();
    }),
    (rt.version = "19.3.1"),
    rt
  );
}
var Cm;
function ts() {
  return (Cm || ((Cm = 1), (Ko.exports = ig())), Ko.exports);
}
var Jo = { exports: {} },
  fe = {};
var Om;
function cg() {
  if (Om) return fe;
  Om = 1;
  var f = ts();
  function i(y) {
    var r = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      r += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        r += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return (
      "Minified React error #" +
      y +
      "; visit " +
      r +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function h() {}
  var o = {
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
    m = Symbol.for("react.portal"),
    d = Symbol.for("react.recoverable"),
    g = Symbol.for("react.optimistic_key");
  function N(y, r, E) {
    var j =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: m,
      key: j == null ? null : j === g ? g : "" + j,
      children: y,
      containerInfo: r,
      implementation: E,
    };
  }
  var S = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function _(y, r) {
    if (y === "font") return "";
    if (typeof r == "string") return r === "use-credentials" ? r : "";
  }
  return (
    (fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (fe.browser = function (y) {
      return { $$typeof: d, _reason: y };
    }),
    (fe.createPortal = function (y, r) {
      var E =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!r || (r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11))
        throw Error(i(299));
      return N(y, r, null, E);
    }),
    (fe.flushSync = function (y) {
      var r = S.T,
        E = o.p;
      try {
        if (((S.T = null), (o.p = 2), y)) return y();
      } finally {
        ((S.T = r), (o.p = E), o.d.f());
      }
    }),
    (fe.preconnect = function (y, r) {
      typeof y == "string" &&
        (r
          ? ((r = r.crossOrigin),
            (r =
              typeof r == "string"
                ? r === "use-credentials"
                  ? r
                  : ""
                : void 0))
          : (r = null),
        o.d.C(y, r));
    }),
    (fe.prefetchDNS = function (y) {
      typeof y == "string" && o.d.D(y);
    }),
    (fe.preinit = function (y, r) {
      if (typeof y == "string" && r && typeof r.as == "string") {
        var E = r.as,
          j = _(E, r.crossOrigin),
          D = typeof r.integrity == "string" ? r.integrity : void 0,
          q = typeof r.fetchPriority == "string" ? r.fetchPriority : void 0;
        E === "style"
          ? o.d.S(y, typeof r.precedence == "string" ? r.precedence : void 0, {
              crossOrigin: j,
              integrity: D,
              fetchPriority: q,
            })
          : E === "script" &&
            o.d.X(y, {
              crossOrigin: j,
              integrity: D,
              fetchPriority: q,
              nonce: typeof r.nonce == "string" ? r.nonce : void 0,
            });
      }
    }),
    (fe.preinitModule = function (y, r) {
      if (typeof y == "string")
        if (typeof r == "object" && r !== null) {
          if (r.as == null || r.as === "script") {
            var E = _(r.as, r.crossOrigin);
            o.d.M(y, {
              crossOrigin: E,
              integrity: typeof r.integrity == "string" ? r.integrity : void 0,
              nonce: typeof r.nonce == "string" ? r.nonce : void 0,
              fetchPriority:
                typeof r.fetchPriority == "string" ? r.fetchPriority : void 0,
            });
          }
        } else r == null && o.d.M(y);
    }),
    (fe.preload = function (y, r) {
      if (
        typeof y == "string" &&
        typeof r == "object" &&
        r !== null &&
        typeof r.as == "string"
      ) {
        var E = r.as,
          j = _(E, r.crossOrigin);
        o.d.L(y, E, {
          crossOrigin: j,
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
    (fe.preloadModule = function (y, r) {
      if (typeof y == "string")
        if (r) {
          var E = _(r.as, r.crossOrigin);
          o.d.m(y, {
            as: typeof r.as == "string" && r.as !== "script" ? r.as : void 0,
            crossOrigin: E,
            integrity: typeof r.integrity == "string" ? r.integrity : void 0,
            nonce: typeof r.nonce == "string" ? r.nonce : void 0,
            fetchPriority:
              typeof r.fetchPriority == "string" ? r.fetchPriority : void 0,
          });
        } else o.d.m(y);
    }),
    (fe.requestFormReset = function (y) {
      o.d.r(y);
    }),
    (fe.unstable_batchedUpdates = function (y, r) {
      return y(r);
    }),
    (fe.useFormState = function (y, r, E) {
      return S.H.useFormState(y, r, E);
    }),
    (fe.useFormStatus = function () {
      return S.H.useHostTransitionStatus();
    }),
    (fe.version = "19.3.1"),
    fe
  );
}
var Dm;
function fg() {
  if (Dm) return Jo.exports;
  Dm = 1;
  function f() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (i) {
        console.error(i);
      }
  }
  return (f(), (Jo.exports = cg()), Jo.exports);
}
var Um;
function og() {
  if (Um) return yu;
  Um = 1;
  var f = ug(),
    i = ts(),
    h = fg();
  function o(t) {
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
  function m(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function d(t) {
    for (var e = t, l = e; l && !l.alternate;)
      ((e = l), (e.flags & 4098) !== 0 && (t = e.return), (l = e.return));
    for (; e.return;) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function g(t) {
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
  function N(t) {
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
  function S(t) {
    if (d(t) !== t) throw Error(o(188));
  }
  function _(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = d(t)), e === null)) throw Error(o(188));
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
          if (u === l) return (S(a), t);
          if (u === n) return (S(a), e);
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== n.return) ((l = a), (n = u));
      else {
        for (var c = !1, s = a.child; s;) {
          if (s === l) {
            ((c = !0), (l = a), (n = u));
            break;
          }
          if (s === n) {
            ((c = !0), (n = a), (l = u));
            break;
          }
          s = s.sibling;
        }
        if (!c) {
          for (s = u.child; s;) {
            if (s === l) {
              ((c = !0), (l = u), (n = a));
              break;
            }
            if (s === n) {
              ((c = !0), (n = u), (l = a));
              break;
            }
            s = s.sibling;
          }
          if (!c) throw Error(o(189));
        }
      }
      if (l.alternate !== n) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? t : e;
  }
  function y(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = y(t)), e !== null)) return e;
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
  function j(t) {
    var e = !1;
    for (
      t = t.return;
      t !== null &&
      (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));
    )
      t = t.return;
    return e;
  }
  function D(t) {
    var e = [null, null],
      l = E(t);
    return (l === null || q(e, t, l.child, { foundSelf: !1 }), e);
  }
  function q(t, e, l, n) {
    for (; l !== null;) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return ((t[1] = l), !0);
        t[0] = l;
      } else if (
        (l.tag !== 22 || l.memoizedState === null) &&
        q(t, e, l.child, n)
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
        throw Error(o(559));
    }
  }
  var G = null,
    $ = null;
  function tt(t, e, l) {
    return t === l ? !0 : t === e ? ((G = t), !0) : !1;
  }
  function X(t, e, l) {
    return t === l ? (($ = t), !1) : t === e ? ($ !== null && (G = t), !0) : !1;
  }
  function k(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function lt(t, e, l) {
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
  var Z = Object.assign,
    O = Symbol.for("react.element"),
    Q = Symbol.for("react.transitional.element"),
    V = Symbol.for("react.portal"),
    et = Symbol.for("react.fragment"),
    ot = Symbol.for("react.strict_mode"),
    yt = Symbol.for("react.profiler"),
    K = Symbol.for("react.consumer"),
    U = Symbol.for("react.context"),
    Y = Symbol.for("react.forward_ref"),
    J = Symbol.for("react.suspense"),
    W = Symbol.for("react.suspense_list"),
    mt = Symbol.for("react.memo"),
    ht = Symbol.for("react.lazy"),
    zt = Symbol.for("react.activity"),
    Yt = Symbol.for("react.legacy_hidden"),
    ee = Symbol.for("react.memo_cache_sentinel"),
    T = Symbol.for("react.view_transition"),
    L = Symbol.for("react.recoverable"),
    at = Symbol.iterator;
  function ut(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (at && t[at]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var At = Symbol.for("react.client.reference");
  function Nt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === At ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case et:
        return "Fragment";
      case yt:
        return "Profiler";
      case ot:
        return "StrictMode";
      case J:
        return "Suspense";
      case W:
        return "SuspenseList";
      case zt:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case V:
          return "Portal";
        case U:
          return t.displayName || "Context";
        case K:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case mt:
          return (
            (e = t.displayName || null),
            e !== null ? e : Nt(t.type) || "Memo"
          );
        case ht:
          ((e = t._payload), (t = t._init));
          try {
            return Nt(t(e));
          } catch {}
      }
    return null;
  }
  var it = Array.isArray,
    I = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ct = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Qt = { pending: !1, data: null, method: null, action: null },
    ke = [],
    Xe = -1;
  function re(t) {
    return { current: t };
  }
  function Zt(t) {
    0 > Xe || ((t.current = ke[Xe]), (ke[Xe] = null), Xe--);
  }
  function Ct(t, e) {
    (Xe++, (ke[Xe] = t.current), (t.current = e));
  }
  var Ee = re(null),
    Ea = re(null),
    Al = re(null),
    Eu = re(null);
  function Au(t, e) {
    switch ((Ct(Al, e), Ct(Ea, t), Ct(Ee, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? jd(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = jd(e)), (t = Bd(e, t)));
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
    (Zt(Ee), Ct(Ee, t));
  }
  function _n() {
    (Zt(Ee), Zt(Ea), Zt(Al));
  }
  function ic(t) {
    var e = t.memoizedState;
    (e !== null && ((ha._currentValue = e.memoizedState), Ct(Eu, t)),
      (e = Ee.current));
    var l = Bd(e, t.type);
    e !== l && (Ct(Ea, t), Ct(Ee, l));
  }
  function Nu(t) {
    (Ea.current === t && (Zt(Ee), Zt(Ea)),
      Eu.current === t && (Zt(Eu), (ha._currentValue = Qt)));
  }
  var cc, es;
  function Nl(t) {
    if (cc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((cc = (e && e[1]) || ""),
          (es =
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
      cc +
      t +
      es
    );
  }
  var fc = !1;
  function oc(t, e) {
    if (!t || fc) return "";
    fc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var w = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(w.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(w, []);
                } catch (F) {
                  var A = F;
                }
                Reflect.construct(t, [], w);
              } else {
                try {
                  w.call();
                } catch (F) {
                  A = F;
                }
                w = !1;
                try {
                  var R = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  (Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (w = !0),
                    new t());
                } finally {
                  w &&
                    (R !== void 0
                      ? Object.defineProperty(t.prototype, "props", R)
                      : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (F) {
                A = F;
              }
              (w = t()) &&
                typeof w.catch == "function" &&
                w.catch(function () {});
            }
          } catch (F) {
            if (F && A && typeof F.stack == "string") return [F.stack, A.stack];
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
        c = u[0],
        s = u[1];
      if (c && s) {
        var v = c.split(`
`),
          M = s.split(`
`);
        for (
          a = n = 0;
          n < v.length && !v[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; a < M.length && !M[a].includes("DetermineComponentFrameRoot");)
          a++;
        if (n === v.length || a === M.length)
          for (
            n = v.length - 1, a = M.length - 1;
            1 <= n && 0 <= a && v[n] !== M[a];
          )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (v[n] !== M[a]) {
            if (n !== 1 || a !== 1)
              do
                if ((n--, a--, 0 > a || v[n] !== M[a])) {
                  var C =
                    `
` + v[n].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      C.includes("<anonymous>") &&
                      (C = C.replace("<anonymous>", t.displayName)),
                    C
                  );
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      ((fc = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? Nl(l) : "";
  }
  function uh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Nl(t.type);
      case 16:
        return Nl("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Nl("Suspense Fallback")
          : Nl("Suspense");
      case 19:
        return Nl("SuspenseList");
      case 0:
      case 15:
        return oc(t.type, !1);
      case 11:
        return oc(t.type.render, !1);
      case 1:
        return oc(t.type, !0);
      case 31:
        return Nl("Activity");
      case 30:
        return Nl("ViewTransition");
      default:
        return "";
    }
  }
  function ls(t) {
    try {
      var e = "",
        l = null;
      do ((e += uh(t, l)), (l = t), (t = t.return));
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
  var sc = Object.prototype.hasOwnProperty,
    rc = f.unstable_scheduleCallback,
    dc = f.unstable_cancelCallback,
    ih = f.unstable_shouldYield,
    ch = f.unstable_requestPaint,
    Ae = f.unstable_now,
    fh = f.unstable_getCurrentPriorityLevel,
    ns = f.unstable_ImmediatePriority,
    as = f.unstable_UserBlockingPriority,
    xu = f.unstable_NormalPriority,
    oh = f.unstable_LowPriority,
    us = f.unstable_IdlePriority,
    sh = f.log,
    rh = f.unstable_setDisableYieldValue,
    Aa = null,
    Ne = null;
  function xl(t) {
    if (
      (typeof sh == "function" && rh(t),
      Ne && typeof Ne.setStrictMode == "function")
    )
      try {
        Ne.setStrictMode(Aa, t);
      } catch {}
  }
  var xe = Math.clz32 ? Math.clz32 : hh,
    dh = Math.log,
    mh = Math.LN2;
  function hh(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((dh(t) / mh) | 0)) | 0);
  }
  var Mu = 256,
    _u = 262144,
    zu = 4194304;
  function en(t) {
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
  function Ru(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0,
      u = t.suspendedLanes,
      c = t.pingedLanes;
    t = t.warmLanes;
    var s = n & 134217727;
    return (
      s !== 0
        ? ((n = s & ~u),
          n !== 0
            ? (a = en(n))
            : ((c &= s),
              c !== 0
                ? (a = en(c))
                : l || ((l = s & ~t), l !== 0 && (a = en(l)))))
        : ((s = n & ~u),
          s !== 0
            ? (a = en(s))
            : c !== 0
              ? (a = en(c))
              : l || ((l = n & ~t), l !== 0 && (a = en(l)))),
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
  function is(t, e) {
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
  function vh(t, e) {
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
  function cs() {
    var t = zu;
    return ((zu <<= 1), (zu & 62914560) === 0 && (zu = 4194304), t);
  }
  function mc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function xa(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function gh(t, e, l, n, a, u) {
    var c = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var s = t.entanglements,
      v = t.expirationTimes,
      M = t.hiddenUpdates;
    for (l = c & ~l; 0 < l;) {
      var C = 31 - xe(l),
        w = 1 << C;
      ((s[C] = 0), (v[C] = -1));
      var A = M[C];
      if (A !== null)
        for (M[C] = null, C = 0; C < A.length; C++) {
          var R = A[C];
          R !== null && (R.lane &= -536870913);
        }
      l &= ~w;
    }
    (n !== 0 && fs(t, n, 0),
      u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e)));
  }
  function fs(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var n = 31 - xe(e);
    ((t.entangledLanes |= e),
      (t.entanglements[n] = t.entanglements[n] | 1073741824 | (l & 261930)));
  }
  function os(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var n = 31 - xe(l),
        a = 1 << n;
      ((a & e) | (t[n] & e) && (t[n] |= e), (l &= ~a));
    }
  }
  function ss(t, e) {
    var l = e & -e;
    return (
      (l = (l & 42) !== 0 ? 1 : hc(l)),
      (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    );
  }
  function hc(t) {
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
  function vc(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function rs() {
    var t = ct.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : bm(t.type));
  }
  function ds(t, e) {
    var l = ct.p;
    try {
      return ((ct.p = t), e());
    } finally {
      ct.p = l;
    }
  }
  var fl = Math.random().toString(36).slice(2),
    le = "__reactFiber$" + fl,
    ge = "__reactProps$" + fl,
    zn = "__reactContainer$" + fl,
    ms = "__reactEvents$" + fl,
    yh = "__reactListeners$" + fl,
    bh = "__reactHandles$" + fl,
    hs = "__reactResources$" + fl,
    Ma = "__reactMarker$" + fl,
    Cu = "__reactLoad$" + fl;
  function Ou(t) {
    (delete t[le], delete t[ge], delete t[yh], delete t[bh]);
  }
  function ln(t) {
    var e;
    if ((e = t[le])) return e;
    for (var l = t.parentNode; l;) {
      if ((e = l[zn] || l[le])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = Id(t); t !== null;) {
            if ((l = t[le])) return l;
            t = Id(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function Rn(t) {
    if ((t = t[le] || t[zn])) {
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
  function _a(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Cn(t) {
    var e = t[hs];
    return (
      e ||
        (e = t[hs] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function Wt(t) {
    t[Ma] = !0;
  }
  function vs(t) {
    t[Cu] = void 0;
  }
  var gs = new Set(),
    ys = {};
  function nn(t, e) {
    (On(t, e), On(t + "Capture", e));
  }
  function On(t, e) {
    for (ys[t] = e, t = 0; t < e.length; t++) gs.add(e[t]);
  }
  var ph = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    bs = {},
    ps = {};
  function Sh(t) {
    return sc.call(ps, t)
      ? !0
      : sc.call(bs, t)
        ? !1
        : ph.test(t)
          ? (ps[t] = !0)
          : ((bs[t] = !0), !1);
  }
  var Mt = !1;
  function Ss() {
    var t = Mt;
    return ((Mt = !1), t);
  }
  function Du(t, e, l) {
    if (Sh(e))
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
  function Uu(t, e, l) {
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
  function ol(t, e, l, n) {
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
  function Ts(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Th(t, e, l) {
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
          set: function (c) {
            ((l = "" + c), u.call(this, c));
          },
        }),
        Object.defineProperty(t, e, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (c) {
            l = "" + c;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function gc(t) {
    if (!t._valueTracker) {
      var e = Ts(t) ? "checked" : "value";
      t._valueTracker = Th(t, e, "" + t[e]);
    }
  }
  function Es(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      n = "";
    return (
      t && (n = Ts(t) ? (t.checked ? "true" : "false") : t.value),
      (t = n),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  var Eh = /[\n"\\]/g;
  function je(t) {
    return t.replace(Eh, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function yc(t, e, l, n, a, u, c, s) {
    ((t.name = ""),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (t.type = c)
        : t.removeAttribute("type"),
      e != null
        ? c === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Me(e))
          : t.value !== "" + Me(e) && (t.value = "" + Me(e))
        : (c !== "submit" && c !== "reset") || t.removeAttribute("value"),
      e != null
        ? c === "number" && t.value == e
          ? bc(t, Me(t.value))
          : bc(t, Me(e))
        : l != null
          ? bc(t, Me(l))
          : n != null && t.removeAttribute("value"),
      a == null && u != null && (t.defaultChecked = !!u),
      a != null &&
        (t.checked = a && typeof a != "function" && typeof a != "symbol"),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (t.name = "" + Me(s))
        : t.removeAttribute("name"));
  }
  function As(t, e, l, n, a, u, c, s) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) {
        gc(t);
        return;
      }
      ((l = l != null ? "" + Me(l) : ""),
        (e = e != null ? "" + Me(e) : l),
        s || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((n = n ?? a),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (t.checked = s ? t.checked : !!n),
      (t.defaultChecked = !!n),
      c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (t.name = c),
      gc(t));
  }
  function bc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Dn(t, e, l, n) {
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
  function Ns(t, e, l) {
    if (
      e != null &&
      ((e = "" + Me(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Me(l) : "";
  }
  function xs(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(o(92));
        if (it(n)) {
          if (1 < n.length) throw Error(o(93));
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
      gc(t));
  }
  function Un(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Ah = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Ms(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? n
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : n
        ? t.setProperty(e, l)
        : typeof l != "number" || l === 0 || Ah.has(e)
          ? e === "float"
            ? (t.cssFloat = l)
            : (t[e] = ("" + l).trim())
          : (t[e] = l + "px");
  }
  function _s(t, e, l) {
    if (e != null && typeof e != "object") throw Error(o(62));
    if (((t = t.style), l != null)) {
      for (var n in l)
        !l.hasOwnProperty(n) ||
          (e != null && e.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? t.setProperty(n, "")
            : n === "float"
              ? (t.cssFloat = "")
              : (t[n] = ""),
          (Mt = !0));
      for (var a in e)
        ((n = e[a]),
          e.hasOwnProperty(a) && l[a] !== n && (Ms(t, a, n), (Mt = !0)));
    } else for (var u in e) e.hasOwnProperty(u) && Ms(t, u, e[u]);
  }
  function pc(t) {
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
  var Nh = new Map([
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
    xh =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ju(t) {
    return xh.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function We() {}
  var Sc = null;
  function Tc(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var jn = null,
    Bn = null;
  function zs(t) {
    var e = Rn(t);
    if (e && (t = e.stateNode)) {
      var l = t[ge] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (yc(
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
                'input[name="' + je("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var a = n[ge] || null;
                if (!a) throw Error(o(90));
                yc(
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
              ((n = l[e]), n.form === t.form && Es(n));
          }
          break t;
        case "textarea":
          Ns(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && Dn(t, !!l.multiple, e, !1));
      }
    }
  }
  var Ec = !1;
  function Rs(t, e, l) {
    if (Ec) return t(e, l);
    Ec = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (
        ((Ec = !1),
        (jn !== null || Bn !== null) &&
          (ji(), jn && ((e = jn), (t = Bn), (Bn = jn = null), zs(e), t)))
      )
        for (e = 0; e < t.length; e++) zs(t[e]);
    }
  }
  function za(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[ge] || null;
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
    if (l && typeof l != "function") throw Error(o(231, e, typeof l));
    return l;
  }
  var sl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Ac = !1;
  if (sl)
    try {
      var Ra = {};
      (Object.defineProperty(Ra, "passive", {
        get: function () {
          Ac = !0;
        },
      }),
        window.addEventListener("test", Ra, Ra),
        window.removeEventListener("test", Ra, Ra));
    } catch {
      Ac = !1;
    }
  var Ml = null,
    Nc = null,
    Bu = null;
  function Cs() {
    if (Bu) return Bu;
    var t,
      e = Nc,
      l = e.length,
      n,
      a = "value" in Ml ? Ml.value : Ml.textContent,
      u = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++);
    var c = l - t;
    for (n = 1; n <= c && e[l - n] === a[u - n]; n++);
    return (Bu = a.slice(t, 1 < n ? 1 - n : void 0));
  }
  function Hu(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function wu() {
    return !0;
  }
  function Os() {
    return !1;
  }
  function de(t) {
    function e(l, n, a, u, c) {
      ((this._reactName = l),
        (this._targetInst = a),
        (this.type = n),
        (this.nativeEvent = u),
        (this.target = c),
        (this.currentTarget = null));
      for (var s in t)
        t.hasOwnProperty(s) && ((l = t[s]), (this[s] = l ? l(u) : u[s]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? wu
          : Os),
        (this.isPropagationStopped = Os),
        this
      );
    }
    return (
      Z(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = wu));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = wu));
        },
        persist: function () {},
        isPersistent: wu,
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
    Yu = de(_l),
    Ca = Z({}, _l, { view: 0, detail: 0 }),
    Mh = de(Ca),
    xc,
    Mc,
    Oa,
    Lu = Z({}, Ca, {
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
      getModifierState: zc,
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
          : (t !== Oa &&
              (Oa && t.type === "mousemove"
                ? ((xc = t.screenX - Oa.screenX), (Mc = t.screenY - Oa.screenY))
                : (Mc = xc = 0),
              (Oa = t)),
            xc);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Mc;
      },
    }),
    Ds = de(Lu),
    _h = Z({}, Lu, { dataTransfer: 0 }),
    zh = de(_h),
    Rh = Z({}, Ca, { relatedTarget: 0 }),
    _c = de(Rh),
    Ch = Z({}, _l, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Oh = de(Ch),
    Dh = Z({}, _l, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Uh = de(Dh),
    jh = Z({}, _l, { data: 0 }),
    Us = de(jh),
    Bh = {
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
    Hh = {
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
    wh = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Yh(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = wh[t])
        ? !!e[t]
        : !1;
  }
  function zc() {
    return Yh;
  }
  var Lh = Z({}, Ca, {
      key: function (t) {
        if (t.key) {
          var e = Bh[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Hu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? Hh[t.keyCode] || "Unidentified"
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
      getModifierState: zc,
      charCode: function (t) {
        return t.type === "keypress" ? Hu(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Hu(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    qh = de(Lh),
    Gh = Z({}, Lu, {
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
    js = de(Gh),
    Vh = Z({}, _l, { submitter: 0 }),
    Xh = de(Vh),
    Qh = Z({}, Ca, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: zc,
    }),
    Zh = de(Qh),
    Kh = Z({}, _l, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Jh = de(Kh),
    Fh = Z({}, Lu, {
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
    $h = de(Fh),
    kh = Z({}, _l, { newState: 0, oldState: 0, source: 0 }),
    Wh = de(kh),
    Ih = [9, 13, 27, 32],
    Rc = sl && "CompositionEvent" in window,
    Da = null;
  sl && "documentMode" in document && (Da = document.documentMode);
  var Ph = sl && "TextEvent" in window && !Da,
    Bs = sl && (!Rc || (Da && 8 < Da && 11 >= Da)),
    Hs = " ",
    ws = !1;
  function Ys(t, e) {
    switch (t) {
      case "keyup":
        return Ih.indexOf(e.keyCode) !== -1;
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
  function Ls(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var Hn = !1;
  function t1(t, e) {
    switch (t) {
      case "compositionend":
        return Ls(e);
      case "keypress":
        return e.which !== 32 ? null : ((ws = !0), Hs);
      case "textInput":
        return ((t = e.data), t === Hs && ws ? null : t);
      default:
        return null;
    }
  }
  function e1(t, e) {
    if (Hn)
      return t === "compositionend" || (!Rc && Ys(t, e))
        ? ((t = Cs()), (Bu = Nc = Ml = null), (Hn = !1), t)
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
        return Bs && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var l1 = {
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
  function qs(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!l1[t.type] : e === "textarea";
  }
  function Gs(t, e, l, n) {
    (jn ? (Bn ? Bn.push(n) : (Bn = [n])) : (jn = n),
      (e = qi(e, "onChange")),
      0 < e.length &&
        ((l = new Yu("onChange", "change", null, l, n)),
        t.push({ event: l, listeners: e })));
  }
  var Ua = null,
    ja = null;
  function n1(t) {
    zd(t, 0);
  }
  function qu(t) {
    var e = _a(t);
    if (Es(e)) return t;
  }
  function Vs(t, e) {
    if (t === "change") return e;
  }
  var Xs = !1;
  if (sl) {
    var Cc;
    if (sl) {
      var Oc = "oninput" in document;
      if (!Oc) {
        var Qs = document.createElement("div");
        (Qs.setAttribute("oninput", "return;"),
          (Oc = typeof Qs.oninput == "function"));
      }
      Cc = Oc;
    } else Cc = !1;
    Xs = Cc && (!document.documentMode || 9 < document.documentMode);
  }
  function Zs() {
    Ua && (Ua.detachEvent("onpropertychange", Ks), (ja = Ua = null));
  }
  function Ks(t) {
    if (t.propertyName === "value" && qu(ja)) {
      var e = [];
      (Gs(e, ja, t, Tc(t)), Rs(n1, e));
    }
  }
  function a1(t, e, l) {
    t === "focusin"
      ? (Zs(), (Ua = e), (ja = l), Ua.attachEvent("onpropertychange", Ks))
      : t === "focusout" && Zs();
  }
  function u1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return qu(ja);
  }
  function i1(t, e) {
    if (t === "click") return qu(e);
  }
  function c1(t, e) {
    if (t === "input" || t === "change") return qu(e);
  }
  function f1(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var _e = typeof Object.is == "function" ? Object.is : f1;
  function Ba(t, e) {
    if (_e(t, e)) return !0;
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
      if (!sc.call(e, a) || !_e(t[a], e[a])) return !1;
    }
    return !0;
  }
  function Dc(t) {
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
  function Js(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function Fs(t, e) {
    var l = Js(t);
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
      l = Js(l);
    }
  }
  function $s(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? $s(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function ks(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Dc(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Dc(t.document);
    }
    return e;
  }
  function Uc(t) {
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
  var o1 = sl && "documentMode" in document && 11 >= document.documentMode,
    wn = null,
    jc = null,
    Ha = null,
    Bc = !1;
  function Ws(t, e, l) {
    var n =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Bc ||
      wn == null ||
      wn !== Dc(n) ||
      ((n = wn),
      "selectionStart" in n && Uc(n)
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
      (Ha && Ba(Ha, n)) ||
        ((Ha = n),
        (n = qi(jc, "onSelect")),
        0 < n.length &&
          ((e = new Yu("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: n }),
          (e.target = wn))));
  }
  function an(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var Yn = {
      animationend: an("Animation", "AnimationEnd"),
      animationiteration: an("Animation", "AnimationIteration"),
      animationstart: an("Animation", "AnimationStart"),
      transitionrun: an("Transition", "TransitionRun"),
      transitionstart: an("Transition", "TransitionStart"),
      transitioncancel: an("Transition", "TransitionCancel"),
      transitionend: an("Transition", "TransitionEnd"),
    },
    Hc = {},
    Is = {};
  sl &&
    ((Is = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Yn.animationend.animation,
      delete Yn.animationiteration.animation,
      delete Yn.animationstart.animation),
    "TransitionEvent" in window || delete Yn.transitionend.transition);
  function un(t) {
    if (Hc[t]) return Hc[t];
    if (!Yn[t]) return t;
    var e = Yn[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in Is) return (Hc[t] = e[l]);
    return t;
  }
  var Ps = un("animationend"),
    tr = un("animationiteration"),
    er = un("animationstart"),
    s1 = un("transitionrun"),
    r1 = un("transitionstart"),
    d1 = un("transitioncancel"),
    lr = un("transitionend"),
    nr = new Map(),
    wc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  wc.push("scrollEnd");
  function Qe(t, e) {
    (nr.set(t, e), nn(e, [t]));
  }
  var m1 = 0;
  function rl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Fe.identifierPrefix;
    var l = m1++;
    return ((t = "_" + t + "t_" + l.toString(32) + "_"), (e.autoName = t));
  }
  function ar(t) {
    if (t == null || typeof t == "string") return t;
    var e = null,
      l = aa;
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
      (t = ar(t)),
      (e = ar(e)),
      e == null ? (t === "auto" ? null : t) : e === "auto" ? null : e
    );
  }
  var Gu =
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
    Be = [],
    Ln = 0,
    Yc = 0;
  function Vu() {
    for (var t = Ln, e = (Yc = Ln = 0); e < t;) {
      var l = Be[e];
      Be[e++] = null;
      var n = Be[e];
      Be[e++] = null;
      var a = Be[e];
      Be[e++] = null;
      var u = Be[e];
      if (((Be[e++] = null), n !== null && a !== null)) {
        var c = n.pending;
        (c === null ? (a.next = a) : ((a.next = c.next), (c.next = a)),
          (n.pending = a));
      }
      u !== 0 && ur(l, a, u);
    }
  }
  function Xu(t, e, l, n) {
    ((Be[Ln++] = t),
      (Be[Ln++] = e),
      (Be[Ln++] = l),
      (Be[Ln++] = n),
      (Yc |= n),
      (t.lanes |= n),
      (t = t.alternate),
      t !== null && (t.lanes |= n));
  }
  function Lc(t, e, l, n) {
    return (Xu(t, e, l, n), Qu(t));
  }
  function cn(t, e) {
    return (Xu(t, null, null, e), Qu(t));
  }
  function ur(t, e, l) {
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
  function Qu(t) {
    if (50 < au) throw ((au = 0), (Ui = null), Error(o(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var qn = {};
  function h1(t, e, l, n) {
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
    return new h1(t, e, l, n);
  }
  function qc(t) {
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
  function ir(t, e) {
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
  function Zu(t, e, l, n, a, u) {
    var c = 0;
    if (((n = t), typeof n == "function")) qc(n) && (c = 1);
    else if (typeof n == "string")
      c = Vv(t, l, Ee.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (n) {
        case zt:
          return (
            (t = ye(31, l, e, a)),
            (t.elementType = zt),
            (t.lanes = u),
            t
          );
        case et:
          return fn(l.children, a, u, e);
        case ot:
          ((c = 8), (a |= 24));
          break;
        case yt:
          return (
            (t = ye(12, l, e, a | 2)),
            (t.elementType = yt),
            (t.lanes = u),
            t
          );
        case J:
          return ((t = ye(13, l, e, a)), (t.elementType = J), (t.lanes = u), t);
        case W:
          return ((t = ye(19, l, e, a)), (t.elementType = W), (t.lanes = u), t);
        case Yt:
        case T:
          return (
            (t = a | 32),
            (t = ye(30, l, e, t)),
            (t.elementType = T),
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
              case U:
                c = 10;
                break t;
              case K:
                c = 9;
                break t;
              case Y:
                c = 11;
                break t;
              case mt:
                c = 14;
                break t;
              case ht:
                ((c = 16), (n = null));
                break t;
            }
          ((c = 29),
            (l = Error(o(130, t === null ? "null" : typeof t, ""))),
            (n = null));
      }
    return (
      (e = ye(c, l, e, a)),
      (e.elementType = t),
      (e.type = n),
      (e.lanes = u),
      e
    );
  }
  function fn(t, e, l, n) {
    return ((t = ye(7, t, n, e)), (t.lanes = l), t);
  }
  function Gc(t, e, l) {
    return ((t = ye(6, t, null, e)), (t.lanes = l), t);
  }
  function cr(t) {
    var e = ye(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function Vc(t, e, l) {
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
  var fr = new WeakMap();
  function He(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = fr.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: ls(e) }), fr.set(t, e), e);
    }
    return { value: t, source: e, stack: ls(e) };
  }
  var Gn = [],
    Vn = 0,
    Ku = null,
    wa = 0,
    we = [],
    Ye = 0,
    zl = null,
    Ie = 1,
    Pe = "";
  function hl(t, e) {
    ((Gn[Vn++] = wa), (Gn[Vn++] = Ku), (Ku = t), (wa = e));
  }
  function or(t, e, l) {
    ((we[Ye++] = Ie), (we[Ye++] = Pe), (we[Ye++] = zl), (zl = t));
    var n = Ie;
    t = Pe;
    var a = 32 - xe(n) - 1;
    ((n &= ~(1 << a)), (l += 1));
    var u = 32 - xe(e) + a;
    if (30 < u) {
      var c = a - (a % 5);
      ((u = (n & ((1 << c) - 1)).toString(32)),
        (n >>= c),
        (a -= c),
        (Ie = (1 << (32 - xe(e) + a)) | (l << a) | n),
        (Pe = u + t));
    } else ((Ie = (1 << u) | (l << a) | n), (Pe = t));
  }
  function Ju(t) {
    t.return !== null && (hl(t, 1), or(t, 1, 0));
  }
  function Xc(t) {
    for (; t === Ku;)
      ((Ku = Gn[--Vn]), (Gn[Vn] = null), (wa = Gn[--Vn]), (Gn[Vn] = null));
    for (; t === zl;)
      ((zl = we[--Ye]),
        (we[Ye] = null),
        (Pe = we[--Ye]),
        (we[Ye] = null),
        (Ie = we[--Ye]),
        (we[Ye] = null));
  }
  function sr(t, e) {
    ((we[Ye++] = Ie),
      (we[Ye++] = Pe),
      (we[Ye++] = zl),
      (Ie = e.id),
      (Pe = e.overflow),
      (zl = t));
  }
  var It = null,
    Ht = null,
    bt = !1,
    Rl = null,
    Le = !1,
    Qc = Error(o(519));
  function Cl(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Ya(He(e, t)), Qc);
  }
  function rr(t) {
    var e = t.stateNode,
      l = t.type,
      n = t.memoizedProps;
    switch (((e[le] = t), (e[ge] = n), l)) {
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
        for (l = 0; l < iu.length; l++) St(iu[l], e);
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
          As(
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
        (St("invalid", e), xs(e, n.value, n.defaultValue, n.children));
    }
    ((l = n.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      n.suppressHydrationWarning === !0 ||
      Dd(e.textContent, l)
        ? (n.popover != null && (St("beforetoggle", e), St("toggle", e)),
          n.onScroll != null && St("scroll", e),
          n.onScrollEnd != null && St("scrollend", e),
          n.onClick != null && (e.onclick = We),
          (e = !0))
        : (e = !1),
      e || Cl(t, !0));
  }
  function Fu(t) {
    for (It = t.return; It;)
      switch (It.tag) {
        case 5:
        case 31:
        case 13:
          Le = !1;
          return;
        case 27:
        case 3:
          Le = !0;
          return;
        default:
          It = It.return;
      }
  }
  function Xn(t) {
    if (t !== It) return !1;
    if (!bt) return (Fu(t), (bt = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || Eo(t.type, t.memoizedProps))),
        (l = !l)),
      l && Ht && Cl(t),
      Fu(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      Ht = Wd(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      Ht = Wd(t);
    } else
      e === 27
        ? ((e = Ht), Kl(t.type) ? ((t = Oo), (Oo = null), (Ht = t)) : (Ht = e))
        : (Ht = It ? Ge(t.stateNode.nextSibling) : null);
    return !0;
  }
  function on() {
    ((Ht = It = null), (bt = !1));
  }
  function Zc() {
    var t = Rl;
    return (
      t !== null &&
        (Se === null ? (Se = t) : Se.push.apply(Se, t), (Rl = null)),
      t
    );
  }
  function Ya(t) {
    Rl === null ? (Rl = [t]) : Rl.push(t);
  }
  var Kc = re(null),
    sn = null,
    vl = null;
  function Ol(t, e, l) {
    (Ct(Kc, e._currentValue), (e._currentValue = l));
  }
  function gl(t) {
    ((t._currentValue = Kc.current), Zt(Kc));
  }
  function $u(t, e, l) {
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
  function Jc(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null;) {
      var u = a.dependencies;
      if (u !== null) {
        var c = a.child;
        u = u.firstContext;
        t: for (; u !== null;) {
          var s = u;
          u = a;
          for (var v = 0; v < e.length; v++)
            if (s.context === e[v]) {
              ((u.lanes |= l),
                (s = u.alternate),
                s !== null && (s.lanes |= l),
                $u(u.return, l, t),
                n || (c = null));
              break t;
            }
          u = s.next;
        }
      } else if (a.tag === 18) {
        if (((c = a.return), c === null)) throw Error(o(341));
        ((c.lanes |= l),
          (u = c.alternate),
          u !== null && (u.lanes |= l),
          $u(c, l, t),
          (c = null));
      } else
        a.tag === 13 &&
        a.memoizedState !== null &&
        a.memoizedState.dehydrated === null
          ? ((a.lanes |= l),
            (c = a.alternate),
            c !== null && (c.lanes |= l),
            $u(a.return, l, t),
            (c = a.child),
            (c = c !== null ? c.sibling : null))
          : (c = a.child);
      if (c !== null) c.return = a;
      else
        for (c = a; c !== null;) {
          if (c === t) {
            c = null;
            break;
          }
          if (((a = c.sibling), a !== null)) {
            ((a.return = c.return), (c = a));
            break;
          }
          c = c.return;
        }
      a = c;
    }
  }
  function rn(t, e, l, n) {
    t = null;
    for (var a = e, u = !1; a !== null;) {
      if (!u) {
        if ((a.flags & 524288) !== 0) u = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var c = a.alternate;
        if (c === null) throw Error(o(387));
        if (((c = c.memoizedProps), c !== null)) {
          var s = a.type;
          _e(a.pendingProps.value, c.value) ||
            (t !== null ? t.push(s) : (t = [s]));
        }
      } else if (a === Eu.current) {
        if (((c = a.alternate), c === null)) throw Error(o(387));
        c.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
          (t !== null ? t.push(ha) : (t = [ha]));
      }
      a = a.return;
    }
    return (t !== null && Jc(e, t, l, n), (e.flags |= 262144), t !== null);
  }
  function ku(t) {
    for (t = t.firstContext; t !== null;) {
      if (!_e(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function dn(t) {
    ((sn = t),
      (vl = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function ne(t) {
    return dr(sn, t);
  }
  function Wu(t, e) {
    return (sn === null && dn(t), dr(t, e));
  }
  function dr(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), vl === null)) {
      if (t === null) throw Error(o(308));
      ((vl = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else vl = vl.next = e;
    return l;
  }
  var v1 =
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
    g1 = f.unstable_scheduleCallback,
    y1 = f.unstable_NormalPriority,
    Kt = {
      $$typeof: U,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Fc() {
    return { controller: new v1(), data: new Map(), refCount: 0 };
  }
  function La(t) {
    (t.refCount--,
      t.refCount === 0 &&
        g1(y1, function () {
          t.controller.abort();
        }));
  }
  function mr(t, e) {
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
  var qa = null;
  function b1(t) {
    var e = t.transitionTypes;
    return ((t.transitionTypes = null), e);
  }
  var Ga = null,
    $c = 0,
    mn = 0,
    Qn = null;
  function p1(t, e) {
    if (Ga === null) {
      var l = (Ga = []);
      (($c = 0),
        (mn = mo()),
        (Qn = {
          status: "pending",
          value: void 0,
          then: function (n) {
            l.push(n);
          },
        }));
    }
    return ($c++, e.then(hr, hr), e);
  }
  function hr() {
    if (--$c === 0 && ((qa = null), Ga !== null)) {
      Qn !== null && (Qn.status = "fulfilled");
      var t = Ga;
      ((Ga = null), (mn = 0), (Qn = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function S1(t, e) {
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
  var vr = I.S;
  I.S = function (t, e) {
    if (
      ((cd = Ae()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        p1(t, e),
      qa !== null)
    )
      for (var l = fa; l !== null;) (mr(l, qa), (l = l.next));
    if (((l = t.types), l !== null)) {
      for (var n = fa; n !== null;) (mr(n, l), (n = n.next));
      if (mn !== 0) {
        ((n = qa), n === null && (n = qa = []));
        for (var a = 0; a < l.length; a++) {
          var u = l[a];
          n.indexOf(u) === -1 && n.push(u);
        }
      }
    }
    vr !== null && vr(t, e);
  };
  var hn = re(null);
  function kc() {
    var t = hn.current;
    return t !== null ? t : Bt.pooledCache;
  }
  function Iu(t, e) {
    e === null ? Ct(hn, hn.current) : Ct(hn, e.pool);
  }
  function gr() {
    var t = kc();
    return t === null ? null : { parent: Kt._currentValue, pool: t };
  }
  var Zn = Error(o(460)),
    Wc = Error(o(474)),
    Pu = Error(o(542)),
    ti = { then: function () {} };
  function yr(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function br(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(We, We), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw (
          (t = e.reason),
          Sr(t),
          t === void 0 && !("reason" in e) ? Error(o(600)) : t
        );
      default:
        if (typeof e.status == "string") e.then(We, We);
        else {
          if (((t = Bt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(o(482));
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
            throw ((t = e.reason), Sr(t), t);
        }
        throw ((gn = e), Zn);
    }
  }
  function vn(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((gn = l), Zn)
        : l;
    }
  }
  var gn = null;
  function pr() {
    if (gn === null) throw Error(o(459));
    var t = gn;
    return ((gn = null), t);
  }
  function Sr(t) {
    if (t === Zn || t === Pu) throw Error(o(483));
  }
  var Kn = null,
    Va = 0;
  function ei(t) {
    var e = Va;
    return ((Va += 1), Kn === null && (Kn = []), br(Kn, t, e));
  }
  function Dl(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function li(t, e) {
    throw e.$$typeof === O
      ? Error(o(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          o(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function Tr(t) {
    function e(x, p) {
      if (t) {
        var z = x.deletions;
        z === null ? ((x.deletions = [p]), (x.flags |= 16)) : z.push(p);
      }
    }
    function l(x, p) {
      if (!t) return null;
      for (; p !== null;) (e(x, p), (p = p.sibling));
      return null;
    }
    function n(x) {
      for (var p = new Map(); x !== null;)
        (x.key === null ? p.set(x.index, x) : p.set(x.key, x), (x = x.sibling));
      return p;
    }
    function a(x, p) {
      return ((x = ml(x, p)), (x.index = 0), (x.sibling = null), x);
    }
    function u(x, p, z) {
      return (
        (x.index = z),
        t
          ? ((z = x.alternate),
            z !== null
              ? ((z = z.index), z < p ? ((x.flags |= 2), p) : z)
              : ((x.flags |= 134217730), p))
          : ((x.flags |= 1048576), p)
      );
    }
    function c(x) {
      return (t && x.alternate === null && (x.flags |= 134217730), x);
    }
    function s(x, p, z, H) {
      return p === null || p.tag !== 6
        ? ((p = Gc(z, x.mode, H)), (p.return = x), p)
        : ((p = a(p, z)), (p.return = x), p);
    }
    function v(x, p, z, H) {
      var P = z.type;
      return P === et
        ? ((x = C(x, p, z.props.children, H, z.key)), Dl(x, z), x)
        : p !== null &&
            (p.elementType === P ||
              (typeof P == "object" &&
                P !== null &&
                P.$$typeof === ht &&
                vn(P) === p.type))
          ? ((p = a(p, z.props)), Dl(p, z), (p.return = x), p)
          : ((p = Zu(z.type, z.key, z.props, null, x.mode, H)),
            Dl(p, z),
            (p.return = x),
            p);
    }
    function M(x, p, z, H) {
      return p === null ||
        p.tag !== 4 ||
        p.stateNode.containerInfo !== z.containerInfo ||
        p.stateNode.implementation !== z.implementation
        ? ((p = Vc(z, x.mode, H)), (p.return = x), p)
        : ((p = a(p, z.children || [])), (p.return = x), p);
    }
    function C(x, p, z, H, P) {
      return p === null || p.tag !== 7
        ? ((p = fn(z, x.mode, H, P)), (p.return = x), p)
        : ((p = a(p, z)), (p.return = x), p);
    }
    function w(x, p, z) {
      if (
        (typeof p == "string" && p !== "") ||
        typeof p == "number" ||
        typeof p == "bigint"
      )
        return ((p = Gc("" + p, x.mode, z)), (p.return = x), p);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case Q:
            return (
              (z = Zu(p.type, p.key, p.props, null, x.mode, z)),
              Dl(z, p),
              (z.return = x),
              z
            );
          case V:
            return ((p = Vc(p, x.mode, z)), (p.return = x), p);
          case ht:
            return ((p = vn(p)), w(x, p, z));
        }
        if (it(p) || ut(p))
          return ((p = fn(p, x.mode, z, null)), (p.return = x), p);
        if (typeof p.then == "function") return w(x, ei(p), z);
        if (p.$$typeof === U) return w(x, Wu(x, p), z);
        li(x, p);
      }
      return null;
    }
    function A(x, p, z, H) {
      var P = p !== null ? p.key : null;
      if (
        (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
      )
        return P !== null ? null : s(x, p, "" + z, H);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Q:
            return z.key === P ? v(x, p, z, H) : null;
          case V:
            return z.key === P ? M(x, p, z, H) : null;
          case ht:
            return ((z = vn(z)), A(x, p, z, H));
        }
        if (it(z) || ut(z)) return P !== null ? null : C(x, p, z, H, null);
        if (typeof z.then == "function") return A(x, p, ei(z), H);
        if (z.$$typeof === U) return A(x, p, Wu(x, z), H);
        li(x, z);
      }
      return null;
    }
    function R(x, p, z, H, P) {
      if (
        (typeof H == "string" && H !== "") ||
        typeof H == "number" ||
        typeof H == "bigint"
      )
        return ((x = x.get(z) || null), s(p, x, "" + H, P));
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case Q:
            return (
              (x = x.get(H.key === null ? z : H.key) || null),
              v(p, x, H, P)
            );
          case V:
            return (
              (x = x.get(H.key === null ? z : H.key) || null),
              M(p, x, H, P)
            );
          case ht:
            return ((H = vn(H)), R(x, p, z, H, P));
        }
        if (it(H) || ut(H))
          return ((x = x.get(z) || null), C(p, x, H, P, null));
        if (typeof H.then == "function") return R(x, p, z, ei(H), P);
        if (H.$$typeof === U) return R(x, p, z, Wu(p, H), P);
        li(p, H);
      }
      return null;
    }
    function F(x, p, z, H) {
      for (
        var P = null, Et = null, ft = p, st = (p = 0), $t = null;
        ft !== null && st < z.length;
        st++
      ) {
        ft.index > st ? (($t = ft), (ft = null)) : ($t = ft.sibling);
        var xt = A(x, ft, z[st], H);
        if (xt === null) {
          ft === null && (ft = $t);
          break;
        }
        (t && ft && xt.alternate === null && e(x, ft),
          (p = u(xt, p, st)),
          Et === null ? (P = xt) : (Et.sibling = xt),
          (Et = xt),
          (ft = $t));
      }
      if (st === z.length) return (l(x, ft), bt && hl(x, st), P);
      if (ft === null) {
        for (; st < z.length; st++)
          ((ft = w(x, z[st], H)),
            ft !== null &&
              ((p = u(ft, p, st)),
              Et === null ? (P = ft) : (Et.sibling = ft),
              (Et = ft)));
        return (bt && hl(x, st), P);
      }
      for (ft = n(ft); st < z.length; st++)
        (($t = R(ft, x, st, z[st], H)),
          $t !== null &&
            (t &&
              ((xt = $t.alternate),
              xt !== null && ft.delete(xt.key === null ? st : xt.key)),
            (p = u($t, p, st)),
            Et === null ? (P = $t) : (Et.sibling = $t),
            (Et = $t)));
      return (
        t &&
          ft.forEach(function (Wl) {
            return e(x, Wl);
          }),
        bt && hl(x, st),
        P
      );
    }
    function nt(x, p, z, H) {
      if (z == null) throw Error(o(151));
      for (
        var P = null, Et = null, ft = p, st = (p = 0), $t = null, xt = z.next();
        ft !== null && !xt.done;
        st++, xt = z.next()
      ) {
        ft.index > st ? (($t = ft), (ft = null)) : ($t = ft.sibling);
        var Wl = A(x, ft, xt.value, H);
        if (Wl === null) {
          ft === null && (ft = $t);
          break;
        }
        (t && ft && Wl.alternate === null && e(x, ft),
          (p = u(Wl, p, st)),
          Et === null ? (P = Wl) : (Et.sibling = Wl),
          (Et = Wl),
          (ft = $t));
      }
      if (xt.done) return (l(x, ft), bt && hl(x, st), P);
      if (ft === null) {
        for (; !xt.done; st++, xt = z.next())
          ((xt = w(x, xt.value, H)),
            xt !== null &&
              ((p = u(xt, p, st)),
              Et === null ? (P = xt) : (Et.sibling = xt),
              (Et = xt)));
        return (bt && hl(x, st), P);
      }
      for (ft = n(ft); !xt.done; st++, xt = z.next())
        ((xt = R(ft, x, st, xt.value, H)),
          xt !== null &&
            (t &&
              (($t = xt.alternate),
              $t !== null && ft.delete($t.key === null ? st : $t.key)),
            (p = u(xt, p, st)),
            Et === null ? (P = xt) : (Et.sibling = xt),
            (Et = xt)));
      return (
        t &&
          ft.forEach(function (tg) {
            return e(x, tg);
          }),
        bt && hl(x, st),
        P
      );
    }
    function gt(x, p, z, H) {
      if (
        (typeof z == "object" &&
          z !== null &&
          z.type === et &&
          z.key === null &&
          z.props.ref === void 0 &&
          (z = z.props.children),
        typeof z == "object" && z !== null)
      ) {
        switch (z.$$typeof) {
          case Q:
            t: {
              for (var P = z.key; p !== null;) {
                if (p.key === P) {
                  if (((P = z.type), P === et)) {
                    if (p.tag === 7) {
                      (l(x, p.sibling),
                        (H = a(p, z.props.children)),
                        Dl(H, z),
                        (H.return = x),
                        (x = H));
                      break t;
                    }
                  } else if (
                    p.elementType === P ||
                    (typeof P == "object" &&
                      P !== null &&
                      P.$$typeof === ht &&
                      vn(P) === p.type)
                  ) {
                    (l(x, p.sibling),
                      (H = a(p, z.props)),
                      Dl(H, z),
                      (H.return = x),
                      (x = H));
                    break t;
                  }
                  l(x, p);
                  break;
                } else e(x, p);
                p = p.sibling;
              }
              z.type === et
                ? ((H = fn(z.props.children, x.mode, H, z.key)),
                  Dl(H, z),
                  (H.return = x),
                  (x = H))
                : ((H = Zu(z.type, z.key, z.props, null, x.mode, H)),
                  Dl(H, z),
                  (H.return = x),
                  (x = H));
            }
            return c(x);
          case V:
            t: {
              for (P = z.key; p !== null;) {
                if (p.key === P)
                  if (
                    p.tag === 4 &&
                    p.stateNode.containerInfo === z.containerInfo &&
                    p.stateNode.implementation === z.implementation
                  ) {
                    (l(x, p.sibling),
                      (H = a(p, z.children || [])),
                      (H.return = x),
                      (x = H));
                    break t;
                  } else {
                    l(x, p);
                    break;
                  }
                else e(x, p);
                p = p.sibling;
              }
              ((H = Vc(z, x.mode, H)), (H.return = x), (x = H));
            }
            return c(x);
          case ht:
            return ((z = vn(z)), gt(x, p, z, H));
        }
        if (it(z)) return F(x, p, z, H);
        if (ut(z)) {
          if (((P = ut(z)), typeof P != "function")) throw Error(o(150));
          return ((z = P.call(z)), nt(x, p, z, H));
        }
        if (typeof z.then == "function") return gt(x, p, ei(z), H);
        if (z.$$typeof === U) return gt(x, p, Wu(x, z), H);
        li(x, z);
      }
      return (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
        ? ((z = "" + z),
          p !== null && p.tag === 6
            ? (l(x, p.sibling), (H = a(p, z)), (H.return = x), (x = H))
            : (l(x, p), (H = Gc(z, x.mode, H)), (H.return = x), (x = H)),
          c(x))
        : l(x, p);
    }
    return function (x, p, z, H) {
      try {
        Va = 0;
        var P = gt(x, p, z, H);
        return ((Kn = null), P);
      } catch (ft) {
        if (ft === Zn || ft === Pu) throw ft;
        var Et = ye(29, ft, null, x.mode);
        return ((Et.lanes = H), (Et.return = x), Et);
      }
    };
  }
  var yn = Tr(!0),
    Er = Tr(!1),
    Ul = !1;
  function Ic(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Pc(t, e) {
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
    if (((n = n.shared), (_t & 2) !== 0)) {
      var a = n.pending;
      return (
        a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
        (n.pending = e),
        (e = Qu(t)),
        ur(t, null, l),
        e
      );
    }
    return (Xu(t, n, e, l), Qu(t));
  }
  function Xa(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), os(t, l));
    }
  }
  function tf(t, e) {
    var l = t.updateQueue,
      n = t.alternate;
    if (n !== null && ((n = n.updateQueue), l === n)) {
      var a = null,
        u = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (u === null ? (a = u = c) : (u = u.next = c), (l = l.next));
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
  var ef = !1;
  function Qa() {
    if (ef) {
      var t = Qn;
      if (t !== null) throw t;
    }
  }
  function Za(t, e, l, n) {
    ef = !1;
    var a = t.updateQueue;
    Ul = !1;
    var u = a.firstBaseUpdate,
      c = a.lastBaseUpdate,
      s = a.shared.pending;
    if (s !== null) {
      a.shared.pending = null;
      var v = s,
        M = v.next;
      ((v.next = null), c === null ? (u = M) : (c.next = M), (c = v));
      var C = t.alternate;
      C !== null &&
        ((C = C.updateQueue),
        (s = C.lastBaseUpdate),
        s !== c &&
          (s === null ? (C.firstBaseUpdate = M) : (s.next = M),
          (C.lastBaseUpdate = v)));
    }
    if (u !== null) {
      var w = a.baseState;
      ((c = 0), (C = M = v = null), (s = u));
      do {
        var A = s.lane & -536870913,
          R = A !== s.lane;
        if (R ? (Tt & A) === A : (n & A) === A) {
          (A !== 0 && A === mn && (ef = !0),
            C !== null &&
              (C = C.next =
                {
                  lane: 0,
                  tag: s.tag,
                  payload: s.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var F = t,
              nt = s;
            A = e;
            var gt = l;
            switch (nt.tag) {
              case 1:
                if (((F = nt.payload), typeof F == "function")) {
                  w = F.call(gt, w, A);
                  break t;
                }
                w = F;
                break t;
              case 3:
                F.flags = (F.flags & -65537) | 128;
              case 0:
                if (
                  ((F = nt.payload),
                  (A = typeof F == "function" ? F.call(gt, w, A) : F),
                  A == null)
                )
                  break t;
                w = Z({}, w, A);
                break t;
              case 2:
                Ul = !0;
            }
          }
          ((A = s.callback),
            A !== null &&
              ((t.flags |= 64),
              R && (t.flags |= 8192),
              (R = a.callbacks),
              R === null ? (a.callbacks = [A]) : R.push(A)));
        } else
          ((R = {
            lane: A,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null,
          }),
            C === null ? ((M = C = R), (v = w)) : (C = C.next = R),
            (c |= A));
        if (((s = s.next), s === null)) {
          if (((s = a.shared.pending), s === null)) break;
          ((R = s),
            (s = R.next),
            (R.next = null),
            (a.lastBaseUpdate = R),
            (a.shared.pending = null));
        }
      } while (!0);
      (C === null && (v = w),
        (a.baseState = v),
        (a.firstBaseUpdate = M),
        (a.lastBaseUpdate = C),
        u === null && (a.shared.lanes = 0),
        (Vl |= c),
        (t.lanes = c),
        (t.memoizedState = w));
    }
  }
  function Ar(t, e) {
    if (typeof t != "function") throw Error(o(191, t));
    t.call(e);
  }
  function Nr(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) Ar(l[t], e);
  }
  var Hl = re(null),
    ni = re(0);
  function xr(t, e) {
    ((t = Tl), Ct(ni, t), Ct(Hl, e), (Tl = t | e.baseLanes));
  }
  function lf() {
    (Ct(ni, Tl), Ct(Hl, Hl.current));
  }
  function nf() {
    ((Tl = ni.current), Zt(Hl), Zt(ni));
  }
  var ae = re(null),
    se = null;
  function wl(t) {
    var e = t.alternate;
    (Ct(ue, ue.current & 1),
      Ct(ae, t),
      se === null &&
        (e === null || Hl.current !== null || e.memoizedState !== null) &&
        (se = t));
  }
  function af(t) {
    (Ct(ue, ue.current), Ct(ae, t), se === null && (se = t));
  }
  function Mr(t) {
    t.tag === 22
      ? (Ct(ue, ue.current), Ct(ae, t), se === null && (se = t))
      : Yl();
  }
  function Yl() {
    (Ct(ue, ue.current), Ct(ae, ae.current));
  }
  function ze(t) {
    (Zt(ae), se === t && (se = null), Zt(ue));
  }
  var ue = re(0);
  function Ka(t, e) {
    (Ct(ae, ae.current), Ct(ue, e));
  }
  function uf(t) {
    (Zt(ue), Zt(ae), se === t && (se = null));
  }
  function ai(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Ro(l) || Co(l)))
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
    Jt = null,
    ui = !1,
    Jn = !1,
    bn = !1,
    ii = 0,
    Ja = 0,
    Fn = null,
    T1 = 0;
  function Gt() {
    throw Error(o(321));
  }
  function cf(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!_e(t[l], e[l])) return !1;
    return !0;
  }
  function ff(t, e, l, n, a, u) {
    return (
      (yl = u),
      (vt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (I.H = t === null || t.memoizedState === null ? o0 : s0),
      (bn = !1),
      (u = l(n, a)),
      (bn = !1),
      Jn && (u = zr(e, l, n, a)),
      _r(t),
      u
    );
  }
  function _r(t) {
    I.H = mi;
    var e = jt !== null && jt.next !== null;
    if (((yl = 0), (Jt = jt = vt = null), (ui = !1), (Ja = 0), (Fn = null), e))
      throw Error(o(300));
    t === null ||
      Ft ||
      ((t = t.dependencies), t !== null && ku(t) && (Ft = !0));
  }
  function zr(t, e, l, n) {
    vt = t;
    var a = 0;
    do {
      if ((Jn && (Fn = null), (Ja = 0), (Jn = !1), 25 <= a))
        throw Error(o(301));
      if (((a += 1), (Jt = jt = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((I.H = R1), (u = e(l, n)));
    } while (Jn);
    return u;
  }
  function E1() {
    var t = I.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Fa(e) : e),
      (t = t.useState()[0]),
      (jt !== null ? jt.memoizedState : null) !== t && (vt.flags |= 1024),
      e
    );
  }
  function of() {
    var t = ii !== 0;
    return ((ii = 0), t);
  }
  function sf(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function rf(t) {
    if (ui) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      ui = !1;
    }
    ((yl = 0), (Jt = jt = vt = null), (Jn = !1), (Ja = ii = 0), (Fn = null));
  }
  function me() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Jt === null ? (vt.memoizedState = Jt = t) : (Jt = Jt.next = t), Jt);
  }
  function Xt() {
    if (jt === null) {
      var t = vt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = jt.next;
    var e = Jt === null ? vt.memoizedState : Jt.next;
    if (e !== null) ((Jt = e), (jt = t));
    else {
      if (t === null)
        throw vt.alternate === null ? Error(o(467)) : Error(o(310));
      ((jt = t),
        (t = {
          memoizedState: jt.memoizedState,
          baseState: jt.baseState,
          baseQueue: jt.baseQueue,
          queue: jt.queue,
          next: null,
        }),
        Jt === null ? (vt.memoizedState = Jt = t) : (Jt = Jt.next = t));
    }
    return Jt;
  }
  function ci() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Fa(t) {
    var e = Ja;
    return (
      (Ja += 1),
      Fn === null && (Fn = []),
      (t = br(Fn, t, e)),
      (e = vt),
      (Jt === null ? e.memoizedState : Jt.next) === null &&
        ((e = e.alternate),
        (I.H = e === null || e.memoizedState === null ? o0 : s0)),
      t
    );
  }
  function fi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Fa(t);
      if (t.$$typeof === L) return;
      if (t.$$typeof === U) return ne(t);
    }
    throw Error(o(438, String(t)));
  }
  function df(t) {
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
      l === null && ((l = ci()), (vt.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++) l[n] = ee;
    return (e.index++, l);
  }
  function bl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function oi(t) {
    var e = Xt();
    return mf(e, jt, t);
  }
  function mf(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = l;
    var a = t.baseQueue,
      u = n.pending;
    if (u !== null) {
      if (a !== null) {
        var c = a.next;
        ((a.next = u.next), (u.next = c));
      }
      ((e.baseQueue = a = u), (n.pending = null));
    }
    if (((u = t.baseState), a === null)) t.memoizedState = u;
    else {
      e = a.next;
      var s = (c = null),
        v = null,
        M = e,
        C = !1;
      do {
        var w = M.lane & -536870913;
        if (w !== M.lane ? (Tt & w) === w : (yl & w) === w) {
          var A = M.revertLane;
          if (A === 0)
            (v !== null &&
              (v = v.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: M.action,
                  hasEagerState: M.hasEagerState,
                  eagerState: M.eagerState,
                  next: null,
                }),
              w === mn && (C = !0));
          else if ((yl & A) === A) {
            ((M = M.next), A === mn && (C = !0));
            continue;
          } else
            ((w = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null,
            }),
              v === null ? ((s = v = w), (c = u)) : (v = v.next = w),
              (vt.lanes |= A),
              (Vl |= A));
          ((w = M.action),
            bn && l(u, w),
            (u = M.hasEagerState ? M.eagerState : l(u, w)));
        } else
          ((A = {
            lane: w,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null,
          }),
            v === null ? ((s = v = A), (c = u)) : (v = v.next = A),
            (vt.lanes |= w),
            (Vl |= w));
        M = M.next;
      } while (M !== null && M !== e);
      if (
        (v === null ? (c = u) : (v.next = s),
        !_e(u, t.memoizedState) && ((Ft = !0), C && ((l = Qn), l !== null)))
      )
        throw l;
      ((t.memoizedState = u),
        (t.baseState = c),
        (t.baseQueue = v),
        (n.lastRenderedState = u));
    }
    return (a === null && (n.lanes = 0), [t.memoizedState, n.dispatch]);
  }
  function hf(t) {
    var e = Xt(),
      l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch,
      a = l.pending,
      u = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var c = (a = a.next);
      do ((u = t(u, c.action)), (c = c.next));
      while (c !== a);
      (_e(u, e.memoizedState) || (Ft = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (l.lastRenderedState = u));
    }
    return [u, n];
  }
  function Rr(t, e, l) {
    var n = vt,
      a = Xt(),
      u = bt;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var c = !_e((jt || a).memoizedState, l);
    if (
      (c && ((a.memoizedState = l), (Ft = !0)),
      (a = a.queue),
      yf(Dr.bind(null, n, a, t), [t]),
      (t =
        a.getSnapshot !== e ||
        c ||
        (Jt !== null && (Jt.memoizedState.tag & 1) !== 0)),
      $n(t ? 9 : 8, { destroy: void 0 }, Or.bind(null, n, a, l, e), null),
      t)
    ) {
      if (((n.flags |= 2048), Bt === null)) throw Error(o(349));
      u || (yl & 127) !== 0 || Cr(n, e, l);
    }
    return l;
  }
  function Cr(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = vt.updateQueue),
      e === null
        ? ((e = ci()), (vt.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function Or(t, e, l, n) {
    ((e.value = l), (e.getSnapshot = n), Ur(e) && jr(t));
  }
  function Dr(t, e, l) {
    return l(function () {
      Ur(e) && jr(t);
    });
  }
  function Ur(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !_e(t, l);
    } catch {
      return !0;
    }
  }
  function jr(t) {
    var e = cn(t, 2);
    e !== null && Te(e, t, 2);
  }
  function vf(t) {
    var e = me();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), bn)) {
        xl(!0);
        try {
          l();
        } finally {
          xl(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: bl,
        lastRenderedState: t,
      }),
      e
    );
  }
  function Br(t, e, l, n) {
    return ((t.baseState = l), mf(t, jt, typeof n == "function" ? n : bl));
  }
  function A1(t, e, l, n, a) {
    if (di(t)) throw Error(o(485));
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
        then: function (c) {
          u.listeners.push(c);
        },
      };
      (I.T !== null ? l(!0) : (u.isTransition = !1),
        n(u),
        (l = e.pending),
        l === null
          ? ((u.next = e.pending = u), Hr(e, u))
          : ((u.next = l.next), (e.pending = l.next = u)));
    }
  }
  function Hr(t, e) {
    var l = e.action,
      n = e.payload,
      a = t.state;
    if (e.isTransition) {
      var u = I.T,
        c = {};
      ((c.types = u !== null ? u.types : null), (I.T = c));
      try {
        var s = l(a, n),
          v = I.S;
        (v !== null && v(c, s), wr(t, e, s));
      } catch (M) {
        gf(t, e, M);
      } finally {
        (u !== null && c.types !== null && (u.types = c.types), (I.T = u));
      }
    } else
      try {
        ((u = l(a, n)), wr(t, e, u));
      } catch (M) {
        gf(t, e, M);
      }
  }
  function wr(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (n) {
            Yr(t, e, n);
          },
          function (n) {
            return gf(t, e, n);
          },
        )
      : Yr(t, e, l);
  }
  function Yr(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      Lr(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), Hr(t, l))));
  }
  function gf(t, e, l) {
    var n = t.pending;
    if (((t.pending = null), n !== null)) {
      n = n.next;
      do ((e.status = "rejected"), (e.reason = l), Lr(e), (e = e.next));
      while (e !== n);
    }
    t.action = null;
  }
  function Lr(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function qr(t, e) {
    return e;
  }
  function Gr(t, e) {
    if (bt) {
      var l = Bt.formState;
      if (l !== null) {
        t: {
          var n = vt;
          if (bt) {
            if (Ht) {
              e: {
                for (var a = Ht, u = Le; a.nodeType !== 8;) {
                  if (!u) {
                    a = null;
                    break e;
                  }
                  if (((a = Ge(a.nextSibling)), a === null)) {
                    a = null;
                    break e;
                  }
                }
                ((u = a.data), (a = u === "F!" || u === "F" ? a : null));
              }
              if (a) {
                ((Ht = Ge(a.nextSibling)), (n = a.data === "F!"));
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
        lastRenderedReducer: qr,
        lastRenderedState: e,
      }),
      (l.queue = n),
      (l = i0.bind(null, vt, n)),
      (n.dispatch = l),
      (n = vf(!1)),
      (u = Ef.bind(null, vt, !1, n.queue)),
      (n = me()),
      (a = { state: e, dispatch: null, action: t, pending: null }),
      (n.queue = a),
      (l = A1.bind(null, vt, a, u, l)),
      (a.dispatch = l),
      (n.memoizedState = t),
      [e, l, !1]
    );
  }
  function Vr(t) {
    var e = Xt();
    return Xr(e, jt, t);
  }
  function Xr(t, e, l) {
    if (
      ((e = mf(t, e, qr)[0]),
      (t = oi(bl)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var n = Fa(e);
      } catch (c) {
        throw c === Zn ? Pu : c;
      }
    else n = e;
    e = Xt();
    var a = e.queue,
      u = a.dispatch;
    return (
      l !== e.memoizedState &&
        ((vt.flags |= 2048),
        $n(9, { destroy: void 0 }, N1.bind(null, a, l), null)),
      [n, u, t]
    );
  }
  function N1(t, e) {
    t.action = e;
  }
  function Qr(t) {
    var e = Xt(),
      l = jt;
    if (l !== null) return Xr(e, l, t);
    (Xt(), (e = e.memoizedState), (l = Xt()));
    var n = l.queue.dispatch;
    return ((l.memoizedState = t), [e, n, !1]);
  }
  function $n(t, e, l, n) {
    return (
      (t = { tag: t, create: l, deps: n, inst: e, next: null }),
      (e = vt.updateQueue),
      e === null && ((e = ci()), (vt.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((n = l.next), (l.next = t), (t.next = n), (e.lastEffect = t)),
      t
    );
  }
  function Zr() {
    return Xt().memoizedState;
  }
  function si(t, e, l, n) {
    var a = me();
    ((vt.flags |= t),
      (a.memoizedState = $n(
        1 | e,
        { destroy: void 0 },
        l,
        n === void 0 ? null : n,
      )));
  }
  function ri(t, e, l, n) {
    var a = Xt();
    n = n === void 0 ? null : n;
    var u = a.memoizedState.inst;
    jt !== null && n !== null && cf(n, jt.memoizedState.deps)
      ? (a.memoizedState = $n(e, u, l, n))
      : ((vt.flags |= t), (a.memoizedState = $n(1 | e, u, l, n)));
  }
  function Kr(t, e) {
    si(8390656, 8, t, e);
  }
  function yf(t, e) {
    ri(2048, 8, t, e);
  }
  function x1(t) {
    vt.flags |= 4;
    var e = vt.updateQueue;
    if (e === null) ((e = ci()), (vt.updateQueue = e), (e.events = [t]));
    else {
      var l = e.events;
      l === null ? (e.events = [t]) : l.push(t);
    }
  }
  function Jr(t) {
    var e = Xt().memoizedState;
    return (
      x1({ ref: e, nextImpl: t }),
      function () {
        if ((_t & 2) !== 0) throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function Fr(t, e) {
    return ri(4, 2, t, e);
  }
  function $r(t, e) {
    return ri(4, 4, t, e);
  }
  function kr(t, e) {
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
  function Wr(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), ri(4, 4, kr.bind(null, e, t), l));
  }
  function bf() {}
  function Ir(t, e) {
    var l = Xt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && cf(e, n[1]) ? n[0] : ((l.memoizedState = [t, e]), t);
  }
  function Pr(t, e) {
    var l = Xt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && cf(e, n[1])) return n[0];
    if (((n = t()), bn)) {
      xl(!0);
      try {
        t();
      } finally {
        xl(!1);
      }
    }
    return ((l.memoizedState = [n, e]), n);
  }
  function pf(t, e, l) {
    return l === void 0 || ((yl & 1073741824) !== 0 && (Tt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = od()), (vt.lanes |= t), (Vl |= t), l);
  }
  function t0(t, e, l, n) {
    return _e(l, e)
      ? l
      : Hl.current !== null
        ? ((t = pf(t, l, n)), _e(t, e) || (Ft = !0), t)
        : (yl & 106) === 0 || ((yl & 1073741824) !== 0 && (Tt & 261930) === 0)
          ? ((Ft = !0), (t.memoizedState = l))
          : ((t = od()), (vt.lanes |= t), (Vl |= t), e);
  }
  function e0(t, e, l, n, a) {
    var u = ct.p;
    ct.p = u !== 0 && 8 > u ? u : 8;
    var c = I.T,
      s = {};
    ((s.types = c !== null ? c.types : null), (I.T = s), Ef(t, !1, e, l));
    try {
      var v = a(),
        M = I.S;
      if (
        (M !== null && M(s, v),
        v !== null && typeof v == "object" && typeof v.then == "function")
      ) {
        var C = S1(v, n);
        $a(t, e, C, De(t));
      } else $a(t, e, n, De(t));
    } catch (w) {
      $a(t, e, { then: function () {}, status: "rejected", reason: w }, De());
    } finally {
      ((ct.p = u),
        c !== null && s.types !== null && (c.types = s.types),
        (I.T = c));
    }
  }
  function M1() {}
  function Sf(t, e, l, n) {
    if (t.tag !== 5) throw Error(o(476));
    var a = l0(t).queue;
    e0(
      t,
      a,
      e,
      Qt,
      l === null
        ? M1
        : function () {
            return (n0(t), l(n));
          },
    );
  }
  function l0(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Qt,
      baseState: Qt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: bl,
        lastRenderedState: Qt,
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
          lastRenderedReducer: bl,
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
  function n0(t) {
    var e = l0(t);
    (e.next === null && (e = t.alternate.memoizedState),
      $a(t, e.next.queue, {}, De()));
  }
  function Tf() {
    return ne(ha);
  }
  function a0() {
    return Xt().memoizedState;
  }
  function u0() {
    return Xt().memoizedState;
  }
  function _1(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = De();
          t = jl(l);
          var n = Bl(e, t, l);
          (n !== null && (Te(n, e, l), Xa(n, e, l)),
            (e = { cache: Fc() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function z1(t, e, l) {
    var n = De();
    ((l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      di(t)
        ? c0(e, l)
        : ((l = Lc(t, e, l, n)), l !== null && (Te(l, t, n), f0(l, e, n))));
  }
  function i0(t, e, l) {
    var n = De();
    $a(t, e, l, n);
  }
  function $a(t, e, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (di(t)) c0(e, a);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var c = e.lastRenderedState,
            s = u(c, l);
          if (((a.hasEagerState = !0), (a.eagerState = s), _e(s, c)))
            return (Xu(t, e, a, 0), Bt === null && Vu(), !1);
        } catch {}
      if (((l = Lc(t, e, a, n)), l !== null))
        return (Te(l, t, n), f0(l, e, n), !0);
    }
    return !1;
  }
  function Ef(t, e, l, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: mo(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      di(t))
    ) {
      if (e) throw Error(o(479));
    } else ((e = Lc(t, l, n, 2)), e !== null && Te(e, t, 2));
  }
  function di(t) {
    var e = t.alternate;
    return t === vt || (e !== null && e === vt);
  }
  function c0(t, e) {
    Jn = ui = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function f0(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), os(t, l));
    }
  }
  var mi = {
      readContext: ne,
      use: fi,
      useCallback: Gt,
      useContext: Gt,
      useEffect: Gt,
      useImperativeHandle: Gt,
      useLayoutEffect: Gt,
      useInsertionEffect: Gt,
      useMemo: Gt,
      useReducer: Gt,
      useRef: Gt,
      useState: Gt,
      useDebugValue: Gt,
      useDeferredValue: Gt,
      useTransition: Gt,
      useSyncExternalStore: Gt,
      useId: Gt,
      useHostTransitionStatus: Gt,
      useFormState: Gt,
      useActionState: Gt,
      useOptimistic: Gt,
      useMemoCache: Gt,
      useCacheRefresh: Gt,
      useEffectEvent: Gt,
    },
    o0 = {
      readContext: ne,
      use: fi,
      useCallback: function (t, e) {
        return ((me().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: ne,
      useEffect: Kr,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          si(4194308, 4, kr.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return si(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        si(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = me();
        e = e === void 0 ? null : e;
        var n = t();
        if (bn) {
          xl(!0);
          try {
            t();
          } finally {
            xl(!1);
          }
        }
        return ((l.memoizedState = [n, e]), n);
      },
      useReducer: function (t, e, l) {
        var n = me();
        if (l !== void 0) {
          var a = l(e);
          if (bn) {
            xl(!0);
            try {
              l(e);
            } finally {
              xl(!1);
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
          (t = t.dispatch = z1.bind(null, vt, t)),
          [n.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = me();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = vf(t);
        var e = t.queue,
          l = i0.bind(null, vt, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: bf,
      useDeferredValue: function (t, e) {
        var l = me();
        return pf(l, t, e);
      },
      useTransition: function () {
        var t = vf(!1);
        return (
          (t = e0.bind(null, vt, t.queue, !0, !1)),
          (me().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var n = vt,
          a = me();
        if (bt) {
          if (l === void 0) throw Error(o(407));
          l = l();
        } else {
          if (((l = e()), Bt === null)) throw Error(o(349));
          (Tt & 127) !== 0 || Cr(n, e, l);
        }
        a.memoizedState = l;
        var u = { value: l, getSnapshot: e };
        return (
          (a.queue = u),
          Kr(Dr.bind(null, n, u, t), [t]),
          (n.flags |= 2048),
          $n(9, { destroy: void 0 }, Or.bind(null, n, u, l, e), null),
          l
        );
      },
      useId: function () {
        var t = me(),
          e = Bt.identifierPrefix;
        if (bt) {
          var l = Pe,
            n = Ie;
          ((l = (n & ~(1 << (32 - xe(n) - 1))).toString(32) + l),
            (e = "_" + e + "R_" + l),
            (l = ii++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "_"));
        } else ((l = T1++), (e = "_" + e + "r_" + l.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Tf,
      useFormState: Gr,
      useActionState: Gr,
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
          (e = Ef.bind(null, vt, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: df,
      useCacheRefresh: function () {
        return (me().memoizedState = _1.bind(null, vt));
      },
      useEffectEvent: function (t) {
        var e = me(),
          l = { impl: t };
        return (
          (e.memoizedState = l),
          function () {
            if ((_t & 2) !== 0) throw Error(o(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    s0 = {
      readContext: ne,
      use: fi,
      useCallback: Ir,
      useContext: ne,
      useEffect: yf,
      useImperativeHandle: Wr,
      useInsertionEffect: Fr,
      useLayoutEffect: $r,
      useMemo: Pr,
      useReducer: oi,
      useRef: Zr,
      useState: function () {
        return oi(bl);
      },
      useDebugValue: bf,
      useDeferredValue: function (t, e) {
        var l = Xt();
        return t0(l, jt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = oi(bl)[0],
          e = Xt().memoizedState;
        return [typeof t == "boolean" ? t : Fa(t), e];
      },
      useSyncExternalStore: Rr,
      useId: a0,
      useHostTransitionStatus: Tf,
      useFormState: Vr,
      useActionState: Vr,
      useOptimistic: function (t, e) {
        var l = Xt();
        return Br(l, jt, t, e);
      },
      useMemoCache: df,
      useCacheRefresh: u0,
      useEffectEvent: Jr,
    },
    R1 = {
      readContext: ne,
      use: fi,
      useCallback: Ir,
      useContext: ne,
      useEffect: yf,
      useImperativeHandle: Wr,
      useInsertionEffect: Fr,
      useLayoutEffect: $r,
      useMemo: Pr,
      useReducer: hf,
      useRef: Zr,
      useState: function () {
        return hf(bl);
      },
      useDebugValue: bf,
      useDeferredValue: function (t, e) {
        var l = Xt();
        return jt === null ? pf(l, t, e) : t0(l, jt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = hf(bl)[0],
          e = Xt().memoizedState;
        return [typeof t == "boolean" ? t : Fa(t), e];
      },
      useSyncExternalStore: Rr,
      useId: a0,
      useHostTransitionStatus: Tf,
      useFormState: Qr,
      useActionState: Qr,
      useOptimistic: function (t, e) {
        var l = Xt();
        return jt !== null
          ? Br(l, jt, t, e)
          : ((l.baseState = t), [t, l.queue.dispatch]);
      },
      useMemoCache: df,
      useCacheRefresh: u0,
      useEffectEvent: Jr,
    };
  function Af(t, e, l, n) {
    ((e = t.memoizedState),
      (l = l(n, e)),
      (l = l == null ? e : Z({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var Nf = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var n = De(),
        a = jl(n);
      ((a.payload = e),
        l != null && (a.callback = l),
        (e = Bl(t, a, n)),
        e !== null && (Te(e, t, n), Xa(e, t, n)));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var n = De(),
        a = jl(n);
      ((a.tag = 1),
        (a.payload = e),
        l != null && (a.callback = l),
        (e = Bl(t, a, n)),
        e !== null && (Te(e, t, n), Xa(e, t, n)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = De(),
        n = jl(l);
      ((n.tag = 2),
        e != null && (n.callback = e),
        (e = Bl(t, n, l)),
        e !== null && (Te(e, t, l), Xa(e, t, l)));
    },
  };
  function r0(t, e, l, n, a, u, c) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(n, u, c)
        : e.prototype && e.prototype.isPureReactComponent
          ? !Ba(l, n) || !Ba(a, u)
          : !0
    );
  }
  function d0(t, e, l, n) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, n),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, n),
      e.state !== t && Nf.enqueueReplaceState(e, e.state, null));
  }
  function pn(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e) n !== "ref" && (l[n] = e[n]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = Z({}, l));
      for (var a in t) l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function m0(t) {
    Gu(t);
  }
  function h0(t) {
    console.error(t);
  }
  function v0(t) {
    Gu(t);
  }
  function hi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function g0(t, e, l) {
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
  function xf(t, e, l) {
    return (
      (l = jl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        hi(t, e);
      }),
      l
    );
  }
  function y0(t) {
    return ((t = jl(t)), (t.tag = 3), t);
  }
  function b0(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = n.value;
      ((t.payload = function () {
        return a(u);
      }),
        (t.callback = function () {
          g0(e, l, n);
        }));
    }
    var c = l.stateNode;
    c !== null &&
      typeof c.componentDidCatch == "function" &&
      (t.callback = function () {
        (g0(e, l, n),
          typeof a != "function" &&
            (Xl === null ? (Xl = new Set([this])) : Xl.add(this)));
        var s = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: s !== null ? s : "",
        });
      });
  }
  function C1(t, e, l, n, a) {
    if (
      ((l.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && rn(e, l, a, !0),
        (l = ae.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return (
              se === null ? Bi() : l.alternate === null && Vt === 0 && (Vt = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = a),
              n === ti
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([n])) : e.add(n),
                  oo(t, n, a)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              n === ti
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
                  oo(t, n, a)),
              !1
            );
        }
        throw Error(o(435, l.tag));
      }
      return (oo(t, n, a), Bi(), !1);
    }
    if (bt)
      return (
        (e = ae.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = a),
            n !== Qc && ((t = Error(o(422), { cause: n })), Ya(He(t, l))))
          : (n !== Qc && ((e = Error(o(423), { cause: n })), Ya(He(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (a &= -a),
            (t.lanes |= a),
            (n = He(n, l)),
            (a = xf(t.stateNode, n, a)),
            tf(t, a),
            Vt !== 4 && (Vt = 2)),
        !1
      );
    var u = Error(o(520), { cause: n });
    if (
      ((u = He(u, l)),
      nu === null ? (nu = [u]) : nu.push(u),
      Vt !== 4 && (Vt = 2),
      e === null)
    )
      return !0;
    ((n = He(n, l)), (l = e));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = a & -a),
            (l.lanes |= t),
            (t = xf(l.stateNode, n, t)),
            tf(l, t),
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
              (a = y0(a)),
              b0(a, t, l, n),
              tf(l, a),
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
  var Mf = Error(o(461)),
    Ft = !1;
  function kt(t, e, l, n) {
    e.child = t === null ? Er(e, null, l, n) : yn(e, t.child, l, n);
  }
  function p0(t, e, l, n, a) {
    l = l.render;
    var u = e.ref;
    if ("ref" in n) {
      var c = {};
      for (var s in n) s !== "ref" && (c[s] = n[s]);
    } else c = n;
    return (
      dn(e),
      (n = ff(t, e, l, c, u, a)),
      (s = of()),
      t !== null && !Ft
        ? (sf(t, e, a), pl(t, e, a))
        : (bt && s && Ju(e), (e.flags |= 1), kt(t, e, n, a), e.child)
    );
  }
  function S0(t, e, l, n, a) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" &&
        !qc(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = u), T0(t, e, u, n, a))
        : ((t = Zu(l.type, null, n, e, e.mode, a)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !jf(t, a))) {
      var c = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : Ba), l(c, n) && t.ref === e.ref)
      )
        return pl(t, e, a);
    }
    return (
      (e.flags |= 1),
      (t = ml(u, n)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function T0(t, e, l, n, a) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Ba(u, n) && t.ref === e.ref)
        if (((Ft = !1), (e.pendingProps = n = u), jf(t, a)))
          (t.flags & 131072) !== 0 && (Ft = !0);
        else return ((e.lanes = t.lanes), pl(t, e, a));
    }
    return _f(t, e, l, n, a);
  }
  function E0(t, e, l, n) {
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
        return A0(t, e, u, l, n);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && Iu(e, u !== null ? u.cachePool : null),
          u !== null ? xr(e, u) : lf(),
          Mr(e));
      else
        return (
          (n = e.lanes = 536870912),
          A0(t, e, u !== null ? u.baseLanes | l : l, l, n)
        );
    } else
      u !== null
        ? (Iu(e, u.cachePool), xr(e, u), Yl(), (e.memoizedState = null))
        : (t !== null && Iu(e, null), lf(), Yl());
    return (kt(t, e, a, l), e.child);
  }
  function ka(t, e) {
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
  function A0(t, e, l, n, a) {
    var u = kc();
    return (
      (u = u === null ? null : { parent: Kt._currentValue, pool: u }),
      (e.memoizedState = { baseLanes: l, cachePool: u }),
      t !== null && Iu(e, null),
      lf(),
      Mr(e),
      t !== null && rn(t, e, n, !0),
      (e.childLanes = a),
      null
    );
  }
  function vi(t, e) {
    return (
      (e = gi({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function N0(t, e, l) {
    return (
      yn(e, t.child, null, l),
      (t = vi(e, e.pendingProps)),
      (t.flags |= 2),
      ze(e),
      (e.memoizedState = null),
      t
    );
  }
  function O1(t, e, l) {
    var n = e.pendingProps,
      a = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (bt) {
        if (n.mode === "hidden")
          return (
            (t = vi(e, n)),
            (e.lanes = 536870912),
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
            ka(null, t)
          );
        if (
          (af(e),
          (t = Ht)
            ? ((t = kd(t, Le)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: zl !== null ? { id: Ie, overflow: Pe } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = cr(t)),
                (l.return = e),
                (e.child = l),
                (It = e),
                (Ht = null)))
            : (t = null),
          t === null)
        )
          throw Cl(e);
        return ((e.lanes = 536870912), null);
      }
      return vi(e, n);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if ((af(e), a))
        if (e.flags & 256) ((e.flags &= -257), (e = N0(t, e, l)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(o(558));
      else if (
        (Ft || rn(t, e, l, !1), (a = (l & t.childLanes) !== 0), Ft || a)
      ) {
        if (Hl.current === null) {
          if (
            ((n = Bt),
            n !== null && ((c = ss(n, l)), c !== 0 && c !== u.retryLane))
          )
            throw ((u.retryLane = c), cn(t, c), Te(n, t, c), Mf);
          Bi();
        }
        e = N0(t, e, l);
      } else
        ((t = u.treeContext),
          (Ht = Ge(c.nextSibling)),
          (It = e),
          (bt = !0),
          (Rl = null),
          (Le = !1),
          t !== null && sr(e, t),
          (e = vi(e, n)),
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
  function kn(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function _f(t, e, l, n, a) {
    return (
      dn(e),
      (l = ff(t, e, l, n, void 0, a)),
      (n = of()),
      t !== null && !Ft
        ? (sf(t, e, a), pl(t, e, a))
        : (bt && n && Ju(e), (e.flags |= 1), kt(t, e, l, a), e.child)
    );
  }
  function x0(t, e, l, n, a, u) {
    return (
      dn(e),
      (e.updateQueue = null),
      (l = zr(e, n, l, a)),
      _r(t),
      (n = of()),
      t !== null && !Ft
        ? (sf(t, e, u), pl(t, e, u))
        : (bt && n && Ju(e), (e.flags |= 1), kt(t, e, l, u), e.child)
    );
  }
  function M0(t, e, l, n, a) {
    if ((dn(e), e.stateNode === null)) {
      var u = qn,
        c = l.contextType;
      (typeof c == "object" && c !== null && (u = ne(c)),
        (u = new l(n, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = Nf),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = n),
        (u.state = e.memoizedState),
        (u.refs = {}),
        Ic(e),
        (c = l.contextType),
        (u.context = typeof c == "object" && c !== null ? ne(c) : qn),
        (u.state = e.memoizedState),
        (c = l.getDerivedStateFromProps),
        typeof c == "function" && (Af(e, l, c, n), (u.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((c = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          c !== u.state && Nf.enqueueReplaceState(u, u.state, null),
          Za(e, n, u, a),
          Qa(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (n = !0));
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps,
        v = pn(l, s);
      u.props = v;
      var M = u.context,
        C = l.contextType;
      ((c = qn), typeof C == "object" && C !== null && (c = ne(C)));
      var w = l.getDerivedStateFromProps;
      ((C =
        typeof w == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (s = e.pendingProps !== s),
        C ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((s || M !== c) && d0(e, u, n, c)),
        (Ul = !1));
      var A = e.memoizedState;
      ((u.state = A),
        Za(e, n, u, a),
        Qa(),
        (M = e.memoizedState),
        s || A !== M || Ul
          ? (typeof w == "function" && (Af(e, l, w, n), (M = e.memoizedState)),
            (v = Ul || r0(e, l, v, n, A, M, c))
              ? (C ||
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
                (e.memoizedState = M)),
            (u.props = n),
            (u.state = M),
            (u.context = c),
            (n = v))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (n = !1)));
    } else {
      ((u = e.stateNode),
        Pc(t, e),
        (c = e.memoizedProps),
        (C = pn(l, c)),
        (u.props = C),
        (w = e.pendingProps),
        (A = u.context),
        (M = l.contextType),
        (v = qn),
        typeof M == "object" && M !== null && (v = ne(M)),
        (s = l.getDerivedStateFromProps),
        (M =
          typeof s == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((c !== w || A !== v) && d0(e, u, n, v)),
        (Ul = !1),
        (A = e.memoizedState),
        (u.state = A),
        Za(e, n, u, a),
        Qa());
      var R = e.memoizedState;
      c !== w ||
      A !== R ||
      Ul ||
      (t !== null && t.dependencies !== null && ku(t.dependencies))
        ? (typeof s == "function" && (Af(e, l, s, n), (R = e.memoizedState)),
          (C =
            Ul ||
            r0(e, l, C, n, A, R, v) ||
            (t !== null && t.dependencies !== null && ku(t.dependencies)))
            ? (M ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(n, R, v),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(n, R, v)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (c === t.memoizedProps && A === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (c === t.memoizedProps && A === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = n),
              (e.memoizedState = R)),
          (u.props = n),
          (u.state = R),
          (u.context = v),
          (n = C))
        : (typeof u.componentDidUpdate != "function" ||
            (c === t.memoizedProps && A === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (c === t.memoizedProps && A === t.memoizedState) ||
            (e.flags |= 1024),
          (n = !1));
    }
    return (
      (u = n),
      kn(t, e),
      (n = (e.flags & 128) !== 0),
      u || n
        ? ((u = e.stateNode),
          (l =
            n && typeof l.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (e.flags |= 1),
          t !== null && n
            ? ((e.child = yn(e, t.child, null, a)),
              (e.child = yn(e, null, l, a)))
            : kt(t, e, l, a),
          (e.memoizedState = u.state),
          (t = e.child))
        : (t = pl(t, e, a)),
      t
    );
  }
  function _0(t, e, l, n) {
    return (on(), (e.flags |= 256), kt(t, e, l, n), e.child);
  }
  var zf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Rf(t) {
    return { baseLanes: t, cachePool: gr() };
  }
  function Cf(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= Oe), t);
  }
  function z0(t, e, l) {
    var n = e.pendingProps,
      a = !1,
      u = (e.flags & 128) !== 0,
      c;
    if (
      ((c = u) ||
        (c =
          t !== null && t.memoizedState === null ? !1 : (ue.current & 2) !== 0),
      c && ((a = !0), (e.flags &= -129)),
      (c = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (bt) {
        if (
          (a ? wl(e) : Yl(),
          (t = Ht)
            ? ((t = kd(t, Le)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: zl !== null ? { id: Ie, overflow: Pe } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = cr(t)),
                (l.return = e),
                (e.child = l),
                (It = e),
                (Ht = null)))
            : (t = null),
          t === null)
        )
          throw Cl(e);
        return (Co(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      return (
        (u = n.children),
        (n = n.fallback),
        a
          ? (Yl(),
            (a = e.mode),
            (u = gi({ mode: "hidden", children: u }, a)),
            (n = fn(n, a, l, null)),
            (u.return = e),
            (n.return = e),
            (u.sibling = n),
            (e.child = u),
            (n = e.child),
            (n.memoizedState = Rf(l)),
            (n.childLanes = Cf(t, c, l)),
            (e.memoizedState = zf),
            ka(null, n))
          : (wl(e), Of(e, u))
      );
    }
    var s = t.memoizedState;
    if (s !== null) {
      var v = s.dehydrated;
      if (v !== null) return D1(t, e, u, c, n, v, s, l);
    }
    return a
      ? (Yl(),
        (a = n.fallback),
        (u = e.mode),
        (s = t.child),
        (v = s.sibling),
        (n = ml(s, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = s.subtreeFlags & 1206910976),
        v !== null ? (a = ml(v, a)) : ((a = fn(a, u, l, null)), (a.flags |= 2)),
        (a.return = e),
        (n.return = e),
        (n.sibling = a),
        (e.child = n),
        ka(null, n),
        (n = e.child),
        (a = t.child.memoizedState),
        a === null
          ? (a = Rf(l))
          : ((u = a.cachePool),
            u !== null
              ? ((s = Kt._currentValue),
                (u = u.parent !== s ? { parent: s, pool: s } : u))
              : (u = gr()),
            (a = { baseLanes: a.baseLanes | l, cachePool: u })),
        (n.memoizedState = a),
        (n.childLanes = Cf(t, c, l)),
        (e.memoizedState = zf),
        ka(t.child, n))
      : (wl(e),
        (l = t.child),
        (t = l.sibling),
        (l = ml(l, { mode: "visible", children: n.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((c = e.deletions),
          c === null ? ((e.deletions = [t]), (e.flags |= 16)) : c.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function Of(t, e) {
    return (
      (e = gi({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function gi(t, e) {
    return ((t = ye(22, t, null, e)), (t.lanes = 0), t);
  }
  function yi(t, e, l) {
    return (
      yn(e, t.child, null, l),
      (t = Of(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function D1(t, e, l, n, a, u, c, s) {
    if (l)
      return e.flags & 256
        ? (wl(e), (e.flags &= -257), yi(t, e, s))
        : e.memoizedState !== null
          ? (Yl(), (e.child = t.child), (e.flags |= 128), null)
          : (Yl(),
            (u = a.fallback),
            (c = e.mode),
            (a = gi({ mode: "visible", children: a.children }, c)),
            (u = fn(u, c, s, null)),
            (u.flags |= 2),
            (a.return = e),
            (u.return = e),
            (a.sibling = u),
            (e.child = a),
            yn(e, t.child, null, s),
            (a = e.child),
            (a.memoizedState = Rf(s)),
            (a.childLanes = Cf(t, n, s)),
            (e.memoizedState = zf),
            ka(null, a));
    if ((wl(e), Co(u))) {
      if (((n = u.nextSibling && u.nextSibling.dataset), n)) var v = n.dgst;
      return (
        (n = v),
        n !== "" &&
          ((a = Error(o(419))),
          (a.stack = ""),
          (a.digest = n),
          Ya({ value: a, source: null, stack: null })),
        yi(t, e, s)
      );
    }
    if ((Ft || rn(t, e, s, !1), (n = (s & t.childLanes) !== 0), Ft || n)) {
      if (Hl.current !== null) return yi(t, e, s);
      if (
        ((n = Bt), n !== null && ((a = ss(n, s)), a !== 0 && a !== c.retryLane))
      )
        throw ((c.retryLane = a), cn(t, a), Te(n, t, a), Mf);
      return (Ro(u) || Bi(), yi(t, e, s));
    }
    return Ro(u)
      ? ((e.flags |= 192), (e.child = t.child), null)
      : ((t = c.treeContext),
        (Ht = Ge(u.nextSibling)),
        (It = e),
        (bt = !0),
        (Rl = null),
        (Le = !1),
        t !== null && sr(e, t),
        (e = Of(e, a.children)),
        (e.flags |= 134221824),
        e);
  }
  function R0(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    (n !== null && (n.lanes |= e), $u(t.return, e, l));
  }
  function C0(t) {
    for (var e = null; t !== null;) {
      var l = t.alternate;
      (l !== null && ai(l) === null && (e = t), (t = t.sibling));
    }
    return e;
  }
  function bi(t, e, l, n, a, u) {
    var c = t.memoizedState;
    c === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: l,
          tailMode: a,
          treeForkCount: u,
        })
      : ((c.isBackwards = e),
        (c.rendering = null),
        (c.renderingStartTime = 0),
        (c.last = n),
        (c.tail = l),
        (c.tailMode = a),
        (c.treeForkCount = u));
  }
  function Df(t) {
    var e = t.child;
    for (t.child = null; e !== null;) {
      var l = e.sibling;
      ((e.sibling = t.child), (t.child = e), (e = l));
    }
  }
  function Uf(t, e, l) {
    var n = e.pendingProps,
      a = n.revealOrder,
      u = n.tail;
    n = n.children;
    var c = ue.current;
    if (e.flags & 128) return (Ka(e, c), null);
    var s = (c & 2) !== 0;
    if (
      (s ? ((c = (c & 1) | 2), (e.flags |= 128)) : (c &= 1),
      Ka(e, c),
      a === "backwards" && t !== null
        ? (Df(t), kt(t, e, n, l), Df(t))
        : kt(t, e, n, l),
      (n = bt ? wa : 0),
      !s && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && R0(t, l, e);
        else if (t.tag === 19) R0(t, l, e);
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
        ((l = C0(e.child)),
          l === null
            ? ((a = e.child), (e.child = null))
            : ((a = l.sibling), (l.sibling = null), Df(e)),
          bi(e, !0, a, null, u, n));
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null;) {
          if (((t = a.alternate), t !== null && ai(t) === null)) {
            e.child = a;
            break;
          }
          ((t = a.sibling), (a.sibling = l), (l = a), (a = t));
        }
        bi(e, !0, l, null, u, n);
        break;
      case "together":
        bi(e, !1, null, null, void 0, n);
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        ((l = C0(e.child)),
          l === null
            ? ((a = e.child), (e.child = null))
            : ((a = l.sibling), (l.sibling = null)),
          bi(e, !1, a, l, u, n));
    }
    return e.child;
  }
  function O0(t, e, l) {
    var n = e.pendingProps;
    return (Ol(e, e.type, n.value), kt(t, e, n.children, l), e.child);
  }
  function pl(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Vl |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((rn(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(o(153));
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
  function jf(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && ku(t)));
  }
  function U1(t, e, l) {
    switch (e.tag) {
      case 3:
        (Au(e, e.stateNode.containerInfo),
          Ol(e, Kt, t.memoizedState.cache),
          on());
        break;
      case 27:
      case 5:
        ic(e);
        break;
      case 4:
        Au(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ol(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), af(e), null);
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null) return (wl(e), (e.flags |= 128), null);
          n = rn(t, e, l, !1);
          var a = e.child.childLanes;
          return n || (l & a) !== 0
            ? z0(t, e, l)
            : (wl(e), (t = pl(t, e, l)), t !== null ? t.sibling : null);
        }
        wl(e);
        break;
      case 19:
        if (e.flags & 128) return Uf(t, e, l);
        if (
          ((a = (t.flags & 128) !== 0),
          (n = (l & e.childLanes) !== 0),
          n || (rn(t, e, l, !1), (n = (l & e.childLanes) !== 0)),
          a)
        ) {
          if (n) return Uf(t, e, l);
          e.flags |= 128;
        }
        if (
          ((a = e.memoizedState),
          a !== null &&
            ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
          Ka(e, ue.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), E0(t, e, l, e.pendingProps));
      case 24:
        Ol(e, Kt, t.memoizedState.cache);
    }
    return pl(t, e, l);
  }
  function D0(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Ft = !0;
      else {
        if (!jf(t, l) && (e.flags & 128) === 0) return ((Ft = !1), U1(t, e, l));
        Ft = (t.flags & 131072) !== 0;
      }
    else ((Ft = !1), bt && (e.flags & 1048576) !== 0 && or(e, wa, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (((t = vn(e.elementType)), (e.type = t), typeof t == "function"))
            qc(t)
              ? ((n = pn(t, n)), (e.tag = 1), (e = M0(null, e, t, n, l)))
              : ((e.tag = 0), (e = _f(null, e, t, n, l)));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === Y) {
                ((e.tag = 11), (e = p0(null, e, t, n, l)));
                break t;
              } else if (a === mt) {
                ((e.tag = 14), (e = S0(null, e, t, n, l)));
                break t;
              } else if (a === U) {
                ((e.tag = 10), (e.type = t), (e = O0(null, e, l)));
                break t;
              }
            }
            throw ((e = Nt(t) || t), Error(o(306, e, "")));
          }
        }
        return e;
      case 0:
        return _f(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((n = e.type), (a = pn(n, e.pendingProps)), M0(t, e, n, a, l));
      case 3:
        t: {
          if ((Au(e, e.stateNode.containerInfo), t === null))
            throw Error(o(387));
          n = e.pendingProps;
          var u = e.memoizedState;
          ((a = u.element), Pc(t, e), Za(e, n, null, l));
          var c = e.memoizedState;
          if (
            ((n = c.cache),
            Ol(e, Kt, n),
            n !== u.cache && Jc(e, [Kt], l, !0),
            Qa(),
            (n = c.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: n, isDehydrated: !1, cache: c.cache }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              e = _0(t, e, n, l);
              break t;
            } else if (n !== a) {
              ((a = He(Error(o(424)), e)), Ya(a), (e = _0(t, e, n, l)));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Ht = Ge(t.firstChild),
                  It = e,
                  bt = !0,
                  Rl = null,
                  Le = !0,
                  l = Er(e, null, n, l),
                  e.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 134221824), (l = l.sibling));
          else {
            if ((on(), n === a)) {
              e = pl(t, e, l);
              break t;
            }
            kt(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          kn(t, e),
          t === null
            ? (l = nm(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : bt || (e.stateNode = Hd(e.type, e.pendingProps, Al.current, e))
            : (e.memoizedState = nm(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          ic(e),
          t === null &&
            bt &&
            ((n = e.stateNode = Pd(e.type, e.pendingProps, Al.current)),
            (It = e),
            (Le = !0),
            (a = Ht),
            Kl(e.type) ? ((Oo = a), (Ht = Ge(n.firstChild))) : (Ht = a)),
          kt(t, e, e.pendingProps.children, l),
          kn(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            bt &&
            ((a = n = Ht) &&
              ((n = _v(n, e.type, e.pendingProps, Le)),
              n !== null
                ? ((e.stateNode = n),
                  (It = e),
                  (Ht = Ge(n.firstChild)),
                  (Le = !1),
                  (a = !0))
                : (a = !1)),
            a || Cl(e)),
          ic(e),
          (a = e.type),
          (u = e.pendingProps),
          (c = t !== null ? t.memoizedProps : null),
          (n = u.children),
          Eo(a, u) ? (n = null) : c !== null && Eo(a, c) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((a = ff(t, e, E1, null, null, l)), (ha._currentValue = a)),
          kn(t, e),
          kt(t, e, n, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            bt &&
            ((t = l = Ht) &&
              ((l = zv(l, e.pendingProps, Le)),
              l !== null
                ? ((e.stateNode = l), (It = e), (Ht = null), (t = !0))
                : (t = !1)),
            t || Cl(e)),
          null
        );
      case 13:
        return z0(t, e, l);
      case 4:
        return (
          Au(e, e.stateNode.containerInfo),
          (n = e.pendingProps),
          t === null ? (e.child = yn(e, null, n, l)) : kt(t, e, n, l),
          e.child
        );
      case 11:
        return p0(t, e, e.type, e.pendingProps, l);
      case 7:
        return ((n = e.pendingProps), kn(t, e), kt(t, e, n, l), e.child);
      case 8:
        return (kt(t, e, e.pendingProps.children, l), e.child);
      case 12:
        return (kt(t, e, e.pendingProps.children, l), e.child);
      case 10:
        return O0(t, e, l);
      case 9:
        return (
          (a = e.type._context),
          (n = e.pendingProps.children),
          dn(e),
          (a = ne(a)),
          (n = n(a)),
          (e.flags |= 1),
          kt(t, e, n, l),
          e.child
        );
      case 14:
        return S0(t, e, e.type, e.pendingProps, l);
      case 15:
        return T0(t, e, e.type, e.pendingProps, l);
      case 19:
        return Uf(t, e, l);
      case 31:
        return O1(t, e, l);
      case 22:
        return E0(t, e, l, e.pendingProps);
      case 24:
        return (
          dn(e),
          (n = ne(Kt)),
          t === null
            ? ((a = kc()),
              a === null &&
                ((a = Bt),
                (u = Fc()),
                (a.pooledCache = u),
                u.refCount++,
                u !== null && (a.pooledCacheLanes |= l),
                (a = u)),
              (e.memoizedState = { parent: n, cache: a }),
              Ic(e),
              Ol(e, Kt, a))
            : ((t.lanes & l) !== 0 && (Pc(t, e), Za(e, null, null, l), Qa()),
              (a = t.memoizedState),
              (u = e.memoizedState),
              a.parent !== n
                ? ((a = { parent: n, cache: n }),
                  (e.memoizedState = a),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = a),
                  Ol(e, Kt, n))
                : ((n = u.cache),
                  Ol(e, Kt, n),
                  n !== a.cache && Jc(e, [Kt], l, !0))),
          kt(t, e, e.pendingProps.children, l),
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
            : bt && Ju(e),
          t !== null && t.memoizedProps.name !== n.name
            ? (e.flags |= 4194816)
            : kn(t, e),
          kt(t, e, n.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Sl(t) {
    t.flags |= 4;
  }
  function Bf(t, e, l, n, a) {
    var u;
    if (
      ((u = (t.mode & 32) !== 0) &&
        (u =
          l === null
            ? cm(e, n)
            : cm(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)),
      u)
    ) {
      if (((t.flags |= 16777216), (a & 335544128) === a))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (md()) t.flags |= 8192;
        else throw ((gn = ti), Wc);
    } else t.flags &= -16777217;
  }
  function U0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !fm(e)))
      if (md()) t.flags |= 8192;
      else throw ((gn = ti), Wc);
  }
  function pi(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? cs() : 536870912), (t.lanes |= e), (ea |= e)));
  }
  function Wa(t, e) {
    if (!bt)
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
  function wt(t) {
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
  function j1(t, e, l) {
    var n = e.pendingProps;
    switch ((Xc(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (wt(e), null);
      case 1:
        return (wt(e), null);
      case 3:
        return (
          (l = e.stateNode),
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          gl(Kt),
          _n(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (Xn(e)
              ? Sl(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Zc())),
          wt(e),
          null
        );
      case 26:
        var a = e.type,
          u = e.memoizedState;
        return (
          t === null
            ? (Sl(e),
              u !== null ? (wt(e), U0(e, u)) : (wt(e), Bf(e, a, null, n, l)))
            : u
              ? u !== t.memoizedState
                ? (Sl(e), wt(e), U0(e, u))
                : (wt(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== n && Sl(e),
                wt(e),
                Bf(e, a, t, n, l)),
          null
        );
      case 27:
        if (
          (Nu(e),
          (l = Al.current),
          (a = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== n && Sl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(o(166));
            return (wt(e), (e.subtreeFlags &= -33554433), null);
          }
          ((t = Ee.current),
            Xn(e) ? rr(e) : ((t = Pd(a, n, l)), (e.stateNode = t), Sl(e)));
        }
        return (wt(e), (e.subtreeFlags &= -33554433), null);
      case 5:
        if ((Nu(e), (a = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== n && Sl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(o(166));
            return (wt(e), (e.subtreeFlags &= -33554433), null);
          }
          if (((u = Ee.current), Xn(e))) rr(e);
          else {
            var c = fu(Al.current);
            switch (u) {
              case 1:
                u = c.createElementNS("http://www.w3.org/2000/svg", a);
                break;
              case 2:
                u = c.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                break;
              default:
                switch (a) {
                  case "svg":
                    u = c.createElementNS("http://www.w3.org/2000/svg", a);
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a,
                    );
                    break;
                  case "script":
                    ((u = c.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof n.is == "string"
                        ? c.createElement("select", { is: n.is })
                        : c.createElement("select")),
                      n.multiple
                        ? (u.multiple = !0)
                        : n.size && (u.size = n.size));
                    break;
                  default:
                    u =
                      typeof n.is == "string"
                        ? c.createElement(a, { is: n.is })
                        : c.createElement(a);
                }
            }
            ((u[le] = e), (u[ge] = n));
            t: for (c = e.child; c !== null;) {
              if (c.tag === 5 || c.tag === 6) u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                ((c.child.return = c), (c = c.child));
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null;) {
                if (c.return === null || c.return === e) break t;
                c = c.return;
              }
              ((c.sibling.return = c.return), (c = c.sibling));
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
          wt(e),
          (e.subtreeFlags &= -33554433),
          Bf(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && Sl(e);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(o(166));
          if (((t = Al.current), Xn(e))) {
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
                Dd(t.nodeValue, l)
              )),
              t || Cl(e, !0));
          } else
            ((t = fu(t).createTextNode(n)), (t[le] = e), (e.stateNode = t));
        }
        return (wt(e), null);
      case 31:
        if (((l = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((n = Xn(e)), l !== null)) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(o(557));
              t[le] = e;
            } else
              (on(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (wt(e), (t = !1));
          } else
            ((l = Zc()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = l),
              (t = !0));
          if (!t) return e.flags & 256 ? (ze(e), e) : (ze(e), null);
          if ((e.flags & 128) !== 0) throw Error(o(558));
        }
        return (wt(e), null);
      case 13:
        if (
          ((n = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((a = Xn(e)), n !== null && n.dehydrated !== null)) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (
                ((a = e.memoizedState),
                (a = a !== null ? a.dehydrated : null),
                !a)
              )
                throw Error(o(317));
              a[le] = e;
            } else
              (on(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (wt(e), (a = !1));
          } else
            ((a = Zc()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = a),
              (a = !0));
          if (!a) return e.flags & 256 ? (ze(e), e) : (ze(e), null);
        }
        return (
          ze(e),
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
              pi(e, e.updateQueue),
              wt(e),
              null)
        );
      case 4:
        return (
          _n(),
          t === null && yo(e.stateNode.containerInfo),
          (e.flags |= 67108864),
          wt(e),
          null
        );
      case 10:
        return (gl(e.type), wt(e), null);
      case 19:
        if ((uf(e), (n = e.memoizedState), n === null)) return (wt(e), null);
        if (((a = (e.flags & 128) !== 0), (u = n.rendering), u === null))
          if (a) Wa(n, !1);
          else {
            if (Vt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((u = ai(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      Wa(n, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      pi(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (ir(l, t), (l = l.sibling));
                  return (
                    Ka(e, (ue.current & 1) | 2),
                    bt && hl(e, n.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            n.tail !== null &&
              Ae() > Oi &&
              ((e.flags |= 128), (a = !0), Wa(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!a)
            if (((t = ai(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (a = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                pi(e, t),
                Wa(n, !0),
                n.tail === null &&
                  n.tailMode !== "collapsed" &&
                  n.tailMode !== "visible" &&
                  !u.alternate &&
                  !bt)
              )
                return (wt(e), null);
            } else
              2 * Ae() - n.renderingStartTime > Oi &&
                l !== 536870912 &&
                ((e.flags |= 128), (a = !0), Wa(n, !1), (e.lanes = 4194304));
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
            (n.renderingStartTime = Ae()),
            (t.sibling = null),
            (u = ue.current),
            (u = a ? (u & 1) | 2 : u & 1),
            n.tailMode === "visible" || n.tailMode === "collapsed" || !l || bt
              ? Ka(e, u)
              : ((l = u), Ct(ae, e), Ct(ue, l), se === null && (se = e)),
            bt && hl(e, n.treeForkCount),
            t
          );
        }
        return (wt(e), null);
      case 22:
      case 23:
        return (
          ze(e),
          nf(),
          (n = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== n && (e.flags |= 8192)
            : n && (e.flags |= 8192),
          n
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (wt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : wt(e),
          (l = e.updateQueue),
          l !== null && pi(e, l.retryQueue),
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
          t !== null && Zt(hn),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          gl(Kt),
          wt(e),
          null
        );
      case 25:
        return null;
      case 30:
        return ((e.flags |= 33554432), wt(e), null);
    }
    throw Error(o(156, e.tag));
  }
  function B1(t, e) {
    switch ((Xc(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          gl(Kt),
          _n(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Nu(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((ze(e), e.alternate === null)) throw Error(o(340));
          on();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (ze(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(o(340));
          on();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (
          uf(e),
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
        return (_n(), null);
      case 10:
        return (gl(e.type), null);
      case 22:
      case 23:
        return (
          ze(e),
          nf(),
          t !== null && Zt(hn),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (gl(Kt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function j0(t, e) {
    switch ((Xc(e), e.tag)) {
      case 3:
        (gl(Kt), _n());
        break;
      case 26:
      case 27:
      case 5:
        Nu(e);
        break;
      case 4:
        _n();
        break;
      case 31:
        e.memoizedState !== null && ze(e);
        break;
      case 13:
        ze(e);
        break;
      case 19:
        uf(e);
        break;
      case 10:
        gl(e.type);
        break;
      case 22:
      case 23:
        (ze(e), nf(), t !== null && Zt(hn));
        break;
      case 24:
        gl(Kt);
    }
  }
  function Ia(t, e) {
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
              c = l.inst;
            ((n = u()), (c.destroy = n));
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (s) {
      Dt(e, e.return, s);
    }
  }
  function Ll(t, e, l) {
    try {
      var n = e.updateQueue,
        a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & t) === t) {
            var c = n.inst,
              s = c.destroy;
            if (s !== void 0) {
              ((c.destroy = void 0), (a = e));
              var v = l,
                M = s;
              try {
                M();
              } catch (C) {
                Dt(a, v, C);
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (C) {
      Dt(e, e.return, C);
    }
  }
  function B0(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Nr(e, l);
      } catch (n) {
        Dt(t, t.return, n);
      }
    }
  }
  function H0(t, e, l) {
    ((l.props = pn(t.type, t.memoizedProps)), (l.state = t.memoizedState));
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
            ((a.ref === null || a.ref.name !== u) && (a.ref = Xd(u)),
              (n = a.ref));
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Ue(t);
              (r(t.child, !1, xv, c, void 0, void 0), (t.stateNode = c));
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(n)) : (l.current = n);
      }
    } catch (s) {
      Dt(t, e, s);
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
  function Si(t, e) {
    if (
      (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
      t.alternate === null &&
      e !== null
    )
      for (var l = 0; l < e.length; l++) $d(t.stateNode, e[l]);
  }
  function w0(t) {
    for (
      var e = t.return;
      e !== null && (wf(e) && $d(t.stateNode, e.stateNode), !Hf(e));
    )
      e = e.return;
  }
  function Pa(t) {
    for (
      var e = t.return;
      e !== null && (wf(e) && Mv(t.stateNode, e.stateNode), !Hf(e));
    )
      e = e.return;
  }
  function Hf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function wf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Yf(t) {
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
  function Lf(t, e, l) {
    try {
      var n = t.stateNode;
      (cv(n, t.type, l, e), (n[ge] = e));
    } catch (a) {
      Dt(t, t.return, a);
    }
  }
  function Y0(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Kl(t.type)) ||
      t.tag === 4
    );
  }
  function qf(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || Y0(t.return)) return null;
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
  function Gf(t, e, l, n) {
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
            l != null || e.onclick !== null || (e.onclick = We)),
        Si(t, n),
        (Mt = !0));
    else if (
      a !== 4 &&
      (a === 27 &&
        (Si(t, n), (n = null), Kl(t.type) && ((l = t.stateNode), (e = null))),
      (t = t.child),
      t !== null)
    )
      for (Gf(t, e, l, n), t = t.sibling; t !== null;)
        (Gf(t, e, l, n), (t = t.sibling));
  }
  function Ti(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((a = t.stateNode),
        e ? l.insertBefore(a, e) : l.appendChild(a),
        Si(t, n),
        (Mt = !0));
    else if (
      a !== 4 &&
      (a === 27 && (Si(t, n), (n = null), Kl(t.type) && (l = t.stateNode)),
      (t = t.child),
      t !== null)
    )
      for (Ti(t, e, l, n), t = t.sibling; t !== null;)
        (Ti(t, e, l, n), (t = t.sibling));
  }
  function L0(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var n = t.type, a = e.attributes; a.length;)
        e.removeAttributeNode(a[0]);
      (ce(e, n, l), (e[le] = t), (e[ge] = l));
    } catch (u) {
      Dt(t, t.return, u);
    }
  }
  var Ei = !1,
    Re = null;
  function q0(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Ei = !0);
  }
  var el = null;
  function G0() {
    var t = el;
    return ((el = null), t);
  }
  var be = 0;
  function Wn(t, e, l, n, a) {
    return ((be = 0), V0(t.child, e, l, n, a));
  }
  function V0(t, e, l, n, a) {
    for (var u = !1; t !== null;) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null) {
          var s = xo(c);
          (n.push(s), s.view && (u = !0));
        } else u || (xo(c).view && (u = !0));
        ((Ei = !0), Gd(c, be === 0 ? e : e + "_" + be, l), be++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && a) || (V0(t.child, e, l, n, a) && (u = !0)));
      t = t.sibling;
    }
    return u;
  }
  function ll(t, e) {
    for (; t !== null;)
      (t.tag === 5
        ? Vd(t.stateNode, t.memoizedProps)
        : (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && e) || ll(t.child, e)),
        (t = t.sibling));
  }
  function Ai(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (
          (t.tag !== 22 || t.memoizedState === null) &&
          (Ai(t),
          t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
        ) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto") throw Error(o(544));
          var l = e.name;
          ((e = dl(e.default, e.share)),
            e !== "none" && (Wn(t, l, e, null, !1) || ll(t.child, !1)));
        }
        t = t.sibling;
      }
  }
  function Vf(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode,
        n = t.memoizedProps,
        a = rl(n, l),
        u = dl(n.default, l.paired ? n.share : n.enter);
      u !== "none"
        ? Wn(t, a, u, null, !1)
          ? (Ai(t), l.paired || e || ua(t, n.onEnter))
          : ll(t.child, !1)
        : Ai(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Vf(t, e), (t = t.sibling));
    else Ai(t);
  }
  function Xf(t) {
    if (Re !== null && Re.size !== 0) {
      var e = Re;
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
                          ua(t, l.onShare))
                        : ll(t.child, !1)),
                    e.delete(n),
                    e.size === 0)
                  )
                    break;
                }
              }
            }
            Xf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Qf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps,
        l = rl(e, t.stateNode),
        n = Re !== null ? Re.get(l) : void 0,
        a = dl(e.default, n !== void 0 ? e.share : e.exit);
      (a !== "none" &&
        (Wn(t, l, a, null, !1)
          ? n !== void 0
            ? ((a = t.stateNode),
              (n.paired = a),
              (a.paired = n),
              Re.delete(l),
              ua(t, e.onShare))
            : ua(t, e.onExit)
          : ll(t.child, !1)),
        Re !== null && Xf(t));
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Qf(t), (t = t.sibling));
    else Re !== null && Xf(t);
  }
  function X0(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          l = rl(e, t.stateNode);
        ((e = dl(e.default, e.update)),
          (t.flags &= -5),
          e !== "none" && Wn(t, l, e, (t.memoizedState = []), !1));
      } else (t.subtreeFlags & 33554432) !== 0 && X0(t);
      t = t.sibling;
    }
  }
  function Zf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && ((e.paired = null), ll(t.child, !1));
          }
          Zf(t);
        }
        t = t.sibling;
      }
  }
  function Ni(t) {
    if (t.tag === 30) ((t.stateNode.paired = null), ll(t.child, !1), Zf(t));
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Ni(t), (t = t.sibling));
    else Zf(t);
  }
  function Q0(t) {
    for (t = t.child; t !== null;)
      (t.tag === 30
        ? ll(t.child, !1)
        : (t.subtreeFlags & 33554432) !== 0 && Q0(t),
        (t = t.sibling));
  }
  function Kf(t, e, l, n, a, u, c) {
    for (var s = !1; e !== null;) {
      if (e.tag === 5) {
        var v = e.stateNode;
        if (u !== null && be < u.length) {
          var M = u[be],
            C = xo(v);
          (M.view || C.view) && (s = !0);
          var w;
          if ((w = (t.flags & 4) === 0))
            if (C.clip) w = !0;
            else {
              w = M.rect;
              var A = C.rect;
              w =
                w.y !== A.y ||
                w.x !== A.x ||
                w.height !== A.height ||
                w.width !== A.width;
            }
          (w && (t.flags |= 4),
            C.abs
              ? (C = !M.abs)
              : ((M = M.rect),
                (C = C.rect),
                (C = M.height !== C.height || M.width !== C.width)),
            C && (t.flags |= 32));
        } else t.flags |= 32;
        ((t.flags & 4) !== 0 && Gd(v, be === 0 ? l : l + "_" + be, a),
          (s && (t.flags & 4) !== 0) ||
            (el === null && (el = []),
            el.push(v, be === 0 ? n : n + "_" + be, e.memoizedProps)),
          be++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          (e.tag === 30 && c
            ? (t.flags |= e.flags & 32)
            : Kf(t, e.child, l, n, a, u, c) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Z0(t, e) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var l = t.memoizedProps,
          n = t.stateNode,
          a = rl(l, n),
          u = dl(l.default, l.update),
          c;
        ((c = t.memoizedState), (t.memoizedState = null), (n = t));
        var s = t.child;
        ((be = 0),
          (a = Kf(n, s, a, a, u, c, !1)),
          (t.flags & 4) !== 0 && a && ua(t, l.onUpdate));
      } else (t.subtreeFlags & 33554432) !== 0 && Z0(t);
      t = t.sibling;
    }
  }
  var Pt = !1,
    Rt = !1,
    nl = !1,
    Jf = !1,
    K0 = typeof WeakSet == "function" ? WeakSet : Set,
    te = null,
    al = !1,
    tu = !1,
    xi = !1,
    Ff = !1;
  function H1(t, e, l) {
    if (((t = t.containerInfo), (So = va), (t = ks(t)), Uc(t))) {
      if ("selectionStart" in t)
        var n = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          n = ((n = t.ownerDocument) && n.defaultView) || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var u = a.anchorOffset,
              c = a.focusNode;
            a = a.focusOffset;
            try {
              (n.nodeType, c.nodeType);
            } catch {
              n = null;
              break t;
            }
            var s = 0,
              v = -1,
              M = -1,
              C = 0,
              w = 0,
              A = t,
              R = null;
            e: for (;;) {
              for (
                var F;
                A !== n || (u !== 0 && A.nodeType !== 3) || (v = s + u),
                  A !== c || (a !== 0 && A.nodeType !== 3) || (M = s + a),
                  A.nodeType === 3 && (s += A.nodeValue.length),
                  (F = A.firstChild) !== null;
              )
                ((R = A), (A = F));
              for (;;) {
                if (A === t) break e;
                if (
                  (R === n && ++C === u && (v = s),
                  R === c && ++w === a && (M = s),
                  (F = A.nextSibling) !== null)
                )
                  break;
                ((A = R), (R = A.parentNode));
              }
              A = F;
            }
            n = v === -1 || M === -1 ? null : { start: v, end: M };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      To = { focusedElem: t, selectionRange: n },
        va = !1,
        l = (l & 335544064) === l,
        te = e,
        e = l ? 9270 : 1024;
      te !== null;
    ) {
      if (((t = te), l && ((n = t.deletions), n !== null)))
        for (u = 0; u < n.length; u++) l && Qf(n[u]);
      if (t.alternate === null && (t.flags & 2) !== 0) (l && q0(t), Mi(l));
      else {
        if (t.tag === 22) {
          if (((n = t.alternate), t.memoizedState !== null)) {
            (n !== null && n.memoizedState === null && l && Qf(n), Mi(l));
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            (l && q0(t), Mi(l));
            continue;
          }
        }
        ((n = t.child),
          (t.subtreeFlags & e) !== 0 && n !== null
            ? ((n.return = t), (te = n))
            : (l && X0(t), Mi(l)));
      }
    }
    Re = null;
  }
  function Mi(t) {
    for (; te !== null;) {
      var e = te,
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
              var c = pn(e.type, a);
              ((l = u.getSnapshotBeforeUpdate(c, n)),
                (u.__reactInternalSnapshotBeforeUpdate = l));
            } catch (s) {
              Dt(e, e.return, s);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (((n = e.stateNode.containerInfo), (l = n.nodeType), l === 9))
              zo(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  zo(n);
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
          if ((a & 1024) !== 0) throw Error(o(163));
      }
      if (((n = e.sibling), n !== null)) {
        ((n.return = e.return), (te = n));
        break;
      }
      te = e.return;
    }
  }
  function J0(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (ul(t, l), n & 4 && Ia(5, l));
        break;
      case 1:
        if ((ul(t, l), n & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (c) {
              Dt(l, l.return, c);
            }
          else {
            var a = pn(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(a, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (c) {
              Dt(l, l.return, c);
            }
          }
        (n & 64 && B0(l), n & 512 && tl(l, l.return));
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
            Nr(t, e);
          } catch (c) {
            Dt(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && n & 4 && L0(l);
      case 26:
      case 5:
        (ul(t, l), e === null && n & 4 && Yf(l), n & 512 && tl(l, l.return));
        break;
      case 12:
        ul(t, l);
        break;
      case 31:
        (ul(t, l), n & 4 && W0(t, l));
        break;
      case 13:
        (ul(t, l),
          n & 4 && I0(t, l),
          n & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = F1.bind(null, l)), Rv(t, l)))));
        break;
      case 22:
        if (((n = l.memoizedState !== null || Pt), !n)) {
          var u = (e !== null && e.memoizedState !== null) || Rt;
          ((e = Pt),
            (a = Rt),
            (Pt = n),
            (Rt = u) && !a
              ? ((n = 2),
                (l.subtreeFlags & 8772) !== 0 && (n |= 1),
                Je(t, l, n))
              : ul(t, l),
            (Pt = e),
            (Rt = a));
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
  function $f(t, e) {
    for (t = t.child; t !== null;) (F0(t, e), (t = t.sibling));
  }
  function F0(t, e) {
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
              c = u != null && u.hasOwnProperty("display") ? u.display : null;
            a.style.display =
              c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (v) {
          Dt(t, t.return, v);
        }
        kf(t, e);
        break;
      case 6:
        try {
          ((t.stateNode.nodeValue = e ? "" : t.memoizedProps), (Mt = !0));
        } catch (v) {
          Dt(t, t.return, v);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? qd(s, !0) : qd(t.stateNode, !1);
        } catch (v) {
          Dt(t, t.return, v);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && $f(t, e);
        break;
      default:
        $f(t, e);
    }
  }
  function kf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null;) {
        t: {
          var l = t,
            n = e;
          switch (l.tag) {
            case 4:
              F0(l, n);
              break t;
            case 22:
              l.memoizedState === null && kf(l, n);
              break t;
            default:
              kf(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function $0(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), $0(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Ou(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Lt = null,
    pe = !1;
  function Ze(t, e, l) {
    for (l = l.child; l !== null;) (k0(t, e, l), (l = l.sibling));
  }
  function k0(t, e, l) {
    if (Ne && typeof Ne.onCommitFiberUnmount == "function")
      try {
        Ne.onCommitFiberUnmount(Aa, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (Rt || ie(l, e),
          Ze(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode &&
              !Rt &&
              ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        (Rt || ie(l, e), Pa(l));
        var n = Lt,
          a = pe;
        (Kl(l.type) && ((Lt = l.stateNode), (pe = !1)),
          Ze(t, e, l),
          tm(l.stateNode, l.type, l.memoizedProps),
          (Lt = n),
          (pe = a));
        break;
      case 5:
        (Rt || ie(l, e), Pa(l));
      case 6:
        if (
          (l.tag === 6 && Pa(l),
          (n = Lt),
          (a = pe),
          (Lt = null),
          Ze(t, e, l),
          (Lt = n),
          (pe = a),
          Lt !== null)
        )
          if (pe)
            try {
              ((Lt.nodeType === 9
                ? Lt.body
                : Lt.nodeName === "HTML"
                  ? Lt.ownerDocument.body
                  : Lt
              ).removeChild(l.stateNode),
                (Mt = !0));
            } catch (u) {
              Dt(l, e, u);
            }
          else
            try {
              (Lt.removeChild(l.stateNode), (Mt = !0));
            } catch (u) {
              Dt(l, e, u);
            }
        break;
      case 18:
        Lt !== null &&
          (pe
            ? ((t = Lt),
              Ld(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              ga(t))
            : Ld(Lt, l.stateNode));
        break;
      case 4:
        ((n = Lt),
          (a = pe),
          (Lt = l.stateNode.containerInfo),
          (pe = !0),
          Ze(t, e, l),
          (Lt = n),
          (pe = a));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Ll(2, l, e), Rt || Ll(4, l, e), Ze(t, e, l));
        break;
      case 1:
        (Rt ||
          (ie(l, e),
          (n = l.stateNode),
          typeof n.componentWillUnmount == "function" && H0(l, e, n)),
          Ze(t, e, l));
        break;
      case 21:
        Ze(t, e, l);
        break;
      case 22:
        ((Rt = (n = Rt) || l.memoizedState !== null), Ze(t, e, l), (Rt = n));
        break;
      case 30:
        (ie(l, e), Ze(t, e, l));
        break;
      case 7:
        (Rt || ie(l, e), Ze(t, e, l));
        break;
      default:
        Ze(t, e, l);
    }
  }
  function W0(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        ga(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
    }
  }
  function I0(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        ga(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
  }
  function w1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new K0()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new K0()),
          e
        );
      default:
        throw Error(o(435, t.tag));
    }
  }
  function _i(t, e) {
    var l = w1(t);
    e.forEach(function (n) {
      if (!l.has(n)) {
        l.add(n);
        var a = $1.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function he(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a],
          c = t,
          s = e,
          v = s;
        t: for (; v !== null;) {
          switch (v.tag) {
            case 27:
              if (Kl(v.type)) {
                ((Lt = v.stateNode), (pe = !1));
                break t;
              }
              break;
            case 5:
              ((Lt = v.stateNode), (pe = !1));
              break t;
            case 3:
            case 4:
              ((Lt = v.stateNode.containerInfo), (pe = !0));
              break t;
          }
          v = v.return;
        }
        if (Lt === null) throw Error(o(160));
        (k0(c, s, u),
          (Lt = null),
          (pe = !1),
          (c = u.alternate),
          c !== null && (c.return = null),
          (u.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (P0(e, t, l), (e = e.sibling));
  }
  var Ke = null;
  function P0(t, e, l) {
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
            var c = n[u];
            c.ref.impl = c.nextImpl;
          }
        (he(e, t, l),
          ve(t),
          a & 4 && (Ll(3, t, t.return), Ia(3, t), Ll(5, t, t.return)));
        break;
      case 1:
        (he(e, t, l),
          ve(t),
          a & 512 && (Rt || n === null || ie(n, n.return)),
          a & 64 &&
            Pt &&
            ((t = t.updateQueue),
            t !== null &&
              ((e = t.callbacks),
              e !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? e : l.concat(e))))));
        break;
      case 26:
        if (
          ((u = Ke),
          he(e, t, l),
          ve(t),
          a & 512 && (Rt || n === null || ie(n, n.return)),
          a & 4)
        )
          if (
            ((a = n !== null ? n.memoizedState : null),
            (l = t.memoizedState),
            n === null)
          )
            if (l === null)
              if (t.stateNode === null)
                if (Pt)
                  t.stateNode = Hd(t.type, t.memoizedProps, e.containerInfo, t);
                else {
                  t: {
                    ((e = t.type),
                      (l = t.memoizedProps),
                      (a = u.ownerDocument || u));
                    e: switch (e) {
                      case "title":
                        ((n = a.getElementsByTagName("title")[0]),
                          (!n ||
                            n[Ma] ||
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
                          Wt(n),
                          (e = n));
                        break t;
                      case "link":
                        if (
                          (u = im("link", "href", a).get(e + (l.href || "")))
                        ) {
                          for (c = 0; c < u.length; c++)
                            if (
                              ((n = u[c]),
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
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        ((n = a.createElement(e)),
                          ce(n, e, l),
                          a.head.appendChild(n));
                        break;
                      case "meta":
                        if (
                          (u = im("meta", "content", a).get(
                            e + (l.content || ""),
                          ))
                        ) {
                          for (c = 0; c < u.length; c++)
                            if (
                              ((n = u[c]),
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
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        ((n = a.createElement(e)),
                          ce(n, e, l),
                          a.head.appendChild(n));
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    ((n[le] = t), Wt(n), (e = n));
                  }
                  t.stateNode = e;
                }
              else Pt || Bo(u, t.type, t.stateNode);
            else t.stateNode = um(u, l, t.memoizedProps);
          else
            a !== l
              ? (a === null
                  ? ((e = n.stateNode),
                    e === null || Rt || e.parentNode.removeChild(e))
                  : a.count--,
                l === null
                  ? Pt || Bo(u, t.type, t.stateNode)
                  : um(u, l, t.memoizedProps))
              : l === null &&
                t.stateNode !== null &&
                Lf(t, t.memoizedProps, n.memoizedProps);
        break;
      case 27:
        (he(e, t, l),
          ve(t),
          a & 512 && (Rt || n === null || ie(n, n.return)),
          n !== null && a & 4 && Lf(t, t.memoizedProps, n.memoizedProps));
        break;
      case 5:
        if (
          ((u = nl),
          (nl = !1),
          he(e, t, l),
          (nl = u),
          ve(t),
          a & 512 && (Rt || n === null || ie(n, n.return)),
          t.flags & 32)
        ) {
          e = t.stateNode;
          try {
            (Un(e, ""), (Mt = !0));
          } catch (C) {
            Dt(t, t.return, C);
          }
        }
        (a & 4 &&
          t.stateNode != null &&
          ((e = t.memoizedProps), Lf(t, e, n !== null ? n.memoizedProps : e)),
          a & 1024 && (Jf = !0));
        break;
      case 6:
        if ((he(e, t, l), ve(t), a & 4)) {
          if (t.stateNode === null) throw Error(o(162));
          ((e = t.memoizedProps), (l = t.stateNode));
          try {
            ((l.nodeValue = e), (Mt = !0));
          } catch (C) {
            Dt(t, t.return, C);
          }
        }
        break;
      case 3:
        if (
          ((Mt = !1),
          (Vi = null),
          (u = Ke),
          (Ke = ou(e.containerInfo)),
          he(e, t, l),
          (Ke = u),
          ve(t),
          a & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            ga(e.containerInfo);
          } catch (C) {
            Dt(t, t.return, C);
          }
        (Jf && ((Jf = !1), td(t)), (Mt = !1));
        break;
      case 4:
        ((a = nl),
          (nl = Pt),
          (n = Ss()),
          (u = Ke),
          (Ke = ou(t.stateNode.containerInfo)),
          he(e, t, l),
          ve(t),
          (Ke = u),
          Mt && tu && (xi = !0),
          (Mt = n),
          (nl = a));
        break;
      case 12:
        (he(e, t, l), ve(t));
        break;
      case 31:
        (he(e, t, l),
          ve(t),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), _i(t, e))));
        break;
      case 13:
        (he(e, t, l),
          ve(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (Ci = Ae()),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), _i(t, e))));
        break;
      case 22:
        ((u = t.memoizedState !== null),
          (c = n !== null && n.memoizedState !== null));
        var s = Pt,
          v = Rt,
          M = nl;
        ((Pt = s || u),
          (nl = M || u),
          (Rt = v || c),
          he(e, t, l),
          (Rt = v),
          (nl = M),
          (Pt = s),
          ve(t),
          a & 8192 &&
            ((e = t.stateNode),
            (e._visibility = u ? e._visibility & -2 : e._visibility | 1),
            !u ||
              n === null ||
              c ||
              Pt ||
              Rt ||
              ((e = c || Rt),
              (l = Pt),
              (n = Rt),
              (Pt = u || Pt),
              (Rt = e),
              ql(t, 2),
              (Pt = l),
              (Rt = n)),
            (!u && nl) || $f(t, u)),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null &&
              ((l = e.retryQueue),
              l !== null && ((e.retryQueue = null), _i(t, l)))));
        break;
      case 19:
        (he(e, t, l),
          ve(t),
          a & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), _i(t, e))));
        break;
      case 30:
        (a & 512 && (Rt || n === null || ie(n, n.return)),
          (a = Ss()),
          (u = tu),
          (c = (l & 335544064) === l),
          (s = t.memoizedProps),
          (tu = c && dl(s.default, s.update) !== "none"),
          he(e, t, l),
          ve(t),
          c && n !== null && Mt && (t.flags |= 4),
          (tu = u),
          (Mt = a));
        break;
      case 21:
        break;
      case 7:
        (a & 512 && (Rt || n === null || ie(n, n.return)),
          n && n.stateNode !== null && (n.stateNode._fragmentFiber = t));
      default:
        (he(e, t, l), ve(t));
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null;) {
          if (Y0(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var a = t.return; a !== null;) {
          if (wf(a)) {
            var u = a.stateNode;
            n === null ? (n = [u]) : n.push(u);
          }
          if (Hf(a)) break;
          a = a.return;
        }
        var c = n;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode,
              v = qf(t);
            Ti(t, v, s, c);
            break;
          case 5:
            var M = l.stateNode;
            l.flags & 32 && (Un(M, ""), (l.flags &= -33));
            var C = qf(t);
            Ti(t, C, M, c);
            break;
          case 3:
          case 4:
            var w = l.stateNode.containerInfo,
              A = qf(t);
            Gf(t, A, w, c);
            break;
          default:
            throw Error(o(161));
        }
      } catch (R) {
        Dt(t, t.return, R);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function td(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (td(e),
          e.tag === 5 &&
            e.flags & 1024 &&
            ((e = e.stateNode), (va = !0), e.reset(), (va = !1)),
          (t = t.sibling));
      }
  }
  function In(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null;) (ed(e, t), (e = e.sibling));
    else Z0(e);
  }
  function ed(t, e) {
    var l = t.alternate;
    if (l === null) Vf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (((Ff = al = !1), G0(), In(e, t), !al && !xi)) {
            if (((t = el), t !== null))
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                (Vd(l, t[n + 2]),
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
              (Ff = !0));
          }
          el = null;
          break;
        case 5:
          In(e, t);
          break;
        case 4:
          ((n = al), (al = !1), In(e, t), al && (xi = !0), (al = n));
          break;
        case 22:
          t.memoizedState === null &&
            (l.memoizedState !== null ? Vf(t, !1) : In(e, t));
          break;
        case 30:
          ((n = al), (a = G0()), (al = !1), In(e, t), al && (t.flags |= 4));
          var u = t.memoizedProps,
            c = t.stateNode;
          ((e = rl(u, c)), (c = rl(l.memoizedProps, c)));
          var s = dl(u.default, u.update);
          (s === "none"
            ? (e = !1)
            : ((u = l.memoizedState),
              (l.memoizedState = null),
              (l = t.child),
              (be = 0),
              (e = Kf(t, l, e, c, s, u, !0)),
              be !== (u === null ? 0 : u.length) && (t.flags |= 32)),
            (t.flags & 4) !== 0 && e
              ? (ua(t, t.memoizedProps.onUpdate), (el = a))
              : a !== null && (a.push.apply(a, el), (el = a)),
            (al = (t.flags & 32) !== 0 ? !0 : n));
          break;
        default:
          In(e, t);
      }
  }
  function ul(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (J0(t, e.alternate, e), (e = e.sibling));
  }
  function ql(t, e) {
    for (t = t.child; t !== null;) {
      var l = t,
        n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Ll(4, l, l.return), ql(l, n));
          break;
        case 1:
          ie(l, l.return);
          var a = l.stateNode;
          (typeof a.componentWillUnmount == "function" && H0(l, l.return, a),
            ql(l, n));
          break;
        case 27:
          (n & 2) !== 0 && tm(l.stateNode, l.type, l.memoizedProps);
        case 5:
          (ie(l, l.return), (l.tag !== 5 && l.tag !== 27) || Pa(l), ql(l, n));
          break;
        case 6:
          Pa(l);
          break;
        case 26:
          (ie(l, l.return),
            (a = l.stateNode),
            l.memoizedState !== null ||
              a === null ||
              Rt ||
              a.parentNode.removeChild(a),
            ql(l, n));
          break;
        case 22:
          l.memoizedState === null && ql(l, n);
          break;
        case 30:
          (ie(l, l.return), ql(l, n));
          break;
        case 7:
          ie(l, l.return);
        default:
          ql(l, n);
      }
      t = t.sibling;
    }
  }
  function Je(t, e, l) {
    for (
      l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child;
      e !== null;
    ) {
      var n = e.alternate,
        a = t,
        u = e,
        c = u.flags,
        s = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Je(a, u, l), Ia(4, u));
          break;
        case 1:
          if (
            (Je(a, u, l),
            (n = u),
            (a = n.stateNode),
            typeof a.componentDidMount == "function")
          )
            try {
              a.componentDidMount();
            } catch (C) {
              Dt(n, n.return, C);
            }
          if (((n = u), (a = n.updateQueue), a !== null)) {
            var v = n.stateNode;
            try {
              var M = a.shared.hiddenCallbacks;
              if (M !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < M.length; a++)
                  Ar(M[a], v);
            } catch (C) {
              Dt(n, n.return, C);
            }
          }
          (s && c & 64 && B0(u), tl(u, u.return));
          break;
        case 27:
          (l & 2) !== 0 && L0(u);
        case 5:
          ((u.tag !== 5 && u.tag !== 27) || w0(u),
            Je(a, u, l),
            s && n === null && c & 4 && Yf(u),
            tl(u, u.return));
          break;
        case 6:
          w0(u);
          break;
        case 26:
          ((v = u.stateNode),
            u.memoizedState !== null ||
              v === null ||
              Pt ||
              Bo(ou(v.ownerDocument), u.type, v),
            Je(a, u, l),
            s && n === null && c & 4 && Yf(u),
            tl(u, u.return));
          break;
        case 12:
          Je(a, u, l);
          break;
        case 31:
          (Je(a, u, l), s && c & 4 && W0(a, u));
          break;
        case 13:
          (Je(a, u, l), s && c & 4 && I0(a, u));
          break;
        case 22:
          (u.memoizedState === null && Je(a, u, l), tl(u, u.return));
          break;
        case 30:
          (Je(a, u, l), tl(u, u.return));
          break;
        case 7:
          tl(u, u.return);
        default:
          Je(a, u, l);
      }
      e = e.sibling;
    }
  }
  function Wf(t, e) {
    var l = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && La(l)));
  }
  function If(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && La(t)));
  }
  function qe(t, e, l, n) {
    var a = (l & 335544064) === l;
    if (e.subtreeFlags & (a ? 10262 : 10256))
      for (e = e.child; e !== null;) (ld(t, e, l, n), (e = e.sibling));
    else a && Q0(e);
  }
  function ld(t, e, l, n) {
    var a = (l & 335544064) === l;
    a &&
      e.alternate === null &&
      e.return !== null &&
      e.return.alternate !== null &&
      Ni(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (qe(t, e, l, n), u & 2048 && Ia(9, e));
        break;
      case 1:
        qe(t, e, l, n);
        break;
      case 3:
        (qe(t, e, l, n),
          a &&
            Ff &&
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
            e !== u && (e.refCount++, u != null && La(u))));
        break;
      case 12:
        if (u & 2048) {
          (qe(t, e, l, n), (u = e.stateNode));
          try {
            var c = e.memoizedProps,
              s = c.id,
              v = c.onPostCommit;
            typeof v == "function" &&
              v(
                s,
                e.alternate === null ? "mount" : "update",
                u.passiveEffectDuration,
                -0,
              );
          } catch (M) {
            Dt(e, e.return, M);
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
        ((c = e.stateNode),
          (s = e.alternate),
          e.memoizedState !== null
            ? (a && s !== null && s.memoizedState === null && Ni(s),
              c._visibility & 2 ? qe(t, e, l, n) : eu(t, e))
            : (a && s !== null && s.memoizedState !== null && Ni(e),
              c._visibility & 2
                ? qe(t, e, l, n)
                : ((c._visibility |= 2),
                  Pn(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1))),
          u & 2048 && Wf(s, e));
        break;
      case 24:
        (qe(t, e, l, n), u & 2048 && If(e.alternate, e));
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
  function Pn(t, e, l, n, a) {
    for (
      a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var u = t,
        c = e,
        s = l,
        v = n,
        M = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          (Pn(u, c, s, v, a), Ia(8, c));
          break;
        case 23:
          break;
        case 22:
          var C = c.stateNode;
          (c.memoizedState !== null
            ? C._visibility & 2
              ? Pn(u, c, s, v, a)
              : eu(u, c)
            : ((C._visibility |= 2), Pn(u, c, s, v, a)),
            a && M & 2048 && Wf(c.alternate, c));
          break;
        case 24:
          (Pn(u, c, s, v, a), a && M & 2048 && If(c.alternate, c));
          break;
        default:
          Pn(u, c, s, v, a);
      }
      e = e.sibling;
    }
  }
  function eu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var l = t,
          n = e,
          a = n.flags;
        switch (n.tag) {
          case 22:
            (eu(l, n), a & 2048 && Wf(n.alternate, n));
            break;
          case 24:
            (eu(l, n), a & 2048 && If(n.alternate, n));
            break;
          default:
            eu(l, n);
        }
        e = e.sibling;
      }
  }
  var Sn = 8192;
  function Tn(t, e, l) {
    if (t.subtreeFlags & Sn)
      for (t = t.child; t !== null;) (nd(t, e, l), (t = t.sibling));
  }
  function nd(t, e, l) {
    switch (t.tag) {
      case 26:
        (Tn(t, e, l),
          t.flags & Sn &&
            (t.memoizedState !== null
              ? Xv(l, Ke, t.memoizedState, t.memoizedProps)
              : ((t = t.stateNode), (e & 335544128) === e && sm(l, t))));
        break;
      case 5:
        (Tn(t, e, l),
          t.flags & Sn &&
            ((t = t.stateNode), (e & 335544128) === e && sm(l, t)));
        break;
      case 3:
      case 4:
        var n = Ke;
        ((Ke = ou(t.stateNode.containerInfo)), Tn(t, e, l), (Ke = n));
        break;
      case 22:
        t.memoizedState === null &&
          ((n = t.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = Sn), (Sn = 16777216), Tn(t, e, l), (Sn = n))
            : Tn(t, e, l));
        break;
      case 30:
        if (
          (t.flags & Sn) !== 0 &&
          ((n = t.memoizedProps.name), n != null && n !== "auto")
        ) {
          var a = t.stateNode;
          ((a.paired = null), Re === null && (Re = new Map()), Re.set(n, a));
        }
        Tn(t, e, l);
        break;
      default:
        Tn(t, e, l);
    }
  }
  function ad(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function lu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ((te = n), id(n, t));
        }
      ad(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (ud(t), (t = t.sibling));
  }
  function ud(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (lu(t), t.flags & 2048 && Ll(9, t, t.return));
        break;
      case 3:
        lu(t);
        break;
      case 12:
        lu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), zi(t))
          : lu(t);
        break;
      default:
        lu(t);
    }
  }
  function zi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ((te = n), id(n, t));
        }
      ad(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (Ll(8, e, e.return), zi(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), zi(e)));
          break;
        default:
          zi(e);
      }
      t = t.sibling;
    }
  }
  function id(t, e) {
    for (; te !== null;) {
      var l = te;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Ll(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          La(l.memoizedState.cache);
      }
      if (((n = l.child), n !== null)) ((n.return = l), (te = n));
      else
        t: for (l = t; te !== null;) {
          n = te;
          var a = n.sibling,
            u = n.return;
          if (($0(n), n === l)) {
            te = null;
            break t;
          }
          if (a !== null) {
            ((a.return = u), (te = a));
            break t;
          }
          te = u;
        }
    }
  }
  var Y1 = {
      getCacheForType: function (t) {
        var e = ne(Kt),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
      cacheSignal: function () {
        return ne(Kt).controller.signal;
      },
    },
    L1 = typeof WeakMap == "function" ? WeakMap : Map,
    _t = 0,
    Bt = null,
    pt = null,
    Tt = 0,
    Ot = 0,
    Ce = null,
    Gl = !1,
    ta = !1,
    Pf = !1,
    Tl = 0,
    Vt = 0,
    Vl = 0,
    En = 0,
    Ri = 0,
    Oe = 0,
    ea = 0,
    nu = null,
    Se = null,
    to = !1,
    Ci = 0,
    cd = 0,
    Oi = 1 / 0,
    Di = null,
    Xl = null,
    qt = 0,
    Fe = null,
    An = null,
    il = 0,
    eo = 0,
    lo = null,
    fd = null,
    la = null,
    na = null,
    aa = null,
    au = 0,
    Ui = null;
  function De() {
    return (_t & 2) !== 0 && Tt !== 0 ? Tt & -Tt : I.T !== null ? mo() : rs();
  }
  function od() {
    if (Oe === 0)
      if ((Tt & 536870912) === 0 || bt) {
        var t = _u;
        ((_u <<= 1), (_u & 3932160) === 0 && (_u = 262144), (Oe = t));
      } else Oe = 536870912;
    return ((t = ae.current), t !== null && (t.flags |= 32), Oe);
  }
  function ua(t, e) {
    if (e != null) {
      var l = t.stateNode,
        n = l.ref;
      (n === null && (n = l.ref = Xd(rl(t.memoizedProps, l))),
        na === null && (na = []),
        na.push(e.bind(null, n)));
    }
  }
  function Te(t, e, l) {
    (((t === Bt && (Ot === 2 || Ot === 9)) || t.cancelPendingCommit !== null) &&
      (ia(t, 0), Ql(t, Tt, Oe, !1)),
      xa(t, l),
      ((_t & 2) === 0 || t !== Bt) &&
        (t === Bt &&
          ((_t & 2) === 0 && (En |= l), Vt === 4 && Ql(t, Tt, Oe, !1)),
        cl(t)));
  }
  function sd(t, e, l) {
    if ((_t & 6) !== 0) throw Error(o(327));
    var n = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Na(t, e),
      a = n ? V1(t, e) : ao(t, e, !0),
      u = n;
    do {
      if (a === 0) {
        ta && !n && Ql(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), u && !q1(l))) {
          ((a = ao(t, e, !1)), (u = !1));
          continue;
        }
        if (a === 2) {
          if (((u = e), t.errorRecoveryDisabledLanes & u)) var c = 0;
          else
            ((c = t.pendingLanes & -536870913),
              (c = c !== 0 ? c : c & 536870912 ? 536870912 : 0));
          if (c !== 0) {
            e = c;
            t: {
              var s = t;
              a = nu;
              var v = s.current.memoizedState.isDehydrated;
              if (
                (v && (ia(s, c).flags |= 256),
                (c = ao(s, c, !1)),
                c !== 2 && c !== 6)
              ) {
                if (Pf && !v) {
                  ((s.errorRecoveryDisabledLanes |= u), (En |= u), (a = 4));
                  break t;
                }
                ((u = Se),
                  (Se = a),
                  u !== null &&
                    (Se === null ? (Se = u) : Se.push.apply(Se, u)));
              }
              a = c;
            }
            if (((u = !1), a !== 2)) continue;
          }
        }
        if (a === 1) {
          (ia(t, 0), Ql(t, e, 0, !0));
          break;
        }
        t: {
          switch (((n = t), (u = a), u)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e) break;
            case 6:
              Ql(n, e, Oe, !Gl);
              break t;
            case 2:
              Se = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && ((a = Ci + 300 - Ae()), 10 < a)) {
            if ((Ql(n, e, Oe, !Gl), Ru(n, 0, !0) !== 0)) break t;
            ((il = e),
              (n.timeoutHandle = No(
                rd.bind(
                  null,
                  n,
                  l,
                  Se,
                  Di,
                  to,
                  e,
                  Oe,
                  En,
                  ea,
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
          rd(n, l, Se, Di, to, e, Oe, En, ea, Gl, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    cl(t);
  }
  function rd(t, e, l, n, a, u, c, s, v, M, C, w, A, R) {
    t.timeoutHandle = -1;
    var F = e.subtreeFlags,
      nt = (u & 335544064) === u;
    if (
      ((w = null),
      (nt || F & 8192 || (F & 16785408) === 16785408) &&
        ((w = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: We,
        }),
        (Re = null),
        nd(e, u, w),
        nt &&
          ((F = w),
          (nt = t.containerInfo),
          (nt = (nt.nodeType === 9 ? nt : nt.ownerDocument)
            .__reactViewTransition),
          nt != null &&
            (F.count++,
            (F.waitingForViewTransition = !0),
            (F = du.bind(F)),
            nt.finished.then(F, F))),
        (F =
          (u & 62914560) === u
            ? Ci - Ae()
            : (u & 4194048) === u
              ? cd - Ae()
              : 0),
        (F = Qv(w, F)),
        F !== null))
    ) {
      ((il = u),
        (t.cancelPendingCommit = F(
          pd.bind(null, t, e, u, l, n, a, c, s, v, M, C, w, null, A, R),
        )),
        Ql(t, u, c, !M));
      return;
    }
    pd(t, e, u, l, n, a, c, s, v, M, C, w);
  }
  function q1(t) {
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
            if (!_e(u(), a)) return !1;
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
    ((e = is(t, e)),
      (e &= ~Ri),
      (e &= ~En),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      n && (t.warmLanes |= e),
      (n = t.expirationTimes));
    for (var a = e; 0 < a;) {
      var u = 31 - xe(a),
        c = 1 << u;
      ((n[u] = -1), (a &= ~c));
    }
    l !== 0 && fs(t, l, e);
  }
  function ji() {
    return (_t & 6) === 0 ? (uu(0), !1) : !0;
  }
  function no() {
    if (pt !== null) {
      if (Ot === 0) var t = pt.return;
      else ((t = pt), (vl = sn = null), rf(t), (Kn = null), (Va = 0), (t = pt));
      for (; t !== null;) (j0(t.alternate, t), (t = t.return));
      pt = null;
    }
  }
  function ia(t, e) {
    var l = t.timeoutHandle;
    return (
      l !== -1 && ((t.timeoutHandle = -1), sv(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (il = 0),
      no(),
      (Bt = t),
      (pt = l = ml(t.current, null)),
      (Tt = e),
      (Ot = 0),
      (Ce = null),
      (Gl = !1),
      (ta = Na(t, e)),
      (Pf = !1),
      (ea = Oe = Ri = En = Vl = Vt = 0),
      (Se = nu = null),
      (to = !1),
      (Tl = is(t, e)),
      Vu(),
      l
    );
  }
  function dd(t, e) {
    ((vt = null),
      (I.H = mi),
      e === Zn || e === Pu
        ? ((e = pr()), (Ot = 3))
        : e === Wc
          ? ((e = pr()), (Ot = 4))
          : (Ot =
              e === Mf
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (Ce = e),
      pt === null && ((Vt = 1), hi(t, He(e, t.current))));
  }
  function md() {
    var t = ae.current;
    return t === null
      ? !0
      : (Tt & 4194048) === Tt
        ? se === null
        : (Tt & 62914560) === Tt || (Tt & 536870912) !== 0
          ? t === se
          : !1;
  }
  function hd() {
    var t = I.H;
    return ((I.H = mi), t === null ? mi : t);
  }
  function vd() {
    var t = I.A;
    return ((I.A = Y1), t);
  }
  function Bi() {
    ((Vt = 4),
      Gl || ((Tt & 4194048) !== Tt && ae.current !== null) || (ta = !0),
      ((Vl & 134217727) === 0 && (En & 134217727) === 0) ||
        Bt === null ||
        Ql(Bt, Tt, Oe, !1));
  }
  function ao(t, e, l) {
    var n = _t;
    _t |= 2;
    var a = hd(),
      u = vd();
    ((Bt !== t || Tt !== e) && ((Di = null), ia(t, e)), (e = !1));
    var c = Vt;
    t: do
      try {
        if (Ot !== 0 && pt !== null) {
          var s = pt,
            v = Ce;
          switch (Ot) {
            case 8:
              (no(), (c = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ae.current === null && (e = !0);
              var M = Ot;
              if (((Ot = 0), (Ce = null), ca(t, s, v, M), l && ta)) {
                c = 0;
                break t;
              }
              break;
            default:
              ((M = Ot), (Ot = 0), (Ce = null), ca(t, s, v, M));
          }
        }
        (G1(), (c = Vt));
        break;
      } catch (C) {
        dd(t, C);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (vl = sn = null),
      (_t = n),
      (I.H = a),
      (I.A = u),
      pt === null && ((Bt = null), (Tt = 0), Vu()),
      c
    );
  }
  function G1() {
    for (; pt !== null;) gd(pt);
  }
  function V1(t, e) {
    var l = _t;
    _t |= 2;
    var n = hd(),
      a = vd();
    Bt !== t || Tt !== e
      ? ((Di = null), (Oi = Ae() + 500), ia(t, e))
      : (ta = Na(t, e));
    t: do
      try {
        if (Ot !== 0 && pt !== null) {
          e = pt;
          var u = Ce;
          e: switch (Ot) {
            case 1:
              ((Ot = 0), (Ce = null), ca(t, e, u, 1));
              break;
            case 2:
            case 9:
              if (yr(u)) {
                ((Ot = 0), (Ce = null), yd(e));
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
              yr(u)
                ? ((Ot = 0), (Ce = null), yd(e))
                : ((Ot = 0), (Ce = null), ca(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (pt.tag) {
                case 26:
                  c = pt.memoizedState;
                case 5:
                case 27:
                  var s = pt;
                  if (c ? fm(c) : s.stateNode.complete) {
                    ((Ot = 0), (Ce = null));
                    var v = s.sibling;
                    if (v !== null) pt = v;
                    else {
                      var M = s.return;
                      M !== null ? ((pt = M), Hi(M)) : (pt = null);
                    }
                    break e;
                  }
              }
              ((Ot = 0), (Ce = null), ca(t, e, u, 5));
              break;
            case 6:
              ((Ot = 0), (Ce = null), ca(t, e, u, 6));
              break;
            case 8:
              (no(), (Vt = 6));
              break t;
            default:
              throw Error(o(462));
          }
        }
        X1();
        break;
      } catch (C) {
        dd(t, C);
      }
    while (!0);
    return (
      (vl = sn = null),
      (I.H = n),
      (I.A = a),
      (_t = l),
      pt !== null ? 0 : ((Bt = null), (Tt = 0), Vu(), Vt)
    );
  }
  function X1() {
    for (; pt !== null && !ih();) gd(pt);
  }
  function gd(t) {
    var e = D0(t.alternate, t, Tl);
    ((t.memoizedProps = t.pendingProps), e === null ? Hi(t) : (pt = e));
  }
  function yd(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = x0(l, e, e.pendingProps, e.type, void 0, Tt);
        break;
      case 11:
        e = x0(l, e, e.pendingProps, e.type.render, e.ref, Tt);
        break;
      case 5:
        rf(e);
        var n = e;
        n === It &&
          (bt
            ? (Fu(n), n.tag === 5 && n.stateNode != null && (Ht = n.stateNode))
            : (Fu(n), (bt = !0)));
      default:
        (j0(l, e), (e = pt = ir(e, Tl)), (e = D0(l, e, Tl)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Hi(t) : (pt = e));
  }
  function ca(t, e, l, n) {
    ((vl = sn = null), rf(e), (Kn = null), (Va = 0));
    var a = e.return;
    try {
      if (C1(t, a, e, l, Tt)) {
        ((Vt = 1), hi(t, He(l, t.current)), (pt = null));
        return;
      }
    } catch (u) {
      if (a !== null) throw ((pt = a), u);
      ((Vt = 1), hi(t, He(l, t.current)), (pt = null));
      return;
    }
    e.flags & 32768
      ? (bt || n === 1
          ? (t = !0)
          : ta || (Tt & 536870912) !== 0
            ? (t = !1)
            : ((Gl = t = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = ae.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        bd(e, t))
      : Hi(e);
  }
  function Hi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        bd(e, Gl);
        return;
      }
      t = e.return;
      var l = j1(e.alternate, e, Tl);
      if (l !== null) {
        pt = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        pt = e;
        return;
      }
      pt = e = t;
    } while (e !== null);
    Vt === 0 && (Vt = 5);
  }
  function bd(t, e) {
    do {
      var l = B1(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (pt = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        pt = t;
        return;
      }
      pt = t = l;
    } while (t !== null);
    ((Vt = 6), (pt = null));
  }
  function pd(t, e, l, n, a, u, c, s, v, M, C, w) {
    t.cancelPendingCommit = null;
    do wi();
    while (qt !== 0);
    if ((_t & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      (t === Bt && ((pt = Bt = null), (Tt = 0)),
        (An = e),
        (Fe = t),
        (il = l),
        (lo = a),
        (fd = n),
        Q1(t, e, l, c, s, v, w));
    }
  }
  function Q1(t, e, l, n, a, u, c) {
    var s = e.lanes | e.childLanes;
    if (
      ((eo = s),
      (s |= Yc),
      gh(t, l, s, n, a, u),
      (na = null),
      (l & 335544064) === l
        ? ((aa = b1(t)), (n = 10262))
        : ((aa = null), (n = 10256)),
      (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0
        ? ((t.callbackNode = null),
          (t.callbackPriority = 0),
          k1(xu, function () {
            return (fo(), null);
          }))
        : ((t.callbackNode = null), (t.callbackPriority = 0)),
      (Ei = !1),
      (n = (e.flags & 13878) !== 0),
      (e.subtreeFlags & 13878) !== 0 || n)
    ) {
      ((n = I.T), (I.T = null), (a = ct.p), (ct.p = 2), (u = _t), (_t |= 4));
      try {
        H1(t, e, l);
      } finally {
        ((_t = u), (ct.p = a), (I.T = n));
      }
    }
    ((qt = 1),
      Ei
        ? (la = gv(c, t.containerInfo, aa, uo, io, K1, co, fo, Z1))
        : (uo(), io(), co()));
  }
  function Z1(t) {
    if (qt !== 0) {
      var e = Fe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function K1() {
    qt === 3 && ((qt = 0), ed(An, Fe), (qt = 4));
  }
  function uo() {
    if (qt === 1) {
      qt = 0;
      var t = Fe,
        e = An,
        l = il,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        ((n = I.T), (I.T = null));
        var a = ct.p;
        ct.p = 2;
        var u = _t;
        _t |= 4;
        try {
          ((tu = xi = !1), P0(e, t, l), (l = To));
          var c = ks(t.containerInfo),
            s = l.focusedElem,
            v = l.selectionRange;
          if (
            c !== s &&
            s &&
            s.ownerDocument &&
            $s(s.ownerDocument.documentElement, s)
          ) {
            if (v !== null && Uc(s)) {
              var M = v.start,
                C = v.end;
              if ((C === void 0 && (C = M), "selectionStart" in s))
                ((s.selectionStart = M),
                  (s.selectionEnd = Math.min(C, s.value.length)));
              else {
                var w = s.ownerDocument || document,
                  A = (w && w.defaultView) || window;
                if (A.getSelection) {
                  var R = A.getSelection(),
                    F = s.textContent.length,
                    nt = Math.min(v.start, F),
                    gt = v.end === void 0 ? nt : Math.min(v.end, F);
                  !R.extend && nt > gt && ((c = gt), (gt = nt), (nt = c));
                  var x = Fs(s, nt),
                    p = Fs(s, gt);
                  if (
                    x &&
                    p &&
                    (R.rangeCount !== 1 ||
                      R.anchorNode !== x.node ||
                      R.anchorOffset !== x.offset ||
                      R.focusNode !== p.node ||
                      R.focusOffset !== p.offset)
                  ) {
                    var z = w.createRange();
                    (z.setStart(x.node, x.offset),
                      R.removeAllRanges(),
                      nt > gt
                        ? (R.addRange(z), R.extend(p.node, p.offset))
                        : (z.setEnd(p.node, p.offset), R.addRange(z)));
                  }
                }
              }
            }
            for (w = [], R = s; (R = R.parentNode);)
              R.nodeType === 1 &&
                w.push({ element: R, left: R.scrollLeft, top: R.scrollTop });
            for (
              typeof s.focus == "function" && s.focus(), s = 0;
              s < w.length;
              s++
            ) {
              var H = w[s];
              ((H.element.scrollLeft = H.left), (H.element.scrollTop = H.top));
            }
          }
          ((va = !!So), (To = So = null));
        } finally {
          ((_t = u), (ct.p = a), (I.T = n));
        }
      }
      ((t.current = e), (qt = 2));
    }
  }
  function io() {
    if (qt === 2) {
      qt = 0;
      var t = Fe,
        e = An,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = I.T), (I.T = null));
        var n = ct.p;
        ct.p = 2;
        var a = _t;
        _t |= 4;
        try {
          J0(t, e.alternate, e);
        } finally {
          ((_t = a), (ct.p = n), (I.T = l));
        }
      }
      qt = 3;
    }
  }
  function co() {
    if (qt === 4 || qt === 3) {
      qt = 0;
      var t = la;
      ((la = null), ch());
      var e = Fe,
        l = An,
        n = il,
        a = fd,
        u = (n & 335544064) === n ? 10262 : 10256;
      if (
        ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
          ? (qt = 5)
          : ((qt = 0), (An = Fe = null), Sd(e, e.pendingLanes)),
        (u = e.pendingLanes),
        u === 0 && (Xl = null),
        vc(n),
        (l = l.stateNode),
        Ne && typeof Ne.onCommitFiberRoot == "function")
      )
        try {
          Ne.onCommitFiberRoot(Aa, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((l = I.T), (u = ct.p), (ct.p = 2), (I.T = null));
        try {
          for (var c = e.onRecoverableError, s = 0; s < a.length; s++) {
            var v = a[s];
            c(v.value, { componentStack: v.stack });
          }
        } finally {
          ((I.T = l), (ct.p = u));
        }
      }
      if (
        ((a = na),
        (c = aa),
        (aa = null),
        a !== null && ((na = null), c === null && (c = []), t !== null))
      )
        for (v = 0; v < a.length; v++)
          ((l = (0, a[v])(c)), l !== void 0 && t.finished.finally(l));
      ((il & 3) !== 0 && wi(),
        cl(e),
        (u = e.pendingLanes),
        (n & 261930) !== 0 && (u & 42) !== 0
          ? e === Ui
            ? au++
            : ((au = 0), (Ui = e))
          : ((au = 0), (Ui = null)),
        uu(0));
    }
  }
  function Sd(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), La(e)));
  }
  function wi() {
    return (
      la !== null && (la.skipTransition(), (la = null)),
      uo(),
      io(),
      co(),
      fo()
    );
  }
  function fo() {
    if (qt !== 5) return !1;
    var t = Fe,
      e = eo;
    eo = 0;
    var l = vc(il),
      n = I.T,
      a = ct.p;
    try {
      ((ct.p = 32 > l ? 32 : l), (I.T = null), (l = lo), (lo = null));
      var u = Fe,
        c = il;
      if (((qt = 0), (An = Fe = null), (il = 0), (_t & 6) !== 0))
        throw Error(o(331));
      var s = _t;
      if (
        ((_t |= 4),
        ud(u.current),
        ld(u, u.current, c, l),
        (_t = s),
        uu(0, !1),
        Ne && typeof Ne.onPostCommitFiberRoot == "function")
      )
        try {
          Ne.onPostCommitFiberRoot(Aa, u);
        } catch {}
      return !0;
    } finally {
      ((ct.p = a), (I.T = n), Sd(t, e));
    }
  }
  function Td(t, e, l) {
    ((e = He(l, e)),
      (e = xf(t.stateNode, e, 2)),
      (t = Bl(t, e, 2)),
      t !== null && (xa(t, 2), cl(t)));
  }
  function Dt(t, e, l) {
    if (t.tag === 3) Td(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Td(e, t, l);
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (Xl === null || !Xl.has(n)))
          ) {
            ((t = He(l, t)),
              (l = y0(2)),
              (n = Bl(e, l, 2)),
              n !== null && (b0(l, n, e, t), xa(n, 2), cl(n)));
            break;
          }
        }
        e = e.return;
      }
  }
  function oo(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new L1();
      var a = new Set();
      n.set(e, a);
    } else ((a = n.get(e)), a === void 0 && ((a = new Set()), n.set(e, a)));
    a.has(l) ||
      ((Pf = !0), a.add(l), (t = J1.bind(null, t, e, l)), e.then(t, t));
  }
  function J1(t, e, l) {
    var n = t.pingCache;
    (n !== null && n.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      Bt === t &&
        (Tt & l) === l &&
        ((Vt === 4 ||
          (Vt === 3 && (Tt & 62914560) === Tt && 300 > Ae() - Ci)) &&
        (_t & 2) === 0
          ? ia(t, 0)
          : (Ri |= l),
        ea === Tt && (ea = 0)),
      cl(t));
  }
  function Ed(t, e) {
    (e === 0 && (e = cs()), (t = cn(t, e)), t !== null && (xa(t, e), cl(t)));
  }
  function F1(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), Ed(t, l));
  }
  function $1(t, e) {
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
        throw Error(o(314));
    }
    (n !== null && n.delete(e), Ed(t, l));
  }
  function k1(t, e) {
    return rc(t, e);
  }
  var fa = null,
    oa = null,
    so = !1,
    Yi = !1,
    ro = !1,
    Zl = 0;
  function cl(t) {
    (t !== oa &&
      t.next === null &&
      (oa === null ? (fa = oa = t) : (oa = oa.next = t)),
      (Yi = !0),
      so || ((so = !0), I1()));
  }
  function uu(t, e) {
    if (!ro && Yi) {
      ro = !0;
      do
        for (var l = !1, n = fa; n !== null;) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var u = 0;
            else {
              var c = n.suspendedLanes,
                s = n.pingedLanes;
              ((u = (1 << (31 - xe(42 | t) + 1)) - 1),
                (u &= a & ~(c & ~s)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((l = !0), Md(n, u));
          } else
            ((u = Tt),
              (u = Ru(
                n,
                n === Bt ? u : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Na(n, u) || ((l = !0), Md(n, u)));
          n = n.next;
        }
      while (l);
      ro = !1;
    }
  }
  function W1() {
    Ad();
  }
  function Ad() {
    Yi = so = !1;
    var t = 0;
    Zl !== 0 && ov() && (t = Zl);
    for (var e = Ae(), l = null, n = fa; n !== null;) {
      var a = n.next,
        u = Nd(n, e);
      (u === 0
        ? ((n.next = null),
          l === null ? (fa = a) : (l.next = a),
          a === null && (oa = l))
        : ((l = n), (t !== 0 || (u & 3) !== 0) && (Yi = !0)),
        (n = a));
    }
    ((qt !== 0 && qt !== 5) || uu(t), Zl !== 0 && (Zl = 0));
  }
  function Nd(t, e) {
    for (
      var l = t.suspendedLanes,
        n = t.pingedLanes,
        a = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var c = 31 - xe(u),
        s = 1 << c,
        v = a[c];
      (v === -1
        ? ((s & l) === 0 || (s & n) !== 0) && (a[c] = vh(s, e))
        : v <= e && (t.expiredLanes |= s),
        (u &= ~s));
    }
    if (
      ((e = Bt),
      (l = Tt),
      (l = Ru(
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
        n !== null && n !== null && dc(n),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Na(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((n !== null && dc(n), vc(l))) {
        case 2:
        case 8:
          l = as;
          break;
        case 32:
          l = xu;
          break;
        case 268435456:
          l = us;
          break;
        default:
          l = xu;
      }
      return (
        (n = xd.bind(null, t)),
        (l = rc(l, n)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      n !== null && n !== null && dc(n),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function xd(t, e) {
    if (qt !== 0 && qt !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if (wi() && t.callbackNode !== l) return null;
    var n = Tt;
    return (
      (n = Ru(
        t,
        t === Bt ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (sd(t, n, e),
          Nd(t, Ae()),
          t.callbackNode != null && t.callbackNode === l
            ? xd.bind(null, t)
            : null)
    );
  }
  function Md(t, e) {
    if (wi()) return null;
    sd(t, e, !0);
  }
  function I1() {
    rv(function () {
      (_t & 6) !== 0 ? rc(ns, W1) : Ad();
    });
  }
  function mo() {
    if (Zl === 0) {
      var t = mn;
      (t === 0 && ((t = Mu), (Mu <<= 1), (Mu & 261888) === 0 && (Mu = 256)),
        (Zl = t));
    }
    return Zl;
  }
  function _d(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : ju(t);
  }
  function P1(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var u = _d((a[ge] || null).action),
        c = n.submitter;
      c &&
        ((e = (e = c[ge] || null)
          ? _d(e.formAction)
          : c.getAttribute("formAction")),
        e !== null && ((u = e), (c = null)));
      var s = new Yu("action", "action", null, n, a);
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (Zl !== 0) {
                  var v = new FormData(a, c);
                  Sf(
                    l,
                    { pending: !0, data: v, method: a.method, action: u },
                    null,
                    v,
                  );
                }
              } else
                typeof u == "function" &&
                  (s.preventDefault(),
                  (v = new FormData(a, c)),
                  Sf(
                    l,
                    { pending: !0, data: v, method: a.method, action: u },
                    u,
                    v,
                  ));
            },
            currentTarget: a,
          },
        ],
      });
    }
  }
  for (var ho = 0; ho < wc.length; ho++) {
    var vo = wc[ho],
      tv = vo.toLowerCase(),
      ev = vo[0].toUpperCase() + vo.slice(1);
    Qe(tv, "on" + ev);
  }
  (Qe(Ps, "onAnimationEnd"),
    Qe(tr, "onAnimationIteration"),
    Qe(er, "onAnimationStart"),
    Qe("dblclick", "onDoubleClick"),
    Qe("focusin", "onFocus"),
    Qe("focusout", "onBlur"),
    Qe(s1, "onTransitionRun"),
    Qe(r1, "onTransitionStart"),
    Qe(d1, "onTransitionCancel"),
    Qe(lr, "onTransitionEnd"),
    On("onMouseEnter", ["mouseout", "mouseover"]),
    On("onMouseLeave", ["mouseout", "mouseover"]),
    On("onPointerEnter", ["pointerout", "pointerover"]),
    On("onPointerLeave", ["pointerout", "pointerover"]),
    nn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    nn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    nn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    nn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    nn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    nn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var iu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    lv = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(iu),
    );
  function zd(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l],
        a = n.event;
      n = n.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = n.length - 1; 0 <= c; c--) {
            var s = n[c],
              v = s.instance,
              M = s.currentTarget;
            if (((s = s.listener), v !== u && a.isPropagationStopped()))
              break t;
            ((u = s), (a.currentTarget = M));
            try {
              u(a);
            } catch (C) {
              Gu(C);
            }
            ((a.currentTarget = null), (u = v));
          }
        else
          for (c = 0; c < n.length; c++) {
            if (
              ((s = n[c]),
              (v = s.instance),
              (M = s.currentTarget),
              (s = s.listener),
              v !== u && a.isPropagationStopped())
            )
              break t;
            ((u = s), (a.currentTarget = M));
            try {
              u(a);
            } catch (C) {
              Gu(C);
            }
            ((a.currentTarget = null), (u = v));
          }
      }
    }
  }
  function St(t, e) {
    var l = e[ms];
    l === void 0 && (l = e[ms] = new Set());
    var n = t + "__bubble";
    l.has(n) || (Rd(e, t, 2, !1), l.add(n));
  }
  function go(t, e, l) {
    var n = 0;
    (e && (n |= 4), Rd(l, t, n, e));
  }
  var Li = "_reactListening" + Math.random().toString(36).slice(2);
  function yo(t) {
    if (!t[Li]) {
      ((t[Li] = !0),
        gs.forEach(function (l) {
          l !== "selectionchange" && (lv.has(l) || go(l, !1, t), go(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Li] || ((e[Li] = !0), go("selectionchange", !1, e));
    }
  }
  function Rd(t, e, l, n) {
    switch (bm(e)) {
      case 2:
        var a = Fv;
        break;
      case 8:
        a = $v;
        break;
      default:
        a = wo;
    }
    ((l = a.bind(null, e, l, t)),
      (a = void 0),
      !Ac ||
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
  function bo(t, e, l, n, a) {
    var u = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (;;) {
        if (n === null) return;
        var c = n.tag;
        if (c === 3 || c === 4) {
          var s = n.stateNode.containerInfo;
          if (s === a) break;
          if (c === 4)
            for (c = n.return; c !== null;) {
              var v = c.tag;
              if ((v === 3 || v === 4) && c.stateNode.containerInfo === a)
                return;
              c = c.return;
            }
          for (; s !== null;) {
            if (((c = ln(s)), c === null)) return;
            if (((v = c.tag), v === 5 || v === 6 || v === 26 || v === 27)) {
              n = u = c;
              continue t;
            }
            s = s.parentNode;
          }
        }
        n = n.return;
      }
    Rs(function () {
      var M = u,
        C = Tc(l),
        w = [];
      t: {
        var A = nr.get(t);
        if (A !== void 0) {
          var R = Yu,
            F = t;
          switch (t) {
            case "keypress":
              if (Hu(l) === 0) break t;
            case "keydown":
            case "keyup":
              R = qh;
              break;
            case "focusin":
              ((F = "focus"), (R = _c));
              break;
            case "focusout":
              ((F = "blur"), (R = _c));
              break;
            case "beforeblur":
            case "afterblur":
              R = _c;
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
              R = Ds;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              R = zh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              R = Zh;
              break;
            case Ps:
            case tr:
            case er:
              R = Oh;
              break;
            case lr:
              R = Jh;
              break;
            case "scroll":
            case "scrollend":
              R = Mh;
              break;
            case "wheel":
              R = $h;
              break;
            case "copy":
            case "cut":
            case "paste":
              R = Uh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              R = js;
              break;
            case "submit":
              R = Xh;
              break;
            case "toggle":
            case "beforetoggle":
              R = Wh;
          }
          var nt = (e & 4) !== 0,
            gt = !nt && (t === "scroll" || t === "scrollend"),
            x = nt ? (A !== null ? A + "Capture" : null) : A;
          nt = [];
          for (var p = M, z; p !== null;) {
            var H = p;
            if (
              ((z = H.stateNode),
              (H = H.tag),
              (H !== 5 && H !== 26 && H !== 27) ||
                z === null ||
                x === null ||
                ((H = za(p, x)), H != null && nt.push(cu(p, H, z))),
              gt)
            )
              break;
            p = p.return;
          }
          0 < nt.length &&
            ((A = new R(A, F, null, l, C)),
            w.push({ event: A, listeners: nt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((R = t === "mouseover" || t === "pointerover"),
            (A = t === "mouseout" || t === "pointerout"),
            R &&
              l !== Sc &&
              (F = l.relatedTarget || l.fromElement) &&
              (ln(F) || F[zn]))
          )
            break t;
          (A || R) &&
            ((F =
              C.window === C
                ? C
                : (R = C.ownerDocument)
                  ? R.defaultView || R.parentWindow
                  : window),
            A
              ? ((R = l.relatedTarget || l.toElement),
                (A = M),
                (R = R ? ln(R) : null),
                R !== null &&
                  ((gt = d(R)),
                  (nt = R.tag),
                  R !== gt || (nt !== 5 && nt !== 27 && nt !== 6)) &&
                  (R = null))
              : ((A = null), (R = M)),
            A !== R &&
              ((nt = Ds),
              (H = "onMouseLeave"),
              (x = "onMouseEnter"),
              (p = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((nt = js),
                (H = "onPointerLeave"),
                (x = "onPointerEnter"),
                (p = "pointer")),
              (gt = A == null ? F : _a(A)),
              (z = R == null ? F : _a(R)),
              (F = new nt(H, p + "leave", A, l, C)),
              (F.target = gt),
              (F.relatedTarget = z),
              (H = null),
              ln(C) === M &&
                ((nt = new nt(x, p + "enter", R, l, C)),
                (nt.target = z),
                (nt.relatedTarget = gt),
                (H = nt)),
              (gt = H),
              (nt = A && R ? lt(A, R, nv) : null),
              A !== null && Cd(w, F, A, nt, !1),
              R !== null && gt !== null && Cd(w, gt, R, nt, !0)));
        }
        t: {
          if (
            ((A = M ? _a(M) : window),
            (R = A.nodeName && A.nodeName.toLowerCase()),
            R === "select" || (R === "input" && A.type === "file"))
          )
            var P = Vs;
          else if (qs(A))
            if (Xs) P = c1;
            else {
              P = u1;
              var Et = a1;
            }
          else
            ((R = A.nodeName),
              !R ||
              R.toLowerCase() !== "input" ||
              (A.type !== "checkbox" && A.type !== "radio")
                ? M && pc(M.elementType) && (P = Vs)
                : (P = i1));
          if (P && (P = P(t, M))) {
            Gs(w, P, l, C);
            break t;
          }
          Et && Et(t, A, M);
        }
        switch (((Et = M ? _a(M) : window), t)) {
          case "focusin":
            (qs(Et) || Et.contentEditable === "true") &&
              ((wn = Et), (jc = M), (Ha = null));
            break;
          case "focusout":
            Ha = jc = wn = null;
            break;
          case "mousedown":
            Bc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Bc = !1), Ws(w, l, C));
            break;
          case "selectionchange":
            if (o1) break;
          case "keydown":
          case "keyup":
            Ws(w, l, C);
        }
        var ft;
        if (Rc)
          t: {
            switch (t) {
              case "compositionstart":
                var st = "onCompositionStart";
                break t;
              case "compositionend":
                st = "onCompositionEnd";
                break t;
              case "compositionupdate":
                st = "onCompositionUpdate";
                break t;
            }
            st = void 0;
          }
        else
          Hn
            ? Ys(t, l) && (st = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (st = "onCompositionStart");
        (st &&
          (Bs &&
            l.locale !== "ko" &&
            (Hn || st !== "onCompositionStart"
              ? st === "onCompositionEnd" && Hn && (ft = Cs())
              : ((Ml = C),
                (Nc = "value" in Ml ? Ml.value : Ml.textContent),
                (Hn = !0))),
          (Et = qi(M, st)),
          0 < Et.length &&
            ((st = new Us(st, t, null, l, C)),
            w.push({ event: st, listeners: Et }),
            ft
              ? (st.data = ft)
              : ((ft = Ls(l)), ft !== null && (st.data = ft)))),
          (ft = Ph ? t1(t, l) : e1(t, l)) &&
            ((st = qi(M, "onBeforeInput")),
            0 < st.length &&
              ((Et = new Us("onBeforeInput", "beforeinput", null, l, C)),
              w.push({ event: Et, listeners: st }),
              (Et.data = ft))),
          P1(w, t, M, l, C));
      }
      zd(w, e);
    });
  }
  function cu(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function qi(t, e) {
    for (var l = e + "Capture", n = []; t !== null;) {
      var a = t,
        u = a.stateNode;
      if (
        ((a = a.tag),
        (a !== 5 && a !== 26 && a !== 27) ||
          u === null ||
          ((a = za(t, l)),
          a != null && n.unshift(cu(t, a, u)),
          (a = za(t, e)),
          a != null && n.push(cu(t, a, u))),
        t.tag === 3)
      )
        return n;
      t = t.return;
    }
    return [];
  }
  function nv(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Cd(t, e, l, n, a) {
    for (var u = e._reactName, c = []; l !== null && l !== n;) {
      var s = l,
        v = s.alternate,
        M = s.stateNode;
      if (((s = s.tag), v !== null && v === n)) break;
      ((s !== 5 && s !== 26 && s !== 27) ||
        M === null ||
        ((v = M),
        a
          ? ((M = za(l, u)), M != null && c.unshift(cu(l, M, v)))
          : a || ((M = za(l, u)), M != null && c.push(cu(l, M, v)))),
        (l = l.return));
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var av = /\r\n?/g,
    uv = /\u0000|\uFFFD/g;
  function Od(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        av,
        `
`,
      )
      .replace(uv, "");
  }
  function Dd(t, e) {
    return ((e = Od(e)), Od(t) === e);
  }
  function Ut(t, e, l, n, a, u) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || (e === "textarea" && n === "") || Un(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Un(t, "" + n);
        else return;
        break;
      case "className":
        Uu(t, "class", n);
        break;
      case "tabIndex":
        Uu(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Uu(t, l, n);
        break;
      case "style":
        _s(t, n, u);
        return;
      case "data":
        if (e !== "object") {
          Uu(t, "data", n);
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
        ((n = ju(n)), t.setAttribute(l, n));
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
        ((n = ju(n)), t.setAttribute(l, n));
        break;
      case "onClick":
        n != null && (t.onclick = We);
        return;
      case "onScroll":
        n != null && St("scroll", t);
        return;
      case "onScrollEnd":
        n != null && St("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(o(61));
          if (((l = n.__html), l != null)) {
            if (a.children != null) throw Error(o(60));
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
        ((l = ju(n)),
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
        (St("beforetoggle", t), St("toggle", t), Du(t, "popover", n));
        break;
      case "xlinkActuate":
        ol(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        ol(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        ol(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        ol(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        ol(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        ol(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        ol(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        ol(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        ol(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        Du(t, "is", n);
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
          ((l = Nh.get(l) || l), Du(t, l, n));
        else return;
    }
    Mt = !0;
  }
  function po(t, e, l, n, a, u) {
    switch (l) {
      case "style":
        _s(t, n, u);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(o(61));
          if (((l = n.__html), l != null)) {
            if (a.children != null) throw Error(o(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Un(t, n);
        else if (typeof n == "number" || typeof n == "bigint") Un(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && St("scroll", t);
        return;
      case "onScrollEnd":
        n != null && St("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = We);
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
        if (!ys.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((a = l.endsWith("Capture")),
              (u = l.slice(2, a ? l.length - 7 : void 0)),
              (e = t[ge] || null),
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
            ((Mt = !0),
              l in t
                ? (t[l] = n)
                : n === !0
                  ? t.setAttribute(l, "")
                  : Du(t, l, n));
          }
        return;
    }
    Mt = !0;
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
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Ut(t, e, u, c, l, null);
              }
          }
        (a && Ut(t, e, "srcSet", l.srcSet, l, null),
          n && Ut(t, e, "src", l.src, l, null));
        return;
      case "input":
        St("invalid", t);
        var s = (u = c = a = null),
          v = null,
          M = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var C = l[n];
            if (C != null)
              switch (n) {
                case "name":
                  a = C;
                  break;
                case "type":
                  c = C;
                  break;
                case "checked":
                  v = C;
                  break;
                case "defaultChecked":
                  M = C;
                  break;
                case "value":
                  u = C;
                  break;
                case "defaultValue":
                  s = C;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (C != null) throw Error(o(137, e));
                  break;
                default:
                  Ut(t, e, n, C, l, null);
              }
          }
        As(t, u, s, v, M, c, a, !1);
        return;
      case "select":
        (St("invalid", t), (n = c = u = null));
        for (a in l)
          if (l.hasOwnProperty(a) && ((s = l[a]), s != null))
            switch (a) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                c = s;
                break;
              case "multiple":
                n = s;
              default:
                Ut(t, e, a, s, l, null);
            }
        ((e = u),
          (l = c),
          (t.multiple = !!n),
          e != null ? Dn(t, !!n, e, !1) : l != null && Dn(t, !!n, l, !0));
        return;
      case "textarea":
        (St("invalid", t), (u = a = n = null));
        for (c in l)
          if (l.hasOwnProperty(c) && ((s = l[c]), s != null))
            switch (c) {
              case "value":
                n = s;
                break;
              case "defaultValue":
                a = s;
                break;
              case "children":
                u = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(o(91));
                break;
              default:
                Ut(t, e, c, s, l, null);
            }
        xs(t, n, a, u);
        return;
      case "option":
        for (v in l)
          l.hasOwnProperty(v) &&
            ((n = l[v]), n != null) &&
            (v === "selected"
              ? (t.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : Ut(t, e, v, n, l, null));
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
        for (n = 0; n < iu.length; n++) St(iu[n], t);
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
        for (M in l)
          if (l.hasOwnProperty(M) && ((n = l[M]), n != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ut(t, e, M, n, l, null);
            }
        return;
      default:
        if (pc(e)) {
          for (C in l)
            l.hasOwnProperty(C) &&
              ((n = l[C]), n !== void 0 && po(t, e, C, n, l, void 0));
          return;
        }
    }
    for (s in l)
      l.hasOwnProperty(s) && ((n = l[s]), n != null && Ut(t, e, s, n, l, null));
  }
  var iv = {};
  function cv(t, e, l, n) {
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
          c = null,
          s = null,
          v = null,
          M = null,
          C = null;
        for (R in l) {
          var w = l[R];
          if (l.hasOwnProperty(R) && w != null)
            switch (R) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = w;
              default:
                n.hasOwnProperty(R) || Ut(t, e, R, null, n, w);
            }
        }
        for (var A in n) {
          var R = n[A];
          if (((w = l[A]), n.hasOwnProperty(A) && (R != null || w != null)))
            switch (A) {
              case "type":
                (R !== w && (Mt = !0), (u = R));
                break;
              case "name":
                (R !== w && (Mt = !0), (a = R));
                break;
              case "checked":
                (R !== w && (Mt = !0), (M = R));
                break;
              case "defaultChecked":
                (R !== w && (Mt = !0), (C = R));
                break;
              case "value":
                (R !== w && (Mt = !0), (c = R));
                break;
              case "defaultValue":
                (R !== w && (Mt = !0), (s = R));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null) throw Error(o(137, e));
                break;
              default:
                R !== w && Ut(t, e, A, R, n, w);
            }
        }
        yc(t, c, s, v, M, C, u, a);
        return;
      case "select":
        R = c = s = A = null;
        for (u in l)
          if (((v = l[u]), l.hasOwnProperty(u) && v != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                R = v;
              default:
                n.hasOwnProperty(u) || Ut(t, e, u, null, n, v);
            }
        for (a in n)
          if (
            ((u = n[a]),
            (v = l[a]),
            n.hasOwnProperty(a) && (u != null || v != null))
          )
            switch (a) {
              case "value":
                (u !== v && (Mt = !0), (A = u));
                break;
              case "defaultValue":
                (u !== v && (Mt = !0), (s = u));
                break;
              case "multiple":
                (u !== v && (Mt = !0), (c = u));
              default:
                u !== v && Ut(t, e, a, u, n, v);
            }
        ((e = s),
          (l = c),
          (n = R),
          A != null
            ? Dn(t, !!l, A, !1)
            : !!n != !!l &&
              (e != null ? Dn(t, !!l, e, !0) : Dn(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        R = A = null;
        for (s in l)
          if (
            ((a = l[s]),
            l.hasOwnProperty(s) && a != null && !n.hasOwnProperty(s))
          )
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ut(t, e, s, null, n, a);
            }
        for (c in n)
          if (
            ((a = n[c]),
            (u = l[c]),
            n.hasOwnProperty(c) && (a != null || u != null))
          )
            switch (c) {
              case "value":
                (a !== u && (Mt = !0), (A = a));
                break;
              case "defaultValue":
                (a !== u && (Mt = !0), (R = a));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(o(91));
                break;
              default:
                a !== u && Ut(t, e, c, a, n, u);
            }
        Ns(t, A, R);
        return;
      case "option":
        for (var F in l)
          ((A = l[F]),
            l.hasOwnProperty(F) &&
              A != null &&
              !n.hasOwnProperty(F) &&
              (F === "selected" ? (t.selected = !1) : Ut(t, e, F, null, n, A)));
        for (v in n)
          ((A = n[v]),
            (R = l[v]),
            n.hasOwnProperty(v) &&
              A !== R &&
              (A != null || R != null) &&
              (v === "selected"
                ? (A !== R && (Mt = !0),
                  (t.selected =
                    A && typeof A != "function" && typeof A != "symbol"))
                : Ut(t, e, v, A, n, R)));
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
        for (var nt in l)
          ((A = l[nt]),
            l.hasOwnProperty(nt) &&
              A != null &&
              !n.hasOwnProperty(nt) &&
              Ut(t, e, nt, null, n, A));
        for (M in n)
          if (
            ((A = n[M]),
            (R = l[M]),
            n.hasOwnProperty(M) && A !== R && (A != null || R != null))
          )
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null) throw Error(o(137, e));
                break;
              default:
                Ut(t, e, M, A, n, R);
            }
        return;
      default:
        if (pc(e)) {
          for (var gt in l)
            ((A = l[gt]),
              l.hasOwnProperty(gt) &&
                A !== void 0 &&
                !n.hasOwnProperty(gt) &&
                po(t, e, gt, void 0, n, A));
          for (C in n)
            ((A = n[C]),
              (R = l[C]),
              !n.hasOwnProperty(C) ||
                A === R ||
                (A === void 0 && R === void 0) ||
                po(t, e, C, A, n, R));
          return;
        }
    }
    for (var x in l)
      ((A = l[x]),
        l.hasOwnProperty(x) &&
          A != null &&
          !n.hasOwnProperty(x) &&
          Ut(t, e, x, null, n, A));
    for (w in n)
      ((A = n[w]),
        (R = l[w]),
        !n.hasOwnProperty(w) ||
          A === R ||
          (A == null && R == null) ||
          Ut(t, e, w, A, n, R));
  }
  function Ud(t) {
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
  function fv() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0;
        n < l.length;
        n++
      ) {
        var a = l[n],
          u = a.transferSize,
          c = a.initiatorType,
          s = a.duration;
        if (u && s && Ud(c)) {
          for (c = 0, s = a.responseEnd, n += 1; n < l.length; n++) {
            var v = l[n],
              M = v.startTime;
            if (M > s) break;
            var C = v.transferSize,
              w = v.initiatorType;
            C &&
              Ud(w) &&
              ((v = v.responseEnd), (c += C * (v < s ? 1 : (s - M) / (v - M))));
          }
          if ((--n, (e += (8 * (u + c)) / (a.duration / 1e3)), t++, 10 < t))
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
  var So = null,
    To = null;
  function fu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function jd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Bd(t, e) {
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
  function Hd(t, e, l, n) {
    return (
      (l = fu(l).createElement(t)),
      (l[le] = n),
      (l[ge] = e),
      ce(l, t, e),
      Wt(l),
      l
    );
  }
  function Eo(t, e) {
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
  var Ao = null;
  function ov() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Ao
        ? !1
        : ((Ao = t), !0)
      : ((Ao = null), !1);
  }
  var No = typeof setTimeout == "function" ? setTimeout : void 0,
    sv = typeof clearTimeout == "function" ? clearTimeout : void 0,
    wd = typeof Promise == "function" ? Promise : void 0,
    Yd =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : No,
    rv =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof wd < "u"
          ? function (t) {
              return wd.resolve(null).then(t).catch(dv);
            }
          : No;
  function dv(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Kl(t) {
    return t === "head";
  }
  function Ld(t, e) {
    var l = e,
      n = 0;
    do {
      var a = l.nextSibling;
      if ((t.removeChild(l), a && a.nodeType === 8))
        if (((l = a.data), l === "/$" || l === "/&")) {
          if (n === 0) {
            (t.removeChild(a), ga(e));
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
        else if (l === "html") Do(t.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = t.ownerDocument.head), Do(l));
          for (var u = l.firstChild; u;) {
            var c = u.nextSibling,
              s = u.nodeName;
            (u[Ma] ||
              s === "SCRIPT" ||
              s === "STYLE" ||
              (s === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(u),
              (u = c));
          }
        } else l === "body" && Do(t.ownerDocument.body);
      l = a;
    } while (l);
    ga(e);
  }
  function qd(t, e) {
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
  function Gd(t, e, l) {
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
  function Vd(t, e) {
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
  function mv(t, e, l) {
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
  function xo(t) {
    var e = t.getBoundingClientRect(),
      l = getComputedStyle(t);
    return mv(e, l, t);
  }
  function hv(t) {
    return t.documentElement.clientHeight;
  }
  function vv(t) {
    (this.addEventListener("load", t), this.addEventListener("error", t));
  }
  function gv(t, e, l, n, a, u, c, s, v) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var C = M.startViewTransition({
        update: function () {
          var A = M.defaultView,
            R = A.navigation && A.navigation.transition,
            F = M.fonts.status;
          n();
          var nt = [];
          if (
            (F === "loaded" &&
              (hv(M), M.fonts.status === "loading" && nt.push(M.fonts.ready)),
            (F = nt.length),
            t !== null)
          )
            for (var gt = t.suspenseyImages, x = 0, p = 0; p < gt.length; p++) {
              var z = gt[p];
              if (!z.complete) {
                var H = z.getBoundingClientRect();
                if (
                  0 < H.bottom &&
                  0 < H.right &&
                  H.top < A.innerHeight &&
                  H.left < A.innerWidth
                ) {
                  if (((x += om(z)), x > Xi)) {
                    nt.length = F;
                    break;
                  }
                  ((z = new Promise(vv.bind(z))), nt.push(z));
                }
              }
            }
          if (0 < nt.length)
            return (
              (A = Promise.race([
                Promise.all(nt),
                new Promise(function (P) {
                  return setTimeout(P, 500);
                }),
              ]).then(a, a)),
              (R ? Promise.allSettled([R.finished, A]) : A).then(u, u)
            );
          if ((a(), R)) return R.finished.then(u, u);
          u();
        },
        types: l,
      });
      M.__reactViewTransition = C;
      var w = [];
      return (
        C.ready.then(
          function () {
            for (
              var A = M.documentElement.getAnimations({ subtree: !0 }), R = 0;
              R < A.length;
              R++
            ) {
              var F = A[R],
                nt = F.effect,
                gt = nt.pseudoElement;
              if (gt != null && gt.startsWith("::view-transition")) {
                (w.push(F), (F = nt.getKeyframes()));
                for (var x = (gt = void 0), p = !0, z = 0; z < F.length; z++) {
                  var H = F[z],
                    P = H.width;
                  if (gt === void 0) gt = P;
                  else if (gt !== P) {
                    p = !1;
                    break;
                  }
                  if (((P = H.height), x === void 0)) x = P;
                  else if (x !== P) {
                    p = !1;
                    break;
                  }
                  (delete H.width,
                    delete H.height,
                    H.transform === "none" && delete H.transform);
                }
                p &&
                  gt !== void 0 &&
                  x !== void 0 &&
                  (nt.setKeyframes(F),
                  (p = getComputedStyle(nt.target, nt.pseudoElement)),
                  p.width !== gt || p.height !== x) &&
                  ((p = F[0]),
                  (p.width = gt),
                  (p.height = x),
                  (p = F[F.length - 1]),
                  (p.width = gt),
                  (p.height = x),
                  nt.setKeyframes(F));
              }
            }
            c();
          },
          function (A) {
            M.__reactViewTransition === C && (M.__reactViewTransition = null);
            try {
              (typeof A == "object" &&
                A !== null &&
                A.name === "InvalidStateError" &&
                (A.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  A.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  A.message ===
                    "Skipping view transition because viewport size changed." ||
                  A.message ===
                    "Transition was aborted because of invalid state") &&
                (A = null),
                A !== null && v(A));
            } finally {
              (n(), a(), c());
            }
          },
        ),
        C.finished.finally(function () {
          for (var A = 0; A < w.length; A++) w[A].cancel();
          (M.__reactViewTransition === C && (M.__reactViewTransition = null),
            s());
        }),
        C
      );
    } catch {
      return (n(), a(), c(), null);
    }
  }
  function Nn(t, e) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + t + "(" + e + ")"));
  }
  ((Nn.prototype.animate = function (t, e) {
    return (
      (e = typeof e == "number" ? { duration: e } : Z({}, e)),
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
  function Xd(t) {
    return {
      name: t,
      group: new Nn("group", t),
      imagePair: new Nn("image-pair", t),
      old: new Nn("old", t),
      new: new Nn("new", t),
    };
  }
  function Ue(t) {
    ((this._fragmentFiber = t),
      (this._observers = this._eventListeners = null));
  }
  Ue.prototype.addEventListener = function (t, e, l) {
    var n = null,
      a = null;
    if (!(
      l != null &&
      typeof l != "boolean" &&
      ((n = l.signal || null), n !== null && n.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Zd(u, t, e, l) === -1) {
        var c = this,
          s = e;
        (l != null &&
          typeof l != "boolean" &&
          l.once === !0 &&
          (s = function (v) {
            (c.removeEventListener(t, e, l),
              typeof e == "function" ? e.call(this, v) : e.handleEvent(v));
          }),
          n !== null &&
            ((a = c.removeEventListener.bind(c, t, e, l)),
            n.addEventListener("abort", a, { once: !0 }),
            (a = n.removeEventListener.bind(n, "abort", a))),
          (n = sa(l)),
          u.push({
            type: t,
            listener: e,
            optionsOrUseCapture: l,
            attachedListener: s,
            cleanup: a,
          }),
          r(this._fragmentFiber.child, !1, yv, t, s, n));
      }
      this._eventListeners = u;
    }
  };
  function yv(t, e, l, n) {
    return (B(t).addEventListener(e, l, n), !1);
  }
  Ue.prototype.removeEventListener = function (t, e, l) {
    var n = this._eventListeners;
    if (n !== null && ((e = Zd(n, t, e, l)), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var u = a.cleanup;
      ((a = sa(a.optionsOrUseCapture)),
        r(this._fragmentFiber.child, !1, bv, t, l, a),
        n.splice(e, 1),
        u !== null && u());
    }
  };
  function bv(t, e, l, n) {
    return (B(t).removeEventListener(e, l, n), !1);
  }
  function sa(t) {
    return t != null &&
      typeof t != "boolean" &&
      (t.once === !0 || t.signal instanceof AbortSignal)
      ? { capture: t.capture, passive: t.passive }
      : t;
  }
  function Qd(t) {
    return t == null
      ? "c=0"
      : typeof t == "boolean"
        ? "c=" + (t ? "1" : "0")
        : "c=" + (t.capture ? "1" : "0");
  }
  function Zd(t, e, l, n) {
    if (t.length === 0) return -1;
    n = Qd(n);
    for (var a = 0; a < t.length; a++) {
      var u = t[a];
      if (u.type === e && u.listener === l && Qd(u.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  ((Ue.prototype.dispatchEvent = function (t) {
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
            sa(u.optionsOrUseCapture),
          );
        }
      if ((e.appendChild(n), (t = n.dispatchEvent(t)), l))
        for (a = 0; a < l.length; a++)
          ((u = l[a]),
            n.removeEventListener(
              u.type,
              u.attachedListener,
              sa(u.optionsOrUseCapture),
            ));
      return (e.removeChild(n), t);
    }
    return e.dispatchEvent(t);
  }),
    (Ue.prototype.focus = function (t) {
      r(this._fragmentFiber.child, !0, Kd, t, void 0, void 0);
    }));
  function Kd(t, e) {
    return t.tag === 6 ? !1 : ((t = B(t)), Cv(t, e));
  }
  Ue.prototype.focusLast = function (t) {
    var e = [];
    r(this._fragmentFiber.child, !0, Mo, e, void 0, void 0);
    for (var l = e.length - 1; 0 <= l && !Kd(e[l], t); l--);
  };
  function Mo(t, e) {
    return (e.push(t), !1);
  }
  Ue.prototype.blur = function () {
    var t = E(this._fragmentFiber);
    t !== null &&
      ((t = B(t)),
      (t = fu(t).activeElement),
      t !== null && r(this._fragmentFiber.child, !1, pv, t, void 0, void 0));
  };
  function pv(t, e) {
    return t.tag === 6
      ? !1
      : ((t = B(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ue.prototype.observeUsing = function (t) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(t),
      r(this._fragmentFiber.child, !1, Sv, t, void 0, void 0));
  };
  function Sv(t, e) {
    return (t.tag === 6 || ((t = B(t)), e.observe(t)), !1);
  }
  Ue.prototype.unobserveUsing = function (t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      (e.delete(t), r(this._fragmentFiber.child, !1, Tv, t, void 0, void 0));
      for (var l = (e = 0); l < $e.length; l++) {
        var n = $e[l];
        n.fragmentInstance === this && n.observer === t
          ? t.unobserve(n.instance)
          : ($e[e++] = n);
      }
      $e.length = e;
    }
  };
  function Tv(t, e) {
    return (t.tag === 6 || ((t = B(t)), e.unobserve(t)), !1);
  }
  var $e = [],
    _o = !1;
  function Ev(t, e, l) {
    ($e.push({ fragmentInstance: t, observer: e, instance: l }),
      _o ||
        ((_o = !0),
        Ov(function () {
          _o = !1;
          var n = $e;
          $e = [];
          for (var a = 0; a < n.length; a++) {
            var u = n[a];
            u.observer.unobserve(u.instance);
          }
        })));
  }
  Ue.prototype.getClientRects = function () {
    var t = [];
    return (r(this._fragmentFiber.child, !1, Av, t, void 0, void 0), t);
  };
  function Av(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      (l.selectNodeContents(t), e.push.apply(e, l.getClientRects()));
    } else ((t = B(t)), e.push.apply(e, t.getClientRects()));
    return !1;
  }
  ((Ue.prototype.getRootNode = function (t) {
    var e = E(this._fragmentFiber);
    return e === null ? this : B(e).getRootNode(t);
  }),
    (Ue.prototype.compareDocumentPosition = function (t) {
      var e = E(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      r(this._fragmentFiber.child, !1, Mo, l, void 0, void 0);
      var n = B(e);
      if (l.length === 0) {
        if (((l = n), j(this._fragmentFiber))) {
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
              ((l = D(e)[1]),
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
      var u = j(this._fragmentFiber) ? e.parentElement : n;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((n = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var c = e.compareDocumentPosition(t),
        s = a.compareDocumentPosition(t),
        v =
          c & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          s & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (s =
          n &&
          u &&
          c & Node.DOCUMENT_POSITION_FOLLOWING &&
          s & Node.DOCUMENT_POSITION_PRECEDING),
        (e =
          (n && e === t) || (u && a === t) || v || s
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!n && e === t) || (!u && a === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : c),
        e & Node.DOCUMENT_POSITION_DISCONNECTED ||
        e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        Nv(e, this._fragmentFiber, l[0], l[l.length - 1], t)
          ? e
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function Nv(t, e, l, n, a) {
    var u = ln(a);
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
          ((e = lt(l, u, k)),
          e === null
            ? (e = !1)
            : (r(e, !0, tt, u, l), (u = G), (G = null), (e = u !== null))),
        e)
      : t & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((e = !!u) &&
            !(e = u === n) &&
            ((e = lt(n, u, k)),
            e === null
              ? (e = !1)
              : (r(e, !0, X, u, n), (u = G), ($ = G = null), (e = u !== null))),
          e)
        : !1;
  }
  function Jd(t, e) {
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
  Ue.prototype.scrollIntoView = function (t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    r(this._fragmentFiber.child, !1, Mo, e, void 0, void 0);
    var l = t !== !1;
    if (e.length === 0) {
      var n = D(this._fragmentFiber);
      if (
        ((n = l ? n[1] || n[0] || E(this._fragmentFiber) : n[0] || n[1]),
        n === null)
      )
        return;
      if (n.tag === 6) {
        ((t = B(n)), Jd(t, l));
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
      (a.tag === 6 ? ((a = B(a)), Jd(a, l)) : B(a).scrollIntoView(t),
        (n += l ? -1 : 1));
    }
  };
  function xv(t, e) {
    return ((t = B(t)), Fd(t, e), !1);
  }
  function Fd(t, e) {
    (t.reactFragments == null && (t.reactFragments = new Set()),
      t.reactFragments.add(e));
  }
  function $d(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          sa(a.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((l = e._observers),
      l !== null &&
        l.forEach(function (u) {
          for (var c = 0, s = 0; s < $e.length; s++) {
            var v = $e[s];
            (v.fragmentInstance !== e ||
              v.observer !== u ||
              v.instance !== t) &&
              ($e[c++] = v);
          }
          (($e.length = c), u.observe(t));
        }),
      Fd(t, e));
  }
  function Mv(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          sa(a.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((l = e._observers),
      l !== null &&
        l.forEach(function (u) {
          typeof u.rootMargin == "string" ? Ev(e, u, t) : u.unobserve(t);
        }),
      t.reactFragments != null && t.reactFragments.delete(e));
  }
  function zo(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (zo(l), Ou(l));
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
  function _v(t, e, l, n) {
    for (; t.nodeType === 1;) {
      var a = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (n) {
        if (!t[Ma])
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
      if (((t = Ge(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function zv(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = Ge(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function kd(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Ge(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Ro(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Co(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function Rv(t, e) {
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
  function Ge(t) {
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
  var Oo = null;
  function Wd(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0) return Ge(t.nextSibling);
          e--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Id(t) {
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
  function Cv(t, e) {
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
  function Ov(t) {
    Yd(function () {
      Yd(function (e) {
        return t(e);
      });
    });
  }
  function Pd(t, e, l) {
    switch (((e = fu(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(o(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(o(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function tm(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && Ut(t, e, n, null, iv, a);
    }
    (l.dangerouslySetInnerHTML != null && (t.textContent = ""),
      t.onclick === We && (t.onclick = null),
      Ou(t));
  }
  function Do(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    Ou(t);
  }
  var Ve = new Map(),
    em = new Set();
  function ou(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var El = ct.d;
  ct.d = { f: Dv, r: Uv, D: jv, C: Bv, L: Hv, m: wv, X: Lv, S: Yv, M: qv };
  function Dv() {
    var t = El.f(),
      e = ji();
    return t || e;
  }
  function Uv(t) {
    var e = Rn(t);
    e !== null && e.tag === 5 && e.type === "form" ? n0(e) : El.r(t);
  }
  var ra = typeof document > "u" ? null : document;
  function lm(t, e, l) {
    var n = ra;
    if (n && typeof e == "string" && e) {
      var a = je(e);
      ((a = 'link[rel="' + t + '"][href="' + a + '"]'),
        typeof l == "string" && (a += '[crossorigin="' + l + '"]'),
        em.has(a) ||
          (em.add(a),
          (t = { rel: t, crossOrigin: l, href: e }),
          n.querySelector(a) === null &&
            ((e = n.createElement("link")),
            ce(e, "link", t),
            Wt(e),
            n.head.appendChild(e))));
    }
  }
  function jv(t) {
    (El.D(t), lm("dns-prefetch", t, null));
  }
  function Bv(t, e) {
    (El.C(t, e), lm("preconnect", t, e));
  }
  function Hv(t, e, l) {
    El.L(t, e, l);
    var n = ra;
    if (n && t && e) {
      var a = 'link[rel="preload"][as="' + je(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((a += '[imagesrcset="' + je(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (a += '[imagesizes="' + je(l.imageSizes) + '"]'))
        : (a += '[href="' + je(t) + '"]');
      var u = a;
      switch (e) {
        case "style":
          u = da(t);
          break;
        case "script":
          u = ma(t);
      }
      if (!(
        Ve.has(u) ||
        ((t = Z(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l,
        )),
        Ve.set(u, t),
        n.querySelector(a) !== null ||
          (e === "style" && n.querySelector(su(u))) ||
          (e === "script" && n.querySelector(ru(u))))
      )) {
        var c = n.createElement("link");
        (ce(c, "link", t),
          e === "style" &&
            ((c[Cu] = !0),
            (c.onload = c.onerror =
              function () {
                vs(c);
              })),
          Wt(c),
          n.head.appendChild(c));
      }
    }
  }
  function wv(t, e) {
    El.m(t, e);
    var l = ra;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script",
        a =
          'link[rel="modulepreload"][as="' + je(n) + '"][href="' + je(t) + '"]',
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
        !Ve.has(u) &&
        ((t = Z({ rel: "modulepreload", href: t }, e)),
        Ve.set(u, t),
        l.querySelector(a) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(ru(u))) return;
        }
        ((n = l.createElement("link")),
          ce(n, "link", t),
          Wt(n),
          l.head.appendChild(n));
      }
    }
  }
  function Yv(t, e, l) {
    El.S(t, e, l);
    var n = ra;
    if (n && t) {
      var a = Cn(n).hoistableStyles,
        u = da(t);
      e = e || "default";
      var c = a.get(u);
      if (!c) {
        var s = { loading: 0, preload: null };
        if ((c = n.querySelector(su(u)))) s.loading = 5;
        else {
          ((t = Z({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Ve.get(u)) && Uo(t, l));
          var v = (c = n.createElement("link"));
          (Wt(v),
            ce(v, "link", t),
            (v._p = new Promise(function (M, C) {
              ((v.onload = M), (v.onerror = C));
            })),
            v.addEventListener("load", function () {
              s.loading |= 1;
            }),
            v.addEventListener("error", function () {
              s.loading |= 2;
            }),
            (s.loading |= 4),
            Gi(c, e, n));
        }
        ((c = { type: "stylesheet", instance: c, count: 1, state: s }),
          a.set(u, c));
      }
    }
  }
  function Lv(t, e) {
    El.X(t, e);
    var l = ra;
    if (l && t) {
      var n = Cn(l).hoistableScripts,
        a = ma(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(ru(a))),
        u ||
          ((t = Z({ src: t, async: !0 }, e)),
          (e = Ve.get(a)) && jo(t, e),
          (u = l.createElement("script")),
          Wt(u),
          ce(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function qv(t, e) {
    El.M(t, e);
    var l = ra;
    if (l && t) {
      var n = Cn(l).hoistableScripts,
        a = ma(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(ru(a))),
        u ||
          ((t = Z({ src: t, async: !0, type: "module" }, e)),
          (e = Ve.get(a)) && jo(t, e),
          (u = l.createElement("script")),
          Wt(u),
          ce(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function nm(t, e, l, n) {
    var a = (a = Al.current) ? ou(a) : null;
    if (!a) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((l = da(l.href)),
            (e = Cn(a).hoistableStyles),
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
          t = da(l.href);
          var u = Cn(a).hoistableStyles,
            c = u.get(t);
          if (
            (c ||
              ((a = a.ownerDocument || a),
              (c = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, c),
              (u = a.querySelector(su(t)))
                ? u._p || ((c.instance = u), (c.state.loading = 5))
                : ((u = Ve.get(t)),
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
                    Ve.set(t, u)),
                  Gv(a, t, u, c.state))),
            e && n === null)
          )
            throw Error(o(528, ""));
          return c;
        }
        if (e && n !== null) throw Error(o(529, ""));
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
              (e = Cn(a).hoistableScripts),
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
        throw Error(o(444, t));
    }
  }
  function da(t) {
    return 'href="' + je(t) + '"';
  }
  function su(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function am(t) {
    return Z({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Gv(t, e, l, n) {
    if ((e = t.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
      if (e[Cu] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      ((e = t.createElement("link")),
        (e[Cu] = !0),
        (e.onload = e.onerror = vs.bind(null, e)),
        ce(e, "link", l),
        Wt(e),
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
    return '[src="' + je(t) + '"]';
  }
  function ru(t) {
    return "script[async]" + t;
  }
  function um(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var n = t.querySelector('style[data-href~="' + je(l.href) + '"]');
          if (n) return ((e.instance = n), Wt(n), n);
          var a = Z({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (t.ownerDocument || t).createElement("style")),
            Wt(n),
            ce(n, "style", a),
            Gi(n, l.precedence, t),
            (e.instance = n)
          );
        case "stylesheet":
          a = da(l.href);
          var u = t.querySelector(su(a));
          if (u) return ((e.state.loading |= 4), (e.instance = u), Wt(u), u);
          ((n = am(l)),
            (a = Ve.get(a)) && Uo(n, a),
            (u = (t.ownerDocument || t).createElement("link")),
            Wt(u));
          var c = u;
          return (
            (c._p = new Promise(function (s, v) {
              ((c.onload = s), (c.onerror = v));
            })),
            ce(u, "link", n),
            (e.state.loading |= 4),
            Gi(u, l.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = ma(l.src)),
            (a = t.querySelector(ru(u)))
              ? ((e.instance = a), Wt(a), a)
              : ((n = l),
                (a = Ve.get(u)) && ((n = Z({}, l)), jo(n, a)),
                (t = t.ownerDocument || t),
                (a = t.createElement("script")),
                Wt(a),
                ce(a, "link", n),
                t.head.appendChild(a),
                (e.instance = a))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((n = e.instance), (e.state.loading |= 4), Gi(n, l.precedence, t));
    return e.instance;
  }
  function Gi(t, e, l) {
    for (
      var n = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        a = n.length ? n[n.length - 1] : null,
        u = a,
        c = 0;
      c < n.length;
      c++
    ) {
      var s = n[c];
      if (s.dataset.precedence === e) u = s;
      else if (u !== a) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function Uo(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function jo(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var Vi = null;
  function im(t, e, l) {
    if (Vi === null) {
      var n = new Map(),
        a = (Vi = new Map());
      a.set(l, n);
    } else ((a = Vi), (n = a.get(l)), n || ((n = new Map()), a.set(l, n)));
    if (n.has(t)) return n;
    for (
      n.set(t, null), l = l.getElementsByTagName(t), a = 0;
      a < l.length;
      a++
    ) {
      var u = l[a];
      if (
        !(
          u[Ma] ||
          u[le] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var s = n.get(c);
        s ? s.push(u) : n.set(c, [u]);
      }
    }
    return n;
  }
  function Bo(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function Vv(t, e, l) {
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
  function cm(t, e) {
    return (
      t === "img" &&
      e.src != null &&
      e.src !== "" &&
      e.onLoad == null &&
      e.loading !== "lazy"
    );
  }
  function fm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function om(t) {
    return (
      (t.width || 100) *
      (t.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function sm(t, e) {
    typeof e.decode == "function" &&
      (t.imgCount++,
      e.complete || ((t.imgBytes += om(e)), t.suspenseyImages.push(e)),
      (t = Zv.bind(t)),
      e.decode().then(t, t));
  }
  function Xv(t, e, l, n) {
    if (
      l.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var a = da(n.href),
          u = e.querySelector(su(a));
        if (u) {
          ((e = u._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = du.bind(t)), e.then(t, t)),
            (l.state.loading |= 4),
            (l.instance = u),
            Wt(u));
          return;
        }
        ((u = e.ownerDocument || e),
          (n = am(n)),
          (a = Ve.get(a)) && Uo(n, a),
          (u = u.createElement("link")),
          Wt(u));
        var c = u;
        ((c._p = new Promise(function (s, v) {
          ((c.onload = s), (c.onerror = v));
        })),
          ce(u, "link", n),
          (l.instance = u));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(l, e),
        (e = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (t.count++,
          (l = du.bind(t)),
          e.addEventListener("load", l),
          e.addEventListener("error", l)));
    }
  }
  var Xi = 0;
  function Qv(t, e) {
    return (
      t.stylesheets && t.count === 0 && Zi(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (l) {
            var n = setTimeout(function () {
              if ((t.stylesheets && Zi(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                ((t.unsuspend = null), u());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Xi === 0 && (Xi = 62500 * fv());
            var a = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Zi(t, t.stylesheets), t.unsuspend))
                ) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              },
              (t.imgBytes > Xi ? 50 : 800) + e,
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
  function rm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Zi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        ((t.unsuspend = null), e());
      }
    }
  }
  function du() {
    (this.count--, rm(this));
  }
  function Zv() {
    (this.imgCount--, rm(this));
  }
  var Qi = null;
  function Zi(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Qi = new Map()),
        e.forEach(Kv, t),
        (Qi = null),
        du.call(t)));
  }
  function Kv(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Qi.get(t);
      if (l) var n = l.get(null);
      else {
        ((l = new Map()), Qi.set(t, l));
        for (
          var a = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < a.length;
          u++
        ) {
          var c = a[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") &&
            (l.set(c.dataset.precedence, c), (n = c));
        }
        n && l.set(null, n);
      }
      ((a = e.instance),
        (c = a.getAttribute("data-precedence")),
        (u = l.get(c) || n),
        u === n && l.set(null, a),
        l.set(c, a),
        this.count++,
        (n = du.bind(this)),
        a.addEventListener("load", n),
        a.addEventListener("error", n),
        u
          ? u.parentNode.insertBefore(a, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(a, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var ha = {
    $$typeof: U,
    Provider: null,
    Consumer: null,
    _currentValue: Qt,
    _currentValue2: Qt,
    _threadCount: 0,
  };
  function Jv(t, e, l, n, a, u, c, s, v) {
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
      (this.expirationTimes = mc(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = mc(0)),
      (this.hiddenUpdates = mc(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = a),
      (this.onCaughtError = u),
      (this.onRecoverableError = c),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = v),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function dm(t, e, l, n, a, u, c, s, v, M, C, w) {
    return (
      (t = new Jv(t, e, l, c, v, M, C, w, s)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = ye(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = Fc()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: n, isDehydrated: l, cache: e }),
      Ic(u),
      t
    );
  }
  function mm(t) {
    return t ? ((t = qn), t) : qn;
  }
  function hm(t, e, l, n, a, u) {
    ((a = mm(a)),
      n.context === null ? (n.context = a) : (n.pendingContext = a),
      (n = jl(e)),
      (n.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (n.callback = u),
      (l = Bl(t, n, e)),
      l !== null && (Te(l, t, e), Xa(l, t, e)));
  }
  function vm(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ho(t, e) {
    (vm(t, e), (t = t.alternate) && vm(t, e));
  }
  function gm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = cn(t, 67108864);
      (e !== null && Te(e, t, 67108864), Ho(t, 67108864));
    }
  }
  function ym(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = De();
      e = hc(e);
      var l = cn(t, e);
      (l !== null && Te(l, t, e), Ho(t, e));
    }
  }
  var va = !0;
  function Fv(t, e, l, n) {
    var a = I.T;
    I.T = null;
    var u = ct.p;
    try {
      ((ct.p = 2), wo(t, e, l, n));
    } finally {
      ((ct.p = u), (I.T = a));
    }
  }
  function $v(t, e, l, n) {
    var a = I.T;
    I.T = null;
    var u = ct.p;
    try {
      ((ct.p = 8), wo(t, e, l, n));
    } finally {
      ((ct.p = u), (I.T = a));
    }
  }
  function wo(t, e, l, n) {
    if (va) {
      var a = Yo(n);
      if (a === null) (bo(t, e, n, Ki, l), pm(t, n));
      else if (Wv(a, t, e, l, n)) n.stopPropagation();
      else if ((pm(t, n), e & 4 && -1 < kv.indexOf(t))) {
        for (; a !== null;) {
          var u = Rn(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var c = en(u.pendingLanes);
                  if (c !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; c;) {
                      var v = 1 << (31 - xe(c));
                      ((s.entanglements[1] |= v), (c &= ~v));
                    }
                    (cl(u), (_t & 6) === 0 && ((Oi = Ae() + 500), uu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((s = cn(u, 2)), s !== null && Te(s, u, 2), ji(), Ho(u, 2));
            }
          if (((u = Yo(n)), u === null && bo(t, e, n, Ki, l), u === a)) break;
          a = u;
        }
        a !== null && n.stopPropagation();
      } else bo(t, e, n, null, l);
    }
  }
  function Yo(t) {
    return ((t = Tc(t)), Lo(t));
  }
  var Ki = null;
  function Lo(t) {
    if (((Ki = null), (t = ln(t)), t !== null)) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = g(e)), t !== null)) return t;
          t = null;
        } else if (l === 31) {
          if (((t = N(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((Ki = t), null);
  }
  function bm(t) {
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
        switch (fh()) {
          case ns:
            return 2;
          case as:
            return 8;
          case xu:
          case oh:
            return 32;
          case us:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var qo = !1,
    Jl = null,
    Fl = null,
    $l = null,
    mu = new Map(),
    hu = new Map(),
    kl = [],
    kv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function pm(t, e) {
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
        mu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        hu.delete(e.pointerId);
    }
  }
  function vu(t, e, l, n, a, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: n,
          nativeEvent: u,
          targetContainers: [a],
        }),
        e !== null && ((e = Rn(e)), e !== null && gm(e)),
        t)
      : ((t.eventSystemFlags |= n),
        (e = t.targetContainers),
        a !== null && e.indexOf(a) === -1 && e.push(a),
        t);
  }
  function Wv(t, e, l, n, a) {
    switch (e) {
      case "focusin":
        return ((Jl = vu(Jl, t, e, l, n, a)), !0);
      case "dragenter":
        return ((Fl = vu(Fl, t, e, l, n, a)), !0);
      case "mouseover":
        return (($l = vu($l, t, e, l, n, a)), !0);
      case "pointerover":
        var u = a.pointerId;
        return (mu.set(u, vu(mu.get(u) || null, t, e, l, n, a)), !0);
      case "gotpointercapture":
        return (
          (u = a.pointerId),
          hu.set(u, vu(hu.get(u) || null, t, e, l, n, a)),
          !0
        );
    }
    return !1;
  }
  function Sm(t) {
    var e = ln(t.target);
    if (e !== null) {
      var l = d(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = g(l)), e !== null)) {
            ((t.blockedOn = e),
              ds(t.priority, function () {
                ym(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = N(l)), e !== null)) {
            ((t.blockedOn = e),
              ds(t.priority, function () {
                ym(l);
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
  function Ji(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = Yo(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(l.type, l);
        ((Sc = n), l.target.dispatchEvent(n), (Sc = null));
      } else return ((e = Rn(l)), e !== null && gm(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function Tm(t, e, l) {
    Ji(t) && l.delete(e);
  }
  function Iv() {
    ((qo = !1),
      Jl !== null && Ji(Jl) && (Jl = null),
      Fl !== null && Ji(Fl) && (Fl = null),
      $l !== null && Ji($l) && ($l = null),
      mu.forEach(Tm),
      hu.forEach(Tm));
  }
  function Fi(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      qo ||
        ((qo = !0),
        f.unstable_scheduleCallback(f.unstable_NormalPriority, Iv)));
  }
  var $i = null;
  function Em(t) {
    $i !== t &&
      (($i = t),
      f.unstable_scheduleCallback(f.unstable_NormalPriority, function () {
        $i === t && ($i = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            n = t[e + 1],
            a = t[e + 2];
          if (typeof n != "function") {
            if (Lo(n || l) === null) continue;
            break;
          }
          var u = Rn(l);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            Sf(u, { pending: !0, data: a, method: l.method, action: n }, n, a));
        }
      }));
  }
  function ga(t) {
    function e(v) {
      return Fi(v, t);
    }
    (Jl !== null && Fi(Jl, t),
      Fl !== null && Fi(Fl, t),
      $l !== null && Fi($l, t),
      mu.forEach(e),
      hu.forEach(e));
    for (var l = 0; l < kl.length; l++) {
      var n = kl[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < kl.length && ((l = kl[0]), l.blockedOn === null);)
      (Sm(l), l.blockedOn === null && kl.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (n = 0; n < l.length; n += 3) {
        var a = l[n],
          u = l[n + 1],
          c = a[ge] || null;
        if (typeof u == "function") c || Em(l);
        else if (c) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (((a = u), (c = u[ge] || null))) s = c.formAction;
            else if (Lo(a) !== null) continue;
          } else s = c.action;
          (typeof s == "function" ? (l[n + 1] = s) : (l.splice(n, 3), (n -= 3)),
            Em(l));
        }
      }
  }
  function Am() {
    function t(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (c) {
              return (a = c);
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
  function Go(t) {
    this._internalRoot = t;
  }
  ((ki.prototype.render = Go.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(o(409));
      var l = e.current,
        n = De();
      hm(l, n, t, e, null, null);
    }),
    (ki.prototype.unmount = Go.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (hm(t.current, 2, null, t, null, null), ji(), (e[zn] = null));
        }
      }));
  function ki(t) {
    this._internalRoot = t;
  }
  ki.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = rs();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < kl.length && e !== 0 && e < kl[l].priority; l++);
      (kl.splice(l, 0, t), l === 0 && Sm(t));
    }
  };
  var Nm = i.version;
  if (Nm !== "19.3.1") throw Error(o(527, Nm, "19.3.1"));
  ct.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(o(188))
        : ((t = Object.keys(t).join(",")), Error(o(268, t)));
    return (
      (t = _(e)),
      (t = t !== null ? y(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var Pv = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: I,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Wi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Wi.isDisabled && Wi.supportsFiber)
      try {
        ((Aa = Wi.inject(Pv)), (Ne = Wi));
      } catch {}
  }
  return (
    (yu.createRoot = function (t, e) {
      if (!m(t)) throw Error(o(299));
      var l = !1,
        n = "",
        a = m0,
        u = h0,
        c = v0;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (a = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (c = e.onRecoverableError)),
        (e = dm(t, 1, !1, null, null, l, n, null, a, u, c, Am)),
        (t[zn] = e.current),
        yo(t),
        new Go(e)
      );
    }),
    (yu.hydrateRoot = function (t, e, l) {
      if (!m(t)) throw Error(o(299));
      var n = !1,
        a = "",
        u = m0,
        c = h0,
        s = v0,
        v = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (n = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (c = l.onCaughtError),
          l.onRecoverableError !== void 0 && (s = l.onRecoverableError),
          l.formState !== void 0 && (v = l.formState)),
        (e = dm(t, 1, !0, e, l ?? null, n, a, v, u, c, s, Am)),
        (e.context = mm(null)),
        (l = e.current),
        (n = De()),
        (n = hc(n)),
        (a = jl(n)),
        (a.callback = null),
        Bl(l, a, n),
        (l = n),
        (e.current.lanes = l),
        xa(e, l),
        cl(e),
        (t[zn] = e.current),
        yo(t),
        new ki(e)
      );
    }),
    (yu.version = "19.3.1"),
    yu
  );
}
var jm;
function sg() {
  if (jm) return Xo.exports;
  jm = 1;
  function f() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (i) {
        console.error(i);
      }
  }
  return (f(), (Xo.exports = og()), Xo.exports);
}
var rg = sg();
const dg = eg(rg);
var dt = ts();
const Tu = {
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
      background: [1, 1, 1],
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
  mg = Object.keys(Tu);
var Fo = 1e-6,
  Bm = typeof Float32Array < "u" ? Float32Array : Array;
function ac() {
  var f = new Bm(16);
  return (
    Bm != Float32Array &&
      ((f[1] = 0),
      (f[2] = 0),
      (f[3] = 0),
      (f[4] = 0),
      (f[6] = 0),
      (f[7] = 0),
      (f[8] = 0),
      (f[9] = 0),
      (f[11] = 0),
      (f[12] = 0),
      (f[13] = 0),
      (f[14] = 0)),
    (f[0] = 1),
    (f[5] = 1),
    (f[10] = 1),
    (f[15] = 1),
    f
  );
}
function hg(f) {
  return (
    (f[0] = 1),
    (f[1] = 0),
    (f[2] = 0),
    (f[3] = 0),
    (f[4] = 0),
    (f[5] = 1),
    (f[6] = 0),
    (f[7] = 0),
    (f[8] = 0),
    (f[9] = 0),
    (f[10] = 1),
    (f[11] = 0),
    (f[12] = 0),
    (f[13] = 0),
    (f[14] = 0),
    (f[15] = 1),
    f
  );
}
function vg(f, i, h, o, m) {
  var d = 1 / Math.tan(i / 2);
  if (
    ((f[0] = d / h),
    (f[1] = 0),
    (f[2] = 0),
    (f[3] = 0),
    (f[4] = 0),
    (f[5] = d),
    (f[6] = 0),
    (f[7] = 0),
    (f[8] = 0),
    (f[9] = 0),
    (f[11] = -1),
    (f[12] = 0),
    (f[13] = 0),
    (f[15] = 0),
    m != null && m !== 1 / 0)
  ) {
    var g = 1 / (o - m);
    ((f[10] = (m + o) * g), (f[14] = 2 * m * o * g));
  } else ((f[10] = -1), (f[14] = -2 * o));
  return f;
}
var gg = vg;
function yg(f, i, h, o, m, d, g) {
  var N = 1 / (i - h),
    S = 1 / (o - m),
    _ = 1 / (d - g);
  return (
    (f[0] = -2 * N),
    (f[1] = 0),
    (f[2] = 0),
    (f[3] = 0),
    (f[4] = 0),
    (f[5] = -2 * S),
    (f[6] = 0),
    (f[7] = 0),
    (f[8] = 0),
    (f[9] = 0),
    (f[10] = 2 * _),
    (f[11] = 0),
    (f[12] = (i + h) * N),
    (f[13] = (m + o) * S),
    (f[14] = (g + d) * _),
    (f[15] = 1),
    f
  );
}
var bg = yg;
function pg(f, i, h, o) {
  var m,
    d,
    g,
    N,
    S,
    _,
    y,
    r,
    E,
    j,
    D = i[0],
    q = i[1],
    B = i[2],
    G = o[0],
    $ = o[1],
    tt = o[2],
    X = h[0],
    k = h[1],
    lt = h[2];
  return Math.abs(D - X) < Fo && Math.abs(q - k) < Fo && Math.abs(B - lt) < Fo
    ? hg(f)
    : ((y = D - X),
      (r = q - k),
      (E = B - lt),
      (j = 1 / Math.sqrt(y * y + r * r + E * E)),
      (y *= j),
      (r *= j),
      (E *= j),
      (m = $ * E - tt * r),
      (d = tt * y - G * E),
      (g = G * r - $ * y),
      (j = Math.sqrt(m * m + d * d + g * g)),
      j
        ? ((j = 1 / j), (m *= j), (d *= j), (g *= j))
        : ((m = 0), (d = 0), (g = 0)),
      (N = r * g - E * d),
      (S = E * m - y * g),
      (_ = y * d - r * m),
      (j = Math.sqrt(N * N + S * S + _ * _)),
      j
        ? ((j = 1 / j), (N *= j), (S *= j), (_ *= j))
        : ((N = 0), (S = 0), (_ = 0)),
      (f[0] = m),
      (f[1] = N),
      (f[2] = y),
      (f[3] = 0),
      (f[4] = d),
      (f[5] = S),
      (f[6] = r),
      (f[7] = 0),
      (f[8] = g),
      (f[9] = _),
      (f[10] = E),
      (f[11] = 0),
      (f[12] = -(m * D + d * q + g * B)),
      (f[13] = -(N * D + S * q + _ * B)),
      (f[14] = -(y * D + r * q + E * B)),
      (f[15] = 1),
      f);
}
function Sg() {
  return {
    yaw: 1,
    pitch: 0.25,
    distance: 7.5,
    fov: 48,
    projection: "perspective",
    target: [0, 0, 0],
  };
}
function Tg(f, i) {
  const h = Math.cos(f.pitch),
    o = [
      f.target[0] + f.distance * h * Math.sin(f.yaw),
      f.target[1] + f.distance * Math.sin(f.pitch),
      f.target[2] + f.distance * h * Math.cos(f.yaw),
    ],
    m = pg(ac(), o, f.target, [0, 1, 0]);
  let d;
  if (f.projection === "orthographic") {
    const g = f.distance * Math.tan((f.fov * Math.PI) / 360);
    d = bg(ac(), -g * i, g * i, -g, g, -20, 100);
  } else d = gg(ac(), (f.fov * Math.PI) / 180, i, 0.1, 100);
  return { eye: o, view: m, projection: d };
}
function Eg(f, i, h) {
  const o = new Map();
  let m = 0;
  const d = () => {
      const [y, r] = [...o.values()];
      return Math.hypot(y.x - r.x, y.y - r.y);
    },
    g = (y) => {
      if (y.button === 0) {
        (o.set(y.pointerId, { x: y.clientX, y: y.clientY }),
          o.size === 2 && (m = d()));
        try {
          f.setPointerCapture(y.pointerId);
        } catch {}
      }
    },
    N = (y) => {
      const r = o.get(y.pointerId);
      if (r) {
        if ((o.set(y.pointerId, { x: y.clientX, y: y.clientY }), o.size === 1))
          ((i.yaw -= (y.clientX - r.x) * 0.008),
            (i.pitch = Math.max(
              -1.45,
              Math.min(1.45, i.pitch + (y.clientY - r.y) * 0.008),
            )));
        else if (o.size === 2) {
          const E = d();
          (m > 0 &&
            E > 0 &&
            (i.distance = Math.max(2.5, Math.min(24, i.distance * (m / E)))),
            (m = E));
        }
      }
    },
    S = (y) => {
      (o.delete(y.pointerId), o.size < 2 && (m = 0));
      try {
        f.hasPointerCapture(y.pointerId) &&
          f.releasePointerCapture(y.pointerId);
      } catch {}
    },
    _ = (y) => {
      (y.preventDefault(),
        (i.distance = Math.max(
          2.5,
          Math.min(24, i.distance * Math.exp(y.deltaY * 0.001)),
        )));
    };
  return (
    f.addEventListener("pointerdown", g),
    f.addEventListener("pointermove", N),
    f.addEventListener("pointerup", S),
    f.addEventListener("pointercancel", S),
    f.addEventListener("wheel", _, { passive: !1 }),
    () => {
      (f.removeEventListener("pointerdown", g),
        f.removeEventListener("pointermove", N),
        f.removeEventListener("pointerup", S),
        f.removeEventListener("pointercancel", S),
        f.removeEventListener("wheel", _));
    }
  );
}
const Ag = `#version 300 es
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
  Ng = `#version 300 es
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
  xg = `#version 300 es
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
  Mg = `#version 300 es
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
  _g = `#version 300 es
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
  Hm = { ads: 0, gouraud: 1, unlit: 2, normal: 3, cel: 4, glass: 5, pbr: 6 };
function ya(f, i, h) {
  const o = f.createShader(i);
  if (
    (f.shaderSource(o, h),
    f.compileShader(o),
    !f.getShaderParameter(o, f.COMPILE_STATUS))
  ) {
    const m = f.getShaderInfoLog(o);
    throw (f.deleteShader(o), new Error(`Shader compile error: ${m}`));
  }
  return o;
}
function Ii(f, i, h) {
  const o = f.createProgram();
  if (
    (f.attachShader(o, i),
    f.attachShader(o, h),
    f.linkProgram(o),
    !f.getProgramParameter(o, f.LINK_STATUS))
  )
    throw new Error(`Program link error: ${f.getProgramInfoLog(o)}`);
  return o;
}
function zg(f) {
  const i = f.getContext("webgl2", { antialias: !0, alpha: !1 });
  if (!i) throw new Error("WebGL2 is not available in this browser");
  const h = !!(
      i.getExtension("EXT_color_buffer_float") ||
      i.getExtension("EXT_color_buffer_half_float")
    ),
    o = ya(i, i.VERTEX_SHADER, Ag),
    m = ya(i, i.FRAGMENT_SHADER, Ng),
    d = Ii(i, o, m);
  (i.deleteShader(o), i.deleteShader(m));
  const g = ya(
      i,
      i.VERTEX_SHADER,
      `#version 300 es
    in vec2 aPos; out vec2 vTex; void main() { vTex = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,
    ),
    N = ya(i, i.FRAGMENT_SHADER, xg),
    S = Ii(i, g, N),
    _ = ya(i, i.FRAGMENT_SHADER, Mg),
    y = Ii(i, g, _),
    r = ya(i, i.FRAGMENT_SHADER, _g),
    E = Ii(i, g, r),
    j = i.createVertexArray();
  i.bindVertexArray(j);
  const D = i.createBuffer(),
    q = i.createBuffer(),
    B = i.createBuffer(),
    G = i.createBuffer(),
    $ = i.createBuffer(),
    tt = i.getAttribLocation(d, "aPosition"),
    X = i.getAttribLocation(d, "aNormal");
  (i.bindBuffer(i.ARRAY_BUFFER, D),
    i.enableVertexAttribArray(tt),
    i.vertexAttribPointer(tt, 3, i.FLOAT, !1, 0, 0),
    i.bindBuffer(i.ARRAY_BUFFER, q),
    i.enableVertexAttribArray(X),
    i.vertexAttribPointer(X, 3, i.FLOAT, !1, 0, 0));
  const k = i.getAttribLocation(d, "aColor");
  (i.bindBuffer(i.ARRAY_BUFFER, B),
    i.enableVertexAttribArray(k),
    i.vertexAttribPointer(k, 3, i.FLOAT, !1, 0, 0),
    i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, G),
    i.bindVertexArray(null));
  const lt = i.createVertexArray();
  i.bindVertexArray(lt);
  const Z = i.createBuffer();
  (i.bindBuffer(i.ARRAY_BUFFER, Z),
    i.bufferData(
      i.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      i.STATIC_DRAW,
    ));
  const O = i.getAttribLocation(S, "aPos");
  (i.enableVertexAttribArray(O),
    i.vertexAttribPointer(O, 2, i.FLOAT, !1, 0, 0),
    i.bindVertexArray(null));
  const Q = i.createFramebuffer(),
    V = i.createTexture(),
    et = i.createRenderbuffer(),
    ot = i.createFramebuffer(),
    yt = i.createRenderbuffer(),
    K = i.createRenderbuffer(),
    U = i.createFramebuffer(),
    Y = i.createTexture(),
    J = i.createFramebuffer(),
    W = i.createTexture(),
    mt = Math.min(4, i.getParameter(i.MAX_SAMPLES) || 0);
  let ht = !1;
  const zt = {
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
  let Yt = 0,
    ee = 0,
    T = !1,
    L = {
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
  (i.enable(i.DEPTH_TEST), i.clearColor(...L.background, 1));
  const at = (it, I) => {
      (i.bindFramebuffer(i.FRAMEBUFFER, it),
        i.framebufferTexture2D(
          i.FRAMEBUFFER,
          i.COLOR_ATTACHMENT0,
          i.TEXTURE_2D,
          I,
          0,
        ));
    },
    ut = (it) => {
      i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE &&
        console.warn(`knotpad: incomplete framebuffer (${it})`);
    },
    At = (it, I) => {
      const ct = h ? i.RGBA16F : i.RGBA8,
        Qt = h ? i.HALF_FLOAT : i.UNSIGNED_BYTE;
      for (const ke of [V, Y, W])
        (i.bindTexture(i.TEXTURE_2D, ke),
          i.texImage2D(i.TEXTURE_2D, 0, ct, it, I, 0, i.RGBA, Qt, null),
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR),
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR));
      (at(Q, V),
        i.bindRenderbuffer(i.RENDERBUFFER, et),
        i.renderbufferStorage(i.RENDERBUFFER, i.DEPTH_COMPONENT24, it, I),
        i.framebufferRenderbuffer(
          i.FRAMEBUFFER,
          i.DEPTH_ATTACHMENT,
          i.RENDERBUFFER,
          et,
        ),
        ut("scene"),
        (ht = !1),
        mt > 1 &&
          (i.bindRenderbuffer(i.RENDERBUFFER, yt),
          i.renderbufferStorageMultisample(i.RENDERBUFFER, mt, ct, it, I),
          i.bindRenderbuffer(i.RENDERBUFFER, K),
          i.renderbufferStorageMultisample(
            i.RENDERBUFFER,
            mt,
            i.DEPTH_COMPONENT24,
            it,
            I,
          ),
          i.bindFramebuffer(i.FRAMEBUFFER, ot),
          i.framebufferRenderbuffer(
            i.FRAMEBUFFER,
            i.COLOR_ATTACHMENT0,
            i.RENDERBUFFER,
            yt,
          ),
          i.framebufferRenderbuffer(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.RENDERBUFFER,
            K,
          ),
          (ht =
            i.checkFramebufferStatus(i.FRAMEBUFFER) ===
            i.FRAMEBUFFER_COMPLETE)),
        at(U, Y),
        ut("bloom"),
        at(J, W),
        ut("blur"),
        i.bindFramebuffer(i.FRAMEBUFFER, null));
    },
    Nt = ({ eye: it, view: I, projection: ct }, Qt, ke, Xe, re) => {
      (i.uniformMatrix4fv(zt.projection, !1, ct),
        i.uniformMatrix4fv(zt.view, !1, I),
        i.uniformMatrix4fv(zt.model, !1, ac()),
        i.uniform3fv(zt.color, Qt),
        i.uniform3fv(zt.camera, it),
        i.uniform1f(zt.ambient, L.ambient),
        i.uniform1f(zt.specular, L.specular),
        i.uniform1f(zt.shininess, L.shininess),
        i.uniform1f(zt.metalness, L.metalness),
        i.uniform1f(zt.roughness, L.roughness),
        i.uniform3fv(zt.emissive, L.emissive),
        i.uniform1i(zt.shading, re),
        i.uniform1f(zt.alpha, ke),
        i.uniform1f(zt.expand, Xe),
        i.uniform1i(zt.useVertexColor, T ? 1 : 0));
    };
  return {
    gl: i,
    setMesh(it) {
      (i.bindVertexArray(j),
        i.bindBuffer(i.ARRAY_BUFFER, D),
        i.bufferData(i.ARRAY_BUFFER, it.positions, i.STATIC_DRAW),
        i.bindBuffer(i.ARRAY_BUFFER, q),
        i.bufferData(i.ARRAY_BUFFER, it.normals, i.STATIC_DRAW),
        (T = !!it.colors),
        i.bindBuffer(i.ARRAY_BUFFER, B),
        it.colors
          ? i.bufferData(i.ARRAY_BUFFER, it.colors, i.STATIC_DRAW)
          : i.bufferData(
              i.ARRAY_BUFFER,
              (it.positions.length / 3) * 12,
              i.STATIC_DRAW,
            ),
        i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, G),
        i.bufferData(i.ELEMENT_ARRAY_BUFFER, it.indices, i.STATIC_DRAW),
        i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, $),
        i.bufferData(i.ELEMENT_ARRAY_BUFFER, it.wireIndices, i.STATIC_DRAW),
        (Yt = it.indices.length),
        (ee = it.wireIndices.length),
        i.bindVertexArray(null));
    },
    setOptions(it) {
      ((L = { ...L, ...it }), i.clearColor(...L.background, 1));
    },
    render(it) {
      const I = Math.max(0.5, L.supersampling || 1);
      let ct = Math.max(1, Math.round(f.clientWidth * I)),
        Qt = Math.max(1, Math.round(f.clientHeight * I));
      const ke = 14e6,
        Xe = ct * Qt;
      if (Xe > ke) {
        const Ee = Math.sqrt(ke / Xe);
        ((ct = Math.max(1, Math.floor(ct * Ee))),
          (Qt = Math.max(1, Math.floor(Qt * Ee))));
      }
      ((f.width !== ct || f.height !== Qt) &&
        ((f.width = ct), (f.height = Qt), At(ct, Qt)),
        i.viewport(0, 0, f.width, f.height));
      const re = L.bloom;
      (i.bindFramebuffer(i.FRAMEBUFFER, re ? (ht ? ot : Q) : null),
        i.viewport(0, 0, f.width, f.height),
        i.clear(i.COLOR_BUFFER_BIT | i.DEPTH_BUFFER_BIT),
        i.useProgram(d),
        i.bindVertexArray(j));
      const Zt = Hm[L.shading] ?? 0,
        Ct = Zt === Hm.glass;
      (Ct &&
        (i.enable(i.BLEND),
        i.blendFunc(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA),
        i.depthMask(!1)),
        L.wireframe
          ? (i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, $),
            Nt(it, L.color, 1, 0, 2),
            i.drawElements(i.LINES, ee, i.UNSIGNED_INT, 0))
          : (i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, G),
            Nt(it, L.color, 1, 0, Zt),
            i.drawElements(i.TRIANGLES, Yt, i.UNSIGNED_INT, 0)),
        i.bindVertexArray(null),
        Ct && (i.depthMask(!0), i.disable(i.BLEND)),
        re &&
          (ht &&
            (i.bindFramebuffer(i.READ_FRAMEBUFFER, ot),
            i.bindFramebuffer(i.DRAW_FRAMEBUFFER, Q),
            i.blitFramebuffer(
              0,
              0,
              f.width,
              f.height,
              0,
              0,
              f.width,
              f.height,
              i.COLOR_BUFFER_BIT,
              i.NEAREST,
            )),
          i.bindFramebuffer(i.FRAMEBUFFER, U),
          i.viewport(0, 0, f.width, f.height),
          i.useProgram(S),
          i.bindVertexArray(lt),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, V),
          i.uniform1i(i.getUniformLocation(S, "uScene"), 0),
          i.uniform1f(i.getUniformLocation(S, "uThreshold"), L.glowThreshold),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, J),
          i.useProgram(y),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, Y),
          i.uniform1i(i.getUniformLocation(y, "uImage"), 0),
          i.uniform2f(i.getUniformLocation(y, "uDirection"), 1, 0),
          i.uniform1f(i.getUniformLocation(y, "uBlurSize"), L.glowBlur),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, U),
          i.useProgram(y),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, W),
          i.uniform1i(i.getUniformLocation(y, "uImage"), 0),
          i.uniform2f(i.getUniformLocation(y, "uDirection"), 0, 1),
          i.uniform1f(i.getUniformLocation(y, "uBlurSize"), L.glowBlur),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindFramebuffer(i.FRAMEBUFFER, null),
          i.viewport(0, 0, f.width, f.height),
          i.useProgram(E),
          i.activeTexture(i.TEXTURE0),
          i.bindTexture(i.TEXTURE_2D, V),
          i.activeTexture(i.TEXTURE1),
          i.bindTexture(i.TEXTURE_2D, Y),
          i.uniform1i(i.getUniformLocation(E, "uScene"), 0),
          i.uniform1i(i.getUniformLocation(E, "uBloom"), 1),
          i.uniform1f(
            i.getUniformLocation(E, "uBloomStrength"),
            L.glowStrength,
          ),
          i.uniform1f(i.getUniformLocation(E, "uExposure"), L.exposure),
          i.drawArrays(i.TRIANGLES, 0, 6),
          i.bindVertexArray(null)));
    },
    dispose() {
      (i.deleteBuffer(D),
        i.deleteBuffer(q),
        i.deleteBuffer(B),
        i.deleteBuffer(G),
        i.deleteBuffer($),
        i.deleteVertexArray(j),
        i.deleteVertexArray(lt),
        i.deleteBuffer(Z),
        i.deleteFramebuffer(Q),
        i.deleteFramebuffer(ot),
        i.deleteFramebuffer(U),
        i.deleteFramebuffer(J),
        i.deleteTexture(V),
        i.deleteTexture(Y),
        i.deleteTexture(W),
        i.deleteRenderbuffer(et),
        i.deleteRenderbuffer(yt),
        i.deleteRenderbuffer(K),
        i.deleteProgram(d),
        i.deleteProgram(S),
        i.deleteProgram(y),
        i.deleteProgram(E));
    },
  };
}
function Rg({ mesh: f, spin: i, cameraRef: h, options: o }) {
  const m = dt.useRef(null),
    d = dt.useRef(null),
    g = dt.useRef(Sg()),
    N = dt.useRef(i),
    S = dt.useRef(o),
    [_, y] = dt.useState(null);
  return (
    dt.useEffect(() => {
      N.current = i;
    }, [i]),
    dt.useEffect(() => {
      ((S.current = o),
        d.current?.setOptions(o),
        (g.current.fov = o.fov),
        (g.current.projection = o.projection));
    }, [o]),
    dt.useEffect(() => {
      try {
        const r = zg(m.current);
        ((d.current = r), (h.current = g.current), r.setMesh(f));
        const E = Tu[o.ambiance] ?? Tu.neon;
        r.setOptions({ ...E, ...o, supersampling: o.supersampling });
        const j = Eg(m.current, g.current, () => {});
        let D;
        const q = () => {
          N.current && (g.current.yaw += 0.0025);
          const B = m.current,
            G = B ? B.clientWidth / Math.max(1, B.clientHeight) : 1;
          (r.render(Tg(g.current, G)), (D = requestAnimationFrame(q)));
        };
        return (
          q(),
          () => {
            (cancelAnimationFrame(D),
              j(),
              r.dispose(),
              (d.current = null),
              (h.current = null));
          }
        );
      } catch (r) {
        y(r.message);
      }
    }, []),
    dt.useEffect(() => {
      d.current?.setMesh(f);
    }, [f]),
    _
      ? b.jsx("aside", { className: "global-error", children: _ })
      : b.jsx("canvas", { ref: m, className: "webgl-canvas" })
  );
}
function wm({ allowNull: f, name: i, label: h, value: o, onChange: m }) {
  const d = dt.useCallback(
      (N) => {
        const { checked: S } = N.target;
        let _;
        (f ? (_ = o === !1 ? !0 : o ? null : !1) : (_ = S), m(i, _));
      },
      [f, m, o],
    ),
    g = dt.useRef(null);
  return (
    dt.useLayoutEffect(() => {
      f && g.current && (g.current.indeterminate = o === null);
    }, [o, f]),
    b.jsxs("label", {
      className: "number",
      children: [
        b.jsx("span", { className: "number-label", children: h }),
        b.jsx("input", {
          type: "checkbox",
          ref: g,
          name: i,
          checked: o || !1,
          onChange: d,
        }),
      ],
    })
  );
}
function Cg({
  text: f,
  parse: i,
  knot: h,
  source: o,
  wordStale: m,
  onChange: d,
}) {
  const g =
    i.state === "invalid"
      ? i.error
      : i.state === "incomplete"
        ? i.hint
        : `${h.strands} ${h.strands === 1 ? "strand" : "strands"} · ${h.crossingsCount} ${h.crossingsCount === 1 ? "crossing" : "crossings"}`;
  return b.jsxs("div", {
    className: `formula ${i.state === "invalid" ? "invalid" : ""}`,
    children: [
      b.jsx("label", {
        className: "braid-label",
        htmlFor: "braid-input",
        children: "β =",
      }),
      b.jsxs("div", {
        className: "braid-main",
        children: [
          b.jsx("div", {
            className: "braid-field",
            children: b.jsx("input", {
              id: "braid-input",
              value: f,
              onChange: (N) => d(N.target.value),
              placeholder: "1 -2 1 -2",
              spellCheck: !1,
              autoComplete: "off",
              autoCorrect: "off",
              "aria-invalid": i.state === "invalid",
            }),
          }),
          b.jsx("div", { className: `braid-status ${i.state}`, children: g }),
          o === "draw"
            ? b.jsx("span", {
                className: "source-tag",
                children: "custom diagram",
              })
            : m
              ? b.jsx("span", {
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
const pa = (f, i) => [f[0] - i[0], f[1] - i[1]],
  Ym = (f, i) => Math.hypot(f[0] - i[0], f[1] - i[1]),
  $o = (f, i) => f[0] * i[1] - f[1] * i[0];
function Po(f, i, h, o) {
  const m = pa(i, f),
    d = pa(o, h),
    g = $o(m, d);
  if (Math.abs(g) < 1e-10) return null;
  const N = pa(h, f),
    S = $o(N, d) / g,
    _ = $o(N, m) / g,
    y = 1e-6;
  return S < y || S > 1 - y || _ < y || _ > 1 - y
    ? null
    : { t: S, u: _, x: f[0] + m[0] * S, y: f[1] + m[1] * S };
}
function Og(f, i = !0) {
  const h = [],
    o = f.length,
    m = i ? o : o - 1;
  for (let d = 0; d < m; d++) {
    const g = (d + 1) % o;
    for (let N = d + 2; N < m; N++) {
      if (d === 0 && N === m - 1) continue;
      const S = (N + 1) % o,
        _ = Po(f[d], f[g], f[N], f[S]);
      _ && h.push({ i: d, j: N, ..._ });
    }
  }
  return h;
}
function tn(f, i = !1) {
  const h = [0];
  for (let o = 1; o < f.length; o++) h.push(h[o - 1] + Ym(f[o - 1], f[o]));
  return (i && h.push(h[h.length - 1] + Ym(f.at(-1), f[0])), h);
}
function Dg(f, i = 4) {
  if (f.length < 3) return f.slice();
  const h = [],
    o = f.length;
  for (let m = 0; m < o; m++) {
    const d = f[(m - 1 + o) % o],
      g = f[m],
      N = f[(m + 1) % o],
      S = f[(m + 2) % o];
    for (let _ = 0; _ < i; _++) {
      const y = _ / i,
        r = y * y,
        E = r * y,
        j = Array.from(
          { length: g.length },
          (D, q) =>
            0.5 *
            (2 * g[q] +
              (-d[q] + N[q]) * y +
              (2 * d[q] - 5 * g[q] + 4 * N[q] - S[q]) * r +
              (-d[q] + 3 * g[q] - 3 * N[q] + S[q]) * E),
        );
      h.push(j);
    }
  }
  return h;
}
function Jm(f, i = 0.25, h = 1) {
  let o = f;
  for (let m = 0; m < h; m++) {
    const d = o.length;
    o = o.map((g, N) => {
      const S = o[(N - 1 + d) % d],
        _ = o[(N + 1) % d];
      return g.map((y, r) => y * (1 - i) + ((S[r] + _[r]) / 2) * i);
    });
  }
  return o;
}
function Fm(f, i) {
  if (f.length < 3) return f.slice();
  const h = tn(f, !0),
    o = h.at(-1),
    m = Math.max(12, Math.round(o / i)),
    d = [];
  let g = 0;
  for (let N = 0; N < m; N++) {
    const S = (N / m) * o;
    for (; g < f.length && h[g + 1] < S;) g++;
    const _ = f[g],
      y = f[(g + 1) % f.length],
      r = h[g + 1] - h[g] || 1,
      E = (S - h[g]) / r;
    d.push([_[0] + (y[0] - _[0]) * E, _[1] + (y[1] - _[1]) * E]);
  }
  return d;
}
function Ug(f, i, h) {
  const o = i.at(-1),
    m = ((h % o) + o) % o;
  let d = 0;
  for (; d < f.length - 1 && i[d + 1] < m;) d++;
  const g = f[d],
    N = f[(d + 1) % f.length],
    S = i[d + 1] - i[d] || 1,
    _ = (m - i[d]) / S,
    y = [g[0] + (N[0] - g[0]) * _, g[1] + (N[1] - g[1]) * _],
    r = pa(N, g),
    E = Math.hypot(r[0], r[1]) || 1;
  return { point: y, dir: [r[0] / E, r[1] / E] };
}
const $m = 4,
  km = (f) => Jm(Dg(f, $m), 0.12, 1);
function Wm(f) {
  const i = f.length;
  if (i < 4) return null;
  const h = f[0],
    o = f[i - 1],
    m = Math.hypot(h[0] - o[0], h[1] - o[1]);
  if (m < 1e-9) return null;
  const d = (j, D) => {
      const q = [D[0] - j[0], D[1] - j[1]],
        B = Math.hypot(q[0], q[1]) || 1;
      return [q[0] / B, q[1] / B];
    },
    g = d(f[i - 3], o),
    N = d(h, f[2]),
    S = m * 0.4,
    _ = [o[0] + g[0] * S, o[1] + g[1] * S],
    y = [h[0] - N[0] * S, h[1] - N[1] * S],
    r = Math.min(24, Math.max(6, Math.round(m * 6))),
    E = [];
  for (let j = 1; j < r; j++) {
    const D = j / r,
      q = 1 - D,
      B = q * q * q,
      G = 3 * q * q * D,
      $ = 3 * q * D * D,
      tt = D * D * D;
    E.push([
      B * o[0] + G * _[0] + $ * y[0] + tt * h[0],
      B * o[1] + G * _[1] + $ * y[1] + tt * h[1],
    ]);
  }
  return E;
}
function jg(f) {
  const i = Wm(f);
  return i ? [...f, ...i] : f;
}
function Lm(f, i = null, { close: h = !0 } = {}) {
  const o = h ? jg(f) : f,
    m = km(o),
    d = tn(m, !0),
    g = Og(m, !0).filter((y) => {
      const r = Math.abs(y.i - y.j);
      return Math.min(r, m.length - r) >= 4;
    }),
    S = (i?.crossings ?? []).map((y) => {
      const r = i.components[y.over.comp],
        E = r.display ?? r.points,
        j = tn(E, !0);
      return { x: y.x, y: y.y, dir: Ug(E, j, y.over.arc).dir };
    }),
    _ = g.map((y, r) => {
      const E = d[y.i] + y.t * (d[y.i + 1] - d[y.i]),
        j = d[y.j] + y.u * (d[y.j + 1] - d[y.j]),
        D = pa(m[(y.i + 1) % m.length], m[y.i]),
        q = pa(m[(y.j + 1) % m.length], m[y.j]),
        B = (O) => {
          const Q = Math.hypot(O[0], O[1]) || 1;
          return [O[0] / Q, O[1] / Q];
        },
        G = B(D),
        $ = B(q);
      let tt = r % 2 === 0;
      if (S.length) {
        let O = -1,
          Q = 1 / 0;
        if (
          (S.forEach((V, et) => {
            const ot = Math.hypot(V.x - y.x, V.y - y.y);
            ot < Q && ((Q = ot), (O = et));
          }),
          O >= 0 && Q < 0.6)
        ) {
          const V = S[O],
            et = Math.abs(V.dir[0] * G[0] + V.dir[1] * G[1]),
            ot = Math.abs(V.dir[0] * $[0] + V.dir[1] * $[1]);
          tt = et >= ot;
        }
      }
      const X = { comp: 0, arc: E, pointIndex: y.i },
        k = { comp: 0, arc: j, pointIndex: y.j },
        lt = tt ? X : k,
        Z = tt ? k : X;
      return { x: y.x, y: y.y, sign: 1, over: lt, under: Z };
    });
  return {
    name: "Drawing",
    source: "draw",
    braid: "",
    strands: 1,
    crossingsCount: _.length,
    components: [{ points: o.map((y) => [...y]), display: m }],
    crossings: _,
  };
}
const Bg = b.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: b.jsx("path", {
      fill: "currentColor",
      d: "M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0",
    }),
  }),
  Hg = b.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: b.jsx("path", { fill: "currentColor", d: "M8 5.14v14l11-7z" }),
  }),
  wg = b.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: b.jsx("path", { fill: "currentColor", d: "M6 18V6h12v12z" }),
  }),
  Yg = b.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    children: b.jsx("path", {
      fill: "currentColor",
      d: "M8.065 2.016A.13.13 0 0 0 8.002 2v11.983l6.856.017a.12.12 0 0 0 .066-.017a.162.162 0 0 0 .054-.06a.176.176 0 0 0-.002-.183L8.12 2.073a.146.146 0 0 0-.054-.057zm-1.043-.45a1.13 1.13 0 0 1 1.96 0l6.856 11.667c.458.778-.091 1.767-.98 1.767H1.146c-.889 0-1.437-.99-.98-1.767L7.022 1.566z",
    }),
  }),
  uc = b.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: b.jsx("path", {
      fill: "currentColor",
      d: "M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6L6.4 19Z",
    }),
  }),
  Lg = b.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: b.jsx("path", {
      fill: "currentColor",
      d: "M12.003 21q-1.866 0-3.51-.708q-1.643-.709-2.859-1.924t-1.925-2.856T3 12.003t.709-3.51Q4.417 6.85 5.63 5.634t2.857-1.925T11.997 3t3.51.709q1.643.708 2.859 1.922t1.925 2.857t.709 3.509t-.708 3.51t-1.924 2.859t-2.856 1.925t-3.509.709m.497-1.017q3.09-.202 5.295-2.459T20 12t-2.185-5.505T12.5 4.017z",
    }),
  }),
  qg = b.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    children: b.jsx("path", {
      fill: "currentColor",
      d: "m21.11 22.53l-3.508-3.507q-1.161.935-2.578 1.456T12 21q-1.868 0-3.51-.709t-2.857-1.923t-1.924-2.858T3 12q0-1.608.521-3.024q.521-1.417 1.456-2.578l-3.09-3.09l.713-.714l19.223 19.223zM12 20q1.394 0 2.628-.454t2.249-1.248L12 13.421zm7.625-3.192l-.744-.745q.544-.894.831-1.913T20 12q0-3.325-2.337-5.663T12 4v5.183L7.192 4.375q1.05-.656 2.262-1.016Q10.667 3 12 3q1.868 0 3.51.709t2.858 1.924T20.29 8.49T21 12q0 1.333-.36 2.546t-1.015 2.262",
    }),
  }),
  Ta = ({ children: f, size: i = "1em" }) =>
    b.jsx("svg", {
      width: i,
      height: i,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: f,
    }),
  Gg = b.jsxs(Ta, {
    children: [
      b.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7" }),
      b.jsx("path", { d: "M3 4v5h5" }),
    ],
  }),
  Vg = b.jsxs(Ta, {
    children: [
      b.jsx("path", { d: "M4 15c3-8 5-8 8 0s5 8 8 0" }),
      b.jsx("path", { d: "M4 9c3 8 5 8 8 0s5-8 8 0" }),
    ],
  }),
  Xg = b.jsxs(Ta, {
    children: [
      b.jsx("path", { d: "M12 19H20" }),
      b.jsx("path", { d: "M16 4 4 16l4 4 12-12-4-4Z" }),
    ],
  }),
  Qg = b.jsx(Ta, {
    children: b.jsx("path", { d: "M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" }),
  }),
  Zg = b.jsxs(Ta, {
    children: [
      b.jsx("circle", { cx: "11", cy: "11", r: "6" }),
      b.jsx("path", { d: "m16 16 5 5" }),
    ],
  }),
  Kg = b.jsxs(Ta, {
    children: [
      b.jsx("circle", { cx: "12", cy: "12", r: "9" }),
      b.jsx("path", { d: "M12 11v5" }),
      b.jsx("path", { d: "M12 8v.01" }),
    ],
  });
function Jg(f) {
  const i = f?.components?.flatMap((_) => _.points) ?? [];
  if (!i.length) return [-2, -2, 4, 4];
  const h = i.map((_) => _[0]),
    o = i.map((_) => _[1]),
    m = Math.min(...h),
    d = Math.max(...h),
    g = Math.min(...o),
    N = Math.max(...o),
    S = Math.max(0.6, (d - m) * 0.08);
  return [m - S, g - S, d - m + S * 2, N - g + S * 2];
}
const Pi = (f) => `${f[0].toFixed(4)} ${f[1].toFixed(4)}`,
  qm = (f, i = !0) => {
    const h = f.length;
    if (h < 2) return "";
    let o = `M ${Pi(f[0])}`;
    const m = i ? h : h - 1;
    for (let d = 0; d < m; d++) {
      const g = f[d % h],
        N = f[(d + 1) % h],
        S = i ? f[(d - 1 + h) % h] : f[Math.max(0, d - 1)],
        _ = i ? f[(d + 2) % h] : f[Math.min(h - 1, d + 2)],
        y = [g[0] + (N[0] - S[0]) / 6, g[1] + (N[1] - S[1]) / 6],
        r = [N[0] - (_[0] - g[0]) / 6, N[1] - (_[1] - g[1]) / 6];
      o += ` C ${Pi(y)} ${Pi(r)} ${Pi(N)}`;
    }
    return i ? `${o} Z` : o;
  };
function Fg({
  diagram: f,
  mode: i,
  expanded: h,
  onMode: o,
  onExpand: m,
  onHide: d,
  onDraw: g,
  onFlip: N,
}) {
  const S = dt.useRef(null),
    [_, y] = dt.useState(null),
    r = dt.useRef(null),
    [E, j] = dt.useState(null),
    D = dt.useRef(null),
    q = dt.useRef(null);
  dt.useEffect(() => {
    const K = f.components[0]?.points?.map((U) => [...U]) ?? null;
    (j(K), (D.current = K));
  }, [f, i]);
  const B = Jg(f),
    G = Math.max(B[2], B[3]) * 0.016,
    $ = (K) => {
      const U = S.current;
      if (!U) return [0, 0];
      const Y = U.createSVGPoint();
      ((Y.x = K.clientX), (Y.y = K.clientY));
      const J = U.getScreenCTM();
      if (!J) return [0, 0];
      const W = Y.matrixTransform(J.inverse());
      return [W.x, W.y];
    },
    tt = (K) => {
      if (K.button !== 0) return;
      const U = $(K);
      if (i === "draw") {
        try {
          K.currentTarget.setPointerCapture(K.pointerId);
        } catch {}
        ((r.current = [U]), y([U]));
        return;
      }
      if (i === "edit" && E) {
        try {
          K.currentTarget.setPointerCapture(K.pointerId);
        } catch {}
        let Y = -1,
          J = G * 5;
        (E.forEach((W, mt) => {
          const ht = Math.hypot(W[0] - U[0], W[1] - U[1]);
          ht < J && ((J = ht), (Y = mt));
        }),
          (q.current = Y));
      }
    },
    X = (K) => {
      const U = $(K);
      if (i === "draw" && r.current) {
        const Y = r.current,
          J = Y.at(-1);
        if (Math.hypot(U[0] - J[0], U[1] - J[1]) > G * 1.2) {
          const W = [...Y, U];
          ((r.current = W), y(W));
        }
      } else if (i === "edit" && q.current >= 0 && D.current) {
        const Y = D.current.map((J, W) => (W === q.current ? U : J));
        ((D.current = Y), j(Y));
      }
    },
    k = (K) => {
      try {
        K.currentTarget.hasPointerCapture(K.pointerId) &&
          K.currentTarget.releasePointerCapture(K.pointerId);
      } catch {}
      if (i === "draw" && r.current) {
        const U = r.current;
        if (U.length >= 6) g(Lm(U, f.source === "draw" ? f : null));
        else {
          const [Y, J] = U[0],
            W = f.crossings.findIndex(
              (mt) => Math.hypot(mt.x - Y, mt.y - J) < G * 3.2,
            );
          W >= 0 && N(W);
        }
        ((r.current = null), y(null));
      } else
        i === "edit" &&
          q.current >= 0 &&
          D.current &&
          (g(Lm(D.current, f, { close: !1 })), (q.current = null));
    },
    lt = $m,
    Z = f.components.map((K) => K.display ?? km(K.points)),
    O = Z.map((K) => tn(K, !0)),
    Q = f.components.map((K) => tn(K.points, !0)),
    V = Math.max(
      0.06,
      Math.min(0.24, O[0].at(-1) / (f.crossingsCount * 6 + 6)),
    ),
    et = (K, U) => {
      if (K.comp !== U) return null;
      if (f.components[U].display) return K.arc;
      if (f.source !== "draw" && K.pointIndex !== void 0)
        return O[U][K.pointIndex * lt] ?? K.arc;
      const Y = Q[U].at(-1) || 1;
      return (K.arc / Y) * O[U].at(-1);
    },
    ot = (K) => {
      const U = Z[K],
        Y = O[K],
        J = Y.at(-1),
        W = f.crossings
          .map((Yt) => et(Yt.under, K))
          .filter((Yt) => Yt !== null),
        mt = U.map((Yt, ee) =>
          W.some((T) => {
            const L = Math.abs(Y[ee] - T);
            return Math.min(L, J - L) < V;
          }),
        ),
        ht = mt.length;
      if (!mt.some(Boolean)) return [qm(U)];
      const zt = [];
      for (let Yt = 0; Yt < ht; Yt++)
        !mt[Yt] && mt[(Yt - 1 + ht) % ht] && zt.push(Yt);
      return zt
        .map((Yt) => {
          const ee = [];
          let T = Yt;
          for (; !mt[T] && ee.length <= ht;)
            (ee.push(U[T]), (T = (T + 1) % ht));
          return ee.length >= 2 ? qm(ee, !1) : "";
        })
        .filter(Boolean);
    },
    yt = (K) => {
      const U = Wm(K);
      if (!U) return null;
      const Y = [K.at(-1), ...U, K[0]];
      return b.jsx("polyline", {
        points: Y.map((J) => J.join(",")).join(" "),
        fill: "none",
        stroke: "rgba(80,200,255,0.4)",
        strokeWidth: G,
        strokeDasharray: `${G * 2.4} ${G * 2}`,
        pointerEvents: "none",
      });
    };
  return b.jsxs("section", {
    className: `diagram-panel ${h ? "expanded" : ""} mode-${i}`,
    children: [
      b.jsxs("header", {
        className: "diagram-header",
        children: [
          b.jsx("span", { className: "diagram-title", children: f.name }),
          b.jsx("span", { className: "diagram-spacer" }),
          ["view", "draw", "edit"].map((K) =>
            b.jsx(
              "button",
              {
                type: "button",
                className: `button small ${i === K ? "active" : ""}`,
                onClick: () => o(K),
                title:
                  K === "view"
                    ? "View crossings"
                    : K === "draw"
                      ? "Draw a new knot"
                      : "Drag points to edit",
                children: K === "view" ? "◉" : K === "draw" ? Xg : "✥",
              },
              K,
            ),
          ),
          b.jsx("button", {
            type: "button",
            className: "button small",
            onClick: m,
            title: "Expand / shrink",
            children: Qg,
          }),
          b.jsx("button", {
            type: "button",
            className: "button small",
            onClick: d,
            title: "Hide diagram",
            children: uc,
          }),
        ],
      }),
      b.jsx("div", {
        className: "diagram-hint",
        children:
          i === "view"
            ? "Click a crossing to flip it over / under."
            : i === "draw"
              ? "Drag to trace a closed curve — it closes itself along its own direction. Release to lift it into 3D."
              : "Drag a point, then release to rebuild crossings.",
      }),
      b.jsxs("svg", {
        ref: S,
        className: "diagram-svg",
        viewBox: B.join(" "),
        preserveAspectRatio: "xMidYMid meet",
        onPointerDown: tt,
        onPointerMove: X,
        onPointerUp: k,
        onPointerCancel: k,
        children: [
          b.jsx("rect", {
            x: B[0],
            y: B[1],
            width: B[2],
            height: B[3],
            fill: "transparent",
          }),
          f.components.flatMap((K, U) =>
            ot(U).map((Y, J) =>
              b.jsx(
                "path",
                {
                  d: Y,
                  fill: "none",
                  stroke: "rgba(255,255,255,0.94)",
                  strokeWidth: G,
                  strokeLinejoin: "round",
                  strokeLinecap: "round",
                  pointerEvents: "none",
                },
                `${U}-${J}`,
              ),
            ),
          ),
          i !== "edit"
            ? f.crossings.map((K, U) =>
                b.jsx(
                  "circle",
                  {
                    cx: K.x,
                    cy: K.y,
                    r: G * 3.2,
                    fill: "transparent",
                    style: { cursor: "pointer" },
                    onClick: () => N(U),
                    children: b.jsx("title", {
                      children: "Click to flip over / under",
                    }),
                  },
                  `hit-${U}`,
                ),
              )
            : null,
          i === "edit" && E
            ? E.map((K, U) =>
                b.jsx(
                  "circle",
                  {
                    cx: K[0],
                    cy: K[1],
                    r: G * 1.6,
                    fill: "rgba(80,180,255,0.7)",
                    pointerEvents: "none",
                  },
                  `pt-${U}`,
                ),
              )
            : null,
          _
            ? b.jsxs(b.Fragment, {
                children: [
                  b.jsx("polyline", {
                    points: _.map((K) => K.join(",")).join(" "),
                    fill: "none",
                    stroke: "rgba(80,200,255,0.9)",
                    strokeWidth: G,
                    pointerEvents: "none",
                  }),
                  yt(_),
                ],
              })
            : null,
        ],
      }),
    ],
  });
}
function oe({
  label: f,
  value: i,
  onChange: h,
  step: o = 0.1,
  min: m = -1 / 0,
  max: d = 1 / 0,
  format: g,
}) {
  const N = (E) => Math.max(m, Math.min(d, E)),
    S = (E) => {
      Number.isNaN(E) || h(N(E));
    },
    y = 10 ** (String(o).split(".")[1] || "").length,
    r = (E) => S(Math.round((i + E * o) * y) / y);
  return b.jsxs("label", {
    className: "number",
    children: [
      b.jsx("span", { className: "number-label", children: f }),
      b.jsxs("span", {
        className: "number-control",
        children: [
          b.jsx("button", {
            className: "plusminus minus",
            onClick: () => r(-1),
            type: "button",
            children: "−",
          }),
          b.jsx("input", {
            type: "text",
            value: g ? g(i) : String(Math.round(i * 1e3) / 1e3),
            onChange: (E) => S(parseFloat(E.target.value)),
            spellCheck: !1,
          }),
          b.jsx("button", {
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
const Im = (f, i) => Array(i).fill(f).join(" "),
  tc = (f, i = "") => ({
    name: `T(2,${f}) torus knot`,
    notation: i,
    braid: Im("1", f),
    group: "Torus knots",
    note: `Closure of ${f} positive twists — ${f} crossings.`,
    details: [
      `det ${f} · genus ${(f - 1) / 2} · chiral`,
      `The (2,${f}) torus knot — its determinant equals the crossing number.`,
    ],
  }),
  bu = (f) => ({
    name: `T(2,${f}) torus link`,
    notation: f === 2 ? "2²₁" : "",
    braid: Im("1", f),
    group: "Torus links",
    note: `Two linked components with ${f} crossings.`,
    details: [
      `2 components · linking number ${f / 2}`,
      f === 2
        ? "The Hopf link — the simplest nontrivial link; both components are unknots."
        : `Both components are unknots wound ${f / 2} times around each other.`,
    ],
  }),
  Sa = [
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
    tc(7, "7₁"),
    tc(9, "9₁"),
    tc(11, "11a₃₆₇"),
    tc(13),
    bu(2),
    bu(4),
    bu(6),
    bu(8),
    bu(10),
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
[...new Set(Sa.map((f) => f.group))];
const $g = {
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
  kg = {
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
  Wg = (f) => $g[f] ?? kg[f] ?? f,
  ec = (f) => f >= "0" && f <= "9",
  pu = (f = "Keep typing…") => ({
    state: "incomplete",
    tokens: [],
    error: null,
    hint: f,
  }),
  Il = (f) => ({ state: "invalid", tokens: [], error: f, hint: null }),
  Ig = (f) => ({ state: "ok", tokens: f, error: null, hint: null });
function Mn(f) {
  const i = Array.from(f ?? "", Wg).join(""),
    h = [];
  let o = 0;
  const m = i.length,
    d = () => {
      for (; o < m && /\s/.test(i[o]);) o++;
    },
    g = () => {
      const S = o;
      for (; o < m && ec(i[o]);) o++;
      return o > S ? i.slice(S, o) : null;
    },
    N = (S) => {
      if (o >= m) return [1, "none"];
      if (i[o] === "'") return (o++, [-1, "done"]);
      if (i[o] !== "^" && i[o] !== "⁻" && i[o] !== "-") return [1, "none"];
      if (!S && i[o] === "-" && o + 1 < m && ec(i[o + 1])) return [1, "none"];
      (o++, o < m && i[o] === "{" && o++);
      let _ = 1;
      if (
        (o < m &&
          (i[o] === "-" || i[o] === "+") &&
          ((_ = i[o] === "-" ? -1 : 1), o++),
        o >= m)
      )
        return [_, "incomplete"];
      const y = g();
      return y === null
        ? [_, "invalid"]
        : (o < m && i[o] === "}" && o++,
          [_ * (Number(y) === 1 ? 1 : -1), "done"]);
    };
  for (; d(), !(o >= m);) {
    const S = i[o];
    if (S === "σ" || S === "Σ") {
      (o++, d());
      const _ = g();
      if (_ === null)
        return o >= m
          ? pu("Need a generator index after σ")
          : Il(`Unexpected “${i[o]}” after σ`);
      const [y, r] = N(!0);
      if (r === "incomplete") return pu("Need the exponent after ^");
      if (r === "invalid") return Il("Invalid exponent");
      const E = Number(_);
      if (E < 1) return Il("Generator indices start at 1");
      h.push({ index: E, sign: y });
      continue;
    }
    if (ec(S) || S === "-" || S === "+") {
      let _ = 1;
      if (S === "-" || S === "+") {
        if (((_ = S === "-" ? -1 : 1), o++, o >= m))
          return pu("Need a generator index");
        if (!ec(i[o])) return Il(`Unexpected “${i[o]}” after ${S}`);
      }
      const y = g();
      if (y === null) return Il("Expected a generator index");
      const [r, E] = N();
      if (E === "incomplete") return pu("Need the exponent after ^");
      if (E === "invalid") return Il("Invalid exponent");
      const j = Number(y);
      if (j < 1) return Il("Generator indices start at 1");
      h.push({ index: j, sign: _ * r });
      continue;
    }
    return Il(`Unknown symbol “${S}” — use e.g. “1 -2 1 -2”`);
  }
  return h.length ? Ig(h) : pu("Type a braid word, e.g. 1 1 1");
}
function Pm(f) {
  return f.map((i) => (i.sign > 0 ? `${i.index}` : `-${i.index}`)).join(" ");
}
const ko = Math.PI * 2;
function Su(f, i = "Braid") {
  const h = f.length ? Math.max(...f.map((X) => X.index)) + 1 : 1,
    o = f.length,
    m = 1.45,
    d = 0.62,
    g = (X) => m + ((h - 1) / 2 - X) * d,
    N = (X) => (ko * (X + 0.5)) / Math.max(1, o),
    S = Math.min(900, Math.max(360, o * 120)),
    _ = ko / S,
    y = Math.min(0.34, (ko / Math.max(1, o)) * 0.35),
    r = Array.from({ length: h }, (X, k) => k),
    E = Array.from({ length: h }, () => []),
    j = [];
  f.forEach((X, k) => {
    const lt = X.index - 1,
      Z = lt + 1,
      O = r[lt],
      Q = r[Z],
      V = X.sign > 0 ? O : Q,
      et = N(k),
      ot = g(lt),
      yt = g(Z);
    (E[O].push({ theta: et, from: ot, to: yt, k, over: O === V }),
      E[Q].push({ theta: et, from: yt, to: ot, k, over: Q === V }),
      j.push({ theta: et, r: (ot + yt) / 2, sign: X.sign }),
      ([r[lt], r[Z]] = [r[Z], r[lt]]));
  });
  const D = [];
  for (let X = 0; X < h; X++) {
    const k = E[X],
      lt = [];
    for (let Z = 0; Z < S; Z++) {
      const O = Z * _;
      let Q = g(X);
      for (const V of k) {
        if (O < V.theta - y) break;
        if (O <= V.theta + y) {
          const et = (O - (V.theta - y)) / (2 * y),
            ot = et * et * (3 - 2 * et);
          Q = V.from + (V.to - V.from) * ot;
          break;
        }
        Q = V.to;
      }
      lt.push([Q * Math.cos(O), Q * Math.sin(O)]);
    }
    D.push(lt);
  }
  const q = Array.from({ length: h }, (X, k) => k);
  for (let X = 0; X < h; X++) q[r[X]] = X;
  const B = [],
    G = new Map(),
    $ = new Set();
  for (let X = 0; X < h; X++) {
    if ($.has(X)) continue;
    const k = [],
      lt = [];
    let Z = X;
    do {
      $.add(Z);
      const V = k.length;
      k.push(...D[Z]);
      for (const et of E[Z])
        lt.push({
          k: et.k,
          pointIndex: V + (Math.round(et.theta / _) % S),
          over: et.over,
        });
      Z = q[Z];
    } while (Z !== X && !$.has(Z));
    const O = B.length;
    B.push({ points: k });
    const Q = tn(k, !0);
    for (const V of lt) {
      const et = G.get(V.k) ?? {},
        ot = V.over ? "over" : "under";
      ((et[ot] = {
        comp: O,
        arc: Q[V.pointIndex] ?? 0,
        pointIndex: V.pointIndex,
      }),
        G.set(V.k, et));
    }
  }
  const tt = j.map((X, k) => {
    const lt = G.get(k) ?? {};
    return {
      x: X.r * Math.cos(X.theta),
      y: X.r * Math.sin(X.theta),
      sign: X.sign,
      over: lt.over ?? { comp: 0, arc: 0, pointIndex: 0 },
      under: lt.under ?? { comp: 0, arc: 0, pointIndex: 0 },
    };
  });
  return {
    name: i,
    source: "braid",
    braid: Pm(f),
    strands: h,
    crossingsCount: o,
    components: B,
    crossings: tt,
  };
}
function Pg({ braid: f }) {
  const i = dt.useMemo(() => {
      const _ = Mn(f);
      return Su(_.tokens, "thumb");
    }, [f]),
    h = i.components.flatMap((_) => _.points),
    o = h.map((_) => _[0]),
    m = h.map((_) => _[1]),
    d = Math.min(...o) - 0.4,
    g = Math.max(...o) + 0.4,
    N = Math.min(...m) - 0.4,
    S = Math.max(...m) + 0.4;
  return b.jsx("svg", {
    viewBox: `${d} ${N} ${g - d} ${S - N}`,
    preserveAspectRatio: "xMidYMid meet",
    children: i.components.map((_, y) =>
      b.jsx(
        "path",
        {
          d:
            _.points
              .map((r, E) => `${E ? "L" : "M"} ${r[0]} ${r[1]}`)
              .join(" ") + " Z",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 0.08,
          strokeLinejoin: "round",
        },
        y,
      ),
    ),
  });
}
function ty({ open: f, current: i, onPreset: h, onClose: o }) {
  const [m, d] = dt.useState(""),
    g = Sa.filter((S) =>
      `${S.name} ${S.notation} ${S.braid} ${S.note}`
        .toLowerCase()
        .includes(m.toLowerCase()),
    ),
    N = [...new Set(g.map((S) => S.group))];
  return f
    ? b.jsxs(b.Fragment, {
        children: [
          b.jsx("div", { className: "presets-overlay", onClick: o }),
          b.jsx("section", {
            className: "presets",
            children: b.jsxs("div", {
              className: "presets-modal",
              children: [
                b.jsxs("header", {
                  className: "presets-header",
                  children: [
                    b.jsxs("div", {
                      className: "presets-search",
                      children: [
                        b.jsx("input", {
                          autoFocus: !0,
                          value: m,
                          onChange: (S) => d(S.target.value),
                          placeholder: "Search knots, braid words…",
                          spellCheck: !1,
                        }),
                        b.jsx("span", {
                          className: "presets-search-icon",
                          children: Zg,
                        }),
                      ],
                    }),
                    b.jsx("div", {
                      className: "presets-actions",
                      children: b.jsx("button", {
                        type: "button",
                        className: "presets-action",
                        onClick: o,
                        title: "Close",
                        children: uc,
                      }),
                    }),
                  ],
                }),
                b.jsxs("div", {
                  className: "presets-list",
                  children: [
                    N.map((S) =>
                      b.jsxs(
                        "div",
                        {
                          children: [
                            b.jsx("h2", { children: S }),
                            g
                              .filter((_) => _.group === S)
                              .map((_, y) =>
                                b.jsxs(
                                  "button",
                                  {
                                    type: "button",
                                    className: `preset ${i === _.name ? "current" : ""}`,
                                    onClick: () => h(_),
                                    children: [
                                      b.jsx("span", {
                                        className: "preset-thumb",
                                        children: b.jsx(Pg, { braid: _.braid }),
                                      }),
                                      b.jsxs("span", {
                                        className: "preset-content",
                                        children: [
                                          b.jsxs("span", {
                                            className: "preset-name",
                                            children: [
                                              _.name,
                                              " ",
                                              b.jsx("span", {
                                                className: "preset-notation",
                                                children: _.notation,
                                              }),
                                            ],
                                          }),
                                          b.jsxs("span", {
                                            className: "preset-formula",
                                            children: [
                                              "β = ",
                                              _.braid || "(empty)",
                                            ],
                                          }),
                                          b.jsx("span", {
                                            className: "preset-note",
                                            children: _.note,
                                          }),
                                          _.details?.map((r, E) =>
                                            b.jsx(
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
                                  `${S}-${y}`,
                                ),
                              ),
                          ],
                        },
                        S,
                      ),
                    ),
                    g.length
                      ? null
                      : b.jsx("div", {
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
const th = Math.PI * 2,
  Gm = Math.PI,
  Vm = 0.05,
  eh = (f) => {
    const i = Math.atan2(f[1], f[0]);
    return i < 0 ? i + th : i;
  },
  ey = (f, i) => `${Math.round(f * 1e6)},${Math.round(i * 1e6)}`;
function ly(f, i, h) {
  const o = i[0] - f[0],
    m = i[1] - f[1],
    d = o * o + m * m;
  if (d === 0) return { t: 0, dist: Math.hypot(h[0] - f[0], h[1] - f[1]) };
  let g = ((h[0] - f[0]) * o + (h[1] - f[1]) * m) / d;
  return (
    (g = Math.max(0, Math.min(1, g))),
    { t: g, dist: Math.hypot(h[0] - (f[0] + o * g), h[1] - (f[1] + m * g)) }
  );
}
function ny(f, i) {
  const h = new Map(),
    o = [],
    m = (r, E) => {
      const j = ey(r, E);
      let D = h.get(j);
      return (
        D ||
          ((D = {
            id: o.length,
            x: r,
            y: E,
            crossing: !1,
            out: [],
            incident: [],
          }),
          h.set(j, D),
          o.push(D)),
        D
      );
    },
    d = [],
    g = (r, E, j) => {
      if (r.id === E.id) return;
      const D = { id: d.length, v0: r, v1: E, comp: j };
      (d.push(D), r.incident.push(D), E.incident.push(D));
    },
    N = f.map(() => []),
    S = i.map(() => -1),
    _ = (r, E) => {
      const j = f[r],
        D = j.length;
      return [j[E], j[(E + 1) % D]];
    },
    y = (r, E, j, D) => {
      if (r !== j) return !1;
      const q = f[r].length,
        B = Math.abs(E - D);
      return Math.min(B, q - B) < 2;
    };
  i.forEach((r, E) => {
    const j = r.over,
      D = r.under;
    if (j && D && Number.isInteger(j.comp) && Number.isInteger(D.comp)) {
      let G = !1;
      for (const $ of [-1, 0, 1])
        for (const tt of [-1, 0, 1]) {
          if (G) break;
          const X = j.pointIndex + $,
            k = D.pointIndex + tt;
          if (X < 0 || k < 0 || y(j.comp, X, D.comp, k)) continue;
          const [lt, Z] = _(j.comp, X % f[j.comp].length),
            [O, Q] = _(D.comp, k % f[D.comp].length),
            V = Po(lt, Z, O, Q);
          V &&
            (Math.hypot(V.x - r.x, V.y - r.y) > 0.1 ||
              (N[j.comp].push({ seg: X % f[j.comp].length, t: V.t, cross: E }),
              N[D.comp].push({ seg: k % f[D.comp].length, t: V.u, cross: E }),
              (G = !0)));
        }
      if (G) return;
    }
    const q = [];
    for (let G = 0; G < f.length; G++) {
      const $ = f[G],
        tt = $.length;
      for (let X = 0; X < tt; X++)
        ly($[X], $[(X + 1) % tt], [r.x, r.y]).dist <= Vm &&
          q.push({ ci: G, s: X });
    }
    let B = null;
    for (let G = 0; G < q.length; G++)
      for (let $ = G + 1; $ < q.length; $++) {
        const tt = q[G],
          X = q[$];
        if (y(tt.ci, tt.s, X.ci, X.s)) continue;
        const [k, lt] = _(tt.ci, tt.s),
          [Z, O] = _(X.ci, X.s),
          Q = Po(k, lt, Z, O);
        if (!Q) continue;
        const V = Math.hypot(Q.x - r.x, Q.y - r.y);
        V > Vm || ((!B || V < B.d) && (B = { d: V, p: tt, q: X, hit: Q }));
      }
    B &&
      (N[B.p.ci].push({ seg: B.p.s, t: B.hit.t, cross: E }),
      N[B.q.ci].push({ seg: B.q.s, t: B.hit.u, cross: E }));
  });
  for (const r of N) r.sort((E, j) => E.seg - j.seg || E.t - j.t);
  for (let r = 0; r < f.length; r++) {
    const E = f[r],
      j = E.length,
      D = N[r];
    let q = 0;
    const B = [];
    for (let G = 0; G < j; G++)
      for (B.push(m(E[G][0], E[G][1])); q < D.length && D[q].seg === G;) {
        const $ = D[q];
        let tt;
        if ($.cross >= 0 && S[$.cross] >= 0) tt = o[S[$.cross]];
        else {
          const X = $.t,
            k = E[G],
            lt = E[(G + 1) % j];
          tt = m(k[0] + (lt[0] - k[0]) * X, k[1] + (lt[1] - k[1]) * X);
        }
        ($.cross >= 0 && S[$.cross] < 0 && (S[$.cross] = tt.id),
          B.push(tt),
          q++);
      }
    for (let G = 0; G < B.length; G++) g(B[G], B[(G + 1) % B.length], r);
  }
  for (let r = 0; r < i.length; r++) {
    if (S[r] >= 0) {
      o[S[r]].crossing = !0;
      continue;
    }
    const E = i[r];
    let j = null,
      D = 0.06;
    for (const q of o) {
      const B = Math.hypot(q.x - E.x, q.y - E.y);
      B < D && ((D = B), (j = q));
    }
    j && ((j.crossing = !0), (S[r] = j.id));
  }
  for (const r of o) {
    for (const E of r.incident) {
      const j = E.v0 === r ? E.v1 : E.v0;
      r.out.push({
        edge: E,
        to: j,
        angle: eh([j.x - r.x, j.y - r.y]),
        dir: E.v0 === r ? 1 : -1,
        rev: null,
      });
    }
    r.out.sort((E, j) => E.angle - j.angle);
  }
  for (const r of o)
    for (const E of r.out)
      E.rev = E.to.out.find((j) => j.edge === E.edge && j.to === r) ?? null;
  return { vertices: o, edges: d, crossVertex: S };
}
function ay(f) {
  const { vertices: i } = f,
    h = new Set(),
    o = [];
  for (const m of i)
    for (const d of m.out) {
      const g = `${d.edge.id}>${d.to.id}`;
      if (h.has(g)) continue;
      const N = [];
      let S = d;
      for (; S;) {
        const _ = `${S.edge.id}>${S.to.id}`;
        if (h.has(_)) break;
        (h.add(_), N.push(S));
        const y = S.to,
          r = S.edge.v0 === y ? S.edge.v1 : S.edge.v0,
          E = eh([r.x - y.x, r.y - y.y]);
        let j = null;
        for (const D of y.out)
          D.angle < E - 1e-9 && (!j || D.angle > j.angle) && (j = D);
        (j || (j = y.out[y.out.length - 1]), (S = j));
      }
      N.length && o.push(N);
    }
  return o;
}
function uy(f) {
  if (f.out.length !== 4) return null;
  const i = f.out.map((m) => m.angle),
    h = new Set(),
    o = [];
  for (let m = 0; m < 4; m++) {
    if (h.has(m)) continue;
    let d = -1,
      g = 1 / 0;
    for (let N = m + 1; N < 4; N++) {
      if (h.has(N)) continue;
      let S = Math.abs(i[m] - i[N]);
      S > Gm && (S = th - S);
      const _ = Math.abs(S - Gm);
      _ < g && ((g = _), (d = N));
    }
    if (d < 0 || g > 0.5) return null;
    (h.add(m), h.add(d), o.push([m, d]));
  }
  return o;
}
function iy(f, i) {
  const h = new Map(),
    o = Array.isArray(i.crossings) ? i.crossings : [],
    m = (d) => {
      const g = i.components[d.comp];
      if (!g) return null;
      const N = g.display ?? g.points,
        S = N.length,
        _ = N[d.pointIndex % S],
        y = N[(d.pointIndex + 1) % S];
      return Math.atan2(y[1] - _[1], y[0] - _[0]);
    };
  for (let d = 0; d < o.length; d++) {
    const g = f.crossVertex[d],
      N = o[d];
    if (g < 0 || !N.over || !N.under) return null;
    const S = m(N.over),
      _ = m(N.under);
    if (S === null || _ === null) return null;
    const y = Math.sin(S - _);
    if (Math.abs(y) < 1e-9) return null;
    h.set(g, y > 0 ? 1 : -1);
  }
  return h;
}
function cy(f) {
  const { vertices: i } = f,
    h = new Map();
  for (const g of i) {
    if (!g.crossing) continue;
    const N = uy(g);
    if (!N) return null;
    h.set(
      g.id,
      N.map(([S, _]) => {
        const y = [g.out[S], g.out[_]];
        return {
          arrival: y.find((r) => r.dir === -1),
          departure: y.find((r) => r.dir === 1),
        };
      }),
    );
  }
  if (!h.size) return 0;
  const o = (g, N) => {
      const S = h.get(g),
        _ = S.find((r) => r.arrival.edge === N || r.departure.edge === N);
      return S.find((r) => r !== _).departure;
    },
    m = new Set();
  let d = 0;
  for (const [g, N] of h)
    for (const { arrival: S } of N) {
      const _ = `${g}:${S.edge.id}`;
      if (m.has(_)) continue;
      d++;
      let y = g,
        r = S.edge,
        E = 0;
      for (; !m.has(`${y}:${r.id}`);) {
        if (E++ > 1e6) return null;
        m.add(`${y}:${r.id}`);
        const j = o(y, r);
        let D = j.to,
          q = j.edge;
        for (; !D.crossing;) {
          const B = D.incident.find((G) => G !== q);
          if (!B) return null;
          ((q = B), (D = B.v0 === D ? B.v1 : B.v0));
        }
        ((y = D.id), (r = q));
      }
    }
  return d;
}
function fy(f) {
  const i = f.length;
  if (i === 0) return 1;
  const h = f.map((d) => [...d]);
  let o = 1,
    m = 1;
  for (let d = 0; d < i - 1; d++) {
    if (h[d][d] === 0) {
      let g = -1;
      for (let N = d + 1; N < i; N++)
        if (h[N][d] !== 0) {
          g = N;
          break;
        }
      if (g === -1) return 0;
      (([h[d], h[g]] = [h[g], h[d]]), (o = -o));
    }
    for (let g = d + 1; g < i; g++)
      for (let N = d + 1; N < i; N++)
        h[g][N] = (h[g][N] * h[d][d] - h[g][d] * h[d][N]) / m;
    m = h[d][d];
  }
  return o * h[i - 1][i - 1];
}
function oy(f) {
  const i = f.length;
  if (i === 0) return 0;
  const h = Array.from({ length: i }, () => Array(i).fill(0));
  for (let m = 0; m < i; m++) {
    let d = 0;
    for (const g of f[m].crossings) {
      let N = 0;
      for (let S = 0; S < i; S++) S !== m && f[S].crossings.has(g) && N++;
      N > 0 && d++;
    }
    h[m][m] = d;
    for (let g = m + 1; g < i; g++) {
      let N = 0;
      for (const S of f[m].crossings) f[g].crossings.has(S) && N++;
      h[m][g] = h[g][m] = -N;
    }
  }
  const o = [];
  for (let m = 0; m < i; m++) {
    const d = h
      .filter((g, N) => N !== m)
      .map((g) => g.filter((N, S) => S !== m));
    o.push(Math.abs(fy(d)));
  }
  return o.every((m) => m === o[0]) ? o[0] : null;
}
function sy(f) {
  const i = Array.isArray(f.crossings) ? f.crossings : [];
  if (!i.length) return !0;
  const h = f.components.map(() => []);
  for (const o of i)
    for (const [m, d] of [
      [o.over, !0],
      [o.under, !1],
    ])
      !m ||
        !Number.isInteger(m.comp) ||
        m.comp < 0 ||
        m.comp >= h.length ||
        h[m.comp].push({ at: m.pointIndex, isOver: d });
  for (const o of h)
    if (!(o.length < 2)) {
      o.sort((m, d) => m.at - d.at);
      for (let m = 0; m < o.length; m++)
        if (o[(m + 1) % o.length].isOver === o[m].isOver) return !1;
    }
  return !0;
}
function ry(f) {
  const i = f.components.map((B) => B.display ?? B.points),
    h = Array.isArray(f.crossings) ? f.crossings : [],
    o = ny(i, h),
    m = ay(o),
    d = iy(o, f),
    g = [];
  let N = 0;
  if (d) for (const B of d.values()) N += B;
  else g.push("degenerate crossing geometry — signs unavailable");
  const S = i.map(() => Array(i.length).fill(0));
  d &&
    h.forEach((B, G) => {
      const $ = o.crossVertex[G];
      if ($ < 0) return;
      const tt = B.over?.comp,
        X = B.under?.comp;
      if (
        !Number.isInteger(tt) ||
        !Number.isInteger(X) ||
        tt === X ||
        tt < 0 ||
        X < 0 ||
        tt >= i.length ||
        X >= i.length
      )
        return;
      const k = d.get($) ?? 0;
      ((S[tt][X] += k / 2), (S[X][tt] += k / 2));
    });
  const _ = new Map();
  m.forEach((B, G) => {
    for (const $ of B) {
      const tt = _.get($.edge.id);
      tt ? tt.push(G) : _.set($.edge.id, [G]);
    }
  });
  const y = Array(m.length).fill(-1);
  for (let B = 0; B < m.length; B++) {
    if (y[B] !== -1) continue;
    y[B] = 0;
    const G = [B];
    for (; G.length;) {
      const $ = G.pop();
      for (const tt of m[$]) {
        const X = _.get(tt.edge.id);
        if (X)
          for (const k of X)
            k !== $ && y[k] === -1 && ((y[k] = 1 - y[$]), G.push(k));
      }
    }
  }
  const r = h.length,
    E = i.length > 1;
  let j = null;
  if (E) r > 0 && g.push("link — determinant not computed");
  else if (r === 0) j = 1;
  else if (!sy(f)) g.push("non-alternating diagram — determinant not computed");
  else {
    const B = (X) =>
        m
          .map((k, lt) => ({ fi: lt, boundary: k }))
          .filter((k) => y[k.fi] === X)
          .map((k) => {
            const lt = new Set();
            for (const Z of k.boundary) Z.to.crossing && lt.add(Z.to.id);
            return { crossings: lt };
          }),
      G = B(0),
      $ = B(1),
      tt = G.length <= $.length ? G : $;
    ((j = oy(tt)),
      j === null && g.push("Tait graph degenerate — determinant uncertain"));
  }
  const D = r === 0 ? i.length : d ? cy(o) : null;
  let q = null;
  if (typeof D == "number" && !E) {
    const B = (1 - (D - r)) / 2;
    Number.isInteger(B) && B >= 0
      ? (q = B)
      : g.push("Seifert surface genus not integral — check diagram");
  }
  return {
    components: i.length,
    crossings: r,
    writhe: N,
    determinant: j,
    seifertCircles: D,
    genus: q,
    linkings: S.map((B) => B.map((G) => (Number.isInteger(G) ? G : null))),
    notes: g,
  };
}
const Xm = (f) => {
  try {
    const i = Mn(f);
    return i.state === "ok" ? Pm(i.tokens) : null;
  } catch {
    return null;
  }
};
function ba({ label: f, value: i }) {
  return b.jsxs("div", {
    className: "props-stat",
    children: [
      b.jsx("span", { className: "props-stat-label", children: f }),
      b.jsx("span", { className: "props-stat-value", children: i ?? "—" }),
    ],
  });
}
function dy({ open: f, knot: i, braidText: h, source: o, onClose: m }) {
  const d = dt.useMemo(() => {
      if (!f) return null;
      try {
        return ry(i);
      } catch {
        return { failed: !0 };
      }
    }, [f, i]),
    g = dt.useMemo(() => {
      if (!f || o === "draw") return null;
      const S = Xm(h);
      return S ? (Sa.find((_) => Xm(_.braid) === S) ?? null) : null;
    }, [f, h, o]);
  if (!f) return null;
  if (d.failed)
    return b.jsxs(b.Fragment, {
      children: [
        b.jsx("div", { className: "presets-overlay", onClick: m }),
        b.jsx("section", {
          className: "presets props",
          children: b.jsxs("div", {
            className: "presets-modal",
            children: [
              b.jsxs("header", {
                className: "presets-header props-header",
                children: [
                  b.jsx("h1", {
                    className: "props-title",
                    children: "Knot properties",
                  }),
                  b.jsx("div", {
                    className: "presets-actions",
                    children: b.jsx("button", {
                      type: "button",
                      className: "presets-action",
                      onClick: m,
                      title: "Close",
                      children: uc,
                    }),
                  }),
                ],
              }),
              b.jsx("div", {
                className: "presets-list props-body",
                children: b.jsx("p", {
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
  const N = d.components > 1;
  return b.jsxs(b.Fragment, {
    children: [
      b.jsx("div", { className: "presets-overlay", onClick: m }),
      b.jsx("section", {
        className: "presets props",
        children: b.jsxs("div", {
          className: "presets-modal",
          children: [
            b.jsxs("header", {
              className: "presets-header props-header",
              children: [
                b.jsx("h1", {
                  className: "props-title",
                  children: "Knot properties",
                }),
                b.jsx("div", {
                  className: "presets-actions",
                  children: b.jsx("button", {
                    type: "button",
                    className: "presets-action",
                    onClick: m,
                    title: "Close",
                    children: uc,
                  }),
                }),
              ],
            }),
            b.jsxs("div", {
              className: "presets-list props-body",
              children: [
                b.jsxs("div", {
                  className: "props-section",
                  children: [
                    b.jsx("h2", { children: "Diagram — computed live" }),
                    b.jsxs("p", {
                      className: "props-name",
                      children: [
                        i.name,
                        g ? ` · library entry: ${g.name}` : "",
                      ],
                    }),
                    b.jsxs("div", {
                      className: "props-grid",
                      children: [
                        b.jsx(ba, { label: "Components", value: d.components }),
                        b.jsx(ba, { label: "Crossings", value: d.crossings }),
                        b.jsx(ba, { label: "Writhe", value: d.writhe }),
                        b.jsx(ba, {
                          label: "Determinant",
                          value: d.determinant,
                        }),
                        b.jsx(ba, {
                          label: "Seifert circles",
                          value: d.seifertCircles,
                        }),
                        b.jsx(ba, {
                          label: "Genus (Seifert surface)",
                          value: d.genus,
                        }),
                      ],
                    }),
                    N
                      ? b.jsxs("div", {
                          className: "props-linking",
                          children: [
                            b.jsx("span", {
                              className: "props-stat-label",
                              children: "Linking numbers",
                            }),
                            b.jsx("table", {
                              children: b.jsx("tbody", {
                                children: d.linkings.map((S, _) =>
                                  b.jsx(
                                    "tr",
                                    {
                                      children: S.map((y, r) =>
                                        b.jsx(
                                          "td",
                                          {
                                            children:
                                              _ === r
                                                ? "·"
                                                : y === null
                                                  ? "?"
                                                  : y,
                                          },
                                          r,
                                        ),
                                      ),
                                    },
                                    _,
                                  ),
                                ),
                              }),
                            }),
                          ],
                        })
                      : null,
                    d.notes.length
                      ? b.jsx("ul", {
                          className: "props-notes",
                          children: d.notes.map((S, _) =>
                            b.jsx("li", { children: S }, _),
                          ),
                        })
                      : null,
                  ],
                }),
                g
                  ? b.jsxs("div", {
                      className: "props-section",
                      children: [
                        b.jsx("h2", { children: "Library notes" }),
                        b.jsx("p", {
                          className: "preset-note props-note",
                          children: g.note,
                        }),
                        g.details?.map((S, _) =>
                          b.jsx(
                            "p",
                            { className: "props-detail", children: S },
                            _,
                          ),
                        ),
                      ],
                    })
                  : b.jsx("div", {
                      className: "props-section",
                      children: b.jsx("p", {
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
function lc({ label: f, value: i, options: h, onChange: o }) {
  return b.jsxs("label", {
    className: "select-label",
    children: [
      b.jsx("span", { children: f }),
      b.jsx("select", {
        value: i,
        onChange: (m) => o(m.target.value),
        children: h.map((m) => {
          const d = typeof m == "string" ? m : m.value,
            g = typeof m == "string" ? m : m.label;
          return b.jsx("option", { value: d, children: g }, d);
        }),
      }),
    ],
  });
}
const my = 0.46,
  hy = 0.618033988749895,
  Qm = (f, i, h) => {
    const o = Math.floor(f * 6),
      m = f * 6 - o,
      d = h * (1 - i),
      g = h * (1 - m * i),
      N = h * (1 - (1 - m) * i);
    return [
      [h, N, d],
      [g, h, d],
      [d, h, N],
      [d, g, h],
      [N, d, h],
      [h, d, g],
    ][o % 6];
  },
  Zm = (f, i, h) => [
    f[0] + (i[0] - f[0]) * h,
    f[1] + (i[1] - f[1]) * h,
    f[2] + (i[2] - f[2]) * h,
  ],
  vy = (f, i, h) => {
    const o = Math.max(f, i, h),
      m = o - Math.min(f, i, h);
    let d = 0;
    return (
      m > 1e-12 &&
        (o === f
          ? (d = (i - h) / m)
          : o === i
            ? (d = (h - f) / m + 2)
            : (d = (f - i) / m + 4),
        d < 0 && (d += 6),
        (d /= 6)),
      [d, o > 0 ? m / o : 0, o]
    );
  },
  gy = [
    { value: "none", label: "Off" },
    { value: "crossing", label: "Crossing sign" },
    { value: "component", label: "Component" },
    { value: "arc", label: "Arc position" },
  ];
function yy(
  f,
  { colorBy: i = "none", color: h = [0.35, 0.72, 1], sampleStep: o = 0.1 } = {},
) {
  if (i === "none") return null;
  const [m, d, g] = vy(...h),
    N = [];
  for (let S = 0; S < f.components.length; S++) {
    const _ = f.components[S].points;
    if (_.length < 3) continue;
    const y = f.components[S].display ?? _,
      r = Fm(y, o),
      E = tn(r, !0),
      j = E.at(-1) || 1,
      D = f.crossings.filter((q) => q.over.comp === S || q.under.comp === S);
    N.push(
      r.map((q, B) => {
        const G = E[B];
        if (i === "component") return Qm((m + S * hy) % 1, d, g);
        if (i === "arc") return Qm((G / j + S * 0.11) % 1, 0.8, 1);
        let $ = 0;
        for (const X of D)
          for (const [k, lt] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const Z = X[k];
            if (Z.comp !== S) continue;
            const O = Math.abs(G - Z.arc),
              Q = Math.min(O, j - O);
            $ += lt * Math.exp(-0.5 * (Q / my) ** 2);
          }
        const tt = Math.max(-1, Math.min(1, $));
        return tt >= 0
          ? Zm(h, [1, 0.42, 0.22], tt)
          : Zm(h, [0.25, 0.62, 1], -tt);
      }),
    );
  }
  return N;
}
const Wo = ["simple", "advanced", "full", "empty"],
  by = [
    [0.35, 0.72, 1],
    [0.75, 0.45, 1],
    [0.35, 0.95, 0.7],
    [1, 0.62, 0.35],
  ],
  py = ["ads", "gouraud", "unlit", "normal", "cel", "glass", "pbr"],
  Sy = ["perspective", "orthographic"];
function Ty({
  braidText: f,
  parse: i,
  knot: h,
  source: o,
  wordStale: m,
  options: d,
  setOption: g,
  onBraidChange: N,
  onPreset: S,
  onDraw: _,
  onFlip: y,
  onAmbiance: r,
  cameraRef: E,
}) {
  const {
      density: j,
      readable: D,
      spin: q,
      showDiagram: B,
      expanded: G,
      mode: $,
      height: tt,
      radius: X,
      color: k,
      showPresets: lt,
    } = d,
    Z = j === "advanced" || j === "full",
    O = j !== "empty",
    Q = B && O,
    [V, et] = dt.useState(!1),
    ot = h.components?.length ?? 1,
    yt = () => g("density", Wo[(Wo.indexOf(j) + 1) % Wo.length]),
    K = () => {
      const U = E.current;
      U &&
        ((U.yaw = 1),
        (U.pitch = 0.25),
        (U.distance = 7.5),
        (U.fov = 48),
        (U.projection = "perspective"));
    };
  return (
    dt.useEffect(() => {
      const U = (Y) => {
        if (Y.target?.tagName !== "INPUT") {
          if (
            (Y.key === "Escape" && (g("showPresets", !1), et(!1)),
            Y.ctrlKey && (Y.key === "ArrowLeft" || Y.key === "ArrowRight"))
          ) {
            Y.preventDefault();
            const J = Sa.findIndex((mt) => mt.name === h.name),
              W = Math.min(
                Sa.length - 1,
                Math.max(
                  0,
                  (J < 0 ? 0 : J) + (Y.key === "ArrowRight" ? 1 : -1),
                ),
              );
            S(Sa[W]);
          }
          Y.key === "h" && yt();
        }
      };
      return (
        window.addEventListener("keydown", U),
        () => window.removeEventListener("keydown", U)
      );
    }, [h.name, S, g, j]),
    b.jsxs(b.Fragment, {
      children: [
        b.jsx(ty, {
          open: lt,
          current: h.name,
          onPreset: S,
          onClose: () => g("showPresets", !1),
        }),
        b.jsx(dy, {
          open: V,
          knot: h,
          braidText: f,
          source: o,
          onClose: () => et(!1),
        }),
        b.jsxs("main", {
          className: `ui ${D ? "readable" : ""} ${Q ? "has-diagram" : ""}`,
          children: [
            b.jsxs("div", {
              className: "ui-row ui-row-top",
              children: [
                b.jsx("aside", {
                  className: "controls",
                  children: b.jsxs("div", {
                    className: "subcontrols",
                    children: [
                      b.jsx("button", {
                        type: "button",
                        className: "button",
                        onClick: yt,
                        title: "UI density (H)",
                        children: Bg,
                      }),
                      O
                        ? b.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: () => g("spin", !q),
                            title: q ? "Stop rotation" : "Auto-rotate",
                            children: q ? wg : Hg,
                          })
                        : null,
                      O
                        ? b.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: K,
                            title: "Reset camera",
                            children: Gg,
                          })
                        : null,
                      O
                        ? b.jsx("button", {
                            type: "button",
                            className: `button ${B ? "active" : ""}`,
                            onClick: () => g("showDiagram", !B),
                            title: "Toggle diagram panel",
                            children: Vg,
                          })
                        : null,
                      Z
                        ? b.jsx("button", {
                            type: "button",
                            className: "button",
                            onClick: () => g("readable", !D),
                            title: "Readable controls",
                            children: D ? Lg : qg,
                          })
                        : null,
                    ],
                  }),
                }),
                O
                  ? b.jsx(Cg, {
                      text: f,
                      parse: i,
                      knot: h,
                      source: o,
                      wordStale: m,
                      onChange: N,
                    })
                  : null,
              ],
            }),
            b.jsxs("div", {
              className: "ui-row ui-row-middle",
              children: [
                b.jsx("aside", {
                  className: "controls-full",
                  children: Z
                    ? b.jsxs(b.Fragment, {
                        children: [
                          b.jsxs("div", {
                            className: "control-cluster",
                            children: [
                              b.jsx("span", {
                                className: "cluster-label",
                                children: "VIEW",
                              }),
                              b.jsx("div", {
                                className: "swatches",
                                children: by.map((U, Y) =>
                                  b.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      className: `swatch ${k.join(",") === U.join(",") ? "active" : ""}`,
                                      style: {
                                        background: `rgb(${U.map((J) => Math.round(J * 255)).join(",")})`,
                                      },
                                      onClick: () => g("color", U),
                                      title: "Tube color",
                                    },
                                    Y,
                                  ),
                                ),
                              }),
                            ],
                          }),
                          b.jsxs("div", {
                            className: "control-cluster",
                            children: [
                              b.jsx("span", {
                                className: "cluster-label",
                                children: "RENDER",
                              }),
                              b.jsx(lc, {
                                label: "Ambiance",
                                value: d.ambiance,
                                options: mg.map((U) => ({
                                  value: U,
                                  label: Tu[U]?.label || U,
                                })),
                                onChange: r,
                              }),
                              b.jsx(lc, {
                                label: "Shading",
                                value: d.shading,
                                options: py,
                                onChange: (U) => g("shading", U),
                              }),
                              b.jsx(lc, {
                                label: "Color by",
                                value: d.colorBy ?? "component",
                                options: gy,
                                onChange: (U) => g("colorBy", U),
                              }),
                              b.jsx(lc, {
                                label: "Projection",
                                value: d.projection,
                                options: Sy,
                                onChange: (U) => g("projection", U),
                              }),
                              b.jsx(oe, {
                                label: "FOV",
                                value: d.fov,
                                step: 1,
                                min: 10,
                                max: 120,
                                onChange: (U) => g("fov", U),
                              }),
                              b.jsx(oe, {
                                label: "Supersampling",
                                value: d.supersampling,
                                step: 0.5,
                                min: 1,
                                max: 3,
                                onChange: (U) => g("supersampling", U),
                              }),
                              b.jsx(oe, {
                                label: "Detail",
                                value: d.detail ?? 24,
                                step: 2,
                                min: 6,
                                max: 64,
                                onChange: (U) => g("detail", Math.round(U)),
                              }),
                            ],
                          }),
                        ],
                      })
                    : null,
                }),
                Z
                  ? b.jsxs("aside", {
                      className: "controls-side",
                      children: [
                        b.jsxs("div", {
                          className: "control-cluster",
                          children: [
                            b.jsx("span", {
                              className: "cluster-label",
                              children: "LIGHT",
                            }),
                            b.jsx(oe, {
                              label: "Ambient",
                              value: d.ambient,
                              step: 0.05,
                              min: 0,
                              max: 1,
                              onChange: (U) => g("ambient", U),
                            }),
                            b.jsx(oe, {
                              label: "Specular",
                              value: d.specular,
                              step: 0.05,
                              min: 0,
                              max: 1.5,
                              onChange: (U) => g("specular", U),
                            }),
                            b.jsx(oe, {
                              label: "Shininess",
                              value: d.shininess,
                              step: 1,
                              min: 1,
                              max: 128,
                              onChange: (U) => g("shininess", U),
                            }),
                            b.jsx(oe, {
                              label: "Metalness",
                              value: d.metalness ?? 0,
                              step: 0.05,
                              min: 0,
                              max: 1,
                              onChange: (U) => g("metalness", U),
                            }),
                            b.jsx(oe, {
                              label: "Roughness",
                              value: d.roughness ?? 0.85,
                              step: 0.05,
                              min: 0.05,
                              max: 1,
                              onChange: (U) => g("roughness", U),
                            }),
                            b.jsx(wm, {
                              label: "Wireframe",
                              name: "wireframe",
                              value: d.wireframe,
                              onChange: g,
                            }),
                          ],
                        }),
                        b.jsxs("div", {
                          className: "control-cluster",
                          children: [
                            b.jsx("span", {
                              className: "cluster-label",
                              children: "BLOOM",
                            }),
                            b.jsx(wm, {
                              label: "Bloom",
                              name: "bloom",
                              value: d.bloom,
                              onChange: g,
                            }),
                            b.jsx(oe, {
                              label: "Strength",
                              value: d.glowStrength ?? 1,
                              step: 0.1,
                              min: 0,
                              max: 3,
                              onChange: (U) => g("glowStrength", U),
                            }),
                            b.jsx(oe, {
                              label: "Threshold",
                              value: d.glowThreshold ?? 0.8,
                              step: 0.05,
                              min: 0,
                              max: 2,
                              onChange: (U) => g("glowThreshold", U),
                            }),
                            b.jsx(oe, {
                              label: "Blur",
                              value: d.glowBlur ?? 2,
                              step: 0.5,
                              min: 0,
                              max: 8,
                              onChange: (U) => g("glowBlur", U),
                            }),
                            b.jsx(oe, {
                              label: "Exposure",
                              value: d.exposure ?? 1,
                              step: 0.05,
                              min: 0.2,
                              max: 3,
                              onChange: (U) => g("exposure", U),
                            }),
                          ],
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            b.jsxs("div", {
              className: "ui-row ui-row-bottom",
              children: [
                O
                  ? b.jsx("button", {
                      type: "button",
                      className: "preset-button button",
                      onClick: () => g("showPresets", !0),
                      title: "Knot library",
                      children: Yg,
                    })
                  : null,
                O
                  ? b.jsx("button", {
                      type: "button",
                      className: "preset-button button props-button",
                      onClick: () => et(!0),
                      title: "Knot properties",
                      children: Kg,
                    })
                  : null,
                O
                  ? b.jsxs("div", {
                      className: "status",
                      children: [
                        h.name,
                        " · ",
                        h.strands,
                        " ",
                        h.strands === 1 ? "strand" : "strands",
                        ot !== h.strands
                          ? b.jsxs(b.Fragment, {
                              children: [
                                " · ",
                                ot,
                                " ",
                                ot === 1 ? "component" : "components",
                              ],
                            })
                          : null,
                        " ",
                        "· ",
                        h.crossingsCount,
                        " ",
                        h.crossingsCount === 1 ? "crossing" : "crossings",
                        b.jsx("span", {
                          className: "status-hint",
                          children:
                            "drag to rotate · scroll to zoom · click crossings to flip",
                        }),
                      ],
                    })
                  : null,
                Z && O
                  ? b.jsx("div", {
                      className: "bottom-controls",
                      children: b.jsxs("div", {
                        className: "control-cluster",
                        children: [
                          b.jsx("span", {
                            className: "cluster-label",
                            children: "GEOMETRY",
                          }),
                          b.jsx(oe, {
                            label: "Lift",
                            value: tt,
                            step: 0.05,
                            min: 0,
                            max: 1.5,
                            onChange: (U) => g("height", U),
                          }),
                          b.jsx(oe, {
                            label: "Tube",
                            value: X,
                            step: 0.01,
                            min: 0.02,
                            max: 0.3,
                            onChange: (U) => g("radius", U),
                          }),
                          b.jsx(oe, {
                            label: "Lift Anim",
                            value: d.liftAnim || 0,
                            step: 0.1,
                            min: 0,
                            max: 3,
                            onChange: (U) => g("liftAnim", U),
                          }),
                          b.jsx(oe, {
                            label: "Wave Scale",
                            value: d.liftSpeed ?? 0.5,
                            step: 0.05,
                            min: 0,
                            max: 2,
                            onChange: (U) => g("liftSpeed", U),
                          }),
                          b.jsx(oe, {
                            label: "Lift Chaos",
                            value: d.liftChaos || 0.1,
                            step: 0.05,
                            min: 0,
                            max: 1,
                            onChange: (U) => g("liftChaos", U),
                          }),
                        ],
                      }),
                    })
                  : null,
                B && O
                  ? b.jsx(Fg, {
                      diagram: h,
                      mode: $,
                      expanded: G,
                      onMode: (U) => g("mode", U),
                      onExpand: () => g("expanded", !G),
                      onHide: () => g("showDiagram", !1),
                      onDraw: _,
                      onFlip: y,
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
const lh = Math.PI * 2,
  Ey = (f) => f - Math.floor(f),
  Ay = (f) => Ey(Math.sin(f * 91.7) * 47453.7) * lh,
  Ny = 7,
  xy = (f, i) => Math.exp(-0.5 * ((f - i) / 1.1) ** 2);
function My(
  f,
  {
    height: i = 0.45,
    time: h = 0,
    waveScale: o = 1,
    animChaos: m = 0,
    sampleStep: d = 0.1,
  } = {},
) {
  const N = [];
  for (let D = 0; D < f.components.length; D++) {
    const q = f.components[D].points;
    if (q.length < 3) continue;
    const B = f.components[D].display ?? q,
      G = Fm(B, d),
      $ = tn(G, !0),
      tt = $.at(-1),
      X = f.crossings.filter((lt) => lt.over.comp === D || lt.under.comp === D),
      k = G.map(([lt, Z], O) => {
        const Q = $[O];
        let V = 0;
        for (const et of X)
          for (const [ot, yt] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const K = et[ot];
            if (K.comp !== D) continue;
            const U = Math.abs(Q - K.arc),
              Y = Math.min(U, tt - U),
              J = Math.exp(-0.5 * (Y / 0.46) ** 2);
            V += yt * i * J;
          }
        if (m > 0) {
          const et = (Q / tt) * lh,
            ot = 1 + o * 2.5;
          let yt = 0,
            K = 0;
          for (let U = 1; U <= Ny; U++) {
            const Y = xy(U, ot);
            if (Y < 0.01) continue;
            const J = U * et + Ay(U),
              W = U * 1.9 * h;
            ((yt +=
              Y * (0.65 * Math.sin(J) * Math.cos(W) + 0.35 * Math.sin(J - W))),
              (K += Y));
          }
          V += (yt / (K || 1)) * m * i;
        }
        return [lt, Z, V];
      });
    N.push(Jm(k, 0.35, 6));
  }
  const S = N.flat();
  if (!S.length) return N;
  const _ = [1 / 0, 1 / 0, 1 / 0],
    y = [-1 / 0, -1 / 0, -1 / 0];
  for (const D of S)
    for (let q = 0; q < 3; q++)
      ((_[q] = Math.min(_[q], D[q])), (y[q] = Math.max(y[q], D[q])));
  const r = _.map((D, q) => (D + y[q]) / 2),
    j = 3.4 / Math.max(...y.map((D, q) => D - _[q]), 0.001);
  return N.map((D) => D.map((q) => q.map((B, G) => (B - r[G]) * j)));
}
const xn = (f, i) => [
    f[1] * i[2] - f[2] * i[1],
    f[2] * i[0] - f[0] * i[2],
    f[0] * i[1] - f[1] * i[0],
  ],
  Pl = (f, i) => f[0] * i[0] + f[1] * i[1] + f[2] * i[2],
  nc = (f) => {
    const i = Math.hypot(f[0], f[1], f[2]) || 1;
    return [f[0] / i, f[1] / i, f[2] / i];
  },
  Km = (f, i, h) => {
    const o = Math.cos(h),
      m = Math.sin(h),
      d = xn(i, f),
      g = Pl(i, f) * (1 - o);
    return [
      f[0] * o + d[0] * m + i[0] * g,
      f[1] * o + d[1] * m + i[1] * g,
      f[2] * o + d[2] * m + i[2] * g,
    ];
  };
function _y(f, i = 0.09, h = 14, o = null) {
  const m = [],
    d = [],
    g = [],
    N = [],
    S = [];
  let _ = 0;
  for (let y = 0; y < f.length; y++) {
    const r = f[y],
      E = r.length;
    if (E < 3) continue;
    const j = o?.[y] ?? null,
      D = r.map((O, Q) =>
        nc([
          r[(Q + 1) % E][0] - r[(Q - 1 + E) % E][0],
          r[(Q + 1) % E][1] - r[(Q - 1 + E) % E][1],
          r[(Q + 1) % E][2] - r[(Q - 1 + E) % E][2],
        ]),
      ),
      q = (O, Q, V) => {
        const et = xn(D[Q], D[V]),
          ot = Math.hypot(...et);
        if (ot > 1e-8) {
          const K = Math.acos(Math.max(-1, Math.min(1, Pl(D[Q], D[V]))));
          O = Km(
            O,
            et.map((U) => U / ot),
            K,
          );
        }
        const yt = Pl(O, D[V]);
        return nc([
          O[0] - D[V][0] * yt,
          O[1] - D[V][1] * yt,
          O[2] - D[V][2] * yt,
        ]);
      },
      B = xn(D[0], [0, 0, 1]),
      G = nc(Math.hypot(...B) > 0.1 ? B : xn(D[0], [0, 1, 0]));
    let $ = G;
    for (let O = 1; O < E; O++) $ = q($, O - 1, O);
    const tt = D[0];
    let X = q($, E - 1, 0);
    const k = Math.atan2(Pl(xn(X, G), tt), Pl(X, G)),
      lt = [[G.slice(), xn(D[0], G)]];
    let Z = G;
    for (let O = 1; O < E; O++)
      ((Z = q(Z, O - 1, O)),
        (Z = Km(Z, D[O], k / E)),
        (Z = nc([
          Z[0] - D[O][0] * Pl(Z, D[O]),
          Z[1] - D[O][1] * Pl(Z, D[O]),
          Z[2] - D[O][2] * Pl(Z, D[O]),
        ])),
        lt.push([Z.slice(), xn(D[O], Z)]));
    for (let O = 0; O < E; O++) {
      const Q = r[O],
        [V, et] = lt[O],
        ot = j?.[O];
      for (let yt = 0; yt < h; yt++) {
        const K = (yt / h) * Math.PI * 2,
          U = V[0] * Math.cos(K) + et[0] * Math.sin(K),
          Y = V[1] * Math.cos(K) + et[1] * Math.sin(K),
          J = V[2] * Math.cos(K) + et[2] * Math.sin(K);
        (m.push(Q[0] + U * i, Q[1] + Y * i, Q[2] + J * i),
          d.push(U, Y, J),
          o && g.push(ot ? ot[0] : 1, ot ? ot[1] : 1, ot ? ot[2] : 1));
      }
    }
    for (let O = 0; O < E; O++) {
      const Q = (O + 1) % E;
      for (let V = 0; V < h; V++) {
        const et = (V + 1) % h,
          ot = _ + O * h + V,
          yt = _ + O * h + et,
          K = _ + Q * h + V,
          U = _ + Q * h + et;
        (N.push(ot, K, yt, yt, K, U), V % 3 !== 0 && S.push(ot, yt, yt, K));
      }
    }
    _ += E * h;
  }
  return {
    positions: new Float32Array(m),
    normals: new Float32Array(d),
    indices: new Uint32Array(N),
    wireIndices: new Uint32Array(S),
    colors: o ? new Float32Array(g) : null,
  };
}
const Io = "1 1 1",
  zy = {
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
  Ry = (f) =>
    btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(f)))),
  nh = (f) =>
    JSON.parse(
      new TextDecoder().decode(
        Uint8Array.from(atob(f), (i) => i.charCodeAt(0)),
      ),
    );
function ah(f, i) {
  !i ||
    !("glow" in i) ||
    ((f.bloom = f.bloom !== !1 && i.glow !== !1), delete f.glow);
}
function Cy() {
  let f = {};
  try {
    window.location.hash && (f = nh(window.location.hash.slice(1)));
  } catch (m) {
    console.warn("Ignoring invalid link state", m);
  }
  const i = typeof f.b == "string" ? f.b : Io,
    h = Mn(i),
    o = { ...zy, ...(f.o ?? {}) };
  return (
    (o.showPresets = !1),
    ah(o, f.o),
    {
      braid: h.state === "ok" ? i : Io,
      diagram: Su(h.state === "ok" ? h.tokens : Mn(Io).tokens),
      options: o,
    }
  );
}
function Oy() {
  const [f] = dt.useState(Cy),
    [i, h] = dt.useState(f.braid),
    [o, m] = dt.useState(f.diagram),
    [d, g] = dt.useState("preset"),
    [N, S] = dt.useState(f.options),
    _ = dt.useRef(null),
    y = dt.useMemo(() => Mn(i), [i]),
    r = dt.useRef(0),
    [E, j] = dt.useState(0);
  dt.useEffect(() => {
    if (!N.liftAnim) return;
    let O = performance.now(),
      Q;
    const V = (et) => {
      const ot = Math.min(0.1, (et - O) * 0.001);
      ((O = et),
        (r.current += ot * N.liftAnim),
        j(r.current),
        (Q = requestAnimationFrame(V)));
    };
    return ((Q = requestAnimationFrame(V)), () => cancelAnimationFrame(Q));
  }, [N.liftAnim]);
  const D = N.detail ?? 24,
    q = 2.4 / D,
    B = dt.useMemo(
      () =>
        My(o, {
          height: N.height,
          time: E,
          waveScale: N.liftSpeed ?? 1,
          animChaos: N.liftChaos ?? 0,
          sampleStep: q,
        }),
      [o, N.height, E, N.liftSpeed, N.liftChaos, q],
    ),
    G = dt.useMemo(() => {
      const O = yy(o, { colorBy: N.colorBy, color: N.color, sampleStep: q });
      return _y(B, N.radius, D, O);
    }, [B, o, N.radius, N.colorBy, N.color, D, q]),
    $ = dt.useMemo(() => {
      if (d === "draw" || y.state !== "ok") return !1;
      const O = Su(y.tokens),
        Q = o.crossings;
      return Q.length !== O.crossings.length
        ? !0
        : Q.some(
            (V, et) =>
              V.over.pointIndex !== O.crossings[et].over.pointIndex ||
              V.under.pointIndex !== O.crossings[et].under.pointIndex,
          );
    }, [o, d, y]),
    tt = dt.useCallback((O, Q) => {
      S((V) => (V[O] === Q ? V : { ...V, [O]: Q }));
    }, []),
    X = dt.useCallback((O) => {
      h(O);
      const Q = Mn(O);
      Q.state === "ok" &&
        (m(Su(Q.tokens)), g("braid"), S((V) => ({ ...V, mode: "view" })));
    }, []),
    k = dt.useCallback((O) => {
      h(O.braid);
      const Q = Mn(O.braid).tokens;
      (m(Su(Q, O.name)),
        g("preset"),
        S((V) => ({ ...V, showPresets: !1, mode: "view" })));
    }, []),
    lt = dt.useCallback((O) => {
      (m(O), g("draw"));
    }, []),
    Z = dt.useCallback((O) => {
      m((Q) => ({
        ...Q,
        crossings: Q.crossings.map((V, et) =>
          et === O ? { ...V, over: V.under, under: V.over } : V,
        ),
      }));
    }, []);
  return (
    dt.useEffect(() => {
      const O = { b: i, o: { ...N, showPresets: !1 } };
      try {
        window.history.replaceState(null, "", `#${Ry(O)}`);
      } catch (Q) {
        console.warn("Could not save link state", Q);
      }
    }, [i, N]),
    dt.useEffect(() => {
      const O = () => {
        try {
          if (!window.location.hash) return;
          const Q = nh(window.location.hash.slice(1));
          (typeof Q.b == "string" && X(Q.b),
            Q.o &&
              S((V) => {
                const et = { ...V, ...Q.o, showPresets: !1 };
                return (ah(et, Q.o), et);
              }));
        } catch (Q) {
          console.warn("Could not restore link state", Q);
        }
      };
      return (
        window.addEventListener("popstate", O),
        () => window.removeEventListener("popstate", O)
      );
    }, [X]),
    b.jsxs(b.Fragment, {
      children: [
        b.jsx(Rg, { mesh: G, spin: N.spin, options: N, cameraRef: _ }),
        b.jsx(Ty, {
          braidText: i,
          parse: y,
          knot: o,
          source: d,
          wordStale: $,
          options: N,
          setOption: tt,
          onBraidChange: X,
          onPreset: k,
          onDraw: lt,
          onFlip: Z,
          onAmbiance: (O) => {
            const Q = Tu[O];
            Q &&
              S((V) => ({
                ...V,
                ...Q,
                ambiance: O,
                supersampling: V.supersampling,
              }));
          },
          cameraRef: _,
        }),
      ],
    })
  );
}
dg.createRoot(document.getElementById("root")).render(b.jsx(Oy, {}));
