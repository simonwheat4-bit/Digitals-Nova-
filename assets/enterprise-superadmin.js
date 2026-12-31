const Vt = () => {
  if (typeof window < "u" && window.__DN_REACT_RUNTIME?.JSX)
    return window.__DN_REACT_RUNTIME.JSX;
  throw new Error("DigitalsNova Portal JSX runtime is not initialized yet.");
}, he = /* @__PURE__ */ Symbol.for("react.fragment"), e = (...a) => Vt().jsx(...a), t = (...a) => Vt().jsxs(...a), Ce = () => {
  if (typeof window < "u" && window.__DN_REACT_RUNTIME?.React)
    return window.__DN_REACT_RUNTIME.React;
  throw new Error("DigitalsNova Portal React runtime is not initialized yet.");
}, Zs = new Proxy(
  {},
  {
    get(a, n) {
      const s = Ce();
      return n === "default" || n === "__esModule" ? n === "__esModule" ? !0 : s : s[n];
    }
  }
);
typeof window < "u" && window.__DN_REACT_RUNTIME?.JSX?.Fragment && window.__DN_REACT_RUNTIME.JSX.Fragment;
typeof window < "u" && window.__DN_REACT_RUNTIME?.React?.StrictMode && window.__DN_REACT_RUNTIME.React.StrictMode;
typeof window < "u" && window.__DN_REACT_RUNTIME?.React?.Suspense && window.__DN_REACT_RUNTIME.React.Suspense;
const en = (...a) => Ce().createContext(...a), kt = (...a) => Ce().createElement(...a), Gt = (...a) => Ce().forwardRef(...a), tn = (...a) => Ce().useContext(...a), ne = (...a) => Ce().useEffect(...a), pe = (...a) => Ce().useMemo(...a), Ve = (...a) => Ce().useRef(...a), b = (...a) => Ce().useState(...a);
const an = (a) => a?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
function sn(a, n, s = []) {
  if (n == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: an(a),
    size: 24,
    node: n,
    ...s.length > 0 ? { aliases: s } : {}
  };
}
const nn = (a) => {
  let n = "", s = !1;
  for (const r of a) {
    if (r === "-" || r === "_" || r <= " ") {
      s = n.length > 0;
      continue;
    }
    n.length === 0 ? n += r.toLowerCase() : n += s ? r.toUpperCase() : r, s = !1;
  }
  return n;
};
const rn = (a) => {
  const n = nn(a);
  return n.charAt(0).toUpperCase() + n.slice(1);
};
const wt = (...a) => a.filter((n, s, r) => !!n && n.trim() !== "" && r.indexOf(n) === s).join(" ").trim();
const Me = {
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
function ft(a) {
  return a != null;
}
function on(a, n = {}) {
  const s = n.attributeNames ?? {}, r = (c) => s[c] ?? c, o = a.size ?? a.width ?? Me.width, i = a.size ?? a.height ?? Me.height, m = a.aliases?.filter((c) => typeof c == "string" && c.trim() !== "").map((c) => `lucide-${c}`) ?? [], f = [...a.name ? [`lucide-${a.name}`] : [], ...m], l = n.className?.split(" ").filter(Boolean) ?? [], N = n.includeDefaultClasses === !1 ? wt(...l) : wt("lucide", ...f, ...l), y = n.absoluteStrokeWidth ? Number(n.strokeWidth ?? Me["stroke-width"]) * Number(a.size ?? a.width ?? Me.width) / Number(n.size ?? n.width ?? Me.width) : n.strokeWidth ?? Me["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(Me).reduce((c, [g, L]) => (c[r(g)] = L, c), {}),
      ..."color" in n && n.color && {
        [r("stroke")]: n.color
      },
      ..."size" in n && ft(n.size) && {
        [r("width")]: n.size,
        [r("height")]: n.size
      },
      ..."width" in n && ft(n.width) && {
        [r("width")]: n.width
      },
      ..."height" in n && ft(n.height) && {
        [r("height")]: n.height
      },
      [r("stroke-width")]: y,
      ...N && {
        [r("class")]: N
      },
      [r("viewBox")]: `0 0 ${o} ${i}`,
      ...n.hasA11yProp === !1 ? {
        [r("aria-hidden")]: "true"
      } : {},
      ..."attributes" in n && n.attributes
    },
    a.node.map((c) => {
      const [g, L, R] = c, d = n.nonScalingStroke ? { [r("vector-effect")]: "non-scaling-stroke", ...L } : L;
      return R ? [g, d, R] : [g, d];
    })
  ];
}
function ln(a, n = {}) {
  return on(a, {
    ...n,
    attributeNames: {
      ...n.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
const dn = (a) => {
  for (const n in a)
    if (n.startsWith("aria-") || n === "role" || n === "title")
      return !0;
  return !1;
}, cn = en({}), mn = () => tn(cn), un = Gt(
  ({
    color: a,
    size: n,
    width: s,
    height: r,
    strokeWidth: o,
    absoluteStrokeWidth: i,
    nonScalingStroke: m,
    className: f = "",
    children: l,
    iconNode: N = [],
    icon: y = {
      node: N,
      aliases: [],
      size: 24
    },
    ...A
  }, c) => {
    const {
      size: g = 24,
      strokeWidth: L = 2,
      absoluteStrokeWidth: R = !1,
      nonScalingStroke: d = !1,
      color: k = "currentColor",
      className: u = ""
    } = mn() ?? {}, E = !!l || dn(A), [C, D, S = []] = ln(y, {
      color: a ?? k,
      width: s ?? n ?? g,
      height: r ?? n ?? g,
      strokeWidth: o ?? L,
      absoluteStrokeWidth: i ?? R,
      nonScalingStroke: m ?? d,
      className: wt(u, f),
      hasA11yProp: E,
      attributes: A
    });
    return kt(
      C,
      {
        ref: c,
        ...D
      },
      [
        ...S.map(([O, x]) => kt(O, x)),
        ...Array.isArray(l) ? l : [l]
      ]
    );
  }
);
function _(a, n = [], s = []) {
  const r = typeof a == "string" ? sn(a, n, s) : a, o = Gt(
    ({ className: i, ...m }, f) => kt(un, {
      ref: f,
      icon: r,
      className: i,
      ...m
    })
  );
  return r.name && (o.displayName = rn(r.name)), o;
}
const qt = {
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
qt.node;
const pn = _(qt);
const Yt = {
  name: "arrow-left-right",
  size: 24,
  node: [
    ["path", { d: "M8 3 4 7l4 4", key: "9rb6wj" }],
    ["path", { d: "M4 7h16", key: "6tx8e3" }],
    ["path", { d: "m16 21 4-4-4-4", key: "siv7j2" }],
    ["path", { d: "M20 17H4", key: "h6l3hr" }]
  ]
};
Yt.node;
const hn = _(Yt);
const Wt = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
Wt.node;
const vt = _(Wt);
const Kt = {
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
Kt.node;
const bn = _(Kt);
const Jt = {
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
Jt.node;
const At = _(Jt);
const Qt = {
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
Qt.node;
const _t = _(Qt);
const Xt = {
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
Xt.node;
const gn = _(Xt);
const Zt = {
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
Zt.node;
const ot = _(Zt);
const ea = {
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
ea.node;
const yn = _(ea);
const ta = {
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
ta.node;
const Mt = _(ta);
const aa = {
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
aa.node;
const sa = _(aa);
const na = {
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
na.node;
const xn = _(na);
const ra = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
ra.node;
const Te = _(ra);
const ia = {
  name: "check-check",
  size: 24,
  node: [
    ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
    ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
  ]
};
ia.node;
const fn = _(ia);
const oa = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
oa.node;
const Fe = _(oa);
const la = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
la.node;
const da = _(la);
const ca = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
ca.node;
const st = _(ca);
const ma = {
  name: "circle-alert",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle"]
};
ma.node;
const ua = _(ma);
const pa = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
pa.node;
const Je = _(pa);
const ha = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
ha.node;
const vn = _(ha);
const ba = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
ba.node;
const kn = _(ba);
const ga = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
ga.node;
const fe = _(ga);
const ya = {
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
ya.node;
const xa = _(ya);
const fa = {
  name: "credit-card",
  size: 24,
  node: [
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
    ["path", { d: "M6 14h2", key: "mk7k0u" }]
  ]
};
fa.node;
const Qe = _(fa);
const va = {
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
va.node;
const It = _(va);
const ka = {
  name: "dollar-sign",
  size: 24,
  node: [
    ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
    ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
  ]
};
ka.node;
const wn = _(ka);
const wa = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
wa.node;
const qe = _(wa);
const Na = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
Na.node;
const lt = _(Na);
const Ca = {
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
Ca.node;
const Sa = _(Ca);
const Aa = {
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
Aa.node;
const Nn = _(Aa);
const _a = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
_a.node;
const Cn = _(_a);
const Ma = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
Ma.node;
const Ia = _(Ma);
const Pa = {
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
Pa.node;
const La = _(Pa);
const Ra = {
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
Ra.node;
const Ie = _(Ra);
const Ta = {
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
Ta.node;
const Sn = _(Ta);
const Ea = {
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
Ea.node;
const nt = _(Ea);
const Da = {
  name: "layout-dashboard",
  size: 24,
  node: [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ]
};
Da.node;
const Pt = _(Da);
const $a = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
$a.node;
const An = _($a);
const Oa = {
  name: "lock-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ],
  aliases: ["unlock"]
};
Oa.node;
const za = _(Oa);
const Ua = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
Ua.node;
const Lt = _(Ua);
const Ba = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
Ba.node;
const ja = _(Ba);
const Fa = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
Fa.node;
const _n = _(Fa);
const Ha = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Ha.node;
const Mn = _(Ha);
const Va = {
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
Va.node;
const Nt = _(Va);
const Ga = {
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
Ga.node;
const Rt = _(Ga);
const qa = {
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
qa.node;
const Bt = _(qa);
const Ya = {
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
Ya.node;
const In = _(Ya);
const Wa = {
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
Wa.node;
const Ka = _(Wa);
const Ja = {
  name: "play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1"
      }
    ]
  ]
};
Ja.node;
const Pn = _(Ja);
const Qa = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Qa.node;
const Tt = _(Qa);
const Xa = {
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
Xa.node;
const Ye = _(Xa);
const Za = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
Za.node;
const dt = _(Za);
const es = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
es.node;
const Ln = _(es);
const ts = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
ts.node;
const Ct = _(ts);
const as = {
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
as.node;
const Rn = _(as);
const ss = {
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
ss.node;
const Et = _(ss);
const ns = {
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
ns.node;
const rs = _(ns);
const is = {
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
is.node;
const Oe = _(is);
const os = {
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
os.node;
const ls = _(os);
const ds = {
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
ds.node;
const ze = _(ds);
const cs = {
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
cs.node;
const ms = _(cs);
const us = {
  name: "smartphone",
  size: 24,
  node: [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ]
};
us.node;
const Tn = _(us);
const ps = {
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
ps.node;
const Be = _(ps);
const hs = {
  name: "square-terminal",
  size: 24,
  node: [
    ["path", { d: "m7 11 2-2-2-2", key: "1lz0vl" }],
    ["path", { d: "M11 13h4", key: "1p7l4v" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }]
  ],
  aliases: ["terminal-square"]
};
hs.node;
const En = _(hs);
const bs = {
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
bs.node;
const Dt = _(bs);
const gs = {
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
gs.node;
const ys = _(gs);
const xs = {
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
xs.node;
const jt = _(xs);
const fs = {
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
fs.node;
const $t = _(fs);
const vs = {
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
vs.node;
const ct = _(vs);
const ks = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
ks.node;
const ws = _(ks);
const Ns = {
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
Ns.node;
const Cs = _(Ns);
const Ss = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
Ss.node;
const Dn = _(Ss);
const As = {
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
As.node;
const $n = _(As);
const _s = {
  name: "user-plus",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
    ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
  ]
};
_s.node;
const mt = _(_s);
const Ms = {
  name: "users",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ]
};
Ms.node;
const ut = _(Ms);
const Is = {
  name: "utensils",
  size: 24,
  node: [
    ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
    ["path", { d: "M7 2v20", key: "1473qp" }],
    ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7", key: "j28e5" }]
  ],
  aliases: ["fork-knife"]
};
Is.node;
const Ps = _(Is);
const Ls = {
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
Ls.node;
const Rs = _(Ls);
const Ts = {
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
Ts.node;
const On = _(Ts);
const Es = {
  name: "wifi",
  size: 24,
  node: [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
  ]
};
Es.node;
const zn = _(Es);
const Ds = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
Ds.node;
const $s = _(Ds);
const Os = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Os.node;
const zs = _(Os), pt = [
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
        description: "Registered AI SaaS organizations, credentials, domains and status.",
        keywords: ["customers", "organizations", "clients", "accounts", "complimentary customers"]
      },
      {
        id: "saas-create-customer",
        label: "Create Customer",
        path: "/super-admin/saas/create-customer",
        workspace: "ai_saas",
        icon: "UserPlus",
        description: "Manually provision a customer account, temp credentials, invite & initial plan.",
        keywords: ["create customer", "add customer", "manual account", "provision", "invite"]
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
      },
      {
        id: "saas-licenses",
        label: "License & Access Generator",
        path: "/super-admin/saas/licenses",
        workspace: "ai_saas",
        icon: "KeyRound",
        description: "Cryptographic SaaS licenses, lifetime grants, entitlements and history.",
        keywords: ["license", "activation code", "lifetime", "saas license", "entitlements"]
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
        id: "finance-coupons",
        label: "Discount Coupons",
        path: "/super-admin/finance/coupons",
        workspace: "ai_saas",
        icon: "Tag",
        description: "Single-use, partner, percentage, fixed and 100% activation vouchers.",
        keywords: ["coupons", "vouchers", "promo codes", "activation codes", "discounts"]
      },
      {
        id: "saas-complimentary",
        label: "Complimentary Access",
        path: "/super-admin/finance/complimentary",
        workspace: "ai_saas",
        icon: "Sparkles",
        description: "Grant free/lifetime plans with strict quotas & track non-revenue AI costs.",
        keywords: ["complimentary", "free access", "lifetime", "free cost", "usage caps"]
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
        id: "platform-support-access",
        label: "Support Access",
        path: "/super-admin/platform/support-access",
        workspace: "platform",
        icon: "Shield",
        description: "Launch audited time-limited support sessions into customer NOVA Studio workspaces.",
        keywords: ["support access", "impersonate", "support session", "studio support"]
      },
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
], Ue = (() => {
  const a = [];
  for (const n of pt)
    for (const s of n.items)
      if (s.isSubgroup && Array.isArray(s.children))
        for (const r of s.children)
          a.push({
            ...r,
            groupId: n.id,
            groupLabel: n.label,
            subgroupId: s.id,
            subgroupLabel: s.label
          });
      else
        a.push({
          ...s,
          groupId: n.id,
          groupLabel: n.label,
          subgroupId: null,
          subgroupLabel: null
        });
  return a;
})(), xe = Object.fromEntries(
  Ue.map((a) => [a.id, a])
), rt = {
  overview: "saas-overview",
  customers: "saas-customers",
  "create-customer": "saas-create-customer",
  licenses: "saas-licenses",
  coupons: "finance-coupons",
  vouchers: "finance-coupons",
  complimentary: "saas-complimentary",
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
  "support-access": "platform-support-access",
  security: "platform-security-audit",
  expenses: "finance-expenses"
}, We = {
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
}, Us = {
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
}, Bs = [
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
function it(a = "", n = "") {
  const s = String(a || "").split("?")[0].replace(/\/+$/, "").toLowerCase(), o = new URLSearchParams(n || "").get("sub") || "", i = Ue.find((m) => m.path.toLowerCase() === s);
  if (i) return i.id;
  if (s.startsWith("/super-admin/nova-saas/")) {
    const m = s.replace("/super-admin/nova-saas/", "").split("/")[0];
    return rt[m] || "saas-overview";
  }
  if (s === "/super-admin/nova-saas") return "saas-overview";
  if (s.startsWith("/super-admin/nova-ai/")) {
    const m = s.replace("/super-admin/nova-ai/", "").split("/")[0];
    return We[m] || "nova-overview";
  }
  return s === "/super-admin/nova-ai" ? o && We[o] || "nova-overview" : s === "/super-admin/pos/businesses" ? "pos-all" : s === "/super-admin/pos/restaurant" ? "pos-restaurant" : s === "/super-admin/pos/clinic" ? "pos-clinic" : s === "/super-admin/pos/pharmacy" ? "pos-pharmacy" : s === "/super-admin/pos/retail" ? "pos-retail" : s === "/super-admin/pos/pricing" ? "pos-pricing" : s === "/super-admin/pos/licenses" ? "pos-licenses" : s === "/super-admin/pos/preview" ? "software-preview" : s === "/super-admin/saas/nova-business" ? "saas-nova-business" : s === "/super-admin/finance/expenses" ? "finance-expenses" : s === "/super-admin/finance/gateway" ? "finance-gateway" : s === "/super-admin/platform/notifications" ? "platform-support-notifications" : s === "/super-admin/platform/security" ? "platform-security-audit" : s === "/super-admin/platform/cron" ? "platform-webhooks-cron" : s === "/super-admin/platform/settings" ? "platform-settings" : "overview";
}
function Ge(a, n = {}) {
  if (a === "dn-saas-navigate") {
    const s = String(n.module || n.subpage || "overview").toLowerCase();
    return {
      pageId: rt[s] || "saas-overview",
      filter: n.filter || "",
      saasModule: s
    };
  }
  if (a === "dn-nova-navigate") {
    const s = String(n.subpage || "overview").toLowerCase();
    return {
      pageId: We[s] || "nova-overview",
      novaSubpage: s
    };
  }
  if (a === "dn-sa-navigate") {
    const s = String(n.tab || "ALL").toUpperCase();
    if (s === "NOVA_SAAS") {
      const r = String(n.saasModule || n.module || "overview").toLowerCase();
      return { pageId: rt[r] || "saas-overview", filter: n.filter || "", saasModule: r };
    }
    if (s === "NOVA_AI") {
      const r = String(n.novaSubpage || "overview").toLowerCase();
      return { pageId: We[r] || "nova-overview", novaSubpage: r };
    }
    return {
      pageId: Us[s] || "overview",
      filter: n.filter || ""
    };
  }
  return { pageId: "overview", filter: "" };
}
function Ot(a) {
  const n = xe[a] || xe.overview, s = ["Super Admin"];
  return n.groupLabel && n.groupLabel !== "Overview" && s.push(n.groupLabel), n.subgroupLabel && s.push(n.subgroupLabel), s.push(n.label), s;
}
function js(a, n = [], s = []) {
  const r = String(a || "").trim().toLowerCase();
  if (!r)
    return Ue.slice(0, 8).map((i) => ({
      kind: "page",
      id: i.id,
      title: i.label,
      subtitle: `${i.groupLabel}${i.subgroupLabel ? " · " + i.subgroupLabel : ""}`,
      pageId: i.id
    }));
  const o = [];
  for (const i of Ue)
    [i.label, i.groupLabel, i.subgroupLabel || "", i.description || "", ...i.keywords || []].join(" ").toLowerCase().includes(r) && o.push({
      kind: "page",
      id: i.id,
      title: i.label,
      subtitle: `${i.groupLabel}${i.subgroupLabel ? " · " + i.subgroupLabel : ""}`,
      pageId: i.id
    });
  for (const i of (n || []).slice(0, 40))
    `${i?.name || ""} ${i?.subdomain || ""} ${i?.vertical || ""} ${i?.businessType || ""}`.toLowerCase().includes(r) && o.push({
      kind: "business",
      id: i.id || i.subdomain,
      title: i.name || i.subdomain,
      subtitle: `POS/HMS · ${i.subdomain || ""}.digitalsnova.com`,
      pageId: "pos-all",
      tenant: i
    });
  for (const i of (s || []).slice(0, 40))
    `${i?.name || ""} ${i?.owner_email || ""} ${i?.primary_domain || ""}`.toLowerCase().includes(r) && o.push({
      kind: "customer",
      id: i.id,
      title: i.name || i.owner_email,
      subtitle: `AI SaaS Customer · ${i.primary_domain || i.plan_id || "trial"}`,
      pageId: "saas-customers",
      customer: i
    });
  return o.slice(0, 14);
}
typeof window < "u" && (window.DN_SUPERADMIN_NAV = {
  GROUPS: pt,
  FLAT_ITEMS: Ue,
  PAGE_BY_ID: xe,
  SAAS_MODULE_TO_PAGE: rt,
  NOVA_SUBPAGE_TO_PAGE: We,
  LEGACY_SA_TAB_TO_PAGE: Us,
  OLD_TO_NEW_NAV_MAP: Bs,
  resolveSuperAdminPath: it,
  resolveLegacyNavigationEvent: Ge,
  getBreadcrumbForPage: Ot,
  searchEnterpriseNav: js
});
const He = "RETAIL_MART", Ee = "PHARMACY", De = "CLINIC_HMS", $e = "RESTAURANT", ht = (a) => {
  if (!a) return He;
  const n = String(
    a.sector || a.vertical || a.storeType || a.industryVertical || ""
  ).toUpperCase();
  if (n === $e) return $e;
  if (n === Ee) return Ee;
  if (n === De) return De;
  if (n === He) return He;
  const s = String(
    a.name || a.clinicName || a.receiptHeader || a.subdomain || ""
  ).toLowerCase();
  if (s.includes("restaurant") || s.includes("resturent") || s.includes("resturant") || s.includes("cafe") || s.includes("kafe") || s.includes("food") || s.includes("pizza") || s.includes("burger") || s.includes("bbq") || s.includes("diner") || s.includes("dhaba") || s.includes("hotel") || s.includes("biryani") || s.includes("karahi") || s.includes("kitchen") || s.includes("bakery") || s.includes("chai") || s.includes("tea") || s.includes("coffee") || s.includes("bistro") || s.includes("shawarma") || s.includes("sweets"))
    return $e;
  if (s.includes("pharmacy") || s.includes("chemist") || s.includes("medicos") || s.includes("pharma") || s.includes("drug") || s.includes("dispensary"))
    return Ee;
  if (s === "clinic" || s.includes("clinic") || s.includes("hospital") || s.includes("dental") || s.includes("derma") || s.includes("hms") || s.includes("healthcare"))
    return De;
  const r = String(
    a.businessType || a.business_type || ""
  ).toLowerCase();
  return r.includes("restaurant") || r.includes("resturent") || r.includes("cafe") || r.includes("food") || r.includes("dining") || r.includes("bbq") || r.includes("pizza") || r.includes("burger") || r.includes("fast food") || r.includes("catering") ? $e : r.includes("pharmacy") || r.includes("medical store") || r.includes("chemist") || r.includes("drug") || r.includes("pharma") ? Ee : r.includes("clinic") || r.includes("hospital") || r.includes("hms") || r.includes("dental") || r.includes("doctor") || r.includes("health") || r.includes("derma") || r.includes("medical centre") || r.includes("opd") ? De : He;
}, Un = (a) => ht(a) === $e, Bn = (a) => ht(a) === Ee, jn = (a) => ht(a) === De, Fs = (a) => {
  switch (typeof a == "object" ? ht(a) : a) {
    case $e:
      return "🍽️ Restaurant / Cafe POS";
    case Ee:
      return "💊 Pharmacy & Medical Store";
    case De:
      return "🏥 Clinic & HMS Healthcare";
    case He:
    default:
      return "🛒 Retail Mart / POS";
  }
}, Fn = {
  LayoutDashboard: Pt,
  Store: ys,
  Building2: Mt,
  Utensils: Ps,
  Stethoscope: Dt,
  Pill: Ka,
  ShoppingBag: ls,
  Tag: $t,
  KeyRound: Ie,
  MonitorPlay: Rt,
  Boxes: yn,
  BarChart3: sa,
  Sparkles: Be,
  Bot: ot,
  Globe: Ia,
  Gauge: Cn,
  Layers: nt,
  Users: ut,
  UserPlus: mt,
  Repeat: Ln,
  TrendingUp: ws,
  ShoppingCart: ze,
  ArrowLeftRight: hn,
  FileText: Nn,
  CheckCircle2: Je,
  Receipt: Ye,
  CreditCard: Qe,
  Cpu: xa,
  SlidersHorizontal: ms,
  BookOpen: gn,
  TerminalSquare: En,
  Workflow: $s,
  PieChart: xn,
  Bell: At,
  ShieldCheck: rs,
  Shield: Oe,
  Webhook: Rs,
  Settings: Rn
};
function tt({ name: a, className: n = "w-4 h-4 shrink-0" }) {
  const s = Fn[a] || Pt;
  return /* @__PURE__ */ e(s, { className: n });
}
function Hn({
  collapsed: a,
  onToggleCollapse: n,
  mobileOpen: s = !1,
  onCloseMobile: r,
  activeRole: o,
  onSelectRole: i,
  canViewClinicAdmin: m,
  canViewSuperAdmin: f,
  currentTenant: l,
  loggedInUser: N,
  platformBrand: y,
  clinicSection: A,
  onSelectClinicSection: c,
  posSubTab: g,
  onSelectPosSubTab: L,
  pendingDiscountsCount: R = 0,
  pendingResetCount: d = 0,
  onGoToDashboard: k,
  activeSuperAdminPage: u = "overview",
  onSelectSuperAdminPage: E,
  unreadAlertsCount: C = 0
}) {
  const D = o === "SUPER_ADMIN" && f, S = xe[u] || xe.overview, [O, x] = b(() => ({
    overview: !0,
    [S.groupId || "overview"]: !0
  })), [v, P] = b(() => ({
    "pos-hms-group": S.subgroupId === "pos-hms-group",
    "ai-saas-group": S.subgroupId === "ai-saas-group"
  })), [h, I] = b(!0), [M, q] = b(!0);
  ne(() => {
    const re = S?.groupId || "overview", B = S?.subgroupId || null;
    x({ [re]: !0 }), P(B ? {
      "pos-hms-group": B === "pos-hms-group",
      "ai-saas-group": B === "ai-saas-group"
    } : { "pos-hms-group": !1, "ai-saas-group": !1 });
  }, [u]);
  const ge = (re) => {
    x((B) => ({ ...B, [re]: !B[re] }));
  }, se = (re) => {
    P((B) => ({ ...B, [re]: !B[re] }));
  }, de = (re) => {
    E ? E(re) : window.dispatchEvent(new CustomEvent("dn-ent-navigate", { detail: { pageId: re } })), s && r && r();
  }, le = () => {
    D ? de("overview") : k ? k() : o === "CLINIC_ADMIN" ? c("APPROVALS_AND_REPORTS") : L("POS"), s && r && r();
  }, ce = jn(l), p = Un(l), j = Bn(l), ee = l?.subscription?.state || "ACTIVE", w = l?.billingCycleDay || 1, U = l?.cycleDays || 30, H = l?.enabledModules || {
    pos: !0,
    inventory: !0,
    patientsLedger: !0
  }, me = y?.logoUrl || "/assets/logo.png", ie = y?.name || "DigitalsNova", Pe = (re = !1) => {
    const B = !re && a;
    return /* @__PURE__ */ t("div", { className: "flex flex-col h-full justify-between", children: [
      /* @__PURE__ */ t("div", { className: "h-16 px-3.5 border-b border-white/[0.08] flex items-center justify-between gap-2 shrink-0", children: [
        B ? /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: le,
            className: "mx-auto w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center cursor-pointer",
            title: ie,
            children: /* @__PURE__ */ e("img", { src: me, alt: ie, className: "w-full h-full object-contain" })
          }
        ) : /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: le,
            className: "flex items-center gap-2.5 min-w-0 text-left cursor-pointer group",
            title: "Platform Overview",
            children: [
              /* @__PURE__ */ e(
                "img",
                {
                  src: me,
                  alt: ie,
                  className: "h-8 w-auto max-w-[96px] rounded-md bg-white px-1.5 py-0.5 object-contain shrink-0"
                }
              ),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-bold text-white tracking-tight truncate", children: ie }),
                /* @__PURE__ */ e("div", { className: "text-[10px] font-medium text-indigo-300/80 truncate", children: D ? "Enterprise Admin" : l?.subdomain ? `${l.subdomain}.digitalsnova.com` : "Cloud Portal" })
              ] })
            ]
          }
        ),
        re ? /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: r,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer",
            "aria-label": "Close sidebar",
            children: /* @__PURE__ */ e(zs, { className: "w-4 h-4" })
          }
        ) : /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: n,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0 hidden md:flex items-center justify-center",
            title: a ? "Expand sidebar" : "Collapse sidebar",
            "aria-label": a ? "Expand sidebar" : "Collapse sidebar",
            children: a ? /* @__PURE__ */ e(st, { className: "w-4 h-4" }) : /* @__PURE__ */ e(da, { className: "w-4 h-4" })
          }
        )
      ] }),
      !B && !D && /* @__PURE__ */ e("div", { className: "px-3 pt-3", children: /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-between text-[11px]", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: `w-2 h-2 rounded-full shrink-0 ${ee === "ACTIVE" ? "bg-emerald-400" : ee === "GRACE_PERIOD" ? "bg-amber-400" : "bg-rose-500"}`
            }
          ),
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-white truncate text-[11px]", children: l?.name || N?.tenantName || "Store" }),
            /* @__PURE__ */ e("div", { className: "text-[10px] text-indigo-300 truncate", children: Fs(l) })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-slate-200 shrink-0", children: [
          "Day ",
          w,
          "/",
          U
        ] })
      ] }) }),
      /* @__PURE__ */ e(
        "nav",
        {
          "aria-label": "Workspace Navigation",
          className: "flex-1 overflow-y-auto dn-ent-sidebar-scroll px-2.5 py-3 space-y-2.5 text-[12.5px]",
          children: D ? pt.map((V) => {
            const X = B || !!O[V.id];
            return /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              !B && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => ge(V.id),
                  "aria-expanded": X,
                  className: "w-full px-2.5 py-1.5 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 transition cursor-pointer",
                  children: [
                    /* @__PURE__ */ e("span", { children: V.label }),
                    /* @__PURE__ */ e(
                      Fe,
                      {
                        className: `w-3.5 h-3.5 transition-transform duration-150 ${X ? "rotate-0" : "-rotate-90"}`
                      }
                    )
                  ]
                }
              ),
              X && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: V.items.map((Y) => {
                if (Y.isSubgroup && Array.isArray(Y.children)) {
                  const Ae = B || !!v[Y.id], Re = Y.children.some((J) => J.id === u);
                  return B ? Y.children.map((J) => {
                    const ye = u === J.id;
                    return /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "data-sa-page": J.id,
                        onClick: () => de(J.id),
                        title: J.label,
                        className: `w-full p-2.5 rounded-lg flex items-center justify-center transition cursor-pointer ${ye ? "bg-[#5145E5] text-white" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                        children: /* @__PURE__ */ e(tt, { name: J.icon, className: "w-4 h-4 shrink-0" })
                      },
                      J.id
                    );
                  }) : /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
                    /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        onClick: () => se(Y.id),
                        "aria-expanded": Ae,
                        className: `w-full px-2.5 py-2 rounded-lg flex items-center justify-between text-left transition cursor-pointer ${Re ? "text-white bg-white/[0.06] font-semibold" : "text-slate-300 hover:text-white hover:bg-white/[0.05] font-medium"}`,
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                            /* @__PURE__ */ e(tt, { name: Y.icon, className: "w-4 h-4 text-indigo-400 shrink-0" }),
                            /* @__PURE__ */ e("span", { className: "truncate", children: Y.label })
                          ] }),
                          /* @__PURE__ */ e(
                            Fe,
                            {
                              className: `w-3.5 h-3.5 text-slate-400 transition-transform duration-150 shrink-0 ${Ae ? "rotate-0" : "-rotate-90"}`
                            }
                          )
                        ]
                      }
                    ),
                    Ae && /* @__PURE__ */ e("div", { className: "pl-4 ml-3 border-l border-white/[0.08] space-y-0.5 py-0.5", children: Y.children.map((J) => {
                      const ye = u === J.id;
                      return /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          "data-sa-page": J.id,
                          onClick: () => de(J.id),
                          title: J.label,
                          className: `w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-left text-[12px] transition cursor-pointer ${ye ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.05] font-medium"}`,
                          children: [
                            /* @__PURE__ */ e(tt, { name: J.icon, className: "w-3.5 h-3.5 shrink-0 opacity-90" }),
                            /* @__PURE__ */ e("span", { className: "truncate", children: J.label })
                          ]
                        },
                        J.id
                      );
                    }) })
                  ] }, Y.id);
                }
                const ve = u === Y.id, Le = Y.id === "platform-support-notifications" && C > 0;
                return /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    "data-sa-page": Y.id,
                    onClick: () => de(Y.id),
                    title: Y.label,
                    className: `w-full ${B ? "p-2.5 justify-center" : "px-2.5 py-2 justify-between"} rounded-lg flex items-center text-left transition cursor-pointer ${ve ? "bg-[#5145E5] text-white font-semibold" : "text-slate-300 hover:text-white hover:bg-white/[0.06] font-medium"}`,
                    children: [
                      /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ e(tt, { name: Y.icon, className: "w-4 h-4 shrink-0" }),
                        !B && /* @__PURE__ */ e("span", { className: "truncate", children: Y.label })
                      ] }),
                      !B && Le && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white", children: C })
                    ]
                  },
                  Y.id
                );
              }) })
            ] }, V.id);
          }) : (
            /* Standard Client Workspace Navigation preserved untouched */
            /* @__PURE__ */ t(he, { children: [
              /* @__PURE__ */ t("div", { children: [
                !B && /* @__PURE__ */ e("div", { className: "px-2 pb-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-500", children: "Workspace" }),
                /* @__PURE__ */ t("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("STAFF"),
                      className: `w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${o === "STAFF" ? "bg-[#5145E5] text-white" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"}`,
                      title: "Cashier / POS Counter",
                      children: /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ e(ze, { className: "w-4 h-4 shrink-0" }),
                        !B && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Cashier / POS" })
                      ] })
                    }
                  ),
                  m && /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("CLINIC_ADMIN"),
                      className: `w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${o === "CLINIC_ADMIN" ? "bg-[#5145E5] text-white" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"}`,
                      title: "Store / Clinic Admin",
                      children: [
                        /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                          /* @__PURE__ */ e(Oe, { className: "w-4 h-4 shrink-0" }),
                          !B && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Store Admin" })
                        ] }),
                        !B && R + d > 0 && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-bold text-[10px]", children: R + d })
                      ]
                    }
                  ),
                  f && /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("SUPER_ADMIN"),
                      className: "w-full p-2.5 rounded-lg flex items-center gap-2.5 hover:bg-white/[0.06] text-indigo-300 hover:text-white transition cursor-pointer",
                      title: "Return to Enterprise Super Admin",
                      children: [
                        /* @__PURE__ */ e(Pt, { className: "w-4 h-4 shrink-0" }),
                        !B && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Super Admin Console" })
                      ]
                    }
                  )
                ] })
              ] }),
              o === "CLINIC_ADMIN" && /* @__PURE__ */ t("div", { className: "space-y-1 pt-2 border-t border-white/[0.08]", children: [
                !B && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => I((V) => !V),
                    className: "w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer",
                    children: [
                      /* @__PURE__ */ e("span", { children: ce ? "Clinic Admin" : p ? "Restaurant Admin" : j ? "Pharmacy Admin" : "Store Admin" }),
                      /* @__PURE__ */ e(Fe, { className: `w-3.5 h-3.5 transition-transform ${h ? "" : "-rotate-90"}` })
                    ]
                  }
                ),
                (h || B) && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: [
                  { id: "APPROVALS_AND_REPORTS", label: "Financial Reports & Closing", icon: sa },
                  { id: "INVENTORY", label: ce ? "Pharmacy & Medicine Stock" : p ? "Food Menu & Recipe Stocks" : j ? "Pharmacy Stock & Expiry" : "Inventory & Stock Management", icon: In },
                  ...ce && H.patientsLedger !== !1 ? [{ id: "TREATMENT_CATALOG", label: "Treatment Catalog & Dues", icon: nt }] : [],
                  { id: "STAFF", label: p ? "Waiters & Cashier Accounts" : "Staff / Cashier Accounts", icon: Ie },
                  { id: "SUBSCRIPTION", label: "Subscription & License Key", icon: Qe },
                  { id: "AUDIT_SMS", label: "Audit Logs & History", icon: _t }
                ].map((V) => {
                  const X = V.icon, Y = A === V.id;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => c(V.id),
                      className: `w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${Y ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                      title: V.label,
                      children: [
                        /* @__PURE__ */ e(X, { className: "w-3.5 h-3.5 shrink-0" }),
                        !B && /* @__PURE__ */ e("span", { className: "truncate", children: V.label })
                      ]
                    },
                    V.id
                  );
                }) })
              ] }),
              o === "STAFF" && /* @__PURE__ */ t("div", { className: "space-y-1 pt-2 border-t border-white/[0.08]", children: [
                !B && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => q((V) => !V),
                    className: "w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer",
                    children: [
                      /* @__PURE__ */ e("span", { children: "POS Counter" }),
                      /* @__PURE__ */ e(Fe, { className: `w-3.5 h-3.5 transition-transform ${M ? "" : "-rotate-90"}` })
                    ]
                  }
                ),
                (M || B) && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: [
                  ...H.pos !== !1 ? [{ id: "POS", label: p ? "1. Dine-In Tables & POS" : "1. Fast POS Billing & Cart", icon: ze }] : [],
                  ...ce && H.patientsLedger !== !1 ? [{ id: "PATIENTS_LEDGER", label: "2. Patient Sessions & Ledger", icon: nt }] : [],
                  ...H.inventory !== !1 ? [{ id: "STOCK_ENTRY", label: p ? "3. Menu Items & Ingredients" : j ? "3. Medicines & Formulations" : "3. Stock Entry & Barcodes", icon: bn }] : [],
                  { id: "RECENT_SALES", label: p ? "4. Completed Orders & Bills" : "4. Completed Invoices", icon: Ye }
                ].map((V) => {
                  const X = V.icon, Y = g === V.id;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => L(V.id),
                      className: `w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${Y ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                      title: V.label,
                      children: [
                        /* @__PURE__ */ e(X, { className: "w-3.5 h-3.5 shrink-0" }),
                        !B && /* @__PURE__ */ e("span", { className: "truncate", children: V.label })
                      ]
                    },
                    V.id
                  );
                }) })
              ] })
            ] })
          )
        }
      ),
      /* @__PURE__ */ e("div", { className: "p-3 border-t border-white/[0.08] shrink-0", children: B ? /* @__PURE__ */ e(
        "a",
        {
          href: "https://wa.me/923131094557",
          target: "_blank",
          rel: "noreferrer",
          className: "w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-indigo-300 flex items-center justify-center mx-auto",
          title: "Technical Support",
          children: /* @__PURE__ */ e(Nt, { className: "w-4 h-4" })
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
              /* @__PURE__ */ e(Nt, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Help" })
            ]
          }
        )
      ] }) })
    ] });
  };
  return /* @__PURE__ */ t(he, { children: [
    /* @__PURE__ */ e(
      "aside",
      {
        className: `${a ? "w-[72px]" : "w-[264px]"} dn-ent-sidebar h-screen sticky top-0 hidden md:flex flex-col transition-all duration-200 select-none z-40 shrink-0`,
        children: Pe(!1)
      }
    ),
    s && /* @__PURE__ */ t("div", { className: "fixed inset-0 z-[60] md:hidden flex", children: [
      /* @__PURE__ */ e(
        "div",
        {
          className: "fixed inset-0 bg-slate-950/60 backdrop-blur-[1px]",
          onClick: r
        }
      ),
      /* @__PURE__ */ e("aside", { className: "relative w-[280px] max-w-[85vw] dn-ent-sidebar h-full flex flex-col z-10 shadow-2xl", children: Pe(!0) })
    ] })
  ] });
}
function Vn({
  sidebarCollapsed: a,
  onToggleSidebar: n,
  onOpenMobileSidebar: s,
  activeRole: r,
  onSelectRole: o,
  canViewClinicAdmin: i,
  canViewSuperAdmin: m,
  currentTenant: f,
  allTenants: l = [],
  platformBrand: N,
  loggedInUser: y,
  isOnline: A = !0,
  offlineQueueCount: c = 0,
  onSyncOffline: g,
  pendingDiscountsCount: L = 0,
  pendingClinicResetCount: R = 0,
  pendingSuperResetCount: d = 0,
  saasNotifications: k = [],
  saasUnreadCount: u = 0,
  liveSocketToast: E,
  onDismissToast: C,
  theme: D = "light",
  themePreference: S = "light",
  onSetTheme: O,
  onToggleTheme: x,
  onOpenProfileModal: v,
  onOpenBilling: P,
  onOpenMobileScannerModal: h,
  onOpenInstallModal: I,
  onLogout: M,
  currentSectionTitle: q,
  activeSuperAdminPage: ge = "overview",
  onSelectSuperAdminPage: se,
  onSelectTenant: de,
  saasCustomers: le = []
}) {
  const [ce, p] = b(!1), [j, ee] = b(!1), [w, U] = b(!1), [H, me] = b(""), [ie, Pe] = b(null), re = Ve(null), B = Ve(null), V = Ve(null), X = r === "SUPER_ADMIN" && m;
  ne(() => {
    const F = (W) => {
      W?.detail && Pe(W.detail);
    };
    return window.addEventListener("dn-ent-telemetry-updated", F), () => window.removeEventListener("dn-ent-telemetry-updated", F);
  }, []), ne(() => {
    const F = (oe) => {
      re.current && !re.current.contains(oe.target) && p(!1), B.current && !B.current.contains(oe.target) && ee(!1), V.current && !V.current.contains(oe.target) && U(!1);
    }, W = (oe) => {
      (oe.ctrlKey || oe.metaKey) && oe.key.toLowerCase() === "k" ? X && (oe.preventDefault(), U(!0)) : oe.key === "Escape" && (p(!1), ee(!1), U(!1));
    };
    return document.addEventListener("mousedown", F), document.addEventListener("keydown", W), () => {
      document.removeEventListener("mousedown", F), document.removeEventListener("keydown", W);
    };
  }, [X]);
  const Y = X ? Ot(ge) : [
    f?.name || y?.tenantName || "Workspace",
    r === "CLINIC_ADMIN" ? q || "Store Admin" : `POS · ${q || "Counter"}`
  ], ve = ie?.notifications && ie.notifications.length ? ie.notifications : k, Le = Number(ie ? ie.unreadCount ?? ie.commercialMetrics?.unreadNotifications ?? 0 : u || 0), Ae = Number(ie ? ie.pendingResetCount ?? d ?? 0 : d || 0), Re = ie?.customers && ie.customers.length ? ie.customers : le, J = X ? Le + Ae : Number(L || 0) + Number(R || 0) + (f?.subscription?.state === "GRACE_PERIOD" ? 1 : 0), ye = X ? js(H, l, Re) : [];
  return /* @__PURE__ */ e("header", { className: "h-16 dn-ent-header sticky top-0 z-30 px-3 sm:px-6 transition-colors", children: /* @__PURE__ */ t("div", { className: "h-full max-w-[1680px] mx-auto flex items-center justify-between gap-3", children: [
    /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => {
            typeof window < "u" && window.innerWidth < 768 && s ? s() : n && n();
          },
          className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0 transition",
          title: a ? "Open / expand sidebar" : "Toggle sidebar",
          "aria-label": "Toggle navigation",
          children: /* @__PURE__ */ e(Mn, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ t("nav", { "aria-label": "Breadcrumb", className: "min-w-0 flex items-center gap-1.5 text-xs sm:text-sm", children: [
        Y.map((F, W) => {
          const oe = W === Y.length - 1;
          return /* @__PURE__ */ t(Zs.Fragment, { children: [
            W > 0 && /* @__PURE__ */ e(st, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0 hidden sm:inline" }),
            /* @__PURE__ */ e(
              "span",
              {
                className: oe ? "dn-ent-heading font-semibold text-slate-900 dark:text-slate-50 truncate" : "dn-ent-secondary text-slate-600 dark:text-slate-300 font-medium truncate hidden sm:inline",
                children: F
              }
            )
          ] }, W);
        }),
        !X && /* @__PURE__ */ e("span", { className: "hidden md:inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 ml-1 shrink-0", children: Fs(f) })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
      !X && /* @__PURE__ */ t(he, { children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: `hidden sm:flex px-2.5 py-1 rounded-full text-[11px] font-semibold items-center gap-1.5 border ${A ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800" : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800"}`,
            children: [
              A ? /* @__PURE__ */ e(zn, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ e(On, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { className: "text-[10px]", children: A ? "Online" : "Offline" })
            ]
          }
        ),
        c > 0 && A && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: g,
            className: "px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ e(dt, { className: "w-3 h-3 animate-spin" }),
              /* @__PURE__ */ t("span", { children: [
                "Sync (",
                c,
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
              onClick: () => o("STAFF"),
              className: `px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${r === "STAFF" ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-600 dark:text-slate-400"}`,
              children: [
                /* @__PURE__ */ e(Dt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "POS" })
              ]
            }
          ),
          i && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => o("CLINIC_ADMIN"),
              className: `px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${r === "CLINIC_ADMIN" ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-600 dark:text-slate-400"}`,
              children: [
                /* @__PURE__ */ e(Oe, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Admin" })
              ]
            }
          )
        ] })
      ] }),
      X && /* @__PURE__ */ t("div", { className: "relative", ref: V, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => U((F) => !F),
            className: "flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 text-xs text-slate-600 dark:text-slate-300 cursor-pointer transition",
            title: "Global Search (Ctrl+K)",
            "aria-label": "Global Search",
            children: [
              /* @__PURE__ */ e(Ct, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400" }),
              /* @__PURE__ */ e("span", { className: "hidden md:inline font-medium", children: "Search workspace..." }),
              /* @__PURE__ */ e("kbd", { className: "hidden lg:inline px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-slate-600 dark:text-slate-300", children: "⌘K" })
            ]
          }
        ),
        w && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl z-50 overflow-hidden", children: [
          /* @__PURE__ */ t("div", { className: "p-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2", children: [
            /* @__PURE__ */ e(Ct, { className: "w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" }),
            /* @__PURE__ */ e(
              "input",
              {
                autoFocus: !0,
                type: "text",
                value: H,
                onChange: (F) => me(F.target.value),
                placeholder: "Jump to page, business, or customer...",
                className: "w-full text-xs bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400"
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "max-h-72 overflow-y-auto p-1.5 space-y-0.5", children: ye.length === 0 ? /* @__PURE__ */ e("div", { className: "p-4 text-center text-xs text-slate-600 dark:text-slate-300", children: "No matching pages, businesses, or customers." }) : ye.map((F, W) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                U(!1), me(""), F.kind === "business" && F.tenant && de ? se && se("pos-all") : se && se(F.pageId);
              },
              className: "w-full px-3 py-2 rounded-lg text-left hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition flex items-center justify-between gap-2 cursor-pointer",
              children: [
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-slate-900 dark:text-white truncate", children: F.title }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate", children: F.subtitle })
                ] }),
                /* @__PURE__ */ e(st, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })
              ]
            },
            `${F.kind}_${F.id}_${W}`
          )) })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "relative", ref: B, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => ee((F) => !F),
            className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer relative transition",
            title: "Notifications",
            "aria-label": "Notification Center",
            children: [
              J > 0 ? /* @__PURE__ */ e(_t, { className: "w-4 h-4 text-indigo-600 dark:text-indigo-400" }) : /* @__PURE__ */ e(At, { className: "w-4 h-4" }),
              J > 0 && /* @__PURE__ */ e("span", { className: "absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center", children: J > 99 ? "99+" : J })
            ]
          }
        ),
        j && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl py-2.5 z-50", children: [
          /* @__PURE__ */ t("div", { className: "px-4 pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between", children: [
            /* @__PURE__ */ t("span", { className: "font-semibold text-xs text-slate-900 dark:text-white", children: [
              "Notifications (",
              J,
              " unread)"
            ] }),
            X && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => {
                  ee(!1), se && se("platform-support-notifications");
                },
                className: "text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
                children: "Open Center →"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "max-h-72 overflow-y-auto px-2 py-2 space-y-1.5 text-xs", children: [
            E && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-start gap-2", children: [
              /* @__PURE__ */ e(Be, { className: "w-4 h-4 text-indigo-600 shrink-0 mt-0.5" }),
              /* @__PURE__ */ e("div", { className: "flex-1 text-slate-700 dark:text-slate-300", children: E }),
              C && /* @__PURE__ */ e("button", { type: "button", onClick: C, className: "text-slate-400 hover:text-slate-600", children: "×" })
            ] }),
            X && d > 0 && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  ee(!1), se && se("platform-support-notifications");
                },
                className: "w-full text-left p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-start gap-2 cursor-pointer",
                children: [
                  /* @__PURE__ */ e(Cs, { className: "w-4 h-4 text-rose-600 shrink-0 mt-0.5" }),
                  /* @__PURE__ */ t("div", { children: [
                    /* @__PURE__ */ t("div", { className: "font-semibold text-rose-800 dark:text-rose-200", children: [
                      d,
                      " Account Recovery Request",
                      d > 1 ? "s" : ""
                    ] }),
                    /* @__PURE__ */ e("div", { className: "text-[11px] text-rose-700 dark:text-rose-300", children: "Review pending POS/HMS password resets." })
                  ] })
                ]
              }
            ),
            X && (ve || []).slice(0, 4).map((F) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  ee(!1), se && se("platform-support-notifications");
                },
                className: "w-full text-left p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 border border-slate-100 dark:border-slate-800 cursor-pointer",
                children: [
                  /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-100 truncate", children: F.title }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300 truncate mt-0.5", children: F.message })
                ]
              },
              F.id
            )),
            !X && L > 0 && /* @__PURE__ */ e(
              "div",
              {
                onClick: () => {
                  o("CLINIC_ADMIN"), ee(!1);
                },
                className: "p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 cursor-pointer",
                children: /* @__PURE__ */ t("div", { className: "font-semibold text-amber-900 dark:text-amber-200", children: [
                  L,
                  " Pending Discount Request(s)"
                ] })
              }
            ),
            J === 0 && !E && (ve || []).length === 0 && /* @__PURE__ */ t("div", { className: "py-5 text-center text-slate-400 text-xs", children: [
              /* @__PURE__ */ e(Te, { className: "w-5 h-5 mx-auto mb-1 text-emerald-500" }),
              "All caught up"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: x,
          className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer transition",
          title: `Switch to ${D === "dark" ? "Light" : "Dark"} Mode`,
          "aria-label": "Toggle theme",
          children: D === "dark" ? /* @__PURE__ */ e(jt, { className: "w-4 h-4 text-amber-400" }) : /* @__PURE__ */ e(Bt, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ t("div", { className: "relative", ref: re, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => p((F) => !F),
            className: "flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer transition",
            "aria-label": "User profile and workspace menu",
            children: [
              /* @__PURE__ */ e("div", { className: "w-7 h-7 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center overflow-hidden shrink-0", children: N?.logoUrl && m ? /* @__PURE__ */ e("img", { src: N.logoUrl, alt: "Brand", className: "w-full h-full object-contain bg-white p-0.5" }) : (y?.name || "UA").slice(0, 2).toUpperCase() }),
              /* @__PURE__ */ t("div", { className: "hidden md:block text-left leading-tight", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[120px]", children: y?.name || "Super Admin" }),
                /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[120px]", children: y?.role === "SUPER_ADMIN" ? "Platform Owner" : y?.role === "CLINIC_ADMIN" ? "Store Admin" : "POS Counter" })
              ] }),
              /* @__PURE__ */ e(Fe, { className: "w-3.5 h-3.5 text-slate-400 hidden sm:block" })
            ]
          }
        ),
        ce && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-72 dn-ent-card shadow-xl py-2.5 z-50 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "px-4 pb-2.5 border-b border-slate-200 dark:border-slate-800", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-sm text-slate-900 dark:text-white truncate", children: y?.name || "Platform Owner" }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5", children: [
              "@",
              y?.username || "superadmin",
              " • ",
              y?.role || r
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "px-3 py-2 border-b border-slate-200 dark:border-slate-800", children: [
            /* @__PURE__ */ e("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5", children: "Authorized Workspace" }),
            /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              m && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    p(!1), o("SUPER_ADMIN");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${r === "SUPER_ADMIN" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(It, { className: "w-3.5 h-3.5 text-indigo-600" }),
                      "Super Admin HQ"
                    ] }),
                    r === "SUPER_ADMIN" && /* @__PURE__ */ e(Te, { className: "w-3.5 h-3.5" })
                  ]
                }
              ),
              i && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    p(!1), o("CLINIC_ADMIN");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${r === "CLINIC_ADMIN" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Oe, { className: "w-3.5 h-3.5 text-slate-500" }),
                      "Store / Clinic Admin"
                    ] }),
                    r === "CLINIC_ADMIN" && /* @__PURE__ */ e(Te, { className: "w-3.5 h-3.5" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    p(!1), o("STAFF");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${r === "STAFF" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(ze, { className: "w-3.5 h-3.5 text-slate-500" }),
                      "Cashier / POS Counter"
                    ] }),
                    r === "STAFF" && /* @__PURE__ */ e(Te, { className: "w-3.5 h-3.5" })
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
                  p(!1), v && v();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e($n, { className: "w-3.5 h-3.5 text-indigo-500" }),
                  /* @__PURE__ */ e("span", { children: "Account & Branding" })
                ]
              }
            ),
            I && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  p(!1), I();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(qe, { className: "w-3.5 h-3.5 text-indigo-500" }),
                  /* @__PURE__ */ e("span", { children: "Install Desktop / Mobile App" })
                ]
              }
            ),
            !X && i && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  p(!1), P && P();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5 text-emerald-500" }),
                  /* @__PURE__ */ e("span", { children: "Subscription & Billing" })
                ]
              }
            ),
            !X && h && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  p(!1), h();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Tn, { className: "w-3.5 h-3.5 text-violet-500" }),
                  /* @__PURE__ */ e("span", { children: "Pair Barcode Scanner" })
                ]
              }
            ),
            O && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1 p-1 mt-1 rounded-lg bg-slate-100 dark:bg-slate-800", children: [
              { id: "light", label: "Light", Ic: jt },
              { id: "dark", label: "Dark", Ic: Bt },
              { id: "system", label: "Auto", Ic: Sn }
            ].map(({ id: F, label: W, Ic: oe }) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => O(F),
                className: `py-1 rounded-md text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer ${S === F ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"}`,
                children: [
                  /* @__PURE__ */ e(oe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: W })
                ]
              },
              F
            )) })
          ] }),
          /* @__PURE__ */ e("div", { className: "pt-1.5 px-2 border-t border-slate-200 dark:border-slate-800", children: /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                p(!1), M && M();
              },
              className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer font-semibold",
              children: [
                /* @__PURE__ */ e(ja, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Sign Out" })
              ]
            }
          ) })
        ] })
      ] })
    ] })
  ] }) });
}
function ae({ title: a, subtitle: n, category: s, badge: r, actions: o }) {
  return /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800", children: [
    /* @__PURE__ */ t("div", { className: "min-w-0", children: [
      s && /* @__PURE__ */ e("div", { className: "text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-0.5", children: s }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
        /* @__PURE__ */ e("h1", { className: "dn-ent-heading text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate", children: a }),
        r
      ] }),
      n && /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed", children: n })
    ] }),
    o && /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: o })
  ] });
}
function $({ children: a, tone: n = "neutral" }) {
  const s = {
    neutral: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
    amber: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
    rose: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
  };
  return /* @__PURE__ */ e("span", { className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${s[n] || s.neutral}`, children: a });
}
function K({
  label: a,
  value: n,
  subtext: s,
  icon: r,
  badge: o,
  tone: i = "indigo",
  active: m = !1,
  onClick: f
}) {
  const l = {
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
    rose: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400",
    slate: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
  }[i] || "bg-indigo-50 text-indigo-600";
  return /* @__PURE__ */ t(
    f ? "button" : "div",
    {
      type: f ? "button" : void 0,
      onClick: f,
      className: `dn-ent-card ${f ? "dn-ent-card-hover cursor-pointer text-left w-full" : ""} ${m ? "ring-2 ring-indigo-600 border-indigo-500" : ""} p-4 flex flex-col justify-between transition`,
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ e("span", { className: "dn-ent-secondary text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug", children: a }),
          r && /* @__PURE__ */ e("span", { className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${l}`, children: /* @__PURE__ */ e(r, { className: "w-3.5 h-3.5" }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "mt-2.5 flex items-baseline justify-between gap-2 flex-wrap", children: [
          /* @__PURE__ */ e("span", { className: "dn-ent-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 dn-ent-tabular", children: n }),
          o
        ] }),
        s && /* @__PURE__ */ e("div", { className: "dn-ent-muted mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 truncate", children: s })
      ]
    }
  );
}
function Gn({ value: a, onChange: n, placeholder: s = "Search...", className: r = "" }) {
  return /* @__PURE__ */ t("div", { className: `relative ${r}`, children: [
    /* @__PURE__ */ e(Ct, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
    /* @__PURE__ */ e(
      "input",
      {
        type: "text",
        value: a,
        onChange: (o) => n(o.target.value),
        placeholder: s,
        className: "w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
      }
    )
  ] });
}
function bt({ search: a, onSearchChange: n, searchPlaceholder: s, filters: r = [], rightActions: o }) {
  return /* @__PURE__ */ t("div", { className: "dn-ent-card p-3 flex flex-wrap items-center justify-between gap-2.5", children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2 flex-1 min-w-[200px]", children: [
      typeof n == "function" && /* @__PURE__ */ e(
        Gn,
        {
          value: a || "",
          onChange: n,
          placeholder: s || "Search records...",
          className: "w-full sm:w-64"
        }
      ),
      r
    ] }),
    o && /* @__PURE__ */ e("div", { className: "flex items-center gap-2 shrink-0", children: o })
  ] });
}
function qn({ page: a, pageSize: n, total: s, onPageChange: r }) {
  const o = Math.max(1, Math.ceil(s / n));
  if (s <= n) return null;
  const i = (a - 1) * n + 1, m = Math.min(s, a * n);
  return /* @__PURE__ */ t("div", { className: "flex items-center justify-between px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300", children: [
    /* @__PURE__ */ t("span", { className: "dn-ent-tabular", children: [
      "Showing ",
      i,
      "–",
      m,
      " of ",
      s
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
            /* @__PURE__ */ e(da, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ e("span", { children: "Prev" })
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "px-2 font-medium dn-ent-tabular", children: [
        a,
        " / ",
        o
      ] }),
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          disabled: a >= o,
          onClick: () => r(a + 1),
          className: "px-2.5 py-1 rounded-md dn-ent-btn-secondary disabled:opacity-40 cursor-pointer flex items-center gap-1",
          children: [
            /* @__PURE__ */ e("span", { children: "Next" }),
            /* @__PURE__ */ e(st, { className: "w-3.5 h-3.5" })
          ]
        }
      )
    ] })
  ] });
}
function be({
  columns: a = [],
  rows: n = [],
  rowKey: s,
  emptyTitle: r = "No matching records",
  emptyDescription: o = "Adjust your search or filters to view results.",
  page: i = 1,
  pageSize: m = 12,
  onPageChange: f
}) {
  const l = f ? n.slice((i - 1) * m, i * m) : n;
  return !n || n.length === 0 ? /* @__PURE__ */ t("div", { className: "dn-ent-card p-8 text-center", children: [
    /* @__PURE__ */ e(La, { className: "w-7 h-7 mx-auto text-slate-500 dark:text-slate-400 mb-2" }),
    /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: r }),
    /* @__PURE__ */ e("div", { className: "text-xs text-slate-600 dark:text-slate-300 mt-1", children: o })
  ] }) : /* @__PURE__ */ t("div", { className: "dn-ent-table-wrap", children: [
    /* @__PURE__ */ t("table", { className: "dn-ent-table", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: a.map((N) => /* @__PURE__ */ e("th", { className: N.thClassName || "", children: N.header }, N.key)) }) }),
      /* @__PURE__ */ e("tbody", { children: l.map((N, y) => /* @__PURE__ */ e("tr", { children: a.map((A) => /* @__PURE__ */ e("td", { className: A.tdClassName || "", children: A.render ? A.render(N, y) : N[A.key] }, A.key)) }, s ? s(N, y) : y)) })
    ] }),
    f && /* @__PURE__ */ e(qn, { page: i, pageSize: m, total: n.length, onPageChange: f })
  ] });
}
function Ke({ open: a, onClose: n, title: s, subtitle: r, children: o, footer: i }) {
  return a ? /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]", children: [
    /* @__PURE__ */ e("div", { className: "flex-1", onClick: n }),
    /* @__PURE__ */ t("aside", { className: "w-full max-w-xl bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full flex flex-col shadow-xl", children: [
      /* @__PURE__ */ t("div", { className: "px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { className: "min-w-0", children: [
          /* @__PURE__ */ e("h3", { className: "dn-ent-heading text-base font-bold text-slate-900 dark:text-slate-50 truncate", children: s }),
          r && /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate", children: r })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: n,
            className: "p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
            "aria-label": "Close drawer",
            children: /* @__PURE__ */ e(zs, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: o }),
      i && /* @__PURE__ */ e("div", { className: "px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-end gap-2", children: i })
    ] })
  ] }) : null;
}
function zt({
  open: a,
  onClose: n,
  onConfirm: s,
  title: r,
  message: o,
  confirmLabel: i = "Confirm",
  tone: m = "rose",
  busy: f = !1
}) {
  return a ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[1px] flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "dn-ent-card max-w-md w-full p-5 space-y-4 shadow-xl", children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${m === "rose" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400" : "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"}`,
          children: /* @__PURE__ */ e(ua, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ t("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-900 dark:text-white", children: r }),
        /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed", children: o })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-2 pt-1", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: n,
          className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          disabled: f,
          onClick: s,
          className: `px-3.5 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer disabled:opacity-50 ${m === "rose" ? "bg-rose-600 hover:bg-rose-700" : "bg-indigo-600 hover:bg-indigo-700"}`,
          children: f ? "Working..." : i
        }
      )
    ] })
  ] }) }) : null;
}
function St({ kind: a = "empty", title: n, description: s, onRetry: r }) {
  return /* @__PURE__ */ t("div", { className: "dn-ent-card p-8 text-center", children: [
    a === "loading" ? /* @__PURE__ */ e(An, { className: "w-6 h-6 mx-auto text-indigo-600 animate-spin mb-2" }) : a === "error" ? /* @__PURE__ */ e(ua, { className: "w-6 h-6 mx-auto text-rose-500 mb-2" }) : /* @__PURE__ */ e(La, { className: "w-6 h-6 mx-auto text-slate-400 mb-2" }),
    /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: n }),
    s && /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-300 mt-1", children: s }),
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
function Yn({
  safeTenants: a = [],
  saasOverview: n = null,
  novaDashboard: s = null,
  pendingResetCount: r = 0,
  onNavigate: o,
  onRefreshAll: i,
  loadingSaas: m = !1
}) {
  const f = a.filter((h) => (h?.subscription?.state || "ACTIVE") === "ACTIVE"), l = a.filter((h) => String(h?.planType || "").toUpperCase().includes("TRIAL")), N = a.filter((h) => (h?.subscription?.state || "ACTIVE") === "ACTIVE" && !String(h?.planType || "").toUpperCase().includes("TRIAL")), y = a.filter((h) => ["LOCKED", "GRACE_PERIOD", "SUSPENDED"].includes(String(h?.subscription?.state || "").toUpperCase())), A = N.reduce((h, I) => h + Number(I?.monthlyFee || 0), 0), c = n?.commercialMetrics || {}, g = Array.isArray(n?.recentPurchases) ? n.recentPurchases : [], L = Array.isArray(n?.recentNotifications) ? n.recentNotifications : [], R = a.length + Number(c.totalCustomers || 0), d = f.length + Number(c.activePaidCustomers || 0) + Number(c.freeTrialCustomers || 0), k = N.length + Number(c.activePaidCustomers || 0), u = l.length + Number(c.freeTrialCustomers || 0), E = y.length + Number(c.expiredSubscriptions || 0) + Number(c.cancelledSubscriptions || 0), C = Number(c.unreadNotifications || 0) + Number(c.pendingPaymentsCount || 0) + Number(r || 0), D = Array.isArray(c.chartSeries) ? c.chartSeries : [], S = Math.max(10, ...D.map((h) => Number(h.revenueUsd || 0))), O = {
    RESTAURANT: a.filter((h) => h.vertical === "RESTAURANT").length,
    CLINIC_HMS: a.filter((h) => h.vertical === "CLINIC_HMS").length,
    PHARMACY: a.filter((h) => h.vertical === "PHARMACY").length,
    RETAIL_MART: a.filter((h) => !["RESTAURANT", "CLINIC_HMS", "PHARMACY"].includes(h.vertical)).length
  }, x = s?.settings?.connectionHealth || {}, v = x.status || "unknown", P = x.model || s?.settings?.routineModel || "gemini-3.5-flash-lite";
  return /* @__PURE__ */ t("div", { className: "space-y-6", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Overview",
        title: "Platform Overview",
        subtitle: "Executive health across Cloud POS/HMS tenants, Commercial AI SaaS subscriptions and NOVA AI.",
        badge: /* @__PURE__ */ e($, { tone: "emerald", children: "Production Live" }),
        actions: /* @__PURE__ */ t(he, { children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => o("software-preview"),
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(Rt, { className: "w-3.5 h-3.5 text-indigo-600" }),
                /* @__PURE__ */ e("span", { children: "Software Preview" })
              ]
            }
          ),
          i && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: i,
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer",
              children: m ? "Refreshing..." : "Refresh Metrics"
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(
        K,
        {
          label: "Total Registered Businesses",
          value: R,
          subtext: `${a.length} POS/HMS stores · ${Number(c.totalCustomers || 0)} AI SaaS orgs`,
          icon: Mt,
          tone: "indigo",
          onClick: () => o("pos-all")
        }
      ),
      /* @__PURE__ */ e(
        K,
        {
          label: "Active Customers",
          value: d,
          subtext: `${f.length} active POS · ${Number(c.activePaidCustomers || 0) + Number(c.freeTrialCustomers || 0)} active AI SaaS`,
          icon: ut,
          tone: "emerald",
          onClick: () => o("saas-customers")
        }
      ),
      /* @__PURE__ */ e(
        K,
        {
          label: "Paid Subscriptions",
          value: k,
          subtext: `${N.length} POS paid · ${Number(c.activePaidCustomers || 0)} AI SaaS paid`,
          icon: Qe,
          tone: "indigo",
          onClick: () => o("saas-subscriptions")
        }
      ),
      /* @__PURE__ */ e(
        K,
        {
          label: "Monthly Recurring Revenue",
          value: `$${Number(c.mrrUsd || 0).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          subtext: `AI SaaS USD · POS/HMS: Rs. ${A.toLocaleString()}/mo`,
          icon: ws,
          tone: "emerald",
          badge: /* @__PURE__ */ e($, { tone: "indigo", children: "USD + PKR split" }),
          onClick: () => o("finance-revenue")
        }
      ),
      /* @__PURE__ */ e(
        K,
        {
          label: "Collected Revenue (AI SaaS)",
          value: `$${Number(c.collectedRevenueUsd || 0).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          subtext: `Sandbox excluded ($${Number(c.sandboxVolumeUsd || 0).toFixed(2)} sim)`,
          icon: wn,
          tone: "emerald",
          onClick: () => o("finance-purchases")
        }
      ),
      /* @__PURE__ */ e(
        K,
        {
          label: "Free Trials",
          value: u,
          subtext: `${l.length} POS 3-day · ${Number(c.freeTrialCustomers || 0)} AI SaaS trials`,
          icon: vn,
          tone: "amber",
          onClick: () => o("saas-subscriptions")
        }
      ),
      /* @__PURE__ */ e(
        K,
        {
          label: "Suspended / Expired Accounts",
          value: E,
          subtext: `${y.length} POS grace/locked · ${Number(c.expiredSubscriptions || 0)} SaaS expired`,
          icon: Et,
          tone: "rose",
          onClick: () => o("saas-subscriptions", { filter: "expired" })
        }
      ),
      /* @__PURE__ */ e(
        K,
        {
          label: "Important System Alerts",
          value: C,
          subtext: `${r} resets · ${Number(c.pendingPaymentsCount || 0)} pending claims · ${Number(c.unreadNotifications || 0)} alerts`,
          icon: _t,
          tone: C > 0 ? "rose" : "slate",
          onClick: () => o("platform-support-notifications")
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
              onClick: () => o("finance-revenue"),
              className: "text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
              children: "Full Report →"
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "mt-4", children: D.length === 0 ? /* @__PURE__ */ e("div", { className: "h-36 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs text-slate-600 dark:text-slate-300", children: "No verified paid AI SaaS revenue recorded yet in active date window." }) : /* @__PURE__ */ t("div", { className: "space-y-2", children: [
          /* @__PURE__ */ e("div", { className: "h-36 flex items-end gap-3 pt-3 border-b border-slate-200 dark:border-slate-800 pb-2", children: D.slice(-12).map((h) => {
            const I = Math.max(8, Math.round(Number(h.revenueUsd || 0) / S * 100));
            return /* @__PURE__ */ t("div", { className: "flex-1 max-w-[44px] flex flex-col items-center gap-1 group", title: `${h.date}: $${Number(h.revenueUsd || 0).toFixed(2)}`, children: [
              /* @__PURE__ */ e("div", { className: "w-full bg-slate-100 dark:bg-slate-800 rounded-t-md h-28 flex items-end overflow-hidden", children: /* @__PURE__ */ e(
                "div",
                {
                  className: "w-full bg-[#5145E5] rounded-t-md transition-all",
                  style: { height: `${I}%` }
                }
              ) }),
              /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400 truncate max-w-full", children: String(h.date || "").slice(5) })
            ] }, h.date);
          }) }),
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300", children: [
            /* @__PURE__ */ t("span", { children: [
              "MRR: ",
              /* @__PURE__ */ t("strong", { className: "text-slate-800 dark:text-white dn-ent-tabular", children: [
                "$",
                Number(c.mrrUsd || 0).toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ t("span", { children: [
              "Gross Contribution: ",
              /* @__PURE__ */ t("strong", { className: "text-emerald-600 dark:text-emerald-400 dn-ent-tabular", children: [
                "$",
                Number(c.grossContributionUsd || 0).toFixed(2)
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
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center", children: /* @__PURE__ */ e(ys, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t($, { tone: "neutral", children: [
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
                onClick: () => o("pos-all"),
                className: "w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between",
                children: [
                  /* @__PURE__ */ e("span", { children: "Open POS/HMS" }),
                  /* @__PURE__ */ e(vt, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center", children: /* @__PURE__ */ e(Be, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t($, { tone: "indigo", children: [
                  Number(c.verifiedInstallations || 0),
                  " Installs"
                ] })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white mt-3", children: "NOVA AI for Business" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1", children: [
                Number(c.totalCustomers || 0),
                " orgs · ",
                Number(c.totalAssistants || 0),
                " assistants · Controlled Beta"
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200 dn-ent-tabular", children: [
                "$",
                Number(c.mrrUsd || 0).toFixed(2),
                " ",
                /* @__PURE__ */ e("span", { className: "text-[10px] font-normal text-slate-500", children: "USD MRR" })
              ] })
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => o("saas-overview"),
                className: "w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between",
                children: [
                  /* @__PURE__ */ e("span", { children: "Open AI SaaS" }),
                  /* @__PURE__ */ e(vt, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center", children: /* @__PURE__ */ e(xa, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ e($, { tone: v === "connected" ? "emerald" : "amber", children: v === "connected" ? "Connected" : "Ready" })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white mt-3", children: "NOVA AI Intelligence" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate", children: [
                "Model: ",
                P,
                " ",
                x.latencyMs ? `(${x.latencyMs}ms)` : ""
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1", children: [
                /* @__PURE__ */ e($s, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Action Registry & Copilot" })
              ] })
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => o("nova-overview"),
                className: "w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between",
                children: [
                  /* @__PURE__ */ e("span", { children: "Open Intelligence" }),
                  /* @__PURE__ */ e(vt, { className: "w-3.5 h-3.5" })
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
              onClick: () => o("finance-purchases"),
              className: "text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
              children: "View All →"
            }
          )
        ] }),
        g.length === 0 ? /* @__PURE__ */ e(
          St,
          {
            kind: "empty",
            title: "No verified purchases yet",
            description: "Verified paid transactions from Manual Payment approvals or live webhooks will appear here."
          }
        ) : /* @__PURE__ */ e("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: g.slice(0, 5).map((h) => /* @__PURE__ */ t("div", { className: "py-2.5 flex items-center justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-slate-800 dark:text-slate-100 truncate", children: h.organizationName || h.org_name || h.organization_id }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate", children: [
              h.plan_id,
              " · ",
              h.payment_method || h.provider,
              " · ",
              String(h.created_at || "").slice(0, 10)
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ t("div", { className: "font-bold text-slate-900 dark:text-white dn-ent-tabular", children: [
              "$",
              (h.amount_usd !== void 0 ? Number(h.amount_usd) : Number(h.amount_cents || 0) / 100).toFixed(2)
            ] }),
            /* @__PURE__ */ e($, { tone: h.status === "paid" || h.status === "manual_verified" ? "emerald" : "amber", children: h.status })
          ] })
        ] }, h.id)) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Recent Platform Activity" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => o("platform-support-notifications"),
              className: "text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
              children: "Notification Center →"
            }
          )
        ] }),
        L.length === 0 ? /* @__PURE__ */ e(
          St,
          {
            kind: "empty",
            title: "No recent commercial activity",
            description: "Customer registrations, trials, purchases and system alerts appear here as events occur."
          }
        ) : /* @__PURE__ */ e("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: L.slice(0, 5).map((h) => /* @__PURE__ */ t("div", { className: "py-2.5 flex items-start justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-slate-800 dark:text-slate-100 truncate", children: h.title }),
            /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5", children: h.message })
          ] }),
          /* @__PURE__ */ e($, { tone: h.is_read ? "neutral" : "indigo", children: h.is_read ? "Read" : "New" })
        ] }, h.id)) })
      ] })
    ] })
  ] });
}
const at = [
  {
    key: "RESTAURANT",
    label: "Restaurant POS & KOT",
    short: "Restaurant",
    description: "12 Dining tables, Takeaway/Delivery, Waiter assignment, Kitchen Order Tickets and menu recipes.",
    icon: Ps,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 6999
  },
  {
    key: "CLINIC_HMS",
    label: "Clinic & Hospital HMS",
    short: "Clinic HMS",
    description: "Patient visits, treatment packages, multi-session dues ledger, OPD workflow and pharmacy stock.",
    icon: Dt,
    modules: { pos: !0, inventory: !0, patientsLedger: !0 },
    monthlyPkr: 7999
  },
  {
    key: "PHARMACY",
    label: "Pharmacy POS",
    short: "Pharmacy",
    description: "Medicine formulations, expiry alerts, batch stock control and rapid barcode checkout.",
    icon: Ka,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 5999
  },
  {
    key: "RETAIL_MART",
    label: "Retail Mart POS",
    short: "Retail Mart",
    description: "Superstore barcode scanning, park/hold bills, cashback discounts, shifts and Z-reports.",
    icon: ls,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 4999
  }
];
function Wn({
  safeTenants: a = [],
  currentTenant: n,
  onSelectTenant: s,
  onSwitchWorkspaceRole: r,
  canViewSuperAdmin: o = !1
}) {
  const i = at.some((u) => u.key === n?.vertical) ? n.vertical : "RESTAURANT", [m, f] = b(i), [l, N] = b(
    () => n?.subdomain || a[0]?.subdomain || ""
  ), [y, A] = b("CLINIC_ADMIN"), [c, g] = b(""), L = pe(() => {
    const u = a.filter((E) => E.vertical === m);
    return u.length > 0 ? u : a;
  }, [a, m]), R = pe(() => a.find((u) => u.subdomain === l) || L[0] || n || null, [a, L, l, n]), d = at.find((u) => u.key === m) || at[0], k = () => {
    if (!o) {
      g("Unauthorized: Super Admin role required.");
      return;
    }
    try {
      localStorage.setItem("digitalsnova_active_sector", m);
      const u = new URL(window.location.href);
      u.searchParams.set("sector", m), R?.subdomain && u.searchParams.set("store", R.subdomain), window.history.replaceState(null, "", u.toString());
    } catch {
    }
    R?.subdomain && s && s(R.subdomain), r && r(y);
  };
  return /* @__PURE__ */ t("div", { className: "space-y-6", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · POS & HMS",
        title: "Software Preview Workspace",
        subtitle: "Test authorized client portals across industries, tenants and interface roles without cluttering global headers.",
        badge: /* @__PURE__ */ e($, { tone: "indigo", children: "Authorized Super Admin Preview" })
      }
    ),
    o ? /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("div", { className: "lg:col-span-7 dn-ent-card p-5 space-y-4", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "1. Select Software Industry" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: "Choose one of the 4 supported DigitalsNova POS & HMS verticals." })
        ] }),
        /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: at.map((u) => {
          const E = u.icon, C = m === u.key, D = a.filter((S) => S.vertical === u.key).length;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "data-preview-industry": u.key,
              onClick: () => {
                f(u.key);
                const S = a.find((O) => O.vertical === u.key);
                S?.subdomain && N(S.subdomain);
              },
              className: `p-4 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${C ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-[#5145E5]" : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900"}`,
              children: [
                /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: `w-9 h-9 rounded-lg flex items-center justify-center ${C ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`,
                      children: /* @__PURE__ */ e(E, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ t($, { tone: C ? "indigo" : "neutral", children: [
                    D,
                    " stores"
                  ] })
                ] }),
                /* @__PURE__ */ t("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: u.label }),
                  /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed", children: u.description })
                ] }),
                /* @__PURE__ */ t("div", { className: "text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 dn-ent-tabular", children: [
                  "Standard Tier: Rs. ",
                  u.monthlyPkr.toLocaleString(),
                  "/mo"
                ] })
              ]
            },
            u.key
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
              /* @__PURE__ */ e(Mt, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
              /* @__PURE__ */ e(
                "select",
                {
                  value: R?.subdomain || "",
                  onChange: (u) => N(u.target.value),
                  className: "w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white",
                  children: a.length === 0 ? /* @__PURE__ */ e("option", { value: "", children: "No registered businesses yet" }) : a.map((u) => /* @__PURE__ */ t("option", { value: u.subdomain, children: [
                    u.name,
                    " (",
                    u.subdomain,
                    ".digitalsnova.com · ",
                    u.vertical,
                    ")"
                  ] }, u.id || u.subdomain))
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
                  className: `p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${y === "CLINIC_ADMIN" ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"}`,
                  children: [
                    /* @__PURE__ */ e(Oe, { className: "w-4 h-4 shrink-0" }),
                    /* @__PURE__ */ t("div", { children: [
                      /* @__PURE__ */ e("div", { className: "text-xs font-semibold", children: "Store Admin" }),
                      /* @__PURE__ */ e("div", { className: `text-[11px] ${y === "CLINIC_ADMIN" ? "text-indigo-700 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300"}`, children: "Reports & Stock" })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => A("STAFF"),
                  className: `p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${y === "STAFF" ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"}`,
                  children: [
                    /* @__PURE__ */ e(ze, { className: "w-4 h-4 shrink-0" }),
                    /* @__PURE__ */ t("div", { children: [
                      /* @__PURE__ */ e("div", { className: "text-xs font-semibold", children: "POS Counter" }),
                      /* @__PURE__ */ e("div", { className: `text-[11px] ${y === "STAFF" ? "text-indigo-700 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300"}`, children: "Cashier Terminal" })
                    ] })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs", children: [
            /* @__PURE__ */ t("div", { className: "font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5", children: [
              /* @__PURE__ */ e(Je, { className: "w-3.5 h-3.5 text-emerald-500" }),
              /* @__PURE__ */ e("span", { children: "Preview Launch Summary" })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Industry: ",
              /* @__PURE__ */ e("strong", { children: d.label })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Tenant: ",
              /* @__PURE__ */ e("strong", { children: R?.name || "Active Workspace" })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Modules: POS ",
              d.modules.pos ? "On" : "Off",
              " · Inventory ",
              d.modules.inventory ? "On" : "Off",
              " · Patient Ledger ",
              d.modules.patientsLedger ? "On" : "Off"
            ] })
          ] }),
          c && /* @__PURE__ */ e("div", { className: "p-2.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium", children: c })
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            "data-action": "launch-software-preview",
            disabled: !R,
            onClick: k,
            className: "w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50",
            children: [
              /* @__PURE__ */ e(Rt, { className: "w-4 h-4" }),
              /* @__PURE__ */ e("span", { children: "Launch Selected Software" })
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ t("div", { className: "dn-ent-card p-6 flex items-center gap-3 text-rose-600", children: [
      /* @__PURE__ */ e(Lt, { className: "w-5 h-5" }),
      /* @__PURE__ */ e("span", { className: "text-sm font-semibold", children: "Super Admin session is required to launch cross-tenant previews." })
    ] })
  ] });
}
function Kn({
  saasNotifications: a = [],
  saasUnreadCount: n = 0,
  passwordResetRequests: s = [],
  onResolvePasswordReset: r,
  onMarkSaasNotificationRead: o,
  onMarkAllSaasRead: i,
  onRefreshSaas: m,
  onOpenSaaSSupportModule: f
}) {
  const [l, N] = b("ALL"), [y, A] = b(""), [c, g] = b(() => {
    try {
      return JSON.parse(localStorage.getItem("dn_sa_read_notif_ids") || "[]");
    } catch {
      return [];
    }
  }), [L, R] = b({}), [d, k] = b([]), [u, E] = b(!1), C = async () => {
    E(!0);
    try {
      const h = localStorage.getItem("dn_nova_auth_token") || "", M = await (await fetch("/api/nova-saas.php?action=sa_support_list", {
        headers: h ? { Authorization: `Bearer ${h}` } : {},
        credentials: "include"
      })).json();
      M?.ok && Array.isArray(M.tickets) && k(M.tickets);
    } catch {
    }
    E(!1);
  };
  ne(() => {
    C();
  }, []);
  const D = (h) => {
    const I = Array.from(/* @__PURE__ */ new Set([...c, h]));
    g(I);
    try {
      localStorage.setItem("dn_sa_read_notif_ids", JSON.stringify(I));
    } catch {
    }
  }, S = pe(() => {
    const h = [];
    return (a || []).forEach((I) => {
      const M = String(I.event_type || "").toLowerCase();
      let q = "SYSTEM";
      M.includes("reg") || M.includes("trial") || M.includes("customer") ? q = "REGISTRATIONS" : M.includes("purchase") || M.includes("payment") || M.includes("manual") || M.includes("verify") ? q = "PURCHASES" : (M.includes("sub") || M.includes("expire") || M.includes("renew") || M.includes("cancel")) && (q = "SUBSCRIPTIONS"), h.push({
        id: I.id,
        source: "saas",
        category: q,
        title: I.title || I.event_type || "Platform Notification",
        message: I.message || "",
        timestamp: I.created_at || (/* @__PURE__ */ new Date()).toISOString(),
        unread: !I.is_read,
        raw: I
      });
    }), (s || []).forEach((I) => {
      h.push({
        id: `reset_${I.id}`,
        source: "pos_reset",
        category: "SYSTEM",
        title: `Account Recovery: @${I.username || I.subdomain || "User"}`,
        message: `${I.tenantName || I.subdomain || "Tenant"} requested a password reset (${I.status || "PENDING"}).`,
        timestamp: I.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
        unread: I.status === "PENDING" && !c.includes(`reset_${I.id}`),
        raw: I
      });
    }), (d || []).forEach((I) => {
      h.push({
        id: `ticket_${I.id}`,
        source: "ticket",
        category: "SUPPORT",
        title: `Support Ticket: ${I.subject}`,
        message: `${I.org_name || I.organization_id} (${I.priority || "normal"}) — ${I.message || ""}`,
        timestamp: I.created_at || (/* @__PURE__ */ new Date()).toISOString(),
        unread: String(I.status || "").toLowerCase() === "open" && !c.includes(`ticket_${I.id}`),
        raw: I
      });
    }), h.sort((I, M) => new Date(M.timestamp).getTime() - new Date(I.timestamp).getTime());
  }, [a, s, d, c]), O = pe(() => {
    const h = y.trim().toLowerCase();
    return S.filter((I) => !(l !== "ALL" && I.category !== l || h && !`${I.title} ${I.message}`.toLowerCase().includes(h)));
  }, [S, l, y]), x = S.filter((h) => h.unread).length, v = [
    { id: "ALL", label: "All Alerts" },
    { id: "REGISTRATIONS", label: "Registrations" },
    { id: "PURCHASES", label: "Purchases & Payments" },
    { id: "SUBSCRIPTIONS", label: "Subscriptions" },
    { id: "SUPPORT", label: "Support Tickets" },
    { id: "SYSTEM", label: "System & Resets" }
  ], P = (h) => {
    switch (h) {
      case "REGISTRATIONS":
        return mt;
      case "PURCHASES":
        return ze;
      case "SUPPORT":
        return Nt;
      case "SUBSCRIPTIONS":
        return At;
      default:
        return Cs;
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Platform Management",
        title: "Support & Notification Center",
        subtitle: "Consolidated registrations, payment claims, subscription alerts, recovery requests and support tickets.",
        badge: /* @__PURE__ */ t($, { tone: x > 0 ? "rose" : "emerald", children: [
          x,
          " Unread"
        ] }),
        actions: /* @__PURE__ */ t(he, { children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                m && m(), C();
              },
              className: "px-3 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(dt, { className: `w-3.5 h-3.5 ${u ? "animate-spin" : ""}` }),
                /* @__PURE__ */ e("span", { children: "Refresh" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                i && i();
                const h = S.filter((I) => I.source !== "saas").map((I) => I.id);
                g(h);
                try {
                  localStorage.setItem("dn_sa_read_notif_ids", JSON.stringify(h));
                } catch {
                }
              },
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(fn, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Mark All Read" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ e(
      bt,
      {
        search: y,
        onSearchChange: A,
        searchPlaceholder: "Search alerts, stores, or ticket subjects...",
        filters: /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: v.map((h) => {
          const I = h.id === "ALL" ? S.length : S.filter((q) => q.category === h.id).length, M = l === h.id;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => N(h.id),
              className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${M ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
              children: [
                h.label,
                " (",
                I,
                ")"
              ]
            },
            h.id
          );
        }) })
      }
    ),
    /* @__PURE__ */ e("div", { className: "space-y-2.5", children: O.length === 0 ? /* @__PURE__ */ e(
      St,
      {
        kind: "empty",
        title: "No notifications in this category",
        description: "When new registrations, payment claims, or alerts arrive, they appear here cleanly."
      }
    ) : O.map((h) => {
      const I = P(h.category);
      return /* @__PURE__ */ t(
        "div",
        {
          className: `dn-ent-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${h.unread ? "border-l-4 border-l-[#5145E5]" : ""}`,
          children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
              /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0", children: /* @__PURE__ */ e(I, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-900 dark:text-white", children: h.title }),
                  /* @__PURE__ */ e($, { tone: h.unread ? "indigo" : "neutral", children: h.category }),
                  h.unread && /* @__PURE__ */ e("span", { className: "w-2 h-2 rounded-full bg-[#5145E5]" })
                ] }),
                /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-400 mt-1", children: h.message }),
                /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400 font-mono mt-1", children: String(h.timestamp || "").slice(0, 19).replace("T", " ") })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 flex-wrap", children: [
              h.source === "pos_reset" && h.raw?.status === "PENDING" && r && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: "text",
                    placeholder: "New password",
                    value: L[h.raw.id] || "",
                    onChange: (M) => R((q) => ({ ...q, [h.raw.id]: M.target.value })),
                    className: "px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs w-32 bg-white dark:bg-slate-900"
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      const M = (L[h.raw.id] || "123456").trim();
                      r(h.raw.id, { action: "APPROVE", newPassword: M });
                    },
                    className: "px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ e(Ie, { className: "w-3 h-3" }),
                      /* @__PURE__ */ e("span", { children: "Approve Reset" })
                    ]
                  }
                )
              ] }),
              h.source === "ticket" && f && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: f,
                  className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
                  children: "Manage Ticket"
                }
              ),
              h.unread && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    h.source === "saas" && o ? o(h.raw.id) : D(h.id);
                  },
                  className: "px-2.5 py-1.5 rounded-lg text-xs font-medium dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ e(Te, { className: "w-3.5 h-3.5 text-emerald-500" }),
                    /* @__PURE__ */ e("span", { children: "Mark Read" })
                  ]
                }
              )
            ] })
          ]
        },
        h.id
      );
    }) })
  ] });
}
const Ft = {
  ALL: { title: "All POS & HMS Businesses", sub: "Manage all registered multi-tenant POS and HMS stores, plans and status." },
  RESTAURANT: { title: "Restaurant POS Businesses", sub: "Restaurants, cafes, dine-in tables and KOT POS workspaces." },
  CLINIC_HMS: { title: "Clinic & Hospital HMS Businesses", sub: "Medical clinics, OPD workflows, patients and treatment ledgers." },
  PHARMACY: { title: "Pharmacy POS Businesses", sub: "Retail pharmacies, batch medicines and expiry tracking workspaces." },
  RETAIL_MART: { title: "Retail Mart POS Businesses", sub: "Superstores, grocery and general retail barcode POS workspaces." }
};
function Jn({
  sectorFilter: a = "ALL",
  safeTenants: n = [],
  onSelectTenant: s,
  onCreateTenant: r,
  onUpdateTenant: o,
  onDeleteTenant: i,
  onOpenKeyGenerator: m,
  onOpenPreview: f
}) {
  const [l, N] = b(""), [y, A] = b("ALL"), [c, g] = b(1), [L, R] = b(!1), [d, k] = b(null), [u, E] = b(null), [C, D] = b(null), [S, O] = b(!1), [x, v] = b(""), [P, h] = b({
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
  }), I = pe(() => {
    const p = l.trim().toLowerCase();
    return n.filter((j) => {
      if (a !== "ALL" && j.vertical !== a) return !1;
      const ee = String(j?.subscription?.state || "ACTIVE").toUpperCase(), w = String(j?.planType || "").toUpperCase().includes("TRIAL");
      return !(y === "ACTIVE" && (ee !== "ACTIVE" || w) || y === "TRIAL" && !w || y === "GRACE_PERIOD" && ee !== "GRACE_PERIOD" || y === "LOCKED" && ee !== "LOCKED" || p && !`${j.name || ""} ${j.subdomain || ""} ${j.phone || ""} ${j.businessType || ""}`.toLowerCase().includes(p));
    });
  }, [n, a, y, l]), M = pe(
    () => n.find((p) => p.id === d) || null,
    [n, d]
  ), q = (p) => {
    k(p.id), E({
      name: p.name || "",
      logoUrl: p.logoUrl || "",
      address: p.address || "",
      phone: p.phone || "",
      planType: p.planType || "MONTHLY",
      cycleDays: Number(p.cycleDays || 30),
      monthlyFee: Number(p.monthlyFee || 4999),
      adminPin: p.adminPin || "1234",
      adminName: p.adminUser?.name || `${p.name} Admin`,
      adminUsername: p.adminUser?.username || `admin.${p.subdomain}`,
      adminPassword: p.adminUser?.password || "123",
      enabledModules: p.enabledModules || { pos: !0, inventory: !0, patientsLedger: p.vertical === "CLINIC_HMS" }
    });
  }, ge = async (p) => {
    if (p.preventDefault(), !!r) {
      O(!0), v("");
      try {
        await r(P), R(!1), v(`Registered "${P.name}" successfully.`), h((j) => ({ ...j, name: "", subdomain: "", phone: "", address: "", adminName: "", adminUsername: "" }));
      } catch (j) {
        v(`Error: ${j.message}`);
      } finally {
        O(!1);
      }
    }
  }, se = async (p) => {
    if (p.preventDefault(), !(!M || !u || !o)) {
      O(!0), v("");
      try {
        await o(M.id, {
          name: u.name,
          logoUrl: u.logoUrl,
          address: u.address,
          phone: u.phone,
          planType: u.planType,
          cycleDays: Number(u.cycleDays || 30),
          monthlyFee: Number(u.monthlyFee || 0),
          adminPin: u.adminPin,
          enabledModules: u.enabledModules,
          adminUser: {
            ...M.adminUser || {},
            name: u.adminName,
            username: u.adminUsername,
            password: u.adminPassword
          }
        }), k(null), E(null), v(`Updated "${u.name}" cleanly.`);
      } catch (j) {
        v(`Error: ${j.message}`);
      } finally {
        O(!1);
      }
    }
  }, de = Ft[a] || Ft.ALL, le = I.filter((p) => (p?.subscription?.state || "ACTIVE") === "ACTIVE").length, ce = I.reduce((p, j) => p + Number(j.monthlyFee || 0), 0);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · POS & HMS",
        title: de.title,
        subtitle: de.sub,
        badge: /* @__PURE__ */ t($, { tone: "indigo", children: [
          I.length,
          " Businesses"
        ] }),
        actions: /* @__PURE__ */ t(he, { children: [
          f && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: f,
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
                /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Register Business" })
              ]
            }
          )
        ] })
      }
    ),
    x && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 flex items-center justify-between", children: [
      /* @__PURE__ */ e("span", { children: x }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => v(""), className: "text-slate-400 hover:text-slate-700", children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ e(K, { label: "Businesses in View", value: I.length, icon: ut, tone: "indigo" }),
      /* @__PURE__ */ e(K, { label: "Active Subscriptions", value: le, icon: rs, tone: "emerald" }),
      /* @__PURE__ */ e(
        K,
        {
          label: "Monthly Recurring (PKR)",
          value: `Rs. ${ce.toLocaleString()}`,
          subtext: "POS/HMS tier fees in PKR",
          icon: $t,
          tone: "slate"
        }
      )
    ] }),
    /* @__PURE__ */ e(
      bt,
      {
        search: l,
        onSearchChange: (p) => {
          N(p), g(1);
        },
        searchPlaceholder: "Search business name, subdomain, phone...",
        filters: /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: ["ALL", "ACTIVE", "TRIAL", "GRACE_PERIOD", "LOCKED"].map((p) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => {
              A(p), g(1);
            },
            className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${y === p ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
            children: p.replace("_", " ")
          },
          p
        )) })
      }
    ),
    /* @__PURE__ */ e(
      be,
      {
        rows: I,
        page: c,
        pageSize: 10,
        onPageChange: g,
        rowKey: (p) => p.id || p.subdomain,
        emptyTitle: "No matching POS or HMS businesses",
        emptyDescription: "Click Register Business to provision a new store or adjust filters.",
        columns: [
          {
            key: "name",
            header: "Business / Subdomain",
            render: (p) => /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: p.name }),
              /* @__PURE__ */ t("div", { className: "text-[11px] font-mono text-slate-600 dark:text-slate-300", children: [
                p.subdomain,
                ".digitalsnova.com"
              ] })
            ] })
          },
          {
            key: "vertical",
            header: "Industry",
            render: (p) => /* @__PURE__ */ e($, { tone: "neutral", children: p.vertical || "RETAIL_MART" })
          },
          {
            key: "planType",
            header: "Plan",
            render: (p) => /* @__PURE__ */ t("div", { className: "text-xs", children: [
              /* @__PURE__ */ e("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: p.planType || "MONTHLY" }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                "Day ",
                p.billingCycleDay || 1,
                "/",
                p.cycleDays || 30
              ] })
            ] })
          },
          {
            key: "monthlyFee",
            header: "Monthly Fee",
            render: (p) => /* @__PURE__ */ t("span", { className: "font-semibold text-slate-900 dark:text-white dn-ent-tabular", children: [
              "Rs. ",
              Number(p.monthlyFee || 0).toLocaleString()
            ] })
          },
          {
            key: "status",
            header: "Status",
            render: (p) => {
              const j = String(p?.subscription?.state || "ACTIVE").toUpperCase();
              return /* @__PURE__ */ e($, { tone: j === "ACTIVE" ? "emerald" : j === "GRACE_PERIOD" ? "amber" : "rose", children: j });
            }
          },
          {
            key: "actions",
            header: "Actions",
            render: (p) => /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => q(p),
                  className: "px-2.5 py-1 rounded-md text-[11px] font-medium dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1",
                  title: "Inspect & Edit",
                  children: [
                    /* @__PURE__ */ e(Sa, { className: "w-3 h-3" }),
                    /* @__PURE__ */ e("span", { children: "Inspect" })
                  ]
                }
              ),
              m && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => m(p),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Generate License Key",
                  children: /* @__PURE__ */ e(Ie, { className: "w-3.5 h-3.5 text-indigo-600" })
                }
              ),
              s && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => s(p.subdomain),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Open Business Portal",
                  children: /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5 text-emerald-600" })
                }
              ),
              i && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => D(p),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Delete Tenant",
                  children: /* @__PURE__ */ e(ct, { className: "w-3.5 h-3.5 text-rose-500" })
                }
              )
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ e(
      Ke,
      {
        open: L,
        onClose: () => R(!1),
        title: "Register New POS / HMS Business",
        subtitle: "Provisions an isolated multi-tenant store workspace and admin login.",
        footer: /* @__PURE__ */ t(he, { children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => R(!1), className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Cancel" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-create-biz-form", disabled: S, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: S ? "Provisioning..." : "Provision Business" })
        ] }),
        children: /* @__PURE__ */ t("form", { id: "dn-create-biz-form", onSubmit: ge, className: "space-y-3 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name" }),
            /* @__PURE__ */ e("input", { required: !0, value: P.name, onChange: (p) => h({ ...P, name: p.target.value }), placeholder: "e.g. City Care Pharmacy", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Subdomain Slug" }),
              /* @__PURE__ */ e("input", { required: !0, value: P.subdomain, onChange: (p) => h({ ...P, subdomain: p.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }), placeholder: "citycare", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Industry Vertical" }),
              /* @__PURE__ */ t(
                "select",
                {
                  value: P.vertical,
                  onChange: (p) => {
                    const j = p.target.value;
                    h({
                      ...P,
                      vertical: j,
                      monthlyFee: j === "RESTAURANT" ? 6999 : j === "CLINIC_HMS" ? 7999 : j === "PHARMACY" ? 5999 : 4999,
                      enabledModules: { pos: !0, inventory: !0, patientsLedger: j === "CLINIC_HMS" }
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
              /* @__PURE__ */ e("input", { required: !0, value: P.adminUsername, onChange: (p) => h({ ...P, adminUsername: p.target.value }), placeholder: "admin.citycare", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Password" }),
              /* @__PURE__ */ e("input", { required: !0, value: P.adminPassword, onChange: (p) => h({ ...P, adminPassword: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Type" }),
              /* @__PURE__ */ t("select", { value: P.planType, onChange: (p) => h({ ...P, planType: p.target.value, cycleDays: p.target.value === "TRIAL_3_DAYS" ? 3 : p.target.value === "YEARLY" ? 365 : 30 }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial" }),
                /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly" }),
                /* @__PURE__ */ e("option", { value: "YEARLY", children: "Yearly" }),
                /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Cycle Days" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: P.cycleDays, onChange: (p) => h({ ...P, cycleDays: Number(p.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: P.monthlyFee, onChange: (p) => h({ ...P, monthlyFee: Number(p.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone" }),
              /* @__PURE__ */ e("input", { value: P.phone, onChange: (p) => h({ ...P, phone: p.target.value }), placeholder: "0300-0000000", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Owner PIN" }),
              /* @__PURE__ */ e("input", { value: P.adminPin, onChange: (p) => h({ ...P, adminPin: p.target.value }), maxLength: 6, className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Ke,
      {
        open: !!(M && u),
        onClose: () => {
          k(null), E(null);
        },
        title: M?.name || "Business Inspector",
        subtitle: M ? `${M.subdomain}.digitalsnova.com · ${M.vertical}` : "",
        footer: /* @__PURE__ */ t(he, { children: [
          M && s && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                const p = M.subdomain;
                k(null), E(null), s(p);
              },
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer mr-auto",
              children: "Open Portal →"
            }
          ),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            k(null), E(null);
          }, className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Close" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-edit-biz-form", disabled: S, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: S ? "Saving..." : "Save Changes" })
        ] }),
        children: u && /* @__PURE__ */ t("form", { id: "dn-edit-biz-form", onSubmit: se, className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name" }),
              /* @__PURE__ */ e("input", { required: !0, value: u.name, onChange: (p) => E({ ...u, name: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone" }),
              /* @__PURE__ */ e("input", { value: u.phone, onChange: (p) => E({ ...u, phone: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Type" }),
              /* @__PURE__ */ t("select", { value: u.planType, onChange: (p) => E({ ...u, planType: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial" }),
                /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly" }),
                /* @__PURE__ */ e("option", { value: "YEARLY", children: "Yearly" }),
                /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Cycle Days" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: u.cycleDays, onChange: (p) => E({ ...u, cycleDays: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: u.monthlyFee, onChange: (p) => E({ ...u, monthlyFee: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Username" }),
              /* @__PURE__ */ e("input", { value: u.adminUsername, onChange: (p) => E({ ...u, adminUsername: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Password" }),
              /* @__PURE__ */ e("input", { value: u.adminPassword, onChange: (p) => E({ ...u, adminPassword: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Approval PIN" }),
              /* @__PURE__ */ e("input", { value: u.adminPin, onChange: (p) => E({ ...u, adminPin: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold", children: "Enabled Modules" }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-3", children: [
              { k: "pos", label: "POS Counter" },
              { k: "inventory", label: "Inventory Management" },
              { k: "patientsLedger", label: "Patients & Ledger (HMS)" }
            ].map((p) => /* @__PURE__ */ t("label", { className: "inline-flex items-center gap-1.5 cursor-pointer", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "checkbox",
                  checked: u.enabledModules?.[p.k] !== !1,
                  onChange: (j) => E({
                    ...u,
                    enabledModules: { ...u.enabledModules || {}, [p.k]: j.target.checked }
                  })
                }
              ),
              /* @__PURE__ */ e("span", { children: p.label })
            ] }, p.k)) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      zt,
      {
        open: !!C,
        onClose: () => D(null),
        onConfirm: async () => {
          C && i && (await i(C.id || C.subdomain), D(null));
        },
        title: "Delete Registered Business",
        message: `Permanently delete "${C?.name || ""}" (${C?.subdomain || ""}) and clear its tenant cache? This cannot be undone.`,
        confirmLabel: "Delete Business"
      }
    )
  ] });
}
function Qn({ globalPricing: a, setGlobalPricing: n, onSaveGlobalPricing: s, notice: r }) {
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · POS & HMS",
        title: "Software Pricing (PKR Tiers)",
        subtitle: "Configure 4-sector Monthly, 1-Year and 3-Year POS & HMS subscription fees in Pakistani Rupees.",
        badge: /* @__PURE__ */ e($, { tone: "neutral", children: "Currency: PKR (Rs.)" })
      }
    ),
    r && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800", children: r }),
    /* @__PURE__ */ t("form", { onSubmit: s, className: "space-y-4", children: [
      /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        { prefix: "retail", label: "Retail Mart POS", desc: "Grocery, general stores and superstores" },
        { prefix: "pharmacy", label: "Pharmacy POS", desc: "Chemists, pharmacies and batch expiry stores" },
        { prefix: "restaurant", label: "Restaurant POS", desc: "Restaurants, cafes and KOT kitchens" },
        { prefix: "clinic", label: "Clinic & Hospital HMS", desc: "OPD, appointments, ledgers and pharmacy" }
      ].map((i) => /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-3", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: i.label }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: i.desc })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold text-slate-700 dark:text-slate-200 mb-1", children: "Monthly (Rs.)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                value: a?.[`${i.prefix}Monthly`] ?? 0,
                onChange: (m) => n({ ...a, [`${i.prefix}Monthly`]: Number(m.target.value) }),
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
                value: a?.[`${i.prefix}Yearly`] ?? 0,
                onChange: (m) => n({ ...a, [`${i.prefix}Yearly`]: Number(m.target.value) }),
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
                value: a?.[`${i.prefix}ThreeYear`] ?? 0,
                onChange: (m) => n({ ...a, [`${i.prefix}ThreeYear`]: Number(m.target.value) }),
                className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold dn-ent-tabular"
              }
            )
          ] })
        ] })
      ] }, i.prefix)) }),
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
              onChange: (i) => n({ ...a, trialDays: Number(i.target.value) }),
              className: "w-20 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
            }
          )
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", className: "px-5 py-2.5 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Save & Sync POS/HMS Pricing" })
      ] })
    ] })
  ] });
}
function Xn({
  safeTenants: a = [],
  safeLicenseKeys: n = [],
  onGenerateLicenseKey: s,
  onToggleLicenseKeyStatus: r,
  onDeleteLicenseKey: o
}) {
  const [i, m] = b(""), [f, l] = b(1), [N, y] = b(!1), [A, c] = b("UNASSIGNED"), [g, L] = b("MONTHLY"), [R, d] = b(30), [k, u] = b(6999), [E, C] = b(null), [D, S] = b(""), O = pe(() => {
    const v = i.trim().toLowerCase();
    return n.filter((P) => v ? `${P.keyCode || ""} ${P.tenantName || ""} ${P.planType || ""} ${P.status || ""}`.toLowerCase().includes(v) : !0);
  }, [n, i]);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · POS & HMS",
        title: "License Management",
        subtitle: "Super Admin Master License status and client activation key engine.",
        actions: /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => y(!0),
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(Be, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Generate License Key" })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center", children: /* @__PURE__ */ e(It, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: "Super Admin HQ — Lifetime Master License" }),
          /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: "Unrestricted administrative authority across all DigitalsNova workspaces." })
        ] })
      ] }),
      /* @__PURE__ */ e($, { tone: "emerald", children: "Permanent Active" })
    ] }),
    D && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: D }),
    /* @__PURE__ */ e(
      bt,
      {
        search: i,
        onSearchChange: (v) => {
          m(v), l(1);
        },
        searchPlaceholder: "Search license code, store, or status..."
      }
    ),
    /* @__PURE__ */ e(
      be,
      {
        rows: O,
        page: f,
        pageSize: 10,
        onPageChange: l,
        rowKey: (v) => v.id || v.keyCode,
        emptyTitle: "No license keys generated yet",
        emptyDescription: "Use Generate License Key to issue monthly, annual or trial activation codes.",
        columns: [
          {
            key: "keyCode",
            header: "Activation Key",
            render: (v) => /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ e("span", { className: "font-mono font-bold text-slate-900 dark:text-white", children: v.keyCode }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    navigator.clipboard?.writeText(v.keyCode || ""), C(v.id), setTimeout(() => C(null), 1500);
                  },
                  className: "p-1 text-slate-400 hover:text-indigo-600 cursor-pointer",
                  title: "Copy Key",
                  children: E === v.id ? /* @__PURE__ */ e(Te, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ e(fe, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          },
          {
            key: "tenantName",
            header: "Target Store",
            render: (v) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-700 dark:text-slate-300", children: v.tenantName || v.tenantId || "Universal" })
          },
          {
            key: "plan",
            header: "Plan & Fee",
            render: (v) => /* @__PURE__ */ t("span", { className: "text-xs dn-ent-tabular", children: [
              v.planType || "MONTHLY",
              " (",
              v.cycleDays || 30,
              "d · Rs. ",
              Number(v.fee || 0).toLocaleString(),
              ")"
            ] })
          },
          {
            key: "status",
            header: "Status",
            render: (v) => /* @__PURE__ */ e($, { tone: v.status === "ACTIVE" ? "emerald" : v.status === "USED" ? "indigo" : "rose", children: v.status || "ACTIVE" })
          },
          {
            key: "actions",
            header: "Actions",
            render: (v) => /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              r && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => r(v.id),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Toggle Key Active/Revoked",
                  children: v.status === "ACTIVE" ? /* @__PURE__ */ e(Lt, { className: "w-3.5 h-3.5 text-amber-500" }) : /* @__PURE__ */ e(za, { className: "w-3.5 h-3.5 text-emerald-500" })
                }
              ),
              o && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => o(v.id),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Delete License Key",
                  children: /* @__PURE__ */ e(ct, { className: "w-3.5 h-3.5 text-rose-500" })
                }
              )
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ e(
      Ke,
      {
        open: N,
        onClose: () => y(!1),
        title: "Generate POS / HMS License Key",
        subtitle: "Creates an encrypted activation token redeemable inside a tenant portal.",
        footer: /* @__PURE__ */ t(he, { children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => y(!1), className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Cancel" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-gen-license-form", className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Generate & Copy Key" })
        ] }),
        children: /* @__PURE__ */ t("form", { id: "dn-gen-license-form", onSubmit: async (v) => {
          if (v.preventDefault(), !!s)
            try {
              const P = a.find((I) => I.id === A), h = await s({
                tenantId: P ? P.id : "UNASSIGNED",
                planType: g,
                cycleDays: Number(R || 30),
                fee: Number(k || 0),
                notes: `Generated from License Management (${P ? P.name : "Universal"})`
              });
              h?.key?.keyCode && (navigator.clipboard?.writeText(h.key.keyCode), S(`Generated and copied license key: ${h.key.keyCode}`)), y(!1);
            } catch (P) {
              S(`Error: ${P.message}`);
            }
        }, className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Target Business" }),
            /* @__PURE__ */ t("select", { value: A, onChange: (v) => c(v.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "UNASSIGNED", children: "Universal / Unassigned Key" }),
              a.map((v) => /* @__PURE__ */ t("option", { value: v.id, children: [
                v.name,
                " (",
                v.subdomain,
                ".digitalsnova.com)"
              ] }, v.id))
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Package Tier" }),
            /* @__PURE__ */ t(
              "select",
              {
                value: g,
                onChange: (v) => {
                  const P = v.target.value;
                  L(P), P === "TRIAL_3_DAYS" ? (d(3), u(0)) : P === "MONTHLY" ? (d(30), u(6999)) : P === "YEARLY" ? (d(365), u(69990)) : P === "3_YEARS" && (d(1095), u(199e3));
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
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: R, onChange: (v) => d(v.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Package Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: k, onChange: (v) => u(v.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] })
        ] })
      }
    )
  ] });
}
function Zn({ saasOverview: a, onNavigate: n }) {
  const s = a?.commercialMetrics || {};
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · AI SaaS Products",
        title: "NOVA AI for Business",
        subtitle: "Commercial self-service website chatbot SaaS product — isolated from internal DigitalsNova POS copilot.",
        badge: /* @__PURE__ */ e($, { tone: "amber", children: "Controlled Beta" }),
        actions: /* @__PURE__ */ t(he, { children: [
          /* @__PURE__ */ t(
            "a",
            {
              href: "/nova-ai",
              target: "_blank",
              rel: "noreferrer",
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5" }),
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
                /* @__PURE__ */ e(Be, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Open SaaS Studio" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(K, { label: "AI Assistants Created", value: Number(s.totalAssistants || 0), icon: ot, tone: "indigo", onClick: () => n("saas-assistants") }),
      /* @__PURE__ */ e(K, { label: "Verified Installations", value: Number(s.verifiedInstallations || 0), subtext: `${Number(s.verifiedDomainsCount || 0)} domains`, icon: Ia, tone: "emerald", onClick: () => n("saas-installations") }),
      /* @__PURE__ */ e(K, { label: "Active Paid Organizations", value: Number(s.activePaidCustomers || 0), subtext: `${Number(s.freeTrialCustomers || 0)} in free trial`, icon: nt, tone: "indigo", onClick: () => n("saas-subscriptions") }),
      /* @__PURE__ */ e(K, { label: "Product MRR (USD)", value: `$${Number(s.mrrUsd || 0).toFixed(2)}`, subtext: "Sandbox payments excluded", icon: Ye, tone: "emerald", onClick: () => n("finance-revenue") })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "Storage & Crawler Engine" }),
        /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400", children: "SQLite isolated tenant namespaces with SSRF, DNS & robot limits." }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => n("saas-overview"), className: "text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer", children: "Open Commercial Overview →" })
      ] }),
      /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "Billing & Checkout Status" }),
        /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400", children: "Card auto-billing remains disabled in Controlled Beta; Manual Bank/Wallet verification & Sandbox are active." }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => n("finance-manual-payments"), className: "text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer", children: "Verify Manual Payments →" })
      ] }),
      /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "Embed Distribution" }),
        /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400", children: "Universal HTML embed script, WordPress shortcode plugin ZIP, Shopify, Next.js & Webflow guides." }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => n("saas-plans"), className: "text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer", children: "Configure Product Plans →" })
      ] })
    ] })
  ] });
}
function er({ saasOverview: a, onRefreshSaas: n }) {
  const [s, r] = b([]), [o, i] = b(""), [m, f] = b("infrastructure"), [l, N] = b(""), [y, A] = b(""), [c, g] = b(!1), [L, R] = b(""), [d, k] = b(null), u = async () => {
    try {
      const S = localStorage.getItem("dn_nova_auth_token") || "", x = await (await fetch("/api/nova-saas.php?action=sa_usage_costs", {
        headers: S ? { Authorization: `Bearer ${S}` } : {},
        credentials: "include"
      })).json();
      x?.ok && r(Array.isArray(x.operatingExpenses) ? x.operatingExpenses : Array.isArray(x.expenses) ? x.expenses : []);
    } catch {
    }
  };
  ne(() => {
    Array.isArray(a?.expenses) && a.expenses.length > 0 && r(a.expenses), u();
  }, [a]);
  const E = a?.commercialMetrics || {}, C = async (S) => {
    if (S.preventDefault(), !(!o.trim() || Number(l) <= 0)) {
      g(!0), R("");
      try {
        const O = localStorage.getItem("dn_nova_auth_token") || "", x = await fetch("/api/nova-saas.php?action=sa_expense_add", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...O ? { Authorization: `Bearer ${O}` } : {} },
          credentials: "include",
          body: JSON.stringify({ title: o.trim(), category: m, amountUsd: Number(l), notes: y })
        }), v = await x.json();
        if (!x.ok || v.ok === !1) throw new Error(v.error || "Failed to add expense");
        i(""), N(""), A(""), R("Recorded operating expense cleanly."), await u(), n && n();
      } catch (O) {
        R(`Error: ${O.message}`);
      } finally {
        g(!1);
      }
    }
  }, D = async () => {
    if (d) {
      g(!0);
      try {
        const S = localStorage.getItem("dn_nova_auth_token") || "";
        await fetch("/api/nova-saas.php?action=sa_expense_delete", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...S ? { Authorization: `Bearer ${S}` } : {} },
          credentials: "include",
          body: JSON.stringify({ expenseId: d.id })
        }), k(null), await u(), n && n();
      } finally {
        g(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Finance & Billing",
        title: "Operating Expenses & Contribution",
        subtitle: "Track actual platform operating expenses (USD) against verified Commercial AI SaaS revenue.",
        badge: /* @__PURE__ */ e($, { tone: "neutral", children: "Currency: USD ($)" })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(K, { label: "Collected Revenue", value: `$${Number(E.collectedRevenueUsd || 0).toFixed(2)}`, icon: Ye, tone: "emerald" }),
      /* @__PURE__ */ e(K, { label: "AI Provider Cost", value: `$${Number(E.aiProviderCostUsd || 0).toFixed(4)}`, icon: pn, tone: "amber" }),
      /* @__PURE__ */ e(K, { label: "Operating Expenses", value: `$${Number(E.recordedOperatingExpensesUsd || 0).toFixed(2)}`, icon: Ye, tone: "rose" }),
      /* @__PURE__ */ e(K, { label: "Gross Contribution", value: `$${Number(E.grossContributionUsd || 0).toFixed(2)}`, icon: Je, tone: "indigo" })
    ] }),
    L && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: L }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: C, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Record Expense" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Expense Title" }),
          /* @__PURE__ */ e("input", { required: !0, value: o, onChange: (S) => i(S.target.value), placeholder: "e.g. Crawler Worker VPS", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Category" }),
            /* @__PURE__ */ t("select", { value: m, onChange: (S) => f(S.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "infrastructure", children: "Infrastructure" }),
              /* @__PURE__ */ e("option", { value: "ai_credits", children: "AI Credits" }),
              /* @__PURE__ */ e("option", { value: "support", children: "Support" }),
              /* @__PURE__ */ e("option", { value: "marketing", children: "Marketing" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Amount (USD)" }),
            /* @__PURE__ */ e("input", { required: !0, type: "number", step: "0.01", min: "0.01", value: l, onChange: (S) => N(S.target.value), placeholder: "12.00", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Notes" }),
          /* @__PURE__ */ e("input", { value: y, onChange: (S) => A(S.target.value), placeholder: "Invoice reference", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: c, className: "w-full py-2.5 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: c ? "Saving..." : "Add Expense" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        be,
        {
          rows: s,
          rowKey: (S) => S.id,
          emptyTitle: "No recorded operating expenses",
          emptyDescription: "Expenses added here are subtracted cleanly from Commercial USD revenue.",
          columns: [
            { key: "title", header: "Expense", render: (S) => /* @__PURE__ */ e("span", { className: "font-semibold", children: S.title }) },
            { key: "category", header: "Category", render: (S) => /* @__PURE__ */ e($, { tone: "neutral", children: S.category }) },
            { key: "amount", header: "Amount", render: (S) => /* @__PURE__ */ t("span", { className: "font-semibold dn-ent-tabular", children: [
              "$",
              (S.amount_usd !== void 0 ? Number(S.amount_usd) : Number(S.amount_cents || 0) / 100).toFixed(2)
            ] }) },
            { key: "date", header: "Recorded", render: (S) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-500 font-mono", children: String(S.created_at || S.incurred_at || "").slice(0, 10) }) },
            {
              key: "actions",
              header: "",
              render: (S) => /* @__PURE__ */ e("button", { type: "button", onClick: () => k(S), className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer", title: "Delete expense", children: /* @__PURE__ */ e(ct, { className: "w-3.5 h-3.5 text-rose-500" }) })
            }
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e(
      zt,
      {
        open: !!d,
        onClose: () => k(null),
        onConfirm: D,
        busy: c,
        title: "Delete Operating Expense",
        message: `Remove "${d?.title || ""}" from operating expenses?`,
        confirmLabel: "Delete"
      }
    )
  ] });
}
function tr({
  paymentSettings: a,
  setPaymentSettings: n,
  onSavePaymentSettings: s,
  savingPayment: r,
  notice: o
}) {
  const [i, m] = b(!1), f = a?.localAccounts?.customMethods || [];
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Finance & Billing",
        title: "Payment Gateway & Transfer Accounts",
        subtitle: "Configure POS/HMS card processing and local bank / wallet payment destinations.",
        badge: /* @__PURE__ */ e($, { tone: "amber", children: "Commercial Card Checkout: Controlled Beta Disabled" })
      }
    ),
    o && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800", children: o }),
    /* @__PURE__ */ t("form", { onSubmit: s, className: "space-y-5", children: [
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("h2", { className: "text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2", children: [
              /* @__PURE__ */ e(Qe, { className: "w-4 h-4 text-indigo-600" }),
              /* @__PURE__ */ e("span", { children: "Card Gateway (POS/HMS Licensing)" })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400 mt-0.5", children: "Commercial NOVA AI SaaS live card collection stays off until merchant eligibility is confirmed." })
          ] }),
          /* @__PURE__ */ t(
            "select",
            {
              value: a?.cardGateway?.mode || "TEST",
              onChange: (l) => n({ ...a, cardGateway: { ...a.cardGateway, mode: l.target.value } }),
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
            /* @__PURE__ */ e("input", { value: a?.cardGateway?.publishableKey || "", onChange: (l) => n({ ...a, cardGateway: { ...a.cardGateway, publishableKey: l.target.value } }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Secret Key" }),
            /* @__PURE__ */ t("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ e("input", { type: i ? "text" : "password", value: a?.cardGateway?.secretKey || "", onChange: (l) => n({ ...a, cardGateway: { ...a.cardGateway, secretKey: l.target.value } }), className: "flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => m((l) => !l), className: "px-3 rounded-lg dn-ent-btn-secondary cursor-pointer", children: i ? "Hide" : "Show" })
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
              onClick: () => n((l) => ({
                ...l,
                localAccounts: {
                  ...l.localAccounts,
                  customMethods: [...l?.localAccounts?.customMethods || [], { id: `pm_${Date.now()}`, name: "", title: "", number: "", iban: "", note: "" }]
                }
              })),
              className: "px-3 py-1.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer inline-flex items-center gap-1",
              children: [
                /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Add Method" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "space-y-3", children: f.map((l) => /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-5 gap-2 items-end", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Bank / Wallet" }),
            /* @__PURE__ */ e("input", { value: l.name || "", onChange: (N) => n((y) => ({ ...y, localAccounts: { ...y.localAccounts, customMethods: y.localAccounts.customMethods.map((A) => A.id === l.id ? { ...A, name: N.target.value } : A) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Account Title" }),
            /* @__PURE__ */ e("input", { value: l.title || "", onChange: (N) => n((y) => ({ ...y, localAccounts: { ...y.localAccounts, customMethods: y.localAccounts.customMethods.map((A) => A.id === l.id ? { ...A, title: N.target.value } : A) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Account / Wallet #" }),
            /* @__PURE__ */ e("input", { value: l.number || "", onChange: (N) => n((y) => ({ ...y, localAccounts: { ...y.localAccounts, customMethods: y.localAccounts.customMethods.map((A) => A.id === l.id ? { ...A, number: N.target.value } : A) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "IBAN / Note" }),
            /* @__PURE__ */ e("input", { value: l.iban || l.note || "", onChange: (N) => n((y) => ({ ...y, localAccounts: { ...y.localAccounts, customMethods: y.localAccounts.customMethods.map((A) => A.id === l.id ? { ...A, iban: N.target.value } : A) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => n((N) => ({ ...N, localAccounts: { ...N.localAccounts, customMethods: N.localAccounts.customMethods.filter((y) => y.id !== l.id) } })),
              className: "px-2.5 py-1.5 rounded-md dn-ent-btn-secondary text-rose-600 cursor-pointer justify-self-start sm:justify-self-end",
              children: /* @__PURE__ */ e(ct, { className: "w-3.5 h-3.5" })
            }
          )
        ] }, l.id)) }),
        /* @__PURE__ */ e("div", { className: "flex justify-end", children: /* @__PURE__ */ e("button", { type: "submit", disabled: r, className: "px-5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: r ? "Saving..." : "Save Payment Gateway Settings" }) })
      ] })
    ] })
  ] });
}
function ar({ safeCronLogs: a = [], onTriggerMidnightCron: n }) {
  const [s, r] = b(!1), [o, i] = b("");
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Platform Management",
        title: "Webhooks & Scheduled Cron Jobs",
        subtitle: "Midnight auto-lockout cron engine, subscription grace transitions and runtime job history.",
        actions: n && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            disabled: s,
            onClick: async () => {
              r(!0), i("");
              try {
                await n(), i("Midnight subscription cycle cron executed cleanly.");
              } catch (m) {
                i(`Error: ${m.message}`);
              } finally {
                r(!1);
              }
            },
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(dt, { className: `w-3.5 h-3.5 ${s ? "animate-spin" : ""}` }),
              /* @__PURE__ */ e("span", { children: "Run Midnight Cron Now" })
            ]
          }
        )
      }
    ),
    o && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: o }),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 flex items-center justify-between gap-3 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center", children: /* @__PURE__ */ e(Rs, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "HMAC & Sync Webhook Endpoints" }),
          /* @__PURE__ */ e("div", { className: "text-slate-500 dark:text-slate-400", children: "Signed commercial webhooks (`/api/nova-saas.php?action=billing_webhook`) & POS lifecycle hooks active." })
        ] })
      ] }),
      /* @__PURE__ */ e($, { tone: "emerald", children: "Listening" })
    ] }),
    /* @__PURE__ */ e(
      be,
      {
        rows: a,
        rowKey: (m, f) => m.id || f,
        emptyTitle: "No cron runs logged in this session",
        emptyDescription: "Trigger the midnight cron above to audit billing cycle transitions and grace-period checks.",
        columns: [
          { key: "time", header: "Timestamp", render: (m) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: String(m.timestamp || m.createdAt || "").slice(0, 19).replace("T", " ") }) },
          { key: "type", header: "Job", render: (m) => /* @__PURE__ */ e($, { tone: "indigo", children: m.type || "CRON" }) },
          { key: "msg", header: "Execution Detail", render: (m) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-700 dark:text-slate-300", children: m.message || m.details || JSON.stringify(m) }) }
        ]
      }
    )
  ] });
}
function sr({
  platformBrand: a,
  onSavePlatformBrand: n,
  remoteConfig: s,
  onSaveRemoteConfig: r,
  onOpenInstallModal: o
}) {
  const [i, m] = b(a?.name || "DigitalsNova"), [f, l] = b(a?.logoUrl || "/assets/logo.png"), [N, y] = b({
    globalNoticeActive: !1,
    globalNotice: "",
    globalNoticeType: "INFO",
    maintenanceMode: !1,
    maintenanceMessage: "Scheduled system maintenance in progress. Offline POS records remain safe.",
    ...s || {}
  }), [A, c] = b(!1), [g, L] = b("");
  return ne(() => {
    s && typeof s == "object" && y((d) => ({ ...d, ...s }));
  }, [s]), /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Platform Management",
        title: "System Settings",
        subtitle: "Platform brand identity, broadcast banners, maintenance lock, Master HQ license and PWA installation.",
        actions: o && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: o,
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(qe, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Install Desktop / Mobile App" })
            ]
          }
        )
      }
    ),
    g && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300", children: g }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: async (d) => {
        if (d.preventDefault(), !!n) {
          c(!0);
          try {
            await n({ ...a || {}, name: i, logoUrl: f }), L("Platform branding saved cleanly.");
          } finally {
            c(!1);
          }
        }
      }, className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Platform Branding & Logo" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Platform Display Name" }),
          /* @__PURE__ */ e("input", { value: i, onChange: (d) => m(d.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Official Logo URL / Data URI" }),
          /* @__PURE__ */ t("div", { className: "flex gap-2 items-center", children: [
            /* @__PURE__ */ e("input", { value: f, onChange: (d) => l(d.target.value), className: "flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" }),
            /* @__PURE__ */ t("label", { className: "px-3 py-2 rounded-lg dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1 font-semibold", children: [
              /* @__PURE__ */ e(Dn, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Upload" }),
              /* @__PURE__ */ e(
                "input",
                {
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: (d) => {
                    const k = d.target.files?.[0];
                    if (!k) return;
                    const u = new FileReader();
                    u.onload = (E) => typeof E.target?.result == "string" && l(E.target.result), u.readAsDataURL(k);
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
          /* @__PURE__ */ e("input", { type: "checkbox", checked: !!N.globalNoticeActive, onChange: (d) => y({ ...N, globalNoticeActive: d.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Broadcast announcement inside client POS & Admin portals" })
        ] }),
        /* @__PURE__ */ e("input", { value: N.globalNotice || "", onChange: (d) => y({ ...N, globalNotice: d.target.value }), placeholder: "Client broadcast message...", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 cursor-pointer font-semibold text-rose-600 dark:text-rose-400", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: !!N.maintenanceMode, onChange: (d) => y({ ...N, maintenanceMode: d.target.checked }) }),
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1", children: [
            /* @__PURE__ */ e(Et, { className: "w-3.5 h-3.5" }),
            " Enable Scheduled Maintenance Lock (non-SuperAdmin)"
          ] })
        ] }),
        r && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: A,
            onClick: async () => {
              c(!0);
              try {
                await r({ ...N, pushUpdate: !1 }), L("Remote portal configuration synced cleanly.");
              } finally {
                c(!1);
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
        /* @__PURE__ */ e(It, { className: "w-5 h-5 text-indigo-600" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "DigitalsNova Master Platform License & Offline Sync" }),
          /* @__PURE__ */ e("div", { className: "text-slate-500 dark:text-slate-400", children: "Controlled Beta Commercial SaaS mode · IndexedDB offline queue active." })
        ] })
      ] }),
      /* @__PURE__ */ e($, { tone: "emerald", children: "Lifetime Master License Active" })
    ] })
  ] });
}
async function G(a, { method: n = "GET", params: s = null, body: r = null } = {}) {
  const o = new URLSearchParams({ action: a });
  if (s && typeof s == "object")
    for (const [y, A] of Object.entries(s))
      A != null && A !== "" && o.set(y, String(A));
  const i = localStorage.getItem("dn_nova_auth_token") || "", m = localStorage.getItem("dn_nova_sa_local_key") || "", f = {};
  i && (f.Authorization = `Bearer ${i}`), m && (f["X-Nova-Sa-Key"] = m), n !== "GET" && (f["Content-Type"] = "application/json");
  const l = await fetch(`/api/nova-saas.php?${o.toString()}`, {
    method: n,
    headers: f,
    credentials: "include",
    body: n === "GET" ? void 0 : JSON.stringify(r || {})
  }), N = await l.json().catch(() => ({ ok: !1, error: "Invalid server response" }));
  return !l.ok && N.ok !== !1 && (N.ok = !1), N;
}
function Ne(a) {
  try {
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(String(a || ""));
  } catch {
  }
  return Promise.resolve();
}
const nr = [
  { id: "ALL", label: "All Types" },
  { id: "paid", label: "Paid" },
  { id: "complimentary", label: "Complimentary" },
  { id: "trial", label: "Trial" },
  { id: "partner", label: "Partner" },
  { id: "demo", label: "Demo" }
], rr = [
  { id: "complimentary_monthly", label: "Complimentary Monthly Access ($0)" },
  { id: "complimentary_annual", label: "Complimentary Yearly Access ($0)" },
  { id: "complimentary_lifetime", label: "Complimentary Lifetime Access ($0)" },
  { id: "free_trial", label: "Free Trial (14 Days)" },
  { id: "paid_manual", label: "Paid Manual Subscription" },
  { id: "custom_priced", label: "Custom-Priced Subscription" },
  { id: "partner", label: "Partner Subscription" },
  { id: "demo", label: "Demo Access" },
  { id: "internal", label: "Internal Company Access" },
  { id: "enterprise", label: "Enterprise Subscription" }
];
function ir({ saasOverview: a, onRefreshSaas: n, onNavigate: s }) {
  const [r, o] = b([]), [i, m] = b(!0), [f, l] = b(""), [N, y] = b("ALL"), [A, c] = b("ALL"), [g, L] = b(1), [R, d] = b(null), [k, u] = b(null), [E, C] = b(!1), [D, S] = b(""), [O, x] = b(null), [v, P] = b(null), [h, I] = b(null), [M, q] = b(null), ge = async () => {
    m(!0);
    const w = await G("sa_customers_list");
    w?.ok && Array.isArray(w.customers) && o(w.customers), m(!1);
  };
  ne(() => {
    ge();
  }, []);
  const se = async (w) => {
    d(w), u(null), x(null), P(null), I(null);
    const U = await G("sa_customer_detail", { params: { organizationId: w } });
    U?.ok && u(U);
  }, de = pe(() => {
    const w = f.trim().toLowerCase();
    return r.filter((U) => {
      const H = String(U.accountType || U.account_type || "trial").toLowerCase();
      return !(N !== "ALL" && H !== N || A !== "ALL" && String(U.status || "active").toLowerCase() !== A || w && !`${U.id} ${U.name} ${U.ownerName} ${U.username} ${U.ownerEmail} ${U.primary_domain} ${U.detected_industry} ${U.phone} ${U.country}`.toLowerCase().includes(w));
    });
  }, [r, N, A, f]), le = async () => {
    if (M) {
      C(!0), S("");
      try {
        const { kind: w, org: U } = M;
        if (w === "reset_password") {
          const H = await G("sa_customer_reset_password", { method: "POST", body: { organizationId: U.id } });
          if (!H.ok) throw new Error(H.error || "Failed");
          x(H), S(`One-time temporary password generated and active sessions revoked for ${H.email}.`);
        } else if (w === "revoke_sessions") {
          const H = await G("sa_customer_revoke_sessions", { method: "POST", body: { organizationId: U.id } });
          if (!H.ok) throw new Error(H.error || "Failed");
          S(`Revoked active sessions (${H.revokedUsers || 1} user).`);
        } else if (w === "toggle_lock") {
          const H = !U.userLocked, me = await G("sa_customer_update", { method: "POST", body: { organizationId: U.id, locked: H, status: H ? "suspended" : "active" } });
          if (!me.ok) throw new Error(me.error || "Failed");
          S(H ? "Customer account locked." : "Customer account unlocked.");
        } else if (w === "send_invite") {
          const H = await G("sa_customer_send_invite", { method: "POST", body: { organizationId: U.id, validDays: 7 } });
          if (!H.ok) throw new Error(H.error || "Failed");
          P(H), S(`Expiring account invitation generated for ${H.email}.`);
        }
        await ge(), R && await se(R), n && n();
      } catch (w) {
        S(`Error: ${w.message}`);
      } finally {
        C(!1), q(null);
      }
    }
  }, ce = async (w) => {
    C(!0);
    try {
      const U = await G("sa_support_enter", {
        method: "POST",
        body: { organizationId: w, reason: "Platform Owner workspace inspection", readOnly: !0, durationMinutes: 30 }
      });
      if (!U.ok) throw new Error(U.error || "Could not launch support session");
      I(U), S(`Support mode session started for ${U.organizationName} (Read-Only, expires in 30 mins).`);
    } catch (U) {
      S(`Error: ${U.message}`);
    } finally {
      C(!1);
    }
  }, p = a?.commercialMetrics || {}, j = r.filter((w) => w.isComplimentary || w.account_type === "complimentary").length, ee = r.filter((w) => w.registration_source === "manual_super_admin").length;
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · Platform Owner",
        title: "Customer Management",
        subtitle: "Complete directory of registered, manually created, complimentary, partner, demo and paid NOVA AI customers.",
        badge: /* @__PURE__ */ t($, { tone: "indigo", children: [
          r.length,
          " Organizations"
        ] }),
        actions: /* @__PURE__ */ t(he, { children: [
          /* @__PURE__ */ t(
            "a",
            {
              href: "/api/nova-saas.php?action=sa_export_csv&type=customers",
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(qe, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Export CSV" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => s("saas-create-customer"),
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(mt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Create Customer" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(K, { label: "Total Customers", value: r.length, subtext: `${ee} manual · ${r.length - ee} self-reg`, icon: ut, tone: "indigo" }),
      /* @__PURE__ */ e(K, { label: "Active Paid Customers", value: Number(p.activePaidCustomers || 0), subtext: "Excludes free & sandbox", icon: Je, tone: "emerald" }),
      /* @__PURE__ */ e(K, { label: "Complimentary / Lifetime", value: j, subtext: "$0 paid revenue contribution", icon: Ie, tone: "amber" }),
      /* @__PURE__ */ e(K, { label: "Free Trials", value: Number(p.freeTrialCustomers || 0), subtext: "14-day sandbox workspaces", icon: dt, tone: "slate" })
    ] }),
    D && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 border-indigo-200 dark:border-indigo-800 flex items-center justify-between", children: [
      /* @__PURE__ */ e("span", { children: D }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => S(""), className: "text-slate-500 hover:text-slate-900 dark:text-slate-300", children: "×" })
    ] }),
    /* @__PURE__ */ e(
      bt,
      {
        search: f,
        onSearchChange: (w) => {
          l(w), L(1);
        },
        searchPlaceholder: "Search ID, name, business, username, email, domain, country...",
        filters: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          nr.map((w) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                y(w.id), L(1);
              },
              className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${N === w.id ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
              children: w.label
            },
            w.id
          )),
          /* @__PURE__ */ t(
            "select",
            {
              value: A,
              onChange: (w) => {
                c(w.target.value), L(1);
              },
              className: "px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200",
              children: [
                /* @__PURE__ */ e("option", { value: "ALL", children: "All Statuses" }),
                /* @__PURE__ */ e("option", { value: "active", children: "Active" }),
                /* @__PURE__ */ e("option", { value: "suspended", children: "Suspended" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ e(
      be,
      {
        rows: de,
        page: g,
        pageSize: 10,
        onPageChange: L,
        rowKey: (w) => w.id,
        emptyTitle: i ? "Loading registered customers..." : "No customers match current filter",
        emptyDescription: "Self-registered businesses and manually provisioned accounts appear here.",
        columns: [
          {
            key: "identity",
            header: "Customer / Business",
            render: (w) => /* @__PURE__ */ t("div", { className: "min-w-[190px]", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: w.name }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-200", children: [
                w.ownerName || "—",
                " · @",
                w.username || "user"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: [
                w.id,
                " · ",
                w.ownerEmail
              ] })
            ] })
          },
          {
            key: "domain",
            header: "Website & Industry",
            render: (w) => /* @__PURE__ */ t("div", { className: "text-xs min-w-[140px]", children: [
              /* @__PURE__ */ e("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: w.primary_domain || "Pending URL" }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: w.detected_industry || "Not scanned" }),
              /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: [w.phone, w.country].filter(Boolean).join(" · ") || "No phone/country" })
            ] })
          },
          {
            key: "source",
            header: "Source & Access",
            render: (w) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ e($, { tone: w.isComplimentary ? "amber" : w.account_type === "paid" ? "emerald" : "indigo", children: (w.accessType || w.account_type || "trial").replace(/_/g, " ") }),
              /* @__PURE__ */ t("div", { className: "text-[10px] text-slate-600 dark:text-slate-300", children: [
                w.registration_source === "manual_super_admin" ? "Manual Admin" : "Self-Registered",
                " · ",
                w.emailVerified ? "Email Verified" : "Unverified"
              ] })
            ] })
          },
          {
            key: "subscription",
            header: "Plan & Expiry",
            render: (w) => /* @__PURE__ */ t("div", { className: "text-xs", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50 uppercase", children: w.plan_id || "trial" }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: w.isLifetime ? "Lifetime Validity" : String(w.periodEnd || "").slice(0, 10) || "—" })
            ] })
          },
          {
            key: "usage",
            header: "Bots / Usage",
            render: (w) => /* @__PURE__ */ t("div", { className: "text-xs dn-ent-tabular", children: [
              /* @__PURE__ */ t("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: [
                w.assistantsCount || 0,
                " bots · ",
                w.installationsCount || 0,
                " installs"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                w.monthlyMessages || 0,
                " / ",
                w.msgLimit || 50,
                " msgs"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: [
                "Paid: $",
                Number(w.verifiedPaidUsd || 0).toFixed(2)
              ] })
            ] })
          },
          {
            key: "status",
            header: "Status / Login",
            render: (w) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ e($, { tone: w.status === "suspended" || w.userLocked ? "rose" : "emerald", children: w.userLocked ? "LOCKED" : String(w.status || "active").toUpperCase() }),
              /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: w.lastLoginAt ? `Login ${String(w.lastLoginAt).slice(0, 10)}` : `Reg ${String(w.created_at || "").slice(0, 10)}` })
            ] })
          },
          {
            key: "actions",
            header: "Actions",
            render: (w) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => se(w.id),
                className: "px-2.5 py-1.5 rounded-md dn-ent-btn-secondary text-xs font-semibold cursor-pointer inline-flex items-center gap-1",
                children: [
                  /* @__PURE__ */ e(Sa, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: "Manage" })
                ]
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ e(
      Ke,
      {
        open: !!R,
        onClose: () => d(null),
        title: k?.organization?.name || "Customer Account",
        subtitle: k?.users?.[0] ? `${k.users[0].name} (@${k.users[0].username || "user"}) · ${k.users[0].email}` : "Loading details...",
        footer: k && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            disabled: E,
            onClick: () => ce(k.organization.id),
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(Oe, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Enter Read-Only Support Studio" })
            ]
          }
        ),
        children: k && /* @__PURE__ */ t("div", { className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => q({ kind: "reset_password", org: k.organization, title: "Reset Customer Password", msg: "Generate a cryptographically random temporary password (displayed once) and require password change on next login? Existing sessions will be revoked immediately." }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  /* @__PURE__ */ e(Ie, { className: "w-3.5 h-3.5 text-indigo-600" }),
                  /* @__PURE__ */ e("span", { children: "Reset Password" })
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => q({ kind: "send_invite", org: k.organization, title: "Generate Account Invitation", msg: "Create a single-use expiring activation link (valid 7 days) so this customer can set their own password securely?" }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  /* @__PURE__ */ e(_n, { className: "w-3.5 h-3.5 text-indigo-600" }),
                  /* @__PURE__ */ e("span", { children: "Send Invite Link" })
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => q({ kind: "revoke_sessions", org: k.organization, title: "Revoke Active Sessions", msg: "Invalidate all active JWT sessions for all users in this customer workspace?" }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  /* @__PURE__ */ e(ja, { className: "w-3.5 h-3.5 text-amber-600" }),
                  /* @__PURE__ */ e("span", { children: "Revoke Sessions" })
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => q({
                  kind: "toggle_lock",
                  org: { ...k.organization, userLocked: k.users?.[0]?.locked },
                  title: k.users?.[0]?.locked ? "Unlock Account" : "Lock Customer Account",
                  msg: k.users?.[0]?.locked ? "Restore customer login and workspace access?" : "Immediately block customer login and suspend this workspace?"
                }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  k.users?.[0]?.locked ? /* @__PURE__ */ e(za, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ e(Lt, { className: "w-3.5 h-3.5 text-rose-600" }),
                  /* @__PURE__ */ e("span", { children: k.users?.[0]?.locked ? "Unlock Account" : "Lock / Suspend" })
                ]
              }
            )
          ] }),
          O && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-amber-900 dark:text-amber-200", children: "One-Time Temporary Credentials (Shown Once — Not Stored in Plaintext)" }),
            /* @__PURE__ */ t("div", { className: "font-mono text-slate-900 dark:text-white", children: [
              "Username/Email: ",
              O.email
            ] }),
            /* @__PURE__ */ t("div", { className: "font-mono text-slate-900 dark:text-white", children: [
              "Temp Password: ",
              /* @__PURE__ */ e("strong", { children: O.oneTimeTempPassword })
            ] }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => Ne(`Studio: ${location.origin}/nova-ai/studio/
Login: ${O.email}
Temp Password: ${O.oneTimeTempPassword}`), className: "px-2.5 py-1 rounded bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1", children: [
              /* @__PURE__ */ e(fe, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Copy Once" })
            ] })
          ] }),
          v && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1.5", children: [
            /* @__PURE__ */ t("div", { className: "font-bold text-indigo-900 dark:text-indigo-200", children: [
              "Single-Use Activation Invitation (Expires ",
              String(v.expiresAt).slice(0, 10),
              ")"
            ] }),
            /* @__PURE__ */ t("div", { className: "font-mono break-all text-slate-900 dark:text-slate-100", children: [
              location.origin,
              v.inviteUrl
            ] }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => Ne(`${location.origin}${v.inviteUrl}`), className: "px-2.5 py-1 rounded dn-ent-btn-primary text-xs font-semibold cursor-pointer inline-flex items-center gap-1", children: [
              /* @__PURE__ */ e(fe, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Copy Invitation URL" })
            ] })
          ] }),
          h && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-emerald-900 dark:text-emerald-200", children: "Audited Support Workspace Ready (Read-Only Default)" }),
            /* @__PURE__ */ t("a", { href: h.studioUrl, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 underline", children: [
              /* @__PURE__ */ e("span", { children: "Open Customer NOVA Studio in New Tab" }),
              /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Subscription & Entitlements" }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Plan: ",
              /* @__PURE__ */ e("strong", { className: "uppercase", children: k.subscription?.plan_id }),
              " · Mode: ",
              /* @__PURE__ */ e("strong", { children: k.subscription?.access_type || k.subscription?.mode })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Messages Used: ",
              /* @__PURE__ */ t("strong", { children: [
                k.usageMonth?.messages || 0,
                " / ",
                k.subscription?.msg_limit || 50
              ] }),
              " · Spend Cap: ",
              /* @__PURE__ */ t("strong", { children: [
                "$",
                k.subscription?.spend_cap_usd ?? 25
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Assistants (",
              k.assistants?.length || 0,
              " / ",
              k.subscription?.bot_limit || 1,
              "): ",
              (k.assistants || []).map((w) => w.name).join(", ") || "None yet"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Customer Account Delivery Summary" }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  const w = k.subscription || {}, U = k.users?.[0] || {}, H = k.assistants?.[0], me = [
                    `Business: ${k.organization.name}`,
                    `Username: ${U.username || ""}`,
                    `Email: ${U.email || ""}`,
                    `Studio Login URL: ${location.origin}/nova-ai/studio/`,
                    `Plan: ${w.plan_id} (${w.access_type || w.mode})`,
                    `Validity: ${w.is_lifetime ? "Lifetime" : String(w.current_period_end || "").slice(0, 10)}`,
                    `Limits: ${w.bot_limit} assistants, ${w.msg_limit} msgs/mo, $${w.spend_cap_usd ?? 25} AI spend cap`,
                    `Assistant: ${H?.name || "Not created yet"}`,
                    H?.widget_id ? `Embed Snippet: <script src="https://digitalsnova.com/nova/embed.js" data-widget-id="${H.widget_id}" async><\/script>` : ""
                  ].filter(Boolean).join(`
`);
                  Ne(me), S("Onboarding summary copied (credentials excluded cleanly).");
                },
                className: "px-3 py-1.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer inline-flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ e(fe, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: "Copy Onboarding Summary (No Secrets)" })
                ]
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      zt,
      {
        open: !!M,
        onClose: () => q(null),
        onConfirm: le,
        busy: E,
        title: M?.title || "Confirm Action",
        message: M?.msg || "",
        confirmLabel: "Proceed",
        tone: "indigo"
      }
    )
  ] });
}
function or({ saasOverview: a, onRefreshSaas: n, onNavigate: s }) {
  const r = Object.values(a?.saasSettings?.plans || {
    trial: { id: "trial", name: "Free Trial" },
    starter: { id: "starter", name: "Starter" },
    pro: { id: "pro", name: "Professional" },
    business: { id: "business", name: "Business" }
  }), [o, i] = b({
    customerName: "",
    businessName: "",
    username: "",
    email: "",
    phone: "",
    websiteUrl: "",
    country: "Pakistan",
    planId: "business",
    accessType: "complimentary_monthly",
    durationDays: 365,
    isLifetime: !1,
    monthlyMessages: 15e3,
    maxAssistants: 5,
    maxCrawlPages: 500,
    tokenLimit: 2e6,
    spendCapUsd: 25,
    dailyLimit: 500,
    accountStatus: "active",
    credentialMode: "temp_password",
    createInitialAssistant: !0,
    assistantName: ""
  }), [m, f] = b(!1), [l, N] = b(""), [y, A] = b(null);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · Onboarding",
        title: "Create Customer Account",
        subtitle: "Provision a client organization, assign complimentary or custom access, generate secure credentials and create their initial assistant.",
        actions: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => s("saas-customers"),
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
            children: "Back to Customer Directory"
          }
        )
      }
    ),
    l && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800", children: l }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: async (g) => {
        g.preventDefault(), f(!0), N(""), A(null);
        try {
          const L = await G("sa_customer_create", { method: "POST", body: o });
          if (!L.ok) throw new Error(L.error || "Failed to create customer");
          A(L), n && n();
        } catch (L) {
          N(L.message);
        } finally {
          f(!1);
        }
      }, className: "lg:col-span-7 dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "1. Customer & Business Details" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Full Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: o.customerName, onChange: (g) => i({ ...o, customerName: g.target.value }), placeholder: "Ayesha Siddiqui", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: o.businessName, onChange: (g) => i({ ...o, businessName: g.target.value }), placeholder: "Luxe Atelier", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Username *" }),
            /* @__PURE__ */ e("input", { required: !0, value: o.username, onChange: (g) => i({ ...o, username: g.target.value }), placeholder: "luxe_atelier", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Registered Email *" }),
            /* @__PURE__ */ e("input", { required: !0, type: "email", value: o.email, onChange: (g) => i({ ...o, email: g.target.value }), placeholder: "owner@luxeatelier.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone Number" }),
            /* @__PURE__ */ e("input", { value: o.phone, onChange: (g) => i({ ...o, phone: g.target.value }), placeholder: "+92 300 0000000", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Country" }),
            /* @__PURE__ */ e("input", { value: o.country, onChange: (g) => i({ ...o, country: g.target.value }), placeholder: "Pakistan", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { className: "sm:col-span-2", children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Website URL" }),
            /* @__PURE__ */ e("input", { type: "url", value: o.websiteUrl, onChange: (g) => i({ ...o, websiteUrl: g.target.value }), placeholder: "https://example-business.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 pt-2", children: "2. Subscription, Quota & Spend Caps" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Tier" }),
            /* @__PURE__ */ e("select", { value: o.planId, onChange: (g) => i({ ...o, planId: g.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: r.map((g) => /* @__PURE__ */ e("option", { value: g.id, children: g.name }, g.id)) })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ e("select", { value: o.accessType, onChange: (g) => i({ ...o, accessType: g.target.value, isLifetime: g.target.value === "complimentary_lifetime" }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: rr.map((g) => /* @__PURE__ */ e("option", { value: g.id, children: g.label }, g.id)) })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Duration (Days)" }),
            /* @__PURE__ */ e("input", { type: "number", disabled: o.isLifetime, value: o.durationDays, onChange: (g) => i({ ...o, durationDays: Number(g.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Messages Cap" }),
            /* @__PURE__ */ e("input", { type: "number", min: "10", value: o.monthlyMessages, onChange: (g) => i({ ...o, monthlyMessages: Number(g.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistants Allowed" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: o.maxAssistants, onChange: (g) => i({ ...o, maxAssistants: Number(g.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly AI Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: o.spendCapUsd, onChange: (g) => i({ ...o, spendCapUsd: Number(g.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 pt-2", children: "3. Credentials & Assistant Setup" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Credential Delivery Method" }),
            /* @__PURE__ */ t("select", { value: o.credentialMode, onChange: (g) => i({ ...o, credentialMode: g.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "temp_password", children: "Generate One-Time Temporary Password (Force Change)" }),
              /* @__PURE__ */ e("option", { value: "invite", children: "Send Single-Use Activation Invitation Link" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Account Status" }),
            /* @__PURE__ */ t("select", { value: o.accountStatus, onChange: (g) => i({ ...o, accountStatus: g.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "active", children: "Active Immediately" }),
              /* @__PURE__ */ e("option", { value: "suspended", children: "Suspended (Pre-Provisioned)" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: o.createInitialAssistant, onChange: (g) => i({ ...o, createInitialAssistant: g.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Also provision an initial AI Assistant for Platform Owner Onboarding" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: m, className: "w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ e(mt, { className: "w-4 h-4" }),
          /* @__PURE__ */ e("span", { children: m ? "Creating Account..." : "Create Customer Account & Grant Access" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "lg:col-span-5 dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Onboarding Summary & Credentials" }),
        y ? /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-emerald-900 dark:text-emerald-200", children: "Account Created Successfully" }),
            /* @__PURE__ */ t("div", { className: "text-slate-800 dark:text-slate-200", children: [
              "Organization ID: ",
              /* @__PURE__ */ e("code", { children: y.organization?.id })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-800 dark:text-slate-200", children: [
              "Username: ",
              /* @__PURE__ */ e("code", { children: y.user?.username }),
              " · Email: ",
              /* @__PURE__ */ e("code", { children: y.user?.email })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-800 dark:text-slate-200", children: [
              "Studio Login: ",
              /* @__PURE__ */ e("code", { children: "/nova-ai/studio/" })
            ] })
          ] }),
          y.oneTimeTempPassword && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-amber-900 dark:text-amber-200", children: "Temporary Password (Shown Once)" }),
            /* @__PURE__ */ e("div", { className: "font-mono text-sm font-bold text-slate-900 dark:text-white", children: y.oneTimeTempPassword }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => Ne(`Business: ${y.onboardingSummary.businessName}
Studio: ${location.origin}/nova-ai/studio/
Username: ${y.user.username}
Email: ${y.user.email}
Temporary Password: ${y.oneTimeTempPassword}`),
                className: "px-3 py-1.5 rounded-lg bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1",
                children: [
                  /* @__PURE__ */ e(fe, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: "Copy Login Instructions" })
                ]
              }
            )
          ] }),
          y.inviteUrl && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-indigo-900 dark:text-indigo-200", children: "Single-Use Activation Link" }),
            /* @__PURE__ */ t("div", { className: "font-mono break-all text-slate-900 dark:text-slate-100", children: [
              location.origin,
              y.inviteUrl
            ] }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => Ne(`${location.origin}${y.inviteUrl}`), className: "px-3 py-1 rounded dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center gap-1", children: [
              /* @__PURE__ */ e(fe, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Copy Invitation Link" })
            ] })
          ] }),
          y.assistant && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => s("saas-assistants"),
              className: "w-full py-2 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer",
              children: "Open Assisted Onboarding & Start Website Research →"
            }
          )
        ] }) : /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 space-y-2", children: [
          /* @__PURE__ */ e("p", { children: "Submit the form to create a verified customer workspace in SQLite without requiring checkout." }),
          /* @__PURE__ */ e("p", { children: "Temporary passwords are hashed immediately with Argon2id/Bcrypt, displayed only once, and flagged with mandatory password rotation on first login." })
        ] })
      ] })
    ] })
  ] });
}
function lr() {
  const [a, n] = b([]), [s, r] = b([]), [o, i] = b(""), [m, f] = b("Assist customer with website crawl and robot customization"), [l, N] = b(!0), [y, A] = b(null), [c, g] = b(!1), L = async () => {
    const [d, k] = await Promise.all([G("sa_customers_list"), G("sa_support_sessions")]);
    d?.ok && (n(d.customers || []), !o && (d.customers || [])[0] && i(d.customers[0].id)), k?.ok && r(k.sessions || []);
  };
  return ne(() => {
    L();
  }, []), /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Platform Management · Audited Support",
        title: "Customer Workspace Support Access",
        subtitle: "Inspect any customer's NOVA Studio workspace via time-limited, audited support tokens without ever using their password.",
        badge: /* @__PURE__ */ e($, { tone: "amber", children: "Read-Only Default · Audited" })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: async (d) => {
        if (d.preventDefault(), !o) return;
        g(!0);
        const k = await G("sa_support_enter", {
          method: "POST",
          body: { organizationId: o, reason: m, readOnly: l, durationMinutes: 30 }
        });
        g(!1), k?.ok && (A(k), L());
      }, className: "lg:col-span-5 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Launch Support Session (30 Min TTL)" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Target Customer Organization" }),
          /* @__PURE__ */ e("select", { value: o, onChange: (d) => i(d.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: a.map((d) => /* @__PURE__ */ t("option", { value: d.id, children: [
            d.name,
            " (",
            d.ownerEmail,
            ")"
          ] }, d.id)) })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Audit Reason (Logged)" }),
          /* @__PURE__ */ e("input", { required: !0, value: m, onChange: (d) => f(d.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: l, onChange: (d) => N(d.target.checked) }),
          /* @__PURE__ */ e("span", { children: "Read-Only Inspection Mode (Recommended)" })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: c || !o, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: c ? "Authorizing..." : "Start Support Session" }),
        y && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5", children: [
          /* @__PURE__ */ t("div", { className: "font-bold text-emerald-900 dark:text-emerald-200", children: [
            "Support Token Ready for ",
            y.organizationName
          ] }),
          /* @__PURE__ */ t("a", { href: y.studioUrl, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 underline", children: [
            /* @__PURE__ */ e("span", { children: "Open NOVA Studio Support View" }),
            /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-7", children: /* @__PURE__ */ e(
        be,
        {
          rows: s,
          rowKey: (d) => d.id,
          emptyTitle: "No support sessions recorded",
          emptyDescription: "Time-limited Super Admin inspection sessions appear here.",
          columns: [
            { key: "org", header: "Customer", render: (d) => /* @__PURE__ */ e("span", { className: "font-semibold", children: d.organizationName }) },
            { key: "reason", header: "Audit Reason", render: (d) => /* @__PURE__ */ e("span", { className: "text-xs", children: d.reason }) },
            { key: "mode", header: "Mode", render: (d) => /* @__PURE__ */ e($, { tone: d.read_only ? "indigo" : "amber", children: d.read_only ? "Read-Only" : "Write Allowed" }) },
            { key: "expires", header: "Expires / Ended", render: (d) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: d.ended_at ? `Ended ${d.ended_at.slice(11, 19)}` : String(d.expires_at).slice(0, 16) }) }
          ]
        }
      ) })
    ] })
  ] });
}
function dr({ theme: a = {}, assistantName: n = "NOVA Assistant" }) {
  const s = a.primaryColor || "#5B46F6", r = a.secondaryColor || "#14B8A6", o = a.robotBodyColor || "#FFFFFF", i = a.visorColor || "#0B1328", m = a.eyeGlowColor || "#60A5FA", f = a.accentGlowColor || s, l = a.surfaceTheme === "dark";
  return /* @__PURE__ */ t("div", { className: `rounded-2xl border p-4 space-y-3 ${l ? "bg-slate-950 border-slate-800 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[11px] font-semibold", children: [
      /* @__PURE__ */ e("span", { children: "Live Robot & Widget Preview" }),
      /* @__PURE__ */ t($, { tone: "indigo", children: [
        a.avatarMode || "nova_robot",
        " · ",
        a.position || "right"
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm", children: [
      /* @__PURE__ */ t("div", { style: { background: `linear-gradient(135deg, ${s}, ${r})` }, className: "px-3.5 py-2.5 text-white flex items-center gap-2.5", children: [
        /* @__PURE__ */ e("div", { className: "w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 120 124", width: "28", height: "28", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("rect", { x: "57.5", y: "6", width: "5", height: "11", rx: "2.5", fill: f }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "6", r: "4.5", fill: m }),
          /* @__PURE__ */ e("rect", { x: "22", y: "18", width: "76", height: "54", rx: "25", fill: o, stroke: f, strokeWidth: "3" }),
          /* @__PURE__ */ e("rect", { x: "30", y: "26", width: "60", height: "38", rx: "17", fill: i }),
          /* @__PURE__ */ e("rect", { x: "40", y: "38", width: "11", height: "14", rx: "5.5", fill: m }),
          /* @__PURE__ */ e("rect", { x: "69", y: "38", width: "11", height: "14", rx: "5.5", fill: m })
        ] }) }),
        /* @__PURE__ */ t("div", { className: "min-w-0", children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold truncate", style: { fontFamily: a.fontFamily || "Inter" }, children: n }),
          /* @__PURE__ */ e("div", { className: "text-[10px] opacity-90", children: "Online · Branded AI Assistant" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: `p-3 space-y-2 text-xs ${l ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800"}`, style: { fontFamily: a.fontFamily || "Inter" }, children: [
        a.showLauncherGreeting && /* @__PURE__ */ e("div", { className: `p-2 rounded-lg border text-[11px] ${l ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"}`, children: a.launcherGreeting || "Hi! Questions? Ask our AI assistant." }),
        /* @__PURE__ */ e("div", { className: "flex justify-end", children: /* @__PURE__ */ e("div", { style: { filter: `drop-shadow(0 10px 16px ${f}55)` }, className: "inline-flex items-center justify-center bg-transparent", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 120 132", width: "66", height: "72", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("ellipse", { cx: "60", cy: "122", rx: "28", ry: "6", fill: "#0F172A", opacity: "0.22" }),
          /* @__PURE__ */ e("rect", { x: "57.5", y: "10", width: "5", height: "12", rx: "2.5", fill: "#94A3B8" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "9", r: "5", fill: m }),
          /* @__PURE__ */ e("path", { d: "M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z", fill: o, stroke: "#94A3B8", strokeWidth: "1.5" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "91", r: "7.5", fill: i, stroke: "#94A3B8", strokeWidth: "1.3" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "91", r: "4.2", fill: m }),
          /* @__PURE__ */ e("ellipse", { cx: "26", cy: "90", rx: "6", ry: "10", transform: "rotate(14 26 90)", fill: o, stroke: "#94A3B8", strokeWidth: "1.35" }),
          /* @__PURE__ */ e("ellipse", { cx: "94", cy: "90", rx: "6", ry: "10", transform: "rotate(-14 94 90)", fill: o, stroke: "#94A3B8", strokeWidth: "1.35" }),
          /* @__PURE__ */ e("rect", { x: "22", y: "21", width: "76", height: "54", rx: "26", fill: o, stroke: "#94A3B8", strokeWidth: "1.65" }),
          /* @__PURE__ */ e("rect", { x: "16.5", y: "40", width: "7.5", height: "16", rx: "3.75", fill: f }),
          /* @__PURE__ */ e("rect", { x: "96", y: "40", width: "7.5", height: "16", rx: "3.75", fill: f }),
          /* @__PURE__ */ e("rect", { x: "30", y: "29", width: "60", height: "38", rx: "17", fill: i, stroke: "#475569", strokeWidth: "1.4" }),
          /* @__PURE__ */ e("rect", { x: "39.5", y: "39.5", width: "11.5", height: "14.5", rx: "5.75", fill: m }),
          /* @__PURE__ */ e("rect", { x: "69", y: "39.5", width: "11.5", height: "14.5", rx: "5.75", fill: m })
        ] }) }) })
      ] })
    ] })
  ] });
}
function cr({ onRefreshSaas: a }) {
  const [n, s] = b([]), [r, o] = b([]), [i, m] = b({
    organizationId: "",
    planId: "business",
    accessType: "complimentary_lifetime",
    isLifetime: !0,
    durationDays: 365,
    maxAssistants: 5,
    monthlyMessages: 15e3,
    maxCrawlPages: 2e3,
    tokenLimit: 2e6,
    spendCapUsd: 25,
    allowedDomainsText: "",
    assignImmediately: !0
  }), [f, l] = b(""), [N, y] = b(!1), [A, c] = b(""), g = async () => {
    const [d, k] = await Promise.all([G("sa_licenses_list"), G("sa_customers_list")]);
    d?.ok && s(d.licenses || []), k?.ok && o(k.customers || []);
  };
  ne(() => {
    g();
  }, []);
  const L = async (d) => {
    d.preventDefault(), y(!0), c("");
    const k = i.allowedDomainsText.split(",").map((E) => E.trim()).filter(Boolean), u = await G("sa_license_generate", {
      method: "POST",
      body: { ...i, allowedDomains: k }
    });
    if (y(!1), !u.ok) return c(`Error: ${u.error}`);
    l(u.oneTimeActivationCode || ""), c("Cryptographic license generated cleanly."), g(), a && a();
  }, R = async (d, k) => {
    (await G("sa_license_update", { method: "POST", body: { licenseId: d, ...k } }))?.ok && (c(`License ${d} updated.`), g(), a && a());
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · Licensing",
        title: "License & Access Generator",
        subtitle: "Generate cryptographically secure complimentary or custom SaaS licenses with explicit quotas and AI spend caps.",
        badge: /* @__PURE__ */ t($, { tone: "indigo", children: [
          n.length,
          " Licenses"
        ] })
      }
    ),
    A && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: A }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => c(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: L, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Generate Cryptographic License" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assign Customer Organization (Optional)" }),
          /* @__PURE__ */ t("select", { value: i.organizationId, onChange: (d) => m({ ...i, organizationId: d.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
            /* @__PURE__ */ e("option", { value: "", children: "Unassigned (Customer Redeems Later)" }),
            r.map((d) => /* @__PURE__ */ t("option", { value: d.id, children: [
              d.name,
              " (",
              d.ownerEmail,
              ")"
            ] }, d.id))
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Tier" }),
            /* @__PURE__ */ t("select", { value: i.planId, onChange: (d) => m({ ...i, planId: d.target.value }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "starter", children: "Starter" }),
              /* @__PURE__ */ e("option", { value: "pro", children: "Professional" }),
              /* @__PURE__ */ e("option", { value: "business", children: "Business" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ t("select", { value: i.accessType, onChange: (d) => m({ ...i, accessType: d.target.value, isLifetime: d.target.value === "complimentary_lifetime" }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "complimentary_lifetime", children: "Complimentary Lifetime" }),
              /* @__PURE__ */ e("option", { value: "complimentary_annual", children: "Complimentary Yearly" }),
              /* @__PURE__ */ e("option", { value: "complimentary_monthly", children: "Complimentary Monthly" }),
              /* @__PURE__ */ e("option", { value: "partner", children: "Partner License" }),
              /* @__PURE__ */ e("option", { value: "enterprise", children: "Enterprise License" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistants Limit" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: i.maxAssistants, onChange: (d) => m({ ...i, maxAssistants: Number(d.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Messages" }),
            /* @__PURE__ */ e("input", { type: "number", min: "50", value: i.monthlyMessages, onChange: (d) => m({ ...i, monthlyMessages: Number(d.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Token Cap / mo" }),
            /* @__PURE__ */ e("input", { type: "number", min: "10000", value: i.tokenLimit, onChange: (d) => m({ ...i, tokenLimit: Number(d.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: i.spendCapUsd, onChange: (d) => m({ ...i, spendCapUsd: Number(d.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        !i.isLifetime && /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Validity Days" }),
          /* @__PURE__ */ e("input", { type: "number", min: "1", value: i.durationDays, onChange: (d) => m({ ...i, durationDays: Number(d.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Allowed Domains (comma separated, optional)" }),
          /* @__PURE__ */ e("input", { value: i.allowedDomainsText, onChange: (d) => m({ ...i, allowedDomainsText: d.target.value }), placeholder: "example.com, shop.example.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: i.assignImmediately, onChange: (d) => m({ ...i, assignImmediately: d.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Activate immediately if organization selected" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: N, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(Ie, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: N ? "Generating..." : "Generate Server-Signed License" })
        ] }),
        f && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5", children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-amber-900 dark:text-amber-200", children: "One-Time Activation Code (Stored Hashed via SHA-256)" }),
          /* @__PURE__ */ e("div", { className: "font-mono text-sm font-bold text-slate-900 dark:text-white select-all", children: f }),
          /* @__PURE__ */ t("button", { type: "button", onClick: () => Ne(f), className: "px-2.5 py-1 rounded bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1", children: [
            /* @__PURE__ */ e(fe, { className: "w-3 h-3" }),
            /* @__PURE__ */ e("span", { children: "Copy Activation Code" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        be,
        {
          rows: n,
          rowKey: (d) => d.id,
          emptyTitle: "No SaaS licenses generated yet",
          emptyDescription: "Generate a complimentary or enterprise license code to get started.",
          columns: [
            {
              key: "code",
              header: "Masked Code",
              render: (d) => /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-mono font-bold text-slate-900 dark:text-slate-50", children: d.masked_code }),
                /* @__PURE__ */ t("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: [
                  d.access_type,
                  " · ",
                  d.plan_id
                ] })
              ] })
            },
            { key: "org", header: "Customer", render: (d) => /* @__PURE__ */ e("span", { className: "font-semibold", children: d.organizationName || "Unassigned" }) },
            {
              key: "quotas",
              header: "Quotas & Cap",
              render: (d) => /* @__PURE__ */ t("div", { className: "text-xs dn-ent-tabular", children: [
                /* @__PURE__ */ t("div", { children: [
                  d.max_assistants,
                  " bots · ",
                  Number(d.monthly_messages).toLocaleString(),
                  " msgs"
                ] }),
                /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                  "Cap: $",
                  Number(d.spend_cap_usd || 25).toFixed(2),
                  "/mo"
                ] })
              ] })
            },
            { key: "exp", header: "Validity", render: (d) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: d.is_lifetime ? "Lifetime" : String(d.expiry_date || "").slice(0, 10) }) },
            { key: "status", header: "Status", render: (d) => /* @__PURE__ */ e($, { tone: d.status === "active" ? "emerald" : "rose", children: String(d.status).toUpperCase() }) },
            {
              key: "actions",
              header: "Controls",
              render: (d) => /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-1.5", children: [
                /* @__PURE__ */ e("button", { type: "button", onClick: () => R(d.id, { extendDays: 30 }), className: "px-2 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer", children: "+30d" }),
                d.status === "active" ? /* @__PURE__ */ e("button", { type: "button", onClick: () => R(d.id, { status: "suspended" }), className: "px-2 py-1 rounded bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[11px] font-semibold cursor-pointer", children: "Suspend" }) : /* @__PURE__ */ e("button", { type: "button", onClick: () => R(d.id, { status: "active" }), className: "px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold cursor-pointer", children: "Reactivate" }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => R(d.id, { status: "revoked" }), className: "px-2 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer", children: "Revoke" })
              ] })
            }
          ]
        }
      ) })
    ] })
  ] });
}
function mr() {
  const [a, n] = b([]), [s, r] = b({
    code: "",
    voucherType: "complimentary_single",
    planId: "business",
    durationDays: 30,
    isLifetime: !1,
    discountPercent: 100,
    discountAmountUsd: 0,
    maxRedemptions: 1,
    allowedDomain: ""
  }), [o, i] = b(""), m = async () => {
    const l = await G("sa_vouchers_list");
    l?.ok && n(l.vouchers || []);
  };
  ne(() => {
    m();
  }, []);
  const f = async (l) => {
    l.preventDefault();
    const N = await G("sa_voucher_create", { method: "POST", body: s });
    if (!N.ok) return i(`Error: ${N.error}`);
    i(`Created activation/discount code: ${N.voucher.code}`), r({ ...s, code: "" }), m();
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Finance & Billing · Promotions & Codes",
        title: "Activation Codes & Discount Coupons",
        subtitle: "Issue single-use complimentary activation codes, partner codes, trial extensions and percentage or fixed-amount coupons.",
        badge: /* @__PURE__ */ t($, { tone: "indigo", children: [
          a.length,
          " Codes"
        ] })
      }
    ),
    o && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: o }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => i(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: f, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Create Voucher / Activation Code" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Custom Code (Blank = Random Secure)" }),
          /* @__PURE__ */ e("input", { value: s.code, onChange: (l) => r({ ...s, code: l.target.value.toUpperCase() }), placeholder: "NOVA-BIZ-2026", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono uppercase" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Voucher Type" }),
          /* @__PURE__ */ t("select", { value: s.voucherType, onChange: (l) => r({ ...s, voucherType: l.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
            /* @__PURE__ */ e("option", { value: "complimentary_single", children: "Single-Use Complimentary Activation" }),
            /* @__PURE__ */ e("option", { value: "promo_limited", children: "Limited-Use Promotional Code" }),
            /* @__PURE__ */ e("option", { value: "discount_100", children: "100% Discount Voucher" }),
            /* @__PURE__ */ e("option", { value: "discount_percent", children: "Percentage Discount Coupon" }),
            /* @__PURE__ */ e("option", { value: "discount_fixed", children: "Fixed USD Discount Coupon" }),
            /* @__PURE__ */ e("option", { value: "partner_code", children: "Partner Access Code" }),
            /* @__PURE__ */ e("option", { value: "trial_extension", children: "Trial Extension Voucher" }),
            /* @__PURE__ */ e("option", { value: "custom_activation", children: "Custom Subscription Activation" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Target Plan" }),
            /* @__PURE__ */ t("select", { value: s.planId, onChange: (l) => r({ ...s, planId: l.target.value }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "starter", children: "Starter" }),
              /* @__PURE__ */ e("option", { value: "pro", children: "Professional" }),
              /* @__PURE__ */ e("option", { value: "business", children: "Business" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Max Redemptions" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: s.maxRedemptions, onChange: (l) => r({ ...s, maxRedemptions: Number(l.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Duration (Days)" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: s.durationDays, onChange: (l) => r({ ...s, durationDays: Number(l.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Discount (%)" }),
            /* @__PURE__ */ e("input", { type: "number", min: "0", max: "100", value: s.discountPercent, onChange: (l) => r({ ...s, discountPercent: Number(l.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Allowed Domain Restriction (Optional)" }),
          /* @__PURE__ */ e("input", { value: s.allowedDomain, onChange: (l) => r({ ...s, allowedDomain: l.target.value }), placeholder: "domain.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e($t, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: "Generate Code" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        be,
        {
          rows: a,
          rowKey: (l) => l.id,
          emptyTitle: "No vouchers or activation codes created",
          emptyDescription: "Generated codes can be redeemed immediately inside NOVA Studio Billing.",
          columns: [
            {
              key: "code",
              header: "Code",
              render: (l) => /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ e("span", { className: "font-mono font-bold text-slate-900 dark:text-slate-50", children: l.code }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => Ne(l.code), className: "p-1 rounded dn-ent-btn-secondary cursor-pointer", title: "Copy code", children: /* @__PURE__ */ e(fe, { className: "w-3 h-3" }) })
              ] })
            },
            { key: "type", header: "Type & Plan", render: (l) => /* @__PURE__ */ t("span", { className: "text-xs", children: [
              l.voucher_type,
              " · ",
              /* @__PURE__ */ e("strong", { children: l.plan_id })
            ] }) },
            { key: "usage", header: "Redemptions", render: (l) => /* @__PURE__ */ t("span", { className: "font-mono text-xs dn-ent-tabular", children: [
              l.redemption_count,
              " / ",
              l.max_redemptions
            ] }) },
            { key: "status", header: "Status", render: (l) => /* @__PURE__ */ e($, { tone: l.status === "active" ? "emerald" : "neutral", children: String(l.status).toUpperCase() }) },
            {
              key: "action",
              header: "Toggle",
              render: (l) => /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: async () => {
                    await G("sa_voucher_toggle", { method: "POST", body: { voucherId: l.id } }), m();
                  },
                  className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-xs font-semibold cursor-pointer",
                  children: l.status === "active" ? "Disable" : "Enable"
                }
              )
            }
          ]
        }
      ) })
    ] })
  ] });
}
function ur({ onRefreshSaas: a }) {
  const [n, s] = b({ accounts: [], summary: {}, paidRevenueContributionUsd: 0 }), [r, o] = b([]), [i, m] = b({
    organizationId: "",
    planId: "business",
    accessType: "complimentary_lifetime",
    isLifetime: !0,
    durationDays: 365,
    msgLimit: 15e3,
    tokenLimit: 2e6,
    spendCapUsd: 25
  }), [f, l] = b(""), N = async () => {
    const [c, g] = await Promise.all([G("sa_complimentary_usage"), G("sa_customers_list")]);
    c?.ok && s(c), g?.ok && (o(g.customers || []), !i.organizationId && (g.customers || [])[0] && m((L) => ({ ...L, organizationId: g.customers[0].id })));
  };
  ne(() => {
    N();
  }, []);
  const y = async (c) => {
    c.preventDefault();
    const g = await G("sa_complimentary_grant", { method: "POST", body: i });
    if (!g.ok) return l(`Error: ${g.error}`);
    l("Complimentary entitlement & monthly AI spend cap applied ($0 paid revenue recorded)."), N(), a && a();
  }, A = n.summary || {};
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Finance & Billing · Non-Revenue Access",
        title: "Complimentary Access & Cost Controls",
        subtitle: "Grant free or lifetime plans while strictly excluding them from paid revenue and enforcing monthly AI cost caps.",
        badge: /* @__PURE__ */ e($, { tone: "emerald", children: "Paid Revenue Contribution: $0.00" })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(K, { label: "Complimentary / Free Orgs", value: Number(A.orgsCount || n.accounts?.length || 0), icon: Be, tone: "indigo" }),
      /* @__PURE__ */ e(K, { label: "Paid Revenue Counted", value: "$0.00", subtext: "Strictly excluded from MRR/ARR", icon: Je, tone: "emerald" }),
      /* @__PURE__ */ e(K, { label: "Complimentary Messages", value: Number(A.messages || 0).toLocaleString(), icon: ot, tone: "amber" }),
      /* @__PURE__ */ e(K, { label: "Actual Free Account AI Cost", value: `$${Number(A.aiCostUsd || 0).toFixed(5)}`, subtext: "Tracked directly from usage_events", icon: Et, tone: "rose" })
    ] }),
    f && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: f }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => l(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: y, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Grant Complimentary Entitlement" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Organization" }),
          /* @__PURE__ */ e("select", { value: i.organizationId, onChange: (c) => m({ ...i, organizationId: c.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: r.map((c) => /* @__PURE__ */ t("option", { value: c.id, children: [
            c.name,
            " (",
            c.ownerEmail,
            ")"
          ] }, c.id)) })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan" }),
            /* @__PURE__ */ t("select", { value: i.planId, onChange: (c) => m({ ...i, planId: c.target.value }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "starter", children: "Starter" }),
              /* @__PURE__ */ e("option", { value: "pro", children: "Professional" }),
              /* @__PURE__ */ e("option", { value: "business", children: "Business" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ t("select", { value: i.accessType, onChange: (c) => m({ ...i, accessType: c.target.value, isLifetime: c.target.value === "complimentary_lifetime" }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "complimentary_lifetime", children: "Complimentary Lifetime" }),
              /* @__PURE__ */ e("option", { value: "complimentary_annual", children: "Complimentary Annual" }),
              /* @__PURE__ */ e("option", { value: "complimentary_monthly", children: "Complimentary Monthly" }),
              /* @__PURE__ */ e("option", { value: "partner", children: "Partner Access" }),
              /* @__PURE__ */ e("option", { value: "demo", children: "Demo Account" }),
              /* @__PURE__ */ e("option", { value: "internal", children: "Internal Company" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Messages Cap" }),
            /* @__PURE__ */ e("input", { type: "number", min: "10", value: i.msgLimit, onChange: (c) => m({ ...i, msgLimit: Number(c.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly AI Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: i.spendCapUsd, onChange: (c) => m({ ...i, spendCapUsd: Number(c.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: "Apply Bounded Free Entitlement" })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        be,
        {
          rows: n.accounts || [],
          rowKey: (c) => c.organizationId,
          emptyTitle: "No complimentary accounts active",
          emptyDescription: "Grant complimentary or trial access to monitor actual AI costs separately from revenue.",
          columns: [
            { key: "org", header: "Customer", render: (c) => /* @__PURE__ */ e("span", { className: "font-semibold", children: c.organizationName }) },
            { key: "access", header: "Plan & Type", render: (c) => /* @__PURE__ */ t("span", { className: "text-xs uppercase font-medium", children: [
              c.planId,
              " · ",
              String(c.accessType).replace(/_/g, " ")
            ] }) },
            { key: "usage", header: "Usage vs Quota", render: (c) => /* @__PURE__ */ t("span", { className: "text-xs dn-ent-tabular", children: [
              c.messagesUsed,
              " / ",
              c.msgLimit,
              " msgs · $",
              Number(c.spendCapUsd).toFixed(2),
              " cap"
            ] }) },
            { key: "cost", header: "AI Cost (USD)", render: (c) => /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-rose-600 dark:text-rose-400", children: [
              "$",
              Number(c.aiCostUsd || 0).toFixed(5)
            ] }) },
            { key: "rev", header: "Paid Revenue", render: () => /* @__PURE__ */ e($, { tone: "neutral", children: "$0.00 (Free)" }) }
          ]
        }
      ) })
    ] })
  ] });
}
function pr({ saasOverview: a, onRefreshSaas: n }) {
  const [s, r] = b([]), [o, i] = b([]), [m, f] = b({ organizationId: "", name: "", websiteUrl: "" }), [l, N] = b(null), [y, A] = b(null), [c, g] = b({
    primaryColor: "#5B46F6",
    secondaryColor: "#14B8A6",
    robotBodyColor: "#FFFFFF",
    visorColor: "#0B1328",
    eyeGlowColor: "#60A5FA",
    accentGlowColor: "#5B46F6",
    headerTheme: "gradient",
    fontFamily: "Plus Jakarta Sans",
    surfaceTheme: "light",
    position: "right",
    sizePreset: "medium",
    robotSizePx: 87,
    bottomOffset: 20,
    sideOffset: 20,
    avatarMode: "nova_robot",
    showLauncherGreeting: !1,
    launcherGreeting: "Hi! Questions? Ask our AI assistant.",
    animationEnabled: !0
  }), [L, R] = b(!1), [d, k] = b(""), u = async () => {
    const [x, v] = await Promise.all([G("sa_assistants_list"), G("sa_customers_list")]);
    x?.ok && r(x.assistants || []), v?.ok && (i(v.customers || []), !m.organizationId && (v.customers || [])[0] && f((P) => ({ ...P, organizationId: v.customers[0].id })));
  };
  ne(() => {
    u();
  }, []);
  const E = async (x) => {
    x.preventDefault(), R(!0), k("Running plug-and-play setup: research, catalog extraction, branded robot & knowledge validation...");
    const v = await G("sa_assistant_one_click_setup", { method: "POST", body: { organizationId: m.organizationId, name: m.name, websiteUrl: m.websiteUrl } });
    if (R(!1), !v.ok) return k(`Error: ${v.error}`);
    A(v), k(`Auto setup ready for "${v.assistant.name}" — ${v.readiness?.pagesCrawled || 0} pages, ${v.readiness?.productsCount || 0} products (${v.readiness?.platform || "Custom HTML"}).`), N(v.assistant), u(), n && n();
  }, C = async (x) => {
    R(!0), k("Running SSRF-hardened autonomous website research...");
    const v = await G("sa_research_start", {
      method: "POST",
      body: { assistantId: x.id, url: x.website_url, maxPages: 8, sandboxPreview: !0 }
    });
    R(!1), A(v), k(v.ok ? `Indexed ${v.pagesIndexed} page(s) (${v.businessProfile?.platform} · ${v.structuredProducts?.length || 0} structured products discovered).` : `Error: ${v.error}`), u();
  }, D = async () => {
    if (!l) return;
    R(!0);
    const x = await G("sa_assistant_save_config", {
      method: "POST",
      body: { assistantId: l.id, theme: c, onboardingStep: 8 }
    });
    R(!1), k(x.ok ? `Published animated NOVA robot branding to ${l.name} (live embeds update automatically).` : `Error: ${x.error}`);
  }, O = !!(a?.saasSettings || {}).globalKillSwitch;
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · Assisted Onboarding",
        title: "AI Assistants, Research & Robot Studio",
        subtitle: "Create customer assistants, run autonomous website & product discovery, and customize the animated NOVA robot.",
        badge: /* @__PURE__ */ e($, { tone: O ? "rose" : "emerald", children: O ? "Global Kill Switch ON" : `${s.length} Assistants` }),
        actions: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: async () => {
              await G("sa_kill_switch", { method: "POST", body: { globalKillSwitch: !O } }), n && n();
            },
            className: `px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${O ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}`,
            children: O ? "Resume Client Widgets" : "Emergency Kill Switch"
          }
        )
      }
    ),
    d && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: d }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => k(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: E, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Platform Owner Assisted Onboarding" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Select Customer" }),
          /* @__PURE__ */ e("select", { value: m.organizationId, onChange: (x) => f({ ...m, organizationId: x.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: o.map((x) => /* @__PURE__ */ t("option", { value: x.id, children: [
            x.name,
            " (",
            x.ownerEmail,
            ")"
          ] }, x.id)) })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistant Name" }),
          /* @__PURE__ */ e("input", { required: !0, value: m.name, onChange: (x) => f({ ...m, name: x.target.value }), placeholder: "Acme Concierge AI", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Website URL" }),
          /* @__PURE__ */ e("input", { required: !0, type: "url", value: m.websiteUrl, onChange: (x) => f({ ...m, websiteUrl: x.target.value }), placeholder: "https://example-client.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: L, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(ot, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: "Create Customer Assistant" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        be,
        {
          rows: s,
          rowKey: (x) => x.id,
          emptyTitle: "No AI assistants created yet",
          emptyDescription: "Create an assistant for a customer to launch autonomous research and robot branding.",
          columns: [
            {
              key: "bot",
              header: "Assistant / Widget ID",
              render: (x) => /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: x.name }),
                /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: x.widget_id })
              ] })
            },
            { key: "org", header: "Customer", render: (x) => /* @__PURE__ */ e("span", { className: "font-medium", children: x.organizationName }) },
            { key: "domain", header: "Domain", render: (x) => /* @__PURE__ */ e("span", { className: "text-xs", children: x.primary_domain || "—" }) },
            { key: "status", header: "Status", render: (x) => /* @__PURE__ */ e($, { tone: x.status === "active" ? "emerald" : "amber", children: x.status }) },
            {
              key: "actions",
              header: "Onboarding Actions",
              render: (x) => /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-1.5", children: [
                /* @__PURE__ */ t("button", { type: "button", onClick: () => C(x), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Pn, { className: "w-3 h-3 text-indigo-600" }),
                  /* @__PURE__ */ e("span", { children: "Research" })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                  N(x), A(null);
                }, className: "px-2.5 py-1 rounded dn-ent-btn-primary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(ms, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: "Robot Studio" })
                ] })
              ] })
            }
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e(
      Ke,
      {
        open: !!l,
        onClose: () => N(null),
        title: `Robot Customizer & Research: ${l?.name || ""}`,
        subtitle: l?.primary_domain || l?.website_url || "Configure animated robot & inspect indexed products",
        footer: /* @__PURE__ */ e("button", { type: "button", disabled: L, onClick: D, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Publish Robot Appearance" }),
        children: l && /* @__PURE__ */ t("div", { className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ e(dr, { theme: c, assistantName: l.name }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Primary Accent" }),
              /* @__PURE__ */ e("input", { type: "color", value: c.primaryColor, onChange: (x) => g({ ...c, primaryColor: x.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Secondary Gradient" }),
              /* @__PURE__ */ e("input", { type: "color", value: c.secondaryColor, onChange: (x) => g({ ...c, secondaryColor: x.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Robot Body Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: c.robotBodyColor, onChange: (x) => g({ ...c, robotBodyColor: x.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Visor Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: c.visorColor, onChange: (x) => g({ ...c, visorColor: x.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Eye Glow Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: c.eyeGlowColor, onChange: (x) => g({ ...c, eyeGlowColor: x.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Surface Theme" }),
              /* @__PURE__ */ t("select", { value: c.surfaceTheme, onChange: (x) => g({ ...c, surfaceTheme: x.target.value }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "light", children: "Light Mode" }),
                /* @__PURE__ */ e("option", { value: "dark", children: "Dark Mode" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Position" }),
              /* @__PURE__ */ t("select", { value: c.position, onChange: (x) => g({ ...c, position: x.target.value }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "right", children: "Bottom Right" }),
                /* @__PURE__ */ e("option", { value: "left", children: "Bottom Left" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Robot Size (px)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "48", max: "140", value: c.robotSizePx || 87, onChange: (x) => g({ ...c, robotSizePx: Number(x.target.value) }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Bottom / Side Gap (px)" }),
              /* @__PURE__ */ t("div", { className: "flex gap-1", children: [
                /* @__PURE__ */ e("input", { type: "number", min: "0", max: "180", value: c.bottomOffset ?? 20, onChange: (x) => g({ ...c, bottomOffset: Number(x.target.value) }), className: "w-1/2 px-2 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" }),
                /* @__PURE__ */ e("input", { type: "number", min: "0", max: "180", value: c.sideOffset ?? 20, onChange: (x) => g({ ...c, sideOffset: Number(x.target.value) }), className: "w-1/2 px-2 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
            /* @__PURE__ */ e("input", { type: "checkbox", checked: !!c.showLauncherGreeting, onChange: (x) => g({ ...c, showLauncherGreeting: x.target.checked }) }),
            /* @__PURE__ */ e("span", { children: "Show persistent greeting bubble beside robot" })
          ] }),
          c.showLauncherGreeting && /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Launcher Greeting Pill" }),
            /* @__PURE__ */ e("input", { value: c.launcherGreeting, onChange: (x) => g({ ...c, launcherGreeting: x.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
            /* @__PURE__ */ e("input", { type: "checkbox", checked: c.animationEnabled !== !1, onChange: (x) => g({ ...c, animationEnabled: x.target.checked }) }),
            /* @__PURE__ */ e("span", { children: "Enable smooth GPU levitation & blink animation" })
          ] }),
          y && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Autonomous Research Profile" }),
            /* @__PURE__ */ t("div", { children: [
              "Platform: ",
              /* @__PURE__ */ e("strong", { children: y.businessProfile?.platform }),
              " · Industry: ",
              /* @__PURE__ */ e("strong", { children: y.businessProfile?.industry }),
              " · Coverage: ",
              /* @__PURE__ */ t("strong", { children: [
                y.businessProfile?.coverageScore || 0,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              "Structured Products Found: ",
              /* @__PURE__ */ e("strong", { children: y.structuredProducts?.length || 0 })
            ] })
          ] })
        ] })
      }
    )
  ] });
}
function hr() {
  const [a, n] = b([]), [s, r] = b([]), [o, i] = b(""), [m, f] = b(""), [l, N] = b(null), [y, A] = b(""), c = async () => {
    const [C, D] = await Promise.all([G("sa_assistants_list"), G("sa_installations_list")]);
    if (C?.ok) {
      const S = C.assistants || [];
      n(S), !o && S[0] && i(S[0].id);
    }
    D?.ok && r(D.installations || []);
  };
  ne(() => {
    c();
  }, []), ne(() => {
    o && G("sa_widget_code", { params: { assistantId: o } }).then((C) => {
      C?.ok && (N(C), f((D) => D || C.recommendedPlatform || "html"));
    });
  }, [o]);
  const g = async (C, D = "package") => {
    if (!o) return;
    const S = localStorage.getItem("dn_nova_auth_token") || "", O = localStorage.getItem("dn_nova_sa_local_key") || "", x = {};
    S && (x.Authorization = `Bearer ${S}`), O && (x["X-Nova-Sa-Key"] = O);
    const v = await fetch(`/api/nova-saas.php?action=sa_install_kit_download&assistantId=${encodeURIComponent(o)}&platform=${encodeURIComponent(C)}&mode=${encodeURIComponent(D)}`, { headers: x, credentials: "include" });
    if (!v.ok) return;
    const h = (v.headers.get("Content-Disposition") || "").match(/filename="([^"]+)"/i), I = h ? h[1] : `nova-ai-${C}-${D}.zip`, M = await v.blob(), q = document.createElement("a");
    q.href = URL.createObjectURL(M), q.download = I, q.click();
  }, L = l?.installCatalog?.platforms || {}, R = ["shopify", "wordpress", "woocommerce", "html", "react", "nextjs", "wix", "webflow", "other"], d = L[m] ? m : l?.recommendedPlatform || "html", k = L[d] || null, u = l?.readiness || {}, E = () => !l || !k ? "" : `NOVA AI Client Installation Instructions
==========================================
Assistant: ${l.assistantName}
Website: ${l.primaryDomain || "Not set"}
Platform: ${k.name}
Public Widget ID: ${l.widgetId}

Code:
${k.code}

Steps:
${(k.steps || []).map((C, D) => `${D + 1}. ${C}`).join(`
`)}
`;
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      ae,
      {
        category: "Business Management · Embed Distribution",
        title: "Website Installations & Widget Code Generator",
        subtitle: "Select a client and website platform to generate preconfigured plugins, React/Next.js components, Shopify snippets, and kits without exposing secrets.",
        badge: /* @__PURE__ */ t($, { tone: "emerald", children: [
          s.length,
          " Verified Pings"
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(kn, { className: "w-4 h-4 text-indigo-600" }),
            /* @__PURE__ */ e("span", { children: "Platform Owner Installation Center & Code Generator" })
          ] }),
          /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-slate-600 dark:text-slate-300 mt-0.5", children: "Generates prefilled customer installation packages & Preconfigured WordPress ZIPs with zero credentials." })
        ] }),
        /* @__PURE__ */ t("select", { value: o, onChange: (C) => {
          i(C.target.value), f("");
        }, className: "px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold", children: [
          a.length === 0 && /* @__PURE__ */ e("option", { value: "", children: "No assistant selected" }),
          a.map((C) => /* @__PURE__ */ t("option", { value: C.id, children: [
            C.name,
            " (",
            C.organizationName,
            ")"
          ] }, C.id))
        ] })
      ] }),
      l && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-2 items-center", children: [
          /* @__PURE__ */ e($, { tone: u.readyForInstall ? "emerald" : "amber", children: u.readyForInstall ? `Knowledge Ready (${u.pagesCrawled} pages · ${u.productsCount} items)` : "Research Incomplete" }),
          /* @__PURE__ */ e($, { tone: l.domainVerified ? "emerald" : "amber", children: l.domainVerified ? "Domain Verified" : "Domain Pending Verification" }),
          /* @__PURE__ */ t($, { tone: "indigo", children: [
            "Detected: ",
            u.platform || "Custom HTML"
          ] }),
          /* @__PURE__ */ t($, { tone: "indigo", children: [
            "Config v",
            l.configVersion
          ] }),
          /* @__PURE__ */ t($, { tone: u.installationState === "live_verified" ? "emerald" : u.installationState === "render_blocked" ? "red" : "neutral", children: [
            "Install: ",
            l.installationStatus
          ] })
        ] }),
        u.installDiagnostics && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 items-center", children: [
          /* @__PURE__ */ e("span", { className: "font-semibold text-slate-700 dark:text-slate-200 mr-1", children: "Render Diagnostics:" }),
          [
            ["Script Loaded", u.installDiagnostics.scriptLoaded],
            ["Config Retrieved", u.installDiagnostics.configRetrieved],
            ["Mounted", u.installDiagnostics.containerMounted],
            ["Robot Rendered", u.installDiagnostics.robotRendered],
            ["Launcher Visible", u.installDiagnostics.launcherVisible],
            ["Chat Functional", u.installDiagnostics.chatFunctional],
            ["AI Verified", u.installDiagnostics.aiResponseSuccessful]
          ].map(([C, D]) => /* @__PURE__ */ t($, { tone: D ? "emerald" : "neutral", children: [
            D ? "✓" : "○",
            " ",
            C
          ] }, C)),
          Array.isArray(u.installDiagnostics.authorizedDomains) && u.installDiagnostics.authorizedDomains.length > 0 && /* @__PURE__ */ t("span", { className: "text-slate-600 dark:text-slate-300 ml-1", children: [
            "Authorized: ",
            /* @__PURE__ */ e("strong", { children: u.installDiagnostics.authorizedDomains.join(", ") })
          ] }),
          u.installDiagnostics.reason && /* @__PURE__ */ e("span", { className: "text-rose-600 font-semibold ml-1", children: u.installDiagnostics.reason })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-100 mb-2", children: "1. Select Target Website Platform" }),
          /* @__PURE__ */ e("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2", children: R.filter((C) => L[C]).map((C) => {
            const D = L[C], S = C === d, O = C === l.recommendedPlatform;
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => f(C),
                className: `p-2.5 rounded-xl border text-left cursor-pointer transition ${S ? "border-[#5145E5] bg-indigo-50 dark:bg-indigo-950/40" : "border-slate-200 dark:border-slate-800 hover:border-indigo-400"}`,
                children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-1", children: [
                    /* @__PURE__ */ e("span", { className: "font-bold text-slate-900 dark:text-slate-50", children: D.name }),
                    O && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold", children: "Rec" })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 mt-0.5", children: D.badge })
                ]
              },
              C
            );
          }) })
        ] }),
        k && /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ t("div", { className: "space-y-2", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
              /* @__PURE__ */ t("span", { className: "font-bold text-slate-900 dark:text-slate-100", children: [
                k.name,
                " Installation Code"
              ] }),
              /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-1.5", children: [
                /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                  Ne(k.code), A("code");
                }, className: "px-2.5 py-1 rounded dn-ent-btn-primary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(fe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: y === "code" ? "Copied Code" : "Copy Code" })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => g(d, "package"), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(qe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: k.packageLabel })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => g(d, "kit"), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(qe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: "Complete Kit (.zip)" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: k.disclosure }),
            /* @__PURE__ */ e("pre", { className: "p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto select-all max-h-60", children: k.code })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Client Installation Steps & Share Brief" }),
              /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                Ne(E()), A("brief");
              }, className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                /* @__PURE__ */ e(fe, { className: "w-3 h-3" }),
                /* @__PURE__ */ e("span", { children: y === "brief" ? "Copied Brief" : "Copy Client Brief" })
              ] })
            ] }),
            /* @__PURE__ */ e("ol", { className: "list-decimal pl-4 text-[11.5px] text-slate-700 dark:text-slate-300 space-y-1", children: (k.steps || []).map((C, D) => /* @__PURE__ */ e("li", { children: C }, D)) }),
            /* @__PURE__ */ t("div", { className: "pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400", children: [
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("strong", { children: "Public Widget ID:" }),
                " ",
                /* @__PURE__ */ e("code", { className: "font-mono", children: l.widgetId })
              ] }),
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("strong", { children: "Last Heartbeat:" }),
                " ",
                l.lastHeartbeat || "Awaiting live site load",
                " ",
                l.installedDomain ? `(${l.installedDomain})` : ""
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(
      be,
      {
        rows: s,
        rowKey: (C) => C.id,
        emptyTitle: "No verified website installations yet",
        emptyDescription: "When a customer's website loads embed.js, its verified domain heartbeat appears here.",
        columns: [
          { key: "domain", header: "Installed Domain", render: (C) => /* @__PURE__ */ e("span", { className: "font-semibold", children: C.installed_domain || "—" }) },
          { key: "asst", header: "Assistant / Widget", render: (C) => /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("div", { className: "font-medium", children: C.assistantName }),
            /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: C.widgetId })
          ] }) },
          { key: "org", header: "Customer", render: (C) => /* @__PURE__ */ e("span", { className: "text-xs", children: C.organizationName }) },
          { key: "plat", header: "Platform", render: (C) => /* @__PURE__ */ e($, { tone: "neutral", children: C.platform || "html" }) },
          { key: "ping", header: "Last Heartbeat", render: (C) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: String(C.last_ping_at || "").slice(0, 19) }) },
          { key: "st", header: "Status", render: (C) => /* @__PURE__ */ e($, { tone: C.ping_status === "verified" ? "emerald" : "amber", children: C.ping_status }) }
        ]
      }
    )
  ] });
}
const br = [
  "saas-customers",
  "saas-create-customer",
  "saas-licenses",
  "finance-coupons",
  "saas-complimentary",
  "saas-assistants",
  "saas-installations",
  "platform-support-access"
], Ht = {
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
function gr(a = [], n = []) {
  const s = /* @__PURE__ */ new Map();
  [...a || [], ...n || []].forEach((r) => {
    r && (r.id || r.subdomain) && s.set((r.subdomain || r.id).toLowerCase(), r);
  });
  try {
    const r = JSON.parse(localStorage.getItem("digitalsnova_registered_tenants") || "[]");
    Array.isArray(r) && r.forEach((o) => {
      if (o && (o.id || o.subdomain)) {
        const i = (o.subdomain || o.id).toLowerCase();
        s.has(i) || s.set(i, o);
      }
    });
  } catch {
  }
  return Array.from(s.values()).map((r) => {
    const o = r.name || r.subdomain || "Store", i = String(r.subdomain || "").toLowerCase(), m = String(r.businessType || r.business_type || r.vertical || r.sector || "").toLowerCase();
    let f = "RETAIL_MART";
    r.vertical && ["RESTAURANT", "CLINIC_HMS", "PHARMACY", "RETAIL_MART"].includes(String(r.vertical).toUpperCase()) ? f = String(r.vertical).toUpperCase() : /restaurant|cafe|food|dining|kitchen/.test(o + " " + i + " " + m) ? f = "RESTAURANT" : /pharmacy|pharma|medical store|chemist/.test(o + " " + i + " " + m) ? f = "PHARMACY" : /clinic|hospital|hms|dental/.test(o + " " + i + " " + m) && (f = "CLINIC_HMS");
    const l = f === "RESTAURANT" ? 6999 : f === "PHARMACY" ? 5999 : f === "CLINIC_HMS" ? 7999 : 4999, N = Number(r.monthlyFee || r.monthly_fee || 0);
    return {
      ...r,
      name: o,
      vertical: f,
      sector: f,
      monthlyFee: N > 0 ? N : l
    };
  });
}
function yr({
  platformBrand: a,
  allTenants: n = [],
  currentTenant: s,
  cronLogs: r = [],
  licenseKeys: o = [],
  passwordResetRequests: i = [],
  remoteConfig: m,
  onSaveRemoteConfig: f,
  onSavePlatformBrand: l,
  onSelectTenant: N,
  onCreateTenant: y,
  onUpdateTenant: A,
  onDeleteTenant: c,
  onResolvePasswordReset: g,
  onGenerateLicenseKey: L,
  onToggleLicenseKeyStatus: R,
  onDeleteLicenseKey: d,
  onTriggerMidnightCron: k,
  resetTrigger: u,
  activePage: E,
  onNavigatePage: C,
  onSwitchWorkspaceRole: D,
  onOpenInstallModal: S,
  canViewSuperAdmin: O = !0,
  saasOverview: x,
  novaDashboard: v,
  onRefreshCommercialData: P
}) {
  const [h, I] = b(
    () => it(window.location.pathname, window.location.search)
  ), M = E || h, [q, ge] = b(""), [se, de] = b("analytics"), [le, ce] = b("saas"), [p, j] = b([]), [ee, w] = b([]), [U, H] = b(null), [me, ie] = b(null), [Pe, re] = b(null), [B, V] = b(() => {
    try {
      const z = JSON.parse(localStorage.getItem("digitalsnova_global_pricing") || "null");
      if (z) return { ...Ht, ...z };
    } catch {
    }
    return Ht;
  }), [X, Y] = b(""), [ve, Le] = b(() => {
    try {
      const z = JSON.parse(localStorage.getItem("digitalsnova_payment_settings") || "null");
      if (z) return z;
    } catch {
    }
    return {
      cardGateway: { provider: "STRIPE", mode: "TEST", publishableKey: "", secretKey: "" },
      localAccounts: { customMethods: [] }
    };
  }), [Ae, Re] = b(!1), [J, ye] = b(""), je = Ve(null), F = Ve(null), W = (z, T = {}) => {
    const te = xe[z] || xe.overview;
    ge(T.filter || ""), C ? C(te.id, T) : I(te.id);
    try {
      const Q = T.filter ? `${te.path}?filter=${encodeURIComponent(T.filter)}` : te.path;
      window.history.pushState(null, "", Q);
    } catch {
    }
    window.dispatchEvent(new CustomEvent("dn-ent-page-changed", { detail: { pageId: te.id, meta: te, filter: T.filter || "" } }));
  };
  ne(() => {
    u && W("overview");
  }, [u]), ne(() => (document.body.classList.add("dn-superadmin-enterprise-active"), () => {
    document.body.classList.remove("dn-superadmin-enterprise-active");
  }), []), ne(() => {
    const z = (Q) => {
      Q?.detail?.pageId && W(Q.detail.pageId, Q.detail);
    }, T = (Q) => {
      const we = Ge(Q.type, Q.detail || {});
      we?.pageId && (Q.type === "dn-nova-navigate" && ["analytics", "conversations", "portals"].includes(we.novaSubpage) && de(we.novaSubpage), W(we.pageId, { filter: we.filter || "" }));
    }, te = () => {
      const Q = it(window.location.pathname, window.location.search);
      C ? C(Q) : I(Q);
    };
    return window.addEventListener("dn-ent-navigate", z), window.addEventListener("dn-sa-navigate", T), window.addEventListener("dn-nova-navigate", T), window.addEventListener("dn-saas-navigate", T), window.addEventListener("popstate", te), () => {
      window.removeEventListener("dn-ent-navigate", z), window.removeEventListener("dn-sa-navigate", T), window.removeEventListener("dn-nova-navigate", T), window.removeEventListener("dn-saas-navigate", T), window.removeEventListener("popstate", te);
    };
  }, [C]);
  const oe = async () => {
    try {
      const z = localStorage.getItem("dn_nova_auth_token") || "", T = z ? { Authorization: `Bearer ${z}` } : {}, [te, Q, we, gt, yt, xt, _e] = await Promise.all([
        fetch("/api/nova-saas.php?action=sa_commercial_overview", { headers: T, credentials: "include" }).then((Z) => Z.ok ? Z.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_notifications_list", { headers: T, credentials: "include" }).then((Z) => Z.ok ? Z.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_usage_costs", { headers: T, credentials: "include" }).then((Z) => Z.ok ? Z.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_purchases_list", { headers: T, credentials: "include" }).then((Z) => Z.ok ? Z.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_customers_list", { headers: T, credentials: "include" }).then((Z) => Z.ok ? Z.json() : null).catch(() => null),
        fetch("/api/nova-ai.php?action=admin_dashboard", { headers: T, credentials: "include" }).then((Z) => Z.ok ? Z.json() : null).catch(() => null),
        fetch("/api/sync.php?action=get_all", { headers: T, credentials: "include", cache: "no-store" }).then((Z) => Z.ok ? Z.json() : null).catch(() => null)
      ]);
      if (_e && (Array.isArray(_e.tenants) && j(_e.tenants), Array.isArray(_e.password_reset_requests) && w(_e.password_reset_requests)), xt && xt.success && ie(xt), te && te.ok) {
        const Z = {
          ...te,
          notifications: Q && Array.isArray(Q.notifications) ? Q.notifications : te.notifications || [],
          recentNotifications: Q && Array.isArray(Q.notifications) ? Q.notifications.slice(0, 6) : te.recentNotifications || [],
          expenses: we && Array.isArray(we.operatingExpenses) ? we.operatingExpenses : te.operatingExpenses || [],
          recentPurchases: gt && Array.isArray(gt.purchases) ? gt.purchases : te.recentPurchases || [],
          customers: yt && Array.isArray(yt.customers) ? yt.customers : te.customers || [],
          unreadCount: Q && Q.unreadCount !== void 0 ? Q.unreadCount : Number(te.commercialMetrics?.unreadNotifications || 0)
        };
        H(Z);
        const Qs = Array.isArray(_e?.password_reset_requests) ? _e.password_reset_requests.filter((Xs) => Xs?.status === "PENDING").length : 0;
        window.dispatchEvent(new CustomEvent("dn-ent-telemetry-updated", { detail: { ...Z, pendingResetCount: Qs } }));
      }
    } catch {
    }
  };
  ne(() => {
    fetch("/api/sync.php?action=get_pricing_plans").then((T) => T.json()).then((T) => {
      T?.plans && V((te) => ({ ...te, ...T.plans }));
    }).catch(() => {
    });
    const z = localStorage.getItem("dn_nova_auth_token") || "";
    fetch("/api/sync.php?action=get_payment_settings", {
      credentials: "include",
      headers: z ? { Authorization: `Bearer ${z}` } : {}
    }).then((T) => T.json()).then((T) => {
      T?.success && T.settings && Le(T.settings);
    }).catch(() => {
    }), oe();
  }, []);
  const ke = U || x, Hs = me || v, Se = () => {
    oe(), P && P();
  }, Xe = pe(
    () => gr(n, p),
    [n, p]
  ), Vs = Array.isArray(o) ? o : [], Gs = Array.isArray(r) ? r : [], Ut = pe(() => {
    const z = /* @__PURE__ */ new Map();
    return [...Array.isArray(i) ? i : [], ...ee].forEach((T) => {
      T && T.id && !z.has(T.id) && z.set(T.id, T);
    }), Array.from(z.values());
  }, [i, ee]), qs = Ut.filter((z) => z?.status === "PENDING").length, ue = xe[M] || xe.overview, Ze = pe(() => M === "platform-security-audit" && le === "saas" ? "security" : br.includes(M) ? null : ue.saasModule || null, [M, ue, le]), et = pe(() => M === "platform-security-audit" && le === "nova" ? "security" : M === "nova-analytics" ? se : ue.novaSubpage || null, [M, ue, le, se]);
  ne(() => {
    Ze && je.current && typeof window.dsMountNovaSaasSuperAdmin == "function" && window.dsMountNovaSaasSuperAdmin(
      je.current,
      Ze,
      (z) => {
        const T = Ge("dn-saas-navigate", { module: z });
        T?.pageId && W(T.pageId);
      },
      { embedded: !0, filter: q || "" }
    );
  }, [Ze, q]), ne(() => {
    et && F.current && typeof window.dsMountNovaSuperAdminSection == "function" && window.dsMountNovaSuperAdminSection(
      F.current,
      et,
      (z) => {
        if (["analytics", "conversations", "portals"].includes(z)) {
          de(z), W("nova-analytics");
          return;
        }
        const T = Ge("dn-nova-navigate", { subpage: z });
        T?.pageId && W(T.pageId);
      },
      { embedded: !0 }
    );
  }, [et]);
  const Ys = async (z) => {
    z.preventDefault();
    try {
      const T = localStorage.getItem("dn_nova_auth_token") || "";
      localStorage.setItem("digitalsnova_global_pricing", JSON.stringify(B)), await fetch("/api/sync.php?action=save_pricing_plans", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", ...T ? { Authorization: `Bearer ${T}` } : {} },
        body: JSON.stringify({ plans: B })
      }).catch(() => {
      }), Y("POS & HMS 4-sector pricing saved and synced cleanly."), setTimeout(() => Y(""), 3500);
    } catch (T) {
      Y(`Error: ${T.message}`);
    }
  }, Ws = async (z) => {
    z.preventDefault(), Re(!0);
    try {
      const T = localStorage.getItem("dn_nova_auth_token") || "", Q = await (await fetch("/api/sync.php?action=save_payment_settings", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", ...T ? { Authorization: `Bearer ${T}` } : {} },
        body: JSON.stringify({ settings: ve })
      })).json();
      localStorage.setItem("digitalsnova_payment_settings", JSON.stringify(ve)), ye(Q?.success ? "Payment gateway & local transfer accounts saved." : Q?.error || "Saved locally."), setTimeout(() => ye(""), 3500);
    } catch {
      localStorage.setItem("digitalsnova_payment_settings", JSON.stringify(ve)), ye("Saved locally (offline fallback).");
    } finally {
      Re(!1);
    }
  }, Ks = async (z) => {
    try {
      const T = localStorage.getItem("dn_nova_auth_token") || "";
      await fetch("/api/nova-saas.php?action=sa_notifications_read", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...T ? { Authorization: `Bearer ${T}` } : {} },
        credentials: "include",
        body: JSON.stringify({ notificationId: z })
      }), P && P();
    } catch {
    }
  }, Js = async () => {
    try {
      const z = localStorage.getItem("dn_nova_auth_token") || "";
      await fetch("/api/nova-saas.php?action=sa_notifications_read", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...z ? { Authorization: `Bearer ${z}` } : {} },
        credentials: "include",
        body: JSON.stringify({ markAll: !0 })
      }), P && P();
    } catch {
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5 pb-12", "data-enterprise-superadmin": "true", "data-active-page": M, children: [
    M === "overview" && /* @__PURE__ */ e(
      Yn,
      {
        safeTenants: Xe,
        saasOverview: ke,
        novaDashboard: Hs,
        pendingResetCount: qs,
        onNavigate: W,
        onRefreshAll: Se
      }
    ),
    ["pos-all", "pos-restaurant", "pos-clinic", "pos-pharmacy", "pos-retail"].includes(M) && /* @__PURE__ */ e(
      Jn,
      {
        sectorFilter: ue.sectorFilter || "ALL",
        safeTenants: Xe,
        onSelectTenant: N,
        onCreateTenant: y,
        onUpdateTenant: A,
        onDeleteTenant: c,
        onOpenPreview: () => W("software-preview"),
        onOpenKeyGenerator: (z) => {
          re(z), W("pos-licenses");
        }
      }
    ),
    M === "pos-pricing" && /* @__PURE__ */ e(
      Qn,
      {
        globalPricing: B,
        setGlobalPricing: V,
        onSaveGlobalPricing: Ys,
        notice: X
      }
    ),
    M === "pos-licenses" && /* @__PURE__ */ e(
      Xn,
      {
        safeTenants: Xe,
        safeLicenseKeys: Vs,
        onGenerateLicenseKey: L,
        onToggleLicenseKeyStatus: R,
        onDeleteLicenseKey: d,
        presetTenant: Pe
      }
    ),
    M === "software-preview" && /* @__PURE__ */ e(
      Wn,
      {
        safeTenants: Xe,
        currentTenant: s,
        onSelectTenant: N,
        onSwitchWorkspaceRole: D,
        canViewSuperAdmin: O
      }
    ),
    M === "saas-nova-business" && /* @__PURE__ */ e(Zn, { saasOverview: ke, onNavigate: W }),
    M === "saas-customers" && /* @__PURE__ */ e(
      ir,
      {
        saasOverview: ke,
        onRefreshSaas: Se,
        onNavigate: W
      }
    ),
    M === "saas-create-customer" && /* @__PURE__ */ e(
      or,
      {
        saasOverview: ke,
        onRefreshSaas: Se,
        onNavigate: W
      }
    ),
    M === "saas-licenses" && /* @__PURE__ */ e(cr, { onRefreshSaas: Se }),
    M === "finance-coupons" && /* @__PURE__ */ e(mr, {}),
    M === "saas-complimentary" && /* @__PURE__ */ e(ur, { onRefreshSaas: Se }),
    M === "saas-assistants" && /* @__PURE__ */ e(
      pr,
      {
        saasOverview: ke,
        onRefreshSaas: Se
      }
    ),
    M === "saas-installations" && /* @__PURE__ */ e(hr, {}),
    M === "platform-support-access" && /* @__PURE__ */ e(lr, {}),
    M === "finance-expenses" && /* @__PURE__ */ e(er, { saasOverview: ke, onRefreshSaas: Se }),
    M === "finance-gateway" && /* @__PURE__ */ e(
      tr,
      {
        paymentSettings: ve,
        setPaymentSettings: Le,
        onSavePaymentSettings: Ws,
        savingPayment: Ae,
        notice: J
      }
    ),
    M === "platform-support-notifications" && /* @__PURE__ */ e(
      Kn,
      {
        saasNotifications: ke?.notifications || ke?.recentNotifications || [],
        saasUnreadCount: Number(ke?.commercialMetrics?.unreadNotifications || 0),
        passwordResetRequests: Ut,
        onResolvePasswordReset: g,
        onMarkSaasNotificationRead: async (z) => {
          await Ks(z), oe();
        },
        onMarkAllSaasRead: async () => {
          await Js(), oe();
        },
        onRefreshSaas: Se,
        onOpenSaaSSupportModule: () => W("saas-customers")
      }
    ),
    M === "platform-webhooks-cron" && /* @__PURE__ */ e(ar, { safeCronLogs: Gs, onTriggerMidnightCron: k }),
    M === "platform-settings" && /* @__PURE__ */ e(
      sr,
      {
        platformBrand: a,
        onSavePlatformBrand: l,
        remoteConfig: m,
        onSaveRemoteConfig: f,
        onOpenInstallModal: S
      }
    ),
    Ze && M !== "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        ae,
        {
          category: `${ue.groupLabel}${ue.subgroupLabel ? " · " + ue.subgroupLabel : ""}`,
          title: ue.label,
          subtitle: ue.description,
          badge: /* @__PURE__ */ e($, { tone: "indigo", children: "USD · Commercial AI SaaS" })
        }
      ),
      /* @__PURE__ */ e("div", { id: "dn-nova-saas-superadmin-mount", ref: je, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] }),
    et && M !== "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        ae,
        {
          category: "Intelligence · NOVA AI Engine",
          title: ue.label,
          subtitle: ue.description,
          badge: /* @__PURE__ */ e($, { tone: "emerald", children: "AI Infrastructure" }),
          actions: M === "nova-analytics" && /* @__PURE__ */ e("div", { className: "flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs", children: [
            { id: "analytics", label: "Analytics" },
            { id: "conversations", label: "Conversations" },
            { id: "portals", label: "Portal Scopes" }
          ].map((z) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => de(z.id),
              className: `px-2.5 py-1 rounded-md font-semibold cursor-pointer ${se === z.id ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
              children: z.label
            },
            z.id
          )) })
        }
      ),
      /* @__PURE__ */ e("div", { id: "dn-nova-superadmin-mount", ref: F, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] }),
    M === "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        ae,
        {
          category: "Platform Management",
          title: "Security & Audit Logs",
          subtitle: "Monitor administrative audit trails, role permissions and emergency platform controls.",
          actions: /* @__PURE__ */ t("div", { className: "flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => ce("saas"),
                className: `px-3 py-1.5 rounded-md font-semibold cursor-pointer ${le === "saas" ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
                children: "AI SaaS Security & Kill Switch"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => ce("nova"),
                className: `px-3 py-1.5 rounded-md font-semibold cursor-pointer ${le === "nova" ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
                children: "NOVA AI Audit Logs"
              }
            )
          ] })
        }
      ),
      le === "saas" ? /* @__PURE__ */ e("div", { id: "dn-nova-saas-superadmin-mount", ref: je, className: "dn-ent-embedded w-full min-h-[420px]" }) : /* @__PURE__ */ e("div", { id: "dn-nova-superadmin-mount", ref: F, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] })
  ] });
}
typeof window < "u" && (window.__DN_ENTERPRISE_UI = {
  EnterpriseSidebar: Hn,
  EnterpriseHeader: Vn,
  EnterpriseSuperAdmin: yr,
  SUPERADMIN_GROUPS: pt,
  SUPERADMIN_FLAT_ITEMS: Ue,
  SUPERADMIN_PAGE_BY_ID: xe,
  OLD_TO_NEW_NAV_MAP: Bs,
  resolveSuperAdminPath: it,
  resolveLegacyNavigationEvent: Ge,
  getBreadcrumbForPage: Ot
});
export {
  Vn as EnterpriseHeader,
  Hn as EnterpriseSidebar,
  yr as EnterpriseSuperAdmin,
  Bs as OLD_TO_NEW_NAV_MAP,
  Ue as SUPERADMIN_FLAT_ITEMS,
  pt as SUPERADMIN_GROUPS,
  xe as SUPERADMIN_PAGE_BY_ID,
  Ot as getBreadcrumbForPage,
  Ge as resolveLegacyNavigationEvent,
  it as resolveSuperAdminPath
};
