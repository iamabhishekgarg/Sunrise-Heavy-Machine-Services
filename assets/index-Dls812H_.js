(function () {
  const T = document.createElement("link").relList;
  if (T && T.supports && T.supports("modulepreload")) return;
  for (const _ of document.querySelectorAll('link[rel="modulepreload"]')) h(_);
  new MutationObserver((_) => {
    for (const M of _)
      if (M.type === "childList")
        for (const F of M.addedNodes)
          F.tagName === "LINK" && F.rel === "modulepreload" && h(F);
  }).observe(document, { childList: !0, subtree: !0 });
  function C(_) {
    const M = {};
    return (
      _.integrity && (M.integrity = _.integrity),
      _.referrerPolicy && (M.referrerPolicy = _.referrerPolicy),
      _.crossOrigin === "use-credentials"
        ? (M.credentials = "include")
        : _.crossOrigin === "anonymous"
          ? (M.credentials = "omit")
          : (M.credentials = "same-origin"),
      M
    );
  }
  function h(_) {
    if (_.ep) return;
    _.ep = !0;
    const M = C(_);
    fetch(_.href, M);
  }
})();
var is = { exports: {} },
  zn = {};
var pr;
function u1() {
  if (pr) return zn;
  pr = 1;
  var b = Symbol.for("react.transitional.element"),
    T = Symbol.for("react.fragment");
  function C(h, _, M) {
    var F = null;
    if (
      (M !== void 0 && (F = "" + M),
      _.key !== void 0 && (F = "" + _.key),
      "key" in _)
    ) {
      M = {};
      for (var W in _) W !== "key" && (M[W] = _[W]);
    } else M = _;
    return (
      (_ = M.ref),
      { $$typeof: b, type: h, key: F, ref: _ !== void 0 ? _ : null, props: M }
    );
  }
  return ((zn.Fragment = T), (zn.jsx = C), (zn.jsxs = C), zn);
}
var gr;
function c1() {
  return (gr || ((gr = 1), (is.exports = u1())), is.exports);
}
var s = c1(),
  ss = { exports: {} },
  G = {};
var xr;
function i1() {
  if (xr) return G;
  xr = 1;
  var b = Symbol.for("react.transitional.element"),
    T = Symbol.for("react.portal"),
    C = Symbol.for("react.fragment"),
    h = Symbol.for("react.strict_mode"),
    _ = Symbol.for("react.profiler"),
    M = Symbol.for("react.consumer"),
    F = Symbol.for("react.context"),
    W = Symbol.for("react.forward_ref"),
    H = Symbol.for("react.suspense"),
    N = Symbol.for("react.memo"),
    I = Symbol.for("react.lazy"),
    q = Symbol.for("react.activity"),
    ht = Symbol.iterator;
  function kt(r) {
    return r === null || typeof r != "object"
      ? null
      : ((r = (ht && r[ht]) || r["@@iterator"]),
        typeof r == "function" ? r : null);
  }
  var Gt = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Bt = Object.assign,
    Ol = {};
  function Wt(r, A, j) {
    ((this.props = r),
      (this.context = A),
      (this.refs = Ol),
      (this.updater = j || Gt));
  }
  ((Wt.prototype.isReactComponent = {}),
    (Wt.prototype.setState = function (r, A) {
      if (typeof r != "object" && typeof r != "function" && r != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, r, A, "setState");
    }),
    (Wt.prototype.forceUpdate = function (r) {
      this.updater.enqueueForceUpdate(this, r, "forceUpdate");
    }));
  function Wl() {}
  Wl.prototype = Wt.prototype;
  function Dt(r, A, j) {
    ((this.props = r),
      (this.context = A),
      (this.refs = Ol),
      (this.updater = j || Gt));
  }
  var sl = (Dt.prototype = new Wl());
  ((sl.constructor = Dt), Bt(sl, Wt.prototype), (sl.isPureReactComponent = !0));
  var Nl = Array.isArray;
  function Qt() {}
  var $ = { H: null, A: null, T: null, S: null },
    Xt = Object.prototype.hasOwnProperty;
  function Tl(r, A, j) {
    var D = j.ref;
    return {
      $$typeof: b,
      type: r,
      key: A,
      ref: D !== void 0 ? D : null,
      props: j,
    };
  }
  function Ve(r, A) {
    return Tl(r.type, A, r.props);
  }
  function El(r) {
    return typeof r == "object" && r !== null && r.$$typeof === b;
  }
  function Zt(r) {
    var A = { "=": "=0", ":": "=2" };
    return (
      "$" +
      r.replace(/[=:]/g, function (j) {
        return A[j];
      })
    );
  }
  var Ae = /\/+/g;
  function Dl(r, A) {
    return typeof r == "object" && r !== null && r.key != null
      ? Zt("" + r.key)
      : A.toString(36);
  }
  function Sl(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (
          (typeof r.status == "string"
            ? r.then(Qt, Qt)
            : ((r.status = "pending"),
              r.then(
                function (A) {
                  r.status === "pending" &&
                    ((r.status = "fulfilled"), (r.value = A));
                },
                function (A) {
                  r.status === "pending" &&
                    ((r.status = "rejected"), (r.reason = A));
                },
              )),
          r.status)
        ) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function x(r, A, j, D, Q) {
    var V = typeof r;
    (V === "undefined" || V === "boolean") && (r = null);
    var et = !1;
    if (r === null) et = !0;
    else
      switch (V) {
        case "bigint":
        case "string":
        case "number":
          et = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case b:
            case T:
              et = !0;
              break;
            case I:
              return ((et = r._init), x(et(r._payload), A, j, D, Q));
          }
      }
    if (et)
      return (
        (Q = Q(r)),
        (et = D === "" ? "." + Dl(r, 0) : D),
        Nl(Q)
          ? ((j = ""),
            et != null && (j = et.replace(Ae, "$&/") + "/"),
            x(Q, A, j, "", function (_a) {
              return _a;
            }))
          : Q != null &&
            (El(Q) &&
              (Q = Ve(
                Q,
                j +
                  (Q.key == null || (r && r.key === Q.key)
                    ? ""
                    : ("" + Q.key).replace(Ae, "$&/") + "/") +
                  et,
              )),
            A.push(Q)),
        1
      );
    et = 0;
    var Rt = D === "" ? "." : D + ":";
    if (Nl(r))
      for (var pt = 0; pt < r.length; pt++)
        ((D = r[pt]), (V = Rt + Dl(D, pt)), (et += x(D, A, j, V, Q)));
    else if (((pt = kt(r)), typeof pt == "function"))
      for (r = pt.call(r), pt = 0; !(D = r.next()).done; )
        ((D = D.value), (V = Rt + Dl(D, pt++)), (et += x(D, A, j, V, Q)));
    else if (V === "object") {
      if (typeof r.then == "function") return x(Sl(r), A, j, D, Q);
      throw (
        (A = String(r)),
        Error(
          "Objects are not valid as a React child (found: " +
            (A === "[object Object]"
              ? "object with keys {" + Object.keys(r).join(", ") + "}"
              : A) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return et;
  }
  function E(r, A, j) {
    if (r == null) return r;
    var D = [],
      Q = 0;
    return (
      x(r, D, "", "", function (V) {
        return A.call(j, V, Q++);
      }),
      D
    );
  }
  function Y(r) {
    if (r._status === -1) {
      var A = r._result;
      ((A = A()),
        A.then(
          function (j) {
            (r._status === 0 || r._status === -1) &&
              ((r._status = 1), (r._result = j));
          },
          function (j) {
            (r._status === 0 || r._status === -1) &&
              ((r._status = 2), (r._result = j));
          },
        ),
        r._status === -1 && ((r._status = 0), (r._result = A)));
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var ut =
      typeof reportError == "function"
        ? reportError
        : function (r) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var A = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof r == "object" &&
                  r !== null &&
                  typeof r.message == "string"
                    ? String(r.message)
                    : String(r),
                error: r,
              });
              if (!window.dispatchEvent(A)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", r);
              return;
            }
            console.error(r);
          },
    ft = {
      map: E,
      forEach: function (r, A, j) {
        E(
          r,
          function () {
            A.apply(this, arguments);
          },
          j,
        );
      },
      count: function (r) {
        var A = 0;
        return (
          E(r, function () {
            A++;
          }),
          A
        );
      },
      toArray: function (r) {
        return (
          E(r, function (A) {
            return A;
          }) || []
        );
      },
      only: function (r) {
        if (!El(r))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return r;
      },
    };
  return (
    (G.Activity = q),
    (G.Children = ft),
    (G.Component = Wt),
    (G.Fragment = C),
    (G.Profiler = _),
    (G.PureComponent = Dt),
    (G.StrictMode = h),
    (G.Suspense = H),
    (G.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $),
    (G.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (r) {
        return $.H.useMemoCache(r);
      },
    }),
    (G.cache = function (r) {
      return function () {
        return r.apply(null, arguments);
      };
    }),
    (G.cacheSignal = function () {
      return null;
    }),
    (G.cloneElement = function (r, A, j) {
      if (r == null)
        throw Error(
          "The argument must be a React element, but you passed " + r + ".",
        );
      var D = Bt({}, r.props),
        Q = r.key;
      if (A != null)
        for (V in (A.key !== void 0 && (Q = "" + A.key), A))
          !Xt.call(A, V) ||
            V === "key" ||
            V === "__self" ||
            V === "__source" ||
            (V === "ref" && A.ref === void 0) ||
            (D[V] = A[V]);
      var V = arguments.length - 2;
      if (V === 1) D.children = j;
      else if (1 < V) {
        for (var et = Array(V), Rt = 0; Rt < V; Rt++)
          et[Rt] = arguments[Rt + 2];
        D.children = et;
      }
      return Tl(r.type, Q, D);
    }),
    (G.createContext = function (r) {
      return (
        (r = {
          $$typeof: F,
          _currentValue: r,
          _currentValue2: r,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (r.Provider = r),
        (r.Consumer = { $$typeof: M, _context: r }),
        r
      );
    }),
    (G.createElement = function (r, A, j) {
      var D,
        Q = {},
        V = null;
      if (A != null)
        for (D in (A.key !== void 0 && (V = "" + A.key), A))
          Xt.call(A, D) &&
            D !== "key" &&
            D !== "__self" &&
            D !== "__source" &&
            (Q[D] = A[D]);
      var et = arguments.length - 2;
      if (et === 1) Q.children = j;
      else if (1 < et) {
        for (var Rt = Array(et), pt = 0; pt < et; pt++)
          Rt[pt] = arguments[pt + 2];
        Q.children = Rt;
      }
      if (r && r.defaultProps)
        for (D in ((et = r.defaultProps), et))
          Q[D] === void 0 && (Q[D] = et[D]);
      return Tl(r, V, Q);
    }),
    (G.createRef = function () {
      return { current: null };
    }),
    (G.forwardRef = function (r) {
      return { $$typeof: W, render: r };
    }),
    (G.isValidElement = El),
    (G.lazy = function (r) {
      return { $$typeof: I, _payload: { _status: -1, _result: r }, _init: Y };
    }),
    (G.memo = function (r, A) {
      return { $$typeof: N, type: r, compare: A === void 0 ? null : A };
    }),
    (G.startTransition = function (r) {
      var A = $.T,
        j = {};
      $.T = j;
      try {
        var D = r(),
          Q = $.S;
        (Q !== null && Q(j, D),
          typeof D == "object" &&
            D !== null &&
            typeof D.then == "function" &&
            D.then(Qt, ut));
      } catch (V) {
        ut(V);
      } finally {
        (A !== null && j.types !== null && (A.types = j.types), ($.T = A));
      }
    }),
    (G.unstable_useCacheRefresh = function () {
      return $.H.useCacheRefresh();
    }),
    (G.use = function (r) {
      return $.H.use(r);
    }),
    (G.useActionState = function (r, A, j) {
      return $.H.useActionState(r, A, j);
    }),
    (G.useCallback = function (r, A) {
      return $.H.useCallback(r, A);
    }),
    (G.useContext = function (r) {
      return $.H.useContext(r);
    }),
    (G.useDebugValue = function () {}),
    (G.useDeferredValue = function (r, A) {
      return $.H.useDeferredValue(r, A);
    }),
    (G.useEffect = function (r, A) {
      return $.H.useEffect(r, A);
    }),
    (G.useEffectEvent = function (r) {
      return $.H.useEffectEvent(r);
    }),
    (G.useId = function () {
      return $.H.useId();
    }),
    (G.useImperativeHandle = function (r, A, j) {
      return $.H.useImperativeHandle(r, A, j);
    }),
    (G.useInsertionEffect = function (r, A) {
      return $.H.useInsertionEffect(r, A);
    }),
    (G.useLayoutEffect = function (r, A) {
      return $.H.useLayoutEffect(r, A);
    }),
    (G.useMemo = function (r, A) {
      return $.H.useMemo(r, A);
    }),
    (G.useOptimistic = function (r, A) {
      return $.H.useOptimistic(r, A);
    }),
    (G.useReducer = function (r, A, j) {
      return $.H.useReducer(r, A, j);
    }),
    (G.useRef = function (r) {
      return $.H.useRef(r);
    }),
    (G.useState = function (r) {
      return $.H.useState(r);
    }),
    (G.useSyncExternalStore = function (r, A, j) {
      return $.H.useSyncExternalStore(r, A, j);
    }),
    (G.useTransition = function () {
      return $.H.useTransition();
    }),
    (G.version = "19.2.3"),
    G
  );
}
var Sr;
function hs() {
  return (Sr || ((Sr = 1), (ss.exports = i1())), ss.exports);
}
var Ht = hs(),
  fs = { exports: {} },
  An = {},
  os = { exports: {} },
  rs = {};
var br;
function s1() {
  return (
    br ||
      ((br = 1),
      (function (b) {
        function T(x, E) {
          var Y = x.length;
          x.push(E);
          t: for (; 0 < Y; ) {
            var ut = (Y - 1) >>> 1,
              ft = x[ut];
            if (0 < _(ft, E)) ((x[ut] = E), (x[Y] = ft), (Y = ut));
            else break t;
          }
        }
        function C(x) {
          return x.length === 0 ? null : x[0];
        }
        function h(x) {
          if (x.length === 0) return null;
          var E = x[0],
            Y = x.pop();
          if (Y !== E) {
            x[0] = Y;
            t: for (var ut = 0, ft = x.length, r = ft >>> 1; ut < r; ) {
              var A = 2 * (ut + 1) - 1,
                j = x[A],
                D = A + 1,
                Q = x[D];
              if (0 > _(j, Y))
                D < ft && 0 > _(Q, j)
                  ? ((x[ut] = Q), (x[D] = Y), (ut = D))
                  : ((x[ut] = j), (x[A] = Y), (ut = A));
              else if (D < ft && 0 > _(Q, Y))
                ((x[ut] = Q), (x[D] = Y), (ut = D));
              else break t;
            }
          }
          return E;
        }
        function _(x, E) {
          var Y = x.sortIndex - E.sortIndex;
          return Y !== 0 ? Y : x.id - E.id;
        }
        if (
          ((b.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var M = performance;
          b.unstable_now = function () {
            return M.now();
          };
        } else {
          var F = Date,
            W = F.now();
          b.unstable_now = function () {
            return F.now() - W;
          };
        }
        var H = [],
          N = [],
          I = 1,
          q = null,
          ht = 3,
          kt = !1,
          Gt = !1,
          Bt = !1,
          Ol = !1,
          Wt = typeof setTimeout == "function" ? setTimeout : null,
          Wl = typeof clearTimeout == "function" ? clearTimeout : null,
          Dt = typeof setImmediate < "u" ? setImmediate : null;
        function sl(x) {
          for (var E = C(N); E !== null; ) {
            if (E.callback === null) h(N);
            else if (E.startTime <= x)
              (h(N), (E.sortIndex = E.expirationTime), T(H, E));
            else break;
            E = C(N);
          }
        }
        function Nl(x) {
          if (((Bt = !1), sl(x), !Gt))
            if (C(H) !== null) ((Gt = !0), Qt || ((Qt = !0), Zt()));
            else {
              var E = C(N);
              E !== null && Sl(Nl, E.startTime - x);
            }
        }
        var Qt = !1,
          $ = -1,
          Xt = 5,
          Tl = -1;
        function Ve() {
          return Ol ? !0 : !(b.unstable_now() - Tl < Xt);
        }
        function El() {
          if (((Ol = !1), Qt)) {
            var x = b.unstable_now();
            Tl = x;
            var E = !0;
            try {
              t: {
                ((Gt = !1), Bt && ((Bt = !1), Wl($), ($ = -1)), (kt = !0));
                var Y = ht;
                try {
                  l: {
                    for (
                      sl(x), q = C(H);
                      q !== null && !(q.expirationTime > x && Ve());
                    ) {
                      var ut = q.callback;
                      if (typeof ut == "function") {
                        ((q.callback = null), (ht = q.priorityLevel));
                        var ft = ut(q.expirationTime <= x);
                        if (((x = b.unstable_now()), typeof ft == "function")) {
                          ((q.callback = ft), sl(x), (E = !0));
                          break l;
                        }
                        (q === C(H) && h(H), sl(x));
                      } else h(H);
                      q = C(H);
                    }
                    if (q !== null) E = !0;
                    else {
                      var r = C(N);
                      (r !== null && Sl(Nl, r.startTime - x), (E = !1));
                    }
                  }
                  break t;
                } finally {
                  ((q = null), (ht = Y), (kt = !1));
                }
                E = void 0;
              }
            } finally {
              E ? Zt() : (Qt = !1);
            }
          }
        }
        var Zt;
        if (typeof Dt == "function")
          Zt = function () {
            Dt(El);
          };
        else if (typeof MessageChannel < "u") {
          var Ae = new MessageChannel(),
            Dl = Ae.port2;
          ((Ae.port1.onmessage = El),
            (Zt = function () {
              Dl.postMessage(null);
            }));
        } else
          Zt = function () {
            Wt(El, 0);
          };
        function Sl(x, E) {
          $ = Wt(function () {
            x(b.unstable_now());
          }, E);
        }
        ((b.unstable_IdlePriority = 5),
          (b.unstable_ImmediatePriority = 1),
          (b.unstable_LowPriority = 4),
          (b.unstable_NormalPriority = 3),
          (b.unstable_Profiling = null),
          (b.unstable_UserBlockingPriority = 2),
          (b.unstable_cancelCallback = function (x) {
            x.callback = null;
          }),
          (b.unstable_forceFrameRate = function (x) {
            0 > x || 125 < x
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Xt = 0 < x ? Math.floor(1e3 / x) : 5);
          }),
          (b.unstable_getCurrentPriorityLevel = function () {
            return ht;
          }),
          (b.unstable_next = function (x) {
            switch (ht) {
              case 1:
              case 2:
              case 3:
                var E = 3;
                break;
              default:
                E = ht;
            }
            var Y = ht;
            ht = E;
            try {
              return x();
            } finally {
              ht = Y;
            }
          }),
          (b.unstable_requestPaint = function () {
            Ol = !0;
          }),
          (b.unstable_runWithPriority = function (x, E) {
            switch (x) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                x = 3;
            }
            var Y = ht;
            ht = x;
            try {
              return E();
            } finally {
              ht = Y;
            }
          }),
          (b.unstable_scheduleCallback = function (x, E, Y) {
            var ut = b.unstable_now();
            switch (
              (typeof Y == "object" && Y !== null
                ? ((Y = Y.delay),
                  (Y = typeof Y == "number" && 0 < Y ? ut + Y : ut))
                : (Y = ut),
              x)
            ) {
              case 1:
                var ft = -1;
                break;
              case 2:
                ft = 250;
                break;
              case 5:
                ft = 1073741823;
                break;
              case 4:
                ft = 1e4;
                break;
              default:
                ft = 5e3;
            }
            return (
              (ft = Y + ft),
              (x = {
                id: I++,
                callback: E,
                priorityLevel: x,
                startTime: Y,
                expirationTime: ft,
                sortIndex: -1,
              }),
              Y > ut
                ? ((x.sortIndex = Y),
                  T(N, x),
                  C(H) === null &&
                    x === C(N) &&
                    (Bt ? (Wl($), ($ = -1)) : (Bt = !0), Sl(Nl, Y - ut)))
                : ((x.sortIndex = ft),
                  T(H, x),
                  Gt || kt || ((Gt = !0), Qt || ((Qt = !0), Zt()))),
              x
            );
          }),
          (b.unstable_shouldYield = Ve),
          (b.unstable_wrapCallback = function (x) {
            var E = ht;
            return function () {
              var Y = ht;
              ht = E;
              try {
                return x.apply(this, arguments);
              } finally {
                ht = Y;
              }
            };
          }));
      })(rs)),
    rs
  );
}
var zr;
function f1() {
  return (zr || ((zr = 1), (os.exports = s1())), os.exports);
}
var ds = { exports: {} },
  Ut = {};
var Ar;
function o1() {
  if (Ar) return Ut;
  Ar = 1;
  var b = hs();
  function T(H) {
    var N = "https://react.dev/errors/" + H;
    if (1 < arguments.length) {
      N += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var I = 2; I < arguments.length; I++)
        N += "&args[]=" + encodeURIComponent(arguments[I]);
    }
    return (
      "Minified React error #" +
      H +
      "; visit " +
      N +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function C() {}
  var h = {
      d: {
        f: C,
        r: function () {
          throw Error(T(522));
        },
        D: C,
        C,
        L: C,
        m: C,
        X: C,
        S: C,
        M: C,
      },
      p: 0,
      findDOMNode: null,
    },
    _ = Symbol.for("react.portal");
  function M(H, N, I) {
    var q =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: q == null ? null : "" + q,
      children: H,
      containerInfo: N,
      implementation: I,
    };
  }
  var F = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function W(H, N) {
    if (H === "font") return "";
    if (typeof N == "string") return N === "use-credentials" ? N : "";
  }
  return (
    (Ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h),
    (Ut.createPortal = function (H, N) {
      var I =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!N || (N.nodeType !== 1 && N.nodeType !== 9 && N.nodeType !== 11))
        throw Error(T(299));
      return M(H, N, null, I);
    }),
    (Ut.flushSync = function (H) {
      var N = F.T,
        I = h.p;
      try {
        if (((F.T = null), (h.p = 2), H)) return H();
      } finally {
        ((F.T = N), (h.p = I), h.d.f());
      }
    }),
    (Ut.preconnect = function (H, N) {
      typeof H == "string" &&
        (N
          ? ((N = N.crossOrigin),
            (N =
              typeof N == "string"
                ? N === "use-credentials"
                  ? N
                  : ""
                : void 0))
          : (N = null),
        h.d.C(H, N));
    }),
    (Ut.prefetchDNS = function (H) {
      typeof H == "string" && h.d.D(H);
    }),
    (Ut.preinit = function (H, N) {
      if (typeof H == "string" && N && typeof N.as == "string") {
        var I = N.as,
          q = W(I, N.crossOrigin),
          ht = typeof N.integrity == "string" ? N.integrity : void 0,
          kt = typeof N.fetchPriority == "string" ? N.fetchPriority : void 0;
        I === "style"
          ? h.d.S(H, typeof N.precedence == "string" ? N.precedence : void 0, {
              crossOrigin: q,
              integrity: ht,
              fetchPriority: kt,
            })
          : I === "script" &&
            h.d.X(H, {
              crossOrigin: q,
              integrity: ht,
              fetchPriority: kt,
              nonce: typeof N.nonce == "string" ? N.nonce : void 0,
            });
      }
    }),
    (Ut.preinitModule = function (H, N) {
      if (typeof H == "string")
        if (typeof N == "object" && N !== null) {
          if (N.as == null || N.as === "script") {
            var I = W(N.as, N.crossOrigin);
            h.d.M(H, {
              crossOrigin: I,
              integrity: typeof N.integrity == "string" ? N.integrity : void 0,
              nonce: typeof N.nonce == "string" ? N.nonce : void 0,
            });
          }
        } else N == null && h.d.M(H);
    }),
    (Ut.preload = function (H, N) {
      if (
        typeof H == "string" &&
        typeof N == "object" &&
        N !== null &&
        typeof N.as == "string"
      ) {
        var I = N.as,
          q = W(I, N.crossOrigin);
        h.d.L(H, I, {
          crossOrigin: q,
          integrity: typeof N.integrity == "string" ? N.integrity : void 0,
          nonce: typeof N.nonce == "string" ? N.nonce : void 0,
          type: typeof N.type == "string" ? N.type : void 0,
          fetchPriority:
            typeof N.fetchPriority == "string" ? N.fetchPriority : void 0,
          referrerPolicy:
            typeof N.referrerPolicy == "string" ? N.referrerPolicy : void 0,
          imageSrcSet:
            typeof N.imageSrcSet == "string" ? N.imageSrcSet : void 0,
          imageSizes: typeof N.imageSizes == "string" ? N.imageSizes : void 0,
          media: typeof N.media == "string" ? N.media : void 0,
        });
      }
    }),
    (Ut.preloadModule = function (H, N) {
      if (typeof H == "string")
        if (N) {
          var I = W(N.as, N.crossOrigin);
          h.d.m(H, {
            as: typeof N.as == "string" && N.as !== "script" ? N.as : void 0,
            crossOrigin: I,
            integrity: typeof N.integrity == "string" ? N.integrity : void 0,
          });
        } else h.d.m(H);
    }),
    (Ut.requestFormReset = function (H) {
      h.d.r(H);
    }),
    (Ut.unstable_batchedUpdates = function (H, N) {
      return H(N);
    }),
    (Ut.useFormState = function (H, N, I) {
      return F.H.useFormState(H, N, I);
    }),
    (Ut.useFormStatus = function () {
      return F.H.useHostTransitionStatus();
    }),
    (Ut.version = "19.2.3"),
    Ut
  );
}
var Nr;
function r1() {
  if (Nr) return ds.exports;
  Nr = 1;
  function b() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (T) {
        console.error(T);
      }
  }
  return (b(), (ds.exports = o1()), ds.exports);
}
var Tr;
function d1() {
  if (Tr) return An;
  Tr = 1;
  var b = f1(),
    T = hs(),
    C = r1();
  function h(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      l +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function _(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function M(t) {
    var l = t,
      e = t;
    if (t.alternate) for (; l.return; ) l = l.return;
    else {
      t = l;
      do ((l = t), (l.flags & 4098) !== 0 && (e = l.return), (t = l.return));
      while (t);
    }
    return l.tag === 3 ? e : null;
  }
  function F(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (
        (l === null && ((t = t.alternate), t !== null && (l = t.memoizedState)),
        l !== null)
      )
        return l.dehydrated;
    }
    return null;
  }
  function W(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (
        (l === null && ((t = t.alternate), t !== null && (l = t.memoizedState)),
        l !== null)
      )
        return l.dehydrated;
    }
    return null;
  }
  function H(t) {
    if (M(t) !== t) throw Error(h(188));
  }
  function N(t) {
    var l = t.alternate;
    if (!l) {
      if (((l = M(t)), l === null)) throw Error(h(188));
      return l !== t ? null : t;
    }
    for (var e = t, a = l; ; ) {
      var n = e.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (((a = n.return), a !== null)) {
          e = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === e) return (H(n), t);
          if (u === a) return (H(n), l);
          u = u.sibling;
        }
        throw Error(h(188));
      }
      if (e.return !== a.return) ((e = n), (a = u));
      else {
        for (var c = !1, i = n.child; i; ) {
          if (i === e) {
            ((c = !0), (e = n), (a = u));
            break;
          }
          if (i === a) {
            ((c = !0), (a = n), (e = u));
            break;
          }
          i = i.sibling;
        }
        if (!c) {
          for (i = u.child; i; ) {
            if (i === e) {
              ((c = !0), (e = u), (a = n));
              break;
            }
            if (i === a) {
              ((c = !0), (a = u), (e = n));
              break;
            }
            i = i.sibling;
          }
          if (!c) throw Error(h(189));
        }
      }
      if (e.alternate !== a) throw Error(h(190));
    }
    if (e.tag !== 3) throw Error(h(188));
    return e.stateNode.current === e ? t : l;
  }
  function I(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((l = I(t)), l !== null)) return l;
      t = t.sibling;
    }
    return null;
  }
  var q = Object.assign,
    ht = Symbol.for("react.element"),
    kt = Symbol.for("react.transitional.element"),
    Gt = Symbol.for("react.portal"),
    Bt = Symbol.for("react.fragment"),
    Ol = Symbol.for("react.strict_mode"),
    Wt = Symbol.for("react.profiler"),
    Wl = Symbol.for("react.consumer"),
    Dt = Symbol.for("react.context"),
    sl = Symbol.for("react.forward_ref"),
    Nl = Symbol.for("react.suspense"),
    Qt = Symbol.for("react.suspense_list"),
    $ = Symbol.for("react.memo"),
    Xt = Symbol.for("react.lazy"),
    Tl = Symbol.for("react.activity"),
    Ve = Symbol.for("react.memo_cache_sentinel"),
    El = Symbol.iterator;
  function Zt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (El && t[El]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Ae = Symbol.for("react.client.reference");
  function Dl(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Ae ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Bt:
        return "Fragment";
      case Wt:
        return "Profiler";
      case Ol:
        return "StrictMode";
      case Nl:
        return "Suspense";
      case Qt:
        return "SuspenseList";
      case Tl:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Gt:
          return "Portal";
        case Dt:
          return t.displayName || "Context";
        case Wl:
          return (t._context.displayName || "Context") + ".Consumer";
        case sl:
          var l = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = l.displayName || l.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case $:
          return (
            (l = t.displayName || null),
            l !== null ? l : Dl(t.type) || "Memo"
          );
        case Xt:
          ((l = t._payload), (t = t._init));
          try {
            return Dl(t(l));
          } catch {}
      }
    return null;
  }
  var Sl = Array.isArray,
    x = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    E = C.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Y = { pending: !1, data: null, method: null, action: null },
    ut = [],
    ft = -1;
  function r(t) {
    return { current: t };
  }
  function A(t) {
    0 > ft || ((t.current = ut[ft]), (ut[ft] = null), ft--);
  }
  function j(t, l) {
    (ft++, (ut[ft] = t.current), (t.current = l));
  }
  var D = r(null),
    Q = r(null),
    V = r(null),
    et = r(null);
  function Rt(t, l) {
    switch ((j(V, l), j(Q, t), j(D, null), l.nodeType)) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? Q0(t) : 0;
        break;
      default:
        if (((t = l.tagName), (l = l.namespaceURI)))
          ((l = Q0(l)), (t = X0(l, t)));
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
    (A(D), j(D, t));
  }
  function pt() {
    (A(D), A(Q), A(V));
  }
  function _a(t) {
    t.memoizedState !== null && j(et, t);
    var l = D.current,
      e = X0(l, t.type);
    l !== e && (j(Q, t), j(D, e));
  }
  function Tn(t) {
    (Q.current === t && (A(D), A(Q)),
      et.current === t && (A(et), (gn._currentValue = Y)));
  }
  var Vu, ms;
  function Ne(t) {
    if (Vu === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        ((Vu = (l && l[1]) || ""),
          (ms =
            -1 <
            e.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < e.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Vu +
      t +
      ms
    );
  }
  var wu = !1;
  function Lu(t, l) {
    if (!t || wu) return "";
    wu = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (l) {
              var z = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(z.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(z, []);
                } catch (p) {
                  var v = p;
                }
                Reflect.construct(t, [], z);
              } else {
                try {
                  z.call();
                } catch (p) {
                  v = p;
                }
                t.call(z.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (p) {
                v = p;
              }
              (z = t()) &&
                typeof z.catch == "function" &&
                z.catch(function () {});
            }
          } catch (p) {
            if (p && v && typeof p.stack == "string") return [p.stack, v.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = a.DetermineComponentFrameRoot(),
        c = u[0],
        i = u[1];
      if (c && i) {
        var f = c.split(`
`),
          y = i.split(`
`);
        for (
          n = a = 0;
          a < f.length && !f[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < y.length && !y[n].includes("DetermineComponentFrameRoot"); )
          n++;
        if (a === f.length || n === y.length)
          for (
            a = f.length - 1, n = y.length - 1;
            1 <= a && 0 <= n && f[a] !== y[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (f[a] !== y[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || f[a] !== y[n])) {
                  var g =
                    `
` + f[a].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      g.includes("<anonymous>") &&
                      (g = g.replace("<anonymous>", t.displayName)),
                    g
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((wu = !1), (Error.prepareStackTrace = e));
    }
    return (e = t ? t.displayName || t.name : "") ? Ne(e) : "";
  }
  function Rr(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ne(t.type);
      case 16:
        return Ne("Lazy");
      case 13:
        return t.child !== l && l !== null
          ? Ne("Suspense Fallback")
          : Ne("Suspense");
      case 19:
        return Ne("SuspenseList");
      case 0:
      case 15:
        return Lu(t.type, !1);
      case 11:
        return Lu(t.type.render, !1);
      case 1:
        return Lu(t.type, !0);
      case 31:
        return Ne("Activity");
      default:
        return "";
    }
  }
  function ys(t) {
    try {
      var l = "",
        e = null;
      do ((l += Rr(t, e)), (e = t), (t = t.return));
      while (t);
      return l;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var Ku = Object.prototype.hasOwnProperty,
    Ju = b.unstable_scheduleCallback,
    Fu = b.unstable_cancelCallback,
    qr = b.unstable_shouldYield,
    Yr = b.unstable_requestPaint,
    It = b.unstable_now,
    Gr = b.unstable_getCurrentPriorityLevel,
    vs = b.unstable_ImmediatePriority,
    ps = b.unstable_UserBlockingPriority,
    En = b.unstable_NormalPriority,
    Qr = b.unstable_LowPriority,
    gs = b.unstable_IdlePriority,
    Xr = b.log,
    Zr = b.unstable_setDisableYieldValue,
    Ma = null,
    Pt = null;
  function Il(t) {
    if (
      (typeof Xr == "function" && Zr(t),
      Pt && typeof Pt.setStrictMode == "function")
    )
      try {
        Pt.setStrictMode(Ma, t);
      } catch {}
  }
  var tl = Math.clz32 ? Math.clz32 : Lr,
    Vr = Math.log,
    wr = Math.LN2;
  function Lr(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Vr(t) / wr) | 0)) | 0);
  }
  var jn = 256,
    _n = 262144,
    Mn = 4194304;
  function Te(t) {
    var l = t & 42;
    if (l !== 0) return l;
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
        return t & 261888;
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
  function Cn(t, l, e) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      u = t.suspendedLanes,
      c = t.pingedLanes;
    t = t.warmLanes;
    var i = a & 134217727;
    return (
      i !== 0
        ? ((a = i & ~u),
          a !== 0
            ? (n = Te(a))
            : ((c &= i),
              c !== 0
                ? (n = Te(c))
                : e || ((e = i & ~t), e !== 0 && (n = Te(e)))))
        : ((i = a & ~u),
          i !== 0
            ? (n = Te(i))
            : c !== 0
              ? (n = Te(c))
              : e || ((e = a & ~t), e !== 0 && (n = Te(e)))),
      n === 0
        ? 0
        : l !== 0 &&
            l !== n &&
            (l & u) === 0 &&
            ((u = n & -n),
            (e = l & -l),
            u >= e || (u === 32 && (e & 4194048) !== 0))
          ? l
          : n
    );
  }
  function Ca(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function Kr(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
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
        return l + 5e3;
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
  function xs() {
    var t = Mn;
    return ((Mn <<= 1), (Mn & 62914560) === 0 && (Mn = 4194304), t);
  }
  function $u(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function Oa(t, l) {
    ((t.pendingLanes |= l),
      l !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function Jr(t, l, e, a, n, u) {
    var c = t.pendingLanes;
    ((t.pendingLanes = e),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= e),
      (t.entangledLanes &= e),
      (t.errorRecoveryDisabledLanes &= e),
      (t.shellSuspendCounter = 0));
    var i = t.entanglements,
      f = t.expirationTimes,
      y = t.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var g = 31 - tl(e),
        z = 1 << g;
      ((i[g] = 0), (f[g] = -1));
      var v = y[g];
      if (v !== null)
        for (y[g] = null, g = 0; g < v.length; g++) {
          var p = v[g];
          p !== null && (p.lane &= -536870913);
        }
      e &= ~z;
    }
    (a !== 0 && Ss(t, a, 0),
      u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~l)));
  }
  function Ss(t, l, e) {
    ((t.pendingLanes |= l), (t.suspendedLanes &= ~l));
    var a = 31 - tl(l);
    ((t.entangledLanes |= l),
      (t.entanglements[a] = t.entanglements[a] | 1073741824 | (e & 261930)));
  }
  function bs(t, l) {
    var e = (t.entangledLanes |= l);
    for (t = t.entanglements; e; ) {
      var a = 31 - tl(e),
        n = 1 << a;
      ((n & l) | (t[a] & l) && (t[a] |= l), (e &= ~n));
    }
  }
  function zs(t, l) {
    var e = l & -l;
    return (
      (e = (e & 42) !== 0 ? 1 : ku(e)),
      (e & (t.suspendedLanes | l)) !== 0 ? 0 : e
    );
  }
  function ku(t) {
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
  function Wu(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function As() {
    var t = E.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : or(t.type));
  }
  function Ns(t, l) {
    var e = E.p;
    try {
      return ((E.p = t), l());
    } finally {
      E.p = e;
    }
  }
  var Pl = Math.random().toString(36).slice(2),
    jt = "__reactFiber$" + Pl,
    Vt = "__reactProps$" + Pl,
    we = "__reactContainer$" + Pl,
    Iu = "__reactEvents$" + Pl,
    Fr = "__reactListeners$" + Pl,
    $r = "__reactHandles$" + Pl,
    Ts = "__reactResources$" + Pl,
    Da = "__reactMarker$" + Pl;
  function Pu(t) {
    (delete t[jt], delete t[Vt], delete t[Iu], delete t[Fr], delete t[$r]);
  }
  function Le(t) {
    var l = t[jt];
    if (l) return l;
    for (var e = t.parentNode; e; ) {
      if ((l = e[we] || e[jt])) {
        if (
          ((e = l.alternate),
          l.child !== null || (e !== null && e.child !== null))
        )
          for (t = F0(t); t !== null; ) {
            if ((e = t[jt])) return e;
            t = F0(t);
          }
        return l;
      }
      ((t = e), (e = t.parentNode));
    }
    return null;
  }
  function Ke(t) {
    if ((t = t[jt] || t[we])) {
      var l = t.tag;
      if (
        l === 5 ||
        l === 6 ||
        l === 13 ||
        l === 31 ||
        l === 26 ||
        l === 27 ||
        l === 3
      )
        return t;
    }
    return null;
  }
  function Ua(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(h(33));
  }
  function Je(t) {
    var l = t[Ts];
    return (
      l ||
        (l = t[Ts] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      l
    );
  }
  function Tt(t) {
    t[Da] = !0;
  }
  var Es = new Set(),
    js = {};
  function Ee(t, l) {
    (Fe(t, l), Fe(t + "Capture", l));
  }
  function Fe(t, l) {
    for (js[t] = l, t = 0; t < l.length; t++) Es.add(l[t]);
  }
  var kr = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    _s = {},
    Ms = {};
  function Wr(t) {
    return Ku.call(Ms, t)
      ? !0
      : Ku.call(_s, t)
        ? !1
        : kr.test(t)
          ? (Ms[t] = !0)
          : ((_s[t] = !0), !1);
  }
  function On(t, l, e) {
    if (Wr(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var a = l.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, "" + e);
      }
  }
  function Dn(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, "" + e);
    }
  }
  function Ul(t, l, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, "" + a);
    }
  }
  function fl(t) {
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
  function Cs(t) {
    var l = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (l === "checkbox" || l === "radio")
    );
  }
  function Ir(t, l, e) {
    var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, l);
    if (
      !t.hasOwnProperty(l) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        u = a.set;
      return (
        Object.defineProperty(t, l, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (c) {
            ((e = "" + c), u.call(this, c));
          },
        }),
        Object.defineProperty(t, l, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return e;
          },
          setValue: function (c) {
            e = "" + c;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[l]);
          },
        }
      );
    }
  }
  function tc(t) {
    if (!t._valueTracker) {
      var l = Cs(t) ? "checked" : "value";
      t._valueTracker = Ir(t, l, "" + t[l]);
    }
  }
  function Os(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(),
      a = "";
    return (
      t && (a = Cs(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
      t !== e ? (l.setValue(t), !0) : !1
    );
  }
  function Un(t) {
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
  var Pr = /[\n"\\]/g;
  function ol(t) {
    return t.replace(Pr, function (l) {
      return "\\" + l.charCodeAt(0).toString(16) + " ";
    });
  }
  function lc(t, l, e, a, n, u, c, i) {
    ((t.name = ""),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (t.type = c)
        : t.removeAttribute("type"),
      l != null
        ? c === "number"
          ? ((l === 0 && t.value === "") || t.value != l) &&
            (t.value = "" + fl(l))
          : t.value !== "" + fl(l) && (t.value = "" + fl(l))
        : (c !== "submit" && c !== "reset") || t.removeAttribute("value"),
      l != null
        ? ec(t, c, fl(l))
        : e != null
          ? ec(t, c, fl(e))
          : a != null && t.removeAttribute("value"),
      n == null && u != null && (t.defaultChecked = !!u),
      n != null &&
        (t.checked = n && typeof n != "function" && typeof n != "symbol"),
      i != null &&
      typeof i != "function" &&
      typeof i != "symbol" &&
      typeof i != "boolean"
        ? (t.name = "" + fl(i))
        : t.removeAttribute("name"));
  }
  function Ds(t, l, e, a, n, u, c, i) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      l != null || e != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || l != null)) {
        tc(t);
        return;
      }
      ((e = e != null ? "" + fl(e) : ""),
        (l = l != null ? "" + fl(l) : e),
        i || l === t.value || (t.value = l),
        (t.defaultValue = l));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (t.checked = i ? t.checked : !!a),
      (t.defaultChecked = !!a),
      c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (t.name = c),
      tc(t));
  }
  function ec(t, l, e) {
    (l === "number" && Un(t.ownerDocument) === t) ||
      t.defaultValue === "" + e ||
      (t.defaultValue = "" + e);
  }
  function $e(t, l, e, a) {
    if (((t = t.options), l)) {
      l = {};
      for (var n = 0; n < e.length; n++) l["$" + e[n]] = !0;
      for (e = 0; e < t.length; e++)
        ((n = l.hasOwnProperty("$" + t[e].value)),
          t[e].selected !== n && (t[e].selected = n),
          n && a && (t[e].defaultSelected = !0));
    } else {
      for (e = "" + fl(e), l = null, n = 0; n < t.length; n++) {
        if (t[n].value === e) {
          ((t[n].selected = !0), a && (t[n].defaultSelected = !0));
          return;
        }
        l !== null || t[n].disabled || (l = t[n]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function Us(t, l, e) {
    if (
      l != null &&
      ((l = "" + fl(l)), l !== t.value && (t.value = l), e == null)
    ) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + fl(e) : "";
  }
  function Hs(t, l, e, a) {
    if (l == null) {
      if (a != null) {
        if (e != null) throw Error(h(92));
        if (Sl(a)) {
          if (1 < a.length) throw Error(h(93));
          a = a[0];
        }
        e = a;
      }
      (e == null && (e = ""), (l = e));
    }
    ((e = fl(l)),
      (t.defaultValue = e),
      (a = t.textContent),
      a === e && a !== "" && a !== null && (t.value = a),
      tc(t));
  }
  function ke(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var td = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Bs(t, l, e) {
    var a = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === ""
      ? a
        ? t.setProperty(l, "")
        : l === "float"
          ? (t.cssFloat = "")
          : (t[l] = "")
      : a
        ? t.setProperty(l, e)
        : typeof e != "number" || e === 0 || td.has(l)
          ? l === "float"
            ? (t.cssFloat = e)
            : (t[l] = ("" + e).trim())
          : (t[l] = e + "px");
  }
  function Rs(t, l, e) {
    if (l != null && typeof l != "object") throw Error(h(62));
    if (((t = t.style), e != null)) {
      for (var a in e)
        !e.hasOwnProperty(a) ||
          (l != null && l.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? t.setProperty(a, "")
            : a === "float"
              ? (t.cssFloat = "")
              : (t[a] = ""));
      for (var n in l)
        ((a = l[n]), l.hasOwnProperty(n) && e[n] !== a && Bs(t, n, a));
    } else for (var u in l) l.hasOwnProperty(u) && Bs(t, u, l[u]);
  }
  function ac(t) {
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
  var ld = new Map([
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
    ed =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Hn(t) {
    return ed.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function Hl() {}
  var nc = null;
  function uc(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var We = null,
    Ie = null;
  function qs(t) {
    var l = Ke(t);
    if (l && (t = l.stateNode)) {
      var e = t[Vt] || null;
      t: switch (((t = l.stateNode), l.type)) {
        case "input":
          if (
            (lc(
              t,
              e.value,
              e.defaultValue,
              e.defaultValue,
              e.checked,
              e.defaultChecked,
              e.type,
              e.name,
            ),
            (l = e.name),
            e.type === "radio" && l != null)
          ) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (
              e = e.querySelectorAll(
                'input[name="' + ol("" + l) + '"][type="radio"]',
              ),
                l = 0;
              l < e.length;
              l++
            ) {
              var a = e[l];
              if (a !== t && a.form === t.form) {
                var n = a[Vt] || null;
                if (!n) throw Error(h(90));
                lc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (l = 0; l < e.length; l++)
              ((a = e[l]), a.form === t.form && Os(a));
          }
          break t;
        case "textarea":
          Us(t, e.value, e.defaultValue);
          break t;
        case "select":
          ((l = e.value), l != null && $e(t, !!e.multiple, l, !1));
      }
    }
  }
  var cc = !1;
  function Ys(t, l, e) {
    if (cc) return t(l, e);
    cc = !0;
    try {
      var a = t(l);
      return a;
    } finally {
      if (
        ((cc = !1),
        (We !== null || Ie !== null) &&
          (bu(), We && ((l = We), (t = Ie), (Ie = We = null), qs(l), t)))
      )
        for (l = 0; l < t.length; l++) qs(t[l]);
    }
  }
  function Ha(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var a = e[Vt] || null;
    if (a === null) return null;
    e = a[l];
    t: switch (l) {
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
        ((a = !a.disabled) ||
          ((t = t.type),
          (a = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !a));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function") throw Error(h(231, l, typeof e));
    return e;
  }
  var Bl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    ic = !1;
  if (Bl)
    try {
      var Ba = {};
      (Object.defineProperty(Ba, "passive", {
        get: function () {
          ic = !0;
        },
      }),
        window.addEventListener("test", Ba, Ba),
        window.removeEventListener("test", Ba, Ba));
    } catch {
      ic = !1;
    }
  var te = null,
    sc = null,
    Bn = null;
  function Gs() {
    if (Bn) return Bn;
    var t,
      l = sc,
      e = l.length,
      a,
      n = "value" in te ? te.value : te.textContent,
      u = n.length;
    for (t = 0; t < e && l[t] === n[t]; t++);
    var c = e - t;
    for (a = 1; a <= c && l[e - a] === n[u - a]; a++);
    return (Bn = n.slice(t, 1 < a ? 1 - a : void 0));
  }
  function Rn(t) {
    var l = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && l === 13 && (t = 13))
        : (t = l),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function qn() {
    return !0;
  }
  function Qs() {
    return !1;
  }
  function wt(t) {
    function l(e, a, n, u, c) {
      ((this._reactName = e),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = u),
        (this.target = c),
        (this.currentTarget = null));
      for (var i in t)
        t.hasOwnProperty(i) && ((e = t[i]), (this[i] = e ? e(u) : u[i]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? qn
          : Qs),
        (this.isPropagationStopped = Qs),
        this
      );
    }
    return (
      q(l.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var e = this.nativeEvent;
          e &&
            (e.preventDefault
              ? e.preventDefault()
              : typeof e.returnValue != "unknown" && (e.returnValue = !1),
            (this.isDefaultPrevented = qn));
        },
        stopPropagation: function () {
          var e = this.nativeEvent;
          e &&
            (e.stopPropagation
              ? e.stopPropagation()
              : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
            (this.isPropagationStopped = qn));
        },
        persist: function () {},
        isPersistent: qn,
      }),
      l
    );
  }
  var je = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Yn = wt(je),
    Ra = q({}, je, { view: 0, detail: 0 }),
    ad = wt(Ra),
    fc,
    oc,
    qa,
    Gn = q({}, Ra, {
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
      getModifierState: dc,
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
          : (t !== qa &&
              (qa && t.type === "mousemove"
                ? ((fc = t.screenX - qa.screenX), (oc = t.screenY - qa.screenY))
                : (oc = fc = 0),
              (qa = t)),
            fc);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : oc;
      },
    }),
    Xs = wt(Gn),
    nd = q({}, Gn, { dataTransfer: 0 }),
    ud = wt(nd),
    cd = q({}, Ra, { relatedTarget: 0 }),
    rc = wt(cd),
    id = q({}, je, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    sd = wt(id),
    fd = q({}, je, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    od = wt(fd),
    rd = q({}, je, { data: 0 }),
    Zs = wt(rd),
    dd = {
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
    hd = {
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
    md = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function yd(t) {
    var l = this.nativeEvent;
    return l.getModifierState
      ? l.getModifierState(t)
      : (t = md[t])
        ? !!l[t]
        : !1;
  }
  function dc() {
    return yd;
  }
  var vd = q({}, Ra, {
      key: function (t) {
        if (t.key) {
          var l = dd[t.key] || t.key;
          if (l !== "Unidentified") return l;
        }
        return t.type === "keypress"
          ? ((t = Rn(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? hd[t.keyCode] || "Unidentified"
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
      getModifierState: dc,
      charCode: function (t) {
        return t.type === "keypress" ? Rn(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Rn(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    pd = wt(vd),
    gd = q({}, Gn, {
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
    Vs = wt(gd),
    xd = q({}, Ra, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: dc,
    }),
    Sd = wt(xd),
    bd = q({}, je, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    zd = wt(bd),
    Ad = q({}, Gn, {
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
    Nd = wt(Ad),
    Td = q({}, je, { newState: 0, oldState: 0 }),
    Ed = wt(Td),
    jd = [9, 13, 27, 32],
    hc = Bl && "CompositionEvent" in window,
    Ya = null;
  Bl && "documentMode" in document && (Ya = document.documentMode);
  var _d = Bl && "TextEvent" in window && !Ya,
    ws = Bl && (!hc || (Ya && 8 < Ya && 11 >= Ya)),
    Ls = " ",
    Ks = !1;
  function Js(t, l) {
    switch (t) {
      case "keyup":
        return jd.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Fs(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var Pe = !1;
  function Md(t, l) {
    switch (t) {
      case "compositionend":
        return Fs(l);
      case "keypress":
        return l.which !== 32 ? null : ((Ks = !0), Ls);
      case "textInput":
        return ((t = l.data), t === Ls && Ks ? null : t);
      default:
        return null;
    }
  }
  function Cd(t, l) {
    if (Pe)
      return t === "compositionend" || (!hc && Js(t, l))
        ? ((t = Gs()), (Bn = sc = te = null), (Pe = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || (l.ctrlKey && l.altKey)) {
          if (l.char && 1 < l.char.length) return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return ws && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var Od = {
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
  function $s(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!Od[t.type] : l === "textarea";
  }
  function ks(t, l, e, a) {
    (We ? (Ie ? Ie.push(a) : (Ie = [a])) : (We = a),
      (l = _u(l, "onChange")),
      0 < l.length &&
        ((e = new Yn("onChange", "change", null, e, a)),
        t.push({ event: e, listeners: l })));
  }
  var Ga = null,
    Qa = null;
  function Dd(t) {
    H0(t, 0);
  }
  function Qn(t) {
    var l = Ua(t);
    if (Os(l)) return t;
  }
  function Ws(t, l) {
    if (t === "change") return l;
  }
  var Is = !1;
  if (Bl) {
    var mc;
    if (Bl) {
      var yc = "oninput" in document;
      if (!yc) {
        var Ps = document.createElement("div");
        (Ps.setAttribute("oninput", "return;"),
          (yc = typeof Ps.oninput == "function"));
      }
      mc = yc;
    } else mc = !1;
    Is = mc && (!document.documentMode || 9 < document.documentMode);
  }
  function tf() {
    Ga && (Ga.detachEvent("onpropertychange", lf), (Qa = Ga = null));
  }
  function lf(t) {
    if (t.propertyName === "value" && Qn(Qa)) {
      var l = [];
      (ks(l, Qa, t, uc(t)), Ys(Dd, l));
    }
  }
  function Ud(t, l, e) {
    t === "focusin"
      ? (tf(), (Ga = l), (Qa = e), Ga.attachEvent("onpropertychange", lf))
      : t === "focusout" && tf();
  }
  function Hd(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Qn(Qa);
  }
  function Bd(t, l) {
    if (t === "click") return Qn(l);
  }
  function Rd(t, l) {
    if (t === "input" || t === "change") return Qn(l);
  }
  function qd(t, l) {
    return (t === l && (t !== 0 || 1 / t === 1 / l)) || (t !== t && l !== l);
  }
  var ll = typeof Object.is == "function" ? Object.is : qd;
  function Xa(t, l) {
    if (ll(t, l)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof l != "object" ||
      l === null
    )
      return !1;
    var e = Object.keys(t),
      a = Object.keys(l);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var n = e[a];
      if (!Ku.call(l, n) || !ll(t[n], l[n])) return !1;
    }
    return !0;
  }
  function ef(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function af(t, l) {
    var e = ef(t);
    t = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (((a = t + e.textContent.length), t <= l && a >= l))
          return { node: e, offset: l - t };
        t = a;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = ef(e);
    }
  }
  function nf(t, l) {
    return t && l
      ? t === l
        ? !0
        : t && t.nodeType === 3
          ? !1
          : l && l.nodeType === 3
            ? nf(t, l.parentNode)
            : "contains" in t
              ? t.contains(l)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(l) & 16)
                : !1
      : !1;
  }
  function uf(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var l = Un(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = Un(t.document);
    }
    return l;
  }
  function vc(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      l &&
      ((l === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        l === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var Yd = Bl && "documentMode" in document && 11 >= document.documentMode,
    ta = null,
    pc = null,
    Za = null,
    gc = !1;
  function cf(t, l, e) {
    var a =
      e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    gc ||
      ta == null ||
      ta !== Un(a) ||
      ((a = ta),
      "selectionStart" in a && vc(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (Za && Xa(Za, a)) ||
        ((Za = a),
        (a = _u(pc, "onSelect")),
        0 < a.length &&
          ((l = new Yn("onSelect", "select", null, l, e)),
          t.push({ event: l, listeners: a }),
          (l.target = ta))));
  }
  function _e(t, l) {
    var e = {};
    return (
      (e[t.toLowerCase()] = l.toLowerCase()),
      (e["Webkit" + t] = "webkit" + l),
      (e["Moz" + t] = "moz" + l),
      e
    );
  }
  var la = {
      animationend: _e("Animation", "AnimationEnd"),
      animationiteration: _e("Animation", "AnimationIteration"),
      animationstart: _e("Animation", "AnimationStart"),
      transitionrun: _e("Transition", "TransitionRun"),
      transitionstart: _e("Transition", "TransitionStart"),
      transitioncancel: _e("Transition", "TransitionCancel"),
      transitionend: _e("Transition", "TransitionEnd"),
    },
    xc = {},
    sf = {};
  Bl &&
    ((sf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete la.animationend.animation,
      delete la.animationiteration.animation,
      delete la.animationstart.animation),
    "TransitionEvent" in window || delete la.transitionend.transition);
  function Me(t) {
    if (xc[t]) return xc[t];
    if (!la[t]) return t;
    var l = la[t],
      e;
    for (e in l) if (l.hasOwnProperty(e) && e in sf) return (xc[t] = l[e]);
    return t;
  }
  var ff = Me("animationend"),
    of = Me("animationiteration"),
    rf = Me("animationstart"),
    Gd = Me("transitionrun"),
    Qd = Me("transitionstart"),
    Xd = Me("transitioncancel"),
    df = Me("transitionend"),
    hf = new Map(),
    Sc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Sc.push("scrollEnd");
  function bl(t, l) {
    (hf.set(t, l), Ee(l, [t]));
  }
  var Xn =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var l = new window.ErrorEvent("error", {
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
              if (!window.dispatchEvent(l)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    rl = [],
    ea = 0,
    bc = 0;
  function Zn() {
    for (var t = ea, l = (bc = ea = 0); l < t; ) {
      var e = rl[l];
      rl[l++] = null;
      var a = rl[l];
      rl[l++] = null;
      var n = rl[l];
      rl[l++] = null;
      var u = rl[l];
      if (((rl[l++] = null), a !== null && n !== null)) {
        var c = a.pending;
        (c === null ? (n.next = n) : ((n.next = c.next), (c.next = n)),
          (a.pending = n));
      }
      u !== 0 && mf(e, n, u);
    }
  }
  function Vn(t, l, e, a) {
    ((rl[ea++] = t),
      (rl[ea++] = l),
      (rl[ea++] = e),
      (rl[ea++] = a),
      (bc |= a),
      (t.lanes |= a),
      (t = t.alternate),
      t !== null && (t.lanes |= a));
  }
  function zc(t, l, e, a) {
    return (Vn(t, l, e, a), wn(t));
  }
  function Ce(t, l) {
    return (Vn(t, null, null, l), wn(t));
  }
  function mf(t, l, e) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e);
    for (var n = !1, u = t.return; u !== null; )
      ((u.childLanes |= e),
        (a = u.alternate),
        a !== null && (a.childLanes |= e),
        u.tag === 22 &&
          ((t = u.stateNode), t === null || t._visibility & 1 || (n = !0)),
        (t = u),
        (u = u.return));
    return t.tag === 3
      ? ((u = t.stateNode),
        n &&
          l !== null &&
          ((n = 31 - tl(e)),
          (t = u.hiddenUpdates),
          (a = t[n]),
          a === null ? (t[n] = [l]) : a.push(l),
          (l.lane = e | 536870912)),
        u)
      : null;
  }
  function wn(t) {
    if (50 < rn) throw ((rn = 0), (Oi = null), Error(h(185)));
    for (var l = t.return; l !== null; ) ((t = l), (l = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var aa = {};
  function Zd(t, l, e, a) {
    ((this.tag = t),
      (this.key = e),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = l),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function el(t, l, e, a) {
    return new Zd(t, l, e, a);
  }
  function Ac(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function Rl(t, l) {
    var e = t.alternate;
    return (
      e === null
        ? ((e = el(t.tag, l, t.key, t.mode)),
          (e.elementType = t.elementType),
          (e.type = t.type),
          (e.stateNode = t.stateNode),
          (e.alternate = t),
          (t.alternate = e))
        : ((e.pendingProps = l),
          (e.type = t.type),
          (e.flags = 0),
          (e.subtreeFlags = 0),
          (e.deletions = null)),
      (e.flags = t.flags & 65011712),
      (e.childLanes = t.childLanes),
      (e.lanes = t.lanes),
      (e.child = t.child),
      (e.memoizedProps = t.memoizedProps),
      (e.memoizedState = t.memoizedState),
      (e.updateQueue = t.updateQueue),
      (l = t.dependencies),
      (e.dependencies =
        l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }),
      (e.sibling = t.sibling),
      (e.index = t.index),
      (e.ref = t.ref),
      (e.refCleanup = t.refCleanup),
      e
    );
  }
  function yf(t, l) {
    t.flags &= 65011714;
    var e = t.alternate;
    return (
      e === null
        ? ((t.childLanes = 0),
          (t.lanes = l),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = e.childLanes),
          (t.lanes = e.lanes),
          (t.child = e.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = e.memoizedProps),
          (t.memoizedState = e.memoizedState),
          (t.updateQueue = e.updateQueue),
          (t.type = e.type),
          (l = e.dependencies),
          (t.dependencies =
            l === null
              ? null
              : { lanes: l.lanes, firstContext: l.firstContext })),
      t
    );
  }
  function Ln(t, l, e, a, n, u) {
    var c = 0;
    if (((a = t), typeof t == "function")) Ac(t) && (c = 1);
    else if (typeof t == "string")
      c = Jh(t, e, D.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case Tl:
          return (
            (t = el(31, e, l, n)),
            (t.elementType = Tl),
            (t.lanes = u),
            t
          );
        case Bt:
          return Oe(e.children, n, u, l);
        case Ol:
          ((c = 8), (n |= 24));
          break;
        case Wt:
          return (
            (t = el(12, e, l, n | 2)),
            (t.elementType = Wt),
            (t.lanes = u),
            t
          );
        case Nl:
          return (
            (t = el(13, e, l, n)),
            (t.elementType = Nl),
            (t.lanes = u),
            t
          );
        case Qt:
          return (
            (t = el(19, e, l, n)),
            (t.elementType = Qt),
            (t.lanes = u),
            t
          );
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case Dt:
                c = 10;
                break t;
              case Wl:
                c = 9;
                break t;
              case sl:
                c = 11;
                break t;
              case $:
                c = 14;
                break t;
              case Xt:
                ((c = 16), (a = null));
                break t;
            }
          ((c = 29),
            (e = Error(h(130, t === null ? "null" : typeof t, ""))),
            (a = null));
      }
    return (
      (l = el(c, e, l, n)),
      (l.elementType = t),
      (l.type = a),
      (l.lanes = u),
      l
    );
  }
  function Oe(t, l, e, a) {
    return ((t = el(7, t, a, l)), (t.lanes = e), t);
  }
  function Nc(t, l, e) {
    return ((t = el(6, t, null, l)), (t.lanes = e), t);
  }
  function vf(t) {
    var l = el(18, null, null, 0);
    return ((l.stateNode = t), l);
  }
  function Tc(t, l, e) {
    return (
      (l = el(4, t.children !== null ? t.children : [], t.key, l)),
      (l.lanes = e),
      (l.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      l
    );
  }
  var pf = new WeakMap();
  function dl(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = pf.get(t);
      return e !== void 0
        ? e
        : ((l = { value: t, source: l, stack: ys(l) }), pf.set(t, l), l);
    }
    return { value: t, source: l, stack: ys(l) };
  }
  var na = [],
    ua = 0,
    Kn = null,
    Va = 0,
    hl = [],
    ml = 0,
    le = null,
    jl = 1,
    _l = "";
  function ql(t, l) {
    ((na[ua++] = Va), (na[ua++] = Kn), (Kn = t), (Va = l));
  }
  function gf(t, l, e) {
    ((hl[ml++] = jl), (hl[ml++] = _l), (hl[ml++] = le), (le = t));
    var a = jl;
    t = _l;
    var n = 32 - tl(a) - 1;
    ((a &= ~(1 << n)), (e += 1));
    var u = 32 - tl(l) + n;
    if (30 < u) {
      var c = n - (n % 5);
      ((u = (a & ((1 << c) - 1)).toString(32)),
        (a >>= c),
        (n -= c),
        (jl = (1 << (32 - tl(l) + n)) | (e << n) | a),
        (_l = u + t));
    } else ((jl = (1 << u) | (e << n) | a), (_l = t));
  }
  function Ec(t) {
    t.return !== null && (ql(t, 1), gf(t, 1, 0));
  }
  function jc(t) {
    for (; t === Kn; )
      ((Kn = na[--ua]), (na[ua] = null), (Va = na[--ua]), (na[ua] = null));
    for (; t === le; )
      ((le = hl[--ml]),
        (hl[ml] = null),
        (_l = hl[--ml]),
        (hl[ml] = null),
        (jl = hl[--ml]),
        (hl[ml] = null));
  }
  function xf(t, l) {
    ((hl[ml++] = jl),
      (hl[ml++] = _l),
      (hl[ml++] = le),
      (jl = l.id),
      (_l = l.overflow),
      (le = t));
  }
  var _t = null,
    rt = null,
    k = !1,
    ee = null,
    yl = !1,
    _c = Error(h(519));
  function ae(t) {
    var l = Error(
      h(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (wa(dl(l, t)), _c);
  }
  function Sf(t) {
    var l = t.stateNode,
      e = t.type,
      a = t.memoizedProps;
    switch (((l[jt] = t), (l[Vt] = a), e)) {
      case "dialog":
        (L("cancel", l), L("close", l));
        break;
      case "iframe":
      case "object":
      case "embed":
        L("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < hn.length; e++) L(hn[e], l);
        break;
      case "source":
        L("error", l);
        break;
      case "img":
      case "image":
      case "link":
        (L("error", l), L("load", l));
        break;
      case "details":
        L("toggle", l);
        break;
      case "input":
        (L("invalid", l),
          Ds(
            l,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        L("invalid", l);
        break;
      case "textarea":
        (L("invalid", l), Hs(l, a.value, a.defaultValue, a.children));
    }
    ((e = a.children),
      (typeof e != "string" && typeof e != "number" && typeof e != "bigint") ||
      l.textContent === "" + e ||
      a.suppressHydrationWarning === !0 ||
      Y0(l.textContent, e)
        ? (a.popover != null && (L("beforetoggle", l), L("toggle", l)),
          a.onScroll != null && L("scroll", l),
          a.onScrollEnd != null && L("scrollend", l),
          a.onClick != null && (l.onclick = Hl),
          (l = !0))
        : (l = !1),
      l || ae(t, !0));
  }
  function bf(t) {
    for (_t = t.return; _t; )
      switch (_t.tag) {
        case 5:
        case 31:
        case 13:
          yl = !1;
          return;
        case 27:
        case 3:
          yl = !0;
          return;
        default:
          _t = _t.return;
      }
  }
  function ca(t) {
    if (t !== _t) return !1;
    if (!k) return (bf(t), (k = !0), !1);
    var l = t.tag,
      e;
    if (
      ((e = l !== 3 && l !== 27) &&
        ((e = l === 5) &&
          ((e = t.type),
          (e =
            !(e !== "form" && e !== "button") || Ki(t.type, t.memoizedProps))),
        (e = !e)),
      e && rt && ae(t),
      bf(t),
      l === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(h(317));
      rt = J0(t);
    } else if (l === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(h(317));
      rt = J0(t);
    } else
      l === 27
        ? ((l = rt), pe(t.type) ? ((t = Wi), (Wi = null), (rt = t)) : (rt = l))
        : (rt = _t ? pl(t.stateNode.nextSibling) : null);
    return !0;
  }
  function De() {
    ((rt = _t = null), (k = !1));
  }
  function Mc() {
    var t = ee;
    return (
      t !== null &&
        (Ft === null ? (Ft = t) : Ft.push.apply(Ft, t), (ee = null)),
      t
    );
  }
  function wa(t) {
    ee === null ? (ee = [t]) : ee.push(t);
  }
  var Cc = r(null),
    Ue = null,
    Yl = null;
  function ne(t, l, e) {
    (j(Cc, l._currentValue), (l._currentValue = e));
  }
  function Gl(t) {
    ((t._currentValue = Cc.current), A(Cc));
  }
  function Oc(t, l, e) {
    for (; t !== null; ) {
      var a = t.alternate;
      if (
        ((t.childLanes & l) !== l
          ? ((t.childLanes |= l), a !== null && (a.childLanes |= l))
          : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l),
        t === e)
      )
        break;
      t = t.return;
    }
  }
  function Dc(t, l, e, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var i = u;
          u = n;
          for (var f = 0; f < l.length; f++)
            if (i.context === l[f]) {
              ((u.lanes |= e),
                (i = u.alternate),
                i !== null && (i.lanes |= e),
                Oc(u.return, e, t),
                a || (c = null));
              break t;
            }
          u = i.next;
        }
      } else if (n.tag === 18) {
        if (((c = n.return), c === null)) throw Error(h(341));
        ((c.lanes |= e),
          (u = c.alternate),
          u !== null && (u.lanes |= e),
          Oc(c, e, t),
          (c = null));
      } else c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (((n = c.sibling), n !== null)) {
            ((n.return = c.return), (c = n));
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function ia(t, l, e, a) {
    t = null;
    for (var n = l, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(h(387));
        if (((c = c.memoizedProps), c !== null)) {
          var i = n.type;
          ll(n.pendingProps.value, c.value) ||
            (t !== null ? t.push(i) : (t = [i]));
        }
      } else if (n === et.current) {
        if (((c = n.alternate), c === null)) throw Error(h(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (t !== null ? t.push(gn) : (t = [gn]));
      }
      n = n.return;
    }
    (t !== null && Dc(l, t, e, a), (l.flags |= 262144));
  }
  function Jn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ll(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function He(t) {
    ((Ue = t),
      (Yl = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function Mt(t) {
    return zf(Ue, t);
  }
  function Fn(t, l) {
    return (Ue === null && He(t), zf(t, l));
  }
  function zf(t, l) {
    var e = l._currentValue;
    if (((l = { context: l, memoizedValue: e, next: null }), Yl === null)) {
      if (t === null) throw Error(h(308));
      ((Yl = l),
        (t.dependencies = { lanes: 0, firstContext: l }),
        (t.flags |= 524288));
    } else Yl = Yl.next = l;
    return e;
  }
  var Vd =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              l = (this.signal = {
                aborted: !1,
                addEventListener: function (e, a) {
                  t.push(a);
                },
              });
            this.abort = function () {
              ((l.aborted = !0),
                t.forEach(function (e) {
                  return e();
                }));
            };
          },
    wd = b.unstable_scheduleCallback,
    Ld = b.unstable_NormalPriority,
    St = {
      $$typeof: Dt,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Uc() {
    return { controller: new Vd(), data: new Map(), refCount: 0 };
  }
  function La(t) {
    (t.refCount--,
      t.refCount === 0 &&
        wd(Ld, function () {
          t.controller.abort();
        }));
  }
  var Ka = null,
    Hc = 0,
    sa = 0,
    fa = null;
  function Kd(t, l) {
    if (Ka === null) {
      var e = (Ka = []);
      ((Hc = 0),
        (sa = qi()),
        (fa = {
          status: "pending",
          value: void 0,
          then: function (a) {
            e.push(a);
          },
        }));
    }
    return (Hc++, l.then(Af, Af), l);
  }
  function Af() {
    if (--Hc === 0 && Ka !== null) {
      fa !== null && (fa.status = "fulfilled");
      var t = Ka;
      ((Ka = null), (sa = 0), (fa = null));
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function Jd(t, l) {
    var e = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          e.push(n);
        },
      };
    return (
      t.then(
        function () {
          ((a.status = "fulfilled"), (a.value = l));
          for (var n = 0; n < e.length; n++) (0, e[n])(l);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < e.length; n++)
            (0, e[n])(void 0);
        },
      ),
      a
    );
  }
  var Nf = x.S;
  x.S = function (t, l) {
    ((s0 = It()),
      typeof l == "object" &&
        l !== null &&
        typeof l.then == "function" &&
        Kd(t, l),
      Nf !== null && Nf(t, l));
  };
  var Be = r(null);
  function Bc() {
    var t = Be.current;
    return t !== null ? t : ot.pooledCache;
  }
  function $n(t, l) {
    l === null ? j(Be, Be.current) : j(Be, l.pool);
  }
  function Tf() {
    var t = Bc();
    return t === null ? null : { parent: St._currentValue, pool: t };
  }
  var oa = Error(h(460)),
    Rc = Error(h(474)),
    kn = Error(h(542)),
    Wn = { then: function () {} };
  function Ef(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function jf(t, l, e) {
    switch (
      ((e = t[e]),
      e === void 0 ? t.push(l) : e !== l && (l.then(Hl, Hl), (l = e)),
      l.status)
    ) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw ((t = l.reason), Mf(t), t);
      default:
        if (typeof l.status == "string") l.then(Hl, Hl);
        else {
          if (((t = ot), t !== null && 100 < t.shellSuspendCounter))
            throw Error(h(482));
          ((t = l),
            (t.status = "pending"),
            t.then(
              function (a) {
                if (l.status === "pending") {
                  var n = l;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (l.status === "pending") {
                  var n = l;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw ((t = l.reason), Mf(t), t);
        }
        throw ((qe = l), oa);
    }
  }
  function Re(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function"
        ? ((qe = e), oa)
        : e;
    }
  }
  var qe = null;
  function _f() {
    if (qe === null) throw Error(h(459));
    var t = qe;
    return ((qe = null), t);
  }
  function Mf(t) {
    if (t === oa || t === kn) throw Error(h(483));
  }
  var ra = null,
    Ja = 0;
  function In(t) {
    var l = Ja;
    return ((Ja += 1), ra === null && (ra = []), jf(ra, t, l));
  }
  function Fa(t, l) {
    ((l = l.props.ref), (t.ref = l !== void 0 ? l : null));
  }
  function Pn(t, l) {
    throw l.$$typeof === ht
      ? Error(h(525))
      : ((t = Object.prototype.toString.call(l)),
        Error(
          h(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(l).join(", ") + "}"
              : t,
          ),
        ));
  }
  function Cf(t) {
    function l(d, o) {
      if (t) {
        var m = d.deletions;
        m === null ? ((d.deletions = [o]), (d.flags |= 16)) : m.push(o);
      }
    }
    function e(d, o) {
      if (!t) return null;
      for (; o !== null; ) (l(d, o), (o = o.sibling));
      return null;
    }
    function a(d) {
      for (var o = new Map(); d !== null; )
        (d.key !== null ? o.set(d.key, d) : o.set(d.index, d), (d = d.sibling));
      return o;
    }
    function n(d, o) {
      return ((d = Rl(d, o)), (d.index = 0), (d.sibling = null), d);
    }
    function u(d, o, m) {
      return (
        (d.index = m),
        t
          ? ((m = d.alternate),
            m !== null
              ? ((m = m.index), m < o ? ((d.flags |= 67108866), o) : m)
              : ((d.flags |= 67108866), o))
          : ((d.flags |= 1048576), o)
      );
    }
    function c(d) {
      return (t && d.alternate === null && (d.flags |= 67108866), d);
    }
    function i(d, o, m, S) {
      return o === null || o.tag !== 6
        ? ((o = Nc(m, d.mode, S)), (o.return = d), o)
        : ((o = n(o, m)), (o.return = d), o);
    }
    function f(d, o, m, S) {
      var B = m.type;
      return B === Bt
        ? g(d, o, m.props.children, S, m.key)
        : o !== null &&
            (o.elementType === B ||
              (typeof B == "object" &&
                B !== null &&
                B.$$typeof === Xt &&
                Re(B) === o.type))
          ? ((o = n(o, m.props)), Fa(o, m), (o.return = d), o)
          : ((o = Ln(m.type, m.key, m.props, null, d.mode, S)),
            Fa(o, m),
            (o.return = d),
            o);
    }
    function y(d, o, m, S) {
      return o === null ||
        o.tag !== 4 ||
        o.stateNode.containerInfo !== m.containerInfo ||
        o.stateNode.implementation !== m.implementation
        ? ((o = Tc(m, d.mode, S)), (o.return = d), o)
        : ((o = n(o, m.children || [])), (o.return = d), o);
    }
    function g(d, o, m, S, B) {
      return o === null || o.tag !== 7
        ? ((o = Oe(m, d.mode, S, B)), (o.return = d), o)
        : ((o = n(o, m)), (o.return = d), o);
    }
    function z(d, o, m) {
      if (
        (typeof o == "string" && o !== "") ||
        typeof o == "number" ||
        typeof o == "bigint"
      )
        return ((o = Nc("" + o, d.mode, m)), (o.return = d), o);
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case kt:
            return (
              (m = Ln(o.type, o.key, o.props, null, d.mode, m)),
              Fa(m, o),
              (m.return = d),
              m
            );
          case Gt:
            return ((o = Tc(o, d.mode, m)), (o.return = d), o);
          case Xt:
            return ((o = Re(o)), z(d, o, m));
        }
        if (Sl(o) || Zt(o))
          return ((o = Oe(o, d.mode, m, null)), (o.return = d), o);
        if (typeof o.then == "function") return z(d, In(o), m);
        if (o.$$typeof === Dt) return z(d, Fn(d, o), m);
        Pn(d, o);
      }
      return null;
    }
    function v(d, o, m, S) {
      var B = o !== null ? o.key : null;
      if (
        (typeof m == "string" && m !== "") ||
        typeof m == "number" ||
        typeof m == "bigint"
      )
        return B !== null ? null : i(d, o, "" + m, S);
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case kt:
            return m.key === B ? f(d, o, m, S) : null;
          case Gt:
            return m.key === B ? y(d, o, m, S) : null;
          case Xt:
            return ((m = Re(m)), v(d, o, m, S));
        }
        if (Sl(m) || Zt(m)) return B !== null ? null : g(d, o, m, S, null);
        if (typeof m.then == "function") return v(d, o, In(m), S);
        if (m.$$typeof === Dt) return v(d, o, Fn(d, m), S);
        Pn(d, m);
      }
      return null;
    }
    function p(d, o, m, S, B) {
      if (
        (typeof S == "string" && S !== "") ||
        typeof S == "number" ||
        typeof S == "bigint"
      )
        return ((d = d.get(m) || null), i(o, d, "" + S, B));
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case kt:
            return (
              (d = d.get(S.key === null ? m : S.key) || null),
              f(o, d, S, B)
            );
          case Gt:
            return (
              (d = d.get(S.key === null ? m : S.key) || null),
              y(o, d, S, B)
            );
          case Xt:
            return ((S = Re(S)), p(d, o, m, S, B));
        }
        if (Sl(S) || Zt(S))
          return ((d = d.get(m) || null), g(o, d, S, B, null));
        if (typeof S.then == "function") return p(d, o, m, In(S), B);
        if (S.$$typeof === Dt) return p(d, o, m, Fn(o, S), B);
        Pn(o, S);
      }
      return null;
    }
    function O(d, o, m, S) {
      for (
        var B = null, P = null, U = o, Z = (o = 0), J = null;
        U !== null && Z < m.length;
        Z++
      ) {
        U.index > Z ? ((J = U), (U = null)) : (J = U.sibling);
        var tt = v(d, U, m[Z], S);
        if (tt === null) {
          U === null && (U = J);
          break;
        }
        (t && U && tt.alternate === null && l(d, U),
          (o = u(tt, o, Z)),
          P === null ? (B = tt) : (P.sibling = tt),
          (P = tt),
          (U = J));
      }
      if (Z === m.length) return (e(d, U), k && ql(d, Z), B);
      if (U === null) {
        for (; Z < m.length; Z++)
          ((U = z(d, m[Z], S)),
            U !== null &&
              ((o = u(U, o, Z)),
              P === null ? (B = U) : (P.sibling = U),
              (P = U)));
        return (k && ql(d, Z), B);
      }
      for (U = a(U); Z < m.length; Z++)
        ((J = p(U, d, Z, m[Z], S)),
          J !== null &&
            (t && J.alternate !== null && U.delete(J.key === null ? Z : J.key),
            (o = u(J, o, Z)),
            P === null ? (B = J) : (P.sibling = J),
            (P = J)));
      return (
        t &&
          U.forEach(function (ze) {
            return l(d, ze);
          }),
        k && ql(d, Z),
        B
      );
    }
    function R(d, o, m, S) {
      if (m == null) throw Error(h(151));
      for (
        var B = null, P = null, U = o, Z = (o = 0), J = null, tt = m.next();
        U !== null && !tt.done;
        Z++, tt = m.next()
      ) {
        U.index > Z ? ((J = U), (U = null)) : (J = U.sibling);
        var ze = v(d, U, tt.value, S);
        if (ze === null) {
          U === null && (U = J);
          break;
        }
        (t && U && ze.alternate === null && l(d, U),
          (o = u(ze, o, Z)),
          P === null ? (B = ze) : (P.sibling = ze),
          (P = ze),
          (U = J));
      }
      if (tt.done) return (e(d, U), k && ql(d, Z), B);
      if (U === null) {
        for (; !tt.done; Z++, tt = m.next())
          ((tt = z(d, tt.value, S)),
            tt !== null &&
              ((o = u(tt, o, Z)),
              P === null ? (B = tt) : (P.sibling = tt),
              (P = tt)));
        return (k && ql(d, Z), B);
      }
      for (U = a(U); !tt.done; Z++, tt = m.next())
        ((tt = p(U, d, Z, tt.value, S)),
          tt !== null &&
            (t &&
              tt.alternate !== null &&
              U.delete(tt.key === null ? Z : tt.key),
            (o = u(tt, o, Z)),
            P === null ? (B = tt) : (P.sibling = tt),
            (P = tt)));
      return (
        t &&
          U.forEach(function (n1) {
            return l(d, n1);
          }),
        k && ql(d, Z),
        B
      );
    }
    function st(d, o, m, S) {
      if (
        (typeof m == "object" &&
          m !== null &&
          m.type === Bt &&
          m.key === null &&
          (m = m.props.children),
        typeof m == "object" && m !== null)
      ) {
        switch (m.$$typeof) {
          case kt:
            t: {
              for (var B = m.key; o !== null; ) {
                if (o.key === B) {
                  if (((B = m.type), B === Bt)) {
                    if (o.tag === 7) {
                      (e(d, o.sibling),
                        (S = n(o, m.props.children)),
                        (S.return = d),
                        (d = S));
                      break t;
                    }
                  } else if (
                    o.elementType === B ||
                    (typeof B == "object" &&
                      B !== null &&
                      B.$$typeof === Xt &&
                      Re(B) === o.type)
                  ) {
                    (e(d, o.sibling),
                      (S = n(o, m.props)),
                      Fa(S, m),
                      (S.return = d),
                      (d = S));
                    break t;
                  }
                  e(d, o);
                  break;
                } else l(d, o);
                o = o.sibling;
              }
              m.type === Bt
                ? ((S = Oe(m.props.children, d.mode, S, m.key)),
                  (S.return = d),
                  (d = S))
                : ((S = Ln(m.type, m.key, m.props, null, d.mode, S)),
                  Fa(S, m),
                  (S.return = d),
                  (d = S));
            }
            return c(d);
          case Gt:
            t: {
              for (B = m.key; o !== null; ) {
                if (o.key === B)
                  if (
                    o.tag === 4 &&
                    o.stateNode.containerInfo === m.containerInfo &&
                    o.stateNode.implementation === m.implementation
                  ) {
                    (e(d, o.sibling),
                      (S = n(o, m.children || [])),
                      (S.return = d),
                      (d = S));
                    break t;
                  } else {
                    e(d, o);
                    break;
                  }
                else l(d, o);
                o = o.sibling;
              }
              ((S = Tc(m, d.mode, S)), (S.return = d), (d = S));
            }
            return c(d);
          case Xt:
            return ((m = Re(m)), st(d, o, m, S));
        }
        if (Sl(m)) return O(d, o, m, S);
        if (Zt(m)) {
          if (((B = Zt(m)), typeof B != "function")) throw Error(h(150));
          return ((m = B.call(m)), R(d, o, m, S));
        }
        if (typeof m.then == "function") return st(d, o, In(m), S);
        if (m.$$typeof === Dt) return st(d, o, Fn(d, m), S);
        Pn(d, m);
      }
      return (typeof m == "string" && m !== "") ||
        typeof m == "number" ||
        typeof m == "bigint"
        ? ((m = "" + m),
          o !== null && o.tag === 6
            ? (e(d, o.sibling), (S = n(o, m)), (S.return = d), (d = S))
            : (e(d, o), (S = Nc(m, d.mode, S)), (S.return = d), (d = S)),
          c(d))
        : e(d, o);
    }
    return function (d, o, m, S) {
      try {
        Ja = 0;
        var B = st(d, o, m, S);
        return ((ra = null), B);
      } catch (U) {
        if (U === oa || U === kn) throw U;
        var P = el(29, U, null, d.mode);
        return ((P.lanes = S), (P.return = d), P);
      }
    };
  }
  var Ye = Cf(!0),
    Of = Cf(!1),
    ue = !1;
  function qc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Yc(t, l) {
    ((t = t.updateQueue),
      l.updateQueue === t &&
        (l.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function ce(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ie(t, l, e) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (lt & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (l.next = l) : ((l.next = n.next), (n.next = l)),
        (a.pending = l),
        (l = wn(t)),
        mf(t, null, e),
        l
      );
    }
    return (Vn(t, a, l, e), wn(t));
  }
  function $a(t, l, e) {
    if (
      ((l = l.updateQueue), l !== null && ((l = l.shared), (e & 4194048) !== 0))
    ) {
      var a = l.lanes;
      ((a &= t.pendingLanes), (e |= a), (l.lanes = e), bs(t, e));
    }
  }
  function Gc(t, l) {
    var e = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), e === a)) {
      var n = null,
        u = null;
      if (((e = e.firstBaseUpdate), e !== null)) {
        do {
          var c = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null,
          };
          (u === null ? (n = u = c) : (u = u.next = c), (e = e.next));
        } while (e !== null);
        u === null ? (n = u = l) : (u = u.next = l);
      } else n = u = l;
      ((e = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (t.updateQueue = e));
      return;
    }
    ((t = e.lastBaseUpdate),
      t === null ? (e.firstBaseUpdate = l) : (t.next = l),
      (e.lastBaseUpdate = l));
  }
  var Qc = !1;
  function ka() {
    if (Qc) {
      var t = fa;
      if (t !== null) throw t;
    }
  }
  function Wa(t, l, e, a) {
    Qc = !1;
    var n = t.updateQueue;
    ue = !1;
    var u = n.firstBaseUpdate,
      c = n.lastBaseUpdate,
      i = n.shared.pending;
    if (i !== null) {
      n.shared.pending = null;
      var f = i,
        y = f.next;
      ((f.next = null), c === null ? (u = y) : (c.next = y), (c = f));
      var g = t.alternate;
      g !== null &&
        ((g = g.updateQueue),
        (i = g.lastBaseUpdate),
        i !== c &&
          (i === null ? (g.firstBaseUpdate = y) : (i.next = y),
          (g.lastBaseUpdate = f)));
    }
    if (u !== null) {
      var z = n.baseState;
      ((c = 0), (g = y = f = null), (i = u));
      do {
        var v = i.lane & -536870913,
          p = v !== i.lane;
        if (p ? (K & v) === v : (a & v) === v) {
          (v !== 0 && v === sa && (Qc = !0),
            g !== null &&
              (g = g.next =
                {
                  lane: 0,
                  tag: i.tag,
                  payload: i.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var O = t,
              R = i;
            v = l;
            var st = e;
            switch (R.tag) {
              case 1:
                if (((O = R.payload), typeof O == "function")) {
                  z = O.call(st, z, v);
                  break t;
                }
                z = O;
                break t;
              case 3:
                O.flags = (O.flags & -65537) | 128;
              case 0:
                if (
                  ((O = R.payload),
                  (v = typeof O == "function" ? O.call(st, z, v) : O),
                  v == null)
                )
                  break t;
                z = q({}, z, v);
                break t;
              case 2:
                ue = !0;
            }
          }
          ((v = i.callback),
            v !== null &&
              ((t.flags |= 64),
              p && (t.flags |= 8192),
              (p = n.callbacks),
              p === null ? (n.callbacks = [v]) : p.push(v)));
        } else
          ((p = {
            lane: v,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null,
          }),
            g === null ? ((y = g = p), (f = z)) : (g = g.next = p),
            (c |= v));
        if (((i = i.next), i === null)) {
          if (((i = n.shared.pending), i === null)) break;
          ((p = i),
            (i = p.next),
            (p.next = null),
            (n.lastBaseUpdate = p),
            (n.shared.pending = null));
        }
      } while (!0);
      (g === null && (f = z),
        (n.baseState = f),
        (n.firstBaseUpdate = y),
        (n.lastBaseUpdate = g),
        u === null && (n.shared.lanes = 0),
        (de |= c),
        (t.lanes = c),
        (t.memoizedState = z));
    }
  }
  function Df(t, l) {
    if (typeof t != "function") throw Error(h(191, t));
    t.call(l);
  }
  function Uf(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++) Df(e[t], l);
  }
  var da = r(null),
    tu = r(0);
  function Hf(t, l) {
    ((t = Fl), j(tu, t), j(da, l), (Fl = t | l.baseLanes));
  }
  function Xc() {
    (j(tu, Fl), j(da, da.current));
  }
  function Zc() {
    ((Fl = tu.current), A(da), A(tu));
  }
  var al = r(null),
    vl = null;
  function se(t) {
    var l = t.alternate;
    (j(gt, gt.current & 1),
      j(al, t),
      vl === null &&
        (l === null || da.current !== null || l.memoizedState !== null) &&
        (vl = t));
  }
  function Vc(t) {
    (j(gt, gt.current), j(al, t), vl === null && (vl = t));
  }
  function Bf(t) {
    t.tag === 22
      ? (j(gt, gt.current), j(al, t), vl === null && (vl = t))
      : fe();
  }
  function fe() {
    (j(gt, gt.current), j(al, al.current));
  }
  function nl(t) {
    (A(al), vl === t && (vl = null), A(gt));
  }
  var gt = r(0);
  function lu(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && ((e = e.dehydrated), e === null || $i(e) || ki(e)))
          return l;
      } else if (
        l.tag === 19 &&
        (l.memoizedProps.revealOrder === "forwards" ||
          l.memoizedProps.revealOrder === "backwards" ||
          l.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          l.memoizedProps.revealOrder === "together")
      ) {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        ((l.child.return = l), (l = l.child));
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      ((l.sibling.return = l.return), (l = l.sibling));
    }
    return null;
  }
  var Ql = 0,
    X = null,
    ct = null,
    bt = null,
    eu = !1,
    ha = !1,
    Ge = !1,
    au = 0,
    Ia = 0,
    ma = null,
    Fd = 0;
  function yt() {
    throw Error(h(321));
  }
  function wc(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!ll(t[e], l[e])) return !1;
    return !0;
  }
  function Lc(t, l, e, a, n, u) {
    return (
      (Ql = u),
      (X = l),
      (l.memoizedState = null),
      (l.updateQueue = null),
      (l.lanes = 0),
      (x.H = t === null || t.memoizedState === null ? xo : ci),
      (Ge = !1),
      (u = e(a, n)),
      (Ge = !1),
      ha && (u = qf(l, e, a, n)),
      Rf(t),
      u
    );
  }
  function Rf(t) {
    x.H = ln;
    var l = ct !== null && ct.next !== null;
    if (((Ql = 0), (bt = ct = X = null), (eu = !1), (Ia = 0), (ma = null), l))
      throw Error(h(300));
    t === null ||
      zt ||
      ((t = t.dependencies), t !== null && Jn(t) && (zt = !0));
  }
  function qf(t, l, e, a) {
    X = t;
    var n = 0;
    do {
      if ((ha && (ma = null), (Ia = 0), (ha = !1), 25 <= n))
        throw Error(h(301));
      if (((n += 1), (bt = ct = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((x.H = So), (u = l(e, a)));
    } while (ha);
    return u;
  }
  function $d() {
    var t = x.H,
      l = t.useState()[0];
    return (
      (l = typeof l.then == "function" ? Pa(l) : l),
      (t = t.useState()[0]),
      (ct !== null ? ct.memoizedState : null) !== t && (X.flags |= 1024),
      l
    );
  }
  function Kc() {
    var t = au !== 0;
    return ((au = 0), t);
  }
  function Jc(t, l, e) {
    ((l.updateQueue = t.updateQueue), (l.flags &= -2053), (t.lanes &= ~e));
  }
  function Fc(t) {
    if (eu) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        (l !== null && (l.pending = null), (t = t.next));
      }
      eu = !1;
    }
    ((Ql = 0), (bt = ct = X = null), (ha = !1), (Ia = au = 0), (ma = null));
  }
  function qt() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (bt === null ? (X.memoizedState = bt = t) : (bt = bt.next = t), bt);
  }
  function xt() {
    if (ct === null) {
      var t = X.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ct.next;
    var l = bt === null ? X.memoizedState : bt.next;
    if (l !== null) ((bt = l), (ct = t));
    else {
      if (t === null)
        throw X.alternate === null ? Error(h(467)) : Error(h(310));
      ((ct = t),
        (t = {
          memoizedState: ct.memoizedState,
          baseState: ct.baseState,
          baseQueue: ct.baseQueue,
          queue: ct.queue,
          next: null,
        }),
        bt === null ? (X.memoizedState = bt = t) : (bt = bt.next = t));
    }
    return bt;
  }
  function nu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Pa(t) {
    var l = Ia;
    return (
      (Ia += 1),
      ma === null && (ma = []),
      (t = jf(ma, t, l)),
      (l = X),
      (bt === null ? l.memoizedState : bt.next) === null &&
        ((l = l.alternate),
        (x.H = l === null || l.memoizedState === null ? xo : ci)),
      t
    );
  }
  function uu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Pa(t);
      if (t.$$typeof === Dt) return Mt(t);
    }
    throw Error(h(438, String(t)));
  }
  function $c(t) {
    var l = null,
      e = X.updateQueue;
    if ((e !== null && (l = e.memoCache), l == null)) {
      var a = X.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (l = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (l == null && (l = { data: [], index: 0 }),
      e === null && ((e = nu()), (X.updateQueue = e)),
      (e.memoCache = l),
      (e = l.data[l.index]),
      e === void 0)
    )
      for (e = l.data[l.index] = Array(t), a = 0; a < t; a++) e[a] = Ve;
    return (l.index++, e);
  }
  function Xl(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function cu(t) {
    var l = xt();
    return kc(l, ct, t);
  }
  function kc(t, l, e) {
    var a = t.queue;
    if (a === null) throw Error(h(311));
    a.lastRenderedReducer = e;
    var n = t.baseQueue,
      u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        ((n.next = u.next), (u.next = c));
      }
      ((l.baseQueue = n = u), (a.pending = null));
    }
    if (((u = t.baseState), n === null)) t.memoizedState = u;
    else {
      l = n.next;
      var i = (c = null),
        f = null,
        y = l,
        g = !1;
      do {
        var z = y.lane & -536870913;
        if (z !== y.lane ? (K & z) === z : (Ql & z) === z) {
          var v = y.revertLane;
          if (v === 0)
            (f !== null &&
              (f = f.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: y.action,
                  hasEagerState: y.hasEagerState,
                  eagerState: y.eagerState,
                  next: null,
                }),
              z === sa && (g = !0));
          else if ((Ql & v) === v) {
            ((y = y.next), v === sa && (g = !0));
            continue;
          } else
            ((z = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null,
            }),
              f === null ? ((i = f = z), (c = u)) : (f = f.next = z),
              (X.lanes |= v),
              (de |= v));
          ((z = y.action),
            Ge && e(u, z),
            (u = y.hasEagerState ? y.eagerState : e(u, z)));
        } else
          ((v = {
            lane: z,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null,
          }),
            f === null ? ((i = f = v), (c = u)) : (f = f.next = v),
            (X.lanes |= z),
            (de |= z));
        y = y.next;
      } while (y !== null && y !== l);
      if (
        (f === null ? (c = u) : (f.next = i),
        !ll(u, t.memoizedState) && ((zt = !0), g && ((e = fa), e !== null)))
      )
        throw e;
      ((t.memoizedState = u),
        (t.baseState = c),
        (t.baseQueue = f),
        (a.lastRenderedState = u));
    }
    return (n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
  }
  function Wc(t) {
    var l = xt(),
      e = l.queue;
    if (e === null) throw Error(h(311));
    e.lastRenderedReducer = t;
    var a = e.dispatch,
      n = e.pending,
      u = l.memoizedState;
    if (n !== null) {
      e.pending = null;
      var c = (n = n.next);
      do ((u = t(u, c.action)), (c = c.next));
      while (c !== n);
      (ll(u, l.memoizedState) || (zt = !0),
        (l.memoizedState = u),
        l.baseQueue === null && (l.baseState = u),
        (e.lastRenderedState = u));
    }
    return [u, a];
  }
  function Yf(t, l, e) {
    var a = X,
      n = xt(),
      u = k;
    if (u) {
      if (e === void 0) throw Error(h(407));
      e = e();
    } else e = l();
    var c = !ll((ct || n).memoizedState, e);
    if (
      (c && ((n.memoizedState = e), (zt = !0)),
      (n = n.queue),
      ti(Xf.bind(null, a, n, t), [t]),
      n.getSnapshot !== l || c || (bt !== null && bt.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        ya(9, { destroy: void 0 }, Qf.bind(null, a, n, e, l), null),
        ot === null)
      )
        throw Error(h(349));
      u || (Ql & 127) !== 0 || Gf(a, l, e);
    }
    return e;
  }
  function Gf(t, l, e) {
    ((t.flags |= 16384),
      (t = { getSnapshot: l, value: e }),
      (l = X.updateQueue),
      l === null
        ? ((l = nu()), (X.updateQueue = l), (l.stores = [t]))
        : ((e = l.stores), e === null ? (l.stores = [t]) : e.push(t)));
  }
  function Qf(t, l, e, a) {
    ((l.value = e), (l.getSnapshot = a), Zf(l) && Vf(t));
  }
  function Xf(t, l, e) {
    return e(function () {
      Zf(l) && Vf(t);
    });
  }
  function Zf(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !ll(t, e);
    } catch {
      return !0;
    }
  }
  function Vf(t) {
    var l = Ce(t, 2);
    l !== null && $t(l, t, 2);
  }
  function Ic(t) {
    var l = qt();
    if (typeof t == "function") {
      var e = t;
      if (((t = e()), Ge)) {
        Il(!0);
        try {
          e();
        } finally {
          Il(!1);
        }
      }
    }
    return (
      (l.memoizedState = l.baseState = t),
      (l.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xl,
        lastRenderedState: t,
      }),
      l
    );
  }
  function wf(t, l, e, a) {
    return ((t.baseState = e), kc(t, ct, typeof a == "function" ? a : Xl));
  }
  function kd(t, l, e, a, n) {
    if (fu(t)) throw Error(h(485));
    if (((t = l.action), t !== null)) {
      var u = {
        payload: n,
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
      (x.T !== null ? e(!0) : (u.isTransition = !1),
        a(u),
        (e = l.pending),
        e === null
          ? ((u.next = l.pending = u), Lf(l, u))
          : ((u.next = e.next), (l.pending = e.next = u)));
    }
  }
  function Lf(t, l) {
    var e = l.action,
      a = l.payload,
      n = t.state;
    if (l.isTransition) {
      var u = x.T,
        c = {};
      x.T = c;
      try {
        var i = e(n, a),
          f = x.S;
        (f !== null && f(c, i), Kf(t, l, i));
      } catch (y) {
        Pc(t, l, y);
      } finally {
        (u !== null && c.types !== null && (u.types = c.types), (x.T = u));
      }
    } else
      try {
        ((u = e(n, a)), Kf(t, l, u));
      } catch (y) {
        Pc(t, l, y);
      }
  }
  function Kf(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function"
      ? e.then(
          function (a) {
            Jf(t, l, a);
          },
          function (a) {
            return Pc(t, l, a);
          },
        )
      : Jf(t, l, e);
  }
  function Jf(t, l, e) {
    ((l.status = "fulfilled"),
      (l.value = e),
      Ff(l),
      (t.state = e),
      (l = t.pending),
      l !== null &&
        ((e = l.next),
        e === l ? (t.pending = null) : ((e = e.next), (l.next = e), Lf(t, e))));
  }
  function Pc(t, l, e) {
    var a = t.pending;
    if (((t.pending = null), a !== null)) {
      a = a.next;
      do ((l.status = "rejected"), (l.reason = e), Ff(l), (l = l.next));
      while (l !== a);
    }
    t.action = null;
  }
  function Ff(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function $f(t, l) {
    return l;
  }
  function kf(t, l) {
    if (k) {
      var e = ot.formState;
      if (e !== null) {
        t: {
          var a = X;
          if (k) {
            if (rt) {
              l: {
                for (var n = rt, u = yl; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break l;
                  }
                  if (((n = pl(n.nextSibling)), n === null)) {
                    n = null;
                    break l;
                  }
                }
                ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
              }
              if (n) {
                ((rt = pl(n.nextSibling)), (a = n.data === "F!"));
                break t;
              }
            }
            ae(a);
          }
          a = !1;
        }
        a && (l = e[0]);
      }
    }
    return (
      (e = qt()),
      (e.memoizedState = e.baseState = l),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: $f,
        lastRenderedState: l,
      }),
      (e.queue = a),
      (e = vo.bind(null, X, a)),
      (a.dispatch = e),
      (a = Ic(!1)),
      (u = ui.bind(null, X, !1, a.queue)),
      (a = qt()),
      (n = { state: l, dispatch: null, action: t, pending: null }),
      (a.queue = n),
      (e = kd.bind(null, X, n, u, e)),
      (n.dispatch = e),
      (a.memoizedState = t),
      [l, e, !1]
    );
  }
  function Wf(t) {
    var l = xt();
    return If(l, ct, t);
  }
  function If(t, l, e) {
    if (
      ((l = kc(t, l, $f)[0]),
      (t = cu(Xl)[0]),
      typeof l == "object" && l !== null && typeof l.then == "function")
    )
      try {
        var a = Pa(l);
      } catch (c) {
        throw c === oa ? kn : c;
      }
    else a = l;
    l = xt();
    var n = l.queue,
      u = n.dispatch;
    return (
      e !== l.memoizedState &&
        ((X.flags |= 2048),
        ya(9, { destroy: void 0 }, Wd.bind(null, n, e), null)),
      [a, u, t]
    );
  }
  function Wd(t, l) {
    t.action = l;
  }
  function Pf(t) {
    var l = xt(),
      e = ct;
    if (e !== null) return If(l, e, t);
    (xt(), (l = l.memoizedState), (e = xt()));
    var a = e.queue.dispatch;
    return ((e.memoizedState = t), [l, a, !1]);
  }
  function ya(t, l, e, a) {
    return (
      (t = { tag: t, create: e, deps: a, inst: l, next: null }),
      (l = X.updateQueue),
      l === null && ((l = nu()), (X.updateQueue = l)),
      (e = l.lastEffect),
      e === null
        ? (l.lastEffect = t.next = t)
        : ((a = e.next), (e.next = t), (t.next = a), (l.lastEffect = t)),
      t
    );
  }
  function to() {
    return xt().memoizedState;
  }
  function iu(t, l, e, a) {
    var n = qt();
    ((X.flags |= t),
      (n.memoizedState = ya(
        1 | l,
        { destroy: void 0 },
        e,
        a === void 0 ? null : a,
      )));
  }
  function su(t, l, e, a) {
    var n = xt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    ct !== null && a !== null && wc(a, ct.memoizedState.deps)
      ? (n.memoizedState = ya(l, u, e, a))
      : ((X.flags |= t), (n.memoizedState = ya(1 | l, u, e, a)));
  }
  function lo(t, l) {
    iu(8390656, 8, t, l);
  }
  function ti(t, l) {
    su(2048, 8, t, l);
  }
  function Id(t) {
    X.flags |= 4;
    var l = X.updateQueue;
    if (l === null) ((l = nu()), (X.updateQueue = l), (l.events = [t]));
    else {
      var e = l.events;
      e === null ? (l.events = [t]) : e.push(t);
    }
  }
  function eo(t) {
    var l = xt().memoizedState;
    return (
      Id({ ref: l, nextImpl: t }),
      function () {
        if ((lt & 2) !== 0) throw Error(h(440));
        return l.impl.apply(void 0, arguments);
      }
    );
  }
  function ao(t, l) {
    return su(4, 2, t, l);
  }
  function no(t, l) {
    return su(4, 4, t, l);
  }
  function uo(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function () {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return (
        (t = t()),
        (l.current = t),
        function () {
          l.current = null;
        }
      );
  }
  function co(t, l, e) {
    ((e = e != null ? e.concat([t]) : null), su(4, 4, uo.bind(null, l, t), e));
  }
  function li() {}
  function io(t, l) {
    var e = xt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    return l !== null && wc(l, a[1]) ? a[0] : ((e.memoizedState = [t, l]), t);
  }
  function so(t, l) {
    var e = xt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    if (l !== null && wc(l, a[1])) return a[0];
    if (((a = t()), Ge)) {
      Il(!0);
      try {
        t();
      } finally {
        Il(!1);
      }
    }
    return ((e.memoizedState = [a, l]), a);
  }
  function ei(t, l, e) {
    return e === void 0 || ((Ql & 1073741824) !== 0 && (K & 261930) === 0)
      ? (t.memoizedState = l)
      : ((t.memoizedState = e), (t = o0()), (X.lanes |= t), (de |= t), e);
  }
  function fo(t, l, e, a) {
    return ll(e, l)
      ? e
      : da.current !== null
        ? ((t = ei(t, e, a)), ll(t, l) || (zt = !0), t)
        : (Ql & 42) === 0 || ((Ql & 1073741824) !== 0 && (K & 261930) === 0)
          ? ((zt = !0), (t.memoizedState = e))
          : ((t = o0()), (X.lanes |= t), (de |= t), l);
  }
  function oo(t, l, e, a, n) {
    var u = E.p;
    E.p = u !== 0 && 8 > u ? u : 8;
    var c = x.T,
      i = {};
    ((x.T = i), ui(t, !1, l, e));
    try {
      var f = n(),
        y = x.S;
      if (
        (y !== null && y(i, f),
        f !== null && typeof f == "object" && typeof f.then == "function")
      ) {
        var g = Jd(f, a);
        tn(t, l, g, il(t));
      } else tn(t, l, a, il(t));
    } catch (z) {
      tn(t, l, { then: function () {}, status: "rejected", reason: z }, il());
    } finally {
      ((E.p = u),
        c !== null && i.types !== null && (c.types = i.types),
        (x.T = c));
    }
  }
  function Pd() {}
  function ai(t, l, e, a) {
    if (t.tag !== 5) throw Error(h(476));
    var n = ro(t).queue;
    oo(
      t,
      n,
      l,
      Y,
      e === null
        ? Pd
        : function () {
            return (ho(t), e(a));
          },
    );
  }
  function ro(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: Y,
      baseState: Y,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xl,
        lastRenderedState: Y,
      },
      next: null,
    };
    var e = {};
    return (
      (l.next = {
        memoizedState: e,
        baseState: e,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Xl,
          lastRenderedState: e,
        },
        next: null,
      }),
      (t.memoizedState = l),
      (t = t.alternate),
      t !== null && (t.memoizedState = l),
      l
    );
  }
  function ho(t) {
    var l = ro(t);
    (l.next === null && (l = t.alternate.memoizedState),
      tn(t, l.next.queue, {}, il()));
  }
  function ni() {
    return Mt(gn);
  }
  function mo() {
    return xt().memoizedState;
  }
  function yo() {
    return xt().memoizedState;
  }
  function th(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = il();
          t = ce(e);
          var a = ie(l, t, e);
          (a !== null && ($t(a, l, e), $a(a, l, e)),
            (l = { cache: Uc() }),
            (t.payload = l));
          return;
      }
      l = l.return;
    }
  }
  function lh(t, l, e) {
    var a = il();
    ((e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      fu(t)
        ? po(l, e)
        : ((e = zc(t, l, e, a)), e !== null && ($t(e, t, a), go(e, l, a))));
  }
  function vo(t, l, e) {
    var a = il();
    tn(t, l, e, a);
  }
  function tn(t, l, e, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (fu(t)) po(l, n);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = l.lastRenderedReducer), u !== null)
      )
        try {
          var c = l.lastRenderedState,
            i = u(c, e);
          if (((n.hasEagerState = !0), (n.eagerState = i), ll(i, c)))
            return (Vn(t, l, n, 0), ot === null && Zn(), !1);
        } catch {}
      if (((e = zc(t, l, n, a)), e !== null))
        return ($t(e, t, a), go(e, l, a), !0);
    }
    return !1;
  }
  function ui(t, l, e, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: qi(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      fu(t))
    ) {
      if (l) throw Error(h(479));
    } else ((l = zc(t, e, a, 2)), l !== null && $t(l, t, 2));
  }
  function fu(t) {
    var l = t.alternate;
    return t === X || (l !== null && l === X);
  }
  function po(t, l) {
    ha = eu = !0;
    var e = t.pending;
    (e === null ? (l.next = l) : ((l.next = e.next), (e.next = l)),
      (t.pending = l));
  }
  function go(t, l, e) {
    if ((e & 4194048) !== 0) {
      var a = l.lanes;
      ((a &= t.pendingLanes), (e |= a), (l.lanes = e), bs(t, e));
    }
  }
  var ln = {
    readContext: Mt,
    use: uu,
    useCallback: yt,
    useContext: yt,
    useEffect: yt,
    useImperativeHandle: yt,
    useLayoutEffect: yt,
    useInsertionEffect: yt,
    useMemo: yt,
    useReducer: yt,
    useRef: yt,
    useState: yt,
    useDebugValue: yt,
    useDeferredValue: yt,
    useTransition: yt,
    useSyncExternalStore: yt,
    useId: yt,
    useHostTransitionStatus: yt,
    useFormState: yt,
    useActionState: yt,
    useOptimistic: yt,
    useMemoCache: yt,
    useCacheRefresh: yt,
  };
  ln.useEffectEvent = yt;
  var xo = {
      readContext: Mt,
      use: uu,
      useCallback: function (t, l) {
        return ((qt().memoizedState = [t, l === void 0 ? null : l]), t);
      },
      useContext: Mt,
      useEffect: lo,
      useImperativeHandle: function (t, l, e) {
        ((e = e != null ? e.concat([t]) : null),
          iu(4194308, 4, uo.bind(null, l, t), e));
      },
      useLayoutEffect: function (t, l) {
        return iu(4194308, 4, t, l);
      },
      useInsertionEffect: function (t, l) {
        iu(4, 2, t, l);
      },
      useMemo: function (t, l) {
        var e = qt();
        l = l === void 0 ? null : l;
        var a = t();
        if (Ge) {
          Il(!0);
          try {
            t();
          } finally {
            Il(!1);
          }
        }
        return ((e.memoizedState = [a, l]), a);
      },
      useReducer: function (t, l, e) {
        var a = qt();
        if (e !== void 0) {
          var n = e(l);
          if (Ge) {
            Il(!0);
            try {
              e(l);
            } finally {
              Il(!1);
            }
          }
        } else n = l;
        return (
          (a.memoizedState = a.baseState = n),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (a.queue = t),
          (t = t.dispatch = lh.bind(null, X, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var l = qt();
        return ((t = { current: t }), (l.memoizedState = t));
      },
      useState: function (t) {
        t = Ic(t);
        var l = t.queue,
          e = vo.bind(null, X, l);
        return ((l.dispatch = e), [t.memoizedState, e]);
      },
      useDebugValue: li,
      useDeferredValue: function (t, l) {
        var e = qt();
        return ei(e, t, l);
      },
      useTransition: function () {
        var t = Ic(!1);
        return (
          (t = oo.bind(null, X, t.queue, !0, !1)),
          (qt().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, l, e) {
        var a = X,
          n = qt();
        if (k) {
          if (e === void 0) throw Error(h(407));
          e = e();
        } else {
          if (((e = l()), ot === null)) throw Error(h(349));
          (K & 127) !== 0 || Gf(a, l, e);
        }
        n.memoizedState = e;
        var u = { value: e, getSnapshot: l };
        return (
          (n.queue = u),
          lo(Xf.bind(null, a, u, t), [t]),
          (a.flags |= 2048),
          ya(9, { destroy: void 0 }, Qf.bind(null, a, u, e, l), null),
          e
        );
      },
      useId: function () {
        var t = qt(),
          l = ot.identifierPrefix;
        if (k) {
          var e = _l,
            a = jl;
          ((e = (a & ~(1 << (32 - tl(a) - 1))).toString(32) + e),
            (l = "_" + l + "R_" + e),
            (e = au++),
            0 < e && (l += "H" + e.toString(32)),
            (l += "_"));
        } else ((e = Fd++), (l = "_" + l + "r_" + e.toString(32) + "_"));
        return (t.memoizedState = l);
      },
      useHostTransitionStatus: ni,
      useFormState: kf,
      useActionState: kf,
      useOptimistic: function (t) {
        var l = qt();
        l.memoizedState = l.baseState = t;
        var e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (l.queue = e),
          (l = ui.bind(null, X, !0, e)),
          (e.dispatch = l),
          [t, l]
        );
      },
      useMemoCache: $c,
      useCacheRefresh: function () {
        return (qt().memoizedState = th.bind(null, X));
      },
      useEffectEvent: function (t) {
        var l = qt(),
          e = { impl: t };
        return (
          (l.memoizedState = e),
          function () {
            if ((lt & 2) !== 0) throw Error(h(440));
            return e.impl.apply(void 0, arguments);
          }
        );
      },
    },
    ci = {
      readContext: Mt,
      use: uu,
      useCallback: io,
      useContext: Mt,
      useEffect: ti,
      useImperativeHandle: co,
      useInsertionEffect: ao,
      useLayoutEffect: no,
      useMemo: so,
      useReducer: cu,
      useRef: to,
      useState: function () {
        return cu(Xl);
      },
      useDebugValue: li,
      useDeferredValue: function (t, l) {
        var e = xt();
        return fo(e, ct.memoizedState, t, l);
      },
      useTransition: function () {
        var t = cu(Xl)[0],
          l = xt().memoizedState;
        return [typeof t == "boolean" ? t : Pa(t), l];
      },
      useSyncExternalStore: Yf,
      useId: mo,
      useHostTransitionStatus: ni,
      useFormState: Wf,
      useActionState: Wf,
      useOptimistic: function (t, l) {
        var e = xt();
        return wf(e, ct, t, l);
      },
      useMemoCache: $c,
      useCacheRefresh: yo,
    };
  ci.useEffectEvent = eo;
  var So = {
    readContext: Mt,
    use: uu,
    useCallback: io,
    useContext: Mt,
    useEffect: ti,
    useImperativeHandle: co,
    useInsertionEffect: ao,
    useLayoutEffect: no,
    useMemo: so,
    useReducer: Wc,
    useRef: to,
    useState: function () {
      return Wc(Xl);
    },
    useDebugValue: li,
    useDeferredValue: function (t, l) {
      var e = xt();
      return ct === null ? ei(e, t, l) : fo(e, ct.memoizedState, t, l);
    },
    useTransition: function () {
      var t = Wc(Xl)[0],
        l = xt().memoizedState;
      return [typeof t == "boolean" ? t : Pa(t), l];
    },
    useSyncExternalStore: Yf,
    useId: mo,
    useHostTransitionStatus: ni,
    useFormState: Pf,
    useActionState: Pf,
    useOptimistic: function (t, l) {
      var e = xt();
      return ct !== null
        ? wf(e, ct, t, l)
        : ((e.baseState = t), [t, e.queue.dispatch]);
    },
    useMemoCache: $c,
    useCacheRefresh: yo,
  };
  So.useEffectEvent = eo;
  function ii(t, l, e, a) {
    ((l = t.memoizedState),
      (e = e(a, l)),
      (e = e == null ? l : q({}, l, e)),
      (t.memoizedState = e),
      t.lanes === 0 && (t.updateQueue.baseState = e));
  }
  var si = {
    enqueueSetState: function (t, l, e) {
      t = t._reactInternals;
      var a = il(),
        n = ce(a);
      ((n.payload = l),
        e != null && (n.callback = e),
        (l = ie(t, n, a)),
        l !== null && ($t(l, t, a), $a(l, t, a)));
    },
    enqueueReplaceState: function (t, l, e) {
      t = t._reactInternals;
      var a = il(),
        n = ce(a);
      ((n.tag = 1),
        (n.payload = l),
        e != null && (n.callback = e),
        (l = ie(t, n, a)),
        l !== null && ($t(l, t, a), $a(l, t, a)));
    },
    enqueueForceUpdate: function (t, l) {
      t = t._reactInternals;
      var e = il(),
        a = ce(e);
      ((a.tag = 2),
        l != null && (a.callback = l),
        (l = ie(t, a, e)),
        l !== null && ($t(l, t, e), $a(l, t, e)));
    },
  };
  function bo(t, l, e, a, n, u, c) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, u, c)
        : l.prototype && l.prototype.isPureReactComponent
          ? !Xa(e, a) || !Xa(n, u)
          : !0
    );
  }
  function zo(t, l, e, a) {
    ((t = l.state),
      typeof l.componentWillReceiveProps == "function" &&
        l.componentWillReceiveProps(e, a),
      typeof l.UNSAFE_componentWillReceiveProps == "function" &&
        l.UNSAFE_componentWillReceiveProps(e, a),
      l.state !== t && si.enqueueReplaceState(l, l.state, null));
  }
  function Qe(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var a in l) a !== "ref" && (e[a] = l[a]);
    }
    if ((t = t.defaultProps)) {
      e === l && (e = q({}, e));
      for (var n in t) e[n] === void 0 && (e[n] = t[n]);
    }
    return e;
  }
  function Ao(t) {
    Xn(t);
  }
  function No(t) {
    console.error(t);
  }
  function To(t) {
    Xn(t);
  }
  function ou(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function Eo(t, l, e) {
    try {
      var a = t.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function fi(t, l, e) {
    return (
      (e = ce(e)),
      (e.tag = 3),
      (e.payload = { element: null }),
      (e.callback = function () {
        ou(t, l);
      }),
      e
    );
  }
  function jo(t) {
    return ((t = ce(t)), (t.tag = 3), t);
  }
  function _o(t, l, e, a) {
    var n = e.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      ((t.payload = function () {
        return n(u);
      }),
        (t.callback = function () {
          Eo(l, e, a);
        }));
    }
    var c = e.stateNode;
    c !== null &&
      typeof c.componentDidCatch == "function" &&
      (t.callback = function () {
        (Eo(l, e, a),
          typeof n != "function" &&
            (he === null ? (he = new Set([this])) : he.add(this)));
        var i = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: i !== null ? i : "",
        });
      });
  }
  function eh(t, l, e, a, n) {
    if (
      ((e.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((l = e.alternate),
        l !== null && ia(l, e, n, !0),
        (e = al.current),
        e !== null)
      ) {
        switch (e.tag) {
          case 31:
          case 13:
            return (
              vl === null ? zu() : e.alternate === null && vt === 0 && (vt = 3),
              (e.flags &= -257),
              (e.flags |= 65536),
              (e.lanes = n),
              a === Wn
                ? (e.flags |= 16384)
                : ((l = e.updateQueue),
                  l === null ? (e.updateQueue = new Set([a])) : l.add(a),
                  Hi(t, a, n)),
              !1
            );
          case 22:
            return (
              (e.flags |= 65536),
              a === Wn
                ? (e.flags |= 16384)
                : ((l = e.updateQueue),
                  l === null
                    ? ((l = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (e.updateQueue = l))
                    : ((e = l.retryQueue),
                      e === null ? (l.retryQueue = new Set([a])) : e.add(a)),
                  Hi(t, a, n)),
              !1
            );
        }
        throw Error(h(435, e.tag));
      }
      return (Hi(t, a, n), zu(), !1);
    }
    if (k)
      return (
        (l = al.current),
        l !== null
          ? ((l.flags & 65536) === 0 && (l.flags |= 256),
            (l.flags |= 65536),
            (l.lanes = n),
            a !== _c && ((t = Error(h(422), { cause: a })), wa(dl(t, e))))
          : (a !== _c && ((l = Error(h(423), { cause: a })), wa(dl(l, e))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (n &= -n),
            (t.lanes |= n),
            (a = dl(a, e)),
            (n = fi(t.stateNode, a, n)),
            Gc(t, n),
            vt !== 4 && (vt = 2)),
        !1
      );
    var u = Error(h(520), { cause: a });
    if (
      ((u = dl(u, e)),
      on === null ? (on = [u]) : on.push(u),
      vt !== 4 && (vt = 2),
      l === null)
    )
      return !0;
    ((a = dl(a, e)), (e = l));
    do {
      switch (e.tag) {
        case 3:
          return (
            (e.flags |= 65536),
            (t = n & -n),
            (e.lanes |= t),
            (t = fi(e.stateNode, a, t)),
            Gc(e, t),
            !1
          );
        case 1:
          if (
            ((l = e.type),
            (u = e.stateNode),
            (e.flags & 128) === 0 &&
              (typeof l.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (he === null || !he.has(u)))))
          )
            return (
              (e.flags |= 65536),
              (n &= -n),
              (e.lanes |= n),
              (n = jo(n)),
              _o(n, t, e, a),
              Gc(e, n),
              !1
            );
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var oi = Error(h(461)),
    zt = !1;
  function Ct(t, l, e, a) {
    l.child = t === null ? Of(l, null, e, a) : Ye(l, t.child, e, a);
  }
  function Mo(t, l, e, a, n) {
    e = e.render;
    var u = l.ref;
    if ("ref" in a) {
      var c = {};
      for (var i in a) i !== "ref" && (c[i] = a[i]);
    } else c = a;
    return (
      He(l),
      (a = Lc(t, l, e, c, u, n)),
      (i = Kc()),
      t !== null && !zt
        ? (Jc(t, l, n), Zl(t, l, n))
        : (k && i && Ec(l), (l.flags |= 1), Ct(t, l, a, n), l.child)
    );
  }
  function Co(t, l, e, a, n) {
    if (t === null) {
      var u = e.type;
      return typeof u == "function" &&
        !Ac(u) &&
        u.defaultProps === void 0 &&
        e.compare === null
        ? ((l.tag = 15), (l.type = u), Oo(t, l, u, a, n))
        : ((t = Ln(e.type, null, a, l, l.mode, n)),
          (t.ref = l.ref),
          (t.return = l),
          (l.child = t));
    }
    if (((u = t.child), !gi(t, n))) {
      var c = u.memoizedProps;
      if (
        ((e = e.compare), (e = e !== null ? e : Xa), e(c, a) && t.ref === l.ref)
      )
        return Zl(t, l, n);
    }
    return (
      (l.flags |= 1),
      (t = Rl(u, a)),
      (t.ref = l.ref),
      (t.return = l),
      (l.child = t)
    );
  }
  function Oo(t, l, e, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Xa(u, a) && t.ref === l.ref)
        if (((zt = !1), (l.pendingProps = a = u), gi(t, n)))
          (t.flags & 131072) !== 0 && (zt = !0);
        else return ((l.lanes = t.lanes), Zl(t, l, n));
    }
    return ri(t, l, e, a, n);
  }
  function Do(t, l, e, a) {
    var n = a.children,
      u = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        l.stateNode === null &&
        (l.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((l.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | e : e), t !== null)) {
          for (a = l.child = t.child, n = 0; a !== null; )
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~u;
        } else ((a = 0), (l.child = null));
        return Uo(t, l, u, e, a);
      }
      if ((e & 536870912) !== 0)
        ((l.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && $n(l, u !== null ? u.cachePool : null),
          u !== null ? Hf(l, u) : Xc(),
          Bf(l));
      else
        return (
          (a = l.lanes = 536870912),
          Uo(t, l, u !== null ? u.baseLanes | e : e, e, a)
        );
    } else
      u !== null
        ? ($n(l, u.cachePool), Hf(l, u), fe(), (l.memoizedState = null))
        : (t !== null && $n(l, null), Xc(), fe());
    return (Ct(t, l, n, e), l.child);
  }
  function en(t, l) {
    return (
      (t !== null && t.tag === 22) ||
        l.stateNode !== null ||
        (l.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      l.sibling
    );
  }
  function Uo(t, l, e, a, n) {
    var u = Bc();
    return (
      (u = u === null ? null : { parent: St._currentValue, pool: u }),
      (l.memoizedState = { baseLanes: e, cachePool: u }),
      t !== null && $n(l, null),
      Xc(),
      Bf(l),
      t !== null && ia(t, l, a, !0),
      (l.childLanes = n),
      null
    );
  }
  function ru(t, l) {
    return (
      (l = hu({ mode: l.mode, children: l.children }, t.mode)),
      (l.ref = t.ref),
      (t.child = l),
      (l.return = t),
      l
    );
  }
  function Ho(t, l, e) {
    return (
      Ye(l, t.child, null, e),
      (t = ru(l, l.pendingProps)),
      (t.flags |= 2),
      nl(l),
      (l.memoizedState = null),
      t
    );
  }
  function ah(t, l, e) {
    var a = l.pendingProps,
      n = (l.flags & 128) !== 0;
    if (((l.flags &= -129), t === null)) {
      if (k) {
        if (a.mode === "hidden")
          return ((t = ru(l, a)), (l.lanes = 536870912), en(null, t));
        if (
          (Vc(l),
          (t = rt)
            ? ((t = K0(t, yl)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((l.memoizedState = {
                  dehydrated: t,
                  treeContext: le !== null ? { id: jl, overflow: _l } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (e = vf(t)),
                (e.return = l),
                (l.child = e),
                (_t = l),
                (rt = null)))
            : (t = null),
          t === null)
        )
          throw ae(l);
        return ((l.lanes = 536870912), null);
      }
      return ru(l, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if ((Vc(l), n))
        if (l.flags & 256) ((l.flags &= -257), (l = Ho(t, l, e)));
        else if (l.memoizedState !== null)
          ((l.child = t.child), (l.flags |= 128), (l = null));
        else throw Error(h(558));
      else if (
        (zt || ia(t, l, e, !1), (n = (e & t.childLanes) !== 0), zt || n)
      ) {
        if (
          ((a = ot),
          a !== null && ((c = zs(a, e)), c !== 0 && c !== u.retryLane))
        )
          throw ((u.retryLane = c), Ce(t, c), $t(a, t, c), oi);
        (zu(), (l = Ho(t, l, e)));
      } else
        ((t = u.treeContext),
          (rt = pl(c.nextSibling)),
          (_t = l),
          (k = !0),
          (ee = null),
          (yl = !1),
          t !== null && xf(l, t),
          (l = ru(l, a)),
          (l.flags |= 4096));
      return l;
    }
    return (
      (t = Rl(t.child, { mode: a.mode, children: a.children })),
      (t.ref = l.ref),
      (l.child = t),
      (t.return = l),
      t
    );
  }
  function du(t, l) {
    var e = l.ref;
    if (e === null) t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object") throw Error(h(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function ri(t, l, e, a, n) {
    return (
      He(l),
      (e = Lc(t, l, e, a, void 0, n)),
      (a = Kc()),
      t !== null && !zt
        ? (Jc(t, l, n), Zl(t, l, n))
        : (k && a && Ec(l), (l.flags |= 1), Ct(t, l, e, n), l.child)
    );
  }
  function Bo(t, l, e, a, n, u) {
    return (
      He(l),
      (l.updateQueue = null),
      (e = qf(l, a, e, n)),
      Rf(t),
      (a = Kc()),
      t !== null && !zt
        ? (Jc(t, l, u), Zl(t, l, u))
        : (k && a && Ec(l), (l.flags |= 1), Ct(t, l, e, u), l.child)
    );
  }
  function Ro(t, l, e, a, n) {
    if ((He(l), l.stateNode === null)) {
      var u = aa,
        c = e.contextType;
      (typeof c == "object" && c !== null && (u = Mt(c)),
        (u = new e(a, u)),
        (l.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = si),
        (l.stateNode = u),
        (u._reactInternals = l),
        (u = l.stateNode),
        (u.props = a),
        (u.state = l.memoizedState),
        (u.refs = {}),
        qc(l),
        (c = e.contextType),
        (u.context = typeof c == "object" && c !== null ? Mt(c) : aa),
        (u.state = l.memoizedState),
        (c = e.getDerivedStateFromProps),
        typeof c == "function" && (ii(l, e, c, a), (u.state = l.memoizedState)),
        typeof e.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((c = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          c !== u.state && si.enqueueReplaceState(u, u.state, null),
          Wa(l, a, u, n),
          ka(),
          (u.state = l.memoizedState)),
        typeof u.componentDidMount == "function" && (l.flags |= 4194308),
        (a = !0));
    } else if (t === null) {
      u = l.stateNode;
      var i = l.memoizedProps,
        f = Qe(e, i);
      u.props = f;
      var y = u.context,
        g = e.contextType;
      ((c = aa), typeof g == "object" && g !== null && (c = Mt(g)));
      var z = e.getDerivedStateFromProps;
      ((g =
        typeof z == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (i = l.pendingProps !== i),
        g ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((i || y !== c) && zo(l, u, a, c)),
        (ue = !1));
      var v = l.memoizedState;
      ((u.state = v),
        Wa(l, a, u, n),
        ka(),
        (y = l.memoizedState),
        i || v !== y || ue
          ? (typeof z == "function" && (ii(l, e, z, a), (y = l.memoizedState)),
            (f = ue || bo(l, e, f, a, v, y, c))
              ? (g ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (l.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (l.flags |= 4194308),
                (l.memoizedProps = a),
                (l.memoizedState = y)),
            (u.props = a),
            (u.state = y),
            (u.context = c),
            (a = f))
          : (typeof u.componentDidMount == "function" && (l.flags |= 4194308),
            (a = !1)));
    } else {
      ((u = l.stateNode),
        Yc(t, l),
        (c = l.memoizedProps),
        (g = Qe(e, c)),
        (u.props = g),
        (z = l.pendingProps),
        (v = u.context),
        (y = e.contextType),
        (f = aa),
        typeof y == "object" && y !== null && (f = Mt(y)),
        (i = e.getDerivedStateFromProps),
        (y =
          typeof i == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((c !== z || v !== f) && zo(l, u, a, f)),
        (ue = !1),
        (v = l.memoizedState),
        (u.state = v),
        Wa(l, a, u, n),
        ka());
      var p = l.memoizedState;
      c !== z ||
      v !== p ||
      ue ||
      (t !== null && t.dependencies !== null && Jn(t.dependencies))
        ? (typeof i == "function" && (ii(l, e, i, a), (p = l.memoizedState)),
          (g =
            ue ||
            bo(l, e, g, a, v, p, f) ||
            (t !== null && t.dependencies !== null && Jn(t.dependencies)))
            ? (y ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(a, p, f),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(a, p, f)),
              typeof u.componentDidUpdate == "function" && (l.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (l.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (c === t.memoizedProps && v === t.memoizedState) ||
                (l.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (c === t.memoizedProps && v === t.memoizedState) ||
                (l.flags |= 1024),
              (l.memoizedProps = a),
              (l.memoizedState = p)),
          (u.props = a),
          (u.state = p),
          (u.context = f),
          (a = g))
        : (typeof u.componentDidUpdate != "function" ||
            (c === t.memoizedProps && v === t.memoizedState) ||
            (l.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (c === t.memoizedProps && v === t.memoizedState) ||
            (l.flags |= 1024),
          (a = !1));
    }
    return (
      (u = a),
      du(t, l),
      (a = (l.flags & 128) !== 0),
      u || a
        ? ((u = l.stateNode),
          (e =
            a && typeof e.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (l.flags |= 1),
          t !== null && a
            ? ((l.child = Ye(l, t.child, null, n)),
              (l.child = Ye(l, null, e, n)))
            : Ct(t, l, e, n),
          (l.memoizedState = u.state),
          (t = l.child))
        : (t = Zl(t, l, n)),
      t
    );
  }
  function qo(t, l, e, a) {
    return (De(), (l.flags |= 256), Ct(t, l, e, a), l.child);
  }
  var di = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function hi(t) {
    return { baseLanes: t, cachePool: Tf() };
  }
  function mi(t, l, e) {
    return ((t = t !== null ? t.childLanes & ~e : 0), l && (t |= cl), t);
  }
  function Yo(t, l, e) {
    var a = l.pendingProps,
      n = !1,
      u = (l.flags & 128) !== 0,
      c;
    if (
      ((c = u) ||
        (c =
          t !== null && t.memoizedState === null ? !1 : (gt.current & 2) !== 0),
      c && ((n = !0), (l.flags &= -129)),
      (c = (l.flags & 32) !== 0),
      (l.flags &= -33),
      t === null)
    ) {
      if (k) {
        if (
          (n ? se(l) : fe(),
          (t = rt)
            ? ((t = K0(t, yl)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((l.memoizedState = {
                  dehydrated: t,
                  treeContext: le !== null ? { id: jl, overflow: _l } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (e = vf(t)),
                (e.return = l),
                (l.child = e),
                (_t = l),
                (rt = null)))
            : (t = null),
          t === null)
        )
          throw ae(l);
        return (ki(t) ? (l.lanes = 32) : (l.lanes = 536870912), null);
      }
      var i = a.children;
      return (
        (a = a.fallback),
        n
          ? (fe(),
            (n = l.mode),
            (i = hu({ mode: "hidden", children: i }, n)),
            (a = Oe(a, n, e, null)),
            (i.return = l),
            (a.return = l),
            (i.sibling = a),
            (l.child = i),
            (a = l.child),
            (a.memoizedState = hi(e)),
            (a.childLanes = mi(t, c, e)),
            (l.memoizedState = di),
            en(null, a))
          : (se(l), yi(l, i))
      );
    }
    var f = t.memoizedState;
    if (f !== null && ((i = f.dehydrated), i !== null)) {
      if (u)
        l.flags & 256
          ? (se(l), (l.flags &= -257), (l = vi(t, l, e)))
          : l.memoizedState !== null
            ? (fe(), (l.child = t.child), (l.flags |= 128), (l = null))
            : (fe(),
              (i = a.fallback),
              (n = l.mode),
              (a = hu({ mode: "visible", children: a.children }, n)),
              (i = Oe(i, n, e, null)),
              (i.flags |= 2),
              (a.return = l),
              (i.return = l),
              (a.sibling = i),
              (l.child = a),
              Ye(l, t.child, null, e),
              (a = l.child),
              (a.memoizedState = hi(e)),
              (a.childLanes = mi(t, c, e)),
              (l.memoizedState = di),
              (l = en(null, a)));
      else if ((se(l), ki(i))) {
        if (((c = i.nextSibling && i.nextSibling.dataset), c)) var y = c.dgst;
        ((c = y),
          (a = Error(h(419))),
          (a.stack = ""),
          (a.digest = c),
          wa({ value: a, source: null, stack: null }),
          (l = vi(t, l, e)));
      } else if (
        (zt || ia(t, l, e, !1), (c = (e & t.childLanes) !== 0), zt || c)
      ) {
        if (
          ((c = ot),
          c !== null && ((a = zs(c, e)), a !== 0 && a !== f.retryLane))
        )
          throw ((f.retryLane = a), Ce(t, a), $t(c, t, a), oi);
        ($i(i) || zu(), (l = vi(t, l, e)));
      } else
        $i(i)
          ? ((l.flags |= 192), (l.child = t.child), (l = null))
          : ((t = f.treeContext),
            (rt = pl(i.nextSibling)),
            (_t = l),
            (k = !0),
            (ee = null),
            (yl = !1),
            t !== null && xf(l, t),
            (l = yi(l, a.children)),
            (l.flags |= 4096));
      return l;
    }
    return n
      ? (fe(),
        (i = a.fallback),
        (n = l.mode),
        (f = t.child),
        (y = f.sibling),
        (a = Rl(f, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = f.subtreeFlags & 65011712),
        y !== null ? (i = Rl(y, i)) : ((i = Oe(i, n, e, null)), (i.flags |= 2)),
        (i.return = l),
        (a.return = l),
        (a.sibling = i),
        (l.child = a),
        en(null, a),
        (a = l.child),
        (i = t.child.memoizedState),
        i === null
          ? (i = hi(e))
          : ((n = i.cachePool),
            n !== null
              ? ((f = St._currentValue),
                (n = n.parent !== f ? { parent: f, pool: f } : n))
              : (n = Tf()),
            (i = { baseLanes: i.baseLanes | e, cachePool: n })),
        (a.memoizedState = i),
        (a.childLanes = mi(t, c, e)),
        (l.memoizedState = di),
        en(t.child, a))
      : (se(l),
        (e = t.child),
        (t = e.sibling),
        (e = Rl(e, { mode: "visible", children: a.children })),
        (e.return = l),
        (e.sibling = null),
        t !== null &&
          ((c = l.deletions),
          c === null ? ((l.deletions = [t]), (l.flags |= 16)) : c.push(t)),
        (l.child = e),
        (l.memoizedState = null),
        e);
  }
  function yi(t, l) {
    return (
      (l = hu({ mode: "visible", children: l }, t.mode)),
      (l.return = t),
      (t.child = l)
    );
  }
  function hu(t, l) {
    return ((t = el(22, t, null, l)), (t.lanes = 0), t);
  }
  function vi(t, l, e) {
    return (
      Ye(l, t.child, null, e),
      (t = yi(l, l.pendingProps.children)),
      (t.flags |= 2),
      (l.memoizedState = null),
      t
    );
  }
  function Go(t, l, e) {
    t.lanes |= l;
    var a = t.alternate;
    (a !== null && (a.lanes |= l), Oc(t.return, l, e));
  }
  function pi(t, l, e, a, n, u) {
    var c = t.memoizedState;
    c === null
      ? (t.memoizedState = {
          isBackwards: l,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: e,
          tailMode: n,
          treeForkCount: u,
        })
      : ((c.isBackwards = l),
        (c.rendering = null),
        (c.renderingStartTime = 0),
        (c.last = a),
        (c.tail = e),
        (c.tailMode = n),
        (c.treeForkCount = u));
  }
  function Qo(t, l, e) {
    var a = l.pendingProps,
      n = a.revealOrder,
      u = a.tail;
    a = a.children;
    var c = gt.current,
      i = (c & 2) !== 0;
    if (
      (i ? ((c = (c & 1) | 2), (l.flags |= 128)) : (c &= 1),
      j(gt, c),
      Ct(t, l, a, e),
      (a = k ? Va : 0),
      !i && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && Go(t, e, l);
        else if (t.tag === 19) Go(t, e, l);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (n) {
      case "forwards":
        for (e = l.child, n = null; e !== null; )
          ((t = e.alternate),
            t !== null && lu(t) === null && (n = e),
            (e = e.sibling));
        ((e = n),
          e === null
            ? ((n = l.child), (l.child = null))
            : ((n = e.sibling), (e.sibling = null)),
          pi(l, !1, n, e, u, a));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (e = null, n = l.child, l.child = null; n !== null; ) {
          if (((t = n.alternate), t !== null && lu(t) === null)) {
            l.child = n;
            break;
          }
          ((t = n.sibling), (n.sibling = e), (e = n), (n = t));
        }
        pi(l, !0, e, null, u, a);
        break;
      case "together":
        pi(l, !1, null, null, void 0, a);
        break;
      default:
        l.memoizedState = null;
    }
    return l.child;
  }
  function Zl(t, l, e) {
    if (
      (t !== null && (l.dependencies = t.dependencies),
      (de |= l.lanes),
      (e & l.childLanes) === 0)
    )
      if (t !== null) {
        if ((ia(t, l, e, !1), (e & l.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && l.child !== t.child) throw Error(h(153));
    if (l.child !== null) {
      for (
        t = l.child, e = Rl(t, t.pendingProps), l.child = e, e.return = l;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (e = e.sibling = Rl(t, t.pendingProps)),
          (e.return = l));
      e.sibling = null;
    }
    return l.child;
  }
  function gi(t, l) {
    return (t.lanes & l) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Jn(t)));
  }
  function nh(t, l, e) {
    switch (l.tag) {
      case 3:
        (Rt(l, l.stateNode.containerInfo),
          ne(l, St, t.memoizedState.cache),
          De());
        break;
      case 27:
      case 5:
        _a(l);
        break;
      case 4:
        Rt(l, l.stateNode.containerInfo);
        break;
      case 10:
        ne(l, l.type, l.memoizedProps.value);
        break;
      case 31:
        if (l.memoizedState !== null) return ((l.flags |= 128), Vc(l), null);
        break;
      case 13:
        var a = l.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (se(l), (l.flags |= 128), null)
            : (e & l.child.childLanes) !== 0
              ? Yo(t, l, e)
              : (se(l), (t = Zl(t, l, e)), t !== null ? t.sibling : null);
        se(l);
        break;
      case 19:
        var n = (t.flags & 128) !== 0;
        if (
          ((a = (e & l.childLanes) !== 0),
          a || (ia(t, l, e, !1), (a = (e & l.childLanes) !== 0)),
          n)
        ) {
          if (a) return Qo(t, l, e);
          l.flags |= 128;
        }
        if (
          ((n = l.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          j(gt, gt.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((l.lanes = 0), Do(t, l, e, l.pendingProps));
      case 24:
        ne(l, St, t.memoizedState.cache);
    }
    return Zl(t, l, e);
  }
  function Xo(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps) zt = !0;
      else {
        if (!gi(t, e) && (l.flags & 128) === 0) return ((zt = !1), nh(t, l, e));
        zt = (t.flags & 131072) !== 0;
      }
    else ((zt = !1), k && (l.flags & 1048576) !== 0 && gf(l, Va, l.index));
    switch (((l.lanes = 0), l.tag)) {
      case 16:
        t: {
          var a = l.pendingProps;
          if (((t = Re(l.elementType)), (l.type = t), typeof t == "function"))
            Ac(t)
              ? ((a = Qe(t, a)), (l.tag = 1), (l = Ro(null, l, t, a, e)))
              : ((l.tag = 0), (l = ri(null, l, t, a, e)));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === sl) {
                ((l.tag = 11), (l = Mo(null, l, t, a, e)));
                break t;
              } else if (n === $) {
                ((l.tag = 14), (l = Co(null, l, t, a, e)));
                break t;
              }
            }
            throw ((l = Dl(t) || t), Error(h(306, l, "")));
          }
        }
        return l;
      case 0:
        return ri(t, l, l.type, l.pendingProps, e);
      case 1:
        return ((a = l.type), (n = Qe(a, l.pendingProps)), Ro(t, l, a, n, e));
      case 3:
        t: {
          if ((Rt(l, l.stateNode.containerInfo), t === null))
            throw Error(h(387));
          a = l.pendingProps;
          var u = l.memoizedState;
          ((n = u.element), Yc(t, l), Wa(l, a, null, e));
          var c = l.memoizedState;
          if (
            ((a = c.cache),
            ne(l, St, a),
            a !== u.cache && Dc(l, [St], e, !0),
            ka(),
            (a = c.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: a, isDehydrated: !1, cache: c.cache }),
              (l.updateQueue.baseState = u),
              (l.memoizedState = u),
              l.flags & 256)
            ) {
              l = qo(t, l, a, e);
              break t;
            } else if (a !== n) {
              ((n = dl(Error(h(424)), l)), wa(n), (l = qo(t, l, a, e)));
              break t;
            } else
              for (
                t = l.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  rt = pl(t.firstChild),
                  _t = l,
                  k = !0,
                  ee = null,
                  yl = !0,
                  e = Of(l, null, a, e),
                  l.child = e;
                e;
              )
                ((e.flags = (e.flags & -3) | 4096), (e = e.sibling));
          else {
            if ((De(), a === n)) {
              l = Zl(t, l, e);
              break t;
            }
            Ct(t, l, a, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return (
          du(t, l),
          t === null
            ? (e = I0(l.type, null, l.pendingProps, null))
              ? (l.memoizedState = e)
              : k ||
                ((e = l.type),
                (t = l.pendingProps),
                (a = Mu(V.current).createElement(e)),
                (a[jt] = l),
                (a[Vt] = t),
                Ot(a, e, t),
                Tt(a),
                (l.stateNode = a))
            : (l.memoizedState = I0(
                l.type,
                t.memoizedProps,
                l.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          _a(l),
          t === null &&
            k &&
            ((a = l.stateNode = $0(l.type, l.pendingProps, V.current)),
            (_t = l),
            (yl = !0),
            (n = rt),
            pe(l.type) ? ((Wi = n), (rt = pl(a.firstChild))) : (rt = n)),
          Ct(t, l, l.pendingProps.children, e),
          du(t, l),
          t === null && (l.flags |= 4194304),
          l.child
        );
      case 5:
        return (
          t === null &&
            k &&
            ((n = a = rt) &&
              ((a = Hh(a, l.type, l.pendingProps, yl)),
              a !== null
                ? ((l.stateNode = a),
                  (_t = l),
                  (rt = pl(a.firstChild)),
                  (yl = !1),
                  (n = !0))
                : (n = !1)),
            n || ae(l)),
          _a(l),
          (n = l.type),
          (u = l.pendingProps),
          (c = t !== null ? t.memoizedProps : null),
          (a = u.children),
          Ki(n, u) ? (a = null) : c !== null && Ki(n, c) && (l.flags |= 32),
          l.memoizedState !== null &&
            ((n = Lc(t, l, $d, null, null, e)), (gn._currentValue = n)),
          du(t, l),
          Ct(t, l, a, e),
          l.child
        );
      case 6:
        return (
          t === null &&
            k &&
            ((t = e = rt) &&
              ((e = Bh(e, l.pendingProps, yl)),
              e !== null
                ? ((l.stateNode = e), (_t = l), (rt = null), (t = !0))
                : (t = !1)),
            t || ae(l)),
          null
        );
      case 13:
        return Yo(t, l, e);
      case 4:
        return (
          Rt(l, l.stateNode.containerInfo),
          (a = l.pendingProps),
          t === null ? (l.child = Ye(l, null, a, e)) : Ct(t, l, a, e),
          l.child
        );
      case 11:
        return Mo(t, l, l.type, l.pendingProps, e);
      case 7:
        return (Ct(t, l, l.pendingProps, e), l.child);
      case 8:
        return (Ct(t, l, l.pendingProps.children, e), l.child);
      case 12:
        return (Ct(t, l, l.pendingProps.children, e), l.child);
      case 10:
        return (
          (a = l.pendingProps),
          ne(l, l.type, a.value),
          Ct(t, l, a.children, e),
          l.child
        );
      case 9:
        return (
          (n = l.type._context),
          (a = l.pendingProps.children),
          He(l),
          (n = Mt(n)),
          (a = a(n)),
          (l.flags |= 1),
          Ct(t, l, a, e),
          l.child
        );
      case 14:
        return Co(t, l, l.type, l.pendingProps, e);
      case 15:
        return Oo(t, l, l.type, l.pendingProps, e);
      case 19:
        return Qo(t, l, e);
      case 31:
        return ah(t, l, e);
      case 22:
        return Do(t, l, e, l.pendingProps);
      case 24:
        return (
          He(l),
          (a = Mt(St)),
          t === null
            ? ((n = Bc()),
              n === null &&
                ((n = ot),
                (u = Uc()),
                (n.pooledCache = u),
                u.refCount++,
                u !== null && (n.pooledCacheLanes |= e),
                (n = u)),
              (l.memoizedState = { parent: a, cache: n }),
              qc(l),
              ne(l, St, n))
            : ((t.lanes & e) !== 0 && (Yc(t, l), Wa(l, null, null, e), ka()),
              (n = t.memoizedState),
              (u = l.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (l.memoizedState = n),
                  l.lanes === 0 &&
                    (l.memoizedState = l.updateQueue.baseState = n),
                  ne(l, St, a))
                : ((a = u.cache),
                  ne(l, St, a),
                  a !== n.cache && Dc(l, [St], e, !0))),
          Ct(t, l, l.pendingProps.children, e),
          l.child
        );
      case 29:
        throw l.pendingProps;
    }
    throw Error(h(156, l.tag));
  }
  function Vl(t) {
    t.flags |= 4;
  }
  function xi(t, l, e, a, n) {
    if (((l = (t.mode & 32) !== 0) && (l = !1), l)) {
      if (((t.flags |= 16777216), (n & 335544128) === n))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (m0()) t.flags |= 8192;
        else throw ((qe = Wn), Rc);
    } else t.flags &= -16777217;
  }
  function Zo(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !ar(l)))
      if (m0()) t.flags |= 8192;
      else throw ((qe = Wn), Rc);
  }
  function mu(t, l) {
    (l !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((l = t.tag !== 22 ? xs() : 536870912), (t.lanes |= l), (xa |= l)));
  }
  function an(t, l) {
    if (!k)
      switch (t.tailMode) {
        case "hidden":
          l = t.tail;
          for (var e = null; l !== null; )
            (l.alternate !== null && (e = l), (l = l.sibling));
          e === null ? (t.tail = null) : (e.sibling = null);
          break;
        case "collapsed":
          e = t.tail;
          for (var a = null; e !== null; )
            (e.alternate !== null && (a = e), (e = e.sibling));
          a === null
            ? l || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function dt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child,
      e = 0,
      a = 0;
    if (l)
      for (var n = t.child; n !== null; )
        ((e |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 65011712),
          (a |= n.flags & 65011712),
          (n.return = t),
          (n = n.sibling));
    else
      for (n = t.child; n !== null; )
        ((e |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = t),
          (n = n.sibling));
    return ((t.subtreeFlags |= a), (t.childLanes = e), l);
  }
  function uh(t, l, e) {
    var a = l.pendingProps;
    switch ((jc(l), l.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (dt(l), null);
      case 1:
        return (dt(l), null);
      case 3:
        return (
          (e = l.stateNode),
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          l.memoizedState.cache !== a && (l.flags |= 2048),
          Gl(St),
          pt(),
          e.pendingContext &&
            ((e.context = e.pendingContext), (e.pendingContext = null)),
          (t === null || t.child === null) &&
            (ca(l)
              ? Vl(l)
              : t === null ||
                (t.memoizedState.isDehydrated && (l.flags & 256) === 0) ||
                ((l.flags |= 1024), Mc())),
          dt(l),
          null
        );
      case 26:
        var n = l.type,
          u = l.memoizedState;
        return (
          t === null
            ? (Vl(l),
              u !== null ? (dt(l), Zo(l, u)) : (dt(l), xi(l, n, null, a, e)))
            : u
              ? u !== t.memoizedState
                ? (Vl(l), dt(l), Zo(l, u))
                : (dt(l), (l.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== a && Vl(l),
                dt(l),
                xi(l, n, t, a, e)),
          null
        );
      case 27:
        if (
          (Tn(l),
          (e = V.current),
          (n = l.type),
          t !== null && l.stateNode != null)
        )
          t.memoizedProps !== a && Vl(l);
        else {
          if (!a) {
            if (l.stateNode === null) throw Error(h(166));
            return (dt(l), null);
          }
          ((t = D.current),
            ca(l) ? Sf(l) : ((t = $0(n, a, e)), (l.stateNode = t), Vl(l)));
        }
        return (dt(l), null);
      case 5:
        if ((Tn(l), (n = l.type), t !== null && l.stateNode != null))
          t.memoizedProps !== a && Vl(l);
        else {
          if (!a) {
            if (l.stateNode === null) throw Error(h(166));
            return (dt(l), null);
          }
          if (((u = D.current), ca(l))) Sf(l);
          else {
            var c = Mu(V.current);
            switch (u) {
              case 1:
                u = c.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                u = c.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((u = c.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof a.is == "string"
                        ? c.createElement("select", { is: a.is })
                        : c.createElement("select")),
                      a.multiple
                        ? (u.multiple = !0)
                        : a.size && (u.size = a.size));
                    break;
                  default:
                    u =
                      typeof a.is == "string"
                        ? c.createElement(n, { is: a.is })
                        : c.createElement(n);
                }
            }
            ((u[jt] = l), (u[Vt] = a));
            t: for (c = l.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6) u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                ((c.child.return = c), (c = c.child));
                continue;
              }
              if (c === l) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === l) break t;
                c = c.return;
              }
              ((c.sibling.return = c.return), (c = c.sibling));
            }
            l.stateNode = u;
            t: switch ((Ot(u, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Vl(l);
          }
        }
        return (
          dt(l),
          xi(l, l.type, t === null ? null : t.memoizedProps, l.pendingProps, e),
          null
        );
      case 6:
        if (t && l.stateNode != null) t.memoizedProps !== a && Vl(l);
        else {
          if (typeof a != "string" && l.stateNode === null) throw Error(h(166));
          if (((t = V.current), ca(l))) {
            if (
              ((t = l.stateNode),
              (e = l.memoizedProps),
              (a = null),
              (n = _t),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((t[jt] = l),
              (t = !!(
                t.nodeValue === e ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                Y0(t.nodeValue, e)
              )),
              t || ae(l, !0));
          } else
            ((t = Mu(t).createTextNode(a)), (t[jt] = l), (l.stateNode = t));
        }
        return (dt(l), null);
      case 31:
        if (((e = l.memoizedState), t === null || t.memoizedState !== null)) {
          if (((a = ca(l)), e !== null)) {
            if (t === null) {
              if (!a) throw Error(h(318));
              if (
                ((t = l.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(h(557));
              t[jt] = l;
            } else
              (De(),
                (l.flags & 128) === 0 && (l.memoizedState = null),
                (l.flags |= 4));
            (dt(l), (t = !1));
          } else
            ((e = Mc()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = e),
              (t = !0));
          if (!t) return l.flags & 256 ? (nl(l), l) : (nl(l), null);
          if ((l.flags & 128) !== 0) throw Error(h(558));
        }
        return (dt(l), null);
      case 13:
        if (
          ((a = l.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((n = ca(l)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!n) throw Error(h(318));
              if (
                ((n = l.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(h(317));
              n[jt] = l;
            } else
              (De(),
                (l.flags & 128) === 0 && (l.memoizedState = null),
                (l.flags |= 4));
            (dt(l), (n = !1));
          } else
            ((n = Mc()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return l.flags & 256 ? (nl(l), l) : (nl(l), null);
        }
        return (
          nl(l),
          (l.flags & 128) !== 0
            ? ((l.lanes = e), l)
            : ((e = a !== null),
              (t = t !== null && t.memoizedState !== null),
              e &&
                ((a = l.child),
                (n = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (n = a.alternate.memoizedState.cachePool.pool),
                (u = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (u = a.memoizedState.cachePool.pool),
                u !== n && (a.flags |= 2048)),
              e !== t && e && (l.child.flags |= 8192),
              mu(l, l.updateQueue),
              dt(l),
              null)
        );
      case 4:
        return (pt(), t === null && Xi(l.stateNode.containerInfo), dt(l), null);
      case 10:
        return (Gl(l.type), dt(l), null);
      case 19:
        if ((A(gt), (a = l.memoizedState), a === null)) return (dt(l), null);
        if (((n = (l.flags & 128) !== 0), (u = a.rendering), u === null))
          if (n) an(a, !1);
          else {
            if (vt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = l.child; t !== null; ) {
                if (((u = lu(t)), u !== null)) {
                  for (
                    l.flags |= 128,
                      an(a, !1),
                      t = u.updateQueue,
                      l.updateQueue = t,
                      mu(l, t),
                      l.subtreeFlags = 0,
                      t = e,
                      e = l.child;
                    e !== null;
                  )
                    (yf(e, t), (e = e.sibling));
                  return (
                    j(gt, (gt.current & 1) | 2),
                    k && ql(l, a.treeForkCount),
                    l.child
                  );
                }
                t = t.sibling;
              }
            a.tail !== null &&
              It() > xu &&
              ((l.flags |= 128), (n = !0), an(a, !1), (l.lanes = 4194304));
          }
        else {
          if (!n)
            if (((t = lu(u)), t !== null)) {
              if (
                ((l.flags |= 128),
                (n = !0),
                (t = t.updateQueue),
                (l.updateQueue = t),
                mu(l, t),
                an(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !u.alternate &&
                  !k)
              )
                return (dt(l), null);
            } else
              2 * It() - a.renderingStartTime > xu &&
                e !== 536870912 &&
                ((l.flags |= 128), (n = !0), an(a, !1), (l.lanes = 4194304));
          a.isBackwards
            ? ((u.sibling = l.child), (l.child = u))
            : ((t = a.last),
              t !== null ? (t.sibling = u) : (l.child = u),
              (a.last = u));
        }
        return a.tail !== null
          ? ((t = a.tail),
            (a.rendering = t),
            (a.tail = t.sibling),
            (a.renderingStartTime = It()),
            (t.sibling = null),
            (e = gt.current),
            j(gt, n ? (e & 1) | 2 : e & 1),
            k && ql(l, a.treeForkCount),
            t)
          : (dt(l), null);
      case 22:
      case 23:
        return (
          nl(l),
          Zc(),
          (a = l.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== a && (l.flags |= 8192)
            : a && (l.flags |= 8192),
          a
            ? (e & 536870912) !== 0 &&
              (l.flags & 128) === 0 &&
              (dt(l), l.subtreeFlags & 6 && (l.flags |= 8192))
            : dt(l),
          (e = l.updateQueue),
          e !== null && mu(l, e.retryQueue),
          (e = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (e = t.memoizedState.cachePool.pool),
          (a = null),
          l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (a = l.memoizedState.cachePool.pool),
          a !== e && (l.flags |= 2048),
          t !== null && A(Be),
          null
        );
      case 24:
        return (
          (e = null),
          t !== null && (e = t.memoizedState.cache),
          l.memoizedState.cache !== e && (l.flags |= 2048),
          Gl(St),
          dt(l),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(h(156, l.tag));
  }
  function ch(t, l) {
    switch ((jc(l), l.tag)) {
      case 1:
        return (
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 3:
        return (
          Gl(St),
          pt(),
          (t = l.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((l.flags = (t & -65537) | 128), l)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Tn(l), null);
      case 31:
        if (l.memoizedState !== null) {
          if ((nl(l), l.alternate === null)) throw Error(h(340));
          De();
        }
        return (
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 13:
        if (
          (nl(l), (t = l.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (l.alternate === null) throw Error(h(340));
          De();
        }
        return (
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 19:
        return (A(gt), null);
      case 4:
        return (pt(), null);
      case 10:
        return (Gl(l.type), null);
      case 22:
      case 23:
        return (
          nl(l),
          Zc(),
          t !== null && A(Be),
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 24:
        return (Gl(St), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vo(t, l) {
    switch ((jc(l), l.tag)) {
      case 3:
        (Gl(St), pt());
        break;
      case 26:
      case 27:
      case 5:
        Tn(l);
        break;
      case 4:
        pt();
        break;
      case 31:
        l.memoizedState !== null && nl(l);
        break;
      case 13:
        nl(l);
        break;
      case 19:
        A(gt);
        break;
      case 10:
        Gl(l.type);
        break;
      case 22:
      case 23:
        (nl(l), Zc(), t !== null && A(Be));
        break;
      case 24:
        Gl(St);
    }
  }
  function nn(t, l) {
    try {
      var e = l.updateQueue,
        a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        e = n;
        do {
          if ((e.tag & t) === t) {
            a = void 0;
            var u = e.create,
              c = e.inst;
            ((a = u()), (c.destroy = a));
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (i) {
      nt(l, l.return, i);
    }
  }
  function oe(t, l, e) {
    try {
      var a = l.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst,
              i = c.destroy;
            if (i !== void 0) {
              ((c.destroy = void 0), (n = l));
              var f = e,
                y = i;
              try {
                y();
              } catch (g) {
                nt(n, f, g);
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (g) {
      nt(l, l.return, g);
    }
  }
  function wo(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        Uf(l, e);
      } catch (a) {
        nt(t, t.return, a);
      }
    }
  }
  function Lo(t, l, e) {
    ((e.props = Qe(t.type, t.memoizedProps)), (e.state = t.memoizedState));
    try {
      e.componentWillUnmount();
    } catch (a) {
      nt(t, l, a);
    }
  }
  function un(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof e == "function" ? (t.refCleanup = e(a)) : (e.current = a);
      }
    } catch (n) {
      nt(t, l, n);
    }
  }
  function Ml(t, l) {
    var e = t.ref,
      a = t.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          nt(t, l, n);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (n) {
          nt(t, l, n);
        }
      else e.current = null;
  }
  function Ko(t) {
    var l = t.type,
      e = t.memoizedProps,
      a = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break t;
        case "img":
          e.src ? (a.src = e.src) : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (n) {
      nt(t, t.return, n);
    }
  }
  function Si(t, l, e) {
    try {
      var a = t.stateNode;
      (_h(a, t.type, e, l), (a[Vt] = l));
    } catch (n) {
      nt(t, t.return, n);
    }
  }
  function Jo(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && pe(t.type)) ||
      t.tag === 4
    );
  }
  function bi(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || Jo(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && pe(t.type)) ||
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
  function zi(t, l, e) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((t = t.stateNode),
        l
          ? (e.nodeType === 9
              ? e.body
              : e.nodeName === "HTML"
                ? e.ownerDocument.body
                : e
            ).insertBefore(t, l)
          : ((l =
              e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e),
            l.appendChild(t),
            (e = e._reactRootContainer),
            e != null || l.onclick !== null || (l.onclick = Hl)));
    else if (
      a !== 4 &&
      (a === 27 && pe(t.type) && ((e = t.stateNode), (l = null)),
      (t = t.child),
      t !== null)
    )
      for (zi(t, l, e), t = t.sibling; t !== null; )
        (zi(t, l, e), (t = t.sibling));
  }
  function yu(t, l, e) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((t = t.stateNode), l ? e.insertBefore(t, l) : e.appendChild(t));
    else if (
      a !== 4 &&
      (a === 27 && pe(t.type) && (e = t.stateNode), (t = t.child), t !== null)
    )
      for (yu(t, l, e), t = t.sibling; t !== null; )
        (yu(t, l, e), (t = t.sibling));
  }
  function Fo(t) {
    var l = t.stateNode,
      e = t.memoizedProps;
    try {
      for (var a = t.type, n = l.attributes; n.length; )
        l.removeAttributeNode(n[0]);
      (Ot(l, a, e), (l[jt] = t), (l[Vt] = e));
    } catch (u) {
      nt(t, t.return, u);
    }
  }
  var wl = !1,
    At = !1,
    Ai = !1,
    $o = typeof WeakSet == "function" ? WeakSet : Set,
    Et = null;
  function ih(t, l) {
    if (((t = t.containerInfo), (wi = Ru), (t = uf(t)), vc(t))) {
      if ("selectionStart" in t)
        var e = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          e = ((e = t.ownerDocument) && e.defaultView) || window;
          var a = e.getSelection && e.getSelection();
          if (a && a.rangeCount !== 0) {
            e = a.anchorNode;
            var n = a.anchorOffset,
              u = a.focusNode;
            a = a.focusOffset;
            try {
              (e.nodeType, u.nodeType);
            } catch {
              e = null;
              break t;
            }
            var c = 0,
              i = -1,
              f = -1,
              y = 0,
              g = 0,
              z = t,
              v = null;
            l: for (;;) {
              for (
                var p;
                z !== e || (n !== 0 && z.nodeType !== 3) || (i = c + n),
                  z !== u || (a !== 0 && z.nodeType !== 3) || (f = c + a),
                  z.nodeType === 3 && (c += z.nodeValue.length),
                  (p = z.firstChild) !== null;
              )
                ((v = z), (z = p));
              for (;;) {
                if (z === t) break l;
                if (
                  (v === e && ++y === n && (i = c),
                  v === u && ++g === a && (f = c),
                  (p = z.nextSibling) !== null)
                )
                  break;
                ((z = v), (v = z.parentNode));
              }
              z = p;
            }
            e = i === -1 || f === -1 ? null : { start: i, end: f };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (
      Li = { focusedElem: t, selectionRange: e }, Ru = !1, Et = l;
      Et !== null;
    )
      if (
        ((l = Et), (t = l.child), (l.subtreeFlags & 1028) !== 0 && t !== null)
      )
        ((t.return = l), (Et = t));
      else
        for (; Et !== null; ) {
          switch (((l = Et), (u = l.alternate), (t = l.flags), l.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = l.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (e = 0; e < t.length; e++)
                  ((n = t[e]), (n.ref.impl = n.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && u !== null) {
                ((t = void 0),
                  (e = l),
                  (n = u.memoizedProps),
                  (u = u.memoizedState),
                  (a = e.stateNode));
                try {
                  var O = Qe(e.type, n);
                  ((t = a.getSnapshotBeforeUpdate(O, u)),
                    (a.__reactInternalSnapshotBeforeUpdate = t));
                } catch (R) {
                  nt(e, e.return, R);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = l.stateNode.containerInfo), (e = t.nodeType), e === 9)
                )
                  Fi(t);
                else if (e === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Fi(t);
                      break;
                    default:
                      t.textContent = "";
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
            default:
              if ((t & 1024) !== 0) throw Error(h(163));
          }
          if (((t = l.sibling), t !== null)) {
            ((t.return = l.return), (Et = t));
            break;
          }
          Et = l.return;
        }
  }
  function ko(t, l, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Kl(t, e), a & 4 && nn(5, e));
        break;
      case 1:
        if ((Kl(t, e), a & 4))
          if (((t = e.stateNode), l === null))
            try {
              t.componentDidMount();
            } catch (c) {
              nt(e, e.return, c);
            }
          else {
            var n = Qe(e.type, l.memoizedProps);
            l = l.memoizedState;
            try {
              t.componentDidUpdate(n, l, t.__reactInternalSnapshotBeforeUpdate);
            } catch (c) {
              nt(e, e.return, c);
            }
          }
        (a & 64 && wo(e), a & 512 && un(e, e.return));
        break;
      case 3:
        if ((Kl(t, e), a & 64 && ((t = e.updateQueue), t !== null))) {
          if (((l = null), e.child !== null))
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            Uf(t, l);
          } catch (c) {
            nt(e, e.return, c);
          }
        }
        break;
      case 27:
        l === null && a & 4 && Fo(e);
      case 26:
      case 5:
        (Kl(t, e), l === null && a & 4 && Ko(e), a & 512 && un(e, e.return));
        break;
      case 12:
        Kl(t, e);
        break;
      case 31:
        (Kl(t, e), a & 4 && Po(t, e));
        break;
      case 13:
        (Kl(t, e),
          a & 4 && t0(t, e),
          a & 64 &&
            ((t = e.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((e = vh.bind(null, e)), Rh(t, e)))));
        break;
      case 22:
        if (((a = e.memoizedState !== null || wl), !a)) {
          ((l = (l !== null && l.memoizedState !== null) || At), (n = wl));
          var u = At;
          ((wl = a),
            (At = l) && !u ? Jl(t, e, (e.subtreeFlags & 8772) !== 0) : Kl(t, e),
            (wl = n),
            (At = u));
        }
        break;
      case 30:
        break;
      default:
        Kl(t, e);
    }
  }
  function Wo(t) {
    var l = t.alternate;
    (l !== null && ((t.alternate = null), Wo(l)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((l = t.stateNode), l !== null && Pu(l)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var mt = null,
    Lt = !1;
  function Ll(t, l, e) {
    for (e = e.child; e !== null; ) (Io(t, l, e), (e = e.sibling));
  }
  function Io(t, l, e) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
      try {
        Pt.onCommitFiberUnmount(Ma, e);
      } catch {}
    switch (e.tag) {
      case 26:
        (At || Ml(e, l),
          Ll(t, l, e),
          e.memoizedState
            ? e.memoizedState.count--
            : e.stateNode && ((e = e.stateNode), e.parentNode.removeChild(e)));
        break;
      case 27:
        At || Ml(e, l);
        var a = mt,
          n = Lt;
        (pe(e.type) && ((mt = e.stateNode), (Lt = !1)),
          Ll(t, l, e),
          yn(e.stateNode),
          (mt = a),
          (Lt = n));
        break;
      case 5:
        At || Ml(e, l);
      case 6:
        if (
          ((a = mt),
          (n = Lt),
          (mt = null),
          Ll(t, l, e),
          (mt = a),
          (Lt = n),
          mt !== null)
        )
          if (Lt)
            try {
              (mt.nodeType === 9
                ? mt.body
                : mt.nodeName === "HTML"
                  ? mt.ownerDocument.body
                  : mt
              ).removeChild(e.stateNode);
            } catch (u) {
              nt(e, l, u);
            }
          else
            try {
              mt.removeChild(e.stateNode);
            } catch (u) {
              nt(e, l, u);
            }
        break;
      case 18:
        mt !== null &&
          (Lt
            ? ((t = mt),
              w0(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                e.stateNode,
              ),
              ja(t))
            : w0(mt, e.stateNode));
        break;
      case 4:
        ((a = mt),
          (n = Lt),
          (mt = e.stateNode.containerInfo),
          (Lt = !0),
          Ll(t, l, e),
          (mt = a),
          (Lt = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (oe(2, e, l), At || oe(4, e, l), Ll(t, l, e));
        break;
      case 1:
        (At ||
          (Ml(e, l),
          (a = e.stateNode),
          typeof a.componentWillUnmount == "function" && Lo(e, l, a)),
          Ll(t, l, e));
        break;
      case 21:
        Ll(t, l, e);
        break;
      case 22:
        ((At = (a = At) || e.memoizedState !== null), Ll(t, l, e), (At = a));
        break;
      default:
        Ll(t, l, e);
    }
  }
  function Po(t, l) {
    if (
      l.memoizedState === null &&
      ((t = l.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        ja(t);
      } catch (e) {
        nt(l, l.return, e);
      }
    }
  }
  function t0(t, l) {
    if (
      l.memoizedState === null &&
      ((t = l.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        ja(t);
      } catch (e) {
        nt(l, l.return, e);
      }
  }
  function sh(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return (l === null && (l = t.stateNode = new $o()), l);
      case 22:
        return (
          (t = t.stateNode),
          (l = t._retryCache),
          l === null && (l = t._retryCache = new $o()),
          l
        );
      default:
        throw Error(h(435, t.tag));
    }
  }
  function vu(t, l) {
    var e = sh(t);
    l.forEach(function (a) {
      if (!e.has(a)) {
        e.add(a);
        var n = ph.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function Kt(t, l) {
    var e = l.deletions;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a],
          u = t,
          c = l,
          i = c;
        t: for (; i !== null; ) {
          switch (i.tag) {
            case 27:
              if (pe(i.type)) {
                ((mt = i.stateNode), (Lt = !1));
                break t;
              }
              break;
            case 5:
              ((mt = i.stateNode), (Lt = !1));
              break t;
            case 3:
            case 4:
              ((mt = i.stateNode.containerInfo), (Lt = !0));
              break t;
          }
          i = i.return;
        }
        if (mt === null) throw Error(h(160));
        (Io(u, c, n),
          (mt = null),
          (Lt = !1),
          (u = n.alternate),
          u !== null && (u.return = null),
          (n.return = null));
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; ) (l0(l, t), (l = l.sibling));
  }
  var zl = null;
  function l0(t, l) {
    var e = t.alternate,
      a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (Kt(l, t),
          Jt(t),
          a & 4 && (oe(3, t, t.return), nn(3, t), oe(5, t, t.return)));
        break;
      case 1:
        (Kt(l, t),
          Jt(t),
          a & 512 && (At || e === null || Ml(e, e.return)),
          a & 64 &&
            wl &&
            ((t = t.updateQueue),
            t !== null &&
              ((a = t.callbacks),
              a !== null &&
                ((e = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = e === null ? a : e.concat(a))))));
        break;
      case 26:
        var n = zl;
        if (
          (Kt(l, t),
          Jt(t),
          a & 512 && (At || e === null || Ml(e, e.return)),
          a & 4)
        ) {
          var u = e !== null ? e.memoizedState : null;
          if (((a = t.memoizedState), e === null))
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  ((a = t.type),
                    (e = t.memoizedProps),
                    (n = n.ownerDocument || n));
                  l: switch (a) {
                    case "title":
                      ((u = n.getElementsByTagName("title")[0]),
                        (!u ||
                          u[Da] ||
                          u[jt] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = n.createElement(a)),
                          n.head.insertBefore(
                            u,
                            n.querySelector("head > title"),
                          )),
                        Ot(u, a, e),
                        (u[jt] = t),
                        Tt(u),
                        (a = u));
                      break t;
                    case "link":
                      var c = lr("link", "href", n).get(a + (e.href || ""));
                      if (c) {
                        for (var i = 0; i < c.length; i++)
                          if (
                            ((u = c[i]),
                            u.getAttribute("href") ===
                              (e.href == null || e.href === ""
                                ? null
                                : e.href) &&
                              u.getAttribute("rel") ===
                                (e.rel == null ? null : e.rel) &&
                              u.getAttribute("title") ===
                                (e.title == null ? null : e.title) &&
                              u.getAttribute("crossorigin") ===
                                (e.crossOrigin == null ? null : e.crossOrigin))
                          ) {
                            c.splice(i, 1);
                            break l;
                          }
                      }
                      ((u = n.createElement(a)),
                        Ot(u, a, e),
                        n.head.appendChild(u));
                      break;
                    case "meta":
                      if (
                        (c = lr("meta", "content", n).get(
                          a + (e.content || ""),
                        ))
                      ) {
                        for (i = 0; i < c.length; i++)
                          if (
                            ((u = c[i]),
                            u.getAttribute("content") ===
                              (e.content == null ? null : "" + e.content) &&
                              u.getAttribute("name") ===
                                (e.name == null ? null : e.name) &&
                              u.getAttribute("property") ===
                                (e.property == null ? null : e.property) &&
                              u.getAttribute("http-equiv") ===
                                (e.httpEquiv == null ? null : e.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (e.charSet == null ? null : e.charSet))
                          ) {
                            c.splice(i, 1);
                            break l;
                          }
                      }
                      ((u = n.createElement(a)),
                        Ot(u, a, e),
                        n.head.appendChild(u));
                      break;
                    default:
                      throw Error(h(468, a));
                  }
                  ((u[jt] = t), Tt(u), (a = u));
                }
                t.stateNode = a;
              } else er(n, t.type, t.stateNode);
            else t.stateNode = tr(n, a, t.memoizedProps);
          else
            u !== a
              ? (u === null
                  ? e.stateNode !== null &&
                    ((e = e.stateNode), e.parentNode.removeChild(e))
                  : u.count--,
                a === null
                  ? er(n, t.type, t.stateNode)
                  : tr(n, a, t.memoizedProps))
              : a === null &&
                t.stateNode !== null &&
                Si(t, t.memoizedProps, e.memoizedProps);
        }
        break;
      case 27:
        (Kt(l, t),
          Jt(t),
          a & 512 && (At || e === null || Ml(e, e.return)),
          e !== null && a & 4 && Si(t, t.memoizedProps, e.memoizedProps));
        break;
      case 5:
        if (
          (Kt(l, t),
          Jt(t),
          a & 512 && (At || e === null || Ml(e, e.return)),
          t.flags & 32)
        ) {
          n = t.stateNode;
          try {
            ke(n, "");
          } catch (O) {
            nt(t, t.return, O);
          }
        }
        (a & 4 &&
          t.stateNode != null &&
          ((n = t.memoizedProps), Si(t, n, e !== null ? e.memoizedProps : n)),
          a & 1024 && (Ai = !0));
        break;
      case 6:
        if ((Kt(l, t), Jt(t), a & 4)) {
          if (t.stateNode === null) throw Error(h(162));
          ((a = t.memoizedProps), (e = t.stateNode));
          try {
            e.nodeValue = a;
          } catch (O) {
            nt(t, t.return, O);
          }
        }
        break;
      case 3:
        if (
          ((Du = null),
          (n = zl),
          (zl = Cu(l.containerInfo)),
          Kt(l, t),
          (zl = n),
          Jt(t),
          a & 4 && e !== null && e.memoizedState.isDehydrated)
        )
          try {
            ja(l.containerInfo);
          } catch (O) {
            nt(t, t.return, O);
          }
        Ai && ((Ai = !1), e0(t));
        break;
      case 4:
        ((a = zl),
          (zl = Cu(t.stateNode.containerInfo)),
          Kt(l, t),
          Jt(t),
          (zl = a));
        break;
      case 12:
        (Kt(l, t), Jt(t));
        break;
      case 31:
        (Kt(l, t),
          Jt(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), vu(t, a))));
        break;
      case 13:
        (Kt(l, t),
          Jt(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (e !== null && e.memoizedState !== null) &&
            (gu = It()),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), vu(t, a))));
        break;
      case 22:
        n = t.memoizedState !== null;
        var f = e !== null && e.memoizedState !== null,
          y = wl,
          g = At;
        if (
          ((wl = y || n),
          (At = g || f),
          Kt(l, t),
          (At = g),
          (wl = y),
          Jt(t),
          a & 8192)
        )
          t: for (
            l = t.stateNode,
              l._visibility = n ? l._visibility & -2 : l._visibility | 1,
              n && (e === null || f || wl || At || Xe(t)),
              e = null,
              l = t;
            ;
          ) {
            if (l.tag === 5 || l.tag === 26) {
              if (e === null) {
                f = e = l;
                try {
                  if (((u = f.stateNode), n))
                    ((c = u.style),
                      typeof c.setProperty == "function"
                        ? c.setProperty("display", "none", "important")
                        : (c.display = "none"));
                  else {
                    i = f.stateNode;
                    var z = f.memoizedProps.style,
                      v =
                        z != null && z.hasOwnProperty("display")
                          ? z.display
                          : null;
                    i.style.display =
                      v == null || typeof v == "boolean" ? "" : ("" + v).trim();
                  }
                } catch (O) {
                  nt(f, f.return, O);
                }
              }
            } else if (l.tag === 6) {
              if (e === null) {
                f = l;
                try {
                  f.stateNode.nodeValue = n ? "" : f.memoizedProps;
                } catch (O) {
                  nt(f, f.return, O);
                }
              }
            } else if (l.tag === 18) {
              if (e === null) {
                f = l;
                try {
                  var p = f.stateNode;
                  n ? L0(p, !0) : L0(f.stateNode, !1);
                } catch (O) {
                  nt(f, f.return, O);
                }
              }
            } else if (
              ((l.tag !== 22 && l.tag !== 23) ||
                l.memoizedState === null ||
                l === t) &&
              l.child !== null
            ) {
              ((l.child.return = l), (l = l.child));
              continue;
            }
            if (l === t) break t;
            for (; l.sibling === null; ) {
              if (l.return === null || l.return === t) break t;
              (e === l && (e = null), (l = l.return));
            }
            (e === l && (e = null),
              (l.sibling.return = l.return),
              (l = l.sibling));
          }
        a & 4 &&
          ((a = t.updateQueue),
          a !== null &&
            ((e = a.retryQueue),
            e !== null && ((a.retryQueue = null), vu(t, e))));
        break;
      case 19:
        (Kt(l, t),
          Jt(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), vu(t, a))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (Kt(l, t), Jt(t));
    }
  }
  function Jt(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, a = t.return; a !== null; ) {
          if (Jo(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        if (e == null) throw Error(h(160));
        switch (e.tag) {
          case 27:
            var n = e.stateNode,
              u = bi(t);
            yu(t, u, n);
            break;
          case 5:
            var c = e.stateNode;
            e.flags & 32 && (ke(c, ""), (e.flags &= -33));
            var i = bi(t);
            yu(t, i, c);
            break;
          case 3:
          case 4:
            var f = e.stateNode.containerInfo,
              y = bi(t);
            zi(t, y, f);
            break;
          default:
            throw Error(h(161));
        }
      } catch (g) {
        nt(t, t.return, g);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function e0(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        (e0(l),
          l.tag === 5 && l.flags & 1024 && l.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function Kl(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; ) (ko(t, l.alternate, l), (l = l.sibling));
  }
  function Xe(t) {
    for (t = t.child; t !== null; ) {
      var l = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (oe(4, l, l.return), Xe(l));
          break;
        case 1:
          Ml(l, l.return);
          var e = l.stateNode;
          (typeof e.componentWillUnmount == "function" && Lo(l, l.return, e),
            Xe(l));
          break;
        case 27:
          yn(l.stateNode);
        case 26:
        case 5:
          (Ml(l, l.return), Xe(l));
          break;
        case 22:
          l.memoizedState === null && Xe(l);
          break;
        case 30:
          Xe(l);
          break;
        default:
          Xe(l);
      }
      t = t.sibling;
    }
  }
  function Jl(t, l, e) {
    for (e = e && (l.subtreeFlags & 8772) !== 0, l = l.child; l !== null; ) {
      var a = l.alternate,
        n = t,
        u = l,
        c = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Jl(n, u, e), nn(4, u));
          break;
        case 1:
          if (
            (Jl(n, u, e),
            (a = u),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (y) {
              nt(a, a.return, y);
            }
          if (((a = u), (n = a.updateQueue), n !== null)) {
            var i = a.stateNode;
            try {
              var f = n.shared.hiddenCallbacks;
              if (f !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < f.length; n++)
                  Df(f[n], i);
            } catch (y) {
              nt(a, a.return, y);
            }
          }
          (e && c & 64 && wo(u), un(u, u.return));
          break;
        case 27:
          Fo(u);
        case 26:
        case 5:
          (Jl(n, u, e), e && a === null && c & 4 && Ko(u), un(u, u.return));
          break;
        case 12:
          Jl(n, u, e);
          break;
        case 31:
          (Jl(n, u, e), e && c & 4 && Po(n, u));
          break;
        case 13:
          (Jl(n, u, e), e && c & 4 && t0(n, u));
          break;
        case 22:
          (u.memoizedState === null && Jl(n, u, e), un(u, u.return));
          break;
        case 30:
          break;
        default:
          Jl(n, u, e);
      }
      l = l.sibling;
    }
  }
  function Ni(t, l) {
    var e = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (e = t.memoizedState.cachePool.pool),
      (t = null),
      l.memoizedState !== null &&
        l.memoizedState.cachePool !== null &&
        (t = l.memoizedState.cachePool.pool),
      t !== e && (t != null && t.refCount++, e != null && La(e)));
  }
  function Ti(t, l) {
    ((t = null),
      l.alternate !== null && (t = l.alternate.memoizedState.cache),
      (l = l.memoizedState.cache),
      l !== t && (l.refCount++, t != null && La(t)));
  }
  function Al(t, l, e, a) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) (a0(t, l, e, a), (l = l.sibling));
  }
  function a0(t, l, e, a) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (Al(t, l, e, a), n & 2048 && nn(9, l));
        break;
      case 1:
        Al(t, l, e, a);
        break;
      case 3:
        (Al(t, l, e, a),
          n & 2048 &&
            ((t = null),
            l.alternate !== null && (t = l.alternate.memoizedState.cache),
            (l = l.memoizedState.cache),
            l !== t && (l.refCount++, t != null && La(t))));
        break;
      case 12:
        if (n & 2048) {
          (Al(t, l, e, a), (t = l.stateNode));
          try {
            var u = l.memoizedProps,
              c = u.id,
              i = u.onPostCommit;
            typeof i == "function" &&
              i(
                c,
                l.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (f) {
            nt(l, l.return, f);
          }
        } else Al(t, l, e, a);
        break;
      case 31:
        Al(t, l, e, a);
        break;
      case 13:
        Al(t, l, e, a);
        break;
      case 23:
        break;
      case 22:
        ((u = l.stateNode),
          (c = l.alternate),
          l.memoizedState !== null
            ? u._visibility & 2
              ? Al(t, l, e, a)
              : cn(t, l)
            : u._visibility & 2
              ? Al(t, l, e, a)
              : ((u._visibility |= 2),
                va(t, l, e, a, (l.subtreeFlags & 10256) !== 0 || !1)),
          n & 2048 && Ni(c, l));
        break;
      case 24:
        (Al(t, l, e, a), n & 2048 && Ti(l.alternate, l));
        break;
      default:
        Al(t, l, e, a);
    }
  }
  function va(t, l, e, a, n) {
    for (
      n = n && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child;
      l !== null;
    ) {
      var u = t,
        c = l,
        i = e,
        f = a,
        y = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          (va(u, c, i, f, n), nn(8, c));
          break;
        case 23:
          break;
        case 22:
          var g = c.stateNode;
          (c.memoizedState !== null
            ? g._visibility & 2
              ? va(u, c, i, f, n)
              : cn(u, c)
            : ((g._visibility |= 2), va(u, c, i, f, n)),
            n && y & 2048 && Ni(c.alternate, c));
          break;
        case 24:
          (va(u, c, i, f, n), n && y & 2048 && Ti(c.alternate, c));
          break;
        default:
          va(u, c, i, f, n);
      }
      l = l.sibling;
    }
  }
  function cn(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t,
          a = l,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (cn(e, a), n & 2048 && Ni(a.alternate, a));
            break;
          case 24:
            (cn(e, a), n & 2048 && Ti(a.alternate, a));
            break;
          default:
            cn(e, a);
        }
        l = l.sibling;
      }
  }
  var sn = 8192;
  function pa(t, l, e) {
    if (t.subtreeFlags & sn)
      for (t = t.child; t !== null; ) (n0(t, l, e), (t = t.sibling));
  }
  function n0(t, l, e) {
    switch (t.tag) {
      case 26:
        (pa(t, l, e),
          t.flags & sn &&
            t.memoizedState !== null &&
            Fh(e, zl, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        pa(t, l, e);
        break;
      case 3:
      case 4:
        var a = zl;
        ((zl = Cu(t.stateNode.containerInfo)), pa(t, l, e), (zl = a));
        break;
      case 22:
        t.memoizedState === null &&
          ((a = t.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = sn), (sn = 16777216), pa(t, l, e), (sn = a))
            : pa(t, l, e));
        break;
      default:
        pa(t, l, e);
    }
  }
  function u0(t) {
    var l = t.alternate;
    if (l !== null && ((t = l.child), t !== null)) {
      l.child = null;
      do ((l = t.sibling), (t.sibling = null), (t = l));
      while (t !== null);
    }
  }
  function fn(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          ((Et = a), i0(a, t));
        }
      u0(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) (c0(t), (t = t.sibling));
  }
  function c0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (fn(t), t.flags & 2048 && oe(9, t, t.return));
        break;
      case 3:
        fn(t);
        break;
      case 12:
        fn(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null &&
        l._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((l._visibility &= -3), pu(t))
          : fn(t);
        break;
      default:
        fn(t);
    }
  }
  function pu(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          ((Et = a), i0(a, t));
        }
      u0(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((l = t), l.tag)) {
        case 0:
        case 11:
        case 15:
          (oe(8, l, l.return), pu(l));
          break;
        case 22:
          ((e = l.stateNode),
            e._visibility & 2 && ((e._visibility &= -3), pu(l)));
          break;
        default:
          pu(l);
      }
      t = t.sibling;
    }
  }
  function i0(t, l) {
    for (; Et !== null; ) {
      var e = Et;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          oe(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          La(e.memoizedState.cache);
      }
      if (((a = e.child), a !== null)) ((a.return = e), (Et = a));
      else
        t: for (e = t; Et !== null; ) {
          a = Et;
          var n = a.sibling,
            u = a.return;
          if ((Wo(a), a === e)) {
            Et = null;
            break t;
          }
          if (n !== null) {
            ((n.return = u), (Et = n));
            break t;
          }
          Et = u;
        }
    }
  }
  var fh = {
      getCacheForType: function (t) {
        var l = Mt(St),
          e = l.data.get(t);
        return (e === void 0 && ((e = t()), l.data.set(t, e)), e);
      },
      cacheSignal: function () {
        return Mt(St).controller.signal;
      },
    },
    oh = typeof WeakMap == "function" ? WeakMap : Map,
    lt = 0,
    ot = null,
    w = null,
    K = 0,
    at = 0,
    ul = null,
    re = !1,
    ga = !1,
    Ei = !1,
    Fl = 0,
    vt = 0,
    de = 0,
    Ze = 0,
    ji = 0,
    cl = 0,
    xa = 0,
    on = null,
    Ft = null,
    _i = !1,
    gu = 0,
    s0 = 0,
    xu = 1 / 0,
    Su = null,
    he = null,
    Nt = 0,
    me = null,
    Sa = null,
    $l = 0,
    Mi = 0,
    Ci = null,
    f0 = null,
    rn = 0,
    Oi = null;
  function il() {
    return (lt & 2) !== 0 && K !== 0 ? K & -K : x.T !== null ? qi() : As();
  }
  function o0() {
    if (cl === 0)
      if ((K & 536870912) === 0 || k) {
        var t = _n;
        ((_n <<= 1), (_n & 3932160) === 0 && (_n = 262144), (cl = t));
      } else cl = 536870912;
    return ((t = al.current), t !== null && (t.flags |= 32), cl);
  }
  function $t(t, l, e) {
    (((t === ot && (at === 2 || at === 9)) || t.cancelPendingCommit !== null) &&
      (ba(t, 0), ye(t, K, cl, !1)),
      Oa(t, e),
      ((lt & 2) === 0 || t !== ot) &&
        (t === ot &&
          ((lt & 2) === 0 && (Ze |= e), vt === 4 && ye(t, K, cl, !1)),
        Cl(t)));
  }
  function r0(t, l, e) {
    if ((lt & 6) !== 0) throw Error(h(327));
    var a = (!e && (l & 127) === 0 && (l & t.expiredLanes) === 0) || Ca(t, l),
      n = a ? hh(t, l) : Ui(t, l, !0),
      u = a;
    do {
      if (n === 0) {
        ga && !a && ye(t, l, 0, !1);
        break;
      } else {
        if (((e = t.current.alternate), u && !rh(e))) {
          ((n = Ui(t, l, !1)), (u = !1));
          continue;
        }
        if (n === 2) {
          if (((u = l), t.errorRecoveryDisabledLanes & u)) var c = 0;
          else
            ((c = t.pendingLanes & -536870913),
              (c = c !== 0 ? c : c & 536870912 ? 536870912 : 0));
          if (c !== 0) {
            l = c;
            t: {
              var i = t;
              n = on;
              var f = i.current.memoizedState.isDehydrated;
              if ((f && (ba(i, c).flags |= 256), (c = Ui(i, c, !1)), c !== 2)) {
                if (Ei && !f) {
                  ((i.errorRecoveryDisabledLanes |= u), (Ze |= u), (n = 4));
                  break t;
                }
                ((u = Ft),
                  (Ft = n),
                  u !== null &&
                    (Ft === null ? (Ft = u) : Ft.push.apply(Ft, u)));
              }
              n = c;
            }
            if (((u = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (ba(t, 0), ye(t, l, 0, !0));
          break;
        }
        t: {
          switch (((a = t), (u = n), u)) {
            case 0:
            case 1:
              throw Error(h(345));
            case 4:
              if ((l & 4194048) !== l) break;
            case 6:
              ye(a, l, cl, !re);
              break t;
            case 2:
              Ft = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(h(329));
          }
          if ((l & 62914560) === l && ((n = gu + 300 - It()), 10 < n)) {
            if ((ye(a, l, cl, !re), Cn(a, 0, !0) !== 0)) break t;
            (($l = l),
              (a.timeoutHandle = Z0(
                d0.bind(
                  null,
                  a,
                  e,
                  Ft,
                  Su,
                  _i,
                  l,
                  cl,
                  Ze,
                  xa,
                  re,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break t;
          }
          d0(a, e, Ft, Su, _i, l, cl, Ze, xa, re, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Cl(t);
  }
  function d0(t, l, e, a, n, u, c, i, f, y, g, z, v, p) {
    if (
      ((t.timeoutHandle = -1),
      (z = l.subtreeFlags),
      z & 8192 || (z & 16785408) === 16785408)
    ) {
      ((z = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Hl,
      }),
        n0(l, u, z));
      var O =
        (u & 62914560) === u ? gu - It() : (u & 4194048) === u ? s0 - It() : 0;
      if (((O = $h(z, O)), O !== null)) {
        (($l = u),
          (t.cancelPendingCommit = O(
            S0.bind(null, t, l, u, e, a, n, c, i, f, g, z, null, v, p),
          )),
          ye(t, u, c, !y));
        return;
      }
    }
    S0(t, l, u, e, a, n, c, i, f);
  }
  function rh(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if (
        (e === 0 || e === 11 || e === 15) &&
        l.flags & 16384 &&
        ((e = l.updateQueue), e !== null && ((e = e.stores), e !== null))
      )
        for (var a = 0; a < e.length; a++) {
          var n = e[a],
            u = n.getSnapshot;
          n = n.value;
          try {
            if (!ll(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((e = l.child), l.subtreeFlags & 16384 && e !== null))
        ((e.return = l), (l = e));
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        ((l.sibling.return = l.return), (l = l.sibling));
      }
    }
    return !0;
  }
  function ye(t, l, e, a) {
    ((l &= ~ji),
      (l &= ~Ze),
      (t.suspendedLanes |= l),
      (t.pingedLanes &= ~l),
      a && (t.warmLanes |= l),
      (a = t.expirationTimes));
    for (var n = l; 0 < n; ) {
      var u = 31 - tl(n),
        c = 1 << u;
      ((a[u] = -1), (n &= ~c));
    }
    e !== 0 && Ss(t, e, l);
  }
  function bu() {
    return (lt & 6) === 0 ? (dn(0), !1) : !0;
  }
  function Di() {
    if (w !== null) {
      if (at === 0) var t = w.return;
      else ((t = w), (Yl = Ue = null), Fc(t), (ra = null), (Ja = 0), (t = w));
      for (; t !== null; ) (Vo(t.alternate, t), (t = t.return));
      w = null;
    }
  }
  function ba(t, l) {
    var e = t.timeoutHandle;
    (e !== -1 && ((t.timeoutHandle = -1), Oh(e)),
      (e = t.cancelPendingCommit),
      e !== null && ((t.cancelPendingCommit = null), e()),
      ($l = 0),
      Di(),
      (ot = t),
      (w = e = Rl(t.current, null)),
      (K = l),
      (at = 0),
      (ul = null),
      (re = !1),
      (ga = Ca(t, l)),
      (Ei = !1),
      (xa = cl = ji = Ze = de = vt = 0),
      (Ft = on = null),
      (_i = !1),
      (l & 8) !== 0 && (l |= l & 32));
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= l; 0 < a; ) {
        var n = 31 - tl(a),
          u = 1 << n;
        ((l |= t[n]), (a &= ~u));
      }
    return ((Fl = l), Zn(), e);
  }
  function h0(t, l) {
    ((X = null),
      (x.H = ln),
      l === oa || l === kn
        ? ((l = _f()), (at = 3))
        : l === Rc
          ? ((l = _f()), (at = 4))
          : (at =
              l === oi
                ? 8
                : l !== null &&
                    typeof l == "object" &&
                    typeof l.then == "function"
                  ? 6
                  : 1),
      (ul = l),
      w === null && ((vt = 1), ou(t, dl(l, t.current))));
  }
  function m0() {
    var t = al.current;
    return t === null
      ? !0
      : (K & 4194048) === K
        ? vl === null
        : (K & 62914560) === K || (K & 536870912) !== 0
          ? t === vl
          : !1;
  }
  function y0() {
    var t = x.H;
    return ((x.H = ln), t === null ? ln : t);
  }
  function v0() {
    var t = x.A;
    return ((x.A = fh), t);
  }
  function zu() {
    ((vt = 4),
      re || ((K & 4194048) !== K && al.current !== null) || (ga = !0),
      ((de & 134217727) === 0 && (Ze & 134217727) === 0) ||
        ot === null ||
        ye(ot, K, cl, !1));
  }
  function Ui(t, l, e) {
    var a = lt;
    lt |= 2;
    var n = y0(),
      u = v0();
    ((ot !== t || K !== l) && ((Su = null), ba(t, l)), (l = !1));
    var c = vt;
    t: do
      try {
        if (at !== 0 && w !== null) {
          var i = w,
            f = ul;
          switch (at) {
            case 8:
              (Di(), (c = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              al.current === null && (l = !0);
              var y = at;
              if (((at = 0), (ul = null), za(t, i, f, y), e && ga)) {
                c = 0;
                break t;
              }
              break;
            default:
              ((y = at), (at = 0), (ul = null), za(t, i, f, y));
          }
        }
        (dh(), (c = vt));
        break;
      } catch (g) {
        h0(t, g);
      }
    while (!0);
    return (
      l && t.shellSuspendCounter++,
      (Yl = Ue = null),
      (lt = a),
      (x.H = n),
      (x.A = u),
      w === null && ((ot = null), (K = 0), Zn()),
      c
    );
  }
  function dh() {
    for (; w !== null; ) p0(w);
  }
  function hh(t, l) {
    var e = lt;
    lt |= 2;
    var a = y0(),
      n = v0();
    ot !== t || K !== l
      ? ((Su = null), (xu = It() + 500), ba(t, l))
      : (ga = Ca(t, l));
    t: do
      try {
        if (at !== 0 && w !== null) {
          l = w;
          var u = ul;
          l: switch (at) {
            case 1:
              ((at = 0), (ul = null), za(t, l, u, 1));
              break;
            case 2:
            case 9:
              if (Ef(u)) {
                ((at = 0), (ul = null), g0(l));
                break;
              }
              ((l = function () {
                ((at !== 2 && at !== 9) || ot !== t || (at = 7), Cl(t));
              }),
                u.then(l, l));
              break t;
            case 3:
              at = 7;
              break t;
            case 4:
              at = 5;
              break t;
            case 7:
              Ef(u)
                ? ((at = 0), (ul = null), g0(l))
                : ((at = 0), (ul = null), za(t, l, u, 7));
              break;
            case 5:
              var c = null;
              switch (w.tag) {
                case 26:
                  c = w.memoizedState;
                case 5:
                case 27:
                  var i = w;
                  if (c ? ar(c) : i.stateNode.complete) {
                    ((at = 0), (ul = null));
                    var f = i.sibling;
                    if (f !== null) w = f;
                    else {
                      var y = i.return;
                      y !== null ? ((w = y), Au(y)) : (w = null);
                    }
                    break l;
                  }
              }
              ((at = 0), (ul = null), za(t, l, u, 5));
              break;
            case 6:
              ((at = 0), (ul = null), za(t, l, u, 6));
              break;
            case 8:
              (Di(), (vt = 6));
              break t;
            default:
              throw Error(h(462));
          }
        }
        mh();
        break;
      } catch (g) {
        h0(t, g);
      }
    while (!0);
    return (
      (Yl = Ue = null),
      (x.H = a),
      (x.A = n),
      (lt = e),
      w !== null ? 0 : ((ot = null), (K = 0), Zn(), vt)
    );
  }
  function mh() {
    for (; w !== null && !qr(); ) p0(w);
  }
  function p0(t) {
    var l = Xo(t.alternate, t, Fl);
    ((t.memoizedProps = t.pendingProps), l === null ? Au(t) : (w = l));
  }
  function g0(t) {
    var l = t,
      e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = Bo(e, l, l.pendingProps, l.type, void 0, K);
        break;
      case 11:
        l = Bo(e, l, l.pendingProps, l.type.render, l.ref, K);
        break;
      case 5:
        Fc(l);
      default:
        (Vo(e, l), (l = w = yf(l, Fl)), (l = Xo(e, l, Fl)));
    }
    ((t.memoizedProps = t.pendingProps), l === null ? Au(t) : (w = l));
  }
  function za(t, l, e, a) {
    ((Yl = Ue = null), Fc(l), (ra = null), (Ja = 0));
    var n = l.return;
    try {
      if (eh(t, n, l, e, K)) {
        ((vt = 1), ou(t, dl(e, t.current)), (w = null));
        return;
      }
    } catch (u) {
      if (n !== null) throw ((w = n), u);
      ((vt = 1), ou(t, dl(e, t.current)), (w = null));
      return;
    }
    l.flags & 32768
      ? (k || a === 1
          ? (t = !0)
          : ga || (K & 536870912) !== 0
            ? (t = !1)
            : ((re = t = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = al.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        x0(l, t))
      : Au(l);
  }
  function Au(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        x0(l, re);
        return;
      }
      t = l.return;
      var e = uh(l.alternate, l, Fl);
      if (e !== null) {
        w = e;
        return;
      }
      if (((l = l.sibling), l !== null)) {
        w = l;
        return;
      }
      w = l = t;
    } while (l !== null);
    vt === 0 && (vt = 5);
  }
  function x0(t, l) {
    do {
      var e = ch(t.alternate, t);
      if (e !== null) {
        ((e.flags &= 32767), (w = e));
        return;
      }
      if (
        ((e = t.return),
        e !== null &&
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null)),
        !l && ((t = t.sibling), t !== null))
      ) {
        w = t;
        return;
      }
      w = t = e;
    } while (t !== null);
    ((vt = 6), (w = null));
  }
  function S0(t, l, e, a, n, u, c, i, f) {
    t.cancelPendingCommit = null;
    do Nu();
    while (Nt !== 0);
    if ((lt & 6) !== 0) throw Error(h(327));
    if (l !== null) {
      if (l === t.current) throw Error(h(177));
      if (
        ((u = l.lanes | l.childLanes),
        (u |= bc),
        Jr(t, e, u, c, i, f),
        t === ot && ((w = ot = null), (K = 0)),
        (Sa = l),
        (me = t),
        ($l = e),
        (Mi = u),
        (Ci = n),
        (f0 = a),
        (l.subtreeFlags & 10256) !== 0 || (l.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            gh(En, function () {
              return (T0(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (a = (l.flags & 13878) !== 0),
        (l.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = x.T), (x.T = null), (n = E.p), (E.p = 2), (c = lt), (lt |= 4));
        try {
          ih(t, l, e);
        } finally {
          ((lt = c), (E.p = n), (x.T = a));
        }
      }
      ((Nt = 1), b0(), z0(), A0());
    }
  }
  function b0() {
    if (Nt === 1) {
      Nt = 0;
      var t = me,
        l = Sa,
        e = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || e) {
        ((e = x.T), (x.T = null));
        var a = E.p;
        E.p = 2;
        var n = lt;
        lt |= 4;
        try {
          l0(l, t);
          var u = Li,
            c = uf(t.containerInfo),
            i = u.focusedElem,
            f = u.selectionRange;
          if (
            c !== i &&
            i &&
            i.ownerDocument &&
            nf(i.ownerDocument.documentElement, i)
          ) {
            if (f !== null && vc(i)) {
              var y = f.start,
                g = f.end;
              if ((g === void 0 && (g = y), "selectionStart" in i))
                ((i.selectionStart = y),
                  (i.selectionEnd = Math.min(g, i.value.length)));
              else {
                var z = i.ownerDocument || document,
                  v = (z && z.defaultView) || window;
                if (v.getSelection) {
                  var p = v.getSelection(),
                    O = i.textContent.length,
                    R = Math.min(f.start, O),
                    st = f.end === void 0 ? R : Math.min(f.end, O);
                  !p.extend && R > st && ((c = st), (st = R), (R = c));
                  var d = af(i, R),
                    o = af(i, st);
                  if (
                    d &&
                    o &&
                    (p.rangeCount !== 1 ||
                      p.anchorNode !== d.node ||
                      p.anchorOffset !== d.offset ||
                      p.focusNode !== o.node ||
                      p.focusOffset !== o.offset)
                  ) {
                    var m = z.createRange();
                    (m.setStart(d.node, d.offset),
                      p.removeAllRanges(),
                      R > st
                        ? (p.addRange(m), p.extend(o.node, o.offset))
                        : (m.setEnd(o.node, o.offset), p.addRange(m)));
                  }
                }
              }
            }
            for (z = [], p = i; (p = p.parentNode); )
              p.nodeType === 1 &&
                z.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
            for (
              typeof i.focus == "function" && i.focus(), i = 0;
              i < z.length;
              i++
            ) {
              var S = z[i];
              ((S.element.scrollLeft = S.left), (S.element.scrollTop = S.top));
            }
          }
          ((Ru = !!wi), (Li = wi = null));
        } finally {
          ((lt = n), (E.p = a), (x.T = e));
        }
      }
      ((t.current = l), (Nt = 2));
    }
  }
  function z0() {
    if (Nt === 2) {
      Nt = 0;
      var t = me,
        l = Sa,
        e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        ((e = x.T), (x.T = null));
        var a = E.p;
        E.p = 2;
        var n = lt;
        lt |= 4;
        try {
          ko(t, l.alternate, l);
        } finally {
          ((lt = n), (E.p = a), (x.T = e));
        }
      }
      Nt = 3;
    }
  }
  function A0() {
    if (Nt === 4 || Nt === 3) {
      ((Nt = 0), Yr());
      var t = me,
        l = Sa,
        e = $l,
        a = f0;
      (l.subtreeFlags & 10256) !== 0 || (l.flags & 10256) !== 0
        ? (Nt = 5)
        : ((Nt = 0), (Sa = me = null), N0(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (
        (n === 0 && (he = null),
        Wu(e),
        (l = l.stateNode),
        Pt && typeof Pt.onCommitFiberRoot == "function")
      )
        try {
          Pt.onCommitFiberRoot(Ma, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((l = x.T), (n = E.p), (E.p = 2), (x.T = null));
        try {
          for (var u = t.onRecoverableError, c = 0; c < a.length; c++) {
            var i = a[c];
            u(i.value, { componentStack: i.stack });
          }
        } finally {
          ((x.T = l), (E.p = n));
        }
      }
      (($l & 3) !== 0 && Nu(),
        Cl(t),
        (n = t.pendingLanes),
        (e & 261930) !== 0 && (n & 42) !== 0
          ? t === Oi
            ? rn++
            : ((rn = 0), (Oi = t))
          : (rn = 0),
        dn(0));
    }
  }
  function N0(t, l) {
    (t.pooledCacheLanes &= l) === 0 &&
      ((l = t.pooledCache), l != null && ((t.pooledCache = null), La(l)));
  }
  function Nu() {
    return (b0(), z0(), A0(), T0());
  }
  function T0() {
    if (Nt !== 5) return !1;
    var t = me,
      l = Mi;
    Mi = 0;
    var e = Wu($l),
      a = x.T,
      n = E.p;
    try {
      ((E.p = 32 > e ? 32 : e), (x.T = null), (e = Ci), (Ci = null));
      var u = me,
        c = $l;
      if (((Nt = 0), (Sa = me = null), ($l = 0), (lt & 6) !== 0))
        throw Error(h(331));
      var i = lt;
      if (
        ((lt |= 4),
        c0(u.current),
        a0(u, u.current, c, e),
        (lt = i),
        dn(0, !1),
        Pt && typeof Pt.onPostCommitFiberRoot == "function")
      )
        try {
          Pt.onPostCommitFiberRoot(Ma, u);
        } catch {}
      return !0;
    } finally {
      ((E.p = n), (x.T = a), N0(t, l));
    }
  }
  function E0(t, l, e) {
    ((l = dl(e, l)),
      (l = fi(t.stateNode, l, 2)),
      (t = ie(t, l, 2)),
      t !== null && (Oa(t, 2), Cl(t)));
  }
  function nt(t, l, e) {
    if (t.tag === 3) E0(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          E0(l, t, e);
          break;
        } else if (l.tag === 1) {
          var a = l.stateNode;
          if (
            typeof l.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (he === null || !he.has(a)))
          ) {
            ((t = dl(e, t)),
              (e = jo(2)),
              (a = ie(l, e, 2)),
              a !== null && (_o(e, a, l, t), Oa(a, 2), Cl(a)));
            break;
          }
        }
        l = l.return;
      }
  }
  function Hi(t, l, e) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new oh();
      var n = new Set();
      a.set(l, n);
    } else ((n = a.get(l)), n === void 0 && ((n = new Set()), a.set(l, n)));
    n.has(e) ||
      ((Ei = !0), n.add(e), (t = yh.bind(null, t, l, e)), l.then(t, t));
  }
  function yh(t, l, e) {
    var a = t.pingCache;
    (a !== null && a.delete(l),
      (t.pingedLanes |= t.suspendedLanes & e),
      (t.warmLanes &= ~e),
      ot === t &&
        (K & e) === e &&
        (vt === 4 || (vt === 3 && (K & 62914560) === K && 300 > It() - gu)
          ? (lt & 2) === 0 && ba(t, 0)
          : (ji |= e),
        xa === K && (xa = 0)),
      Cl(t));
  }
  function j0(t, l) {
    (l === 0 && (l = xs()), (t = Ce(t, l)), t !== null && (Oa(t, l), Cl(t)));
  }
  function vh(t) {
    var l = t.memoizedState,
      e = 0;
    (l !== null && (e = l.retryLane), j0(t, e));
  }
  function ph(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode,
          n = t.memoizedState;
        n !== null && (e = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(h(314));
    }
    (a !== null && a.delete(l), j0(t, e));
  }
  function gh(t, l) {
    return Ju(t, l);
  }
  var Tu = null,
    Aa = null,
    Bi = !1,
    Eu = !1,
    Ri = !1,
    ve = 0;
  function Cl(t) {
    (t !== Aa &&
      t.next === null &&
      (Aa === null ? (Tu = Aa = t) : (Aa = Aa.next = t)),
      (Eu = !0),
      Bi || ((Bi = !0), Sh()));
  }
  function dn(t, l) {
    if (!Ri && Eu) {
      Ri = !0;
      do
        for (var e = !1, a = Tu; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes,
                i = a.pingedLanes;
              ((u = (1 << (31 - tl(42 | t) + 1)) - 1),
                (u &= n & ~(c & ~i)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((e = !0), O0(a, u));
          } else
            ((u = K),
              (u = Cn(
                a,
                a === ot ? u : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Ca(a, u) || ((e = !0), O0(a, u)));
          a = a.next;
        }
      while (e);
      Ri = !1;
    }
  }
  function xh() {
    _0();
  }
  function _0() {
    Eu = Bi = !1;
    var t = 0;
    ve !== 0 && Ch() && (t = ve);
    for (var l = It(), e = null, a = Tu; a !== null; ) {
      var n = a.next,
        u = M0(a, l);
      (u === 0
        ? ((a.next = null),
          e === null ? (Tu = n) : (e.next = n),
          n === null && (Aa = e))
        : ((e = a), (t !== 0 || (u & 3) !== 0) && (Eu = !0)),
        (a = n));
    }
    ((Nt !== 0 && Nt !== 5) || dn(t), ve !== 0 && (ve = 0));
  }
  function M0(t, l) {
    for (
      var e = t.suspendedLanes,
        a = t.pingedLanes,
        n = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var c = 31 - tl(u),
        i = 1 << c,
        f = n[c];
      (f === -1
        ? ((i & e) === 0 || (i & a) !== 0) && (n[c] = Kr(i, l))
        : f <= l && (t.expiredLanes |= i),
        (u &= ~i));
    }
    if (
      ((l = ot),
      (e = K),
      (e = Cn(
        t,
        t === l ? e : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (a = t.callbackNode),
      e === 0 ||
        (t === l && (at === 2 || at === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && Fu(a),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((e & 3) === 0 || Ca(t, e)) {
      if (((l = e & -e), l === t.callbackPriority)) return l;
      switch ((a !== null && Fu(a), Wu(e))) {
        case 2:
        case 8:
          e = ps;
          break;
        case 32:
          e = En;
          break;
        case 268435456:
          e = gs;
          break;
        default:
          e = En;
      }
      return (
        (a = C0.bind(null, t)),
        (e = Ju(e, a)),
        (t.callbackPriority = l),
        (t.callbackNode = e),
        l
      );
    }
    return (
      a !== null && a !== null && Fu(a),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function C0(t, l) {
    if (Nt !== 0 && Nt !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var e = t.callbackNode;
    if (Nu() && t.callbackNode !== e) return null;
    var a = K;
    return (
      (a = Cn(
        t,
        t === ot ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (r0(t, a, l),
          M0(t, It()),
          t.callbackNode != null && t.callbackNode === e
            ? C0.bind(null, t)
            : null)
    );
  }
  function O0(t, l) {
    if (Nu()) return null;
    r0(t, l, !0);
  }
  function Sh() {
    Dh(function () {
      (lt & 6) !== 0 ? Ju(vs, xh) : _0();
    });
  }
  function qi() {
    if (ve === 0) {
      var t = sa;
      (t === 0 && ((t = jn), (jn <<= 1), (jn & 261888) === 0 && (jn = 256)),
        (ve = t));
    }
    return ve;
  }
  function D0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Hn("" + t);
  }
  function U0(t, l) {
    var e = l.ownerDocument.createElement("input");
    return (
      (e.name = l.name),
      (e.value = l.value),
      t.id && e.setAttribute("form", t.id),
      l.parentNode.insertBefore(e, l),
      (t = new FormData(t)),
      e.parentNode.removeChild(e),
      t
    );
  }
  function bh(t, l, e, a, n) {
    if (l === "submit" && e && e.stateNode === n) {
      var u = D0((n[Vt] || null).action),
        c = a.submitter;
      c &&
        ((l = (l = c[Vt] || null)
          ? D0(l.formAction)
          : c.getAttribute("formAction")),
        l !== null && ((u = l), (c = null)));
      var i = new Yn("action", "action", null, a, n);
      t.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (ve !== 0) {
                  var f = c ? U0(n, c) : new FormData(n);
                  ai(
                    e,
                    { pending: !0, data: f, method: n.method, action: u },
                    null,
                    f,
                  );
                }
              } else
                typeof u == "function" &&
                  (i.preventDefault(),
                  (f = c ? U0(n, c) : new FormData(n)),
                  ai(
                    e,
                    { pending: !0, data: f, method: n.method, action: u },
                    u,
                    f,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var Yi = 0; Yi < Sc.length; Yi++) {
    var Gi = Sc[Yi],
      zh = Gi.toLowerCase(),
      Ah = Gi[0].toUpperCase() + Gi.slice(1);
    bl(zh, "on" + Ah);
  }
  (bl(ff, "onAnimationEnd"),
    bl(of, "onAnimationIteration"),
    bl(rf, "onAnimationStart"),
    bl("dblclick", "onDoubleClick"),
    bl("focusin", "onFocus"),
    bl("focusout", "onBlur"),
    bl(Gd, "onTransitionRun"),
    bl(Qd, "onTransitionStart"),
    bl(Xd, "onTransitionCancel"),
    bl(df, "onTransitionEnd"),
    Fe("onMouseEnter", ["mouseout", "mouseover"]),
    Fe("onMouseLeave", ["mouseout", "mouseover"]),
    Fe("onPointerEnter", ["pointerout", "pointerover"]),
    Fe("onPointerLeave", ["pointerout", "pointerover"]),
    Ee(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Ee(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Ee("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Ee(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Ee(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Ee(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var hn =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Nh = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(hn),
    );
  function H0(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var a = t[e],
        n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (l)
          for (var c = a.length - 1; 0 <= c; c--) {
            var i = a[c],
              f = i.instance,
              y = i.currentTarget;
            if (((i = i.listener), f !== u && n.isPropagationStopped()))
              break t;
            ((u = i), (n.currentTarget = y));
            try {
              u(n);
            } catch (g) {
              Xn(g);
            }
            ((n.currentTarget = null), (u = f));
          }
        else
          for (c = 0; c < a.length; c++) {
            if (
              ((i = a[c]),
              (f = i.instance),
              (y = i.currentTarget),
              (i = i.listener),
              f !== u && n.isPropagationStopped())
            )
              break t;
            ((u = i), (n.currentTarget = y));
            try {
              u(n);
            } catch (g) {
              Xn(g);
            }
            ((n.currentTarget = null), (u = f));
          }
      }
    }
  }
  function L(t, l) {
    var e = l[Iu];
    e === void 0 && (e = l[Iu] = new Set());
    var a = t + "__bubble";
    e.has(a) || (B0(l, t, 2, !1), e.add(a));
  }
  function Qi(t, l, e) {
    var a = 0;
    (l && (a |= 4), B0(e, t, a, l));
  }
  var ju = "_reactListening" + Math.random().toString(36).slice(2);
  function Xi(t) {
    if (!t[ju]) {
      ((t[ju] = !0),
        Es.forEach(function (e) {
          e !== "selectionchange" && (Nh.has(e) || Qi(e, !1, t), Qi(e, !0, t));
        }));
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[ju] || ((l[ju] = !0), Qi("selectionchange", !1, l));
    }
  }
  function B0(t, l, e, a) {
    switch (or(l)) {
      case 2:
        var n = Ih;
        break;
      case 8:
        n = Ph;
        break;
      default:
        n = es;
    }
    ((e = n.bind(null, l, e, t)),
      (n = void 0),
      !ic ||
        (l !== "touchstart" && l !== "touchmove" && l !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? t.addEventListener(l, e, { capture: !0, passive: n })
          : t.addEventListener(l, e, !0)
        : n !== void 0
          ? t.addEventListener(l, e, { passive: n })
          : t.addEventListener(l, e, !1));
  }
  function Zi(t, l, e, a, n) {
    var u = a;
    if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
      t: for (;;) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var i = a.stateNode.containerInfo;
          if (i === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var f = c.tag;
              if ((f === 3 || f === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; i !== null; ) {
            if (((c = Le(i)), c === null)) return;
            if (((f = c.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
              a = u = c;
              continue t;
            }
            i = i.parentNode;
          }
        }
        a = a.return;
      }
    Ys(function () {
      var y = u,
        g = uc(e),
        z = [];
      t: {
        var v = hf.get(t);
        if (v !== void 0) {
          var p = Yn,
            O = t;
          switch (t) {
            case "keypress":
              if (Rn(e) === 0) break t;
            case "keydown":
            case "keyup":
              p = pd;
              break;
            case "focusin":
              ((O = "focus"), (p = rc));
              break;
            case "focusout":
              ((O = "blur"), (p = rc));
              break;
            case "beforeblur":
            case "afterblur":
              p = rc;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              p = Xs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              p = ud;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              p = Sd;
              break;
            case ff:
            case of:
            case rf:
              p = sd;
              break;
            case df:
              p = zd;
              break;
            case "scroll":
            case "scrollend":
              p = ad;
              break;
            case "wheel":
              p = Nd;
              break;
            case "copy":
            case "cut":
            case "paste":
              p = od;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              p = Vs;
              break;
            case "toggle":
            case "beforetoggle":
              p = Ed;
          }
          var R = (l & 4) !== 0,
            st = !R && (t === "scroll" || t === "scrollend"),
            d = R ? (v !== null ? v + "Capture" : null) : v;
          R = [];
          for (var o = y, m; o !== null; ) {
            var S = o;
            if (
              ((m = S.stateNode),
              (S = S.tag),
              (S !== 5 && S !== 26 && S !== 27) ||
                m === null ||
                d === null ||
                ((S = Ha(o, d)), S != null && R.push(mn(o, S, m))),
              st)
            )
              break;
            o = o.return;
          }
          0 < R.length &&
            ((v = new p(v, O, null, e, g)), z.push({ event: v, listeners: R }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (
            ((v = t === "mouseover" || t === "pointerover"),
            (p = t === "mouseout" || t === "pointerout"),
            v &&
              e !== nc &&
              (O = e.relatedTarget || e.fromElement) &&
              (Le(O) || O[we]))
          )
            break t;
          if (
            (p || v) &&
            ((v =
              g.window === g
                ? g
                : (v = g.ownerDocument)
                  ? v.defaultView || v.parentWindow
                  : window),
            p
              ? ((O = e.relatedTarget || e.toElement),
                (p = y),
                (O = O ? Le(O) : null),
                O !== null &&
                  ((st = M(O)),
                  (R = O.tag),
                  O !== st || (R !== 5 && R !== 27 && R !== 6)) &&
                  (O = null))
              : ((p = null), (O = y)),
            p !== O)
          ) {
            if (
              ((R = Xs),
              (S = "onMouseLeave"),
              (d = "onMouseEnter"),
              (o = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((R = Vs),
                (S = "onPointerLeave"),
                (d = "onPointerEnter"),
                (o = "pointer")),
              (st = p == null ? v : Ua(p)),
              (m = O == null ? v : Ua(O)),
              (v = new R(S, o + "leave", p, e, g)),
              (v.target = st),
              (v.relatedTarget = m),
              (S = null),
              Le(g) === y &&
                ((R = new R(d, o + "enter", O, e, g)),
                (R.target = m),
                (R.relatedTarget = st),
                (S = R)),
              (st = S),
              p && O)
            )
              l: {
                for (R = Th, d = p, o = O, m = 0, S = d; S; S = R(S)) m++;
                S = 0;
                for (var B = o; B; B = R(B)) S++;
                for (; 0 < m - S; ) ((d = R(d)), m--);
                for (; 0 < S - m; ) ((o = R(o)), S--);
                for (; m--; ) {
                  if (d === o || (o !== null && d === o.alternate)) {
                    R = d;
                    break l;
                  }
                  ((d = R(d)), (o = R(o)));
                }
                R = null;
              }
            else R = null;
            (p !== null && R0(z, v, p, R, !1),
              O !== null && st !== null && R0(z, st, O, R, !0));
          }
        }
        t: {
          if (
            ((v = y ? Ua(y) : window),
            (p = v.nodeName && v.nodeName.toLowerCase()),
            p === "select" || (p === "input" && v.type === "file"))
          )
            var P = Ws;
          else if ($s(v))
            if (Is) P = Rd;
            else {
              P = Hd;
              var U = Ud;
            }
          else
            ((p = v.nodeName),
              !p ||
              p.toLowerCase() !== "input" ||
              (v.type !== "checkbox" && v.type !== "radio")
                ? y && ac(y.elementType) && (P = Ws)
                : (P = Bd));
          if (P && (P = P(t, y))) {
            ks(z, P, e, g);
            break t;
          }
          (U && U(t, v, y),
            t === "focusout" &&
              y &&
              v.type === "number" &&
              y.memoizedProps.value != null &&
              ec(v, "number", v.value));
        }
        switch (((U = y ? Ua(y) : window), t)) {
          case "focusin":
            ($s(U) || U.contentEditable === "true") &&
              ((ta = U), (pc = y), (Za = null));
            break;
          case "focusout":
            Za = pc = ta = null;
            break;
          case "mousedown":
            gc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((gc = !1), cf(z, e, g));
            break;
          case "selectionchange":
            if (Yd) break;
          case "keydown":
          case "keyup":
            cf(z, e, g);
        }
        var Z;
        if (hc)
          t: {
            switch (t) {
              case "compositionstart":
                var J = "onCompositionStart";
                break t;
              case "compositionend":
                J = "onCompositionEnd";
                break t;
              case "compositionupdate":
                J = "onCompositionUpdate";
                break t;
            }
            J = void 0;
          }
        else
          Pe
            ? Js(t, e) && (J = "onCompositionEnd")
            : t === "keydown" &&
              e.keyCode === 229 &&
              (J = "onCompositionStart");
        (J &&
          (ws &&
            e.locale !== "ko" &&
            (Pe || J !== "onCompositionStart"
              ? J === "onCompositionEnd" && Pe && (Z = Gs())
              : ((te = g),
                (sc = "value" in te ? te.value : te.textContent),
                (Pe = !0))),
          (U = _u(y, J)),
          0 < U.length &&
            ((J = new Zs(J, t, null, e, g)),
            z.push({ event: J, listeners: U }),
            Z ? (J.data = Z) : ((Z = Fs(e)), Z !== null && (J.data = Z)))),
          (Z = _d ? Md(t, e) : Cd(t, e)) &&
            ((J = _u(y, "onBeforeInput")),
            0 < J.length &&
              ((U = new Zs("onBeforeInput", "beforeinput", null, e, g)),
              z.push({ event: U, listeners: J }),
              (U.data = Z))),
          bh(z, t, y, e, g));
      }
      H0(z, l);
    });
  }
  function mn(t, l, e) {
    return { instance: t, listener: l, currentTarget: e };
  }
  function _u(t, l) {
    for (var e = l + "Capture", a = []; t !== null; ) {
      var n = t,
        u = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          u === null ||
          ((n = Ha(t, e)),
          n != null && a.unshift(mn(t, n, u)),
          (n = Ha(t, l)),
          n != null && a.push(mn(t, n, u))),
        t.tag === 3)
      )
        return a;
      t = t.return;
    }
    return [];
  }
  function Th(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function R0(t, l, e, a, n) {
    for (var u = l._reactName, c = []; e !== null && e !== a; ) {
      var i = e,
        f = i.alternate,
        y = i.stateNode;
      if (((i = i.tag), f !== null && f === a)) break;
      ((i !== 5 && i !== 26 && i !== 27) ||
        y === null ||
        ((f = y),
        n
          ? ((y = Ha(e, u)), y != null && c.unshift(mn(e, y, f)))
          : n || ((y = Ha(e, u)), y != null && c.push(mn(e, y, f)))),
        (e = e.return));
    }
    c.length !== 0 && t.push({ event: l, listeners: c });
  }
  var Eh = /\r\n?/g,
    jh = /\u0000|\uFFFD/g;
  function q0(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Eh,
        `
`,
      )
      .replace(jh, "");
  }
  function Y0(t, l) {
    return ((l = q0(l)), q0(t) === l);
  }
  function it(t, l, e, a, n, u) {
    switch (e) {
      case "children":
        typeof a == "string"
          ? l === "body" || (l === "textarea" && a === "") || ke(t, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            l !== "body" &&
            ke(t, "" + a);
        break;
      case "className":
        Dn(t, "class", a);
        break;
      case "tabIndex":
        Dn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Dn(t, e, a);
        break;
      case "style":
        Rs(t, a, u);
        break;
      case "data":
        if (l !== "object") {
          Dn(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          t.removeAttribute(e);
          break;
        }
        ((a = Hn("" + a)), t.setAttribute(e, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (e === "formAction"
              ? (l !== "input" && it(t, l, "name", n.name, n, null),
                it(t, l, "formEncType", n.formEncType, n, null),
                it(t, l, "formMethod", n.formMethod, n, null),
                it(t, l, "formTarget", n.formTarget, n, null))
              : (it(t, l, "encType", n.encType, n, null),
                it(t, l, "method", n.method, n, null),
                it(t, l, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        ((a = Hn("" + a)), t.setAttribute(e, a));
        break;
      case "onClick":
        a != null && (t.onclick = Hl);
        break;
      case "onScroll":
        a != null && L("scroll", t);
        break;
      case "onScrollEnd":
        a != null && L("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(h(61));
          if (((e = a.__html), e != null)) {
            if (n.children != null) throw Error(h(60));
            t.innerHTML = e;
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((e = Hn("" + a)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(e, "" + a)
          : t.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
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
        a && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(e, "")
          : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0
          ? t.setAttribute(e, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? t.setAttribute(e, a)
            : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? t.setAttribute(e, a)
          : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? t.removeAttribute(e)
          : t.setAttribute(e, a);
        break;
      case "popover":
        (L("beforetoggle", t), L("toggle", t), On(t, "popover", a));
        break;
      case "xlinkActuate":
        Ul(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Ul(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Ul(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Ul(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Ul(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Ul(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Ul(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Ul(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Ul(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        On(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < e.length) ||
          (e[0] !== "o" && e[0] !== "O") ||
          (e[1] !== "n" && e[1] !== "N")) &&
          ((e = ld.get(e) || e), On(t, e, a));
    }
  }
  function Vi(t, l, e, a, n, u) {
    switch (e) {
      case "style":
        Rs(t, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(h(61));
          if (((e = a.__html), e != null)) {
            if (n.children != null) throw Error(h(60));
            t.innerHTML = e;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? ke(t, a)
          : (typeof a == "number" || typeof a == "bigint") && ke(t, "" + a);
        break;
      case "onScroll":
        a != null && L("scroll", t);
        break;
      case "onScrollEnd":
        a != null && L("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = Hl);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!js.hasOwnProperty(e))
          t: {
            if (
              e[0] === "o" &&
              e[1] === "n" &&
              ((n = e.endsWith("Capture")),
              (l = e.slice(2, n ? e.length - 7 : void 0)),
              (u = t[Vt] || null),
              (u = u != null ? u[e] : null),
              typeof u == "function" && t.removeEventListener(l, u, n),
              typeof a == "function")
            ) {
              (typeof u != "function" &&
                u !== null &&
                (e in t
                  ? (t[e] = null)
                  : t.hasAttribute(e) && t.removeAttribute(e)),
                t.addEventListener(l, a, n));
              break t;
            }
            e in t
              ? (t[e] = a)
              : a === !0
                ? t.setAttribute(e, "")
                : On(t, e, a);
          }
    }
  }
  function Ot(t, l, e) {
    switch (l) {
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
        (L("error", t), L("load", t));
        var a = !1,
          n = !1,
          u;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var c = e[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(h(137, l));
                default:
                  it(t, l, u, c, e, null);
              }
          }
        (n && it(t, l, "srcSet", e.srcSet, e, null),
          a && it(t, l, "src", e.src, e, null));
        return;
      case "input":
        L("invalid", t);
        var i = (u = c = n = null),
          f = null,
          y = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var g = e[a];
            if (g != null)
              switch (a) {
                case "name":
                  n = g;
                  break;
                case "type":
                  c = g;
                  break;
                case "checked":
                  f = g;
                  break;
                case "defaultChecked":
                  y = g;
                  break;
                case "value":
                  u = g;
                  break;
                case "defaultValue":
                  i = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null) throw Error(h(137, l));
                  break;
                default:
                  it(t, l, a, g, e, null);
              }
          }
        Ds(t, u, i, f, y, c, n, !1);
        return;
      case "select":
        (L("invalid", t), (a = c = u = null));
        for (n in e)
          if (e.hasOwnProperty(n) && ((i = e[n]), i != null))
            switch (n) {
              case "value":
                u = i;
                break;
              case "defaultValue":
                c = i;
                break;
              case "multiple":
                a = i;
              default:
                it(t, l, n, i, e, null);
            }
        ((l = u),
          (e = c),
          (t.multiple = !!a),
          l != null ? $e(t, !!a, l, !1) : e != null && $e(t, !!a, e, !0));
        return;
      case "textarea":
        (L("invalid", t), (u = n = a = null));
        for (c in e)
          if (e.hasOwnProperty(c) && ((i = e[c]), i != null))
            switch (c) {
              case "value":
                a = i;
                break;
              case "defaultValue":
                n = i;
                break;
              case "children":
                u = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(h(91));
                break;
              default:
                it(t, l, c, i, e, null);
            }
        Hs(t, a, n, u);
        return;
      case "option":
        for (f in e)
          e.hasOwnProperty(f) &&
            ((a = e[f]), a != null) &&
            (f === "selected"
              ? (t.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : it(t, l, f, a, e, null));
        return;
      case "dialog":
        (L("beforetoggle", t), L("toggle", t), L("cancel", t), L("close", t));
        break;
      case "iframe":
      case "object":
        L("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < hn.length; a++) L(hn[a], t);
        break;
      case "image":
        (L("error", t), L("load", t));
        break;
      case "details":
        L("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (L("error", t), L("load", t));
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
        for (y in e)
          if (e.hasOwnProperty(y) && ((a = e[y]), a != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(h(137, l));
              default:
                it(t, l, y, a, e, null);
            }
        return;
      default:
        if (ac(l)) {
          for (g in e)
            e.hasOwnProperty(g) &&
              ((a = e[g]), a !== void 0 && Vi(t, l, g, a, e, void 0));
          return;
        }
    }
    for (i in e)
      e.hasOwnProperty(i) && ((a = e[i]), a != null && it(t, l, i, a, e, null));
  }
  function _h(t, l, e, a) {
    switch (l) {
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
        var n = null,
          u = null,
          c = null,
          i = null,
          f = null,
          y = null,
          g = null;
        for (p in e) {
          var z = e[p];
          if (e.hasOwnProperty(p) && z != null)
            switch (p) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = z;
              default:
                a.hasOwnProperty(p) || it(t, l, p, null, a, z);
            }
        }
        for (var v in a) {
          var p = a[v];
          if (((z = e[v]), a.hasOwnProperty(v) && (p != null || z != null)))
            switch (v) {
              case "type":
                u = p;
                break;
              case "name":
                n = p;
                break;
              case "checked":
                y = p;
                break;
              case "defaultChecked":
                g = p;
                break;
              case "value":
                c = p;
                break;
              case "defaultValue":
                i = p;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null) throw Error(h(137, l));
                break;
              default:
                p !== z && it(t, l, v, p, a, z);
            }
        }
        lc(t, c, i, f, y, g, u, n);
        return;
      case "select":
        p = c = i = v = null;
        for (u in e)
          if (((f = e[u]), e.hasOwnProperty(u) && f != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                p = f;
              default:
                a.hasOwnProperty(u) || it(t, l, u, null, a, f);
            }
        for (n in a)
          if (
            ((u = a[n]),
            (f = e[n]),
            a.hasOwnProperty(n) && (u != null || f != null))
          )
            switch (n) {
              case "value":
                v = u;
                break;
              case "defaultValue":
                i = u;
                break;
              case "multiple":
                c = u;
              default:
                u !== f && it(t, l, n, u, a, f);
            }
        ((l = i),
          (e = c),
          (a = p),
          v != null
            ? $e(t, !!e, v, !1)
            : !!a != !!e &&
              (l != null ? $e(t, !!e, l, !0) : $e(t, !!e, e ? [] : "", !1)));
        return;
      case "textarea":
        p = v = null;
        for (i in e)
          if (
            ((n = e[i]),
            e.hasOwnProperty(i) && n != null && !a.hasOwnProperty(i))
          )
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                it(t, l, i, null, a, n);
            }
        for (c in a)
          if (
            ((n = a[c]),
            (u = e[c]),
            a.hasOwnProperty(c) && (n != null || u != null))
          )
            switch (c) {
              case "value":
                v = n;
                break;
              case "defaultValue":
                p = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(h(91));
                break;
              default:
                n !== u && it(t, l, c, n, a, u);
            }
        Us(t, v, p);
        return;
      case "option":
        for (var O in e)
          ((v = e[O]),
            e.hasOwnProperty(O) &&
              v != null &&
              !a.hasOwnProperty(O) &&
              (O === "selected" ? (t.selected = !1) : it(t, l, O, null, a, v)));
        for (f in a)
          ((v = a[f]),
            (p = e[f]),
            a.hasOwnProperty(f) &&
              v !== p &&
              (v != null || p != null) &&
              (f === "selected"
                ? (t.selected =
                    v && typeof v != "function" && typeof v != "symbol")
                : it(t, l, f, v, a, p)));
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
        for (var R in e)
          ((v = e[R]),
            e.hasOwnProperty(R) &&
              v != null &&
              !a.hasOwnProperty(R) &&
              it(t, l, R, null, a, v));
        for (y in a)
          if (
            ((v = a[y]),
            (p = e[y]),
            a.hasOwnProperty(y) && v !== p && (v != null || p != null))
          )
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(h(137, l));
                break;
              default:
                it(t, l, y, v, a, p);
            }
        return;
      default:
        if (ac(l)) {
          for (var st in e)
            ((v = e[st]),
              e.hasOwnProperty(st) &&
                v !== void 0 &&
                !a.hasOwnProperty(st) &&
                Vi(t, l, st, void 0, a, v));
          for (g in a)
            ((v = a[g]),
              (p = e[g]),
              !a.hasOwnProperty(g) ||
                v === p ||
                (v === void 0 && p === void 0) ||
                Vi(t, l, g, v, a, p));
          return;
        }
    }
    for (var d in e)
      ((v = e[d]),
        e.hasOwnProperty(d) &&
          v != null &&
          !a.hasOwnProperty(d) &&
          it(t, l, d, null, a, v));
    for (z in a)
      ((v = a[z]),
        (p = e[z]),
        !a.hasOwnProperty(z) ||
          v === p ||
          (v == null && p == null) ||
          it(t, l, z, v, a, p));
  }
  function G0(t) {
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
  function Mh() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0;
        a < e.length;
        a++
      ) {
        var n = e[a],
          u = n.transferSize,
          c = n.initiatorType,
          i = n.duration;
        if (u && i && G0(c)) {
          for (c = 0, i = n.responseEnd, a += 1; a < e.length; a++) {
            var f = e[a],
              y = f.startTime;
            if (y > i) break;
            var g = f.transferSize,
              z = f.initiatorType;
            g &&
              G0(z) &&
              ((f = f.responseEnd), (c += g * (f < i ? 1 : (i - y) / (f - y))));
          }
          if ((--a, (l += (8 * (u + c)) / (n.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var wi = null,
    Li = null;
  function Mu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Q0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function X0(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function Ki(t, l) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof l.children == "string" ||
      typeof l.children == "number" ||
      typeof l.children == "bigint" ||
      (typeof l.dangerouslySetInnerHTML == "object" &&
        l.dangerouslySetInnerHTML !== null &&
        l.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ji = null;
  function Ch() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Ji
        ? !1
        : ((Ji = t), !0)
      : ((Ji = null), !1);
  }
  var Z0 = typeof setTimeout == "function" ? setTimeout : void 0,
    Oh = typeof clearTimeout == "function" ? clearTimeout : void 0,
    V0 = typeof Promise == "function" ? Promise : void 0,
    Dh =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof V0 < "u"
          ? function (t) {
              return V0.resolve(null).then(t).catch(Uh);
            }
          : Z0;
  function Uh(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function pe(t) {
    return t === "head";
  }
  function w0(t, l) {
    var e = l,
      a = 0;
    do {
      var n = e.nextSibling;
      if ((t.removeChild(e), n && n.nodeType === 8))
        if (((e = n.data), e === "/$" || e === "/&")) {
          if (a === 0) {
            (t.removeChild(n), ja(l));
            return;
          }
          a--;
        } else if (
          e === "$" ||
          e === "$?" ||
          e === "$~" ||
          e === "$!" ||
          e === "&"
        )
          a++;
        else if (e === "html") yn(t.ownerDocument.documentElement);
        else if (e === "head") {
          ((e = t.ownerDocument.head), yn(e));
          for (var u = e.firstChild; u; ) {
            var c = u.nextSibling,
              i = u.nodeName;
            (u[Da] ||
              i === "SCRIPT" ||
              i === "STYLE" ||
              (i === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              e.removeChild(u),
              (u = c));
          }
        } else e === "body" && yn(t.ownerDocument.body);
      e = n;
    } while (e);
    ja(l);
  }
  function L0(t, l) {
    var e = t;
    t = 0;
    do {
      var a = e.nextSibling;
      if (
        (e.nodeType === 1
          ? l
            ? ((e._stashedDisplay = e.style.display),
              (e.style.display = "none"))
            : ((e.style.display = e._stashedDisplay || ""),
              e.getAttribute("style") === "" && e.removeAttribute("style"))
          : e.nodeType === 3 &&
            (l
              ? ((e._stashedText = e.nodeValue), (e.nodeValue = ""))
              : (e.nodeValue = e._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((e = a.data), e === "/$")) {
          if (t === 0) break;
          t--;
        } else (e !== "$" && e !== "$?" && e !== "$~" && e !== "$!") || t++;
      e = a;
    } while (e);
  }
  function Fi(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (((l = l.nextSibling), e.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Fi(e), Pu(e));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function Hh(t, l, e, a) {
    for (; t.nodeType === 1; ) {
      var n = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (a) {
        if (!t[Da])
          switch (l) {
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
                u !== n.rel ||
                t.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                t.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                t.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (n.src == null ? null : n.src) ||
                  t.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = pl(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Bh(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = pl(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function K0(t, l) {
    for (; t.nodeType !== 8; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = pl(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function $i(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function ki(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function Rh(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading") l();
    else {
      var a = function () {
        (l(), e.removeEventListener("DOMContentLoaded", a));
      };
      (e.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
    }
  }
  function pl(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (
          ((l = t.data),
          l === "$" ||
            l === "$!" ||
            l === "$?" ||
            l === "$~" ||
            l === "&" ||
            l === "F!" ||
            l === "F")
        )
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var Wi = null;
  function J0(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0) return pl(t.nextSibling);
          l--;
        } else
          (e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&") ||
            l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function F0(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else (e !== "/$" && e !== "/&") || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function $0(t, l, e) {
    switch (((l = Mu(e)), t)) {
      case "html":
        if (((t = l.documentElement), !t)) throw Error(h(452));
        return t;
      case "head":
        if (((t = l.head), !t)) throw Error(h(453));
        return t;
      case "body":
        if (((t = l.body), !t)) throw Error(h(454));
        return t;
      default:
        throw Error(h(451));
    }
  }
  function yn(t) {
    for (var l = t.attributes; l.length; ) t.removeAttributeNode(l[0]);
    Pu(t);
  }
  var gl = new Map(),
    k0 = new Set();
  function Cu(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var kl = E.d;
  E.d = { f: qh, r: Yh, D: Gh, C: Qh, L: Xh, m: Zh, X: wh, S: Vh, M: Lh };
  function qh() {
    var t = kl.f(),
      l = bu();
    return t || l;
  }
  function Yh(t) {
    var l = Ke(t);
    l !== null && l.tag === 5 && l.type === "form" ? ho(l) : kl.r(t);
  }
  var Na = typeof document > "u" ? null : document;
  function W0(t, l, e) {
    var a = Na;
    if (a && typeof l == "string" && l) {
      var n = ol(l);
      ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
        typeof e == "string" && (n += '[crossorigin="' + e + '"]'),
        k0.has(n) ||
          (k0.add(n),
          (t = { rel: t, crossOrigin: e, href: l }),
          a.querySelector(n) === null &&
            ((l = a.createElement("link")),
            Ot(l, "link", t),
            Tt(l),
            a.head.appendChild(l))));
    }
  }
  function Gh(t) {
    (kl.D(t), W0("dns-prefetch", t, null));
  }
  function Qh(t, l) {
    (kl.C(t, l), W0("preconnect", t, l));
  }
  function Xh(t, l, e) {
    kl.L(t, l, e);
    var a = Na;
    if (a && t && l) {
      var n = 'link[rel="preload"][as="' + ol(l) + '"]';
      l === "image" && e && e.imageSrcSet
        ? ((n += '[imagesrcset="' + ol(e.imageSrcSet) + '"]'),
          typeof e.imageSizes == "string" &&
            (n += '[imagesizes="' + ol(e.imageSizes) + '"]'))
        : (n += '[href="' + ol(t) + '"]');
      var u = n;
      switch (l) {
        case "style":
          u = Ta(t);
          break;
        case "script":
          u = Ea(t);
      }
      gl.has(u) ||
        ((t = q(
          {
            rel: "preload",
            href: l === "image" && e && e.imageSrcSet ? void 0 : t,
            as: l,
          },
          e,
        )),
        gl.set(u, t),
        a.querySelector(n) !== null ||
          (l === "style" && a.querySelector(vn(u))) ||
          (l === "script" && a.querySelector(pn(u))) ||
          ((l = a.createElement("link")),
          Ot(l, "link", t),
          Tt(l),
          a.head.appendChild(l)));
    }
  }
  function Zh(t, l) {
    kl.m(t, l);
    var e = Na;
    if (e && t) {
      var a = l && typeof l.as == "string" ? l.as : "script",
        n =
          'link[rel="modulepreload"][as="' + ol(a) + '"][href="' + ol(t) + '"]',
        u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ea(t);
      }
      if (
        !gl.has(u) &&
        ((t = q({ rel: "modulepreload", href: t }, l)),
        gl.set(u, t),
        e.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(pn(u))) return;
        }
        ((a = e.createElement("link")),
          Ot(a, "link", t),
          Tt(a),
          e.head.appendChild(a));
      }
    }
  }
  function Vh(t, l, e) {
    kl.S(t, l, e);
    var a = Na;
    if (a && t) {
      var n = Je(a).hoistableStyles,
        u = Ta(t);
      l = l || "default";
      var c = n.get(u);
      if (!c) {
        var i = { loading: 0, preload: null };
        if ((c = a.querySelector(vn(u)))) i.loading = 5;
        else {
          ((t = q({ rel: "stylesheet", href: t, "data-precedence": l }, e)),
            (e = gl.get(u)) && Ii(t, e));
          var f = (c = a.createElement("link"));
          (Tt(f),
            Ot(f, "link", t),
            (f._p = new Promise(function (y, g) {
              ((f.onload = y), (f.onerror = g));
            })),
            f.addEventListener("load", function () {
              i.loading |= 1;
            }),
            f.addEventListener("error", function () {
              i.loading |= 2;
            }),
            (i.loading |= 4),
            Ou(c, l, a));
        }
        ((c = { type: "stylesheet", instance: c, count: 1, state: i }),
          n.set(u, c));
      }
    }
  }
  function wh(t, l) {
    kl.X(t, l);
    var e = Na;
    if (e && t) {
      var a = Je(e).hoistableScripts,
        n = Ea(t),
        u = a.get(n);
      u ||
        ((u = e.querySelector(pn(n))),
        u ||
          ((t = q({ src: t, async: !0 }, l)),
          (l = gl.get(n)) && Pi(t, l),
          (u = e.createElement("script")),
          Tt(u),
          Ot(u, "link", t),
          e.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function Lh(t, l) {
    kl.M(t, l);
    var e = Na;
    if (e && t) {
      var a = Je(e).hoistableScripts,
        n = Ea(t),
        u = a.get(n);
      u ||
        ((u = e.querySelector(pn(n))),
        u ||
          ((t = q({ src: t, async: !0, type: "module" }, l)),
          (l = gl.get(n)) && Pi(t, l),
          (u = e.createElement("script")),
          Tt(u),
          Ot(u, "link", t),
          e.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function I0(t, l, e, a) {
    var n = (n = V.current) ? Cu(n) : null;
    if (!n) throw Error(h(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string"
          ? ((l = Ta(e.href)),
            (e = Je(n).hoistableStyles),
            (a = e.get(l)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              e.set(l, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          e.rel === "stylesheet" &&
          typeof e.href == "string" &&
          typeof e.precedence == "string"
        ) {
          t = Ta(e.href);
          var u = Je(n).hoistableStyles,
            c = u.get(t);
          if (
            (c ||
              ((n = n.ownerDocument || n),
              (c = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, c),
              (u = n.querySelector(vn(t))) &&
                !u._p &&
                ((c.instance = u), (c.state.loading = 5)),
              gl.has(t) ||
                ((e = {
                  rel: "preload",
                  as: "style",
                  href: e.href,
                  crossOrigin: e.crossOrigin,
                  integrity: e.integrity,
                  media: e.media,
                  hrefLang: e.hrefLang,
                  referrerPolicy: e.referrerPolicy,
                }),
                gl.set(t, e),
                u || Kh(n, t, e, c.state))),
            l && a === null)
          )
            throw Error(h(528, ""));
          return c;
        }
        if (l && a !== null) throw Error(h(529, ""));
        return null;
      case "script":
        return (
          (l = e.async),
          (e = e.src),
          typeof e == "string" &&
          l &&
          typeof l != "function" &&
          typeof l != "symbol"
            ? ((l = Ea(e)),
              (e = Je(n).hoistableScripts),
              (a = e.get(l)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                e.set(l, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(h(444, t));
    }
  }
  function Ta(t) {
    return 'href="' + ol(t) + '"';
  }
  function vn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function P0(t) {
    return q({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Kh(t, l, e, a) {
    t.querySelector('link[rel="preload"][as="style"][' + l + "]")
      ? (a.loading = 1)
      : ((l = t.createElement("link")),
        (a.preload = l),
        l.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        l.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        Ot(l, "link", e),
        Tt(l),
        t.head.appendChild(l));
  }
  function Ea(t) {
    return '[src="' + ol(t) + '"]';
  }
  function pn(t) {
    return "script[async]" + t;
  }
  function tr(t, l, e) {
    if ((l.count++, l.instance === null))
      switch (l.type) {
        case "style":
          var a = t.querySelector('style[data-href~="' + ol(e.href) + '"]');
          if (a) return ((l.instance = a), Tt(a), a);
          var n = q({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (t.ownerDocument || t).createElement("style")),
            Tt(a),
            Ot(a, "style", n),
            Ou(a, e.precedence, t),
            (l.instance = a)
          );
        case "stylesheet":
          n = Ta(e.href);
          var u = t.querySelector(vn(n));
          if (u) return ((l.state.loading |= 4), (l.instance = u), Tt(u), u);
          ((a = P0(e)),
            (n = gl.get(n)) && Ii(a, n),
            (u = (t.ownerDocument || t).createElement("link")),
            Tt(u));
          var c = u;
          return (
            (c._p = new Promise(function (i, f) {
              ((c.onload = i), (c.onerror = f));
            })),
            Ot(u, "link", a),
            (l.state.loading |= 4),
            Ou(u, e.precedence, t),
            (l.instance = u)
          );
        case "script":
          return (
            (u = Ea(e.src)),
            (n = t.querySelector(pn(u)))
              ? ((l.instance = n), Tt(n), n)
              : ((a = e),
                (n = gl.get(u)) && ((a = q({}, e)), Pi(a, n)),
                (t = t.ownerDocument || t),
                (n = t.createElement("script")),
                Tt(n),
                Ot(n, "link", a),
                t.head.appendChild(n),
                (l.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(h(443, l.type));
      }
    else
      l.type === "stylesheet" &&
        (l.state.loading & 4) === 0 &&
        ((a = l.instance), (l.state.loading |= 4), Ou(a, e.precedence, t));
    return l.instance;
  }
  function Ou(t, l, e) {
    for (
      var a = e.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = a.length ? a[a.length - 1] : null,
        u = n,
        c = 0;
      c < a.length;
      c++
    ) {
      var i = a[c];
      if (i.dataset.precedence === l) u = i;
      else if (u !== n) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((l = e.nodeType === 9 ? e.head : e), l.insertBefore(t, l.firstChild));
  }
  function Ii(t, l) {
    (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
      t.title == null && (t.title = l.title));
  }
  function Pi(t, l) {
    (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
      t.integrity == null && (t.integrity = l.integrity));
  }
  var Du = null;
  function lr(t, l, e) {
    if (Du === null) {
      var a = new Map(),
        n = (Du = new Map());
      n.set(e, a);
    } else ((n = Du), (a = n.get(e)), a || ((a = new Map()), n.set(e, a)));
    if (a.has(t)) return a;
    for (
      a.set(t, null), e = e.getElementsByTagName(t), n = 0;
      n < e.length;
      n++
    ) {
      var u = e[n];
      if (
        !(
          u[Da] ||
          u[jt] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var c = u.getAttribute(l) || "";
        c = t + c;
        var i = a.get(c);
        i ? i.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function er(t, l, e) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        e,
        l === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function Jh(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof l.precedence != "string" ||
          typeof l.href != "string" ||
          l.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof l.rel != "string" ||
          typeof l.href != "string" ||
          l.href === "" ||
          l.onLoad ||
          l.onError
        )
          break;
        return l.rel === "stylesheet"
          ? ((t = l.disabled), typeof l.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          l.async &&
          typeof l.async != "function" &&
          typeof l.async != "symbol" &&
          !l.onLoad &&
          !l.onError &&
          l.src &&
          typeof l.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function ar(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Fh(t, l, e, a) {
    if (
      e.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (e.state.loading & 4) === 0
    ) {
      if (e.instance === null) {
        var n = Ta(a.href),
          u = l.querySelector(vn(n));
        if (u) {
          ((l = u._p),
            l !== null &&
              typeof l == "object" &&
              typeof l.then == "function" &&
              (t.count++, (t = Uu.bind(t)), l.then(t, t)),
            (e.state.loading |= 4),
            (e.instance = u),
            Tt(u));
          return;
        }
        ((u = l.ownerDocument || l),
          (a = P0(a)),
          (n = gl.get(n)) && Ii(a, n),
          (u = u.createElement("link")),
          Tt(u));
        var c = u;
        ((c._p = new Promise(function (i, f) {
          ((c.onload = i), (c.onerror = f));
        })),
          Ot(u, "link", a),
          (e.instance = u));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(e, l),
        (l = e.state.preload) &&
          (e.state.loading & 3) === 0 &&
          (t.count++,
          (e = Uu.bind(t)),
          l.addEventListener("load", e),
          l.addEventListener("error", e)));
    }
  }
  var ts = 0;
  function $h(t, l) {
    return (
      t.stylesheets && t.count === 0 && Bu(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (e) {
            var a = setTimeout(function () {
              if ((t.stylesheets && Bu(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                ((t.unsuspend = null), u());
              }
            }, 6e4 + l);
            0 < t.imgBytes && ts === 0 && (ts = 62500 * Mh());
            var n = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Bu(t, t.stylesheets), t.unsuspend))
                ) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              },
              (t.imgBytes > ts ? 50 : 800) + l,
            );
            return (
              (t.unsuspend = e),
              function () {
                ((t.unsuspend = null), clearTimeout(a), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function Uu() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Bu(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var Hu = null;
  function Bu(t, l) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Hu = new Map()),
        l.forEach(kh, t),
        (Hu = null),
        Uu.call(t)));
  }
  function kh(t, l) {
    if (!(l.state.loading & 4)) {
      var e = Hu.get(t);
      if (e) var a = e.get(null);
      else {
        ((e = new Map()), Hu.set(t, e));
        for (
          var n = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < n.length;
          u++
        ) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") &&
            (e.set(c.dataset.precedence, c), (a = c));
        }
        a && e.set(null, a);
      }
      ((n = l.instance),
        (c = n.getAttribute("data-precedence")),
        (u = e.get(c) || a),
        u === a && e.set(null, n),
        e.set(c, n),
        this.count++,
        (a = Uu.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        u
          ? u.parentNode.insertBefore(n, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(n, t.firstChild)),
        (l.state.loading |= 4));
    }
  }
  var gn = {
    $$typeof: Dt,
    Provider: null,
    Consumer: null,
    _currentValue: Y,
    _currentValue2: Y,
    _threadCount: 0,
  };
  function Wh(t, l, e, a, n, u, c, i, f) {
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
      (this.expirationTimes = $u(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = $u(0)),
      (this.hiddenUpdates = $u(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = u),
      (this.onRecoverableError = c),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = f),
      (this.incompleteTransitions = new Map()));
  }
  function nr(t, l, e, a, n, u, c, i, f, y, g, z) {
    return (
      (t = new Wh(t, l, e, c, f, y, g, z, i)),
      (l = 1),
      u === !0 && (l |= 24),
      (u = el(3, null, null, l)),
      (t.current = u),
      (u.stateNode = t),
      (l = Uc()),
      l.refCount++,
      (t.pooledCache = l),
      l.refCount++,
      (u.memoizedState = { element: a, isDehydrated: e, cache: l }),
      qc(u),
      t
    );
  }
  function ur(t) {
    return t ? ((t = aa), t) : aa;
  }
  function cr(t, l, e, a, n, u) {
    ((n = ur(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = ce(l)),
      (a.payload = { element: e }),
      (u = u === void 0 ? null : u),
      u !== null && (a.callback = u),
      (e = ie(t, a, l)),
      e !== null && ($t(e, t, l), $a(e, t, l)));
  }
  function ir(t, l) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function ls(t, l) {
    (ir(t, l), (t = t.alternate) && ir(t, l));
  }
  function sr(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = Ce(t, 67108864);
      (l !== null && $t(l, t, 67108864), ls(t, 67108864));
    }
  }
  function fr(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = il();
      l = ku(l);
      var e = Ce(t, l);
      (e !== null && $t(e, t, l), ls(t, l));
    }
  }
  var Ru = !0;
  function Ih(t, l, e, a) {
    var n = x.T;
    x.T = null;
    var u = E.p;
    try {
      ((E.p = 2), es(t, l, e, a));
    } finally {
      ((E.p = u), (x.T = n));
    }
  }
  function Ph(t, l, e, a) {
    var n = x.T;
    x.T = null;
    var u = E.p;
    try {
      ((E.p = 8), es(t, l, e, a));
    } finally {
      ((E.p = u), (x.T = n));
    }
  }
  function es(t, l, e, a) {
    if (Ru) {
      var n = as(a);
      if (n === null) (Zi(t, l, a, qu, e), rr(t, a));
      else if (l1(n, t, l, e, a)) a.stopPropagation();
      else if ((rr(t, a), l & 4 && -1 < t1.indexOf(t))) {
        for (; n !== null; ) {
          var u = Ke(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var c = Te(u.pendingLanes);
                  if (c !== 0) {
                    var i = u;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; c; ) {
                      var f = 1 << (31 - tl(c));
                      ((i.entanglements[1] |= f), (c &= ~f));
                    }
                    (Cl(u), (lt & 6) === 0 && ((xu = It() + 500), dn(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((i = Ce(u, 2)), i !== null && $t(i, u, 2), bu(), ls(u, 2));
            }
          if (((u = as(a)), u === null && Zi(t, l, a, qu, e), u === n)) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else Zi(t, l, a, null, e);
    }
  }
  function as(t) {
    return ((t = uc(t)), ns(t));
  }
  var qu = null;
  function ns(t) {
    if (((qu = null), (t = Le(t)), t !== null)) {
      var l = M(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (((t = F(l)), t !== null)) return t;
          t = null;
        } else if (e === 31) {
          if (((t = W(l)), t !== null)) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return ((qu = t), null);
  }
  function or(t) {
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
      case "resize":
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
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Gr()) {
          case vs:
            return 2;
          case ps:
            return 8;
          case En:
          case Qr:
            return 32;
          case gs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var us = !1,
    ge = null,
    xe = null,
    Se = null,
    xn = new Map(),
    Sn = new Map(),
    be = [],
    t1 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function rr(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        ge = null;
        break;
      case "dragenter":
      case "dragleave":
        xe = null;
        break;
      case "mouseover":
      case "mouseout":
        Se = null;
        break;
      case "pointerover":
      case "pointerout":
        xn.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Sn.delete(l.pointerId);
    }
  }
  function bn(t, l, e, a, n, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: l,
          domEventName: e,
          eventSystemFlags: a,
          nativeEvent: u,
          targetContainers: [n],
        }),
        l !== null && ((l = Ke(l)), l !== null && sr(l)),
        t)
      : ((t.eventSystemFlags |= a),
        (l = t.targetContainers),
        n !== null && l.indexOf(n) === -1 && l.push(n),
        t);
  }
  function l1(t, l, e, a, n) {
    switch (l) {
      case "focusin":
        return ((ge = bn(ge, t, l, e, a, n)), !0);
      case "dragenter":
        return ((xe = bn(xe, t, l, e, a, n)), !0);
      case "mouseover":
        return ((Se = bn(Se, t, l, e, a, n)), !0);
      case "pointerover":
        var u = n.pointerId;
        return (xn.set(u, bn(xn.get(u) || null, t, l, e, a, n)), !0);
      case "gotpointercapture":
        return (
          (u = n.pointerId),
          Sn.set(u, bn(Sn.get(u) || null, t, l, e, a, n)),
          !0
        );
    }
    return !1;
  }
  function dr(t) {
    var l = Le(t.target);
    if (l !== null) {
      var e = M(l);
      if (e !== null) {
        if (((l = e.tag), l === 13)) {
          if (((l = F(e)), l !== null)) {
            ((t.blockedOn = l),
              Ns(t.priority, function () {
                fr(e);
              }));
            return;
          }
        } else if (l === 31) {
          if (((l = W(e)), l !== null)) {
            ((t.blockedOn = l),
              Ns(t.priority, function () {
                fr(e);
              }));
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Yu(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = as(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var a = new e.constructor(e.type, e);
        ((nc = a), e.target.dispatchEvent(a), (nc = null));
      } else return ((l = Ke(e)), l !== null && sr(l), (t.blockedOn = e), !1);
      l.shift();
    }
    return !0;
  }
  function hr(t, l, e) {
    Yu(t) && e.delete(l);
  }
  function e1() {
    ((us = !1),
      ge !== null && Yu(ge) && (ge = null),
      xe !== null && Yu(xe) && (xe = null),
      Se !== null && Yu(Se) && (Se = null),
      xn.forEach(hr),
      Sn.forEach(hr));
  }
  function Gu(t, l) {
    t.blockedOn === l &&
      ((t.blockedOn = null),
      us ||
        ((us = !0),
        b.unstable_scheduleCallback(b.unstable_NormalPriority, e1)));
  }
  var Qu = null;
  function mr(t) {
    Qu !== t &&
      ((Qu = t),
      b.unstable_scheduleCallback(b.unstable_NormalPriority, function () {
        Qu === t && (Qu = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l],
            a = t[l + 1],
            n = t[l + 2];
          if (typeof a != "function") {
            if (ns(a || e) === null) continue;
            break;
          }
          var u = Ke(e);
          u !== null &&
            (t.splice(l, 3),
            (l -= 3),
            ai(u, { pending: !0, data: n, method: e.method, action: a }, a, n));
        }
      }));
  }
  function ja(t) {
    function l(f) {
      return Gu(f, t);
    }
    (ge !== null && Gu(ge, t),
      xe !== null && Gu(xe, t),
      Se !== null && Gu(Se, t),
      xn.forEach(l),
      Sn.forEach(l));
    for (var e = 0; e < be.length; e++) {
      var a = be[e];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < be.length && ((e = be[0]), e.blockedOn === null); )
      (dr(e), e.blockedOn === null && be.shift());
    if (((e = (t.ownerDocument || t).$$reactFormReplay), e != null))
      for (a = 0; a < e.length; a += 3) {
        var n = e[a],
          u = e[a + 1],
          c = n[Vt] || null;
        if (typeof u == "function") c || mr(e);
        else if (c) {
          var i = null;
          if (u && u.hasAttribute("formAction")) {
            if (((n = u), (c = u[Vt] || null))) i = c.formAction;
            else if (ns(n) !== null) continue;
          } else i = c.action;
          (typeof i == "function" ? (e[a + 1] = i) : (e.splice(a, 3), (a -= 3)),
            mr(e));
        }
      }
  }
  function yr() {
    function t(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (c) {
              return (n = c);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function l() {
      (n !== null && (n(), (n = null)), a || setTimeout(e, 20));
    }
    function e() {
      if (!a && !navigation.transition) {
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
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", l),
        navigation.addEventListener("navigateerror", l),
        setTimeout(e, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", l),
            navigation.removeEventListener("navigateerror", l),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function cs(t) {
    this._internalRoot = t;
  }
  ((Xu.prototype.render = cs.prototype.render =
    function (t) {
      var l = this._internalRoot;
      if (l === null) throw Error(h(409));
      var e = l.current,
        a = il();
      cr(e, a, t, l, null, null);
    }),
    (Xu.prototype.unmount = cs.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var l = t.containerInfo;
          (cr(t.current, 2, null, t, null, null), bu(), (l[we] = null));
        }
      }));
  function Xu(t) {
    this._internalRoot = t;
  }
  Xu.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var l = As();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < be.length && l !== 0 && l < be[e].priority; e++);
      (be.splice(e, 0, t), e === 0 && dr(t));
    }
  };
  var vr = T.version;
  if (vr !== "19.2.3") throw Error(h(527, vr, "19.2.3"));
  E.findDOMNode = function (t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function"
        ? Error(h(188))
        : ((t = Object.keys(t).join(",")), Error(h(268, t)));
    return (
      (t = N(l)),
      (t = t !== null ? I(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var a1 = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: x,
    reconcilerVersion: "19.2.3",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zu.isDisabled && Zu.supportsFiber)
      try {
        ((Ma = Zu.inject(a1)), (Pt = Zu));
      } catch {}
  }
  return (
    (An.createRoot = function (t, l) {
      if (!_(t)) throw Error(h(299));
      var e = !1,
        a = "",
        n = Ao,
        u = No,
        c = To;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (e = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (n = l.onUncaughtError),
          l.onCaughtError !== void 0 && (u = l.onCaughtError),
          l.onRecoverableError !== void 0 && (c = l.onRecoverableError)),
        (l = nr(t, 1, !1, null, null, e, a, null, n, u, c, yr)),
        (t[we] = l.current),
        Xi(t),
        new cs(l)
      );
    }),
    (An.hydrateRoot = function (t, l, e) {
      if (!_(t)) throw Error(h(299));
      var a = !1,
        n = "",
        u = Ao,
        c = No,
        i = To,
        f = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (a = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (u = e.onUncaughtError),
          e.onCaughtError !== void 0 && (c = e.onCaughtError),
          e.onRecoverableError !== void 0 && (i = e.onRecoverableError),
          e.formState !== void 0 && (f = e.formState)),
        (l = nr(t, 1, !0, l, e ?? null, a, n, f, u, c, i, yr)),
        (l.context = ur(null)),
        (e = l.current),
        (a = il()),
        (a = ku(a)),
        (n = ce(a)),
        (n.callback = null),
        ie(e, n, a),
        (e = a),
        (l.current.lanes = e),
        Oa(l, e),
        Cl(l),
        (t[we] = l.current),
        Xi(t),
        new Xu(l)
      );
    }),
    (An.version = "19.2.3"),
    An
  );
}
var Er;
function h1() {
  if (Er) return fs.exports;
  Er = 1;
  function b() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (T) {
        console.error(T);
      }
  }
  return (b(), (fs.exports = d1()), fs.exports);
}
var m1 = h1();
const y1 = (b) => b.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  v1 = (b) =>
    b.replace(/^([A-Z])|[\s-_]+(\w)/g, (T, C, h) =>
      h ? h.toUpperCase() : C.toLowerCase(),
    ),
  jr = (b) => {
    const T = v1(b);
    return T.charAt(0).toUpperCase() + T.slice(1);
  },
  Mr = (...b) =>
    b
      .filter((T, C, h) => !!T && T.trim() !== "" && h.indexOf(T) === C)
      .join(" ")
      .trim(),
  p1 = (b) => {
    for (const T in b)
      if (T.startsWith("aria-") || T === "role" || T === "title") return !0;
  };
var g1 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const x1 = Ht.forwardRef(
  (
    {
      color: b = "currentColor",
      size: T = 24,
      strokeWidth: C = 2,
      absoluteStrokeWidth: h,
      className: _ = "",
      children: M,
      iconNode: F,
      ...W
    },
    H,
  ) =>
    Ht.createElement(
      "svg",
      {
        ref: H,
        ...g1,
        width: T,
        height: T,
        stroke: b,
        strokeWidth: h ? (Number(C) * 24) / Number(T) : C,
        className: Mr("lucide", _),
        ...(!M && !p1(W) && { "aria-hidden": "true" }),
        ...W,
      },
      [
        ...F.map(([N, I]) => Ht.createElement(N, I)),
        ...(Array.isArray(M) ? M : [M]),
      ],
    ),
);
const Yt = (b, T) => {
  const C = Ht.forwardRef(({ className: h, ..._ }, M) =>
    Ht.createElement(x1, {
      ref: M,
      iconNode: T,
      className: Mr(`lucide-${y1(jr(b))}`, `lucide-${b}`, h),
      ..._,
    }),
  );
  return ((C.displayName = jr(b)), C);
};
const S1 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
  ],
  Nn = Yt("arrow-right", S1);
const b1 = [
    [
      "rect",
      { x: "2", y: "6", width: "20", height: "8", rx: "1", key: "1estib" },
    ],
    ["path", { d: "M17 14v7", key: "7m2elx" }],
    ["path", { d: "M7 14v7", key: "1cm7wv" }],
    ["path", { d: "M17 3v3", key: "1v4jwn" }],
    ["path", { d: "M7 3v3", key: "7o6guu" }],
    ["path", { d: "M10 14 2.3 6.3", key: "1023jk" }],
    ["path", { d: "m14 6 7.7 7.7", key: "1s8pl2" }],
    ["path", { d: "m8 6 8 8", key: "hl96qh" }],
  ],
  Cr = Yt("construction", b1);
const z1 = [
    [
      "path",
      {
        d: "M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z",
        key: "1t2lqe",
      },
    ],
    ["path", { d: "M10 21.9V14L2.1 9.1", key: "o7czzq" }],
    ["path", { d: "m10 14 11.9-6.9", key: "zm5e20" }],
    ["path", { d: "M14 19.8v-8.1", key: "159ecu" }],
    ["path", { d: "M18 17.5V9.4", key: "11uown" }],
  ],
  Or = Yt("container", z1);
const A1 = [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }],
  ],
  N1 = Yt("download", A1);
const T1 = [
    [
      "path",
      {
        d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
        key: "1ptgy4",
      },
    ],
    [
      "path",
      {
        d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
        key: "1sl1rz",
      },
    ],
  ],
  Dr = Yt("droplets", T1);
const E1 = [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "m9 15 2 2 4-4", key: "1grp1n" }],
  ],
  j1 = Yt("file-check", E1);
const _1 = [
    ["path", { d: "M12 12H5a2 2 0 0 0-2 2v5", key: "7zsz91" }],
    ["circle", { cx: "13", cy: "19", r: "2", key: "wjnkru" }],
    ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }],
    [
      "path",
      { d: "M8 19h3m5-17v17h6M6 12V7c0-1.1.9-2 2-2h3l5 5", key: "13bk1p" },
    ],
  ],
  Ur = Yt("forklift", _1);
const M1 = [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    [
      "rect",
      { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" },
    ],
  ],
  Hr = Yt("mail", M1);
const C1 = [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z",
      },
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ],
  O1 = Yt("map-pin", C1);
const D1 = [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }],
  ],
  U1 = Yt("menu", D1);
const H1 = [
    [
      "path",
      {
        d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
        key: "1a0edw",
      },
    ],
    ["path", { d: "M12 22V12", key: "d0xqtd" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
  ],
  B1 = Yt("package", H1);
const R1 = [
    [
      "path",
      {
        d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
        key: "9njp5v",
      },
    ],
  ],
  Br = Yt("phone", R1);
const q1 = [
    [
      "path",
      {
        d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "rib7q0",
      },
    ],
    [
      "path",
      {
        d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "1ymkrd",
      },
    ],
  ],
  Y1 = Yt("quote", q1);
const G1 = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  Q1 = Yt("send", G1);
const X1 = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  Z1 = Yt("x", X1),
  _r = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Clients", href: "#clients" },
    { label: "Contact", href: "#contact" },
  ];
function V1() {
  const [b, T] = Ht.useState(!1),
    [C, h] = Ht.useState(!1);
  Ht.useEffect(() => {
    const M = () => {
      T(window.scrollY > 100);
    };
    return (
      window.addEventListener("scroll", M, { passive: !0 }),
      () => window.removeEventListener("scroll", M)
    );
  }, []);
  const _ = (M) => {
    h(!1);
    const F = document.querySelector(M);
    F && F.scrollIntoView({ behavior: "smooth" });
  };
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("nav", {
        "code-path": "src/components/Navigation.tsx:34:7",
        className: `fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${b ? "bg-[#0B0F17]/95 backdrop-blur-md py-4" : "bg-transparent py-6"}`,
        children: s.jsxs("div", {
          "code-path": "src/components/Navigation.tsx:41:9",
          className: "px-[6vw] flex items-center justify-between",
          children: [
            s.jsxs("a", {
              "code-path": "src/components/Navigation.tsx:43:11",
              href: "#hero",
              onClick: (M) => {
                (M.preventDefault(), _("#hero"));
              },
              className: "text-white text-xl font-bold",
              children: [
                "Sunrise",
                s.jsx("span", {
                  "code-path": "src/components/Navigation.tsx:51:20",
                  className: "text-[#FF6A00]",
                  children: ".",
                }),
              ],
            }),
            s.jsxs("div", {
              "code-path": "src/components/Navigation.tsx:55:11",
              className: "hidden md:flex items-center gap-8",
              children: [
                _r.map((M) =>
                  s.jsx(
                    "a",
                    {
                      "code-path": "src/components/Navigation.tsx:57:15",
                      href: M.href,
                      onClick: (F) => {
                        (F.preventDefault(), _(M.href));
                      },
                      className:
                        "text-white/80 hover:text-white transition-colors text-sm font-medium",
                      children: M.label,
                    },
                    M.label,
                  ),
                ),
                s.jsx("a", {
                  "code-path": "src/components/Navigation.tsx:69:13",
                  href: "#contact",
                  onClick: (M) => {
                    (M.preventDefault(), _("#contact"));
                  },
                  className: "btn-accent-outline text-sm py-2 px-4",
                  children: "Request a Quote",
                }),
              ],
            }),
            s.jsx("button", {
              "code-path": "src/components/Navigation.tsx:82:11",
              onClick: () => h(!C),
              className:
                "md:hidden w-10 h-10 flex items-center justify-center text-white",
              children: C
                ? s.jsx(Z1, {
                    "code-path": "src/components/Navigation.tsx:87:15",
                    className: "w-6 h-6",
                  })
                : s.jsx(U1, {
                    "code-path": "src/components/Navigation.tsx:89:15",
                    className: "w-6 h-6",
                  }),
            }),
          ],
        }),
      }),
      s.jsx("div", {
        "code-path": "src/components/Navigation.tsx:96:7",
        className: `fixed inset-0 z-[999] bg-[#0B0F17] transition-all duration-500 md:hidden ${C ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`,
        children: s.jsxs("div", {
          "code-path": "src/components/Navigation.tsx:103:9",
          className: "flex flex-col items-center justify-center h-full gap-8",
          children: [
            _r.map((M, F) =>
              s.jsx(
                "a",
                {
                  "code-path": "src/components/Navigation.tsx:105:13",
                  href: M.href,
                  onClick: (W) => {
                    (W.preventDefault(), _(M.href));
                  },
                  className: `text-white text-2xl font-bold hover:text-[#FF6A00] transition-all duration-500 ${C ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`,
                  style: { transitionDelay: `${F * 100}ms` },
                  children: M.label,
                },
                M.label,
              ),
            ),
            s.jsx("a", {
              "code-path": "src/components/Navigation.tsx:122:11",
              href: "#contact",
              onClick: (M) => {
                (M.preventDefault(), _("#contact"));
              },
              className: `btn-accent-outline mt-4 transition-all duration-500 ${C ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`,
              style: { transitionDelay: "400ms" },
              children: "Request a Quote",
            }),
          ],
        }),
      }),
    ],
  });
}
function w1() {
  const [b, T] = Ht.useState(!1),
    C = Ht.useRef(null);
  Ht.useEffect(() => {
    const _ = setTimeout(() => T(!0), 100);
    return () => clearTimeout(_);
  }, []);
  const h = () => {
    const _ = document.getElementById("services");
    _ && _.scrollIntoView({ behavior: "smooth" });
  };
  return s.jsxs("section", {
    "code-path": "src/sections/Hero.tsx:21:5",
    ref: C,
    id: "hero",
    className: "section-pinned relative z-10",
    children: [
      s.jsxs("div", {
        "code-path": "src/sections/Hero.tsx:27:7",
        className: `absolute inset-0 transition-all duration-1000 ease-out ${b ? "opacity-100 scale-100" : "opacity-0 scale-110"}`,
        children: [
          s.jsx("img", {
            "code-path": "src/sections/Hero.tsx:32:9",
            src: "/images/hero_reach_stacker.jpg",
            alt: "Reach Stacker at Port",
            className: "image-cover",
          }),
          s.jsx("div", {
            "code-path": "src/sections/Hero.tsx:37:9",
            className:
              "absolute inset-0 bg-gradient-to-r from-[#0B0F17]/80 via-[#0B0F17]/40 to-transparent",
          }),
        ],
      }),
      s.jsx("div", {
        "code-path": "src/sections/Hero.tsx:41:7",
        className: `absolute top-0 left-[-10vw] w-[70vw] h-[110vh] bg-[#FF6A00]/92 diagonal-panel z-10 transition-transform duration-1000 ease-out ${b ? "translate-x-0" : "-translate-x-[120vw]"}`,
        style: { transitionTimingFunction: "cubic-bezier(0.33, 1, 0.68, 1)" },
      }),
      s.jsxs("div", {
        "code-path": "src/sections/Hero.tsx:49:7",
        className: "relative z-20 h-full flex flex-col justify-center px-[6vw]",
        children: [
          s.jsx("div", {
            "code-path": "src/sections/Hero.tsx:51:9",
            className: `font-mono-label text-white/80 mb-6 transition-all duration-700 delay-300 ${b ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`,
            children: "Heavy Equipment Services",
          }),
          s.jsxs("h1", {
            "code-path": "src/sections/Hero.tsx:60:9",
            className: `text-white text-[clamp(44px,5vw,84px)] font-bold leading-[0.95] max-w-[44vw] mb-8 transition-all duration-700 delay-500 ${b ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
            children: [
              "Powering Industries.",
              s.jsx("br", { "code-path": "src/sections/Hero.tsx:66:11" }),
              s.jsx("span", {
                "code-path": "src/sections/Hero.tsx:67:11",
                className: "text-[#0B0F17]",
                children: "Maintaining Trust.",
              }),
            ],
          }),
          s.jsx("p", {
            "code-path": "src/sections/Hero.tsx:71:9",
            className: `text-white/90 text-lg max-w-[34vw] mb-8 leading-relaxed transition-all duration-700 delay-700 ${b ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children:
              "Complete maintenance, repair, and spare parts solutions for reach stackers, forklifts, hydra cranes, and hydraulic systems.",
          }),
          s.jsxs("div", {
            "code-path": "src/sections/Hero.tsx:81:9",
            className: `flex items-center gap-6 transition-all duration-700 delay-900 ${b ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children: [
              s.jsx("button", {
                "code-path": "src/sections/Hero.tsx:86:11",
                onClick: h,
                className:
                  "btn-accent-outline border-white text-white hover:bg-white hover:text-[#0B0F17]",
                children: "Explore Services",
              }),
              s.jsxs("a", {
                "code-path": "src/sections/Hero.tsx:92:11",
                href: "#contact",
                className:
                  "text-white font-medium flex items-center gap-2 hover:text-[#FF6A00] transition-colors",
                children: [
                  "Request a Quote ",
                  s.jsx(Nn, {
                    "code-path": "src/sections/Hero.tsx:96:29",
                    className: "w-4 h-4",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsx("div", {
        "code-path": "src/sections/Hero.tsx:102:7",
        className:
          "absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0B0F17] to-transparent z-20",
      }),
    ],
  });
}
function xl(b = {}) {
  const { threshold: T = 0.2, rootMargin: C = "0px", triggerOnce: h = !0 } = b,
    _ = Ht.useRef(null),
    [M, F] = Ht.useState(!1);
  return (
    Ht.useEffect(() => {
      const W = _.current;
      if (!W) return;
      const H = new IntersectionObserver(
        ([N]) => {
          N.isIntersecting ? (F(!0), h && H.unobserve(W)) : h || F(!1);
        },
        { threshold: T, rootMargin: C },
      );
      return (
        H.observe(W),
        () => {
          H.disconnect();
        }
      );
    }, [T, C, h]),
    { ref: _, isVisible: M }
  );
}
function L1() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.3 });
  return s.jsxs("section", {
    "code-path": "src/sections/DiagonalSplit.tsx:8:5",
    ref: b,
    id: "about",
    className: "section-pinned relative z-20",
    children: [
      s.jsx("div", {
        "code-path": "src/sections/DiagonalSplit.tsx:14:7",
        className: `absolute left-0 top-0 w-[52vw] h-full overflow-hidden transition-all duration-1000 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-[60vw]"}`,
        children: s.jsx("img", {
          "code-path": "src/sections/DiagonalSplit.tsx:21:9",
          src: "/images/split_feature_machine.jpg",
          alt: "Heavy Machinery Engine",
          className: "w-full h-full object-cover",
        }),
      }),
      s.jsx("div", {
        "code-path": "src/sections/DiagonalSplit.tsx:29:7",
        className: `absolute left-[44vw] top-0 w-[18vw] h-[110vh] bg-[#FF6A00] diagonal-panel z-20 transition-all duration-1000 delay-200 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-[40vw]"}`,
      }),
      s.jsx("div", {
        "code-path": "src/sections/DiagonalSplit.tsx:38:7",
        className: `absolute left-[54vw] top-0 w-[46vw] h-full bg-[#0B0F17] transition-all duration-1000 delay-100 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 translate-x-[40vw]"}`,
      }),
      s.jsxs("div", {
        "code-path": "src/sections/DiagonalSplit.tsx:47:7",
        className: "absolute left-[58vw] top-[18vh] w-[36vw] z-30",
        children: [
          s.jsx("h2", {
            "code-path": "src/sections/DiagonalSplit.tsx:48:9",
            className: `text-white text-[clamp(32px,3.6vw,56px)] font-bold leading-[1.05] mb-8 transition-all duration-700 delay-300 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`,
            children: "Built for Heavy Work.",
          }),
          s.jsx("p", {
            "code-path": "src/sections/DiagonalSplit.tsx:58:9",
            className: `text-[#B8C0CC] text-lg leading-relaxed mb-8 transition-all duration-700 delay-500 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`,
            children:
              "Since 2017, Sunrise Heavy Machine Services has kept ports, warehouses, and infrastructure projects moving—with preventive maintenance, rapid breakdown response, and genuine spare parts.",
          }),
          s.jsxs("a", {
            "code-path": "src/sections/DiagonalSplit.tsx:70:9",
            href: "#team",
            className: `btn-accent-outline inline-flex items-center gap-2 transition-all duration-700 delay-700 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children: [
              "Meet the Team ",
              s.jsx(Nn, {
                "code-path": "src/sections/DiagonalSplit.tsx:78:25",
                className: "w-4 h-4",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function K1() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.3 });
  return s.jsxs("section", {
    "code-path": "src/sections/PowerStatement.tsx:8:5",
    ref: b,
    className: "section-pinned relative z-30",
    children: [
      s.jsxs("div", {
        "code-path": "src/sections/PowerStatement.tsx:13:7",
        className: `absolute inset-0 transition-all duration-1200 ease-out ${T ? "opacity-100 scale-100" : "opacity-0 scale-[1.18]"}`,
        children: [
          s.jsx("img", {
            "code-path": "src/sections/PowerStatement.tsx:20:9",
            src: "/images/power_statement_forklift.jpg",
            alt: "Forklift in Warehouse",
            className: "image-cover",
          }),
          s.jsx("div", {
            "code-path": "src/sections/PowerStatement.tsx:25:9",
            className: "dark-overlay",
          }),
        ],
      }),
      s.jsxs("div", {
        "code-path": "src/sections/PowerStatement.tsx:29:7",
        className:
          "relative z-10 h-full flex flex-col items-center justify-center text-center px-[6vw]",
        children: [
          s.jsx("h2", {
            "code-path": "src/sections/PowerStatement.tsx:30:9",
            className: `text-white text-[clamp(36px,4.5vw,72px)] font-bold leading-[1.05] max-w-[78vw] mb-6 transition-all duration-700 delay-200 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`,
            children: "Your Equipment. Our Expertise.",
          }),
          s.jsx("p", {
            "code-path": "src/sections/PowerStatement.tsx:40:9",
            className: `text-[#B8C0CC] text-lg max-w-[52vw] mb-10 leading-relaxed transition-all duration-700 delay-400 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`,
            children:
              "From reach stackers to hydraulic systems, we deliver the maintenance discipline that keeps uptime high and costs predictable.",
          }),
          s.jsxs("div", {
            "code-path": "src/sections/PowerStatement.tsx:51:9",
            className: `flex items-center gap-6 transition-all duration-700 delay-600 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`,
            children: [
              s.jsx("a", {
                "code-path": "src/sections/PowerStatement.tsx:58:11",
                href: "#clients",
                className: "btn-accent-outline",
                children: "See Our Work",
              }),
              s.jsxs("a", {
                "code-path": "src/sections/PowerStatement.tsx:64:11",
                href: "#",
                className:
                  "text-white font-medium flex items-center gap-2 hover:text-[#FF6A00] transition-colors",
                children: [
                  s.jsx(N1, {
                    "code-path": "src/sections/PowerStatement.tsx:68:13",
                    className: "w-4 h-4",
                  }),
                  "Download Capability Statement",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const J1 = [
  {
    icon: Or,
    title: "Reach Stackers",
    description:
      "Operation, maintenance, overhauls, and spare parts for container handling equipment.",
  },
  {
    icon: Ur,
    title: "Forklifts",
    description:
      "Engine, transmission, hydraulics, and electrical diagnostics for warehouse fleets.",
  },
  {
    icon: Cr,
    title: "Hydra Cranes",
    description:
      "Structural, mechanical, and hydraulic repairs with on-site support.",
  },
  {
    icon: Dr,
    title: "Hydraulic Systems",
    description:
      "Troubleshooting, seal kits, pressure testing, and calibration.",
  },
  {
    icon: B1,
    title: "Spare Parts Supply",
    description: "Genuine, high-availability parts to reduce lead times.",
  },
  {
    icon: j1,
    title: "AMC & CMC Contracts",
    description:
      "Planned maintenance schedules that control costs and reduce risk.",
  },
];
function F1() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.3 });
  return s.jsxs("section", {
    "code-path": "src/sections/Services.tsx:57:5",
    id: "services",
    className: "relative z-40 bg-[#F2F2F2] py-[10vh]",
    children: [
      s.jsxs("div", {
        "code-path": "src/sections/Services.tsx:62:7",
        ref: b,
        className: "px-[6vw] mb-12",
        children: [
          s.jsx("h2", {
            "code-path": "src/sections/Services.tsx:66:9",
            className: `text-[#0B0F17] text-[clamp(32px,3.6vw,56px)] font-bold leading-[1.05] mb-4 transition-all duration-700 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
            children: "Services built for uptime.",
          }),
          s.jsx("p", {
            "code-path": "src/sections/Services.tsx:75:9",
            className: `text-[#4A4A4A] text-lg max-w-[46vw] leading-relaxed transition-all duration-700 delay-200 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children:
              "Preventive care, rapid repairs, and genuine parts—so your fleet stays productive and safe.",
          }),
        ],
      }),
      s.jsx("div", {
        "code-path": "src/sections/Services.tsx:88:7",
        className: "px-[6vw]",
        children: s.jsx("div", {
          "code-path": "src/sections/Services.tsx:89:9",
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          children: J1.map((C, h) =>
            s.jsx(
              $1,
              {
                "code-path": "src/sections/Services.tsx:91:13",
                service: C,
                index: h,
              },
              C.title,
            ),
          ),
        }),
      }),
    ],
  });
}
function $1({ service: b, index: T }) {
  const { ref: C, isVisible: h } = xl({ threshold: 0.2 }),
    _ = b.icon;
  return s.jsxs("div", {
    "code-path": "src/sections/Services.tsx:112:5",
    ref: C,
    className: `group bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 ${h ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`,
    style: { transitionDelay: `${T * 100}ms` },
    children: [
      s.jsx("div", {
        "code-path": "src/sections/Services.tsx:121:7",
        className:
          "w-12 h-12 bg-[#0B0F17] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#FF6A00] transition-colors duration-300",
        children: s.jsx(_, {
          "code-path": "src/sections/Services.tsx:122:9",
          className: "w-6 h-6 text-white",
        }),
      }),
      s.jsx("h3", {
        "code-path": "src/sections/Services.tsx:125:7",
        className: "text-[#0B0F17] text-xl font-bold mb-3",
        children: b.title,
      }),
      s.jsx("p", {
        "code-path": "src/sections/Services.tsx:127:7",
        className: "text-[#4A4A4A] leading-relaxed mb-4",
        children: b.description,
      }),
      s.jsxs("a", {
        "code-path": "src/sections/Services.tsx:129:7",
        href: "#",
        className:
          "inline-flex items-center gap-2 text-[#FF6A00] font-medium hover:gap-3 transition-all",
        children: [
          "Learn more ",
          s.jsx(Nn, {
            "code-path": "src/sections/Services.tsx:133:20",
            className: "w-4 h-4",
          }),
        ],
      }),
    ],
  });
}
const k1 = [
  { value: "7+", label: "Years in operation" },
  { value: "24/7", label: "Breakdown response" },
  { value: "100%", label: "Genuine parts policy" },
];
function W1() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.3 });
  return s.jsxs("section", {
    "code-path": "src/sections/PrecisionMaintenance.tsx:13:5",
    ref: b,
    className: "section-pinned relative z-50",
    children: [
      s.jsx("div", {
        "code-path": "src/sections/PrecisionMaintenance.tsx:18:7",
        className: `absolute left-0 top-0 w-[46vw] h-full bg-[#0B0F17] transition-all duration-1000 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-[50vw]"}`,
      }),
      s.jsx("div", {
        "code-path": "src/sections/PrecisionMaintenance.tsx:27:7",
        className: `absolute left-[42vw] top-0 w-[10vw] h-[110vh] bg-[#FF6A00] diagonal-panel z-20 transition-all duration-1000 delay-200 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-[30vw]"}`,
      }),
      s.jsx("div", {
        "code-path": "src/sections/PrecisionMaintenance.tsx:36:7",
        className: `absolute left-[46vw] top-0 w-[54vw] h-full overflow-hidden transition-all duration-1000 delay-100 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 translate-x-[60vw]"}`,
        children: s.jsx("img", {
          "code-path": "src/sections/PrecisionMaintenance.tsx:43:9",
          src: "/images/precision_maintenance_worker.jpg",
          alt: "Technician at Work",
          className: "w-full h-full object-cover",
        }),
      }),
      s.jsxs("div", {
        "code-path": "src/sections/PrecisionMaintenance.tsx:51:7",
        className: "absolute left-[6vw] top-[18vh] w-[36vw] z-30",
        children: [
          s.jsx("h2", {
            "code-path": "src/sections/PrecisionMaintenance.tsx:52:9",
            className: `text-white text-[clamp(32px,3.6vw,56px)] font-bold leading-[1.05] mb-8 transition-all duration-700 delay-300 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
            children: "Precision in Every Repair.",
          }),
          s.jsx("p", {
            "code-path": "src/sections/PrecisionMaintenance.tsx:62:9",
            className: `text-[#B8C0CC] text-lg leading-relaxed mb-12 transition-all duration-700 delay-500 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children:
              "We follow strict maintenance protocols, use calibrated tools, and document every service—so your equipment meets safety standards and performs consistently.",
          }),
          s.jsx("div", {
            "code-path": "src/sections/PrecisionMaintenance.tsx:75:9",
            className: `flex gap-12 transition-all duration-700 delay-700 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children: k1.map((C, h) =>
              s.jsxs(
                "div",
                {
                  "code-path": "src/sections/PrecisionMaintenance.tsx:83:13",
                  className: "text-left",
                  children: [
                    s.jsx("div", {
                      "code-path":
                        "src/sections/PrecisionMaintenance.tsx:84:15",
                      className: "w-8 h-0.5 bg-[#FF6A00] mb-3",
                    }),
                    s.jsx("div", {
                      "code-path":
                        "src/sections/PrecisionMaintenance.tsx:85:15",
                      className: "text-white text-3xl font-bold mb-1",
                      style: { transitionDelay: `${800 + h * 100}ms` },
                      children: C.value,
                    }),
                    s.jsx("div", {
                      "code-path":
                        "src/sections/PrecisionMaintenance.tsx:91:15",
                      className: "text-[#B8C0CC] text-sm",
                      children: C.label,
                    }),
                  ],
                },
                C.label,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function I1() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.3 });
  return s.jsxs("section", {
    "code-path": "src/sections/HydraulicSystems.tsx:8:5",
    ref: b,
    className: "section-pinned relative z-60",
    children: [
      s.jsx("div", {
        "code-path": "src/sections/HydraulicSystems.tsx:13:7",
        className: `absolute inset-0 transition-all duration-1200 ease-out ${T ? "opacity-100 scale-100" : "opacity-0 scale-[1.12]"}`,
        children: s.jsx("img", {
          "code-path": "src/sections/HydraulicSystems.tsx:20:9",
          src: "/images/hydraulic_system_closeup.jpg",
          alt: "Hydraulic System Close-up",
          className: "image-cover",
        }),
      }),
      s.jsx("div", {
        "code-path": "src/sections/HydraulicSystems.tsx:28:7",
        className: `absolute top-0 left-[-10vw] w-[70vw] h-[110vh] bg-[#0B0F17] diagonal-panel z-10 transition-all duration-1000 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-[120vw]"}`,
        style: { transitionTimingFunction: "cubic-bezier(0.33, 1, 0.68, 1)" },
      }),
      s.jsxs("div", {
        "code-path": "src/sections/HydraulicSystems.tsx:38:7",
        className: "relative z-20 h-full flex flex-col justify-center px-[6vw]",
        children: [
          s.jsx("h2", {
            "code-path": "src/sections/HydraulicSystems.tsx:39:9",
            className: `text-white text-[clamp(32px,3.6vw,56px)] font-bold leading-[1.05] max-w-[40vw] mb-8 transition-all duration-700 delay-300 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
            children: "Hydraulic Excellence.",
          }),
          s.jsx("p", {
            "code-path": "src/sections/HydraulicSystems.tsx:49:9",
            className: `text-[#B8C0CC] text-lg max-w-[34vw] leading-relaxed mb-8 transition-all duration-700 delay-500 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children:
              "Leak-free performance starts with the right seals, clean oil, and precise pressure. We repair cylinders, pumps, valves, and lifting systems—fast.",
          }),
          s.jsxs("a", {
            "code-path": "src/sections/HydraulicSystems.tsx:61:9",
            href: "#contact",
            className: `btn-accent-outline inline-flex items-center gap-2 w-fit transition-all duration-700 delay-700 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children: [
              "Talk to a Hydraulic Specialist ",
              s.jsx(Nn, {
                "code-path": "src/sections/HydraulicSystems.tsx:69:42",
                className: "w-4 h-4",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function P1() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.3 });
  return s.jsxs("section", {
    "code-path": "src/sections/OperationsSupport.tsx:8:5",
    ref: b,
    className: "section-pinned relative z-70",
    children: [
      s.jsx("div", {
        "code-path": "src/sections/OperationsSupport.tsx:13:7",
        className: `absolute left-0 top-0 w-[52vw] h-full overflow-hidden transition-all duration-1000 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-[60vw]"}`,
        children: s.jsx("img", {
          "code-path": "src/sections/OperationsSupport.tsx:20:9",
          src: "/images/operations_support_team.jpg",
          alt: "Operations Support Team",
          className: "w-full h-full object-cover",
        }),
      }),
      s.jsx("div", {
        "code-path": "src/sections/OperationsSupport.tsx:28:7",
        className: `absolute left-[44vw] top-0 w-[18vw] h-[110vh] bg-[#FF6A00] diagonal-panel z-20 transition-all duration-1000 delay-200 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-[40vw]"}`,
      }),
      s.jsx("div", {
        "code-path": "src/sections/OperationsSupport.tsx:37:7",
        className: `absolute left-[54vw] top-0 w-[46vw] h-full bg-[#0B0F17] transition-all duration-1000 delay-100 ease-out ${T ? "opacity-100 translate-x-0" : "opacity-0 translate-x-[40vw]"}`,
      }),
      s.jsxs("div", {
        "code-path": "src/sections/OperationsSupport.tsx:46:7",
        className: "absolute left-[58vw] top-[18vh] w-[36vw] z-30",
        children: [
          s.jsx("h2", {
            "code-path": "src/sections/OperationsSupport.tsx:47:9",
            className: `text-white text-[clamp(32px,3.6vw,56px)] font-bold leading-[1.05] mb-8 transition-all duration-700 delay-300 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`,
            children: "Operations + Maintenance.",
          }),
          s.jsx("p", {
            "code-path": "src/sections/OperationsSupport.tsx:57:9",
            className: `text-[#B8C0CC] text-lg leading-relaxed mb-8 transition-all duration-700 delay-500 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`,
            children:
              "We don't just fix machines—we run them safely, document every check, and keep your site compliant. On-site support, rapid response, and clear reporting.",
          }),
          s.jsxs("a", {
            "code-path": "src/sections/OperationsSupport.tsx:69:9",
            href: "#contact",
            className: `btn-accent-outline inline-flex items-center gap-2 transition-all duration-700 delay-700 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
            children: [
              "Start a Maintenance Plan ",
              s.jsx(Nn, {
                "code-path": "src/sections/OperationsSupport.tsx:77:36",
                className: "w-4 h-4",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const tm = [
  { name: "TIL", fullName: "Tractor India Limited" },
  { name: "KIFTPL", fullName: "Kashipur Infrastructure Pvt. Ltd." },
  { name: "HYVA", fullName: "Hydraulic Systems" },
  { name: "Gateway", fullName: "Gateway Distriparks" },
];
function lm() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.3 });
  return s.jsx("section", {
    "code-path": "src/sections/Clients.tsx:17:5",
    id: "clients",
    className: "relative z-80 bg-[#0B0F17] py-[10vh]",
    children: s.jsxs("div", {
      "code-path": "src/sections/Clients.tsx:21:7",
      className: "px-[6vw]",
      children: [
        s.jsxs("div", {
          "code-path": "src/sections/Clients.tsx:23:9",
          ref: b,
          className: "mb-12",
          children: [
            s.jsx("h2", {
              "code-path": "src/sections/Clients.tsx:24:11",
              className: `text-white text-[clamp(32px,3.6vw,56px)] font-bold leading-[1.05] mb-4 transition-all duration-700 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
              children: "Trusted on site.",
            }),
            s.jsx("p", {
              "code-path": "src/sections/Clients.tsx:33:11",
              className: `text-[#B8C0CC] text-lg max-w-[40vw] leading-relaxed transition-all duration-700 delay-200 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
              children:
                "We work with ports, infrastructure teams, and logistics operators who demand reliability.",
            }),
          ],
        }),
        s.jsxs("div", {
          "code-path": "src/sections/Clients.tsx:45:9",
          className: "flex flex-col lg:flex-row gap-12",
          children: [
            s.jsx("div", {
              "code-path": "src/sections/Clients.tsx:47:11",
              className: "flex-1",
              children: s.jsx("div", {
                "code-path": "src/sections/Clients.tsx:48:13",
                className: "grid grid-cols-2 gap-6",
                children: tm.map((C, h) =>
                  s.jsx(
                    em,
                    {
                      "code-path": "src/sections/Clients.tsx:50:17",
                      client: C,
                      index: h,
                    },
                    C.name,
                  ),
                ),
              }),
            }),
            s.jsx(am, { "code-path": "src/sections/Clients.tsx:56:11" }),
          ],
        }),
      ],
    }),
  });
}
function em({ client: b, index: T }) {
  const { ref: C, isVisible: h } = xl({ threshold: 0.2 });
  return s.jsxs("div", {
    "code-path": "src/sections/Clients.tsx:75:5",
    ref: C,
    className: `bg-[#151A24] rounded-xl p-6 border border-white/5 hover:border-[#FF6A00]/30 transition-all duration-500 hover:-translate-y-1 ${h ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
    style: { transitionDelay: `${T * 100}ms` },
    children: [
      s.jsx("div", {
        "code-path": "src/sections/Clients.tsx:84:7",
        className: "text-white text-2xl font-bold mb-1",
        children: b.name,
      }),
      s.jsx("div", {
        "code-path": "src/sections/Clients.tsx:85:7",
        className: "text-[#B8C0CC] text-sm",
        children: b.fullName,
      }),
    ],
  });
}
function am() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.2 });
  return s.jsxs("div", {
    "code-path": "src/sections/Clients.tsx:96:5",
    ref: b,
    className: `lg:w-[34vw] bg-gradient-to-br from-[#FF6A00]/20 to-[#FF6A00]/5 rounded-xl p-8 border border-[#FF6A00]/20 transition-all duration-700 delay-400 ${T ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`,
    children: [
      s.jsx(Y1, {
        "code-path": "src/sections/Clients.tsx:104:7",
        className: "w-10 h-10 text-[#FF6A00] mb-4",
      }),
      s.jsx("blockquote", {
        "code-path": "src/sections/Clients.tsx:105:7",
        className: "text-white text-xl leading-relaxed mb-6",
        children:
          '"Sunrise keeps our reach stackers running double shifts without surprise downtime."',
      }),
      s.jsxs("div", {
        "code-path": "src/sections/Clients.tsx:109:7",
        className: "flex items-center gap-3",
        children: [
          s.jsx("div", {
            "code-path": "src/sections/Clients.tsx:110:9",
            className:
              "w-10 h-10 bg-[#FF6A00] rounded-full flex items-center justify-center",
            children: s.jsx("span", {
              "code-path": "src/sections/Clients.tsx:111:11",
              className: "text-white font-bold text-sm",
              children: "SM",
            }),
          }),
          s.jsxs("div", {
            "code-path": "src/sections/Clients.tsx:113:9",
            children: [
              s.jsx("div", {
                "code-path": "src/sections/Clients.tsx:114:11",
                className: "text-white font-medium",
                children: "Site Manager",
              }),
              s.jsx("div", {
                "code-path": "src/sections/Clients.tsx:115:11",
                className: "text-[#B8C0CC] text-sm",
                children: "Port Operations",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function nm() {
  const { ref: b, isVisible: T } = xl({ threshold: 0.2 }),
    { ref: C, isVisible: h } = xl({ threshold: 0.2 }),
    [_, M] = Ht.useState({
      name: "",
      company: "",
      equipmentType: "",
      message: "",
    }),
    F = (W) => {
      (W.preventDefault(),
        alert("Thank you for your inquiry! We will respond within 24 hours."));
    };
  return s.jsxs("section", {
    "code-path": "src/sections/Contact.tsx:27:5",
    id: "contact",
    className: "relative z-90 bg-[#0B0F17] py-[10vh] overflow-hidden",
    children: [
      s.jsx("div", {
        "code-path": "src/sections/Contact.tsx:32:7",
        className:
          "absolute left-[-6vw] top-[10vh] w-[60vw] h-[80vh] bg-[#FF6A00]/12 diagonal-panel pointer-events-none",
      }),
      s.jsx("div", {
        "code-path": "src/sections/Contact.tsx:34:7",
        className: "px-[6vw] relative z-10",
        children: s.jsxs("div", {
          "code-path": "src/sections/Contact.tsx:35:9",
          className: "flex flex-col lg:flex-row gap-16",
          children: [
            s.jsxs("div", {
              "code-path": "src/sections/Contact.tsx:37:11",
              ref: b,
              className: `lg:w-[40vw] transition-all duration-700 ${T ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
              children: [
                s.jsx("h2", {
                  "code-path": "src/sections/Contact.tsx:45:13",
                  className:
                    "text-white text-[clamp(32px,3.6vw,56px)] font-bold leading-[1.05] mb-4",
                  children: "Ready to reduce downtime?",
                }),
                s.jsx("p", {
                  "code-path": "src/sections/Contact.tsx:48:13",
                  className: "text-[#B8C0CC] text-lg leading-relaxed mb-8",
                  children:
                    "Tell us what you're running and where. We'll respond within 24 hours with a plan.",
                }),
                s.jsxs("div", {
                  "code-path": "src/sections/Contact.tsx:54:13",
                  className: "space-y-4 mb-8",
                  children: [
                    s.jsxs("div", {
                      "code-path": "src/sections/Contact.tsx:55:15",
                      className: "flex items-center gap-4",
                      children: [
                        s.jsx("div", {
                          "code-path": "src/sections/Contact.tsx:56:17",
                          className:
                            "w-10 h-10 bg-[#FF6A00]/20 rounded-lg flex items-center justify-center",
                          children: s.jsx(Hr, {
                            "code-path": "src/sections/Contact.tsx:57:19",
                            className: "w-5 h-5 text-[#FF6A00]",
                          }),
                        }),
                        s.jsxs("div", {
                          "code-path": "src/sections/Contact.tsx:59:17",
                          children: [
                            s.jsx("div", {
                              "code-path": "src/sections/Contact.tsx:60:19",
                              className: "text-[#B8C0CC] text-sm",
                              children: "Email",
                            }),
                            s.jsx("a", {
                              "code-path": "src/sections/Contact.tsx:61:19",
                              href: "mailto:sunrise7480@redifmail.com",
                              className:
                                "text-white hover:text-[#FF6A00] transition-colors",
                              children: "sunrise7480@redifmail.com",
                            }),
                          ],
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      "code-path": "src/sections/Contact.tsx:70:15",
                      className: "flex items-center gap-4",
                      children: [
                        s.jsx("div", {
                          "code-path": "src/sections/Contact.tsx:71:17",
                          className:
                            "w-10 h-10 bg-[#FF6A00]/20 rounded-lg flex items-center justify-center",
                          children: s.jsx(Br, {
                            "code-path": "src/sections/Contact.tsx:72:19",
                            className: "w-5 h-5 text-[#FF6A00]",
                          }),
                        }),
                        s.jsxs("div", {
                          "code-path": "src/sections/Contact.tsx:74:17",
                          children: [
                            s.jsx("div", {
                              "code-path": "src/sections/Contact.tsx:75:19",
                              className: "text-[#B8C0CC] text-sm",
                              children: "Phone",
                            }),
                            s.jsx("a", {
                              "code-path": "src/sections/Contact.tsx:76:19",
                              href: "tel:+919999999999",
                              className:
                                "text-white hover:text-[#FF6A00] transition-colors",
                              children: "+91 9717900209",
                            }),
                          ],
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      "code-path": "src/sections/Contact.tsx:85:15",
                      className: "flex items-center gap-4",
                      children: [
                        s.jsx("div", {
                          "code-path": "src/sections/Contact.tsx:86:17",
                          className:
                            "w-10 h-10 bg-[#FF6A00]/20 rounded-lg flex items-center justify-center",
                          children: s.jsx(O1, {
                            "code-path": "src/sections/Contact.tsx:87:19",
                            className: "w-5 h-5 text-[#FF6A00]",
                          }),
                        }),
                        s.jsxs("div", {
                          "code-path": "src/sections/Contact.tsx:89:17",
                          children: [
                            s.jsx("div", {
                              "code-path": "src/sections/Contact.tsx:90:19",
                              className: "text-[#B8C0CC] text-sm",
                              children: "Location",
                            }),
                            s.jsx("span", {
                              "code-path": "src/sections/Contact.tsx:91:19",
                              className: "text-white",
                              children: "Greater Noida, Dadri, UP, 201307",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsx("p", {
                  "code-path": "src/sections/Contact.tsx:96:13",
                  className: "text-[#B8C0CC] text-sm",
                  children: "Prefer email? Send specs and we'll call you back.",
                }),
              ],
            }),
            s.jsx("div", {
              "code-path": "src/sections/Contact.tsx:102:11",
              ref: C,
              className: `flex-1 bg-[#151A24] rounded-xl p-8 border border-white/5 transition-all duration-700 delay-200 ${h ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}`,
              children: s.jsxs("form", {
                "code-path": "src/sections/Contact.tsx:110:13",
                onSubmit: F,
                className: "space-y-6",
                children: [
                  s.jsxs("div", {
                    "code-path": "src/sections/Contact.tsx:111:15",
                    children: [
                      s.jsx("label", {
                        "code-path": "src/sections/Contact.tsx:112:17",
                        className: "block text-[#B8C0CC] text-sm mb-2",
                        children: "Name",
                      }),
                      s.jsx("input", {
                        "code-path": "src/sections/Contact.tsx:115:17",
                        type: "text",
                        value: _.name,
                        onChange: (W) => M({ ..._, name: W.target.value }),
                        className:
                          "w-full bg-[#0B0F17] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-[#4A4A4A] focus:border-[#FF6A00] focus:outline-none transition-colors",
                        placeholder: "Your name",
                        required: !0,
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    "code-path": "src/sections/Contact.tsx:127:15",
                    children: [
                      s.jsx("label", {
                        "code-path": "src/sections/Contact.tsx:128:17",
                        className: "block text-[#B8C0CC] text-sm mb-2",
                        children: "Company",
                      }),
                      s.jsx("input", {
                        "code-path": "src/sections/Contact.tsx:131:17",
                        type: "text",
                        value: _.company,
                        onChange: (W) => M({ ..._, company: W.target.value }),
                        className:
                          "w-full bg-[#0B0F17] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-[#4A4A4A] focus:border-[#FF6A00] focus:outline-none transition-colors",
                        placeholder: "Your company",
                        required: !0,
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    "code-path": "src/sections/Contact.tsx:143:15",
                    children: [
                      s.jsx("label", {
                        "code-path": "src/sections/Contact.tsx:144:17",
                        className: "block text-[#B8C0CC] text-sm mb-2",
                        children: "Equipment Type",
                      }),
                      s.jsxs("select", {
                        "code-path": "src/sections/Contact.tsx:147:17",
                        value: _.equipmentType,
                        onChange: (W) =>
                          M({ ..._, equipmentType: W.target.value }),
                        className:
                          "w-full bg-[#0B0F17] border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#FF6A00] focus:outline-none transition-colors",
                        required: !0,
                        children: [
                          s.jsx("option", {
                            "code-path": "src/sections/Contact.tsx:155:19",
                            value: "",
                            className: "text-[#4A4A4A]",
                            children: "Select equipment type",
                          }),
                          s.jsx("option", {
                            "code-path": "src/sections/Contact.tsx:158:19",
                            value: "reach-stacker",
                            children: "Reach Stacker",
                          }),
                          s.jsx("option", {
                            "code-path": "src/sections/Contact.tsx:159:19",
                            value: "forklift",
                            children: "Forklift",
                          }),
                          s.jsx("option", {
                            "code-path": "src/sections/Contact.tsx:160:19",
                            value: "hydra-crane",
                            children: "Hydra Crane",
                          }),
                          s.jsx("option", {
                            "code-path": "src/sections/Contact.tsx:161:19",
                            value: "hydraulic",
                            children: "Hydraulic System",
                          }),
                          s.jsx("option", {
                            "code-path": "src/sections/Contact.tsx:162:19",
                            value: "other",
                            children: "Other",
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    "code-path": "src/sections/Contact.tsx:166:15",
                    children: [
                      s.jsx("label", {
                        "code-path": "src/sections/Contact.tsx:167:17",
                        className: "block text-[#B8C0CC] text-sm mb-2",
                        children: "Message",
                      }),
                      s.jsx("textarea", {
                        "code-path": "src/sections/Contact.tsx:170:17",
                        value: _.message,
                        onChange: (W) => M({ ..._, message: W.target.value }),
                        rows: 4,
                        className:
                          "w-full bg-[#0B0F17] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-[#4A4A4A] focus:border-[#FF6A00] focus:outline-none transition-colors resize-none",
                        placeholder: "Tell us about your requirements...",
                        required: !0,
                      }),
                    ],
                  }),
                  s.jsxs("button", {
                    "code-path": "src/sections/Contact.tsx:182:15",
                    type: "submit",
                    className:
                      "btn-accent-fill w-full flex items-center justify-center gap-2",
                    children: [
                      s.jsx(Q1, {
                        "code-path": "src/sections/Contact.tsx:186:17",
                        className: "w-4 h-4",
                      }),
                      "Request a Quote",
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
const um = [
    { label: "Services", href: "#services" },
    { label: "About Us", href: "#about" },
    { label: "Clients", href: "#clients" },
    { label: "Contact", href: "#contact" },
  ],
  cm = [
    { label: "Reach Stackers", icon: Or },
    { label: "Forklifts", icon: Ur },
    { label: "Hydra Cranes", icon: Cr },
    { label: "Hydraulic Systems", icon: Dr },
  ];
function im() {
  return s.jsxs("footer", {
    "code-path": "src/sections/Footer.tsx:19:5",
    className: "relative z-100 bg-[#0B0F17] border-t border-white/5",
    children: [
      s.jsx("div", {
        "code-path": "src/sections/Footer.tsx:21:7",
        className: "px-[6vw] py-16",
        children: s.jsxs("div", {
          "code-path": "src/sections/Footer.tsx:22:9",
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12",
          children: [
            s.jsxs("div", {
              "code-path": "src/sections/Footer.tsx:24:11",
              className: "lg:col-span-1",
              children: [
                s.jsxs("div", {
                  "code-path": "src/sections/Footer.tsx:25:13",
                  className: "text-white text-2xl font-bold mb-4",
                  children: [
                    "Sunrise",
                    s.jsx("span", {
                      "code-path": "src/sections/Footer.tsx:26:22",
                      className: "text-[#FF6A00]",
                      children: ".",
                    }),
                  ],
                }),
                s.jsx("p", {
                  "code-path": "src/sections/Footer.tsx:28:13",
                  className: "text-[#B8C0CC] leading-relaxed mb-6",
                  children:
                    "Complete heavy equipment solutions under one roof. Keeping your operations running since 2017.",
                }),
                s.jsxs("div", {
                  "code-path": "src/sections/Footer.tsx:32:13",
                  className: "flex items-center gap-4",
                  children: [
                    s.jsx("a", {
                      "code-path": "src/sections/Footer.tsx:33:15",
                      href: "tel:+919999999999",
                      className:
                        "w-10 h-10 bg-[#FF6A00]/20 rounded-lg flex items-center justify-center hover:bg-[#FF6A00] transition-colors",
                      children: s.jsx(Br, {
                        "code-path": "src/sections/Footer.tsx:37:17",
                        className: "w-5 h-5 text-[#FF6A00] hover:text-white",
                      }),
                    }),
                    s.jsx("a", {
                      "code-path": "src/sections/Footer.tsx:39:15",
                      href: "mailto:sunrise7480@redifmail.com",
                      className:
                        "w-10 h-10 bg-[#FF6A00]/20 rounded-lg flex items-center justify-center hover:bg-[#FF6A00] transition-colors",
                      children: s.jsx(Hr, {
                        "code-path": "src/sections/Footer.tsx:43:17",
                        className: "w-5 h-5 text-[#FF6A00] hover:text-white",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            s.jsxs("div", {
              "code-path": "src/sections/Footer.tsx:49:11",
              children: [
                s.jsx("h4", {
                  "code-path": "src/sections/Footer.tsx:50:13",
                  className: "text-white font-bold mb-4",
                  children: "Quick Links",
                }),
                s.jsx("ul", {
                  "code-path": "src/sections/Footer.tsx:51:13",
                  className: "space-y-3",
                  children: um.map((b) =>
                    s.jsx(
                      "li",
                      {
                        "code-path": "src/sections/Footer.tsx:53:17",
                        children: s.jsx("a", {
                          "code-path": "src/sections/Footer.tsx:54:19",
                          href: b.href,
                          className:
                            "text-[#B8C0CC] hover:text-[#FF6A00] transition-colors",
                          children: b.label,
                        }),
                      },
                      b.label,
                    ),
                  ),
                }),
              ],
            }),
            s.jsxs("div", {
              "code-path": "src/sections/Footer.tsx:66:11",
              children: [
                s.jsx("h4", {
                  "code-path": "src/sections/Footer.tsx:67:13",
                  className: "text-white font-bold mb-4",
                  children: "Our Services",
                }),
                s.jsx("ul", {
                  "code-path": "src/sections/Footer.tsx:68:13",
                  className: "space-y-3",
                  children: cm.map((b) =>
                    s.jsxs(
                      "li",
                      {
                        "code-path": "src/sections/Footer.tsx:70:17",
                        className: "flex items-center gap-2",
                        children: [
                          s.jsx(b.icon, {
                            "code-path": "src/sections/Footer.tsx:71:19",
                            className: "w-4 h-4 text-[#FF6A00]",
                          }),
                          s.jsx("span", {
                            "code-path": "src/sections/Footer.tsx:72:19",
                            className: "text-[#B8C0CC]",
                            children: b.label,
                          }),
                        ],
                      },
                      b.label,
                    ),
                  ),
                }),
              ],
            }),
            s.jsxs("div", {
              "code-path": "src/sections/Footer.tsx:79:11",
              children: [
                s.jsx("h4", {
                  "code-path": "src/sections/Footer.tsx:80:13",
                  className: "text-white font-bold mb-4",
                  children: "Working Hours",
                }),
                s.jsxs("div", {
                  "code-path": "src/sections/Footer.tsx:81:13",
                  className: "space-y-3 text-[#B8C0CC]",
                  children: [
                    s.jsxs("div", {
                      "code-path": "src/sections/Footer.tsx:82:15",
                      className: "flex justify-between",
                      children: [
                        s.jsx("span", {
                          "code-path": "src/sections/Footer.tsx:83:17",
                          children: "Monday - Friday",
                        }),
                        s.jsx("span", {
                          "code-path": "src/sections/Footer.tsx:84:17",
                          children: "8:00 AM - 6:00 PM",
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      "code-path": "src/sections/Footer.tsx:86:15",
                      className: "flex justify-between",
                      children: [
                        s.jsx("span", {
                          "code-path": "src/sections/Footer.tsx:87:17",
                          children: "Saturday",
                        }),
                        s.jsx("span", {
                          "code-path": "src/sections/Footer.tsx:88:17",
                          children: "9:00 AM - 4:00 PM",
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      "code-path": "src/sections/Footer.tsx:90:15",
                      className: "flex justify-between",
                      children: [
                        s.jsx("span", {
                          "code-path": "src/sections/Footer.tsx:91:17",
                          children: "Sunday",
                        }),
                        s.jsx("span", {
                          "code-path": "src/sections/Footer.tsx:92:17",
                          className: "text-[#FF6A00]",
                          children: "24/7 Emergency",
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsx("div", {
                  "code-path": "src/sections/Footer.tsx:95:13",
                  className:
                    "mt-4 p-3 bg-[#FF6A00]/10 rounded-lg border border-[#FF6A00]/20",
                  children: s.jsx("p", {
                    "code-path": "src/sections/Footer.tsx:96:15",
                    className: "text-[#FF6A00] text-sm font-medium",
                    children: "24/7 Breakdown Support Available",
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
      s.jsx("div", {
        "code-path": "src/sections/Footer.tsx:105:7",
        className: "border-t border-white/5 px-[6vw] py-6",
        children: s.jsxs("div", {
          "code-path": "src/sections/Footer.tsx:106:9",
          className:
            "flex flex-col md:flex-row justify-between items-center gap-4",
          children: [
            s.jsx("p", {
              "code-path": "src/sections/Footer.tsx:107:11",
              className: "text-[#B8C0CC] text-sm",
              children:
                "© 2024 Sunrise Heavy Machine Services. All rights reserved.",
            }),
            s.jsxs("div", {
              "code-path": "src/sections/Footer.tsx:110:11",
              className: "flex items-center gap-6",
              children: [
                s.jsx("a", {
                  "code-path": "src/sections/Footer.tsx:111:13",
                  href: "#",
                  className:
                    "text-[#B8C0CC] text-sm hover:text-[#FF6A00] transition-colors",
                  children: "Privacy Policy",
                }),
                s.jsx("a", {
                  "code-path": "src/sections/Footer.tsx:117:13",
                  href: "#",
                  className:
                    "text-[#B8C0CC] text-sm hover:text-[#FF6A00] transition-colors",
                  children: "Terms of Service",
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function sm() {
  return s.jsxs("div", {
    "code-path": "src/App.tsx:15:5",
    className: "relative bg-[#0B0F17] min-h-screen",
    children: [
      s.jsx("div", {
        "code-path": "src/App.tsx:17:7",
        className: "grain-overlay",
      }),
      s.jsx(V1, { "code-path": "src/App.tsx:20:7" }),
      s.jsxs("main", {
        "code-path": "src/App.tsx:23:7",
        className: "relative",
        children: [
          s.jsx(w1, { "code-path": "src/App.tsx:25:9" }),
          s.jsx(L1, { "code-path": "src/App.tsx:28:9" }),
          s.jsx(K1, { "code-path": "src/App.tsx:31:9" }),
          s.jsx(F1, { "code-path": "src/App.tsx:34:9" }),
          s.jsx(W1, { "code-path": "src/App.tsx:37:9" }),
          s.jsx(I1, { "code-path": "src/App.tsx:40:9" }),
          s.jsx(P1, { "code-path": "src/App.tsx:43:9" }),
          s.jsx(lm, { "code-path": "src/App.tsx:46:9" }),
          s.jsx(nm, { "code-path": "src/App.tsx:49:9" }),
        ],
      }),
      s.jsx(im, { "code-path": "src/App.tsx:53:7" }),
    ],
  });
}
m1.createRoot(document.getElementById("root")).render(
  s.jsx(Ht.StrictMode, {
    "code-path": "src/main.tsx:7:3",
    children: s.jsx(sm, { "code-path": "src/main.tsx:8:5" }),
  }),
);
