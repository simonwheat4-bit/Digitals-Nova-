const Tt = () => {
  if (typeof window < "u" && window.__DN_REACT_RUNTIME?.JSX)
    return window.__DN_REACT_RUNTIME.JSX;
  throw new Error("DigitalsNova Portal JSX runtime is not initialized yet.");
}, pe = /* @__PURE__ */ Symbol.for("react.fragment"), e = (...a) => Tt().jsx(...a), t = (...a) => Tt().jsxs(...a), ge = () => {
  if (typeof window < "u" && window.__DN_REACT_RUNTIME?.React)
    return window.__DN_REACT_RUNTIME.React;
  throw new Error("DigitalsNova Portal React runtime is not initialized yet.");
}, Bs = new Proxy(
  {},
  {
    get(a, s) {
      const n = ge();
      return s === "default" || s === "__esModule" ? s === "__esModule" ? !0 : n : n[s];
    }
  }
);
typeof window < "u" && window.__DN_REACT_RUNTIME?.JSX?.Fragment && window.__DN_REACT_RUNTIME.JSX.Fragment;
typeof window < "u" && window.__DN_REACT_RUNTIME?.React?.StrictMode && window.__DN_REACT_RUNTIME.React.StrictMode;
typeof window < "u" && window.__DN_REACT_RUNTIME?.React?.Suspense && window.__DN_REACT_RUNTIME.React.Suspense;
const Fs = (...a) => ge().createContext(...a), dt = (...a) => ge().createElement(...a), Et = (...a) => ge().forwardRef(...a), Vs = (...a) => ge().useContext(...a), ie = (...a) => ge().useEffect(...a), le = (...a) => ge().useMemo(...a), Oe = (...a) => ge().useRef(...a), y = (...a) => ge().useState(...a);
const Gs = (a) => a?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
function Ys(a, s, n = []) {
  if (s == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: Gs(a),
    size: 24,
    node: s,
    ...n.length > 0 ? { aliases: n } : {}
  };
}
const qs = (a) => {
  let s = "", n = !1;
  for (const r of a) {
    if (r === "-" || r === "_" || r <= " ") {
      n = s.length > 0;
      continue;
    }
    s.length === 0 ? s += r.toLowerCase() : s += n ? r.toUpperCase() : r, n = !1;
  }
  return s;
};
const Ks = (a) => {
  const s = qs(a);
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const ct = (...a) => a.filter((s, n, r) => !!s && s.trim() !== "" && r.indexOf(s) === n).join(" ").trim();
const we = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function ot(a) {
  return a != null;
}
function Ws(a, s = {}) {
  const n = s.attributeNames ?? {}, r = (b) => n[b] ?? b, d = a.size ?? a.width ?? we.width, o = a.size ?? a.height ?? we.height, u = a.aliases?.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`) ?? [], w = [...a.name ? [`lucide-${a.name}`] : [], ...u], p = s.className?.split(" ").filter(Boolean) ?? [], k = s.includeDefaultClasses === !1 ? ct(...p) : ct("lucide", ...w, ...p), h = s.absoluteStrokeWidth ? Number(s.strokeWidth ?? we["stroke-width"]) * Number(a.size ?? a.width ?? we.width) / Number(s.size ?? s.width ?? we.width) : s.strokeWidth ?? we["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(we).reduce((b, [P, D]) => (b[r(P)] = D, b), {}),
      ..."color" in s && s.color && {
        [r("stroke")]: s.color
      },
      ..."size" in s && ot(s.size) && {
        [r("width")]: s.size,
        [r("height")]: s.size
      },
      ..."width" in s && ot(s.width) && {
        [r("width")]: s.width
      },
      ..."height" in s && ot(s.height) && {
        [r("height")]: s.height
      },
      [r("stroke-width")]: h,
      ...k && {
        [r("class")]: k
      },
      [r("viewBox")]: `0 0 ${d} ${o}`,
      ...s.hasA11yProp === !1 ? {
        [r("aria-hidden")]: "true"
      } : {},
      ..."attributes" in s && s.attributes
    },
    a.node.map((b) => {
      const [P, D, R] = b, S = s.nonScalingStroke ? { [r("vector-effect")]: "non-scaling-stroke", ...D } : D;
      return R ? [P, S, R] : [P, S];
    })
  ];
}
function Js(a, s = {}) {
  return Ws(a, {
    ...s,
    attributeNames: {
      ...s.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
const Xs = (a) => {
  for (const s in a)
    if (s.startsWith("aria-") || s === "role" || s === "title")
      return !0;
  return !1;
}, Zs = Fs({}), Qs = () => Vs(Zs), en = Et(
  ({
    color: a,
    size: s,
    width: n,
    height: r,
    strokeWidth: d,
    absoluteStrokeWidth: o,
    nonScalingStroke: u,
    className: w = "",
    children: p,
    iconNode: k = [],
    icon: h = {
      node: k,
      aliases: [],
      size: 24
    },
    ...A
  }, b) => {
    const {
      size: P = 24,
      strokeWidth: D = 2,
      absoluteStrokeWidth: R = !1,
      nonScalingStroke: S = !1,
      color: $ = "currentColor",
      className: c = ""
    } = Qs() ?? {}, M = !!p || Xs(A), [T, H, f = []] = Js(h, {
      color: a ?? $,
      width: n ?? s ?? P,
      height: r ?? s ?? P,
      strokeWidth: d ?? D,
      absoluteStrokeWidth: o ?? R,
      nonScalingStroke: u ?? S,
      className: ct(c, w),
      hasA11yProp: M,
      attributes: A
    });
    return dt(
      T,
      {
        ref: b,
        ...H
      },
      [
        ...f.map(([O, j]) => dt(O, j)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function m(a, s = [], n = []) {
  const r = typeof a == "string" ? Ys(a, s, n) : a, d = Et(
    ({ className: o, ...u }, w) => dt(en, {
      ref: w,
      icon: r,
      className: o,
      ...u
    })
  );
  return r.name && (d.displayName = Ks(r.name)), d;
}
const Dt = {
  name: "activity",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse"
      }
    ]
  ]
};
Dt.node;
const tn = m(Dt);
const Ot = {
  name: "arrow-left-right",
  size: 24,
  node: [
    ["path", { d: "M8 3 4 7l4 4", key: "9rb6wj" }],
    ["path", { d: "M4 7h16", key: "6tx8e3" }],
    ["path", { d: "m16 21 4-4-4-4", key: "siv7j2" }],
    ["path", { d: "M20 17H4", key: "h6l3hr" }]
  ]
};
Ot.node;
const an = m(Ot);
const $t = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
$t.node;
const lt = m($t);
const zt = {
  name: "barcode",
  size: 24,
  node: [
    ["path", { d: "M3 5v14", key: "1nt18q" }],
    ["path", { d: "M8 5v14", key: "1ybrkv" }],
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "M17 5v14", key: "ycjyhj" }],
    ["path", { d: "M21 5v14", key: "nzette" }]
  ]
};
zt.node;
const sn = m(zt);
const jt = {
  name: "bell",
  size: 24,
  node: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi"
      }
    ]
  ]
};
jt.node;
const bt = m(jt);
const Ut = {
  name: "bell-ring",
  size: 24,
  node: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    ["path", { d: "M22 8c0-2.3-.8-4.3-2-6", key: "5bb3ad" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi"
      }
    ],
    ["path", { d: "M4 2C2.8 3.7 2 5.7 2 8", key: "tap9e0" }]
  ]
};
Ut.node;
const gt = m(Ut);
const Ht = {
  name: "book-open",
  size: 24,
  node: [
    ["path", { d: "M12 5v16", key: "1f6ucr" }],
    [
      "path",
      {
        d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",
        key: "1fyvmf"
      }
    ]
  ]
};
Ht.node;
const nn = m(Ht);
const Bt = {
  name: "bot",
  size: 24,
  node: [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }]
  ]
};
Bt.node;
const Ft = m(Bt);
const Vt = {
  name: "boxes",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
        key: "lc1i9w"
      }
    ],
    ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
    ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
    ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
    [
      "path",
      {
        d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
        key: "8zsnat"
      }
    ],
    ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
    ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
    ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
    [
      "path",
      {
        d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
        key: "1xygjf"
      }
    ],
    ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
    ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
    ["path", { d: "M12 13.5V8", key: "1io7kd" }]
  ]
};
Vt.node;
const rn = m(Vt);
const Gt = {
  name: "building-complex",
  size: 24,
  node: [
    ["path", { d: "M10 12h4", key: "a56b0p" }],
    ["path", { d: "M10 8h4", key: "1sr2af" }],
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }],
    [
      "path",
      {
        d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
        key: "secmi2"
      }
    ],
    ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16", key: "16ra0t" }]
  ],
  aliases: ["building-2"]
};
Gt.node;
const yt = m(Gt);
const Yt = {
  name: "chart-column",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M18 17V9", key: "2bz60n" }],
    ["path", { d: "M13 17V5", key: "1frdt8" }],
    ["path", { d: "M8 17v-3", key: "17ska0" }]
  ],
  aliases: ["bar-chart-3"]
};
Yt.node;
const qt = m(Yt);
const Kt = {
  name: "chart-pie",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",
        key: "pzmjnu"
      }
    ],
    ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83", key: "k2fpak" }]
  ],
  aliases: ["pie-chart"]
};
Kt.node;
const on = m(Kt);
const Wt = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Wt.node;
const Me = m(Wt);
const Jt = {
  name: "check-check",
  size: 24,
  node: [
    ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
    ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
  ]
};
Jt.node;
const ln = m(Jt);
const Xt = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
Xt.node;
const Ee = m(Xt);
const Zt = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
Zt.node;
const Qt = m(Zt);
const ea = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
ea.node;
const qe = m(ea);
const ta = {
  name: "circle-alert",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle"]
};
ta.node;
const aa = m(ta);
const sa = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
sa.node;
const xt = m(sa);
const na = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
na.node;
const dn = m(na);
const ra = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
ra.node;
const cn = m(ra);
const ia = {
  name: "cpu",
  size: 24,
  node: [
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M17 20v2", key: "1rnc9c" }],
    ["path", { d: "M17 2v2", key: "11trls" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M2 17h2", key: "7oei6x" }],
    ["path", { d: "M2 7h2", key: "asdhe0" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "M20 17h2", key: "1fpfkl" }],
    ["path", { d: "M20 7h2", key: "1o8tra" }],
    ["path", { d: "M7 20v2", key: "4gnj0m" }],
    ["path", { d: "M7 2v2", key: "1i4yhu" }],
    ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
    ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
  ]
};
ia.node;
const oa = m(ia);
const la = {
  name: "credit-card",
  size: 24,
  node: [
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
    ["path", { d: "M6 14h2", key: "mk7k0u" }]
  ]
};
la.node;
const Ue = m(la);
const da = {
  name: "crown",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
        key: "1vdc57"
      }
    ],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
da.node;
const ft = m(da);
const ca = {
  name: "dollar-sign",
  size: 24,
  node: [
    ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
    ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
  ]
};
ca.node;
const un = m(ca);
const ua = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
ua.node;
const pa = m(ua);
const ma = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
ma.node;
const ha = m(ma);
const ba = {
  name: "eye",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
ba.node;
const pn = m(ba);
const ga = {
  name: "file-text",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6"
      }
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ]
};
ga.node;
const mn = m(ga);
const ya = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
ya.node;
const hn = m(ya);
const xa = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
xa.node;
const fa = m(xa);
const va = {
  name: "inbox",
  size: 24,
  node: [
    ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
    [
      "path",
      {
        d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
        key: "oot6mr"
      }
    ]
  ]
};
va.node;
const ka = m(va);
const wa = {
  name: "key-round",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
        key: "1s6t7t"
      }
    ],
    ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
  ]
};
wa.node;
const Ze = m(wa);
const Na = {
  name: "laptop",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
        key: "1pdavp"
      }
    ],
    ["path", { d: "M20.054 15.987H3.946", key: "14rxg9" }]
  ]
};
Na.node;
const bn = m(Na);
const Sa = {
  name: "layers",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo"
      }
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc"
      }
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6"
      }
    ]
  ],
  aliases: ["layers-3"]
};
Sa.node;
const Ke = m(Sa);
const Ca = {
  name: "layout-dashboard",
  size: 24,
  node: [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ]
};
Ca.node;
const vt = m(Ca);
const Aa = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
Aa.node;
const gn = m(Aa);
const Ma = {
  name: "lock-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ],
  aliases: ["unlock"]
};
Ma.node;
const yn = m(Ma);
const _a = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
_a.node;
const Ia = m(_a);
const Pa = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
Pa.node;
const xn = m(Pa);
const Ra = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Ra.node;
const fn = m(Ra);
const La = {
  name: "message-square",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p"
      }
    ]
  ]
};
La.node;
const ut = m(La);
const Ta = {
  name: "monitor-play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z",
        key: "vbtd3f"
      }
    ],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }],
    ["rect", { x: "2", y: "3", width: "20", height: "14", rx: "2", key: "x3v2xh" }]
  ]
};
Ta.node;
const kt = m(Ta);
const Ea = {
  name: "moon",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
        key: "kfwtm"
      }
    ]
  ]
};
Ea.node;
const It = m(Ea);
const Da = {
  name: "package",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
        key: "1a0edw"
      }
    ],
    ["path", { d: "M12 22V12", key: "d0xqtd" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
  ]
};
Da.node;
const vn = m(Da);
const Oa = {
  name: "pill",
  size: 24,
  node: [
    [
      "path",
      { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z", key: "wa1lgi" }
    ],
    ["path", { d: "m8.5 8.5 7 7", key: "rvfmvr" }]
  ]
};
Oa.node;
const $a = m(Oa);
const za = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
za.node;
const wt = m(za);
const ja = {
  name: "receipt",
  size: 24,
  node: [
    ["path", { d: "M12 17V7", key: "pyj7ub" }],
    ["path", { d: "M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8", key: "1elt7d" }],
    [
      "path",
      {
        d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
        key: "ycz6yz"
      }
    ]
  ]
};
ja.node;
const ze = m(ja);
const Ua = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
Ua.node;
const Nt = m(Ua);
const Ha = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
Ha.node;
const kn = m(Ha);
const Ba = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
Ba.node;
const pt = m(Ba);
const Fa = {
  name: "settings",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
        key: "1i5ecw"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
Fa.node;
const wn = m(Fa);
const Va = {
  name: "shield-alert",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M12 8v4", key: "1got3b" }],
    ["path", { d: "M12 16h.01", key: "1drbdi" }]
  ]
};
Va.node;
const Ga = m(Va);
const Ya = {
  name: "shield-check",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]
};
Ya.node;
const qa = m(Ya);
const Ka = {
  name: "shield",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ]
  ]
};
Ka.node;
const We = m(Ka);
const Wa = {
  name: "shopping-bag",
  size: 24,
  node: [
    ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
    ["path", { d: "M3.103 6.034h17.794", key: "awc11p" }],
    [
      "path",
      {
        d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
        key: "o988cm"
      }
    ]
  ]
};
Wa.node;
const Ja = m(Wa);
const Xa = {
  name: "shopping-cart",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",
        key: "uebgi3"
      }
    ],
    [
      "path",
      {
        d: "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",
        key: "1j7c9p"
      }
    ],
    ["circle", { cx: "18", cy: "20", r: "2", key: "t9985n" }],
    ["circle", { cx: "8", cy: "20", r: "2", key: "ckkr5m" }]
  ]
};
Xa.node;
const Re = m(Xa);
const Za = {
  name: "sliders-horizontal",
  size: 24,
  node: [
    ["path", { d: "M10 5H3", key: "1qgfaw" }],
    ["path", { d: "M12 19H3", key: "yhmn1j" }],
    ["path", { d: "M14 3v4", key: "1sua03" }],
    ["path", { d: "M16 17v4", key: "1q0r14" }],
    ["path", { d: "M21 12h-9", key: "1o4lsq" }],
    ["path", { d: "M21 19h-5", key: "1rlt1p" }],
    ["path", { d: "M21 5h-7", key: "1oszz2" }],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M8 12H3", key: "a7s4jb" }]
  ]
};
Za.node;
const Nn = m(Za);
const Qa = {
  name: "smartphone",
  size: 24,
  node: [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ]
};
Qa.node;
const Sn = m(Qa);
const es = {
  name: "sparkles",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr"
      }
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
  ],
  aliases: ["stars"]
};
es.node;
const He = m(es);
const ts = {
  name: "square-terminal",
  size: 24,
  node: [
    ["path", { d: "m7 11 2-2-2-2", key: "1lz0vl" }],
    ["path", { d: "M11 13h4", key: "1p7l4v" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }]
  ],
  aliases: ["terminal-square"]
};
ts.node;
const Cn = m(ts);
const as = {
  name: "stethoscope",
  size: 24,
  node: [
    ["path", { d: "M11 2v2", key: "1539x4" }],
    ["path", { d: "M5 2v2", key: "1yf1q8" }],
    ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
    ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
    ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
  ]
};
as.node;
const St = m(as);
const ss = {
  name: "store",
  size: 24,
  node: [
    ["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5", key: "slp6dd" }],
    [
      "path",
      {
        d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
        key: "o0xfot"
      }
    ],
    ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05", key: "wn3emo" }]
  ]
};
ss.node;
const ns = m(ss);
const rs = {
  name: "sun",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
  ]
};
rs.node;
const Pt = m(rs);
const is = {
  name: "tag",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
        key: "vktsd0"
      }
    ],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
  ]
};
is.node;
const os = m(is);
const ls = {
  name: "trash",
  size: 24,
  node: [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
  ],
  aliases: ["trash-2"]
};
ls.node;
const Qe = m(ls);
const ds = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
ds.node;
const cs = m(ds);
const us = {
  name: "triangle-alert",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["alert-triangle"]
};
us.node;
const ps = m(us);
const ms = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
ms.node;
const An = m(ms);
const hs = {
  name: "user-cog",
  size: 24,
  node: [
    ["path", { d: "M10 15H6a4 4 0 0 0-4 4v2", key: "1nfge6" }],
    ["path", { d: "m14.305 16.53.923-.382", key: "1itpsq" }],
    ["path", { d: "m15.228 13.852-.923-.383", key: "eplpkm" }],
    ["path", { d: "m16.852 12.228-.383-.923", key: "13v3q0" }],
    ["path", { d: "m16.852 17.772-.383.924", key: "1i8mnm" }],
    ["path", { d: "m19.148 12.228.383-.923", key: "1q8j1v" }],
    ["path", { d: "m19.53 18.696-.382-.924", key: "vk1qj3" }],
    ["path", { d: "m20.772 13.852.924-.383", key: "n880s0" }],
    ["path", { d: "m20.772 16.148.924.383", key: "1g6xey" }],
    ["circle", { cx: "18", cy: "15", r: "3", key: "gjjjvw" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ]
};
hs.node;
const Mn = m(hs);
const bs = {
  name: "user-plus",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
    ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
  ]
};
bs.node;
const _n = m(bs);
const gs = {
  name: "users",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ]
};
gs.node;
const Ct = m(gs);
const ys = {
  name: "utensils",
  size: 24,
  node: [
    ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
    ["path", { d: "M7 2v20", key: "1473qp" }],
    ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7", key: "j28e5" }]
  ],
  aliases: ["fork-knife"]
};
ys.node;
const xs = m(ys);
const fs = {
  name: "webhook",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",
        key: "q3hayz"
      }
    ],
    ["path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06", key: "1go1hn" }],
    ["path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", key: "qlwsc0" }]
  ]
};
fs.node;
const vs = m(fs);
const ks = {
  name: "wifi-off",
  size: 24,
  node: [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
    ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
    ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
ks.node;
const In = m(ks);
const ws = {
  name: "wifi",
  size: 24,
  node: [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
  ]
};
ws.node;
const Pn = m(ws);
const Ns = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
Ns.node;
const Ss = m(Ns);
const Cs = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Cs.node;
const As = m(Cs), et = [
  {
    id: "overview",
    label: "Overview",
    items: [
      {
        id: "overview",
        label: "Platform Overview",
        path: "/super-admin/overview",
        workspace: "platform",
        icon: "LayoutDashboard",
        description: "Executive metrics across POS/HMS and Commercial AI SaaS.",
        keywords: ["dashboard", "overview", "home", "kpi", "executive", "summary"]
      }
    ]
  },
  {
    id: "business",
    label: "Business Management",
    items: [
      {
        id: "pos-hms-group",
        label: "POS & HMS Management",
        icon: "Store",
        isSubgroup: !0,
        children: [
          {
            id: "pos-all",
            label: "All Businesses",
            path: "/super-admin/pos/businesses",
            workspace: "pos_hms",
            icon: "Building2",
            description: "Registered cloud POS & HMS tenants, provisioning and credentials.",
            keywords: ["stores", "clinics", "tenants", "businesses", "subdomains"]
          },
          {
            id: "pos-restaurant",
            label: "Restaurant POS",
            path: "/super-admin/pos/restaurant",
            workspace: "pos_hms",
            sectorFilter: "RESTAURANT",
            icon: "Utensils",
            description: "Restaurant, cafe and dine-in KOT POS tenants.",
            keywords: ["restaurant", "cafe", "food", "kot", "tables"]
          },
          {
            id: "pos-clinic",
            label: "Clinic & Hospital HMS",
            path: "/super-admin/pos/clinic",
            workspace: "pos_hms",
            sectorFilter: "CLINIC_HMS",
            icon: "Stethoscope",
            description: "Medical clinics, hospitals and patient ledger tenants.",
            keywords: ["clinic", "hospital", "hms", "patient", "doctor"]
          },
          {
            id: "pos-pharmacy",
            label: "Pharmacy POS",
            path: "/super-admin/pos/pharmacy",
            workspace: "pos_hms",
            sectorFilter: "PHARMACY",
            icon: "Pill",
            description: "Pharmacy & medical store inventory and POS tenants.",
            keywords: ["pharmacy", "medical", "medicine", "chemist"]
          },
          {
            id: "pos-retail",
            label: "Retail POS",
            path: "/super-admin/pos/retail",
            workspace: "pos_hms",
            sectorFilter: "RETAIL_MART",
            icon: "ShoppingBag",
            description: "Retail mart, grocery & superstore POS tenants.",
            keywords: ["retail", "mart", "superstore", "grocery", "shop"]
          },
          {
            id: "pos-pricing",
            label: "Software Pricing",
            path: "/super-admin/pos/pricing",
            workspace: "pos_hms",
            icon: "Tag",
            description: "4-sector monthly, annual and 3-year POS/HMS pricing (PKR).",
            keywords: ["pricing", "tiers", "pkr", "plans", "fees"]
          },
          {
            id: "pos-licenses",
            label: "License Management",
            path: "/super-admin/pos/licenses",
            workspace: "pos_hms",
            icon: "KeyRound",
            description: "Activation license key generator and active license registry.",
            keywords: ["license", "activation", "keys", "serial"]
          },
          {
            id: "software-preview",
            label: "Software Preview",
            path: "/super-admin/pos/preview",
            workspace: "pos_hms",
            icon: "MonitorPlay",
            description: "Dedicated preview launcher for Restaurant, Clinic, Pharmacy & Retail portals.",
            keywords: ["preview", "demo", "switch store", "industry switcher", "vertical"]
          }
        ]
      },
      {
        id: "ai-saas-group",
        label: "AI SaaS Products",
        icon: "Boxes",
        isSubgroup: !0,
        children: [
          {
            id: "saas-overview",
            label: "Commercial Overview",
            path: "/super-admin/nova-saas/overview",
            workspace: "ai_saas",
            saasModule: "overview",
            icon: "BarChart3",
            description: "Commercial AI SaaS KPIs, trial pipeline and revenue summary.",
            keywords: ["commercial", "saas overview", "nova saas"]
          },
          {
            id: "saas-nova-business",
            label: "NOVA AI for Business",
            path: "/super-admin/saas/nova-business",
            workspace: "ai_saas",
            icon: "Sparkles",
            description: "Flagship self-service website AI chatbot product hub & storefront links.",
            keywords: ["nova ai for business", "product", "studio", "landing"]
          },
          {
            id: "saas-assistants",
            label: "AI Assistants",
            path: "/super-admin/nova-saas/assistants",
            workspace: "ai_saas",
            saasModule: "assistants",
            icon: "Bot",
            description: "Customer AI assistants, crawl sync state and model status.",
            keywords: ["assistants", "bots", "widgets", "crawls"]
          },
          {
            id: "saas-installations",
            label: "Website Installations",
            path: "/super-admin/nova-saas/installations",
            workspace: "ai_saas",
            saasModule: "installations",
            icon: "Globe",
            description: "Verified embed installations and domains across external sites.",
            keywords: ["installations", "domains", "embed", "websites", "wordpress"]
          },
          {
            id: "saas-usage-costs",
            label: "Usage & Costs",
            path: "/super-admin/nova-saas/usage-costs",
            workspace: "ai_saas",
            saasModule: "usage-costs",
            icon: "Gauge",
            description: "Token usage, AI message throughput and provider spend per tenant.",
            keywords: ["usage", "tokens", "ai cost", "spend"]
          },
          {
            id: "saas-plans",
            label: "Product Plans",
            path: "/super-admin/nova-saas/plans",
            workspace: "ai_saas",
            saasModule: "plans",
            icon: "Layers",
            description: "Starter, Professional and Business commercial SaaS plans & limits.",
            keywords: ["plans", "quotas", "commercial plans"]
          }
        ]
      },
      {
        id: "saas-customers",
        label: "Customer Management",
        path: "/super-admin/nova-saas/customers",
        workspace: "ai_saas",
        saasModule: "customers",
        icon: "Users",
        description: "Registered AI SaaS organizations, domains and account status.",
        keywords: ["customers", "organizations", "clients", "accounts"]
      },
      {
        id: "saas-subscriptions",
        label: "Subscriptions",
        path: "/super-admin/nova-saas/subscriptions",
        workspace: "ai_saas",
        saasModule: "subscriptions",
        icon: "Repeat",
        description: "Active paid, free trial, expired and canceled SaaS subscriptions.",
        keywords: ["subscriptions", "expired", "trials", "renewals", "cancelled"]
      }
    ]
  },
  {
    id: "finance",
    label: "Finance & Billing",
    items: [
      {
        id: "finance-revenue",
        label: "Revenue Overview",
        path: "/super-admin/nova-saas/revenue",
        workspace: "ai_saas",
        saasModule: "revenue",
        icon: "TrendingUp",
        description: "Collected revenue, MRR, ARR, CSV exports and contribution analysis.",
        keywords: ["revenue", "mrr", "arr", "income", "financial report"]
      },
      {
        id: "finance-purchases",
        label: "Purchases",
        path: "/super-admin/nova-saas/purchases",
        workspace: "ai_saas",
        saasModule: "purchases",
        icon: "ShoppingCart",
        description: "Verified commercial subscription purchases and sandbox separation.",
        keywords: ["purchases", "orders", "sales"]
      },
      {
        id: "finance-transactions",
        label: "Transactions",
        path: "/super-admin/nova-saas/transactions",
        workspace: "ai_saas",
        saasModule: "transactions",
        icon: "ArrowLeftRight",
        description: "Payment ledger, webhook settlements and transaction states.",
        keywords: ["transactions", "ledger", "payments"]
      },
      {
        id: "finance-invoices",
        label: "Invoices",
        path: "/super-admin/nova-saas/invoices",
        workspace: "ai_saas",
        saasModule: "invoices",
        icon: "FileText",
        description: "Generated commercial billing invoices and customer receipts.",
        keywords: ["invoices", "receipts", "billing"]
      },
      {
        id: "finance-manual-payments",
        label: "Manual Payments",
        path: "/super-admin/nova-saas/manual-payments",
        workspace: "ai_saas",
        saasModule: "manual-payments",
        icon: "CheckCircle2",
        description: "Verify or reject local bank, JazzCash and EasyPaisa payment claims.",
        keywords: ["manual payments", "verify", "bank proof", "jazzcash", "easypaisa"]
      },
      {
        id: "finance-expenses",
        label: "Operating Expenses",
        path: "/super-admin/finance/expenses",
        workspace: "ai_saas",
        icon: "Receipt",
        description: "Track platform operating expenses and net contribution against USD revenue.",
        keywords: ["expenses", "costs", "contribution", "operating"]
      },
      {
        id: "finance-gateway",
        label: "Payment Gateway Settings",
        path: "/super-admin/finance/gateway",
        workspace: "pos_hms",
        icon: "CreditCard",
        description: "Configure card gateways and local bank transfer accounts.",
        keywords: ["gateway", "stripe", "bank", "checkout"]
      }
    ]
  },
  {
    id: "intelligence",
    label: "Intelligence",
    items: [
      {
        id: "nova-overview",
        label: "NOVA AI Overview",
        path: "/super-admin/nova-ai/overview",
        workspace: "nova_ai",
        novaSubpage: "overview",
        icon: "Cpu",
        description: "AI runtime health, active model latency and copilot telemetry.",
        keywords: ["nova overview", "ai health", "gemini", "llm"]
      },
      {
        id: "nova-configuration",
        label: "AI Configuration",
        path: "/super-admin/nova-ai/configuration",
        workspace: "nova_ai",
        novaSubpage: "configuration",
        icon: "SlidersHorizontal",
        description: "Provider credentials vault, routine/complex models and instructions.",
        keywords: ["ai config", "provider", "api key", "gemini model", "instructions"]
      },
      {
        id: "nova-knowledge-base",
        label: "Knowledge Base",
        path: "/super-admin/nova-ai/knowledge-base",
        workspace: "nova_ai",
        novaSubpage: "knowledge-base",
        icon: "BookOpen",
        description: "RAG documents, product catalog chunks and retrieval sources.",
        keywords: ["knowledge", "rag", "docs", "training"]
      },
      {
        id: "nova-playground",
        label: "AI Playground",
        path: "/super-admin/nova-ai/playground",
        workspace: "nova_ai",
        novaSubpage: "playground",
        icon: "TerminalSquare",
        description: "Simulate vertical, role and screen context for NOVA AI copilot.",
        keywords: ["playground", "test ai", "sandbox", "chat test"]
      },
      {
        id: "nova-registry",
        label: "Universal Action Registry",
        path: "/super-admin/nova-ai/registry",
        workspace: "nova_ai",
        novaSubpage: "registry",
        icon: "Workflow",
        description: "Registered copilot capabilities, risk policies and action debugger.",
        keywords: ["action registry", "capabilities", "debugger", "actions", "policies"]
      },
      {
        id: "nova-analytics",
        label: "AI Analytics",
        path: "/super-admin/nova-ai/analytics",
        workspace: "nova_ai",
        novaSubpage: "analytics",
        icon: "PieChart",
        description: "Copilot conversation history, usage analytics and portal settings.",
        keywords: ["analytics", "conversations", "portal configuration", "latency"]
      }
    ]
  },
  {
    id: "platform",
    label: "Platform Management",
    items: [
      {
        id: "platform-support-notifications",
        label: "Support & Notifications",
        path: "/super-admin/platform/notifications",
        workspace: "platform",
        icon: "Bell",
        description: "Consolidated registrations, purchases, subscription alerts and tickets.",
        keywords: ["notifications", "alerts", "support", "tickets", "password resets"]
      },
      {
        id: "platform-security-audit",
        label: "Security & Audit Logs",
        path: "/super-admin/platform/security",
        workspace: "platform",
        icon: "ShieldCheck",
        description: "Platform audit logs, SaaS security logs and emergency kill switch.",
        keywords: ["security", "audit", "logs", "kill switch"]
      },
      {
        id: "platform-webhooks-cron",
        label: "Webhooks & Cron",
        path: "/super-admin/platform/cron",
        workspace: "platform",
        icon: "Webhook",
        description: "Midnight auto-lockout cron engine, webhooks and sync logs.",
        keywords: ["webhooks", "cron", "jobs", "midnight"]
      },
      {
        id: "platform-settings",
        label: "System Settings",
        path: "/super-admin/platform/settings",
        workspace: "platform",
        icon: "Settings",
        description: "Platform branding, remote maintenance/broadcast, Master License & PWA.",
        keywords: ["settings", "branding", "logo", "maintenance", "install app", "master license"]
      }
    ]
  }
], Le = (() => {
  const a = [];
  for (const s of et)
    for (const n of s.items)
      if (n.isSubgroup && Array.isArray(n.children))
        for (const r of n.children)
          a.push({
            ...r,
            groupId: s.id,
            groupLabel: s.label,
            subgroupId: n.id,
            subgroupLabel: n.label
          });
      else
        a.push({
          ...n,
          groupId: s.id,
          groupLabel: s.label,
          subgroupId: null,
          subgroupLabel: null
        });
  return a;
})(), ue = Object.fromEntries(
  Le.map((a) => [a.id, a])
), Je = {
  overview: "saas-overview",
  customers: "saas-customers",
  subscriptions: "saas-subscriptions",
  purchases: "finance-purchases",
  transactions: "finance-transactions",
  invoices: "finance-invoices",
  revenue: "finance-revenue",
  assistants: "saas-assistants",
  installations: "saas-installations",
  "usage-costs": "saas-usage-costs",
  plans: "saas-plans",
  "manual-payments": "finance-manual-payments",
  notifications: "platform-support-notifications",
  support: "platform-support-notifications",
  security: "platform-security-audit",
  expenses: "finance-expenses"
}, je = {
  overview: "nova-overview",
  configuration: "nova-configuration",
  "knowledge-base": "nova-knowledge-base",
  playground: "nova-playground",
  registry: "nova-registry",
  "action-registry": "nova-registry",
  debugger: "nova-registry",
  analytics: "nova-analytics",
  conversations: "nova-analytics",
  portals: "nova-analytics",
  security: "platform-security-audit",
  "saas-platform": "saas-overview"
}, Ms = {
  ALL: "overview",
  OVERVIEW: "overview",
  STORES: "pos-all",
  BUSINESSES: "pos-all",
  RESTAURANT: "pos-restaurant",
  CLINIC: "pos-clinic",
  CLINIC_HMS: "pos-clinic",
  PHARMACY: "pos-pharmacy",
  RETAIL: "pos-retail",
  RETAIL_MART: "pos-retail",
  PRICING: "pos-pricing",
  GATEWAY: "finance-gateway",
  KEYS: "pos-licenses",
  LICENSES: "pos-licenses",
  PREVIEW: "software-preview",
  CRON: "platform-webhooks-cron",
  SETTINGS: "platform-settings",
  NOTIFICATIONS: "platform-support-notifications",
  EXPENSES: "finance-expenses"
}, _s = [
  { oldLocation: "Sidebar -> Global MRR & Clinics (ALL)", newGroup: "Overview", newPage: "Platform Overview", pageId: "overview" },
  { oldLocation: "Sidebar / Tabs -> Multi-Tenant Subdomains (STORES)", newGroup: "Business Management > POS & HMS", newPage: "All Businesses", pageId: "pos-all" },
  { oldLocation: "Top Bar -> Preview Industry Vertical (Restaurant/Clinic/Pharmacy/Retail) & Preview Store", newGroup: "Business Management > POS & HMS", newPage: "Software Preview", pageId: "software-preview" },
  { oldLocation: "Top Tabs -> SaaS Pricing (PRICING)", newGroup: "Business Management > POS & HMS", newPage: "Software Pricing", pageId: "pos-pricing" },
  { oldLocation: "Top Bar HQ Master License + Central License Engine (KEYS)", newGroup: "Business Management > POS & HMS", newPage: "License Management", pageId: "pos-licenses" },
  { oldLocation: "Top Tabs -> Payment & Gateway Settings (GATEWAY)", newGroup: "Finance & Billing", newPage: "Payment Gateway Settings", pageId: "finance-gateway" },
  { oldLocation: "NOVA SaaS -> Overview / Assistants / Installations / Usage / Plans", newGroup: "Business Management > AI SaaS Products", newPage: "AI SaaS Products modules", pageId: "saas-overview" },
  { oldLocation: "NOVA SaaS -> Customers & Subscriptions", newGroup: "Business Management", newPage: "Customer Management & Subscriptions", pageId: "saas-customers" },
  { oldLocation: "NOVA SaaS -> Revenue / Purchases / Transactions / Invoices / Manual Payments", newGroup: "Finance & Billing", newPage: "Finance & Billing suite", pageId: "finance-revenue" },
  { oldLocation: "NOVA SaaS -> Notifications & Support + Resets", newGroup: "Platform Management", newPage: "Support & Notifications", pageId: "platform-support-notifications" },
  { oldLocation: "Sidebar -> NOVA AI Platform (Overview / Config / KB / Playground / Analytics / Portals / Conversations)", newGroup: "Intelligence", newPage: "NOVA AI sub-views & Action Registry", pageId: "nova-overview" },
  { oldLocation: "NOVA AI -> Security > Action Registry", newGroup: "Intelligence", newPage: "Universal Action Registry", pageId: "nova-registry" },
  { oldLocation: "NOVA AI & NOVA SaaS -> Security & Audit Logs", newGroup: "Platform Management", newPage: "Security & Audit Logs", pageId: "platform-security-audit" },
  { oldLocation: "Top Tabs / Sidebar -> Webhooks & Cron (CRON)", newGroup: "Platform Management", newPage: "Webhooks & Cron", pageId: "platform-webhooks-cron" },
  { oldLocation: "Top Section -> Branding / Remote Config / Install App / Sync", newGroup: "Platform Management", newPage: "System Settings", pageId: "platform-settings" }
];
function Xe(a = "", s = "") {
  const n = String(a || "").split("?")[0].replace(/\/+$/, "").toLowerCase(), d = new URLSearchParams(s || "").get("sub") || "", o = Le.find((u) => u.path.toLowerCase() === n);
  if (o) return o.id;
  if (n.startsWith("/super-admin/nova-saas/")) {
    const u = n.replace("/super-admin/nova-saas/", "").split("/")[0];
    return Je[u] || "saas-overview";
  }
  if (n === "/super-admin/nova-saas") return "saas-overview";
  if (n.startsWith("/super-admin/nova-ai/")) {
    const u = n.replace("/super-admin/nova-ai/", "").split("/")[0];
    return je[u] || "nova-overview";
  }
  return n === "/super-admin/nova-ai" ? d && je[d] || "nova-overview" : n === "/super-admin/pos/businesses" ? "pos-all" : n === "/super-admin/pos/restaurant" ? "pos-restaurant" : n === "/super-admin/pos/clinic" ? "pos-clinic" : n === "/super-admin/pos/pharmacy" ? "pos-pharmacy" : n === "/super-admin/pos/retail" ? "pos-retail" : n === "/super-admin/pos/pricing" ? "pos-pricing" : n === "/super-admin/pos/licenses" ? "pos-licenses" : n === "/super-admin/pos/preview" ? "software-preview" : n === "/super-admin/saas/nova-business" ? "saas-nova-business" : n === "/super-admin/finance/expenses" ? "finance-expenses" : n === "/super-admin/finance/gateway" ? "finance-gateway" : n === "/super-admin/platform/notifications" ? "platform-support-notifications" : n === "/super-admin/platform/security" ? "platform-security-audit" : n === "/super-admin/platform/cron" ? "platform-webhooks-cron" : n === "/super-admin/platform/settings" ? "platform-settings" : "overview";
}
function $e(a, s = {}) {
  if (a === "dn-saas-navigate") {
    const n = String(s.module || s.subpage || "overview").toLowerCase();
    return {
      pageId: Je[n] || "saas-overview",
      filter: s.filter || "",
      saasModule: n
    };
  }
  if (a === "dn-nova-navigate") {
    const n = String(s.subpage || "overview").toLowerCase();
    return {
      pageId: je[n] || "nova-overview",
      novaSubpage: n
    };
  }
  if (a === "dn-sa-navigate") {
    const n = String(s.tab || "ALL").toUpperCase();
    if (n === "NOVA_SAAS") {
      const r = String(s.saasModule || s.module || "overview").toLowerCase();
      return { pageId: Je[r] || "saas-overview", filter: s.filter || "", saasModule: r };
    }
    if (n === "NOVA_AI") {
      const r = String(s.novaSubpage || "overview").toLowerCase();
      return { pageId: je[r] || "nova-overview", novaSubpage: r };
    }
    return {
      pageId: Ms[n] || "overview",
      filter: s.filter || ""
    };
  }
  return { pageId: "overview", filter: "" };
}
function At(a) {
  const s = ue[a] || ue.overview, n = ["Super Admin"];
  return s.groupLabel && s.groupLabel !== "Overview" && n.push(s.groupLabel), s.subgroupLabel && n.push(s.subgroupLabel), n.push(s.label), n;
}
function Is(a, s = [], n = []) {
  const r = String(a || "").trim().toLowerCase();
  if (!r)
    return Le.slice(0, 8).map((o) => ({
      kind: "page",
      id: o.id,
      title: o.label,
      subtitle: `${o.groupLabel}${o.subgroupLabel ? " · " + o.subgroupLabel : ""}`,
      pageId: o.id
    }));
  const d = [];
  for (const o of Le)
    [o.label, o.groupLabel, o.subgroupLabel || "", o.description || "", ...o.keywords || []].join(" ").toLowerCase().includes(r) && d.push({
      kind: "page",
      id: o.id,
      title: o.label,
      subtitle: `${o.groupLabel}${o.subgroupLabel ? " · " + o.subgroupLabel : ""}`,
      pageId: o.id
    });
  for (const o of (s || []).slice(0, 40))
    `${o?.name || ""} ${o?.subdomain || ""} ${o?.vertical || ""} ${o?.businessType || ""}`.toLowerCase().includes(r) && d.push({
      kind: "business",
      id: o.id || o.subdomain,
      title: o.name || o.subdomain,
      subtitle: `POS/HMS · ${o.subdomain || ""}.digitalsnova.com`,
      pageId: "pos-all",
      tenant: o
    });
  for (const o of (n || []).slice(0, 40))
    `${o?.name || ""} ${o?.owner_email || ""} ${o?.primary_domain || ""}`.toLowerCase().includes(r) && d.push({
      kind: "customer",
      id: o.id,
      title: o.name || o.owner_email,
      subtitle: `AI SaaS Customer · ${o.primary_domain || o.plan_id || "trial"}`,
      pageId: "saas-customers",
      customer: o
    });
  return d.slice(0, 14);
}
typeof window < "u" && (window.DN_SUPERADMIN_NAV = {
  GROUPS: et,
  FLAT_ITEMS: Le,
  PAGE_BY_ID: ue,
  SAAS_MODULE_TO_PAGE: Je,
  NOVA_SUBPAGE_TO_PAGE: je,
  LEGACY_SA_TAB_TO_PAGE: Ms,
  OLD_TO_NEW_NAV_MAP: _s,
  resolveSuperAdminPath: Xe,
  resolveLegacyNavigationEvent: $e,
  getBreadcrumbForPage: At,
  searchEnterpriseNav: Is
});
const De = "RETAIL_MART", _e = "PHARMACY", Ie = "CLINIC_HMS", Pe = "RESTAURANT", tt = (a) => {
  if (!a) return De;
  const s = String(
    a.sector || a.vertical || a.storeType || a.industryVertical || ""
  ).toUpperCase();
  if (s === Pe) return Pe;
  if (s === _e) return _e;
  if (s === Ie) return Ie;
  if (s === De) return De;
  const n = String(
    a.name || a.clinicName || a.receiptHeader || a.subdomain || ""
  ).toLowerCase();
  if (n.includes("restaurant") || n.includes("resturent") || n.includes("resturant") || n.includes("cafe") || n.includes("kafe") || n.includes("food") || n.includes("pizza") || n.includes("burger") || n.includes("bbq") || n.includes("diner") || n.includes("dhaba") || n.includes("hotel") || n.includes("biryani") || n.includes("karahi") || n.includes("kitchen") || n.includes("bakery") || n.includes("chai") || n.includes("tea") || n.includes("coffee") || n.includes("bistro") || n.includes("shawarma") || n.includes("sweets"))
    return Pe;
  if (n.includes("pharmacy") || n.includes("chemist") || n.includes("medicos") || n.includes("pharma") || n.includes("drug") || n.includes("dispensary"))
    return _e;
  if (n === "clinic" || n.includes("clinic") || n.includes("hospital") || n.includes("dental") || n.includes("derma") || n.includes("hms") || n.includes("healthcare"))
    return Ie;
  const r = String(
    a.businessType || a.business_type || ""
  ).toLowerCase();
  return r.includes("restaurant") || r.includes("resturent") || r.includes("cafe") || r.includes("food") || r.includes("dining") || r.includes("bbq") || r.includes("pizza") || r.includes("burger") || r.includes("fast food") || r.includes("catering") ? Pe : r.includes("pharmacy") || r.includes("medical store") || r.includes("chemist") || r.includes("drug") || r.includes("pharma") ? _e : r.includes("clinic") || r.includes("hospital") || r.includes("hms") || r.includes("dental") || r.includes("doctor") || r.includes("health") || r.includes("derma") || r.includes("medical centre") || r.includes("opd") ? Ie : De;
}, Rn = (a) => tt(a) === Pe, Ln = (a) => tt(a) === _e, Tn = (a) => tt(a) === Ie, Ps = (a) => {
  switch (typeof a == "object" ? tt(a) : a) {
    case Pe:
      return "🍽️ Restaurant / Cafe POS";
    case _e:
      return "💊 Pharmacy & Medical Store";
    case Ie:
      return "🏥 Clinic & HMS Healthcare";
    case De:
    default:
      return "🛒 Retail Mart / POS";
  }
}, En = {
  LayoutDashboard: vt,
  Store: ns,
  Building2: yt,
  Utensils: xs,
  Stethoscope: St,
  Pill: $a,
  ShoppingBag: Ja,
  Tag: os,
  KeyRound: Ze,
  MonitorPlay: kt,
  Boxes: rn,
  BarChart3: qt,
  Sparkles: He,
  Bot: Ft,
  Globe: fa,
  Gauge: hn,
  Layers: Ke,
  Users: Ct,
  Repeat: kn,
  TrendingUp: cs,
  ShoppingCart: Re,
  ArrowLeftRight: an,
  FileText: mn,
  CheckCircle2: xt,
  Receipt: ze,
  CreditCard: Ue,
  Cpu: oa,
  SlidersHorizontal: Nn,
  BookOpen: nn,
  TerminalSquare: Cn,
  Workflow: Ss,
  PieChart: on,
  Bell: bt,
  ShieldCheck: qa,
  Webhook: vs,
  Settings: wn
};
function Ge({ name: a, className: s = "w-4 h-4 shrink-0" }) {
  const n = En[a] || vt;
  return /* @__PURE__ */ e(n, { className: s });
}
function Dn({
  collapsed: a,
  onToggleCollapse: s,
  mobileOpen: n = !1,
  onCloseMobile: r,
  activeRole: d,
  onSelectRole: o,
  canViewClinicAdmin: u,
  canViewSuperAdmin: w,
  currentTenant: p,
  loggedInUser: k,
  platformBrand: h,
  clinicSection: A,
  onSelectClinicSection: b,
  posSubTab: P,
  onSelectPosSubTab: D,
  pendingDiscountsCount: R = 0,
  pendingResetCount: S = 0,
  onGoToDashboard: $,
  activeSuperAdminPage: c = "overview",
  onSelectSuperAdminPage: M,
  unreadAlertsCount: T = 0
}) {
  const H = d === "SUPER_ADMIN" && w, f = ue[c] || ue.overview, [O, j] = y(() => ({
    overview: !0,
    [f.groupId || "overview"]: !0
  })), [x, N] = y(() => ({
    "pos-hms-group": f.subgroupId === "pos-hms-group",
    "ai-saas-group": f.subgroupId === "ai-saas-group"
  })), [l, g] = y(!0), [v, Z] = y(!0);
  ie(() => {
    const J = f?.groupId || "overview", _ = f?.subgroupId || null;
    j({ [J]: !0 }), N(_ ? {
      "pos-hms-group": _ === "pos-hms-group",
      "ai-saas-group": _ === "ai-saas-group"
    } : { "pos-hms-group": !1, "ai-saas-group": !1 });
  }, [c]);
  const xe = (J) => {
    j((_) => ({ ..._, [J]: !_[J] }));
  }, Q = (J) => {
    N((_) => ({ ..._, [J]: !_[J] }));
  }, ne = (J) => {
    M ? M(J) : window.dispatchEvent(new CustomEvent("dn-ent-navigate", { detail: { pageId: J } })), n && r && r();
  }, ae = () => {
    H ? ne("overview") : $ ? $() : d === "CLINIC_ADMIN" ? b("APPROVALS_AND_REPORTS") : D("POS"), n && r && r();
  }, oe = Tn(p), i = Rn(p), E = Ln(p), W = p?.subscription?.state || "ACTIVE", ye = p?.billingCycleDay || 1, de = p?.cycleDays || 30, me = p?.enabledModules || {
    pos: !0,
    inventory: !0,
    patientsLedger: !0
  }, fe = h?.logoUrl || "/assets/logo.png", ee = h?.name || "DigitalsNova", Ne = (J = !1) => {
    const _ = !J && a;
    return /* @__PURE__ */ t("div", { className: "flex flex-col h-full justify-between", children: [
      /* @__PURE__ */ t("div", { className: "h-16 px-3.5 border-b border-white/[0.08] flex items-center justify-between gap-2 shrink-0", children: [
        _ ? /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: ae,
            className: "mx-auto w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center cursor-pointer",
            title: ee,
            children: /* @__PURE__ */ e("img", { src: fe, alt: ee, className: "w-full h-full object-contain" })
          }
        ) : /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: ae,
            className: "flex items-center gap-2.5 min-w-0 text-left cursor-pointer group",
            title: "Platform Overview",
            children: [
              /* @__PURE__ */ e(
                "img",
                {
                  src: fe,
                  alt: ee,
                  className: "h-8 w-auto max-w-[96px] rounded-md bg-white px-1.5 py-0.5 object-contain shrink-0"
                }
              ),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-bold text-white tracking-tight truncate", children: ee }),
                /* @__PURE__ */ e("div", { className: "text-[10px] font-medium text-indigo-300/80 truncate", children: H ? "Enterprise Admin" : p?.subdomain ? `${p.subdomain}.digitalsnova.com` : "Cloud Portal" })
              ] })
            ]
          }
        ),
        J ? /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: r,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer",
            "aria-label": "Close sidebar",
            children: /* @__PURE__ */ e(As, { className: "w-4 h-4" })
          }
        ) : /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: s,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0 hidden md:flex items-center justify-center",
            title: a ? "Expand sidebar" : "Collapse sidebar",
            "aria-label": a ? "Expand sidebar" : "Collapse sidebar",
            children: a ? /* @__PURE__ */ e(qe, { className: "w-4 h-4" }) : /* @__PURE__ */ e(Qt, { className: "w-4 h-4" })
          }
        )
      ] }),
      !_ && !H && /* @__PURE__ */ e("div", { className: "px-3 pt-3", children: /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-between text-[11px]", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: `w-2 h-2 rounded-full shrink-0 ${W === "ACTIVE" ? "bg-emerald-400" : W === "GRACE_PERIOD" ? "bg-amber-400" : "bg-rose-500"}`
            }
          ),
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-white truncate text-[11px]", children: p?.name || k?.tenantName || "Store" }),
            /* @__PURE__ */ e("div", { className: "text-[10px] text-indigo-300 truncate", children: Ps(p) })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-slate-200 shrink-0", children: [
          "Day ",
          ye,
          "/",
          de
        ] })
      ] }) }),
      /* @__PURE__ */ e(
        "nav",
        {
          "aria-label": "Workspace Navigation",
          className: "flex-1 overflow-y-auto dn-ent-sidebar-scroll px-2.5 py-3 space-y-2.5 text-[12.5px]",
          children: H ? et.map((z) => {
            const G = _ || !!O[z.id];
            return /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              !_ && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => xe(z.id),
                  "aria-expanded": G,
                  className: "w-full px-2.5 py-1.5 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 transition cursor-pointer",
                  children: [
                    /* @__PURE__ */ e("span", { children: z.label }),
                    /* @__PURE__ */ e(
                      Ee,
                      {
                        className: `w-3.5 h-3.5 transition-transform duration-150 ${G ? "rotate-0" : "-rotate-90"}`
                      }
                    )
                  ]
                }
              ),
              G && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: z.items.map((U) => {
                if (U.isSubgroup && Array.isArray(U.children)) {
                  const ve = _ || !!x[U.id], Ce = U.children.some((F) => F.id === c);
                  return _ ? U.children.map((F) => {
                    const ce = c === F.id;
                    return /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "data-sa-page": F.id,
                        onClick: () => ne(F.id),
                        title: F.label,
                        className: `w-full p-2.5 rounded-lg flex items-center justify-center transition cursor-pointer ${ce ? "bg-[#5145E5] text-white" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                        children: /* @__PURE__ */ e(Ge, { name: F.icon, className: "w-4 h-4 shrink-0" })
                      },
                      F.id
                    );
                  }) : /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
                    /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        onClick: () => Q(U.id),
                        "aria-expanded": ve,
                        className: `w-full px-2.5 py-2 rounded-lg flex items-center justify-between text-left transition cursor-pointer ${Ce ? "text-white bg-white/[0.06] font-semibold" : "text-slate-300 hover:text-white hover:bg-white/[0.05] font-medium"}`,
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                            /* @__PURE__ */ e(Ge, { name: U.icon, className: "w-4 h-4 text-indigo-400 shrink-0" }),
                            /* @__PURE__ */ e("span", { className: "truncate", children: U.label })
                          ] }),
                          /* @__PURE__ */ e(
                            Ee,
                            {
                              className: `w-3.5 h-3.5 text-slate-400 transition-transform duration-150 shrink-0 ${ve ? "rotate-0" : "-rotate-90"}`
                            }
                          )
                        ]
                      }
                    ),
                    ve && /* @__PURE__ */ e("div", { className: "pl-4 ml-3 border-l border-white/[0.08] space-y-0.5 py-0.5", children: U.children.map((F) => {
                      const ce = c === F.id;
                      return /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          "data-sa-page": F.id,
                          onClick: () => ne(F.id),
                          title: F.label,
                          className: `w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-left text-[12px] transition cursor-pointer ${ce ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.05] font-medium"}`,
                          children: [
                            /* @__PURE__ */ e(Ge, { name: F.icon, className: "w-3.5 h-3.5 shrink-0 opacity-90" }),
                            /* @__PURE__ */ e("span", { className: "truncate", children: F.label })
                          ]
                        },
                        F.id
                      );
                    }) })
                  ] }, U.id);
                }
                const he = c === U.id, Se = U.id === "platform-support-notifications" && T > 0;
                return /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    "data-sa-page": U.id,
                    onClick: () => ne(U.id),
                    title: U.label,
                    className: `w-full ${_ ? "p-2.5 justify-center" : "px-2.5 py-2 justify-between"} rounded-lg flex items-center text-left transition cursor-pointer ${he ? "bg-[#5145E5] text-white font-semibold" : "text-slate-300 hover:text-white hover:bg-white/[0.06] font-medium"}`,
                    children: [
                      /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ e(Ge, { name: U.icon, className: "w-4 h-4 shrink-0" }),
                        !_ && /* @__PURE__ */ e("span", { className: "truncate", children: U.label })
                      ] }),
                      !_ && Se && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white", children: T })
                    ]
                  },
                  U.id
                );
              }) })
            ] }, z.id);
          }) : (
            /* Standard Client Workspace Navigation preserved untouched */
            /* @__PURE__ */ t(pe, { children: [
              /* @__PURE__ */ t("div", { children: [
                !_ && /* @__PURE__ */ e("div", { className: "px-2 pb-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-500", children: "Workspace" }),
                /* @__PURE__ */ t("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => o("STAFF"),
                      className: `w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${d === "STAFF" ? "bg-[#5145E5] text-white" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"}`,
                      title: "Cashier / POS Counter",
                      children: /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ e(Re, { className: "w-4 h-4 shrink-0" }),
                        !_ && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Cashier / POS" })
                      ] })
                    }
                  ),
                  u && /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => o("CLINIC_ADMIN"),
                      className: `w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${d === "CLINIC_ADMIN" ? "bg-[#5145E5] text-white" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"}`,
                      title: "Store / Clinic Admin",
                      children: [
                        /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                          /* @__PURE__ */ e(We, { className: "w-4 h-4 shrink-0" }),
                          !_ && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Store Admin" })
                        ] }),
                        !_ && R + S > 0 && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-bold text-[10px]", children: R + S })
                      ]
                    }
                  ),
                  w && /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => o("SUPER_ADMIN"),
                      className: "w-full p-2.5 rounded-lg flex items-center gap-2.5 hover:bg-white/[0.06] text-indigo-300 hover:text-white transition cursor-pointer",
                      title: "Return to Enterprise Super Admin",
                      children: [
                        /* @__PURE__ */ e(vt, { className: "w-4 h-4 shrink-0" }),
                        !_ && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Super Admin Console" })
                      ]
                    }
                  )
                ] })
              ] }),
              d === "CLINIC_ADMIN" && /* @__PURE__ */ t("div", { className: "space-y-1 pt-2 border-t border-white/[0.08]", children: [
                !_ && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => g((z) => !z),
                    className: "w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer",
                    children: [
                      /* @__PURE__ */ e("span", { children: oe ? "Clinic Admin" : i ? "Restaurant Admin" : E ? "Pharmacy Admin" : "Store Admin" }),
                      /* @__PURE__ */ e(Ee, { className: `w-3.5 h-3.5 transition-transform ${l ? "" : "-rotate-90"}` })
                    ]
                  }
                ),
                (l || _) && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: [
                  { id: "APPROVALS_AND_REPORTS", label: "Financial Reports & Closing", icon: qt },
                  { id: "INVENTORY", label: oe ? "Pharmacy & Medicine Stock" : i ? "Food Menu & Recipe Stocks" : E ? "Pharmacy Stock & Expiry" : "Inventory & Stock Management", icon: vn },
                  ...oe && me.patientsLedger !== !1 ? [{ id: "TREATMENT_CATALOG", label: "Treatment Catalog & Dues", icon: Ke }] : [],
                  { id: "STAFF", label: i ? "Waiters & Cashier Accounts" : "Staff / Cashier Accounts", icon: Ze },
                  { id: "SUBSCRIPTION", label: "Subscription & License Key", icon: Ue },
                  { id: "AUDIT_SMS", label: "Audit Logs & History", icon: gt }
                ].map((z) => {
                  const G = z.icon, U = A === z.id;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => b(z.id),
                      className: `w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${U ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                      title: z.label,
                      children: [
                        /* @__PURE__ */ e(G, { className: "w-3.5 h-3.5 shrink-0" }),
                        !_ && /* @__PURE__ */ e("span", { className: "truncate", children: z.label })
                      ]
                    },
                    z.id
                  );
                }) })
              ] }),
              d === "STAFF" && /* @__PURE__ */ t("div", { className: "space-y-1 pt-2 border-t border-white/[0.08]", children: [
                !_ && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => Z((z) => !z),
                    className: "w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer",
                    children: [
                      /* @__PURE__ */ e("span", { children: "POS Counter" }),
                      /* @__PURE__ */ e(Ee, { className: `w-3.5 h-3.5 transition-transform ${v ? "" : "-rotate-90"}` })
                    ]
                  }
                ),
                (v || _) && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: [
                  ...me.pos !== !1 ? [{ id: "POS", label: i ? "1. Dine-In Tables & POS" : "1. Fast POS Billing & Cart", icon: Re }] : [],
                  ...oe && me.patientsLedger !== !1 ? [{ id: "PATIENTS_LEDGER", label: "2. Patient Sessions & Ledger", icon: Ke }] : [],
                  ...me.inventory !== !1 ? [{ id: "STOCK_ENTRY", label: i ? "3. Menu Items & Ingredients" : E ? "3. Medicines & Formulations" : "3. Stock Entry & Barcodes", icon: sn }] : [],
                  { id: "RECENT_SALES", label: i ? "4. Completed Orders & Bills" : "4. Completed Invoices", icon: ze }
                ].map((z) => {
                  const G = z.icon, U = P === z.id;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => D(z.id),
                      className: `w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${U ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                      title: z.label,
                      children: [
                        /* @__PURE__ */ e(G, { className: "w-3.5 h-3.5 shrink-0" }),
                        !_ && /* @__PURE__ */ e("span", { className: "truncate", children: z.label })
                      ]
                    },
                    z.id
                  );
                }) })
              ] })
            ] })
          )
        }
      ),
      /* @__PURE__ */ e("div", { className: "p-3 border-t border-white/[0.08] shrink-0", children: _ ? /* @__PURE__ */ e(
        "a",
        {
          href: "https://wa.me/923131094557",
          target: "_blank",
          rel: "noreferrer",
          className: "w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-indigo-300 flex items-center justify-center mx-auto",
          title: "Technical Support",
          children: /* @__PURE__ */ e(ut, { className: "w-4 h-4" })
        }
      ) : /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[11px] text-slate-400", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ e("span", { className: "w-2 h-2 rounded-full bg-emerald-400" }),
          /* @__PURE__ */ e("span", { children: "DigitalsNova v2.0" })
        ] }),
        /* @__PURE__ */ t(
          "a",
          {
            href: "https://wa.me/923131094557",
            target: "_blank",
            rel: "noreferrer",
            className: "text-indigo-300 hover:text-white inline-flex items-center gap-1 font-medium",
            title: "Technical Support",
            children: [
              /* @__PURE__ */ e(ut, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Help" })
            ]
          }
        )
      ] }) })
    ] });
  };
  return /* @__PURE__ */ t(pe, { children: [
    /* @__PURE__ */ e(
      "aside",
      {
        className: `${a ? "w-[72px]" : "w-[264px]"} dn-ent-sidebar h-screen sticky top-0 hidden md:flex flex-col transition-all duration-200 select-none z-40 shrink-0`,
        children: Ne(!1)
      }
    ),
    n && /* @__PURE__ */ t("div", { className: "fixed inset-0 z-[60] md:hidden flex", children: [
      /* @__PURE__ */ e(
        "div",
        {
          className: "fixed inset-0 bg-slate-950/60 backdrop-blur-[1px]",
          onClick: r
        }
      ),
      /* @__PURE__ */ e("aside", { className: "relative w-[280px] max-w-[85vw] dn-ent-sidebar h-full flex flex-col z-10 shadow-2xl", children: Ne(!0) })
    ] })
  ] });
}
function On({
  sidebarCollapsed: a,
  onToggleSidebar: s,
  onOpenMobileSidebar: n,
  activeRole: r,
  onSelectRole: d,
  canViewClinicAdmin: o,
  canViewSuperAdmin: u,
  currentTenant: w,
  allTenants: p = [],
  platformBrand: k,
  loggedInUser: h,
  isOnline: A = !0,
  offlineQueueCount: b = 0,
  onSyncOffline: P,
  pendingDiscountsCount: D = 0,
  pendingClinicResetCount: R = 0,
  pendingSuperResetCount: S = 0,
  saasNotifications: $ = [],
  saasUnreadCount: c = 0,
  liveSocketToast: M,
  onDismissToast: T,
  theme: H = "light",
  themePreference: f = "light",
  onSetTheme: O,
  onToggleTheme: j,
  onOpenProfileModal: x,
  onOpenBilling: N,
  onOpenMobileScannerModal: l,
  onOpenInstallModal: g,
  onLogout: v,
  currentSectionTitle: Z,
  activeSuperAdminPage: xe = "overview",
  onSelectSuperAdminPage: Q,
  onSelectTenant: ne,
  saasCustomers: ae = []
}) {
  const [oe, i] = y(!1), [E, W] = y(!1), [ye, de] = y(!1), [me, fe] = y(""), [ee, Ne] = y(null), J = Oe(null), _ = Oe(null), z = Oe(null), G = r === "SUPER_ADMIN" && u;
  ie(() => {
    const L = (V) => {
      V?.detail && Ne(V.detail);
    };
    return window.addEventListener("dn-ent-telemetry-updated", L), () => window.removeEventListener("dn-ent-telemetry-updated", L);
  }, []), ie(() => {
    const L = (te) => {
      J.current && !J.current.contains(te.target) && i(!1), _.current && !_.current.contains(te.target) && W(!1), z.current && !z.current.contains(te.target) && de(!1);
    }, V = (te) => {
      (te.ctrlKey || te.metaKey) && te.key.toLowerCase() === "k" ? G && (te.preventDefault(), de(!0)) : te.key === "Escape" && (i(!1), W(!1), de(!1));
    };
    return document.addEventListener("mousedown", L), document.addEventListener("keydown", V), () => {
      document.removeEventListener("mousedown", L), document.removeEventListener("keydown", V);
    };
  }, [G]);
  const U = G ? At(xe) : [
    w?.name || h?.tenantName || "Workspace",
    r === "CLINIC_ADMIN" ? Z || "Store Admin" : `POS · ${Z || "Counter"}`
  ], he = ee?.notifications && ee.notifications.length ? ee.notifications : $, Se = Number(ee ? ee.unreadCount ?? ee.commercialMetrics?.unreadNotifications ?? 0 : c || 0), ve = Number(ee ? ee.pendingResetCount ?? S ?? 0 : S || 0), Ce = ee?.customers && ee.customers.length ? ee.customers : ae, F = G ? Se + ve : Number(D || 0) + Number(R || 0) + (w?.subscription?.state === "GRACE_PERIOD" ? 1 : 0), ce = G ? Is(me, p, Ce) : [];
  return /* @__PURE__ */ e("header", { className: "h-16 dn-ent-header sticky top-0 z-30 px-3 sm:px-6 transition-colors", children: /* @__PURE__ */ t("div", { className: "h-full max-w-[1680px] mx-auto flex items-center justify-between gap-3", children: [
    /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => {
            typeof window < "u" && window.innerWidth < 768 && n ? n() : s && s();
          },
          className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0 transition",
          title: a ? "Open / expand sidebar" : "Toggle sidebar",
          "aria-label": "Toggle navigation",
          children: /* @__PURE__ */ e(fn, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ t("nav", { "aria-label": "Breadcrumb", className: "min-w-0 flex items-center gap-1.5 text-xs sm:text-sm", children: [
        U.map((L, V) => {
          const te = V === U.length - 1;
          return /* @__PURE__ */ t(Bs.Fragment, { children: [
            V > 0 && /* @__PURE__ */ e(qe, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0 hidden sm:inline" }),
            /* @__PURE__ */ e(
              "span",
              {
                className: te ? "dn-ent-heading font-semibold text-slate-900 dark:text-slate-50 truncate" : "dn-ent-secondary text-slate-600 dark:text-slate-300 font-medium truncate hidden sm:inline",
                children: L
              }
            )
          ] }, V);
        }),
        !G && /* @__PURE__ */ e("span", { className: "hidden md:inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 ml-1 shrink-0", children: Ps(w) })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
      !G && /* @__PURE__ */ t(pe, { children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: `hidden sm:flex px-2.5 py-1 rounded-full text-[11px] font-semibold items-center gap-1.5 border ${A ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800" : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800"}`,
            children: [
              A ? /* @__PURE__ */ e(Pn, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ e(In, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { className: "text-[10px]", children: A ? "Online" : "Offline" })
            ]
          }
        ),
        b > 0 && A && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: P,
            className: "px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ e(Nt, { className: "w-3 h-3 animate-spin" }),
              /* @__PURE__ */ t("span", { children: [
                "Sync (",
                b,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "hidden xl:flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => d("STAFF"),
              className: `px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${r === "STAFF" ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-600 dark:text-slate-400"}`,
              children: [
                /* @__PURE__ */ e(St, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "POS" })
              ]
            }
          ),
          o && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => d("CLINIC_ADMIN"),
              className: `px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${r === "CLINIC_ADMIN" ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-600 dark:text-slate-400"}`,
              children: [
                /* @__PURE__ */ e(We, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Admin" })
              ]
            }
          )
        ] })
      ] }),
      G && /* @__PURE__ */ t("div", { className: "relative", ref: z, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => de((L) => !L),
            className: "flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 text-xs text-slate-600 dark:text-slate-300 cursor-pointer transition",
            title: "Global Search (Ctrl+K)",
            "aria-label": "Global Search",
            children: [
              /* @__PURE__ */ e(pt, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400" }),
              /* @__PURE__ */ e("span", { className: "hidden md:inline font-medium", children: "Search workspace..." }),
              /* @__PURE__ */ e("kbd", { className: "hidden lg:inline px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-slate-600 dark:text-slate-300", children: "⌘K" })
            ]
          }
        ),
        ye && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl z-50 overflow-hidden", children: [
          /* @__PURE__ */ t("div", { className: "p-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2", children: [
            /* @__PURE__ */ e(pt, { className: "w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" }),
            /* @__PURE__ */ e(
              "input",
              {
                autoFocus: !0,
                type: "text",
                value: me,
                onChange: (L) => fe(L.target.value),
                placeholder: "Jump to page, business, or customer...",
                className: "w-full text-xs bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400"
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "max-h-72 overflow-y-auto p-1.5 space-y-0.5", children: ce.length === 0 ? /* @__PURE__ */ e("div", { className: "p-4 text-center text-xs text-slate-600 dark:text-slate-300", children: "No matching pages, businesses, or customers." }) : ce.map((L, V) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                de(!1), fe(""), L.kind === "business" && L.tenant && ne ? Q && Q("pos-all") : Q && Q(L.pageId);
              },
              className: "w-full px-3 py-2 rounded-lg text-left hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition flex items-center justify-between gap-2 cursor-pointer",
              children: [
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-slate-900 dark:text-white truncate", children: L.title }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate", children: L.subtitle })
                ] }),
                /* @__PURE__ */ e(qe, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })
              ]
            },
            `${L.kind}_${L.id}_${V}`
          )) })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "relative", ref: _, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => W((L) => !L),
            className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer relative transition",
            title: "Notifications",
            "aria-label": "Notification Center",
            children: [
              F > 0 ? /* @__PURE__ */ e(gt, { className: "w-4 h-4 text-indigo-600 dark:text-indigo-400" }) : /* @__PURE__ */ e(bt, { className: "w-4 h-4" }),
              F > 0 && /* @__PURE__ */ e("span", { className: "absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center", children: F > 99 ? "99+" : F })
            ]
          }
        ),
        E && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl py-2.5 z-50", children: [
          /* @__PURE__ */ t("div", { className: "px-4 pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between", children: [
            /* @__PURE__ */ t("span", { className: "font-semibold text-xs text-slate-900 dark:text-white", children: [
              "Notifications (",
              F,
              " unread)"
            ] }),
            G && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => {
                  W(!1), Q && Q("platform-support-notifications");
                },
                className: "text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
                children: "Open Center →"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "max-h-72 overflow-y-auto px-2 py-2 space-y-1.5 text-xs", children: [
            M && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-start gap-2", children: [
              /* @__PURE__ */ e(He, { className: "w-4 h-4 text-indigo-600 shrink-0 mt-0.5" }),
              /* @__PURE__ */ e("div", { className: "flex-1 text-slate-700 dark:text-slate-300", children: M }),
              T && /* @__PURE__ */ e("button", { type: "button", onClick: T, className: "text-slate-400 hover:text-slate-600", children: "×" })
            ] }),
            G && S > 0 && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  W(!1), Q && Q("platform-support-notifications");
                },
                className: "w-full text-left p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-start gap-2 cursor-pointer",
                children: [
                  /* @__PURE__ */ e(ps, { className: "w-4 h-4 text-rose-600 shrink-0 mt-0.5" }),
                  /* @__PURE__ */ t("div", { children: [
                    /* @__PURE__ */ t("div", { className: "font-semibold text-rose-800 dark:text-rose-200", children: [
                      S,
                      " Account Recovery Request",
                      S > 1 ? "s" : ""
                    ] }),
                    /* @__PURE__ */ e("div", { className: "text-[11px] text-rose-700 dark:text-rose-300", children: "Review pending POS/HMS password resets." })
                  ] })
                ]
              }
            ),
            G && (he || []).slice(0, 4).map((L) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  W(!1), Q && Q("platform-support-notifications");
                },
                className: "w-full text-left p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 border border-slate-100 dark:border-slate-800 cursor-pointer",
                children: [
                  /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-100 truncate", children: L.title }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300 truncate mt-0.5", children: L.message })
                ]
              },
              L.id
            )),
            !G && D > 0 && /* @__PURE__ */ e(
              "div",
              {
                onClick: () => {
                  d("CLINIC_ADMIN"), W(!1);
                },
                className: "p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 cursor-pointer",
                children: /* @__PURE__ */ t("div", { className: "font-semibold text-amber-900 dark:text-amber-200", children: [
                  D,
                  " Pending Discount Request(s)"
                ] })
              }
            ),
            F === 0 && !M && (he || []).length === 0 && /* @__PURE__ */ t("div", { className: "py-5 text-center text-slate-400 text-xs", children: [
              /* @__PURE__ */ e(Me, { className: "w-5 h-5 mx-auto mb-1 text-emerald-500" }),
              "All caught up"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: j,
          className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer transition",
          title: `Switch to ${H === "dark" ? "Light" : "Dark"} Mode`,
          "aria-label": "Toggle theme",
          children: H === "dark" ? /* @__PURE__ */ e(Pt, { className: "w-4 h-4 text-amber-400" }) : /* @__PURE__ */ e(It, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ t("div", { className: "relative", ref: J, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => i((L) => !L),
            className: "flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer transition",
            "aria-label": "User profile and workspace menu",
            children: [
              /* @__PURE__ */ e("div", { className: "w-7 h-7 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center overflow-hidden shrink-0", children: k?.logoUrl && u ? /* @__PURE__ */ e("img", { src: k.logoUrl, alt: "Brand", className: "w-full h-full object-contain bg-white p-0.5" }) : (h?.name || "UA").slice(0, 2).toUpperCase() }),
              /* @__PURE__ */ t("div", { className: "hidden md:block text-left leading-tight", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[120px]", children: h?.name || "Super Admin" }),
                /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[120px]", children: h?.role === "SUPER_ADMIN" ? "Platform Owner" : h?.role === "CLINIC_ADMIN" ? "Store Admin" : "POS Counter" })
              ] }),
              /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5 text-slate-400 hidden sm:block" })
            ]
          }
        ),
        oe && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-72 dn-ent-card shadow-xl py-2.5 z-50 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "px-4 pb-2.5 border-b border-slate-200 dark:border-slate-800", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-sm text-slate-900 dark:text-white truncate", children: h?.name || "Platform Owner" }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5", children: [
              "@",
              h?.username || "superadmin",
              " • ",
              h?.role || r
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "px-3 py-2 border-b border-slate-200 dark:border-slate-800", children: [
            /* @__PURE__ */ e("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5", children: "Authorized Workspace" }),
            /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              u && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    i(!1), d("SUPER_ADMIN");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${r === "SUPER_ADMIN" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(ft, { className: "w-3.5 h-3.5 text-indigo-600" }),
                      "Super Admin HQ"
                    ] }),
                    r === "SUPER_ADMIN" && /* @__PURE__ */ e(Me, { className: "w-3.5 h-3.5" })
                  ]
                }
              ),
              o && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    i(!1), d("CLINIC_ADMIN");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${r === "CLINIC_ADMIN" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(We, { className: "w-3.5 h-3.5 text-slate-500" }),
                      "Store / Clinic Admin"
                    ] }),
                    r === "CLINIC_ADMIN" && /* @__PURE__ */ e(Me, { className: "w-3.5 h-3.5" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    i(!1), d("STAFF");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${r === "STAFF" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Re, { className: "w-3.5 h-3.5 text-slate-500" }),
                      "Cashier / POS Counter"
                    ] }),
                    r === "STAFF" && /* @__PURE__ */ e(Me, { className: "w-3.5 h-3.5" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-2 space-y-1", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  i(!1), x && x();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Mn, { className: "w-3.5 h-3.5 text-indigo-500" }),
                  /* @__PURE__ */ e("span", { children: "Account & Branding" })
                ]
              }
            ),
            g && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  i(!1), g();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(pa, { className: "w-3.5 h-3.5 text-indigo-500" }),
                  /* @__PURE__ */ e("span", { children: "Install Desktop / Mobile App" })
                ]
              }
            ),
            !G && o && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  i(!1), N && N();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Ue, { className: "w-3.5 h-3.5 text-emerald-500" }),
                  /* @__PURE__ */ e("span", { children: "Subscription & Billing" })
                ]
              }
            ),
            !G && l && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  i(!1), l();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Sn, { className: "w-3.5 h-3.5 text-violet-500" }),
                  /* @__PURE__ */ e("span", { children: "Pair Barcode Scanner" })
                ]
              }
            ),
            O && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1 p-1 mt-1 rounded-lg bg-slate-100 dark:bg-slate-800", children: [
              { id: "light", label: "Light", Ic: Pt },
              { id: "dark", label: "Dark", Ic: It },
              { id: "system", label: "Auto", Ic: bn }
            ].map(({ id: L, label: V, Ic: te }) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => O(L),
                className: `py-1 rounded-md text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer ${f === L ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"}`,
                children: [
                  /* @__PURE__ */ e(te, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: V })
                ]
              },
              L
            )) })
          ] }),
          /* @__PURE__ */ e("div", { className: "pt-1.5 px-2 border-t border-slate-200 dark:border-slate-800", children: /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                i(!1), v && v();
              },
              className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer font-semibold",
              children: [
                /* @__PURE__ */ e(xn, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Sign Out" })
              ]
            }
          ) })
        ] })
      ] })
    ] })
  ] }) });
}
function se({ title: a, subtitle: s, category: n, badge: r, actions: d }) {
  return /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800", children: [
    /* @__PURE__ */ t("div", { className: "min-w-0", children: [
      n && /* @__PURE__ */ e("div", { className: "text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-0.5", children: n }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
        /* @__PURE__ */ e("h1", { className: "dn-ent-heading text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate", children: a }),
        r
      ] }),
      s && /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed", children: s })
    ] }),
    d && /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: d })
  ] });
}
function B({ children: a, tone: s = "neutral" }) {
  const n = {
    neutral: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
    amber: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
    rose: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
  };
  return /* @__PURE__ */ e("span", { className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${n[s] || n.neutral}`, children: a });
}
function X({
  label: a,
  value: s,
  subtext: n,
  icon: r,
  badge: d,
  tone: o = "indigo",
  active: u = !1,
  onClick: w
}) {
  const p = {
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
    rose: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400",
    slate: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
  }[o] || "bg-indigo-50 text-indigo-600";
  return /* @__PURE__ */ t(
    w ? "button" : "div",
    {
      type: w ? "button" : void 0,
      onClick: w,
      className: `dn-ent-card ${w ? "dn-ent-card-hover cursor-pointer text-left w-full" : ""} ${u ? "ring-2 ring-indigo-600 border-indigo-500" : ""} p-4 flex flex-col justify-between transition`,
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ e("span", { className: "dn-ent-secondary text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug", children: a }),
          r && /* @__PURE__ */ e("span", { className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${p}`, children: /* @__PURE__ */ e(r, { className: "w-3.5 h-3.5" }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "mt-2.5 flex items-baseline justify-between gap-2 flex-wrap", children: [
          /* @__PURE__ */ e("span", { className: "dn-ent-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 dn-ent-tabular", children: s }),
          d
        ] }),
        n && /* @__PURE__ */ e("div", { className: "dn-ent-muted mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 truncate", children: n })
      ]
    }
  );
}
function $n({ value: a, onChange: s, placeholder: n = "Search...", className: r = "" }) {
  return /* @__PURE__ */ t("div", { className: `relative ${r}`, children: [
    /* @__PURE__ */ e(pt, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
    /* @__PURE__ */ e(
      "input",
      {
        type: "text",
        value: a,
        onChange: (d) => s(d.target.value),
        placeholder: n,
        className: "w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
      }
    )
  ] });
}
function Mt({ search: a, onSearchChange: s, searchPlaceholder: n, filters: r = [], rightActions: d }) {
  return /* @__PURE__ */ t("div", { className: "dn-ent-card p-3 flex flex-wrap items-center justify-between gap-2.5", children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2 flex-1 min-w-[200px]", children: [
      typeof s == "function" && /* @__PURE__ */ e(
        $n,
        {
          value: a || "",
          onChange: s,
          placeholder: n || "Search records...",
          className: "w-full sm:w-64"
        }
      ),
      r
    ] }),
    d && /* @__PURE__ */ e("div", { className: "flex items-center gap-2 shrink-0", children: d })
  ] });
}
function zn({ page: a, pageSize: s, total: n, onPageChange: r }) {
  const d = Math.max(1, Math.ceil(n / s));
  if (n <= s) return null;
  const o = (a - 1) * s + 1, u = Math.min(n, a * s);
  return /* @__PURE__ */ t("div", { className: "flex items-center justify-between px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300", children: [
    /* @__PURE__ */ t("span", { className: "dn-ent-tabular", children: [
      "Showing ",
      o,
      "–",
      u,
      " of ",
      n
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          disabled: a <= 1,
          onClick: () => r(a - 1),
          className: "px-2.5 py-1 rounded-md dn-ent-btn-secondary disabled:opacity-40 cursor-pointer flex items-center gap-1",
          children: [
            /* @__PURE__ */ e(Qt, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ e("span", { children: "Prev" })
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "px-2 font-medium dn-ent-tabular", children: [
        a,
        " / ",
        d
      ] }),
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          disabled: a >= d,
          onClick: () => r(a + 1),
          className: "px-2.5 py-1 rounded-md dn-ent-btn-secondary disabled:opacity-40 cursor-pointer flex items-center gap-1",
          children: [
            /* @__PURE__ */ e("span", { children: "Next" }),
            /* @__PURE__ */ e(qe, { className: "w-3.5 h-3.5" })
          ]
        }
      )
    ] })
  ] });
}
function at({
  columns: a = [],
  rows: s = [],
  rowKey: n,
  emptyTitle: r = "No matching records",
  emptyDescription: d = "Adjust your search or filters to view results.",
  page: o = 1,
  pageSize: u = 12,
  onPageChange: w
}) {
  const p = w ? s.slice((o - 1) * u, o * u) : s;
  return !s || s.length === 0 ? /* @__PURE__ */ t("div", { className: "dn-ent-card p-8 text-center", children: [
    /* @__PURE__ */ e(ka, { className: "w-7 h-7 mx-auto text-slate-500 dark:text-slate-400 mb-2" }),
    /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: r }),
    /* @__PURE__ */ e("div", { className: "text-xs text-slate-600 dark:text-slate-300 mt-1", children: d })
  ] }) : /* @__PURE__ */ t("div", { className: "dn-ent-table-wrap", children: [
    /* @__PURE__ */ t("table", { className: "dn-ent-table", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: a.map((k) => /* @__PURE__ */ e("th", { className: k.thClassName || "", children: k.header }, k.key)) }) }),
      /* @__PURE__ */ e("tbody", { children: p.map((k, h) => /* @__PURE__ */ e("tr", { children: a.map((A) => /* @__PURE__ */ e("td", { className: A.tdClassName || "", children: A.render ? A.render(k, h) : k[A.key] }, A.key)) }, n ? n(k, h) : h)) })
    ] }),
    w && /* @__PURE__ */ e(zn, { page: o, pageSize: u, total: s.length, onPageChange: w })
  ] });
}
function mt({ open: a, onClose: s, title: n, subtitle: r, children: d, footer: o }) {
  return a ? /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]", children: [
    /* @__PURE__ */ e("div", { className: "flex-1", onClick: s }),
    /* @__PURE__ */ t("aside", { className: "w-full max-w-xl bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full flex flex-col shadow-xl", children: [
      /* @__PURE__ */ t("div", { className: "px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { className: "min-w-0", children: [
          /* @__PURE__ */ e("h3", { className: "dn-ent-heading text-base font-bold text-slate-900 dark:text-slate-50 truncate", children: n }),
          r && /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate", children: r })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: s,
            className: "p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
            "aria-label": "Close drawer",
            children: /* @__PURE__ */ e(As, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: d }),
      o && /* @__PURE__ */ e("div", { className: "px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-end gap-2", children: o })
    ] })
  ] }) : null;
}
function Rs({
  open: a,
  onClose: s,
  onConfirm: n,
  title: r,
  message: d,
  confirmLabel: o = "Confirm",
  tone: u = "rose",
  busy: w = !1
}) {
  return a ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[1px] flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "dn-ent-card max-w-md w-full p-5 space-y-4 shadow-xl", children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${u === "rose" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400" : "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"}`,
          children: /* @__PURE__ */ e(aa, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ t("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-900 dark:text-white", children: r }),
        /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed", children: d })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-2 pt-1", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: s,
          className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          disabled: w,
          onClick: n,
          className: `px-3.5 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer disabled:opacity-50 ${u === "rose" ? "bg-rose-600 hover:bg-rose-700" : "bg-indigo-600 hover:bg-indigo-700"}`,
          children: w ? "Working..." : o
        }
      )
    ] })
  ] }) }) : null;
}
function ht({ kind: a = "empty", title: s, description: n, onRetry: r }) {
  return /* @__PURE__ */ t("div", { className: "dn-ent-card p-8 text-center", children: [
    a === "loading" ? /* @__PURE__ */ e(gn, { className: "w-6 h-6 mx-auto text-indigo-600 animate-spin mb-2" }) : a === "error" ? /* @__PURE__ */ e(aa, { className: "w-6 h-6 mx-auto text-rose-500 mb-2" }) : /* @__PURE__ */ e(ka, { className: "w-6 h-6 mx-auto text-slate-400 mb-2" }),
    /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: s }),
    n && /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-300 mt-1", children: n }),
    r && /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        onClick: r,
        className: "mt-3 px-3.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
        children: "Retry"
      }
    )
  ] });
}
function jn({
  safeTenants: a = [],
  saasOverview: s = null,
  novaDashboard: n = null,
  pendingResetCount: r = 0,
  onNavigate: d,
  onRefreshAll: o,
  loadingSaas: u = !1
}) {
  const w = a.filter((l) => (l?.subscription?.state || "ACTIVE") === "ACTIVE"), p = a.filter((l) => String(l?.planType || "").toUpperCase().includes("TRIAL")), k = a.filter((l) => (l?.subscription?.state || "ACTIVE") === "ACTIVE" && !String(l?.planType || "").toUpperCase().includes("TRIAL")), h = a.filter((l) => ["LOCKED", "GRACE_PERIOD", "SUSPENDED"].includes(String(l?.subscription?.state || "").toUpperCase())), A = k.reduce((l, g) => l + Number(g?.monthlyFee || 0), 0), b = s?.commercialMetrics || {}, P = Array.isArray(s?.recentPurchases) ? s.recentPurchases : [], D = Array.isArray(s?.recentNotifications) ? s.recentNotifications : [], R = a.length + Number(b.totalCustomers || 0), S = w.length + Number(b.activePaidCustomers || 0) + Number(b.freeTrialCustomers || 0), $ = k.length + Number(b.activePaidCustomers || 0), c = p.length + Number(b.freeTrialCustomers || 0), M = h.length + Number(b.expiredSubscriptions || 0) + Number(b.cancelledSubscriptions || 0), T = Number(b.unreadNotifications || 0) + Number(b.pendingPaymentsCount || 0) + Number(r || 0), H = Array.isArray(b.chartSeries) ? b.chartSeries : [], f = Math.max(10, ...H.map((l) => Number(l.revenueUsd || 0))), O = {
    RESTAURANT: a.filter((l) => l.vertical === "RESTAURANT").length,
    CLINIC_HMS: a.filter((l) => l.vertical === "CLINIC_HMS").length,
    PHARMACY: a.filter((l) => l.vertical === "PHARMACY").length,
    RETAIL_MART: a.filter((l) => !["RESTAURANT", "CLINIC_HMS", "PHARMACY"].includes(l.vertical)).length
  }, j = n?.settings?.connectionHealth || {}, x = j.status || "unknown", N = j.model || n?.settings?.routineModel || "gemini-3.5-flash-lite";
  return /* @__PURE__ */ t("div", { className: "space-y-6", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Overview",
        title: "Platform Overview",
        subtitle: "Executive health across Cloud POS/HMS tenants, Commercial AI SaaS subscriptions and NOVA AI.",
        badge: /* @__PURE__ */ e(B, { tone: "emerald", children: "Production Live" }),
        actions: /* @__PURE__ */ t(pe, { children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => d("software-preview"),
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(kt, { className: "w-3.5 h-3.5 text-indigo-600" }),
                /* @__PURE__ */ e("span", { children: "Software Preview" })
              ]
            }
          ),
          o && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: o,
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer",
              children: u ? "Refreshing..." : "Refresh Metrics"
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(
        X,
        {
          label: "Total Registered Businesses",
          value: R,
          subtext: `${a.length} POS/HMS stores · ${Number(b.totalCustomers || 0)} AI SaaS orgs`,
          icon: yt,
          tone: "indigo",
          onClick: () => d("pos-all")
        }
      ),
      /* @__PURE__ */ e(
        X,
        {
          label: "Active Customers",
          value: S,
          subtext: `${w.length} active POS · ${Number(b.activePaidCustomers || 0) + Number(b.freeTrialCustomers || 0)} active AI SaaS`,
          icon: Ct,
          tone: "emerald",
          onClick: () => d("saas-customers")
        }
      ),
      /* @__PURE__ */ e(
        X,
        {
          label: "Paid Subscriptions",
          value: $,
          subtext: `${k.length} POS paid · ${Number(b.activePaidCustomers || 0)} AI SaaS paid`,
          icon: Ue,
          tone: "indigo",
          onClick: () => d("saas-subscriptions")
        }
      ),
      /* @__PURE__ */ e(
        X,
        {
          label: "Monthly Recurring Revenue",
          value: `$${Number(b.mrrUsd || 0).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          subtext: `AI SaaS USD · POS/HMS: Rs. ${A.toLocaleString()}/mo`,
          icon: cs,
          tone: "emerald",
          badge: /* @__PURE__ */ e(B, { tone: "indigo", children: "USD + PKR split" }),
          onClick: () => d("finance-revenue")
        }
      ),
      /* @__PURE__ */ e(
        X,
        {
          label: "Collected Revenue (AI SaaS)",
          value: `$${Number(b.collectedRevenueUsd || 0).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          subtext: `Sandbox excluded ($${Number(b.sandboxVolumeUsd || 0).toFixed(2)} sim)`,
          icon: un,
          tone: "emerald",
          onClick: () => d("finance-purchases")
        }
      ),
      /* @__PURE__ */ e(
        X,
        {
          label: "Free Trials",
          value: c,
          subtext: `${p.length} POS 3-day · ${Number(b.freeTrialCustomers || 0)} AI SaaS trials`,
          icon: dn,
          tone: "amber",
          onClick: () => d("saas-subscriptions")
        }
      ),
      /* @__PURE__ */ e(
        X,
        {
          label: "Suspended / Expired Accounts",
          value: M,
          subtext: `${h.length} POS grace/locked · ${Number(b.expiredSubscriptions || 0)} SaaS expired`,
          icon: Ga,
          tone: "rose",
          onClick: () => d("saas-subscriptions", { filter: "expired" })
        }
      ),
      /* @__PURE__ */ e(
        X,
        {
          label: "Important System Alerts",
          value: T,
          subtext: `${r} resets · ${Number(b.pendingPaymentsCount || 0)} pending claims · ${Number(b.unreadNotifications || 0)} alerts`,
          icon: gt,
          tone: T > 0 ? "rose" : "slate",
          onClick: () => d("platform-support-notifications")
        }
      )
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-4", children: [
      /* @__PURE__ */ t("div", { className: "lg:col-span-5 dn-ent-card p-5 flex flex-col justify-between", children: [
        /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Commercial SaaS Revenue Trend" }),
            /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs text-slate-600 dark:text-slate-300", children: "Verified USD daily revenue (sandbox excluded)" })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => d("finance-revenue"),
              className: "text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
              children: "Full Report →"
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "mt-4", children: H.length === 0 ? /* @__PURE__ */ e("div", { className: "h-36 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs text-slate-600 dark:text-slate-300", children: "No verified paid AI SaaS revenue recorded yet in active date window." }) : /* @__PURE__ */ t("div", { className: "space-y-2", children: [
          /* @__PURE__ */ e("div", { className: "h-36 flex items-end gap-3 pt-3 border-b border-slate-200 dark:border-slate-800 pb-2", children: H.slice(-12).map((l) => {
            const g = Math.max(8, Math.round(Number(l.revenueUsd || 0) / f * 100));
            return /* @__PURE__ */ t("div", { className: "flex-1 max-w-[44px] flex flex-col items-center gap-1 group", title: `${l.date}: $${Number(l.revenueUsd || 0).toFixed(2)}`, children: [
              /* @__PURE__ */ e("div", { className: "w-full bg-slate-100 dark:bg-slate-800 rounded-t-md h-28 flex items-end overflow-hidden", children: /* @__PURE__ */ e(
                "div",
                {
                  className: "w-full bg-[#5145E5] rounded-t-md transition-all",
                  style: { height: `${g}%` }
                }
              ) }),
              /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400 truncate max-w-full", children: String(l.date || "").slice(5) })
            ] }, l.date);
          }) }),
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300", children: [
            /* @__PURE__ */ t("span", { children: [
              "MRR: ",
              /* @__PURE__ */ t("strong", { className: "text-slate-800 dark:text-white dn-ent-tabular", children: [
                "$",
                Number(b.mrrUsd || 0).toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ t("span", { children: [
              "Gross Contribution: ",
              /* @__PURE__ */ t("strong", { className: "text-emerald-600 dark:text-emerald-400 dn-ent-tabular", children: [
                "$",
                Number(b.grossContributionUsd || 0).toFixed(2)
              ] })
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "lg:col-span-7 dn-ent-card p-5 space-y-4", children: [
        /* @__PURE__ */ e("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Product Ecosystem Workspaces" }),
          /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs text-slate-600 dark:text-slate-300", children: "Cleanly separated management consoles with zero currency or configuration overlap." })
        ] }) }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center", children: /* @__PURE__ */ e(ns, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t(B, { tone: "neutral", children: [
                  a.length,
                  " Stores"
                ] })
              ] }),
              /* @__PURE__ */ e("h3", { className: "dn-ent-heading text-xs font-bold text-slate-900 dark:text-slate-50 mt-3", children: "POS & HMS Software" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-600 dark:text-slate-300 mt-1", children: [
                "Rest: ",
                O.RESTAURANT,
                " · Clinic: ",
                O.CLINIC_HMS,
                " · Pharm: ",
                O.PHARMACY,
                " · Retail: ",
                O.RETAIL_MART
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-slate-900 dark:text-slate-100 dn-ent-tabular", children: [
                "Rs. ",
                A.toLocaleString(),
                " ",
                /* @__PURE__ */ e("span", { className: "text-[10px] font-normal text-slate-600 dark:text-slate-400", children: "/mo recurring" })
              ] })
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => d("pos-all"),
                className: "w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between",
                children: [
                  /* @__PURE__ */ e("span", { children: "Open POS/HMS" }),
                  /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center", children: /* @__PURE__ */ e(He, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t(B, { tone: "indigo", children: [
                  Number(b.verifiedInstallations || 0),
                  " Installs"
                ] })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white mt-3", children: "NOVA AI for Business" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1", children: [
                Number(b.totalCustomers || 0),
                " orgs · ",
                Number(b.totalAssistants || 0),
                " assistants · Controlled Beta"
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200 dn-ent-tabular", children: [
                "$",
                Number(b.mrrUsd || 0).toFixed(2),
                " ",
                /* @__PURE__ */ e("span", { className: "text-[10px] font-normal text-slate-500", children: "USD MRR" })
              ] })
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => d("saas-overview"),
                className: "w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between",
                children: [
                  /* @__PURE__ */ e("span", { children: "Open AI SaaS" }),
                  /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center", children: /* @__PURE__ */ e(oa, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ e(B, { tone: x === "connected" ? "emerald" : "amber", children: x === "connected" ? "Connected" : "Ready" })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white mt-3", children: "NOVA AI Intelligence" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate", children: [
                "Model: ",
                N,
                " ",
                j.latencyMs ? `(${j.latencyMs}ms)` : ""
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1", children: [
                /* @__PURE__ */ e(Ss, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Action Registry & Copilot" })
              ] })
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => d("nova-overview"),
                className: "w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between",
                children: [
                  /* @__PURE__ */ e("span", { children: "Open Intelligence" }),
                  /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Recent Purchases (AI SaaS)" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => d("finance-purchases"),
              className: "text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
              children: "View All →"
            }
          )
        ] }),
        P.length === 0 ? /* @__PURE__ */ e(
          ht,
          {
            kind: "empty",
            title: "No verified purchases yet",
            description: "Verified paid transactions from Manual Payment approvals or live webhooks will appear here."
          }
        ) : /* @__PURE__ */ e("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: P.slice(0, 5).map((l) => /* @__PURE__ */ t("div", { className: "py-2.5 flex items-center justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-slate-800 dark:text-slate-100 truncate", children: l.organizationName || l.org_name || l.organization_id }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate", children: [
              l.plan_id,
              " · ",
              l.payment_method || l.provider,
              " · ",
              String(l.created_at || "").slice(0, 10)
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ t("div", { className: "font-bold text-slate-900 dark:text-white dn-ent-tabular", children: [
              "$",
              (l.amount_usd !== void 0 ? Number(l.amount_usd) : Number(l.amount_cents || 0) / 100).toFixed(2)
            ] }),
            /* @__PURE__ */ e(B, { tone: l.status === "paid" || l.status === "manual_verified" ? "emerald" : "amber", children: l.status })
          ] })
        ] }, l.id)) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Recent Platform Activity" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => d("platform-support-notifications"),
              className: "text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
              children: "Notification Center →"
            }
          )
        ] }),
        D.length === 0 ? /* @__PURE__ */ e(
          ht,
          {
            kind: "empty",
            title: "No recent commercial activity",
            description: "Customer registrations, trials, purchases and system alerts appear here as events occur."
          }
        ) : /* @__PURE__ */ e("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: D.slice(0, 5).map((l) => /* @__PURE__ */ t("div", { className: "py-2.5 flex items-start justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-slate-800 dark:text-slate-100 truncate", children: l.title }),
            /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5", children: l.message })
          ] }),
          /* @__PURE__ */ e(B, { tone: l.is_read ? "neutral" : "indigo", children: l.is_read ? "Read" : "New" })
        ] }, l.id)) })
      ] })
    ] })
  ] });
}
const Ye = [
  {
    key: "RESTAURANT",
    label: "Restaurant POS & KOT",
    short: "Restaurant",
    description: "12 Dining tables, Takeaway/Delivery, Waiter assignment, Kitchen Order Tickets and menu recipes.",
    icon: xs,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 6999
  },
  {
    key: "CLINIC_HMS",
    label: "Clinic & Hospital HMS",
    short: "Clinic HMS",
    description: "Patient visits, treatment packages, multi-session dues ledger, OPD workflow and pharmacy stock.",
    icon: St,
    modules: { pos: !0, inventory: !0, patientsLedger: !0 },
    monthlyPkr: 7999
  },
  {
    key: "PHARMACY",
    label: "Pharmacy POS",
    short: "Pharmacy",
    description: "Medicine formulations, expiry alerts, batch stock control and rapid barcode checkout.",
    icon: $a,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 5999
  },
  {
    key: "RETAIL_MART",
    label: "Retail Mart POS",
    short: "Retail Mart",
    description: "Superstore barcode scanning, park/hold bills, cashback discounts, shifts and Z-reports.",
    icon: Ja,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 4999
  }
];
function Un({
  safeTenants: a = [],
  currentTenant: s,
  onSelectTenant: n,
  onSwitchWorkspaceRole: r,
  canViewSuperAdmin: d = !1
}) {
  const o = Ye.some((c) => c.key === s?.vertical) ? s.vertical : "RESTAURANT", [u, w] = y(o), [p, k] = y(
    () => s?.subdomain || a[0]?.subdomain || ""
  ), [h, A] = y("CLINIC_ADMIN"), [b, P] = y(""), D = le(() => {
    const c = a.filter((M) => M.vertical === u);
    return c.length > 0 ? c : a;
  }, [a, u]), R = le(() => a.find((c) => c.subdomain === p) || D[0] || s || null, [a, D, p, s]), S = Ye.find((c) => c.key === u) || Ye[0], $ = () => {
    if (!d) {
      P("Unauthorized: Super Admin role required.");
      return;
    }
    try {
      localStorage.setItem("digitalsnova_active_sector", u);
      const c = new URL(window.location.href);
      c.searchParams.set("sector", u), R?.subdomain && c.searchParams.set("store", R.subdomain), window.history.replaceState(null, "", c.toString());
    } catch {
    }
    R?.subdomain && n && n(R.subdomain), r && r(h);
  };
  return /* @__PURE__ */ t("div", { className: "space-y-6", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Business Management · POS & HMS",
        title: "Software Preview Workspace",
        subtitle: "Test authorized client portals across industries, tenants and interface roles without cluttering global headers.",
        badge: /* @__PURE__ */ e(B, { tone: "indigo", children: "Authorized Super Admin Preview" })
      }
    ),
    d ? /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("div", { className: "lg:col-span-7 dn-ent-card p-5 space-y-4", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "1. Select Software Industry" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: "Choose one of the 4 supported DigitalsNova POS & HMS verticals." })
        ] }),
        /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: Ye.map((c) => {
          const M = c.icon, T = u === c.key, H = a.filter((f) => f.vertical === c.key).length;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "data-preview-industry": c.key,
              onClick: () => {
                w(c.key);
                const f = a.find((O) => O.vertical === c.key);
                f?.subdomain && k(f.subdomain);
              },
              className: `p-4 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${T ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-[#5145E5]" : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900"}`,
              children: [
                /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: `w-9 h-9 rounded-lg flex items-center justify-center ${T ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`,
                      children: /* @__PURE__ */ e(M, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ t(B, { tone: T ? "indigo" : "neutral", children: [
                    H,
                    " stores"
                  ] })
                ] }),
                /* @__PURE__ */ t("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: c.label }),
                  /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed", children: c.description })
                ] }),
                /* @__PURE__ */ t("div", { className: "text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 dn-ent-tabular", children: [
                  "Standard Tier: Rs. ",
                  c.monthlyPkr.toLocaleString(),
                  "/mo"
                ] })
              ]
            },
            c.key
          );
        }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "lg:col-span-5 dn-ent-card p-5 space-y-5 flex flex-col justify-between", children: [
        /* @__PURE__ */ t("div", { className: "space-y-4", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "2. Select Business & Role" }),
            /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: "Authentication stays preserved as Super Admin while previewing client UI." })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5", children: "Authorized Tenant Store" }),
            /* @__PURE__ */ t("div", { className: "relative", children: [
              /* @__PURE__ */ e(yt, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
              /* @__PURE__ */ e(
                "select",
                {
                  value: R?.subdomain || "",
                  onChange: (c) => k(c.target.value),
                  className: "w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white",
                  children: a.length === 0 ? /* @__PURE__ */ e("option", { value: "", children: "No registered businesses yet" }) : a.map((c) => /* @__PURE__ */ t("option", { value: c.subdomain, children: [
                    c.name,
                    " (",
                    c.subdomain,
                    ".digitalsnova.com · ",
                    c.vertical,
                    ")"
                  ] }, c.id || c.subdomain))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5", children: "Target Interface Role" }),
            /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => A("CLINIC_ADMIN"),
                  className: `p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${h === "CLINIC_ADMIN" ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"}`,
                  children: [
                    /* @__PURE__ */ e(We, { className: "w-4 h-4 shrink-0" }),
                    /* @__PURE__ */ t("div", { children: [
                      /* @__PURE__ */ e("div", { className: "text-xs font-semibold", children: "Store Admin" }),
                      /* @__PURE__ */ e("div", { className: `text-[11px] ${h === "CLINIC_ADMIN" ? "text-indigo-700 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300"}`, children: "Reports & Stock" })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => A("STAFF"),
                  className: `p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${h === "STAFF" ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"}`,
                  children: [
                    /* @__PURE__ */ e(Re, { className: "w-4 h-4 shrink-0" }),
                    /* @__PURE__ */ t("div", { children: [
                      /* @__PURE__ */ e("div", { className: "text-xs font-semibold", children: "POS Counter" }),
                      /* @__PURE__ */ e("div", { className: `text-[11px] ${h === "STAFF" ? "text-indigo-700 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300"}`, children: "Cashier Terminal" })
                    ] })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs", children: [
            /* @__PURE__ */ t("div", { className: "font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5", children: [
              /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5 text-emerald-500" }),
              /* @__PURE__ */ e("span", { children: "Preview Launch Summary" })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Industry: ",
              /* @__PURE__ */ e("strong", { children: S.label })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Tenant: ",
              /* @__PURE__ */ e("strong", { children: R?.name || "Active Workspace" })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Modules: POS ",
              S.modules.pos ? "On" : "Off",
              " · Inventory ",
              S.modules.inventory ? "On" : "Off",
              " · Patient Ledger ",
              S.modules.patientsLedger ? "On" : "Off"
            ] })
          ] }),
          b && /* @__PURE__ */ e("div", { className: "p-2.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium", children: b })
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            "data-action": "launch-software-preview",
            disabled: !R,
            onClick: $,
            className: "w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50",
            children: [
              /* @__PURE__ */ e(kt, { className: "w-4 h-4" }),
              /* @__PURE__ */ e("span", { children: "Launch Selected Software" })
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ t("div", { className: "dn-ent-card p-6 flex items-center gap-3 text-rose-600", children: [
      /* @__PURE__ */ e(Ia, { className: "w-5 h-5" }),
      /* @__PURE__ */ e("span", { className: "text-sm font-semibold", children: "Super Admin session is required to launch cross-tenant previews." })
    ] })
  ] });
}
function Hn({
  saasNotifications: a = [],
  saasUnreadCount: s = 0,
  passwordResetRequests: n = [],
  onResolvePasswordReset: r,
  onMarkSaasNotificationRead: d,
  onMarkAllSaasRead: o,
  onRefreshSaas: u,
  onOpenSaaSSupportModule: w
}) {
  const [p, k] = y("ALL"), [h, A] = y(""), [b, P] = y(() => {
    try {
      return JSON.parse(localStorage.getItem("dn_sa_read_notif_ids") || "[]");
    } catch {
      return [];
    }
  }), [D, R] = y({}), [S, $] = y([]), [c, M] = y(!1), T = async () => {
    M(!0);
    try {
      const l = localStorage.getItem("dn_nova_auth_token") || "", v = await (await fetch("/api/nova-saas.php?action=sa_support_list", {
        headers: l ? { Authorization: `Bearer ${l}` } : {},
        credentials: "include"
      })).json();
      v?.ok && Array.isArray(v.tickets) && $(v.tickets);
    } catch {
    }
    M(!1);
  };
  ie(() => {
    T();
  }, []);
  const H = (l) => {
    const g = Array.from(/* @__PURE__ */ new Set([...b, l]));
    P(g);
    try {
      localStorage.setItem("dn_sa_read_notif_ids", JSON.stringify(g));
    } catch {
    }
  }, f = le(() => {
    const l = [];
    return (a || []).forEach((g) => {
      const v = String(g.event_type || "").toLowerCase();
      let Z = "SYSTEM";
      v.includes("reg") || v.includes("trial") || v.includes("customer") ? Z = "REGISTRATIONS" : v.includes("purchase") || v.includes("payment") || v.includes("manual") || v.includes("verify") ? Z = "PURCHASES" : (v.includes("sub") || v.includes("expire") || v.includes("renew") || v.includes("cancel")) && (Z = "SUBSCRIPTIONS"), l.push({
        id: g.id,
        source: "saas",
        category: Z,
        title: g.title || g.event_type || "Platform Notification",
        message: g.message || "",
        timestamp: g.created_at || (/* @__PURE__ */ new Date()).toISOString(),
        unread: !g.is_read,
        raw: g
      });
    }), (n || []).forEach((g) => {
      l.push({
        id: `reset_${g.id}`,
        source: "pos_reset",
        category: "SYSTEM",
        title: `Account Recovery: @${g.username || g.subdomain || "User"}`,
        message: `${g.tenantName || g.subdomain || "Tenant"} requested a password reset (${g.status || "PENDING"}).`,
        timestamp: g.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
        unread: g.status === "PENDING" && !b.includes(`reset_${g.id}`),
        raw: g
      });
    }), (S || []).forEach((g) => {
      l.push({
        id: `ticket_${g.id}`,
        source: "ticket",
        category: "SUPPORT",
        title: `Support Ticket: ${g.subject}`,
        message: `${g.org_name || g.organization_id} (${g.priority || "normal"}) — ${g.message || ""}`,
        timestamp: g.created_at || (/* @__PURE__ */ new Date()).toISOString(),
        unread: String(g.status || "").toLowerCase() === "open" && !b.includes(`ticket_${g.id}`),
        raw: g
      });
    }), l.sort((g, v) => new Date(v.timestamp).getTime() - new Date(g.timestamp).getTime());
  }, [a, n, S, b]), O = le(() => {
    const l = h.trim().toLowerCase();
    return f.filter((g) => !(p !== "ALL" && g.category !== p || l && !`${g.title} ${g.message}`.toLowerCase().includes(l)));
  }, [f, p, h]), j = f.filter((l) => l.unread).length, x = [
    { id: "ALL", label: "All Alerts" },
    { id: "REGISTRATIONS", label: "Registrations" },
    { id: "PURCHASES", label: "Purchases & Payments" },
    { id: "SUBSCRIPTIONS", label: "Subscriptions" },
    { id: "SUPPORT", label: "Support Tickets" },
    { id: "SYSTEM", label: "System & Resets" }
  ], N = (l) => {
    switch (l) {
      case "REGISTRATIONS":
        return _n;
      case "PURCHASES":
        return Re;
      case "SUPPORT":
        return ut;
      case "SUBSCRIPTIONS":
        return bt;
      default:
        return ps;
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Platform Management",
        title: "Support & Notification Center",
        subtitle: "Consolidated registrations, payment claims, subscription alerts, recovery requests and support tickets.",
        badge: /* @__PURE__ */ t(B, { tone: j > 0 ? "rose" : "emerald", children: [
          j,
          " Unread"
        ] }),
        actions: /* @__PURE__ */ t(pe, { children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                u && u(), T();
              },
              className: "px-3 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(Nt, { className: `w-3.5 h-3.5 ${c ? "animate-spin" : ""}` }),
                /* @__PURE__ */ e("span", { children: "Refresh" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                o && o();
                const l = f.filter((g) => g.source !== "saas").map((g) => g.id);
                P(l);
                try {
                  localStorage.setItem("dn_sa_read_notif_ids", JSON.stringify(l));
                } catch {
                }
              },
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(ln, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Mark All Read" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Mt,
      {
        search: h,
        onSearchChange: A,
        searchPlaceholder: "Search alerts, stores, or ticket subjects...",
        filters: /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: x.map((l) => {
          const g = l.id === "ALL" ? f.length : f.filter((Z) => Z.category === l.id).length, v = p === l.id;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => k(l.id),
              className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${v ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
              children: [
                l.label,
                " (",
                g,
                ")"
              ]
            },
            l.id
          );
        }) })
      }
    ),
    /* @__PURE__ */ e("div", { className: "space-y-2.5", children: O.length === 0 ? /* @__PURE__ */ e(
      ht,
      {
        kind: "empty",
        title: "No notifications in this category",
        description: "When new registrations, payment claims, or alerts arrive, they appear here cleanly."
      }
    ) : O.map((l) => {
      const g = N(l.category);
      return /* @__PURE__ */ t(
        "div",
        {
          className: `dn-ent-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${l.unread ? "border-l-4 border-l-[#5145E5]" : ""}`,
          children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
              /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0", children: /* @__PURE__ */ e(g, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-900 dark:text-white", children: l.title }),
                  /* @__PURE__ */ e(B, { tone: l.unread ? "indigo" : "neutral", children: l.category }),
                  l.unread && /* @__PURE__ */ e("span", { className: "w-2 h-2 rounded-full bg-[#5145E5]" })
                ] }),
                /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-400 mt-1", children: l.message }),
                /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400 font-mono mt-1", children: String(l.timestamp || "").slice(0, 19).replace("T", " ") })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 flex-wrap", children: [
              l.source === "pos_reset" && l.raw?.status === "PENDING" && r && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: "text",
                    placeholder: "New password",
                    value: D[l.raw.id] || "",
                    onChange: (v) => R((Z) => ({ ...Z, [l.raw.id]: v.target.value })),
                    className: "px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs w-32 bg-white dark:bg-slate-900"
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      const v = (D[l.raw.id] || "123456").trim();
                      r(l.raw.id, { action: "APPROVE", newPassword: v });
                    },
                    className: "px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ e(Ze, { className: "w-3 h-3" }),
                      /* @__PURE__ */ e("span", { children: "Approve Reset" })
                    ]
                  }
                )
              ] }),
              l.source === "ticket" && w && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: w,
                  className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
                  children: "Manage Ticket"
                }
              ),
              l.unread && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    l.source === "saas" && d ? d(l.raw.id) : H(l.id);
                  },
                  className: "px-2.5 py-1.5 rounded-lg text-xs font-medium dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ e(Me, { className: "w-3.5 h-3.5 text-emerald-500" }),
                    /* @__PURE__ */ e("span", { children: "Mark Read" })
                  ]
                }
              )
            ] })
          ]
        },
        l.id
      );
    }) })
  ] });
}
const Rt = {
  ALL: { title: "All POS & HMS Businesses", sub: "Manage all registered multi-tenant POS and HMS stores, plans and status." },
  RESTAURANT: { title: "Restaurant POS Businesses", sub: "Restaurants, cafes, dine-in tables and KOT POS workspaces." },
  CLINIC_HMS: { title: "Clinic & Hospital HMS Businesses", sub: "Medical clinics, OPD workflows, patients and treatment ledgers." },
  PHARMACY: { title: "Pharmacy POS Businesses", sub: "Retail pharmacies, batch medicines and expiry tracking workspaces." },
  RETAIL_MART: { title: "Retail Mart POS Businesses", sub: "Superstores, grocery and general retail barcode POS workspaces." }
};
function Bn({
  sectorFilter: a = "ALL",
  safeTenants: s = [],
  onSelectTenant: n,
  onCreateTenant: r,
  onUpdateTenant: d,
  onDeleteTenant: o,
  onOpenKeyGenerator: u,
  onOpenPreview: w
}) {
  const [p, k] = y(""), [h, A] = y("ALL"), [b, P] = y(1), [D, R] = y(!1), [S, $] = y(null), [c, M] = y(null), [T, H] = y(null), [f, O] = y(!1), [j, x] = y(""), [N, l] = y({
    name: "",
    subdomain: "",
    address: "",
    phone: "",
    vertical: a !== "ALL" ? a : "RETAIL_MART",
    planType: "MONTHLY",
    cycleDays: 30,
    monthlyFee: a === "RESTAURANT" ? 6999 : a === "CLINIC_HMS" ? 7999 : a === "PHARMACY" ? 5999 : 4999,
    adminName: "",
    adminUsername: "",
    adminPassword: "123",
    adminPin: "1234",
    packagePreset: a === "CLINIC_HMS" ? "FULL_CLINIC" : "STORE_ONLY",
    enabledModules: {
      pos: !0,
      inventory: !0,
      patientsLedger: a === "CLINIC_HMS"
    }
  }), g = le(() => {
    const i = p.trim().toLowerCase();
    return s.filter((E) => {
      if (a !== "ALL" && E.vertical !== a) return !1;
      const W = String(E?.subscription?.state || "ACTIVE").toUpperCase(), ye = String(E?.planType || "").toUpperCase().includes("TRIAL");
      return !(h === "ACTIVE" && (W !== "ACTIVE" || ye) || h === "TRIAL" && !ye || h === "GRACE_PERIOD" && W !== "GRACE_PERIOD" || h === "LOCKED" && W !== "LOCKED" || i && !`${E.name || ""} ${E.subdomain || ""} ${E.phone || ""} ${E.businessType || ""}`.toLowerCase().includes(i));
    });
  }, [s, a, h, p]), v = le(
    () => s.find((i) => i.id === S) || null,
    [s, S]
  ), Z = (i) => {
    $(i.id), M({
      name: i.name || "",
      logoUrl: i.logoUrl || "",
      address: i.address || "",
      phone: i.phone || "",
      planType: i.planType || "MONTHLY",
      cycleDays: Number(i.cycleDays || 30),
      monthlyFee: Number(i.monthlyFee || 4999),
      adminPin: i.adminPin || "1234",
      adminName: i.adminUser?.name || `${i.name} Admin`,
      adminUsername: i.adminUser?.username || `admin.${i.subdomain}`,
      adminPassword: i.adminUser?.password || "123",
      enabledModules: i.enabledModules || { pos: !0, inventory: !0, patientsLedger: i.vertical === "CLINIC_HMS" }
    });
  }, xe = async (i) => {
    if (i.preventDefault(), !!r) {
      O(!0), x("");
      try {
        await r(N), R(!1), x(`Registered "${N.name}" successfully.`), l((E) => ({ ...E, name: "", subdomain: "", phone: "", address: "", adminName: "", adminUsername: "" }));
      } catch (E) {
        x(`Error: ${E.message}`);
      } finally {
        O(!1);
      }
    }
  }, Q = async (i) => {
    if (i.preventDefault(), !(!v || !c || !d)) {
      O(!0), x("");
      try {
        await d(v.id, {
          name: c.name,
          logoUrl: c.logoUrl,
          address: c.address,
          phone: c.phone,
          planType: c.planType,
          cycleDays: Number(c.cycleDays || 30),
          monthlyFee: Number(c.monthlyFee || 0),
          adminPin: c.adminPin,
          enabledModules: c.enabledModules,
          adminUser: {
            ...v.adminUser || {},
            name: c.adminName,
            username: c.adminUsername,
            password: c.adminPassword
          }
        }), $(null), M(null), x(`Updated "${c.name}" cleanly.`);
      } catch (E) {
        x(`Error: ${E.message}`);
      } finally {
        O(!1);
      }
    }
  }, ne = Rt[a] || Rt.ALL, ae = g.filter((i) => (i?.subscription?.state || "ACTIVE") === "ACTIVE").length, oe = g.reduce((i, E) => i + Number(E.monthlyFee || 0), 0);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Business Management · POS & HMS",
        title: ne.title,
        subtitle: ne.sub,
        badge: /* @__PURE__ */ t(B, { tone: "indigo", children: [
          g.length,
          " Businesses"
        ] }),
        actions: /* @__PURE__ */ t(pe, { children: [
          w && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: w,
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
              children: "Software Preview"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => R(!0),
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(wt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Register Business" })
              ]
            }
          )
        ] })
      }
    ),
    j && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 flex items-center justify-between", children: [
      /* @__PURE__ */ e("span", { children: j }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => x(""), className: "text-slate-400 hover:text-slate-700", children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ e(X, { label: "Businesses in View", value: g.length, icon: Ct, tone: "indigo" }),
      /* @__PURE__ */ e(X, { label: "Active Subscriptions", value: ae, icon: qa, tone: "emerald" }),
      /* @__PURE__ */ e(
        X,
        {
          label: "Monthly Recurring (PKR)",
          value: `Rs. ${oe.toLocaleString()}`,
          subtext: "POS/HMS tier fees in PKR",
          icon: os,
          tone: "slate"
        }
      )
    ] }),
    /* @__PURE__ */ e(
      Mt,
      {
        search: p,
        onSearchChange: (i) => {
          k(i), P(1);
        },
        searchPlaceholder: "Search business name, subdomain, phone...",
        filters: /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: ["ALL", "ACTIVE", "TRIAL", "GRACE_PERIOD", "LOCKED"].map((i) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => {
              A(i), P(1);
            },
            className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${h === i ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
            children: i.replace("_", " ")
          },
          i
        )) })
      }
    ),
    /* @__PURE__ */ e(
      at,
      {
        rows: g,
        page: b,
        pageSize: 10,
        onPageChange: P,
        rowKey: (i) => i.id || i.subdomain,
        emptyTitle: "No matching POS or HMS businesses",
        emptyDescription: "Click Register Business to provision a new store or adjust filters.",
        columns: [
          {
            key: "name",
            header: "Business / Subdomain",
            render: (i) => /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: i.name }),
              /* @__PURE__ */ t("div", { className: "text-[11px] font-mono text-slate-600 dark:text-slate-300", children: [
                i.subdomain,
                ".digitalsnova.com"
              ] })
            ] })
          },
          {
            key: "vertical",
            header: "Industry",
            render: (i) => /* @__PURE__ */ e(B, { tone: "neutral", children: i.vertical || "RETAIL_MART" })
          },
          {
            key: "planType",
            header: "Plan",
            render: (i) => /* @__PURE__ */ t("div", { className: "text-xs", children: [
              /* @__PURE__ */ e("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: i.planType || "MONTHLY" }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                "Day ",
                i.billingCycleDay || 1,
                "/",
                i.cycleDays || 30
              ] })
            ] })
          },
          {
            key: "monthlyFee",
            header: "Monthly Fee",
            render: (i) => /* @__PURE__ */ t("span", { className: "font-semibold text-slate-900 dark:text-white dn-ent-tabular", children: [
              "Rs. ",
              Number(i.monthlyFee || 0).toLocaleString()
            ] })
          },
          {
            key: "status",
            header: "Status",
            render: (i) => {
              const E = String(i?.subscription?.state || "ACTIVE").toUpperCase();
              return /* @__PURE__ */ e(B, { tone: E === "ACTIVE" ? "emerald" : E === "GRACE_PERIOD" ? "amber" : "rose", children: E });
            }
          },
          {
            key: "actions",
            header: "Actions",
            render: (i) => /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => Z(i),
                  className: "px-2.5 py-1 rounded-md text-[11px] font-medium dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1",
                  title: "Inspect & Edit",
                  children: [
                    /* @__PURE__ */ e(pn, { className: "w-3 h-3" }),
                    /* @__PURE__ */ e("span", { children: "Inspect" })
                  ]
                }
              ),
              u && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => u(i),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Generate License Key",
                  children: /* @__PURE__ */ e(Ze, { className: "w-3.5 h-3.5 text-indigo-600" })
                }
              ),
              n && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => n(i.subdomain),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Open Business Portal",
                  children: /* @__PURE__ */ e(ha, { className: "w-3.5 h-3.5 text-emerald-600" })
                }
              ),
              o && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => H(i),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Delete Tenant",
                  children: /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5 text-rose-500" })
                }
              )
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ e(
      mt,
      {
        open: D,
        onClose: () => R(!1),
        title: "Register New POS / HMS Business",
        subtitle: "Provisions an isolated multi-tenant store workspace and admin login.",
        footer: /* @__PURE__ */ t(pe, { children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => R(!1), className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Cancel" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-create-biz-form", disabled: f, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: f ? "Provisioning..." : "Provision Business" })
        ] }),
        children: /* @__PURE__ */ t("form", { id: "dn-create-biz-form", onSubmit: xe, className: "space-y-3 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name" }),
            /* @__PURE__ */ e("input", { required: !0, value: N.name, onChange: (i) => l({ ...N, name: i.target.value }), placeholder: "e.g. City Care Pharmacy", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Subdomain Slug" }),
              /* @__PURE__ */ e("input", { required: !0, value: N.subdomain, onChange: (i) => l({ ...N, subdomain: i.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }), placeholder: "citycare", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Industry Vertical" }),
              /* @__PURE__ */ t(
                "select",
                {
                  value: N.vertical,
                  onChange: (i) => {
                    const E = i.target.value;
                    l({
                      ...N,
                      vertical: E,
                      monthlyFee: E === "RESTAURANT" ? 6999 : E === "CLINIC_HMS" ? 7999 : E === "PHARMACY" ? 5999 : 4999,
                      enabledModules: { pos: !0, inventory: !0, patientsLedger: E === "CLINIC_HMS" }
                    });
                  },
                  className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900",
                  children: [
                    /* @__PURE__ */ e("option", { value: "RETAIL_MART", children: "Retail Mart POS" }),
                    /* @__PURE__ */ e("option", { value: "RESTAURANT", children: "Restaurant POS" }),
                    /* @__PURE__ */ e("option", { value: "PHARMACY", children: "Pharmacy POS" }),
                    /* @__PURE__ */ e("option", { value: "CLINIC_HMS", children: "Clinic & Hospital HMS" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Username" }),
              /* @__PURE__ */ e("input", { required: !0, value: N.adminUsername, onChange: (i) => l({ ...N, adminUsername: i.target.value }), placeholder: "admin.citycare", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Password" }),
              /* @__PURE__ */ e("input", { required: !0, value: N.adminPassword, onChange: (i) => l({ ...N, adminPassword: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Type" }),
              /* @__PURE__ */ t("select", { value: N.planType, onChange: (i) => l({ ...N, planType: i.target.value, cycleDays: i.target.value === "TRIAL_3_DAYS" ? 3 : i.target.value === "YEARLY" ? 365 : 30 }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial" }),
                /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly" }),
                /* @__PURE__ */ e("option", { value: "YEARLY", children: "Yearly" }),
                /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Cycle Days" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: N.cycleDays, onChange: (i) => l({ ...N, cycleDays: Number(i.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: N.monthlyFee, onChange: (i) => l({ ...N, monthlyFee: Number(i.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone" }),
              /* @__PURE__ */ e("input", { value: N.phone, onChange: (i) => l({ ...N, phone: i.target.value }), placeholder: "0300-0000000", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Owner PIN" }),
              /* @__PURE__ */ e("input", { value: N.adminPin, onChange: (i) => l({ ...N, adminPin: i.target.value }), maxLength: 6, className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      mt,
      {
        open: !!(v && c),
        onClose: () => {
          $(null), M(null);
        },
        title: v?.name || "Business Inspector",
        subtitle: v ? `${v.subdomain}.digitalsnova.com · ${v.vertical}` : "",
        footer: /* @__PURE__ */ t(pe, { children: [
          v && n && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                const i = v.subdomain;
                $(null), M(null), n(i);
              },
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer mr-auto",
              children: "Open Portal →"
            }
          ),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            $(null), M(null);
          }, className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Close" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-edit-biz-form", disabled: f, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: f ? "Saving..." : "Save Changes" })
        ] }),
        children: c && /* @__PURE__ */ t("form", { id: "dn-edit-biz-form", onSubmit: Q, className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name" }),
              /* @__PURE__ */ e("input", { required: !0, value: c.name, onChange: (i) => M({ ...c, name: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone" }),
              /* @__PURE__ */ e("input", { value: c.phone, onChange: (i) => M({ ...c, phone: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Type" }),
              /* @__PURE__ */ t("select", { value: c.planType, onChange: (i) => M({ ...c, planType: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial" }),
                /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly" }),
                /* @__PURE__ */ e("option", { value: "YEARLY", children: "Yearly" }),
                /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Cycle Days" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: c.cycleDays, onChange: (i) => M({ ...c, cycleDays: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: c.monthlyFee, onChange: (i) => M({ ...c, monthlyFee: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Username" }),
              /* @__PURE__ */ e("input", { value: c.adminUsername, onChange: (i) => M({ ...c, adminUsername: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Password" }),
              /* @__PURE__ */ e("input", { value: c.adminPassword, onChange: (i) => M({ ...c, adminPassword: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Approval PIN" }),
              /* @__PURE__ */ e("input", { value: c.adminPin, onChange: (i) => M({ ...c, adminPin: i.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold", children: "Enabled Modules" }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-3", children: [
              { k: "pos", label: "POS Counter" },
              { k: "inventory", label: "Inventory Management" },
              { k: "patientsLedger", label: "Patients & Ledger (HMS)" }
            ].map((i) => /* @__PURE__ */ t("label", { className: "inline-flex items-center gap-1.5 cursor-pointer", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "checkbox",
                  checked: c.enabledModules?.[i.k] !== !1,
                  onChange: (E) => M({
                    ...c,
                    enabledModules: { ...c.enabledModules || {}, [i.k]: E.target.checked }
                  })
                }
              ),
              /* @__PURE__ */ e("span", { children: i.label })
            ] }, i.k)) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Rs,
      {
        open: !!T,
        onClose: () => H(null),
        onConfirm: async () => {
          T && o && (await o(T.id || T.subdomain), H(null));
        },
        title: "Delete Registered Business",
        message: `Permanently delete "${T?.name || ""}" (${T?.subdomain || ""}) and clear its tenant cache? This cannot be undone.`,
        confirmLabel: "Delete Business"
      }
    )
  ] });
}
function Fn({ globalPricing: a, setGlobalPricing: s, onSaveGlobalPricing: n, notice: r }) {
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Business Management · POS & HMS",
        title: "Software Pricing (PKR Tiers)",
        subtitle: "Configure 4-sector Monthly, 1-Year and 3-Year POS & HMS subscription fees in Pakistani Rupees.",
        badge: /* @__PURE__ */ e(B, { tone: "neutral", children: "Currency: PKR (Rs.)" })
      }
    ),
    r && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800", children: r }),
    /* @__PURE__ */ t("form", { onSubmit: n, className: "space-y-4", children: [
      /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        { prefix: "retail", label: "Retail Mart POS", desc: "Grocery, general stores and superstores" },
        { prefix: "pharmacy", label: "Pharmacy POS", desc: "Chemists, pharmacies and batch expiry stores" },
        { prefix: "restaurant", label: "Restaurant POS", desc: "Restaurants, cafes and KOT kitchens" },
        { prefix: "clinic", label: "Clinic & Hospital HMS", desc: "OPD, appointments, ledgers and pharmacy" }
      ].map((o) => /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-3", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: o.label }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: o.desc })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold text-slate-700 dark:text-slate-200 mb-1", children: "Monthly (Rs.)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                value: a?.[`${o.prefix}Monthly`] ?? 0,
                onChange: (u) => s({ ...a, [`${o.prefix}Monthly`]: Number(u.target.value) }),
                className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold dn-ent-tabular"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold text-slate-700 dark:text-slate-200 mb-1", children: "1-Year (Rs.)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                value: a?.[`${o.prefix}Yearly`] ?? 0,
                onChange: (u) => s({ ...a, [`${o.prefix}Yearly`]: Number(u.target.value) }),
                className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold dn-ent-tabular"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold text-slate-700 dark:text-slate-200 mb-1", children: "3-Year (Rs.)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                value: a?.[`${o.prefix}ThreeYear`] ?? 0,
                onChange: (u) => s({ ...a, [`${o.prefix}ThreeYear`]: Number(u.target.value) }),
                className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold dn-ent-tabular"
              }
            )
          ] })
        ] })
      ] }, o.prefix)) }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-3 text-xs", children: [
          /* @__PURE__ */ e("label", { className: "font-semibold text-slate-700 dark:text-slate-300", children: "Default Free Trial Days:" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: "1",
              max: "30",
              value: a?.trialDays ?? 3,
              onChange: (o) => s({ ...a, trialDays: Number(o.target.value) }),
              className: "w-20 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
            }
          )
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", className: "px-5 py-2.5 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Save & Sync POS/HMS Pricing" })
      ] })
    ] })
  ] });
}
function Vn({
  safeTenants: a = [],
  safeLicenseKeys: s = [],
  onGenerateLicenseKey: n,
  onToggleLicenseKeyStatus: r,
  onDeleteLicenseKey: d
}) {
  const [o, u] = y(""), [w, p] = y(1), [k, h] = y(!1), [A, b] = y("UNASSIGNED"), [P, D] = y("MONTHLY"), [R, S] = y(30), [$, c] = y(6999), [M, T] = y(null), [H, f] = y(""), O = le(() => {
    const x = o.trim().toLowerCase();
    return s.filter((N) => x ? `${N.keyCode || ""} ${N.tenantName || ""} ${N.planType || ""} ${N.status || ""}`.toLowerCase().includes(x) : !0);
  }, [s, o]);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Business Management · POS & HMS",
        title: "License Management",
        subtitle: "Super Admin Master License status and client activation key engine.",
        actions: /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => h(!0),
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(He, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Generate License Key" })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center", children: /* @__PURE__ */ e(ft, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: "Super Admin HQ — Lifetime Master License" }),
          /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: "Unrestricted administrative authority across all DigitalsNova workspaces." })
        ] })
      ] }),
      /* @__PURE__ */ e(B, { tone: "emerald", children: "Permanent Active" })
    ] }),
    H && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: H }),
    /* @__PURE__ */ e(
      Mt,
      {
        search: o,
        onSearchChange: (x) => {
          u(x), p(1);
        },
        searchPlaceholder: "Search license code, store, or status..."
      }
    ),
    /* @__PURE__ */ e(
      at,
      {
        rows: O,
        page: w,
        pageSize: 10,
        onPageChange: p,
        rowKey: (x) => x.id || x.keyCode,
        emptyTitle: "No license keys generated yet",
        emptyDescription: "Use Generate License Key to issue monthly, annual or trial activation codes.",
        columns: [
          {
            key: "keyCode",
            header: "Activation Key",
            render: (x) => /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ e("span", { className: "font-mono font-bold text-slate-900 dark:text-white", children: x.keyCode }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    navigator.clipboard?.writeText(x.keyCode || ""), T(x.id), setTimeout(() => T(null), 1500);
                  },
                  className: "p-1 text-slate-400 hover:text-indigo-600 cursor-pointer",
                  title: "Copy Key",
                  children: M === x.id ? /* @__PURE__ */ e(Me, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ e(cn, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          },
          {
            key: "tenantName",
            header: "Target Store",
            render: (x) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-700 dark:text-slate-300", children: x.tenantName || x.tenantId || "Universal" })
          },
          {
            key: "plan",
            header: "Plan & Fee",
            render: (x) => /* @__PURE__ */ t("span", { className: "text-xs dn-ent-tabular", children: [
              x.planType || "MONTHLY",
              " (",
              x.cycleDays || 30,
              "d · Rs. ",
              Number(x.fee || 0).toLocaleString(),
              ")"
            ] })
          },
          {
            key: "status",
            header: "Status",
            render: (x) => /* @__PURE__ */ e(B, { tone: x.status === "ACTIVE" ? "emerald" : x.status === "USED" ? "indigo" : "rose", children: x.status || "ACTIVE" })
          },
          {
            key: "actions",
            header: "Actions",
            render: (x) => /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              r && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => r(x.id),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Toggle Key Active/Revoked",
                  children: x.status === "ACTIVE" ? /* @__PURE__ */ e(Ia, { className: "w-3.5 h-3.5 text-amber-500" }) : /* @__PURE__ */ e(yn, { className: "w-3.5 h-3.5 text-emerald-500" })
                }
              ),
              d && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => d(x.id),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Delete License Key",
                  children: /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5 text-rose-500" })
                }
              )
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ e(
      mt,
      {
        open: k,
        onClose: () => h(!1),
        title: "Generate POS / HMS License Key",
        subtitle: "Creates an encrypted activation token redeemable inside a tenant portal.",
        footer: /* @__PURE__ */ t(pe, { children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => h(!1), className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Cancel" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-gen-license-form", className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Generate & Copy Key" })
        ] }),
        children: /* @__PURE__ */ t("form", { id: "dn-gen-license-form", onSubmit: async (x) => {
          if (x.preventDefault(), !!n)
            try {
              const N = a.find((g) => g.id === A), l = await n({
                tenantId: N ? N.id : "UNASSIGNED",
                planType: P,
                cycleDays: Number(R || 30),
                fee: Number($ || 0),
                notes: `Generated from License Management (${N ? N.name : "Universal"})`
              });
              l?.key?.keyCode && (navigator.clipboard?.writeText(l.key.keyCode), f(`Generated and copied license key: ${l.key.keyCode}`)), h(!1);
            } catch (N) {
              f(`Error: ${N.message}`);
            }
        }, className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Target Business" }),
            /* @__PURE__ */ t("select", { value: A, onChange: (x) => b(x.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "UNASSIGNED", children: "Universal / Unassigned Key" }),
              a.map((x) => /* @__PURE__ */ t("option", { value: x.id, children: [
                x.name,
                " (",
                x.subdomain,
                ".digitalsnova.com)"
              ] }, x.id))
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Package Tier" }),
            /* @__PURE__ */ t(
              "select",
              {
                value: P,
                onChange: (x) => {
                  const N = x.target.value;
                  D(N), N === "TRIAL_3_DAYS" ? (S(3), c(0)) : N === "MONTHLY" ? (S(30), c(6999)) : N === "YEARLY" ? (S(365), c(69990)) : N === "3_YEARS" && (S(1095), c(199e3));
                },
                className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900",
                children: [
                  /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial (Rs. 0)" }),
                  /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly Plan (Rs. 6,999)" }),
                  /* @__PURE__ */ e("option", { value: "YEARLY", children: "1-Year Package (Rs. 69,990)" }),
                  /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year Enterprise (Rs. 199,000)" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Duration (Days)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: R, onChange: (x) => S(x.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Package Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: $, onChange: (x) => c(x.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] })
        ] })
      }
    )
  ] });
}
function Gn({ saasOverview: a, onNavigate: s }) {
  const n = a?.commercialMetrics || {};
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Business Management · AI SaaS Products",
        title: "NOVA AI for Business",
        subtitle: "Commercial self-service website chatbot SaaS product — isolated from internal DigitalsNova POS copilot.",
        badge: /* @__PURE__ */ e(B, { tone: "amber", children: "Controlled Beta" }),
        actions: /* @__PURE__ */ t(pe, { children: [
          /* @__PURE__ */ t(
            "a",
            {
              href: "/nova-ai",
              target: "_blank",
              rel: "noreferrer",
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(ha, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Public Product Page" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "a",
            {
              href: "/nova-ai/studio/",
              target: "_blank",
              rel: "noreferrer",
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(He, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Open SaaS Studio" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(X, { label: "AI Assistants Created", value: Number(n.totalAssistants || 0), icon: Ft, tone: "indigo", onClick: () => s("saas-assistants") }),
      /* @__PURE__ */ e(X, { label: "Verified Installations", value: Number(n.verifiedInstallations || 0), subtext: `${Number(n.verifiedDomainsCount || 0)} domains`, icon: fa, tone: "emerald", onClick: () => s("saas-installations") }),
      /* @__PURE__ */ e(X, { label: "Active Paid Organizations", value: Number(n.activePaidCustomers || 0), subtext: `${Number(n.freeTrialCustomers || 0)} in free trial`, icon: Ke, tone: "indigo", onClick: () => s("saas-subscriptions") }),
      /* @__PURE__ */ e(X, { label: "Product MRR (USD)", value: `$${Number(n.mrrUsd || 0).toFixed(2)}`, subtext: "Sandbox payments excluded", icon: ze, tone: "emerald", onClick: () => s("finance-revenue") })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "Storage & Crawler Engine" }),
        /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400", children: "SQLite isolated tenant namespaces with SSRF, DNS & robot limits." }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => s("saas-overview"), className: "text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer", children: "Open Commercial Overview →" })
      ] }),
      /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "Billing & Checkout Status" }),
        /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400", children: "Card auto-billing remains disabled in Controlled Beta; Manual Bank/Wallet verification & Sandbox are active." }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => s("finance-manual-payments"), className: "text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer", children: "Verify Manual Payments →" })
      ] }),
      /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "Embed Distribution" }),
        /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400", children: "Universal HTML embed script, WordPress shortcode plugin ZIP, Shopify, Next.js & Webflow guides." }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => s("saas-plans"), className: "text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer", children: "Configure Product Plans →" })
      ] })
    ] })
  ] });
}
function Yn({ saasOverview: a, onRefreshSaas: s }) {
  const [n, r] = y([]), [d, o] = y(""), [u, w] = y("infrastructure"), [p, k] = y(""), [h, A] = y(""), [b, P] = y(!1), [D, R] = y(""), [S, $] = y(null), c = async () => {
    try {
      const f = localStorage.getItem("dn_nova_auth_token") || "", j = await (await fetch("/api/nova-saas.php?action=sa_usage_costs", {
        headers: f ? { Authorization: `Bearer ${f}` } : {},
        credentials: "include"
      })).json();
      j?.ok && r(Array.isArray(j.operatingExpenses) ? j.operatingExpenses : Array.isArray(j.expenses) ? j.expenses : []);
    } catch {
    }
  };
  ie(() => {
    Array.isArray(a?.expenses) && a.expenses.length > 0 && r(a.expenses), c();
  }, [a]);
  const M = a?.commercialMetrics || {}, T = async (f) => {
    if (f.preventDefault(), !(!d.trim() || Number(p) <= 0)) {
      P(!0), R("");
      try {
        const O = localStorage.getItem("dn_nova_auth_token") || "", j = await fetch("/api/nova-saas.php?action=sa_expense_add", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...O ? { Authorization: `Bearer ${O}` } : {} },
          credentials: "include",
          body: JSON.stringify({ title: d.trim(), category: u, amountUsd: Number(p), notes: h })
        }), x = await j.json();
        if (!j.ok || x.ok === !1) throw new Error(x.error || "Failed to add expense");
        o(""), k(""), A(""), R("Recorded operating expense cleanly."), await c(), s && s();
      } catch (O) {
        R(`Error: ${O.message}`);
      } finally {
        P(!1);
      }
    }
  }, H = async () => {
    if (S) {
      P(!0);
      try {
        const f = localStorage.getItem("dn_nova_auth_token") || "";
        await fetch("/api/nova-saas.php?action=sa_expense_delete", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...f ? { Authorization: `Bearer ${f}` } : {} },
          credentials: "include",
          body: JSON.stringify({ expenseId: S.id })
        }), $(null), await c(), s && s();
      } finally {
        P(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Finance & Billing",
        title: "Operating Expenses & Contribution",
        subtitle: "Track actual platform operating expenses (USD) against verified Commercial AI SaaS revenue.",
        badge: /* @__PURE__ */ e(B, { tone: "neutral", children: "Currency: USD ($)" })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(X, { label: "Collected Revenue", value: `$${Number(M.collectedRevenueUsd || 0).toFixed(2)}`, icon: ze, tone: "emerald" }),
      /* @__PURE__ */ e(X, { label: "AI Provider Cost", value: `$${Number(M.aiProviderCostUsd || 0).toFixed(4)}`, icon: tn, tone: "amber" }),
      /* @__PURE__ */ e(X, { label: "Operating Expenses", value: `$${Number(M.recordedOperatingExpensesUsd || 0).toFixed(2)}`, icon: ze, tone: "rose" }),
      /* @__PURE__ */ e(X, { label: "Gross Contribution", value: `$${Number(M.grossContributionUsd || 0).toFixed(2)}`, icon: xt, tone: "indigo" })
    ] }),
    D && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: D }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: T, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Record Expense" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Expense Title" }),
          /* @__PURE__ */ e("input", { required: !0, value: d, onChange: (f) => o(f.target.value), placeholder: "e.g. Crawler Worker VPS", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Category" }),
            /* @__PURE__ */ t("select", { value: u, onChange: (f) => w(f.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "infrastructure", children: "Infrastructure" }),
              /* @__PURE__ */ e("option", { value: "ai_credits", children: "AI Credits" }),
              /* @__PURE__ */ e("option", { value: "support", children: "Support" }),
              /* @__PURE__ */ e("option", { value: "marketing", children: "Marketing" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Amount (USD)" }),
            /* @__PURE__ */ e("input", { required: !0, type: "number", step: "0.01", min: "0.01", value: p, onChange: (f) => k(f.target.value), placeholder: "12.00", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Notes" }),
          /* @__PURE__ */ e("input", { value: h, onChange: (f) => A(f.target.value), placeholder: "Invoice reference", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: b, className: "w-full py-2.5 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(wt, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: b ? "Saving..." : "Add Expense" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        at,
        {
          rows: n,
          rowKey: (f) => f.id,
          emptyTitle: "No recorded operating expenses",
          emptyDescription: "Expenses added here are subtracted cleanly from Commercial USD revenue.",
          columns: [
            { key: "title", header: "Expense", render: (f) => /* @__PURE__ */ e("span", { className: "font-semibold", children: f.title }) },
            { key: "category", header: "Category", render: (f) => /* @__PURE__ */ e(B, { tone: "neutral", children: f.category }) },
            { key: "amount", header: "Amount", render: (f) => /* @__PURE__ */ t("span", { className: "font-semibold dn-ent-tabular", children: [
              "$",
              (f.amount_usd !== void 0 ? Number(f.amount_usd) : Number(f.amount_cents || 0) / 100).toFixed(2)
            ] }) },
            { key: "date", header: "Recorded", render: (f) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-500 font-mono", children: String(f.created_at || f.incurred_at || "").slice(0, 10) }) },
            {
              key: "actions",
              header: "",
              render: (f) => /* @__PURE__ */ e("button", { type: "button", onClick: () => $(f), className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer", title: "Delete expense", children: /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5 text-rose-500" }) })
            }
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e(
      Rs,
      {
        open: !!S,
        onClose: () => $(null),
        onConfirm: H,
        busy: b,
        title: "Delete Operating Expense",
        message: `Remove "${S?.title || ""}" from operating expenses?`,
        confirmLabel: "Delete"
      }
    )
  ] });
}
function qn({
  paymentSettings: a,
  setPaymentSettings: s,
  onSavePaymentSettings: n,
  savingPayment: r,
  notice: d
}) {
  const [o, u] = y(!1), w = a?.localAccounts?.customMethods || [];
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Finance & Billing",
        title: "Payment Gateway & Transfer Accounts",
        subtitle: "Configure POS/HMS card processing and local bank / wallet payment destinations.",
        badge: /* @__PURE__ */ e(B, { tone: "amber", children: "Commercial Card Checkout: Controlled Beta Disabled" })
      }
    ),
    d && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800", children: d }),
    /* @__PURE__ */ t("form", { onSubmit: n, className: "space-y-5", children: [
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("h2", { className: "text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2", children: [
              /* @__PURE__ */ e(Ue, { className: "w-4 h-4 text-indigo-600" }),
              /* @__PURE__ */ e("span", { children: "Card Gateway (POS/HMS Licensing)" })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400 mt-0.5", children: "Commercial NOVA AI SaaS live card collection stays off until merchant eligibility is confirmed." })
          ] }),
          /* @__PURE__ */ t(
            "select",
            {
              value: a?.cardGateway?.mode || "TEST",
              onChange: (p) => s({ ...a, cardGateway: { ...a.cardGateway, mode: p.target.value } }),
              className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold",
              children: [
                /* @__PURE__ */ e("option", { value: "TEST", children: "TEST / SANDBOX" }),
                /* @__PURE__ */ e("option", { value: "LIVE", children: "LIVE" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Publishable Key" }),
            /* @__PURE__ */ e("input", { value: a?.cardGateway?.publishableKey || "", onChange: (p) => s({ ...a, cardGateway: { ...a.cardGateway, publishableKey: p.target.value } }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Secret Key" }),
            /* @__PURE__ */ t("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ e("input", { type: o ? "text" : "password", value: a?.cardGateway?.secretKey || "", onChange: (p) => s({ ...a, cardGateway: { ...a.cardGateway, secretKey: p.target.value } }), className: "flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => u((p) => !p), className: "px-3 rounded-lg dn-ent-btn-secondary cursor-pointer", children: o ? "Hide" : "Show" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Local Transfer & Manual Verification Accounts" }),
            /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400", children: "Displayed to clients submitting manual payment proofs." })
          ] }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => s((p) => ({
                ...p,
                localAccounts: {
                  ...p.localAccounts,
                  customMethods: [...p?.localAccounts?.customMethods || [], { id: `pm_${Date.now()}`, name: "", title: "", number: "", iban: "", note: "" }]
                }
              })),
              className: "px-3 py-1.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer inline-flex items-center gap-1",
              children: [
                /* @__PURE__ */ e(wt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Add Method" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "space-y-3", children: w.map((p) => /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-5 gap-2 items-end", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Bank / Wallet" }),
            /* @__PURE__ */ e("input", { value: p.name || "", onChange: (k) => s((h) => ({ ...h, localAccounts: { ...h.localAccounts, customMethods: h.localAccounts.customMethods.map((A) => A.id === p.id ? { ...A, name: k.target.value } : A) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Account Title" }),
            /* @__PURE__ */ e("input", { value: p.title || "", onChange: (k) => s((h) => ({ ...h, localAccounts: { ...h.localAccounts, customMethods: h.localAccounts.customMethods.map((A) => A.id === p.id ? { ...A, title: k.target.value } : A) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Account / Wallet #" }),
            /* @__PURE__ */ e("input", { value: p.number || "", onChange: (k) => s((h) => ({ ...h, localAccounts: { ...h.localAccounts, customMethods: h.localAccounts.customMethods.map((A) => A.id === p.id ? { ...A, number: k.target.value } : A) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "IBAN / Note" }),
            /* @__PURE__ */ e("input", { value: p.iban || p.note || "", onChange: (k) => s((h) => ({ ...h, localAccounts: { ...h.localAccounts, customMethods: h.localAccounts.customMethods.map((A) => A.id === p.id ? { ...A, iban: k.target.value } : A) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => s((k) => ({ ...k, localAccounts: { ...k.localAccounts, customMethods: k.localAccounts.customMethods.filter((h) => h.id !== p.id) } })),
              className: "px-2.5 py-1.5 rounded-md dn-ent-btn-secondary text-rose-600 cursor-pointer justify-self-start sm:justify-self-end",
              children: /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" })
            }
          )
        ] }, p.id)) }),
        /* @__PURE__ */ e("div", { className: "flex justify-end", children: /* @__PURE__ */ e("button", { type: "submit", disabled: r, className: "px-5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: r ? "Saving..." : "Save Payment Gateway Settings" }) })
      ] })
    ] })
  ] });
}
function Kn({ safeCronLogs: a = [], onTriggerMidnightCron: s }) {
  const [n, r] = y(!1), [d, o] = y("");
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Platform Management",
        title: "Webhooks & Scheduled Cron Jobs",
        subtitle: "Midnight auto-lockout cron engine, subscription grace transitions and runtime job history.",
        actions: s && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            disabled: n,
            onClick: async () => {
              r(!0), o("");
              try {
                await s(), o("Midnight subscription cycle cron executed cleanly.");
              } catch (u) {
                o(`Error: ${u.message}`);
              } finally {
                r(!1);
              }
            },
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(Nt, { className: `w-3.5 h-3.5 ${n ? "animate-spin" : ""}` }),
              /* @__PURE__ */ e("span", { children: "Run Midnight Cron Now" })
            ]
          }
        )
      }
    ),
    d && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: d }),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 flex items-center justify-between gap-3 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center", children: /* @__PURE__ */ e(vs, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "HMAC & Sync Webhook Endpoints" }),
          /* @__PURE__ */ e("div", { className: "text-slate-500 dark:text-slate-400", children: "Signed commercial webhooks (`/api/nova-saas.php?action=billing_webhook`) & POS lifecycle hooks active." })
        ] })
      ] }),
      /* @__PURE__ */ e(B, { tone: "emerald", children: "Listening" })
    ] }),
    /* @__PURE__ */ e(
      at,
      {
        rows: a,
        rowKey: (u, w) => u.id || w,
        emptyTitle: "No cron runs logged in this session",
        emptyDescription: "Trigger the midnight cron above to audit billing cycle transitions and grace-period checks.",
        columns: [
          { key: "time", header: "Timestamp", render: (u) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: String(u.timestamp || u.createdAt || "").slice(0, 19).replace("T", " ") }) },
          { key: "type", header: "Job", render: (u) => /* @__PURE__ */ e(B, { tone: "indigo", children: u.type || "CRON" }) },
          { key: "msg", header: "Execution Detail", render: (u) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-700 dark:text-slate-300", children: u.message || u.details || JSON.stringify(u) }) }
        ]
      }
    )
  ] });
}
function Wn({
  platformBrand: a,
  onSavePlatformBrand: s,
  remoteConfig: n,
  onSaveRemoteConfig: r,
  onOpenInstallModal: d
}) {
  const [o, u] = y(a?.name || "DigitalsNova"), [w, p] = y(a?.logoUrl || "/assets/logo.png"), [k, h] = y({
    globalNoticeActive: !1,
    globalNotice: "",
    globalNoticeType: "INFO",
    maintenanceMode: !1,
    maintenanceMessage: "Scheduled system maintenance in progress. Offline POS records remain safe.",
    ...n || {}
  }), [A, b] = y(!1), [P, D] = y("");
  return ie(() => {
    n && typeof n == "object" && h((S) => ({ ...S, ...n }));
  }, [n]), /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      se,
      {
        category: "Platform Management",
        title: "System Settings",
        subtitle: "Platform brand identity, broadcast banners, maintenance lock, Master HQ license and PWA installation.",
        actions: d && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: d,
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(pa, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Install Desktop / Mobile App" })
            ]
          }
        )
      }
    ),
    P && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300", children: P }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: async (S) => {
        if (S.preventDefault(), !!s) {
          b(!0);
          try {
            await s({ ...a || {}, name: o, logoUrl: w }), D("Platform branding saved cleanly.");
          } finally {
            b(!1);
          }
        }
      }, className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Platform Branding & Logo" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Platform Display Name" }),
          /* @__PURE__ */ e("input", { value: o, onChange: (S) => u(S.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Official Logo URL / Data URI" }),
          /* @__PURE__ */ t("div", { className: "flex gap-2 items-center", children: [
            /* @__PURE__ */ e("input", { value: w, onChange: (S) => p(S.target.value), className: "flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" }),
            /* @__PURE__ */ t("label", { className: "px-3 py-2 rounded-lg dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1 font-semibold", children: [
              /* @__PURE__ */ e(An, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Upload" }),
              /* @__PURE__ */ e(
                "input",
                {
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: (S) => {
                    const $ = S.target.files?.[0];
                    if (!$) return;
                    const c = new FileReader();
                    c.onload = (M) => typeof M.target?.result == "string" && p(M.target.result), c.readAsDataURL($);
                  }
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: A, className: "px-4 py-2 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: "Save Platform Identity" })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Remote Portal Broadcast & Maintenance" }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 cursor-pointer font-semibold", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: !!k.globalNoticeActive, onChange: (S) => h({ ...k, globalNoticeActive: S.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Broadcast announcement inside client POS & Admin portals" })
        ] }),
        /* @__PURE__ */ e("input", { value: k.globalNotice || "", onChange: (S) => h({ ...k, globalNotice: S.target.value }), placeholder: "Client broadcast message...", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 cursor-pointer font-semibold text-rose-600 dark:text-rose-400", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: !!k.maintenanceMode, onChange: (S) => h({ ...k, maintenanceMode: S.target.checked }) }),
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1", children: [
            /* @__PURE__ */ e(Ga, { className: "w-3.5 h-3.5" }),
            " Enable Scheduled Maintenance Lock (non-SuperAdmin)"
          ] })
        ] }),
        r && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: A,
            onClick: async () => {
              b(!0);
              try {
                await r({ ...k, pushUpdate: !1 }), D("Remote portal configuration synced cleanly.");
              } finally {
                b(!1);
              }
            },
            className: "px-4 py-2 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer",
            children: "Sync Remote Config"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 flex flex-wrap items-center justify-between gap-3 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e(ft, { className: "w-5 h-5 text-indigo-600" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "DigitalsNova Master Platform License & Offline Sync" }),
          /* @__PURE__ */ e("div", { className: "text-slate-500 dark:text-slate-400", children: "Controlled Beta Commercial SaaS mode · IndexedDB offline queue active." })
        ] })
      ] }),
      /* @__PURE__ */ e(B, { tone: "emerald", children: "Lifetime Master License Active" })
    ] })
  ] });
}
const Lt = {
  pricingVersion: 2,
  monthlyFee: 7999,
  yearlyFee: 79990,
  threeYearFee: 229e3,
  trialDays: 3,
  currency: "Rs.",
  retailMonthly: 4999,
  retailYearly: 49990,
  retailThreeYear: 139e3,
  pharmacyMonthly: 5999,
  pharmacyYearly: 59990,
  pharmacyThreeYear: 169e3,
  restaurantMonthly: 6999,
  restaurantYearly: 69990,
  restaurantThreeYear: 199e3,
  clinicMonthly: 7999,
  clinicYearly: 79990,
  clinicThreeYear: 229e3
};
function Jn(a = [], s = []) {
  const n = /* @__PURE__ */ new Map();
  [...a || [], ...s || []].forEach((r) => {
    r && (r.id || r.subdomain) && n.set((r.subdomain || r.id).toLowerCase(), r);
  });
  try {
    const r = JSON.parse(localStorage.getItem("digitalsnova_registered_tenants") || "[]");
    Array.isArray(r) && r.forEach((d) => {
      if (d && (d.id || d.subdomain)) {
        const o = (d.subdomain || d.id).toLowerCase();
        n.has(o) || n.set(o, d);
      }
    });
  } catch {
  }
  return Array.from(n.values()).map((r) => {
    const d = r.name || r.subdomain || "Store", o = String(r.subdomain || "").toLowerCase(), u = String(r.businessType || r.business_type || r.vertical || r.sector || "").toLowerCase();
    let w = "RETAIL_MART";
    r.vertical && ["RESTAURANT", "CLINIC_HMS", "PHARMACY", "RETAIL_MART"].includes(String(r.vertical).toUpperCase()) ? w = String(r.vertical).toUpperCase() : /restaurant|cafe|food|dining|kitchen/.test(d + " " + o + " " + u) ? w = "RESTAURANT" : /pharmacy|pharma|medical store|chemist/.test(d + " " + o + " " + u) ? w = "PHARMACY" : /clinic|hospital|hms|dental/.test(d + " " + o + " " + u) && (w = "CLINIC_HMS");
    const p = w === "RESTAURANT" ? 6999 : w === "PHARMACY" ? 5999 : w === "CLINIC_HMS" ? 7999 : 4999, k = Number(r.monthlyFee || r.monthly_fee || 0);
    return {
      ...r,
      name: d,
      vertical: w,
      sector: w,
      monthlyFee: k > 0 ? k : p
    };
  });
}
function Xn({
  platformBrand: a,
  allTenants: s = [],
  currentTenant: n,
  cronLogs: r = [],
  licenseKeys: d = [],
  passwordResetRequests: o = [],
  remoteConfig: u,
  onSaveRemoteConfig: w,
  onSavePlatformBrand: p,
  onSelectTenant: k,
  onCreateTenant: h,
  onUpdateTenant: A,
  onDeleteTenant: b,
  onResolvePasswordReset: P,
  onGenerateLicenseKey: D,
  onToggleLicenseKeyStatus: R,
  onDeleteLicenseKey: S,
  onTriggerMidnightCron: $,
  resetTrigger: c,
  activePage: M,
  onNavigatePage: T,
  onSwitchWorkspaceRole: H,
  onOpenInstallModal: f,
  canViewSuperAdmin: O = !0,
  saasOverview: j,
  novaDashboard: x,
  onRefreshCommercialData: N
}) {
  const [l, g] = y(
    () => Xe(window.location.pathname, window.location.search)
  ), v = M || l, [Z, xe] = y(""), [Q, ne] = y("analytics"), [ae, oe] = y("saas"), [i, E] = y([]), [W, ye] = y([]), [de, me] = y(null), [fe, ee] = y(null), [Ne, J] = y(null), [_, z] = y(() => {
    try {
      const C = JSON.parse(localStorage.getItem("digitalsnova_global_pricing") || "null");
      if (C) return { ...Lt, ...C };
    } catch {
    }
    return Lt;
  }), [G, U] = y(""), [he, Se] = y(() => {
    try {
      const C = JSON.parse(localStorage.getItem("digitalsnova_payment_settings") || "null");
      if (C) return C;
    } catch {
    }
    return {
      cardGateway: { provider: "STRIPE", mode: "TEST", publishableKey: "", secretKey: "" },
      localAccounts: { customMethods: [] }
    };
  }), [ve, Ce] = y(!1), [F, ce] = y(""), Te = Oe(null), L = Oe(null), V = (C, I = {}) => {
    const q = ue[C] || ue.overview;
    xe(I.filter || ""), T ? T(q.id, I) : g(q.id);
    try {
      const K = I.filter ? `${q.path}?filter=${encodeURIComponent(I.filter)}` : q.path;
      window.history.pushState(null, "", K);
    } catch {
    }
    window.dispatchEvent(new CustomEvent("dn-ent-page-changed", { detail: { pageId: q.id, meta: q, filter: I.filter || "" } }));
  };
  ie(() => {
    c && V("overview");
  }, [c]), ie(() => (document.body.classList.add("dn-superadmin-enterprise-active"), () => {
    document.body.classList.remove("dn-superadmin-enterprise-active");
  }), []), ie(() => {
    const C = (K) => {
      K?.detail?.pageId && V(K.detail.pageId, K.detail);
    }, I = (K) => {
      const be = $e(K.type, K.detail || {});
      be?.pageId && (K.type === "dn-nova-navigate" && ["analytics", "conversations", "portals"].includes(be.novaSubpage) && ne(be.novaSubpage), V(be.pageId, { filter: be.filter || "" }));
    }, q = () => {
      const K = Xe(window.location.pathname, window.location.search);
      T ? T(K) : g(K);
    };
    return window.addEventListener("dn-ent-navigate", C), window.addEventListener("dn-sa-navigate", I), window.addEventListener("dn-nova-navigate", I), window.addEventListener("dn-saas-navigate", I), window.addEventListener("popstate", q), () => {
      window.removeEventListener("dn-ent-navigate", C), window.removeEventListener("dn-sa-navigate", I), window.removeEventListener("dn-nova-navigate", I), window.removeEventListener("dn-saas-navigate", I), window.removeEventListener("popstate", q);
    };
  }, [T]);
  const te = async () => {
    try {
      const C = localStorage.getItem("dn_nova_auth_token") || "", I = C ? { Authorization: `Bearer ${C}` } : {}, [q, K, be, nt, rt, it, ke] = await Promise.all([
        fetch("/api/nova-saas.php?action=sa_commercial_overview", { headers: I, credentials: "include" }).then((Y) => Y.ok ? Y.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_notifications_list", { headers: I, credentials: "include" }).then((Y) => Y.ok ? Y.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_usage_costs", { headers: I, credentials: "include" }).then((Y) => Y.ok ? Y.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_purchases_list", { headers: I, credentials: "include" }).then((Y) => Y.ok ? Y.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_customers_list", { headers: I, credentials: "include" }).then((Y) => Y.ok ? Y.json() : null).catch(() => null),
        fetch("/api/nova-ai.php?action=admin_dashboard", { headers: I, credentials: "include" }).then((Y) => Y.ok ? Y.json() : null).catch(() => null),
        fetch("/api/sync.php?action=get_all", { cache: "no-store" }).then((Y) => Y.ok ? Y.json() : null).catch(() => null)
      ]);
      if (ke && (Array.isArray(ke.tenants) && E(ke.tenants), Array.isArray(ke.password_reset_requests) && ye(ke.password_reset_requests)), it && it.success && ee(it), q && q.ok) {
        const Y = {
          ...q,
          notifications: K && Array.isArray(K.notifications) ? K.notifications : q.notifications || [],
          recentNotifications: K && Array.isArray(K.notifications) ? K.notifications.slice(0, 6) : q.recentNotifications || [],
          expenses: be && Array.isArray(be.operatingExpenses) ? be.operatingExpenses : q.operatingExpenses || [],
          recentPurchases: nt && Array.isArray(nt.purchases) ? nt.purchases : q.recentPurchases || [],
          customers: rt && Array.isArray(rt.customers) ? rt.customers : q.customers || [],
          unreadCount: K && K.unreadCount !== void 0 ? K.unreadCount : Number(q.commercialMetrics?.unreadNotifications || 0)
        };
        me(Y);
        const Us = Array.isArray(ke?.password_reset_requests) ? ke.password_reset_requests.filter((Hs) => Hs?.status === "PENDING").length : 0;
        window.dispatchEvent(new CustomEvent("dn-ent-telemetry-updated", { detail: { ...Y, pendingResetCount: Us } }));
      }
    } catch {
    }
  };
  ie(() => {
    fetch("/api/sync.php?action=get_pricing_plans").then((C) => C.json()).then((C) => {
      C?.plans && z((I) => ({ ...I, ...C.plans }));
    }).catch(() => {
    }), fetch("/api/sync.php?action=get_payment_settings&admin=1").then((C) => C.json()).then((C) => {
      C?.success && C.settings && Se(C.settings);
    }).catch(() => {
    }), te();
  }, []);
  const Ae = de || j, Ls = fe || x, st = () => {
    te(), N && N();
  }, Be = le(
    () => Jn(s, i),
    [s, i]
  ), Ts = Array.isArray(d) ? d : [], Es = Array.isArray(r) ? r : [], _t = le(() => {
    const C = /* @__PURE__ */ new Map();
    return [...Array.isArray(o) ? o : [], ...W].forEach((I) => {
      I && I.id && !C.has(I.id) && C.set(I.id, I);
    }), Array.from(C.values());
  }, [o, W]), Ds = _t.filter((C) => C?.status === "PENDING").length, re = ue[v] || ue.overview, Fe = le(() => v === "platform-security-audit" && ae === "saas" ? "security" : re.saasModule || null, [v, re, ae]), Ve = le(() => v === "platform-security-audit" && ae === "nova" ? "security" : v === "nova-analytics" ? Q : re.novaSubpage || null, [v, re, ae, Q]);
  ie(() => {
    Fe && Te.current && typeof window.dsMountNovaSaasSuperAdmin == "function" && window.dsMountNovaSaasSuperAdmin(
      Te.current,
      Fe,
      (C) => {
        const I = $e("dn-saas-navigate", { module: C });
        I?.pageId && V(I.pageId);
      },
      { embedded: !0, filter: Z || "" }
    );
  }, [Fe, Z]), ie(() => {
    Ve && L.current && typeof window.dsMountNovaSuperAdminSection == "function" && window.dsMountNovaSuperAdminSection(
      L.current,
      Ve,
      (C) => {
        if (["analytics", "conversations", "portals"].includes(C)) {
          ne(C), V("nova-analytics");
          return;
        }
        const I = $e("dn-nova-navigate", { subpage: C });
        I?.pageId && V(I.pageId);
      },
      { embedded: !0 }
    );
  }, [Ve]);
  const Os = async (C) => {
    C.preventDefault();
    try {
      localStorage.setItem("digitalsnova_global_pricing", JSON.stringify(_)), await fetch("/api/sync.php?action=save_pricing_plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plans: _ })
      }).catch(() => {
      }), U("POS & HMS 4-sector pricing saved and synced cleanly."), setTimeout(() => U(""), 3500);
    } catch (I) {
      U(`Error: ${I.message}`);
    }
  }, $s = async (C) => {
    C.preventDefault(), Ce(!0);
    try {
      const q = await (await fetch("/api/sync.php?action=save_payment_settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: he, role: "SUPER_ADMIN" })
      })).json();
      localStorage.setItem("digitalsnova_payment_settings", JSON.stringify(he)), ce(q?.success ? "Payment gateway & local transfer accounts saved." : q?.error || "Saved locally."), setTimeout(() => ce(""), 3500);
    } catch {
      localStorage.setItem("digitalsnova_payment_settings", JSON.stringify(he)), ce("Saved locally (offline fallback).");
    } finally {
      Ce(!1);
    }
  }, zs = async (C) => {
    try {
      const I = localStorage.getItem("dn_nova_auth_token") || "";
      await fetch("/api/nova-saas.php?action=sa_notifications_read", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...I ? { Authorization: `Bearer ${I}` } : {} },
        credentials: "include",
        body: JSON.stringify({ notificationId: C })
      }), N && N();
    } catch {
    }
  }, js = async () => {
    try {
      const C = localStorage.getItem("dn_nova_auth_token") || "";
      await fetch("/api/nova-saas.php?action=sa_notifications_read", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...C ? { Authorization: `Bearer ${C}` } : {} },
        credentials: "include",
        body: JSON.stringify({ markAll: !0 })
      }), N && N();
    } catch {
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5 pb-12", "data-enterprise-superadmin": "true", "data-active-page": v, children: [
    v === "overview" && /* @__PURE__ */ e(
      jn,
      {
        safeTenants: Be,
        saasOverview: Ae,
        novaDashboard: Ls,
        pendingResetCount: Ds,
        onNavigate: V,
        onRefreshAll: st
      }
    ),
    ["pos-all", "pos-restaurant", "pos-clinic", "pos-pharmacy", "pos-retail"].includes(v) && /* @__PURE__ */ e(
      Bn,
      {
        sectorFilter: re.sectorFilter || "ALL",
        safeTenants: Be,
        onSelectTenant: k,
        onCreateTenant: h,
        onUpdateTenant: A,
        onDeleteTenant: b,
        onOpenPreview: () => V("software-preview"),
        onOpenKeyGenerator: (C) => {
          J(C), V("pos-licenses");
        }
      }
    ),
    v === "pos-pricing" && /* @__PURE__ */ e(
      Fn,
      {
        globalPricing: _,
        setGlobalPricing: z,
        onSaveGlobalPricing: Os,
        notice: G
      }
    ),
    v === "pos-licenses" && /* @__PURE__ */ e(
      Vn,
      {
        safeTenants: Be,
        safeLicenseKeys: Ts,
        onGenerateLicenseKey: D,
        onToggleLicenseKeyStatus: R,
        onDeleteLicenseKey: S,
        presetTenant: Ne
      }
    ),
    v === "software-preview" && /* @__PURE__ */ e(
      Un,
      {
        safeTenants: Be,
        currentTenant: n,
        onSelectTenant: k,
        onSwitchWorkspaceRole: H,
        canViewSuperAdmin: O
      }
    ),
    v === "saas-nova-business" && /* @__PURE__ */ e(Gn, { saasOverview: Ae, onNavigate: V }),
    v === "finance-expenses" && /* @__PURE__ */ e(Yn, { saasOverview: Ae, onRefreshSaas: st }),
    v === "finance-gateway" && /* @__PURE__ */ e(
      qn,
      {
        paymentSettings: he,
        setPaymentSettings: Se,
        onSavePaymentSettings: $s,
        savingPayment: ve,
        notice: F
      }
    ),
    v === "platform-support-notifications" && /* @__PURE__ */ e(
      Hn,
      {
        saasNotifications: Ae?.notifications || Ae?.recentNotifications || [],
        saasUnreadCount: Number(Ae?.commercialMetrics?.unreadNotifications || 0),
        passwordResetRequests: _t,
        onResolvePasswordReset: P,
        onMarkSaasNotificationRead: async (C) => {
          await zs(C), te();
        },
        onMarkAllSaasRead: async () => {
          await js(), te();
        },
        onRefreshSaas: st,
        onOpenSaaSSupportModule: () => V("saas-customers")
      }
    ),
    v === "platform-webhooks-cron" && /* @__PURE__ */ e(Kn, { safeCronLogs: Es, onTriggerMidnightCron: $ }),
    v === "platform-settings" && /* @__PURE__ */ e(
      Wn,
      {
        platformBrand: a,
        onSavePlatformBrand: p,
        remoteConfig: u,
        onSaveRemoteConfig: w,
        onOpenInstallModal: f
      }
    ),
    Fe && v !== "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        se,
        {
          category: `${re.groupLabel}${re.subgroupLabel ? " · " + re.subgroupLabel : ""}`,
          title: re.label,
          subtitle: re.description,
          badge: /* @__PURE__ */ e(B, { tone: "indigo", children: "USD · Commercial AI SaaS" })
        }
      ),
      /* @__PURE__ */ e("div", { id: "dn-nova-saas-superadmin-mount", ref: Te, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] }),
    Ve && v !== "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        se,
        {
          category: "Intelligence · NOVA AI Engine",
          title: re.label,
          subtitle: re.description,
          badge: /* @__PURE__ */ e(B, { tone: "emerald", children: "AI Infrastructure" }),
          actions: v === "nova-analytics" && /* @__PURE__ */ e("div", { className: "flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs", children: [
            { id: "analytics", label: "Analytics" },
            { id: "conversations", label: "Conversations" },
            { id: "portals", label: "Portal Scopes" }
          ].map((C) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => ne(C.id),
              className: `px-2.5 py-1 rounded-md font-semibold cursor-pointer ${Q === C.id ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
              children: C.label
            },
            C.id
          )) })
        }
      ),
      /* @__PURE__ */ e("div", { id: "dn-nova-superadmin-mount", ref: L, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] }),
    v === "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        se,
        {
          category: "Platform Management",
          title: "Security & Audit Logs",
          subtitle: "Monitor administrative audit trails, role permissions and emergency platform controls.",
          actions: /* @__PURE__ */ t("div", { className: "flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => oe("saas"),
                className: `px-3 py-1.5 rounded-md font-semibold cursor-pointer ${ae === "saas" ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
                children: "AI SaaS Security & Kill Switch"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => oe("nova"),
                className: `px-3 py-1.5 rounded-md font-semibold cursor-pointer ${ae === "nova" ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
                children: "NOVA AI Audit Logs"
              }
            )
          ] })
        }
      ),
      ae === "saas" ? /* @__PURE__ */ e("div", { id: "dn-nova-saas-superadmin-mount", ref: Te, className: "dn-ent-embedded w-full min-h-[420px]" }) : /* @__PURE__ */ e("div", { id: "dn-nova-superadmin-mount", ref: L, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] })
  ] });
}
typeof window < "u" && (window.__DN_ENTERPRISE_UI = {
  EnterpriseSidebar: Dn,
  EnterpriseHeader: On,
  EnterpriseSuperAdmin: Xn,
  SUPERADMIN_GROUPS: et,
  SUPERADMIN_FLAT_ITEMS: Le,
  SUPERADMIN_PAGE_BY_ID: ue,
  OLD_TO_NEW_NAV_MAP: _s,
  resolveSuperAdminPath: Xe,
  resolveLegacyNavigationEvent: $e,
  getBreadcrumbForPage: At
});
export {
  On as EnterpriseHeader,
  Dn as EnterpriseSidebar,
  Xn as EnterpriseSuperAdmin,
  _s as OLD_TO_NEW_NAV_MAP,
  Le as SUPERADMIN_FLAT_ITEMS,
  et as SUPERADMIN_GROUPS,
  ue as SUPERADMIN_PAGE_BY_ID,
  At as getBreadcrumbForPage,
  $e as resolveLegacyNavigationEvent,
  Xe as resolveSuperAdminPath
};
