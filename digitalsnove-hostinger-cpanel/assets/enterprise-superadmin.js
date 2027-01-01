const Oa = () => {
  if (typeof window < "u" && window.__DN_REACT_RUNTIME?.JSX)
    return window.__DN_REACT_RUNTIME.JSX;
  throw new Error("DigitalsNova Portal JSX runtime is not initialized yet.");
}, Ie = /* @__PURE__ */ Symbol.for("react.fragment"), e = (...a) => Oa().jsx(...a), t = (...a) => Oa().jsxs(...a), at = () => {
  if (typeof window < "u" && window.__DN_REACT_RUNTIME?.React)
    return window.__DN_REACT_RUNTIME.React;
  throw new Error("DigitalsNova Portal React runtime is not initialized yet.");
}, za = new Proxy(
  {},
  {
    get(a, n) {
      const s = at();
      return n === "default" || n === "__esModule" ? n === "__esModule" ? !0 : s : s[n];
    }
  }
);
typeof window < "u" && window.__DN_REACT_RUNTIME?.JSX?.Fragment && window.__DN_REACT_RUNTIME.JSX.Fragment;
typeof window < "u" && window.__DN_REACT_RUNTIME?.React?.StrictMode && window.__DN_REACT_RUNTIME.React.StrictMode;
typeof window < "u" && window.__DN_REACT_RUNTIME?.React?.Suspense && window.__DN_REACT_RUNTIME.React.Suspense;
const si = (...a) => at().createContext(...a), da = (...a) => at().createElement(...a), Ba = (...a) => at().forwardRef(...a), ii = (...a) => at().useContext(...a), Se = (...a) => at().useEffect(...a), Ne = (...a) => at().useMemo(...a), nt = (...a) => at().useRef(...a), r = (...a) => at().useState(...a);
const ri = (a) => a?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
function li(a, n, s = []) {
  if (n == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: ri(a),
    size: 24,
    node: n,
    ...s.length > 0 ? { aliases: s } : {}
  };
}
const oi = (a) => {
  let n = "", s = !1;
  for (const l of a) {
    if (l === "-" || l === "_" || l <= " ") {
      s = n.length > 0;
      continue;
    }
    n.length === 0 ? n += l.toLowerCase() : n += s ? l.toUpperCase() : l, s = !1;
  }
  return n;
};
const di = (a) => {
  const n = oi(a);
  return n.charAt(0).toUpperCase() + n.slice(1);
};
const ca = (...a) => a.filter((n, s, l) => !!n && n.trim() !== "" && l.indexOf(n) === s).join(" ").trim();
const it = {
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
function la(a) {
  return a != null;
}
function ci(a, n = {}) {
  const s = n.attributeNames ?? {}, l = (x) => s[x] ?? x, d = a.size ?? a.width ?? it.width, i = a.size ?? a.height ?? it.height, c = a.aliases?.filter((x) => typeof x == "string" && x.trim() !== "").map((x) => `lucide-${x}`) ?? [], g = [...a.name ? [`lucide-${a.name}`] : [], ...c], o = n.className?.split(" ").filter(Boolean) ?? [], P = n.includeDefaultClasses === !1 ? ca(...o) : ca("lucide", ...g, ...o), v = n.absoluteStrokeWidth ? Number(n.strokeWidth ?? it["stroke-width"]) * Number(a.size ?? a.width ?? it.width) / Number(n.size ?? n.width ?? it.width) : n.strokeWidth ?? it["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(it).reduce((x, [k, N]) => (x[l(k)] = N, x), {}),
      ..."color" in n && n.color && {
        [l("stroke")]: n.color
      },
      ..."size" in n && la(n.size) && {
        [l("width")]: n.size,
        [l("height")]: n.size
      },
      ..."width" in n && la(n.width) && {
        [l("width")]: n.width
      },
      ..."height" in n && la(n.height) && {
        [l("height")]: n.height
      },
      [l("stroke-width")]: v,
      ...P && {
        [l("class")]: P
      },
      [l("viewBox")]: `0 0 ${d} ${i}`,
      ...n.hasA11yProp === !1 ? {
        [l("aria-hidden")]: "true"
      } : {},
      ..."attributes" in n && n.attributes
    },
    a.node.map((x) => {
      const [k, N, M] = x, p = n.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...N } : N;
      return M ? [k, p, M] : [k, p];
    })
  ];
}
function mi(a, n = {}) {
  return ci(a, {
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
const ui = (a) => {
  for (const n in a)
    if (n.startsWith("aria-") || n === "role" || n === "title")
      return !0;
  return !1;
}, pi = si({}), hi = () => ii(pi), bi = Ba(
  ({
    color: a,
    size: n,
    width: s,
    height: l,
    strokeWidth: d,
    absoluteStrokeWidth: i,
    nonScalingStroke: c,
    className: g = "",
    children: o,
    iconNode: P = [],
    icon: v = {
      node: P,
      aliases: [],
      size: 24
    },
    ...T
  }, x) => {
    const {
      size: k = 24,
      strokeWidth: N = 2,
      absoluteStrokeWidth: M = !1,
      nonScalingStroke: p = !1,
      color: A = "currentColor",
      className: y = ""
    } = hi() ?? {}, F = !!o || ui(T), [w, H, E = []] = mi(v, {
      color: a ?? A,
      width: s ?? n ?? k,
      height: l ?? n ?? k,
      strokeWidth: d ?? N,
      absoluteStrokeWidth: i ?? M,
      nonScalingStroke: c ?? p,
      className: ca(y, g),
      hasA11yProp: F,
      attributes: T
    });
    return da(
      w,
      {
        ref: x,
        ...H
      },
      [
        ...E.map(([Y, m]) => da(Y, m)),
        ...Array.isArray(o) ? o : [o]
      ]
    );
  }
);
function W(a, n = [], s = []) {
  const l = typeof a == "string" ? li(a, n, s) : a, d = Ba(
    ({ className: i, ...c }, g) => da(bi, {
      ref: g,
      icon: l,
      className: i,
      ...c
    })
  );
  return l.name && (d.displayName = di(l.name)), d;
}
const Fa = {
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
Fa.node;
const gi = W(Fa);
const Ua = {
  name: "arrow-left-right",
  size: 24,
  node: [
    ["path", { d: "M8 3 4 7l4 4", key: "9rb6wj" }],
    ["path", { d: "M4 7h16", key: "6tx8e3" }],
    ["path", { d: "m16 21 4-4-4-4", key: "siv7j2" }],
    ["path", { d: "M20 17H4", key: "h6l3hr" }]
  ]
};
Ua.node;
const Wa = W(Ua);
const ja = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
ja.node;
const yi = W(ja);
const qa = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
qa.node;
const oa = W(qa);
const Ha = {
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
Ha.node;
const Va = W(Ha);
const Ga = {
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
Ga.node;
const Mt = W(Ga);
const Ka = {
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
Ka.node;
const xa = W(Ka);
const Ya = {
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
Ya.node;
const ma = W(Ya);
const Qa = {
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
Qa.node;
const Vt = W(Qa);
const Ja = {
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
Ja.node;
const Na = W(Ja);
const Xa = {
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
Xa.node;
const Gt = W(Xa);
const Za = {
  name: "calendar",
  size: 24,
  node: [
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ["path", { d: "M3 9h18", key: "1pudct" }]
  ]
};
Za.node;
const en = W(Za);
const tn = {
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
tn.node;
const Ye = W(tn);
const an = {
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
an.node;
const fi = W(an);
const nn = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
nn.node;
const rt = W(nn);
const sn = {
  name: "check-check",
  size: 24,
  node: [
    ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
    ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
  ]
};
sn.node;
const vi = W(sn);
const rn = {
  name: "chef-hat",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",
        key: "1qvrer"
      }
    ],
    ["path", { d: "M6 17h12", key: "1jwigz" }]
  ]
};
rn.node;
const ln = W(rn);
const on = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
on.node;
const _t = W(on);
const dn = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
dn.node;
const cn = W(dn);
const mn = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
mn.node;
const Tt = W(mn);
const un = {
  name: "circle-alert",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle"]
};
un.node;
const ka = W(un);
const pn = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
pn.node;
const Ue = W(pn);
const hn = {
  name: "circle-pause",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "10", x2: "10", y1: "15", y2: "9", key: "c1nkhi" }],
    ["line", { x1: "14", x2: "14", y1: "15", y2: "9", key: "h65svq" }]
  ],
  aliases: ["pause-circle"]
};
hn.node;
const wa = W(hn);
const bn = {
  name: "circle-question-mark",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["help-circle", "circle-help"]
};
bn.node;
const xi = W(bn);
const gn = {
  name: "circle-x",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ],
  aliases: ["x-circle"]
};
gn.node;
const Ni = W(gn);
const yn = {
  name: "clipboard-list",
  size: 24,
  node: [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "M12 11h4", key: "1jrz19" }],
    ["path", { d: "M12 16h4", key: "n85exb" }],
    ["path", { d: "M8 11h.01", key: "1dfujw" }],
    ["path", { d: "M8 16h.01", key: "18s6g9" }]
  ]
};
yn.node;
const ft = W(yn);
const fn = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
fn.node;
const Sa = W(fn);
const vn = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
vn.node;
const ki = W(vn);
const xn = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
xn.node;
const Ge = W(xn);
const Nn = {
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
Nn.node;
const kn = W(Nn);
const wn = {
  name: "credit-card",
  size: 24,
  node: [
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
    ["path", { d: "M6 14h2", key: "mk7k0u" }]
  ]
};
wn.node;
const Ot = W(wn);
const Sn = {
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
Sn.node;
const Kt = W(Sn);
const Cn = {
  name: "dollar-sign",
  size: 24,
  node: [
    ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
    ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
  ]
};
Cn.node;
const wi = W(Cn);
const An = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
An.node;
const Qe = W(An);
const Pn = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
Pn.node;
const Yt = W(Pn);
const _n = {
  name: "eye-off",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
        key: "ct8e1f"
      }
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        key: "13bj9a"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
_n.node;
const Si = W(_n);
const In = {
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
In.node;
const Ca = W(In);
const Rn = {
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
Rn.node;
const ua = W(Rn);
const Mn = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
Mn.node;
const Ci = W(Mn);
const Tn = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
Tn.node;
const Dn = W(Tn);
const Ln = {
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
Ln.node;
const En = W(Ln);
const $n = {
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
$n.node;
const lt = W($n);
const On = {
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
On.node;
const Ai = W(On);
const zn = {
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
zn.node;
const ot = W(zn);
const Bn = {
  name: "layout-dashboard",
  size: 24,
  node: [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ]
};
Bn.node;
const ct = W(Bn);
const Fn = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
Fn.node;
const pa = W(Fn);
const Un = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
Un.node;
const Pi = W(Un);
const Wn = {
  name: "lock-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ],
  aliases: ["unlock"]
};
Wn.node;
const jn = W(Wn);
const qn = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
qn.node;
const zt = W(qn);
const Hn = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
Hn.node;
const Aa = W(Hn);
const Vn = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
Vn.node;
const ha = W(Vn);
const Gn = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Gn.node;
const ba = W(Gn);
const Kn = {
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
Kn.node;
const ga = W(Kn);
const Yn = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
Yn.node;
const Pa = W(Yn);
const Qn = {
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
Qn.node;
const _a = W(Qn);
const Jn = {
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
Jn.node;
const ya = W(Jn);
const Xn = {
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
Xn.node;
const vt = W(Xn);
const Zn = {
  name: "pen",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ]
  ],
  aliases: ["edit-2"]
};
Zn.node;
const _i = W(Zn);
const es = {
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
es.node;
const Dt = W(es);
const ts = {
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
ts.node;
const Ii = W(ts);
const as = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
as.node;
const $e = W(as);
const ns = {
  name: "printer",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
        key: "143wyd"
      }
    ],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
    ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
  ]
};
ns.node;
const Bt = W(ns);
const ss = {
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
ss.node;
const Je = W(ss);
const is = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
is.node;
const At = W(is);
const rs = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
rs.node;
const Ri = W(rs);
const ls = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
ls.node;
const Qt = W(ls);
const os = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
os.node;
const tt = W(os);
const ds = {
  name: "send",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ]
};
ds.node;
const Mi = W(ds);
const cs = {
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
cs.node;
const Ti = W(cs);
const ms = {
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
ms.node;
const Ia = W(ms);
const us = {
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
us.node;
const Ra = W(us);
const ps = {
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
ps.node;
const xt = W(ps);
const hs = {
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
hs.node;
const bs = W(hs);
const gs = {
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
gs.node;
const Ke = W(gs);
const ys = {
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
ys.node;
const fs = W(ys);
const vs = {
  name: "smartphone",
  size: 24,
  node: [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ]
};
vs.node;
const xs = W(vs);
const Ns = {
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
Ns.node;
const Pt = W(Ns);
const ks = {
  name: "square-terminal",
  size: 24,
  node: [
    ["path", { d: "m7 11 2-2-2-2", key: "1lz0vl" }],
    ["path", { d: "M11 13h4", key: "1p7l4v" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }]
  ],
  aliases: ["terminal-square"]
};
ks.node;
const Di = W(ks);
const ws = {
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
ws.node;
const Nt = W(ws);
const Ss = {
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
Ss.node;
const Cs = W(Ss);
const As = {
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
As.node;
const fa = W(As);
const Ps = {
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
Ps.node;
const Ma = W(Ps);
const _s = {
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
_s.node;
const Ee = W(_s);
const Is = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
Is.node;
const Rs = W(Is);
const Ms = {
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
Ms.node;
const dt = W(Ms);
const Ts = {
  name: "truck",
  size: 24,
  node: [
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
    ["path", { d: "M15 18H9", key: "1lyqi6" }],
    [
      "path",
      {
        d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
        key: "lysw3i"
      }
    ],
    ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
    ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
  ]
};
Ts.node;
const Ds = W(Ts);
const Ls = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
Ls.node;
const Es = W(Ls);
const $s = {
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
$s.node;
const Ta = W($s);
const Os = {
  name: "user-plus",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
    ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
  ]
};
Os.node;
const kt = W(Os);
const zs = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
zs.node;
const Li = W(zs);
const Bs = {
  name: "users",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ]
};
Bs.node;
const Xe = W(Bs);
const Fs = {
  name: "utensils",
  size: 24,
  node: [
    ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
    ["path", { d: "M7 2v20", key: "1473qp" }],
    ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7", key: "j28e5" }]
  ],
  aliases: ["fork-knife"]
};
Fs.node;
const Lt = W(Fs);
const Us = {
  name: "wallet",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6"
      }
    ],
    ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
  ]
};
Us.node;
const Ws = W(Us);
const js = {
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
js.node;
const qs = W(js);
const Hs = {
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
Hs.node;
const Ei = W(Hs);
const Vs = {
  name: "wifi",
  size: 24,
  node: [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
  ]
};
Vs.node;
const $i = W(Vs);
const Gs = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
Gs.node;
const Ks = W(Gs);
const Ys = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Ys.node;
const wt = W(Ys), Jt = [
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
        id: "platform-backups",
        label: "Backups & Cleanup",
        path: "/super-admin/platform/backups",
        workspace: "platform",
        icon: "ShieldCheck",
        description: "Create server snapshots and safely remove verified QA/test accounts.",
        keywords: ["backup", "snapshot", "cleanup", "qa accounts", "inventory"]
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
], St = (() => {
  const a = [];
  for (const n of Jt)
    for (const s of n.items)
      if (s.isSubgroup && Array.isArray(s.children))
        for (const l of s.children)
          a.push({
            ...l,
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
})(), Ve = Object.fromEntries(
  St.map((a) => [a.id, a])
), jt = {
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
}, Et = {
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
}, Qs = {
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
}, Js = [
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
function qt(a = "", n = "") {
  const s = String(a || "").split("?")[0].replace(/\/+$/, "").toLowerCase(), d = new URLSearchParams(n || "").get("sub") || "", i = St.find((c) => c.path.toLowerCase() === s);
  if (i) return i.id;
  if (s.startsWith("/super-admin/nova-saas/")) {
    const c = s.replace("/super-admin/nova-saas/", "").split("/")[0];
    return jt[c] || "saas-overview";
  }
  if (s === "/super-admin/nova-saas") return "saas-overview";
  if (s.startsWith("/super-admin/nova-ai/")) {
    const c = s.replace("/super-admin/nova-ai/", "").split("/")[0];
    return Et[c] || "nova-overview";
  }
  return s === "/super-admin/nova-ai" ? d && Et[d] || "nova-overview" : s === "/super-admin/pos/businesses" ? "pos-all" : s === "/super-admin/pos/restaurant" ? "pos-restaurant" : s === "/super-admin/pos/clinic" ? "pos-clinic" : s === "/super-admin/pos/pharmacy" ? "pos-pharmacy" : s === "/super-admin/pos/retail" ? "pos-retail" : s === "/super-admin/pos/pricing" ? "pos-pricing" : s === "/super-admin/pos/licenses" ? "pos-licenses" : s === "/super-admin/pos/preview" ? "software-preview" : s === "/super-admin/saas/nova-business" ? "saas-nova-business" : s === "/super-admin/finance/expenses" ? "finance-expenses" : s === "/super-admin/finance/gateway" ? "finance-gateway" : s === "/super-admin/platform/notifications" ? "platform-support-notifications" : s === "/super-admin/platform/security" ? "platform-security-audit" : s === "/super-admin/platform/cron" ? "platform-webhooks-cron" : s === "/super-admin/platform/settings" ? "platform-settings" : "overview";
}
function Rt(a, n = {}) {
  if (a === "dn-saas-navigate") {
    const s = String(n.module || n.subpage || "overview").toLowerCase();
    return {
      pageId: jt[s] || "saas-overview",
      filter: n.filter || "",
      saasModule: s
    };
  }
  if (a === "dn-nova-navigate") {
    const s = String(n.subpage || "overview").toLowerCase();
    return {
      pageId: Et[s] || "nova-overview",
      novaSubpage: s
    };
  }
  if (a === "dn-sa-navigate") {
    const s = String(n.tab || "ALL").toUpperCase();
    if (s === "NOVA_SAAS") {
      const l = String(n.saasModule || n.module || "overview").toLowerCase();
      return { pageId: jt[l] || "saas-overview", filter: n.filter || "", saasModule: l };
    }
    if (s === "NOVA_AI") {
      const l = String(n.novaSubpage || "overview").toLowerCase();
      return { pageId: Et[l] || "nova-overview", novaSubpage: l };
    }
    return {
      pageId: Qs[s] || "overview",
      filter: n.filter || ""
    };
  }
  return { pageId: "overview", filter: "" };
}
function Da(a) {
  const n = Ve[a] || Ve.overview, s = ["Super Admin"];
  return n.groupLabel && n.groupLabel !== "Overview" && s.push(n.groupLabel), n.subgroupLabel && s.push(n.subgroupLabel), s.push(n.label), s;
}
function Xs(a, n = [], s = []) {
  const l = String(a || "").trim().toLowerCase();
  if (!l)
    return St.slice(0, 8).map((i) => ({
      kind: "page",
      id: i.id,
      title: i.label,
      subtitle: `${i.groupLabel}${i.subgroupLabel ? " · " + i.subgroupLabel : ""}`,
      pageId: i.id
    }));
  const d = [];
  for (const i of St)
    [i.label, i.groupLabel, i.subgroupLabel || "", i.description || "", ...i.keywords || []].join(" ").toLowerCase().includes(l) && d.push({
      kind: "page",
      id: i.id,
      title: i.label,
      subtitle: `${i.groupLabel}${i.subgroupLabel ? " · " + i.subgroupLabel : ""}`,
      pageId: i.id
    });
  for (const i of (n || []).slice(0, 40))
    `${i?.name || ""} ${i?.subdomain || ""} ${i?.vertical || ""} ${i?.businessType || ""}`.toLowerCase().includes(l) && d.push({
      kind: "business",
      id: i.id || i.subdomain,
      title: i.name || i.subdomain,
      subtitle: `POS/HMS · ${i.subdomain || ""}.digitalsnova.com`,
      pageId: "pos-all",
      tenant: i
    });
  for (const i of (s || []).slice(0, 40))
    `${i?.name || ""} ${i?.owner_email || ""} ${i?.primary_domain || ""}`.toLowerCase().includes(l) && d.push({
      kind: "customer",
      id: i.id,
      title: i.name || i.owner_email,
      subtitle: `AI SaaS Customer · ${i.primary_domain || i.plan_id || "trial"}`,
      pageId: "saas-customers",
      customer: i
    });
  return d.slice(0, 14);
}
typeof window < "u" && (window.DN_SUPERADMIN_NAV = {
  GROUPS: Jt,
  FLAT_ITEMS: St,
  PAGE_BY_ID: Ve,
  SAAS_MODULE_TO_PAGE: jt,
  NOVA_SUBPAGE_TO_PAGE: Et,
  LEGACY_SA_TAB_TO_PAGE: Qs,
  OLD_TO_NEW_NAV_MAP: Js,
  resolveSuperAdminPath: qt,
  resolveLegacyNavigationEvent: Rt,
  getBreadcrumbForPage: Da,
  searchEnterpriseNav: Xs
});
const It = "RETAIL_MART", ht = "PHARMACY", bt = "CLINIC_HMS", gt = "RESTAURANT", Ft = (a) => {
  if (!a) return It;
  const n = String(
    a.sector || a.vertical || a.storeType || a.industryVertical || ""
  ).toUpperCase();
  if (n === gt) return gt;
  if (n === ht) return ht;
  if (n === bt) return bt;
  if (n === It) return It;
  const s = String(
    a.name || a.clinicName || a.receiptHeader || a.subdomain || ""
  ).toLowerCase();
  if (s.includes("restaurant") || s.includes("resturent") || s.includes("resturant") || s.includes("cafe") || s.includes("kafe") || s.includes("food") || s.includes("pizza") || s.includes("burger") || s.includes("bbq") || s.includes("diner") || s.includes("dhaba") || s.includes("hotel") || s.includes("biryani") || s.includes("karahi") || s.includes("kitchen") || s.includes("bakery") || s.includes("chai") || s.includes("tea") || s.includes("coffee") || s.includes("bistro") || s.includes("shawarma") || s.includes("sweets"))
    return gt;
  if (s.includes("pharmacy") || s.includes("chemist") || s.includes("medicos") || s.includes("pharma") || s.includes("drug") || s.includes("dispensary"))
    return ht;
  if (s === "clinic" || s.includes("clinic") || s.includes("hospital") || s.includes("dental") || s.includes("derma") || s.includes("hms") || s.includes("healthcare"))
    return bt;
  const l = String(
    a.businessType || a.business_type || ""
  ).toLowerCase();
  return l.includes("restaurant") || l.includes("resturent") || l.includes("cafe") || l.includes("food") || l.includes("dining") || l.includes("bbq") || l.includes("pizza") || l.includes("burger") || l.includes("fast food") || l.includes("catering") ? gt : l.includes("pharmacy") || l.includes("medical store") || l.includes("chemist") || l.includes("drug") || l.includes("pharma") ? ht : l.includes("clinic") || l.includes("hospital") || l.includes("hms") || l.includes("dental") || l.includes("doctor") || l.includes("health") || l.includes("derma") || l.includes("medical centre") || l.includes("opd") ? bt : It;
}, Oi = (a) => Ft(a) === gt, zi = (a) => Ft(a) === ht, Bi = (a) => Ft(a) === bt, Zs = (a) => {
  switch (typeof a == "object" ? Ft(a) : a) {
    case gt:
      return "🍽️ Restaurant / Cafe POS";
    case ht:
      return "💊 Pharmacy & Medical Store";
    case bt:
      return "🏥 Clinic & HMS Healthcare";
    case It:
    default:
      return "🛒 Retail Mart / POS";
  }
}, Fi = {
  LayoutDashboard: ct,
  Store: Cs,
  Building2: Gt,
  Utensils: Lt,
  Stethoscope: Nt,
  Pill: Dt,
  ShoppingBag: bs,
  Tag: Ma,
  KeyRound: lt,
  MonitorPlay: _a,
  Boxes: Na,
  BarChart3: Ye,
  Sparkles: Pt,
  Bot: Vt,
  Globe: Dn,
  Gauge: Ci,
  Layers: ot,
  Users: Xe,
  UserPlus: kt,
  Repeat: Ri,
  TrendingUp: Rs,
  ShoppingCart: Ke,
  ArrowLeftRight: Wa,
  FileText: ua,
  CheckCircle2: Ue,
  Receipt: Je,
  CreditCard: Ot,
  Cpu: kn,
  SlidersHorizontal: fs,
  BookOpen: ma,
  TerminalSquare: Di,
  Workflow: Ks,
  PieChart: fi,
  Bell: Mt,
  ShieldCheck: Ra,
  Shield: xt,
  Webhook: qs,
  Settings: Ti
};
function Ut({ name: a, className: n = "w-4 h-4 shrink-0" }) {
  const s = Fi[a] || ct;
  return /* @__PURE__ */ e(s, { className: n });
}
function Ui({
  collapsed: a,
  onToggleCollapse: n,
  mobileOpen: s = !1,
  onCloseMobile: l,
  activeRole: d,
  onSelectRole: i,
  canViewClinicAdmin: c,
  canViewSuperAdmin: g,
  currentTenant: o,
  loggedInUser: P,
  platformBrand: v,
  clinicSection: T,
  onSelectClinicSection: x,
  posSubTab: k,
  onSelectPosSubTab: N,
  pendingDiscountsCount: M = 0,
  pendingResetCount: p = 0,
  onGoToDashboard: A,
  activeSuperAdminPage: y = "overview",
  onSelectSuperAdminPage: F,
  unreadAlertsCount: w = 0
}) {
  const H = d === "SUPER_ADMIN" && g, E = Ve[y] || Ve.overview, [Y, m] = r(() => ({
    overview: !0,
    [E.groupId || "overview"]: !0
  })), [_, z] = r(() => ({
    "pos-hms-group": E.subgroupId === "pos-hms-group",
    "ai-saas-group": E.subgroupId === "ai-saas-group"
  })), [se, G] = r(!0), [U, I] = r(!0);
  Se(() => {
    const be = E?.groupId || "overview", ie = E?.subgroupId || null;
    m({ [be]: !0 }), z(ie ? {
      "pos-hms-group": ie === "pos-hms-group",
      "ai-saas-group": ie === "ai-saas-group"
    } : { "pos-hms-group": !1, "ai-saas-group": !1 });
  }, [y]);
  const q = (be) => {
    m((ie) => ({ ...ie, [be]: !ie[be] }));
  }, S = (be) => {
    z((ie) => ({ ...ie, [be]: !ie[be] }));
  }, ne = (be) => {
    F ? F(be) : window.dispatchEvent(new CustomEvent("dn-ent-navigate", { detail: { pageId: be } })), s && l && l();
  }, Z = () => {
    H ? ne("overview") : A ? A() : d === "CLINIC_ADMIN" ? x("APPROVALS_AND_REPORTS") : N("POS"), s && l && l();
  }, X = Bi(o), b = Oi(o), j = zi(o), ae = o?.subscription?.state || "ACTIVE", R = o?.billingCycleDay || 1, D = o?.cycleDays || 30, V = o?.enabledModules || {
    pos: !0,
    inventory: !0,
    patientsLedger: !0
  }, ee = v?.logoUrl || "/assets/logo.png", Q = v?.name || "DigitalsNova", ve = (be = !1) => {
    const ie = !be && a;
    return /* @__PURE__ */ t("div", { className: "flex flex-col h-full justify-between", children: [
      /* @__PURE__ */ t("div", { className: "h-16 px-3.5 border-b border-white/[0.08] flex items-center justify-between gap-2 shrink-0", children: [
        ie ? /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: Z,
            className: "mx-auto w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center cursor-pointer",
            title: Q,
            children: /* @__PURE__ */ e("img", { src: ee, alt: Q, className: "w-full h-full object-contain" })
          }
        ) : /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: Z,
            className: "flex items-center gap-2.5 min-w-0 text-left cursor-pointer group",
            title: "Platform Overview",
            children: [
              /* @__PURE__ */ e(
                "img",
                {
                  src: ee,
                  alt: Q,
                  className: "h-8 w-auto max-w-[96px] rounded-md bg-white px-1.5 py-0.5 object-contain shrink-0"
                }
              ),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-bold text-white tracking-tight truncate", children: Q }),
                /* @__PURE__ */ e("div", { className: "text-[10px] font-medium text-indigo-300/80 truncate", children: H ? "Enterprise Admin" : o?.subdomain ? `${o.subdomain}.digitalsnova.com` : "Cloud Portal" })
              ] })
            ]
          }
        ),
        be ? /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: l,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer",
            "aria-label": "Close sidebar",
            children: /* @__PURE__ */ e(wt, { className: "w-4 h-4" })
          }
        ) : /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: n,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0 hidden md:flex items-center justify-center",
            title: a ? "Expand sidebar" : "Collapse sidebar",
            "aria-label": a ? "Expand sidebar" : "Collapse sidebar",
            children: a ? /* @__PURE__ */ e(Tt, { className: "w-4 h-4" }) : /* @__PURE__ */ e(cn, { className: "w-4 h-4" })
          }
        )
      ] }),
      !ie && !H && /* @__PURE__ */ e("div", { className: "px-3 pt-3", children: /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-between text-[11px]", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: `w-2 h-2 rounded-full shrink-0 ${ae === "ACTIVE" ? "bg-emerald-400" : ae === "GRACE_PERIOD" ? "bg-amber-400" : "bg-rose-500"}`
            }
          ),
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-white truncate text-[11px]", children: o?.name || P?.tenantName || "Store" }),
            /* @__PURE__ */ e("div", { className: "text-[10px] text-indigo-300 truncate", children: Zs(o) })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-slate-200 shrink-0", children: [
          "Day ",
          R,
          "/",
          D
        ] })
      ] }) }),
      /* @__PURE__ */ e(
        "nav",
        {
          "aria-label": "Workspace Navigation",
          className: "flex-1 overflow-y-auto dn-ent-sidebar-scroll px-2.5 py-3 space-y-2.5 text-[12.5px]",
          children: H ? Jt.map((oe) => {
            const he = ie || !!Y[oe.id];
            return /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              !ie && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => q(oe.id),
                  "aria-expanded": he,
                  className: "w-full px-2.5 py-1.5 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 transition cursor-pointer",
                  children: [
                    /* @__PURE__ */ e("span", { children: oe.label }),
                    /* @__PURE__ */ e(
                      _t,
                      {
                        className: `w-3.5 h-3.5 transition-transform duration-150 ${he ? "rotate-0" : "-rotate-90"}`
                      }
                    )
                  ]
                }
              ),
              he && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: oe.items.map((re) => {
                if (re.isSubgroup && Array.isArray(re.children)) {
                  const u = ie || !!_[re.id], f = re.children.some((L) => L.id === y);
                  return ie ? re.children.map((L) => {
                    const ce = y === L.id;
                    return /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "data-sa-page": L.id,
                        onClick: () => ne(L.id),
                        title: L.label,
                        className: `w-full p-2.5 rounded-lg flex items-center justify-center transition cursor-pointer ${ce ? "bg-[#5145E5] text-white" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                        children: /* @__PURE__ */ e(Ut, { name: L.icon, className: "w-4 h-4 shrink-0" })
                      },
                      L.id
                    );
                  }) : /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
                    /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        onClick: () => S(re.id),
                        "aria-expanded": u,
                        className: `w-full px-2.5 py-2 rounded-lg flex items-center justify-between text-left transition cursor-pointer ${f ? "text-white bg-white/[0.06] font-semibold" : "text-slate-300 hover:text-white hover:bg-white/[0.05] font-medium"}`,
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                            /* @__PURE__ */ e(Ut, { name: re.icon, className: "w-4 h-4 text-indigo-400 shrink-0" }),
                            /* @__PURE__ */ e("span", { className: "truncate", children: re.label })
                          ] }),
                          /* @__PURE__ */ e(
                            _t,
                            {
                              className: `w-3.5 h-3.5 text-slate-400 transition-transform duration-150 shrink-0 ${u ? "rotate-0" : "-rotate-90"}`
                            }
                          )
                        ]
                      }
                    ),
                    u && /* @__PURE__ */ e("div", { className: "pl-4 ml-3 border-l border-white/[0.08] space-y-0.5 py-0.5", children: re.children.map((L) => {
                      const ce = y === L.id;
                      return /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          "data-sa-page": L.id,
                          onClick: () => ne(L.id),
                          title: L.label,
                          className: `w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-left text-[12px] transition cursor-pointer ${ce ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.05] font-medium"}`,
                          children: [
                            /* @__PURE__ */ e(Ut, { name: L.icon, className: "w-3.5 h-3.5 shrink-0 opacity-90" }),
                            /* @__PURE__ */ e("span", { className: "truncate", children: L.label })
                          ]
                        },
                        L.id
                      );
                    }) })
                  ] }, re.id);
                }
                const ge = y === re.id, h = re.id === "platform-support-notifications" && w > 0;
                return /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    "data-sa-page": re.id,
                    onClick: () => ne(re.id),
                    title: re.label,
                    className: `w-full ${ie ? "p-2.5 justify-center" : "px-2.5 py-2 justify-between"} rounded-lg flex items-center text-left transition cursor-pointer ${ge ? "bg-[#5145E5] text-white font-semibold" : "text-slate-300 hover:text-white hover:bg-white/[0.06] font-medium"}`,
                    children: [
                      /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ e(Ut, { name: re.icon, className: "w-4 h-4 shrink-0" }),
                        !ie && /* @__PURE__ */ e("span", { className: "truncate", children: re.label })
                      ] }),
                      !ie && h && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white", children: w })
                    ]
                  },
                  re.id
                );
              }) })
            ] }, oe.id);
          }) : (
            /* Standard Client Workspace Navigation preserved untouched */
            /* @__PURE__ */ t(Ie, { children: [
              /* @__PURE__ */ t("div", { children: [
                !ie && /* @__PURE__ */ e("div", { className: "px-2 pb-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-500", children: "Workspace" }),
                /* @__PURE__ */ t("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("STAFF"),
                      className: `w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${d === "STAFF" ? "bg-[#5145E5] text-white" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"}`,
                      title: "Cashier / POS Counter",
                      children: /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ e(Ke, { className: "w-4 h-4 shrink-0" }),
                        !ie && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Cashier / POS" })
                      ] })
                    }
                  ),
                  c && /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("CLINIC_ADMIN"),
                      className: `w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${d === "CLINIC_ADMIN" ? "bg-[#5145E5] text-white" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"}`,
                      title: "Store / Clinic Admin",
                      children: [
                        /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                          /* @__PURE__ */ e(xt, { className: "w-4 h-4 shrink-0" }),
                          !ie && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Store Admin" })
                        ] }),
                        !ie && M + p > 0 && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-bold text-[10px]", children: M + p })
                      ]
                    }
                  ),
                  g && /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("SUPER_ADMIN"),
                      className: "w-full p-2.5 rounded-lg flex items-center gap-2.5 hover:bg-white/[0.06] text-indigo-300 hover:text-white transition cursor-pointer",
                      title: "Return to Enterprise Super Admin",
                      children: [
                        /* @__PURE__ */ e(ct, { className: "w-4 h-4 shrink-0" }),
                        !ie && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Super Admin Console" })
                      ]
                    }
                  )
                ] })
              ] }),
              d === "CLINIC_ADMIN" && /* @__PURE__ */ t("div", { className: "space-y-1 pt-2 border-t border-white/[0.08]", children: [
                !ie && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => G((oe) => !oe),
                    className: "w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer",
                    children: [
                      /* @__PURE__ */ e("span", { children: X ? "Clinic Admin" : b ? "Restaurant Admin" : j ? "Pharmacy Admin" : "Store Admin" }),
                      /* @__PURE__ */ e(_t, { className: `w-3.5 h-3.5 transition-transform ${se ? "" : "-rotate-90"}` })
                    ]
                  }
                ),
                (se || ie) && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: [
                  { id: "APPROVALS_AND_REPORTS", label: "Financial Reports & Closing", icon: Ye },
                  { id: "INVENTORY", label: X ? "Pharmacy & Medicine Stock" : b ? "Food Menu & Recipe Stocks" : j ? "Pharmacy Stock & Expiry" : "Inventory & Stock Management", icon: vt },
                  ...X && V.patientsLedger !== !1 ? [{ id: "TREATMENT_CATALOG", label: "Treatment Catalog & Dues", icon: ot }] : [],
                  { id: "STAFF", label: b ? "Waiters & Cashier Accounts" : "Staff / Cashier Accounts", icon: lt },
                  { id: "SUBSCRIPTION", label: "Subscription & License Key", icon: Ot },
                  { id: "AUDIT_SMS", label: "Audit Logs & History", icon: xa }
                ].map((oe) => {
                  const he = oe.icon, re = T === oe.id;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => x(oe.id),
                      className: `w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${re ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                      title: oe.label,
                      children: [
                        /* @__PURE__ */ e(he, { className: "w-3.5 h-3.5 shrink-0" }),
                        !ie && /* @__PURE__ */ e("span", { className: "truncate", children: oe.label })
                      ]
                    },
                    oe.id
                  );
                }) })
              ] }),
              d === "STAFF" && /* @__PURE__ */ t("div", { className: "space-y-1 pt-2 border-t border-white/[0.08]", children: [
                !ie && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => I((oe) => !oe),
                    className: "w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer",
                    children: [
                      /* @__PURE__ */ e("span", { children: "POS Counter" }),
                      /* @__PURE__ */ e(_t, { className: `w-3.5 h-3.5 transition-transform ${U ? "" : "-rotate-90"}` })
                    ]
                  }
                ),
                (U || ie) && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: [
                  ...V.pos !== !1 ? [{ id: "POS", label: b ? "1. Dine-In Tables & POS" : "1. Fast POS Billing & Cart", icon: Ke }] : [],
                  ...X && V.patientsLedger !== !1 ? [{ id: "PATIENTS_LEDGER", label: "2. Patient Sessions & Ledger", icon: ot }] : [],
                  ...V.inventory !== !1 ? [{ id: "STOCK_ENTRY", label: b ? "3. Menu Items & Ingredients" : j ? "3. Medicines & Formulations" : "3. Stock Entry & Barcodes", icon: Va }] : [],
                  { id: "RECENT_SALES", label: b ? "4. Completed Orders & Bills" : "4. Completed Invoices", icon: Je }
                ].map((oe) => {
                  const he = oe.icon, re = k === oe.id;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => N(oe.id),
                      className: `w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${re ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                      title: oe.label,
                      children: [
                        /* @__PURE__ */ e(he, { className: "w-3.5 h-3.5 shrink-0" }),
                        !ie && /* @__PURE__ */ e("span", { className: "truncate", children: oe.label })
                      ]
                    },
                    oe.id
                  );
                }) })
              ] })
            ] })
          )
        }
      ),
      /* @__PURE__ */ e("div", { className: "p-3 border-t border-white/[0.08] shrink-0", children: ie ? /* @__PURE__ */ e(
        "a",
        {
          href: "https://wa.me/923131094557",
          target: "_blank",
          rel: "noreferrer",
          className: "w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-indigo-300 flex items-center justify-center mx-auto",
          title: "Technical Support",
          children: /* @__PURE__ */ e(ga, { className: "w-4 h-4" })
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
              /* @__PURE__ */ e(ga, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Help" })
            ]
          }
        )
      ] }) })
    ] });
  };
  return /* @__PURE__ */ t(Ie, { children: [
    /* @__PURE__ */ e(
      "aside",
      {
        className: `${a ? "w-[72px]" : "w-[264px]"} dn-ent-sidebar h-screen sticky top-0 hidden md:flex flex-col transition-all duration-200 select-none z-40 shrink-0`,
        children: ve(!1)
      }
    ),
    s && /* @__PURE__ */ t("div", { className: "fixed inset-0 z-[60] md:hidden flex", children: [
      /* @__PURE__ */ e(
        "div",
        {
          className: "fixed inset-0 bg-slate-950/60 backdrop-blur-[1px]",
          onClick: l
        }
      ),
      /* @__PURE__ */ e("aside", { className: "relative w-[280px] max-w-[85vw] dn-ent-sidebar h-full flex flex-col z-10 shadow-2xl", children: ve(!0) })
    ] })
  ] });
}
function Wi({
  sidebarCollapsed: a,
  onToggleSidebar: n,
  onOpenMobileSidebar: s,
  activeRole: l,
  onSelectRole: d,
  canViewClinicAdmin: i,
  canViewSuperAdmin: c,
  currentTenant: g,
  allTenants: o = [],
  platformBrand: P,
  loggedInUser: v,
  isOnline: T = !0,
  offlineQueueCount: x = 0,
  onSyncOffline: k,
  pendingDiscountsCount: N = 0,
  pendingClinicResetCount: M = 0,
  pendingSuperResetCount: p = 0,
  saasNotifications: A = [],
  saasUnreadCount: y = 0,
  liveSocketToast: F,
  onDismissToast: w,
  theme: H = "light",
  themePreference: E = "light",
  onSetTheme: Y,
  onToggleTheme: m,
  onOpenProfileModal: _,
  onOpenBilling: z,
  onOpenMobileScannerModal: se,
  onOpenInstallModal: G,
  onLogout: U,
  currentSectionTitle: I,
  activeSuperAdminPage: q = "overview",
  onSelectSuperAdminPage: S,
  onSelectTenant: ne,
  saasCustomers: Z = []
}) {
  const [X, b] = r(!1), [j, ae] = r(!1), [R, D] = r(!1), [V, ee] = r(""), [Q, ve] = r(null), be = nt(null), ie = nt(null), oe = nt(null), he = l === "SUPER_ADMIN" && c;
  Se(() => {
    const B = (le) => {
      le?.detail && ve(le.detail);
    };
    return window.addEventListener("dn-ent-telemetry-updated", B), () => window.removeEventListener("dn-ent-telemetry-updated", B);
  }, []), Se(() => {
    const B = (fe) => {
      be.current && !be.current.contains(fe.target) && b(!1), ie.current && !ie.current.contains(fe.target) && ae(!1), oe.current && !oe.current.contains(fe.target) && D(!1);
    }, le = (fe) => {
      (fe.ctrlKey || fe.metaKey) && fe.key.toLowerCase() === "k" ? he && (fe.preventDefault(), D(!0)) : fe.key === "Escape" && (b(!1), ae(!1), D(!1));
    };
    return document.addEventListener("mousedown", B), document.addEventListener("keydown", le), () => {
      document.removeEventListener("mousedown", B), document.removeEventListener("keydown", le);
    };
  }, [he]);
  const re = he ? Da(q) : [
    g?.name || v?.tenantName || "Workspace",
    l === "CLINIC_ADMIN" ? I || "Store Admin" : `POS · ${I || "Counter"}`
  ], ge = Q?.notifications && Q.notifications.length ? Q.notifications : A, h = Number(Q ? Q.unreadCount ?? Q.commercialMetrics?.unreadNotifications ?? 0 : y || 0), u = Number(Q ? Q.pendingResetCount ?? p ?? 0 : p || 0), f = Q?.customers && Q.customers.length ? Q.customers : Z, L = he ? h + u : Number(N || 0) + Number(M || 0) + (g?.subscription?.state === "GRACE_PERIOD" ? 1 : 0), ce = he ? Xs(V, o, f) : [];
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
          children: /* @__PURE__ */ e(ba, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ t("nav", { "aria-label": "Breadcrumb", className: "min-w-0 flex items-center gap-1.5 text-xs sm:text-sm", children: [
        re.map((B, le) => {
          const fe = le === re.length - 1;
          return /* @__PURE__ */ t(za.Fragment, { children: [
            le > 0 && /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0 hidden sm:inline" }),
            /* @__PURE__ */ e(
              "span",
              {
                className: fe ? "dn-ent-heading font-semibold text-slate-900 dark:text-slate-50 truncate" : "dn-ent-secondary text-slate-600 dark:text-slate-300 font-medium truncate hidden sm:inline",
                children: B
              }
            )
          ] }, le);
        }),
        !he && /* @__PURE__ */ e("span", { className: "hidden md:inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 ml-1 shrink-0", children: Zs(g) })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
      !he && /* @__PURE__ */ t(Ie, { children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: `hidden sm:flex px-2.5 py-1 rounded-full text-[11px] font-semibold items-center gap-1.5 border ${T ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800" : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800"}`,
            children: [
              T ? /* @__PURE__ */ e($i, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ e(Ei, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { className: "text-[10px]", children: T ? "Online" : "Offline" })
            ]
          }
        ),
        x > 0 && T && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: k,
            className: "px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ e(At, { className: "w-3 h-3 animate-spin" }),
              /* @__PURE__ */ t("span", { children: [
                "Sync (",
                x,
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
              className: `px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${l === "STAFF" ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-600 dark:text-slate-400"}`,
              children: [
                /* @__PURE__ */ e(Nt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "POS" })
              ]
            }
          ),
          i && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => d("CLINIC_ADMIN"),
              className: `px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${l === "CLINIC_ADMIN" ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-600 dark:text-slate-400"}`,
              children: [
                /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Admin" })
              ]
            }
          )
        ] })
      ] }),
      he && /* @__PURE__ */ t("div", { className: "relative", ref: oe, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => D((B) => !B),
            className: "flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 text-xs text-slate-600 dark:text-slate-300 cursor-pointer transition",
            title: "Global Search (Ctrl+K)",
            "aria-label": "Global Search",
            children: [
              /* @__PURE__ */ e(tt, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400" }),
              /* @__PURE__ */ e("span", { className: "hidden md:inline font-medium", children: "Search workspace..." }),
              /* @__PURE__ */ e("kbd", { className: "hidden lg:inline px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-slate-600 dark:text-slate-300", children: "⌘K" })
            ]
          }
        ),
        R && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl z-50 overflow-hidden", children: [
          /* @__PURE__ */ t("div", { className: "p-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2", children: [
            /* @__PURE__ */ e(tt, { className: "w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" }),
            /* @__PURE__ */ e(
              "input",
              {
                autoFocus: !0,
                type: "text",
                value: V,
                onChange: (B) => ee(B.target.value),
                placeholder: "Jump to page, business, or customer...",
                className: "w-full text-xs bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400"
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "max-h-72 overflow-y-auto p-1.5 space-y-0.5", children: ce.length === 0 ? /* @__PURE__ */ e("div", { className: "p-4 text-center text-xs text-slate-600 dark:text-slate-300", children: "No matching pages, businesses, or customers." }) : ce.map((B, le) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                D(!1), ee(""), B.kind === "business" && B.tenant && ne ? S && S("pos-all") : S && S(B.pageId);
              },
              className: "w-full px-3 py-2 rounded-lg text-left hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition flex items-center justify-between gap-2 cursor-pointer",
              children: [
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-slate-900 dark:text-white truncate", children: B.title }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate", children: B.subtitle })
                ] }),
                /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })
              ]
            },
            `${B.kind}_${B.id}_${le}`
          )) })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "relative", ref: ie, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => ae((B) => !B),
            className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer relative transition",
            title: "Notifications",
            "aria-label": "Notification Center",
            children: [
              L > 0 ? /* @__PURE__ */ e(xa, { className: "w-4 h-4 text-indigo-600 dark:text-indigo-400" }) : /* @__PURE__ */ e(Mt, { className: "w-4 h-4" }),
              L > 0 && /* @__PURE__ */ e("span", { className: "absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center", children: L > 99 ? "99+" : L })
            ]
          }
        ),
        j && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl py-2.5 z-50", children: [
          /* @__PURE__ */ t("div", { className: "px-4 pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between", children: [
            /* @__PURE__ */ t("span", { className: "font-semibold text-xs text-slate-900 dark:text-white", children: [
              "Notifications (",
              L,
              " unread)"
            ] }),
            he && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => {
                  ae(!1), S && S("platform-support-notifications");
                },
                className: "text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
                children: "Open Center →"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "max-h-72 overflow-y-auto px-2 py-2 space-y-1.5 text-xs", children: [
            F && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-start gap-2", children: [
              /* @__PURE__ */ e(Pt, { className: "w-4 h-4 text-indigo-600 shrink-0 mt-0.5" }),
              /* @__PURE__ */ e("div", { className: "flex-1 text-slate-700 dark:text-slate-300", children: F }),
              w && /* @__PURE__ */ e("button", { type: "button", onClick: w, className: "text-slate-400 hover:text-slate-600", children: "×" })
            ] }),
            he && p > 0 && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  ae(!1), S && S("platform-support-notifications");
                },
                className: "w-full text-left p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-start gap-2 cursor-pointer",
                children: [
                  /* @__PURE__ */ e(dt, { className: "w-4 h-4 text-rose-600 shrink-0 mt-0.5" }),
                  /* @__PURE__ */ t("div", { children: [
                    /* @__PURE__ */ t("div", { className: "font-semibold text-rose-800 dark:text-rose-200", children: [
                      p,
                      " Account Recovery Request",
                      p > 1 ? "s" : ""
                    ] }),
                    /* @__PURE__ */ e("div", { className: "text-[11px] text-rose-700 dark:text-rose-300", children: "Review pending POS/HMS password resets." })
                  ] })
                ]
              }
            ),
            he && (ge || []).slice(0, 4).map((B) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  ae(!1), S && S("platform-support-notifications");
                },
                className: "w-full text-left p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 border border-slate-100 dark:border-slate-800 cursor-pointer",
                children: [
                  /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-100 truncate", children: B.title }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300 truncate mt-0.5", children: B.message })
                ]
              },
              B.id
            )),
            !he && N > 0 && /* @__PURE__ */ e(
              "div",
              {
                onClick: () => {
                  d("CLINIC_ADMIN"), ae(!1);
                },
                className: "p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 cursor-pointer",
                children: /* @__PURE__ */ t("div", { className: "font-semibold text-amber-900 dark:text-amber-200", children: [
                  N,
                  " Pending Discount Request(s)"
                ] })
              }
            ),
            L === 0 && !F && (ge || []).length === 0 && /* @__PURE__ */ t("div", { className: "py-5 text-center text-slate-400 text-xs", children: [
              /* @__PURE__ */ e(rt, { className: "w-5 h-5 mx-auto mb-1 text-emerald-500" }),
              "All caught up"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: m,
          className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer transition",
          title: `Switch to ${H === "dark" ? "Light" : "Dark"} Mode`,
          "aria-label": "Toggle theme",
          children: H === "dark" ? /* @__PURE__ */ e(fa, { className: "w-4 h-4 text-amber-400" }) : /* @__PURE__ */ e(ya, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ t("div", { className: "relative", ref: be, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => b((B) => !B),
            className: "flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer transition",
            "aria-label": "User profile and workspace menu",
            children: [
              /* @__PURE__ */ e("div", { className: "w-7 h-7 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center overflow-hidden shrink-0", children: P?.logoUrl && c ? /* @__PURE__ */ e("img", { src: P.logoUrl, alt: "Brand", className: "w-full h-full object-contain bg-white p-0.5" }) : (v?.name || "UA").slice(0, 2).toUpperCase() }),
              /* @__PURE__ */ t("div", { className: "hidden md:block text-left leading-tight", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[120px]", children: v?.name || "Super Admin" }),
                /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[120px]", children: v?.role === "SUPER_ADMIN" ? "Platform Owner" : v?.role === "CLINIC_ADMIN" ? "Store Admin" : "POS Counter" })
              ] }),
              /* @__PURE__ */ e(_t, { className: "w-3.5 h-3.5 text-slate-400 hidden sm:block" })
            ]
          }
        ),
        X && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-72 dn-ent-card shadow-xl py-2.5 z-50 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "px-4 pb-2.5 border-b border-slate-200 dark:border-slate-800", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-sm text-slate-900 dark:text-white truncate", children: v?.name || "Platform Owner" }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5", children: [
              "@",
              v?.username || "superadmin",
              " • ",
              v?.role || l
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "px-3 py-2 border-b border-slate-200 dark:border-slate-800", children: [
            /* @__PURE__ */ e("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5", children: "Authorized Workspace" }),
            /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              c && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    b(!1), d("SUPER_ADMIN");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${l === "SUPER_ADMIN" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Kt, { className: "w-3.5 h-3.5 text-indigo-600" }),
                      "Super Admin HQ"
                    ] }),
                    l === "SUPER_ADMIN" && /* @__PURE__ */ e(rt, { className: "w-3.5 h-3.5" })
                  ]
                }
              ),
              i && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    b(!1), d("CLINIC_ADMIN");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${l === "CLINIC_ADMIN" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5 text-slate-500" }),
                      "Store / Clinic Admin"
                    ] }),
                    l === "CLINIC_ADMIN" && /* @__PURE__ */ e(rt, { className: "w-3.5 h-3.5" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    b(!1), d("STAFF");
                  },
                  className: `w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${l === "STAFF" ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Ke, { className: "w-3.5 h-3.5 text-slate-500" }),
                      "Cashier / POS Counter"
                    ] }),
                    l === "STAFF" && /* @__PURE__ */ e(rt, { className: "w-3.5 h-3.5" })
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
                  b(!1), _ && _();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Ta, { className: "w-3.5 h-3.5 text-indigo-500" }),
                  /* @__PURE__ */ e("span", { children: "Account & Branding" })
                ]
              }
            ),
            G && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  b(!1), G();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5 text-indigo-500" }),
                  /* @__PURE__ */ e("span", { children: "Install Desktop / Mobile App" })
                ]
              }
            ),
            !he && i && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  b(!1), z && z();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Ot, { className: "w-3.5 h-3.5 text-emerald-500" }),
                  /* @__PURE__ */ e("span", { children: "Subscription & Billing" })
                ]
              }
            ),
            !he && se && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  b(!1), se();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(xs, { className: "w-3.5 h-3.5 text-violet-500" }),
                  /* @__PURE__ */ e("span", { children: "Pair Barcode Scanner" })
                ]
              }
            ),
            Y && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1 p-1 mt-1 rounded-lg bg-slate-100 dark:bg-slate-800", children: [
              { id: "light", label: "Light", Ic: fa },
              { id: "dark", label: "Dark", Ic: ya },
              { id: "system", label: "Auto", Ic: Ai }
            ].map(({ id: B, label: le, Ic: fe }) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => Y(B),
                className: `py-1 rounded-md text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer ${E === B ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"}`,
                children: [
                  /* @__PURE__ */ e(fe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: le })
                ]
              },
              B
            )) })
          ] }),
          /* @__PURE__ */ e("div", { className: "pt-1.5 px-2 border-t border-slate-200 dark:border-slate-800", children: /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                b(!1), U && U();
              },
              className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer font-semibold",
              children: [
                /* @__PURE__ */ e(Aa, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Sign Out" })
              ]
            }
          ) })
        ] })
      ] })
    ] })
  ] }) });
}
function Me({ title: a, subtitle: n, category: s, badge: l, actions: d }) {
  return /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800", children: [
    /* @__PURE__ */ t("div", { className: "min-w-0", children: [
      s && /* @__PURE__ */ e("div", { className: "text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-0.5", children: s }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
        /* @__PURE__ */ e("h1", { className: "dn-ent-heading text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate", children: a }),
        l
      ] }),
      n && /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed", children: n })
    ] }),
    d && /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: d })
  ] });
}
function me({ children: a, tone: n = "neutral" }) {
  const s = {
    neutral: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
    amber: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
    rose: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
  };
  return /* @__PURE__ */ e("span", { className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${s[n] || s.neutral}`, children: a });
}
function ke({
  label: a,
  value: n,
  subtext: s,
  icon: l,
  badge: d,
  tone: i = "indigo",
  active: c = !1,
  onClick: g
}) {
  const o = {
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
    rose: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400",
    slate: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
  }[i] || "bg-indigo-50 text-indigo-600";
  return /* @__PURE__ */ t(
    g ? "button" : "div",
    {
      type: g ? "button" : void 0,
      onClick: g,
      className: `dn-ent-card ${g ? "dn-ent-card-hover cursor-pointer text-left w-full" : ""} ${c ? "ring-2 ring-indigo-600 border-indigo-500" : ""} p-4 flex flex-col justify-between transition`,
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ e("span", { className: "dn-ent-secondary text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug", children: a }),
          l && /* @__PURE__ */ e("span", { className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${o}`, children: /* @__PURE__ */ e(l, { className: "w-3.5 h-3.5" }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "mt-2.5 flex items-baseline justify-between gap-2 flex-wrap", children: [
          /* @__PURE__ */ e("span", { className: "dn-ent-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 dn-ent-tabular", children: n }),
          d
        ] }),
        s && /* @__PURE__ */ e("div", { className: "dn-ent-muted mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 truncate", children: s })
      ]
    }
  );
}
function ji({ value: a, onChange: n, placeholder: s = "Search...", className: l = "" }) {
  return /* @__PURE__ */ t("div", { className: `relative ${l}`, children: [
    /* @__PURE__ */ e(tt, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
    /* @__PURE__ */ e(
      "input",
      {
        type: "text",
        value: a,
        onChange: (d) => n(d.target.value),
        placeholder: s,
        className: "w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
      }
    )
  ] });
}
function Xt({ search: a, onSearchChange: n, searchPlaceholder: s, filters: l = [], rightActions: d }) {
  return /* @__PURE__ */ t("div", { className: "dn-ent-card p-3 flex flex-wrap items-center justify-between gap-2.5", children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2 flex-1 min-w-[200px]", children: [
      typeof n == "function" && /* @__PURE__ */ e(
        ji,
        {
          value: a || "",
          onChange: n,
          placeholder: s || "Search records...",
          className: "w-full sm:w-64"
        }
      ),
      l
    ] }),
    d && /* @__PURE__ */ e("div", { className: "flex items-center gap-2 shrink-0", children: d })
  ] });
}
function qi({ page: a, pageSize: n, total: s, onPageChange: l }) {
  const d = Math.max(1, Math.ceil(s / n));
  if (s <= n) return null;
  const i = (a - 1) * n + 1, c = Math.min(s, a * n);
  return /* @__PURE__ */ t("div", { className: "flex items-center justify-between px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300", children: [
    /* @__PURE__ */ t("span", { className: "dn-ent-tabular", children: [
      "Showing ",
      i,
      "–",
      c,
      " of ",
      s
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          disabled: a <= 1,
          onClick: () => l(a - 1),
          className: "px-2.5 py-1 rounded-md dn-ent-btn-secondary disabled:opacity-40 cursor-pointer flex items-center gap-1",
          children: [
            /* @__PURE__ */ e(cn, { className: "w-3.5 h-3.5" }),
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
          onClick: () => l(a + 1),
          className: "px-2.5 py-1 rounded-md dn-ent-btn-secondary disabled:opacity-40 cursor-pointer flex items-center gap-1",
          children: [
            /* @__PURE__ */ e("span", { children: "Next" }),
            /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5" })
          ]
        }
      )
    ] })
  ] });
}
function He({
  columns: a = [],
  rows: n = [],
  rowKey: s,
  emptyTitle: l = "No matching records",
  emptyDescription: d = "Adjust your search or filters to view results.",
  page: i = 1,
  pageSize: c = 12,
  onPageChange: g
}) {
  const o = g ? n.slice((i - 1) * c, i * c) : n;
  return !n || n.length === 0 ? /* @__PURE__ */ t("div", { className: "dn-ent-card p-8 text-center", children: [
    /* @__PURE__ */ e(En, { className: "w-7 h-7 mx-auto text-slate-500 dark:text-slate-400 mb-2" }),
    /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: l }),
    /* @__PURE__ */ e("div", { className: "text-xs text-slate-600 dark:text-slate-300 mt-1", children: d })
  ] }) : /* @__PURE__ */ t("div", { className: "dn-ent-table-wrap", children: [
    /* @__PURE__ */ t("table", { className: "dn-ent-table", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: a.map((P) => /* @__PURE__ */ e("th", { className: P.thClassName || "", children: P.header }, P.key)) }) }),
      /* @__PURE__ */ e("tbody", { children: o.map((P, v) => /* @__PURE__ */ e("tr", { children: a.map((T) => /* @__PURE__ */ e("td", { className: T.tdClassName || "", children: T.render ? T.render(P, v) : P[T.key] }, T.key)) }, s ? s(P, v) : v)) })
    ] }),
    g && /* @__PURE__ */ e(qi, { page: i, pageSize: c, total: n.length, onPageChange: g })
  ] });
}
function $t({ open: a, onClose: n, title: s, subtitle: l, children: d, footer: i }) {
  return a ? /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]", children: [
    /* @__PURE__ */ e("div", { className: "flex-1", onClick: n }),
    /* @__PURE__ */ t("aside", { className: "w-full max-w-xl bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full flex flex-col shadow-xl", children: [
      /* @__PURE__ */ t("div", { className: "px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { className: "min-w-0", children: [
          /* @__PURE__ */ e("h3", { className: "dn-ent-heading text-base font-bold text-slate-900 dark:text-slate-50 truncate", children: s }),
          l && /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate", children: l })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: n,
            className: "p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
            "aria-label": "Close drawer",
            children: /* @__PURE__ */ e(wt, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: d }),
      i && /* @__PURE__ */ e("div", { className: "px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-end gap-2", children: i })
    ] })
  ] }) : null;
}
function Zt({
  open: a,
  onClose: n,
  onConfirm: s,
  title: l,
  message: d,
  confirmLabel: i = "Confirm",
  tone: c = "rose",
  busy: g = !1
}) {
  return a ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[1px] flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "dn-ent-card max-w-md w-full p-5 space-y-4 shadow-xl", children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${c === "rose" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400" : "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"}`,
          children: /* @__PURE__ */ e(ka, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ t("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-900 dark:text-white", children: l }),
        /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed", children: d })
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
          disabled: g,
          onClick: s,
          className: `px-3.5 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer disabled:opacity-50 ${c === "rose" ? "bg-rose-600 hover:bg-rose-700" : "bg-indigo-600 hover:bg-indigo-700"}`,
          children: g ? "Working..." : i
        }
      )
    ] })
  ] }) }) : null;
}
function yt({ kind: a = "empty", title: n, description: s, onRetry: l }) {
  return /* @__PURE__ */ t("div", { className: "dn-ent-card p-8 text-center", children: [
    a === "loading" ? /* @__PURE__ */ e(Pi, { className: "w-6 h-6 mx-auto text-indigo-600 animate-spin mb-2" }) : a === "error" ? /* @__PURE__ */ e(ka, { className: "w-6 h-6 mx-auto text-rose-500 mb-2" }) : /* @__PURE__ */ e(En, { className: "w-6 h-6 mx-auto text-slate-400 mb-2" }),
    /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: n }),
    s && /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-300 mt-1", children: s }),
    l && /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        onClick: l,
        className: "mt-3 px-3.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
        children: "Retry"
      }
    )
  ] });
}
function Hi({
  safeTenants: a = [],
  saasOverview: n = null,
  novaDashboard: s = null,
  pendingResetCount: l = 0,
  onNavigate: d,
  onRefreshAll: i,
  loadingSaas: c = !1
}) {
  const [g, o] = za.useState("ALL"), P = g === "ALL" ? a : a.filter((I) => String(I?.vertical || "").toUpperCase() === g), v = P.filter((I) => (I?.subscription?.state || "ACTIVE") === "ACTIVE"), T = P.filter((I) => String(I?.planType || "").toUpperCase().includes("TRIAL")), x = P.filter((I) => (I?.subscription?.state || "ACTIVE") === "ACTIVE" && !String(I?.planType || "").toUpperCase().includes("TRIAL")), k = P.filter((I) => ["LOCKED", "GRACE_PERIOD", "SUSPENDED"].includes(String(I?.subscription?.state || "").toUpperCase())), N = x.reduce((I, q) => I + Number(q?.monthlyFee || 0), 0), M = n?.commercialMetrics || {}, p = Array.isArray(n?.recentPurchases) ? n.recentPurchases : [], A = Array.isArray(n?.recentNotifications) ? n.recentNotifications : [], y = g === "ALL" ? a.length + Number(M.totalCustomers || 0) : P.length, F = g === "ALL" ? v.length + Number(M.activePaidCustomers || 0) + Number(M.freeTrialCustomers || 0) : v.length, w = g === "ALL" ? x.length + Number(M.activePaidCustomers || 0) : x.length, H = g === "ALL" ? T.length + Number(M.freeTrialCustomers || 0) : T.length, E = g === "ALL" ? k.length + Number(M.expiredSubscriptions || 0) + Number(M.cancelledSubscriptions || 0) : k.length, Y = Number(M.unreadNotifications || 0) + Number(M.pendingPaymentsCount || 0) + Number(l || 0), m = Array.isArray(M.chartSeries) ? M.chartSeries : [], _ = Math.max(10, ...m.map((I) => Number(I.revenueUsd || 0))), z = {
    RESTAURANT: a.filter((I) => I.vertical === "RESTAURANT").length,
    CLINIC_HMS: a.filter((I) => I.vertical === "CLINIC_HMS").length,
    PHARMACY: a.filter((I) => I.vertical === "PHARMACY").length,
    RETAIL_MART: a.filter((I) => !["RESTAURANT", "CLINIC_HMS", "PHARMACY"].includes(I.vertical)).length
  }, se = s?.settings?.connectionHealth || {}, G = se.status || "unknown", U = se.model || s?.settings?.routineModel || "gemini-3.5-flash-lite";
  return /* @__PURE__ */ t("div", { className: "space-y-6", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Overview",
        title: "Platform Overview",
        subtitle: "Executive health across Cloud POS/HMS tenants, Commercial AI SaaS subscriptions and NOVA AI.",
        badge: /* @__PURE__ */ e(me, { tone: "emerald", children: "Production Live" }),
        actions: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => d("software-preview"),
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(_a, { className: "w-3.5 h-3.5 text-indigo-600" }),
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
              children: c ? "Refreshing..." : "Refresh Metrics"
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        { id: "ALL", label: "All Platform", count: a.length },
        { id: "RESTAURANT", label: "Restaurant POS", count: z.RESTAURANT },
        { id: "RETAIL_MART", label: "Retail POS", count: z.RETAIL_MART },
        { id: "PHARMACY", label: "Pharmacy POS", count: z.PHARMACY },
        { id: "CLINIC_HMS", label: "Clinic HMS", count: z.CLINIC_HMS }
      ].map((I) => /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => o(I.id),
          className: `px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition inline-flex items-center gap-1.5 ${g === I.id ? "bg-[#435ac2] text-white shadow-xs" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
          children: [
            /* @__PURE__ */ e("span", { children: I.label }),
            /* @__PURE__ */ e("span", { className: `px-1.5 py-0.2 rounded-full text-[10px] ${g === I.id ? "bg-white/20 text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"}`, children: I.count })
          ]
        },
        I.id
      )) }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => d("saas-overview"), className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "NOVA AI SaaS" }),
        /* @__PURE__ */ e("a", { href: "/admin/rankpulse/", target: "_blank", rel: "noopener noreferrer", className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer no-underline", children: "RankPulse Admin ↗" })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(
        ke,
        {
          label: "Total Registered Businesses",
          value: y,
          subtext: `${a.length} POS/HMS stores · ${Number(M.totalCustomers || 0)} AI SaaS orgs`,
          icon: Gt,
          tone: "indigo",
          onClick: () => d("pos-all")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Active Customers",
          value: F,
          subtext: `${v.length} active POS · ${Number(M.activePaidCustomers || 0) + Number(M.freeTrialCustomers || 0)} active AI SaaS`,
          icon: Xe,
          tone: "emerald",
          onClick: () => d("saas-customers")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Paid Subscriptions",
          value: w,
          subtext: `${x.length} POS paid · ${Number(M.activePaidCustomers || 0)} AI SaaS paid`,
          icon: Ot,
          tone: "indigo",
          onClick: () => d("saas-subscriptions")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Monthly Recurring Revenue",
          value: `$${Number(M.mrrUsd || 0).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          subtext: `AI SaaS USD · POS/HMS: Rs. ${N.toLocaleString()}/mo`,
          icon: Rs,
          tone: "emerald",
          badge: /* @__PURE__ */ e(me, { tone: "indigo", children: "USD + PKR split" }),
          onClick: () => d("finance-revenue")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Collected Revenue (AI SaaS)",
          value: `$${Number(M.collectedRevenueUsd || 0).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          subtext: `Sandbox excluded ($${Number(M.sandboxVolumeUsd || 0).toFixed(2)} sim)`,
          icon: wi,
          tone: "emerald",
          onClick: () => d("finance-purchases")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Free Trials",
          value: H,
          subtext: `${T.length} POS 3-day · ${Number(M.freeTrialCustomers || 0)} AI SaaS trials`,
          icon: Sa,
          tone: "amber",
          onClick: () => d("saas-subscriptions")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Suspended / Expired Accounts",
          value: E,
          subtext: `${k.length} POS grace/locked · ${Number(M.expiredSubscriptions || 0)} SaaS expired`,
          icon: Ia,
          tone: "rose",
          onClick: () => d("saas-subscriptions", { filter: "expired" })
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Important System Alerts",
          value: Y,
          subtext: `${l} resets · ${Number(M.pendingPaymentsCount || 0)} pending claims · ${Number(M.unreadNotifications || 0)} alerts`,
          icon: xa,
          tone: Y > 0 ? "rose" : "slate",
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
        /* @__PURE__ */ e("div", { className: "mt-4", children: m.length === 0 ? /* @__PURE__ */ e("div", { className: "h-36 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs text-slate-600 dark:text-slate-300", children: "No verified paid AI SaaS revenue recorded yet in active date window." }) : /* @__PURE__ */ t("div", { className: "space-y-2", children: [
          /* @__PURE__ */ e("div", { className: "h-36 flex items-end gap-3 pt-3 border-b border-slate-200 dark:border-slate-800 pb-2", children: m.slice(-12).map((I) => {
            const q = Math.max(8, Math.round(Number(I.revenueUsd || 0) / _ * 100));
            return /* @__PURE__ */ t("div", { className: "flex-1 max-w-[44px] flex flex-col items-center gap-1 group", title: `${I.date}: $${Number(I.revenueUsd || 0).toFixed(2)}`, children: [
              /* @__PURE__ */ e("div", { className: "w-full bg-slate-100 dark:bg-slate-800 rounded-t-md h-28 flex items-end overflow-hidden", children: /* @__PURE__ */ e(
                "div",
                {
                  className: "w-full bg-[#5145E5] rounded-t-md transition-all",
                  style: { height: `${q}%` }
                }
              ) }),
              /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400 truncate max-w-full", children: String(I.date || "").slice(5) })
            ] }, I.date);
          }) }),
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300", children: [
            /* @__PURE__ */ t("span", { children: [
              "MRR: ",
              /* @__PURE__ */ t("strong", { className: "text-slate-800 dark:text-white dn-ent-tabular", children: [
                "$",
                Number(M.mrrUsd || 0).toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ t("span", { children: [
              "Gross Contribution: ",
              /* @__PURE__ */ t("strong", { className: "text-emerald-600 dark:text-emerald-400 dn-ent-tabular", children: [
                "$",
                Number(M.grossContributionUsd || 0).toFixed(2)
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
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center", children: /* @__PURE__ */ e(Cs, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t(me, { tone: "neutral", children: [
                  a.length,
                  " Stores"
                ] })
              ] }),
              /* @__PURE__ */ e("h3", { className: "dn-ent-heading text-xs font-bold text-slate-900 dark:text-slate-50 mt-3", children: "POS & HMS Software" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-600 dark:text-slate-300 mt-1", children: [
                "Rest: ",
                z.RESTAURANT,
                " · Clinic: ",
                z.CLINIC_HMS,
                " · Pharm: ",
                z.PHARMACY,
                " · Retail: ",
                z.RETAIL_MART
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-slate-900 dark:text-slate-100 dn-ent-tabular", children: [
                "Rs. ",
                N.toLocaleString(),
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
                  /* @__PURE__ */ e(oa, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center", children: /* @__PURE__ */ e(Pt, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t(me, { tone: "indigo", children: [
                  Number(M.verifiedInstallations || 0),
                  " Installs"
                ] })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white mt-3", children: "NOVA AI for Business" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1", children: [
                Number(M.totalCustomers || 0),
                " orgs · ",
                Number(M.totalAssistants || 0),
                " assistants · Controlled Beta"
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200 dn-ent-tabular", children: [
                "$",
                Number(M.mrrUsd || 0).toFixed(2),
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
                  /* @__PURE__ */ e(oa, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center", children: /* @__PURE__ */ e(kn, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ e(me, { tone: G === "connected" ? "emerald" : "amber", children: G === "connected" ? "Connected" : "Ready" })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white mt-3", children: "NOVA AI Intelligence" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate", children: [
                "Model: ",
                U,
                " ",
                se.latencyMs ? `(${se.latencyMs}ms)` : ""
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1", children: [
                /* @__PURE__ */ e(Ks, { className: "w-3.5 h-3.5" }),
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
                  /* @__PURE__ */ e(oa, { className: "w-3.5 h-3.5" })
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
        p.length === 0 ? /* @__PURE__ */ e(
          yt,
          {
            kind: "empty",
            title: "No verified purchases yet",
            description: "Verified paid transactions from Manual Payment approvals or live webhooks will appear here."
          }
        ) : /* @__PURE__ */ e("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: p.slice(0, 5).map((I) => /* @__PURE__ */ t("div", { className: "py-2.5 flex items-center justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-slate-800 dark:text-slate-100 truncate", children: I.organizationName || I.org_name || I.organization_id }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate", children: [
              I.plan_id,
              " · ",
              I.payment_method || I.provider,
              " · ",
              String(I.created_at || "").slice(0, 10)
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ t("div", { className: "font-bold text-slate-900 dark:text-white dn-ent-tabular", children: [
              "$",
              (I.amount_usd !== void 0 ? Number(I.amount_usd) : Number(I.amount_cents || 0) / 100).toFixed(2)
            ] }),
            /* @__PURE__ */ e(me, { tone: I.status === "paid" || I.status === "manual_verified" ? "emerald" : "amber", children: I.status })
          ] })
        ] }, I.id)) })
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
        A.length === 0 ? /* @__PURE__ */ e(
          yt,
          {
            kind: "empty",
            title: "No recent commercial activity",
            description: "Customer registrations, trials, purchases and system alerts appear here as events occur."
          }
        ) : /* @__PURE__ */ e("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: A.slice(0, 5).map((I) => /* @__PURE__ */ t("div", { className: "py-2.5 flex items-start justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-slate-800 dark:text-slate-100 truncate", children: I.title }),
            /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5", children: I.message })
          ] }),
          /* @__PURE__ */ e(me, { tone: I.is_read ? "neutral" : "indigo", children: I.is_read ? "Read" : "New" })
        ] }, I.id)) })
      ] })
    ] })
  ] });
}
const Wt = [
  {
    key: "RESTAURANT",
    label: "Restaurant POS & KOT",
    short: "Restaurant",
    description: "12 Dining tables, Takeaway/Delivery, Waiter assignment, Kitchen Order Tickets and menu recipes.",
    icon: Lt,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 6999
  },
  {
    key: "CLINIC_HMS",
    label: "Clinic & Hospital HMS",
    short: "Clinic HMS",
    description: "Patient visits, treatment packages, multi-session dues ledger, OPD workflow and pharmacy stock.",
    icon: Nt,
    modules: { pos: !0, inventory: !0, patientsLedger: !0 },
    monthlyPkr: 7999
  },
  {
    key: "PHARMACY",
    label: "Pharmacy POS",
    short: "Pharmacy",
    description: "Medicine formulations, expiry alerts, batch stock control and rapid barcode checkout.",
    icon: Dt,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 5999
  },
  {
    key: "RETAIL_MART",
    label: "Retail Mart POS",
    short: "Retail Mart",
    description: "Superstore barcode scanning, park/hold bills, cashback discounts, shifts and Z-reports.",
    icon: bs,
    modules: { pos: !0, inventory: !0, patientsLedger: !1 },
    monthlyPkr: 4999
  }
];
function Vi({
  safeTenants: a = [],
  currentTenant: n,
  onSelectTenant: s,
  onSwitchWorkspaceRole: l,
  canViewSuperAdmin: d = !1
}) {
  const i = Wt.some((y) => y.key === n?.vertical) ? n.vertical : "RESTAURANT", [c, g] = r(i), [o, P] = r(
    () => n?.subdomain || a[0]?.subdomain || ""
  ), [v, T] = r("CLINIC_ADMIN"), [x, k] = r(""), N = Ne(() => {
    const y = a.filter((F) => F.vertical === c);
    return y.length > 0 ? y : a;
  }, [a, c]), M = Ne(() => a.find((y) => y.subdomain === o) || N[0] || n || null, [a, N, o, n]), p = Wt.find((y) => y.key === c) || Wt[0], A = () => {
    if (!d) {
      k("Unauthorized: Super Admin role required.");
      return;
    }
    try {
      localStorage.setItem("digitalsnova_active_sector", c);
      const y = new URL(window.location.href);
      y.searchParams.set("sector", c), M?.subdomain && y.searchParams.set("store", M.subdomain), window.history.replaceState(null, "", y.toString());
    } catch {
    }
    M?.subdomain && s && s(M.subdomain), l && l(v);
  };
  return /* @__PURE__ */ t("div", { className: "space-y-6", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · POS & HMS",
        title: "Software Preview Workspace",
        subtitle: "Test authorized client portals across industries, tenants and interface roles without cluttering global headers.",
        badge: /* @__PURE__ */ e(me, { tone: "indigo", children: "Authorized Super Admin Preview" })
      }
    ),
    d ? /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("div", { className: "lg:col-span-7 dn-ent-card p-5 space-y-4", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "1. Select Software Industry" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: "Choose one of the 4 supported DigitalsNova POS & HMS verticals." })
        ] }),
        /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: Wt.map((y) => {
          const F = y.icon, w = c === y.key, H = a.filter((E) => E.vertical === y.key).length;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "data-preview-industry": y.key,
              onClick: () => {
                g(y.key);
                const E = a.find((Y) => Y.vertical === y.key);
                E?.subdomain && P(E.subdomain);
              },
              className: `p-4 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${w ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-[#5145E5]" : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900"}`,
              children: [
                /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: `w-9 h-9 rounded-lg flex items-center justify-center ${w ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`,
                      children: /* @__PURE__ */ e(F, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ t(me, { tone: w ? "indigo" : "neutral", children: [
                    H,
                    " stores"
                  ] })
                ] }),
                /* @__PURE__ */ t("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: y.label }),
                  /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed", children: y.description })
                ] }),
                /* @__PURE__ */ t("div", { className: "text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 dn-ent-tabular", children: [
                  "Standard Tier: Rs. ",
                  y.monthlyPkr.toLocaleString(),
                  "/mo"
                ] })
              ]
            },
            y.key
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
              /* @__PURE__ */ e(Gt, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
              /* @__PURE__ */ e(
                "select",
                {
                  value: M?.subdomain || "",
                  onChange: (y) => P(y.target.value),
                  className: "w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white",
                  children: a.length === 0 ? /* @__PURE__ */ e("option", { value: "", children: "No registered businesses yet" }) : a.map((y) => /* @__PURE__ */ t("option", { value: y.subdomain, children: [
                    y.name,
                    " (",
                    y.subdomain,
                    ".digitalsnova.com · ",
                    y.vertical,
                    ")"
                  ] }, y.id || y.subdomain))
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
                  onClick: () => T("CLINIC_ADMIN"),
                  className: `p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${v === "CLINIC_ADMIN" ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"}`,
                  children: [
                    /* @__PURE__ */ e(xt, { className: "w-4 h-4 shrink-0" }),
                    /* @__PURE__ */ t("div", { children: [
                      /* @__PURE__ */ e("div", { className: "text-xs font-semibold", children: "Store Admin" }),
                      /* @__PURE__ */ e("div", { className: `text-[11px] ${v === "CLINIC_ADMIN" ? "text-indigo-700 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300"}`, children: "Reports & Stock" })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => T("STAFF"),
                  className: `p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${v === "STAFF" ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"}`,
                  children: [
                    /* @__PURE__ */ e(Ke, { className: "w-4 h-4 shrink-0" }),
                    /* @__PURE__ */ t("div", { children: [
                      /* @__PURE__ */ e("div", { className: "text-xs font-semibold", children: "POS Counter" }),
                      /* @__PURE__ */ e("div", { className: `text-[11px] ${v === "STAFF" ? "text-indigo-700 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300"}`, children: "Cashier Terminal" })
                    ] })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs", children: [
            /* @__PURE__ */ t("div", { className: "font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5", children: [
              /* @__PURE__ */ e(Ue, { className: "w-3.5 h-3.5 text-emerald-500" }),
              /* @__PURE__ */ e("span", { children: "Preview Launch Summary" })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Industry: ",
              /* @__PURE__ */ e("strong", { children: p.label })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Tenant: ",
              /* @__PURE__ */ e("strong", { children: M?.name || "Active Workspace" })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Modules: POS ",
              p.modules.pos ? "On" : "Off",
              " · Inventory ",
              p.modules.inventory ? "On" : "Off",
              " · Patient Ledger ",
              p.modules.patientsLedger ? "On" : "Off"
            ] })
          ] }),
          x && /* @__PURE__ */ e("div", { className: "p-2.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium", children: x })
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            "data-action": "launch-software-preview",
            disabled: !M,
            onClick: A,
            className: "w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50",
            children: [
              /* @__PURE__ */ e(_a, { className: "w-4 h-4" }),
              /* @__PURE__ */ e("span", { children: "Launch Selected Software" })
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ t("div", { className: "dn-ent-card p-6 flex items-center gap-3 text-rose-600", children: [
      /* @__PURE__ */ e(zt, { className: "w-5 h-5" }),
      /* @__PURE__ */ e("span", { className: "text-sm font-semibold", children: "Super Admin session is required to launch cross-tenant previews." })
    ] })
  ] });
}
function Gi({
  saasNotifications: a = [],
  saasUnreadCount: n = 0,
  passwordResetRequests: s = [],
  onResolvePasswordReset: l,
  onMarkSaasNotificationRead: d,
  onMarkAllSaasRead: i,
  onRefreshSaas: c,
  onOpenSaaSSupportModule: g
}) {
  const [o, P] = r("ALL"), [v, T] = r(""), [x, k] = r(() => {
    try {
      return JSON.parse(localStorage.getItem("dn_sa_read_notif_ids") || "[]");
    } catch {
      return [];
    }
  }), [N, M] = r({}), [p, A] = r([]), [y, F] = r(!1), [w, H] = r("ALERTS"), [E, Y] = r([]), [m, _] = r([]), [z, se] = r([]), [G, U] = r({ configured: null, provider: "", from: "", host: "", port: 0 }), [I, q] = r(null), [S, ne] = r("digitalsnovaofficial@gmail.com"), [Z, X] = r(!1), [b, j] = r(!1), [ae, R] = r(!1), [D, V] = r(""), ee = async () => {
    F(!0);
    try {
      const u = localStorage.getItem("dn_nova_auth_token") || "", L = await (await fetch("/api/nova-saas.php?action=sa_support_list", {
        headers: u ? { Authorization: `Bearer ${u}` } : {},
        credentials: "include"
      })).json();
      L?.ok && Array.isArray(L.tickets) && A(L.tickets);
    } catch {
    }
    F(!1);
  }, Q = async () => {
    X(!0);
    try {
      const u = localStorage.getItem("dn_nova_auth_token") || "", L = await (await fetch("/api/sync.php?action=get_leads", {
        headers: u ? { Authorization: `Bearer ${u}` } : {},
        credentials: "include"
      })).json();
      L?.success && (Y(Array.isArray(L.leads) ? L.leads : []), _(Array.isArray(L.queue) ? L.queue : []), se(Array.isArray(L.transactionalQueue) ? L.transactionalQueue : []), typeof L.smtpConfigured == "boolean" && q(L.smtpConfigured), U({
        configured: L.smtpConfigured,
        provider: L.smtpProvider || "gmail_smtp",
        from: L.smtpFrom || "",
        host: L.smtpHost || "",
        port: Number(L.smtpPort || 0)
      }), L.ownerEmail && ne(L.ownerEmail));
    } catch {
    }
    X(!1);
  }, ve = async () => {
    R(!0), V("");
    try {
      const u = localStorage.getItem("dn_nova_auth_token") || "", L = await (await fetch("/api/sync.php?action=test_email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...u ? { Authorization: `Bearer ${u}` } : {}
        },
        credentials: "include",
        body: JSON.stringify({ to: S || "digitalsnovaofficial@gmail.com" })
      })).json();
      V(L?.message || (L?.success ? "Test email delivered." : "Test email failed.")), await Q();
    } catch {
      V("Network error running SMTP test.");
    }
    R(!1);
  }, be = async () => {
    j(!0), V("");
    try {
      const u = localStorage.getItem("dn_nova_auth_token") || "", L = await (await fetch("/api/sync.php?action=retry_owner_emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...u ? { Authorization: `Bearer ${u}` } : {}
        },
        credentials: "include",
        body: JSON.stringify({})
      })).json();
      L?.success ? (V(`Retried ${L.retried || 0} message(s), delivered ${L.delivered || 0}.`), await Q()) : V(L?.error || "Retry failed.");
    } catch {
      V("Network error retrying email queue.");
    }
    j(!1);
  };
  Se(() => {
    ee(), Q();
  }, []);
  const ie = (u) => {
    const f = Array.from(/* @__PURE__ */ new Set([...x, u]));
    k(f);
    try {
      localStorage.setItem("dn_sa_read_notif_ids", JSON.stringify(f));
    } catch {
    }
  }, oe = Ne(() => {
    const u = [];
    return (a || []).forEach((f) => {
      const L = String(f.event_type || "").toLowerCase();
      let ce = "SYSTEM";
      L.includes("reg") || L.includes("trial") || L.includes("customer") ? ce = "REGISTRATIONS" : L.includes("purchase") || L.includes("payment") || L.includes("manual") || L.includes("verify") ? ce = "PURCHASES" : (L.includes("sub") || L.includes("expire") || L.includes("renew") || L.includes("cancel")) && (ce = "SUBSCRIPTIONS"), u.push({
        id: f.id,
        source: "saas",
        category: ce,
        title: f.title || f.event_type || "Platform Notification",
        message: f.message || "",
        timestamp: f.created_at || (/* @__PURE__ */ new Date()).toISOString(),
        unread: !f.is_read,
        raw: f
      });
    }), (s || []).forEach((f) => {
      u.push({
        id: `reset_${f.id}`,
        source: "pos_reset",
        category: "SYSTEM",
        title: `Account Recovery: @${f.username || f.subdomain || "User"}`,
        message: `${f.tenantName || f.subdomain || "Tenant"} requested a password reset (${f.status || "PENDING"}).`,
        timestamp: f.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
        unread: f.status === "PENDING" && !x.includes(`reset_${f.id}`),
        raw: f
      });
    }), (p || []).forEach((f) => {
      u.push({
        id: `ticket_${f.id}`,
        source: "ticket",
        category: "SUPPORT",
        title: `Support Ticket: ${f.subject}`,
        message: `${f.org_name || f.organization_id} (${f.priority || "normal"}) — ${f.message || ""}`,
        timestamp: f.created_at || (/* @__PURE__ */ new Date()).toISOString(),
        unread: String(f.status || "").toLowerCase() === "open" && !x.includes(`ticket_${f.id}`),
        raw: f
      });
    }), u.sort((f, L) => new Date(L.timestamp).getTime() - new Date(f.timestamp).getTime());
  }, [a, s, p, x]), he = Ne(() => {
    const u = v.trim().toLowerCase();
    return oe.filter((f) => !(o !== "ALL" && f.category !== o || u && !`${f.title} ${f.message}`.toLowerCase().includes(u)));
  }, [oe, o, v]), re = oe.filter((u) => u.unread).length, ge = [
    { id: "ALL", label: "All Alerts" },
    { id: "REGISTRATIONS", label: "Registrations" },
    { id: "PURCHASES", label: "Purchases & Payments" },
    { id: "SUBSCRIPTIONS", label: "Subscriptions" },
    { id: "SUPPORT", label: "Support Tickets" },
    { id: "SYSTEM", label: "System & Resets" }
  ], h = (u) => {
    switch (u) {
      case "REGISTRATIONS":
        return kt;
      case "PURCHASES":
        return Ke;
      case "SUPPORT":
        return ga;
      case "SUBSCRIPTIONS":
        return Mt;
      default:
        return dt;
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Platform Management",
        title: "Support & Notification Center",
        subtitle: "Consolidated registrations, payment claims, subscription alerts, recovery requests and support tickets.",
        badge: /* @__PURE__ */ t(me, { tone: re > 0 ? "rose" : "emerald", children: [
          re,
          " Unread"
        ] }),
        actions: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                c && c(), ee(), Q();
              },
              className: "px-3 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(At, { className: `w-3.5 h-3.5 ${y || Z ? "animate-spin" : ""}` }),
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
                const u = oe.filter((f) => f.source !== "saas").map((f) => f.id);
                k(u);
                try {
                  localStorage.setItem("dn_sa_read_notif_ids", JSON.stringify(u));
                } catch {
                }
              },
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(vi, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Mark All Read" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2", children: [
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => H("ALERTS"),
          className: `px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${w === "ALERTS" ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`,
          children: [
            /* @__PURE__ */ e(Mt, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ t("span", { children: [
              "Platform Alerts (",
              oe.length,
              ")"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => H("LEADS_EMAIL"),
          className: `px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${w === "LEADS_EMAIL" ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`,
          children: [
            /* @__PURE__ */ e(ha, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ t("span", { children: [
              "Leads & Email Delivery (",
              E.length,
              ")"
            ] })
          ]
        }
      )
    ] }),
    w === "LEADS_EMAIL" ? /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { className: "space-y-1", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ t("span", { className: "text-xs font-bold text-slate-900 dark:text-white", children: [
              "Owner Notification Inbox: ",
              S
            ] }),
            /* @__PURE__ */ e(me, { tone: I ? "emerald" : "amber", children: I === null ? "Checking SMTP..." : I ? `SMTP Ready (${G.provider || "configured"})` : "Missing DIGITALSNOVA_SMTP_PASS" }),
            G.from && /* @__PURE__ */ t(me, { tone: "neutral", children: [
              "From: ",
              G.from
            ] })
          ] }),
          /* @__PURE__ */ t("p", { className: "text-xs text-slate-600 dark:text-slate-400", children: [
            "Owner Alerts — Sent: ",
            m.filter((u) => u.status === "sent").length,
            " • Failed: ",
            m.filter((u) => u.status === "failed").length,
            "  |  Customer Transactional — Sent: ",
            z.filter((u) => u.status === "sent").length,
            " • Failed: ",
            z.filter((u) => u.status === "failed").length
          ] }),
          D && /* @__PURE__ */ e("p", { className: "text-xs font-medium text-indigo-600 dark:text-indigo-400", children: D })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              disabled: ae,
              onClick: ve,
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-60",
              children: [
                /* @__PURE__ */ e(ha, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: ae ? "Sending Test..." : "Send Test Email" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              disabled: b,
              onClick: be,
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-60",
              children: [
                /* @__PURE__ */ e(Mi, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: b ? "Retrying..." : "Retry Failed Emails" })
              ]
            }
          )
        ] })
      ] }),
      !I && I !== null && /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 border-l-4 border-l-amber-500 text-xs space-y-1.5", children: [
        /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "Gmail SMTP Credentials Needed in Hostinger `.env`" }),
        /* @__PURE__ */ t("p", { className: "text-slate-600 dark:text-slate-300", children: [
          "Set a freshly generated 16-character Google App Password (after revoking any older App Password) in your protected server `.env` outside `public_html` (`DIGITALSNOVA_SMTP_HOST=ssl://smtp.gmail.com`, `DIGITALSNOVA_SMTP_PORT=465`, `DIGITALSNOVA_SMTP_USER=digitalsnovaofficial@gmail.com`, `DIGITALSNOVA_SMTP_PASS=...`), then click ",
          /* @__PURE__ */ e("strong", { children: "Send Test Email" }),
          " and ",
          /* @__PURE__ */ e("strong", { children: "Retry Failed Emails" }),
          "."
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 space-y-3", children: [
        /* @__PURE__ */ t("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300", children: [
          "Captured Website & Tool Leads (",
          E.length,
          ")"
        ] }),
        E.length === 0 ? /* @__PURE__ */ e(yt, { kind: "empty", title: "No leads recorded yet", description: "Contact forms, RankPulse PDF unlocks, booking requests and inquiry submissions appear here." }) : /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left text-xs", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Date" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Contact" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Source" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Interest / Notes" }),
            /* @__PURE__ */ e("th", { className: "py-2 font-semibold", children: "Email Status" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-slate-800/70", children: E.slice(0, 60).map((u) => /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-500 whitespace-nowrap", children: String(u.createdAt || "").slice(0, 16).replace("T", " ") }),
            /* @__PURE__ */ t("td", { className: "py-2.5 pr-3", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-white", children: u.name || "Visitor" }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500", children: [
                u.email,
                u.phone ? ` • ${u.phone}` : ""
              ] })
            ] }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3", children: /* @__PURE__ */ e(me, { tone: "indigo", children: u.source || "WEB" }) }),
            /* @__PURE__ */ t("td", { className: "py-2.5 pr-3 max-w-xs truncate text-slate-600 dark:text-slate-300", children: [
              Array.isArray(u.services) && u.services.length ? u.services.join(", ") : u.package || "Inquiry",
              u.preferredDate ? ` • Slot: ${u.preferredDate} ${u.preferredWindow || ""} ${u.timezone || ""}` : "",
              u.message ? ` — ${u.message}` : ""
            ] }),
            /* @__PURE__ */ e("td", { className: "py-2.5", children: /* @__PURE__ */ e(me, { tone: u.emailDeliveryStatus === "sent" ? "emerald" : "rose", children: u.emailDeliveryStatus || "queued" }) })
          ] }, u.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 space-y-3", children: [
        /* @__PURE__ */ t("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300", children: [
          "Customer Transactional Email Log (",
          z.length,
          ")"
        ] }),
        z.length === 0 ? /* @__PURE__ */ e(yt, { kind: "empty", title: "No customer transactional emails yet", description: "Customer welcome, email verification, staff invite and OTP recovery emails appear here." }) : /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left text-xs", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Time" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Recipient" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Event" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Subject" }),
            /* @__PURE__ */ e("th", { className: "py-2 font-semibold", children: "Status" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-slate-800/70", children: z.slice(0, 60).map((u) => /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-500 whitespace-nowrap", children: String(u.lastAttemptAt || u.createdAt || "").slice(0, 16).replace("T", " ") }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-medium text-slate-900 dark:text-white", children: u.recipient }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-600 dark:text-slate-300", children: u.eventType }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 max-w-xs truncate text-slate-700 dark:text-slate-200", children: u.subject }),
            /* @__PURE__ */ e("td", { className: "py-2.5", children: /* @__PURE__ */ e(me, { tone: u.status === "sent" ? "emerald" : "rose", children: u.status === "sent" ? "sent" : `failed${u.lastError ? ` (${u.lastError})` : ""}` }) })
          ] }, u.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 space-y-3", children: [
        /* @__PURE__ */ t("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300", children: [
          "Owner SMTP Delivery Log (",
          m.length,
          ")"
        ] }),
        m.length === 0 ? /* @__PURE__ */ e(yt, { kind: "empty", title: "No email delivery logs yet", description: "Every owner notification attempt is logged here with status and retry count." }) : /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left text-xs", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Time" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Event" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Subject" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Attempts" }),
            /* @__PURE__ */ e("th", { className: "py-2 font-semibold", children: "Status" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-slate-800/70", children: m.slice(0, 60).map((u) => /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-500 whitespace-nowrap", children: String(u.lastAttemptAt || u.createdAt || "").slice(0, 16).replace("T", " ") }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-700 dark:text-slate-300", children: u.eventType }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 max-w-sm truncate text-slate-900 dark:text-white", children: u.subject }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono", children: u.attempts || 1 }),
            /* @__PURE__ */ e("td", { className: "py-2.5", children: /* @__PURE__ */ e(me, { tone: u.status === "sent" ? "emerald" : "rose", children: u.status === "sent" ? "sent" : `failed${u.lastError ? ` (${u.lastError})` : ""}` }) })
          ] }, u.id)) })
        ] }) })
      ] })
    ] }) : /* @__PURE__ */ t(Ie, { children: [
      /* @__PURE__ */ e(
        Xt,
        {
          search: v,
          onSearchChange: T,
          searchPlaceholder: "Search alerts, stores, or ticket subjects...",
          filters: /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: ge.map((u) => {
            const f = u.id === "ALL" ? oe.length : oe.filter((ce) => ce.category === u.id).length, L = o === u.id;
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => P(u.id),
                className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${L ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
                children: [
                  u.label,
                  " (",
                  f,
                  ")"
                ]
              },
              u.id
            );
          }) })
        }
      ),
      /* @__PURE__ */ e("div", { className: "space-y-2.5", children: he.length === 0 ? /* @__PURE__ */ e(
        yt,
        {
          kind: "empty",
          title: "No notifications in this category",
          description: "When new registrations, payment claims, or alerts arrive, they appear here cleanly."
        }
      ) : he.map((u) => {
        const f = h(u.category);
        return /* @__PURE__ */ t(
          "div",
          {
            className: `dn-ent-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${u.unread ? "border-l-4 border-l-[#5145E5]" : ""}`,
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
                /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0", children: /* @__PURE__ */ e(f, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                    /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-900 dark:text-white", children: u.title }),
                    /* @__PURE__ */ e(me, { tone: u.unread ? "indigo" : "neutral", children: u.category }),
                    u.unread && /* @__PURE__ */ e("span", { className: "w-2 h-2 rounded-full bg-[#5145E5]" })
                  ] }),
                  /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-400 mt-1", children: u.message }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400 font-mono mt-1", children: String(u.timestamp || "").slice(0, 19).replace("T", " ") })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 flex-wrap", children: [
                u.source === "pos_reset" && u.raw?.status === "PENDING" && l && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ e(
                    "input",
                    {
                      type: "text",
                      placeholder: "New password",
                      value: N[u.raw.id] || "",
                      onChange: (L) => M((ce) => ({ ...ce, [u.raw.id]: L.target.value })),
                      className: "px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs w-32 bg-white dark:bg-slate-900"
                    }
                  ),
                  /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        const L = (N[u.raw.id] || "123456").trim();
                        l(u.raw.id, { action: "APPROVE", newPassword: L });
                      },
                      className: "px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ e(lt, { className: "w-3 h-3" }),
                        /* @__PURE__ */ e("span", { children: "Approve Reset" })
                      ]
                    }
                  )
                ] }),
                u.source === "ticket" && g && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: g,
                    className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
                    children: "Manage Ticket"
                  }
                ),
                u.unread && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      u.source === "saas" && d ? d(u.raw.id) : ie(u.id);
                    },
                    className: "px-2.5 py-1.5 rounded-lg text-xs font-medium dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ e(rt, { className: "w-3.5 h-3.5 text-emerald-500" }),
                      /* @__PURE__ */ e("span", { children: "Mark Read" })
                    ]
                  }
                )
              ] })
            ]
          },
          u.id
        );
      }) })
    ] })
  ] });
}
function Ki({ onRefreshAll: a }) {
  const [n, s] = r([]), [l, d] = r([]), [i, c] = r([]), [g, o] = r(!1), [P, v] = r(!1), [T, x] = r(!1), [k, N] = r(""), M = async () => {
    o(!0);
    try {
      const w = localStorage.getItem("dn_nova_auth_token") || "", E = await (await fetch("/api/sync.php?action=backup_inventory", {
        headers: w ? { Authorization: `Bearer ${w}` } : {},
        credentials: "include"
      })).json();
      E?.success && (s(Array.isArray(E.inventory) ? E.inventory : []), d(Array.isArray(E.backups) ? E.backups : []));
    } catch {
    }
    o(!1);
  };
  Se(() => {
    M();
  }, []);
  const p = async () => {
    v(!0), N("");
    try {
      const w = localStorage.getItem("dn_nova_auth_token") || "";
      (await (await fetch("/api/sync.php?action=create_backup", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...w ? { Authorization: `Bearer ${w}` } : {} },
        credentials: "include",
        body: JSON.stringify({})
      })).json())?.success && (N("Verified platform snapshot saved securely in protected server storage."), await M());
    } finally {
      v(!1);
    }
  }, A = async () => {
    if (i.length !== 0) {
      v(!0), N("");
      try {
        const w = localStorage.getItem("dn_nova_auth_token") || "", E = await (await fetch("/api/sync.php?action=cleanup_test_accounts", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...w ? { Authorization: `Bearer ${w}` } : {} },
          credentials: "include",
          body: JSON.stringify({ ids: i })
        })).json();
        E?.success && (N(`Pre-cleanup snapshot (${E.backupFile}) saved. Removed ${E.removedCount} selected test account(s).`), c([]), x(!1), await M(), a && a());
      } finally {
        v(!1);
      }
    }
  }, y = n.filter((w) => w.classification === "QA_TEST_CANDIDATE"), F = (w) => c((H) => H.includes(w) ? H.filter((E) => E !== w) : [...H, w]);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Platform Management",
        title: "Backups & Account Inventory Cleanup",
        subtitle: "Create verified server snapshots and safely remove confirmed QA / legacy test workspaces without touching real customer records.",
        badge: /* @__PURE__ */ t(me, { tone: "indigo", children: [
          n.length,
          " Total Tenants"
        ] }),
        actions: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("button", { type: "button", onClick: M, className: "px-3 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(At, { className: `w-3.5 h-3.5 ${g ? "animate-spin" : ""}` }),
            /* @__PURE__ */ e("span", { children: "Scan Inventory" })
          ] }),
          /* @__PURE__ */ t("button", { type: "button", disabled: P, onClick: p, className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ e("span", { children: "Create Snapshot Now" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ e(ke, { label: "Total POS/HMS Tenants", value: n.length, icon: Ra, tone: "indigo" }),
      /* @__PURE__ */ e(ke, { label: "Flagged QA/Test Candidates", value: y.length, subtext: "Never removed automatically", icon: dt, tone: "amber" }),
      /* @__PURE__ */ e(ke, { label: "Server Backups Stored", value: l.length, icon: Ue, tone: "emerald" })
    ] }),
    k && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300", children: k }),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-3", children: [
      /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Workspace Account Inventory" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500", children: "Select confirmed obsolete QA/test rows only. A full pre-cleanup backup snapshot is created automatically before deletion." })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          y.length > 0 && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => c(y.map((w) => w.id)),
              className: "px-3 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
              children: [
                "Select All QA Candidates (",
                y.length,
                ")"
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              disabled: i.length === 0 || P,
              onClick: () => x(!0),
              className: "px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ t("span", { children: [
                  "Clean Selected (",
                  i.length,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "dn-ent-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn-ent-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { style: { width: 38 }, children: "Pick" }),
          /* @__PURE__ */ e("th", { children: "Business / Subdomain" }),
          /* @__PURE__ */ e("th", { children: "Email" }),
          /* @__PURE__ */ e("th", { children: "Vertical" }),
          /* @__PURE__ */ e("th", { children: "Classification" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: n.map((w) => {
          const H = w.classification === "QA_TEST_CANDIDATE";
          return /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("input", { type: "checkbox", checked: i.includes(w.id), onChange: () => F(w.id) }) }),
            /* @__PURE__ */ t("td", { children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-white", children: w.name }),
              /* @__PURE__ */ e("div", { className: "text-[11px] font-mono text-slate-500", children: w.subdomain })
            ] }),
            /* @__PURE__ */ e("td", { className: "text-xs", children: w.email || "—" }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(me, { tone: "neutral", children: w.vertical }) }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(me, { tone: H ? "amber" : "emerald", children: H ? "QA Test Candidate" : "Customer / Standard" }) })
          ] }, w.id || w.subdomain);
        }) })
      ] }) })
    ] }),
    /* @__PURE__ */ e(
      Zt,
      {
        open: T,
        title: "Confirm Obsolete QA Cleanup",
        description: `A full backup snapshot will be written first, then ${i.length} selected account(s) and their workspaces will be permanently deleted.`,
        confirmLabel: P ? "Cleaning..." : "Backup & Delete Selected",
        onConfirm: A,
        onCancel: () => x(!1)
      }
    )
  ] });
}
const Ea = {
  ALL: { title: "All POS & HMS Businesses", sub: "Manage all registered multi-tenant POS and HMS stores, plans and status." },
  RESTAURANT: { title: "Restaurant POS Businesses", sub: "Restaurants, cafes, dine-in tables and KOT POS workspaces." },
  CLINIC_HMS: { title: "Clinic & Hospital HMS Businesses", sub: "Medical clinics, OPD workflows, patients and treatment ledgers." },
  PHARMACY: { title: "Pharmacy POS Businesses", sub: "Retail pharmacies, batch medicines and expiry tracking workspaces." },
  RETAIL_MART: { title: "Retail Mart POS Businesses", sub: "Superstores, grocery and general retail barcode POS workspaces." }
};
function Yi({
  sectorFilter: a = "ALL",
  safeTenants: n = [],
  onSelectTenant: s,
  onCreateTenant: l,
  onUpdateTenant: d,
  onDeleteTenant: i,
  onOpenKeyGenerator: c,
  onOpenPreview: g
}) {
  const [o, P] = r(""), [v, T] = r("ALL"), [x, k] = r(1), [N, M] = r(!1), [p, A] = r(null), [y, F] = r(null), [w, H] = r(null), [E, Y] = r(!1), [m, _] = r(""), [z, se] = r({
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
  }), G = Ne(() => {
    const b = o.trim().toLowerCase();
    return n.filter((j) => {
      if (a !== "ALL" && j.vertical !== a) return !1;
      const ae = String(j?.subscription?.state || "ACTIVE").toUpperCase(), R = String(j?.planType || "").toUpperCase().includes("TRIAL");
      return !(v === "ACTIVE" && (ae !== "ACTIVE" || R) || v === "TRIAL" && !R || v === "GRACE_PERIOD" && ae !== "GRACE_PERIOD" || v === "LOCKED" && ae !== "LOCKED" || b && !`${j.name || ""} ${j.subdomain || ""} ${j.phone || ""} ${j.businessType || ""}`.toLowerCase().includes(b));
    });
  }, [n, a, v, o]), U = Ne(
    () => n.find((b) => b.id === p) || null,
    [n, p]
  ), I = (b) => {
    A(b.id), F({
      name: b.name || "",
      logoUrl: b.logoUrl || "",
      address: b.address || "",
      phone: b.phone || "",
      planType: b.planType || "MONTHLY",
      cycleDays: Number(b.cycleDays || 30),
      monthlyFee: Number(b.monthlyFee || 4999),
      adminPin: b.adminPin || "1234",
      adminName: b.adminUser?.name || `${b.name} Admin`,
      adminUsername: b.adminUser?.username || `admin.${b.subdomain}`,
      adminPassword: b.adminUser?.password || "123",
      enabledModules: b.enabledModules || { pos: !0, inventory: !0, patientsLedger: b.vertical === "CLINIC_HMS" }
    });
  }, q = async (b) => {
    if (b.preventDefault(), !!l) {
      Y(!0), _("");
      try {
        await l(z), M(!1), _(`Registered "${z.name}" successfully.`), se((j) => ({ ...j, name: "", subdomain: "", phone: "", address: "", adminName: "", adminUsername: "" }));
      } catch (j) {
        _(`Error: ${j.message}`);
      } finally {
        Y(!1);
      }
    }
  }, S = async (b) => {
    if (b.preventDefault(), !(!U || !y || !d)) {
      Y(!0), _("");
      try {
        await d(U.id, {
          name: y.name,
          logoUrl: y.logoUrl,
          address: y.address,
          phone: y.phone,
          planType: y.planType,
          cycleDays: Number(y.cycleDays || 30),
          monthlyFee: Number(y.monthlyFee || 0),
          adminPin: y.adminPin,
          enabledModules: y.enabledModules,
          adminUser: {
            ...U.adminUser || {},
            name: y.adminName,
            username: y.adminUsername,
            password: y.adminPassword
          }
        }), A(null), F(null), _(`Updated "${y.name}" cleanly.`);
      } catch (j) {
        _(`Error: ${j.message}`);
      } finally {
        Y(!1);
      }
    }
  }, ne = Ea[a] || Ea.ALL, Z = G.filter((b) => (b?.subscription?.state || "ACTIVE") === "ACTIVE").length, X = G.reduce((b, j) => b + Number(j.monthlyFee || 0), 0);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · POS & HMS",
        title: ne.title,
        subtitle: ne.sub,
        badge: /* @__PURE__ */ t(me, { tone: "indigo", children: [
          G.length,
          " Businesses"
        ] }),
        actions: /* @__PURE__ */ t(Ie, { children: [
          g && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: g,
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
              children: "Software Preview"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => M(!0),
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e($e, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Register Business" })
              ]
            }
          )
        ] })
      }
    ),
    m && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 flex items-center justify-between", children: [
      /* @__PURE__ */ e("span", { children: m }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => _(""), className: "text-slate-400 hover:text-slate-700", children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ e(ke, { label: "Businesses in View", value: G.length, icon: Xe, tone: "indigo" }),
      /* @__PURE__ */ e(ke, { label: "Active Subscriptions", value: Z, icon: Ra, tone: "emerald" }),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Monthly Recurring (PKR)",
          value: `Rs. ${X.toLocaleString()}`,
          subtext: "POS/HMS tier fees in PKR",
          icon: Ma,
          tone: "slate"
        }
      )
    ] }),
    /* @__PURE__ */ e(
      Xt,
      {
        search: o,
        onSearchChange: (b) => {
          P(b), k(1);
        },
        searchPlaceholder: "Search business name, subdomain, phone...",
        filters: /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: ["ALL", "ACTIVE", "TRIAL", "GRACE_PERIOD", "LOCKED"].map((b) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => {
              T(b), k(1);
            },
            className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${v === b ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
            children: b.replace("_", " ")
          },
          b
        )) })
      }
    ),
    /* @__PURE__ */ e(
      He,
      {
        rows: G,
        page: x,
        pageSize: 10,
        onPageChange: k,
        rowKey: (b) => b.id || b.subdomain,
        emptyTitle: "No matching POS or HMS businesses",
        emptyDescription: "Click Register Business to provision a new store or adjust filters.",
        columns: [
          {
            key: "name",
            header: "Business / Subdomain",
            render: (b) => /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: b.name }),
              /* @__PURE__ */ t("div", { className: "text-[11px] font-mono text-slate-600 dark:text-slate-300", children: [
                b.subdomain,
                ".digitalsnova.com"
              ] })
            ] })
          },
          {
            key: "vertical",
            header: "Industry",
            render: (b) => /* @__PURE__ */ e(me, { tone: "neutral", children: b.vertical || "RETAIL_MART" })
          },
          {
            key: "planType",
            header: "Plan",
            render: (b) => /* @__PURE__ */ t("div", { className: "text-xs", children: [
              /* @__PURE__ */ e("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: b.planType || "MONTHLY" }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                "Day ",
                b.billingCycleDay || 1,
                "/",
                b.cycleDays || 30
              ] })
            ] })
          },
          {
            key: "monthlyFee",
            header: "Monthly Fee",
            render: (b) => /* @__PURE__ */ t("span", { className: "font-semibold text-slate-900 dark:text-white dn-ent-tabular", children: [
              "Rs. ",
              Number(b.monthlyFee || 0).toLocaleString()
            ] })
          },
          {
            key: "status",
            header: "Status",
            render: (b) => {
              const j = String(b?.subscription?.state || "ACTIVE").toUpperCase();
              return /* @__PURE__ */ e(me, { tone: j === "ACTIVE" ? "emerald" : j === "GRACE_PERIOD" ? "amber" : "rose", children: j });
            }
          },
          {
            key: "actions",
            header: "Actions",
            render: (b) => /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => I(b),
                  className: "px-2.5 py-1 rounded-md text-[11px] font-medium dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1",
                  title: "Inspect & Edit",
                  children: [
                    /* @__PURE__ */ e(Ca, { className: "w-3 h-3" }),
                    /* @__PURE__ */ e("span", { children: "Inspect" })
                  ]
                }
              ),
              c && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => c(b),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Generate License Key",
                  children: /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5 text-indigo-600" })
                }
              ),
              s && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => s(b.subdomain),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Open Business Portal",
                  children: /* @__PURE__ */ e(Yt, { className: "w-3.5 h-3.5 text-emerald-600" })
                }
              ),
              i && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => H(b),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Delete Tenant",
                  children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5 text-rose-500" })
                }
              )
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ e(
      $t,
      {
        open: N,
        onClose: () => M(!1),
        title: "Register New POS / HMS Business",
        subtitle: "Provisions an isolated multi-tenant store workspace and admin login.",
        footer: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => M(!1), className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Cancel" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-create-biz-form", disabled: E, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: E ? "Provisioning..." : "Provision Business" })
        ] }),
        children: /* @__PURE__ */ t("form", { id: "dn-create-biz-form", onSubmit: q, className: "space-y-3 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name" }),
            /* @__PURE__ */ e("input", { required: !0, value: z.name, onChange: (b) => se({ ...z, name: b.target.value }), placeholder: "e.g. City Care Pharmacy", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Subdomain Slug" }),
              /* @__PURE__ */ e("input", { required: !0, value: z.subdomain, onChange: (b) => se({ ...z, subdomain: b.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }), placeholder: "citycare", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Industry Vertical" }),
              /* @__PURE__ */ t(
                "select",
                {
                  value: z.vertical,
                  onChange: (b) => {
                    const j = b.target.value;
                    se({
                      ...z,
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
              /* @__PURE__ */ e("input", { required: !0, value: z.adminUsername, onChange: (b) => se({ ...z, adminUsername: b.target.value }), placeholder: "admin.citycare", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Password" }),
              /* @__PURE__ */ e("input", { required: !0, value: z.adminPassword, onChange: (b) => se({ ...z, adminPassword: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Type" }),
              /* @__PURE__ */ t("select", { value: z.planType, onChange: (b) => se({ ...z, planType: b.target.value, cycleDays: b.target.value === "TRIAL_3_DAYS" ? 3 : b.target.value === "YEARLY" ? 365 : 30 }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial" }),
                /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly" }),
                /* @__PURE__ */ e("option", { value: "YEARLY", children: "Yearly" }),
                /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Cycle Days" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: z.cycleDays, onChange: (b) => se({ ...z, cycleDays: Number(b.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: z.monthlyFee, onChange: (b) => se({ ...z, monthlyFee: Number(b.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone" }),
              /* @__PURE__ */ e("input", { value: z.phone, onChange: (b) => se({ ...z, phone: b.target.value }), placeholder: "0300-0000000", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Owner PIN" }),
              /* @__PURE__ */ e("input", { value: z.adminPin, onChange: (b) => se({ ...z, adminPin: b.target.value }), maxLength: 6, className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      $t,
      {
        open: !!(U && y),
        onClose: () => {
          A(null), F(null);
        },
        title: U?.name || "Business Inspector",
        subtitle: U ? `${U.subdomain}.digitalsnova.com · ${U.vertical}` : "",
        footer: /* @__PURE__ */ t(Ie, { children: [
          U && s && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                const b = U.subdomain;
                A(null), F(null), s(b);
              },
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer mr-auto",
              children: "Open Portal →"
            }
          ),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            A(null), F(null);
          }, className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Close" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-edit-biz-form", disabled: E, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: E ? "Saving..." : "Save Changes" })
        ] }),
        children: y && /* @__PURE__ */ t("form", { id: "dn-edit-biz-form", onSubmit: S, className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name" }),
              /* @__PURE__ */ e("input", { required: !0, value: y.name, onChange: (b) => F({ ...y, name: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone" }),
              /* @__PURE__ */ e("input", { value: y.phone, onChange: (b) => F({ ...y, phone: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Type" }),
              /* @__PURE__ */ t("select", { value: y.planType, onChange: (b) => F({ ...y, planType: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial" }),
                /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly" }),
                /* @__PURE__ */ e("option", { value: "YEARLY", children: "Yearly" }),
                /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Cycle Days" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: y.cycleDays, onChange: (b) => F({ ...y, cycleDays: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: y.monthlyFee, onChange: (b) => F({ ...y, monthlyFee: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Username" }),
              /* @__PURE__ */ e("input", { value: y.adminUsername, onChange: (b) => F({ ...y, adminUsername: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Password" }),
              /* @__PURE__ */ e("input", { value: y.adminPassword, onChange: (b) => F({ ...y, adminPassword: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Approval PIN" }),
              /* @__PURE__ */ e("input", { value: y.adminPin, onChange: (b) => F({ ...y, adminPin: b.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold", children: "Enabled Modules" }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-3", children: [
              { k: "pos", label: "POS Counter" },
              { k: "inventory", label: "Inventory Management" },
              { k: "patientsLedger", label: "Patients & Ledger (HMS)" }
            ].map((b) => /* @__PURE__ */ t("label", { className: "inline-flex items-center gap-1.5 cursor-pointer", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "checkbox",
                  checked: y.enabledModules?.[b.k] !== !1,
                  onChange: (j) => F({
                    ...y,
                    enabledModules: { ...y.enabledModules || {}, [b.k]: j.target.checked }
                  })
                }
              ),
              /* @__PURE__ */ e("span", { children: b.label })
            ] }, b.k)) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Zt,
      {
        open: !!w,
        onClose: () => H(null),
        onConfirm: async () => {
          w && i && (await i(w.id || w.subdomain), H(null));
        },
        title: "Delete Registered Business",
        message: `Permanently delete "${w?.name || ""}" (${w?.subdomain || ""}) and clear its tenant cache? This cannot be undone.`,
        confirmLabel: "Delete Business"
      }
    )
  ] });
}
function Qi({ globalPricing: a, setGlobalPricing: n, onSaveGlobalPricing: s, notice: l }) {
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · POS & HMS",
        title: "Software Pricing (PKR Tiers)",
        subtitle: "Configure 4-sector Monthly, 1-Year and 3-Year POS & HMS subscription fees in Pakistani Rupees.",
        badge: /* @__PURE__ */ e(me, { tone: "neutral", children: "Currency: PKR (Rs.)" })
      }
    ),
    l && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800", children: l }),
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
                onChange: (c) => n({ ...a, [`${i.prefix}Monthly`]: Number(c.target.value) }),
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
                onChange: (c) => n({ ...a, [`${i.prefix}Yearly`]: Number(c.target.value) }),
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
                onChange: (c) => n({ ...a, [`${i.prefix}ThreeYear`]: Number(c.target.value) }),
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
function Ji({
  safeTenants: a = [],
  safeLicenseKeys: n = [],
  onGenerateLicenseKey: s,
  onToggleLicenseKeyStatus: l,
  onDeleteLicenseKey: d
}) {
  const [i, c] = r(""), [g, o] = r(1), [P, v] = r(!1), [T, x] = r("UNASSIGNED"), [k, N] = r("MONTHLY"), [M, p] = r(30), [A, y] = r(6999), [F, w] = r(null), [H, E] = r(""), Y = Ne(() => {
    const _ = i.trim().toLowerCase();
    return n.filter((z) => _ ? `${z.keyCode || ""} ${z.tenantName || ""} ${z.planType || ""} ${z.status || ""}`.toLowerCase().includes(_) : !0);
  }, [n, i]);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · POS & HMS",
        title: "License Management",
        subtitle: "Super Admin Master License status and client activation key engine.",
        actions: /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => v(!0),
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(Pt, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Generate License Key" })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center", children: /* @__PURE__ */ e(Kt, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: "Super Admin HQ — Lifetime Master License" }),
          /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: "Unrestricted administrative authority across all DigitalsNova workspaces." })
        ] })
      ] }),
      /* @__PURE__ */ e(me, { tone: "emerald", children: "Permanent Active" })
    ] }),
    H && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: H }),
    /* @__PURE__ */ e(
      Xt,
      {
        search: i,
        onSearchChange: (_) => {
          c(_), o(1);
        },
        searchPlaceholder: "Search license code, store, or status..."
      }
    ),
    /* @__PURE__ */ e(
      He,
      {
        rows: Y,
        page: g,
        pageSize: 10,
        onPageChange: o,
        rowKey: (_) => _.id || _.keyCode,
        emptyTitle: "No license keys generated yet",
        emptyDescription: "Use Generate License Key to issue monthly, annual or trial activation codes.",
        columns: [
          {
            key: "keyCode",
            header: "Activation Key",
            render: (_) => /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ e("span", { className: "font-mono font-bold text-slate-900 dark:text-white", children: _.keyCode }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    navigator.clipboard?.writeText(_.keyCode || ""), w(_.id), setTimeout(() => w(null), 1500);
                  },
                  className: "p-1 text-slate-400 hover:text-indigo-600 cursor-pointer",
                  title: "Copy Key",
                  children: F === _.id ? /* @__PURE__ */ e(rt, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ e(Ge, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          },
          {
            key: "tenantName",
            header: "Target Store",
            render: (_) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-700 dark:text-slate-300", children: _.tenantName || _.tenantId || "Universal" })
          },
          {
            key: "plan",
            header: "Plan & Fee",
            render: (_) => /* @__PURE__ */ t("span", { className: "text-xs dn-ent-tabular", children: [
              _.planType || "MONTHLY",
              " (",
              _.cycleDays || 30,
              "d · Rs. ",
              Number(_.fee || 0).toLocaleString(),
              ")"
            ] })
          },
          {
            key: "status",
            header: "Status",
            render: (_) => /* @__PURE__ */ e(me, { tone: _.status === "ACTIVE" ? "emerald" : _.status === "USED" ? "indigo" : "rose", children: _.status || "ACTIVE" })
          },
          {
            key: "actions",
            header: "Actions",
            render: (_) => /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              l && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => l(_.id),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Toggle Key Active/Revoked",
                  children: _.status === "ACTIVE" ? /* @__PURE__ */ e(zt, { className: "w-3.5 h-3.5 text-amber-500" }) : /* @__PURE__ */ e(jn, { className: "w-3.5 h-3.5 text-emerald-500" })
                }
              ),
              d && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => d(_.id),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Delete License Key",
                  children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5 text-rose-500" })
                }
              )
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ e(
      $t,
      {
        open: P,
        onClose: () => v(!1),
        title: "Generate POS / HMS License Key",
        subtitle: "Creates an encrypted activation token redeemable inside a tenant portal.",
        footer: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => v(!1), className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Cancel" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-gen-license-form", className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Generate & Copy Key" })
        ] }),
        children: /* @__PURE__ */ t("form", { id: "dn-gen-license-form", onSubmit: async (_) => {
          if (_.preventDefault(), !!s)
            try {
              const z = a.find((G) => G.id === T), se = await s({
                tenantId: z ? z.id : "UNASSIGNED",
                planType: k,
                cycleDays: Number(M || 30),
                fee: Number(A || 0),
                notes: `Generated from License Management (${z ? z.name : "Universal"})`
              });
              se?.key?.keyCode && (navigator.clipboard?.writeText(se.key.keyCode), E(`Generated and copied license key: ${se.key.keyCode}`)), v(!1);
            } catch (z) {
              E(`Error: ${z.message}`);
            }
        }, className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Target Business" }),
            /* @__PURE__ */ t("select", { value: T, onChange: (_) => x(_.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "UNASSIGNED", children: "Universal / Unassigned Key" }),
              a.map((_) => /* @__PURE__ */ t("option", { value: _.id, children: [
                _.name,
                " (",
                _.subdomain,
                ".digitalsnova.com)"
              ] }, _.id))
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Package Tier" }),
            /* @__PURE__ */ t(
              "select",
              {
                value: k,
                onChange: (_) => {
                  const z = _.target.value;
                  N(z), z === "TRIAL_3_DAYS" ? (p(3), y(0)) : z === "MONTHLY" ? (p(30), y(6999)) : z === "YEARLY" ? (p(365), y(69990)) : z === "3_YEARS" && (p(1095), y(199e3));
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
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: M, onChange: (_) => p(_.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Package Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: A, onChange: (_) => y(_.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] })
        ] })
      }
    )
  ] });
}
function Xi({ saasOverview: a, onNavigate: n }) {
  const s = a?.commercialMetrics || {};
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · AI SaaS Products",
        title: "NOVA AI for Business",
        subtitle: "Commercial self-service website chatbot SaaS product — isolated from internal DigitalsNova POS copilot.",
        badge: /* @__PURE__ */ e(me, { tone: "amber", children: "Controlled Beta" }),
        actions: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t(
            "a",
            {
              href: "/nova-ai",
              target: "_blank",
              rel: "noreferrer",
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(Yt, { className: "w-3.5 h-3.5" }),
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
                /* @__PURE__ */ e(Pt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Open SaaS Studio" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(ke, { label: "AI Assistants Created", value: Number(s.totalAssistants || 0), icon: Vt, tone: "indigo", onClick: () => n("saas-assistants") }),
      /* @__PURE__ */ e(ke, { label: "Verified Installations", value: Number(s.verifiedInstallations || 0), subtext: `${Number(s.verifiedDomainsCount || 0)} domains`, icon: Dn, tone: "emerald", onClick: () => n("saas-installations") }),
      /* @__PURE__ */ e(ke, { label: "Active Paid Organizations", value: Number(s.activePaidCustomers || 0), subtext: `${Number(s.freeTrialCustomers || 0)} in free trial`, icon: ot, tone: "indigo", onClick: () => n("saas-subscriptions") }),
      /* @__PURE__ */ e(ke, { label: "Product MRR (USD)", value: `$${Number(s.mrrUsd || 0).toFixed(2)}`, subtext: "Sandbox payments excluded", icon: Je, tone: "emerald", onClick: () => n("finance-revenue") })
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
function Zi({ saasOverview: a, onRefreshSaas: n }) {
  const [s, l] = r([]), [d, i] = r(""), [c, g] = r("infrastructure"), [o, P] = r(""), [v, T] = r(""), [x, k] = r(!1), [N, M] = r(""), [p, A] = r(null), y = async () => {
    try {
      const E = localStorage.getItem("dn_nova_auth_token") || "", m = await (await fetch("/api/nova-saas.php?action=sa_usage_costs", {
        headers: E ? { Authorization: `Bearer ${E}` } : {},
        credentials: "include"
      })).json();
      m?.ok && l(Array.isArray(m.operatingExpenses) ? m.operatingExpenses : Array.isArray(m.expenses) ? m.expenses : []);
    } catch {
    }
  };
  Se(() => {
    Array.isArray(a?.expenses) && a.expenses.length > 0 && l(a.expenses), y();
  }, [a]);
  const F = a?.commercialMetrics || {}, w = async (E) => {
    if (E.preventDefault(), !(!d.trim() || Number(o) <= 0)) {
      k(!0), M("");
      try {
        const Y = localStorage.getItem("dn_nova_auth_token") || "", m = await fetch("/api/nova-saas.php?action=sa_expense_add", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...Y ? { Authorization: `Bearer ${Y}` } : {} },
          credentials: "include",
          body: JSON.stringify({ title: d.trim(), category: c, amountUsd: Number(o), notes: v })
        }), _ = await m.json();
        if (!m.ok || _.ok === !1) throw new Error(_.error || "Failed to add expense");
        i(""), P(""), T(""), M("Recorded operating expense cleanly."), await y(), n && n();
      } catch (Y) {
        M(`Error: ${Y.message}`);
      } finally {
        k(!1);
      }
    }
  }, H = async () => {
    if (p) {
      k(!0);
      try {
        const E = localStorage.getItem("dn_nova_auth_token") || "";
        await fetch("/api/nova-saas.php?action=sa_expense_delete", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...E ? { Authorization: `Bearer ${E}` } : {} },
          credentials: "include",
          body: JSON.stringify({ expenseId: p.id })
        }), A(null), await y(), n && n();
      } finally {
        k(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Finance & Billing",
        title: "Operating Expenses & Contribution",
        subtitle: "Track actual platform operating expenses (USD) against verified Commercial AI SaaS revenue.",
        badge: /* @__PURE__ */ e(me, { tone: "neutral", children: "Currency: USD ($)" })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(ke, { label: "Collected Revenue", value: `$${Number(F.collectedRevenueUsd || 0).toFixed(2)}`, icon: Je, tone: "emerald" }),
      /* @__PURE__ */ e(ke, { label: "AI Provider Cost", value: `$${Number(F.aiProviderCostUsd || 0).toFixed(4)}`, icon: gi, tone: "amber" }),
      /* @__PURE__ */ e(ke, { label: "Operating Expenses", value: `$${Number(F.recordedOperatingExpensesUsd || 0).toFixed(2)}`, icon: Je, tone: "rose" }),
      /* @__PURE__ */ e(ke, { label: "Gross Contribution", value: `$${Number(F.grossContributionUsd || 0).toFixed(2)}`, icon: Ue, tone: "indigo" })
    ] }),
    N && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: N }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: w, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Record Expense" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Expense Title" }),
          /* @__PURE__ */ e("input", { required: !0, value: d, onChange: (E) => i(E.target.value), placeholder: "e.g. Crawler Worker VPS", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Category" }),
            /* @__PURE__ */ t("select", { value: c, onChange: (E) => g(E.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "infrastructure", children: "Infrastructure" }),
              /* @__PURE__ */ e("option", { value: "ai_credits", children: "AI Credits" }),
              /* @__PURE__ */ e("option", { value: "support", children: "Support" }),
              /* @__PURE__ */ e("option", { value: "marketing", children: "Marketing" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Amount (USD)" }),
            /* @__PURE__ */ e("input", { required: !0, type: "number", step: "0.01", min: "0.01", value: o, onChange: (E) => P(E.target.value), placeholder: "12.00", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Notes" }),
          /* @__PURE__ */ e("input", { value: v, onChange: (E) => T(E.target.value), placeholder: "Invoice reference", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: x, className: "w-full py-2.5 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e($e, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: x ? "Saving..." : "Add Expense" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        He,
        {
          rows: s,
          rowKey: (E) => E.id,
          emptyTitle: "No recorded operating expenses",
          emptyDescription: "Expenses added here are subtracted cleanly from Commercial USD revenue.",
          columns: [
            { key: "title", header: "Expense", render: (E) => /* @__PURE__ */ e("span", { className: "font-semibold", children: E.title }) },
            { key: "category", header: "Category", render: (E) => /* @__PURE__ */ e(me, { tone: "neutral", children: E.category }) },
            { key: "amount", header: "Amount", render: (E) => /* @__PURE__ */ t("span", { className: "font-semibold dn-ent-tabular", children: [
              "$",
              (E.amount_usd !== void 0 ? Number(E.amount_usd) : Number(E.amount_cents || 0) / 100).toFixed(2)
            ] }) },
            { key: "date", header: "Recorded", render: (E) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-500 font-mono", children: String(E.created_at || E.incurred_at || "").slice(0, 10) }) },
            {
              key: "actions",
              header: "",
              render: (E) => /* @__PURE__ */ e("button", { type: "button", onClick: () => A(E), className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer", title: "Delete expense", children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5 text-rose-500" }) })
            }
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e(
      Zt,
      {
        open: !!p,
        onClose: () => A(null),
        onConfirm: H,
        busy: x,
        title: "Delete Operating Expense",
        message: `Remove "${p?.title || ""}" from operating expenses?`,
        confirmLabel: "Delete"
      }
    )
  ] });
}
function er({
  paymentSettings: a,
  setPaymentSettings: n,
  onSavePaymentSettings: s,
  savingPayment: l,
  notice: d
}) {
  const [i, c] = r(!1), g = a?.localAccounts?.customMethods || [];
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Finance & Billing",
        title: "Payment Gateway & Transfer Accounts",
        subtitle: "Configure POS/HMS card processing and local bank / wallet payment destinations.",
        badge: /* @__PURE__ */ e(me, { tone: "amber", children: "Commercial Card Checkout: Controlled Beta Disabled" })
      }
    ),
    d && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800", children: d }),
    /* @__PURE__ */ t("form", { onSubmit: s, className: "space-y-5", children: [
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("h2", { className: "text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2", children: [
              /* @__PURE__ */ e(Ot, { className: "w-4 h-4 text-indigo-600" }),
              /* @__PURE__ */ e("span", { children: "Card Gateway (POS/HMS Licensing)" })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-slate-500 dark:text-slate-400 mt-0.5", children: "Commercial NOVA AI SaaS live card collection stays off until merchant eligibility is confirmed." })
          ] }),
          /* @__PURE__ */ t(
            "select",
            {
              value: a?.cardGateway?.mode || "TEST",
              onChange: (o) => n({ ...a, cardGateway: { ...a.cardGateway, mode: o.target.value } }),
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
            /* @__PURE__ */ e("input", { value: a?.cardGateway?.publishableKey || "", onChange: (o) => n({ ...a, cardGateway: { ...a.cardGateway, publishableKey: o.target.value } }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Secret Key" }),
            /* @__PURE__ */ t("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ e("input", { type: i ? "text" : "password", value: a?.cardGateway?.secretKey || "", onChange: (o) => n({ ...a, cardGateway: { ...a.cardGateway, secretKey: o.target.value } }), className: "flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => c((o) => !o), className: "px-3 rounded-lg dn-ent-btn-secondary cursor-pointer", children: i ? "Hide" : "Show" })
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
              onClick: () => n((o) => ({
                ...o,
                localAccounts: {
                  ...o.localAccounts,
                  customMethods: [...o?.localAccounts?.customMethods || [], { id: `pm_${Date.now()}`, name: "", title: "", number: "", iban: "", note: "" }]
                }
              })),
              className: "px-3 py-1.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer inline-flex items-center gap-1",
              children: [
                /* @__PURE__ */ e($e, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Add Method" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "space-y-3", children: g.map((o) => /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-5 gap-2 items-end", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Bank / Wallet" }),
            /* @__PURE__ */ e("input", { value: o.name || "", onChange: (P) => n((v) => ({ ...v, localAccounts: { ...v.localAccounts, customMethods: v.localAccounts.customMethods.map((T) => T.id === o.id ? { ...T, name: P.target.value } : T) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Account Title" }),
            /* @__PURE__ */ e("input", { value: o.title || "", onChange: (P) => n((v) => ({ ...v, localAccounts: { ...v.localAccounts, customMethods: v.localAccounts.customMethods.map((T) => T.id === o.id ? { ...T, title: P.target.value } : T) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Account / Wallet #" }),
            /* @__PURE__ */ e("input", { value: o.number || "", onChange: (P) => n((v) => ({ ...v, localAccounts: { ...v.localAccounts, customMethods: v.localAccounts.customMethods.map((T) => T.id === o.id ? { ...T, number: P.target.value } : T) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "IBAN / Note" }),
            /* @__PURE__ */ e("input", { value: o.iban || o.note || "", onChange: (P) => n((v) => ({ ...v, localAccounts: { ...v.localAccounts, customMethods: v.localAccounts.customMethods.map((T) => T.id === o.id ? { ...T, iban: P.target.value } : T) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => n((P) => ({ ...P, localAccounts: { ...P.localAccounts, customMethods: P.localAccounts.customMethods.filter((v) => v.id !== o.id) } })),
              className: "px-2.5 py-1.5 rounded-md dn-ent-btn-secondary text-rose-600 cursor-pointer justify-self-start sm:justify-self-end",
              children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" })
            }
          )
        ] }, o.id)) }),
        /* @__PURE__ */ e("div", { className: "flex justify-end", children: /* @__PURE__ */ e("button", { type: "submit", disabled: l, className: "px-5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: l ? "Saving..." : "Save Payment Gateway Settings" }) })
      ] })
    ] })
  ] });
}
function tr({ safeCronLogs: a = [], onTriggerMidnightCron: n }) {
  const [s, l] = r(!1), [d, i] = r("");
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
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
              l(!0), i("");
              try {
                await n(), i("Midnight subscription cycle cron executed cleanly.");
              } catch (c) {
                i(`Error: ${c.message}`);
              } finally {
                l(!1);
              }
            },
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(At, { className: `w-3.5 h-3.5 ${s ? "animate-spin" : ""}` }),
              /* @__PURE__ */ e("span", { children: "Run Midnight Cron Now" })
            ]
          }
        )
      }
    ),
    d && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: d }),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 flex items-center justify-between gap-3 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center", children: /* @__PURE__ */ e(qs, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "HMAC & Sync Webhook Endpoints" }),
          /* @__PURE__ */ e("div", { className: "text-slate-500 dark:text-slate-400", children: "Signed commercial webhooks (`/api/nova-saas.php?action=billing_webhook`) & POS lifecycle hooks active." })
        ] })
      ] }),
      /* @__PURE__ */ e(me, { tone: "emerald", children: "Listening" })
    ] }),
    /* @__PURE__ */ e(
      He,
      {
        rows: a,
        rowKey: (c, g) => c.id || g,
        emptyTitle: "No cron runs logged in this session",
        emptyDescription: "Trigger the midnight cron above to audit billing cycle transitions and grace-period checks.",
        columns: [
          { key: "time", header: "Timestamp", render: (c) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: String(c.timestamp || c.createdAt || "").slice(0, 19).replace("T", " ") }) },
          { key: "type", header: "Job", render: (c) => /* @__PURE__ */ e(me, { tone: "indigo", children: c.type || "CRON" }) },
          { key: "msg", header: "Execution Detail", render: (c) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-700 dark:text-slate-300", children: c.message || c.details || JSON.stringify(c) }) }
        ]
      }
    )
  ] });
}
function ar({
  platformBrand: a,
  onSavePlatformBrand: n,
  remoteConfig: s,
  onSaveRemoteConfig: l,
  onOpenInstallModal: d
}) {
  const [i, c] = r(a?.name || "DigitalsNova"), [g, o] = r(a?.logoUrl || "/assets/logo.png"), [P, v] = r({
    globalNoticeActive: !1,
    globalNotice: "",
    globalNoticeType: "INFO",
    maintenanceMode: !1,
    maintenanceMessage: "Scheduled system maintenance in progress. Offline POS records remain safe.",
    ...s || {}
  }), [T, x] = r(!1), [k, N] = r("");
  return Se(() => {
    s && typeof s == "object" && v((p) => ({ ...p, ...s }));
  }, [s]), /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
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
              /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Install Desktop / Mobile App" })
            ]
          }
        )
      }
    ),
    k && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300", children: k }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: async (p) => {
        if (p.preventDefault(), !!n) {
          x(!0);
          try {
            await n({ ...a || {}, name: i, logoUrl: g }), N("Platform branding saved cleanly.");
          } finally {
            x(!1);
          }
        }
      }, className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Platform Branding & Logo" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Platform Display Name" }),
          /* @__PURE__ */ e("input", { value: i, onChange: (p) => c(p.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Official Logo URL / Data URI" }),
          /* @__PURE__ */ t("div", { className: "flex gap-2 items-center", children: [
            /* @__PURE__ */ e("input", { value: g, onChange: (p) => o(p.target.value), className: "flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" }),
            /* @__PURE__ */ t("label", { className: "px-3 py-2 rounded-lg dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1 font-semibold", children: [
              /* @__PURE__ */ e(Es, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Upload" }),
              /* @__PURE__ */ e(
                "input",
                {
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: (p) => {
                    const A = p.target.files?.[0];
                    if (!A) return;
                    const y = new FileReader();
                    y.onload = (F) => typeof F.target?.result == "string" && o(F.target.result), y.readAsDataURL(A);
                  }
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: T, className: "px-4 py-2 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: "Save Platform Identity" })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Remote Portal Broadcast & Maintenance" }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 cursor-pointer font-semibold", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: !!P.globalNoticeActive, onChange: (p) => v({ ...P, globalNoticeActive: p.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Broadcast announcement inside client POS & Admin portals" })
        ] }),
        /* @__PURE__ */ e("input", { value: P.globalNotice || "", onChange: (p) => v({ ...P, globalNotice: p.target.value }), placeholder: "Client broadcast message...", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 cursor-pointer font-semibold text-rose-600 dark:text-rose-400", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: !!P.maintenanceMode, onChange: (p) => v({ ...P, maintenanceMode: p.target.checked }) }),
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1", children: [
            /* @__PURE__ */ e(Ia, { className: "w-3.5 h-3.5" }),
            " Enable Scheduled Maintenance Lock (non-SuperAdmin)"
          ] })
        ] }),
        l && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: T,
            onClick: async () => {
              x(!0);
              try {
                await l({ ...P, pushUpdate: !1 }), N("Remote portal configuration synced cleanly.");
              } finally {
                x(!1);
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
        /* @__PURE__ */ e(Kt, { className: "w-5 h-5 text-indigo-600" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-white", children: "DigitalsNova Master Platform License & Offline Sync" }),
          /* @__PURE__ */ e("div", { className: "text-slate-500 dark:text-slate-400", children: "Controlled Beta Commercial SaaS mode · IndexedDB offline queue active." })
        ] })
      ] }),
      /* @__PURE__ */ e(me, { tone: "emerald", children: "Lifetime Master License Active" })
    ] })
  ] });
}
async function we(a, { method: n = "GET", params: s = null, body: l = null } = {}) {
  const d = new URLSearchParams({ action: a });
  if (s && typeof s == "object")
    for (const [v, T] of Object.entries(s))
      T != null && T !== "" && d.set(v, String(T));
  const i = localStorage.getItem("dn_nova_auth_token") || "", c = localStorage.getItem("dn_nova_sa_local_key") || "", g = {};
  i && (g.Authorization = `Bearer ${i}`), c && (g["X-Nova-Sa-Key"] = c), n !== "GET" && (g["Content-Type"] = "application/json");
  const o = await fetch(`/api/nova-saas.php?${d.toString()}`, {
    method: n,
    headers: g,
    credentials: "include",
    body: n === "GET" ? void 0 : JSON.stringify(l || {})
  }), P = await o.json().catch(() => ({ ok: !1, error: "Invalid server response" }));
  return !o.ok && P.ok !== !1 && (P.ok = !1), P;
}
function Ze(a) {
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
], sr = [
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
  const [l, d] = r([]), [i, c] = r(!0), [g, o] = r(""), [P, v] = r("ALL"), [T, x] = r("ALL"), [k, N] = r(1), [M, p] = r(null), [A, y] = r(null), [F, w] = r(!1), [H, E] = r(""), [Y, m] = r(null), [_, z] = r(null), [se, G] = r(null), [U, I] = r(null), q = async () => {
    c(!0);
    const R = await we("sa_customers_list");
    R?.ok && Array.isArray(R.customers) && d(R.customers), c(!1);
  };
  Se(() => {
    q();
  }, []);
  const S = async (R) => {
    p(R), y(null), m(null), z(null), G(null);
    const D = await we("sa_customer_detail", { params: { organizationId: R } });
    D?.ok && y(D);
  }, ne = Ne(() => {
    const R = g.trim().toLowerCase();
    return l.filter((D) => {
      const V = String(D.accountType || D.account_type || "trial").toLowerCase();
      return !(P !== "ALL" && V !== P || T !== "ALL" && String(D.status || "active").toLowerCase() !== T || R && !`${D.id} ${D.name} ${D.ownerName} ${D.username} ${D.ownerEmail} ${D.primary_domain} ${D.detected_industry} ${D.phone} ${D.country}`.toLowerCase().includes(R));
    });
  }, [l, P, T, g]), Z = async () => {
    if (U) {
      w(!0), E("");
      try {
        const { kind: R, org: D } = U;
        if (R === "reset_password") {
          const V = await we("sa_customer_reset_password", { method: "POST", body: { organizationId: D.id } });
          if (!V.ok) throw new Error(V.error || "Failed");
          m(V), E(`One-time temporary password generated and active sessions revoked for ${V.email}.`);
        } else if (R === "revoke_sessions") {
          const V = await we("sa_customer_revoke_sessions", { method: "POST", body: { organizationId: D.id } });
          if (!V.ok) throw new Error(V.error || "Failed");
          E(`Revoked active sessions (${V.revokedUsers || 1} user).`);
        } else if (R === "toggle_lock") {
          const V = !D.userLocked, ee = await we("sa_customer_update", { method: "POST", body: { organizationId: D.id, locked: V, status: V ? "suspended" : "active" } });
          if (!ee.ok) throw new Error(ee.error || "Failed");
          E(V ? "Customer account locked." : "Customer account unlocked.");
        } else if (R === "send_invite") {
          const V = await we("sa_customer_send_invite", { method: "POST", body: { organizationId: D.id, validDays: 7 } });
          if (!V.ok) throw new Error(V.error || "Failed");
          z(V), E(`Expiring account invitation generated for ${V.email}.`);
        }
        await q(), M && await S(M), n && n();
      } catch (R) {
        E(`Error: ${R.message}`);
      } finally {
        w(!1), I(null);
      }
    }
  }, X = async (R) => {
    w(!0);
    try {
      const D = await we("sa_support_enter", {
        method: "POST",
        body: { organizationId: R, reason: "Platform Owner workspace inspection", readOnly: !0, durationMinutes: 30 }
      });
      if (!D.ok) throw new Error(D.error || "Could not launch support session");
      G(D), E(`Support mode session started for ${D.organizationName} (Read-Only, expires in 30 mins).`);
    } catch (D) {
      E(`Error: ${D.message}`);
    } finally {
      w(!1);
    }
  }, b = a?.commercialMetrics || {}, j = l.filter((R) => R.isComplimentary || R.account_type === "complimentary").length, ae = l.filter((R) => R.registration_source === "manual_super_admin").length;
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · Platform Owner",
        title: "Customer Management",
        subtitle: "Complete directory of registered, manually created, complimentary, partner, demo and paid NOVA AI customers.",
        badge: /* @__PURE__ */ t(me, { tone: "indigo", children: [
          l.length,
          " Organizations"
        ] }),
        actions: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t(
            "a",
            {
              href: "/api/nova-saas.php?action=sa_export_csv&type=customers",
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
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
                /* @__PURE__ */ e(kt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Create Customer" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(ke, { label: "Total Customers", value: l.length, subtext: `${ae} manual · ${l.length - ae} self-reg`, icon: Xe, tone: "indigo" }),
      /* @__PURE__ */ e(ke, { label: "Active Paid Customers", value: Number(b.activePaidCustomers || 0), subtext: "Excludes free & sandbox", icon: Ue, tone: "emerald" }),
      /* @__PURE__ */ e(ke, { label: "Complimentary / Lifetime", value: j, subtext: "$0 paid revenue contribution", icon: lt, tone: "amber" }),
      /* @__PURE__ */ e(ke, { label: "Free Trials", value: Number(b.freeTrialCustomers || 0), subtext: "14-day sandbox workspaces", icon: At, tone: "slate" })
    ] }),
    H && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 border-indigo-200 dark:border-indigo-800 flex items-center justify-between", children: [
      /* @__PURE__ */ e("span", { children: H }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => E(""), className: "text-slate-500 hover:text-slate-900 dark:text-slate-300", children: "×" })
    ] }),
    /* @__PURE__ */ e(
      Xt,
      {
        search: g,
        onSearchChange: (R) => {
          o(R), N(1);
        },
        searchPlaceholder: "Search ID, name, business, username, email, domain, country...",
        filters: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          nr.map((R) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                v(R.id), N(1);
              },
              className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${P === R.id ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
              children: R.label
            },
            R.id
          )),
          /* @__PURE__ */ t(
            "select",
            {
              value: T,
              onChange: (R) => {
                x(R.target.value), N(1);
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
      He,
      {
        rows: ne,
        page: k,
        pageSize: 10,
        onPageChange: N,
        rowKey: (R) => R.id,
        emptyTitle: i ? "Loading registered customers..." : "No customers match current filter",
        emptyDescription: "Self-registered businesses and manually provisioned accounts appear here.",
        columns: [
          {
            key: "identity",
            header: "Customer / Business",
            render: (R) => /* @__PURE__ */ t("div", { className: "min-w-[190px]", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: R.name }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-200", children: [
                R.ownerName || "—",
                " · @",
                R.username || "user"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: [
                R.id,
                " · ",
                R.ownerEmail
              ] })
            ] })
          },
          {
            key: "domain",
            header: "Website & Industry",
            render: (R) => /* @__PURE__ */ t("div", { className: "text-xs min-w-[140px]", children: [
              /* @__PURE__ */ e("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: R.primary_domain || "Pending URL" }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: R.detected_industry || "Not scanned" }),
              /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: [R.phone, R.country].filter(Boolean).join(" · ") || "No phone/country" })
            ] })
          },
          {
            key: "source",
            header: "Source & Access",
            render: (R) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ e(me, { tone: R.isComplimentary ? "amber" : R.account_type === "paid" ? "emerald" : "indigo", children: (R.accessType || R.account_type || "trial").replace(/_/g, " ") }),
              /* @__PURE__ */ t("div", { className: "text-[10px] text-slate-600 dark:text-slate-300", children: [
                R.registration_source === "manual_super_admin" ? "Manual Admin" : "Self-Registered",
                " · ",
                R.emailVerified ? "Email Verified" : "Unverified"
              ] })
            ] })
          },
          {
            key: "subscription",
            header: "Plan & Expiry",
            render: (R) => /* @__PURE__ */ t("div", { className: "text-xs", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50 uppercase", children: R.plan_id || "trial" }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: R.isLifetime ? "Lifetime Validity" : String(R.periodEnd || "").slice(0, 10) || "—" })
            ] })
          },
          {
            key: "usage",
            header: "Bots / Usage",
            render: (R) => /* @__PURE__ */ t("div", { className: "text-xs dn-ent-tabular", children: [
              /* @__PURE__ */ t("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: [
                R.assistantsCount || 0,
                " bots · ",
                R.installationsCount || 0,
                " installs"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                R.monthlyMessages || 0,
                " / ",
                R.msgLimit || 50,
                " msgs"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: [
                "Paid: $",
                Number(R.verifiedPaidUsd || 0).toFixed(2)
              ] })
            ] })
          },
          {
            key: "status",
            header: "Status / Login",
            render: (R) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ e(me, { tone: R.status === "suspended" || R.userLocked ? "rose" : "emerald", children: R.userLocked ? "LOCKED" : String(R.status || "active").toUpperCase() }),
              /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: R.lastLoginAt ? `Login ${String(R.lastLoginAt).slice(0, 10)}` : `Reg ${String(R.created_at || "").slice(0, 10)}` })
            ] })
          },
          {
            key: "actions",
            header: "Actions",
            render: (R) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => S(R.id),
                className: "px-2.5 py-1.5 rounded-md dn-ent-btn-secondary text-xs font-semibold cursor-pointer inline-flex items-center gap-1",
                children: [
                  /* @__PURE__ */ e(Ca, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: "Manage" })
                ]
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ e(
      $t,
      {
        open: !!M,
        onClose: () => p(null),
        title: A?.organization?.name || "Customer Account",
        subtitle: A?.users?.[0] ? `${A.users[0].name} (@${A.users[0].username || "user"}) · ${A.users[0].email}` : "Loading details...",
        footer: A && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            disabled: F,
            onClick: () => X(A.organization.id),
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Enter Read-Only Support Studio" })
            ]
          }
        ),
        children: A && /* @__PURE__ */ t("div", { className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => I({ kind: "reset_password", org: A.organization, title: "Reset Customer Password", msg: "Generate a cryptographically random temporary password (displayed once) and require password change on next login? Existing sessions will be revoked immediately." }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5 text-indigo-600" }),
                  /* @__PURE__ */ e("span", { children: "Reset Password" })
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => I({ kind: "send_invite", org: A.organization, title: "Generate Account Invitation", msg: "Create a single-use expiring activation link (valid 7 days) so this customer can set their own password securely?" }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  /* @__PURE__ */ e(ha, { className: "w-3.5 h-3.5 text-indigo-600" }),
                  /* @__PURE__ */ e("span", { children: "Send Invite Link" })
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => I({ kind: "revoke_sessions", org: A.organization, title: "Revoke Active Sessions", msg: "Invalidate all active JWT sessions for all users in this customer workspace?" }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  /* @__PURE__ */ e(Aa, { className: "w-3.5 h-3.5 text-amber-600" }),
                  /* @__PURE__ */ e("span", { children: "Revoke Sessions" })
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => I({
                  kind: "toggle_lock",
                  org: { ...A.organization, userLocked: A.users?.[0]?.locked },
                  title: A.users?.[0]?.locked ? "Unlock Account" : "Lock Customer Account",
                  msg: A.users?.[0]?.locked ? "Restore customer login and workspace access?" : "Immediately block customer login and suspend this workspace?"
                }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  A.users?.[0]?.locked ? /* @__PURE__ */ e(jn, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ e(zt, { className: "w-3.5 h-3.5 text-rose-600" }),
                  /* @__PURE__ */ e("span", { children: A.users?.[0]?.locked ? "Unlock Account" : "Lock / Suspend" })
                ]
              }
            )
          ] }),
          Y && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-amber-900 dark:text-amber-200", children: "One-Time Temporary Credentials (Shown Once — Not Stored in Plaintext)" }),
            /* @__PURE__ */ t("div", { className: "font-mono text-slate-900 dark:text-white", children: [
              "Username/Email: ",
              Y.email
            ] }),
            /* @__PURE__ */ t("div", { className: "font-mono text-slate-900 dark:text-white", children: [
              "Temp Password: ",
              /* @__PURE__ */ e("strong", { children: Y.oneTimeTempPassword })
            ] }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => Ze(`Studio: ${location.origin}/nova-ai/studio/
Login: ${Y.email}
Temp Password: ${Y.oneTimeTempPassword}`), className: "px-2.5 py-1 rounded bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1", children: [
              /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Copy Once" })
            ] })
          ] }),
          _ && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1.5", children: [
            /* @__PURE__ */ t("div", { className: "font-bold text-indigo-900 dark:text-indigo-200", children: [
              "Single-Use Activation Invitation (Expires ",
              String(_.expiresAt).slice(0, 10),
              ")"
            ] }),
            /* @__PURE__ */ t("div", { className: "font-mono break-all text-slate-900 dark:text-slate-100", children: [
              location.origin,
              _.inviteUrl
            ] }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => Ze(`${location.origin}${_.inviteUrl}`), className: "px-2.5 py-1 rounded dn-ent-btn-primary text-xs font-semibold cursor-pointer inline-flex items-center gap-1", children: [
              /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Copy Invitation URL" })
            ] })
          ] }),
          se && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-emerald-900 dark:text-emerald-200", children: "Audited Support Workspace Ready (Read-Only Default)" }),
            /* @__PURE__ */ t("a", { href: se.studioUrl, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 underline", children: [
              /* @__PURE__ */ e("span", { children: "Open Customer NOVA Studio in New Tab" }),
              /* @__PURE__ */ e(Yt, { className: "w-3.5 h-3.5" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Subscription & Entitlements" }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Plan: ",
              /* @__PURE__ */ e("strong", { className: "uppercase", children: A.subscription?.plan_id }),
              " · Mode: ",
              /* @__PURE__ */ e("strong", { children: A.subscription?.access_type || A.subscription?.mode })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Messages Used: ",
              /* @__PURE__ */ t("strong", { children: [
                A.usageMonth?.messages || 0,
                " / ",
                A.subscription?.msg_limit || 50
              ] }),
              " · Spend Cap: ",
              /* @__PURE__ */ t("strong", { children: [
                "$",
                A.subscription?.spend_cap_usd ?? 25
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Assistants (",
              A.assistants?.length || 0,
              " / ",
              A.subscription?.bot_limit || 1,
              "): ",
              (A.assistants || []).map((R) => R.name).join(", ") || "None yet"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Customer Account Delivery Summary" }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  const R = A.subscription || {}, D = A.users?.[0] || {}, V = A.assistants?.[0], ee = [
                    `Business: ${A.organization.name}`,
                    `Username: ${D.username || ""}`,
                    `Email: ${D.email || ""}`,
                    `Studio Login URL: ${location.origin}/nova-ai/studio/`,
                    `Plan: ${R.plan_id} (${R.access_type || R.mode})`,
                    `Validity: ${R.is_lifetime ? "Lifetime" : String(R.current_period_end || "").slice(0, 10)}`,
                    `Limits: ${R.bot_limit} assistants, ${R.msg_limit} msgs/mo, $${R.spend_cap_usd ?? 25} AI spend cap`,
                    `Assistant: ${V?.name || "Not created yet"}`,
                    V?.widget_id ? `Embed Snippet: <script src="https://digitalsnova.com/nova/embed.js" data-widget-id="${V.widget_id}" async><\/script>` : ""
                  ].filter(Boolean).join(`
`);
                  Ze(ee), E("Onboarding summary copied (credentials excluded cleanly).");
                },
                className: "px-3 py-1.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer inline-flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ e(Ge, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: "Copy Onboarding Summary (No Secrets)" })
                ]
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Zt,
      {
        open: !!U,
        onClose: () => I(null),
        onConfirm: Z,
        busy: F,
        title: U?.title || "Confirm Action",
        message: U?.msg || "",
        confirmLabel: "Proceed",
        tone: "indigo"
      }
    )
  ] });
}
function rr({ saasOverview: a, onRefreshSaas: n, onNavigate: s }) {
  const l = Object.values(a?.saasSettings?.plans || {
    trial: { id: "trial", name: "Free Trial" },
    starter: { id: "starter", name: "Starter" },
    pro: { id: "pro", name: "Professional" },
    business: { id: "business", name: "Business" }
  }), [d, i] = r({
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
  }), [c, g] = r(!1), [o, P] = r(""), [v, T] = r(null);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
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
    o && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800", children: o }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: async (k) => {
        k.preventDefault(), g(!0), P(""), T(null);
        try {
          const N = await we("sa_customer_create", { method: "POST", body: d });
          if (!N.ok) throw new Error(N.error || "Failed to create customer");
          T(N), n && n();
        } catch (N) {
          P(N.message);
        } finally {
          g(!1);
        }
      }, className: "lg:col-span-7 dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "1. Customer & Business Details" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Full Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: d.customerName, onChange: (k) => i({ ...d, customerName: k.target.value }), placeholder: "Ayesha Siddiqui", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: d.businessName, onChange: (k) => i({ ...d, businessName: k.target.value }), placeholder: "Luxe Atelier", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Username *" }),
            /* @__PURE__ */ e("input", { required: !0, value: d.username, onChange: (k) => i({ ...d, username: k.target.value }), placeholder: "luxe_atelier", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Registered Email *" }),
            /* @__PURE__ */ e("input", { required: !0, type: "email", value: d.email, onChange: (k) => i({ ...d, email: k.target.value }), placeholder: "owner@luxeatelier.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone Number" }),
            /* @__PURE__ */ e("input", { value: d.phone, onChange: (k) => i({ ...d, phone: k.target.value }), placeholder: "+92 300 0000000", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Country" }),
            /* @__PURE__ */ e("input", { value: d.country, onChange: (k) => i({ ...d, country: k.target.value }), placeholder: "Pakistan", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { className: "sm:col-span-2", children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Website URL" }),
            /* @__PURE__ */ e("input", { type: "url", value: d.websiteUrl, onChange: (k) => i({ ...d, websiteUrl: k.target.value }), placeholder: "https://example-business.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 pt-2", children: "2. Subscription, Quota & Spend Caps" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Tier" }),
            /* @__PURE__ */ e("select", { value: d.planId, onChange: (k) => i({ ...d, planId: k.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: l.map((k) => /* @__PURE__ */ e("option", { value: k.id, children: k.name }, k.id)) })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ e("select", { value: d.accessType, onChange: (k) => i({ ...d, accessType: k.target.value, isLifetime: k.target.value === "complimentary_lifetime" }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: sr.map((k) => /* @__PURE__ */ e("option", { value: k.id, children: k.label }, k.id)) })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Duration (Days)" }),
            /* @__PURE__ */ e("input", { type: "number", disabled: d.isLifetime, value: d.durationDays, onChange: (k) => i({ ...d, durationDays: Number(k.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Messages Cap" }),
            /* @__PURE__ */ e("input", { type: "number", min: "10", value: d.monthlyMessages, onChange: (k) => i({ ...d, monthlyMessages: Number(k.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistants Allowed" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: d.maxAssistants, onChange: (k) => i({ ...d, maxAssistants: Number(k.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly AI Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: d.spendCapUsd, onChange: (k) => i({ ...d, spendCapUsd: Number(k.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 pt-2", children: "3. Credentials & Assistant Setup" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Credential Delivery Method" }),
            /* @__PURE__ */ t("select", { value: d.credentialMode, onChange: (k) => i({ ...d, credentialMode: k.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "temp_password", children: "Generate One-Time Temporary Password (Force Change)" }),
              /* @__PURE__ */ e("option", { value: "invite", children: "Send Single-Use Activation Invitation Link" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Account Status" }),
            /* @__PURE__ */ t("select", { value: d.accountStatus, onChange: (k) => i({ ...d, accountStatus: k.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "active", children: "Active Immediately" }),
              /* @__PURE__ */ e("option", { value: "suspended", children: "Suspended (Pre-Provisioned)" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: d.createInitialAssistant, onChange: (k) => i({ ...d, createInitialAssistant: k.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Also provision an initial AI Assistant for Platform Owner Onboarding" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: c, className: "w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ e(kt, { className: "w-4 h-4" }),
          /* @__PURE__ */ e("span", { children: c ? "Creating Account..." : "Create Customer Account & Grant Access" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "lg:col-span-5 dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Onboarding Summary & Credentials" }),
        v ? /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-emerald-900 dark:text-emerald-200", children: "Account Created Successfully" }),
            /* @__PURE__ */ t("div", { className: "text-slate-800 dark:text-slate-200", children: [
              "Organization ID: ",
              /* @__PURE__ */ e("code", { children: v.organization?.id })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-800 dark:text-slate-200", children: [
              "Username: ",
              /* @__PURE__ */ e("code", { children: v.user?.username }),
              " · Email: ",
              /* @__PURE__ */ e("code", { children: v.user?.email })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-800 dark:text-slate-200", children: [
              "Studio Login: ",
              /* @__PURE__ */ e("code", { children: "/nova-ai/studio/" })
            ] })
          ] }),
          v.oneTimeTempPassword && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-amber-900 dark:text-amber-200", children: "Temporary Password (Shown Once)" }),
            /* @__PURE__ */ e("div", { className: "font-mono text-sm font-bold text-slate-900 dark:text-white", children: v.oneTimeTempPassword }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => Ze(`Business: ${v.onboardingSummary.businessName}
Studio: ${location.origin}/nova-ai/studio/
Username: ${v.user.username}
Email: ${v.user.email}
Temporary Password: ${v.oneTimeTempPassword}`),
                className: "px-3 py-1.5 rounded-lg bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1",
                children: [
                  /* @__PURE__ */ e(Ge, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: "Copy Login Instructions" })
                ]
              }
            )
          ] }),
          v.inviteUrl && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-indigo-900 dark:text-indigo-200", children: "Single-Use Activation Link" }),
            /* @__PURE__ */ t("div", { className: "font-mono break-all text-slate-900 dark:text-slate-100", children: [
              location.origin,
              v.inviteUrl
            ] }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => Ze(`${location.origin}${v.inviteUrl}`), className: "px-3 py-1 rounded dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center gap-1", children: [
              /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
              /* @__PURE__ */ e("span", { children: "Copy Invitation Link" })
            ] })
          ] }),
          v.assistant && /* @__PURE__ */ e(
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
  const [a, n] = r([]), [s, l] = r([]), [d, i] = r(""), [c, g] = r("Assist customer with website crawl and robot customization"), [o, P] = r(!0), [v, T] = r(null), [x, k] = r(!1), N = async () => {
    const [p, A] = await Promise.all([we("sa_customers_list"), we("sa_support_sessions")]);
    p?.ok && (n(p.customers || []), !d && (p.customers || [])[0] && i(p.customers[0].id)), A?.ok && l(A.sessions || []);
  };
  return Se(() => {
    N();
  }, []), /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Platform Management · Audited Support",
        title: "Customer Workspace Support Access",
        subtitle: "Inspect any customer's NOVA Studio workspace via time-limited, audited support tokens without ever using their password.",
        badge: /* @__PURE__ */ e(me, { tone: "amber", children: "Read-Only Default · Audited" })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: async (p) => {
        if (p.preventDefault(), !d) return;
        k(!0);
        const A = await we("sa_support_enter", {
          method: "POST",
          body: { organizationId: d, reason: c, readOnly: o, durationMinutes: 30 }
        });
        k(!1), A?.ok && (T(A), N());
      }, className: "lg:col-span-5 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Launch Support Session (30 Min TTL)" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Target Customer Organization" }),
          /* @__PURE__ */ e("select", { value: d, onChange: (p) => i(p.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: a.map((p) => /* @__PURE__ */ t("option", { value: p.id, children: [
            p.name,
            " (",
            p.ownerEmail,
            ")"
          ] }, p.id)) })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Audit Reason (Logged)" }),
          /* @__PURE__ */ e("input", { required: !0, value: c, onChange: (p) => g(p.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: o, onChange: (p) => P(p.target.checked) }),
          /* @__PURE__ */ e("span", { children: "Read-Only Inspection Mode (Recommended)" })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: x || !d, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: x ? "Authorizing..." : "Start Support Session" }),
        v && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5", children: [
          /* @__PURE__ */ t("div", { className: "font-bold text-emerald-900 dark:text-emerald-200", children: [
            "Support Token Ready for ",
            v.organizationName
          ] }),
          /* @__PURE__ */ t("a", { href: v.studioUrl, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 underline", children: [
            /* @__PURE__ */ e("span", { children: "Open NOVA Studio Support View" }),
            /* @__PURE__ */ e(Yt, { className: "w-3.5 h-3.5" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-7", children: /* @__PURE__ */ e(
        He,
        {
          rows: s,
          rowKey: (p) => p.id,
          emptyTitle: "No support sessions recorded",
          emptyDescription: "Time-limited Super Admin inspection sessions appear here.",
          columns: [
            { key: "org", header: "Customer", render: (p) => /* @__PURE__ */ e("span", { className: "font-semibold", children: p.organizationName }) },
            { key: "reason", header: "Audit Reason", render: (p) => /* @__PURE__ */ e("span", { className: "text-xs", children: p.reason }) },
            { key: "mode", header: "Mode", render: (p) => /* @__PURE__ */ e(me, { tone: p.read_only ? "indigo" : "amber", children: p.read_only ? "Read-Only" : "Write Allowed" }) },
            { key: "expires", header: "Expires / Ended", render: (p) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: p.ended_at ? `Ended ${p.ended_at.slice(11, 19)}` : String(p.expires_at).slice(0, 16) }) }
          ]
        }
      ) })
    ] })
  ] });
}
function or({ theme: a = {}, assistantName: n = "NOVA Assistant" }) {
  const s = a.primaryColor || "#5B46F6", l = a.secondaryColor || "#14B8A6", d = a.robotBodyColor || "#FFFFFF", i = a.visorColor || "#0B1328", c = a.eyeGlowColor || "#60A5FA", g = a.accentGlowColor || s, o = a.surfaceTheme === "dark";
  return /* @__PURE__ */ t("div", { className: `rounded-2xl border p-4 space-y-3 ${o ? "bg-slate-950 border-slate-800 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[11px] font-semibold", children: [
      /* @__PURE__ */ e("span", { children: "Live Robot & Widget Preview" }),
      /* @__PURE__ */ t(me, { tone: "indigo", children: [
        a.avatarMode || "nova_robot",
        " · ",
        a.position || "right"
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm", children: [
      /* @__PURE__ */ t("div", { style: { background: `linear-gradient(135deg, ${s}, ${l})` }, className: "px-3.5 py-2.5 text-white flex items-center gap-2.5", children: [
        /* @__PURE__ */ e("div", { className: "w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 120 124", width: "28", height: "28", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("rect", { x: "57.5", y: "6", width: "5", height: "11", rx: "2.5", fill: g }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "6", r: "4.5", fill: c }),
          /* @__PURE__ */ e("rect", { x: "22", y: "18", width: "76", height: "54", rx: "25", fill: d, stroke: g, strokeWidth: "3" }),
          /* @__PURE__ */ e("rect", { x: "30", y: "26", width: "60", height: "38", rx: "17", fill: i }),
          /* @__PURE__ */ e("rect", { x: "40", y: "38", width: "11", height: "14", rx: "5.5", fill: c }),
          /* @__PURE__ */ e("rect", { x: "69", y: "38", width: "11", height: "14", rx: "5.5", fill: c })
        ] }) }),
        /* @__PURE__ */ t("div", { className: "min-w-0", children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold truncate", style: { fontFamily: a.fontFamily || "Inter" }, children: n }),
          /* @__PURE__ */ e("div", { className: "text-[10px] opacity-90", children: "Online · Branded AI Assistant" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: `p-3 space-y-2 text-xs ${o ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800"}`, style: { fontFamily: a.fontFamily || "Inter" }, children: [
        a.showLauncherGreeting && /* @__PURE__ */ e("div", { className: `p-2 rounded-lg border text-[11px] ${o ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"}`, children: a.launcherGreeting || "Hi! Questions? Ask our AI assistant." }),
        /* @__PURE__ */ e("div", { className: "flex justify-end", children: /* @__PURE__ */ e("div", { style: { filter: `drop-shadow(0 10px 16px ${g}55)` }, className: "inline-flex items-center justify-center bg-transparent", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 120 132", width: "66", height: "72", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("ellipse", { cx: "60", cy: "122", rx: "28", ry: "6", fill: "#0F172A", opacity: "0.22" }),
          /* @__PURE__ */ e("rect", { x: "57.5", y: "10", width: "5", height: "12", rx: "2.5", fill: "#94A3B8" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "9", r: "5", fill: c }),
          /* @__PURE__ */ e("path", { d: "M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z", fill: d, stroke: "#94A3B8", strokeWidth: "1.5" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "91", r: "7.5", fill: i, stroke: "#94A3B8", strokeWidth: "1.3" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "91", r: "4.2", fill: c }),
          /* @__PURE__ */ e("ellipse", { cx: "26", cy: "90", rx: "6", ry: "10", transform: "rotate(14 26 90)", fill: d, stroke: "#94A3B8", strokeWidth: "1.35" }),
          /* @__PURE__ */ e("ellipse", { cx: "94", cy: "90", rx: "6", ry: "10", transform: "rotate(-14 94 90)", fill: d, stroke: "#94A3B8", strokeWidth: "1.35" }),
          /* @__PURE__ */ e("rect", { x: "22", y: "21", width: "76", height: "54", rx: "26", fill: d, stroke: "#94A3B8", strokeWidth: "1.65" }),
          /* @__PURE__ */ e("rect", { x: "16.5", y: "40", width: "7.5", height: "16", rx: "3.75", fill: g }),
          /* @__PURE__ */ e("rect", { x: "96", y: "40", width: "7.5", height: "16", rx: "3.75", fill: g }),
          /* @__PURE__ */ e("rect", { x: "30", y: "29", width: "60", height: "38", rx: "17", fill: i, stroke: "#475569", strokeWidth: "1.4" }),
          /* @__PURE__ */ e("rect", { x: "39.5", y: "39.5", width: "11.5", height: "14.5", rx: "5.75", fill: c }),
          /* @__PURE__ */ e("rect", { x: "69", y: "39.5", width: "11.5", height: "14.5", rx: "5.75", fill: c })
        ] }) }) })
      ] })
    ] })
  ] });
}
function dr({ onRefreshSaas: a }) {
  const [n, s] = r([]), [l, d] = r([]), [i, c] = r({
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
  }), [g, o] = r(""), [P, v] = r(!1), [T, x] = r(""), k = async () => {
    const [p, A] = await Promise.all([we("sa_licenses_list"), we("sa_customers_list")]);
    p?.ok && s(p.licenses || []), A?.ok && d(A.customers || []);
  };
  Se(() => {
    k();
  }, []);
  const N = async (p) => {
    p.preventDefault(), v(!0), x("");
    const A = i.allowedDomainsText.split(",").map((F) => F.trim()).filter(Boolean), y = await we("sa_license_generate", {
      method: "POST",
      body: { ...i, allowedDomains: A }
    });
    if (v(!1), !y.ok) return x(`Error: ${y.error}`);
    o(y.oneTimeActivationCode || ""), x("Cryptographic license generated cleanly."), k(), a && a();
  }, M = async (p, A) => {
    (await we("sa_license_update", { method: "POST", body: { licenseId: p, ...A } }))?.ok && (x(`License ${p} updated.`), k(), a && a());
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · Licensing",
        title: "License & Access Generator",
        subtitle: "Generate cryptographically secure complimentary or custom SaaS licenses with explicit quotas and AI spend caps.",
        badge: /* @__PURE__ */ t(me, { tone: "indigo", children: [
          n.length,
          " Licenses"
        ] })
      }
    ),
    T && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: T }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => x(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: N, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Generate Cryptographic License" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assign Customer Organization (Optional)" }),
          /* @__PURE__ */ t("select", { value: i.organizationId, onChange: (p) => c({ ...i, organizationId: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
            /* @__PURE__ */ e("option", { value: "", children: "Unassigned (Customer Redeems Later)" }),
            l.map((p) => /* @__PURE__ */ t("option", { value: p.id, children: [
              p.name,
              " (",
              p.ownerEmail,
              ")"
            ] }, p.id))
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Tier" }),
            /* @__PURE__ */ t("select", { value: i.planId, onChange: (p) => c({ ...i, planId: p.target.value }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "starter", children: "Starter" }),
              /* @__PURE__ */ e("option", { value: "pro", children: "Professional" }),
              /* @__PURE__ */ e("option", { value: "business", children: "Business" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ t("select", { value: i.accessType, onChange: (p) => c({ ...i, accessType: p.target.value, isLifetime: p.target.value === "complimentary_lifetime" }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "complimentary_lifetime", children: "Complimentary Lifetime" }),
              /* @__PURE__ */ e("option", { value: "complimentary_annual", children: "Complimentary Yearly" }),
              /* @__PURE__ */ e("option", { value: "complimentary_monthly", children: "Complimentary Monthly" }),
              /* @__PURE__ */ e("option", { value: "partner", children: "Partner License" }),
              /* @__PURE__ */ e("option", { value: "enterprise", children: "Enterprise License" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistants Limit" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: i.maxAssistants, onChange: (p) => c({ ...i, maxAssistants: Number(p.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Messages" }),
            /* @__PURE__ */ e("input", { type: "number", min: "50", value: i.monthlyMessages, onChange: (p) => c({ ...i, monthlyMessages: Number(p.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Token Cap / mo" }),
            /* @__PURE__ */ e("input", { type: "number", min: "10000", value: i.tokenLimit, onChange: (p) => c({ ...i, tokenLimit: Number(p.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: i.spendCapUsd, onChange: (p) => c({ ...i, spendCapUsd: Number(p.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        !i.isLifetime && /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Validity Days" }),
          /* @__PURE__ */ e("input", { type: "number", min: "1", value: i.durationDays, onChange: (p) => c({ ...i, durationDays: Number(p.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Allowed Domains (comma separated, optional)" }),
          /* @__PURE__ */ e("input", { value: i.allowedDomainsText, onChange: (p) => c({ ...i, allowedDomainsText: p.target.value }), placeholder: "example.com, shop.example.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: i.assignImmediately, onChange: (p) => c({ ...i, assignImmediately: p.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Activate immediately if organization selected" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: P, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: P ? "Generating..." : "Generate Server-Signed License" })
        ] }),
        g && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5", children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-amber-900 dark:text-amber-200", children: "One-Time Activation Code (Stored Hashed via SHA-256)" }),
          /* @__PURE__ */ e("div", { className: "font-mono text-sm font-bold text-slate-900 dark:text-white select-all", children: g }),
          /* @__PURE__ */ t("button", { type: "button", onClick: () => Ze(g), className: "px-2.5 py-1 rounded bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1", children: [
            /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
            /* @__PURE__ */ e("span", { children: "Copy Activation Code" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        He,
        {
          rows: n,
          rowKey: (p) => p.id,
          emptyTitle: "No SaaS licenses generated yet",
          emptyDescription: "Generate a complimentary or enterprise license code to get started.",
          columns: [
            {
              key: "code",
              header: "Masked Code",
              render: (p) => /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-mono font-bold text-slate-900 dark:text-slate-50", children: p.masked_code }),
                /* @__PURE__ */ t("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: [
                  p.access_type,
                  " · ",
                  p.plan_id
                ] })
              ] })
            },
            { key: "org", header: "Customer", render: (p) => /* @__PURE__ */ e("span", { className: "font-semibold", children: p.organizationName || "Unassigned" }) },
            {
              key: "quotas",
              header: "Quotas & Cap",
              render: (p) => /* @__PURE__ */ t("div", { className: "text-xs dn-ent-tabular", children: [
                /* @__PURE__ */ t("div", { children: [
                  p.max_assistants,
                  " bots · ",
                  Number(p.monthly_messages).toLocaleString(),
                  " msgs"
                ] }),
                /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                  "Cap: $",
                  Number(p.spend_cap_usd || 25).toFixed(2),
                  "/mo"
                ] })
              ] })
            },
            { key: "exp", header: "Validity", render: (p) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: p.is_lifetime ? "Lifetime" : String(p.expiry_date || "").slice(0, 10) }) },
            { key: "status", header: "Status", render: (p) => /* @__PURE__ */ e(me, { tone: p.status === "active" ? "emerald" : "rose", children: String(p.status).toUpperCase() }) },
            {
              key: "actions",
              header: "Controls",
              render: (p) => /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-1.5", children: [
                /* @__PURE__ */ e("button", { type: "button", onClick: () => M(p.id, { extendDays: 30 }), className: "px-2 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer", children: "+30d" }),
                p.status === "active" ? /* @__PURE__ */ e("button", { type: "button", onClick: () => M(p.id, { status: "suspended" }), className: "px-2 py-1 rounded bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[11px] font-semibold cursor-pointer", children: "Suspend" }) : /* @__PURE__ */ e("button", { type: "button", onClick: () => M(p.id, { status: "active" }), className: "px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold cursor-pointer", children: "Reactivate" }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => M(p.id, { status: "revoked" }), className: "px-2 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer", children: "Revoke" })
              ] })
            }
          ]
        }
      ) })
    ] })
  ] });
}
function cr() {
  const [a, n] = r([]), [s, l] = r({
    code: "",
    voucherType: "complimentary_single",
    planId: "business",
    durationDays: 30,
    isLifetime: !1,
    discountPercent: 100,
    discountAmountUsd: 0,
    maxRedemptions: 1,
    allowedDomain: ""
  }), [d, i] = r(""), c = async () => {
    const o = await we("sa_vouchers_list");
    o?.ok && n(o.vouchers || []);
  };
  Se(() => {
    c();
  }, []);
  const g = async (o) => {
    o.preventDefault();
    const P = await we("sa_voucher_create", { method: "POST", body: s });
    if (!P.ok) return i(`Error: ${P.error}`);
    i(`Created activation/discount code: ${P.voucher.code}`), l({ ...s, code: "" }), c();
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Finance & Billing · Promotions & Codes",
        title: "Activation Codes & Discount Coupons",
        subtitle: "Issue single-use complimentary activation codes, partner codes, trial extensions and percentage or fixed-amount coupons.",
        badge: /* @__PURE__ */ t(me, { tone: "indigo", children: [
          a.length,
          " Codes"
        ] })
      }
    ),
    d && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: d }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => i(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: g, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Create Voucher / Activation Code" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Custom Code (Blank = Random Secure)" }),
          /* @__PURE__ */ e("input", { value: s.code, onChange: (o) => l({ ...s, code: o.target.value.toUpperCase() }), placeholder: "NOVA-BIZ-2026", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono uppercase" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Voucher Type" }),
          /* @__PURE__ */ t("select", { value: s.voucherType, onChange: (o) => l({ ...s, voucherType: o.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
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
            /* @__PURE__ */ t("select", { value: s.planId, onChange: (o) => l({ ...s, planId: o.target.value }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "starter", children: "Starter" }),
              /* @__PURE__ */ e("option", { value: "pro", children: "Professional" }),
              /* @__PURE__ */ e("option", { value: "business", children: "Business" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Max Redemptions" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: s.maxRedemptions, onChange: (o) => l({ ...s, maxRedemptions: Number(o.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Duration (Days)" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: s.durationDays, onChange: (o) => l({ ...s, durationDays: Number(o.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Discount (%)" }),
            /* @__PURE__ */ e("input", { type: "number", min: "0", max: "100", value: s.discountPercent, onChange: (o) => l({ ...s, discountPercent: Number(o.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Allowed Domain Restriction (Optional)" }),
          /* @__PURE__ */ e("input", { value: s.allowedDomain, onChange: (o) => l({ ...s, allowedDomain: o.target.value }), placeholder: "domain.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(Ma, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: "Generate Code" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        He,
        {
          rows: a,
          rowKey: (o) => o.id,
          emptyTitle: "No vouchers or activation codes created",
          emptyDescription: "Generated codes can be redeemed immediately inside NOVA Studio Billing.",
          columns: [
            {
              key: "code",
              header: "Code",
              render: (o) => /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ e("span", { className: "font-mono font-bold text-slate-900 dark:text-slate-50", children: o.code }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => Ze(o.code), className: "p-1 rounded dn-ent-btn-secondary cursor-pointer", title: "Copy code", children: /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }) })
              ] })
            },
            { key: "type", header: "Type & Plan", render: (o) => /* @__PURE__ */ t("span", { className: "text-xs", children: [
              o.voucher_type,
              " · ",
              /* @__PURE__ */ e("strong", { children: o.plan_id })
            ] }) },
            { key: "usage", header: "Redemptions", render: (o) => /* @__PURE__ */ t("span", { className: "font-mono text-xs dn-ent-tabular", children: [
              o.redemption_count,
              " / ",
              o.max_redemptions
            ] }) },
            { key: "status", header: "Status", render: (o) => /* @__PURE__ */ e(me, { tone: o.status === "active" ? "emerald" : "neutral", children: String(o.status).toUpperCase() }) },
            {
              key: "action",
              header: "Toggle",
              render: (o) => /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: async () => {
                    await we("sa_voucher_toggle", { method: "POST", body: { voucherId: o.id } }), c();
                  },
                  className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-xs font-semibold cursor-pointer",
                  children: o.status === "active" ? "Disable" : "Enable"
                }
              )
            }
          ]
        }
      ) })
    ] })
  ] });
}
function mr({ onRefreshSaas: a }) {
  const [n, s] = r({ accounts: [], summary: {}, paidRevenueContributionUsd: 0 }), [l, d] = r([]), [i, c] = r({
    organizationId: "",
    planId: "business",
    accessType: "complimentary_lifetime",
    isLifetime: !0,
    durationDays: 365,
    msgLimit: 15e3,
    tokenLimit: 2e6,
    spendCapUsd: 25
  }), [g, o] = r(""), P = async () => {
    const [x, k] = await Promise.all([we("sa_complimentary_usage"), we("sa_customers_list")]);
    x?.ok && s(x), k?.ok && (d(k.customers || []), !i.organizationId && (k.customers || [])[0] && c((N) => ({ ...N, organizationId: k.customers[0].id })));
  };
  Se(() => {
    P();
  }, []);
  const v = async (x) => {
    x.preventDefault();
    const k = await we("sa_complimentary_grant", { method: "POST", body: i });
    if (!k.ok) return o(`Error: ${k.error}`);
    o("Complimentary entitlement & monthly AI spend cap applied ($0 paid revenue recorded)."), P(), a && a();
  }, T = n.summary || {};
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Finance & Billing · Non-Revenue Access",
        title: "Complimentary Access & Cost Controls",
        subtitle: "Grant free or lifetime plans while strictly excluding them from paid revenue and enforcing monthly AI cost caps.",
        badge: /* @__PURE__ */ e(me, { tone: "emerald", children: "Paid Revenue Contribution: $0.00" })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(ke, { label: "Complimentary / Free Orgs", value: Number(T.orgsCount || n.accounts?.length || 0), icon: Pt, tone: "indigo" }),
      /* @__PURE__ */ e(ke, { label: "Paid Revenue Counted", value: "$0.00", subtext: "Strictly excluded from MRR/ARR", icon: Ue, tone: "emerald" }),
      /* @__PURE__ */ e(ke, { label: "Complimentary Messages", value: Number(T.messages || 0).toLocaleString(), icon: Vt, tone: "amber" }),
      /* @__PURE__ */ e(ke, { label: "Actual Free Account AI Cost", value: `$${Number(T.aiCostUsd || 0).toFixed(5)}`, subtext: "Tracked directly from usage_events", icon: Ia, tone: "rose" })
    ] }),
    g && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: g }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => o(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: v, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Grant Complimentary Entitlement" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Organization" }),
          /* @__PURE__ */ e("select", { value: i.organizationId, onChange: (x) => c({ ...i, organizationId: x.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: l.map((x) => /* @__PURE__ */ t("option", { value: x.id, children: [
            x.name,
            " (",
            x.ownerEmail,
            ")"
          ] }, x.id)) })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan" }),
            /* @__PURE__ */ t("select", { value: i.planId, onChange: (x) => c({ ...i, planId: x.target.value }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "starter", children: "Starter" }),
              /* @__PURE__ */ e("option", { value: "pro", children: "Professional" }),
              /* @__PURE__ */ e("option", { value: "business", children: "Business" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ t("select", { value: i.accessType, onChange: (x) => c({ ...i, accessType: x.target.value, isLifetime: x.target.value === "complimentary_lifetime" }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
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
            /* @__PURE__ */ e("input", { type: "number", min: "10", value: i.msgLimit, onChange: (x) => c({ ...i, msgLimit: Number(x.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly AI Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: i.spendCapUsd, onChange: (x) => c({ ...i, spendCapUsd: Number(x.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: "Apply Bounded Free Entitlement" })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        He,
        {
          rows: n.accounts || [],
          rowKey: (x) => x.organizationId,
          emptyTitle: "No complimentary accounts active",
          emptyDescription: "Grant complimentary or trial access to monitor actual AI costs separately from revenue.",
          columns: [
            { key: "org", header: "Customer", render: (x) => /* @__PURE__ */ e("span", { className: "font-semibold", children: x.organizationName }) },
            { key: "access", header: "Plan & Type", render: (x) => /* @__PURE__ */ t("span", { className: "text-xs uppercase font-medium", children: [
              x.planId,
              " · ",
              String(x.accessType).replace(/_/g, " ")
            ] }) },
            { key: "usage", header: "Usage vs Quota", render: (x) => /* @__PURE__ */ t("span", { className: "text-xs dn-ent-tabular", children: [
              x.messagesUsed,
              " / ",
              x.msgLimit,
              " msgs · $",
              Number(x.spendCapUsd).toFixed(2),
              " cap"
            ] }) },
            { key: "cost", header: "AI Cost (USD)", render: (x) => /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-rose-600 dark:text-rose-400", children: [
              "$",
              Number(x.aiCostUsd || 0).toFixed(5)
            ] }) },
            { key: "rev", header: "Paid Revenue", render: () => /* @__PURE__ */ e(me, { tone: "neutral", children: "$0.00 (Free)" }) }
          ]
        }
      ) })
    ] })
  ] });
}
function ur({ saasOverview: a, onRefreshSaas: n }) {
  const [s, l] = r([]), [d, i] = r([]), [c, g] = r({ organizationId: "", name: "", websiteUrl: "" }), [o, P] = r(null), [v, T] = r(null), [x, k] = r({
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
  }), [N, M] = r(!1), [p, A] = r(""), y = async () => {
    const [m, _] = await Promise.all([we("sa_assistants_list"), we("sa_customers_list")]);
    m?.ok && l(m.assistants || []), _?.ok && (i(_.customers || []), !c.organizationId && (_.customers || [])[0] && g((z) => ({ ...z, organizationId: _.customers[0].id })));
  };
  Se(() => {
    y();
  }, []);
  const F = async (m) => {
    m.preventDefault(), M(!0), A("Running plug-and-play setup: research, catalog extraction, branded robot & knowledge validation...");
    const _ = await we("sa_assistant_one_click_setup", { method: "POST", body: { organizationId: c.organizationId, name: c.name, websiteUrl: c.websiteUrl } });
    if (M(!1), !_.ok) return A(`Error: ${_.error}`);
    T(_), A(`Auto setup ready for "${_.assistant.name}" — ${_.readiness?.pagesCrawled || 0} pages, ${_.readiness?.productsCount || 0} products (${_.readiness?.platform || "Custom HTML"}).`), P(_.assistant), y(), n && n();
  }, w = async (m) => {
    M(!0), A("Running SSRF-hardened autonomous website research...");
    const _ = await we("sa_research_start", {
      method: "POST",
      body: { assistantId: m.id, url: m.website_url, maxPages: 8, sandboxPreview: !0 }
    });
    M(!1), T(_), A(_.ok ? `Indexed ${_.pagesIndexed} page(s) (${_.businessProfile?.platform} · ${_.structuredProducts?.length || 0} structured products discovered).` : `Error: ${_.error}`), y();
  }, H = async () => {
    if (!o) return;
    M(!0);
    const m = await we("sa_assistant_save_config", {
      method: "POST",
      body: { assistantId: o.id, theme: x, onboardingStep: 8 }
    });
    M(!1), A(m.ok ? `Published animated NOVA robot branding to ${o.name} (live embeds update automatically).` : `Error: ${m.error}`);
  }, Y = !!(a?.saasSettings || {}).globalKillSwitch;
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · Assisted Onboarding",
        title: "AI Assistants, Research & Robot Studio",
        subtitle: "Create customer assistants, run autonomous website & product discovery, and customize the animated NOVA robot.",
        badge: /* @__PURE__ */ e(me, { tone: Y ? "rose" : "emerald", children: Y ? "Global Kill Switch ON" : `${s.length} Assistants` }),
        actions: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: async () => {
              await we("sa_kill_switch", { method: "POST", body: { globalKillSwitch: !Y } }), n && n();
            },
            className: `px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${Y ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}`,
            children: Y ? "Resume Client Widgets" : "Emergency Kill Switch"
          }
        )
      }
    ),
    p && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: p }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => A(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: F, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Platform Owner Assisted Onboarding" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Select Customer" }),
          /* @__PURE__ */ e("select", { value: c.organizationId, onChange: (m) => g({ ...c, organizationId: m.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: d.map((m) => /* @__PURE__ */ t("option", { value: m.id, children: [
            m.name,
            " (",
            m.ownerEmail,
            ")"
          ] }, m.id)) })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistant Name" }),
          /* @__PURE__ */ e("input", { required: !0, value: c.name, onChange: (m) => g({ ...c, name: m.target.value }), placeholder: "Acme Concierge AI", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Website URL" }),
          /* @__PURE__ */ e("input", { required: !0, type: "url", value: c.websiteUrl, onChange: (m) => g({ ...c, websiteUrl: m.target.value }), placeholder: "https://example-client.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: N, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(Vt, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: "Create Customer Assistant" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        He,
        {
          rows: s,
          rowKey: (m) => m.id,
          emptyTitle: "No AI assistants created yet",
          emptyDescription: "Create an assistant for a customer to launch autonomous research and robot branding.",
          columns: [
            {
              key: "bot",
              header: "Assistant / Widget ID",
              render: (m) => /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: m.name }),
                /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: m.widget_id })
              ] })
            },
            { key: "org", header: "Customer", render: (m) => /* @__PURE__ */ e("span", { className: "font-medium", children: m.organizationName }) },
            { key: "domain", header: "Domain", render: (m) => /* @__PURE__ */ e("span", { className: "text-xs", children: m.primary_domain || "—" }) },
            { key: "status", header: "Status", render: (m) => /* @__PURE__ */ e(me, { tone: m.status === "active" ? "emerald" : "amber", children: m.status }) },
            {
              key: "actions",
              header: "Onboarding Actions",
              render: (m) => /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-1.5", children: [
                /* @__PURE__ */ t("button", { type: "button", onClick: () => w(m), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Ii, { className: "w-3 h-3 text-indigo-600" }),
                  /* @__PURE__ */ e("span", { children: "Research" })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                  P(m), T(null);
                }, className: "px-2.5 py-1 rounded dn-ent-btn-primary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(fs, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: "Robot Studio" })
                ] })
              ] })
            }
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e(
      $t,
      {
        open: !!o,
        onClose: () => P(null),
        title: `Robot Customizer & Research: ${o?.name || ""}`,
        subtitle: o?.primary_domain || o?.website_url || "Configure animated robot & inspect indexed products",
        footer: /* @__PURE__ */ e("button", { type: "button", disabled: N, onClick: H, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Publish Robot Appearance" }),
        children: o && /* @__PURE__ */ t("div", { className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ e(or, { theme: x, assistantName: o.name }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Primary Accent" }),
              /* @__PURE__ */ e("input", { type: "color", value: x.primaryColor, onChange: (m) => k({ ...x, primaryColor: m.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Secondary Gradient" }),
              /* @__PURE__ */ e("input", { type: "color", value: x.secondaryColor, onChange: (m) => k({ ...x, secondaryColor: m.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Robot Body Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: x.robotBodyColor, onChange: (m) => k({ ...x, robotBodyColor: m.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Visor Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: x.visorColor, onChange: (m) => k({ ...x, visorColor: m.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Eye Glow Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: x.eyeGlowColor, onChange: (m) => k({ ...x, eyeGlowColor: m.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Surface Theme" }),
              /* @__PURE__ */ t("select", { value: x.surfaceTheme, onChange: (m) => k({ ...x, surfaceTheme: m.target.value }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "light", children: "Light Mode" }),
                /* @__PURE__ */ e("option", { value: "dark", children: "Dark Mode" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Position" }),
              /* @__PURE__ */ t("select", { value: x.position, onChange: (m) => k({ ...x, position: m.target.value }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "right", children: "Bottom Right" }),
                /* @__PURE__ */ e("option", { value: "left", children: "Bottom Left" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Robot Size (px)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "48", max: "140", value: x.robotSizePx || 87, onChange: (m) => k({ ...x, robotSizePx: Number(m.target.value) }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Bottom / Side Gap (px)" }),
              /* @__PURE__ */ t("div", { className: "flex gap-1", children: [
                /* @__PURE__ */ e("input", { type: "number", min: "0", max: "180", value: x.bottomOffset ?? 20, onChange: (m) => k({ ...x, bottomOffset: Number(m.target.value) }), className: "w-1/2 px-2 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" }),
                /* @__PURE__ */ e("input", { type: "number", min: "0", max: "180", value: x.sideOffset ?? 20, onChange: (m) => k({ ...x, sideOffset: Number(m.target.value) }), className: "w-1/2 px-2 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
            /* @__PURE__ */ e("input", { type: "checkbox", checked: !!x.showLauncherGreeting, onChange: (m) => k({ ...x, showLauncherGreeting: m.target.checked }) }),
            /* @__PURE__ */ e("span", { children: "Show persistent greeting bubble beside robot" })
          ] }),
          x.showLauncherGreeting && /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Launcher Greeting Pill" }),
            /* @__PURE__ */ e("input", { value: x.launcherGreeting, onChange: (m) => k({ ...x, launcherGreeting: m.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
            /* @__PURE__ */ e("input", { type: "checkbox", checked: x.animationEnabled !== !1, onChange: (m) => k({ ...x, animationEnabled: m.target.checked }) }),
            /* @__PURE__ */ e("span", { children: "Enable smooth GPU levitation & blink animation" })
          ] }),
          v && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Autonomous Research Profile" }),
            /* @__PURE__ */ t("div", { children: [
              "Platform: ",
              /* @__PURE__ */ e("strong", { children: v.businessProfile?.platform }),
              " · Industry: ",
              /* @__PURE__ */ e("strong", { children: v.businessProfile?.industry }),
              " · Coverage: ",
              /* @__PURE__ */ t("strong", { children: [
                v.businessProfile?.coverageScore || 0,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              "Structured Products Found: ",
              /* @__PURE__ */ e("strong", { children: v.structuredProducts?.length || 0 })
            ] })
          ] })
        ] })
      }
    )
  ] });
}
function pr() {
  const [a, n] = r([]), [s, l] = r([]), [d, i] = r(""), [c, g] = r(""), [o, P] = r(null), [v, T] = r(""), x = async () => {
    const [w, H] = await Promise.all([we("sa_assistants_list"), we("sa_installations_list")]);
    if (w?.ok) {
      const E = w.assistants || [];
      n(E), !d && E[0] && i(E[0].id);
    }
    H?.ok && l(H.installations || []);
  };
  Se(() => {
    x();
  }, []), Se(() => {
    d && we("sa_widget_code", { params: { assistantId: d } }).then((w) => {
      w?.ok && (P(w), g((H) => H || w.recommendedPlatform || "html"));
    });
  }, [d]);
  const k = async (w, H = "package") => {
    if (!d) return;
    const E = localStorage.getItem("dn_nova_auth_token") || "", Y = localStorage.getItem("dn_nova_sa_local_key") || "", m = {};
    E && (m.Authorization = `Bearer ${E}`), Y && (m["X-Nova-Sa-Key"] = Y);
    const _ = await fetch(`/api/nova-saas.php?action=sa_install_kit_download&assistantId=${encodeURIComponent(d)}&platform=${encodeURIComponent(w)}&mode=${encodeURIComponent(H)}`, { headers: m, credentials: "include" });
    if (!_.ok) return;
    const se = (_.headers.get("Content-Disposition") || "").match(/filename="([^"]+)"/i), G = se ? se[1] : `nova-ai-${w}-${H}.zip`, U = await _.blob(), I = document.createElement("a");
    I.href = URL.createObjectURL(U), I.download = G, I.click();
  }, N = o?.installCatalog?.platforms || {}, M = ["shopify", "wordpress", "woocommerce", "html", "react", "nextjs", "wix", "webflow", "other"], p = N[c] ? c : o?.recommendedPlatform || "html", A = N[p] || null, y = o?.readiness || {}, F = () => !o || !A ? "" : `NOVA AI Client Installation Instructions
==========================================
Assistant: ${o.assistantName}
Website: ${o.primaryDomain || "Not set"}
Platform: ${A.name}
Public Widget ID: ${o.widgetId}

Code:
${A.code}

Steps:
${(A.steps || []).map((w, H) => `${H + 1}. ${w}`).join(`
`)}
`;
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · Embed Distribution",
        title: "Website Installations & Widget Code Generator",
        subtitle: "Select a client and website platform to generate preconfigured plugins, React/Next.js components, Shopify snippets, and kits without exposing secrets.",
        badge: /* @__PURE__ */ t(me, { tone: "emerald", children: [
          s.length,
          " Verified Pings"
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(ki, { className: "w-4 h-4 text-indigo-600" }),
            /* @__PURE__ */ e("span", { children: "Platform Owner Installation Center & Code Generator" })
          ] }),
          /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-slate-600 dark:text-slate-300 mt-0.5", children: "Generates prefilled customer installation packages & Preconfigured WordPress ZIPs with zero credentials." })
        ] }),
        /* @__PURE__ */ t("select", { value: d, onChange: (w) => {
          i(w.target.value), g("");
        }, className: "px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold", children: [
          a.length === 0 && /* @__PURE__ */ e("option", { value: "", children: "No assistant selected" }),
          a.map((w) => /* @__PURE__ */ t("option", { value: w.id, children: [
            w.name,
            " (",
            w.organizationName,
            ")"
          ] }, w.id))
        ] })
      ] }),
      o && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-2 items-center", children: [
          /* @__PURE__ */ e(me, { tone: y.readyForInstall ? "emerald" : "amber", children: y.readyForInstall ? `Knowledge Ready (${y.pagesCrawled} pages · ${y.productsCount} items)` : "Research Incomplete" }),
          /* @__PURE__ */ e(me, { tone: o.domainVerified ? "emerald" : "amber", children: o.domainVerified ? "Domain Verified" : "Domain Pending Verification" }),
          /* @__PURE__ */ t(me, { tone: "indigo", children: [
            "Detected: ",
            y.platform || "Custom HTML"
          ] }),
          /* @__PURE__ */ t(me, { tone: "indigo", children: [
            "Config v",
            o.configVersion
          ] }),
          /* @__PURE__ */ t(me, { tone: y.installationState === "live_verified" ? "emerald" : y.installationState === "render_blocked" ? "red" : "neutral", children: [
            "Install: ",
            o.installationStatus
          ] })
        ] }),
        y.installDiagnostics && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 items-center", children: [
          /* @__PURE__ */ e("span", { className: "font-semibold text-slate-700 dark:text-slate-200 mr-1", children: "Render Diagnostics:" }),
          [
            ["Script Loaded", y.installDiagnostics.scriptLoaded],
            ["Config Retrieved", y.installDiagnostics.configRetrieved],
            ["Mounted", y.installDiagnostics.containerMounted],
            ["Robot Rendered", y.installDiagnostics.robotRendered],
            ["Launcher Visible", y.installDiagnostics.launcherVisible],
            ["Chat Functional", y.installDiagnostics.chatFunctional],
            ["AI Verified", y.installDiagnostics.aiResponseSuccessful]
          ].map(([w, H]) => /* @__PURE__ */ t(me, { tone: H ? "emerald" : "neutral", children: [
            H ? "✓" : "○",
            " ",
            w
          ] }, w)),
          Array.isArray(y.installDiagnostics.authorizedDomains) && y.installDiagnostics.authorizedDomains.length > 0 && /* @__PURE__ */ t("span", { className: "text-slate-600 dark:text-slate-300 ml-1", children: [
            "Authorized: ",
            /* @__PURE__ */ e("strong", { children: y.installDiagnostics.authorizedDomains.join(", ") })
          ] }),
          y.installDiagnostics.reason && /* @__PURE__ */ e("span", { className: "text-rose-600 font-semibold ml-1", children: y.installDiagnostics.reason })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-100 mb-2", children: "1. Select Target Website Platform" }),
          /* @__PURE__ */ e("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2", children: M.filter((w) => N[w]).map((w) => {
            const H = N[w], E = w === p, Y = w === o.recommendedPlatform;
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => g(w),
                className: `p-2.5 rounded-xl border text-left cursor-pointer transition ${E ? "border-[#5145E5] bg-indigo-50 dark:bg-indigo-950/40" : "border-slate-200 dark:border-slate-800 hover:border-indigo-400"}`,
                children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-1", children: [
                    /* @__PURE__ */ e("span", { className: "font-bold text-slate-900 dark:text-slate-50", children: H.name }),
                    Y && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold", children: "Rec" })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 mt-0.5", children: H.badge })
                ]
              },
              w
            );
          }) })
        ] }),
        A && /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ t("div", { className: "space-y-2", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
              /* @__PURE__ */ t("span", { className: "font-bold text-slate-900 dark:text-slate-100", children: [
                A.name,
                " Installation Code"
              ] }),
              /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-1.5", children: [
                /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                  Ze(A.code), T("code");
                }, className: "px-2.5 py-1 rounded dn-ent-btn-primary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: v === "code" ? "Copied Code" : "Copy Code" })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => k(p, "package"), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Qe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: A.packageLabel })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => k(p, "kit"), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Qe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: "Complete Kit (.zip)" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: A.disclosure }),
            /* @__PURE__ */ e("pre", { className: "p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto select-all max-h-60", children: A.code })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Client Installation Steps & Share Brief" }),
              /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                Ze(F()), T("brief");
              }, className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
                /* @__PURE__ */ e("span", { children: v === "brief" ? "Copied Brief" : "Copy Client Brief" })
              ] })
            ] }),
            /* @__PURE__ */ e("ol", { className: "list-decimal pl-4 text-[11.5px] text-slate-700 dark:text-slate-300 space-y-1", children: (A.steps || []).map((w, H) => /* @__PURE__ */ e("li", { children: w }, H)) }),
            /* @__PURE__ */ t("div", { className: "pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400", children: [
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("strong", { children: "Public Widget ID:" }),
                " ",
                /* @__PURE__ */ e("code", { className: "font-mono", children: o.widgetId })
              ] }),
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("strong", { children: "Last Heartbeat:" }),
                " ",
                o.lastHeartbeat || "Awaiting live site load",
                " ",
                o.installedDomain ? `(${o.installedDomain})` : ""
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(
      He,
      {
        rows: s,
        rowKey: (w) => w.id,
        emptyTitle: "No verified website installations yet",
        emptyDescription: "When a customer's website loads embed.js, its verified domain heartbeat appears here.",
        columns: [
          { key: "domain", header: "Installed Domain", render: (w) => /* @__PURE__ */ e("span", { className: "font-semibold", children: w.installed_domain || "—" }) },
          { key: "asst", header: "Assistant / Widget", render: (w) => /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("div", { className: "font-medium", children: w.assistantName }),
            /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: w.widgetId })
          ] }) },
          { key: "org", header: "Customer", render: (w) => /* @__PURE__ */ e("span", { className: "text-xs", children: w.organizationName }) },
          { key: "plat", header: "Platform", render: (w) => /* @__PURE__ */ e(me, { tone: "neutral", children: w.platform || "html" }) },
          { key: "ping", header: "Last Heartbeat", render: (w) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: String(w.last_ping_at || "").slice(0, 19) }) },
          { key: "st", header: "Status", render: (w) => /* @__PURE__ */ e(me, { tone: w.ping_status === "verified" ? "emerald" : "amber", children: w.ping_status }) }
        ]
      }
    )
  ] });
}
const hr = [
  "saas-customers",
  "saas-create-customer",
  "saas-licenses",
  "finance-coupons",
  "saas-complimentary",
  "saas-assistants",
  "saas-installations",
  "platform-support-access"
], $a = {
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
function br(a = [], n = []) {
  const s = /* @__PURE__ */ new Map();
  [...a || [], ...n || []].forEach((l) => {
    l && (l.id || l.subdomain) && s.set((l.subdomain || l.id).toLowerCase(), l);
  });
  try {
    const l = JSON.parse(localStorage.getItem("digitalsnova_registered_tenants") || "[]");
    Array.isArray(l) && l.forEach((d) => {
      if (d && (d.id || d.subdomain)) {
        const i = (d.subdomain || d.id).toLowerCase();
        s.has(i) || s.set(i, d);
      }
    });
  } catch {
  }
  return Array.from(s.values()).map((l) => {
    const d = l.name || l.subdomain || "Store", i = String(l.subdomain || "").toLowerCase(), c = String(l.businessType || l.business_type || l.vertical || l.sector || "").toLowerCase();
    let g = "RETAIL_MART";
    l.vertical && ["RESTAURANT", "CLINIC_HMS", "PHARMACY", "RETAIL_MART"].includes(String(l.vertical).toUpperCase()) ? g = String(l.vertical).toUpperCase() : /restaurant|cafe|food|dining|kitchen/.test(d + " " + i + " " + c) ? g = "RESTAURANT" : /pharmacy|pharma|medical store|chemist/.test(d + " " + i + " " + c) ? g = "PHARMACY" : /clinic|hospital|hms|dental/.test(d + " " + i + " " + c) && (g = "CLINIC_HMS");
    const o = g === "RESTAURANT" ? 6999 : g === "PHARMACY" ? 5999 : g === "CLINIC_HMS" ? 7999 : 4999, P = Number(l.monthlyFee || l.monthly_fee || 0);
    return {
      ...l,
      name: d,
      vertical: g,
      sector: g,
      monthlyFee: P > 0 ? P : o
    };
  });
}
function gr({
  platformBrand: a,
  allTenants: n = [],
  currentTenant: s,
  cronLogs: l = [],
  licenseKeys: d = [],
  passwordResetRequests: i = [],
  remoteConfig: c,
  onSaveRemoteConfig: g,
  onSavePlatformBrand: o,
  onSelectTenant: P,
  onCreateTenant: v,
  onUpdateTenant: T,
  onDeleteTenant: x,
  onResolvePasswordReset: k,
  onGenerateLicenseKey: N,
  onToggleLicenseKeyStatus: M,
  onDeleteLicenseKey: p,
  onTriggerMidnightCron: A,
  resetTrigger: y,
  activePage: F,
  onNavigatePage: w,
  onSwitchWorkspaceRole: H,
  onOpenInstallModal: E,
  canViewSuperAdmin: Y = !0,
  saasOverview: m,
  novaDashboard: _,
  onRefreshCommercialData: z
}) {
  const [se, G] = r(
    () => qt(window.location.pathname, window.location.search)
  ), U = F || se, [I, q] = r(""), [S, ne] = r("analytics"), [Z, X] = r("saas"), [b, j] = r([]), [ae, R] = r([]), [D, V] = r(null), [ee, Q] = r(null), [ve, be] = r(null), [ie, oe] = r(() => {
    try {
      const ue = JSON.parse(localStorage.getItem("digitalsnova_global_pricing") || "null");
      if (ue) return { ...$a, ...ue };
    } catch {
    }
    return $a;
  }), [he, re] = r(""), [ge, h] = r(() => {
    try {
      const ue = JSON.parse(localStorage.getItem("digitalsnova_payment_settings") || "null");
      if (ue) return ue;
    } catch {
    }
    return {
      cardGateway: { provider: "STRIPE", mode: "TEST", publishableKey: "", secretKey: "" },
      localAccounts: { customMethods: [] }
    };
  }), [u, f] = r(!1), [L, ce] = r(""), Ae = nt(null), B = nt(null), le = (ue, de = {}) => {
    const Pe = Ve[ue] || Ve.overview;
    q(de.filter || ""), w ? w(Pe.id, de) : G(Pe.id);
    try {
      const Ce = de.filter ? `${Pe.path}?filter=${encodeURIComponent(de.filter)}` : Pe.path;
      window.history.pushState(null, "", Ce);
    } catch {
    }
    window.dispatchEvent(new CustomEvent("dn-ent-page-changed", { detail: { pageId: Pe.id, meta: Pe, filter: de.filter || "" } }));
  };
  Se(() => {
    y && le("overview");
  }, [y]), Se(() => (document.body.classList.add("dn-superadmin-enterprise-active"), () => {
    document.body.classList.remove("dn-superadmin-enterprise-active");
  }), []), Se(() => {
    const ue = (Ce) => {
      Ce?.detail?.pageId && le(Ce.detail.pageId, Ce.detail);
    }, de = (Ce) => {
      const qe = Rt(Ce.type, Ce.detail || {});
      qe?.pageId && (Ce.type === "dn-nova-navigate" && ["analytics", "conversations", "portals"].includes(qe.novaSubpage) && ne(qe.novaSubpage), le(qe.pageId, { filter: qe.filter || "" }));
    }, Pe = () => {
      const Ce = qt(window.location.pathname, window.location.search);
      w ? w(Ce) : G(Ce);
    };
    return window.addEventListener("dn-ent-navigate", ue), window.addEventListener("dn-sa-navigate", de), window.addEventListener("dn-nova-navigate", de), window.addEventListener("dn-saas-navigate", de), window.addEventListener("popstate", Pe), () => {
      window.removeEventListener("dn-ent-navigate", ue), window.removeEventListener("dn-sa-navigate", de), window.removeEventListener("dn-nova-navigate", de), window.removeEventListener("dn-saas-navigate", de), window.removeEventListener("popstate", Pe);
    };
  }, [w]);
  const fe = async () => {
    try {
      const ue = localStorage.getItem("dn_nova_auth_token") || "", de = ue ? { Authorization: `Bearer ${ue}` } : {}, [Pe, Ce, qe, mt, ut, pt, O] = await Promise.all([
        fetch("/api/nova-saas.php?action=sa_commercial_overview", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_notifications_list", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_usage_costs", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_purchases_list", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_customers_list", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-ai.php?action=admin_dashboard", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/sync.php?action=get_all", { headers: de, credentials: "include", cache: "no-store" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null)
      ]);
      if (O && (Array.isArray(O.tenants) && j(O.tenants), Array.isArray(O.password_reset_requests) && R(O.password_reset_requests)), pt && pt.success && Q(pt), Pe && Pe.ok) {
        const pe = {
          ...Pe,
          notifications: Ce && Array.isArray(Ce.notifications) ? Ce.notifications : Pe.notifications || [],
          recentNotifications: Ce && Array.isArray(Ce.notifications) ? Ce.notifications.slice(0, 6) : Pe.recentNotifications || [],
          expenses: qe && Array.isArray(qe.operatingExpenses) ? qe.operatingExpenses : Pe.operatingExpenses || [],
          recentPurchases: mt && Array.isArray(mt.purchases) ? mt.purchases : Pe.recentPurchases || [],
          customers: ut && Array.isArray(ut.customers) ? ut.customers : Pe.customers || [],
          unreadCount: Ce && Ce.unreadCount !== void 0 ? Ce.unreadCount : Number(Pe.commercialMetrics?.unreadNotifications || 0)
        };
        V(pe);
        const ra = Array.isArray(O?.password_reset_requests) ? O.password_reset_requests.filter((ni) => ni?.status === "PENDING").length : 0;
        window.dispatchEvent(new CustomEvent("dn-ent-telemetry-updated", { detail: { ...pe, pendingResetCount: ra } }));
      }
    } catch {
    }
  };
  Se(() => {
    fetch("/api/sync.php?action=get_pricing_plans").then((de) => de.json()).then((de) => {
      de?.plans && oe((Pe) => ({ ...Pe, ...de.plans }));
    }).catch(() => {
    });
    const ue = localStorage.getItem("dn_nova_auth_token") || "";
    fetch("/api/sync.php?action=get_payment_settings", {
      credentials: "include",
      headers: ue ? { Authorization: `Bearer ${ue}` } : {}
    }).then((de) => de.json()).then((de) => {
      de?.success && de.settings && h(de.settings);
    }).catch(() => {
    }), fe();
  }, []);
  const K = D || m, Re = ee || _, J = () => {
    fe(), z && z();
  }, _e = Ne(
    () => br(n, b),
    [n, b]
  ), ze = Array.isArray(d) ? d : [], We = Array.isArray(l) ? l : [], je = Ne(() => {
    const ue = /* @__PURE__ */ new Map();
    return [...Array.isArray(i) ? i : [], ...ae].forEach((de) => {
      de && de.id && !ue.has(de.id) && ue.set(de.id, de);
    }), Array.from(ue.values());
  }, [i, ae]), Be = je.filter((ue) => ue?.status === "PENDING").length, De = Ve[U] || Ve.overview, Oe = Ne(() => U === "platform-security-audit" && Z === "saas" ? "security" : hr.includes(U) ? null : De.saasModule || null, [U, De, Z]), $ = Ne(() => U === "platform-security-audit" && Z === "nova" ? "security" : U === "nova-analytics" ? S : De.novaSubpage || null, [U, De, Z, S]);
  Se(() => {
    Oe && Ae.current && typeof window.dsMountNovaSaasSuperAdmin == "function" && window.dsMountNovaSaasSuperAdmin(
      Ae.current,
      Oe,
      (ue) => {
        const de = Rt("dn-saas-navigate", { module: ue });
        de?.pageId && le(de.pageId);
      },
      { embedded: !0, filter: I || "" }
    );
  }, [Oe, I]), Se(() => {
    $ && B.current && typeof window.dsMountNovaSuperAdminSection == "function" && window.dsMountNovaSuperAdminSection(
      B.current,
      $,
      (ue) => {
        if (["analytics", "conversations", "portals"].includes(ue)) {
          ne(ue), le("nova-analytics");
          return;
        }
        const de = Rt("dn-nova-navigate", { subpage: ue });
        de?.pageId && le(de.pageId);
      },
      { embedded: !0 }
    );
  }, [$]);
  const C = async (ue) => {
    ue.preventDefault();
    try {
      const de = localStorage.getItem("dn_nova_auth_token") || "";
      localStorage.setItem("digitalsnova_global_pricing", JSON.stringify(ie)), await fetch("/api/sync.php?action=save_pricing_plans", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", ...de ? { Authorization: `Bearer ${de}` } : {} },
        body: JSON.stringify({ plans: ie })
      }).catch(() => {
      }), re("POS & HMS 4-sector pricing saved and synced cleanly."), setTimeout(() => re(""), 3500);
    } catch (de) {
      re(`Error: ${de.message}`);
    }
  }, te = async (ue) => {
    ue.preventDefault(), f(!0);
    try {
      const de = localStorage.getItem("dn_nova_auth_token") || "", Ce = await (await fetch("/api/sync.php?action=save_payment_settings", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", ...de ? { Authorization: `Bearer ${de}` } : {} },
        body: JSON.stringify({ settings: ge })
      })).json();
      localStorage.setItem("digitalsnova_payment_settings", JSON.stringify(ge)), ce(Ce?.success ? "Payment gateway & local transfer accounts saved." : Ce?.error || "Saved locally."), setTimeout(() => ce(""), 3500);
    } catch {
      localStorage.setItem("digitalsnova_payment_settings", JSON.stringify(ge)), ce("Saved locally (offline fallback).");
    } finally {
      f(!1);
    }
  }, xe = async (ue) => {
    try {
      const de = localStorage.getItem("dn_nova_auth_token") || "";
      await fetch("/api/nova-saas.php?action=sa_notifications_read", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...de ? { Authorization: `Bearer ${de}` } : {} },
        credentials: "include",
        body: JSON.stringify({ notificationId: ue })
      }), z && z();
    } catch {
    }
  }, Le = async () => {
    try {
      const ue = localStorage.getItem("dn_nova_auth_token") || "";
      await fetch("/api/nova-saas.php?action=sa_notifications_read", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...ue ? { Authorization: `Bearer ${ue}` } : {} },
        credentials: "include",
        body: JSON.stringify({ markAll: !0 })
      }), z && z();
    } catch {
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5 pb-12", "data-enterprise-superadmin": "true", "data-active-page": U, children: [
    U === "overview" && /* @__PURE__ */ e(
      Hi,
      {
        safeTenants: _e,
        saasOverview: K,
        novaDashboard: Re,
        pendingResetCount: Be,
        onNavigate: le,
        onRefreshAll: J
      }
    ),
    ["pos-all", "pos-restaurant", "pos-clinic", "pos-pharmacy", "pos-retail"].includes(U) && /* @__PURE__ */ e(
      Yi,
      {
        sectorFilter: De.sectorFilter || "ALL",
        safeTenants: _e,
        onSelectTenant: P,
        onCreateTenant: v,
        onUpdateTenant: T,
        onDeleteTenant: x,
        onOpenPreview: () => le("software-preview"),
        onOpenKeyGenerator: (ue) => {
          be(ue), le("pos-licenses");
        }
      }
    ),
    U === "pos-pricing" && /* @__PURE__ */ e(
      Qi,
      {
        globalPricing: ie,
        setGlobalPricing: oe,
        onSaveGlobalPricing: C,
        notice: he
      }
    ),
    U === "pos-licenses" && /* @__PURE__ */ e(
      Ji,
      {
        safeTenants: _e,
        safeLicenseKeys: ze,
        onGenerateLicenseKey: N,
        onToggleLicenseKeyStatus: M,
        onDeleteLicenseKey: p,
        presetTenant: ve
      }
    ),
    U === "software-preview" && /* @__PURE__ */ e(
      Vi,
      {
        safeTenants: _e,
        currentTenant: s,
        onSelectTenant: P,
        onSwitchWorkspaceRole: H,
        canViewSuperAdmin: Y
      }
    ),
    U === "saas-nova-business" && /* @__PURE__ */ e(Xi, { saasOverview: K, onNavigate: le }),
    U === "saas-customers" && /* @__PURE__ */ e(
      ir,
      {
        saasOverview: K,
        onRefreshSaas: J,
        onNavigate: le
      }
    ),
    U === "saas-create-customer" && /* @__PURE__ */ e(
      rr,
      {
        saasOverview: K,
        onRefreshSaas: J,
        onNavigate: le
      }
    ),
    U === "saas-licenses" && /* @__PURE__ */ e(dr, { onRefreshSaas: J }),
    U === "finance-coupons" && /* @__PURE__ */ e(cr, {}),
    U === "saas-complimentary" && /* @__PURE__ */ e(mr, { onRefreshSaas: J }),
    U === "saas-assistants" && /* @__PURE__ */ e(
      ur,
      {
        saasOverview: K,
        onRefreshSaas: J
      }
    ),
    U === "saas-installations" && /* @__PURE__ */ e(pr, {}),
    U === "platform-support-access" && /* @__PURE__ */ e(lr, {}),
    U === "finance-expenses" && /* @__PURE__ */ e(Zi, { saasOverview: K, onRefreshSaas: J }),
    U === "finance-gateway" && /* @__PURE__ */ e(
      er,
      {
        paymentSettings: ge,
        setPaymentSettings: h,
        onSavePaymentSettings: te,
        savingPayment: u,
        notice: L
      }
    ),
    U === "platform-support-notifications" && /* @__PURE__ */ e(
      Gi,
      {
        saasNotifications: K?.notifications || K?.recentNotifications || [],
        saasUnreadCount: Number(K?.commercialMetrics?.unreadNotifications || 0),
        passwordResetRequests: je,
        onResolvePasswordReset: k,
        onMarkSaasNotificationRead: async (ue) => {
          await xe(ue), fe();
        },
        onMarkAllSaasRead: async () => {
          await Le(), fe();
        },
        onRefreshSaas: J,
        onOpenSaaSSupportModule: () => le("saas-customers")
      }
    ),
    U === "platform-webhooks-cron" && /* @__PURE__ */ e(tr, { safeCronLogs: We, onTriggerMidnightCron: A }),
    U === "platform-backups" && /* @__PURE__ */ e(Ki, { onRefreshAll: J }),
    U === "platform-settings" && /* @__PURE__ */ e(
      ar,
      {
        platformBrand: a,
        onSavePlatformBrand: o,
        remoteConfig: c,
        onSaveRemoteConfig: g,
        onOpenInstallModal: E
      }
    ),
    Oe && U !== "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        Me,
        {
          category: `${De.groupLabel}${De.subgroupLabel ? " · " + De.subgroupLabel : ""}`,
          title: De.label,
          subtitle: De.description,
          badge: /* @__PURE__ */ e(me, { tone: "indigo", children: "USD · Commercial AI SaaS" })
        }
      ),
      /* @__PURE__ */ e("div", { id: "dn-nova-saas-superadmin-mount", ref: Ae, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] }),
    $ && U !== "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        Me,
        {
          category: "Intelligence · NOVA AI Engine",
          title: De.label,
          subtitle: De.description,
          badge: /* @__PURE__ */ e(me, { tone: "emerald", children: "AI Infrastructure" }),
          actions: U === "nova-analytics" && /* @__PURE__ */ e("div", { className: "flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs", children: [
            { id: "analytics", label: "Analytics" },
            { id: "conversations", label: "Conversations" },
            { id: "portals", label: "Portal Scopes" }
          ].map((ue) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => ne(ue.id),
              className: `px-2.5 py-1 rounded-md font-semibold cursor-pointer ${S === ue.id ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
              children: ue.label
            },
            ue.id
          )) })
        }
      ),
      /* @__PURE__ */ e("div", { id: "dn-nova-superadmin-mount", ref: B, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] }),
    U === "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e(
        Me,
        {
          category: "Platform Management",
          title: "Security & Audit Logs",
          subtitle: "Monitor administrative audit trails, role permissions and emergency platform controls.",
          actions: /* @__PURE__ */ t("div", { className: "flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => X("saas"),
                className: `px-3 py-1.5 rounded-md font-semibold cursor-pointer ${Z === "saas" ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
                children: "AI SaaS Security & Kill Switch"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => X("nova"),
                className: `px-3 py-1.5 rounded-md font-semibold cursor-pointer ${Z === "nova" ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
                children: "NOVA AI Audit Logs"
              }
            )
          ] })
        }
      ),
      Z === "saas" ? /* @__PURE__ */ e("div", { id: "dn-nova-saas-superadmin-mount", ref: Ae, className: "dn-ent-embedded w-full min-h-[420px]" }) : /* @__PURE__ */ e("div", { id: "dn-nova-superadmin-mount", ref: B, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] })
  ] });
}
function st({
  themeClass: a = "dn12-theme-retail",
  isStaffShell: n = !1,
  brandTitle: s = "DigitalsNova",
  brandSub: l = "Cloud POS",
  brandMark: d = "DN",
  navGroups: i = [],
  activeNav: c,
  onSelectNav: g,
  breadcrumbRoot: o = "Portal",
  activeNavLabel: P = "Overview",
  roleLabel: v = "Business Admin",
  currentUser: T,
  tenant: x,
  activeRole: k,
  canViewClinicAdmin: N,
  canViewSuperAdmin: M,
  onSwitchRole: p,
  branches: A = [],
  activeBranchId: y = "ALL",
  onChangeBranch: F,
  isOnline: w = !0,
  offlineQueueCount: H = 0,
  onSyncOffline: E,
  pendingAlertsCount: Y = 0,
  discountRequests: m = [],
  passwordResetRequests: _ = [],
  theme: z = "light",
  onToggleTheme: se,
  onOpenScannerModal: G,
  onOpenProfileModal: U,
  onOpenInstallModal: I,
  onLogout: q,
  quickSearchItems: S = [],
  children: ne
}) {
  const [Z, X] = r(!1), [b, j] = r(!1), [ae, R] = r(!1), [D, V] = r(""), [ee, Q] = r(!1), [ve, be] = r(!1);
  Se(() => {
    const h = (u) => {
      (u.ctrlKey || u.metaKey) && u.key.toLowerCase() === "k" ? (u.preventDefault(), R((f) => !f)) : u.key === "Escape" && (R(!1), Q(!1), be(!1), X(!1));
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, []);
  const ie = (S || []).filter((h) => {
    if (!D.trim()) return !0;
    const u = D.toLowerCase();
    return `${h.label || ""} ${h.sub || ""} ${h.group || ""}`.toLowerCase().includes(u);
  }).slice(0, 12), oe = String(T?.name || T?.username || "DN").split(/\s+/).slice(0, 2).map((h) => h[0] || "").join("").toUpperCase() || "DN", he = (m || []).filter((h) => h?.status === "PENDING"), re = (_ || []).filter((h) => h?.status === "PENDING"), ge = Y || he.length + re.length;
  return /* @__PURE__ */ t("div", { className: `dn12-root ${a} ${z === "dark" ? "dn12-dark" : ""}`, children: [
    /* @__PURE__ */ e("div", { className: `dn12-backdrop ${Z ? "dn12-show" : ""}`, onClick: () => X(!1) }),
    /* @__PURE__ */ t("div", { className: `dn12-shell ${n ? "dn12-staff-shell" : ""} ${b ? "dn12-collapsed" : ""}`, children: [
      /* @__PURE__ */ t("aside", { className: `dn12-sidebar ${Z ? "dn12-mobile-open" : ""}`, children: [
        /* @__PURE__ */ t("div", { className: "dn12-brand", children: [
          /* @__PURE__ */ e("div", { className: "dn12-brand-mark", children: d }),
          !b && /* @__PURE__ */ t("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e("div", { className: "dn12-brand-title", children: s }),
            /* @__PURE__ */ e("div", { className: "dn12-brand-sub", children: l })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => X(!1),
              className: "dn12-mobile-only",
              style: { marginLeft: "auto", background: "transparent", border: "none", color: "#cbd5e1", cursor: "pointer" },
              "aria-label": "Close navigation",
              children: /* @__PURE__ */ e(wt, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ e("nav", { className: "dn12-nav", children: i.map((h, u) => /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 2, marginTop: u > 0 ? 8 : 0 }, children: [
          !b && h.label && /* @__PURE__ */ e("div", { className: "dn12-nav-group-label", children: h.label }),
          (h.items || []).map((f) => {
            const L = f.icon, ce = c === f.id;
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  g(f.id), X(!1);
                },
                className: `dn12-nav-btn ${ce ? "dn12-active" : ""}`,
                title: b ? f.label : void 0,
                children: [
                  L && /* @__PURE__ */ e(L, { className: "w-4 h-4 shrink-0" }),
                  !b && /* @__PURE__ */ e("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: f.label }),
                  !b && f.badge ? /* @__PURE__ */ e("span", { className: "dn12-nav-badge", children: f.badge }) : null
                ]
              },
              f.id
            );
          })
        ] }, h.label || u)) }),
        /* @__PURE__ */ t("div", { className: "dn12-sidebar-foot", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: E,
              className: "dn12-sync-pill",
              title: "Click to sync offline records",
              children: [
                /* @__PURE__ */ t("span", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ e("span", { className: `dn12-dot ${w ? H > 0 ? "dn12-dot-warn" : "dn12-dot-good" : "dn12-dot-warn"}` }),
                  !b && /* @__PURE__ */ e("span", { children: w ? H > 0 ? `Syncing (${H})` : "Online · Synced" : `Offline (${H})` })
                ] }),
                !b && /* @__PURE__ */ e(At, { className: "w-3.5 h-3.5 opacity-75" })
              ]
            }
          ),
          !b && /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 6px", fontSize: 11.5, color: "#94a3b8" }, children: [
            /* @__PURE__ */ e("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: T?.name || T?.username || "Workspace User" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => j((h) => !h),
                style: { background: "transparent", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 11 },
                title: "Collapse sidebar",
                children: "‹›"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-main", children: [
        /* @__PURE__ */ t("header", { className: "dn12-topbar", children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 }, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => X(!0),
                className: "dn12-icon-btn dn12-mobile-only",
                "aria-label": "Open menu",
                children: /* @__PURE__ */ e(ba, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => j((h) => !h),
                className: "dn12-icon-btn dn12-desktop-only",
                title: "Toggle sidebar",
                "aria-label": "Toggle sidebar",
                children: /* @__PURE__ */ e(ba, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ t("div", { className: "dn12-breadcrumb", children: [
              /* @__PURE__ */ e("span", { children: o }),
              /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5 shrink-0" }),
              /* @__PURE__ */ e("strong", { children: P })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-topbar-right", children: [
            A.length > 1 && F && /* @__PURE__ */ t(
              "select",
              {
                value: y,
                onChange: (h) => F(h.target.value),
                className: "dn12-select hidden sm:block",
                style: { width: "auto", minWidth: 135, height: 34, fontSize: 12 },
                "aria-label": "Active Branch",
                children: [
                  /* @__PURE__ */ e("option", { value: "ALL", children: "All Branches" }),
                  A.map((h) => /* @__PURE__ */ e("option", { value: h.id, children: h.name }, h.id))
                ]
              }
            ),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => R(!0), className: "dn12-search-trigger", children: [
              /* @__PURE__ */ t("span", { style: { display: "inline-flex", alignItems: "center", gap: 7 }, children: [
                /* @__PURE__ */ e(tt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Search..." })
              ] }),
              /* @__PURE__ */ e("kbd", { children: "Ctrl K" })
            ] }),
            N && p && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => p(k === "STAFF" ? "CLINIC_ADMIN" : "STAFF"),
                className: "dn12-btn dn12-btn-sm hidden sm:inline-flex",
                title: "Switch between Admin & Staff POS view",
                children: [
                  /* @__PURE__ */ e(Wa, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: k === "STAFF" ? "Admin View" : "Frontline POS" })
                ]
              }
            ),
            M && p && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => p("SUPER_ADMIN"),
                className: "dn12-btn dn12-btn-sm hidden md:inline-flex",
                title: "Return to Platform Super Admin",
                children: [
                  /* @__PURE__ */ e(Kt, { className: "w-3.5 h-3.5", style: { color: "#d97706" } }),
                  /* @__PURE__ */ e("span", { children: "Super Admin" })
                ]
              }
            ),
            /* @__PURE__ */ e("span", { className: "dn12-role-chip hidden md:inline-flex", children: v }),
            G && /* @__PURE__ */ e("button", { type: "button", onClick: G, className: "dn12-icon-btn", title: "Pair Wireless Mobile Scanner", children: /* @__PURE__ */ e(xs, { className: "w-4 h-4" }) }),
            I && /* @__PURE__ */ e("button", { type: "button", onClick: I, className: "dn12-icon-btn hidden sm:inline-grid", title: "Install App / PWA", children: /* @__PURE__ */ e(Qe, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
              /* @__PURE__ */ t("button", { type: "button", onClick: () => Q((h) => !h), className: "dn12-icon-btn", title: "Alerts & Approvals", children: [
                /* @__PURE__ */ e(Mt, { className: "w-4 h-4" }),
                ge > 0 && /* @__PURE__ */ e(
                  "span",
                  {
                    style: {
                      position: "absolute",
                      top: -4,
                      right: -4,
                      minWidth: 17,
                      height: 17,
                      borderRadius: 999,
                      background: "#dc2626",
                      color: "#ffffff",
                      fontSize: 10,
                      fontWeight: 700,
                      display: "grid",
                      placeItems: "center",
                      padding: "0 4px"
                    },
                    children: ge
                  }
                )
              ] }),
              ee && /* @__PURE__ */ t("div", { className: "dn12-card", style: { position: "absolute", right: 0, top: 44, width: 310, zIndex: 60, padding: 14, boxShadow: "var(--shadow-md)" }, children: [
                /* @__PURE__ */ t("div", { style: { fontWeight: 700, fontSize: 13, marginBottom: 8 }, children: [
                  "Workspace Alerts (",
                  ge,
                  ")"
                ] }),
                ge === 0 ? /* @__PURE__ */ e("div", { style: { fontSize: 12, color: "var(--muted)" }, children: "No pending approvals or reset requests." }) : /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 8, fontSize: 12 }, children: [
                  he.map((h) => /* @__PURE__ */ t("div", { style: { padding: 8, borderRadius: 8, background: "var(--surface-alt)", border: "1px solid var(--border)" }, children: [
                    "Discount request by ",
                    /* @__PURE__ */ e("strong", { children: h.cashierName || "Staff" }),
                    " (",
                    h.discountPercent || h.amount,
                    "%)"
                  ] }, h.id)),
                  re.map((h) => /* @__PURE__ */ t("div", { style: { padding: 8, borderRadius: 8, background: "var(--surface-alt)", border: "1px solid var(--border)" }, children: [
                    "Password reset requested for ",
                    /* @__PURE__ */ e("strong", { children: h.username })
                  ] }, h.id))
                ] })
              ] })
            ] }),
            se && /* @__PURE__ */ e("button", { type: "button", onClick: se, className: "dn12-icon-btn", title: "Toggle light/dark theme", children: z === "dark" ? /* @__PURE__ */ e(fa, { className: "w-4 h-4" }) : /* @__PURE__ */ e(ya, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => be((h) => !h),
                  style: {
                    height: 36,
                    padding: "0 10px 0 5px",
                    borderRadius: 999,
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    color: "var(--ink)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    cursor: "pointer",
                    fontSize: 12.5,
                    fontWeight: 600
                  },
                  children: [
                    /* @__PURE__ */ e("span", { style: { width: 26, height: 26, borderRadius: 999, background: "var(--accent)", color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }, children: oe }),
                    /* @__PURE__ */ e("span", { className: "hidden lg:inline", children: T?.name?.split(" ")[0] || "Account" })
                  ]
                }
              ),
              ve && /* @__PURE__ */ t("div", { className: "dn12-card", style: { position: "absolute", right: 0, top: 44, width: 230, zIndex: 60, padding: 10, boxShadow: "var(--shadow-md)" }, children: [
                /* @__PURE__ */ t("div", { style: { padding: "6px 8px 10px 8px", borderBottom: "1px solid var(--border)", marginBottom: 6 }, children: [
                  /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 13 }, children: T?.name || T?.username }),
                  /* @__PURE__ */ t("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: [
                    x?.name || "DigitalsNova",
                    " · ",
                    v
                  ] })
                ] }),
                U && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      be(!1), U();
                    },
                    className: "dn12-btn",
                    style: { width: "100%", justifyContent: "flex-start", border: "none", marginBottom: 4 },
                    children: [
                      /* @__PURE__ */ e(Ta, { className: "w-4 h-4" }),
                      /* @__PURE__ */ e("span", { children: "Account & Branding" })
                    ]
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      be(!1), q();
                    },
                    className: "dn12-btn",
                    style: { width: "100%", justifyContent: "flex-start", border: "none", color: "var(--bad)" },
                    children: [
                      /* @__PURE__ */ e(Aa, { className: "w-4 h-4" }),
                      /* @__PURE__ */ e("span", { children: "Sign Out" })
                    ]
                  }
                )
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("main", { className: "dn12-content", children: ne })
      ] })
    ] }),
    ae && /* @__PURE__ */ e(
      "div",
      {
        style: { position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.58)", zIndex: 90, display: "grid", placeItems: "start center", paddingTop: 90 },
        onClick: () => R(!1),
        children: /* @__PURE__ */ t("div", { className: "dn12-card", style: { width: "92%", maxWidth: 520, padding: 14 }, onClick: (h) => h.stopPropagation(), children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8, paddingBottom: 10, borderBottom: "1px solid var(--border)" }, children: [
            /* @__PURE__ */ e(tt, { className: "w-4 h-4", style: { color: "var(--muted)" } }),
            /* @__PURE__ */ e(
              "input",
              {
                autoFocus: !0,
                value: D,
                onChange: (h) => V(h.target.value),
                placeholder: "Jump to module, item, patient, or action...",
                style: { border: "none", outline: "none", background: "transparent", width: "100%", fontSize: 13.5, color: "var(--ink)" }
              }
            ),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => R(!1), className: "dn12-icon-btn", style: { width: 28, height: 28 }, children: /* @__PURE__ */ e(wt, { className: "w-3.5 h-3.5" }) })
          ] }),
          /* @__PURE__ */ e("div", { style: { marginTop: 8, maxHeight: 300, overflowY: "auto", display: "flex", flexDirection: "column", gap: 4 }, children: ie.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 16, textAlign: "center", fontSize: 12.5, color: "var(--muted)" }, children: "No matching module or record found." }) : ie.map((h, u) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                h.onRun && h.onRun(), R(!1), V("");
              },
              className: "dn12-btn",
              style: { width: "100%", justifyContent: "space-between", border: "none", height: 38 },
              children: [
                /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: h.label }),
                /* @__PURE__ */ e("span", { style: { fontSize: 11.5, color: "var(--muted)" }, children: h.sub || h.group })
              ]
            },
            u
          )) })
        ] })
      }
    )
  ] });
}
function ye(a) {
  const n = Number(a || 0);
  return Number.isNaN(n) ? "Rs. 0" : "Rs. " + Math.round(n).toLocaleString();
}
function et(a) {
  const n = Number(a || 0);
  return Math.abs(n) >= 1e6 ? "Rs " + (n / 1e6).toFixed(2) + "M" : Math.abs(n) >= 1e4 ? "Rs " + (n / 1e3).toFixed(1) + "k" : "Rs " + Math.round(n).toLocaleString();
}
function Te({ label: a, value: n, sub: s, icon: l, badge: d, onClick: i }) {
  return /* @__PURE__ */ t(
    "div",
    {
      className: "dn12-kpi-card",
      onClick: i,
      style: i ? { cursor: "pointer" } : void 0,
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-kpi-label", children: [
          /* @__PURE__ */ e("span", { children: a }),
          l && /* @__PURE__ */ e(
            "span",
            {
              style: {
                width: 28,
                height: 28,
                borderRadius: 8,
                background: "var(--accent-soft)",
                color: "var(--accent)",
                display: "inline-grid",
                placeItems: "center"
              },
              children: /* @__PURE__ */ e(l, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "dn12-kpi-val", children: n }),
        (s || d) && /* @__PURE__ */ t("div", { className: "dn12-kpi-foot", children: [
          d,
          s && /* @__PURE__ */ e("span", { children: s })
        ] })
      ]
    }
  );
}
function ea({ title: a, subtitle: n, series: s = [], primaryLabel: l = "Actual", secondaryLabel: d = "Baseline" }) {
  const i = Math.max(1, ...s.flatMap((c) => [Number(c.a || 0), Number(c.b || 0)]));
  return /* @__PURE__ */ t("div", { className: "dn12-card", children: [
    /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 8 }, children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700, color: "var(--ink)" }, children: a }),
        n && /* @__PURE__ */ e("p", { style: { margin: "3px 0 0 0", fontSize: 12, color: "var(--muted)" }, children: n })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 12, fontSize: 11.5, color: "var(--muted)" }, children: [
        /* @__PURE__ */ t("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ e("span", { className: "dn12-dot", style: { background: "var(--accent-mid)" } }),
          l
        ] }),
        /* @__PURE__ */ t("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ e("span", { className: "dn12-dot", style: { background: "#cbd5e1" } }),
          d
        ] })
      ] })
    ] }),
    s.length === 0 ? /* @__PURE__ */ e("div", { style: { height: 170, display: "grid", placeItems: "center", color: "var(--muted)", fontSize: 12.5 }, children: "No transaction history recorded yet for this period." }) : /* @__PURE__ */ e("div", { className: "dn12-bars", children: s.map((c, g) => {
      const o = Math.max(4, Math.round(Number(c.a || 0) / i * 130)), P = Math.max(4, Math.round(Number(c.b || 0) / i * 130));
      return /* @__PURE__ */ t("div", { className: "dn12-bar-col", title: `${c.label}: ${ye(c.a)}`, children: [
        /* @__PURE__ */ t("div", { className: "dn12-bar-pair", children: [
          /* @__PURE__ */ e("div", { className: "dn12-bar dn12-bar-a", style: { height: o } }),
          /* @__PURE__ */ e("div", { className: "dn12-bar dn12-bar-b", style: { height: P } })
        ] }),
        /* @__PURE__ */ e("span", { className: "dn12-bar-lbl", children: c.label })
      ] }, g);
    }) })
  ] });
}
function ta({ title: a, subtitle: n, centerValue: s, centerLabel: l, segments: d = [] }) {
  const i = d.reduce((o, P) => o + Number(P.value || 0), 0);
  let c = 0;
  const g = i > 0 ? d.map((o) => {
    const P = Number(o.value || 0) / i * 100, v = c;
    return c += P, `${o.color} ${v.toFixed(1)}% ${c.toFixed(1)}%`;
  }).join(", ") : "#e2e8f0 0% 100%";
  return /* @__PURE__ */ t("div", { className: "dn12-card", children: [
    /* @__PURE__ */ t("div", { style: { marginBottom: 14 }, children: [
      /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700, color: "var(--ink)" }, children: a }),
      n && /* @__PURE__ */ e("p", { style: { margin: "3px 0 0 0", fontSize: 12, color: "var(--muted)" }, children: n })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn12-donut-wrap", children: [
      /* @__PURE__ */ e("div", { className: "dn12-donut-ring", style: { background: `conic-gradient(${g})` }, children: /* @__PURE__ */ t("div", { className: "dn12-donut-hole", children: [
        /* @__PURE__ */ e("strong", { style: { fontSize: 15, color: "var(--ink)", fontVariantNumeric: "tabular-nums" }, children: s }),
        /* @__PURE__ */ e("span", { style: { fontSize: 10.5, color: "var(--muted)" }, children: l })
      ] }) }),
      /* @__PURE__ */ e("div", { style: { flex: 1, minWidth: 140, display: "flex", flexDirection: "column", gap: 9 }, children: d.map((o, P) => {
        const v = i > 0 ? Math.round(Number(o.value || 0) / i * 100) : 0;
        return /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12.5 }, children: [
          /* @__PURE__ */ t("span", { style: { display: "inline-flex", alignItems: "center", gap: 7, color: "var(--ink-2)" }, children: [
            /* @__PURE__ */ e("span", { className: "dn12-dot", style: { background: o.color } }),
            o.label
          ] }),
          /* @__PURE__ */ t("strong", { style: { fontVariantNumeric: "tabular-nums", color: "var(--ink)" }, children: [
            v,
            "%"
          ] })
        ] }, P);
      }) })
    ] })
  ] });
}
function aa({ tone: a = "warn", title: n, description: s, action: l }) {
  return /* @__PURE__ */ t("div", { className: `dn12-alert ${a === "warn" ? "dn12-alert-warn" : "dn12-alert-info"}`, children: [
    /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "flex-start", gap: 10 }, children: [
      /* @__PURE__ */ e(dt, { className: "w-4 h-4 shrink-0", style: { marginTop: 2 } }),
      /* @__PURE__ */ t("div", { style: { fontSize: 13 }, children: [
        /* @__PURE__ */ e("div", { style: { fontWeight: 700 }, children: n }),
        s && /* @__PURE__ */ e("div", { style: { opacity: 0.9, marginTop: 2, fontSize: 12.5 }, children: s })
      ] })
    ] }),
    l
  ] });
}
function Ht({ open: a, title: n, onClose: s, children: l, maxWidth: d = 540 }) {
  return a ? /* @__PURE__ */ e(
    "div",
    {
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.6)",
        backdropFilter: "blur(3px)",
        zIndex: 80,
        display: "grid",
        placeItems: "center",
        padding: 16
      },
      onClick: s,
      children: /* @__PURE__ */ t(
        "div",
        {
          className: "dn12-card",
          style: { width: "100%", maxWidth: d, maxHeight: "90vh", overflowY: "auto", padding: 22 },
          onClick: (i) => i.stopPropagation(),
          children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, paddingBottom: 10, borderBottom: "1px solid var(--border)" }, children: [
              /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700, color: "var(--ink)" }, children: n }),
              /* @__PURE__ */ e("button", { type: "button", onClick: s, className: "dn12-icon-btn", "aria-label": "Close modal", children: /* @__PURE__ */ e(wt, { className: "w-4 h-4" }) })
            ] }),
            l
          ]
        }
      )
    }
  ) : null;
}
function na(a = [], n = [], s = 15e3) {
  const l = [], d = /* @__PURE__ */ new Date();
  for (let i = 6; i >= 0; i--) {
    const c = new Date(d);
    c.setDate(d.getDate() - i);
    const g = c.toISOString().slice(0, 10), o = c.toLocaleDateString("en-US", { weekday: "short" });
    let P = 0;
    (a || []).forEach((v) => {
      String(v?.timestamp || v?.createdAt || "").slice(0, 10) === g && (P += Number(v?.netTotal || v?.amountPaidToday || 0));
    }), P === 0 && (n || []).length > 0 && (n || []).forEach((v) => {
      (v?.sessions || []).forEach((T) => {
        String(T?.paidAt || T?.date || "").slice(0, 10) === g && (P += Number(T?.amountPaid || 0));
      });
    }), l.push({ label: o, a: P, b: s });
  }
  return l;
}
function sa(a = [], n = ["#435ac2", "#5b76df", "#94a3b8"]) {
  let s = 0, l = 0, d = 0;
  return (a || []).forEach((i) => {
    const c = Number(i?.amountPaidToday ?? i?.netTotal ?? 0), g = String(i?.paymentMethod || "CASH").toUpperCase();
    g.includes("CARD") ? l += c : g.includes("BANK") || g.includes("ONLINE") || g.includes("TRANSFER") ? d += c : s += c;
  }), {
    total: s + l + d,
    segments: [
      { label: "Cash", value: s || (a.length === 0 ? 1 : 0), color: n[0] },
      { label: "Card", value: l, color: n[1] },
      { label: "Bank transfer", value: d, color: n[2] }
    ]
  };
}
function ei(a, n, s) {
  const l = (o) => `"${String(o ?? "").replace(/"/g, '""')}"`, d = [n.map(l).join(","), ...s.map((o) => o.map(l).join(","))], i = new Blob([d.join(`
`)], { type: "text/csv;charset=utf-8;" }), c = URL.createObjectURL(i), g = document.createElement("a");
  g.href = c, g.download = a, document.body.appendChild(g), g.click(), document.body.removeChild(g), URL.revokeObjectURL(c);
}
function Fe(a) {
  if (!a) return null;
  const n = new Date(a);
  return Number.isNaN(n.getTime()) ? null : Math.ceil((n.getTime() - Date.now()) / 864e5);
}
function La({
  sector: a = "RETAIL_MART",
  inventory: n = [],
  onAddStock: s,
  onUpdateStock: l,
  onDeleteStock: d,
  onBulkAddProducts: i,
  mode: c = "CATALOG",
  // 'CATALOG' | 'EXPIRY' | 'INGREDIENTS'
  itemLabel: g = "Product"
}) {
  const [o, P] = r(""), [v, T] = r("ALL"), [x, k] = r(!1), [N, M] = r(!1), [p, A] = r(""), [y, F] = r(null), [w, H] = r(!1), [E, Y] = r(""), [m, _] = r({
    name: "",
    barcode: "",
    category: a === "PHARMACY" ? "Tablets" : a === "RESTAURANT" ? "Mains" : "General",
    sellPrice: "",
    costPrice: "",
    stockQty: "",
    minStock: "5",
    batchNumber: "",
    expiryDate: "",
    manufacturer: "",
    unit: a === "RESTAURANT" ? "serving" : "unit"
  }), z = Ne(() => {
    const S = /* @__PURE__ */ new Set(["ALL"]);
    return (n || []).forEach((ne) => {
      ne?.category && S.add(String(ne.category));
    }), Array.from(S);
  }, [n]), se = Ne(() => {
    const S = o.trim().toLowerCase();
    return (n || []).filter((ne) => {
      if (c === "EXPIRY") {
        const Z = Fe(ne?.expiryDate), X = Number(ne?.quantity ?? ne?.stockQty ?? ne?.stock ?? 0) <= Number(ne?.minStock ?? 5);
        if ((Z === null || Z > 45) && !X) return !1;
      }
      return !(v !== "ALL" && String(ne?.category || "") !== v || S && !`${ne.name || ""} ${ne.barcode || ""} ${ne.sku || ""} ${ne.category || ""} ${ne.batchNumber || ""}`.toLowerCase().includes(S));
    });
  }, [n, o, v, c]), G = () => {
    F(null), _({
      name: "",
      barcode: String(Math.floor(1e5 + Math.random() * 899999)),
      category: a === "PHARMACY" ? "Tablets" : a === "RESTAURANT" ? "Mains" : "General",
      sellPrice: "",
      costPrice: "",
      stockQty: "20",
      minStock: "5",
      batchNumber: a === "PHARMACY" ? "B-" + (/* @__PURE__ */ new Date()).getFullYear() : "",
      expiryDate: "",
      manufacturer: "",
      unit: a === "RESTAURANT" ? "serving" : "unit"
    }), k(!0);
  }, U = (S) => {
    F(S), _({
      name: S.name || "",
      barcode: S.barcode || S.sku || "",
      category: S.category || "General",
      sellPrice: String(S.sellingPrice ?? S.sellPrice ?? S.price ?? ""),
      costPrice: String(S.purchasePrice ?? S.costPrice ?? S.buyPrice ?? ""),
      stockQty: String(S.quantity ?? S.stockQty ?? S.stock ?? 0),
      minStock: String(S.minStock ?? 5),
      batchNumber: S.batchNumber || "",
      expiryDate: S.expiryDate || "",
      manufacturer: S.manufacturer || S.supplier || "",
      unit: S.unit || "unit"
    }), k(!0);
  }, I = async (S) => {
    if (S.preventDefault(), !!m.name.trim()) {
      H(!0), Y("");
      try {
        const ne = {
          ...y || {},
          id: y?.id || `stk_${Date.now()}`,
          name: m.name.trim(),
          barcode: m.barcode.trim(),
          sku: m.barcode.trim(),
          category: m.category.trim() || "General",
          sellingPrice: Number(m.sellPrice || 0),
          sellPrice: Number(m.sellPrice || 0),
          price: Number(m.sellPrice || 0),
          purchasePrice: Number(m.costPrice || 0),
          costPrice: Number(m.costPrice || 0),
          quantity: Number(m.stockQty || 0),
          stockQty: Number(m.stockQty || 0),
          minStock: Number(m.minStock || 5),
          batchNumber: m.batchNumber.trim(),
          expiryDate: m.expiryDate,
          manufacturer: m.manufacturer.trim(),
          supplier: m.manufacturer.trim(),
          unit: m.unit.trim() || "unit"
        };
        y && l ? (await l(ne), Y(`${g} "${ne.name}" updated.`)) : s && (await s(ne), Y(`${g} "${ne.name}" added.`)), k(!1);
      } catch (ne) {
        Y(ne?.message || "Unable to save item.");
      } finally {
        H(!1);
      }
    }
  }, q = async (S) => {
    if (S.preventDefault(), !(!p.trim() || !i)) {
      H(!0);
      try {
        const ne = p.split(/\r?\n/).map((Z) => Z.trim()).filter(Boolean).map((Z, X) => {
          const [b, j, ae, R, D] = Z.split(",").map((V) => (V || "").trim());
          return {
            id: `stk_bulk_${Date.now()}_${X}`,
            name: b || `Item ${X + 1}`,
            category: j || "General",
            sellingPrice: Number(ae || 0),
            sellPrice: Number(ae || 0),
            price: Number(ae || 0),
            quantity: Number(R || 10),
            stockQty: Number(R || 10),
            barcode: D || String(Math.floor(1e5 + Math.random() * 899999))
          };
        });
        await i(ne), Y(`Imported ${ne.length} items.`), A(""), M(!1);
      } catch (ne) {
        Y(ne?.message || "Bulk import failed.");
      } finally {
        H(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    E && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: E }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => Y(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ t("div", { style: { display: "flex", gap: 10, flex: "1 1 320px", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ t("div", { style: { position: "relative", flex: "1 1 220px" }, children: [
          /* @__PURE__ */ e(tt, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "var(--muted)" } }),
          /* @__PURE__ */ e(
            "input",
            {
              value: o,
              onChange: (S) => P(S.target.value),
              placeholder: `Search ${g.toLowerCase()}s, barcode, SKU...`,
              className: "dn12-input",
              style: { paddingLeft: 34 }
            }
          )
        ] }),
        /* @__PURE__ */ e("select", { value: v, onChange: (S) => T(S.target.value), className: "dn12-select", style: { width: "auto", minWidth: 140 }, children: z.map((S) => /* @__PURE__ */ e("option", { value: S, children: S === "ALL" ? "All Categories" : S }, S)) })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
        i && /* @__PURE__ */ t("button", { type: "button", onClick: () => M(!0), className: "dn12-btn", children: [
          /* @__PURE__ */ e(Es, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: "Bulk CSV" })
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => ei(
              `${a.toLowerCase()}-inventory.csv`,
              ["Name", "Barcode", "Category", "Price", "Stock", "MinStock", "Batch", "Expiry"],
              se.map((S) => [S.name, S.barcode || "", S.category || "", S.sellingPrice ?? S.sellPrice ?? S.price ?? 0, S.quantity ?? S.stockQty ?? 0, S.minStock ?? 5, S.batchNumber || "", S.expiryDate || ""])
            ),
            className: "dn12-btn",
            children: [
              /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Export" })
            ]
          }
        ),
        /* @__PURE__ */ t("button", { type: "button", onClick: G, className: "dn12-btn dn12-btn-primary", children: [
          /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
          /* @__PURE__ */ t("span", { children: [
            "Add ",
            g
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "dn12-card", children: /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
        /* @__PURE__ */ e("th", { children: g }),
        /* @__PURE__ */ e("th", { children: "Category" }),
        /* @__PURE__ */ e("th", { children: "SKU / Barcode" }),
        a === "PHARMACY" && /* @__PURE__ */ e("th", { children: "Batch / Expiry" }),
        /* @__PURE__ */ e("th", { children: "Sell Price" }),
        /* @__PURE__ */ e("th", { children: "Stock" }),
        /* @__PURE__ */ e("th", { children: "Status" }),
        /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Actions" })
      ] }) }),
      /* @__PURE__ */ e("tbody", { children: se.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ t("td", { colSpan: a === "PHARMACY" ? 8 : 7, style: { textAlign: "center", padding: 28, color: "var(--muted)" }, children: [
        "No ",
        g.toLowerCase(),
        " records match this filter."
      ] }) }) : se.map((S) => {
        const ne = Number(S.quantity ?? S.stockQty ?? S.stock ?? 0), Z = Number(S.minStock ?? 5), X = Fe(S.expiryDate), b = X !== null && X <= 0, j = X !== null && X > 0 && X <= 30;
        return /* @__PURE__ */ t("tr", { className: b ? "dn12-row-expired" : "", children: [
          /* @__PURE__ */ t("td", { children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: S.name }),
            (S.manufacturer || S.supplier) && /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: S.manufacturer || S.supplier })
          ] }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-neutral", children: S.category || "General" }) }),
          /* @__PURE__ */ e("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: S.barcode || S.sku || "—" }),
          a === "PHARMACY" && /* @__PURE__ */ t("td", { children: [
            /* @__PURE__ */ e("div", { style: { fontSize: 12, fontWeight: 600 }, children: S.batchNumber || "—" }),
            /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: b ? "var(--bad)" : j ? "var(--warn)" : "var(--muted)" }, children: S.expiryDate || "No expiry" })
          ] }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600, fontVariantNumeric: "tabular-nums" }, children: ye(S.sellingPrice ?? S.sellPrice ?? S.price ?? 0) }),
          /* @__PURE__ */ t("td", { style: { fontWeight: 600, fontVariantNumeric: "tabular-nums" }, children: [
            ne,
            " ",
            S.unit || ""
          ] }),
          /* @__PURE__ */ e("td", { children: b ? /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-bad", children: "Expired" }) : j ? /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-warn", children: [
            "Expiring (",
            X,
            "d)"
          ] }) : ne <= 0 ? /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-bad", children: "Out of stock" }) : ne <= Z ? /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-warn", children: "Low stock" }) : /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-good", children: "In stock" }) }),
          /* @__PURE__ */ t("td", { style: { textAlign: "right", whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => U(S), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6 }, title: "Edit", children: /* @__PURE__ */ e(_i, { className: "w-3.5 h-3.5" }) }),
            d && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => d(S.id),
                className: "dn12-btn dn12-btn-sm",
                style: { color: "var(--bad)" },
                title: "Delete",
                children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ] }, S.id);
      }) })
    ] }) }) }),
    /* @__PURE__ */ e(Ht, { open: x, title: y ? `Edit ${g}` : `Add ${g}`, onClose: () => k(!1), children: /* @__PURE__ */ t("form", { onSubmit: I, style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ t("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: [
          g,
          " Name *"
        ] }),
        /* @__PURE__ */ e("input", { required: !0, value: m.name, onChange: (S) => _({ ...m, name: S.target.value }), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Category" }),
          /* @__PURE__ */ e("input", { value: m.category, onChange: (S) => _({ ...m, category: S.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Barcode / SKU" }),
          /* @__PURE__ */ e("input", { value: m.barcode, onChange: (S) => _({ ...m, barcode: S.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Sell Price (PKR) *" }),
          /* @__PURE__ */ e("input", { required: !0, type: "number", min: "0", value: m.sellPrice, onChange: (S) => _({ ...m, sellPrice: S.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Purchase Cost (PKR)" }),
          /* @__PURE__ */ e("input", { type: "number", min: "0", value: m.costPrice, onChange: (S) => _({ ...m, costPrice: S.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Stock Qty" }),
          /* @__PURE__ */ e("input", { type: "number", min: "0", value: m.stockQty, onChange: (S) => _({ ...m, stockQty: S.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Min Alert" }),
          /* @__PURE__ */ e("input", { type: "number", min: "0", value: m.minStock, onChange: (S) => _({ ...m, minStock: S.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Unit" }),
          /* @__PURE__ */ e("input", { value: m.unit, onChange: (S) => _({ ...m, unit: S.target.value }), className: "dn12-input" })
        ] })
      ] }),
      a === "PHARMACY" && /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Batch #" }),
          /* @__PURE__ */ e("input", { value: m.batchNumber, onChange: (S) => _({ ...m, batchNumber: S.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Expiry Date" }),
          /* @__PURE__ */ e("input", { type: "date", value: m.expiryDate, onChange: (S) => _({ ...m, expiryDate: S.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Manufacturer" }),
          /* @__PURE__ */ e("input", { value: m.manufacturer, onChange: (S) => _({ ...m, manufacturer: S.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 6 }, children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => k(!1), className: "dn12-btn", children: "Cancel" }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: w, className: "dn12-btn dn12-btn-primary", children: w ? "Saving..." : `Save ${g}` })
      ] })
    ] }) }),
    /* @__PURE__ */ e(Ht, { open: N, title: "Bulk CSV Import (Name, Category, Price, Qty, Barcode)", onClose: () => M(!1), children: /* @__PURE__ */ t("form", { onSubmit: q, style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ e(
        "textarea",
        {
          rows: 7,
          value: p,
          onChange: (S) => A(S.target.value),
          placeholder: `Panadol Extra, Tablets, 45, 120, 8961001
Amoxil 500mg, Capsules, 280, 40, 8961002`,
          className: "dn12-input",
          style: { height: "auto", padding: 12, fontFamily: "monospace", fontSize: 12 }
        }
      ),
      /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => M(!1), className: "dn12-btn", children: "Cancel" }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: w, className: "dn12-btn dn12-btn-primary", children: w ? "Importing..." : "Import Items" })
      ] })
    ] }) })
  ] });
}
function ia({
  tenant: a,
  users: n = [],
  discountRequests: s = [],
  passwordResetRequests: l = [],
  onCreateStaff: d,
  onToggleStaff: i,
  onDeleteStaff: c,
  onRespondDiscountRequest: g,
  onResolvePasswordReset: o
}) {
  const [P, v] = r(""), [T, x] = r(""), [k, N] = r(""), [M, p] = r("123"), [A, y] = r("ALL"), [F, w] = r(!1), [H, E] = r(""), [Y, m] = r(""), _ = String(a?.subdomain || "store").toLowerCase(), z = Array.isArray(a?.branches) ? a.branches : [], se = (n || []).filter((q) => String(q?.role || "").toUpperCase() === "STAFF"), G = (s || []).filter((q) => q?.status === "PENDING"), U = (l || []).filter((q) => q?.status === "PENDING"), I = async (q) => {
    if (q.preventDefault(), m(""), E(""), !(!P.trim() || !T.trim())) {
      w(!0);
      try {
        const S = T.toLowerCase().trim().endsWith(`.${_}`) ? T.toLowerCase().trim() : `${T.toLowerCase().trim().split(".")[0]}.${_}`, ne = z.find((Z) => Z.id === A);
        await d({
          name: P.trim(),
          username: S,
          email: k.trim(),
          password: M || "123",
          branchId: A,
          branchName: ne?.name || "All Branches"
        }), E(`Staff member @${S} created.${k.trim() ? " Welcome email queued." : ""}`), v(""), x(""), N(""), p("123");
      } catch (S) {
        m(S?.message || "Unable to create staff account.");
      } finally {
        w(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    (G.length > 0 || U.length > 0) && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
      G.length > 0 && /* @__PURE__ */ t("div", { className: "dn12-card space-y-3", children: [
        /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 14.5, fontWeight: 700 }, children: [
          "Pending Discount Approvals (",
          G.length,
          ")"
        ] }),
        G.map((q) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 10, borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface-alt)" }, children: [
          /* @__PURE__ */ t("div", { style: { fontSize: 12.5 }, children: [
            /* @__PURE__ */ e("strong", { children: q.cashierName || "Staff" }),
            " requested ",
            q.discountPercent ? `${q.discountPercent}%` : ye(q.amount)
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", gap: 6 }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => g(q.id, "APPROVED"), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: /* @__PURE__ */ e(rt, { className: "w-3.5 h-3.5" }) }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => g(q.id, "REJECTED"), className: "dn12-btn dn12-btn-sm", children: /* @__PURE__ */ e(wt, { className: "w-3.5 h-3.5" }) })
          ] })
        ] }, q.id))
      ] }),
      U.length > 0 && /* @__PURE__ */ t("div", { className: "dn12-card space-y-3", children: [
        /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 14.5, fontWeight: 700 }, children: [
          "Staff Password Reset Requests (",
          U.length,
          ")"
        ] }),
        U.map((q) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 10, borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface-alt)" }, children: [
          /* @__PURE__ */ t("div", { style: { fontSize: 12.5 }, children: [
            /* @__PURE__ */ t("strong", { children: [
              "@",
              q.username
            ] }),
            " requested reset"
          ] }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => o(q.id, { action: "APPROVE", newPassword: "123" }), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "Reset to 123" })
        ] }, q.id))
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
      /* @__PURE__ */ t("div", { className: "dn12-card", children: [
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }, children: [
          /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
            "Team & Frontline Staff (",
            se.length,
            ")"
          ] }),
          /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
            "Admin PIN: ",
            a?.adminPin || "1234"
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("th", { children: "Name" }),
            /* @__PURE__ */ e("th", { children: "Login Username" }),
            /* @__PURE__ */ e("th", { children: "Branch" }),
            /* @__PURE__ */ e("th", { children: "Status" }),
            /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Actions" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { children: se.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No staff users created yet." }) }) : se.map((q) => /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ t("td", { children: [
              /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: q.name }),
              q.email && /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: q.email })
            ] }),
            /* @__PURE__ */ e("td", { style: { fontFamily: "monospace", fontSize: 12.5 }, children: q.username }),
            /* @__PURE__ */ e("td", { children: q.branchName || "All Branches" }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${q.active !== !1 ? "dn12-pill-good" : "dn12-pill-bad"}`, children: q.active !== !1 ? "Active" : "Disabled" }) }),
            /* @__PURE__ */ t("td", { style: { textAlign: "right", whiteSpace: "nowrap" }, children: [
              /* @__PURE__ */ e("button", { type: "button", onClick: () => i(q.id, q.active === !1), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6 }, children: q.active !== !1 ? "Pause" : "Enable" }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => c(q.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
            ] })
          ] }, q.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ t("form", { onSubmit: I, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11 }, children: [
        /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Add Staff Member" }),
        /* @__PURE__ */ t("p", { style: { margin: 0, fontSize: 12, color: "var(--muted)" }, children: [
          "Staff accounts receive simplified POS/Reception access only and automatically enforce your `.",
          _,
          "` login scope."
        ] }),
        Y && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-bad", style: { padding: "7px 11px", borderRadius: 8 }, children: Y }),
        H && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-good", style: { padding: "7px 11px", borderRadius: 8 }, children: H }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Full Name *" }),
          /* @__PURE__ */ e("input", { required: !0, value: P, onChange: (q) => v(q.target.value), placeholder: "e.g. Ayesha Khan", className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: [
            "Username (auto-suffixed .",
            _,
            ") *"
          ] }),
          /* @__PURE__ */ e("input", { required: !0, value: T, onChange: (q) => x(q.target.value), placeholder: `cashier1.${_}`, className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Staff Email (optional invite email)" }),
          /* @__PURE__ */ e("input", { type: "email", value: k, onChange: (q) => N(q.target.value), placeholder: "staff@company.com", className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Initial Password" }),
            /* @__PURE__ */ e("input", { required: !0, value: M, onChange: (q) => p(q.target.value), className: "dn12-input" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Branch" }),
            /* @__PURE__ */ t("select", { value: A, onChange: (q) => y(q.target.value), className: "dn12-select", children: [
              /* @__PURE__ */ e("option", { value: "ALL", children: "All Branches" }),
              z.map((q) => /* @__PURE__ */ e("option", { value: q.id, children: q.name }, q.id))
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: F, className: "dn12-btn dn12-btn-primary", style: { marginTop: 4 }, children: [
          /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
          /* @__PURE__ */ e("span", { children: F ? "Creating..." : "Create Staff Account" })
        ] })
      ] })
    ] })
  ] });
}
function Ct({
  title: a = "Sales & Financial Reports",
  sales: n = [],
  closedShifts: s = [],
  onOpenReceiptModal: l,
  onAdminRefundSale: d,
  onDeleteSale: i,
  returnsOnly: c = !1
}) {
  const [g, o] = r(""), [P, v] = r("ALL"), T = Ne(() => {
    const N = g.trim().toLowerCase();
    return (n || []).filter((M) => !(c && !M?.refunded && !M?.isRefund || P !== "ALL" && !String(M?.paymentMethod || "CASH").toUpperCase().includes(P) || N && !`${M.invoiceNumber || ""} ${M.patientName || ""} ${M.customerName || ""} ${M.cashierName || ""}`.toLowerCase().includes(N)));
  }, [n, g, P, c]), x = T.reduce((N, M) => N + (M?.refunded ? 0 : Number(M?.amountPaidToday ?? M?.netTotal ?? 0)), 0), k = (n || []).filter((N) => N?.refunded).length;
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ t("div", { style: { display: "flex", gap: 10, flex: "1 1 320px", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ e("input", { value: g, onChange: (N) => o(N.target.value), placeholder: "Search invoice #, customer, cashier...", className: "dn12-input", style: { maxWidth: 280 } }),
        /* @__PURE__ */ t("select", { value: P, onChange: (N) => v(N.target.value), className: "dn12-select", style: { width: "auto", minWidth: 130 }, children: [
          /* @__PURE__ */ e("option", { value: "ALL", children: "All Methods" }),
          /* @__PURE__ */ e("option", { value: "CASH", children: "Cash" }),
          /* @__PURE__ */ e("option", { value: "CARD", children: "Card" }),
          /* @__PURE__ */ e("option", { value: "BANK", children: "Bank Transfer" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
        /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
          T.length,
          " invoices · ",
          ye(x)
        ] }),
        /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-neutral", children: [
          k,
          " refunds"
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => ei(
              "sales-report.csv",
              ["Invoice", "Date", "Customer", "Cashier", "Method", "Total", "Paid", "Status"],
              T.map((N) => [N.invoiceNumber || N.id, N.timestamp || N.createdAt || "", N.patientName || N.customerName || "Walk-in", N.cashierName || "Staff", N.paymentMethod || "CASH", N.netTotal || 0, N.amountPaidToday ?? N.netTotal ?? 0, N.refunded ? "REFUNDED" : "PAID"])
            ),
            className: "dn12-btn",
            children: [
              /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "CSV" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 15, fontWeight: 700 }, children: a }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Invoice" }),
          /* @__PURE__ */ e("th", { children: "Customer / Guest" }),
          /* @__PURE__ */ e("th", { children: "Cashier" }),
          /* @__PURE__ */ e("th", { children: "Method" }),
          /* @__PURE__ */ e("th", { children: "Total" }),
          /* @__PURE__ */ e("th", { children: "Status" }),
          /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Actions" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: T.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 7, style: { textAlign: "center", padding: 26, color: "var(--muted)" }, children: "No transactions found." }) }) : T.slice(0, 80).map((N) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ t("td", { children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: N.invoiceNumber || N.id }),
            /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: String(N.timestamp || N.createdAt || "").slice(0, 16).replace("T", " ") })
          ] }),
          /* @__PURE__ */ e("td", { children: N.patientName || N.customerName || "Walk-in Guest" }),
          /* @__PURE__ */ e("td", { children: N.cashierName || "Staff" }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-neutral", children: N.paymentMethod || "CASH" }) }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600, fontVariantNumeric: "tabular-nums" }, children: ye(N.netTotal ?? N.amountPaidToday ?? 0) }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${N.refunded ? "dn12-pill-bad" : "dn12-pill-good"}`, children: N.refunded ? "Refunded" : "Completed" }) }),
          /* @__PURE__ */ t("td", { style: { textAlign: "right", whiteSpace: "nowrap" }, children: [
            l && /* @__PURE__ */ e("button", { type: "button", onClick: () => l(N), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6 }, title: "Print Receipt", children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) }),
            d && !N.refunded && /* @__PURE__ */ e("button", { type: "button", onClick: () => d(N.id), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6, color: "var(--warn)" }, title: "Refund Invoice", children: /* @__PURE__ */ e(Qt, { className: "w-3.5 h-3.5" }) }),
            i && /* @__PURE__ */ e("button", { type: "button", onClick: () => i(N.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, title: "Delete Record", children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
          ] })
        ] }, N.id)) })
      ] }) })
    ] }),
    s && s.length > 0 && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 15, fontWeight: 700 }, children: [
        "Shift Reconciliation Log (",
        s.length,
        ")"
      ] }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Closed By" }),
          /* @__PURE__ */ e("th", { children: "Closed At" }),
          /* @__PURE__ */ e("th", { children: "Expected Cash" }),
          /* @__PURE__ */ e("th", { children: "Counted Cash" }),
          /* @__PURE__ */ e("th", { children: "Difference" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: s.slice(0, 20).map((N) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: N.closedByName || N.openedByName || "Cashier" }),
          /* @__PURE__ */ e("td", { style: { fontSize: 12, color: "var(--muted)" }, children: String(N.closedAt || "").slice(0, 16).replace("T", " ") }),
          /* @__PURE__ */ e("td", { children: ye(N.expectedCashInDrawer ?? N.expectedCash ?? 0) }),
          /* @__PURE__ */ e("td", { children: ye(N.actualCashCounted ?? 0) }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${Number(N.difference || 0) === 0 ? "dn12-pill-good" : "dn12-pill-warn"}`, children: ye(N.difference || 0) }) })
        ] }, N.id)) })
      ] }) })
    ] })
  ] });
}
function yr({ tenant: a, onUpdateSettings: n }) {
  const [s, l] = r(a?.name || ""), [d, i] = r(a?.phone || ""), [c, g] = r(a?.address || ""), [o, P] = r(a?.receiptFooter || "Thank you for your visit!"), [v, T] = r(a?.adminPin || "1234"), [x, k] = r(""), [N, M] = r(""), [p, A] = r(!1), [y, F] = r(""), w = Array.isArray(a?.branches) ? a.branches : [], H = async (m) => {
    m.preventDefault(), A(!0), F("");
    try {
      await n({ name: s.trim(), phone: d.trim(), address: c.trim(), receiptFooter: o.trim(), adminPin: v.trim() || "1234" }), F("Workspace settings saved.");
    } finally {
      A(!1);
    }
  }, E = async (m) => {
    if (m.preventDefault(), !x.trim()) return;
    const _ = [...w, { id: `branch_${Date.now()}`, name: x.trim(), phone: N.trim(), isDefault: w.length === 0 }];
    await n({ branches: _ }), k(""), M(""), F("Branch added.");
  }, Y = async (m) => {
    const _ = w.filter((z) => z.id !== m);
    await n({ branches: _ }), F("Branch removed.");
  };
  return /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
    /* @__PURE__ */ t("form", { onSubmit: H, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11 }, children: [
      /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Workspace & Receipt Settings" }),
      y && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-good", style: { padding: "7px 11px", borderRadius: 8 }, children: y }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Business Name" }),
        /* @__PURE__ */ e("input", { value: s, onChange: (m) => l(m.target.value), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Phone" }),
          /* @__PURE__ */ e("input", { value: d, onChange: (m) => i(m.target.value), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Admin Override PIN" }),
          /* @__PURE__ */ e("input", { value: v, onChange: (m) => T(m.target.value), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Address" }),
        /* @__PURE__ */ e("input", { value: c, onChange: (m) => g(m.target.value), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Receipt Footer Note" }),
        /* @__PURE__ */ e("input", { value: o, onChange: (m) => P(m.target.value), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ e("button", { type: "submit", disabled: p, className: "dn12-btn dn12-btn-primary", children: p ? "Saving..." : "Save Settings" })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
        "Branches & Outlets (",
        w.length || 1,
        ")"
      ] }),
      /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: (w.length > 0 ? w : [{ id: "branch_main", name: "Main Branch", isDefault: !0 }]).map((m) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 10, borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface-alt)" }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: m.name }),
          /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: m.phone || "Primary outlet" })
        ] }),
        w.length > 0 && /* @__PURE__ */ e("button", { type: "button", onClick: () => Y(m.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
      ] }, m.id)) }),
      /* @__PURE__ */ t("form", { onSubmit: E, style: { display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8, marginTop: 4 }, children: [
        /* @__PURE__ */ e("input", { value: x, onChange: (m) => k(m.target.value), placeholder: "New branch name", className: "dn12-input" }),
        /* @__PURE__ */ e("input", { value: N, onChange: (m) => M(m.target.value), placeholder: "Phone (optional)", className: "dn12-input" }),
        /* @__PURE__ */ t("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: [
          /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
          " Add"
        ] })
      ] })
    ] })
  ] });
}
const fr = Array.from({ length: 10 }, (a, n) => ({
  id: `T${String(n + 1).padStart(2, "0")}`,
  seats: n % 3 === 0 ? 6 : 4,
  status: "AVAILABLE"
}));
function va({
  tenant: a,
  currentUser: n,
  activeRole: s,
  canViewClinicAdmin: l,
  canViewSuperAdmin: d,
  onSwitchRole: i,
  inventory: c = [],
  sales: g = [],
  parkedSales: o = [],
  onCheckoutSale: P,
  onParkCart: v,
  onUnparkCart: T,
  onOpenReceiptModal: x,
  onRequestRemoteDiscount: k,
  onVerifyPinDiscount: N,
  isOnline: M,
  offlineQueueCount: p,
  onSyncOffline: A,
  onOpenScannerModal: y,
  onOpenProfileModal: F,
  onOpenInstallModal: w,
  onLogout: H,
  theme: E,
  onToggleTheme: Y,
  embedded: m = !1,
  initialNav: _ = "terminal"
}) {
  const [z, se] = r(_), [G, U] = r("DINE_IN"), [I, q] = r("T01"), [S, ne] = r("ALL"), [Z, X] = r(""), [b, j] = r([]), [ae, R] = r("CASH"), [D, V] = r(0), [ee, Q] = r(!1), [ve, be] = r(""), [ie, oe] = r("10"), [he, re] = r(!1), [ge, h] = r(""), [u, f] = r(() => {
    try {
      return JSON.parse(localStorage.getItem(`dn_kots_${a?.subdomain || "store"}`) || "[]");
    } catch {
      return [];
    }
  }), L = nt(null), ce = Array.isArray(a?.tables) && a.tables.length > 0 ? a.tables : fr;
  Se(() => {
    const $ = (C) => {
      C.key === "F6" ? (C.preventDefault(), _e()) : C.key === "F2" && (C.preventDefault(), L.current?.focus());
    };
    return window.addEventListener("keydown", $), () => window.removeEventListener("keydown", $);
  });
  const Ae = Ne(() => {
    const $ = /* @__PURE__ */ new Set(["ALL"]);
    return (c || []).forEach((C) => {
      C?.category && $.add(String(C.category));
    }), Array.from($);
  }, [c]), B = Ne(() => {
    const $ = Z.trim().toLowerCase();
    return (c || []).filter((C) => !(S !== "ALL" && String(C.category || "") !== S || $ && !`${C.name || ""} ${C.category || ""}`.toLowerCase().includes($)));
  }, [c, S, Z]), le = ($) => {
    const C = Number($.sellingPrice ?? $.sellPrice ?? $.price ?? 0);
    j((te) => {
      const xe = te.findIndex((Le) => Le.id === $.id);
      return xe > -1 ? te.map((Le, ue) => ue === xe ? { ...Le, qty: Le.qty + 1 } : Le) : [...te, { id: $.id, name: $.name, price: C, unitPrice: C, qty: 1 }];
    });
  }, fe = b.reduce(($, C) => $ + Number(C.price || 0) * Number(C.qty || 1), 0), K = Math.max(0, fe - Number(D || 0)), Re = ($) => {
    f($);
    try {
      localStorage.setItem(`dn_kots_${a?.subdomain || "store"}`, JSON.stringify($.slice(0, 80)));
    } catch {
    }
  }, J = () => {
    if (b.length === 0) return;
    const $ = {
      id: `KOT-${Date.now().toString().slice(-4)}`,
      table: G === "DINE_IN" ? I : G,
      items: b.map((C) => ({ name: C.name, qty: C.qty })),
      cashier: n?.name || "Staff",
      status: "PREPARING",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    Re([$, ...u]), h(`Kitchen ticket ${$.id} sent (${$.table}).`);
  }, _e = async () => {
    b.length !== 0 && (v && await v({ items: b, table: I, orderType: G, note: `${G} ${I}` }), j([]), V(0), h("Order held cleanly (F6)."));
  }, ze = async () => {
    if (!(b.length === 0 || !P)) {
      re(!0), h("");
      try {
        const $ = await P({
          items: b,
          discountAmount: Number(D || 0),
          paymentMethod: ae,
          amountPaidToday: K,
          customerName: G === "DINE_IN" ? `Table ${I}` : G,
          orderType: G,
          tableNumber: I
        });
        j([]), V(0), h("Order settled and receipt ready."), $?.sale && x && x($.sale);
      } catch ($) {
        h($?.message || "Unable to settle order.");
      } finally {
        re(!1);
      }
    }
  }, We = async ($) => {
    $.preventDefault();
    const C = Math.min(80, Math.max(0, Number(ie || 0)));
    if (N)
      try {
        await N({ pin: ve, discountPercent: C }), V(Math.round(fe * C / 100)), Q(!1), be(""), h(`Applied ${C}% manager discount.`);
      } catch (te) {
        h(te?.message || "Invalid manager PIN.");
      }
  }, je = [
    {
      items: [
        { id: "terminal", label: "Order terminal", icon: Lt },
        { id: "tables", label: "Tables", icon: pa },
        { id: "active", label: "Active orders", icon: ft, badge: u.filter(($) => $.status !== "SERVED").length || void 0 },
        { id: "kot", label: "Kitchen tickets", icon: ln },
        { id: "receipts", label: "Receipts", icon: Je },
        { id: "held", label: "Held bills", icon: wa, badge: o.length || void 0 }
      ]
    }
  ], De = /* @__PURE__ */ t(Ie, { children: [
    ge && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: ge }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => h(""), className: "dn12-btn dn12-btn-sm", children: "Close" })
    ] }),
    z === "terminal" && /* @__PURE__ */ t("div", { className: "dn12-pos-grid", children: [
      /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6 }, children: [["DINE_IN", "Dine-in"], ["TAKEAWAY", "Takeaway"], ["DELIVERY", "Delivery"]].map(([$, C]) => /* @__PURE__ */ e("button", { type: "button", onClick: () => U($), className: `dn12-btn dn12-btn-sm ${G === $ ? "dn12-btn-primary" : ""}`, children: C }, $)) }),
            /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-accent", children: G === "DINE_IN" ? `Selected: ${I}` : G })
          ] }),
          G === "DINE_IN" && /* @__PURE__ */ e("div", { className: "dn12-floor-grid", children: ce.map(($) => {
            const C = u.find((te) => te.table === $.id && te.status !== "SERVED");
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => q($.id),
                className: `dn12-table-tile ${I === $.id ? "dn12-table-active" : ""}`,
                children: [
                  /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
                    /* @__PURE__ */ e("strong", { style: { fontSize: 13 }, children: $.id }),
                    /* @__PURE__ */ e("span", { className: `dn12-dot ${C ? "dn12-dot-warn" : "dn12-dot-good"}` })
                  ] }),
                  /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)", marginTop: 3 }, children: C ? "Occupied" : `${$.seats || 4} seats` })
                ]
              },
              $.id
            );
          }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
            /* @__PURE__ */ t("div", { style: { position: "relative", flex: "1 1 220px" }, children: [
              /* @__PURE__ */ e(tt, { className: "w-4 h-4", style: { position: "absolute", left: 10, top: 10, color: "var(--muted)" } }),
              /* @__PURE__ */ e("input", { ref: L, value: Z, onChange: ($) => X($.target.value), placeholder: "Search menu items (F2)...", className: "dn12-input", style: { paddingLeft: 32 } })
            ] }),
            /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ae.slice(0, 6).map(($) => /* @__PURE__ */ e("button", { type: "button", onClick: () => ne($), className: `dn12-btn dn12-btn-sm ${S === $ ? "dn12-btn-primary" : ""}`, children: $ === "ALL" ? "All Menu" : $ }, $)) })
          ] }),
          /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(165px, 1fr))", gap: 10 }, children: B.length === 0 ? /* @__PURE__ */ e("div", { style: { gridColumn: "1 / -1", textAlign: "center", padding: 26, color: "var(--muted)", fontSize: 13 }, children: "No menu items added yet. Admin can add dishes in Menu & modifiers." }) : B.map(($) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => le($),
              className: "dn12-table-tile",
              style: { display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 84 },
              children: [
                /* @__PURE__ */ t("div", { children: [
                  /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13, color: "var(--ink)" }, children: $.name }),
                  /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: $.category || "Menu" })
                ] }),
                /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 13.5, color: "var(--accent)", marginTop: 8 }, children: ye($.sellingPrice ?? $.sellPrice ?? $.price ?? 0) })
              ]
            },
            $.id
          )) })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-cart", children: [
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "Current Order" }),
            /* @__PURE__ */ e("div", { style: { fontSize: 12, color: "var(--muted)" }, children: G === "DINE_IN" ? `Table ${I}` : G })
          ] }),
          /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
            b.reduce(($, C) => $ + C.qty, 0),
            " items"
          ] })
        ] }),
        /* @__PURE__ */ e("div", { style: { maxHeight: 270, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }, children: b.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", fontSize: 12.5, color: "var(--muted)", border: "1px dashed var(--border)", borderRadius: 10 }, children: "Tap dishes on the left to build this table order." }) : b.map(($) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, paddingBottom: 8, borderBottom: "1px solid var(--border-soft)" }, children: [
          /* @__PURE__ */ t("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: $.name }),
            /* @__PURE__ */ t("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: [
              ye($.price),
              " each"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 5 }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => j((C) => C.map((te) => te.id === $.id ? { ...te, qty: te.qty - 1 } : te).filter((te) => te.qty > 0)), className: "dn12-icon-btn", style: { width: 26, height: 26 }, children: /* @__PURE__ */ e(Pa, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ e("strong", { style: { minWidth: 20, textAlign: "center", fontSize: 12.5 }, children: $.qty }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => j((C) => C.map((te) => te.id === $.id ? { ...te, qty: te.qty + 1 } : te)), className: "dn12-icon-btn", style: { width: 26, height: 26 }, children: /* @__PURE__ */ e($e, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => j((C) => C.filter((te) => te.id !== $.id)), className: "dn12-icon-btn", style: { width: 26, height: 26, color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3 h-3" }) })
          ] })
        ] }, $.id)) }),
        /* @__PURE__ */ t("div", { style: { borderTop: "1px solid var(--border)", paddingTop: 10, display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("span", { children: "Subtotal" }),
            /* @__PURE__ */ e("strong", { children: ye(fe) })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("span", { children: "Discount" }),
            /* @__PURE__ */ t("strong", { children: [
              "-",
              ye(D)
            ] })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 16, paddingTop: 4 }, children: [
            /* @__PURE__ */ e("strong", { children: "Total Payable" }),
            /* @__PURE__ */ e("strong", { style: { color: "var(--accent)" }, children: ye(K) })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }, children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: _e, disabled: b.length === 0, className: "dn12-btn dn12-btn-sm", children: "Hold bill · F6" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: J, disabled: b.length === 0, className: "dn12-btn dn12-btn-sm", children: "Send KOT" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => Q(!0), disabled: b.length === 0, className: "dn12-btn dn12-btn-sm", children: "Discount" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            j([]), V(0);
          }, disabled: b.length === 0, className: "dn12-btn dn12-btn-sm", children: "Clear bill" })
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }, children: ["CASH", "CARD", "BANK"].map(($) => /* @__PURE__ */ e("button", { type: "button", onClick: () => R($), className: `dn12-btn dn12-btn-sm ${ae === $ ? "dn12-btn-primary" : ""}`, children: $ }, $)) }),
        /* @__PURE__ */ t("button", { type: "button", onClick: ze, disabled: he || b.length === 0, className: "dn12-btn dn12-btn-primary", style: { height: 42, fontSize: 14 }, children: [
          /* @__PURE__ */ e(Ue, { className: "w-4 h-4" }),
          /* @__PURE__ */ e("span", { children: he ? "Settling..." : `Settle bill · ${ye(K)}` })
        ] })
      ] })
    ] }),
    z === "tables" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: "Dining Floor Tables" }),
      /* @__PURE__ */ e("div", { className: "dn12-floor-grid", children: ce.map(($) => {
        const C = u.find((te) => te.table === $.id && te.status !== "SERVED");
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => {
              q($.id), U("DINE_IN"), se("terminal");
            },
            className: "dn12-table-tile",
            children: [
              /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 6 }, children: [
                /* @__PURE__ */ e("strong", { children: $.id }),
                /* @__PURE__ */ e("span", { className: `dn12-pill ${C ? "dn12-pill-warn" : "dn12-pill-good"}`, children: C ? "Occupied" : "Available" })
              ] }),
              /* @__PURE__ */ t("div", { style: { fontSize: 12, color: "var(--muted)" }, children: [
                $.seats || 4,
                " seats · Tap to open order"
              ] })
            ]
          },
          $.id
        );
      }) })
    ] }),
    (z === "active" || z === "kot") && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: "Kitchen Order Tickets (KOT)" }),
      u.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", color: "var(--muted)" }, children: "No kitchen tickets sent in this session yet." }) : /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }, children: u.map(($) => /* @__PURE__ */ t("div", { className: "dn12-card", style: { padding: 14, background: "var(--surface-alt)" }, children: [
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 8 }, children: [
          /* @__PURE__ */ t("strong", { children: [
            $.id,
            " · ",
            $.table
          ] }),
          /* @__PURE__ */ e("span", { className: `dn12-pill ${$.status === "SERVED" ? "dn12-pill-good" : "dn12-pill-warn"}`, children: $.status })
        ] }),
        /* @__PURE__ */ e("ul", { style: { margin: "0 0 10px 0", paddingLeft: 16, fontSize: 12.5 }, children: ($.items || []).map((C, te) => /* @__PURE__ */ t("li", { children: [
          C.qty,
          "x ",
          C.name
        ] }, te)) }),
        $.status !== "SERVED" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => Re(u.map((C) => C.id === $.id ? { ...C, status: "SERVED" } : C)),
            className: "dn12-btn dn12-btn-sm dn12-btn-primary",
            style: { width: "100%" },
            children: "Mark Ready / Served"
          }
        )
      ] }, $.id)) })
    ] }),
    z === "receipts" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: "Recent Receipts" }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Invoice" }),
          /* @__PURE__ */ e("th", { children: "Order / Table" }),
          /* @__PURE__ */ e("th", { children: "Method" }),
          /* @__PURE__ */ e("th", { children: "Total" }),
          /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Print" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: (g || []).slice(0, 30).map(($) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: $.invoiceNumber || $.id }),
          /* @__PURE__ */ e("td", { children: $.customerName || $.patientName || "Guest" }),
          /* @__PURE__ */ e("td", { children: $.paymentMethod || "CASH" }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye($.netTotal || 0) }),
          /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: x && /* @__PURE__ */ e("button", { type: "button", onClick: () => x($), className: "dn12-btn dn12-btn-sm", children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) }) })
        ] }, $.id)) })
      ] }) })
    ] }),
    z === "held" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: [
        "Held Bills (",
        o.length,
        ")"
      ] }),
      o.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", color: "var(--muted)" }, children: "No held orders. Press F6 in the terminal to hold an active bill." }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: o.map(($) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, borderRadius: 10, border: "1px solid var(--border)" }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("strong", { children: $.note || $.table || "Held Order" }),
          /* @__PURE__ */ t("div", { style: { fontSize: 12, color: "var(--muted)" }, children: [
            ($.items || []).length,
            " items"
          ] })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: async () => {
              T && await T($.id), j($.items || []), se("terminal");
            },
            className: "dn12-btn dn12-btn-sm dn12-btn-primary",
            children: "Resume Order"
          }
        )
      ] }, $.id)) })
    ] }),
    /* @__PURE__ */ e(Ht, { open: ee, title: "Manager PIN Discount Authorization", onClose: () => Q(!1), children: /* @__PURE__ */ t("form", { onSubmit: We, style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Discount %" }),
        /* @__PURE__ */ e("input", { type: "number", min: "1", max: "80", value: ie, onChange: ($) => oe($.target.value), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Admin PIN" }),
        /* @__PURE__ */ e("input", { type: "password", value: ve, onChange: ($) => be($.target.value), placeholder: "Enter Admin PIN", className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
        k && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: async () => {
              await k({ discountPercent: Number(ie || 10), cashierName: n?.name || "Staff" }), Q(!1), h("Remote discount request sent to Manager.");
            },
            className: "dn12-btn",
            children: "Request Approval"
          }
        ),
        /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Verify PIN & Apply" })
      ] })
    ] }) })
  ] });
  if (m) return De;
  const Oe = je[0].items.find(($) => $.id === z);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-restaurant",
      isStaffShell: !0,
      brandTitle: a?.name || "Restaurant POS",
      brandSub: "Order Terminal",
      brandMark: "R",
      navGroups: je,
      activeNav: z,
      onSelectNav: se,
      breadcrumbRoot: "Restaurant POS",
      activeNavLabel: Oe?.label || "Order terminal",
      roleLabel: "Cashier / Server",
      currentUser: n,
      tenant: a,
      activeRole: s,
      canViewClinicAdmin: l,
      canViewSuperAdmin: d,
      onSwitchRole: i,
      isOnline: M,
      offlineQueueCount: p,
      onSyncOffline: A,
      onOpenScannerModal: y,
      onOpenProfileModal: F,
      onOpenInstallModal: w,
      onLogout: H,
      theme: E,
      onToggleTheme: Y,
      quickSearchItems: je[0].items.map(($) => ({ label: $.label, group: "Staff", onRun: () => se($.id) })),
      children: [
        /* @__PURE__ */ e("div", { className: "dn12-page-head", children: /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: Oe?.label || "Order terminal" }),
          /* @__PURE__ */ e("p", { className: "dn12-page-sub", children: "Fast table & takeaway ordering with kitchen tickets and F6 hold bill." })
        ] }) }),
        De
      ]
    }
  );
}
function vr(a) {
  const {
    tenant: n,
    currentUser: s,
    activeRole: l,
    canViewClinicAdmin: d,
    canViewSuperAdmin: i,
    onSwitchRole: c,
    inventory: g = [],
    sales: o = [],
    users: P = [],
    closedShifts: v = [],
    discountRequests: T = [],
    passwordResetRequests: x = [],
    onAddStock: k,
    onUpdateStock: N,
    onDeleteStock: M,
    onBulkAddProducts: p,
    onCreateStaff: A,
    onToggleStaff: y,
    onDeleteStaff: F,
    onRespondDiscountRequest: w,
    onResolvePasswordReset: H,
    onAdminRefundSale: E,
    onDeleteSale: Y,
    onUpdateSettings: m,
    onOpenReceiptModal: _,
    onOpenScannerModal: z,
    isOnline: se,
    offlineQueueCount: G,
    onSyncOffline: U,
    onOpenProfileModal: I,
    onOpenInstallModal: q,
    onLogout: S,
    theme: ne,
    onToggleTheme: Z
  } = a, [X, b] = r("overview"), [j, ae] = r(""), [R, D] = r("4"), [V, ee] = r(""), [Q, ve] = r(""), be = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), ie = (o || []).filter((K) => !K.refunded && String(K.timestamp || K.createdAt || "").startsWith(be)), oe = ie.reduce((K, Re) => K + Number(Re.netTotal ?? Re.amountPaidToday ?? 0), 0), he = ie.length > 0 ? Math.round(oe / ie.length) : 0, re = (g || []).filter((K) => Number(K.quantity ?? K.stockQty ?? 0) <= Number(K.minStock ?? 5)), ge = Array.isArray(n?.tables) && n.tables.length > 0 ? n.tables : Array.from({ length: 10 }, (K, Re) => ({ id: `T${String(Re + 1).padStart(2, "0")}`, seats: Re % 3 === 0 ? 6 : 4 })), h = Ne(() => Array.isArray(n?.expenses) ? n.expenses : [], [n]), u = Ne(() => na(o, [], 25e3), [o]), f = Ne(() => sa(o, ["#b95031", "#e87d55", "#f3b29a"]), [o]), L = async (K) => {
    if (K.preventDefault(), !j.trim() || !m) return;
    const Re = [...ge, { id: j.trim().toUpperCase(), seats: Number(R || 4) }];
    await m({ tables: Re }), ae("");
  }, ce = async (K) => {
    m && await m({ tables: ge.filter((Re) => Re.id !== K) });
  }, Ae = async (K) => {
    if (K.preventDefault(), !V.trim() || !Q || !m) return;
    const Re = [{ id: `exp_${Date.now()}`, title: V.trim(), amount: Number(Q), date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) }, ...h];
    await m({ expenses: Re.slice(0, 100) }), ee(""), ve("");
  }, B = [
    {
      label: "Operations",
      items: [
        { id: "overview", label: "Overview", icon: ct },
        { id: "pos", label: "Live POS", icon: Lt },
        { id: "tables", label: "Tables & floor", icon: pa },
        { id: "orders", label: "Orders", icon: ft },
        { id: "kds", label: "Kitchen display", icon: ln }
      ]
    },
    {
      label: "Menu & Finance",
      items: [
        { id: "menu", label: "Menu & modifiers", icon: ma },
        { id: "ingredients", label: "Ingredients & stock", icon: Na, badge: re.length || void 0 },
        { id: "expenses", label: "Expenses", icon: Ws },
        { id: "staff", label: "Staff & shifts", icon: Xe },
        { id: "reports", label: "Reports", icon: Ye }
      ]
    }
  ], le = B.flatMap((K) => K.items), fe = le.find((K) => K.id === X);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-restaurant",
      brandTitle: n?.name || "Restaurant POS",
      brandSub: "Business Admin",
      brandMark: "RP",
      navGroups: B,
      activeNav: X,
      onSelectNav: b,
      breadcrumbRoot: "Restaurant POS",
      activeNavLabel: fe?.label || "Overview",
      roleLabel: "Business Admin",
      currentUser: s,
      tenant: n,
      activeRole: l,
      canViewClinicAdmin: d,
      canViewSuperAdmin: i,
      onSwitchRole: c,
      branches: n?.branches || [],
      isOnline: se,
      offlineQueueCount: G,
      onSyncOffline: U,
      discountRequests: T,
      passwordResetRequests: x,
      onOpenScannerModal: z,
      onOpenProfileModal: I,
      onOpenInstallModal: q,
      onLogout: S,
      theme: ne,
      onToggleTheme: Z,
      quickSearchItems: le.map((K) => ({ label: K.label, group: "Restaurant Admin", onRun: () => b(K.id) })),
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-page-head", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: fe?.label || "Restaurant Overview" }),
            /* @__PURE__ */ t("p", { className: "dn12-page-sub", children: [
              n?.name || "Restaurant",
              " · Dining floor, live kitchen orders, menu & profit visibility."
            ] })
          ] }),
          X === "overview" && /* @__PURE__ */ t("button", { type: "button", onClick: () => b("pos"), className: "dn12-btn dn12-btn-primary", children: [
            /* @__PURE__ */ e(Lt, { className: "w-4 h-4" }),
            /* @__PURE__ */ e("span", { children: "Open Live POS" })
          ] })
        ] }),
        X === "overview" && /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-kpi-grid", children: [
            /* @__PURE__ */ e(Te, { label: "Today revenue", value: et(oe), sub: `${ie.length} settled orders today`, icon: Ye }),
            /* @__PURE__ */ e(Te, { label: "Active floor tables", value: ge.length, sub: "Configured dining seats", icon: pa, onClick: () => b("tables") }),
            /* @__PURE__ */ e(Te, { label: "Menu items", value: (g || []).length, sub: `${re.length} low-stock alert(s)`, icon: ma, onClick: () => b("menu") }),
            /* @__PURE__ */ e(Te, { label: "Average order", value: ye(he), sub: `${(o || []).length} total invoices`, icon: ft, onClick: () => b("orders") })
          ] }),
          re.length > 0 && /* @__PURE__ */ e(
            aa,
            {
              tone: "warn",
              title: `${re.length} kitchen ingredient(s) below minimum stock`,
              description: re.slice(0, 3).map((K) => `${K.name} (${K.quantity ?? K.stockQty ?? 0})`).join(", "),
              action: /* @__PURE__ */ e("button", { type: "button", onClick: () => b("ingredients"), className: "dn12-btn dn12-btn-sm", children: "Review stock" })
            }
          ),
          /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
            /* @__PURE__ */ e(ea, { title: "7-Day Sales vs Target", subtitle: "Settled restaurant receipts (PKR)", series: u, primaryLabel: "Actual sales", secondaryLabel: "Daily target" }),
            /* @__PURE__ */ e(ta, { title: "Payment Mix", subtitle: "Collected channel breakdown", centerValue: et(f.total), centerLabel: "Collected", segments: f.segments })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }, children: [
              /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Recent Restaurant Orders" }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => b("orders"), className: "dn12-btn dn12-btn-sm", children: "View all orders" })
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "Invoice" }),
                /* @__PURE__ */ e("th", { children: "Table / Guest" }),
                /* @__PURE__ */ e("th", { children: "Method" }),
                /* @__PURE__ */ e("th", { children: "Total" }),
                /* @__PURE__ */ e("th", { children: "Status" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: (o || []).length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No orders settled yet. Open Live POS to take your first order." }) }) : (o || []).slice(0, 6).map((K) => /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: K.invoiceNumber || K.id }),
                /* @__PURE__ */ e("td", { children: K.customerName || K.tableNumber || "Dine-in" }),
                /* @__PURE__ */ e("td", { children: K.paymentMethod || "CASH" }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(K.netTotal || 0) }),
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${K.refunded ? "dn12-pill-bad" : "dn12-pill-good"}`, children: K.refunded ? "Refunded" : "Paid" }) })
              ] }, K.id)) })
            ] }) })
          ] })
        ] }),
        X === "pos" && /* @__PURE__ */ e(va, { ...a, embedded: !0, initialNav: "terminal" }),
        X === "kds" && /* @__PURE__ */ e(va, { ...a, embedded: !0, initialNav: "kot" }),
        X === "tables" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Floor Plan Tables (",
              ge.length,
              ")"
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-floor-grid", children: ge.map((K) => /* @__PURE__ */ t("div", { className: "dn12-table-tile", style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("strong", { children: K.id }),
                /* @__PURE__ */ t("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: [
                  K.seats || 4,
                  " seats"
                ] })
              ] }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => ce(K.id), className: "dn12-icon-btn", style: { width: 28, height: 28, color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
            ] }, K.id)) })
          ] }),
          /* @__PURE__ */ t("form", { onSubmit: L, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Add Dining Table" }),
            /* @__PURE__ */ e("input", { required: !0, value: j, onChange: (K) => ae(K.target.value), placeholder: "Table code (e.g. T11 or VIP-1)", className: "dn12-input" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", max: "30", value: R, onChange: (K) => D(K.target.value), placeholder: "Seats", className: "dn12-input" }),
            /* @__PURE__ */ t("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: [
              /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
              " Save Table"
            ] })
          ] })
        ] }),
        (X === "menu" || X === "ingredients") && /* @__PURE__ */ e(
          La,
          {
            sector: "RESTAURANT",
            inventory: g,
            onAddStock: k,
            onUpdateStock: N,
            onDeleteStock: M,
            onBulkAddProducts: p,
            itemLabel: X === "menu" ? "Menu Item" : "Ingredient"
          }
        ),
        (X === "orders" || X === "reports") && /* @__PURE__ */ e(
          Ct,
          {
            title: X === "orders" ? "Order History & Invoices" : "Restaurant Financial Summary",
            sales: o,
            closedShifts: v,
            onOpenReceiptModal: _,
            onAdminRefundSale: E,
            onDeleteSale: Y
          }
        ),
        X === "expenses" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("form", { onSubmit: Ae, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Record Kitchen / Operating Expense" }),
            /* @__PURE__ */ e("input", { required: !0, value: V, onChange: (K) => ee(K.target.value), placeholder: "e.g. Fresh produce purchase", className: "dn12-input" }),
            /* @__PURE__ */ e("input", { required: !0, type: "number", min: "1", value: Q, onChange: (K) => ve(K.target.value), placeholder: "Amount (PKR)", className: "dn12-input" }),
            /* @__PURE__ */ t("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: [
              /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
              " Save Expense"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Recorded Expenses (",
              h.length,
              ")"
            ] }),
            h.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 20, color: "var(--muted)", fontSize: 13 }, children: "No operating expenses recorded yet." }) : h.map((K) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 13 }, children: [
              /* @__PURE__ */ t("span", { children: [
                K.title,
                " ",
                /* @__PURE__ */ t("span", { style: { color: "var(--muted)", fontSize: 11.5 }, children: [
                  "(",
                  K.date,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ e("strong", { children: ye(K.amount) })
            ] }, K.id))
          ] })
        ] }),
        X === "staff" && /* @__PURE__ */ e(
          ia,
          {
            tenant: n,
            users: P,
            discountRequests: T,
            passwordResetRequests: x,
            onCreateStaff: A,
            onToggleStaff: y,
            onDeleteStaff: F,
            onRespondDiscountRequest: w,
            onResolvePasswordReset: H
          }
        )
      ]
    }
  );
}
function ti({
  tenant: a,
  currentUser: n,
  activeRole: s,
  canViewClinicAdmin: l,
  canViewSuperAdmin: d,
  onSwitchRole: i,
  inventory: c = [],
  sales: g = [],
  parkedSales: o = [],
  activeShift: P = null,
  closedShifts: v = [],
  remoteScannedBarcode: T = null,
  onCheckoutSale: x,
  onParkCart: k,
  onUnparkCart: N,
  onOpenShift: M,
  onCloseShift: p,
  onVerifyPinDiscount: A,
  onAttemptStaffRefund: y,
  onOpenReceiptModal: F,
  onOpenScannerModal: w,
  isOnline: H,
  offlineQueueCount: E,
  onSyncOffline: Y,
  onOpenProfileModal: m,
  onOpenInstallModal: _,
  onLogout: z,
  theme: se,
  onToggleTheme: G,
  embedded: U = !1
}) {
  const [I, q] = r("checkout"), [S, ne] = r(""), [Z, X] = r([]), [b, j] = r("CASH"), [ae, R] = r(""), [D, V] = r(""), [ee, Q] = r(0), [ve, be] = r("5000"), [ie, oe] = r(""), [he, re] = r(!1), [ge, h] = r(""), [u, f] = r("10"), [L, ce] = r(!1), [Ae, B] = r(""), le = nt(null), fe = (C) => {
    const te = Number(C.quantity ?? C.stockQty ?? C.stock ?? 0);
    if (te <= 0) {
      B(`${C.name} is out of stock.`);
      return;
    }
    const xe = Number(C.sellingPrice ?? C.sellPrice ?? C.price ?? 0);
    X((Le) => {
      const ue = Le.findIndex((de) => de.id === C.id);
      return ue > -1 ? Le.map((de, Pe) => Pe === ue ? { ...de, qty: Math.min(te, de.qty + 1) } : de) : [...Le, { id: C.id, name: C.name, barcode: C.barcode || "", price: xe, unitPrice: xe, qty: 1 }];
    });
  };
  Se(() => {
    if (!T?.code) return;
    const C = String(T.code).trim().toLowerCase(), te = (c || []).find((xe) => String(xe.barcode || xe.sku || "").toLowerCase() === C);
    te ? (fe(te), B(`Scanned: ${te.name}`)) : (ne(T.code), B(`Barcode ${T.code} not matched in catalog.`));
  }, [T]), Se(() => {
    const C = (te) => {
      te.key === "F2" ? (te.preventDefault(), le.current?.focus()) : te.key === "F6" && (te.preventDefault(), We());
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  });
  const K = Ne(() => {
    const C = S.trim().toLowerCase();
    return (c || []).filter((te) => C ? `${te.name || ""} ${te.barcode || ""} ${te.sku || ""} ${te.category || ""}`.toLowerCase().includes(C) : !0);
  }, [c, S]), Re = (C) => {
    if (C.key !== "Enter") return;
    const te = S.trim().toLowerCase();
    if (!te) return;
    const xe = (c || []).find((Le) => String(Le.barcode || Le.sku || "").toLowerCase() === te);
    xe && (C.preventDefault(), fe(xe), ne(""));
  }, J = Z.reduce((C, te) => C + Number(te.price || 0) * Number(te.qty || 1), 0), _e = Math.max(0, J - Number(ee || 0)), ze = ae !== "" ? Math.max(0, Number(ae) - _e) : 0, We = async () => {
    Z.length !== 0 && (k && await k({ items: Z, customerName: D || "Walk-in", note: D || "Held checkout" }), X([]), Q(0), R(""), B("Sale parked (F6)."));
  }, je = async () => {
    if (!(Z.length === 0 || !x)) {
      ce(!0), B("");
      try {
        const C = await x({
          items: Z,
          discountAmount: Number(ee || 0),
          paymentMethod: b,
          amountPaidToday: _e,
          customerName: D.trim() || "Walk-in Customer"
        });
        X([]), Q(0), R(""), V(""), B("Sale completed."), C?.sale && F && F(C.sale);
      } catch (C) {
        B(C?.message || "Unable to complete sale.");
      } finally {
        ce(!1);
      }
    }
  }, Be = [
    {
      items: [
        { id: "checkout", label: "Checkout", icon: Ke },
        { id: "products", label: "Products", icon: vt },
        { id: "held", label: "Held bills", icon: wa, badge: o.length || void 0 },
        { id: "receipts", label: "Receipts", icon: Je },
        { id: "returns", label: "Returns", icon: Qt },
        { id: "shift", label: "My shift", icon: Sa }
      ]
    }
  ], Oe = /* @__PURE__ */ t(Ie, { children: [
    Ae && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: Ae }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => B(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
    ] }),
    (I === "checkout" || I === "products") && /* @__PURE__ */ t("div", { className: "dn12-pos-grid", children: [
      /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
            /* @__PURE__ */ t("div", { style: { position: "relative", flex: "1 1 260px" }, children: [
              /* @__PURE__ */ e(Va, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "var(--accent)" } }),
              /* @__PURE__ */ e(
                "input",
                {
                  ref: le,
                  value: S,
                  onChange: (C) => ne(C.target.value),
                  onKeyDown: Re,
                  placeholder: "Scan barcode or search SKU / product name (F2)...",
                  className: "dn12-input",
                  style: { paddingLeft: 34 }
                }
              )
            ] }),
            w && /* @__PURE__ */ e("button", { type: "button", onClick: w, className: "dn12-btn", children: "Phone Scanner" })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => le.current?.focus(), className: "dn12-btn dn12-btn-sm", children: "Search · F2" }),
            /* @__PURE__ */ e("button", { type: "button", onClick: We, disabled: Z.length === 0, className: "dn12-btn dn12-btn-sm", children: "Hold bill · F6" }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => q("returns"), className: "dn12-btn dn12-btn-sm", children: "Return item" }),
            g[0] && F && /* @__PURE__ */ e("button", { type: "button", onClick: () => F(g[0]), className: "dn12-btn dn12-btn-sm", children: "Print last receipt" })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "dn12-card", children: /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("th", { children: "SKU / Barcode" }),
            /* @__PURE__ */ e("th", { children: "Product" }),
            /* @__PURE__ */ e("th", { children: "Price" }),
            /* @__PURE__ */ e("th", { children: "Stock" }),
            /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Add" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { children: K.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No matching retail items." }) }) : K.slice(0, 40).map((C) => {
            const te = Number(C.quantity ?? C.stockQty ?? C.stock ?? 0);
            return /* @__PURE__ */ t("tr", { children: [
              /* @__PURE__ */ e("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: C.barcode || C.sku || "—" }),
              /* @__PURE__ */ t("td", { children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: C.name }),
                /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: C.category || "General" })
              ] }),
              /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(C.sellingPrice ?? C.sellPrice ?? C.price ?? 0) }),
              /* @__PURE__ */ e("td", { children: /* @__PURE__ */ t("span", { className: `dn12-pill ${te <= 0 ? "dn12-pill-bad" : te <= 5 ? "dn12-pill-warn" : "dn12-pill-good"}`, children: [
                te,
                " left"
              ] }) }),
              /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: /* @__PURE__ */ e("button", { type: "button", disabled: te <= 0, onClick: () => fe(C), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "+ Add" }) })
            ] }, C.id);
          }) })
        ] }) }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-cart", children: [
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "Current Sale" }),
          /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
            Z.reduce((C, te) => C + te.qty, 0),
            " items"
          ] })
        ] }),
        /* @__PURE__ */ e("input", { value: D, onChange: (C) => V(C.target.value), placeholder: "Customer name or phone (optional)", className: "dn12-input" }),
        /* @__PURE__ */ e("div", { style: { maxHeight: 240, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }, children: Z.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 22, textAlign: "center", fontSize: 12.5, color: "var(--muted)", border: "1px dashed var(--border)", borderRadius: 10 }, children: "Scan a barcode or click + Add to start billing." }) : Z.map((C) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, paddingBottom: 8, borderBottom: "1px solid var(--border-soft)" }, children: [
          /* @__PURE__ */ t("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: C.name }),
            /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: ye(C.price) })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 5 }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => X((te) => te.map((xe) => xe.id === C.id ? { ...xe, qty: xe.qty - 1 } : xe).filter((xe) => xe.qty > 0)), className: "dn12-icon-btn", style: { width: 26, height: 26 }, children: /* @__PURE__ */ e(Pa, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ e("strong", { style: { minWidth: 18, textAlign: "center", fontSize: 12.5 }, children: C.qty }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => X((te) => te.map((xe) => xe.id === C.id ? { ...xe, qty: xe.qty + 1 } : xe)), className: "dn12-icon-btn", style: { width: 26, height: 26 }, children: /* @__PURE__ */ e($e, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => X((te) => te.filter((xe) => xe.id !== C.id)), className: "dn12-icon-btn", style: { width: 26, height: 26, color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3 h-3" }) })
          ] })
        ] }, C.id)) }),
        /* @__PURE__ */ t("div", { style: { borderTop: "1px solid var(--border)", paddingTop: 10, display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("span", { children: "Subtotal" }),
            /* @__PURE__ */ e("strong", { children: ye(J) })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => re(!0), style: { background: "none", border: "none", padding: 0, color: "var(--accent)", fontWeight: 600, cursor: "pointer", fontSize: 12.5 }, children: "+ Apply Discount (PIN)" }),
            /* @__PURE__ */ t("strong", { children: [
              "-",
              ye(ee)
            ] })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 16 }, children: [
            /* @__PURE__ */ e("strong", { children: "Net Total" }),
            /* @__PURE__ */ e("strong", { style: { color: "var(--accent)" }, children: ye(_e) })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }, children: ["CASH", "CARD", "BANK"].map((C) => /* @__PURE__ */ e("button", { type: "button", onClick: () => j(C), className: `dn12-btn dn12-btn-sm ${b === C ? "dn12-btn-primary" : ""}`, children: C }, C)) }),
        b === "CASH" && /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "center" }, children: [
          /* @__PURE__ */ e("input", { type: "number", value: ae, onChange: (C) => R(C.target.value), placeholder: "Cash received", className: "dn12-input" }),
          /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-neutral", children: [
            "Change: ",
            ye(ze)
          ] })
        ] }),
        /* @__PURE__ */ t("button", { type: "button", onClick: je, disabled: L || Z.length === 0, className: "dn12-btn dn12-btn-primary", style: { height: 42, fontSize: 14 }, children: [
          /* @__PURE__ */ e(Ue, { className: "w-4 h-4" }),
          /* @__PURE__ */ e("span", { children: L ? "Completing..." : `Complete sale · ${ye(_e)}` })
        ] })
      ] })
    ] }),
    I === "held" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: [
        "Held Bills (",
        o.length,
        ")"
      ] }),
      o.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", color: "var(--muted)" }, children: "No parked sales right now." }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: o.map((C) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, borderRadius: 10, border: "1px solid var(--border)" }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("strong", { children: C.note || "Held Bill" }),
          " · ",
          (C.items || []).length,
          " items"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", onClick: async () => {
          N && await N(C.id), X(C.items || []), q("checkout");
        }, className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "Recall" })
      ] }, C.id)) })
    ] }),
    (I === "receipts" || I === "returns") && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: I === "returns" ? "Process Return (Manager PIN Guarded)" : "Recent Sales Receipts" }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Invoice" }),
          /* @__PURE__ */ e("th", { children: "Customer" }),
          /* @__PURE__ */ e("th", { children: "Total" }),
          /* @__PURE__ */ e("th", { children: "Status" }),
          /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Action" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: (g || []).slice(0, 35).map((C) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: C.invoiceNumber || C.id }),
          /* @__PURE__ */ e("td", { children: C.customerName || C.patientName || "Walk-in" }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(C.netTotal || 0) }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${C.refunded ? "dn12-pill-bad" : "dn12-pill-good"}`, children: C.refunded ? "Refunded" : "Paid" }) }),
          /* @__PURE__ */ t("td", { style: { textAlign: "right" }, children: [
            F && /* @__PURE__ */ e("button", { type: "button", onClick: () => F(C), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6 }, children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) }),
            I === "returns" && !C.refunded && y && /* @__PURE__ */ e("button", { type: "button", onClick: async () => {
              try {
                await y(C.id), B("Return submitted.");
              } catch (te) {
                B(te?.message || "Manager PIN required for refunds.");
              }
            }, className: "dn12-btn dn12-btn-sm", children: "Refund" })
          ] })
        ] }, C.id)) })
      ] }) })
    ] }),
    I === "shift" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
      /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
        /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "My Drawer Shift" }),
        P ? /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-pill dn12-pill-good", style: { width: "fit-content" }, children: [
            "Shift Active · Opening ",
            ye(P.openingCash || 0)
          ] }),
          /* @__PURE__ */ e("input", { type: "number", value: ie, onChange: (C) => oe(C.target.value), placeholder: "Counted drawer cash (PKR)", className: "dn12-input" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: async () => {
                p && (await p({ actualCashCounted: Number(ie || 0) }), oe(""), B("Shift closed and reconciled."));
              },
              className: "dn12-btn dn12-btn-primary",
              children: "Close Shift"
            }
          )
        ] }) : /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-neutral", style: { width: "fit-content" }, children: "No active shift" }),
          /* @__PURE__ */ e("input", { type: "number", value: ve, onChange: (C) => be(C.target.value), placeholder: "Opening float (PKR)", className: "dn12-input" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: async () => {
                M && (await M({ openingCash: Number(ve || 0) }), B("Shift opened."));
              },
              className: "dn12-btn dn12-btn-primary",
              children: "Open Shift"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-card", children: [
        /* @__PURE__ */ t("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: [
          "Recent Closed Shifts (",
          v.length,
          ")"
        ] }),
        v.slice(0, 6).map((C) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 12.5 }, children: [
          /* @__PURE__ */ t("span", { children: [
            String(C.closedAt || "").slice(0, 10),
            " · ",
            C.closedByName || "Cashier"
          ] }),
          /* @__PURE__ */ t("strong", { children: [
            "Counted ",
            ye(C.actualCashCounted || 0)
          ] })
        ] }, C.id))
      ] })
    ] }),
    /* @__PURE__ */ e(Ht, { open: he, title: "Apply Discount (Admin PIN)", onClose: () => re(!1), children: /* @__PURE__ */ t(
      "form",
      {
        onSubmit: async (C) => {
          C.preventDefault();
          try {
            A && await A({ pin: ge, discountPercent: Number(u || 0) }), Q(Math.round(J * Number(u || 0) / 100)), re(!1), h("");
          } catch (te) {
            B(te?.message || "Incorrect PIN.");
          }
        },
        style: { display: "flex", flexDirection: "column", gap: 11 },
        children: [
          /* @__PURE__ */ e("input", { type: "number", min: "1", max: "80", value: u, onChange: (C) => f(C.target.value), placeholder: "Discount %", className: "dn12-input" }),
          /* @__PURE__ */ e("input", { type: "password", value: ge, onChange: (C) => h(C.target.value), placeholder: "Manager PIN", className: "dn12-input" }),
          /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Verify & Apply" })
        ]
      }
    ) })
  ] });
  if (U) return Oe;
  const $ = Be[0].items.find((C) => C.id === I);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-retail",
      isStaffShell: !0,
      brandTitle: a?.name || "Retail POS",
      brandSub: "Sales Checkout",
      brandMark: "RT",
      navGroups: Be,
      activeNav: I,
      onSelectNav: q,
      breadcrumbRoot: "Retail POS",
      activeNavLabel: $?.label || "Checkout",
      roleLabel: "Cashier",
      currentUser: n,
      tenant: a,
      activeRole: s,
      canViewClinicAdmin: l,
      canViewSuperAdmin: d,
      onSwitchRole: i,
      isOnline: H,
      offlineQueueCount: E,
      onSyncOffline: Y,
      onOpenScannerModal: w,
      onOpenProfileModal: m,
      onOpenInstallModal: _,
      onLogout: z,
      theme: se,
      onToggleTheme: G,
      quickSearchItems: Be[0].items.map((C) => ({ label: C.label, group: "Cashier", onRun: () => q(C.id) })),
      children: [
        /* @__PURE__ */ e("div", { className: "dn12-page-head", children: /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: $?.label || "Checkout" }),
          /* @__PURE__ */ e("p", { className: "dn12-page-sub", children: "Barcode checkout, quick actions (F2/F6), receipts, and drawer shift control." })
        ] }) }),
        Oe
      ]
    }
  );
}
function xr(a) {
  const {
    tenant: n,
    currentUser: s,
    activeRole: l,
    canViewClinicAdmin: d,
    canViewSuperAdmin: i,
    onSwitchRole: c,
    inventory: g = [],
    sales: o = [],
    patients: P = [],
    users: v = [],
    closedShifts: T = [],
    discountRequests: x = [],
    passwordResetRequests: k = [],
    onAddStock: N,
    onUpdateStock: M,
    onDeleteStock: p,
    onBulkAddProducts: A,
    onCreatePatient: y,
    onCreateStaff: F,
    onToggleStaff: w,
    onDeleteStaff: H,
    onRespondDiscountRequest: E,
    onResolvePasswordReset: Y,
    onAdminRefundSale: m,
    onDeleteSale: _,
    onUpdateSettings: z,
    onOpenReceiptModal: se,
    onOpenScannerModal: G,
    isOnline: U,
    offlineQueueCount: I,
    onSyncOffline: q,
    onOpenProfileModal: S,
    onOpenInstallModal: ne,
    onLogout: Z,
    theme: X,
    onToggleTheme: b
  } = a, [j, ae] = r("overview"), [R, D] = r(""), [V, ee] = r(""), [Q, ve] = r(""), [be, ie] = r("20"), [oe, he] = r(""), [re, ge] = r(""), h = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), u = (o || []).filter((J) => !J.refunded && String(J.timestamp || J.createdAt || "").startsWith(h)), f = u.reduce((J, _e) => J + Number(_e.netTotal ?? _e.amountPaidToday ?? 0), 0), L = u.length > 0 ? Math.round(f / u.length) : 0, ce = (g || []).filter((J) => Number(J.quantity ?? J.stockQty ?? J.stock ?? 0) <= Number(J.minStock ?? 5)), Ae = Ne(() => na(o, [], 2e4), [o]), B = Ne(() => sa(o, ["#435ac2", "#5b76df", "#93c5fd"]), [o]), le = async (J) => {
    J.preventDefault();
    const _e = (g || []).find((We) => We.id === Q);
    if (!_e || !M) return;
    const ze = Number(_e.quantity ?? _e.stockQty ?? _e.stock ?? 0) + Number(be || 0);
    await M({ ..._e, quantity: ze, stockQty: ze, lastSupplier: oe.trim() }), ge(`Restocked +${be} units for "${_e.name}".`), he("");
  }, fe = [
    {
      label: "Store Operations",
      items: [
        { id: "overview", label: "Overview", icon: ct },
        { id: "pos", label: "Sales terminal", icon: Ke },
        { id: "products", label: "Products", icon: vt },
        { id: "inventory", label: "Inventory", icon: Na, badge: ce.length || void 0 },
        { id: "purchases", label: "Purchases & suppliers", icon: Ds }
      ]
    },
    {
      label: "Customers & Control",
      items: [
        { id: "customers", label: "Customers", icon: Xe },
        { id: "returns", label: "Returns & exchanges", icon: Qt },
        { id: "shifts", label: "Cash & shifts", icon: Sa },
        { id: "branches", label: "Branches & settings", icon: Gt },
        { id: "reports", label: "Reports", icon: Ye }
      ]
    }
  ], K = fe.flatMap((J) => J.items), Re = K.find((J) => J.id === j);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-retail",
      brandTitle: n?.name || "Retail POS",
      brandSub: "Business Admin",
      brandMark: "RT",
      navGroups: fe,
      activeNav: j,
      onSelectNav: ae,
      breadcrumbRoot: "Retail POS",
      activeNavLabel: Re?.label || "Overview",
      roleLabel: "Business Admin",
      currentUser: s,
      tenant: n,
      activeRole: l,
      canViewClinicAdmin: d,
      canViewSuperAdmin: i,
      onSwitchRole: c,
      branches: n?.branches || [],
      isOnline: U,
      offlineQueueCount: I,
      onSyncOffline: q,
      discountRequests: x,
      passwordResetRequests: k,
      onOpenScannerModal: G,
      onOpenProfileModal: S,
      onOpenInstallModal: ne,
      onLogout: Z,
      theme: X,
      onToggleTheme: b,
      quickSearchItems: K.map((J) => ({ label: J.label, group: "Retail Admin", onRun: () => ae(J.id) })),
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-page-head", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: Re?.label || "Retail Overview" }),
            /* @__PURE__ */ t("p", { className: "dn12-page-sub", children: [
              n?.name || "Retail Store",
              " · SKUs, barcode checkout, suppliers, branches & shift controls."
            ] })
          ] }),
          j === "overview" && /* @__PURE__ */ t("button", { type: "button", onClick: () => ae("pos"), className: "dn12-btn dn12-btn-primary", children: [
            /* @__PURE__ */ e(Ke, { className: "w-4 h-4" }),
            /* @__PURE__ */ e("span", { children: "Open Sales Terminal" })
          ] })
        ] }),
        j === "overview" && /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-kpi-grid", children: [
            /* @__PURE__ */ e(Te, { label: "Today sales", value: et(f), sub: `${u.length} receipts today`, icon: Ye }),
            /* @__PURE__ */ e(Te, { label: "Active SKUs", value: (g || []).length, sub: `${ce.length} low stock alert(s)`, icon: vt, onClick: () => ae("products") }),
            /* @__PURE__ */ e(Te, { label: "Avg basket value", value: ye(L), sub: `${(o || []).length} total invoices`, icon: Ke, onClick: () => ae("reports") }),
            /* @__PURE__ */ e(Te, { label: "Saved customers", value: (P || []).length, sub: "Customer directory", icon: Xe, onClick: () => ae("customers") })
          ] }),
          ce.length > 0 && /* @__PURE__ */ e(
            aa,
            {
              tone: "warn",
              title: `${ce.length} SKU(s) are below reorder threshold`,
              description: ce.slice(0, 4).map((J) => `${J.name} (${J.quantity ?? J.stockQty ?? 0})`).join(", "),
              action: /* @__PURE__ */ e("button", { type: "button", onClick: () => ae("purchases"), className: "dn12-btn dn12-btn-sm", children: "Restock SKUs" })
            }
          ),
          /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
            /* @__PURE__ */ e(ea, { title: "7-Day Sales Revenue", subtitle: "Completed retail checkout totals (PKR)", series: Ae, primaryLabel: "Actual sales", secondaryLabel: "Daily target" }),
            /* @__PURE__ */ e(ta, { title: "Payment Mix", subtitle: "Cash vs Card vs Bank", centerValue: et(B.total), centerLabel: "Collected", segments: B.segments })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ e("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: "Recent Checkout Invoices" }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "Invoice" }),
                /* @__PURE__ */ e("th", { children: "Customer" }),
                /* @__PURE__ */ e("th", { children: "Cashier" }),
                /* @__PURE__ */ e("th", { children: "Method" }),
                /* @__PURE__ */ e("th", { children: "Total" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: (o || []).length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No sales recorded yet." }) }) : (o || []).slice(0, 6).map((J) => /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: J.invoiceNumber || J.id }),
                /* @__PURE__ */ e("td", { children: J.customerName || J.patientName || "Walk-in" }),
                /* @__PURE__ */ e("td", { children: J.cashierName || "Staff" }),
                /* @__PURE__ */ e("td", { children: J.paymentMethod || "CASH" }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(J.netTotal || 0) })
              ] }, J.id)) })
            ] }) })
          ] })
        ] }),
        j === "pos" && /* @__PURE__ */ e(ti, { ...a, embedded: !0 }),
        (j === "products" || j === "inventory") && /* @__PURE__ */ e(
          La,
          {
            sector: "RETAIL_MART",
            inventory: g,
            onAddStock: N,
            onUpdateStock: M,
            onDeleteStock: p,
            onBulkAddProducts: A,
            itemLabel: "Product"
          }
        ),
        j === "purchases" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("form", { onSubmit: le, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Receive Supplier Purchase Stock" }),
            re && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-good", style: { padding: "7px 11px", borderRadius: 8 }, children: re }),
            /* @__PURE__ */ t("select", { required: !0, value: Q, onChange: (J) => ve(J.target.value), className: "dn12-select", children: [
              /* @__PURE__ */ e("option", { value: "", children: "Select product to restock..." }),
              (g || []).map((J) => /* @__PURE__ */ t("option", { value: J.id, children: [
                J.name,
                " (Current: ",
                J.quantity ?? J.stockQty ?? 0,
                ")"
              ] }, J.id))
            ] }),
            /* @__PURE__ */ e("input", { required: !0, type: "number", min: "1", value: be, onChange: (J) => ie(J.target.value), placeholder: "Received quantity", className: "dn12-input" }),
            /* @__PURE__ */ e("input", { value: oe, onChange: (J) => he(J.target.value), placeholder: "Supplier / Distributor name", className: "dn12-input" }),
            /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Update Stock Level" })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Low-Stock Reorder Candidates (",
              ce.length,
              ")"
            ] }),
            ce.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 20, color: "var(--muted)", fontSize: 13 }, children: "All SKUs have healthy stock quantities." }) : ce.map((J) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 13 }, children: [
              /* @__PURE__ */ t("span", { children: [
                /* @__PURE__ */ e("strong", { children: J.name }),
                " (",
                J.barcode || "No barcode",
                ")"
              ] }),
              /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-warn", children: [
                J.quantity ?? J.stockQty ?? 0,
                " left"
              ] })
            ] }, J.id))
          ] })
        ] }),
        j === "customers" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Customer Directory (",
              P.length,
              ")"
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "Code" }),
                /* @__PURE__ */ e("th", { children: "Name" }),
                /* @__PURE__ */ e("th", { children: "Phone" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: P.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 3, style: { textAlign: "center", padding: 20, color: "var(--muted)" }, children: "No customers saved yet." }) }) : P.map((J) => /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ t("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: [
                  "#",
                  J.code || "—"
                ] }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: J.name }),
                /* @__PURE__ */ e("td", { children: J.phone || "—" })
              ] }, J.id)) })
            ] }) })
          ] }),
          /* @__PURE__ */ t(
            "form",
            {
              onSubmit: async (J) => {
                J.preventDefault(), !(!R.trim() || !y) && (await y({ name: R.trim(), phone: V.trim() }), D(""), ee(""));
              },
              className: "dn12-card",
              style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" },
              children: [
                /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Add Store Customer" }),
                /* @__PURE__ */ e("input", { required: !0, value: R, onChange: (J) => D(J.target.value), placeholder: "Customer name", className: "dn12-input" }),
                /* @__PURE__ */ e("input", { value: V, onChange: (J) => ee(J.target.value), placeholder: "Phone number", className: "dn12-input" }),
                /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Save Customer" })
              ]
            }
          )
        ] }),
        j === "returns" && /* @__PURE__ */ e(
          Ct,
          {
            title: "Returns, Exchanges & Refund Ledger",
            sales: o,
            onOpenReceiptModal: se,
            onAdminRefundSale: m
          }
        ),
        j === "shifts" && /* @__PURE__ */ e(
          ia,
          {
            tenant: n,
            users: v,
            discountRequests: x,
            passwordResetRequests: k,
            onCreateStaff: F,
            onToggleStaff: w,
            onDeleteStaff: H,
            onRespondDiscountRequest: E,
            onResolvePasswordReset: Y
          }
        ),
        j === "branches" && /* @__PURE__ */ e(yr, { tenant: n, onUpdateSettings: z }),
        j === "reports" && /* @__PURE__ */ e(
          Ct,
          {
            title: "Retail Financial & Shift Closing Reports",
            sales: o,
            closedShifts: T,
            onOpenReceiptModal: se,
            onAdminRefundSale: m,
            onDeleteSale: _
          }
        )
      ]
    }
  );
}
function ai({
  tenant: a,
  currentUser: n,
  activeRole: s,
  canViewClinicAdmin: l,
  canViewSuperAdmin: d,
  onSwitchRole: i,
  inventory: c = [],
  sales: g = [],
  parkedSales: o = [],
  remoteScannedBarcode: P = null,
  onCheckoutSale: v,
  onParkCart: T,
  onUnparkCart: x,
  onOpenReceiptModal: k,
  onOpenScannerModal: N,
  isOnline: M,
  offlineQueueCount: p,
  onSyncOffline: A,
  onOpenProfileModal: y,
  onOpenInstallModal: F,
  onLogout: w,
  theme: H,
  onToggleTheme: E,
  embedded: Y = !1
}) {
  const [m, _] = r("dispensing"), [z, se] = r(""), [G, U] = r([]), [I, q] = r(""), [S, ne] = r("CASH"), [Z, X] = r(!1), [b, j] = r(""), ae = nt(null), R = (h) => {
    const u = Fe(h?.expiryDate);
    return u !== null && u <= 0;
  }, D = (h) => {
    if (R(h)) {
      j(`BLOCKED: ${h.name} (Batch ${h.batchNumber || "N/A"}) is expired and cannot be dispensed.`);
      return;
    }
    const u = Number(h.quantity ?? h.stockQty ?? h.stock ?? 0);
    if (u <= 0) {
      j(`${h.name} is out of stock.`);
      return;
    }
    const f = Number(h.sellingPrice ?? h.sellPrice ?? h.price ?? 0);
    U((L) => {
      const ce = L.findIndex((Ae) => Ae.id === h.id);
      return ce > -1 ? L.map((Ae, B) => B === ce ? { ...Ae, qty: Math.min(u, Ae.qty + 1) } : Ae) : [...L, { id: h.id, name: h.name, batchNumber: h.batchNumber || "", expiryDate: h.expiryDate || "", price: f, unitPrice: f, qty: 1 }];
    });
  };
  Se(() => {
    if (!P?.code) return;
    const h = String(P.code).trim().toLowerCase(), u = (c || []).find((f) => String(f.barcode || f.sku || "").toLowerCase() === h);
    u && D(u);
  }, [P]), Se(() => {
    const h = (u) => {
      u.key === "F6" ? (u.preventDefault(), be()) : u.key === "F2" && (u.preventDefault(), ae.current?.focus());
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  });
  const V = Ne(() => {
    const h = z.trim().toLowerCase();
    return [...c || []].filter((u) => !h || `${u.name || ""} ${u.barcode || ""} ${u.batchNumber || ""} ${u.manufacturer || ""}`.toLowerCase().includes(h)).sort((u, f) => {
      const L = Fe(u.expiryDate) ?? 9999, ce = Fe(f.expiryDate) ?? 9999;
      return L - ce;
    });
  }, [c, z]), ee = Ne(() => (c || []).filter((h) => {
    const u = Fe(h.expiryDate);
    return u !== null && u <= 45 || Number(h.quantity ?? h.stockQty ?? 0) <= Number(h.minStock ?? 5);
  }), [c]), Q = (c || []).filter(R).length, ve = G.reduce((h, u) => h + Number(u.price || 0) * Number(u.qty || 1), 0), be = async () => {
    G.length !== 0 && (T && await T({ items: G, customerName: I || "Patient", note: I || "Held prescription" }), U([]), j("Dispensing bill held (F6)."));
  }, ie = async () => {
    if (!(G.length === 0 || !v)) {
      if (G.some((h) => Fe(h.expiryDate) !== null && Fe(h.expiryDate) <= 0)) {
        j("Cannot dispense expired medicine batch.");
        return;
      }
      X(!0), j("");
      try {
        const h = await v({
          items: G,
          paymentMethod: S,
          amountPaidToday: ve,
          customerName: I.trim() || "Walk-in Patient"
        });
        U([]), q(""), j("Dispensing completed & receipt generated."), h?.sale && k && k(h.sale);
      } catch (h) {
        j(h?.message || "Unable to complete dispensing.");
      } finally {
        X(!1);
      }
    }
  }, oe = [
    {
      items: [
        { id: "dispensing", label: "Dispensing POS", icon: Dt },
        { id: "lookup", label: "Medicine lookup", icon: tt },
        { id: "batches", label: "Batch stock", icon: ot },
        { id: "alerts", label: "Expiry alerts", icon: dt, badge: ee.length || void 0 },
        { id: "receipts", label: "Receipts", icon: Je },
        { id: "held", label: "Held bills", icon: wa, badge: o.length || void 0 }
      ]
    }
  ], re = /* @__PURE__ */ t(Ie, { children: [
    b && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: b }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => j(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
    ] }),
    (m === "dispensing" || m === "lookup" || m === "batches") && /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
      /* @__PURE__ */ e(
        aa,
        {
          tone: "warn",
          title: "Batch and expiry protection active",
          description: `Expired medicines (${Q} batches) are automatically blocked at checkout; near-expiry stock is sorted first (FEFO).`
        }
      ),
      /* @__PURE__ */ t("div", { className: "dn12-pos-grid", children: [
        /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
            /* @__PURE__ */ e(tt, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "var(--accent)" } }),
            /* @__PURE__ */ e(
              "input",
              {
                ref: ae,
                value: z,
                onChange: (h) => se(h.target.value),
                placeholder: "Search medicine generic/brand, batch # or scan barcode (F2)...",
                className: "dn12-input",
                style: { paddingLeft: 34 }
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
            /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
              /* @__PURE__ */ e("th", { children: "Medicine" }),
              /* @__PURE__ */ e("th", { children: "Batch & Expiry" }),
              /* @__PURE__ */ e("th", { children: "Price" }),
              /* @__PURE__ */ e("th", { children: "Qty" }),
              /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Dispense" })
            ] }) }),
            /* @__PURE__ */ e("tbody", { children: V.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No medicines in catalog yet." }) }) : V.slice(0, 40).map((h) => {
              const u = Fe(h.expiryDate), f = u !== null && u <= 0, L = u !== null && u > 0 && u <= 30, ce = Number(h.quantity ?? h.stockQty ?? h.stock ?? 0);
              return /* @__PURE__ */ t("tr", { className: f ? "dn12-row-expired" : "", children: [
                /* @__PURE__ */ t("td", { children: [
                  /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: h.name }),
                  /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: h.manufacturer || h.supplier || h.category || "Medicine" })
                ] }),
                /* @__PURE__ */ t("td", { children: [
                  /* @__PURE__ */ e("div", { style: { fontSize: 12, fontWeight: 600 }, children: h.batchNumber || "—" }),
                  /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: f ? "var(--bad)" : L ? "var(--warn)" : "var(--muted)" }, children: h.expiryDate ? `${h.expiryDate}${f ? " · EXPIRED" : L ? ` (${u}d)` : ""}` : "No expiry" })
                ] }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(h.sellingPrice ?? h.sellPrice ?? h.price ?? 0) }),
                /* @__PURE__ */ e("td", { children: ce }),
                /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: f ? /* @__PURE__ */ t("button", { type: "button", disabled: !0, className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)", borderColor: "#fecaca", background: "#fef2f2" }, children: [
                  /* @__PURE__ */ e(Ni, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: "Blocked" })
                ] }) : /* @__PURE__ */ e("button", { type: "button", disabled: ce <= 0, onClick: () => D(h), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "+ Add" }) })
              ] }, h.id);
            }) })
          ] }) })
        ] }) }),
        /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", style: { padding: 14 }, children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }, children: [
              /* @__PURE__ */ e("strong", { style: { fontSize: 13.5 }, children: "Batch alerts" }),
              /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-warn", children: [
                ee.length,
                " flagged"
              ] })
            ] }),
            ee.length === 0 ? /* @__PURE__ */ e("div", { style: { fontSize: 12, color: "var(--muted)" }, children: "All medicine batches healthy." }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: ee.slice(0, 4).map((h) => {
              const u = R(h);
              return /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, padding: "6px 8px", borderRadius: 8, background: "var(--surface-alt)" }, children: [
                /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: h.name }),
                /* @__PURE__ */ e("span", { className: `dn12-pill ${u ? "dn12-pill-bad" : "dn12-pill-warn"}`, children: u ? "Expired" : h.expiryDate || "Low stock" })
              ] }, h.id);
            }) })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-cart", style: { position: "static" }, children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
              /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "Dispensing Bill" }),
              /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
                G.reduce((h, u) => h + u.qty, 0),
                " units"
              ] })
            ] }),
            /* @__PURE__ */ e("input", { value: I, onChange: (h) => q(h.target.value), placeholder: "Patient / Walk-in name", className: "dn12-input" }),
            /* @__PURE__ */ e("div", { style: { maxHeight: 220, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }, children: G.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 18, textAlign: "center", fontSize: 12.5, color: "var(--muted)", border: "1px dashed var(--border)", borderRadius: 10 }, children: "Select valid non-expired medicines to dispense." }) : G.map((h) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, paddingBottom: 6, borderBottom: "1px solid var(--border-soft)" }, children: [
              /* @__PURE__ */ t("div", { style: { minWidth: 0, flex: 1 }, children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: h.name }),
                /* @__PURE__ */ t("div", { style: { fontSize: 11, color: "var(--muted)" }, children: [
                  ye(h.price),
                  " · ",
                  h.batchNumber || "Std"
                ] })
              ] }),
              /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [
                /* @__PURE__ */ e("button", { type: "button", onClick: () => U((u) => u.map((f) => f.id === h.id ? { ...f, qty: f.qty - 1 } : f).filter((f) => f.qty > 0)), className: "dn12-icon-btn", style: { width: 25, height: 25 }, children: /* @__PURE__ */ e(Pa, { className: "w-3 h-3" }) }),
                /* @__PURE__ */ e("strong", { style: { minWidth: 18, textAlign: "center", fontSize: 12 }, children: h.qty }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => U((u) => u.map((f) => f.id === h.id ? { ...f, qty: f.qty + 1 } : f)), className: "dn12-icon-btn", style: { width: 25, height: 25 }, children: /* @__PURE__ */ e($e, { className: "w-3 h-3" }) }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => U((u) => u.filter((f) => f.id !== h.id)), className: "dn12-icon-btn", style: { width: 25, height: 25, color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3 h-3" }) })
              ] })
            ] }, h.id)) }),
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 16, paddingTop: 6, borderTop: "1px solid var(--border)" }, children: [
              /* @__PURE__ */ e("strong", { children: "Total" }),
              /* @__PURE__ */ e("strong", { style: { color: "var(--accent)" }, children: ye(ve) })
            ] }),
            /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }, children: ["CASH", "CARD", "BANK"].map((h) => /* @__PURE__ */ e("button", { type: "button", onClick: () => ne(h), className: `dn12-btn dn12-btn-sm ${S === h ? "dn12-btn-primary" : ""}`, children: h }, h)) }),
            /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 8 }, children: [
              /* @__PURE__ */ e("button", { type: "button", onClick: be, disabled: G.length === 0, className: "dn12-btn", children: "Hold · F6" }),
              /* @__PURE__ */ t("button", { type: "button", onClick: ie, disabled: Z || G.length === 0, className: "dn12-btn dn12-btn-primary", children: [
                /* @__PURE__ */ e(Ue, { className: "w-4 h-4" }),
                /* @__PURE__ */ e("span", { children: Z ? "Dispensing..." : "Complete Sale" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }),
    m === "alerts" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: [
        "Expiry & Reorder Alerts (",
        ee.length,
        ")"
      ] }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Medicine" }),
          /* @__PURE__ */ e("th", { children: "Batch" }),
          /* @__PURE__ */ e("th", { children: "Expiry" }),
          /* @__PURE__ */ e("th", { children: "Stock" }),
          /* @__PURE__ */ e("th", { children: "Risk Status" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: ee.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No expiring or low-stock batches." }) }) : ee.map((h) => {
          const u = R(h);
          return /* @__PURE__ */ t("tr", { className: u ? "dn12-row-expired" : "", children: [
            /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: h.name }),
            /* @__PURE__ */ e("td", { children: h.batchNumber || "—" }),
            /* @__PURE__ */ e("td", { children: h.expiryDate || "—" }),
            /* @__PURE__ */ e("td", { children: h.stockQty ?? 0 }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${u ? "dn12-pill-bad" : "dn12-pill-warn"}`, children: u ? "Expired — Blocked" : "Reorder / Near Expiry" }) })
          ] }, h.id);
        }) })
      ] }) })
    ] }),
    m === "receipts" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: "Dispensing Receipts" }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Invoice" }),
          /* @__PURE__ */ e("th", { children: "Patient" }),
          /* @__PURE__ */ e("th", { children: "Total" }),
          /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Print" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: (g || []).slice(0, 30).map((h) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: h.invoiceNumber || h.id }),
          /* @__PURE__ */ e("td", { children: h.customerName || h.patientName || "Patient" }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(h.netTotal || 0) }),
          /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: k && /* @__PURE__ */ e("button", { type: "button", onClick: () => k(h), className: "dn12-btn dn12-btn-sm", children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) }) })
        ] }, h.id)) })
      ] }) })
    ] }),
    m === "held" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: [
        "Held Prescriptions (",
        o.length,
        ")"
      ] }),
      o.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", color: "var(--muted)" }, children: "No held prescriptions right now." }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: o.map((h) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, borderRadius: 10, border: "1px solid var(--border)" }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("strong", { children: h.note || "Held Bill" }),
          " · ",
          (h.items || []).length,
          " items"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", onClick: async () => {
          x && await x(h.id), U(h.items || []), _("dispensing");
        }, className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "Recall" })
      ] }, h.id)) })
    ] })
  ] });
  if (Y) return re;
  const ge = oe[0].items.find((h) => h.id === m);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-pharmacy",
      isStaffShell: !0,
      brandTitle: a?.name || "Pharmacy POS",
      brandSub: "Dispensing Counter",
      brandMark: "RX",
      navGroups: oe,
      activeNav: m,
      onSelectNav: _,
      breadcrumbRoot: "Pharmacy POS",
      activeNavLabel: ge?.label || "Dispensing POS",
      roleLabel: "Pharmacist / Dispenser",
      currentUser: n,
      tenant: a,
      activeRole: s,
      canViewClinicAdmin: l,
      canViewSuperAdmin: d,
      onSwitchRole: i,
      isOnline: M,
      offlineQueueCount: p,
      onSyncOffline: A,
      onOpenScannerModal: N,
      onOpenProfileModal: y,
      onOpenInstallModal: F,
      onLogout: w,
      theme: H,
      onToggleTheme: E,
      quickSearchItems: oe[0].items.map((h) => ({ label: h.label, group: "Pharmacy", onRun: () => _(h.id) })),
      children: [
        /* @__PURE__ */ e("div", { className: "dn12-page-head", children: /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: ge?.label || "Dispensing POS" }),
          /* @__PURE__ */ e("p", { className: "dn12-page-sub", children: "FEFO batch verification with strict automatic blocking on expired medicines." })
        ] }) }),
        re
      ]
    }
  );
}
function Nr(a) {
  const {
    tenant: n,
    currentUser: s,
    activeRole: l,
    canViewClinicAdmin: d,
    canViewSuperAdmin: i,
    onSwitchRole: c,
    inventory: g = [],
    sales: o = [],
    users: P = [],
    closedShifts: v = [],
    discountRequests: T = [],
    passwordResetRequests: x = [],
    onAddStock: k,
    onUpdateStock: N,
    onDeleteStock: M,
    onBulkAddProducts: p,
    onCreateStaff: A,
    onToggleStaff: y,
    onDeleteStaff: F,
    onRespondDiscountRequest: w,
    onResolvePasswordReset: H,
    onAdminRefundSale: E,
    onDeleteSale: Y,
    onOpenReceiptModal: m,
    onOpenScannerModal: _,
    isOnline: z,
    offlineQueueCount: se,
    onSyncOffline: G,
    onOpenProfileModal: U,
    onOpenInstallModal: I,
    onLogout: q,
    theme: S,
    onToggleTheme: ne
  } = a, [Z, X] = r("overview"), [b, j] = r(""), [ae, R] = r("30"), [D, V] = r(""), [ee, Q] = r(""), [ve, be] = r(""), ie = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), oe = (o || []).filter((B) => !B.refunded && String(B.timestamp || B.createdAt || "").startsWith(ie)), he = oe.reduce((B, le) => B + Number(le.netTotal ?? le.amountPaidToday ?? 0), 0), re = (g || []).filter((B) => {
    const le = Fe(B.expiryDate);
    return le !== null && le <= 0;
  }), ge = (g || []).filter((B) => {
    const le = Fe(B.expiryDate);
    return le !== null && le > 0 && le <= 30;
  }), h = Ne(() => na(o, [], 18e3), [o]), u = Ne(() => sa(o, ["#147a69", "#22a58c", "#8fd6c9"]), [o]), f = async (B) => {
    B.preventDefault();
    const le = (g || []).find((K) => K.id === b);
    if (!le || !N) return;
    const fe = Number(le.quantity ?? le.stockQty ?? le.stock ?? 0) + Number(ae || 0);
    await N({
      ...le,
      quantity: fe,
      stockQty: fe,
      batchNumber: D.trim() || le.batchNumber || "",
      expiryDate: ee || le.expiryDate || ""
    }), be(`Batch restock saved for "${le.name}".`), V("");
  }, L = [
    {
      label: "Pharmacy Operations",
      items: [
        { id: "overview", label: "Overview", icon: ct },
        { id: "pos", label: "Pharmacy POS", icon: Dt },
        { id: "catalog", label: "Medicine catalog", icon: vt },
        { id: "batches", label: "Batch inventory", icon: ot },
        { id: "expiry", label: "Expiry & reorder", icon: dt, badge: re.length + ge.length || void 0 }
      ]
    },
    {
      label: "Compliance & Admin",
      items: [
        { id: "purchases", label: "Purchases & suppliers", icon: Ds },
        { id: "returns", label: "Returns", icon: Qt },
        { id: "staff", label: "Staff", icon: Xe },
        { id: "reports", label: "Reports", icon: Ye }
      ]
    }
  ], ce = L.flatMap((B) => B.items), Ae = ce.find((B) => B.id === Z);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-pharmacy",
      brandTitle: n?.name || "Pharmacy POS",
      brandSub: "Business Admin",
      brandMark: "RX",
      navGroups: L,
      activeNav: Z,
      onSelectNav: X,
      breadcrumbRoot: "Pharmacy POS",
      activeNavLabel: Ae?.label || "Overview",
      roleLabel: "Pharmacy Admin",
      currentUser: s,
      tenant: n,
      activeRole: l,
      canViewClinicAdmin: d,
      canViewSuperAdmin: i,
      onSwitchRole: c,
      branches: n?.branches || [],
      isOnline: z,
      offlineQueueCount: se,
      onSyncOffline: G,
      discountRequests: T,
      passwordResetRequests: x,
      onOpenScannerModal: _,
      onOpenProfileModal: U,
      onOpenInstallModal: I,
      onLogout: q,
      theme: S,
      onToggleTheme: ne,
      quickSearchItems: ce.map((B) => ({ label: B.label, group: "Pharmacy Admin", onRun: () => X(B.id) })),
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-page-head", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: Ae?.label || "Pharmacy Overview" }),
            /* @__PURE__ */ t("p", { className: "dn12-page-sub", children: [
              n?.name || "Pharmacy",
              " · FEFO batch tracking, expiry safety, dispensing & compliance reports."
            ] })
          ] }),
          Z === "overview" && /* @__PURE__ */ t("button", { type: "button", onClick: () => X("pos"), className: "dn12-btn dn12-btn-primary", children: [
            /* @__PURE__ */ e(Dt, { className: "w-4 h-4" }),
            /* @__PURE__ */ e("span", { children: "Open Pharmacy POS" })
          ] })
        ] }),
        Z === "overview" && /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-kpi-grid", children: [
            /* @__PURE__ */ e(Te, { label: "Dispensed today", value: et(he), sub: `${oe.length} prescriptions billed`, icon: Ye }),
            /* @__PURE__ */ e(Te, { label: "Medicine SKUs", value: (g || []).length, sub: "Catalog & active batches", icon: vt, onClick: () => X("catalog") }),
            /* @__PURE__ */ e(Te, { label: "Expiring in 30d", value: ge.length, sub: "Prioritize FEFO clearance", icon: dt, onClick: () => X("expiry") }),
            /* @__PURE__ */ e(Te, { label: "Expired (blocked)", value: re.length, sub: "Blocked from sale automatically", icon: ot, onClick: () => X("expiry") })
          ] }),
          (re.length > 0 || ge.length > 0) && /* @__PURE__ */ e(
            aa,
            {
              tone: "warn",
              title: "Pharmacy Batch & Expiry Safety Alert",
              description: `${re.length} expired batch(es) are automatically blocked at POS; ${ge.length} batch(es) expire within 30 days.`,
              action: /* @__PURE__ */ e("button", { type: "button", onClick: () => X("expiry"), className: "dn12-btn dn12-btn-sm", children: "Inspect Batches" })
            }
          ),
          /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
            /* @__PURE__ */ e(ea, { title: "7-Day Dispensing Revenue", subtitle: "Completed pharmacy sales (PKR)", series: h, primaryLabel: "Dispensed", secondaryLabel: "Daily target" }),
            /* @__PURE__ */ e(ta, { title: "Payment Mix", subtitle: "Collected channel breakdown", centerValue: et(u.total), centerLabel: "Collected", segments: u.segments })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ e("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: "Batch Expiry Risk Monitor" }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "Medicine" }),
                /* @__PURE__ */ e("th", { children: "Batch #" }),
                /* @__PURE__ */ e("th", { children: "Expiry Date" }),
                /* @__PURE__ */ e("th", { children: "Qty" }),
                /* @__PURE__ */ e("th", { children: "Safety Status" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: (g || []).length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No medicines added yet." }) }) : [...re, ...ge, ...(g || []).filter((B) => !re.includes(B) && !ge.includes(B))].slice(0, 7).map((B) => {
                const le = Fe(B.expiryDate), fe = le !== null && le <= 0, K = le !== null && le > 0 && le <= 30;
                return /* @__PURE__ */ t("tr", { className: fe ? "dn12-row-expired" : "", children: [
                  /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: B.name }),
                  /* @__PURE__ */ e("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: B.batchNumber || "—" }),
                  /* @__PURE__ */ e("td", { children: B.expiryDate || "—" }),
                  /* @__PURE__ */ e("td", { children: B.quantity ?? B.stockQty ?? 0 }),
                  /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${fe ? "dn12-pill-bad" : K ? "dn12-pill-warn" : "dn12-pill-good"}`, children: fe ? "Expired — Blocked" : K ? `Expiring (${le}d)` : "Valid" }) })
                ] }, B.id);
              }) })
            ] }) })
          ] })
        ] }),
        Z === "pos" && /* @__PURE__ */ e(ai, { ...a, embedded: !0 }),
        (Z === "catalog" || Z === "batches" || Z === "expiry") && /* @__PURE__ */ e(
          La,
          {
            sector: "PHARMACY",
            inventory: g,
            onAddStock: k,
            onUpdateStock: N,
            onDeleteStock: M,
            onBulkAddProducts: p,
            mode: Z === "expiry" ? "EXPIRY" : "CATALOG",
            itemLabel: "Medicine"
          }
        ),
        Z === "purchases" && /* @__PURE__ */ t("form", { onSubmit: f, className: "dn12-card", style: { maxWidth: 540, display: "flex", flexDirection: "column", gap: 11 }, children: [
          /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Receive Medicine Batch (Supplier GRN)" }),
          ve && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-good", style: { padding: "7px 11px", borderRadius: 8 }, children: ve }),
          /* @__PURE__ */ t("select", { required: !0, value: b, onChange: (B) => j(B.target.value), className: "dn12-select", children: [
            /* @__PURE__ */ e("option", { value: "", children: "Select medicine SKU..." }),
            (g || []).map((B) => /* @__PURE__ */ t("option", { value: B.id, children: [
              B.name,
              " (Stock: ",
              B.quantity ?? B.stockQty ?? 0,
              ")"
            ] }, B.id))
          ] }),
          /* @__PURE__ */ e("input", { required: !0, type: "number", min: "1", value: ae, onChange: (B) => R(B.target.value), placeholder: "Units received", className: "dn12-input" }),
          /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
            /* @__PURE__ */ e("input", { value: D, onChange: (B) => V(B.target.value), placeholder: "New Batch #", className: "dn12-input" }),
            /* @__PURE__ */ e("input", { type: "date", value: ee, onChange: (B) => Q(B.target.value), className: "dn12-input" })
          ] }),
          /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Update Batch Stock" })
        ] }),
        Z === "returns" && /* @__PURE__ */ e(
          Ct,
          {
            title: "Pharmacy Returns & Refunds",
            sales: o,
            onOpenReceiptModal: m,
            onAdminRefundSale: E
          }
        ),
        Z === "staff" && /* @__PURE__ */ e(
          ia,
          {
            tenant: n,
            users: P,
            discountRequests: T,
            passwordResetRequests: x,
            onCreateStaff: A,
            onToggleStaff: y,
            onDeleteStaff: F,
            onRespondDiscountRequest: w,
            onResolvePasswordReset: H
          }
        ),
        Z === "reports" && /* @__PURE__ */ e(
          Ct,
          {
            title: "Pharmacy Sales & Shift Audit Reports",
            sales: o,
            closedShifts: v,
            onOpenReceiptModal: m,
            onAdminRefundSale: E,
            onDeleteSale: Y
          }
        )
      ]
    }
  );
}
function kr(a) {
  const {
    tenant: n,
    currentUser: s,
    activeRole: l,
    canViewClinicAdmin: d,
    canViewSuperAdmin: i,
    onSwitchRole: c,
    patients: g = [],
    treatments: o = [],
    treatmentCatalog: P = [],
    sales: v = [],
    users: T = [],
    closedShifts: x = [],
    discountRequests: k = [],
    passwordResetRequests: N = [],
    onCreatePatient: M,
    onDeletePatient: p,
    onCreateTreatment: A,
    onPayTreatmentSession: y,
    onAddCatalogTreatment: F,
    onDeleteCatalogTreatment: w,
    onCreateStaff: H,
    onToggleStaff: E,
    onDeleteStaff: Y,
    onRespondDiscountRequest: m,
    onResolvePasswordReset: _,
    onAdminRefundSale: z,
    onDeleteSale: se,
    onUpdateSettings: G,
    onOpenReceiptModal: U,
    isOnline: I,
    offlineQueueCount: q,
    onSyncOffline: S,
    onOpenProfileModal: ne,
    onOpenInstallModal: Z,
    onLogout: X,
    theme: b,
    onToggleTheme: j
  } = a, [ae, R] = r("overview"), [D, V] = r(""), [ee, Q] = r({ name: "", phone: "", gender: "Female", age: "28", address: "", medicalHistory: "" }), [ve, be] = r(""), [ie, oe] = r(""), [he, re] = r("10:00 AM - 4:00 PM"), [ge, h] = r(""), [u, f] = r(""), [L, ce] = r(""), [Ae, B] = r("OPD Consultation"), [le, fe] = r("2000"), [K, Re] = r("2000"), [J, _e] = r(""), [ze, We] = r(""), [je, Be] = r(""), De = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), Oe = (v || []).filter((O) => !O.refunded && String(O.timestamp || O.createdAt || "").startsWith(De)), $ = Oe.reduce((O, pe) => O + Number(pe.netTotal ?? pe.amountPaidToday ?? 0), 0), C = (o || []).reduce((O, pe) => O + Math.max(0, Number(pe.remainingBalance || 0)), 0), te = Array.isArray(n?.doctors) ? n.doctors : [], xe = Array.isArray(n?.expenses) ? n.expenses : [], Le = Ne(() => na(v, o, 3e4), [v, o]), ue = Ne(() => sa(v, ["#27669e", "#408dca", "#93c5fd"]), [v]), de = Ne(() => {
    const O = D.trim().toLowerCase();
    return (g || []).filter((pe) => !O || `${pe.name || ""} ${pe.phone || ""} ${pe.code || ""}`.toLowerCase().includes(O));
  }, [g, D]), Pe = async (O) => {
    if (O.preventDefault(), !ve.trim() || !G) return;
    const pe = [...te, { id: `doc_${Date.now()}`, name: ve.trim(), specialty: ie.trim() || "General Physician", schedule: he.trim() }];
    await G({ doctors: pe }), be(""), oe(""), Be("Doctor schedule added.");
  }, Ce = async (O) => {
    O.preventDefault(), !(!ge.trim() || !F) && (await F({ name: ge.trim(), defaultFee: Number(u || 0), price: Number(u || 0) }), h(""), f(""), Be("Clinic service added to catalog."));
  }, qe = async (O) => {
    O.preventDefault();
    const pe = (g || []).find((ra) => ra.id === L) || g[0];
    !pe || !A || (await A({
      patientId: pe.id,
      patientName: pe.name,
      patientPhone: pe.phone,
      patientCode: pe.code,
      treatmentName: Ae.trim() || "OPD Consultation",
      totalCost: Number(le || 0),
      initialPaid: Number(K || 0)
    }), Be(`Clinical plan recorded for ${pe.name}.`));
  }, mt = [
    {
      label: "Clinical Operations",
      items: [
        { id: "overview", label: "Overview", icon: ct },
        { id: "appointments", label: "Appointments", icon: en },
        { id: "patients", label: "Patient registry", icon: Xe },
        { id: "opd", label: "OPD & queue", icon: ft },
        { id: "doctors", label: "Doctors & schedules", icon: Nt },
        { id: "clinical", label: "Clinical records", icon: ua }
      ]
    },
    {
      label: "Billing & Governance",
      items: [
        { id: "billing", label: "Billing", icon: Je },
        { id: "expenses", label: "Expenses", icon: Ws },
        { id: "staff", label: "Staff & roles", icon: Ta },
        { id: "reports", label: "Reports", icon: Ye }
      ]
    }
  ], ut = mt.flatMap((O) => O.items), pt = ut.find((O) => O.id === ae);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-clinic",
      brandTitle: n?.name || "Clinic HMS",
      brandSub: "Business Admin",
      brandMark: "CL",
      navGroups: mt,
      activeNav: ae,
      onSelectNav: R,
      breadcrumbRoot: "Clinic Management",
      activeNavLabel: pt?.label || "Overview",
      roleLabel: "Clinic Admin",
      currentUser: s,
      tenant: n,
      activeRole: l,
      canViewClinicAdmin: d,
      canViewSuperAdmin: i,
      onSwitchRole: c,
      branches: n?.branches || [],
      isOnline: I,
      offlineQueueCount: q,
      onSyncOffline: S,
      discountRequests: k,
      passwordResetRequests: N,
      onOpenProfileModal: ne,
      onOpenInstallModal: Z,
      onLogout: X,
      theme: b,
      onToggleTheme: j,
      quickSearchItems: ut.map((O) => ({ label: O.label, group: "Clinic Admin", onRun: () => R(O.id) })),
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-page-head", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: pt?.label || "Clinic Overview" }),
            /* @__PURE__ */ t("p", { className: "dn12-page-sub", children: [
              n?.name || "Clinic",
              " · Patient registry, OPD queue, doctor schedules, clinical plans & billing."
            ] })
          ] }),
          ae === "overview" && /* @__PURE__ */ t("button", { type: "button", onClick: () => R("patients"), className: "dn12-btn dn12-btn-primary", children: [
            /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
            /* @__PURE__ */ e("span", { children: "Register Patient" })
          ] })
        ] }),
        je && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
          /* @__PURE__ */ e("span", { children: je }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => Be(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
        ] }),
        ae === "overview" && /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-kpi-grid", children: [
            /* @__PURE__ */ e(Te, { label: "Clinic revenue today", value: et($), sub: `${Oe.length} receipts today`, icon: Ye }),
            /* @__PURE__ */ e(Te, { label: "Registered patients", value: (g || []).length, sub: "Total active MRNs", icon: Xe, onClick: () => R("patients") }),
            /* @__PURE__ */ e(Te, { label: "Clinical plans / OPD", value: (o || []).length, sub: `Pending dues ${et(C)}`, icon: ua, onClick: () => R("clinical") }),
            /* @__PURE__ */ e(Te, { label: "Doctors & specialists", value: te.length, sub: "Configured schedules", icon: Nt, onClick: () => R("doctors") })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
            /* @__PURE__ */ e(ea, { title: "7-Day Consultations & Billing", subtitle: "Collected clinic revenue (PKR)", series: Le, primaryLabel: "Collected", secondaryLabel: "Daily target" }),
            /* @__PURE__ */ e(ta, { title: "Payment Mix", subtitle: "Cash vs Card vs Bank", centerValue: et(ue.total), centerLabel: "Collected", segments: ue.segments })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ e("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: "Recent Patients & Active Treatments" }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "MRN" }),
                /* @__PURE__ */ e("th", { children: "Patient" }),
                /* @__PURE__ */ e("th", { children: "Phone" }),
                /* @__PURE__ */ e("th", { children: "Age / Gender" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: (g || []).length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 4, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No patients registered yet." }) }) : (g || []).slice(0, 6).map((O) => /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ t("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: [
                  "#",
                  O.code || "—"
                ] }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: O.name }),
                /* @__PURE__ */ e("td", { children: O.phone || "—" }),
                /* @__PURE__ */ t("td", { children: [
                  O.age || "—",
                  " · ",
                  O.gender || "—"
                ] })
              ] }, O.id)) })
            ] }) })
          ] })
        ] }),
        (ae === "patients" || ae === "appointments" || ae === "opd") && /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
                "Patient Directory (",
                de.length,
                ")"
              ] }),
              /* @__PURE__ */ e("input", { value: D, onChange: (O) => V(O.target.value), placeholder: "Search MRN, name, phone...", className: "dn12-input", style: { maxWidth: 230 } })
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "MRN" }),
                /* @__PURE__ */ e("th", { children: "Patient" }),
                /* @__PURE__ */ e("th", { children: "Phone" }),
                /* @__PURE__ */ e("th", { children: "Age" }),
                /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Remove" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: de.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No patients matched." }) }) : de.map((O) => /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ t("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: [
                  "#",
                  O.code || "—"
                ] }),
                /* @__PURE__ */ t("td", { children: [
                  /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: O.name }),
                  O.medicalHistory && /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: O.medicalHistory })
                ] }),
                /* @__PURE__ */ e("td", { children: O.phone || "—" }),
                /* @__PURE__ */ t("td", { children: [
                  O.age || "—",
                  " (",
                  O.gender || "—",
                  ")"
                ] }),
                /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: p && /* @__PURE__ */ e("button", { type: "button", onClick: () => p(O.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) }) })
              ] }, O.id)) })
            ] }) })
          ] }),
          /* @__PURE__ */ t(
            "form",
            {
              onSubmit: async (O) => {
                O.preventDefault(), !(!ee.name.trim() || !M) && (await M(ee), Q({ name: "", phone: "", gender: "Female", age: "28", address: "", medicalHistory: "" }), Be("Patient registered cleanly."));
              },
              className: "dn12-card",
              style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" },
              children: [
                /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Register New Patient" }),
                /* @__PURE__ */ e("input", { required: !0, value: ee.name, onChange: (O) => Q({ ...ee, name: O.target.value }), placeholder: "Full name *", className: "dn12-input" }),
                /* @__PURE__ */ e("input", { required: !0, value: ee.phone, onChange: (O) => Q({ ...ee, phone: O.target.value }), placeholder: "Phone *", className: "dn12-input" }),
                /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                  /* @__PURE__ */ e("input", { type: "number", value: ee.age, onChange: (O) => Q({ ...ee, age: O.target.value }), placeholder: "Age", className: "dn12-input" }),
                  /* @__PURE__ */ t("select", { value: ee.gender, onChange: (O) => Q({ ...ee, gender: O.target.value }), className: "dn12-select", children: [
                    /* @__PURE__ */ e("option", { value: "Female", children: "Female" }),
                    /* @__PURE__ */ e("option", { value: "Male", children: "Male" }),
                    /* @__PURE__ */ e("option", { value: "Other", children: "Other" })
                  ] })
                ] }),
                /* @__PURE__ */ e("input", { value: ee.medicalHistory, onChange: (O) => Q({ ...ee, medicalHistory: O.target.value }), placeholder: "Clinical notes / allergies (Admin only)", className: "dn12-input" }),
                /* @__PURE__ */ t("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: [
                  /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
                  " Register Patient"
                ] })
              ]
            }
          )
        ] }),
        ae === "doctors" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
            /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
              "Doctors & Schedules (",
              te.length,
              ")"
            ] }),
            te.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 18, color: "var(--muted)", fontSize: 13 }, children: "No doctors added yet." }) : te.map((O) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 10, borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface-alt)" }, children: [
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: O.name }),
                /* @__PURE__ */ t("div", { style: { fontSize: 12, color: "var(--muted)" }, children: [
                  O.specialty,
                  " · ",
                  O.schedule
                ] })
              ] }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => G({ doctors: te.filter((pe) => pe.id !== O.id) }), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
            ] }, O.id)),
            /* @__PURE__ */ t("form", { onSubmit: Pe, style: { display: "flex", flexDirection: "column", gap: 8, paddingTop: 8, borderTop: "1px solid var(--border)" }, children: [
              /* @__PURE__ */ e("input", { required: !0, value: ve, onChange: (O) => be(O.target.value), placeholder: "Doctor name (e.g. Dr. Kamran)", className: "dn12-input" }),
              /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                /* @__PURE__ */ e("input", { value: ie, onChange: (O) => oe(O.target.value), placeholder: "Specialty", className: "dn12-input" }),
                /* @__PURE__ */ e("input", { value: he, onChange: (O) => re(O.target.value), placeholder: "OPD Hours", className: "dn12-input" })
              ] }),
              /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Save Doctor Schedule" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
            /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
              "Clinic Procedures & Consultation Catalog (",
              P.length,
              ")"
            ] }),
            P.map((O) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 13 }, children: [
              /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e("strong", { children: O.name }) }),
              /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                /* @__PURE__ */ e("strong", { children: ye(O.defaultFee ?? O.price ?? 0) }),
                w && /* @__PURE__ */ e("button", { type: "button", onClick: () => w(O.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
              ] })
            ] }, O.id)),
            /* @__PURE__ */ t("form", { onSubmit: Ce, style: { display: "grid", gridTemplateColumns: "1fr 120px auto", gap: 8 }, children: [
              /* @__PURE__ */ e("input", { required: !0, value: ge, onChange: (O) => h(O.target.value), placeholder: "Procedure / Visit name", className: "dn12-input" }),
              /* @__PURE__ */ e("input", { required: !0, type: "number", min: "0", value: u, onChange: (O) => f(O.target.value), placeholder: "Fee", className: "dn12-input" }),
              /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Add" })
            ] })
          ] })
        ] }),
        ae === "clinical" && /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Clinical Treatment Plans & Session Ledgers (",
              o.length,
              ")"
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "Patient" }),
                /* @__PURE__ */ e("th", { children: "Procedure / Plan" }),
                /* @__PURE__ */ e("th", { children: "Total" }),
                /* @__PURE__ */ e("th", { children: "Remaining Due" }),
                /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Collect" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: o.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No treatment plans recorded yet." }) }) : o.map((O) => {
                const pe = Number(O.remainingBalance || 0);
                return /* @__PURE__ */ t("tr", { children: [
                  /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: O.patientName }),
                  /* @__PURE__ */ e("td", { children: O.treatmentName || O.title || "Clinical Plan" }),
                  /* @__PURE__ */ e("td", { children: ye(O.totalCost || 0) }),
                  /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${pe > 0 ? "dn12-pill-warn" : "dn12-pill-good"}`, children: pe > 0 ? ye(pe) : "Paid" }) }),
                  /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: pe > 0 && y && /* @__PURE__ */ t("button", { type: "button", onClick: () => y(O.id, { amountPaid: pe, paymentMethod: "CASH" }), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: [
                    /* @__PURE__ */ e(Ue, { className: "w-3.5 h-3.5" }),
                    " Clear Due"
                  ] }) })
                ] }, O.id);
              }) })
            ] }) })
          ] }),
          /* @__PURE__ */ t("form", { onSubmit: qe, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "New Clinical Treatment Plan" }),
            /* @__PURE__ */ t("select", { required: !0, value: L, onChange: (O) => ce(O.target.value), className: "dn12-select", children: [
              /* @__PURE__ */ e("option", { value: "", children: "Select registered patient..." }),
              (g || []).map((O) => /* @__PURE__ */ t("option", { value: O.id, children: [
                O.name,
                " (#",
                O.code,
                ")"
              ] }, O.id))
            ] }),
            /* @__PURE__ */ e("input", { required: !0, value: Ae, onChange: (O) => B(O.target.value), placeholder: "Treatment / Diagnosis Title", className: "dn12-input" }),
            /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
              /* @__PURE__ */ e("input", { required: !0, type: "number", min: "0", value: le, onChange: (O) => fe(O.target.value), placeholder: "Total Fee", className: "dn12-input" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: K, onChange: (O) => Re(O.target.value), placeholder: "Paid Today", className: "dn12-input" })
            ] }),
            /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Create Treatment Plan" })
          ] })
        ] }),
        (ae === "billing" || ae === "reports") && /* @__PURE__ */ e(
          Ct,
          {
            title: ae === "billing" ? "Clinic Invoices & Receipts" : "Clinic Financial Reports",
            sales: v,
            closedShifts: x,
            onOpenReceiptModal: U,
            onAdminRefundSale: z,
            onDeleteSale: se
          }
        ),
        ae === "expenses" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t(
            "form",
            {
              onSubmit: async (O) => {
                if (O.preventDefault(), !J.trim() || !ze || !G) return;
                const pe = [{ id: `exp_${Date.now()}`, title: J.trim(), amount: Number(ze), date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) }, ...xe];
                await G({ expenses: pe.slice(0, 100) }), _e(""), We("");
              },
              className: "dn12-card",
              style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" },
              children: [
                /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Record Clinic Expense" }),
                /* @__PURE__ */ e("input", { required: !0, value: J, onChange: (O) => _e(O.target.value), placeholder: "Expense description", className: "dn12-input" }),
                /* @__PURE__ */ e("input", { required: !0, type: "number", min: "1", value: ze, onChange: (O) => We(O.target.value), placeholder: "Amount (PKR)", className: "dn12-input" }),
                /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Save Expense" })
              ]
            }
          ),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Clinic Operating Expenses (",
              xe.length,
              ")"
            ] }),
            xe.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 20, color: "var(--muted)", fontSize: 13 }, children: "No clinic expenses logged yet." }) : xe.map((O) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 13 }, children: [
              /* @__PURE__ */ t("span", { children: [
                O.title,
                " ",
                /* @__PURE__ */ t("span", { style: { color: "var(--muted)", fontSize: 11.5 }, children: [
                  "(",
                  O.date,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ e("strong", { children: ye(O.amount) })
            ] }, O.id))
          ] })
        ] }),
        ae === "staff" && /* @__PURE__ */ e(
          ia,
          {
            tenant: n,
            users: T,
            discountRequests: k,
            passwordResetRequests: N,
            onCreateStaff: H,
            onToggleStaff: E,
            onDeleteStaff: Y,
            onRespondDiscountRequest: m,
            onResolvePasswordReset: _
          }
        )
      ]
    }
  );
}
function wr({
  tenant: a,
  currentUser: n,
  activeRole: s,
  canViewClinicAdmin: l,
  canViewSuperAdmin: d,
  onSwitchRole: i,
  patients: c = [],
  treatments: g = [],
  treatmentCatalog: o = [],
  sales: P = [],
  onCreatePatient: v,
  onCreateTreatment: T,
  onPayTreatmentSession: x,
  onCheckoutSale: k,
  onOpenReceiptModal: N,
  isOnline: M,
  offlineQueueCount: p,
  onSyncOffline: A,
  onOpenProfileModal: y,
  onOpenInstallModal: F,
  onLogout: w,
  theme: H,
  onToggleTheme: E,
  embedded: Y = !1
}) {
  const [m, _] = r("reception"), [z, se] = r(""), [G, U] = r(null), [I, q] = r({ name: "", phone: "", gender: "Female", age: "28", address: "" }), [S, ne] = r("1500"), [Z, X] = r("OPD Consultation"), [b, j] = r(!1), [ae, R] = r(""), [D, V] = r(() => {
    try {
      return JSON.parse(localStorage.getItem(`dn_checkedin_${a?.subdomain || "clinic"}`) || "[]");
    } catch {
      return [];
    }
  }), ee = Ne(() => {
    const f = z.trim().toLowerCase();
    return (c || []).filter((L) => !f || `${L.name || ""} ${L.phone || ""} ${L.code || ""}`.toLowerCase().includes(f));
  }, [c, z]), Q = Ne(() => {
    if (G) {
      const f = (c || []).find((L) => L.id === G);
      if (f) return f;
    }
    return ee[0] || c[0] || null;
  }, [c, ee, G]), ve = (f) => {
    if (f) {
      if (!D.includes(f.id)) {
        const L = [...D, f.id];
        V(L);
        try {
          localStorage.setItem(`dn_checkedin_${a?.subdomain || "clinic"}`, JSON.stringify(L.slice(-100)));
        } catch {
        }
      }
      R(`Checked in ${f.name} (Token #${String(f.code || "101")}).`);
    }
  }, be = async (f) => {
    if (f.preventDefault(), !(!I.name.trim() || !v)) {
      j(!0), R("");
      try {
        const L = await v({
          name: I.name.trim(),
          phone: I.phone.trim(),
          gender: I.gender,
          age: Number(I.age || 28),
          address: I.address.trim()
        });
        L?.patient?.id && U(L.patient.id), q({ name: "", phone: "", gender: "Female", age: "28", address: "" }), R(`Patient "${I.name.trim()}" registered.`), _("reception");
      } catch (L) {
        R(L?.message || "Unable to register patient.");
      } finally {
        j(!1);
      }
    }
  }, ie = async (f) => {
    if (f.preventDefault(), !Q) return;
    const L = Number(S || 0);
    j(!0), R("");
    try {
      let ce = null;
      k && (ce = await k({
        patientId: Q.id,
        patientName: Q.name,
        patientPhone: Q.phone,
        patientCode: Q.code,
        items: [{ id: "opd_consult", name: Z, price: L, unitPrice: L, qty: 1 }],
        paymentMethod: "CASH",
        amountPaidToday: L
      })), ve(Q), R(`Collected ${ye(L)} for ${Q.name}.`), ce?.sale && N && N(ce.sale);
    } catch (ce) {
      R(ce?.message || "Billing failed.");
    } finally {
      j(!1);
    }
  }, oe = (c || []).filter((f) => D.includes(f.id)).length, he = Math.max(0, (c || []).length - oe), re = [
    {
      items: [
        { id: "reception", label: "Reception desk", icon: Nt },
        { id: "appointments", label: "Appointments", icon: en },
        { id: "register", label: "Register patient", icon: kt },
        { id: "queue", label: "OPD queue", icon: ft },
        { id: "billing", label: "Billing", icon: Je },
        { id: "help", label: "Help", icon: xi }
      ]
    }
  ], h = /* @__PURE__ */ t(Ie, { children: [
    ae && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: ae }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => R(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
    ] }),
    (m === "reception" || m === "appointments" || m === "queue") && /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
      /* @__PURE__ */ t("div", { className: "dn12-kpi-grid-3", children: [
        /* @__PURE__ */ e(Te, { label: "Registered Patients", value: (c || []).length, sub: "Active patient directory", icon: kt }),
        /* @__PURE__ */ e(Te, { label: "Checked In Today", value: oe, sub: "Ready for OPD consultation", icon: Ue }),
        /* @__PURE__ */ e(Te, { label: "Waiting / Pending", value: he, sub: "Awaiting reception check-in", icon: ft })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Reception Queue & Appointments" }),
            /* @__PURE__ */ e("input", { value: z, onChange: (f) => se(f.target.value), placeholder: "Search patient name, MRN, phone...", className: "dn12-input", style: { maxWidth: 230 } })
          ] }),
          /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
            /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
              /* @__PURE__ */ e("th", { children: "MRN" }),
              /* @__PURE__ */ e("th", { children: "Patient" }),
              /* @__PURE__ */ e("th", { children: "Phone" }),
              /* @__PURE__ */ e("th", { children: "Status" }),
              /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Action" })
            ] }) }),
            /* @__PURE__ */ e("tbody", { children: ee.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No patients registered yet." }) }) : ee.slice(0, 30).map((f) => {
              const L = D.includes(f.id);
              return /* @__PURE__ */ t("tr", { style: Q?.id === f.id ? { background: "var(--accent-soft)" } : void 0, children: [
                /* @__PURE__ */ t("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: [
                  "#",
                  f.code || "—"
                ] }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: f.name }),
                /* @__PURE__ */ e("td", { style: { fontSize: 12.5 }, children: f.phone || "—" }),
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${L ? "dn12-pill-good" : "dn12-pill-warn"}`, children: L ? "Checked In" : "Scheduled" }) }),
                /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: /* @__PURE__ */ e("button", { type: "button", onClick: () => U(f.id), className: "dn12-btn dn12-btn-sm", children: "Select" }) })
              ] }, f.id);
            }) })
          ] }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Patient Check-In Card" }),
            Q && /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
              "MRN #",
              Q.code || "—"
            ] })
          ] }),
          Q ? /* @__PURE__ */ t(Ie, { children: [
            /* @__PURE__ */ t("div", { className: "dn12-kv-grid", children: [
              /* @__PURE__ */ t("div", { style: { padding: 10, borderRadius: 10, background: "var(--surface-alt)", border: "1px solid var(--border-soft)" }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: "Patient Name" }),
                /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 13.5 }, children: Q.name })
              ] }),
              /* @__PURE__ */ t("div", { style: { padding: 10, borderRadius: 10, background: "var(--surface-alt)", border: "1px solid var(--border-soft)" }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: "Phone" }),
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: Q.phone || "Not provided" })
              ] }),
              /* @__PURE__ */ t("div", { style: { padding: 10, borderRadius: 10, background: "var(--surface-alt)", border: "1px solid var(--border-soft)" }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: "Age / Gender" }),
                /* @__PURE__ */ t("div", { style: { fontWeight: 600, fontSize: 13 }, children: [
                  Q.age || "—",
                  " · ",
                  Q.gender || "—"
                ] })
              ] }),
              /* @__PURE__ */ t("div", { style: { padding: 10, borderRadius: 10, background: "var(--surface-alt)", border: "1px solid var(--border-soft)" }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: "Queue State" }),
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: D.includes(Q.id) ? "Checked In" : "Awaiting Arrival" })
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 12px" }, children: /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: 12 }, children: [
              /* @__PURE__ */ e(zt, { className: "w-4 h-4 shrink-0" }),
              /* @__PURE__ */ t("span", { children: [
                /* @__PURE__ */ e("strong", { children: "Clinical records are accessible only to authorized clinical roles." }),
                " Reception handles scheduling, check-in, and OPD fee collection only."
              ] })
            ] }) }),
            /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
              /* @__PURE__ */ e("button", { type: "button", onClick: () => _("billing"), className: "dn12-btn", children: "Open billing" }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => ve(Q), className: "dn12-btn dn12-btn-primary", children: "Confirm check-in" })
            ] })
          ] }) : /* @__PURE__ */ e("div", { style: { padding: 20, textAlign: "center", color: "var(--muted)", fontSize: 13 }, children: "Register or select a patient from the queue to check in." })
        ] })
      ] })
    ] }),
    m === "register" && /* @__PURE__ */ t("form", { onSubmit: be, className: "dn12-card", style: { maxWidth: 560, display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "Register New Patient" }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Patient Full Name *" }),
        /* @__PURE__ */ e("input", { required: !0, value: I.name, onChange: (f) => q({ ...I, name: f.target.value }), placeholder: "e.g. Sara Ahmed", className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Phone *" }),
          /* @__PURE__ */ e("input", { required: !0, value: I.phone, onChange: (f) => q({ ...I, phone: f.target.value }), placeholder: "0300-0000000", className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Age" }),
          /* @__PURE__ */ e("input", { type: "number", value: I.age, onChange: (f) => q({ ...I, age: f.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Gender" }),
          /* @__PURE__ */ t("select", { value: I.gender, onChange: (f) => q({ ...I, gender: f.target.value }), className: "dn12-select", children: [
            /* @__PURE__ */ e("option", { value: "Female", children: "Female" }),
            /* @__PURE__ */ e("option", { value: "Male", children: "Male" }),
            /* @__PURE__ */ e("option", { value: "Other", children: "Other" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "City / Address" }),
          /* @__PURE__ */ e("input", { value: I.address, onChange: (f) => q({ ...I, address: f.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("button", { type: "submit", disabled: b, className: "dn12-btn dn12-btn-primary", children: [
        /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
        /* @__PURE__ */ e("span", { children: b ? "Registering..." : "Register Patient & Issue MRN" })
      ] })
    ] }),
    m === "billing" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
      /* @__PURE__ */ t("form", { onSubmit: ie, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
        /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Collect OPD / Consultation Fee" }),
        /* @__PURE__ */ t("div", { style: { fontSize: 13 }, children: [
          "Selected Patient: ",
          /* @__PURE__ */ e("strong", { children: Q ? `${Q.name} (#${Q.code || "—"})` : "Select a patient first" })
        ] }),
        /* @__PURE__ */ e("input", { value: Z, onChange: (f) => X(f.target.value), placeholder: "Service (e.g. OPD Consultation)", className: "dn12-input" }),
        o.length > 0 && /* @__PURE__ */ t("select", { onChange: (f) => {
          const L = o.find((ce) => ce.id === f.target.value);
          L && (X(L.name), ne(String(L.defaultFee || L.price || 1500)));
        }, className: "dn12-select", children: [
          /* @__PURE__ */ e("option", { value: "", children: "-- Choose from Clinic Service Catalog --" }),
          o.map((f) => /* @__PURE__ */ t("option", { value: f.id, children: [
            f.name,
            " (",
            ye(f.defaultFee || f.price || 0),
            ")"
          ] }, f.id))
        ] }),
        /* @__PURE__ */ e("input", { type: "number", min: "0", value: S, onChange: (f) => ne(f.target.value), placeholder: "Amount (PKR)", className: "dn12-input" }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: b || !Q, className: "dn12-btn dn12-btn-primary", children: b ? "Processing..." : `Collect ${ye(S)} & Print Token` })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-card", children: [
        /* @__PURE__ */ e("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: "Recent OPD Receipts" }),
        (P || []).slice(0, 12).map((f) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 12.5 }, children: [
          /* @__PURE__ */ t("span", { children: [
            /* @__PURE__ */ e("strong", { children: f.invoiceNumber || f.id }),
            " · ",
            f.patientName || f.customerName || "Patient"
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ e("strong", { children: ye(f.netTotal || 0) }),
            N && /* @__PURE__ */ e("button", { type: "button", onClick: () => N(f), className: "dn12-btn dn12-btn-sm", children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) })
          ] })
        ] }, f.id))
      ] })
    ] }),
    m === "help" && /* @__PURE__ */ t("div", { className: "dn12-card", style: { maxWidth: 680 }, children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 8px 0", fontSize: 16, fontWeight: 700 }, children: "Reception Front-Desk Guide" }),
      /* @__PURE__ */ t("p", { style: { fontSize: 13, color: "var(--ink-2)", lineHeight: 1.6 }, children: [
        "Use ",
        /* @__PURE__ */ e("strong", { children: "Reception desk" }),
        " to verify arrivals, issue tokens, and collect OPD fees. For clinical treatment plans, diagnosis notes, or doctor schedules, contact your Clinic Admin (restricted by role-based access control)."
      ] })
    ] })
  ] });
  if (Y) return h;
  const u = re[0].items.find((f) => f.id === m);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-clinic",
      isStaffShell: !0,
      brandTitle: a?.name || "Clinic HMS",
      brandSub: "Reception Desk",
      brandMark: "CL",
      navGroups: re,
      activeNav: m,
      onSelectNav: _,
      breadcrumbRoot: "Clinic Management",
      activeNavLabel: u?.label || "Reception desk",
      roleLabel: "Staff / Receptionist",
      currentUser: n,
      tenant: a,
      activeRole: s,
      canViewClinicAdmin: l,
      canViewSuperAdmin: d,
      onSwitchRole: i,
      isOnline: M,
      offlineQueueCount: p,
      onSyncOffline: A,
      onOpenProfileModal: y,
      onOpenInstallModal: F,
      onLogout: w,
      theme: H,
      onToggleTheme: E,
      quickSearchItems: re[0].items.map((f) => ({ label: f.label, group: "Reception", onRun: () => _(f.id) })),
      children: [
        /* @__PURE__ */ e("div", { className: "dn12-page-head", children: /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: u?.label || "Reception desk" }),
          /* @__PURE__ */ e("p", { className: "dn12-page-sub", children: "Patient check-in, MRN registration, OPD token queue, and billing collection." })
        ] }) }),
        h
      ]
    }
  );
}
function Sr(a) {
  const { tenant: n, activeRole: s } = a, l = Ft(n);
  return String(s || "STAFF").toUpperCase() === "STAFF" ? l === "RESTAURANT" ? /* @__PURE__ */ e(va, { ...a }) : l === "PHARMACY" ? /* @__PURE__ */ e(ai, { ...a }) : l === "CLINIC_HMS" ? /* @__PURE__ */ e(wr, { ...a }) : /* @__PURE__ */ e(ti, { ...a }) : l === "RESTAURANT" ? /* @__PURE__ */ e(vr, { ...a }) : l === "PHARMACY" ? /* @__PURE__ */ e(Nr, { ...a }) : l === "CLINIC_HMS" ? /* @__PURE__ */ e(kr, { ...a }) : /* @__PURE__ */ e(xr, { ...a });
}
const Cr = [
  { id: "Retail Mart / General Store", label: "Retail POS", sub: "Barcode, inventory & shifts", fee: "Rs. 4,999/mo" },
  { id: "Pharmacy & Medical Store", label: "Pharmacy POS", sub: "FEFO batches & expiry shield", fee: "Rs. 5,999/mo" },
  { id: "Restaurants, Cafes & Food Outlets", label: "Restaurant POS", sub: "Tables, floor & KOT", fee: "Rs. 6,999/mo" },
  { id: "Clinic / Hospital", label: "Clinic & HMS", sub: "Patients, OPD & billing", fee: "Rs. 7,999/mo" }
];
function Ar({
  onLogin: a,
  onRegisterClinic: n,
  onRequestPasswordReset: s,
  onOpenInstall: l,
  isAdminRoute: d = !1
}) {
  const [i, c] = r(() => {
    try {
      return new URLSearchParams(window.location.search).get("mode") === "register" ? "REGISTER" : "LOGIN";
    } catch {
      return "LOGIN";
    }
  }), [g, o] = r(""), [P, v] = r(""), [T, x] = r(!1), [k, N] = r(""), [M, p] = r(!1), [A, y] = r(() => {
    let D = "Retail Mart / General Store";
    try {
      const V = (new URLSearchParams(window.location.search).get("sector") || localStorage.getItem("digitalsnova_active_sector") || "").toUpperCase();
      V.includes("REST") ? D = "Restaurants, Cafes & Food Outlets" : V.includes("PHARM") ? D = "Pharmacy & Medical Store" : V.includes("CLIN") && (D = "Clinic / Hospital");
    } catch {
    }
    return {
      clinicName: "",
      adminName: "",
      adminUsername: "",
      adminPassword: "",
      phone: "",
      email: "",
      address: "",
      planType: "TRIAL_3_DAYS",
      activationKey: "",
      businessType: D
    };
  }), [F, w] = r(null), [H, E] = r(!1), [Y, m] = r(null), [_, z] = r("REQUEST"), [se, G] = r(""), [U, I] = r(""), [q, S] = r(""), [ne, Z] = r("");
  Se(() => {
    try {
      const V = new URLSearchParams(window.location.search).get("verify_email");
      if (!V) return;
      fetch(`/api/sync.php?action=verify_email&token=${encodeURIComponent(V)}`).then((ee) => ee.json()).then((ee) => {
        if (ee?.success) {
          m({ ok: !0, msg: `Email verified (${ee.email}). You can sign in to your workspace below.` });
          const Q = new URL(window.location.href);
          Q.searchParams.delete("verify_email"), window.history.replaceState({}, "", Q.toString());
        } else
          m({ ok: !1, msg: ee?.error || "Verification link expired or invalid." });
      }).catch(() => {
      });
    } catch {
    }
  }, []);
  const X = async (D) => {
    D.preventDefault(), N(""), p(!0);
    try {
      await a(g, P);
    } catch (V) {
      N(V?.message || "Unable to sign in. Check username and password.");
    } finally {
      p(!1);
    }
  }, b = async (D) => {
    D.preventDefault(), N(""), p(!0);
    try {
      const V = (A.clinicName || "store").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 22) || "store", ee = {
        ...A,
        subdomain: V,
        adminUsername: A.adminUsername.trim() || `admin.${V}`
      }, Q = await n(ee);
      w({
        store: A.clinicName,
        username: Q?.user?.username || ee.adminUsername,
        email: A.email,
        subdomain: Q?.tenant?.subdomain || V,
        message: Q?.message || "Workspace provisioned!"
      });
    } catch (V) {
      N(V?.message || "Registration failed.");
    } finally {
      p(!1);
    }
  }, j = async () => {
    if (!(!F?.email && !F?.subdomain)) {
      E(!0);
      try {
        await fetch("/api/sync.php?action=resend_verification", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: F.email, subdomain: F.subdomain })
        }), m({ ok: !0, msg: `Verification email re-sent to ${F.email}.` });
      } catch {
      }
      E(!1);
    }
  }, ae = async (D) => {
    D.preventDefault(), N(""), p(!0);
    try {
      const V = await fetch("/api/sync.php?action=send_recovery_otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: se.trim() })
      }), ee = await V.json();
      !V.ok || ee?.success === !1 ? ee?.noEmail ? Z(ee.error || "Admin password reset request created.") : N(ee?.error || "Could not find matching account for recovery.") : (Z(ee?.message || "6-digit verification code sent."), z("VERIFY"));
    } catch {
      N("Could not request recovery code.");
    } finally {
      p(!1);
    }
  }, R = async (D) => {
    D.preventDefault(), N(""), p(!0);
    try {
      const V = await fetch("/api/sync.php?action=verify_recovery_otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: se.trim(), otp: U.trim(), newPassword: q })
      }), ee = await V.json();
      if (!V.ok || !ee?.success) throw new Error(ee?.error || "Invalid or expired code.");
      c("LOGIN"), z("REQUEST"), m({ ok: !0, msg: "Password updated cleanly. Sign in with your new password." });
    } catch (V) {
      N(V?.message || "Verification failed.");
    } finally {
      p(!1);
    }
  };
  return /* @__PURE__ */ e("div", { className: "dn12-root dn12-theme-retail", style: { minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px 16px", background: "#f5f7fb" }, children: /* @__PURE__ */ t("div", { style: { width: "100%", maxWidth: i === "REGISTER" ? 680 : 450, display: "flex", flexDirection: "column", gap: 14 }, children: [
    /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px" }, children: [
      /* @__PURE__ */ t("a", { href: "https://digitalsnova.com/", style: { display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#111b2e" }, children: [
        /* @__PURE__ */ e("span", { style: { width: 38, height: 38, borderRadius: 11, background: "#101d34", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 14 }, children: "DN" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 15.5, lineHeight: 1.15 }, children: "DigitalsNova Cloud" }),
          /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "#64748b" }, children: d ? "Platform Owner & Super Admin" : "Multi-Tenant POS & HMS Portal" })
        ] })
      ] }),
      l && /* @__PURE__ */ t("button", { type: "button", onClick: l, className: "dn12-btn dn12-btn-sm", children: [
        /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
        /* @__PURE__ */ e("span", { children: "Install App" })
      ] })
    ] }),
    Y && /* @__PURE__ */ e("div", { className: "dn12-alert dn12-alert-info", style: { padding: "11px 14px", borderColor: Y.ok ? "#86efac" : "#fecaca", background: Y.ok ? "#f0fdf4" : "#fef2f2", color: Y.ok ? "#166534" : "#991b1b" }, children: /* @__PURE__ */ e("span", { style: { fontSize: 13, fontWeight: 600 }, children: Y.msg }) }),
    /* @__PURE__ */ t("div", { className: "dn12-card", style: { padding: 26 }, children: [
      i !== "FORGOT" && /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, padding: 4, borderRadius: 10, background: "#f1f5f9", marginBottom: 20 }, children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => {
              c("LOGIN"), N("");
            },
            className: "dn12-btn dn12-btn-sm",
            style: { border: "none", background: i === "LOGIN" ? "#ffffff" : "transparent", color: i === "LOGIN" ? "#111b2e" : "#64748b", boxShadow: i === "LOGIN" ? "0 1px 3px rgba(15,23,42,0.08)" : "none" },
            children: "Sign In"
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => {
              c("REGISTER"), N(""), w(null);
            },
            className: "dn12-btn dn12-btn-sm",
            style: { border: "none", background: i === "REGISTER" ? "#ffffff" : "transparent", color: i === "REGISTER" ? "#111b2e" : "#64748b", boxShadow: i === "REGISTER" ? "0 1px 3px rgba(15,23,42,0.08)" : "none" },
            children: "Create Business Account"
          }
        )
      ] }),
      k && /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 9, background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b", fontSize: 12.5, fontWeight: 600, marginBottom: 14 }, children: [
        /* @__PURE__ */ e(ka, { className: "w-4 h-4 shrink-0" }),
        /* @__PURE__ */ e("span", { children: k })
      ] }),
      i === "LOGIN" && /* @__PURE__ */ t("form", { onSubmit: X, style: { display: "flex", flexDirection: "column", gap: 13 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { style: { margin: 0, fontSize: 20, fontWeight: 700, color: "#111b2e" }, children: d ? "Super Admin Sign In" : "Sign in to your workspace" }),
          /* @__PURE__ */ e("p", { style: { margin: "4px 0 0 0", fontSize: 12.5, color: "#64748b" }, children: "Enter your store username, staff username (e.g. cash.mystore), phone, or email." })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 5 }, children: "Username, Email, or Phone" }),
          /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
            /* @__PURE__ */ e(Li, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "#64748b" } }),
            /* @__PURE__ */ e("input", { required: !0, value: g, onChange: (D) => o(D.target.value), placeholder: "e.g. admin.mystore", className: "dn12-input", style: { paddingLeft: 34 } })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 5 }, children: "Password" }),
          /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
            /* @__PURE__ */ e(zt, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "#64748b" } }),
            /* @__PURE__ */ e("input", { required: !0, type: T ? "text" : "password", value: P, onChange: (D) => v(D.target.value), placeholder: "Enter password", className: "dn12-input", style: { paddingLeft: 34, paddingRight: 36 } }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => x((D) => !D), style: { position: "absolute", right: 8, top: 7, background: "none", border: "none", cursor: "pointer", color: "#64748b" }, children: T ? /* @__PURE__ */ e(Si, { className: "w-4 h-4" }) : /* @__PURE__ */ e(Ca, { className: "w-4 h-4" }) })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: M, className: "dn12-btn dn12-btn-primary", style: { height: 42, fontSize: 14, marginTop: 4 }, children: M ? "Signing in..." : "Sign In" }),
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, paddingTop: 4 }, children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            c("FORGOT"), N("");
          }, style: { background: "none", border: "none", padding: 0, color: "#435ac2", fontWeight: 600, cursor: "pointer" }, children: "Forgot password?" }),
          /* @__PURE__ */ e("a", { href: "https://digitalsnova.com/contact/", style: { color: "#64748b", textDecoration: "none" }, children: "Support: 0349-2116670" })
        ] })
      ] }),
      i === "REGISTER" && !F && /* @__PURE__ */ t("form", { onSubmit: b, style: { display: "flex", flexDirection: "column", gap: 13 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { style: { margin: 0, fontSize: 20, fontWeight: 700, color: "#111b2e" }, children: "Start your 3-Day Free Cloud POS Trial" }),
          /* @__PURE__ */ e("p", { style: { margin: "4px 0 0 0", fontSize: 12.5, color: "#64748b" }, children: "Select your software suite and receive instant access + email verification." })
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: 8 }, children: Cr.map((D) => /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => y({ ...A, businessType: D.id }),
            className: `dn12-table-tile ${A.businessType === D.id ? "dn12-table-active" : ""}`,
            style: { padding: 10 },
            children: [
              /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 12.5, color: "#111b2e" }, children: D.label }),
              /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "#64748b", marginTop: 2 }, children: D.sub }),
              /* @__PURE__ */ e("div", { style: { fontSize: 11, fontWeight: 700, color: "#435ac2", marginTop: 5 }, children: D.fee })
            ]
          },
          D.id
        )) }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Business Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: A.clinicName, onChange: (D) => y({ ...A, clinicName: D.target.value }), placeholder: "e.g. Crescent Mart", className: "dn12-input" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Owner Full Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: A.adminName, onChange: (D) => y({ ...A, adminName: D.target.value }), placeholder: "Your name", className: "dn12-input" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Email Address *" }),
            /* @__PURE__ */ e("input", { required: !0, type: "email", value: A.email, onChange: (D) => y({ ...A, email: D.target.value }), placeholder: "owner@business.com", className: "dn12-input" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Phone / WhatsApp *" }),
            /* @__PURE__ */ e("input", { required: !0, value: A.phone, onChange: (D) => y({ ...A, phone: D.target.value }), placeholder: "0300-0000000", className: "dn12-input" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Preferred Username (optional)" }),
            /* @__PURE__ */ e("input", { value: A.adminUsername, onChange: (D) => y({ ...A, adminUsername: D.target.value }), placeholder: "Auto-generated if blank", className: "dn12-input" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Password *" }),
            /* @__PURE__ */ e("input", { required: !0, type: "password", value: A.adminPassword, onChange: (D) => y({ ...A, adminPassword: D.target.value }), placeholder: "Min 6 characters", className: "dn12-input" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Plan" }),
            /* @__PURE__ */ t("select", { value: A.planType, onChange: (D) => y({ ...A, planType: D.target.value }), className: "dn12-select", children: [
              /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Free Trial" }),
              /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly Standard" }),
              /* @__PURE__ */ e("option", { value: "YEARLY", children: "Annual License" }),
              /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year Enterprise" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Activation Key (if any)" }),
            /* @__PURE__ */ e("input", { value: A.activationKey, onChange: (D) => y({ ...A, activationKey: D.target.value }), placeholder: "Optional license key", className: "dn12-input" })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: M, className: "dn12-btn dn12-btn-primary", style: { height: 42, fontSize: 14 }, children: M ? "Provisioning Workspace..." : "Create My Business Portal" })
      ] }),
      i === "REGISTER" && F && /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 13 }, children: [
        /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 10, color: "#15803d", fontWeight: 700, fontSize: 17 }, children: [
          /* @__PURE__ */ e(Ue, { className: "w-6 h-6" }),
          /* @__PURE__ */ e("span", { children: "Workspace Provisioned!" })
        ] }),
        /* @__PURE__ */ t("p", { style: { margin: 0, fontSize: 13, color: "#334155", lineHeight: 1.55 }, children: [
          "Your portal for ",
          /* @__PURE__ */ e("strong", { children: F.store }),
          " is ready. A welcome and email-verification message was sent to ",
          /* @__PURE__ */ e("strong", { children: F.email }),
          "."
        ] }),
        /* @__PURE__ */ t("div", { style: { padding: 12, borderRadius: 10, background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: 13 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("strong", { children: "Login Username:" }),
            " ",
            /* @__PURE__ */ e("code", { children: F.username })
          ] }),
          /* @__PURE__ */ t("div", { style: { marginTop: 4 }, children: [
            /* @__PURE__ */ e("strong", { children: "Store ID:" }),
            " ",
            /* @__PURE__ */ e("code", { children: F.subdomain })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            o(F.username), c("LOGIN");
          }, className: "dn12-btn dn12-btn-primary", style: { flex: 1 }, children: "Continue to Sign In" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: j, disabled: H, className: "dn12-btn", children: H ? "Sending..." : "Resend Email" })
        ] })
      ] }),
      i === "FORGOT" && /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 13 }, children: [
        /* @__PURE__ */ t("button", { type: "button", onClick: () => c("LOGIN"), style: { display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: "none", padding: 0, color: "#435ac2", fontWeight: 600, fontSize: 12.5, cursor: "pointer", width: "fit-content" }, children: [
          /* @__PURE__ */ e(yi, { className: "w-3.5 h-3.5" }),
          " Back to Sign In"
        ] }),
        /* @__PURE__ */ e("h2", { style: { margin: 0, fontSize: 18, fontWeight: 700 }, children: "Recover Password" }),
        ne && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-accent", style: { padding: "8px 12px", borderRadius: 8 }, children: ne }),
        _ === "REQUEST" ? /* @__PURE__ */ t("form", { onSubmit: ae, style: { display: "flex", flexDirection: "column", gap: 11 }, children: [
          /* @__PURE__ */ e("input", { required: !0, value: se, onChange: (D) => G(D.target.value), placeholder: "Registered username, store ID, or email", className: "dn12-input" }),
          /* @__PURE__ */ e("button", { type: "submit", disabled: M, className: "dn12-btn dn12-btn-primary", children: M ? "Sending..." : "Send 6-Digit Recovery Code" })
        ] }) : /* @__PURE__ */ t("form", { onSubmit: R, style: { display: "flex", flexDirection: "column", gap: 11 }, children: [
          /* @__PURE__ */ e("input", { required: !0, value: U, onChange: (D) => I(D.target.value), placeholder: "6-digit verification code", className: "dn12-input" }),
          /* @__PURE__ */ e("input", { required: !0, type: "password", value: q, onChange: (D) => S(D.target.value), placeholder: "New password", className: "dn12-input" }),
          /* @__PURE__ */ e("button", { type: "submit", disabled: M, className: "dn12-btn dn12-btn-primary", children: M ? "Updating..." : "Reset Password" })
        ] })
      ] })
    ] })
  ] }) });
}
typeof window < "u" && (window.__DN_ENTERPRISE_UI = {
  EnterpriseSidebar: Ui,
  EnterpriseHeader: Wi,
  EnterpriseSuperAdmin: gr,
  PortalShell: Sr,
  PortalAuthModal: Ar,
  SUPERADMIN_GROUPS: Jt,
  SUPERADMIN_FLAT_ITEMS: St,
  SUPERADMIN_PAGE_BY_ID: Ve,
  OLD_TO_NEW_NAV_MAP: Js,
  resolveSuperAdminPath: qt,
  resolveLegacyNavigationEvent: Rt,
  getBreadcrumbForPage: Da
});
export {
  Wi as EnterpriseHeader,
  Ui as EnterpriseSidebar,
  gr as EnterpriseSuperAdmin,
  Js as OLD_TO_NEW_NAV_MAP,
  Ar as PortalAuthModal,
  Sr as PortalShell,
  St as SUPERADMIN_FLAT_ITEMS,
  Jt as SUPERADMIN_GROUPS,
  Ve as SUPERADMIN_PAGE_BY_ID,
  Da as getBreadcrumbForPage,
  Rt as resolveLegacyNavigationEvent,
  qt as resolveSuperAdminPath
};
