const $a = () => {
  if (typeof window < "u" && window.__DN_REACT_RUNTIME?.JSX)
    return window.__DN_REACT_RUNTIME.JSX;
  throw new Error("DigitalsNova Portal JSX runtime is not initialized yet.");
}, Ie = /* @__PURE__ */ Symbol.for("react.fragment"), e = (...a) => $a().jsx(...a), t = (...a) => $a().jsxs(...a), at = () => {
  if (typeof window < "u" && window.__DN_REACT_RUNTIME?.React)
    return window.__DN_REACT_RUNTIME.React;
  throw new Error("DigitalsNova Portal React runtime is not initialized yet.");
}, Oa = new Proxy(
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
const si = (...a) => at().createContext(...a), da = (...a) => at().createElement(...a), za = (...a) => at().forwardRef(...a), ii = (...a) => at().useContext(...a), Se = (...a) => at().useEffect(...a), Ne = (...a) => at().useMemo(...a), nt = (...a) => at().useRef(...a), r = (...a) => at().useState(...a);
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
  const s = n.attributeNames ?? {}, l = (f) => s[f] ?? f, c = a.size ?? a.width ?? it.width, i = a.size ?? a.height ?? it.height, m = a.aliases?.filter((f) => typeof f == "string" && f.trim() !== "").map((f) => `lucide-${f}`) ?? [], b = [...a.name ? [`lucide-${a.name}`] : [], ...m], o = n.className?.split(" ").filter(Boolean) ?? [], A = n.includeDefaultClasses === !1 ? ca(...o) : ca("lucide", ...b, ...o), y = n.absoluteStrokeWidth ? Number(n.strokeWidth ?? it["stroke-width"]) * Number(a.size ?? a.width ?? it.width) / Number(n.size ?? n.width ?? it.width) : n.strokeWidth ?? it["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(it).reduce((f, [N, x]) => (f[l(N)] = x, f), {}),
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
      [l("stroke-width")]: y,
      ...A && {
        [l("class")]: A
      },
      [l("viewBox")]: `0 0 ${c} ${i}`,
      ...n.hasA11yProp === !1 ? {
        [l("aria-hidden")]: "true"
      } : {},
      ..."attributes" in n && n.attributes
    },
    a.node.map((f) => {
      const [N, x, I] = f, p = n.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...x } : x;
      return I ? [N, p, I] : [N, p];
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
}, pi = si({}), hi = () => ii(pi), bi = za(
  ({
    color: a,
    size: n,
    width: s,
    height: l,
    strokeWidth: c,
    absoluteStrokeWidth: i,
    nonScalingStroke: m,
    className: b = "",
    children: o,
    iconNode: A = [],
    icon: y = {
      node: A,
      aliases: [],
      size: 24
    },
    ...M
  }, f) => {
    const {
      size: N = 24,
      strokeWidth: x = 2,
      absoluteStrokeWidth: I = !1,
      nonScalingStroke: p = !1,
      color: C = "currentColor",
      className: g = ""
    } = hi() ?? {}, F = !!o || ui(M), [k, H, D = []] = mi(y, {
      color: a ?? C,
      width: s ?? n ?? N,
      height: l ?? n ?? N,
      strokeWidth: c ?? x,
      absoluteStrokeWidth: i ?? I,
      nonScalingStroke: m ?? p,
      className: ca(g, b),
      hasA11yProp: F,
      attributes: M
    });
    return da(
      k,
      {
        ref: f,
        ...H
      },
      [
        ...D.map(([Q, u]) => da(Q, u)),
        ...Array.isArray(o) ? o : [o]
      ]
    );
  }
);
function W(a, n = [], s = []) {
  const l = typeof a == "string" ? li(a, n, s) : a, c = za(
    ({ className: i, ...m }, b) => da(bi, {
      ref: b,
      icon: l,
      className: i,
      ...m
    })
  );
  return l.name && (c.displayName = di(l.name)), c;
}
const Ba = {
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
Ba.node;
const gi = W(Ba);
const Fa = {
  name: "arrow-left-right",
  size: 24,
  node: [
    ["path", { d: "M8 3 4 7l4 4", key: "9rb6wj" }],
    ["path", { d: "M4 7h16", key: "6tx8e3" }],
    ["path", { d: "m16 21 4-4-4-4", key: "siv7j2" }],
    ["path", { d: "M20 17H4", key: "h6l3hr" }]
  ]
};
Fa.node;
const Ua = W(Fa);
const Wa = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
Wa.node;
const yi = W(Wa);
const ja = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
ja.node;
const oa = W(ja);
const qa = {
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
qa.node;
const Ha = W(qa);
const Va = {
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
Va.node;
const Mt = W(Va);
const Ga = {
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
Ga.node;
const va = W(Ga);
const Ka = {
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
Ka.node;
const ma = W(Ka);
const Ya = {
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
Ya.node;
const Vt = W(Ya);
const Qa = {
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
Qa.node;
const xa = W(Qa);
const Ja = {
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
Ja.node;
const Gt = W(Ja);
const Xa = {
  name: "calendar",
  size: 24,
  node: [
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ["path", { d: "M3 9h18", key: "1pudct" }]
  ]
};
Xa.node;
const Za = W(Xa);
const en = {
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
en.node;
const Ye = W(en);
const tn = {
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
tn.node;
const fi = W(tn);
const an = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
an.node;
const rt = W(an);
const nn = {
  name: "check-check",
  size: 24,
  node: [
    ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
    ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
  ]
};
nn.node;
const vi = W(nn);
const sn = {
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
sn.node;
const rn = W(sn);
const ln = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
ln.node;
const _t = W(ln);
const on = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
on.node;
const dn = W(on);
const cn = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
cn.node;
const Tt = W(cn);
const mn = {
  name: "circle-alert",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle"]
};
mn.node;
const Na = W(mn);
const un = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
un.node;
const Ue = W(un);
const pn = {
  name: "circle-pause",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "10", x2: "10", y1: "15", y2: "9", key: "c1nkhi" }],
    ["line", { x1: "14", x2: "14", y1: "15", y2: "9", key: "h65svq" }]
  ],
  aliases: ["pause-circle"]
};
pn.node;
const ka = W(pn);
const hn = {
  name: "circle-question-mark",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["help-circle", "circle-help"]
};
hn.node;
const xi = W(hn);
const bn = {
  name: "circle-x",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ],
  aliases: ["x-circle"]
};
bn.node;
const Ni = W(bn);
const gn = {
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
gn.node;
const ft = W(gn);
const yn = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
yn.node;
const wa = W(yn);
const fn = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
fn.node;
const ki = W(fn);
const vn = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
vn.node;
const Ge = W(vn);
const xn = {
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
xn.node;
const Nn = W(xn);
const kn = {
  name: "credit-card",
  size: 24,
  node: [
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
    ["path", { d: "M6 14h2", key: "mk7k0u" }]
  ]
};
kn.node;
const Ot = W(kn);
const wn = {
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
wn.node;
const Kt = W(wn);
const Sn = {
  name: "dollar-sign",
  size: 24,
  node: [
    ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
    ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
  ]
};
Sn.node;
const wi = W(Sn);
const Cn = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
Cn.node;
const Qe = W(Cn);
const An = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
An.node;
const Yt = W(An);
const Pn = {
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
Pn.node;
const Si = W(Pn);
const _n = {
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
_n.node;
const Sa = W(_n);
const In = {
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
In.node;
const ua = W(In);
const Rn = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
Rn.node;
const Ci = W(Rn);
const Mn = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
Mn.node;
const Tn = W(Mn);
const Dn = {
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
Dn.node;
const Ln = W(Dn);
const En = {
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
En.node;
const lt = W(En);
const $n = {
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
$n.node;
const Ai = W($n);
const On = {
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
On.node;
const ot = W(On);
const zn = {
  name: "layout-dashboard",
  size: 24,
  node: [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ]
};
zn.node;
const ct = W(zn);
const Bn = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
Bn.node;
const pa = W(Bn);
const Fn = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
Fn.node;
const Pi = W(Fn);
const Un = {
  name: "lock-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ],
  aliases: ["unlock"]
};
Un.node;
const Wn = W(Un);
const jn = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
jn.node;
const zt = W(jn);
const qn = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
qn.node;
const Ca = W(qn);
const Hn = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
Hn.node;
const Vn = W(Hn);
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
const ha = W(Gn);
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
const ba = W(Kn);
const Yn = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
Yn.node;
const Aa = W(Yn);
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
const Pa = W(Qn);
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
const ga = W(Jn);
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
const _a = W(ms);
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
const Ia = W(us);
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
const ya = W(As);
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
const Ra = W(Ps);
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
const Ma = W($s);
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
  const s = String(a || "").split("?")[0].replace(/\/+$/, "").toLowerCase(), c = new URLSearchParams(n || "").get("sub") || "", i = St.find((m) => m.path.toLowerCase() === s);
  if (i) return i.id;
  if (s.startsWith("/super-admin/nova-saas/")) {
    const m = s.replace("/super-admin/nova-saas/", "").split("/")[0];
    return jt[m] || "saas-overview";
  }
  if (s === "/super-admin/nova-saas") return "saas-overview";
  if (s.startsWith("/super-admin/nova-ai/")) {
    const m = s.replace("/super-admin/nova-ai/", "").split("/")[0];
    return Et[m] || "nova-overview";
  }
  return s === "/super-admin/nova-ai" ? c && Et[c] || "nova-overview" : s === "/super-admin/pos/businesses" ? "pos-all" : s === "/super-admin/pos/restaurant" ? "pos-restaurant" : s === "/super-admin/pos/clinic" ? "pos-clinic" : s === "/super-admin/pos/pharmacy" ? "pos-pharmacy" : s === "/super-admin/pos/retail" ? "pos-retail" : s === "/super-admin/pos/pricing" ? "pos-pricing" : s === "/super-admin/pos/licenses" ? "pos-licenses" : s === "/super-admin/pos/preview" ? "software-preview" : s === "/super-admin/saas/nova-business" ? "saas-nova-business" : s === "/super-admin/finance/expenses" ? "finance-expenses" : s === "/super-admin/finance/gateway" ? "finance-gateway" : s === "/super-admin/platform/notifications" ? "platform-support-notifications" : s === "/super-admin/platform/security" ? "platform-security-audit" : s === "/super-admin/platform/cron" ? "platform-webhooks-cron" : s === "/super-admin/platform/settings" ? "platform-settings" : "overview";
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
function Ta(a) {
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
  const c = [];
  for (const i of St)
    [i.label, i.groupLabel, i.subgroupLabel || "", i.description || "", ...i.keywords || []].join(" ").toLowerCase().includes(l) && c.push({
      kind: "page",
      id: i.id,
      title: i.label,
      subtitle: `${i.groupLabel}${i.subgroupLabel ? " · " + i.subgroupLabel : ""}`,
      pageId: i.id
    });
  for (const i of (n || []).slice(0, 40))
    `${i?.name || ""} ${i?.subdomain || ""} ${i?.vertical || ""} ${i?.businessType || ""}`.toLowerCase().includes(l) && c.push({
      kind: "business",
      id: i.id || i.subdomain,
      title: i.name || i.subdomain,
      subtitle: `POS/HMS · ${i.subdomain || ""}.digitalsnova.com`,
      pageId: "pos-all",
      tenant: i
    });
  for (const i of (s || []).slice(0, 40))
    `${i?.name || ""} ${i?.owner_email || ""} ${i?.primary_domain || ""}`.toLowerCase().includes(l) && c.push({
      kind: "customer",
      id: i.id,
      title: i.name || i.owner_email,
      subtitle: `AI SaaS Customer · ${i.primary_domain || i.plan_id || "trial"}`,
      pageId: "saas-customers",
      customer: i
    });
  return c.slice(0, 14);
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
  getBreadcrumbForPage: Ta,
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
  Tag: Ra,
  KeyRound: lt,
  MonitorPlay: Pa,
  Boxes: xa,
  BarChart3: Ye,
  Sparkles: Pt,
  Bot: Vt,
  Globe: Tn,
  Gauge: Ci,
  Layers: ot,
  Users: Xe,
  UserPlus: kt,
  Repeat: Ri,
  TrendingUp: Rs,
  ShoppingCart: Ke,
  ArrowLeftRight: Ua,
  FileText: ua,
  CheckCircle2: Ue,
  Receipt: Je,
  CreditCard: Ot,
  Cpu: Nn,
  SlidersHorizontal: fs,
  BookOpen: ma,
  TerminalSquare: Di,
  Workflow: Ks,
  PieChart: fi,
  Bell: Mt,
  ShieldCheck: Ia,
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
  activeRole: c,
  onSelectRole: i,
  canViewClinicAdmin: m,
  canViewSuperAdmin: b,
  currentTenant: o,
  loggedInUser: A,
  platformBrand: y,
  clinicSection: M,
  onSelectClinicSection: f,
  posSubTab: N,
  onSelectPosSubTab: x,
  pendingDiscountsCount: I = 0,
  pendingResetCount: p = 0,
  onGoToDashboard: C,
  activeSuperAdminPage: g = "overview",
  onSelectSuperAdminPage: F,
  unreadAlertsCount: k = 0
}) {
  const H = c === "SUPER_ADMIN" && b, D = Ve[g] || Ve.overview, [Q, u] = r(() => ({
    overview: !0,
    [D.groupId || "overview"]: !0
  })), [_, O] = r(() => ({
    "pos-hms-group": D.subgroupId === "pos-hms-group",
    "ai-saas-group": D.subgroupId === "ai-saas-group"
  })), [re, K] = r(!0), [U, R] = r(!0);
  Se(() => {
    const be = D?.groupId || "overview", le = D?.subgroupId || null;
    u({ [be]: !0 }), O(le ? {
      "pos-hms-group": le === "pos-hms-group",
      "ai-saas-group": le === "ai-saas-group"
    } : { "pos-hms-group": !1, "ai-saas-group": !1 });
  }, [g]);
  const q = (be) => {
    u((le) => ({ ...le, [be]: !le[be] }));
  }, w = (be) => {
    O((le) => ({ ...le, [be]: !le[be] }));
  }, se = (be) => {
    F ? F(be) : window.dispatchEvent(new CustomEvent("dn-ent-navigate", { detail: { pageId: be } })), s && l && l();
  }, te = () => {
    H ? se("overview") : C ? C() : c === "CLINIC_ADMIN" ? f("APPROVALS_AND_REPORTS") : x("POS"), s && l && l();
  }, X = Bi(o), h = Oi(o), j = zi(o), ne = o?.subscription?.state || "ACTIVE", P = o?.billingCycleDay || 1, T = o?.cycleDays || 30, G = o?.enabledModules || {
    pos: !0,
    inventory: !0,
    patientsLedger: !0
  }, ie = y?.logoUrl || "/assets/logo.png", ee = y?.name || "DigitalsNova", ve = (be = !1) => {
    const le = !be && a;
    return /* @__PURE__ */ t("div", { className: "flex flex-col h-full justify-between", children: [
      /* @__PURE__ */ t("div", { className: "h-16 px-3.5 border-b border-white/[0.08] flex items-center justify-between gap-2 shrink-0", children: [
        le ? /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: te,
            className: "mx-auto w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center cursor-pointer",
            title: ee,
            children: /* @__PURE__ */ e("img", { src: ie, alt: ee, className: "w-full h-full object-contain" })
          }
        ) : /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: te,
            className: "flex items-center gap-2.5 min-w-0 text-left cursor-pointer group",
            title: "Platform Overview",
            children: [
              /* @__PURE__ */ e(
                "img",
                {
                  src: ie,
                  alt: ee,
                  className: "h-8 w-auto max-w-[96px] rounded-md bg-white px-1.5 py-0.5 object-contain shrink-0"
                }
              ),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-bold text-white tracking-tight truncate", children: ee }),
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
            children: a ? /* @__PURE__ */ e(Tt, { className: "w-4 h-4" }) : /* @__PURE__ */ e(dn, { className: "w-4 h-4" })
          }
        )
      ] }),
      !le && !H && /* @__PURE__ */ e("div", { className: "px-3 pt-3", children: /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-between text-[11px]", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: `w-2 h-2 rounded-full shrink-0 ${ne === "ACTIVE" ? "bg-emerald-400" : ne === "GRACE_PERIOD" ? "bg-amber-400" : "bg-rose-500"}`
            }
          ),
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-white truncate text-[11px]", children: o?.name || A?.tenantName || "Store" }),
            /* @__PURE__ */ e("div", { className: "text-[10px] text-indigo-300 truncate", children: Zs(o) })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-slate-200 shrink-0", children: [
          "Day ",
          P,
          "/",
          T
        ] })
      ] }) }),
      /* @__PURE__ */ e(
        "nav",
        {
          "aria-label": "Workspace Navigation",
          className: "flex-1 overflow-y-auto dn-ent-sidebar-scroll px-2.5 py-3 space-y-2.5 text-[12.5px]",
          children: H ? Jt.map((ce) => {
            const ge = le || !!Q[ce.id];
            return /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              !le && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => q(ce.id),
                  "aria-expanded": ge,
                  className: "w-full px-2.5 py-1.5 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 transition cursor-pointer",
                  children: [
                    /* @__PURE__ */ e("span", { children: ce.label }),
                    /* @__PURE__ */ e(
                      _t,
                      {
                        className: `w-3.5 h-3.5 transition-transform duration-150 ${ge ? "rotate-0" : "-rotate-90"}`
                      }
                    )
                  ]
                }
              ),
              ge && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: ce.items.map((v) => {
                if (v.isSubgroup && Array.isArray(v.children)) {
                  const z = le || !!_[v.id], E = v.children.some((Z) => Z.id === g);
                  return le ? v.children.map((Z) => {
                    const he = g === Z.id;
                    return /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "data-sa-page": Z.id,
                        onClick: () => se(Z.id),
                        title: Z.label,
                        className: `w-full p-2.5 rounded-lg flex items-center justify-center transition cursor-pointer ${he ? "bg-[#5145E5] text-white" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                        children: /* @__PURE__ */ e(Ut, { name: Z.icon, className: "w-4 h-4 shrink-0" })
                      },
                      Z.id
                    );
                  }) : /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
                    /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        onClick: () => w(v.id),
                        "aria-expanded": z,
                        className: `w-full px-2.5 py-2 rounded-lg flex items-center justify-between text-left transition cursor-pointer ${E ? "text-white bg-white/[0.06] font-semibold" : "text-slate-300 hover:text-white hover:bg-white/[0.05] font-medium"}`,
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                            /* @__PURE__ */ e(Ut, { name: v.icon, className: "w-4 h-4 text-indigo-400 shrink-0" }),
                            /* @__PURE__ */ e("span", { className: "truncate", children: v.label })
                          ] }),
                          /* @__PURE__ */ e(
                            _t,
                            {
                              className: `w-3.5 h-3.5 text-slate-400 transition-transform duration-150 shrink-0 ${z ? "rotate-0" : "-rotate-90"}`
                            }
                          )
                        ]
                      }
                    ),
                    z && /* @__PURE__ */ e("div", { className: "pl-4 ml-3 border-l border-white/[0.08] space-y-0.5 py-0.5", children: v.children.map((Z) => {
                      const he = g === Z.id;
                      return /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          "data-sa-page": Z.id,
                          onClick: () => se(Z.id),
                          title: Z.label,
                          className: `w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-left text-[12px] transition cursor-pointer ${he ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.05] font-medium"}`,
                          children: [
                            /* @__PURE__ */ e(Ut, { name: Z.icon, className: "w-3.5 h-3.5 shrink-0 opacity-90" }),
                            /* @__PURE__ */ e("span", { className: "truncate", children: Z.label })
                          ]
                        },
                        Z.id
                      );
                    }) })
                  ] }, v.id);
                }
                const V = g === v.id, d = v.id === "platform-support-notifications" && k > 0;
                return /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    "data-sa-page": v.id,
                    onClick: () => se(v.id),
                    title: v.label,
                    className: `w-full ${le ? "p-2.5 justify-center" : "px-2.5 py-2 justify-between"} rounded-lg flex items-center text-left transition cursor-pointer ${V ? "bg-[#5145E5] text-white font-semibold" : "text-slate-300 hover:text-white hover:bg-white/[0.06] font-medium"}`,
                    children: [
                      /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ e(Ut, { name: v.icon, className: "w-4 h-4 shrink-0" }),
                        !le && /* @__PURE__ */ e("span", { className: "truncate", children: v.label })
                      ] }),
                      !le && d && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white", children: k })
                    ]
                  },
                  v.id
                );
              }) })
            ] }, ce.id);
          }) : (
            /* Standard Client Workspace Navigation preserved untouched */
            /* @__PURE__ */ t(Ie, { children: [
              /* @__PURE__ */ t("div", { children: [
                !le && /* @__PURE__ */ e("div", { className: "px-2 pb-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-500", children: "Workspace" }),
                /* @__PURE__ */ t("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("STAFF"),
                      className: `w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${c === "STAFF" ? "bg-[#5145E5] text-white" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"}`,
                      title: "Cashier / POS Counter",
                      children: /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ e(Ke, { className: "w-4 h-4 shrink-0" }),
                        !le && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Cashier / POS" })
                      ] })
                    }
                  ),
                  m && /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("CLINIC_ADMIN"),
                      className: `w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${c === "CLINIC_ADMIN" ? "bg-[#5145E5] text-white" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"}`,
                      title: "Store / Clinic Admin",
                      children: [
                        /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                          /* @__PURE__ */ e(xt, { className: "w-4 h-4 shrink-0" }),
                          !le && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Store Admin" })
                        ] }),
                        !le && I + p > 0 && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-bold text-[10px]", children: I + p })
                      ]
                    }
                  ),
                  b && /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => i("SUPER_ADMIN"),
                      className: "w-full p-2.5 rounded-lg flex items-center gap-2.5 hover:bg-white/[0.06] text-indigo-300 hover:text-white transition cursor-pointer",
                      title: "Return to Enterprise Super Admin",
                      children: [
                        /* @__PURE__ */ e(ct, { className: "w-4 h-4 shrink-0" }),
                        !le && /* @__PURE__ */ e("span", { className: "font-semibold text-xs truncate", children: "Super Admin Console" })
                      ]
                    }
                  )
                ] })
              ] }),
              c === "CLINIC_ADMIN" && /* @__PURE__ */ t("div", { className: "space-y-1 pt-2 border-t border-white/[0.08]", children: [
                !le && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => K((ce) => !ce),
                    className: "w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer",
                    children: [
                      /* @__PURE__ */ e("span", { children: X ? "Clinic Admin" : h ? "Restaurant Admin" : j ? "Pharmacy Admin" : "Store Admin" }),
                      /* @__PURE__ */ e(_t, { className: `w-3.5 h-3.5 transition-transform ${re ? "" : "-rotate-90"}` })
                    ]
                  }
                ),
                (re || le) && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: [
                  { id: "APPROVALS_AND_REPORTS", label: "Financial Reports & Closing", icon: Ye },
                  { id: "INVENTORY", label: X ? "Pharmacy & Medicine Stock" : h ? "Food Menu & Recipe Stocks" : j ? "Pharmacy Stock & Expiry" : "Inventory & Stock Management", icon: vt },
                  ...X && G.patientsLedger !== !1 ? [{ id: "TREATMENT_CATALOG", label: "Treatment Catalog & Dues", icon: ot }] : [],
                  { id: "STAFF", label: h ? "Waiters & Cashier Accounts" : "Staff / Cashier Accounts", icon: lt },
                  { id: "SUBSCRIPTION", label: "Subscription & License Key", icon: Ot },
                  { id: "AUDIT_SMS", label: "Audit Logs & History", icon: va }
                ].map((ce) => {
                  const ge = ce.icon, v = M === ce.id;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => f(ce.id),
                      className: `w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${v ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                      title: ce.label,
                      children: [
                        /* @__PURE__ */ e(ge, { className: "w-3.5 h-3.5 shrink-0" }),
                        !le && /* @__PURE__ */ e("span", { className: "truncate", children: ce.label })
                      ]
                    },
                    ce.id
                  );
                }) })
              ] }),
              c === "STAFF" && /* @__PURE__ */ t("div", { className: "space-y-1 pt-2 border-t border-white/[0.08]", children: [
                !le && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => R((ce) => !ce),
                    className: "w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer",
                    children: [
                      /* @__PURE__ */ e("span", { children: "POS Counter" }),
                      /* @__PURE__ */ e(_t, { className: `w-3.5 h-3.5 transition-transform ${U ? "" : "-rotate-90"}` })
                    ]
                  }
                ),
                (U || le) && /* @__PURE__ */ e("div", { className: "space-y-0.5", children: [
                  ...G.pos !== !1 ? [{ id: "POS", label: h ? "1. Dine-In Tables & POS" : "1. Fast POS Billing & Cart", icon: Ke }] : [],
                  ...X && G.patientsLedger !== !1 ? [{ id: "PATIENTS_LEDGER", label: "2. Patient Sessions & Ledger", icon: ot }] : [],
                  ...G.inventory !== !1 ? [{ id: "STOCK_ENTRY", label: h ? "3. Menu Items & Ingredients" : j ? "3. Medicines & Formulations" : "3. Stock Entry & Barcodes", icon: Ha }] : [],
                  { id: "RECENT_SALES", label: h ? "4. Completed Orders & Bills" : "4. Completed Invoices", icon: Je }
                ].map((ce) => {
                  const ge = ce.icon, v = N === ce.id;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => x(ce.id),
                      className: `w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${v ? "bg-[#5145E5] text-white font-semibold" : "text-slate-400 hover:text-white hover:bg-white/[0.06]"}`,
                      title: ce.label,
                      children: [
                        /* @__PURE__ */ e(ge, { className: "w-3.5 h-3.5 shrink-0" }),
                        !le && /* @__PURE__ */ e("span", { className: "truncate", children: ce.label })
                      ]
                    },
                    ce.id
                  );
                }) })
              ] })
            ] })
          )
        }
      ),
      /* @__PURE__ */ e("div", { className: "p-3 border-t border-white/[0.08] shrink-0", children: le ? /* @__PURE__ */ e(
        "a",
        {
          href: "https://wa.me/923131094557",
          target: "_blank",
          rel: "noreferrer",
          className: "w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-indigo-300 flex items-center justify-center mx-auto",
          title: "Technical Support",
          children: /* @__PURE__ */ e(ba, { className: "w-4 h-4" })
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
              /* @__PURE__ */ e(ba, { className: "w-3 h-3" }),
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
  onSelectRole: c,
  canViewClinicAdmin: i,
  canViewSuperAdmin: m,
  currentTenant: b,
  allTenants: o = [],
  platformBrand: A,
  loggedInUser: y,
  isOnline: M = !0,
  offlineQueueCount: f = 0,
  onSyncOffline: N,
  pendingDiscountsCount: x = 0,
  pendingClinicResetCount: I = 0,
  pendingSuperResetCount: p = 0,
  saasNotifications: C = [],
  saasUnreadCount: g = 0,
  liveSocketToast: F,
  onDismissToast: k,
  theme: H = "light",
  themePreference: D = "light",
  onSetTheme: Q,
  onToggleTheme: u,
  onOpenProfileModal: _,
  onOpenBilling: O,
  onOpenMobileScannerModal: re,
  onOpenInstallModal: K,
  onLogout: U,
  currentSectionTitle: R,
  activeSuperAdminPage: q = "overview",
  onSelectSuperAdminPage: w,
  onSelectTenant: se,
  saasCustomers: te = []
}) {
  const [X, h] = r(!1), [j, ne] = r(!1), [P, T] = r(!1), [G, ie] = r(""), [ee, ve] = r(null), be = nt(null), le = nt(null), ce = nt(null), ge = l === "SUPER_ADMIN" && m;
  Se(() => {
    const B = (oe) => {
      oe?.detail && ve(oe.detail);
    };
    return window.addEventListener("dn-ent-telemetry-updated", B), () => window.removeEventListener("dn-ent-telemetry-updated", B);
  }, []), Se(() => {
    const B = (fe) => {
      be.current && !be.current.contains(fe.target) && h(!1), le.current && !le.current.contains(fe.target) && ne(!1), ce.current && !ce.current.contains(fe.target) && T(!1);
    }, oe = (fe) => {
      (fe.ctrlKey || fe.metaKey) && fe.key.toLowerCase() === "k" ? ge && (fe.preventDefault(), T(!0)) : fe.key === "Escape" && (h(!1), ne(!1), T(!1));
    };
    return document.addEventListener("mousedown", B), document.addEventListener("keydown", oe), () => {
      document.removeEventListener("mousedown", B), document.removeEventListener("keydown", oe);
    };
  }, [ge]);
  const v = ge ? Ta(q) : [
    b?.name || y?.tenantName || "Workspace",
    l === "CLINIC_ADMIN" ? R || "Store Admin" : `POS · ${R || "Counter"}`
  ], V = ee?.notifications && ee.notifications.length ? ee.notifications : C, d = Number(ee ? ee.unreadCount ?? ee.commercialMetrics?.unreadNotifications ?? 0 : g || 0), z = Number(ee ? ee.pendingResetCount ?? p ?? 0 : p || 0), E = ee?.customers && ee.customers.length ? ee.customers : te, Z = ge ? d + z : Number(x || 0) + Number(I || 0) + (b?.subscription?.state === "GRACE_PERIOD" ? 1 : 0), he = ge ? Xs(G, o, E) : [];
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
          children: /* @__PURE__ */ e(ha, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ t("nav", { "aria-label": "Breadcrumb", className: "min-w-0 flex items-center gap-1.5 text-xs sm:text-sm", children: [
        v.map((B, oe) => {
          const fe = oe === v.length - 1;
          return /* @__PURE__ */ t(Oa.Fragment, { children: [
            oe > 0 && /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0 hidden sm:inline" }),
            /* @__PURE__ */ e(
              "span",
              {
                className: fe ? "dn-ent-heading font-semibold text-slate-900 dark:text-slate-50 truncate" : "dn-ent-secondary text-slate-600 dark:text-slate-300 font-medium truncate hidden sm:inline",
                children: B
              }
            )
          ] }, oe);
        }),
        !ge && /* @__PURE__ */ e("span", { className: "hidden md:inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 ml-1 shrink-0", children: Zs(b) })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
      !ge && /* @__PURE__ */ t(Ie, { children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: `hidden sm:flex px-2.5 py-1 rounded-full text-[11px] font-semibold items-center gap-1.5 border ${M ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800" : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800"}`,
            children: [
              M ? /* @__PURE__ */ e($i, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ e(Ei, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { className: "text-[10px]", children: M ? "Online" : "Offline" })
            ]
          }
        ),
        f > 0 && M && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: N,
            className: "px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ e(At, { className: "w-3 h-3 animate-spin" }),
              /* @__PURE__ */ t("span", { children: [
                "Sync (",
                f,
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
              onClick: () => c("STAFF"),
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
              onClick: () => c("CLINIC_ADMIN"),
              className: `px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${l === "CLINIC_ADMIN" ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-600 dark:text-slate-400"}`,
              children: [
                /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Admin" })
              ]
            }
          )
        ] })
      ] }),
      ge && /* @__PURE__ */ t("div", { className: "relative", ref: ce, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => T((B) => !B),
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
        P && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl z-50 overflow-hidden", children: [
          /* @__PURE__ */ t("div", { className: "p-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2", children: [
            /* @__PURE__ */ e(tt, { className: "w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" }),
            /* @__PURE__ */ e(
              "input",
              {
                autoFocus: !0,
                type: "text",
                value: G,
                onChange: (B) => ie(B.target.value),
                placeholder: "Jump to page, business, or customer...",
                className: "w-full text-xs bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400"
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "max-h-72 overflow-y-auto p-1.5 space-y-0.5", children: he.length === 0 ? /* @__PURE__ */ e("div", { className: "p-4 text-center text-xs text-slate-600 dark:text-slate-300", children: "No matching pages, businesses, or customers." }) : he.map((B, oe) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                T(!1), ie(""), B.kind === "business" && B.tenant && se ? w && w("pos-all") : w && w(B.pageId);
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
            `${B.kind}_${B.id}_${oe}`
          )) })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "relative", ref: le, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => ne((B) => !B),
            className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer relative transition",
            title: "Notifications",
            "aria-label": "Notification Center",
            children: [
              Z > 0 ? /* @__PURE__ */ e(va, { className: "w-4 h-4 text-indigo-600 dark:text-indigo-400" }) : /* @__PURE__ */ e(Mt, { className: "w-4 h-4" }),
              Z > 0 && /* @__PURE__ */ e("span", { className: "absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center", children: Z > 99 ? "99+" : Z })
            ]
          }
        ),
        j && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl py-2.5 z-50", children: [
          /* @__PURE__ */ t("div", { className: "px-4 pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between", children: [
            /* @__PURE__ */ t("span", { className: "font-semibold text-xs text-slate-900 dark:text-white", children: [
              "Notifications (",
              Z,
              " unread)"
            ] }),
            ge && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => {
                  ne(!1), w && w("platform-support-notifications");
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
              k && /* @__PURE__ */ e("button", { type: "button", onClick: k, className: "text-slate-400 hover:text-slate-600", children: "×" })
            ] }),
            ge && p > 0 && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  ne(!1), w && w("platform-support-notifications");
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
            ge && (V || []).slice(0, 4).map((B) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  ne(!1), w && w("platform-support-notifications");
                },
                className: "w-full text-left p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 border border-slate-100 dark:border-slate-800 cursor-pointer",
                children: [
                  /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-100 truncate", children: B.title }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300 truncate mt-0.5", children: B.message })
                ]
              },
              B.id
            )),
            !ge && x > 0 && /* @__PURE__ */ e(
              "div",
              {
                onClick: () => {
                  c("CLINIC_ADMIN"), ne(!1);
                },
                className: "p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 cursor-pointer",
                children: /* @__PURE__ */ t("div", { className: "font-semibold text-amber-900 dark:text-amber-200", children: [
                  x,
                  " Pending Discount Request(s)"
                ] })
              }
            ),
            Z === 0 && !F && (V || []).length === 0 && /* @__PURE__ */ t("div", { className: "py-5 text-center text-slate-400 text-xs", children: [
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
          onClick: u,
          className: "p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer transition",
          title: `Switch to ${H === "dark" ? "Light" : "Dark"} Mode`,
          "aria-label": "Toggle theme",
          children: H === "dark" ? /* @__PURE__ */ e(ya, { className: "w-4 h-4 text-amber-400" }) : /* @__PURE__ */ e(ga, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ t("div", { className: "relative", ref: be, children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => h((B) => !B),
            className: "flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer transition",
            "aria-label": "User profile and workspace menu",
            children: [
              /* @__PURE__ */ e("div", { className: "w-7 h-7 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center overflow-hidden shrink-0", children: A?.logoUrl && m ? /* @__PURE__ */ e("img", { src: A.logoUrl, alt: "Brand", className: "w-full h-full object-contain bg-white p-0.5" }) : (y?.name || "UA").slice(0, 2).toUpperCase() }),
              /* @__PURE__ */ t("div", { className: "hidden md:block text-left leading-tight", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[120px]", children: y?.name || "Super Admin" }),
                /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[120px]", children: y?.role === "SUPER_ADMIN" ? "Platform Owner" : y?.role === "CLINIC_ADMIN" ? "Store Admin" : "POS Counter" })
              ] }),
              /* @__PURE__ */ e(_t, { className: "w-3.5 h-3.5 text-slate-400 hidden sm:block" })
            ]
          }
        ),
        X && /* @__PURE__ */ t("div", { className: "absolute right-0 mt-2 w-72 dn-ent-card shadow-xl py-2.5 z-50 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "px-4 pb-2.5 border-b border-slate-200 dark:border-slate-800", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-sm text-slate-900 dark:text-white truncate", children: y?.name || "Platform Owner" }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5", children: [
              "@",
              y?.username || "superadmin",
              " • ",
              y?.role || l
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
                    h(!1), c("SUPER_ADMIN");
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
                    h(!1), c("CLINIC_ADMIN");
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
                    h(!1), c("STAFF");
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
                  h(!1), _ && _();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Ma, { className: "w-3.5 h-3.5 text-indigo-500" }),
                  /* @__PURE__ */ e("span", { children: "Account & Branding" })
                ]
              }
            ),
            K && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  h(!1), K();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5 text-indigo-500" }),
                  /* @__PURE__ */ e("span", { children: "Install Desktop / Mobile App" })
                ]
              }
            ),
            !ge && i && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  h(!1), O && O();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(Ot, { className: "w-3.5 h-3.5 text-emerald-500" }),
                  /* @__PURE__ */ e("span", { children: "Subscription & Billing" })
                ]
              }
            ),
            !ge && re && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  h(!1), re();
                },
                className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium",
                children: [
                  /* @__PURE__ */ e(xs, { className: "w-3.5 h-3.5 text-violet-500" }),
                  /* @__PURE__ */ e("span", { children: "Pair Barcode Scanner" })
                ]
              }
            ),
            Q && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1 p-1 mt-1 rounded-lg bg-slate-100 dark:bg-slate-800", children: [
              { id: "light", label: "Light", Ic: ya },
              { id: "dark", label: "Dark", Ic: ga },
              { id: "system", label: "Auto", Ic: Ai }
            ].map(({ id: B, label: oe, Ic: fe }) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => Q(B),
                className: `py-1 rounded-md text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer ${D === B ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"}`,
                children: [
                  /* @__PURE__ */ e(fe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: oe })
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
                h(!1), U && U();
              },
              className: "w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer font-semibold",
              children: [
                /* @__PURE__ */ e(Ca, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Sign Out" })
              ]
            }
          ) })
        ] })
      ] })
    ] })
  ] }) });
}
function Me({ title: a, subtitle: n, category: s, badge: l, actions: c }) {
  return /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800", children: [
    /* @__PURE__ */ t("div", { className: "min-w-0", children: [
      s && /* @__PURE__ */ e("div", { className: "text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-0.5", children: s }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
        /* @__PURE__ */ e("h1", { className: "dn-ent-heading text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate", children: a }),
        l
      ] }),
      n && /* @__PURE__ */ e("p", { className: "dn-ent-secondary text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed", children: n })
    ] }),
    c && /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: c })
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
  badge: c,
  tone: i = "indigo",
  active: m = !1,
  onClick: b
}) {
  const o = {
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
    rose: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400",
    slate: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
  }[i] || "bg-indigo-50 text-indigo-600";
  return /* @__PURE__ */ t(
    b ? "button" : "div",
    {
      type: b ? "button" : void 0,
      onClick: b,
      className: `dn-ent-card ${b ? "dn-ent-card-hover cursor-pointer text-left w-full" : ""} ${m ? "ring-2 ring-indigo-600 border-indigo-500" : ""} p-4 flex flex-col justify-between transition`,
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ e("span", { className: "dn-ent-secondary text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug", children: a }),
          l && /* @__PURE__ */ e("span", { className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${o}`, children: /* @__PURE__ */ e(l, { className: "w-3.5 h-3.5" }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "mt-2.5 flex items-baseline justify-between gap-2 flex-wrap", children: [
          /* @__PURE__ */ e("span", { className: "dn-ent-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 dn-ent-tabular", children: n }),
          c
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
        onChange: (c) => n(c.target.value),
        placeholder: s,
        className: "w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
      }
    )
  ] });
}
function Xt({ search: a, onSearchChange: n, searchPlaceholder: s, filters: l = [], rightActions: c }) {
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
    c && /* @__PURE__ */ e("div", { className: "flex items-center gap-2 shrink-0", children: c })
  ] });
}
function qi({ page: a, pageSize: n, total: s, onPageChange: l }) {
  const c = Math.max(1, Math.ceil(s / n));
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
          onClick: () => l(a - 1),
          className: "px-2.5 py-1 rounded-md dn-ent-btn-secondary disabled:opacity-40 cursor-pointer flex items-center gap-1",
          children: [
            /* @__PURE__ */ e(dn, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ e("span", { children: "Prev" })
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "px-2 font-medium dn-ent-tabular", children: [
        a,
        " / ",
        c
      ] }),
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          disabled: a >= c,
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
  emptyDescription: c = "Adjust your search or filters to view results.",
  page: i = 1,
  pageSize: m = 12,
  onPageChange: b
}) {
  const o = b ? n.slice((i - 1) * m, i * m) : n;
  return !n || n.length === 0 ? /* @__PURE__ */ t("div", { className: "dn-ent-card p-8 text-center", children: [
    /* @__PURE__ */ e(Ln, { className: "w-7 h-7 mx-auto text-slate-500 dark:text-slate-400 mb-2" }),
    /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: l }),
    /* @__PURE__ */ e("div", { className: "text-xs text-slate-600 dark:text-slate-300 mt-1", children: c })
  ] }) : /* @__PURE__ */ t("div", { className: "dn-ent-table-wrap", children: [
    /* @__PURE__ */ t("table", { className: "dn-ent-table", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: a.map((A) => /* @__PURE__ */ e("th", { className: A.thClassName || "", children: A.header }, A.key)) }) }),
      /* @__PURE__ */ e("tbody", { children: o.map((A, y) => /* @__PURE__ */ e("tr", { children: a.map((M) => /* @__PURE__ */ e("td", { className: M.tdClassName || "", children: M.render ? M.render(A, y) : A[M.key] }, M.key)) }, s ? s(A, y) : y)) })
    ] }),
    b && /* @__PURE__ */ e(qi, { page: i, pageSize: m, total: n.length, onPageChange: b })
  ] });
}
function $t({ open: a, onClose: n, title: s, subtitle: l, children: c, footer: i }) {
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
      /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: c }),
      i && /* @__PURE__ */ e("div", { className: "px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-end gap-2", children: i })
    ] })
  ] }) : null;
}
function Zt({
  open: a,
  onClose: n,
  onConfirm: s,
  title: l,
  message: c,
  confirmLabel: i = "Confirm",
  tone: m = "rose",
  busy: b = !1
}) {
  return a ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[1px] flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "dn-ent-card max-w-md w-full p-5 space-y-4 shadow-xl", children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${m === "rose" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400" : "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"}`,
          children: /* @__PURE__ */ e(Na, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ t("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-900 dark:text-white", children: l }),
        /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed", children: c })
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
          disabled: b,
          onClick: s,
          className: `px-3.5 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer disabled:opacity-50 ${m === "rose" ? "bg-rose-600 hover:bg-rose-700" : "bg-indigo-600 hover:bg-indigo-700"}`,
          children: b ? "Working..." : i
        }
      )
    ] })
  ] }) }) : null;
}
function yt({ kind: a = "empty", title: n, description: s, onRetry: l }) {
  return /* @__PURE__ */ t("div", { className: "dn-ent-card p-8 text-center", children: [
    a === "loading" ? /* @__PURE__ */ e(Pi, { className: "w-6 h-6 mx-auto text-indigo-600 animate-spin mb-2" }) : a === "error" ? /* @__PURE__ */ e(Na, { className: "w-6 h-6 mx-auto text-rose-500 mb-2" }) : /* @__PURE__ */ e(Ln, { className: "w-6 h-6 mx-auto text-slate-400 mb-2" }),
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
  onNavigate: c,
  onRefreshAll: i,
  loadingSaas: m = !1
}) {
  const [b, o] = Oa.useState("ALL"), A = b === "ALL" ? a : a.filter((R) => String(R?.vertical || "").toUpperCase() === b), y = A.filter((R) => (R?.subscription?.state || "ACTIVE") === "ACTIVE"), M = A.filter((R) => String(R?.planType || "").toUpperCase().includes("TRIAL")), f = A.filter((R) => (R?.subscription?.state || "ACTIVE") === "ACTIVE" && !String(R?.planType || "").toUpperCase().includes("TRIAL")), N = A.filter((R) => ["LOCKED", "GRACE_PERIOD", "SUSPENDED"].includes(String(R?.subscription?.state || "").toUpperCase())), x = f.reduce((R, q) => R + Number(q?.monthlyFee || 0), 0), I = n?.commercialMetrics || {}, p = Array.isArray(n?.recentPurchases) ? n.recentPurchases : [], C = Array.isArray(n?.recentNotifications) ? n.recentNotifications : [], g = b === "ALL" ? a.length + Number(I.totalCustomers || 0) : A.length, F = b === "ALL" ? y.length + Number(I.activePaidCustomers || 0) + Number(I.freeTrialCustomers || 0) : y.length, k = b === "ALL" ? f.length + Number(I.activePaidCustomers || 0) : f.length, H = b === "ALL" ? M.length + Number(I.freeTrialCustomers || 0) : M.length, D = b === "ALL" ? N.length + Number(I.expiredSubscriptions || 0) + Number(I.cancelledSubscriptions || 0) : N.length, Q = Number(I.unreadNotifications || 0) + Number(I.pendingPaymentsCount || 0) + Number(l || 0), u = Array.isArray(I.chartSeries) ? I.chartSeries : [], _ = Math.max(10, ...u.map((R) => Number(R.revenueUsd || 0))), O = {
    RESTAURANT: a.filter((R) => R.vertical === "RESTAURANT").length,
    CLINIC_HMS: a.filter((R) => R.vertical === "CLINIC_HMS").length,
    PHARMACY: a.filter((R) => R.vertical === "PHARMACY").length,
    RETAIL_MART: a.filter((R) => !["RESTAURANT", "CLINIC_HMS", "PHARMACY"].includes(R.vertical)).length
  }, re = s?.settings?.connectionHealth || {}, K = re.status || "unknown", U = re.model || s?.settings?.routineModel || "gemini-3.5-flash-lite";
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
              onClick: () => c("software-preview"),
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(Pa, { className: "w-3.5 h-3.5 text-indigo-600" }),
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
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        { id: "ALL", label: "All Platform", count: a.length },
        { id: "RESTAURANT", label: "Restaurant POS", count: O.RESTAURANT },
        { id: "RETAIL_MART", label: "Retail POS", count: O.RETAIL_MART },
        { id: "PHARMACY", label: "Pharmacy POS", count: O.PHARMACY },
        { id: "CLINIC_HMS", label: "Clinic HMS", count: O.CLINIC_HMS }
      ].map((R) => /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => o(R.id),
          className: `px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition inline-flex items-center gap-1.5 ${b === R.id ? "bg-[#435ac2] text-white shadow-xs" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
          children: [
            /* @__PURE__ */ e("span", { children: R.label }),
            /* @__PURE__ */ e("span", { className: `px-1.5 py-0.2 rounded-full text-[10px] ${b === R.id ? "bg-white/20 text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"}`, children: R.count })
          ]
        },
        R.id
      )) }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => c("saas-overview"), className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "NOVA AI SaaS" }),
        /* @__PURE__ */ e("a", { href: "/admin/rankpulse/", target: "_blank", rel: "noopener noreferrer", className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer no-underline", children: "RankPulse Admin ↗" })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ e(
        ke,
        {
          label: "Total Registered Businesses",
          value: g,
          subtext: `${a.length} POS/HMS stores · ${Number(I.totalCustomers || 0)} AI SaaS orgs`,
          icon: Gt,
          tone: "indigo",
          onClick: () => c("pos-all")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Active Customers",
          value: F,
          subtext: `${y.length} active POS · ${Number(I.activePaidCustomers || 0) + Number(I.freeTrialCustomers || 0)} active AI SaaS`,
          icon: Xe,
          tone: "emerald",
          onClick: () => c("saas-customers")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Paid Subscriptions",
          value: k,
          subtext: `${f.length} POS paid · ${Number(I.activePaidCustomers || 0)} AI SaaS paid`,
          icon: Ot,
          tone: "indigo",
          onClick: () => c("saas-subscriptions")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Monthly Recurring Revenue",
          value: `$${Number(I.mrrUsd || 0).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          subtext: `AI SaaS USD · POS/HMS: Rs. ${x.toLocaleString()}/mo`,
          icon: Rs,
          tone: "emerald",
          badge: /* @__PURE__ */ e(me, { tone: "indigo", children: "USD + PKR split" }),
          onClick: () => c("finance-revenue")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Collected Revenue (AI SaaS)",
          value: `$${Number(I.collectedRevenueUsd || 0).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          subtext: `Sandbox excluded ($${Number(I.sandboxVolumeUsd || 0).toFixed(2)} sim)`,
          icon: wi,
          tone: "emerald",
          onClick: () => c("finance-purchases")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Free Trials",
          value: H,
          subtext: `${M.length} POS 3-day · ${Number(I.freeTrialCustomers || 0)} AI SaaS trials`,
          icon: wa,
          tone: "amber",
          onClick: () => c("saas-subscriptions")
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Suspended / Expired Accounts",
          value: D,
          subtext: `${N.length} POS grace/locked · ${Number(I.expiredSubscriptions || 0)} SaaS expired`,
          icon: _a,
          tone: "rose",
          onClick: () => c("saas-subscriptions", { filter: "expired" })
        }
      ),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Important System Alerts",
          value: Q,
          subtext: `${l} resets · ${Number(I.pendingPaymentsCount || 0)} pending claims · ${Number(I.unreadNotifications || 0)} alerts`,
          icon: va,
          tone: Q > 0 ? "rose" : "slate",
          onClick: () => c("platform-support-notifications")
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
              onClick: () => c("finance-revenue"),
              className: "text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
              children: "Full Report →"
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "mt-4", children: u.length === 0 ? /* @__PURE__ */ e("div", { className: "h-36 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs text-slate-600 dark:text-slate-300", children: "No verified paid AI SaaS revenue recorded yet in active date window." }) : /* @__PURE__ */ t("div", { className: "space-y-2", children: [
          /* @__PURE__ */ e("div", { className: "h-36 flex items-end gap-3 pt-3 border-b border-slate-200 dark:border-slate-800 pb-2", children: u.slice(-12).map((R) => {
            const q = Math.max(8, Math.round(Number(R.revenueUsd || 0) / _ * 100));
            return /* @__PURE__ */ t("div", { className: "flex-1 max-w-[44px] flex flex-col items-center gap-1 group", title: `${R.date}: $${Number(R.revenueUsd || 0).toFixed(2)}`, children: [
              /* @__PURE__ */ e("div", { className: "w-full bg-slate-100 dark:bg-slate-800 rounded-t-md h-28 flex items-end overflow-hidden", children: /* @__PURE__ */ e(
                "div",
                {
                  className: "w-full bg-[#5145E5] rounded-t-md transition-all",
                  style: { height: `${q}%` }
                }
              ) }),
              /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400 truncate max-w-full", children: String(R.date || "").slice(5) })
            ] }, R.date);
          }) }),
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300", children: [
            /* @__PURE__ */ t("span", { children: [
              "MRR: ",
              /* @__PURE__ */ t("strong", { className: "text-slate-800 dark:text-white dn-ent-tabular", children: [
                "$",
                Number(I.mrrUsd || 0).toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ t("span", { children: [
              "Gross Contribution: ",
              /* @__PURE__ */ t("strong", { className: "text-emerald-600 dark:text-emerald-400 dn-ent-tabular", children: [
                "$",
                Number(I.grossContributionUsd || 0).toFixed(2)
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
                x.toLocaleString(),
                " ",
                /* @__PURE__ */ e("span", { className: "text-[10px] font-normal text-slate-600 dark:text-slate-400", children: "/mo recurring" })
              ] })
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => c("pos-all"),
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
                  Number(I.verifiedInstallations || 0),
                  " Installs"
                ] })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white mt-3", children: "NOVA AI for Business" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1", children: [
                Number(I.totalCustomers || 0),
                " orgs · ",
                Number(I.totalAssistants || 0),
                " assistants · Controlled Beta"
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200 dn-ent-tabular", children: [
                "$",
                Number(I.mrrUsd || 0).toFixed(2),
                " ",
                /* @__PURE__ */ e("span", { className: "text-[10px] font-normal text-slate-500", children: "USD MRR" })
              ] })
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => c("saas-overview"),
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
                /* @__PURE__ */ e("span", { className: "w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center", children: /* @__PURE__ */ e(Nn, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ e(me, { tone: K === "connected" ? "emerald" : "amber", children: K === "connected" ? "Connected" : "Ready" })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white mt-3", children: "NOVA AI Intelligence" }),
              /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate", children: [
                "Model: ",
                U,
                " ",
                re.latencyMs ? `(${re.latencyMs}ms)` : ""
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
                onClick: () => c("nova-overview"),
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
              onClick: () => c("finance-purchases"),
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
        ) : /* @__PURE__ */ e("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: p.slice(0, 5).map((R) => /* @__PURE__ */ t("div", { className: "py-2.5 flex items-center justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-slate-800 dark:text-slate-100 truncate", children: R.organizationName || R.org_name || R.organization_id }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate", children: [
              R.plan_id,
              " · ",
              R.payment_method || R.provider,
              " · ",
              String(R.created_at || "").slice(0, 10)
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ t("div", { className: "font-bold text-slate-900 dark:text-white dn-ent-tabular", children: [
              "$",
              (R.amount_usd !== void 0 ? Number(R.amount_usd) : Number(R.amount_cents || 0) / 100).toFixed(2)
            ] }),
            /* @__PURE__ */ e(me, { tone: R.status === "paid" || R.status === "manual_verified" ? "emerald" : "amber", children: R.status })
          ] })
        ] }, R.id)) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Recent Platform Activity" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => c("platform-support-notifications"),
              className: "text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
              children: "Notification Center →"
            }
          )
        ] }),
        C.length === 0 ? /* @__PURE__ */ e(
          yt,
          {
            kind: "empty",
            title: "No recent commercial activity",
            description: "Customer registrations, trials, purchases and system alerts appear here as events occur."
          }
        ) : /* @__PURE__ */ e("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: C.slice(0, 5).map((R) => /* @__PURE__ */ t("div", { className: "py-2.5 flex items-start justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-slate-800 dark:text-slate-100 truncate", children: R.title }),
            /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5", children: R.message })
          ] }),
          /* @__PURE__ */ e(me, { tone: R.is_read ? "neutral" : "indigo", children: R.is_read ? "Read" : "New" })
        ] }, R.id)) })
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
  canViewSuperAdmin: c = !1
}) {
  const i = Wt.some((g) => g.key === n?.vertical) ? n.vertical : "RESTAURANT", [m, b] = r(i), [o, A] = r(
    () => n?.subdomain || a[0]?.subdomain || ""
  ), [y, M] = r("CLINIC_ADMIN"), [f, N] = r(""), x = Ne(() => {
    const g = a.filter((F) => F.vertical === m);
    return g.length > 0 ? g : a;
  }, [a, m]), I = Ne(() => a.find((g) => g.subdomain === o) || x[0] || n || null, [a, x, o, n]), p = Wt.find((g) => g.key === m) || Wt[0], C = () => {
    if (!c) {
      N("Unauthorized: Super Admin role required.");
      return;
    }
    try {
      localStorage.setItem("digitalsnova_active_sector", m);
      const g = new URL(window.location.href);
      g.searchParams.set("sector", m), I?.subdomain && g.searchParams.set("store", I.subdomain), window.history.replaceState(null, "", g.toString());
    } catch {
    }
    I?.subdomain && s && s(I.subdomain), l && l(y);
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
    c ? /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("div", { className: "lg:col-span-7 dn-ent-card p-5 space-y-4", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "1. Select Software Industry" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: "Choose one of the 4 supported DigitalsNova POS & HMS verticals." })
        ] }),
        /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: Wt.map((g) => {
          const F = g.icon, k = m === g.key, H = a.filter((D) => D.vertical === g.key).length;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "data-preview-industry": g.key,
              onClick: () => {
                b(g.key);
                const D = a.find((Q) => Q.vertical === g.key);
                D?.subdomain && A(D.subdomain);
              },
              className: `p-4 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${k ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-[#5145E5]" : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900"}`,
              children: [
                /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: `w-9 h-9 rounded-lg flex items-center justify-center ${k ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`,
                      children: /* @__PURE__ */ e(F, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ t(me, { tone: k ? "indigo" : "neutral", children: [
                    H,
                    " stores"
                  ] })
                ] }),
                /* @__PURE__ */ t("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: g.label }),
                  /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed", children: g.description })
                ] }),
                /* @__PURE__ */ t("div", { className: "text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 dn-ent-tabular", children: [
                  "Standard Tier: Rs. ",
                  g.monthlyPkr.toLocaleString(),
                  "/mo"
                ] })
              ]
            },
            g.key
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
                  value: I?.subdomain || "",
                  onChange: (g) => A(g.target.value),
                  className: "w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white",
                  children: a.length === 0 ? /* @__PURE__ */ e("option", { value: "", children: "No registered businesses yet" }) : a.map((g) => /* @__PURE__ */ t("option", { value: g.subdomain, children: [
                    g.name,
                    " (",
                    g.subdomain,
                    ".digitalsnova.com · ",
                    g.vertical,
                    ")"
                  ] }, g.id || g.subdomain))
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
                  onClick: () => M("CLINIC_ADMIN"),
                  className: `p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${y === "CLINIC_ADMIN" ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"}`,
                  children: [
                    /* @__PURE__ */ e(xt, { className: "w-4 h-4 shrink-0" }),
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
                  onClick: () => M("STAFF"),
                  className: `p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${y === "STAFF" ? "border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"}`,
                  children: [
                    /* @__PURE__ */ e(Ke, { className: "w-4 h-4 shrink-0" }),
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
              /* @__PURE__ */ e(Ue, { className: "w-3.5 h-3.5 text-emerald-500" }),
              /* @__PURE__ */ e("span", { children: "Preview Launch Summary" })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Industry: ",
              /* @__PURE__ */ e("strong", { children: p.label })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-300", children: [
              "Tenant: ",
              /* @__PURE__ */ e("strong", { children: I?.name || "Active Workspace" })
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
          f && /* @__PURE__ */ e("div", { className: "p-2.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium", children: f })
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            "data-action": "launch-software-preview",
            disabled: !I,
            onClick: C,
            className: "w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50",
            children: [
              /* @__PURE__ */ e(Pa, { className: "w-4 h-4" }),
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
  onMarkSaasNotificationRead: c,
  onMarkAllSaasRead: i,
  onRefreshSaas: m,
  onOpenSaaSSupportModule: b
}) {
  const [o, A] = r("ALL"), [y, M] = r(""), [f, N] = r(() => {
    try {
      return JSON.parse(localStorage.getItem("dn_sa_read_notif_ids") || "[]");
    } catch {
      return [];
    }
  }), [x, I] = r({}), [p, C] = r([]), [g, F] = r(!1), [k, H] = r("ALERTS"), [D, Q] = r([]), [u, _] = r([]), [O, re] = r([]), [K, U] = r({ configured: null, provider: "", from: "", host: "", port: 0 }), [R, q] = r(null), [w, se] = r("digitalsnovaofficial@gmail.com"), [te, X] = r(!1), [h, j] = r(!1), [ne, P] = r(""), T = async () => {
    F(!0);
    try {
      const v = localStorage.getItem("dn_nova_auth_token") || "", d = await (await fetch("/api/nova-saas.php?action=sa_support_list", {
        headers: v ? { Authorization: `Bearer ${v}` } : {},
        credentials: "include"
      })).json();
      d?.ok && Array.isArray(d.tickets) && C(d.tickets);
    } catch {
    }
    F(!1);
  }, G = async () => {
    X(!0);
    try {
      const v = localStorage.getItem("dn_nova_auth_token") || "", d = await (await fetch("/api/sync.php?action=get_leads", {
        headers: v ? { Authorization: `Bearer ${v}` } : {},
        credentials: "include"
      })).json();
      d?.success && (Q(Array.isArray(d.leads) ? d.leads : []), _(Array.isArray(d.queue) ? d.queue : []), re(Array.isArray(d.transactionalQueue) ? d.transactionalQueue : []), typeof d.smtpConfigured == "boolean" && q(d.smtpConfigured), U({
        configured: d.smtpConfigured,
        provider: d.smtpProvider || "gmail_smtp",
        from: d.smtpFrom || "",
        host: d.smtpHost || "",
        port: Number(d.smtpPort || 0)
      }), d.ownerEmail && se(d.ownerEmail));
    } catch {
    }
    X(!1);
  }, ie = async () => {
    j(!0), P("");
    try {
      const v = localStorage.getItem("dn_nova_auth_token") || "", d = await (await fetch("/api/sync.php?action=retry_owner_emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...v ? { Authorization: `Bearer ${v}` } : {}
        },
        credentials: "include",
        body: JSON.stringify({})
      })).json();
      d?.success ? (P(`Retried ${d.retried || 0} message(s), delivered ${d.delivered || 0}.`), await G()) : P(d?.error || "Retry failed.");
    } catch {
      P("Network error retrying email queue.");
    }
    j(!1);
  };
  Se(() => {
    T(), G();
  }, []);
  const ee = (v) => {
    const V = Array.from(/* @__PURE__ */ new Set([...f, v]));
    N(V);
    try {
      localStorage.setItem("dn_sa_read_notif_ids", JSON.stringify(V));
    } catch {
    }
  }, ve = Ne(() => {
    const v = [];
    return (a || []).forEach((V) => {
      const d = String(V.event_type || "").toLowerCase();
      let z = "SYSTEM";
      d.includes("reg") || d.includes("trial") || d.includes("customer") ? z = "REGISTRATIONS" : d.includes("purchase") || d.includes("payment") || d.includes("manual") || d.includes("verify") ? z = "PURCHASES" : (d.includes("sub") || d.includes("expire") || d.includes("renew") || d.includes("cancel")) && (z = "SUBSCRIPTIONS"), v.push({
        id: V.id,
        source: "saas",
        category: z,
        title: V.title || V.event_type || "Platform Notification",
        message: V.message || "",
        timestamp: V.created_at || (/* @__PURE__ */ new Date()).toISOString(),
        unread: !V.is_read,
        raw: V
      });
    }), (s || []).forEach((V) => {
      v.push({
        id: `reset_${V.id}`,
        source: "pos_reset",
        category: "SYSTEM",
        title: `Account Recovery: @${V.username || V.subdomain || "User"}`,
        message: `${V.tenantName || V.subdomain || "Tenant"} requested a password reset (${V.status || "PENDING"}).`,
        timestamp: V.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
        unread: V.status === "PENDING" && !f.includes(`reset_${V.id}`),
        raw: V
      });
    }), (p || []).forEach((V) => {
      v.push({
        id: `ticket_${V.id}`,
        source: "ticket",
        category: "SUPPORT",
        title: `Support Ticket: ${V.subject}`,
        message: `${V.org_name || V.organization_id} (${V.priority || "normal"}) — ${V.message || ""}`,
        timestamp: V.created_at || (/* @__PURE__ */ new Date()).toISOString(),
        unread: String(V.status || "").toLowerCase() === "open" && !f.includes(`ticket_${V.id}`),
        raw: V
      });
    }), v.sort((V, d) => new Date(d.timestamp).getTime() - new Date(V.timestamp).getTime());
  }, [a, s, p, f]), be = Ne(() => {
    const v = y.trim().toLowerCase();
    return ve.filter((V) => !(o !== "ALL" && V.category !== o || v && !`${V.title} ${V.message}`.toLowerCase().includes(v)));
  }, [ve, o, y]), le = ve.filter((v) => v.unread).length, ce = [
    { id: "ALL", label: "All Alerts" },
    { id: "REGISTRATIONS", label: "Registrations" },
    { id: "PURCHASES", label: "Purchases & Payments" },
    { id: "SUBSCRIPTIONS", label: "Subscriptions" },
    { id: "SUPPORT", label: "Support Tickets" },
    { id: "SYSTEM", label: "System & Resets" }
  ], ge = (v) => {
    switch (v) {
      case "REGISTRATIONS":
        return kt;
      case "PURCHASES":
        return Ke;
      case "SUPPORT":
        return ba;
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
        badge: /* @__PURE__ */ t(me, { tone: le > 0 ? "rose" : "emerald", children: [
          le,
          " Unread"
        ] }),
        actions: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                m && m(), T(), G();
              },
              className: "px-3 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(At, { className: `w-3.5 h-3.5 ${g || te ? "animate-spin" : ""}` }),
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
                const v = ve.filter((V) => V.source !== "saas").map((V) => V.id);
                N(v);
                try {
                  localStorage.setItem("dn_sa_read_notif_ids", JSON.stringify(v));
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
          className: `px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${k === "ALERTS" ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`,
          children: [
            /* @__PURE__ */ e(Mt, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ t("span", { children: [
              "Platform Alerts (",
              ve.length,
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
          className: `px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${k === "LEADS_EMAIL" ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`,
          children: [
            /* @__PURE__ */ e(Vn, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ t("span", { children: [
              "Leads & Email Delivery (",
              D.length,
              ")"
            ] })
          ]
        }
      )
    ] }),
    k === "LEADS_EMAIL" ? /* @__PURE__ */ t("div", { className: "space-y-4", children: [
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { className: "space-y-1", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ t("span", { className: "text-xs font-bold text-slate-900 dark:text-white", children: [
              "Owner Notification Inbox: ",
              w
            ] }),
            /* @__PURE__ */ e(me, { tone: R ? "emerald" : "amber", children: R === null ? "Checking SMTP..." : R ? `SMTP Ready (${K.provider || "configured"})` : "Missing DIGITALSNOVA_SMTP_PASS" }),
            K.from && /* @__PURE__ */ t(me, { tone: "neutral", children: [
              "From: ",
              K.from
            ] })
          ] }),
          /* @__PURE__ */ t("p", { className: "text-xs text-slate-600 dark:text-slate-400", children: [
            "Owner Alerts — Sent: ",
            u.filter((v) => v.status === "sent").length,
            " • Failed: ",
            u.filter((v) => v.status === "failed").length,
            "  |  Customer Transactional — Sent: ",
            O.filter((v) => v.status === "sent").length,
            " • Failed: ",
            O.filter((v) => v.status === "failed").length
          ] }),
          ne && /* @__PURE__ */ e("p", { className: "text-xs font-medium text-indigo-600 dark:text-indigo-400", children: ne })
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            disabled: h,
            onClick: ie,
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-60",
            children: [
              /* @__PURE__ */ e(Mi, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: h ? "Retrying..." : "Retry Failed Emails" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 space-y-3", children: [
        /* @__PURE__ */ t("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300", children: [
          "Captured Website & Tool Leads (",
          D.length,
          ")"
        ] }),
        D.length === 0 ? /* @__PURE__ */ e(yt, { kind: "empty", title: "No leads recorded yet", description: "Contact forms, RankPulse PDF unlocks, booking requests and inquiry submissions appear here." }) : /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left text-xs", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Date" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Contact" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Source" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Interest / Notes" }),
            /* @__PURE__ */ e("th", { className: "py-2 font-semibold", children: "Email Status" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-slate-800/70", children: D.slice(0, 60).map((v) => /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-500 whitespace-nowrap", children: String(v.createdAt || "").slice(0, 16).replace("T", " ") }),
            /* @__PURE__ */ t("td", { className: "py-2.5 pr-3", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-white", children: v.name || "Visitor" }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-500", children: [
                v.email,
                v.phone ? ` • ${v.phone}` : ""
              ] })
            ] }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3", children: /* @__PURE__ */ e(me, { tone: "indigo", children: v.source || "WEB" }) }),
            /* @__PURE__ */ t("td", { className: "py-2.5 pr-3 max-w-xs truncate text-slate-600 dark:text-slate-300", children: [
              Array.isArray(v.services) && v.services.length ? v.services.join(", ") : v.package || "Inquiry",
              v.preferredDate ? ` • Slot: ${v.preferredDate} ${v.preferredWindow || ""} ${v.timezone || ""}` : "",
              v.message ? ` — ${v.message}` : ""
            ] }),
            /* @__PURE__ */ e("td", { className: "py-2.5", children: /* @__PURE__ */ e(me, { tone: v.emailDeliveryStatus === "sent" ? "emerald" : "rose", children: v.emailDeliveryStatus || "queued" }) })
          ] }, v.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 space-y-3", children: [
        /* @__PURE__ */ t("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300", children: [
          "Customer Transactional Email Log (",
          O.length,
          ")"
        ] }),
        O.length === 0 ? /* @__PURE__ */ e(yt, { kind: "empty", title: "No customer transactional emails yet", description: "Customer welcome, email verification, staff invite and OTP recovery emails appear here." }) : /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left text-xs", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Time" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Recipient" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Event" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Subject" }),
            /* @__PURE__ */ e("th", { className: "py-2 font-semibold", children: "Status" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-slate-800/70", children: O.slice(0, 60).map((v) => /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-500 whitespace-nowrap", children: String(v.lastAttemptAt || v.createdAt || "").slice(0, 16).replace("T", " ") }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-medium text-slate-900 dark:text-white", children: v.recipient }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-600 dark:text-slate-300", children: v.eventType }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 max-w-xs truncate text-slate-700 dark:text-slate-200", children: v.subject }),
            /* @__PURE__ */ e("td", { className: "py-2.5", children: /* @__PURE__ */ e(me, { tone: v.status === "sent" ? "emerald" : "rose", children: v.status === "sent" ? "sent" : `failed${v.lastError ? ` (${v.lastError})` : ""}` }) })
          ] }, v.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-4 space-y-3", children: [
        /* @__PURE__ */ t("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300", children: [
          "Owner SMTP Delivery Log (",
          u.length,
          ")"
        ] }),
        u.length === 0 ? /* @__PURE__ */ e(yt, { kind: "empty", title: "No email delivery logs yet", description: "Every owner notification attempt is logged here with status and retry count." }) : /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left text-xs", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Time" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Event" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Subject" }),
            /* @__PURE__ */ e("th", { className: "py-2 pr-3 font-semibold", children: "Attempts" }),
            /* @__PURE__ */ e("th", { className: "py-2 font-semibold", children: "Status" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-slate-800/70", children: u.slice(0, 60).map((v) => /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-500 whitespace-nowrap", children: String(v.lastAttemptAt || v.createdAt || "").slice(0, 16).replace("T", " ") }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono text-[11px] text-slate-700 dark:text-slate-300", children: v.eventType }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 max-w-sm truncate text-slate-900 dark:text-white", children: v.subject }),
            /* @__PURE__ */ e("td", { className: "py-2.5 pr-3 font-mono", children: v.attempts || 1 }),
            /* @__PURE__ */ e("td", { className: "py-2.5", children: /* @__PURE__ */ e(me, { tone: v.status === "sent" ? "emerald" : "rose", children: v.status === "sent" ? "sent" : `failed${v.lastError ? ` (${v.lastError})` : ""}` }) })
          ] }, v.id)) })
        ] }) })
      ] })
    ] }) : /* @__PURE__ */ t(Ie, { children: [
      /* @__PURE__ */ e(
        Xt,
        {
          search: y,
          onSearchChange: M,
          searchPlaceholder: "Search alerts, stores, or ticket subjects...",
          filters: /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: ce.map((v) => {
            const V = v.id === "ALL" ? ve.length : ve.filter((z) => z.category === v.id).length, d = o === v.id;
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => A(v.id),
                className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${d ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
                children: [
                  v.label,
                  " (",
                  V,
                  ")"
                ]
              },
              v.id
            );
          }) })
        }
      ),
      /* @__PURE__ */ e("div", { className: "space-y-2.5", children: be.length === 0 ? /* @__PURE__ */ e(
        yt,
        {
          kind: "empty",
          title: "No notifications in this category",
          description: "When new registrations, payment claims, or alerts arrive, they appear here cleanly."
        }
      ) : be.map((v) => {
        const V = ge(v.category);
        return /* @__PURE__ */ t(
          "div",
          {
            className: `dn-ent-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${v.unread ? "border-l-4 border-l-[#5145E5]" : ""}`,
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
                /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0", children: /* @__PURE__ */ e(V, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                    /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-900 dark:text-white", children: v.title }),
                    /* @__PURE__ */ e(me, { tone: v.unread ? "indigo" : "neutral", children: v.category }),
                    v.unread && /* @__PURE__ */ e("span", { className: "w-2 h-2 rounded-full bg-[#5145E5]" })
                  ] }),
                  /* @__PURE__ */ e("p", { className: "text-xs text-slate-600 dark:text-slate-400 mt-1", children: v.message }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400 font-mono mt-1", children: String(v.timestamp || "").slice(0, 19).replace("T", " ") })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 flex-wrap", children: [
                v.source === "pos_reset" && v.raw?.status === "PENDING" && l && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ e(
                    "input",
                    {
                      type: "text",
                      placeholder: "New password",
                      value: x[v.raw.id] || "",
                      onChange: (d) => I((z) => ({ ...z, [v.raw.id]: d.target.value })),
                      className: "px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs w-32 bg-white dark:bg-slate-900"
                    }
                  ),
                  /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        const d = (x[v.raw.id] || "123456").trim();
                        l(v.raw.id, { action: "APPROVE", newPassword: d });
                      },
                      className: "px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ e(lt, { className: "w-3 h-3" }),
                        /* @__PURE__ */ e("span", { children: "Approve Reset" })
                      ]
                    }
                  )
                ] }),
                v.source === "ticket" && b && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: b,
                    className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
                    children: "Manage Ticket"
                  }
                ),
                v.unread && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      v.source === "saas" && c ? c(v.raw.id) : ee(v.id);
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
          v.id
        );
      }) })
    ] })
  ] });
}
function Ki({ onRefreshAll: a }) {
  const [n, s] = r([]), [l, c] = r([]), [i, m] = r([]), [b, o] = r(!1), [A, y] = r(!1), [M, f] = r(!1), [N, x] = r(""), I = async () => {
    o(!0);
    try {
      const k = localStorage.getItem("dn_nova_auth_token") || "", D = await (await fetch("/api/sync.php?action=backup_inventory", {
        headers: k ? { Authorization: `Bearer ${k}` } : {},
        credentials: "include"
      })).json();
      D?.success && (s(Array.isArray(D.inventory) ? D.inventory : []), c(Array.isArray(D.backups) ? D.backups : []));
    } catch {
    }
    o(!1);
  };
  Se(() => {
    I();
  }, []);
  const p = async () => {
    y(!0), x("");
    try {
      const k = localStorage.getItem("dn_nova_auth_token") || "";
      (await (await fetch("/api/sync.php?action=create_backup", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...k ? { Authorization: `Bearer ${k}` } : {} },
        credentials: "include",
        body: JSON.stringify({})
      })).json())?.success && (x("Verified platform snapshot saved securely in protected server storage."), await I());
    } finally {
      y(!1);
    }
  }, C = async () => {
    if (i.length !== 0) {
      y(!0), x("");
      try {
        const k = localStorage.getItem("dn_nova_auth_token") || "", D = await (await fetch("/api/sync.php?action=cleanup_test_accounts", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...k ? { Authorization: `Bearer ${k}` } : {} },
          credentials: "include",
          body: JSON.stringify({ ids: i })
        })).json();
        D?.success && (x(`Pre-cleanup snapshot (${D.backupFile}) saved. Removed ${D.removedCount} selected test account(s).`), m([]), f(!1), await I(), a && a());
      } finally {
        y(!1);
      }
    }
  }, g = n.filter((k) => k.classification === "QA_TEST_CANDIDATE"), F = (k) => m((H) => H.includes(k) ? H.filter((D) => D !== k) : [...H, k]);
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
          /* @__PURE__ */ t("button", { type: "button", onClick: I, className: "px-3 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(At, { className: `w-3.5 h-3.5 ${b ? "animate-spin" : ""}` }),
            /* @__PURE__ */ e("span", { children: "Scan Inventory" })
          ] }),
          /* @__PURE__ */ t("button", { type: "button", disabled: A, onClick: p, className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ e("span", { children: "Create Snapshot Now" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ e(ke, { label: "Total POS/HMS Tenants", value: n.length, icon: Ia, tone: "indigo" }),
      /* @__PURE__ */ e(ke, { label: "Flagged QA/Test Candidates", value: g.length, subtext: "Never removed automatically", icon: dt, tone: "amber" }),
      /* @__PURE__ */ e(ke, { label: "Server Backups Stored", value: l.length, icon: Ue, tone: "emerald" })
    ] }),
    N && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300", children: N }),
    /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-3", children: [
      /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Workspace Account Inventory" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500", children: "Select confirmed obsolete QA/test rows only. A full pre-cleanup backup snapshot is created automatically before deletion." })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          g.length > 0 && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => m(g.map((k) => k.id)),
              className: "px-3 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
              children: [
                "Select All QA Candidates (",
                g.length,
                ")"
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              disabled: i.length === 0 || A,
              onClick: () => f(!0),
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
        /* @__PURE__ */ e("tbody", { children: n.map((k) => {
          const H = k.classification === "QA_TEST_CANDIDATE";
          return /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("input", { type: "checkbox", checked: i.includes(k.id), onChange: () => F(k.id) }) }),
            /* @__PURE__ */ t("td", { children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-white", children: k.name }),
              /* @__PURE__ */ e("div", { className: "text-[11px] font-mono text-slate-500", children: k.subdomain })
            ] }),
            /* @__PURE__ */ e("td", { className: "text-xs", children: k.email || "—" }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(me, { tone: "neutral", children: k.vertical }) }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(me, { tone: H ? "amber" : "emerald", children: H ? "QA Test Candidate" : "Customer / Standard" }) })
          ] }, k.id || k.subdomain);
        }) })
      ] }) })
    ] }),
    /* @__PURE__ */ e(
      Zt,
      {
        open: M,
        title: "Confirm Obsolete QA Cleanup",
        description: `A full backup snapshot will be written first, then ${i.length} selected account(s) and their workspaces will be permanently deleted.`,
        confirmLabel: A ? "Cleaning..." : "Backup & Delete Selected",
        onConfirm: C,
        onCancel: () => f(!1)
      }
    )
  ] });
}
const La = {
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
  onUpdateTenant: c,
  onDeleteTenant: i,
  onOpenKeyGenerator: m,
  onOpenPreview: b
}) {
  const [o, A] = r(""), [y, M] = r("ALL"), [f, N] = r(1), [x, I] = r(!1), [p, C] = r(null), [g, F] = r(null), [k, H] = r(null), [D, Q] = r(!1), [u, _] = r(""), [O, re] = r({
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
  }), K = Ne(() => {
    const h = o.trim().toLowerCase();
    return n.filter((j) => {
      if (a !== "ALL" && j.vertical !== a) return !1;
      const ne = String(j?.subscription?.state || "ACTIVE").toUpperCase(), P = String(j?.planType || "").toUpperCase().includes("TRIAL");
      return !(y === "ACTIVE" && (ne !== "ACTIVE" || P) || y === "TRIAL" && !P || y === "GRACE_PERIOD" && ne !== "GRACE_PERIOD" || y === "LOCKED" && ne !== "LOCKED" || h && !`${j.name || ""} ${j.subdomain || ""} ${j.phone || ""} ${j.businessType || ""}`.toLowerCase().includes(h));
    });
  }, [n, a, y, o]), U = Ne(
    () => n.find((h) => h.id === p) || null,
    [n, p]
  ), R = (h) => {
    C(h.id), F({
      name: h.name || "",
      logoUrl: h.logoUrl || "",
      address: h.address || "",
      phone: h.phone || "",
      planType: h.planType || "MONTHLY",
      cycleDays: Number(h.cycleDays || 30),
      monthlyFee: Number(h.monthlyFee || 4999),
      adminPin: h.adminPin || "1234",
      adminName: h.adminUser?.name || `${h.name} Admin`,
      adminUsername: h.adminUser?.username || `admin.${h.subdomain}`,
      adminPassword: h.adminUser?.password || "123",
      enabledModules: h.enabledModules || { pos: !0, inventory: !0, patientsLedger: h.vertical === "CLINIC_HMS" }
    });
  }, q = async (h) => {
    if (h.preventDefault(), !!l) {
      Q(!0), _("");
      try {
        await l(O), I(!1), _(`Registered "${O.name}" successfully.`), re((j) => ({ ...j, name: "", subdomain: "", phone: "", address: "", adminName: "", adminUsername: "" }));
      } catch (j) {
        _(`Error: ${j.message}`);
      } finally {
        Q(!1);
      }
    }
  }, w = async (h) => {
    if (h.preventDefault(), !(!U || !g || !c)) {
      Q(!0), _("");
      try {
        await c(U.id, {
          name: g.name,
          logoUrl: g.logoUrl,
          address: g.address,
          phone: g.phone,
          planType: g.planType,
          cycleDays: Number(g.cycleDays || 30),
          monthlyFee: Number(g.monthlyFee || 0),
          adminPin: g.adminPin,
          enabledModules: g.enabledModules,
          adminUser: {
            ...U.adminUser || {},
            name: g.adminName,
            username: g.adminUsername,
            password: g.adminPassword
          }
        }), C(null), F(null), _(`Updated "${g.name}" cleanly.`);
      } catch (j) {
        _(`Error: ${j.message}`);
      } finally {
        Q(!1);
      }
    }
  }, se = La[a] || La.ALL, te = K.filter((h) => (h?.subscription?.state || "ACTIVE") === "ACTIVE").length, X = K.reduce((h, j) => h + Number(j.monthlyFee || 0), 0);
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · POS & HMS",
        title: se.title,
        subtitle: se.sub,
        badge: /* @__PURE__ */ t(me, { tone: "indigo", children: [
          K.length,
          " Businesses"
        ] }),
        actions: /* @__PURE__ */ t(Ie, { children: [
          b && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: b,
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer",
              children: "Software Preview"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => I(!0),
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
    u && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 flex items-center justify-between", children: [
      /* @__PURE__ */ e("span", { children: u }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => _(""), className: "text-slate-400 hover:text-slate-700", children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ e(ke, { label: "Businesses in View", value: K.length, icon: Xe, tone: "indigo" }),
      /* @__PURE__ */ e(ke, { label: "Active Subscriptions", value: te, icon: Ia, tone: "emerald" }),
      /* @__PURE__ */ e(
        ke,
        {
          label: "Monthly Recurring (PKR)",
          value: `Rs. ${X.toLocaleString()}`,
          subtext: "POS/HMS tier fees in PKR",
          icon: Ra,
          tone: "slate"
        }
      )
    ] }),
    /* @__PURE__ */ e(
      Xt,
      {
        search: o,
        onSearchChange: (h) => {
          A(h), N(1);
        },
        searchPlaceholder: "Search business name, subdomain, phone...",
        filters: /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: ["ALL", "ACTIVE", "TRIAL", "GRACE_PERIOD", "LOCKED"].map((h) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => {
              M(h), N(1);
            },
            className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${y === h ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
            children: h.replace("_", " ")
          },
          h
        )) })
      }
    ),
    /* @__PURE__ */ e(
      He,
      {
        rows: K,
        page: f,
        pageSize: 10,
        onPageChange: N,
        rowKey: (h) => h.id || h.subdomain,
        emptyTitle: "No matching POS or HMS businesses",
        emptyDescription: "Click Register Business to provision a new store or adjust filters.",
        columns: [
          {
            key: "name",
            header: "Business / Subdomain",
            render: (h) => /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: h.name }),
              /* @__PURE__ */ t("div", { className: "text-[11px] font-mono text-slate-600 dark:text-slate-300", children: [
                h.subdomain,
                ".digitalsnova.com"
              ] })
            ] })
          },
          {
            key: "vertical",
            header: "Industry",
            render: (h) => /* @__PURE__ */ e(me, { tone: "neutral", children: h.vertical || "RETAIL_MART" })
          },
          {
            key: "planType",
            header: "Plan",
            render: (h) => /* @__PURE__ */ t("div", { className: "text-xs", children: [
              /* @__PURE__ */ e("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: h.planType || "MONTHLY" }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                "Day ",
                h.billingCycleDay || 1,
                "/",
                h.cycleDays || 30
              ] })
            ] })
          },
          {
            key: "monthlyFee",
            header: "Monthly Fee",
            render: (h) => /* @__PURE__ */ t("span", { className: "font-semibold text-slate-900 dark:text-white dn-ent-tabular", children: [
              "Rs. ",
              Number(h.monthlyFee || 0).toLocaleString()
            ] })
          },
          {
            key: "status",
            header: "Status",
            render: (h) => {
              const j = String(h?.subscription?.state || "ACTIVE").toUpperCase();
              return /* @__PURE__ */ e(me, { tone: j === "ACTIVE" ? "emerald" : j === "GRACE_PERIOD" ? "amber" : "rose", children: j });
            }
          },
          {
            key: "actions",
            header: "Actions",
            render: (h) => /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => R(h),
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
                  onClick: () => m(h),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Generate License Key",
                  children: /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5 text-indigo-600" })
                }
              ),
              s && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => s(h.subdomain),
                  className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer",
                  title: "Open Business Portal",
                  children: /* @__PURE__ */ e(Yt, { className: "w-3.5 h-3.5 text-emerald-600" })
                }
              ),
              i && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => H(h),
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
        open: x,
        onClose: () => I(!1),
        title: "Register New POS / HMS Business",
        subtitle: "Provisions an isolated multi-tenant store workspace and admin login.",
        footer: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => I(!1), className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Cancel" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-create-biz-form", disabled: D, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: D ? "Provisioning..." : "Provision Business" })
        ] }),
        children: /* @__PURE__ */ t("form", { id: "dn-create-biz-form", onSubmit: q, className: "space-y-3 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name" }),
            /* @__PURE__ */ e("input", { required: !0, value: O.name, onChange: (h) => re({ ...O, name: h.target.value }), placeholder: "e.g. City Care Pharmacy", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Subdomain Slug" }),
              /* @__PURE__ */ e("input", { required: !0, value: O.subdomain, onChange: (h) => re({ ...O, subdomain: h.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }), placeholder: "citycare", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Industry Vertical" }),
              /* @__PURE__ */ t(
                "select",
                {
                  value: O.vertical,
                  onChange: (h) => {
                    const j = h.target.value;
                    re({
                      ...O,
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
              /* @__PURE__ */ e("input", { required: !0, value: O.adminUsername, onChange: (h) => re({ ...O, adminUsername: h.target.value }), placeholder: "admin.citycare", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Password" }),
              /* @__PURE__ */ e("input", { required: !0, value: O.adminPassword, onChange: (h) => re({ ...O, adminPassword: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Type" }),
              /* @__PURE__ */ t("select", { value: O.planType, onChange: (h) => re({ ...O, planType: h.target.value, cycleDays: h.target.value === "TRIAL_3_DAYS" ? 3 : h.target.value === "YEARLY" ? 365 : 30 }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial" }),
                /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly" }),
                /* @__PURE__ */ e("option", { value: "YEARLY", children: "Yearly" }),
                /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Cycle Days" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: O.cycleDays, onChange: (h) => re({ ...O, cycleDays: Number(h.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: O.monthlyFee, onChange: (h) => re({ ...O, monthlyFee: Number(h.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone" }),
              /* @__PURE__ */ e("input", { value: O.phone, onChange: (h) => re({ ...O, phone: h.target.value }), placeholder: "0300-0000000", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Owner PIN" }),
              /* @__PURE__ */ e("input", { value: O.adminPin, onChange: (h) => re({ ...O, adminPin: h.target.value }), maxLength: 6, className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      $t,
      {
        open: !!(U && g),
        onClose: () => {
          C(null), F(null);
        },
        title: U?.name || "Business Inspector",
        subtitle: U ? `${U.subdomain}.digitalsnova.com · ${U.vertical}` : "",
        footer: /* @__PURE__ */ t(Ie, { children: [
          U && s && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                const h = U.subdomain;
                C(null), F(null), s(h);
              },
              className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer mr-auto",
              children: "Open Portal →"
            }
          ),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            C(null), F(null);
          }, className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Close" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-edit-biz-form", disabled: D, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50", children: D ? "Saving..." : "Save Changes" })
        ] }),
        children: g && /* @__PURE__ */ t("form", { id: "dn-edit-biz-form", onSubmit: w, className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name" }),
              /* @__PURE__ */ e("input", { required: !0, value: g.name, onChange: (h) => F({ ...g, name: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone" }),
              /* @__PURE__ */ e("input", { value: g.phone, onChange: (h) => F({ ...g, phone: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Type" }),
              /* @__PURE__ */ t("select", { value: g.planType, onChange: (h) => F({ ...g, planType: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Trial" }),
                /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly" }),
                /* @__PURE__ */ e("option", { value: "YEARLY", children: "Yearly" }),
                /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Cycle Days" }),
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: g.cycleDays, onChange: (h) => F({ ...g, cycleDays: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: g.monthlyFee, onChange: (h) => F({ ...g, monthlyFee: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Username" }),
              /* @__PURE__ */ e("input", { value: g.adminUsername, onChange: (h) => F({ ...g, adminUsername: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Admin Password" }),
              /* @__PURE__ */ e("input", { value: g.adminPassword, onChange: (h) => F({ ...g, adminPassword: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Approval PIN" }),
              /* @__PURE__ */ e("input", { value: g.adminPin, onChange: (h) => F({ ...g, adminPin: h.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold", children: "Enabled Modules" }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-3", children: [
              { k: "pos", label: "POS Counter" },
              { k: "inventory", label: "Inventory Management" },
              { k: "patientsLedger", label: "Patients & Ledger (HMS)" }
            ].map((h) => /* @__PURE__ */ t("label", { className: "inline-flex items-center gap-1.5 cursor-pointer", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "checkbox",
                  checked: g.enabledModules?.[h.k] !== !1,
                  onChange: (j) => F({
                    ...g,
                    enabledModules: { ...g.enabledModules || {}, [h.k]: j.target.checked }
                  })
                }
              ),
              /* @__PURE__ */ e("span", { children: h.label })
            ] }, h.k)) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Zt,
      {
        open: !!k,
        onClose: () => H(null),
        onConfirm: async () => {
          k && i && (await i(k.id || k.subdomain), H(null));
        },
        title: "Delete Registered Business",
        message: `Permanently delete "${k?.name || ""}" (${k?.subdomain || ""}) and clear its tenant cache? This cannot be undone.`,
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
function Ji({
  safeTenants: a = [],
  safeLicenseKeys: n = [],
  onGenerateLicenseKey: s,
  onToggleLicenseKeyStatus: l,
  onDeleteLicenseKey: c
}) {
  const [i, m] = r(""), [b, o] = r(1), [A, y] = r(!1), [M, f] = r("UNASSIGNED"), [N, x] = r("MONTHLY"), [I, p] = r(30), [C, g] = r(6999), [F, k] = r(null), [H, D] = r(""), Q = Ne(() => {
    const _ = i.trim().toLowerCase();
    return n.filter((O) => _ ? `${O.keyCode || ""} ${O.tenantName || ""} ${O.planType || ""} ${O.status || ""}`.toLowerCase().includes(_) : !0);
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
            onClick: () => y(!0),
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
          m(_), o(1);
        },
        searchPlaceholder: "Search license code, store, or status..."
      }
    ),
    /* @__PURE__ */ e(
      He,
      {
        rows: Q,
        page: b,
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
                    navigator.clipboard?.writeText(_.keyCode || ""), k(_.id), setTimeout(() => k(null), 1500);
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
                  children: _.status === "ACTIVE" ? /* @__PURE__ */ e(zt, { className: "w-3.5 h-3.5 text-amber-500" }) : /* @__PURE__ */ e(Wn, { className: "w-3.5 h-3.5 text-emerald-500" })
                }
              ),
              c && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => c(_.id),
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
        open: A,
        onClose: () => y(!1),
        title: "Generate POS / HMS License Key",
        subtitle: "Creates an encrypted activation token redeemable inside a tenant portal.",
        footer: /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => y(!1), className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer", children: "Cancel" }),
          /* @__PURE__ */ e("button", { type: "submit", form: "dn-gen-license-form", className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Generate & Copy Key" })
        ] }),
        children: /* @__PURE__ */ t("form", { id: "dn-gen-license-form", onSubmit: async (_) => {
          if (_.preventDefault(), !!s)
            try {
              const O = a.find((K) => K.id === M), re = await s({
                tenantId: O ? O.id : "UNASSIGNED",
                planType: N,
                cycleDays: Number(I || 30),
                fee: Number(C || 0),
                notes: `Generated from License Management (${O ? O.name : "Universal"})`
              });
              re?.key?.keyCode && (navigator.clipboard?.writeText(re.key.keyCode), D(`Generated and copied license key: ${re.key.keyCode}`)), y(!1);
            } catch (O) {
              D(`Error: ${O.message}`);
            }
        }, className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Target Business" }),
            /* @__PURE__ */ t("select", { value: M, onChange: (_) => f(_.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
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
                value: N,
                onChange: (_) => {
                  const O = _.target.value;
                  x(O), O === "TRIAL_3_DAYS" ? (p(3), g(0)) : O === "MONTHLY" ? (p(30), g(6999)) : O === "YEARLY" ? (p(365), g(69990)) : O === "3_YEARS" && (p(1095), g(199e3));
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
              /* @__PURE__ */ e("input", { type: "number", min: "1", value: I, onChange: (_) => p(_.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Package Fee (PKR)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: C, onChange: (_) => g(_.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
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
      /* @__PURE__ */ e(ke, { label: "Verified Installations", value: Number(s.verifiedInstallations || 0), subtext: `${Number(s.verifiedDomainsCount || 0)} domains`, icon: Tn, tone: "emerald", onClick: () => n("saas-installations") }),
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
  const [s, l] = r([]), [c, i] = r(""), [m, b] = r("infrastructure"), [o, A] = r(""), [y, M] = r(""), [f, N] = r(!1), [x, I] = r(""), [p, C] = r(null), g = async () => {
    try {
      const D = localStorage.getItem("dn_nova_auth_token") || "", u = await (await fetch("/api/nova-saas.php?action=sa_usage_costs", {
        headers: D ? { Authorization: `Bearer ${D}` } : {},
        credentials: "include"
      })).json();
      u?.ok && l(Array.isArray(u.operatingExpenses) ? u.operatingExpenses : Array.isArray(u.expenses) ? u.expenses : []);
    } catch {
    }
  };
  Se(() => {
    Array.isArray(a?.expenses) && a.expenses.length > 0 && l(a.expenses), g();
  }, [a]);
  const F = a?.commercialMetrics || {}, k = async (D) => {
    if (D.preventDefault(), !(!c.trim() || Number(o) <= 0)) {
      N(!0), I("");
      try {
        const Q = localStorage.getItem("dn_nova_auth_token") || "", u = await fetch("/api/nova-saas.php?action=sa_expense_add", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...Q ? { Authorization: `Bearer ${Q}` } : {} },
          credentials: "include",
          body: JSON.stringify({ title: c.trim(), category: m, amountUsd: Number(o), notes: y })
        }), _ = await u.json();
        if (!u.ok || _.ok === !1) throw new Error(_.error || "Failed to add expense");
        i(""), A(""), M(""), I("Recorded operating expense cleanly."), await g(), n && n();
      } catch (Q) {
        I(`Error: ${Q.message}`);
      } finally {
        N(!1);
      }
    }
  }, H = async () => {
    if (p) {
      N(!0);
      try {
        const D = localStorage.getItem("dn_nova_auth_token") || "";
        await fetch("/api/nova-saas.php?action=sa_expense_delete", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...D ? { Authorization: `Bearer ${D}` } : {} },
          credentials: "include",
          body: JSON.stringify({ expenseId: p.id })
        }), C(null), await g(), n && n();
      } finally {
        N(!1);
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
    x && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: x }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: k, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Record Expense" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Expense Title" }),
          /* @__PURE__ */ e("input", { required: !0, value: c, onChange: (D) => i(D.target.value), placeholder: "e.g. Crawler Worker VPS", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Category" }),
            /* @__PURE__ */ t("select", { value: m, onChange: (D) => b(D.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "infrastructure", children: "Infrastructure" }),
              /* @__PURE__ */ e("option", { value: "ai_credits", children: "AI Credits" }),
              /* @__PURE__ */ e("option", { value: "support", children: "Support" }),
              /* @__PURE__ */ e("option", { value: "marketing", children: "Marketing" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Amount (USD)" }),
            /* @__PURE__ */ e("input", { required: !0, type: "number", step: "0.01", min: "0.01", value: o, onChange: (D) => A(D.target.value), placeholder: "12.00", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Notes" }),
          /* @__PURE__ */ e("input", { value: y, onChange: (D) => M(D.target.value), placeholder: "Invoice reference", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: f, className: "w-full py-2.5 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e($e, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: f ? "Saving..." : "Add Expense" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        He,
        {
          rows: s,
          rowKey: (D) => D.id,
          emptyTitle: "No recorded operating expenses",
          emptyDescription: "Expenses added here are subtracted cleanly from Commercial USD revenue.",
          columns: [
            { key: "title", header: "Expense", render: (D) => /* @__PURE__ */ e("span", { className: "font-semibold", children: D.title }) },
            { key: "category", header: "Category", render: (D) => /* @__PURE__ */ e(me, { tone: "neutral", children: D.category }) },
            { key: "amount", header: "Amount", render: (D) => /* @__PURE__ */ t("span", { className: "font-semibold dn-ent-tabular", children: [
              "$",
              (D.amount_usd !== void 0 ? Number(D.amount_usd) : Number(D.amount_cents || 0) / 100).toFixed(2)
            ] }) },
            { key: "date", header: "Recorded", render: (D) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-500 font-mono", children: String(D.created_at || D.incurred_at || "").slice(0, 10) }) },
            {
              key: "actions",
              header: "",
              render: (D) => /* @__PURE__ */ e("button", { type: "button", onClick: () => C(D), className: "p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer", title: "Delete expense", children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5 text-rose-500" }) })
            }
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e(
      Zt,
      {
        open: !!p,
        onClose: () => C(null),
        onConfirm: H,
        busy: f,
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
  notice: c
}) {
  const [i, m] = r(!1), b = a?.localAccounts?.customMethods || [];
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
    c && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800", children: c }),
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
              /* @__PURE__ */ e("button", { type: "button", onClick: () => m((o) => !o), className: "px-3 rounded-lg dn-ent-btn-secondary cursor-pointer", children: i ? "Hide" : "Show" })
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
        /* @__PURE__ */ e("div", { className: "space-y-3", children: b.map((o) => /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-5 gap-2 items-end", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Bank / Wallet" }),
            /* @__PURE__ */ e("input", { value: o.name || "", onChange: (A) => n((y) => ({ ...y, localAccounts: { ...y.localAccounts, customMethods: y.localAccounts.customMethods.map((M) => M.id === o.id ? { ...M, name: A.target.value } : M) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Account Title" }),
            /* @__PURE__ */ e("input", { value: o.title || "", onChange: (A) => n((y) => ({ ...y, localAccounts: { ...y.localAccounts, customMethods: y.localAccounts.customMethods.map((M) => M.id === o.id ? { ...M, title: A.target.value } : M) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "Account / Wallet #" }),
            /* @__PURE__ */ e("input", { value: o.number || "", onChange: (A) => n((y) => ({ ...y, localAccounts: { ...y.localAccounts, customMethods: y.localAccounts.customMethods.map((M) => M.id === o.id ? { ...M, number: A.target.value } : M) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-[11px] font-medium mb-1", children: "IBAN / Note" }),
            /* @__PURE__ */ e("input", { value: o.iban || o.note || "", onChange: (A) => n((y) => ({ ...y, localAccounts: { ...y.localAccounts, customMethods: y.localAccounts.customMethods.map((M) => M.id === o.id ? { ...M, iban: A.target.value } : M) } })), className: "w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => n((A) => ({ ...A, localAccounts: { ...A.localAccounts, customMethods: A.localAccounts.customMethods.filter((y) => y.id !== o.id) } })),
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
  const [s, l] = r(!1), [c, i] = r("");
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
              } catch (m) {
                i(`Error: ${m.message}`);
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
    c && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300", children: c }),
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
        rowKey: (m, b) => m.id || b,
        emptyTitle: "No cron runs logged in this session",
        emptyDescription: "Trigger the midnight cron above to audit billing cycle transitions and grace-period checks.",
        columns: [
          { key: "time", header: "Timestamp", render: (m) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: String(m.timestamp || m.createdAt || "").slice(0, 19).replace("T", " ") }) },
          { key: "type", header: "Job", render: (m) => /* @__PURE__ */ e(me, { tone: "indigo", children: m.type || "CRON" }) },
          { key: "msg", header: "Execution Detail", render: (m) => /* @__PURE__ */ e("span", { className: "text-xs text-slate-700 dark:text-slate-300", children: m.message || m.details || JSON.stringify(m) }) }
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
  onOpenInstallModal: c
}) {
  const [i, m] = r(a?.name || "DigitalsNova"), [b, o] = r(a?.logoUrl || "/assets/logo.png"), [A, y] = r({
    globalNoticeActive: !1,
    globalNotice: "",
    globalNoticeType: "INFO",
    maintenanceMode: !1,
    maintenanceMessage: "Scheduled system maintenance in progress. Offline POS records remain safe.",
    ...s || {}
  }), [M, f] = r(!1), [N, x] = r("");
  return Se(() => {
    s && typeof s == "object" && y((p) => ({ ...p, ...s }));
  }, [s]), /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Platform Management",
        title: "System Settings",
        subtitle: "Platform brand identity, broadcast banners, maintenance lock, Master HQ license and PWA installation.",
        actions: c && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: c,
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Install Desktop / Mobile App" })
            ]
          }
        )
      }
    ),
    N && /* @__PURE__ */ e("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300", children: N }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: async (p) => {
        if (p.preventDefault(), !!n) {
          f(!0);
          try {
            await n({ ...a || {}, name: i, logoUrl: b }), x("Platform branding saved cleanly.");
          } finally {
            f(!1);
          }
        }
      }, className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Platform Branding & Logo" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Platform Display Name" }),
          /* @__PURE__ */ e("input", { value: i, onChange: (p) => m(p.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Official Logo URL / Data URI" }),
          /* @__PURE__ */ t("div", { className: "flex gap-2 items-center", children: [
            /* @__PURE__ */ e("input", { value: b, onChange: (p) => o(p.target.value), className: "flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" }),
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
                    const C = p.target.files?.[0];
                    if (!C) return;
                    const g = new FileReader();
                    g.onload = (F) => typeof F.target?.result == "string" && o(F.target.result), g.readAsDataURL(C);
                  }
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: M, className: "px-4 py-2 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: "Save Platform Identity" })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Remote Portal Broadcast & Maintenance" }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 cursor-pointer font-semibold", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: !!A.globalNoticeActive, onChange: (p) => y({ ...A, globalNoticeActive: p.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Broadcast announcement inside client POS & Admin portals" })
        ] }),
        /* @__PURE__ */ e("input", { value: A.globalNotice || "", onChange: (p) => y({ ...A, globalNotice: p.target.value }), placeholder: "Client broadcast message...", className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 cursor-pointer font-semibold text-rose-600 dark:text-rose-400", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: !!A.maintenanceMode, onChange: (p) => y({ ...A, maintenanceMode: p.target.checked }) }),
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1", children: [
            /* @__PURE__ */ e(_a, { className: "w-3.5 h-3.5" }),
            " Enable Scheduled Maintenance Lock (non-SuperAdmin)"
          ] })
        ] }),
        l && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: M,
            onClick: async () => {
              f(!0);
              try {
                await l({ ...A, pushUpdate: !1 }), x("Remote portal configuration synced cleanly.");
              } finally {
                f(!1);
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
  const c = new URLSearchParams({ action: a });
  if (s && typeof s == "object")
    for (const [y, M] of Object.entries(s))
      M != null && M !== "" && c.set(y, String(M));
  const i = localStorage.getItem("dn_nova_auth_token") || "", m = localStorage.getItem("dn_nova_sa_local_key") || "", b = {};
  i && (b.Authorization = `Bearer ${i}`), m && (b["X-Nova-Sa-Key"] = m), n !== "GET" && (b["Content-Type"] = "application/json");
  const o = await fetch(`/api/nova-saas.php?${c.toString()}`, {
    method: n,
    headers: b,
    credentials: "include",
    body: n === "GET" ? void 0 : JSON.stringify(l || {})
  }), A = await o.json().catch(() => ({ ok: !1, error: "Invalid server response" }));
  return !o.ok && A.ok !== !1 && (A.ok = !1), A;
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
  const [l, c] = r([]), [i, m] = r(!0), [b, o] = r(""), [A, y] = r("ALL"), [M, f] = r("ALL"), [N, x] = r(1), [I, p] = r(null), [C, g] = r(null), [F, k] = r(!1), [H, D] = r(""), [Q, u] = r(null), [_, O] = r(null), [re, K] = r(null), [U, R] = r(null), q = async () => {
    m(!0);
    const P = await we("sa_customers_list");
    P?.ok && Array.isArray(P.customers) && c(P.customers), m(!1);
  };
  Se(() => {
    q();
  }, []);
  const w = async (P) => {
    p(P), g(null), u(null), O(null), K(null);
    const T = await we("sa_customer_detail", { params: { organizationId: P } });
    T?.ok && g(T);
  }, se = Ne(() => {
    const P = b.trim().toLowerCase();
    return l.filter((T) => {
      const G = String(T.accountType || T.account_type || "trial").toLowerCase();
      return !(A !== "ALL" && G !== A || M !== "ALL" && String(T.status || "active").toLowerCase() !== M || P && !`${T.id} ${T.name} ${T.ownerName} ${T.username} ${T.ownerEmail} ${T.primary_domain} ${T.detected_industry} ${T.phone} ${T.country}`.toLowerCase().includes(P));
    });
  }, [l, A, M, b]), te = async () => {
    if (U) {
      k(!0), D("");
      try {
        const { kind: P, org: T } = U;
        if (P === "reset_password") {
          const G = await we("sa_customer_reset_password", { method: "POST", body: { organizationId: T.id } });
          if (!G.ok) throw new Error(G.error || "Failed");
          u(G), D(`One-time temporary password generated and active sessions revoked for ${G.email}.`);
        } else if (P === "revoke_sessions") {
          const G = await we("sa_customer_revoke_sessions", { method: "POST", body: { organizationId: T.id } });
          if (!G.ok) throw new Error(G.error || "Failed");
          D(`Revoked active sessions (${G.revokedUsers || 1} user).`);
        } else if (P === "toggle_lock") {
          const G = !T.userLocked, ie = await we("sa_customer_update", { method: "POST", body: { organizationId: T.id, locked: G, status: G ? "suspended" : "active" } });
          if (!ie.ok) throw new Error(ie.error || "Failed");
          D(G ? "Customer account locked." : "Customer account unlocked.");
        } else if (P === "send_invite") {
          const G = await we("sa_customer_send_invite", { method: "POST", body: { organizationId: T.id, validDays: 7 } });
          if (!G.ok) throw new Error(G.error || "Failed");
          O(G), D(`Expiring account invitation generated for ${G.email}.`);
        }
        await q(), I && await w(I), n && n();
      } catch (P) {
        D(`Error: ${P.message}`);
      } finally {
        k(!1), R(null);
      }
    }
  }, X = async (P) => {
    k(!0);
    try {
      const T = await we("sa_support_enter", {
        method: "POST",
        body: { organizationId: P, reason: "Platform Owner workspace inspection", readOnly: !0, durationMinutes: 30 }
      });
      if (!T.ok) throw new Error(T.error || "Could not launch support session");
      K(T), D(`Support mode session started for ${T.organizationName} (Read-Only, expires in 30 mins).`);
    } catch (T) {
      D(`Error: ${T.message}`);
    } finally {
      k(!1);
    }
  }, h = a?.commercialMetrics || {}, j = l.filter((P) => P.isComplimentary || P.account_type === "complimentary").length, ne = l.filter((P) => P.registration_source === "manual_super_admin").length;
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
      /* @__PURE__ */ e(ke, { label: "Total Customers", value: l.length, subtext: `${ne} manual · ${l.length - ne} self-reg`, icon: Xe, tone: "indigo" }),
      /* @__PURE__ */ e(ke, { label: "Active Paid Customers", value: Number(h.activePaidCustomers || 0), subtext: "Excludes free & sandbox", icon: Ue, tone: "emerald" }),
      /* @__PURE__ */ e(ke, { label: "Complimentary / Lifetime", value: j, subtext: "$0 paid revenue contribution", icon: lt, tone: "amber" }),
      /* @__PURE__ */ e(ke, { label: "Free Trials", value: Number(h.freeTrialCustomers || 0), subtext: "14-day sandbox workspaces", icon: At, tone: "slate" })
    ] }),
    H && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 border-indigo-200 dark:border-indigo-800 flex items-center justify-between", children: [
      /* @__PURE__ */ e("span", { children: H }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => D(""), className: "text-slate-500 hover:text-slate-900 dark:text-slate-300", children: "×" })
    ] }),
    /* @__PURE__ */ e(
      Xt,
      {
        search: b,
        onSearchChange: (P) => {
          o(P), x(1);
        },
        searchPlaceholder: "Search ID, name, business, username, email, domain, country...",
        filters: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          nr.map((P) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                y(P.id), x(1);
              },
              className: `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${A === P.id ? "bg-[#5145E5] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
              children: P.label
            },
            P.id
          )),
          /* @__PURE__ */ t(
            "select",
            {
              value: M,
              onChange: (P) => {
                f(P.target.value), x(1);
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
        rows: se,
        page: N,
        pageSize: 10,
        onPageChange: x,
        rowKey: (P) => P.id,
        emptyTitle: i ? "Loading registered customers..." : "No customers match current filter",
        emptyDescription: "Self-registered businesses and manually provisioned accounts appear here.",
        columns: [
          {
            key: "identity",
            header: "Customer / Business",
            render: (P) => /* @__PURE__ */ t("div", { className: "min-w-[190px]", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: P.name }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-700 dark:text-slate-200", children: [
                P.ownerName || "—",
                " · @",
                P.username || "user"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: [
                P.id,
                " · ",
                P.ownerEmail
              ] })
            ] })
          },
          {
            key: "domain",
            header: "Website & Industry",
            render: (P) => /* @__PURE__ */ t("div", { className: "text-xs min-w-[140px]", children: [
              /* @__PURE__ */ e("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: P.primary_domain || "Pending URL" }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: P.detected_industry || "Not scanned" }),
              /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: [P.phone, P.country].filter(Boolean).join(" · ") || "No phone/country" })
            ] })
          },
          {
            key: "source",
            header: "Source & Access",
            render: (P) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ e(me, { tone: P.isComplimentary ? "amber" : P.account_type === "paid" ? "emerald" : "indigo", children: (P.accessType || P.account_type || "trial").replace(/_/g, " ") }),
              /* @__PURE__ */ t("div", { className: "text-[10px] text-slate-600 dark:text-slate-300", children: [
                P.registration_source === "manual_super_admin" ? "Manual Admin" : "Self-Registered",
                " · ",
                P.emailVerified ? "Email Verified" : "Unverified"
              ] })
            ] })
          },
          {
            key: "subscription",
            header: "Plan & Expiry",
            render: (P) => /* @__PURE__ */ t("div", { className: "text-xs", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50 uppercase", children: P.plan_id || "trial" }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: P.isLifetime ? "Lifetime Validity" : String(P.periodEnd || "").slice(0, 10) || "—" })
            ] })
          },
          {
            key: "usage",
            header: "Bots / Usage",
            render: (P) => /* @__PURE__ */ t("div", { className: "text-xs dn-ent-tabular", children: [
              /* @__PURE__ */ t("div", { className: "font-medium text-slate-900 dark:text-slate-100", children: [
                P.assistantsCount || 0,
                " bots · ",
                P.installationsCount || 0,
                " installs"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: [
                P.monthlyMessages || 0,
                " / ",
                P.msgLimit || 50,
                " msgs"
              ] }),
              /* @__PURE__ */ t("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: [
                "Paid: $",
                Number(P.verifiedPaidUsd || 0).toFixed(2)
              ] })
            ] })
          },
          {
            key: "status",
            header: "Status / Login",
            render: (P) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ e(me, { tone: P.status === "suspended" || P.userLocked ? "rose" : "emerald", children: P.userLocked ? "LOCKED" : String(P.status || "active").toUpperCase() }),
              /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-600 dark:text-slate-400", children: P.lastLoginAt ? `Login ${String(P.lastLoginAt).slice(0, 10)}` : `Reg ${String(P.created_at || "").slice(0, 10)}` })
            ] })
          },
          {
            key: "actions",
            header: "Actions",
            render: (P) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => w(P.id),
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
      $t,
      {
        open: !!I,
        onClose: () => p(null),
        title: C?.organization?.name || "Customer Account",
        subtitle: C?.users?.[0] ? `${C.users[0].name} (@${C.users[0].username || "user"}) · ${C.users[0].email}` : "Loading details...",
        footer: C && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            disabled: F,
            onClick: () => X(C.organization.id),
            className: "px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Enter Read-Only Support Studio" })
            ]
          }
        ),
        children: C && /* @__PURE__ */ t("div", { className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => R({ kind: "reset_password", org: C.organization, title: "Reset Customer Password", msg: "Generate a cryptographically random temporary password (displayed once) and require password change on next login? Existing sessions will be revoked immediately." }),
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
                onClick: () => R({ kind: "send_invite", org: C.organization, title: "Generate Account Invitation", msg: "Create a single-use expiring activation link (valid 7 days) so this customer can set their own password securely?" }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  /* @__PURE__ */ e(Vn, { className: "w-3.5 h-3.5 text-indigo-600" }),
                  /* @__PURE__ */ e("span", { children: "Send Invite Link" })
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => R({ kind: "revoke_sessions", org: C.organization, title: "Revoke Active Sessions", msg: "Invalidate all active JWT sessions for all users in this customer workspace?" }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  /* @__PURE__ */ e(Ca, { className: "w-3.5 h-3.5 text-amber-600" }),
                  /* @__PURE__ */ e("span", { children: "Revoke Sessions" })
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => R({
                  kind: "toggle_lock",
                  org: { ...C.organization, userLocked: C.users?.[0]?.locked },
                  title: C.users?.[0]?.locked ? "Unlock Account" : "Lock Customer Account",
                  msg: C.users?.[0]?.locked ? "Restore customer login and workspace access?" : "Immediately block customer login and suspend this workspace?"
                }),
                className: "p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2",
                children: [
                  C.users?.[0]?.locked ? /* @__PURE__ */ e(Wn, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ e(zt, { className: "w-3.5 h-3.5 text-rose-600" }),
                  /* @__PURE__ */ e("span", { children: C.users?.[0]?.locked ? "Unlock Account" : "Lock / Suspend" })
                ]
              }
            )
          ] }),
          Q && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-amber-900 dark:text-amber-200", children: "One-Time Temporary Credentials (Shown Once — Not Stored in Plaintext)" }),
            /* @__PURE__ */ t("div", { className: "font-mono text-slate-900 dark:text-white", children: [
              "Username/Email: ",
              Q.email
            ] }),
            /* @__PURE__ */ t("div", { className: "font-mono text-slate-900 dark:text-white", children: [
              "Temp Password: ",
              /* @__PURE__ */ e("strong", { children: Q.oneTimeTempPassword })
            ] }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => Ze(`Studio: ${location.origin}/nova-ai/studio/
Login: ${Q.email}
Temp Password: ${Q.oneTimeTempPassword}`), className: "px-2.5 py-1 rounded bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1", children: [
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
          re && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-emerald-900 dark:text-emerald-200", children: "Audited Support Workspace Ready (Read-Only Default)" }),
            /* @__PURE__ */ t("a", { href: re.studioUrl, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 underline", children: [
              /* @__PURE__ */ e("span", { children: "Open Customer NOVA Studio in New Tab" }),
              /* @__PURE__ */ e(Yt, { className: "w-3.5 h-3.5" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Subscription & Entitlements" }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Plan: ",
              /* @__PURE__ */ e("strong", { className: "uppercase", children: C.subscription?.plan_id }),
              " · Mode: ",
              /* @__PURE__ */ e("strong", { children: C.subscription?.access_type || C.subscription?.mode })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Messages Used: ",
              /* @__PURE__ */ t("strong", { children: [
                C.usageMonth?.messages || 0,
                " / ",
                C.subscription?.msg_limit || 50
              ] }),
              " · Spend Cap: ",
              /* @__PURE__ */ t("strong", { children: [
                "$",
                C.subscription?.spend_cap_usd ?? 25
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "text-slate-700 dark:text-slate-300", children: [
              "Assistants (",
              C.assistants?.length || 0,
              " / ",
              C.subscription?.bot_limit || 1,
              "): ",
              (C.assistants || []).map((P) => P.name).join(", ") || "None yet"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5", children: [
            /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Customer Account Delivery Summary" }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  const P = C.subscription || {}, T = C.users?.[0] || {}, G = C.assistants?.[0], ie = [
                    `Business: ${C.organization.name}`,
                    `Username: ${T.username || ""}`,
                    `Email: ${T.email || ""}`,
                    `Studio Login URL: ${location.origin}/nova-ai/studio/`,
                    `Plan: ${P.plan_id} (${P.access_type || P.mode})`,
                    `Validity: ${P.is_lifetime ? "Lifetime" : String(P.current_period_end || "").slice(0, 10)}`,
                    `Limits: ${P.bot_limit} assistants, ${P.msg_limit} msgs/mo, $${P.spend_cap_usd ?? 25} AI spend cap`,
                    `Assistant: ${G?.name || "Not created yet"}`,
                    G?.widget_id ? `Embed Snippet: <script src="https://digitalsnova.com/nova/embed.js" data-widget-id="${G.widget_id}" async><\/script>` : ""
                  ].filter(Boolean).join(`
`);
                  Ze(ie), D("Onboarding summary copied (credentials excluded cleanly).");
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
        onClose: () => R(null),
        onConfirm: te,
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
  }), [c, i] = r({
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
  }), [m, b] = r(!1), [o, A] = r(""), [y, M] = r(null);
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
      /* @__PURE__ */ t("form", { onSubmit: async (N) => {
        N.preventDefault(), b(!0), A(""), M(null);
        try {
          const x = await we("sa_customer_create", { method: "POST", body: c });
          if (!x.ok) throw new Error(x.error || "Failed to create customer");
          M(x), n && n();
        } catch (x) {
          A(x.message);
        } finally {
          b(!1);
        }
      }, className: "lg:col-span-7 dn-ent-card p-5 space-y-4 text-xs", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "1. Customer & Business Details" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Full Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: c.customerName, onChange: (N) => i({ ...c, customerName: N.target.value }), placeholder: "Ayesha Siddiqui", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Business Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: c.businessName, onChange: (N) => i({ ...c, businessName: N.target.value }), placeholder: "Luxe Atelier", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Username *" }),
            /* @__PURE__ */ e("input", { required: !0, value: c.username, onChange: (N) => i({ ...c, username: N.target.value }), placeholder: "luxe_atelier", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Registered Email *" }),
            /* @__PURE__ */ e("input", { required: !0, type: "email", value: c.email, onChange: (N) => i({ ...c, email: N.target.value }), placeholder: "owner@luxeatelier.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Phone Number" }),
            /* @__PURE__ */ e("input", { value: c.phone, onChange: (N) => i({ ...c, phone: N.target.value }), placeholder: "+92 300 0000000", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Country" }),
            /* @__PURE__ */ e("input", { value: c.country, onChange: (N) => i({ ...c, country: N.target.value }), placeholder: "Pakistan", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { className: "sm:col-span-2", children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Website URL" }),
            /* @__PURE__ */ e("input", { type: "url", value: c.websiteUrl, onChange: (N) => i({ ...c, websiteUrl: N.target.value }), placeholder: "https://example-business.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 pt-2", children: "2. Subscription, Quota & Spend Caps" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan Tier" }),
            /* @__PURE__ */ e("select", { value: c.planId, onChange: (N) => i({ ...c, planId: N.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: l.map((N) => /* @__PURE__ */ e("option", { value: N.id, children: N.name }, N.id)) })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ e("select", { value: c.accessType, onChange: (N) => i({ ...c, accessType: N.target.value, isLifetime: N.target.value === "complimentary_lifetime" }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: sr.map((N) => /* @__PURE__ */ e("option", { value: N.id, children: N.label }, N.id)) })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Duration (Days)" }),
            /* @__PURE__ */ e("input", { type: "number", disabled: c.isLifetime, value: c.durationDays, onChange: (N) => i({ ...c, durationDays: Number(N.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Messages Cap" }),
            /* @__PURE__ */ e("input", { type: "number", min: "10", value: c.monthlyMessages, onChange: (N) => i({ ...c, monthlyMessages: Number(N.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistants Allowed" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: c.maxAssistants, onChange: (N) => i({ ...c, maxAssistants: Number(N.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly AI Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: c.spendCapUsd, onChange: (N) => i({ ...c, spendCapUsd: Number(N.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 pt-2", children: "3. Credentials & Assistant Setup" }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Credential Delivery Method" }),
            /* @__PURE__ */ t("select", { value: c.credentialMode, onChange: (N) => i({ ...c, credentialMode: N.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "temp_password", children: "Generate One-Time Temporary Password (Force Change)" }),
              /* @__PURE__ */ e("option", { value: "invite", children: "Send Single-Use Activation Invitation Link" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Account Status" }),
            /* @__PURE__ */ t("select", { value: c.accountStatus, onChange: (N) => i({ ...c, accountStatus: N.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "active", children: "Active Immediately" }),
              /* @__PURE__ */ e("option", { value: "suspended", children: "Suspended (Pre-Provisioned)" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: c.createInitialAssistant, onChange: (N) => i({ ...c, createInitialAssistant: N.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Also provision an initial AI Assistant for Platform Owner Onboarding" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: m, className: "w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ e(kt, { className: "w-4 h-4" }),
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
                onClick: () => Ze(`Business: ${y.onboardingSummary.businessName}
Studio: ${location.origin}/nova-ai/studio/
Username: ${y.user.username}
Email: ${y.user.email}
Temporary Password: ${y.oneTimeTempPassword}`),
                className: "px-3 py-1.5 rounded-lg bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1",
                children: [
                  /* @__PURE__ */ e(Ge, { className: "w-3.5 h-3.5" }),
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
            /* @__PURE__ */ t("button", { type: "button", onClick: () => Ze(`${location.origin}${y.inviteUrl}`), className: "px-3 py-1 rounded dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center gap-1", children: [
              /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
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
  const [a, n] = r([]), [s, l] = r([]), [c, i] = r(""), [m, b] = r("Assist customer with website crawl and robot customization"), [o, A] = r(!0), [y, M] = r(null), [f, N] = r(!1), x = async () => {
    const [p, C] = await Promise.all([we("sa_customers_list"), we("sa_support_sessions")]);
    p?.ok && (n(p.customers || []), !c && (p.customers || [])[0] && i(p.customers[0].id)), C?.ok && l(C.sessions || []);
  };
  return Se(() => {
    x();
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
        if (p.preventDefault(), !c) return;
        N(!0);
        const C = await we("sa_support_enter", {
          method: "POST",
          body: { organizationId: c, reason: m, readOnly: o, durationMinutes: 30 }
        });
        N(!1), C?.ok && (M(C), x());
      }, className: "lg:col-span-5 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Launch Support Session (30 Min TTL)" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Target Customer Organization" }),
          /* @__PURE__ */ e("select", { value: c, onChange: (p) => i(p.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: a.map((p) => /* @__PURE__ */ t("option", { value: p.id, children: [
            p.name,
            " (",
            p.ownerEmail,
            ")"
          ] }, p.id)) })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Audit Reason (Logged)" }),
          /* @__PURE__ */ e("input", { required: !0, value: m, onChange: (p) => b(p.target.value), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: o, onChange: (p) => A(p.target.checked) }),
          /* @__PURE__ */ e("span", { children: "Read-Only Inspection Mode (Recommended)" })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: f || !c, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: f ? "Authorizing..." : "Start Support Session" }),
        y && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5", children: [
          /* @__PURE__ */ t("div", { className: "font-bold text-emerald-900 dark:text-emerald-200", children: [
            "Support Token Ready for ",
            y.organizationName
          ] }),
          /* @__PURE__ */ t("a", { href: y.studioUrl, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 underline", children: [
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
  const s = a.primaryColor || "#5B46F6", l = a.secondaryColor || "#14B8A6", c = a.robotBodyColor || "#FFFFFF", i = a.visorColor || "#0B1328", m = a.eyeGlowColor || "#60A5FA", b = a.accentGlowColor || s, o = a.surfaceTheme === "dark";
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
          /* @__PURE__ */ e("rect", { x: "57.5", y: "6", width: "5", height: "11", rx: "2.5", fill: b }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "6", r: "4.5", fill: m }),
          /* @__PURE__ */ e("rect", { x: "22", y: "18", width: "76", height: "54", rx: "25", fill: c, stroke: b, strokeWidth: "3" }),
          /* @__PURE__ */ e("rect", { x: "30", y: "26", width: "60", height: "38", rx: "17", fill: i }),
          /* @__PURE__ */ e("rect", { x: "40", y: "38", width: "11", height: "14", rx: "5.5", fill: m }),
          /* @__PURE__ */ e("rect", { x: "69", y: "38", width: "11", height: "14", rx: "5.5", fill: m })
        ] }) }),
        /* @__PURE__ */ t("div", { className: "min-w-0", children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold truncate", style: { fontFamily: a.fontFamily || "Inter" }, children: n }),
          /* @__PURE__ */ e("div", { className: "text-[10px] opacity-90", children: "Online · Branded AI Assistant" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: `p-3 space-y-2 text-xs ${o ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800"}`, style: { fontFamily: a.fontFamily || "Inter" }, children: [
        a.showLauncherGreeting && /* @__PURE__ */ e("div", { className: `p-2 rounded-lg border text-[11px] ${o ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"}`, children: a.launcherGreeting || "Hi! Questions? Ask our AI assistant." }),
        /* @__PURE__ */ e("div", { className: "flex justify-end", children: /* @__PURE__ */ e("div", { style: { filter: `drop-shadow(0 10px 16px ${b}55)` }, className: "inline-flex items-center justify-center bg-transparent", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 120 132", width: "66", height: "72", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("ellipse", { cx: "60", cy: "122", rx: "28", ry: "6", fill: "#0F172A", opacity: "0.22" }),
          /* @__PURE__ */ e("rect", { x: "57.5", y: "10", width: "5", height: "12", rx: "2.5", fill: "#94A3B8" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "9", r: "5", fill: m }),
          /* @__PURE__ */ e("path", { d: "M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z", fill: c, stroke: "#94A3B8", strokeWidth: "1.5" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "91", r: "7.5", fill: i, stroke: "#94A3B8", strokeWidth: "1.3" }),
          /* @__PURE__ */ e("circle", { cx: "60", cy: "91", r: "4.2", fill: m }),
          /* @__PURE__ */ e("ellipse", { cx: "26", cy: "90", rx: "6", ry: "10", transform: "rotate(14 26 90)", fill: c, stroke: "#94A3B8", strokeWidth: "1.35" }),
          /* @__PURE__ */ e("ellipse", { cx: "94", cy: "90", rx: "6", ry: "10", transform: "rotate(-14 94 90)", fill: c, stroke: "#94A3B8", strokeWidth: "1.35" }),
          /* @__PURE__ */ e("rect", { x: "22", y: "21", width: "76", height: "54", rx: "26", fill: c, stroke: "#94A3B8", strokeWidth: "1.65" }),
          /* @__PURE__ */ e("rect", { x: "16.5", y: "40", width: "7.5", height: "16", rx: "3.75", fill: b }),
          /* @__PURE__ */ e("rect", { x: "96", y: "40", width: "7.5", height: "16", rx: "3.75", fill: b }),
          /* @__PURE__ */ e("rect", { x: "30", y: "29", width: "60", height: "38", rx: "17", fill: i, stroke: "#475569", strokeWidth: "1.4" }),
          /* @__PURE__ */ e("rect", { x: "39.5", y: "39.5", width: "11.5", height: "14.5", rx: "5.75", fill: m }),
          /* @__PURE__ */ e("rect", { x: "69", y: "39.5", width: "11.5", height: "14.5", rx: "5.75", fill: m })
        ] }) }) })
      ] })
    ] })
  ] });
}
function dr({ onRefreshSaas: a }) {
  const [n, s] = r([]), [l, c] = r([]), [i, m] = r({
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
  }), [b, o] = r(""), [A, y] = r(!1), [M, f] = r(""), N = async () => {
    const [p, C] = await Promise.all([we("sa_licenses_list"), we("sa_customers_list")]);
    p?.ok && s(p.licenses || []), C?.ok && c(C.customers || []);
  };
  Se(() => {
    N();
  }, []);
  const x = async (p) => {
    p.preventDefault(), y(!0), f("");
    const C = i.allowedDomainsText.split(",").map((F) => F.trim()).filter(Boolean), g = await we("sa_license_generate", {
      method: "POST",
      body: { ...i, allowedDomains: C }
    });
    if (y(!1), !g.ok) return f(`Error: ${g.error}`);
    o(g.oneTimeActivationCode || ""), f("Cryptographic license generated cleanly."), N(), a && a();
  }, I = async (p, C) => {
    (await we("sa_license_update", { method: "POST", body: { licenseId: p, ...C } }))?.ok && (f(`License ${p} updated.`), N(), a && a());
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
    M && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: M }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => f(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: x, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Generate Cryptographic License" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assign Customer Organization (Optional)" }),
          /* @__PURE__ */ t("select", { value: i.organizationId, onChange: (p) => m({ ...i, organizationId: p.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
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
            /* @__PURE__ */ t("select", { value: i.planId, onChange: (p) => m({ ...i, planId: p.target.value }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "starter", children: "Starter" }),
              /* @__PURE__ */ e("option", { value: "pro", children: "Professional" }),
              /* @__PURE__ */ e("option", { value: "business", children: "Business" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ t("select", { value: i.accessType, onChange: (p) => m({ ...i, accessType: p.target.value, isLifetime: p.target.value === "complimentary_lifetime" }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "complimentary_lifetime", children: "Complimentary Lifetime" }),
              /* @__PURE__ */ e("option", { value: "complimentary_annual", children: "Complimentary Yearly" }),
              /* @__PURE__ */ e("option", { value: "complimentary_monthly", children: "Complimentary Monthly" }),
              /* @__PURE__ */ e("option", { value: "partner", children: "Partner License" }),
              /* @__PURE__ */ e("option", { value: "enterprise", children: "Enterprise License" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistants Limit" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", value: i.maxAssistants, onChange: (p) => m({ ...i, maxAssistants: Number(p.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Messages" }),
            /* @__PURE__ */ e("input", { type: "number", min: "50", value: i.monthlyMessages, onChange: (p) => m({ ...i, monthlyMessages: Number(p.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Token Cap / mo" }),
            /* @__PURE__ */ e("input", { type: "number", min: "10000", value: i.tokenLimit, onChange: (p) => m({ ...i, tokenLimit: Number(p.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: i.spendCapUsd, onChange: (p) => m({ ...i, spendCapUsd: Number(p.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        !i.isLifetime && /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Validity Days" }),
          /* @__PURE__ */ e("input", { type: "number", min: "1", value: i.durationDays, onChange: (p) => m({ ...i, durationDays: Number(p.target.value) }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Allowed Domains (comma separated, optional)" }),
          /* @__PURE__ */ e("input", { value: i.allowedDomainsText, onChange: (p) => m({ ...i, allowedDomainsText: p.target.value }), placeholder: "example.com, shop.example.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: i.assignImmediately, onChange: (p) => m({ ...i, assignImmediately: p.target.checked }) }),
          /* @__PURE__ */ e("span", { children: "Activate immediately if organization selected" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: A, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(lt, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: A ? "Generating..." : "Generate Server-Signed License" })
        ] }),
        b && /* @__PURE__ */ t("div", { className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5", children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-amber-900 dark:text-amber-200", children: "One-Time Activation Code (Stored Hashed via SHA-256)" }),
          /* @__PURE__ */ e("div", { className: "font-mono text-sm font-bold text-slate-900 dark:text-white select-all", children: b }),
          /* @__PURE__ */ t("button", { type: "button", onClick: () => Ze(b), className: "px-2.5 py-1 rounded bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1", children: [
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
                /* @__PURE__ */ e("button", { type: "button", onClick: () => I(p.id, { extendDays: 30 }), className: "px-2 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer", children: "+30d" }),
                p.status === "active" ? /* @__PURE__ */ e("button", { type: "button", onClick: () => I(p.id, { status: "suspended" }), className: "px-2 py-1 rounded bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[11px] font-semibold cursor-pointer", children: "Suspend" }) : /* @__PURE__ */ e("button", { type: "button", onClick: () => I(p.id, { status: "active" }), className: "px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold cursor-pointer", children: "Reactivate" }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => I(p.id, { status: "revoked" }), className: "px-2 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer", children: "Revoke" })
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
  }), [c, i] = r(""), m = async () => {
    const o = await we("sa_vouchers_list");
    o?.ok && n(o.vouchers || []);
  };
  Se(() => {
    m();
  }, []);
  const b = async (o) => {
    o.preventDefault();
    const A = await we("sa_voucher_create", { method: "POST", body: s });
    if (!A.ok) return i(`Error: ${A.error}`);
    i(`Created activation/discount code: ${A.voucher.code}`), l({ ...s, code: "" }), m();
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
    c && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: c }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => i(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: b, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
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
          /* @__PURE__ */ e(Ra, { className: "w-3.5 h-3.5" }),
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
                    await we("sa_voucher_toggle", { method: "POST", body: { voucherId: o.id } }), m();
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
  const [n, s] = r({ accounts: [], summary: {}, paidRevenueContributionUsd: 0 }), [l, c] = r([]), [i, m] = r({
    organizationId: "",
    planId: "business",
    accessType: "complimentary_lifetime",
    isLifetime: !0,
    durationDays: 365,
    msgLimit: 15e3,
    tokenLimit: 2e6,
    spendCapUsd: 25
  }), [b, o] = r(""), A = async () => {
    const [f, N] = await Promise.all([we("sa_complimentary_usage"), we("sa_customers_list")]);
    f?.ok && s(f), N?.ok && (c(N.customers || []), !i.organizationId && (N.customers || [])[0] && m((x) => ({ ...x, organizationId: N.customers[0].id })));
  };
  Se(() => {
    A();
  }, []);
  const y = async (f) => {
    f.preventDefault();
    const N = await we("sa_complimentary_grant", { method: "POST", body: i });
    if (!N.ok) return o(`Error: ${N.error}`);
    o("Complimentary entitlement & monthly AI spend cap applied ($0 paid revenue recorded)."), A(), a && a();
  }, M = n.summary || {};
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
      /* @__PURE__ */ e(ke, { label: "Complimentary / Free Orgs", value: Number(M.orgsCount || n.accounts?.length || 0), icon: Pt, tone: "indigo" }),
      /* @__PURE__ */ e(ke, { label: "Paid Revenue Counted", value: "$0.00", subtext: "Strictly excluded from MRR/ARR", icon: Ue, tone: "emerald" }),
      /* @__PURE__ */ e(ke, { label: "Complimentary Messages", value: Number(M.messages || 0).toLocaleString(), icon: Vt, tone: "amber" }),
      /* @__PURE__ */ e(ke, { label: "Actual Free Account AI Cost", value: `$${Number(M.aiCostUsd || 0).toFixed(5)}`, subtext: "Tracked directly from usage_events", icon: _a, tone: "rose" })
    ] }),
    b && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: b }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => o(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: y, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Grant Complimentary Entitlement" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Organization" }),
          /* @__PURE__ */ e("select", { value: i.organizationId, onChange: (f) => m({ ...i, organizationId: f.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: l.map((f) => /* @__PURE__ */ t("option", { value: f.id, children: [
            f.name,
            " (",
            f.ownerEmail,
            ")"
          ] }, f.id)) })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2.5", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Plan" }),
            /* @__PURE__ */ t("select", { value: i.planId, onChange: (f) => m({ ...i, planId: f.target.value }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
              /* @__PURE__ */ e("option", { value: "starter", children: "Starter" }),
              /* @__PURE__ */ e("option", { value: "pro", children: "Professional" }),
              /* @__PURE__ */ e("option", { value: "business", children: "Business" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Access Type" }),
            /* @__PURE__ */ t("select", { value: i.accessType, onChange: (f) => m({ ...i, accessType: f.target.value, isLifetime: f.target.value === "complimentary_lifetime" }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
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
            /* @__PURE__ */ e("input", { type: "number", min: "10", value: i.msgLimit, onChange: (f) => m({ ...i, msgLimit: Number(f.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Monthly AI Spend Cap ($)" }),
            /* @__PURE__ */ e("input", { type: "number", step: "0.5", min: "1", value: i.spendCapUsd, onChange: (f) => m({ ...i, spendCapUsd: Number(f.target.value) }), className: "w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer", children: "Apply Bounded Free Entitlement" })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        He,
        {
          rows: n.accounts || [],
          rowKey: (f) => f.organizationId,
          emptyTitle: "No complimentary accounts active",
          emptyDescription: "Grant complimentary or trial access to monitor actual AI costs separately from revenue.",
          columns: [
            { key: "org", header: "Customer", render: (f) => /* @__PURE__ */ e("span", { className: "font-semibold", children: f.organizationName }) },
            { key: "access", header: "Plan & Type", render: (f) => /* @__PURE__ */ t("span", { className: "text-xs uppercase font-medium", children: [
              f.planId,
              " · ",
              String(f.accessType).replace(/_/g, " ")
            ] }) },
            { key: "usage", header: "Usage vs Quota", render: (f) => /* @__PURE__ */ t("span", { className: "text-xs dn-ent-tabular", children: [
              f.messagesUsed,
              " / ",
              f.msgLimit,
              " msgs · $",
              Number(f.spendCapUsd).toFixed(2),
              " cap"
            ] }) },
            { key: "cost", header: "AI Cost (USD)", render: (f) => /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-rose-600 dark:text-rose-400", children: [
              "$",
              Number(f.aiCostUsd || 0).toFixed(5)
            ] }) },
            { key: "rev", header: "Paid Revenue", render: () => /* @__PURE__ */ e(me, { tone: "neutral", children: "$0.00 (Free)" }) }
          ]
        }
      ) })
    ] })
  ] });
}
function ur({ saasOverview: a, onRefreshSaas: n }) {
  const [s, l] = r([]), [c, i] = r([]), [m, b] = r({ organizationId: "", name: "", websiteUrl: "" }), [o, A] = r(null), [y, M] = r(null), [f, N] = r({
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
  }), [x, I] = r(!1), [p, C] = r(""), g = async () => {
    const [u, _] = await Promise.all([we("sa_assistants_list"), we("sa_customers_list")]);
    u?.ok && l(u.assistants || []), _?.ok && (i(_.customers || []), !m.organizationId && (_.customers || [])[0] && b((O) => ({ ...O, organizationId: _.customers[0].id })));
  };
  Se(() => {
    g();
  }, []);
  const F = async (u) => {
    u.preventDefault(), I(!0), C("Running plug-and-play setup: research, catalog extraction, branded robot & knowledge validation...");
    const _ = await we("sa_assistant_one_click_setup", { method: "POST", body: { organizationId: m.organizationId, name: m.name, websiteUrl: m.websiteUrl } });
    if (I(!1), !_.ok) return C(`Error: ${_.error}`);
    M(_), C(`Auto setup ready for "${_.assistant.name}" — ${_.readiness?.pagesCrawled || 0} pages, ${_.readiness?.productsCount || 0} products (${_.readiness?.platform || "Custom HTML"}).`), A(_.assistant), g(), n && n();
  }, k = async (u) => {
    I(!0), C("Running SSRF-hardened autonomous website research...");
    const _ = await we("sa_research_start", {
      method: "POST",
      body: { assistantId: u.id, url: u.website_url, maxPages: 8, sandboxPreview: !0 }
    });
    I(!1), M(_), C(_.ok ? `Indexed ${_.pagesIndexed} page(s) (${_.businessProfile?.platform} · ${_.structuredProducts?.length || 0} structured products discovered).` : `Error: ${_.error}`), g();
  }, H = async () => {
    if (!o) return;
    I(!0);
    const u = await we("sa_assistant_save_config", {
      method: "POST",
      body: { assistantId: o.id, theme: f, onboardingStep: 8 }
    });
    I(!1), C(u.ok ? `Published animated NOVA robot branding to ${o.name} (live embeds update automatically).` : `Error: ${u.error}`);
  }, Q = !!(a?.saasSettings || {}).globalKillSwitch;
  return /* @__PURE__ */ t("div", { className: "space-y-5", children: [
    /* @__PURE__ */ e(
      Me,
      {
        category: "Business Management · Assisted Onboarding",
        title: "AI Assistants, Research & Robot Studio",
        subtitle: "Create customer assistants, run autonomous website & product discovery, and customize the animated NOVA robot.",
        badge: /* @__PURE__ */ e(me, { tone: Q ? "rose" : "emerald", children: Q ? "Global Kill Switch ON" : `${s.length} Assistants` }),
        actions: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: async () => {
              await we("sa_kill_switch", { method: "POST", body: { globalKillSwitch: !Q } }), n && n();
            },
            className: `px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${Q ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}`,
            children: Q ? "Resume Client Widgets" : "Emergency Kill Switch"
          }
        )
      }
    ),
    p && /* @__PURE__ */ t("div", { className: "dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between", children: [
      /* @__PURE__ */ e("span", { children: p }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => C(""), children: "×" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ t("form", { onSubmit: F, className: "lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit", children: [
        /* @__PURE__ */ e("h2", { className: "dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50", children: "Platform Owner Assisted Onboarding" }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Select Customer" }),
          /* @__PURE__ */ e("select", { value: m.organizationId, onChange: (u) => b({ ...m, organizationId: u.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: c.map((u) => /* @__PURE__ */ t("option", { value: u.id, children: [
            u.name,
            " (",
            u.ownerEmail,
            ")"
          ] }, u.id)) })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Assistant Name" }),
          /* @__PURE__ */ e("input", { required: !0, value: m.name, onChange: (u) => b({ ...m, name: u.target.value }), placeholder: "Acme Concierge AI", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Customer Website URL" }),
          /* @__PURE__ */ e("input", { required: !0, type: "url", value: m.websiteUrl, onChange: (u) => b({ ...m, websiteUrl: u.target.value }), placeholder: "https://example-client.com", className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
        ] }),
        /* @__PURE__ */ t("button", { type: "submit", disabled: x, className: "w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ e(Vt, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: "Create Customer Assistant" })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-8", children: /* @__PURE__ */ e(
        He,
        {
          rows: s,
          rowKey: (u) => u.id,
          emptyTitle: "No AI assistants created yet",
          emptyDescription: "Create an assistant for a customer to launch autonomous research and robot branding.",
          columns: [
            {
              key: "bot",
              header: "Assistant / Widget ID",
              render: (u) => /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-semibold text-slate-900 dark:text-slate-50", children: u.name }),
                /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: u.widget_id })
              ] })
            },
            { key: "org", header: "Customer", render: (u) => /* @__PURE__ */ e("span", { className: "font-medium", children: u.organizationName }) },
            { key: "domain", header: "Domain", render: (u) => /* @__PURE__ */ e("span", { className: "text-xs", children: u.primary_domain || "—" }) },
            { key: "status", header: "Status", render: (u) => /* @__PURE__ */ e(me, { tone: u.status === "active" ? "emerald" : "amber", children: u.status }) },
            {
              key: "actions",
              header: "Onboarding Actions",
              render: (u) => /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-1.5", children: [
                /* @__PURE__ */ t("button", { type: "button", onClick: () => k(u), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Ii, { className: "w-3 h-3 text-indigo-600" }),
                  /* @__PURE__ */ e("span", { children: "Research" })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                  A(u), M(null);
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
        onClose: () => A(null),
        title: `Robot Customizer & Research: ${o?.name || ""}`,
        subtitle: o?.primary_domain || o?.website_url || "Configure animated robot & inspect indexed products",
        footer: /* @__PURE__ */ e("button", { type: "button", disabled: x, onClick: H, className: "px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer", children: "Publish Robot Appearance" }),
        children: o && /* @__PURE__ */ t("div", { className: "space-y-4 text-xs", children: [
          /* @__PURE__ */ e(or, { theme: f, assistantName: o.name }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Primary Accent" }),
              /* @__PURE__ */ e("input", { type: "color", value: f.primaryColor, onChange: (u) => N({ ...f, primaryColor: u.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Secondary Gradient" }),
              /* @__PURE__ */ e("input", { type: "color", value: f.secondaryColor, onChange: (u) => N({ ...f, secondaryColor: u.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Robot Body Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: f.robotBodyColor, onChange: (u) => N({ ...f, robotBodyColor: u.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Visor Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: f.visorColor, onChange: (u) => N({ ...f, visorColor: u.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Eye Glow Color" }),
              /* @__PURE__ */ e("input", { type: "color", value: f.eyeGlowColor, onChange: (u) => N({ ...f, eyeGlowColor: u.target.value }), className: "w-full h-9 rounded border" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Surface Theme" }),
              /* @__PURE__ */ t("select", { value: f.surfaceTheme, onChange: (u) => N({ ...f, surfaceTheme: u.target.value }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "light", children: "Light Mode" }),
                /* @__PURE__ */ e("option", { value: "dark", children: "Dark Mode" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Position" }),
              /* @__PURE__ */ t("select", { value: f.position, onChange: (u) => N({ ...f, position: u.target.value }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900", children: [
                /* @__PURE__ */ e("option", { value: "right", children: "Bottom Right" }),
                /* @__PURE__ */ e("option", { value: "left", children: "Bottom Left" })
              ] })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Robot Size (px)" }),
              /* @__PURE__ */ e("input", { type: "number", min: "48", max: "140", value: f.robotSizePx || 87, onChange: (u) => N({ ...f, robotSizePx: Number(u.target.value) }), className: "w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
            ] }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Bottom / Side Gap (px)" }),
              /* @__PURE__ */ t("div", { className: "flex gap-1", children: [
                /* @__PURE__ */ e("input", { type: "number", min: "0", max: "180", value: f.bottomOffset ?? 20, onChange: (u) => N({ ...f, bottomOffset: Number(u.target.value) }), className: "w-1/2 px-2 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" }),
                /* @__PURE__ */ e("input", { type: "number", min: "0", max: "180", value: f.sideOffset ?? 20, onChange: (u) => N({ ...f, sideOffset: Number(u.target.value) }), className: "w-1/2 px-2 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
            /* @__PURE__ */ e("input", { type: "checkbox", checked: !!f.showLauncherGreeting, onChange: (u) => N({ ...f, showLauncherGreeting: u.target.checked }) }),
            /* @__PURE__ */ e("span", { children: "Show persistent greeting bubble beside robot" })
          ] }),
          f.showLauncherGreeting && /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block font-semibold mb-1", children: "Launcher Greeting Pill" }),
            /* @__PURE__ */ e("input", { value: f.launcherGreeting, onChange: (u) => N({ ...f, launcherGreeting: u.target.value }), className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" })
          ] }),
          /* @__PURE__ */ t("label", { className: "flex items-center gap-2 font-semibold cursor-pointer", children: [
            /* @__PURE__ */ e("input", { type: "checkbox", checked: f.animationEnabled !== !1, onChange: (u) => N({ ...f, animationEnabled: u.target.checked }) }),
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
function pr() {
  const [a, n] = r([]), [s, l] = r([]), [c, i] = r(""), [m, b] = r(""), [o, A] = r(null), [y, M] = r(""), f = async () => {
    const [k, H] = await Promise.all([we("sa_assistants_list"), we("sa_installations_list")]);
    if (k?.ok) {
      const D = k.assistants || [];
      n(D), !c && D[0] && i(D[0].id);
    }
    H?.ok && l(H.installations || []);
  };
  Se(() => {
    f();
  }, []), Se(() => {
    c && we("sa_widget_code", { params: { assistantId: c } }).then((k) => {
      k?.ok && (A(k), b((H) => H || k.recommendedPlatform || "html"));
    });
  }, [c]);
  const N = async (k, H = "package") => {
    if (!c) return;
    const D = localStorage.getItem("dn_nova_auth_token") || "", Q = localStorage.getItem("dn_nova_sa_local_key") || "", u = {};
    D && (u.Authorization = `Bearer ${D}`), Q && (u["X-Nova-Sa-Key"] = Q);
    const _ = await fetch(`/api/nova-saas.php?action=sa_install_kit_download&assistantId=${encodeURIComponent(c)}&platform=${encodeURIComponent(k)}&mode=${encodeURIComponent(H)}`, { headers: u, credentials: "include" });
    if (!_.ok) return;
    const re = (_.headers.get("Content-Disposition") || "").match(/filename="([^"]+)"/i), K = re ? re[1] : `nova-ai-${k}-${H}.zip`, U = await _.blob(), R = document.createElement("a");
    R.href = URL.createObjectURL(U), R.download = K, R.click();
  }, x = o?.installCatalog?.platforms || {}, I = ["shopify", "wordpress", "woocommerce", "html", "react", "nextjs", "wix", "webflow", "other"], p = x[m] ? m : o?.recommendedPlatform || "html", C = x[p] || null, g = o?.readiness || {}, F = () => !o || !C ? "" : `NOVA AI Client Installation Instructions
==========================================
Assistant: ${o.assistantName}
Website: ${o.primaryDomain || "Not set"}
Platform: ${C.name}
Public Widget ID: ${o.widgetId}

Code:
${C.code}

Steps:
${(C.steps || []).map((k, H) => `${H + 1}. ${k}`).join(`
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
        /* @__PURE__ */ t("select", { value: c, onChange: (k) => {
          i(k.target.value), b("");
        }, className: "px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold", children: [
          a.length === 0 && /* @__PURE__ */ e("option", { value: "", children: "No assistant selected" }),
          a.map((k) => /* @__PURE__ */ t("option", { value: k.id, children: [
            k.name,
            " (",
            k.organizationName,
            ")"
          ] }, k.id))
        ] })
      ] }),
      o && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-2 items-center", children: [
          /* @__PURE__ */ e(me, { tone: g.readyForInstall ? "emerald" : "amber", children: g.readyForInstall ? `Knowledge Ready (${g.pagesCrawled} pages · ${g.productsCount} items)` : "Research Incomplete" }),
          /* @__PURE__ */ e(me, { tone: o.domainVerified ? "emerald" : "amber", children: o.domainVerified ? "Domain Verified" : "Domain Pending Verification" }),
          /* @__PURE__ */ t(me, { tone: "indigo", children: [
            "Detected: ",
            g.platform || "Custom HTML"
          ] }),
          /* @__PURE__ */ t(me, { tone: "indigo", children: [
            "Config v",
            o.configVersion
          ] }),
          /* @__PURE__ */ t(me, { tone: g.installationState === "live_verified" ? "emerald" : g.installationState === "render_blocked" ? "red" : "neutral", children: [
            "Install: ",
            o.installationStatus
          ] })
        ] }),
        g.installDiagnostics && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 items-center", children: [
          /* @__PURE__ */ e("span", { className: "font-semibold text-slate-700 dark:text-slate-200 mr-1", children: "Render Diagnostics:" }),
          [
            ["Script Loaded", g.installDiagnostics.scriptLoaded],
            ["Config Retrieved", g.installDiagnostics.configRetrieved],
            ["Mounted", g.installDiagnostics.containerMounted],
            ["Robot Rendered", g.installDiagnostics.robotRendered],
            ["Launcher Visible", g.installDiagnostics.launcherVisible],
            ["Chat Functional", g.installDiagnostics.chatFunctional],
            ["AI Verified", g.installDiagnostics.aiResponseSuccessful]
          ].map(([k, H]) => /* @__PURE__ */ t(me, { tone: H ? "emerald" : "neutral", children: [
            H ? "✓" : "○",
            " ",
            k
          ] }, k)),
          Array.isArray(g.installDiagnostics.authorizedDomains) && g.installDiagnostics.authorizedDomains.length > 0 && /* @__PURE__ */ t("span", { className: "text-slate-600 dark:text-slate-300 ml-1", children: [
            "Authorized: ",
            /* @__PURE__ */ e("strong", { children: g.installDiagnostics.authorizedDomains.join(", ") })
          ] }),
          g.installDiagnostics.reason && /* @__PURE__ */ e("span", { className: "text-rose-600 font-semibold ml-1", children: g.installDiagnostics.reason })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-100 mb-2", children: "1. Select Target Website Platform" }),
          /* @__PURE__ */ e("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2", children: I.filter((k) => x[k]).map((k) => {
            const H = x[k], D = k === p, Q = k === o.recommendedPlatform;
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => b(k),
                className: `p-2.5 rounded-xl border text-left cursor-pointer transition ${D ? "border-[#5145E5] bg-indigo-50 dark:bg-indigo-950/40" : "border-slate-200 dark:border-slate-800 hover:border-indigo-400"}`,
                children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-1", children: [
                    /* @__PURE__ */ e("span", { className: "font-bold text-slate-900 dark:text-slate-50", children: H.name }),
                    Q && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold", children: "Rec" })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 mt-0.5", children: H.badge })
                ]
              },
              k
            );
          }) })
        ] }),
        C && /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ t("div", { className: "space-y-2", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
              /* @__PURE__ */ t("span", { className: "font-bold text-slate-900 dark:text-slate-100", children: [
                C.name,
                " Installation Code"
              ] }),
              /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-1.5", children: [
                /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                  Ze(C.code), M("code");
                }, className: "px-2.5 py-1 rounded dn-ent-btn-primary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: y === "code" ? "Copied Code" : "Copy Code" })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => N(p, "package"), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Qe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: C.packageLabel })
                ] }),
                /* @__PURE__ */ t("button", { type: "button", onClick: () => N(p, "kit"), className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Qe, { className: "w-3 h-3" }),
                  /* @__PURE__ */ e("span", { children: "Complete Kit (.zip)" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-600 dark:text-slate-300", children: C.disclosure }),
            /* @__PURE__ */ e("pre", { className: "p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto select-all max-h-60", children: C.code })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ e("div", { className: "font-bold text-slate-900 dark:text-slate-50", children: "Client Installation Steps & Share Brief" }),
              /* @__PURE__ */ t("button", { type: "button", onClick: () => {
                Ze(F()), M("brief");
              }, className: "px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1", children: [
                /* @__PURE__ */ e(Ge, { className: "w-3 h-3" }),
                /* @__PURE__ */ e("span", { children: y === "brief" ? "Copied Brief" : "Copy Client Brief" })
              ] })
            ] }),
            /* @__PURE__ */ e("ol", { className: "list-decimal pl-4 text-[11.5px] text-slate-700 dark:text-slate-300 space-y-1", children: (C.steps || []).map((k, H) => /* @__PURE__ */ e("li", { children: k }, H)) }),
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
        rowKey: (k) => k.id,
        emptyTitle: "No verified website installations yet",
        emptyDescription: "When a customer's website loads embed.js, its verified domain heartbeat appears here.",
        columns: [
          { key: "domain", header: "Installed Domain", render: (k) => /* @__PURE__ */ e("span", { className: "font-semibold", children: k.installed_domain || "—" }) },
          { key: "asst", header: "Assistant / Widget", render: (k) => /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("div", { className: "font-medium", children: k.assistantName }),
            /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-slate-600 dark:text-slate-400", children: k.widgetId })
          ] }) },
          { key: "org", header: "Customer", render: (k) => /* @__PURE__ */ e("span", { className: "text-xs", children: k.organizationName }) },
          { key: "plat", header: "Platform", render: (k) => /* @__PURE__ */ e(me, { tone: "neutral", children: k.platform || "html" }) },
          { key: "ping", header: "Last Heartbeat", render: (k) => /* @__PURE__ */ e("span", { className: "font-mono text-xs", children: String(k.last_ping_at || "").slice(0, 19) }) },
          { key: "st", header: "Status", render: (k) => /* @__PURE__ */ e(me, { tone: k.ping_status === "verified" ? "emerald" : "amber", children: k.ping_status }) }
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
], Ea = {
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
    Array.isArray(l) && l.forEach((c) => {
      if (c && (c.id || c.subdomain)) {
        const i = (c.subdomain || c.id).toLowerCase();
        s.has(i) || s.set(i, c);
      }
    });
  } catch {
  }
  return Array.from(s.values()).map((l) => {
    const c = l.name || l.subdomain || "Store", i = String(l.subdomain || "").toLowerCase(), m = String(l.businessType || l.business_type || l.vertical || l.sector || "").toLowerCase();
    let b = "RETAIL_MART";
    l.vertical && ["RESTAURANT", "CLINIC_HMS", "PHARMACY", "RETAIL_MART"].includes(String(l.vertical).toUpperCase()) ? b = String(l.vertical).toUpperCase() : /restaurant|cafe|food|dining|kitchen/.test(c + " " + i + " " + m) ? b = "RESTAURANT" : /pharmacy|pharma|medical store|chemist/.test(c + " " + i + " " + m) ? b = "PHARMACY" : /clinic|hospital|hms|dental/.test(c + " " + i + " " + m) && (b = "CLINIC_HMS");
    const o = b === "RESTAURANT" ? 6999 : b === "PHARMACY" ? 5999 : b === "CLINIC_HMS" ? 7999 : 4999, A = Number(l.monthlyFee || l.monthly_fee || 0);
    return {
      ...l,
      name: c,
      vertical: b,
      sector: b,
      monthlyFee: A > 0 ? A : o
    };
  });
}
function gr({
  platformBrand: a,
  allTenants: n = [],
  currentTenant: s,
  cronLogs: l = [],
  licenseKeys: c = [],
  passwordResetRequests: i = [],
  remoteConfig: m,
  onSaveRemoteConfig: b,
  onSavePlatformBrand: o,
  onSelectTenant: A,
  onCreateTenant: y,
  onUpdateTenant: M,
  onDeleteTenant: f,
  onResolvePasswordReset: N,
  onGenerateLicenseKey: x,
  onToggleLicenseKeyStatus: I,
  onDeleteLicenseKey: p,
  onTriggerMidnightCron: C,
  resetTrigger: g,
  activePage: F,
  onNavigatePage: k,
  onSwitchWorkspaceRole: H,
  onOpenInstallModal: D,
  canViewSuperAdmin: Q = !0,
  saasOverview: u,
  novaDashboard: _,
  onRefreshCommercialData: O
}) {
  const [re, K] = r(
    () => qt(window.location.pathname, window.location.search)
  ), U = F || re, [R, q] = r(""), [w, se] = r("analytics"), [te, X] = r("saas"), [h, j] = r([]), [ne, P] = r([]), [T, G] = r(null), [ie, ee] = r(null), [ve, be] = r(null), [le, ce] = r(() => {
    try {
      const ue = JSON.parse(localStorage.getItem("digitalsnova_global_pricing") || "null");
      if (ue) return { ...Ea, ...ue };
    } catch {
    }
    return Ea;
  }), [ge, v] = r(""), [V, d] = r(() => {
    try {
      const ue = JSON.parse(localStorage.getItem("digitalsnova_payment_settings") || "null");
      if (ue) return ue;
    } catch {
    }
    return {
      cardGateway: { provider: "STRIPE", mode: "TEST", publishableKey: "", secretKey: "" },
      localAccounts: { customMethods: [] }
    };
  }), [z, E] = r(!1), [Z, he] = r(""), Ae = nt(null), B = nt(null), oe = (ue, de = {}) => {
    const Pe = Ve[ue] || Ve.overview;
    q(de.filter || ""), k ? k(Pe.id, de) : K(Pe.id);
    try {
      const Ce = de.filter ? `${Pe.path}?filter=${encodeURIComponent(de.filter)}` : Pe.path;
      window.history.pushState(null, "", Ce);
    } catch {
    }
    window.dispatchEvent(new CustomEvent("dn-ent-page-changed", { detail: { pageId: Pe.id, meta: Pe, filter: de.filter || "" } }));
  };
  Se(() => {
    g && oe("overview");
  }, [g]), Se(() => (document.body.classList.add("dn-superadmin-enterprise-active"), () => {
    document.body.classList.remove("dn-superadmin-enterprise-active");
  }), []), Se(() => {
    const ue = (Ce) => {
      Ce?.detail?.pageId && oe(Ce.detail.pageId, Ce.detail);
    }, de = (Ce) => {
      const qe = Rt(Ce.type, Ce.detail || {});
      qe?.pageId && (Ce.type === "dn-nova-navigate" && ["analytics", "conversations", "portals"].includes(qe.novaSubpage) && se(qe.novaSubpage), oe(qe.pageId, { filter: qe.filter || "" }));
    }, Pe = () => {
      const Ce = qt(window.location.pathname, window.location.search);
      k ? k(Ce) : K(Ce);
    };
    return window.addEventListener("dn-ent-navigate", ue), window.addEventListener("dn-sa-navigate", de), window.addEventListener("dn-nova-navigate", de), window.addEventListener("dn-saas-navigate", de), window.addEventListener("popstate", Pe), () => {
      window.removeEventListener("dn-ent-navigate", ue), window.removeEventListener("dn-sa-navigate", de), window.removeEventListener("dn-nova-navigate", de), window.removeEventListener("dn-saas-navigate", de), window.removeEventListener("popstate", Pe);
    };
  }, [k]);
  const fe = async () => {
    try {
      const ue = localStorage.getItem("dn_nova_auth_token") || "", de = ue ? { Authorization: `Bearer ${ue}` } : {}, [Pe, Ce, qe, mt, ut, pt, $] = await Promise.all([
        fetch("/api/nova-saas.php?action=sa_commercial_overview", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_notifications_list", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_usage_costs", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_purchases_list", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-saas.php?action=sa_customers_list", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/nova-ai.php?action=admin_dashboard", { headers: de, credentials: "include" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null),
        fetch("/api/sync.php?action=get_all", { headers: de, credentials: "include", cache: "no-store" }).then((pe) => pe.ok ? pe.json() : null).catch(() => null)
      ]);
      if ($ && (Array.isArray($.tenants) && j($.tenants), Array.isArray($.password_reset_requests) && P($.password_reset_requests)), pt && pt.success && ee(pt), Pe && Pe.ok) {
        const pe = {
          ...Pe,
          notifications: Ce && Array.isArray(Ce.notifications) ? Ce.notifications : Pe.notifications || [],
          recentNotifications: Ce && Array.isArray(Ce.notifications) ? Ce.notifications.slice(0, 6) : Pe.recentNotifications || [],
          expenses: qe && Array.isArray(qe.operatingExpenses) ? qe.operatingExpenses : Pe.operatingExpenses || [],
          recentPurchases: mt && Array.isArray(mt.purchases) ? mt.purchases : Pe.recentPurchases || [],
          customers: ut && Array.isArray(ut.customers) ? ut.customers : Pe.customers || [],
          unreadCount: Ce && Ce.unreadCount !== void 0 ? Ce.unreadCount : Number(Pe.commercialMetrics?.unreadNotifications || 0)
        };
        G(pe);
        const ra = Array.isArray($?.password_reset_requests) ? $.password_reset_requests.filter((ni) => ni?.status === "PENDING").length : 0;
        window.dispatchEvent(new CustomEvent("dn-ent-telemetry-updated", { detail: { ...pe, pendingResetCount: ra } }));
      }
    } catch {
    }
  };
  Se(() => {
    fetch("/api/sync.php?action=get_pricing_plans").then((de) => de.json()).then((de) => {
      de?.plans && ce((Pe) => ({ ...Pe, ...de.plans }));
    }).catch(() => {
    });
    const ue = localStorage.getItem("dn_nova_auth_token") || "";
    fetch("/api/sync.php?action=get_payment_settings", {
      credentials: "include",
      headers: ue ? { Authorization: `Bearer ${ue}` } : {}
    }).then((de) => de.json()).then((de) => {
      de?.success && de.settings && d(de.settings);
    }).catch(() => {
    }), fe();
  }, []);
  const Y = T || u, Re = ie || _, J = () => {
    fe(), O && O();
  }, _e = Ne(
    () => br(n, h),
    [n, h]
  ), ze = Array.isArray(c) ? c : [], We = Array.isArray(l) ? l : [], je = Ne(() => {
    const ue = /* @__PURE__ */ new Map();
    return [...Array.isArray(i) ? i : [], ...ne].forEach((de) => {
      de && de.id && !ue.has(de.id) && ue.set(de.id, de);
    }), Array.from(ue.values());
  }, [i, ne]), Be = je.filter((ue) => ue?.status === "PENDING").length, De = Ve[U] || Ve.overview, Oe = Ne(() => U === "platform-security-audit" && te === "saas" ? "security" : hr.includes(U) ? null : De.saasModule || null, [U, De, te]), L = Ne(() => U === "platform-security-audit" && te === "nova" ? "security" : U === "nova-analytics" ? w : De.novaSubpage || null, [U, De, te, w]);
  Se(() => {
    Oe && Ae.current && typeof window.dsMountNovaSaasSuperAdmin == "function" && window.dsMountNovaSaasSuperAdmin(
      Ae.current,
      Oe,
      (ue) => {
        const de = Rt("dn-saas-navigate", { module: ue });
        de?.pageId && oe(de.pageId);
      },
      { embedded: !0, filter: R || "" }
    );
  }, [Oe, R]), Se(() => {
    L && B.current && typeof window.dsMountNovaSuperAdminSection == "function" && window.dsMountNovaSuperAdminSection(
      B.current,
      L,
      (ue) => {
        if (["analytics", "conversations", "portals"].includes(ue)) {
          se(ue), oe("nova-analytics");
          return;
        }
        const de = Rt("dn-nova-navigate", { subpage: ue });
        de?.pageId && oe(de.pageId);
      },
      { embedded: !0 }
    );
  }, [L]);
  const S = async (ue) => {
    ue.preventDefault();
    try {
      const de = localStorage.getItem("dn_nova_auth_token") || "";
      localStorage.setItem("digitalsnova_global_pricing", JSON.stringify(le)), await fetch("/api/sync.php?action=save_pricing_plans", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", ...de ? { Authorization: `Bearer ${de}` } : {} },
        body: JSON.stringify({ plans: le })
      }).catch(() => {
      }), v("POS & HMS 4-sector pricing saved and synced cleanly."), setTimeout(() => v(""), 3500);
    } catch (de) {
      v(`Error: ${de.message}`);
    }
  }, ae = async (ue) => {
    ue.preventDefault(), E(!0);
    try {
      const de = localStorage.getItem("dn_nova_auth_token") || "", Ce = await (await fetch("/api/sync.php?action=save_payment_settings", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", ...de ? { Authorization: `Bearer ${de}` } : {} },
        body: JSON.stringify({ settings: V })
      })).json();
      localStorage.setItem("digitalsnova_payment_settings", JSON.stringify(V)), he(Ce?.success ? "Payment gateway & local transfer accounts saved." : Ce?.error || "Saved locally."), setTimeout(() => he(""), 3500);
    } catch {
      localStorage.setItem("digitalsnova_payment_settings", JSON.stringify(V)), he("Saved locally (offline fallback).");
    } finally {
      E(!1);
    }
  }, xe = async (ue) => {
    try {
      const de = localStorage.getItem("dn_nova_auth_token") || "";
      await fetch("/api/nova-saas.php?action=sa_notifications_read", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...de ? { Authorization: `Bearer ${de}` } : {} },
        credentials: "include",
        body: JSON.stringify({ notificationId: ue })
      }), O && O();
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
      }), O && O();
    } catch {
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-5 pb-12", "data-enterprise-superadmin": "true", "data-active-page": U, children: [
    U === "overview" && /* @__PURE__ */ e(
      Hi,
      {
        safeTenants: _e,
        saasOverview: Y,
        novaDashboard: Re,
        pendingResetCount: Be,
        onNavigate: oe,
        onRefreshAll: J
      }
    ),
    ["pos-all", "pos-restaurant", "pos-clinic", "pos-pharmacy", "pos-retail"].includes(U) && /* @__PURE__ */ e(
      Yi,
      {
        sectorFilter: De.sectorFilter || "ALL",
        safeTenants: _e,
        onSelectTenant: A,
        onCreateTenant: y,
        onUpdateTenant: M,
        onDeleteTenant: f,
        onOpenPreview: () => oe("software-preview"),
        onOpenKeyGenerator: (ue) => {
          be(ue), oe("pos-licenses");
        }
      }
    ),
    U === "pos-pricing" && /* @__PURE__ */ e(
      Qi,
      {
        globalPricing: le,
        setGlobalPricing: ce,
        onSaveGlobalPricing: S,
        notice: ge
      }
    ),
    U === "pos-licenses" && /* @__PURE__ */ e(
      Ji,
      {
        safeTenants: _e,
        safeLicenseKeys: ze,
        onGenerateLicenseKey: x,
        onToggleLicenseKeyStatus: I,
        onDeleteLicenseKey: p,
        presetTenant: ve
      }
    ),
    U === "software-preview" && /* @__PURE__ */ e(
      Vi,
      {
        safeTenants: _e,
        currentTenant: s,
        onSelectTenant: A,
        onSwitchWorkspaceRole: H,
        canViewSuperAdmin: Q
      }
    ),
    U === "saas-nova-business" && /* @__PURE__ */ e(Xi, { saasOverview: Y, onNavigate: oe }),
    U === "saas-customers" && /* @__PURE__ */ e(
      ir,
      {
        saasOverview: Y,
        onRefreshSaas: J,
        onNavigate: oe
      }
    ),
    U === "saas-create-customer" && /* @__PURE__ */ e(
      rr,
      {
        saasOverview: Y,
        onRefreshSaas: J,
        onNavigate: oe
      }
    ),
    U === "saas-licenses" && /* @__PURE__ */ e(dr, { onRefreshSaas: J }),
    U === "finance-coupons" && /* @__PURE__ */ e(cr, {}),
    U === "saas-complimentary" && /* @__PURE__ */ e(mr, { onRefreshSaas: J }),
    U === "saas-assistants" && /* @__PURE__ */ e(
      ur,
      {
        saasOverview: Y,
        onRefreshSaas: J
      }
    ),
    U === "saas-installations" && /* @__PURE__ */ e(pr, {}),
    U === "platform-support-access" && /* @__PURE__ */ e(lr, {}),
    U === "finance-expenses" && /* @__PURE__ */ e(Zi, { saasOverview: Y, onRefreshSaas: J }),
    U === "finance-gateway" && /* @__PURE__ */ e(
      er,
      {
        paymentSettings: V,
        setPaymentSettings: d,
        onSavePaymentSettings: ae,
        savingPayment: z,
        notice: Z
      }
    ),
    U === "platform-support-notifications" && /* @__PURE__ */ e(
      Gi,
      {
        saasNotifications: Y?.notifications || Y?.recentNotifications || [],
        saasUnreadCount: Number(Y?.commercialMetrics?.unreadNotifications || 0),
        passwordResetRequests: je,
        onResolvePasswordReset: N,
        onMarkSaasNotificationRead: async (ue) => {
          await xe(ue), fe();
        },
        onMarkAllSaasRead: async () => {
          await Le(), fe();
        },
        onRefreshSaas: J,
        onOpenSaaSSupportModule: () => oe("saas-customers")
      }
    ),
    U === "platform-webhooks-cron" && /* @__PURE__ */ e(tr, { safeCronLogs: We, onTriggerMidnightCron: C }),
    U === "platform-backups" && /* @__PURE__ */ e(Ki, { onRefreshAll: J }),
    U === "platform-settings" && /* @__PURE__ */ e(
      ar,
      {
        platformBrand: a,
        onSavePlatformBrand: o,
        remoteConfig: m,
        onSaveRemoteConfig: b,
        onOpenInstallModal: D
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
    L && U !== "platform-security-audit" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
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
              onClick: () => se(ue.id),
              className: `px-2.5 py-1 rounded-md font-semibold cursor-pointer ${w === ue.id ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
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
                className: `px-3 py-1.5 rounded-md font-semibold cursor-pointer ${te === "saas" ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
                children: "AI SaaS Security & Kill Switch"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => X("nova"),
                className: `px-3 py-1.5 rounded-md font-semibold cursor-pointer ${te === "nova" ? "bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs" : "text-slate-600 dark:text-slate-300"}`,
                children: "NOVA AI Audit Logs"
              }
            )
          ] })
        }
      ),
      te === "saas" ? /* @__PURE__ */ e("div", { id: "dn-nova-saas-superadmin-mount", ref: Ae, className: "dn-ent-embedded w-full min-h-[420px]" }) : /* @__PURE__ */ e("div", { id: "dn-nova-superadmin-mount", ref: B, className: "dn-ent-embedded w-full min-h-[420px]" })
    ] })
  ] });
}
function st({
  themeClass: a = "dn12-theme-retail",
  isStaffShell: n = !1,
  brandTitle: s = "DigitalsNova",
  brandSub: l = "Cloud POS",
  brandMark: c = "DN",
  navGroups: i = [],
  activeNav: m,
  onSelectNav: b,
  breadcrumbRoot: o = "Portal",
  activeNavLabel: A = "Overview",
  roleLabel: y = "Business Admin",
  currentUser: M,
  tenant: f,
  activeRole: N,
  canViewClinicAdmin: x,
  canViewSuperAdmin: I,
  onSwitchRole: p,
  branches: C = [],
  activeBranchId: g = "ALL",
  onChangeBranch: F,
  isOnline: k = !0,
  offlineQueueCount: H = 0,
  onSyncOffline: D,
  pendingAlertsCount: Q = 0,
  discountRequests: u = [],
  passwordResetRequests: _ = [],
  theme: O = "light",
  onToggleTheme: re,
  onOpenScannerModal: K,
  onOpenProfileModal: U,
  onOpenInstallModal: R,
  onLogout: q,
  quickSearchItems: w = [],
  children: se
}) {
  const [te, X] = r(!1), [h, j] = r(!1), [ne, P] = r(!1), [T, G] = r(""), [ie, ee] = r(!1), [ve, be] = r(!1);
  Se(() => {
    const d = (z) => {
      (z.ctrlKey || z.metaKey) && z.key.toLowerCase() === "k" ? (z.preventDefault(), P((E) => !E)) : z.key === "Escape" && (P(!1), ee(!1), be(!1), X(!1));
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, []);
  const le = (w || []).filter((d) => {
    if (!T.trim()) return !0;
    const z = T.toLowerCase();
    return `${d.label || ""} ${d.sub || ""} ${d.group || ""}`.toLowerCase().includes(z);
  }).slice(0, 12), ce = String(M?.name || M?.username || "DN").split(/\s+/).slice(0, 2).map((d) => d[0] || "").join("").toUpperCase() || "DN", ge = (u || []).filter((d) => d?.status === "PENDING"), v = (_ || []).filter((d) => d?.status === "PENDING"), V = Q || ge.length + v.length;
  return /* @__PURE__ */ t("div", { className: `dn12-root ${a} ${O === "dark" ? "dn12-dark" : ""}`, children: [
    /* @__PURE__ */ e("div", { className: `dn12-backdrop ${te ? "dn12-show" : ""}`, onClick: () => X(!1) }),
    /* @__PURE__ */ t("div", { className: `dn12-shell ${n ? "dn12-staff-shell" : ""} ${h ? "dn12-collapsed" : ""}`, children: [
      /* @__PURE__ */ t("aside", { className: `dn12-sidebar ${te ? "dn12-mobile-open" : ""}`, children: [
        /* @__PURE__ */ t("div", { className: "dn12-brand", children: [
          /* @__PURE__ */ e("div", { className: "dn12-brand-mark", children: c }),
          !h && /* @__PURE__ */ t("div", { style: { minWidth: 0, flex: 1 }, children: [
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
        /* @__PURE__ */ e("nav", { className: "dn12-nav", children: i.map((d, z) => /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 2, marginTop: z > 0 ? 8 : 0 }, children: [
          !h && d.label && /* @__PURE__ */ e("div", { className: "dn12-nav-group-label", children: d.label }),
          (d.items || []).map((E) => {
            const Z = E.icon, he = m === E.id;
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => {
                  b(E.id), X(!1);
                },
                className: `dn12-nav-btn ${he ? "dn12-active" : ""}`,
                title: h ? E.label : void 0,
                children: [
                  Z && /* @__PURE__ */ e(Z, { className: "w-4 h-4 shrink-0" }),
                  !h && /* @__PURE__ */ e("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: E.label }),
                  !h && E.badge ? /* @__PURE__ */ e("span", { className: "dn12-nav-badge", children: E.badge }) : null
                ]
              },
              E.id
            );
          })
        ] }, d.label || z)) }),
        /* @__PURE__ */ t("div", { className: "dn12-sidebar-foot", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: D,
              className: "dn12-sync-pill",
              title: "Click to sync offline records",
              children: [
                /* @__PURE__ */ t("span", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ e("span", { className: `dn12-dot ${k ? H > 0 ? "dn12-dot-warn" : "dn12-dot-good" : "dn12-dot-warn"}` }),
                  !h && /* @__PURE__ */ e("span", { children: k ? H > 0 ? `Syncing (${H})` : "Online · Synced" : `Offline (${H})` })
                ] }),
                !h && /* @__PURE__ */ e(At, { className: "w-3.5 h-3.5 opacity-75" })
              ]
            }
          ),
          !h && /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 6px", fontSize: 11.5, color: "#94a3b8" }, children: [
            /* @__PURE__ */ e("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: M?.name || M?.username || "Workspace User" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => j((d) => !d),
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
                children: /* @__PURE__ */ e(ha, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => j((d) => !d),
                className: "dn12-icon-btn dn12-desktop-only",
                title: "Toggle sidebar",
                "aria-label": "Toggle sidebar",
                children: /* @__PURE__ */ e(ha, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ t("div", { className: "dn12-breadcrumb", children: [
              /* @__PURE__ */ e("span", { children: o }),
              /* @__PURE__ */ e(Tt, { className: "w-3.5 h-3.5 shrink-0" }),
              /* @__PURE__ */ e("strong", { children: A })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-topbar-right", children: [
            C.length > 1 && F && /* @__PURE__ */ t(
              "select",
              {
                value: g,
                onChange: (d) => F(d.target.value),
                className: "dn12-select hidden sm:block",
                style: { width: "auto", minWidth: 135, height: 34, fontSize: 12 },
                "aria-label": "Active Branch",
                children: [
                  /* @__PURE__ */ e("option", { value: "ALL", children: "All Branches" }),
                  C.map((d) => /* @__PURE__ */ e("option", { value: d.id, children: d.name }, d.id))
                ]
              }
            ),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => P(!0), className: "dn12-search-trigger", children: [
              /* @__PURE__ */ t("span", { style: { display: "inline-flex", alignItems: "center", gap: 7 }, children: [
                /* @__PURE__ */ e(tt, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ e("span", { children: "Search..." })
              ] }),
              /* @__PURE__ */ e("kbd", { children: "Ctrl K" })
            ] }),
            x && p && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => p(N === "STAFF" ? "CLINIC_ADMIN" : "STAFF"),
                className: "dn12-btn dn12-btn-sm hidden sm:inline-flex",
                title: "Switch between Admin & Staff POS view",
                children: [
                  /* @__PURE__ */ e(Ua, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: N === "STAFF" ? "Admin View" : "Frontline POS" })
                ]
              }
            ),
            I && p && /* @__PURE__ */ t(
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
            /* @__PURE__ */ e("span", { className: "dn12-role-chip hidden md:inline-flex", children: y }),
            K && /* @__PURE__ */ e("button", { type: "button", onClick: K, className: "dn12-icon-btn", title: "Pair Wireless Mobile Scanner", children: /* @__PURE__ */ e(xs, { className: "w-4 h-4" }) }),
            R && /* @__PURE__ */ e("button", { type: "button", onClick: R, className: "dn12-icon-btn hidden sm:inline-grid", title: "Install App / PWA", children: /* @__PURE__ */ e(Qe, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
              /* @__PURE__ */ t("button", { type: "button", onClick: () => ee((d) => !d), className: "dn12-icon-btn", title: "Alerts & Approvals", children: [
                /* @__PURE__ */ e(Mt, { className: "w-4 h-4" }),
                V > 0 && /* @__PURE__ */ e(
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
                    children: V
                  }
                )
              ] }),
              ie && /* @__PURE__ */ t("div", { className: "dn12-card", style: { position: "absolute", right: 0, top: 44, width: 310, zIndex: 60, padding: 14, boxShadow: "var(--shadow-md)" }, children: [
                /* @__PURE__ */ t("div", { style: { fontWeight: 700, fontSize: 13, marginBottom: 8 }, children: [
                  "Workspace Alerts (",
                  V,
                  ")"
                ] }),
                V === 0 ? /* @__PURE__ */ e("div", { style: { fontSize: 12, color: "var(--muted)" }, children: "No pending approvals or reset requests." }) : /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 8, fontSize: 12 }, children: [
                  ge.map((d) => /* @__PURE__ */ t("div", { style: { padding: 8, borderRadius: 8, background: "var(--surface-alt)", border: "1px solid var(--border)" }, children: [
                    "Discount request by ",
                    /* @__PURE__ */ e("strong", { children: d.cashierName || "Staff" }),
                    " (",
                    d.discountPercent || d.amount,
                    "%)"
                  ] }, d.id)),
                  v.map((d) => /* @__PURE__ */ t("div", { style: { padding: 8, borderRadius: 8, background: "var(--surface-alt)", border: "1px solid var(--border)" }, children: [
                    "Password reset requested for ",
                    /* @__PURE__ */ e("strong", { children: d.username })
                  ] }, d.id))
                ] })
              ] })
            ] }),
            re && /* @__PURE__ */ e("button", { type: "button", onClick: re, className: "dn12-icon-btn", title: "Toggle light/dark theme", children: O === "dark" ? /* @__PURE__ */ e(ya, { className: "w-4 h-4" }) : /* @__PURE__ */ e(ga, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => be((d) => !d),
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
                    /* @__PURE__ */ e("span", { style: { width: 26, height: 26, borderRadius: 999, background: "var(--accent)", color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }, children: ce }),
                    /* @__PURE__ */ e("span", { className: "hidden lg:inline", children: M?.name?.split(" ")[0] || "Account" })
                  ]
                }
              ),
              ve && /* @__PURE__ */ t("div", { className: "dn12-card", style: { position: "absolute", right: 0, top: 44, width: 230, zIndex: 60, padding: 10, boxShadow: "var(--shadow-md)" }, children: [
                /* @__PURE__ */ t("div", { style: { padding: "6px 8px 10px 8px", borderBottom: "1px solid var(--border)", marginBottom: 6 }, children: [
                  /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 13 }, children: M?.name || M?.username }),
                  /* @__PURE__ */ t("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: [
                    f?.name || "DigitalsNova",
                    " · ",
                    y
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
                      /* @__PURE__ */ e(Ma, { className: "w-4 h-4" }),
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
                      /* @__PURE__ */ e(Ca, { className: "w-4 h-4" }),
                      /* @__PURE__ */ e("span", { children: "Sign Out" })
                    ]
                  }
                )
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("main", { className: "dn12-content", children: se })
      ] })
    ] }),
    ne && /* @__PURE__ */ e(
      "div",
      {
        style: { position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.58)", zIndex: 90, display: "grid", placeItems: "start center", paddingTop: 90 },
        onClick: () => P(!1),
        children: /* @__PURE__ */ t("div", { className: "dn12-card", style: { width: "92%", maxWidth: 520, padding: 14 }, onClick: (d) => d.stopPropagation(), children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8, paddingBottom: 10, borderBottom: "1px solid var(--border)" }, children: [
            /* @__PURE__ */ e(tt, { className: "w-4 h-4", style: { color: "var(--muted)" } }),
            /* @__PURE__ */ e(
              "input",
              {
                autoFocus: !0,
                value: T,
                onChange: (d) => G(d.target.value),
                placeholder: "Jump to module, item, patient, or action...",
                style: { border: "none", outline: "none", background: "transparent", width: "100%", fontSize: 13.5, color: "var(--ink)" }
              }
            ),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => P(!1), className: "dn12-icon-btn", style: { width: 28, height: 28 }, children: /* @__PURE__ */ e(wt, { className: "w-3.5 h-3.5" }) })
          ] }),
          /* @__PURE__ */ e("div", { style: { marginTop: 8, maxHeight: 300, overflowY: "auto", display: "flex", flexDirection: "column", gap: 4 }, children: le.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 16, textAlign: "center", fontSize: 12.5, color: "var(--muted)" }, children: "No matching module or record found." }) : le.map((d, z) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => {
                d.onRun && d.onRun(), P(!1), G("");
              },
              className: "dn12-btn",
              style: { width: "100%", justifyContent: "space-between", border: "none", height: 38 },
              children: [
                /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: d.label }),
                /* @__PURE__ */ e("span", { style: { fontSize: 11.5, color: "var(--muted)" }, children: d.sub || d.group })
              ]
            },
            z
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
function Te({ label: a, value: n, sub: s, icon: l, badge: c, onClick: i }) {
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
        (s || c) && /* @__PURE__ */ t("div", { className: "dn12-kpi-foot", children: [
          c,
          s && /* @__PURE__ */ e("span", { children: s })
        ] })
      ]
    }
  );
}
function ea({ title: a, subtitle: n, series: s = [], primaryLabel: l = "Actual", secondaryLabel: c = "Baseline" }) {
  const i = Math.max(1, ...s.flatMap((m) => [Number(m.a || 0), Number(m.b || 0)]));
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
          c
        ] })
      ] })
    ] }),
    s.length === 0 ? /* @__PURE__ */ e("div", { style: { height: 170, display: "grid", placeItems: "center", color: "var(--muted)", fontSize: 12.5 }, children: "No transaction history recorded yet for this period." }) : /* @__PURE__ */ e("div", { className: "dn12-bars", children: s.map((m, b) => {
      const o = Math.max(4, Math.round(Number(m.a || 0) / i * 130)), A = Math.max(4, Math.round(Number(m.b || 0) / i * 130));
      return /* @__PURE__ */ t("div", { className: "dn12-bar-col", title: `${m.label}: ${ye(m.a)}`, children: [
        /* @__PURE__ */ t("div", { className: "dn12-bar-pair", children: [
          /* @__PURE__ */ e("div", { className: "dn12-bar dn12-bar-a", style: { height: o } }),
          /* @__PURE__ */ e("div", { className: "dn12-bar dn12-bar-b", style: { height: A } })
        ] }),
        /* @__PURE__ */ e("span", { className: "dn12-bar-lbl", children: m.label })
      ] }, b);
    }) })
  ] });
}
function ta({ title: a, subtitle: n, centerValue: s, centerLabel: l, segments: c = [] }) {
  const i = c.reduce((o, A) => o + Number(A.value || 0), 0);
  let m = 0;
  const b = i > 0 ? c.map((o) => {
    const A = Number(o.value || 0) / i * 100, y = m;
    return m += A, `${o.color} ${y.toFixed(1)}% ${m.toFixed(1)}%`;
  }).join(", ") : "#e2e8f0 0% 100%";
  return /* @__PURE__ */ t("div", { className: "dn12-card", children: [
    /* @__PURE__ */ t("div", { style: { marginBottom: 14 }, children: [
      /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700, color: "var(--ink)" }, children: a }),
      n && /* @__PURE__ */ e("p", { style: { margin: "3px 0 0 0", fontSize: 12, color: "var(--muted)" }, children: n })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn12-donut-wrap", children: [
      /* @__PURE__ */ e("div", { className: "dn12-donut-ring", style: { background: `conic-gradient(${b})` }, children: /* @__PURE__ */ t("div", { className: "dn12-donut-hole", children: [
        /* @__PURE__ */ e("strong", { style: { fontSize: 15, color: "var(--ink)", fontVariantNumeric: "tabular-nums" }, children: s }),
        /* @__PURE__ */ e("span", { style: { fontSize: 10.5, color: "var(--muted)" }, children: l })
      ] }) }),
      /* @__PURE__ */ e("div", { style: { flex: 1, minWidth: 140, display: "flex", flexDirection: "column", gap: 9 }, children: c.map((o, A) => {
        const y = i > 0 ? Math.round(Number(o.value || 0) / i * 100) : 0;
        return /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12.5 }, children: [
          /* @__PURE__ */ t("span", { style: { display: "inline-flex", alignItems: "center", gap: 7, color: "var(--ink-2)" }, children: [
            /* @__PURE__ */ e("span", { className: "dn12-dot", style: { background: o.color } }),
            o.label
          ] }),
          /* @__PURE__ */ t("strong", { style: { fontVariantNumeric: "tabular-nums", color: "var(--ink)" }, children: [
            y,
            "%"
          ] })
        ] }, A);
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
function Ht({ open: a, title: n, onClose: s, children: l, maxWidth: c = 540 }) {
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
          style: { width: "100%", maxWidth: c, maxHeight: "90vh", overflowY: "auto", padding: 22 },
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
  const l = [], c = /* @__PURE__ */ new Date();
  for (let i = 6; i >= 0; i--) {
    const m = new Date(c);
    m.setDate(c.getDate() - i);
    const b = m.toISOString().slice(0, 10), o = m.toLocaleDateString("en-US", { weekday: "short" });
    let A = 0;
    (a || []).forEach((y) => {
      String(y?.timestamp || y?.createdAt || "").slice(0, 10) === b && (A += Number(y?.netTotal || y?.amountPaidToday || 0));
    }), A === 0 && (n || []).length > 0 && (n || []).forEach((y) => {
      (y?.sessions || []).forEach((M) => {
        String(M?.paidAt || M?.date || "").slice(0, 10) === b && (A += Number(M?.amountPaid || 0));
      });
    }), l.push({ label: o, a: A, b: s });
  }
  return l;
}
function sa(a = [], n = ["#435ac2", "#5b76df", "#94a3b8"]) {
  let s = 0, l = 0, c = 0;
  return (a || []).forEach((i) => {
    const m = Number(i?.amountPaidToday ?? i?.netTotal ?? 0), b = String(i?.paymentMethod || "CASH").toUpperCase();
    b.includes("CARD") ? l += m : b.includes("BANK") || b.includes("ONLINE") || b.includes("TRANSFER") ? c += m : s += m;
  }), {
    total: s + l + c,
    segments: [
      { label: "Cash", value: s || (a.length === 0 ? 1 : 0), color: n[0] },
      { label: "Card", value: l, color: n[1] },
      { label: "Bank transfer", value: c, color: n[2] }
    ]
  };
}
function ei(a, n, s) {
  const l = (o) => `"${String(o ?? "").replace(/"/g, '""')}"`, c = [n.map(l).join(","), ...s.map((o) => o.map(l).join(","))], i = new Blob([c.join(`
`)], { type: "text/csv;charset=utf-8;" }), m = URL.createObjectURL(i), b = document.createElement("a");
  b.href = m, b.download = a, document.body.appendChild(b), b.click(), document.body.removeChild(b), URL.revokeObjectURL(m);
}
function Fe(a) {
  if (!a) return null;
  const n = new Date(a);
  return Number.isNaN(n.getTime()) ? null : Math.ceil((n.getTime() - Date.now()) / 864e5);
}
function Da({
  sector: a = "RETAIL_MART",
  inventory: n = [],
  onAddStock: s,
  onUpdateStock: l,
  onDeleteStock: c,
  onBulkAddProducts: i,
  mode: m = "CATALOG",
  // 'CATALOG' | 'EXPIRY' | 'INGREDIENTS'
  itemLabel: b = "Product"
}) {
  const [o, A] = r(""), [y, M] = r("ALL"), [f, N] = r(!1), [x, I] = r(!1), [p, C] = r(""), [g, F] = r(null), [k, H] = r(!1), [D, Q] = r(""), [u, _] = r({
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
  }), O = Ne(() => {
    const w = /* @__PURE__ */ new Set(["ALL"]);
    return (n || []).forEach((se) => {
      se?.category && w.add(String(se.category));
    }), Array.from(w);
  }, [n]), re = Ne(() => {
    const w = o.trim().toLowerCase();
    return (n || []).filter((se) => {
      if (m === "EXPIRY") {
        const te = Fe(se?.expiryDate), X = Number(se?.quantity ?? se?.stockQty ?? se?.stock ?? 0) <= Number(se?.minStock ?? 5);
        if ((te === null || te > 45) && !X) return !1;
      }
      return !(y !== "ALL" && String(se?.category || "") !== y || w && !`${se.name || ""} ${se.barcode || ""} ${se.sku || ""} ${se.category || ""} ${se.batchNumber || ""}`.toLowerCase().includes(w));
    });
  }, [n, o, y, m]), K = () => {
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
    }), N(!0);
  }, U = (w) => {
    F(w), _({
      name: w.name || "",
      barcode: w.barcode || w.sku || "",
      category: w.category || "General",
      sellPrice: String(w.sellingPrice ?? w.sellPrice ?? w.price ?? ""),
      costPrice: String(w.purchasePrice ?? w.costPrice ?? w.buyPrice ?? ""),
      stockQty: String(w.quantity ?? w.stockQty ?? w.stock ?? 0),
      minStock: String(w.minStock ?? 5),
      batchNumber: w.batchNumber || "",
      expiryDate: w.expiryDate || "",
      manufacturer: w.manufacturer || w.supplier || "",
      unit: w.unit || "unit"
    }), N(!0);
  }, R = async (w) => {
    if (w.preventDefault(), !!u.name.trim()) {
      H(!0), Q("");
      try {
        const se = {
          ...g || {},
          id: g?.id || `stk_${Date.now()}`,
          name: u.name.trim(),
          barcode: u.barcode.trim(),
          sku: u.barcode.trim(),
          category: u.category.trim() || "General",
          sellingPrice: Number(u.sellPrice || 0),
          sellPrice: Number(u.sellPrice || 0),
          price: Number(u.sellPrice || 0),
          purchasePrice: Number(u.costPrice || 0),
          costPrice: Number(u.costPrice || 0),
          quantity: Number(u.stockQty || 0),
          stockQty: Number(u.stockQty || 0),
          minStock: Number(u.minStock || 5),
          batchNumber: u.batchNumber.trim(),
          expiryDate: u.expiryDate,
          manufacturer: u.manufacturer.trim(),
          supplier: u.manufacturer.trim(),
          unit: u.unit.trim() || "unit"
        };
        g && l ? (await l(se), Q(`${b} "${se.name}" updated.`)) : s && (await s(se), Q(`${b} "${se.name}" added.`)), N(!1);
      } catch (se) {
        Q(se?.message || "Unable to save item.");
      } finally {
        H(!1);
      }
    }
  }, q = async (w) => {
    if (w.preventDefault(), !(!p.trim() || !i)) {
      H(!0);
      try {
        const se = p.split(/\r?\n/).map((te) => te.trim()).filter(Boolean).map((te, X) => {
          const [h, j, ne, P, T] = te.split(",").map((G) => (G || "").trim());
          return {
            id: `stk_bulk_${Date.now()}_${X}`,
            name: h || `Item ${X + 1}`,
            category: j || "General",
            sellingPrice: Number(ne || 0),
            sellPrice: Number(ne || 0),
            price: Number(ne || 0),
            quantity: Number(P || 10),
            stockQty: Number(P || 10),
            barcode: T || String(Math.floor(1e5 + Math.random() * 899999))
          };
        });
        await i(se), Q(`Imported ${se.length} items.`), C(""), I(!1);
      } catch (se) {
        Q(se?.message || "Bulk import failed.");
      } finally {
        H(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    D && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: D }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => Q(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ t("div", { style: { display: "flex", gap: 10, flex: "1 1 320px", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ t("div", { style: { position: "relative", flex: "1 1 220px" }, children: [
          /* @__PURE__ */ e(tt, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "var(--muted)" } }),
          /* @__PURE__ */ e(
            "input",
            {
              value: o,
              onChange: (w) => A(w.target.value),
              placeholder: `Search ${b.toLowerCase()}s, barcode, SKU...`,
              className: "dn12-input",
              style: { paddingLeft: 34 }
            }
          )
        ] }),
        /* @__PURE__ */ e("select", { value: y, onChange: (w) => M(w.target.value), className: "dn12-select", style: { width: "auto", minWidth: 140 }, children: O.map((w) => /* @__PURE__ */ e("option", { value: w, children: w === "ALL" ? "All Categories" : w }, w)) })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
        i && /* @__PURE__ */ t("button", { type: "button", onClick: () => I(!0), className: "dn12-btn", children: [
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
              re.map((w) => [w.name, w.barcode || "", w.category || "", w.sellingPrice ?? w.sellPrice ?? w.price ?? 0, w.quantity ?? w.stockQty ?? 0, w.minStock ?? 5, w.batchNumber || "", w.expiryDate || ""])
            ),
            className: "dn12-btn",
            children: [
              /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "Export" })
            ]
          }
        ),
        /* @__PURE__ */ t("button", { type: "button", onClick: K, className: "dn12-btn dn12-btn-primary", children: [
          /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
          /* @__PURE__ */ t("span", { children: [
            "Add ",
            b
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "dn12-card", children: /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
        /* @__PURE__ */ e("th", { children: b }),
        /* @__PURE__ */ e("th", { children: "Category" }),
        /* @__PURE__ */ e("th", { children: "SKU / Barcode" }),
        a === "PHARMACY" && /* @__PURE__ */ e("th", { children: "Batch / Expiry" }),
        /* @__PURE__ */ e("th", { children: "Sell Price" }),
        /* @__PURE__ */ e("th", { children: "Stock" }),
        /* @__PURE__ */ e("th", { children: "Status" }),
        /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Actions" })
      ] }) }),
      /* @__PURE__ */ e("tbody", { children: re.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ t("td", { colSpan: a === "PHARMACY" ? 8 : 7, style: { textAlign: "center", padding: 28, color: "var(--muted)" }, children: [
        "No ",
        b.toLowerCase(),
        " records match this filter."
      ] }) }) : re.map((w) => {
        const se = Number(w.quantity ?? w.stockQty ?? w.stock ?? 0), te = Number(w.minStock ?? 5), X = Fe(w.expiryDate), h = X !== null && X <= 0, j = X !== null && X > 0 && X <= 30;
        return /* @__PURE__ */ t("tr", { className: h ? "dn12-row-expired" : "", children: [
          /* @__PURE__ */ t("td", { children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: w.name }),
            (w.manufacturer || w.supplier) && /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: w.manufacturer || w.supplier })
          ] }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-neutral", children: w.category || "General" }) }),
          /* @__PURE__ */ e("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: w.barcode || w.sku || "—" }),
          a === "PHARMACY" && /* @__PURE__ */ t("td", { children: [
            /* @__PURE__ */ e("div", { style: { fontSize: 12, fontWeight: 600 }, children: w.batchNumber || "—" }),
            /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: h ? "var(--bad)" : j ? "var(--warn)" : "var(--muted)" }, children: w.expiryDate || "No expiry" })
          ] }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600, fontVariantNumeric: "tabular-nums" }, children: ye(w.sellingPrice ?? w.sellPrice ?? w.price ?? 0) }),
          /* @__PURE__ */ t("td", { style: { fontWeight: 600, fontVariantNumeric: "tabular-nums" }, children: [
            se,
            " ",
            w.unit || ""
          ] }),
          /* @__PURE__ */ e("td", { children: h ? /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-bad", children: "Expired" }) : j ? /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-warn", children: [
            "Expiring (",
            X,
            "d)"
          ] }) : se <= 0 ? /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-bad", children: "Out of stock" }) : se <= te ? /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-warn", children: "Low stock" }) : /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-good", children: "In stock" }) }),
          /* @__PURE__ */ t("td", { style: { textAlign: "right", whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => U(w), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6 }, title: "Edit", children: /* @__PURE__ */ e(_i, { className: "w-3.5 h-3.5" }) }),
            c && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => c(w.id),
                className: "dn12-btn dn12-btn-sm",
                style: { color: "var(--bad)" },
                title: "Delete",
                children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ] }, w.id);
      }) })
    ] }) }) }),
    /* @__PURE__ */ e(Ht, { open: f, title: g ? `Edit ${b}` : `Add ${b}`, onClose: () => N(!1), children: /* @__PURE__ */ t("form", { onSubmit: R, style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ t("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: [
          b,
          " Name *"
        ] }),
        /* @__PURE__ */ e("input", { required: !0, value: u.name, onChange: (w) => _({ ...u, name: w.target.value }), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Category" }),
          /* @__PURE__ */ e("input", { value: u.category, onChange: (w) => _({ ...u, category: w.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Barcode / SKU" }),
          /* @__PURE__ */ e("input", { value: u.barcode, onChange: (w) => _({ ...u, barcode: w.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Sell Price (PKR) *" }),
          /* @__PURE__ */ e("input", { required: !0, type: "number", min: "0", value: u.sellPrice, onChange: (w) => _({ ...u, sellPrice: w.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Purchase Cost (PKR)" }),
          /* @__PURE__ */ e("input", { type: "number", min: "0", value: u.costPrice, onChange: (w) => _({ ...u, costPrice: w.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Stock Qty" }),
          /* @__PURE__ */ e("input", { type: "number", min: "0", value: u.stockQty, onChange: (w) => _({ ...u, stockQty: w.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Min Alert" }),
          /* @__PURE__ */ e("input", { type: "number", min: "0", value: u.minStock, onChange: (w) => _({ ...u, minStock: w.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Unit" }),
          /* @__PURE__ */ e("input", { value: u.unit, onChange: (w) => _({ ...u, unit: w.target.value }), className: "dn12-input" })
        ] })
      ] }),
      a === "PHARMACY" && /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Batch #" }),
          /* @__PURE__ */ e("input", { value: u.batchNumber, onChange: (w) => _({ ...u, batchNumber: w.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Expiry Date" }),
          /* @__PURE__ */ e("input", { type: "date", value: u.expiryDate, onChange: (w) => _({ ...u, expiryDate: w.target.value }), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Manufacturer" }),
          /* @__PURE__ */ e("input", { value: u.manufacturer, onChange: (w) => _({ ...u, manufacturer: w.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 6 }, children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => N(!1), className: "dn12-btn", children: "Cancel" }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: k, className: "dn12-btn dn12-btn-primary", children: k ? "Saving..." : `Save ${b}` })
      ] })
    ] }) }),
    /* @__PURE__ */ e(Ht, { open: x, title: "Bulk CSV Import (Name, Category, Price, Qty, Barcode)", onClose: () => I(!1), children: /* @__PURE__ */ t("form", { onSubmit: q, style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ e(
        "textarea",
        {
          rows: 7,
          value: p,
          onChange: (w) => C(w.target.value),
          placeholder: `Panadol Extra, Tablets, 45, 120, 8961001
Amoxil 500mg, Capsules, 280, 40, 8961002`,
          className: "dn12-input",
          style: { height: "auto", padding: 12, fontFamily: "monospace", fontSize: 12 }
        }
      ),
      /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => I(!1), className: "dn12-btn", children: "Cancel" }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: k, className: "dn12-btn dn12-btn-primary", children: k ? "Importing..." : "Import Items" })
      ] })
    ] }) })
  ] });
}
function ia({
  tenant: a,
  users: n = [],
  discountRequests: s = [],
  passwordResetRequests: l = [],
  onCreateStaff: c,
  onToggleStaff: i,
  onDeleteStaff: m,
  onRespondDiscountRequest: b,
  onResolvePasswordReset: o
}) {
  const [A, y] = r(""), [M, f] = r(""), [N, x] = r(""), [I, p] = r("123"), [C, g] = r("ALL"), [F, k] = r(!1), [H, D] = r(""), [Q, u] = r(""), _ = String(a?.subdomain || "store").toLowerCase(), O = Array.isArray(a?.branches) ? a.branches : [], re = (n || []).filter((q) => String(q?.role || "").toUpperCase() === "STAFF"), K = (s || []).filter((q) => q?.status === "PENDING"), U = (l || []).filter((q) => q?.status === "PENDING"), R = async (q) => {
    if (q.preventDefault(), u(""), D(""), !(!A.trim() || !M.trim())) {
      k(!0);
      try {
        const w = M.toLowerCase().trim().endsWith(`.${_}`) ? M.toLowerCase().trim() : `${M.toLowerCase().trim().split(".")[0]}.${_}`, se = O.find((te) => te.id === C);
        await c({
          name: A.trim(),
          username: w,
          email: N.trim(),
          password: I || "123",
          branchId: C,
          branchName: se?.name || "All Branches"
        }), D(`Staff member @${w} created.${N.trim() ? " Welcome email queued." : ""}`), y(""), f(""), x(""), p("123");
      } catch (w) {
        u(w?.message || "Unable to create staff account.");
      } finally {
        k(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    (K.length > 0 || U.length > 0) && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
      K.length > 0 && /* @__PURE__ */ t("div", { className: "dn12-card space-y-3", children: [
        /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 14.5, fontWeight: 700 }, children: [
          "Pending Discount Approvals (",
          K.length,
          ")"
        ] }),
        K.map((q) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 10, borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface-alt)" }, children: [
          /* @__PURE__ */ t("div", { style: { fontSize: 12.5 }, children: [
            /* @__PURE__ */ e("strong", { children: q.cashierName || "Staff" }),
            " requested ",
            q.discountPercent ? `${q.discountPercent}%` : ye(q.amount)
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", gap: 6 }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => b(q.id, "APPROVED"), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: /* @__PURE__ */ e(rt, { className: "w-3.5 h-3.5" }) }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => b(q.id, "REJECTED"), className: "dn12-btn dn12-btn-sm", children: /* @__PURE__ */ e(wt, { className: "w-3.5 h-3.5" }) })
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
            re.length,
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
          /* @__PURE__ */ e("tbody", { children: re.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No staff users created yet." }) }) : re.map((q) => /* @__PURE__ */ t("tr", { children: [
            /* @__PURE__ */ t("td", { children: [
              /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: q.name }),
              q.email && /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: q.email })
            ] }),
            /* @__PURE__ */ e("td", { style: { fontFamily: "monospace", fontSize: 12.5 }, children: q.username }),
            /* @__PURE__ */ e("td", { children: q.branchName || "All Branches" }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${q.active !== !1 ? "dn12-pill-good" : "dn12-pill-bad"}`, children: q.active !== !1 ? "Active" : "Disabled" }) }),
            /* @__PURE__ */ t("td", { style: { textAlign: "right", whiteSpace: "nowrap" }, children: [
              /* @__PURE__ */ e("button", { type: "button", onClick: () => i(q.id, q.active === !1), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6 }, children: q.active !== !1 ? "Pause" : "Enable" }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => m(q.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
            ] })
          ] }, q.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ t("form", { onSubmit: R, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11 }, children: [
        /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Add Staff Member" }),
        /* @__PURE__ */ t("p", { style: { margin: 0, fontSize: 12, color: "var(--muted)" }, children: [
          "Staff accounts receive simplified POS/Reception access only and automatically enforce your `.",
          _,
          "` login scope."
        ] }),
        Q && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-bad", style: { padding: "7px 11px", borderRadius: 8 }, children: Q }),
        H && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-good", style: { padding: "7px 11px", borderRadius: 8 }, children: H }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Full Name *" }),
          /* @__PURE__ */ e("input", { required: !0, value: A, onChange: (q) => y(q.target.value), placeholder: "e.g. Ayesha Khan", className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: [
            "Username (auto-suffixed .",
            _,
            ") *"
          ] }),
          /* @__PURE__ */ e("input", { required: !0, value: M, onChange: (q) => f(q.target.value), placeholder: `cashier1.${_}`, className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Staff Email (optional invite email)" }),
          /* @__PURE__ */ e("input", { type: "email", value: N, onChange: (q) => x(q.target.value), placeholder: "staff@company.com", className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Initial Password" }),
            /* @__PURE__ */ e("input", { required: !0, value: I, onChange: (q) => p(q.target.value), className: "dn12-input" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Branch" }),
            /* @__PURE__ */ t("select", { value: C, onChange: (q) => g(q.target.value), className: "dn12-select", children: [
              /* @__PURE__ */ e("option", { value: "ALL", children: "All Branches" }),
              O.map((q) => /* @__PURE__ */ e("option", { value: q.id, children: q.name }, q.id))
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
  onAdminRefundSale: c,
  onDeleteSale: i,
  returnsOnly: m = !1
}) {
  const [b, o] = r(""), [A, y] = r("ALL"), M = Ne(() => {
    const x = b.trim().toLowerCase();
    return (n || []).filter((I) => !(m && !I?.refunded && !I?.isRefund || A !== "ALL" && !String(I?.paymentMethod || "CASH").toUpperCase().includes(A) || x && !`${I.invoiceNumber || ""} ${I.patientName || ""} ${I.customerName || ""} ${I.cashierName || ""}`.toLowerCase().includes(x)));
  }, [n, b, A, m]), f = M.reduce((x, I) => x + (I?.refunded ? 0 : Number(I?.amountPaidToday ?? I?.netTotal ?? 0)), 0), N = (n || []).filter((x) => x?.refunded).length;
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ t("div", { style: { display: "flex", gap: 10, flex: "1 1 320px", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ e("input", { value: b, onChange: (x) => o(x.target.value), placeholder: "Search invoice #, customer, cashier...", className: "dn12-input", style: { maxWidth: 280 } }),
        /* @__PURE__ */ t("select", { value: A, onChange: (x) => y(x.target.value), className: "dn12-select", style: { width: "auto", minWidth: 130 }, children: [
          /* @__PURE__ */ e("option", { value: "ALL", children: "All Methods" }),
          /* @__PURE__ */ e("option", { value: "CASH", children: "Cash" }),
          /* @__PURE__ */ e("option", { value: "CARD", children: "Card" }),
          /* @__PURE__ */ e("option", { value: "BANK", children: "Bank Transfer" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
        /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
          M.length,
          " invoices · ",
          ye(f)
        ] }),
        /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-neutral", children: [
          N,
          " refunds"
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => ei(
              "sales-report.csv",
              ["Invoice", "Date", "Customer", "Cashier", "Method", "Total", "Paid", "Status"],
              M.map((x) => [x.invoiceNumber || x.id, x.timestamp || x.createdAt || "", x.patientName || x.customerName || "Walk-in", x.cashierName || "Staff", x.paymentMethod || "CASH", x.netTotal || 0, x.amountPaidToday ?? x.netTotal ?? 0, x.refunded ? "REFUNDED" : "PAID"])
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
        /* @__PURE__ */ e("tbody", { children: M.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 7, style: { textAlign: "center", padding: 26, color: "var(--muted)" }, children: "No transactions found." }) }) : M.slice(0, 80).map((x) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ t("td", { children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: x.invoiceNumber || x.id }),
            /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: String(x.timestamp || x.createdAt || "").slice(0, 16).replace("T", " ") })
          ] }),
          /* @__PURE__ */ e("td", { children: x.patientName || x.customerName || "Walk-in Guest" }),
          /* @__PURE__ */ e("td", { children: x.cashierName || "Staff" }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-neutral", children: x.paymentMethod || "CASH" }) }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600, fontVariantNumeric: "tabular-nums" }, children: ye(x.netTotal ?? x.amountPaidToday ?? 0) }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${x.refunded ? "dn12-pill-bad" : "dn12-pill-good"}`, children: x.refunded ? "Refunded" : "Completed" }) }),
          /* @__PURE__ */ t("td", { style: { textAlign: "right", whiteSpace: "nowrap" }, children: [
            l && /* @__PURE__ */ e("button", { type: "button", onClick: () => l(x), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6 }, title: "Print Receipt", children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) }),
            c && !x.refunded && /* @__PURE__ */ e("button", { type: "button", onClick: () => c(x.id), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6, color: "var(--warn)" }, title: "Refund Invoice", children: /* @__PURE__ */ e(Qt, { className: "w-3.5 h-3.5" }) }),
            i && /* @__PURE__ */ e("button", { type: "button", onClick: () => i(x.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, title: "Delete Record", children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
          ] })
        ] }, x.id)) })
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
        /* @__PURE__ */ e("tbody", { children: s.slice(0, 20).map((x) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: x.closedByName || x.openedByName || "Cashier" }),
          /* @__PURE__ */ e("td", { style: { fontSize: 12, color: "var(--muted)" }, children: String(x.closedAt || "").slice(0, 16).replace("T", " ") }),
          /* @__PURE__ */ e("td", { children: ye(x.expectedCashInDrawer ?? x.expectedCash ?? 0) }),
          /* @__PURE__ */ e("td", { children: ye(x.actualCashCounted ?? 0) }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${Number(x.difference || 0) === 0 ? "dn12-pill-good" : "dn12-pill-warn"}`, children: ye(x.difference || 0) }) })
        ] }, x.id)) })
      ] }) })
    ] })
  ] });
}
function yr({ tenant: a, onUpdateSettings: n }) {
  const [s, l] = r(a?.name || ""), [c, i] = r(a?.phone || ""), [m, b] = r(a?.address || ""), [o, A] = r(a?.receiptFooter || "Thank you for your visit!"), [y, M] = r(a?.adminPin || "1234"), [f, N] = r(""), [x, I] = r(""), [p, C] = r(!1), [g, F] = r(""), k = Array.isArray(a?.branches) ? a.branches : [], H = async (u) => {
    u.preventDefault(), C(!0), F("");
    try {
      await n({ name: s.trim(), phone: c.trim(), address: m.trim(), receiptFooter: o.trim(), adminPin: y.trim() || "1234" }), F("Workspace settings saved.");
    } finally {
      C(!1);
    }
  }, D = async (u) => {
    if (u.preventDefault(), !f.trim()) return;
    const _ = [...k, { id: `branch_${Date.now()}`, name: f.trim(), phone: x.trim(), isDefault: k.length === 0 }];
    await n({ branches: _ }), N(""), I(""), F("Branch added.");
  }, Q = async (u) => {
    const _ = k.filter((O) => O.id !== u);
    await n({ branches: _ }), F("Branch removed.");
  };
  return /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
    /* @__PURE__ */ t("form", { onSubmit: H, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11 }, children: [
      /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Workspace & Receipt Settings" }),
      g && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-good", style: { padding: "7px 11px", borderRadius: 8 }, children: g }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Business Name" }),
        /* @__PURE__ */ e("input", { value: s, onChange: (u) => l(u.target.value), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Phone" }),
          /* @__PURE__ */ e("input", { value: c, onChange: (u) => i(u.target.value), className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Admin Override PIN" }),
          /* @__PURE__ */ e("input", { value: y, onChange: (u) => M(u.target.value), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Address" }),
        /* @__PURE__ */ e("input", { value: m, onChange: (u) => b(u.target.value), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Receipt Footer Note" }),
        /* @__PURE__ */ e("input", { value: o, onChange: (u) => A(u.target.value), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ e("button", { type: "submit", disabled: p, className: "dn12-btn dn12-btn-primary", children: p ? "Saving..." : "Save Settings" })
    ] }),
    /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
        "Branches & Outlets (",
        k.length || 1,
        ")"
      ] }),
      /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: (k.length > 0 ? k : [{ id: "branch_main", name: "Main Branch", isDefault: !0 }]).map((u) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 10, borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface-alt)" }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: u.name }),
          /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: u.phone || "Primary outlet" })
        ] }),
        k.length > 0 && /* @__PURE__ */ e("button", { type: "button", onClick: () => Q(u.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
      ] }, u.id)) }),
      /* @__PURE__ */ t("form", { onSubmit: D, style: { display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8, marginTop: 4 }, children: [
        /* @__PURE__ */ e("input", { value: f, onChange: (u) => N(u.target.value), placeholder: "New branch name", className: "dn12-input" }),
        /* @__PURE__ */ e("input", { value: x, onChange: (u) => I(u.target.value), placeholder: "Phone (optional)", className: "dn12-input" }),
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
function fa({
  tenant: a,
  currentUser: n,
  activeRole: s,
  canViewClinicAdmin: l,
  canViewSuperAdmin: c,
  onSwitchRole: i,
  inventory: m = [],
  sales: b = [],
  parkedSales: o = [],
  onCheckoutSale: A,
  onParkCart: y,
  onUnparkCart: M,
  onOpenReceiptModal: f,
  onRequestRemoteDiscount: N,
  onVerifyPinDiscount: x,
  isOnline: I,
  offlineQueueCount: p,
  onSyncOffline: C,
  onOpenScannerModal: g,
  onOpenProfileModal: F,
  onOpenInstallModal: k,
  onLogout: H,
  theme: D,
  onToggleTheme: Q,
  embedded: u = !1,
  initialNav: _ = "terminal"
}) {
  const [O, re] = r(_), [K, U] = r("DINE_IN"), [R, q] = r("T01"), [w, se] = r("ALL"), [te, X] = r(""), [h, j] = r([]), [ne, P] = r("CASH"), [T, G] = r(0), [ie, ee] = r(!1), [ve, be] = r(""), [le, ce] = r("10"), [ge, v] = r(!1), [V, d] = r(""), [z, E] = r(() => {
    try {
      return JSON.parse(localStorage.getItem(`dn_kots_${a?.subdomain || "store"}`) || "[]");
    } catch {
      return [];
    }
  }), Z = nt(null), he = Array.isArray(a?.tables) && a.tables.length > 0 ? a.tables : fr;
  Se(() => {
    const L = (S) => {
      S.key === "F6" ? (S.preventDefault(), _e()) : S.key === "F2" && (S.preventDefault(), Z.current?.focus());
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  });
  const Ae = Ne(() => {
    const L = /* @__PURE__ */ new Set(["ALL"]);
    return (m || []).forEach((S) => {
      S?.category && L.add(String(S.category));
    }), Array.from(L);
  }, [m]), B = Ne(() => {
    const L = te.trim().toLowerCase();
    return (m || []).filter((S) => !(w !== "ALL" && String(S.category || "") !== w || L && !`${S.name || ""} ${S.category || ""}`.toLowerCase().includes(L)));
  }, [m, w, te]), oe = (L) => {
    const S = Number(L.sellingPrice ?? L.sellPrice ?? L.price ?? 0);
    j((ae) => {
      const xe = ae.findIndex((Le) => Le.id === L.id);
      return xe > -1 ? ae.map((Le, ue) => ue === xe ? { ...Le, qty: Le.qty + 1 } : Le) : [...ae, { id: L.id, name: L.name, price: S, unitPrice: S, qty: 1 }];
    });
  }, fe = h.reduce((L, S) => L + Number(S.price || 0) * Number(S.qty || 1), 0), Y = Math.max(0, fe - Number(T || 0)), Re = (L) => {
    E(L);
    try {
      localStorage.setItem(`dn_kots_${a?.subdomain || "store"}`, JSON.stringify(L.slice(0, 80)));
    } catch {
    }
  }, J = () => {
    if (h.length === 0) return;
    const L = {
      id: `KOT-${Date.now().toString().slice(-4)}`,
      table: K === "DINE_IN" ? R : K,
      items: h.map((S) => ({ name: S.name, qty: S.qty })),
      cashier: n?.name || "Staff",
      status: "PREPARING",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    Re([L, ...z]), d(`Kitchen ticket ${L.id} sent (${L.table}).`);
  }, _e = async () => {
    h.length !== 0 && (y && await y({ items: h, table: R, orderType: K, note: `${K} ${R}` }), j([]), G(0), d("Order held cleanly (F6)."));
  }, ze = async () => {
    if (!(h.length === 0 || !A)) {
      v(!0), d("");
      try {
        const L = await A({
          items: h,
          discountAmount: Number(T || 0),
          paymentMethod: ne,
          amountPaidToday: Y,
          customerName: K === "DINE_IN" ? `Table ${R}` : K,
          orderType: K,
          tableNumber: R
        });
        j([]), G(0), d("Order settled and receipt ready."), L?.sale && f && f(L.sale);
      } catch (L) {
        d(L?.message || "Unable to settle order.");
      } finally {
        v(!1);
      }
    }
  }, We = async (L) => {
    L.preventDefault();
    const S = Math.min(80, Math.max(0, Number(le || 0)));
    if (x)
      try {
        await x({ pin: ve, discountPercent: S }), G(Math.round(fe * S / 100)), ee(!1), be(""), d(`Applied ${S}% manager discount.`);
      } catch (ae) {
        d(ae?.message || "Invalid manager PIN.");
      }
  }, je = [
    {
      items: [
        { id: "terminal", label: "Order terminal", icon: Lt },
        { id: "tables", label: "Tables", icon: pa },
        { id: "active", label: "Active orders", icon: ft, badge: z.filter((L) => L.status !== "SERVED").length || void 0 },
        { id: "kot", label: "Kitchen tickets", icon: rn },
        { id: "receipts", label: "Receipts", icon: Je },
        { id: "held", label: "Held bills", icon: ka, badge: o.length || void 0 }
      ]
    }
  ], De = /* @__PURE__ */ t(Ie, { children: [
    V && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: V }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => d(""), className: "dn12-btn dn12-btn-sm", children: "Close" })
    ] }),
    O === "terminal" && /* @__PURE__ */ t("div", { className: "dn12-pos-grid", children: [
      /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6 }, children: [["DINE_IN", "Dine-in"], ["TAKEAWAY", "Takeaway"], ["DELIVERY", "Delivery"]].map(([L, S]) => /* @__PURE__ */ e("button", { type: "button", onClick: () => U(L), className: `dn12-btn dn12-btn-sm ${K === L ? "dn12-btn-primary" : ""}`, children: S }, L)) }),
            /* @__PURE__ */ e("span", { className: "dn12-pill dn12-pill-accent", children: K === "DINE_IN" ? `Selected: ${R}` : K })
          ] }),
          K === "DINE_IN" && /* @__PURE__ */ e("div", { className: "dn12-floor-grid", children: he.map((L) => {
            const S = z.find((ae) => ae.table === L.id && ae.status !== "SERVED");
            return /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => q(L.id),
                className: `dn12-table-tile ${R === L.id ? "dn12-table-active" : ""}`,
                children: [
                  /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
                    /* @__PURE__ */ e("strong", { style: { fontSize: 13 }, children: L.id }),
                    /* @__PURE__ */ e("span", { className: `dn12-dot ${S ? "dn12-dot-warn" : "dn12-dot-good"}` })
                  ] }),
                  /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)", marginTop: 3 }, children: S ? "Occupied" : `${L.seats || 4} seats` })
                ]
              },
              L.id
            );
          }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
            /* @__PURE__ */ t("div", { style: { position: "relative", flex: "1 1 220px" }, children: [
              /* @__PURE__ */ e(tt, { className: "w-4 h-4", style: { position: "absolute", left: 10, top: 10, color: "var(--muted)" } }),
              /* @__PURE__ */ e("input", { ref: Z, value: te, onChange: (L) => X(L.target.value), placeholder: "Search menu items (F2)...", className: "dn12-input", style: { paddingLeft: 32 } })
            ] }),
            /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ae.slice(0, 6).map((L) => /* @__PURE__ */ e("button", { type: "button", onClick: () => se(L), className: `dn12-btn dn12-btn-sm ${w === L ? "dn12-btn-primary" : ""}`, children: L === "ALL" ? "All Menu" : L }, L)) })
          ] }),
          /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(165px, 1fr))", gap: 10 }, children: B.length === 0 ? /* @__PURE__ */ e("div", { style: { gridColumn: "1 / -1", textAlign: "center", padding: 26, color: "var(--muted)", fontSize: 13 }, children: "No menu items added yet. Admin can add dishes in Menu & modifiers." }) : B.map((L) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => oe(L),
              className: "dn12-table-tile",
              style: { display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 84 },
              children: [
                /* @__PURE__ */ t("div", { children: [
                  /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13, color: "var(--ink)" }, children: L.name }),
                  /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: L.category || "Menu" })
                ] }),
                /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 13.5, color: "var(--accent)", marginTop: 8 }, children: ye(L.sellingPrice ?? L.sellPrice ?? L.price ?? 0) })
              ]
            },
            L.id
          )) })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-cart", children: [
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "Current Order" }),
            /* @__PURE__ */ e("div", { style: { fontSize: 12, color: "var(--muted)" }, children: K === "DINE_IN" ? `Table ${R}` : K })
          ] }),
          /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
            h.reduce((L, S) => L + S.qty, 0),
            " items"
          ] })
        ] }),
        /* @__PURE__ */ e("div", { style: { maxHeight: 270, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }, children: h.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", fontSize: 12.5, color: "var(--muted)", border: "1px dashed var(--border)", borderRadius: 10 }, children: "Tap dishes on the left to build this table order." }) : h.map((L) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, paddingBottom: 8, borderBottom: "1px solid var(--border-soft)" }, children: [
          /* @__PURE__ */ t("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: L.name }),
            /* @__PURE__ */ t("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: [
              ye(L.price),
              " each"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 5 }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => j((S) => S.map((ae) => ae.id === L.id ? { ...ae, qty: ae.qty - 1 } : ae).filter((ae) => ae.qty > 0)), className: "dn12-icon-btn", style: { width: 26, height: 26 }, children: /* @__PURE__ */ e(Aa, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ e("strong", { style: { minWidth: 20, textAlign: "center", fontSize: 12.5 }, children: L.qty }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => j((S) => S.map((ae) => ae.id === L.id ? { ...ae, qty: ae.qty + 1 } : ae)), className: "dn12-icon-btn", style: { width: 26, height: 26 }, children: /* @__PURE__ */ e($e, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => j((S) => S.filter((ae) => ae.id !== L.id)), className: "dn12-icon-btn", style: { width: 26, height: 26, color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3 h-3" }) })
          ] })
        ] }, L.id)) }),
        /* @__PURE__ */ t("div", { style: { borderTop: "1px solid var(--border)", paddingTop: 10, display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("span", { children: "Subtotal" }),
            /* @__PURE__ */ e("strong", { children: ye(fe) })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("span", { children: "Discount" }),
            /* @__PURE__ */ t("strong", { children: [
              "-",
              ye(T)
            ] })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 16, paddingTop: 4 }, children: [
            /* @__PURE__ */ e("strong", { children: "Total Payable" }),
            /* @__PURE__ */ e("strong", { style: { color: "var(--accent)" }, children: ye(Y) })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }, children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: _e, disabled: h.length === 0, className: "dn12-btn dn12-btn-sm", children: "Hold bill · F6" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: J, disabled: h.length === 0, className: "dn12-btn dn12-btn-sm", children: "Send KOT" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => ee(!0), disabled: h.length === 0, className: "dn12-btn dn12-btn-sm", children: "Discount" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            j([]), G(0);
          }, disabled: h.length === 0, className: "dn12-btn dn12-btn-sm", children: "Clear bill" })
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }, children: ["CASH", "CARD", "BANK"].map((L) => /* @__PURE__ */ e("button", { type: "button", onClick: () => P(L), className: `dn12-btn dn12-btn-sm ${ne === L ? "dn12-btn-primary" : ""}`, children: L }, L)) }),
        /* @__PURE__ */ t("button", { type: "button", onClick: ze, disabled: ge || h.length === 0, className: "dn12-btn dn12-btn-primary", style: { height: 42, fontSize: 14 }, children: [
          /* @__PURE__ */ e(Ue, { className: "w-4 h-4" }),
          /* @__PURE__ */ e("span", { children: ge ? "Settling..." : `Settle bill · ${ye(Y)}` })
        ] })
      ] })
    ] }),
    O === "tables" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: "Dining Floor Tables" }),
      /* @__PURE__ */ e("div", { className: "dn12-floor-grid", children: he.map((L) => {
        const S = z.find((ae) => ae.table === L.id && ae.status !== "SERVED");
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => {
              q(L.id), U("DINE_IN"), re("terminal");
            },
            className: "dn12-table-tile",
            children: [
              /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 6 }, children: [
                /* @__PURE__ */ e("strong", { children: L.id }),
                /* @__PURE__ */ e("span", { className: `dn12-pill ${S ? "dn12-pill-warn" : "dn12-pill-good"}`, children: S ? "Occupied" : "Available" })
              ] }),
              /* @__PURE__ */ t("div", { style: { fontSize: 12, color: "var(--muted)" }, children: [
                L.seats || 4,
                " seats · Tap to open order"
              ] })
            ]
          },
          L.id
        );
      }) })
    ] }),
    (O === "active" || O === "kot") && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: "Kitchen Order Tickets (KOT)" }),
      z.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", color: "var(--muted)" }, children: "No kitchen tickets sent in this session yet." }) : /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }, children: z.map((L) => /* @__PURE__ */ t("div", { className: "dn12-card", style: { padding: 14, background: "var(--surface-alt)" }, children: [
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 8 }, children: [
          /* @__PURE__ */ t("strong", { children: [
            L.id,
            " · ",
            L.table
          ] }),
          /* @__PURE__ */ e("span", { className: `dn12-pill ${L.status === "SERVED" ? "dn12-pill-good" : "dn12-pill-warn"}`, children: L.status })
        ] }),
        /* @__PURE__ */ e("ul", { style: { margin: "0 0 10px 0", paddingLeft: 16, fontSize: 12.5 }, children: (L.items || []).map((S, ae) => /* @__PURE__ */ t("li", { children: [
          S.qty,
          "x ",
          S.name
        ] }, ae)) }),
        L.status !== "SERVED" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => Re(z.map((S) => S.id === L.id ? { ...S, status: "SERVED" } : S)),
            className: "dn12-btn dn12-btn-sm dn12-btn-primary",
            style: { width: "100%" },
            children: "Mark Ready / Served"
          }
        )
      ] }, L.id)) })
    ] }),
    O === "receipts" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: "Recent Receipts" }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Invoice" }),
          /* @__PURE__ */ e("th", { children: "Order / Table" }),
          /* @__PURE__ */ e("th", { children: "Method" }),
          /* @__PURE__ */ e("th", { children: "Total" }),
          /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Print" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: (b || []).slice(0, 30).map((L) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: L.invoiceNumber || L.id }),
          /* @__PURE__ */ e("td", { children: L.customerName || L.patientName || "Guest" }),
          /* @__PURE__ */ e("td", { children: L.paymentMethod || "CASH" }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(L.netTotal || 0) }),
          /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: f && /* @__PURE__ */ e("button", { type: "button", onClick: () => f(L), className: "dn12-btn dn12-btn-sm", children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) }) })
        ] }, L.id)) })
      ] }) })
    ] }),
    O === "held" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: [
        "Held Bills (",
        o.length,
        ")"
      ] }),
      o.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", color: "var(--muted)" }, children: "No held orders. Press F6 in the terminal to hold an active bill." }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: o.map((L) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, borderRadius: 10, border: "1px solid var(--border)" }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("strong", { children: L.note || L.table || "Held Order" }),
          /* @__PURE__ */ t("div", { style: { fontSize: 12, color: "var(--muted)" }, children: [
            (L.items || []).length,
            " items"
          ] })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: async () => {
              M && await M(L.id), j(L.items || []), re("terminal");
            },
            className: "dn12-btn dn12-btn-sm dn12-btn-primary",
            children: "Resume Order"
          }
        )
      ] }, L.id)) })
    ] }),
    /* @__PURE__ */ e(Ht, { open: ie, title: "Manager PIN Discount Authorization", onClose: () => ee(!1), children: /* @__PURE__ */ t("form", { onSubmit: We, style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Discount %" }),
        /* @__PURE__ */ e("input", { type: "number", min: "1", max: "80", value: le, onChange: (L) => ce(L.target.value), className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Admin PIN" }),
        /* @__PURE__ */ e("input", { type: "password", value: ve, onChange: (L) => be(L.target.value), placeholder: "Enter Admin PIN", className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
        N && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: async () => {
              await N({ discountPercent: Number(le || 10), cashierName: n?.name || "Staff" }), ee(!1), d("Remote discount request sent to Manager.");
            },
            className: "dn12-btn",
            children: "Request Approval"
          }
        ),
        /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Verify PIN & Apply" })
      ] })
    ] }) })
  ] });
  if (u) return De;
  const Oe = je[0].items.find((L) => L.id === O);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-restaurant",
      isStaffShell: !0,
      brandTitle: a?.name || "Restaurant POS",
      brandSub: "Order Terminal",
      brandMark: "R",
      navGroups: je,
      activeNav: O,
      onSelectNav: re,
      breadcrumbRoot: "Restaurant POS",
      activeNavLabel: Oe?.label || "Order terminal",
      roleLabel: "Cashier / Server",
      currentUser: n,
      tenant: a,
      activeRole: s,
      canViewClinicAdmin: l,
      canViewSuperAdmin: c,
      onSwitchRole: i,
      isOnline: I,
      offlineQueueCount: p,
      onSyncOffline: C,
      onOpenScannerModal: g,
      onOpenProfileModal: F,
      onOpenInstallModal: k,
      onLogout: H,
      theme: D,
      onToggleTheme: Q,
      quickSearchItems: je[0].items.map((L) => ({ label: L.label, group: "Staff", onRun: () => re(L.id) })),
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
    canViewClinicAdmin: c,
    canViewSuperAdmin: i,
    onSwitchRole: m,
    inventory: b = [],
    sales: o = [],
    users: A = [],
    closedShifts: y = [],
    discountRequests: M = [],
    passwordResetRequests: f = [],
    onAddStock: N,
    onUpdateStock: x,
    onDeleteStock: I,
    onBulkAddProducts: p,
    onCreateStaff: C,
    onToggleStaff: g,
    onDeleteStaff: F,
    onRespondDiscountRequest: k,
    onResolvePasswordReset: H,
    onAdminRefundSale: D,
    onDeleteSale: Q,
    onUpdateSettings: u,
    onOpenReceiptModal: _,
    onOpenScannerModal: O,
    isOnline: re,
    offlineQueueCount: K,
    onSyncOffline: U,
    onOpenProfileModal: R,
    onOpenInstallModal: q,
    onLogout: w,
    theme: se,
    onToggleTheme: te
  } = a, [X, h] = r("overview"), [j, ne] = r(""), [P, T] = r("4"), [G, ie] = r(""), [ee, ve] = r(""), be = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), le = (o || []).filter((Y) => !Y.refunded && String(Y.timestamp || Y.createdAt || "").startsWith(be)), ce = le.reduce((Y, Re) => Y + Number(Re.netTotal ?? Re.amountPaidToday ?? 0), 0), ge = le.length > 0 ? Math.round(ce / le.length) : 0, v = (b || []).filter((Y) => Number(Y.quantity ?? Y.stockQty ?? 0) <= Number(Y.minStock ?? 5)), V = Array.isArray(n?.tables) && n.tables.length > 0 ? n.tables : Array.from({ length: 10 }, (Y, Re) => ({ id: `T${String(Re + 1).padStart(2, "0")}`, seats: Re % 3 === 0 ? 6 : 4 })), d = Ne(() => Array.isArray(n?.expenses) ? n.expenses : [], [n]), z = Ne(() => na(o, [], 25e3), [o]), E = Ne(() => sa(o, ["#b95031", "#e87d55", "#f3b29a"]), [o]), Z = async (Y) => {
    if (Y.preventDefault(), !j.trim() || !u) return;
    const Re = [...V, { id: j.trim().toUpperCase(), seats: Number(P || 4) }];
    await u({ tables: Re }), ne("");
  }, he = async (Y) => {
    u && await u({ tables: V.filter((Re) => Re.id !== Y) });
  }, Ae = async (Y) => {
    if (Y.preventDefault(), !G.trim() || !ee || !u) return;
    const Re = [{ id: `exp_${Date.now()}`, title: G.trim(), amount: Number(ee), date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) }, ...d];
    await u({ expenses: Re.slice(0, 100) }), ie(""), ve("");
  }, B = [
    {
      label: "Operations",
      items: [
        { id: "overview", label: "Overview", icon: ct },
        { id: "pos", label: "Live POS", icon: Lt },
        { id: "tables", label: "Tables & floor", icon: pa },
        { id: "orders", label: "Orders", icon: ft },
        { id: "kds", label: "Kitchen display", icon: rn }
      ]
    },
    {
      label: "Menu & Finance",
      items: [
        { id: "menu", label: "Menu & modifiers", icon: ma },
        { id: "ingredients", label: "Ingredients & stock", icon: xa, badge: v.length || void 0 },
        { id: "expenses", label: "Expenses", icon: Ws },
        { id: "staff", label: "Staff & shifts", icon: Xe },
        { id: "reports", label: "Reports", icon: Ye }
      ]
    }
  ], oe = B.flatMap((Y) => Y.items), fe = oe.find((Y) => Y.id === X);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-restaurant",
      brandTitle: n?.name || "Restaurant POS",
      brandSub: "Business Admin",
      brandMark: "RP",
      navGroups: B,
      activeNav: X,
      onSelectNav: h,
      breadcrumbRoot: "Restaurant POS",
      activeNavLabel: fe?.label || "Overview",
      roleLabel: "Business Admin",
      currentUser: s,
      tenant: n,
      activeRole: l,
      canViewClinicAdmin: c,
      canViewSuperAdmin: i,
      onSwitchRole: m,
      branches: n?.branches || [],
      isOnline: re,
      offlineQueueCount: K,
      onSyncOffline: U,
      discountRequests: M,
      passwordResetRequests: f,
      onOpenScannerModal: O,
      onOpenProfileModal: R,
      onOpenInstallModal: q,
      onLogout: w,
      theme: se,
      onToggleTheme: te,
      quickSearchItems: oe.map((Y) => ({ label: Y.label, group: "Restaurant Admin", onRun: () => h(Y.id) })),
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-page-head", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: fe?.label || "Restaurant Overview" }),
            /* @__PURE__ */ t("p", { className: "dn12-page-sub", children: [
              n?.name || "Restaurant",
              " · Dining floor, live kitchen orders, menu & profit visibility."
            ] })
          ] }),
          X === "overview" && /* @__PURE__ */ t("button", { type: "button", onClick: () => h("pos"), className: "dn12-btn dn12-btn-primary", children: [
            /* @__PURE__ */ e(Lt, { className: "w-4 h-4" }),
            /* @__PURE__ */ e("span", { children: "Open Live POS" })
          ] })
        ] }),
        X === "overview" && /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-kpi-grid", children: [
            /* @__PURE__ */ e(Te, { label: "Today revenue", value: et(ce), sub: `${le.length} settled orders today`, icon: Ye }),
            /* @__PURE__ */ e(Te, { label: "Active floor tables", value: V.length, sub: "Configured dining seats", icon: pa, onClick: () => h("tables") }),
            /* @__PURE__ */ e(Te, { label: "Menu items", value: (b || []).length, sub: `${v.length} low-stock alert(s)`, icon: ma, onClick: () => h("menu") }),
            /* @__PURE__ */ e(Te, { label: "Average order", value: ye(ge), sub: `${(o || []).length} total invoices`, icon: ft, onClick: () => h("orders") })
          ] }),
          v.length > 0 && /* @__PURE__ */ e(
            aa,
            {
              tone: "warn",
              title: `${v.length} kitchen ingredient(s) below minimum stock`,
              description: v.slice(0, 3).map((Y) => `${Y.name} (${Y.quantity ?? Y.stockQty ?? 0})`).join(", "),
              action: /* @__PURE__ */ e("button", { type: "button", onClick: () => h("ingredients"), className: "dn12-btn dn12-btn-sm", children: "Review stock" })
            }
          ),
          /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
            /* @__PURE__ */ e(ea, { title: "7-Day Sales vs Target", subtitle: "Settled restaurant receipts (PKR)", series: z, primaryLabel: "Actual sales", secondaryLabel: "Daily target" }),
            /* @__PURE__ */ e(ta, { title: "Payment Mix", subtitle: "Collected channel breakdown", centerValue: et(E.total), centerLabel: "Collected", segments: E.segments })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }, children: [
              /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Recent Restaurant Orders" }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => h("orders"), className: "dn12-btn dn12-btn-sm", children: "View all orders" })
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "Invoice" }),
                /* @__PURE__ */ e("th", { children: "Table / Guest" }),
                /* @__PURE__ */ e("th", { children: "Method" }),
                /* @__PURE__ */ e("th", { children: "Total" }),
                /* @__PURE__ */ e("th", { children: "Status" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: (o || []).length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No orders settled yet. Open Live POS to take your first order." }) }) : (o || []).slice(0, 6).map((Y) => /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: Y.invoiceNumber || Y.id }),
                /* @__PURE__ */ e("td", { children: Y.customerName || Y.tableNumber || "Dine-in" }),
                /* @__PURE__ */ e("td", { children: Y.paymentMethod || "CASH" }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(Y.netTotal || 0) }),
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${Y.refunded ? "dn12-pill-bad" : "dn12-pill-good"}`, children: Y.refunded ? "Refunded" : "Paid" }) })
              ] }, Y.id)) })
            ] }) })
          ] })
        ] }),
        X === "pos" && /* @__PURE__ */ e(fa, { ...a, embedded: !0, initialNav: "terminal" }),
        X === "kds" && /* @__PURE__ */ e(fa, { ...a, embedded: !0, initialNav: "kot" }),
        X === "tables" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Floor Plan Tables (",
              V.length,
              ")"
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-floor-grid", children: V.map((Y) => /* @__PURE__ */ t("div", { className: "dn12-table-tile", style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("strong", { children: Y.id }),
                /* @__PURE__ */ t("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: [
                  Y.seats || 4,
                  " seats"
                ] })
              ] }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => he(Y.id), className: "dn12-icon-btn", style: { width: 28, height: 28, color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
            ] }, Y.id)) })
          ] }),
          /* @__PURE__ */ t("form", { onSubmit: Z, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Add Dining Table" }),
            /* @__PURE__ */ e("input", { required: !0, value: j, onChange: (Y) => ne(Y.target.value), placeholder: "Table code (e.g. T11 or VIP-1)", className: "dn12-input" }),
            /* @__PURE__ */ e("input", { type: "number", min: "1", max: "30", value: P, onChange: (Y) => T(Y.target.value), placeholder: "Seats", className: "dn12-input" }),
            /* @__PURE__ */ t("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: [
              /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
              " Save Table"
            ] })
          ] })
        ] }),
        (X === "menu" || X === "ingredients") && /* @__PURE__ */ e(
          Da,
          {
            sector: "RESTAURANT",
            inventory: b,
            onAddStock: N,
            onUpdateStock: x,
            onDeleteStock: I,
            onBulkAddProducts: p,
            itemLabel: X === "menu" ? "Menu Item" : "Ingredient"
          }
        ),
        (X === "orders" || X === "reports") && /* @__PURE__ */ e(
          Ct,
          {
            title: X === "orders" ? "Order History & Invoices" : "Restaurant Financial Summary",
            sales: o,
            closedShifts: y,
            onOpenReceiptModal: _,
            onAdminRefundSale: D,
            onDeleteSale: Q
          }
        ),
        X === "expenses" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("form", { onSubmit: Ae, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Record Kitchen / Operating Expense" }),
            /* @__PURE__ */ e("input", { required: !0, value: G, onChange: (Y) => ie(Y.target.value), placeholder: "e.g. Fresh produce purchase", className: "dn12-input" }),
            /* @__PURE__ */ e("input", { required: !0, type: "number", min: "1", value: ee, onChange: (Y) => ve(Y.target.value), placeholder: "Amount (PKR)", className: "dn12-input" }),
            /* @__PURE__ */ t("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: [
              /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
              " Save Expense"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Recorded Expenses (",
              d.length,
              ")"
            ] }),
            d.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 20, color: "var(--muted)", fontSize: 13 }, children: "No operating expenses recorded yet." }) : d.map((Y) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 13 }, children: [
              /* @__PURE__ */ t("span", { children: [
                Y.title,
                " ",
                /* @__PURE__ */ t("span", { style: { color: "var(--muted)", fontSize: 11.5 }, children: [
                  "(",
                  Y.date,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ e("strong", { children: ye(Y.amount) })
            ] }, Y.id))
          ] })
        ] }),
        X === "staff" && /* @__PURE__ */ e(
          ia,
          {
            tenant: n,
            users: A,
            discountRequests: M,
            passwordResetRequests: f,
            onCreateStaff: C,
            onToggleStaff: g,
            onDeleteStaff: F,
            onRespondDiscountRequest: k,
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
  canViewSuperAdmin: c,
  onSwitchRole: i,
  inventory: m = [],
  sales: b = [],
  parkedSales: o = [],
  activeShift: A = null,
  closedShifts: y = [],
  remoteScannedBarcode: M = null,
  onCheckoutSale: f,
  onParkCart: N,
  onUnparkCart: x,
  onOpenShift: I,
  onCloseShift: p,
  onVerifyPinDiscount: C,
  onAttemptStaffRefund: g,
  onOpenReceiptModal: F,
  onOpenScannerModal: k,
  isOnline: H,
  offlineQueueCount: D,
  onSyncOffline: Q,
  onOpenProfileModal: u,
  onOpenInstallModal: _,
  onLogout: O,
  theme: re,
  onToggleTheme: K,
  embedded: U = !1
}) {
  const [R, q] = r("checkout"), [w, se] = r(""), [te, X] = r([]), [h, j] = r("CASH"), [ne, P] = r(""), [T, G] = r(""), [ie, ee] = r(0), [ve, be] = r("5000"), [le, ce] = r(""), [ge, v] = r(!1), [V, d] = r(""), [z, E] = r("10"), [Z, he] = r(!1), [Ae, B] = r(""), oe = nt(null), fe = (S) => {
    const ae = Number(S.quantity ?? S.stockQty ?? S.stock ?? 0);
    if (ae <= 0) {
      B(`${S.name} is out of stock.`);
      return;
    }
    const xe = Number(S.sellingPrice ?? S.sellPrice ?? S.price ?? 0);
    X((Le) => {
      const ue = Le.findIndex((de) => de.id === S.id);
      return ue > -1 ? Le.map((de, Pe) => Pe === ue ? { ...de, qty: Math.min(ae, de.qty + 1) } : de) : [...Le, { id: S.id, name: S.name, barcode: S.barcode || "", price: xe, unitPrice: xe, qty: 1 }];
    });
  };
  Se(() => {
    if (!M?.code) return;
    const S = String(M.code).trim().toLowerCase(), ae = (m || []).find((xe) => String(xe.barcode || xe.sku || "").toLowerCase() === S);
    ae ? (fe(ae), B(`Scanned: ${ae.name}`)) : (se(M.code), B(`Barcode ${M.code} not matched in catalog.`));
  }, [M]), Se(() => {
    const S = (ae) => {
      ae.key === "F2" ? (ae.preventDefault(), oe.current?.focus()) : ae.key === "F6" && (ae.preventDefault(), We());
    };
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  });
  const Y = Ne(() => {
    const S = w.trim().toLowerCase();
    return (m || []).filter((ae) => S ? `${ae.name || ""} ${ae.barcode || ""} ${ae.sku || ""} ${ae.category || ""}`.toLowerCase().includes(S) : !0);
  }, [m, w]), Re = (S) => {
    if (S.key !== "Enter") return;
    const ae = w.trim().toLowerCase();
    if (!ae) return;
    const xe = (m || []).find((Le) => String(Le.barcode || Le.sku || "").toLowerCase() === ae);
    xe && (S.preventDefault(), fe(xe), se(""));
  }, J = te.reduce((S, ae) => S + Number(ae.price || 0) * Number(ae.qty || 1), 0), _e = Math.max(0, J - Number(ie || 0)), ze = ne !== "" ? Math.max(0, Number(ne) - _e) : 0, We = async () => {
    te.length !== 0 && (N && await N({ items: te, customerName: T || "Walk-in", note: T || "Held checkout" }), X([]), ee(0), P(""), B("Sale parked (F6)."));
  }, je = async () => {
    if (!(te.length === 0 || !f)) {
      he(!0), B("");
      try {
        const S = await f({
          items: te,
          discountAmount: Number(ie || 0),
          paymentMethod: h,
          amountPaidToday: _e,
          customerName: T.trim() || "Walk-in Customer"
        });
        X([]), ee(0), P(""), G(""), B("Sale completed."), S?.sale && F && F(S.sale);
      } catch (S) {
        B(S?.message || "Unable to complete sale.");
      } finally {
        he(!1);
      }
    }
  }, Be = [
    {
      items: [
        { id: "checkout", label: "Checkout", icon: Ke },
        { id: "products", label: "Products", icon: vt },
        { id: "held", label: "Held bills", icon: ka, badge: o.length || void 0 },
        { id: "receipts", label: "Receipts", icon: Je },
        { id: "returns", label: "Returns", icon: Qt },
        { id: "shift", label: "My shift", icon: wa }
      ]
    }
  ], Oe = /* @__PURE__ */ t(Ie, { children: [
    Ae && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: Ae }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => B(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
    ] }),
    (R === "checkout" || R === "products") && /* @__PURE__ */ t("div", { className: "dn12-pos-grid", children: [
      /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
            /* @__PURE__ */ t("div", { style: { position: "relative", flex: "1 1 260px" }, children: [
              /* @__PURE__ */ e(Ha, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "var(--accent)" } }),
              /* @__PURE__ */ e(
                "input",
                {
                  ref: oe,
                  value: w,
                  onChange: (S) => se(S.target.value),
                  onKeyDown: Re,
                  placeholder: "Scan barcode or search SKU / product name (F2)...",
                  className: "dn12-input",
                  style: { paddingLeft: 34 }
                }
              )
            ] }),
            k && /* @__PURE__ */ e("button", { type: "button", onClick: k, className: "dn12-btn", children: "Phone Scanner" })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => oe.current?.focus(), className: "dn12-btn dn12-btn-sm", children: "Search · F2" }),
            /* @__PURE__ */ e("button", { type: "button", onClick: We, disabled: te.length === 0, className: "dn12-btn dn12-btn-sm", children: "Hold bill · F6" }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => q("returns"), className: "dn12-btn dn12-btn-sm", children: "Return item" }),
            b[0] && F && /* @__PURE__ */ e("button", { type: "button", onClick: () => F(b[0]), className: "dn12-btn dn12-btn-sm", children: "Print last receipt" })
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
          /* @__PURE__ */ e("tbody", { children: Y.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No matching retail items." }) }) : Y.slice(0, 40).map((S) => {
            const ae = Number(S.quantity ?? S.stockQty ?? S.stock ?? 0);
            return /* @__PURE__ */ t("tr", { children: [
              /* @__PURE__ */ e("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: S.barcode || S.sku || "—" }),
              /* @__PURE__ */ t("td", { children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: S.name }),
                /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: S.category || "General" })
              ] }),
              /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(S.sellingPrice ?? S.sellPrice ?? S.price ?? 0) }),
              /* @__PURE__ */ e("td", { children: /* @__PURE__ */ t("span", { className: `dn12-pill ${ae <= 0 ? "dn12-pill-bad" : ae <= 5 ? "dn12-pill-warn" : "dn12-pill-good"}`, children: [
                ae,
                " left"
              ] }) }),
              /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: /* @__PURE__ */ e("button", { type: "button", disabled: ae <= 0, onClick: () => fe(S), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "+ Add" }) })
            ] }, S.id);
          }) })
        ] }) }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-cart", children: [
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "Current Sale" }),
          /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
            te.reduce((S, ae) => S + ae.qty, 0),
            " items"
          ] })
        ] }),
        /* @__PURE__ */ e("input", { value: T, onChange: (S) => G(S.target.value), placeholder: "Customer name or phone (optional)", className: "dn12-input" }),
        /* @__PURE__ */ e("div", { style: { maxHeight: 240, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }, children: te.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 22, textAlign: "center", fontSize: 12.5, color: "var(--muted)", border: "1px dashed var(--border)", borderRadius: 10 }, children: "Scan a barcode or click + Add to start billing." }) : te.map((S) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, paddingBottom: 8, borderBottom: "1px solid var(--border-soft)" }, children: [
          /* @__PURE__ */ t("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: S.name }),
            /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: ye(S.price) })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 5 }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => X((ae) => ae.map((xe) => xe.id === S.id ? { ...xe, qty: xe.qty - 1 } : xe).filter((xe) => xe.qty > 0)), className: "dn12-icon-btn", style: { width: 26, height: 26 }, children: /* @__PURE__ */ e(Aa, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ e("strong", { style: { minWidth: 18, textAlign: "center", fontSize: 12.5 }, children: S.qty }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => X((ae) => ae.map((xe) => xe.id === S.id ? { ...xe, qty: xe.qty + 1 } : xe)), className: "dn12-icon-btn", style: { width: 26, height: 26 }, children: /* @__PURE__ */ e($e, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => X((ae) => ae.filter((xe) => xe.id !== S.id)), className: "dn12-icon-btn", style: { width: 26, height: 26, color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3 h-3" }) })
          ] })
        ] }, S.id)) }),
        /* @__PURE__ */ t("div", { style: { borderTop: "1px solid var(--border)", paddingTop: 10, display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("span", { children: "Subtotal" }),
            /* @__PURE__ */ e("strong", { children: ye(J) })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => v(!0), style: { background: "none", border: "none", padding: 0, color: "var(--accent)", fontWeight: 600, cursor: "pointer", fontSize: 12.5 }, children: "+ Apply Discount (PIN)" }),
            /* @__PURE__ */ t("strong", { children: [
              "-",
              ye(ie)
            ] })
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 16 }, children: [
            /* @__PURE__ */ e("strong", { children: "Net Total" }),
            /* @__PURE__ */ e("strong", { style: { color: "var(--accent)" }, children: ye(_e) })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }, children: ["CASH", "CARD", "BANK"].map((S) => /* @__PURE__ */ e("button", { type: "button", onClick: () => j(S), className: `dn12-btn dn12-btn-sm ${h === S ? "dn12-btn-primary" : ""}`, children: S }, S)) }),
        h === "CASH" && /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "center" }, children: [
          /* @__PURE__ */ e("input", { type: "number", value: ne, onChange: (S) => P(S.target.value), placeholder: "Cash received", className: "dn12-input" }),
          /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-neutral", children: [
            "Change: ",
            ye(ze)
          ] })
        ] }),
        /* @__PURE__ */ t("button", { type: "button", onClick: je, disabled: Z || te.length === 0, className: "dn12-btn dn12-btn-primary", style: { height: 42, fontSize: 14 }, children: [
          /* @__PURE__ */ e(Ue, { className: "w-4 h-4" }),
          /* @__PURE__ */ e("span", { children: Z ? "Completing..." : `Complete sale · ${ye(_e)}` })
        ] })
      ] })
    ] }),
    R === "held" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: [
        "Held Bills (",
        o.length,
        ")"
      ] }),
      o.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", color: "var(--muted)" }, children: "No parked sales right now." }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: o.map((S) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, borderRadius: 10, border: "1px solid var(--border)" }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("strong", { children: S.note || "Held Bill" }),
          " · ",
          (S.items || []).length,
          " items"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", onClick: async () => {
          x && await x(S.id), X(S.items || []), q("checkout");
        }, className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "Recall" })
      ] }, S.id)) })
    ] }),
    (R === "receipts" || R === "returns") && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: R === "returns" ? "Process Return (Manager PIN Guarded)" : "Recent Sales Receipts" }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Invoice" }),
          /* @__PURE__ */ e("th", { children: "Customer" }),
          /* @__PURE__ */ e("th", { children: "Total" }),
          /* @__PURE__ */ e("th", { children: "Status" }),
          /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Action" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: (b || []).slice(0, 35).map((S) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: S.invoiceNumber || S.id }),
          /* @__PURE__ */ e("td", { children: S.customerName || S.patientName || "Walk-in" }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(S.netTotal || 0) }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${S.refunded ? "dn12-pill-bad" : "dn12-pill-good"}`, children: S.refunded ? "Refunded" : "Paid" }) }),
          /* @__PURE__ */ t("td", { style: { textAlign: "right" }, children: [
            F && /* @__PURE__ */ e("button", { type: "button", onClick: () => F(S), className: "dn12-btn dn12-btn-sm", style: { marginRight: 6 }, children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) }),
            R === "returns" && !S.refunded && g && /* @__PURE__ */ e("button", { type: "button", onClick: async () => {
              try {
                await g(S.id), B("Return submitted.");
              } catch (ae) {
                B(ae?.message || "Manager PIN required for refunds.");
              }
            }, className: "dn12-btn dn12-btn-sm", children: "Refund" })
          ] })
        ] }, S.id)) })
      ] }) })
    ] }),
    R === "shift" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
      /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
        /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "My Drawer Shift" }),
        A ? /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-pill dn12-pill-good", style: { width: "fit-content" }, children: [
            "Shift Active · Opening ",
            ye(A.openingCash || 0)
          ] }),
          /* @__PURE__ */ e("input", { type: "number", value: le, onChange: (S) => ce(S.target.value), placeholder: "Counted drawer cash (PKR)", className: "dn12-input" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: async () => {
                p && (await p({ actualCashCounted: Number(le || 0) }), ce(""), B("Shift closed and reconciled."));
              },
              className: "dn12-btn dn12-btn-primary",
              children: "Close Shift"
            }
          )
        ] }) : /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-neutral", style: { width: "fit-content" }, children: "No active shift" }),
          /* @__PURE__ */ e("input", { type: "number", value: ve, onChange: (S) => be(S.target.value), placeholder: "Opening float (PKR)", className: "dn12-input" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: async () => {
                I && (await I({ openingCash: Number(ve || 0) }), B("Shift opened."));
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
          y.length,
          ")"
        ] }),
        y.slice(0, 6).map((S) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 12.5 }, children: [
          /* @__PURE__ */ t("span", { children: [
            String(S.closedAt || "").slice(0, 10),
            " · ",
            S.closedByName || "Cashier"
          ] }),
          /* @__PURE__ */ t("strong", { children: [
            "Counted ",
            ye(S.actualCashCounted || 0)
          ] })
        ] }, S.id))
      ] })
    ] }),
    /* @__PURE__ */ e(Ht, { open: ge, title: "Apply Discount (Admin PIN)", onClose: () => v(!1), children: /* @__PURE__ */ t(
      "form",
      {
        onSubmit: async (S) => {
          S.preventDefault();
          try {
            C && await C({ pin: V, discountPercent: Number(z || 0) }), ee(Math.round(J * Number(z || 0) / 100)), v(!1), d("");
          } catch (ae) {
            B(ae?.message || "Incorrect PIN.");
          }
        },
        style: { display: "flex", flexDirection: "column", gap: 11 },
        children: [
          /* @__PURE__ */ e("input", { type: "number", min: "1", max: "80", value: z, onChange: (S) => E(S.target.value), placeholder: "Discount %", className: "dn12-input" }),
          /* @__PURE__ */ e("input", { type: "password", value: V, onChange: (S) => d(S.target.value), placeholder: "Manager PIN", className: "dn12-input" }),
          /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Verify & Apply" })
        ]
      }
    ) })
  ] });
  if (U) return Oe;
  const L = Be[0].items.find((S) => S.id === R);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-retail",
      isStaffShell: !0,
      brandTitle: a?.name || "Retail POS",
      brandSub: "Sales Checkout",
      brandMark: "RT",
      navGroups: Be,
      activeNav: R,
      onSelectNav: q,
      breadcrumbRoot: "Retail POS",
      activeNavLabel: L?.label || "Checkout",
      roleLabel: "Cashier",
      currentUser: n,
      tenant: a,
      activeRole: s,
      canViewClinicAdmin: l,
      canViewSuperAdmin: c,
      onSwitchRole: i,
      isOnline: H,
      offlineQueueCount: D,
      onSyncOffline: Q,
      onOpenScannerModal: k,
      onOpenProfileModal: u,
      onOpenInstallModal: _,
      onLogout: O,
      theme: re,
      onToggleTheme: K,
      quickSearchItems: Be[0].items.map((S) => ({ label: S.label, group: "Cashier", onRun: () => q(S.id) })),
      children: [
        /* @__PURE__ */ e("div", { className: "dn12-page-head", children: /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: L?.label || "Checkout" }),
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
    canViewClinicAdmin: c,
    canViewSuperAdmin: i,
    onSwitchRole: m,
    inventory: b = [],
    sales: o = [],
    patients: A = [],
    users: y = [],
    closedShifts: M = [],
    discountRequests: f = [],
    passwordResetRequests: N = [],
    onAddStock: x,
    onUpdateStock: I,
    onDeleteStock: p,
    onBulkAddProducts: C,
    onCreatePatient: g,
    onCreateStaff: F,
    onToggleStaff: k,
    onDeleteStaff: H,
    onRespondDiscountRequest: D,
    onResolvePasswordReset: Q,
    onAdminRefundSale: u,
    onDeleteSale: _,
    onUpdateSettings: O,
    onOpenReceiptModal: re,
    onOpenScannerModal: K,
    isOnline: U,
    offlineQueueCount: R,
    onSyncOffline: q,
    onOpenProfileModal: w,
    onOpenInstallModal: se,
    onLogout: te,
    theme: X,
    onToggleTheme: h
  } = a, [j, ne] = r("overview"), [P, T] = r(""), [G, ie] = r(""), [ee, ve] = r(""), [be, le] = r("20"), [ce, ge] = r(""), [v, V] = r(""), d = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), z = (o || []).filter((J) => !J.refunded && String(J.timestamp || J.createdAt || "").startsWith(d)), E = z.reduce((J, _e) => J + Number(_e.netTotal ?? _e.amountPaidToday ?? 0), 0), Z = z.length > 0 ? Math.round(E / z.length) : 0, he = (b || []).filter((J) => Number(J.quantity ?? J.stockQty ?? J.stock ?? 0) <= Number(J.minStock ?? 5)), Ae = Ne(() => na(o, [], 2e4), [o]), B = Ne(() => sa(o, ["#435ac2", "#5b76df", "#93c5fd"]), [o]), oe = async (J) => {
    J.preventDefault();
    const _e = (b || []).find((We) => We.id === ee);
    if (!_e || !I) return;
    const ze = Number(_e.quantity ?? _e.stockQty ?? _e.stock ?? 0) + Number(be || 0);
    await I({ ..._e, quantity: ze, stockQty: ze, lastSupplier: ce.trim() }), V(`Restocked +${be} units for "${_e.name}".`), ge("");
  }, fe = [
    {
      label: "Store Operations",
      items: [
        { id: "overview", label: "Overview", icon: ct },
        { id: "pos", label: "Sales terminal", icon: Ke },
        { id: "products", label: "Products", icon: vt },
        { id: "inventory", label: "Inventory", icon: xa, badge: he.length || void 0 },
        { id: "purchases", label: "Purchases & suppliers", icon: Ds }
      ]
    },
    {
      label: "Customers & Control",
      items: [
        { id: "customers", label: "Customers", icon: Xe },
        { id: "returns", label: "Returns & exchanges", icon: Qt },
        { id: "shifts", label: "Cash & shifts", icon: wa },
        { id: "branches", label: "Branches & settings", icon: Gt },
        { id: "reports", label: "Reports", icon: Ye }
      ]
    }
  ], Y = fe.flatMap((J) => J.items), Re = Y.find((J) => J.id === j);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-retail",
      brandTitle: n?.name || "Retail POS",
      brandSub: "Business Admin",
      brandMark: "RT",
      navGroups: fe,
      activeNav: j,
      onSelectNav: ne,
      breadcrumbRoot: "Retail POS",
      activeNavLabel: Re?.label || "Overview",
      roleLabel: "Business Admin",
      currentUser: s,
      tenant: n,
      activeRole: l,
      canViewClinicAdmin: c,
      canViewSuperAdmin: i,
      onSwitchRole: m,
      branches: n?.branches || [],
      isOnline: U,
      offlineQueueCount: R,
      onSyncOffline: q,
      discountRequests: f,
      passwordResetRequests: N,
      onOpenScannerModal: K,
      onOpenProfileModal: w,
      onOpenInstallModal: se,
      onLogout: te,
      theme: X,
      onToggleTheme: h,
      quickSearchItems: Y.map((J) => ({ label: J.label, group: "Retail Admin", onRun: () => ne(J.id) })),
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-page-head", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: Re?.label || "Retail Overview" }),
            /* @__PURE__ */ t("p", { className: "dn12-page-sub", children: [
              n?.name || "Retail Store",
              " · SKUs, barcode checkout, suppliers, branches & shift controls."
            ] })
          ] }),
          j === "overview" && /* @__PURE__ */ t("button", { type: "button", onClick: () => ne("pos"), className: "dn12-btn dn12-btn-primary", children: [
            /* @__PURE__ */ e(Ke, { className: "w-4 h-4" }),
            /* @__PURE__ */ e("span", { children: "Open Sales Terminal" })
          ] })
        ] }),
        j === "overview" && /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-kpi-grid", children: [
            /* @__PURE__ */ e(Te, { label: "Today sales", value: et(E), sub: `${z.length} receipts today`, icon: Ye }),
            /* @__PURE__ */ e(Te, { label: "Active SKUs", value: (b || []).length, sub: `${he.length} low stock alert(s)`, icon: vt, onClick: () => ne("products") }),
            /* @__PURE__ */ e(Te, { label: "Avg basket value", value: ye(Z), sub: `${(o || []).length} total invoices`, icon: Ke, onClick: () => ne("reports") }),
            /* @__PURE__ */ e(Te, { label: "Saved customers", value: (A || []).length, sub: "Customer directory", icon: Xe, onClick: () => ne("customers") })
          ] }),
          he.length > 0 && /* @__PURE__ */ e(
            aa,
            {
              tone: "warn",
              title: `${he.length} SKU(s) are below reorder threshold`,
              description: he.slice(0, 4).map((J) => `${J.name} (${J.quantity ?? J.stockQty ?? 0})`).join(", "),
              action: /* @__PURE__ */ e("button", { type: "button", onClick: () => ne("purchases"), className: "dn12-btn dn12-btn-sm", children: "Restock SKUs" })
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
          Da,
          {
            sector: "RETAIL_MART",
            inventory: b,
            onAddStock: x,
            onUpdateStock: I,
            onDeleteStock: p,
            onBulkAddProducts: C,
            itemLabel: "Product"
          }
        ),
        j === "purchases" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("form", { onSubmit: oe, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Receive Supplier Purchase Stock" }),
            v && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-good", style: { padding: "7px 11px", borderRadius: 8 }, children: v }),
            /* @__PURE__ */ t("select", { required: !0, value: ee, onChange: (J) => ve(J.target.value), className: "dn12-select", children: [
              /* @__PURE__ */ e("option", { value: "", children: "Select product to restock..." }),
              (b || []).map((J) => /* @__PURE__ */ t("option", { value: J.id, children: [
                J.name,
                " (Current: ",
                J.quantity ?? J.stockQty ?? 0,
                ")"
              ] }, J.id))
            ] }),
            /* @__PURE__ */ e("input", { required: !0, type: "number", min: "1", value: be, onChange: (J) => le(J.target.value), placeholder: "Received quantity", className: "dn12-input" }),
            /* @__PURE__ */ e("input", { value: ce, onChange: (J) => ge(J.target.value), placeholder: "Supplier / Distributor name", className: "dn12-input" }),
            /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Update Stock Level" })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", children: [
            /* @__PURE__ */ t("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: [
              "Low-Stock Reorder Candidates (",
              he.length,
              ")"
            ] }),
            he.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 20, color: "var(--muted)", fontSize: 13 }, children: "All SKUs have healthy stock quantities." }) : he.map((J) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 13 }, children: [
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
              A.length,
              ")"
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "Code" }),
                /* @__PURE__ */ e("th", { children: "Name" }),
                /* @__PURE__ */ e("th", { children: "Phone" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: A.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 3, style: { textAlign: "center", padding: 20, color: "var(--muted)" }, children: "No customers saved yet." }) }) : A.map((J) => /* @__PURE__ */ t("tr", { children: [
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
                J.preventDefault(), !(!P.trim() || !g) && (await g({ name: P.trim(), phone: G.trim() }), T(""), ie(""));
              },
              className: "dn12-card",
              style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" },
              children: [
                /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Add Store Customer" }),
                /* @__PURE__ */ e("input", { required: !0, value: P, onChange: (J) => T(J.target.value), placeholder: "Customer name", className: "dn12-input" }),
                /* @__PURE__ */ e("input", { value: G, onChange: (J) => ie(J.target.value), placeholder: "Phone number", className: "dn12-input" }),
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
            onOpenReceiptModal: re,
            onAdminRefundSale: u
          }
        ),
        j === "shifts" && /* @__PURE__ */ e(
          ia,
          {
            tenant: n,
            users: y,
            discountRequests: f,
            passwordResetRequests: N,
            onCreateStaff: F,
            onToggleStaff: k,
            onDeleteStaff: H,
            onRespondDiscountRequest: D,
            onResolvePasswordReset: Q
          }
        ),
        j === "branches" && /* @__PURE__ */ e(yr, { tenant: n, onUpdateSettings: O }),
        j === "reports" && /* @__PURE__ */ e(
          Ct,
          {
            title: "Retail Financial & Shift Closing Reports",
            sales: o,
            closedShifts: M,
            onOpenReceiptModal: re,
            onAdminRefundSale: u,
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
  canViewSuperAdmin: c,
  onSwitchRole: i,
  inventory: m = [],
  sales: b = [],
  parkedSales: o = [],
  remoteScannedBarcode: A = null,
  onCheckoutSale: y,
  onParkCart: M,
  onUnparkCart: f,
  onOpenReceiptModal: N,
  onOpenScannerModal: x,
  isOnline: I,
  offlineQueueCount: p,
  onSyncOffline: C,
  onOpenProfileModal: g,
  onOpenInstallModal: F,
  onLogout: k,
  theme: H,
  onToggleTheme: D,
  embedded: Q = !1
}) {
  const [u, _] = r("dispensing"), [O, re] = r(""), [K, U] = r([]), [R, q] = r(""), [w, se] = r("CASH"), [te, X] = r(!1), [h, j] = r(""), ne = nt(null), P = (d) => {
    const z = Fe(d?.expiryDate);
    return z !== null && z <= 0;
  }, T = (d) => {
    if (P(d)) {
      j(`BLOCKED: ${d.name} (Batch ${d.batchNumber || "N/A"}) is expired and cannot be dispensed.`);
      return;
    }
    const z = Number(d.quantity ?? d.stockQty ?? d.stock ?? 0);
    if (z <= 0) {
      j(`${d.name} is out of stock.`);
      return;
    }
    const E = Number(d.sellingPrice ?? d.sellPrice ?? d.price ?? 0);
    U((Z) => {
      const he = Z.findIndex((Ae) => Ae.id === d.id);
      return he > -1 ? Z.map((Ae, B) => B === he ? { ...Ae, qty: Math.min(z, Ae.qty + 1) } : Ae) : [...Z, { id: d.id, name: d.name, batchNumber: d.batchNumber || "", expiryDate: d.expiryDate || "", price: E, unitPrice: E, qty: 1 }];
    });
  };
  Se(() => {
    if (!A?.code) return;
    const d = String(A.code).trim().toLowerCase(), z = (m || []).find((E) => String(E.barcode || E.sku || "").toLowerCase() === d);
    z && T(z);
  }, [A]), Se(() => {
    const d = (z) => {
      z.key === "F6" ? (z.preventDefault(), be()) : z.key === "F2" && (z.preventDefault(), ne.current?.focus());
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  });
  const G = Ne(() => {
    const d = O.trim().toLowerCase();
    return [...m || []].filter((z) => !d || `${z.name || ""} ${z.barcode || ""} ${z.batchNumber || ""} ${z.manufacturer || ""}`.toLowerCase().includes(d)).sort((z, E) => {
      const Z = Fe(z.expiryDate) ?? 9999, he = Fe(E.expiryDate) ?? 9999;
      return Z - he;
    });
  }, [m, O]), ie = Ne(() => (m || []).filter((d) => {
    const z = Fe(d.expiryDate);
    return z !== null && z <= 45 || Number(d.quantity ?? d.stockQty ?? 0) <= Number(d.minStock ?? 5);
  }), [m]), ee = (m || []).filter(P).length, ve = K.reduce((d, z) => d + Number(z.price || 0) * Number(z.qty || 1), 0), be = async () => {
    K.length !== 0 && (M && await M({ items: K, customerName: R || "Patient", note: R || "Held prescription" }), U([]), j("Dispensing bill held (F6)."));
  }, le = async () => {
    if (!(K.length === 0 || !y)) {
      if (K.some((d) => Fe(d.expiryDate) !== null && Fe(d.expiryDate) <= 0)) {
        j("Cannot dispense expired medicine batch.");
        return;
      }
      X(!0), j("");
      try {
        const d = await y({
          items: K,
          paymentMethod: w,
          amountPaidToday: ve,
          customerName: R.trim() || "Walk-in Patient"
        });
        U([]), q(""), j("Dispensing completed & receipt generated."), d?.sale && N && N(d.sale);
      } catch (d) {
        j(d?.message || "Unable to complete dispensing.");
      } finally {
        X(!1);
      }
    }
  }, ce = [
    {
      items: [
        { id: "dispensing", label: "Dispensing POS", icon: Dt },
        { id: "lookup", label: "Medicine lookup", icon: tt },
        { id: "batches", label: "Batch stock", icon: ot },
        { id: "alerts", label: "Expiry alerts", icon: dt, badge: ie.length || void 0 },
        { id: "receipts", label: "Receipts", icon: Je },
        { id: "held", label: "Held bills", icon: ka, badge: o.length || void 0 }
      ]
    }
  ], v = /* @__PURE__ */ t(Ie, { children: [
    h && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: h }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => j(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
    ] }),
    (u === "dispensing" || u === "lookup" || u === "batches") && /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
      /* @__PURE__ */ e(
        aa,
        {
          tone: "warn",
          title: "Batch and expiry protection active",
          description: `Expired medicines (${ee} batches) are automatically blocked at checkout; near-expiry stock is sorted first (FEFO).`
        }
      ),
      /* @__PURE__ */ t("div", { className: "dn12-pos-grid", children: [
        /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
            /* @__PURE__ */ e(tt, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "var(--accent)" } }),
            /* @__PURE__ */ e(
              "input",
              {
                ref: ne,
                value: O,
                onChange: (d) => re(d.target.value),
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
            /* @__PURE__ */ e("tbody", { children: G.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No medicines in catalog yet." }) }) : G.slice(0, 40).map((d) => {
              const z = Fe(d.expiryDate), E = z !== null && z <= 0, Z = z !== null && z > 0 && z <= 30, he = Number(d.quantity ?? d.stockQty ?? d.stock ?? 0);
              return /* @__PURE__ */ t("tr", { className: E ? "dn12-row-expired" : "", children: [
                /* @__PURE__ */ t("td", { children: [
                  /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: d.name }),
                  /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: d.manufacturer || d.supplier || d.category || "Medicine" })
                ] }),
                /* @__PURE__ */ t("td", { children: [
                  /* @__PURE__ */ e("div", { style: { fontSize: 12, fontWeight: 600 }, children: d.batchNumber || "—" }),
                  /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: E ? "var(--bad)" : Z ? "var(--warn)" : "var(--muted)" }, children: d.expiryDate ? `${d.expiryDate}${E ? " · EXPIRED" : Z ? ` (${z}d)` : ""}` : "No expiry" })
                ] }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(d.sellingPrice ?? d.sellPrice ?? d.price ?? 0) }),
                /* @__PURE__ */ e("td", { children: he }),
                /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: E ? /* @__PURE__ */ t("button", { type: "button", disabled: !0, className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)", borderColor: "#fecaca", background: "#fef2f2" }, children: [
                  /* @__PURE__ */ e(Ni, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: "Blocked" })
                ] }) : /* @__PURE__ */ e("button", { type: "button", disabled: he <= 0, onClick: () => T(d), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "+ Add" }) })
              ] }, d.id);
            }) })
          ] }) })
        ] }) }),
        /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", style: { padding: 14 }, children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }, children: [
              /* @__PURE__ */ e("strong", { style: { fontSize: 13.5 }, children: "Batch alerts" }),
              /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-warn", children: [
                ie.length,
                " flagged"
              ] })
            ] }),
            ie.length === 0 ? /* @__PURE__ */ e("div", { style: { fontSize: 12, color: "var(--muted)" }, children: "All medicine batches healthy." }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: ie.slice(0, 4).map((d) => {
              const z = P(d);
              return /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, padding: "6px 8px", borderRadius: 8, background: "var(--surface-alt)" }, children: [
                /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: d.name }),
                /* @__PURE__ */ e("span", { className: `dn12-pill ${z ? "dn12-pill-bad" : "dn12-pill-warn"}`, children: z ? "Expired" : d.expiryDate || "Low stock" })
              ] }, d.id);
            }) })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-cart", style: { position: "static" }, children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
              /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "Dispensing Bill" }),
              /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
                K.reduce((d, z) => d + z.qty, 0),
                " units"
              ] })
            ] }),
            /* @__PURE__ */ e("input", { value: R, onChange: (d) => q(d.target.value), placeholder: "Patient / Walk-in name", className: "dn12-input" }),
            /* @__PURE__ */ e("div", { style: { maxHeight: 220, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }, children: K.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 18, textAlign: "center", fontSize: 12.5, color: "var(--muted)", border: "1px dashed var(--border)", borderRadius: 10 }, children: "Select valid non-expired medicines to dispense." }) : K.map((d) => /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, paddingBottom: 6, borderBottom: "1px solid var(--border-soft)" }, children: [
              /* @__PURE__ */ t("div", { style: { minWidth: 0, flex: 1 }, children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: d.name }),
                /* @__PURE__ */ t("div", { style: { fontSize: 11, color: "var(--muted)" }, children: [
                  ye(d.price),
                  " · ",
                  d.batchNumber || "Std"
                ] })
              ] }),
              /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [
                /* @__PURE__ */ e("button", { type: "button", onClick: () => U((z) => z.map((E) => E.id === d.id ? { ...E, qty: E.qty - 1 } : E).filter((E) => E.qty > 0)), className: "dn12-icon-btn", style: { width: 25, height: 25 }, children: /* @__PURE__ */ e(Aa, { className: "w-3 h-3" }) }),
                /* @__PURE__ */ e("strong", { style: { minWidth: 18, textAlign: "center", fontSize: 12 }, children: d.qty }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => U((z) => z.map((E) => E.id === d.id ? { ...E, qty: E.qty + 1 } : E)), className: "dn12-icon-btn", style: { width: 25, height: 25 }, children: /* @__PURE__ */ e($e, { className: "w-3 h-3" }) }),
                /* @__PURE__ */ e("button", { type: "button", onClick: () => U((z) => z.filter((E) => E.id !== d.id)), className: "dn12-icon-btn", style: { width: 25, height: 25, color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3 h-3" }) })
              ] })
            ] }, d.id)) }),
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 16, paddingTop: 6, borderTop: "1px solid var(--border)" }, children: [
              /* @__PURE__ */ e("strong", { children: "Total" }),
              /* @__PURE__ */ e("strong", { style: { color: "var(--accent)" }, children: ye(ve) })
            ] }),
            /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }, children: ["CASH", "CARD", "BANK"].map((d) => /* @__PURE__ */ e("button", { type: "button", onClick: () => se(d), className: `dn12-btn dn12-btn-sm ${w === d ? "dn12-btn-primary" : ""}`, children: d }, d)) }),
            /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 8 }, children: [
              /* @__PURE__ */ e("button", { type: "button", onClick: be, disabled: K.length === 0, className: "dn12-btn", children: "Hold · F6" }),
              /* @__PURE__ */ t("button", { type: "button", onClick: le, disabled: te || K.length === 0, className: "dn12-btn dn12-btn-primary", children: [
                /* @__PURE__ */ e(Ue, { className: "w-4 h-4" }),
                /* @__PURE__ */ e("span", { children: te ? "Dispensing..." : "Complete Sale" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }),
    u === "alerts" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: [
        "Expiry & Reorder Alerts (",
        ie.length,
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
        /* @__PURE__ */ e("tbody", { children: ie.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No expiring or low-stock batches." }) }) : ie.map((d) => {
          const z = P(d);
          return /* @__PURE__ */ t("tr", { className: z ? "dn12-row-expired" : "", children: [
            /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: d.name }),
            /* @__PURE__ */ e("td", { children: d.batchNumber || "—" }),
            /* @__PURE__ */ e("td", { children: d.expiryDate || "—" }),
            /* @__PURE__ */ e("td", { children: d.stockQty ?? 0 }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${z ? "dn12-pill-bad" : "dn12-pill-warn"}`, children: z ? "Expired — Blocked" : "Reorder / Near Expiry" }) })
          ] }, d.id);
        }) })
      ] }) })
    ] }),
    u === "receipts" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: "Dispensing Receipts" }),
      /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Invoice" }),
          /* @__PURE__ */ e("th", { children: "Patient" }),
          /* @__PURE__ */ e("th", { children: "Total" }),
          /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Print" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: (b || []).slice(0, 30).map((d) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: d.invoiceNumber || d.id }),
          /* @__PURE__ */ e("td", { children: d.customerName || d.patientName || "Patient" }),
          /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: ye(d.netTotal || 0) }),
          /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: N && /* @__PURE__ */ e("button", { type: "button", onClick: () => N(d), className: "dn12-btn dn12-btn-sm", children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) }) })
        ] }, d.id)) })
      ] }) })
    ] }),
    u === "held" && /* @__PURE__ */ t("div", { className: "dn12-card", children: [
      /* @__PURE__ */ t("h3", { style: { margin: "0 0 12px 0", fontSize: 16, fontWeight: 700 }, children: [
        "Held Prescriptions (",
        o.length,
        ")"
      ] }),
      o.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 24, textAlign: "center", color: "var(--muted)" }, children: "No held prescriptions right now." }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: o.map((d) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, borderRadius: 10, border: "1px solid var(--border)" }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("strong", { children: d.note || "Held Bill" }),
          " · ",
          (d.items || []).length,
          " items"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", onClick: async () => {
          f && await f(d.id), U(d.items || []), _("dispensing");
        }, className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: "Recall" })
      ] }, d.id)) })
    ] })
  ] });
  if (Q) return v;
  const V = ce[0].items.find((d) => d.id === u);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-pharmacy",
      isStaffShell: !0,
      brandTitle: a?.name || "Pharmacy POS",
      brandSub: "Dispensing Counter",
      brandMark: "RX",
      navGroups: ce,
      activeNav: u,
      onSelectNav: _,
      breadcrumbRoot: "Pharmacy POS",
      activeNavLabel: V?.label || "Dispensing POS",
      roleLabel: "Pharmacist / Dispenser",
      currentUser: n,
      tenant: a,
      activeRole: s,
      canViewClinicAdmin: l,
      canViewSuperAdmin: c,
      onSwitchRole: i,
      isOnline: I,
      offlineQueueCount: p,
      onSyncOffline: C,
      onOpenScannerModal: x,
      onOpenProfileModal: g,
      onOpenInstallModal: F,
      onLogout: k,
      theme: H,
      onToggleTheme: D,
      quickSearchItems: ce[0].items.map((d) => ({ label: d.label, group: "Pharmacy", onRun: () => _(d.id) })),
      children: [
        /* @__PURE__ */ e("div", { className: "dn12-page-head", children: /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: V?.label || "Dispensing POS" }),
          /* @__PURE__ */ e("p", { className: "dn12-page-sub", children: "FEFO batch verification with strict automatic blocking on expired medicines." })
        ] }) }),
        v
      ]
    }
  );
}
function Nr(a) {
  const {
    tenant: n,
    currentUser: s,
    activeRole: l,
    canViewClinicAdmin: c,
    canViewSuperAdmin: i,
    onSwitchRole: m,
    inventory: b = [],
    sales: o = [],
    users: A = [],
    closedShifts: y = [],
    discountRequests: M = [],
    passwordResetRequests: f = [],
    onAddStock: N,
    onUpdateStock: x,
    onDeleteStock: I,
    onBulkAddProducts: p,
    onCreateStaff: C,
    onToggleStaff: g,
    onDeleteStaff: F,
    onRespondDiscountRequest: k,
    onResolvePasswordReset: H,
    onAdminRefundSale: D,
    onDeleteSale: Q,
    onOpenReceiptModal: u,
    onOpenScannerModal: _,
    isOnline: O,
    offlineQueueCount: re,
    onSyncOffline: K,
    onOpenProfileModal: U,
    onOpenInstallModal: R,
    onLogout: q,
    theme: w,
    onToggleTheme: se
  } = a, [te, X] = r("overview"), [h, j] = r(""), [ne, P] = r("30"), [T, G] = r(""), [ie, ee] = r(""), [ve, be] = r(""), le = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), ce = (o || []).filter((B) => !B.refunded && String(B.timestamp || B.createdAt || "").startsWith(le)), ge = ce.reduce((B, oe) => B + Number(oe.netTotal ?? oe.amountPaidToday ?? 0), 0), v = (b || []).filter((B) => {
    const oe = Fe(B.expiryDate);
    return oe !== null && oe <= 0;
  }), V = (b || []).filter((B) => {
    const oe = Fe(B.expiryDate);
    return oe !== null && oe > 0 && oe <= 30;
  }), d = Ne(() => na(o, [], 18e3), [o]), z = Ne(() => sa(o, ["#147a69", "#22a58c", "#8fd6c9"]), [o]), E = async (B) => {
    B.preventDefault();
    const oe = (b || []).find((Y) => Y.id === h);
    if (!oe || !x) return;
    const fe = Number(oe.quantity ?? oe.stockQty ?? oe.stock ?? 0) + Number(ne || 0);
    await x({
      ...oe,
      quantity: fe,
      stockQty: fe,
      batchNumber: T.trim() || oe.batchNumber || "",
      expiryDate: ie || oe.expiryDate || ""
    }), be(`Batch restock saved for "${oe.name}".`), G("");
  }, Z = [
    {
      label: "Pharmacy Operations",
      items: [
        { id: "overview", label: "Overview", icon: ct },
        { id: "pos", label: "Pharmacy POS", icon: Dt },
        { id: "catalog", label: "Medicine catalog", icon: vt },
        { id: "batches", label: "Batch inventory", icon: ot },
        { id: "expiry", label: "Expiry & reorder", icon: dt, badge: v.length + V.length || void 0 }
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
  ], he = Z.flatMap((B) => B.items), Ae = he.find((B) => B.id === te);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-pharmacy",
      brandTitle: n?.name || "Pharmacy POS",
      brandSub: "Business Admin",
      brandMark: "RX",
      navGroups: Z,
      activeNav: te,
      onSelectNav: X,
      breadcrumbRoot: "Pharmacy POS",
      activeNavLabel: Ae?.label || "Overview",
      roleLabel: "Pharmacy Admin",
      currentUser: s,
      tenant: n,
      activeRole: l,
      canViewClinicAdmin: c,
      canViewSuperAdmin: i,
      onSwitchRole: m,
      branches: n?.branches || [],
      isOnline: O,
      offlineQueueCount: re,
      onSyncOffline: K,
      discountRequests: M,
      passwordResetRequests: f,
      onOpenScannerModal: _,
      onOpenProfileModal: U,
      onOpenInstallModal: R,
      onLogout: q,
      theme: w,
      onToggleTheme: se,
      quickSearchItems: he.map((B) => ({ label: B.label, group: "Pharmacy Admin", onRun: () => X(B.id) })),
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-page-head", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: Ae?.label || "Pharmacy Overview" }),
            /* @__PURE__ */ t("p", { className: "dn12-page-sub", children: [
              n?.name || "Pharmacy",
              " · FEFO batch tracking, expiry safety, dispensing & compliance reports."
            ] })
          ] }),
          te === "overview" && /* @__PURE__ */ t("button", { type: "button", onClick: () => X("pos"), className: "dn12-btn dn12-btn-primary", children: [
            /* @__PURE__ */ e(Dt, { className: "w-4 h-4" }),
            /* @__PURE__ */ e("span", { children: "Open Pharmacy POS" })
          ] })
        ] }),
        te === "overview" && /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-kpi-grid", children: [
            /* @__PURE__ */ e(Te, { label: "Dispensed today", value: et(ge), sub: `${ce.length} prescriptions billed`, icon: Ye }),
            /* @__PURE__ */ e(Te, { label: "Medicine SKUs", value: (b || []).length, sub: "Catalog & active batches", icon: vt, onClick: () => X("catalog") }),
            /* @__PURE__ */ e(Te, { label: "Expiring in 30d", value: V.length, sub: "Prioritize FEFO clearance", icon: dt, onClick: () => X("expiry") }),
            /* @__PURE__ */ e(Te, { label: "Expired (blocked)", value: v.length, sub: "Blocked from sale automatically", icon: ot, onClick: () => X("expiry") })
          ] }),
          (v.length > 0 || V.length > 0) && /* @__PURE__ */ e(
            aa,
            {
              tone: "warn",
              title: "Pharmacy Batch & Expiry Safety Alert",
              description: `${v.length} expired batch(es) are automatically blocked at POS; ${V.length} batch(es) expire within 30 days.`,
              action: /* @__PURE__ */ e("button", { type: "button", onClick: () => X("expiry"), className: "dn12-btn dn12-btn-sm", children: "Inspect Batches" })
            }
          ),
          /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
            /* @__PURE__ */ e(ea, { title: "7-Day Dispensing Revenue", subtitle: "Completed pharmacy sales (PKR)", series: d, primaryLabel: "Dispensed", secondaryLabel: "Daily target" }),
            /* @__PURE__ */ e(ta, { title: "Payment Mix", subtitle: "Collected channel breakdown", centerValue: et(z.total), centerLabel: "Collected", segments: z.segments })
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
              /* @__PURE__ */ e("tbody", { children: (b || []).length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No medicines added yet." }) }) : [...v, ...V, ...(b || []).filter((B) => !v.includes(B) && !V.includes(B))].slice(0, 7).map((B) => {
                const oe = Fe(B.expiryDate), fe = oe !== null && oe <= 0, Y = oe !== null && oe > 0 && oe <= 30;
                return /* @__PURE__ */ t("tr", { className: fe ? "dn12-row-expired" : "", children: [
                  /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: B.name }),
                  /* @__PURE__ */ e("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: B.batchNumber || "—" }),
                  /* @__PURE__ */ e("td", { children: B.expiryDate || "—" }),
                  /* @__PURE__ */ e("td", { children: B.quantity ?? B.stockQty ?? 0 }),
                  /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${fe ? "dn12-pill-bad" : Y ? "dn12-pill-warn" : "dn12-pill-good"}`, children: fe ? "Expired — Blocked" : Y ? `Expiring (${oe}d)` : "Valid" }) })
                ] }, B.id);
              }) })
            ] }) })
          ] })
        ] }),
        te === "pos" && /* @__PURE__ */ e(ai, { ...a, embedded: !0 }),
        (te === "catalog" || te === "batches" || te === "expiry") && /* @__PURE__ */ e(
          Da,
          {
            sector: "PHARMACY",
            inventory: b,
            onAddStock: N,
            onUpdateStock: x,
            onDeleteStock: I,
            onBulkAddProducts: p,
            mode: te === "expiry" ? "EXPIRY" : "CATALOG",
            itemLabel: "Medicine"
          }
        ),
        te === "purchases" && /* @__PURE__ */ t("form", { onSubmit: E, className: "dn12-card", style: { maxWidth: 540, display: "flex", flexDirection: "column", gap: 11 }, children: [
          /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Receive Medicine Batch (Supplier GRN)" }),
          ve && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-good", style: { padding: "7px 11px", borderRadius: 8 }, children: ve }),
          /* @__PURE__ */ t("select", { required: !0, value: h, onChange: (B) => j(B.target.value), className: "dn12-select", children: [
            /* @__PURE__ */ e("option", { value: "", children: "Select medicine SKU..." }),
            (b || []).map((B) => /* @__PURE__ */ t("option", { value: B.id, children: [
              B.name,
              " (Stock: ",
              B.quantity ?? B.stockQty ?? 0,
              ")"
            ] }, B.id))
          ] }),
          /* @__PURE__ */ e("input", { required: !0, type: "number", min: "1", value: ne, onChange: (B) => P(B.target.value), placeholder: "Units received", className: "dn12-input" }),
          /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
            /* @__PURE__ */ e("input", { value: T, onChange: (B) => G(B.target.value), placeholder: "New Batch #", className: "dn12-input" }),
            /* @__PURE__ */ e("input", { type: "date", value: ie, onChange: (B) => ee(B.target.value), className: "dn12-input" })
          ] }),
          /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Update Batch Stock" })
        ] }),
        te === "returns" && /* @__PURE__ */ e(
          Ct,
          {
            title: "Pharmacy Returns & Refunds",
            sales: o,
            onOpenReceiptModal: u,
            onAdminRefundSale: D
          }
        ),
        te === "staff" && /* @__PURE__ */ e(
          ia,
          {
            tenant: n,
            users: A,
            discountRequests: M,
            passwordResetRequests: f,
            onCreateStaff: C,
            onToggleStaff: g,
            onDeleteStaff: F,
            onRespondDiscountRequest: k,
            onResolvePasswordReset: H
          }
        ),
        te === "reports" && /* @__PURE__ */ e(
          Ct,
          {
            title: "Pharmacy Sales & Shift Audit Reports",
            sales: o,
            closedShifts: y,
            onOpenReceiptModal: u,
            onAdminRefundSale: D,
            onDeleteSale: Q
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
    canViewClinicAdmin: c,
    canViewSuperAdmin: i,
    onSwitchRole: m,
    patients: b = [],
    treatments: o = [],
    treatmentCatalog: A = [],
    sales: y = [],
    users: M = [],
    closedShifts: f = [],
    discountRequests: N = [],
    passwordResetRequests: x = [],
    onCreatePatient: I,
    onDeletePatient: p,
    onCreateTreatment: C,
    onPayTreatmentSession: g,
    onAddCatalogTreatment: F,
    onDeleteCatalogTreatment: k,
    onCreateStaff: H,
    onToggleStaff: D,
    onDeleteStaff: Q,
    onRespondDiscountRequest: u,
    onResolvePasswordReset: _,
    onAdminRefundSale: O,
    onDeleteSale: re,
    onUpdateSettings: K,
    onOpenReceiptModal: U,
    isOnline: R,
    offlineQueueCount: q,
    onSyncOffline: w,
    onOpenProfileModal: se,
    onOpenInstallModal: te,
    onLogout: X,
    theme: h,
    onToggleTheme: j
  } = a, [ne, P] = r("overview"), [T, G] = r(""), [ie, ee] = r({ name: "", phone: "", gender: "Female", age: "28", address: "", medicalHistory: "" }), [ve, be] = r(""), [le, ce] = r(""), [ge, v] = r("10:00 AM - 4:00 PM"), [V, d] = r(""), [z, E] = r(""), [Z, he] = r(""), [Ae, B] = r("OPD Consultation"), [oe, fe] = r("2000"), [Y, Re] = r("2000"), [J, _e] = r(""), [ze, We] = r(""), [je, Be] = r(""), De = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), Oe = (y || []).filter(($) => !$.refunded && String($.timestamp || $.createdAt || "").startsWith(De)), L = Oe.reduce(($, pe) => $ + Number(pe.netTotal ?? pe.amountPaidToday ?? 0), 0), S = (o || []).reduce(($, pe) => $ + Math.max(0, Number(pe.remainingBalance || 0)), 0), ae = Array.isArray(n?.doctors) ? n.doctors : [], xe = Array.isArray(n?.expenses) ? n.expenses : [], Le = Ne(() => na(y, o, 3e4), [y, o]), ue = Ne(() => sa(y, ["#27669e", "#408dca", "#93c5fd"]), [y]), de = Ne(() => {
    const $ = T.trim().toLowerCase();
    return (b || []).filter((pe) => !$ || `${pe.name || ""} ${pe.phone || ""} ${pe.code || ""}`.toLowerCase().includes($));
  }, [b, T]), Pe = async ($) => {
    if ($.preventDefault(), !ve.trim() || !K) return;
    const pe = [...ae, { id: `doc_${Date.now()}`, name: ve.trim(), specialty: le.trim() || "General Physician", schedule: ge.trim() }];
    await K({ doctors: pe }), be(""), ce(""), Be("Doctor schedule added.");
  }, Ce = async ($) => {
    $.preventDefault(), !(!V.trim() || !F) && (await F({ name: V.trim(), defaultFee: Number(z || 0), price: Number(z || 0) }), d(""), E(""), Be("Clinic service added to catalog."));
  }, qe = async ($) => {
    $.preventDefault();
    const pe = (b || []).find((ra) => ra.id === Z) || b[0];
    !pe || !C || (await C({
      patientId: pe.id,
      patientName: pe.name,
      patientPhone: pe.phone,
      patientCode: pe.code,
      treatmentName: Ae.trim() || "OPD Consultation",
      totalCost: Number(oe || 0),
      initialPaid: Number(Y || 0)
    }), Be(`Clinical plan recorded for ${pe.name}.`));
  }, mt = [
    {
      label: "Clinical Operations",
      items: [
        { id: "overview", label: "Overview", icon: ct },
        { id: "appointments", label: "Appointments", icon: Za },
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
        { id: "staff", label: "Staff & roles", icon: Ma },
        { id: "reports", label: "Reports", icon: Ye }
      ]
    }
  ], ut = mt.flatMap(($) => $.items), pt = ut.find(($) => $.id === ne);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-clinic",
      brandTitle: n?.name || "Clinic HMS",
      brandSub: "Business Admin",
      brandMark: "CL",
      navGroups: mt,
      activeNav: ne,
      onSelectNav: P,
      breadcrumbRoot: "Clinic Management",
      activeNavLabel: pt?.label || "Overview",
      roleLabel: "Clinic Admin",
      currentUser: s,
      tenant: n,
      activeRole: l,
      canViewClinicAdmin: c,
      canViewSuperAdmin: i,
      onSwitchRole: m,
      branches: n?.branches || [],
      isOnline: R,
      offlineQueueCount: q,
      onSyncOffline: w,
      discountRequests: N,
      passwordResetRequests: x,
      onOpenProfileModal: se,
      onOpenInstallModal: te,
      onLogout: X,
      theme: h,
      onToggleTheme: j,
      quickSearchItems: ut.map(($) => ({ label: $.label, group: "Clinic Admin", onRun: () => P($.id) })),
      children: [
        /* @__PURE__ */ t("div", { className: "dn12-page-head", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: pt?.label || "Clinic Overview" }),
            /* @__PURE__ */ t("p", { className: "dn12-page-sub", children: [
              n?.name || "Clinic",
              " · Patient registry, OPD queue, doctor schedules, clinical plans & billing."
            ] })
          ] }),
          ne === "overview" && /* @__PURE__ */ t("button", { type: "button", onClick: () => P("patients"), className: "dn12-btn dn12-btn-primary", children: [
            /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
            /* @__PURE__ */ e("span", { children: "Register Patient" })
          ] })
        ] }),
        je && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
          /* @__PURE__ */ e("span", { children: je }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => Be(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
        ] }),
        ne === "overview" && /* @__PURE__ */ t(Ie, { children: [
          /* @__PURE__ */ t("div", { className: "dn12-kpi-grid", children: [
            /* @__PURE__ */ e(Te, { label: "Clinic revenue today", value: et(L), sub: `${Oe.length} receipts today`, icon: Ye }),
            /* @__PURE__ */ e(Te, { label: "Registered patients", value: (b || []).length, sub: "Total active MRNs", icon: Xe, onClick: () => P("patients") }),
            /* @__PURE__ */ e(Te, { label: "Clinical plans / OPD", value: (o || []).length, sub: `Pending dues ${et(S)}`, icon: ua, onClick: () => P("clinical") }),
            /* @__PURE__ */ e(Te, { label: "Doctors & specialists", value: ae.length, sub: "Configured schedules", icon: Nt, onClick: () => P("doctors") })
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
              /* @__PURE__ */ e("tbody", { children: (b || []).length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 4, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No patients registered yet." }) }) : (b || []).slice(0, 6).map(($) => /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ t("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: [
                  "#",
                  $.code || "—"
                ] }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: $.name }),
                /* @__PURE__ */ e("td", { children: $.phone || "—" }),
                /* @__PURE__ */ t("td", { children: [
                  $.age || "—",
                  " · ",
                  $.gender || "—"
                ] })
              ] }, $.id)) })
            ] }) })
          ] })
        ] }),
        (ne === "patients" || ne === "appointments" || ne === "opd") && /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
            /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
                "Patient Directory (",
                de.length,
                ")"
              ] }),
              /* @__PURE__ */ e("input", { value: T, onChange: ($) => G($.target.value), placeholder: "Search MRN, name, phone...", className: "dn12-input", style: { maxWidth: 230 } })
            ] }),
            /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ e("th", { children: "MRN" }),
                /* @__PURE__ */ e("th", { children: "Patient" }),
                /* @__PURE__ */ e("th", { children: "Phone" }),
                /* @__PURE__ */ e("th", { children: "Age" }),
                /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Remove" })
              ] }) }),
              /* @__PURE__ */ e("tbody", { children: de.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No patients matched." }) }) : de.map(($) => /* @__PURE__ */ t("tr", { children: [
                /* @__PURE__ */ t("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: [
                  "#",
                  $.code || "—"
                ] }),
                /* @__PURE__ */ t("td", { children: [
                  /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: $.name }),
                  $.medicalHistory && /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "var(--muted)" }, children: $.medicalHistory })
                ] }),
                /* @__PURE__ */ e("td", { children: $.phone || "—" }),
                /* @__PURE__ */ t("td", { children: [
                  $.age || "—",
                  " (",
                  $.gender || "—",
                  ")"
                ] }),
                /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: p && /* @__PURE__ */ e("button", { type: "button", onClick: () => p($.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) }) })
              ] }, $.id)) })
            ] }) })
          ] }),
          /* @__PURE__ */ t(
            "form",
            {
              onSubmit: async ($) => {
                $.preventDefault(), !(!ie.name.trim() || !I) && (await I(ie), ee({ name: "", phone: "", gender: "Female", age: "28", address: "", medicalHistory: "" }), Be("Patient registered cleanly."));
              },
              className: "dn12-card",
              style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" },
              children: [
                /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Register New Patient" }),
                /* @__PURE__ */ e("input", { required: !0, value: ie.name, onChange: ($) => ee({ ...ie, name: $.target.value }), placeholder: "Full name *", className: "dn12-input" }),
                /* @__PURE__ */ e("input", { required: !0, value: ie.phone, onChange: ($) => ee({ ...ie, phone: $.target.value }), placeholder: "Phone *", className: "dn12-input" }),
                /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                  /* @__PURE__ */ e("input", { type: "number", value: ie.age, onChange: ($) => ee({ ...ie, age: $.target.value }), placeholder: "Age", className: "dn12-input" }),
                  /* @__PURE__ */ t("select", { value: ie.gender, onChange: ($) => ee({ ...ie, gender: $.target.value }), className: "dn12-select", children: [
                    /* @__PURE__ */ e("option", { value: "Female", children: "Female" }),
                    /* @__PURE__ */ e("option", { value: "Male", children: "Male" }),
                    /* @__PURE__ */ e("option", { value: "Other", children: "Other" })
                  ] })
                ] }),
                /* @__PURE__ */ e("input", { value: ie.medicalHistory, onChange: ($) => ee({ ...ie, medicalHistory: $.target.value }), placeholder: "Clinical notes / allergies (Admin only)", className: "dn12-input" }),
                /* @__PURE__ */ t("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: [
                  /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
                  " Register Patient"
                ] })
              ]
            }
          )
        ] }),
        ne === "doctors" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
            /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
              "Doctors & Schedules (",
              ae.length,
              ")"
            ] }),
            ae.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 18, color: "var(--muted)", fontSize: 13 }, children: "No doctors added yet." }) : ae.map(($) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: 10, borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface-alt)" }, children: [
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: $.name }),
                /* @__PURE__ */ t("div", { style: { fontSize: 12, color: "var(--muted)" }, children: [
                  $.specialty,
                  " · ",
                  $.schedule
                ] })
              ] }),
              /* @__PURE__ */ e("button", { type: "button", onClick: () => K({ doctors: ae.filter((pe) => pe.id !== $.id) }), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
            ] }, $.id)),
            /* @__PURE__ */ t("form", { onSubmit: Pe, style: { display: "flex", flexDirection: "column", gap: 8, paddingTop: 8, borderTop: "1px solid var(--border)" }, children: [
              /* @__PURE__ */ e("input", { required: !0, value: ve, onChange: ($) => be($.target.value), placeholder: "Doctor name (e.g. Dr. Kamran)", className: "dn12-input" }),
              /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                /* @__PURE__ */ e("input", { value: le, onChange: ($) => ce($.target.value), placeholder: "Specialty", className: "dn12-input" }),
                /* @__PURE__ */ e("input", { value: ge, onChange: ($) => v($.target.value), placeholder: "OPD Hours", className: "dn12-input" })
              ] }),
              /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Save Doctor Schedule" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
            /* @__PURE__ */ t("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: [
              "Clinic Procedures & Consultation Catalog (",
              A.length,
              ")"
            ] }),
            A.map(($) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 13 }, children: [
              /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e("strong", { children: $.name }) }),
              /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                /* @__PURE__ */ e("strong", { children: ye($.defaultFee ?? $.price ?? 0) }),
                k && /* @__PURE__ */ e("button", { type: "button", onClick: () => k($.id), className: "dn12-btn dn12-btn-sm", style: { color: "var(--bad)" }, children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }) })
              ] })
            ] }, $.id)),
            /* @__PURE__ */ t("form", { onSubmit: Ce, style: { display: "grid", gridTemplateColumns: "1fr 120px auto", gap: 8 }, children: [
              /* @__PURE__ */ e("input", { required: !0, value: V, onChange: ($) => d($.target.value), placeholder: "Procedure / Visit name", className: "dn12-input" }),
              /* @__PURE__ */ e("input", { required: !0, type: "number", min: "0", value: z, onChange: ($) => E($.target.value), placeholder: "Fee", className: "dn12-input" }),
              /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Add" })
            ] })
          ] })
        ] }),
        ne === "clinical" && /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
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
              /* @__PURE__ */ e("tbody", { children: o.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 22, color: "var(--muted)" }, children: "No treatment plans recorded yet." }) }) : o.map(($) => {
                const pe = Number($.remainingBalance || 0);
                return /* @__PURE__ */ t("tr", { children: [
                  /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: $.patientName }),
                  /* @__PURE__ */ e("td", { children: $.treatmentName || $.title || "Clinical Plan" }),
                  /* @__PURE__ */ e("td", { children: ye($.totalCost || 0) }),
                  /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${pe > 0 ? "dn12-pill-warn" : "dn12-pill-good"}`, children: pe > 0 ? ye(pe) : "Paid" }) }),
                  /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: pe > 0 && g && /* @__PURE__ */ t("button", { type: "button", onClick: () => g($.id, { amountPaid: pe, paymentMethod: "CASH" }), className: "dn12-btn dn12-btn-sm dn12-btn-primary", children: [
                    /* @__PURE__ */ e(Ue, { className: "w-3.5 h-3.5" }),
                    " Clear Due"
                  ] }) })
                ] }, $.id);
              }) })
            ] }) })
          ] }),
          /* @__PURE__ */ t("form", { onSubmit: qe, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "New Clinical Treatment Plan" }),
            /* @__PURE__ */ t("select", { required: !0, value: Z, onChange: ($) => he($.target.value), className: "dn12-select", children: [
              /* @__PURE__ */ e("option", { value: "", children: "Select registered patient..." }),
              (b || []).map(($) => /* @__PURE__ */ t("option", { value: $.id, children: [
                $.name,
                " (#",
                $.code,
                ")"
              ] }, $.id))
            ] }),
            /* @__PURE__ */ e("input", { required: !0, value: Ae, onChange: ($) => B($.target.value), placeholder: "Treatment / Diagnosis Title", className: "dn12-input" }),
            /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
              /* @__PURE__ */ e("input", { required: !0, type: "number", min: "0", value: oe, onChange: ($) => fe($.target.value), placeholder: "Total Fee", className: "dn12-input" }),
              /* @__PURE__ */ e("input", { type: "number", min: "0", value: Y, onChange: ($) => Re($.target.value), placeholder: "Paid Today", className: "dn12-input" })
            ] }),
            /* @__PURE__ */ e("button", { type: "submit", className: "dn12-btn dn12-btn-primary", children: "Create Treatment Plan" })
          ] })
        ] }),
        (ne === "billing" || ne === "reports") && /* @__PURE__ */ e(
          Ct,
          {
            title: ne === "billing" ? "Clinic Invoices & Receipts" : "Clinic Financial Reports",
            sales: y,
            closedShifts: f,
            onOpenReceiptModal: U,
            onAdminRefundSale: O,
            onDeleteSale: re
          }
        ),
        ne === "expenses" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
          /* @__PURE__ */ t(
            "form",
            {
              onSubmit: async ($) => {
                if ($.preventDefault(), !J.trim() || !ze || !K) return;
                const pe = [{ id: `exp_${Date.now()}`, title: J.trim(), amount: Number(ze), date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) }, ...xe];
                await K({ expenses: pe.slice(0, 100) }), _e(""), We("");
              },
              className: "dn12-card",
              style: { display: "flex", flexDirection: "column", gap: 11, height: "fit-content" },
              children: [
                /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Record Clinic Expense" }),
                /* @__PURE__ */ e("input", { required: !0, value: J, onChange: ($) => _e($.target.value), placeholder: "Expense description", className: "dn12-input" }),
                /* @__PURE__ */ e("input", { required: !0, type: "number", min: "1", value: ze, onChange: ($) => We($.target.value), placeholder: "Amount (PKR)", className: "dn12-input" }),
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
            xe.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: 20, color: "var(--muted)", fontSize: 13 }, children: "No clinic expenses logged yet." }) : xe.map(($) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 13 }, children: [
              /* @__PURE__ */ t("span", { children: [
                $.title,
                " ",
                /* @__PURE__ */ t("span", { style: { color: "var(--muted)", fontSize: 11.5 }, children: [
                  "(",
                  $.date,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ e("strong", { children: ye($.amount) })
            ] }, $.id))
          ] })
        ] }),
        ne === "staff" && /* @__PURE__ */ e(
          ia,
          {
            tenant: n,
            users: M,
            discountRequests: N,
            passwordResetRequests: x,
            onCreateStaff: H,
            onToggleStaff: D,
            onDeleteStaff: Q,
            onRespondDiscountRequest: u,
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
  canViewSuperAdmin: c,
  onSwitchRole: i,
  patients: m = [],
  treatments: b = [],
  treatmentCatalog: o = [],
  sales: A = [],
  onCreatePatient: y,
  onCreateTreatment: M,
  onPayTreatmentSession: f,
  onCheckoutSale: N,
  onOpenReceiptModal: x,
  isOnline: I,
  offlineQueueCount: p,
  onSyncOffline: C,
  onOpenProfileModal: g,
  onOpenInstallModal: F,
  onLogout: k,
  theme: H,
  onToggleTheme: D,
  embedded: Q = !1
}) {
  const [u, _] = r("reception"), [O, re] = r(""), [K, U] = r(null), [R, q] = r({ name: "", phone: "", gender: "Female", age: "28", address: "" }), [w, se] = r("1500"), [te, X] = r("OPD Consultation"), [h, j] = r(!1), [ne, P] = r(""), [T, G] = r(() => {
    try {
      return JSON.parse(localStorage.getItem(`dn_checkedin_${a?.subdomain || "clinic"}`) || "[]");
    } catch {
      return [];
    }
  }), ie = Ne(() => {
    const E = O.trim().toLowerCase();
    return (m || []).filter((Z) => !E || `${Z.name || ""} ${Z.phone || ""} ${Z.code || ""}`.toLowerCase().includes(E));
  }, [m, O]), ee = Ne(() => {
    if (K) {
      const E = (m || []).find((Z) => Z.id === K);
      if (E) return E;
    }
    return ie[0] || m[0] || null;
  }, [m, ie, K]), ve = (E) => {
    if (E) {
      if (!T.includes(E.id)) {
        const Z = [...T, E.id];
        G(Z);
        try {
          localStorage.setItem(`dn_checkedin_${a?.subdomain || "clinic"}`, JSON.stringify(Z.slice(-100)));
        } catch {
        }
      }
      P(`Checked in ${E.name} (Token #${String(E.code || "101")}).`);
    }
  }, be = async (E) => {
    if (E.preventDefault(), !(!R.name.trim() || !y)) {
      j(!0), P("");
      try {
        const Z = await y({
          name: R.name.trim(),
          phone: R.phone.trim(),
          gender: R.gender,
          age: Number(R.age || 28),
          address: R.address.trim()
        });
        Z?.patient?.id && U(Z.patient.id), q({ name: "", phone: "", gender: "Female", age: "28", address: "" }), P(`Patient "${R.name.trim()}" registered.`), _("reception");
      } catch (Z) {
        P(Z?.message || "Unable to register patient.");
      } finally {
        j(!1);
      }
    }
  }, le = async (E) => {
    if (E.preventDefault(), !ee) return;
    const Z = Number(w || 0);
    j(!0), P("");
    try {
      let he = null;
      N && (he = await N({
        patientId: ee.id,
        patientName: ee.name,
        patientPhone: ee.phone,
        patientCode: ee.code,
        items: [{ id: "opd_consult", name: te, price: Z, unitPrice: Z, qty: 1 }],
        paymentMethod: "CASH",
        amountPaidToday: Z
      })), ve(ee), P(`Collected ${ye(Z)} for ${ee.name}.`), he?.sale && x && x(he.sale);
    } catch (he) {
      P(he?.message || "Billing failed.");
    } finally {
      j(!1);
    }
  }, ce = (m || []).filter((E) => T.includes(E.id)).length, ge = Math.max(0, (m || []).length - ce), v = [
    {
      items: [
        { id: "reception", label: "Reception desk", icon: Nt },
        { id: "appointments", label: "Appointments", icon: Za },
        { id: "register", label: "Register patient", icon: kt },
        { id: "queue", label: "OPD queue", icon: ft },
        { id: "billing", label: "Billing", icon: Je },
        { id: "help", label: "Help", icon: xi }
      ]
    }
  ], d = /* @__PURE__ */ t(Ie, { children: [
    ne && /* @__PURE__ */ t("div", { className: "dn12-alert dn12-alert-info", style: { padding: "10px 14px", fontSize: 12.5 }, children: [
      /* @__PURE__ */ e("span", { children: ne }),
      /* @__PURE__ */ e("button", { type: "button", onClick: () => P(""), className: "dn12-btn dn12-btn-sm", children: "Dismiss" })
    ] }),
    (u === "reception" || u === "appointments" || u === "queue") && /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
      /* @__PURE__ */ t("div", { className: "dn12-kpi-grid-3", children: [
        /* @__PURE__ */ e(Te, { label: "Registered Patients", value: (m || []).length, sub: "Active patient directory", icon: kt }),
        /* @__PURE__ */ e(Te, { label: "Checked In Today", value: ce, sub: "Ready for OPD consultation", icon: Ue }),
        /* @__PURE__ */ e(Te, { label: "Waiting / Pending", value: ge, sub: "Awaiting reception check-in", icon: ft })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-row-2", children: [
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Reception Queue & Appointments" }),
            /* @__PURE__ */ e("input", { value: O, onChange: (E) => re(E.target.value), placeholder: "Search patient name, MRN, phone...", className: "dn12-input", style: { maxWidth: 230 } })
          ] }),
          /* @__PURE__ */ e("div", { className: "dn12-table-wrap", children: /* @__PURE__ */ t("table", { className: "dn12-table", children: [
            /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
              /* @__PURE__ */ e("th", { children: "MRN" }),
              /* @__PURE__ */ e("th", { children: "Patient" }),
              /* @__PURE__ */ e("th", { children: "Phone" }),
              /* @__PURE__ */ e("th", { children: "Status" }),
              /* @__PURE__ */ e("th", { style: { textAlign: "right" }, children: "Action" })
            ] }) }),
            /* @__PURE__ */ e("tbody", { children: ie.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, style: { textAlign: "center", padding: 24, color: "var(--muted)" }, children: "No patients registered yet." }) }) : ie.slice(0, 30).map((E) => {
              const Z = T.includes(E.id);
              return /* @__PURE__ */ t("tr", { style: ee?.id === E.id ? { background: "var(--accent-soft)" } : void 0, children: [
                /* @__PURE__ */ t("td", { style: { fontFamily: "monospace", fontSize: 12 }, children: [
                  "#",
                  E.code || "—"
                ] }),
                /* @__PURE__ */ e("td", { style: { fontWeight: 600 }, children: E.name }),
                /* @__PURE__ */ e("td", { style: { fontSize: 12.5 }, children: E.phone || "—" }),
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: `dn12-pill ${Z ? "dn12-pill-good" : "dn12-pill-warn"}`, children: Z ? "Checked In" : "Scheduled" }) }),
                /* @__PURE__ */ e("td", { style: { textAlign: "right" }, children: /* @__PURE__ */ e("button", { type: "button", onClick: () => U(E.id), className: "dn12-btn dn12-btn-sm", children: "Select" }) })
              ] }, E.id);
            }) })
          ] }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
          /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Patient Check-In Card" }),
            ee && /* @__PURE__ */ t("span", { className: "dn12-pill dn12-pill-accent", children: [
              "MRN #",
              ee.code || "—"
            ] })
          ] }),
          ee ? /* @__PURE__ */ t(Ie, { children: [
            /* @__PURE__ */ t("div", { className: "dn12-kv-grid", children: [
              /* @__PURE__ */ t("div", { style: { padding: 10, borderRadius: 10, background: "var(--surface-alt)", border: "1px solid var(--border-soft)" }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: "Patient Name" }),
                /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 13.5 }, children: ee.name })
              ] }),
              /* @__PURE__ */ t("div", { style: { padding: 10, borderRadius: 10, background: "var(--surface-alt)", border: "1px solid var(--border-soft)" }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: "Phone" }),
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: ee.phone || "Not provided" })
              ] }),
              /* @__PURE__ */ t("div", { style: { padding: 10, borderRadius: 10, background: "var(--surface-alt)", border: "1px solid var(--border-soft)" }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: "Age / Gender" }),
                /* @__PURE__ */ t("div", { style: { fontWeight: 600, fontSize: 13 }, children: [
                  ee.age || "—",
                  " · ",
                  ee.gender || "—"
                ] })
              ] }),
              /* @__PURE__ */ t("div", { style: { padding: 10, borderRadius: 10, background: "var(--surface-alt)", border: "1px solid var(--border-soft)" }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "var(--muted)" }, children: "Queue State" }),
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, fontSize: 13 }, children: T.includes(ee.id) ? "Checked In" : "Awaiting Arrival" })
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
              /* @__PURE__ */ e("button", { type: "button", onClick: () => ve(ee), className: "dn12-btn dn12-btn-primary", children: "Confirm check-in" })
            ] })
          ] }) : /* @__PURE__ */ e("div", { style: { padding: 20, textAlign: "center", color: "var(--muted)", fontSize: 13 }, children: "Register or select a patient from the queue to check in." })
        ] })
      ] })
    ] }),
    u === "register" && /* @__PURE__ */ t("form", { onSubmit: be, className: "dn12-card", style: { maxWidth: 560, display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 16, fontWeight: 700 }, children: "Register New Patient" }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Patient Full Name *" }),
        /* @__PURE__ */ e("input", { required: !0, value: R.name, onChange: (E) => q({ ...R, name: E.target.value }), placeholder: "e.g. Sara Ahmed", className: "dn12-input" })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Phone *" }),
          /* @__PURE__ */ e("input", { required: !0, value: R.phone, onChange: (E) => q({ ...R, phone: E.target.value }), placeholder: "0300-0000000", className: "dn12-input" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Age" }),
          /* @__PURE__ */ e("input", { type: "number", value: R.age, onChange: (E) => q({ ...R, age: E.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Gender" }),
          /* @__PURE__ */ t("select", { value: R.gender, onChange: (E) => q({ ...R, gender: E.target.value }), className: "dn12-select", children: [
            /* @__PURE__ */ e("option", { value: "Female", children: "Female" }),
            /* @__PURE__ */ e("option", { value: "Male", children: "Male" }),
            /* @__PURE__ */ e("option", { value: "Other", children: "Other" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "City / Address" }),
          /* @__PURE__ */ e("input", { value: R.address, onChange: (E) => q({ ...R, address: E.target.value }), className: "dn12-input" })
        ] })
      ] }),
      /* @__PURE__ */ t("button", { type: "submit", disabled: h, className: "dn12-btn dn12-btn-primary", children: [
        /* @__PURE__ */ e($e, { className: "w-4 h-4" }),
        /* @__PURE__ */ e("span", { children: h ? "Registering..." : "Register Patient & Issue MRN" })
      ] })
    ] }),
    u === "billing" && /* @__PURE__ */ t("div", { className: "dn12-row-equal", children: [
      /* @__PURE__ */ t("form", { onSubmit: le, className: "dn12-card", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
        /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: "Collect OPD / Consultation Fee" }),
        /* @__PURE__ */ t("div", { style: { fontSize: 13 }, children: [
          "Selected Patient: ",
          /* @__PURE__ */ e("strong", { children: ee ? `${ee.name} (#${ee.code || "—"})` : "Select a patient first" })
        ] }),
        /* @__PURE__ */ e("input", { value: te, onChange: (E) => X(E.target.value), placeholder: "Service (e.g. OPD Consultation)", className: "dn12-input" }),
        o.length > 0 && /* @__PURE__ */ t("select", { onChange: (E) => {
          const Z = o.find((he) => he.id === E.target.value);
          Z && (X(Z.name), se(String(Z.defaultFee || Z.price || 1500)));
        }, className: "dn12-select", children: [
          /* @__PURE__ */ e("option", { value: "", children: "-- Choose from Clinic Service Catalog --" }),
          o.map((E) => /* @__PURE__ */ t("option", { value: E.id, children: [
            E.name,
            " (",
            ye(E.defaultFee || E.price || 0),
            ")"
          ] }, E.id))
        ] }),
        /* @__PURE__ */ e("input", { type: "number", min: "0", value: w, onChange: (E) => se(E.target.value), placeholder: "Amount (PKR)", className: "dn12-input" }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: h || !ee, className: "dn12-btn dn12-btn-primary", children: h ? "Processing..." : `Collect ${ye(w)} & Print Token` })
      ] }),
      /* @__PURE__ */ t("div", { className: "dn12-card", children: [
        /* @__PURE__ */ e("h3", { style: { margin: "0 0 10px 0", fontSize: 15, fontWeight: 700 }, children: "Recent OPD Receipts" }),
        (A || []).slice(0, 12).map((E) => /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border-soft)", fontSize: 12.5 }, children: [
          /* @__PURE__ */ t("span", { children: [
            /* @__PURE__ */ e("strong", { children: E.invoiceNumber || E.id }),
            " · ",
            E.patientName || E.customerName || "Patient"
          ] }),
          /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ e("strong", { children: ye(E.netTotal || 0) }),
            x && /* @__PURE__ */ e("button", { type: "button", onClick: () => x(E), className: "dn12-btn dn12-btn-sm", children: /* @__PURE__ */ e(Bt, { className: "w-3.5 h-3.5" }) })
          ] })
        ] }, E.id))
      ] })
    ] }),
    u === "help" && /* @__PURE__ */ t("div", { className: "dn12-card", style: { maxWidth: 680 }, children: [
      /* @__PURE__ */ e("h3", { style: { margin: "0 0 8px 0", fontSize: 16, fontWeight: 700 }, children: "Reception Front-Desk Guide" }),
      /* @__PURE__ */ t("p", { style: { fontSize: 13, color: "var(--ink-2)", lineHeight: 1.6 }, children: [
        "Use ",
        /* @__PURE__ */ e("strong", { children: "Reception desk" }),
        " to verify arrivals, issue tokens, and collect OPD fees. For clinical treatment plans, diagnosis notes, or doctor schedules, contact your Clinic Admin (restricted by role-based access control)."
      ] })
    ] })
  ] });
  if (Q) return d;
  const z = v[0].items.find((E) => E.id === u);
  return /* @__PURE__ */ t(
    st,
    {
      themeClass: "dn12-theme-clinic",
      isStaffShell: !0,
      brandTitle: a?.name || "Clinic HMS",
      brandSub: "Reception Desk",
      brandMark: "CL",
      navGroups: v,
      activeNav: u,
      onSelectNav: _,
      breadcrumbRoot: "Clinic Management",
      activeNavLabel: z?.label || "Reception desk",
      roleLabel: "Staff / Receptionist",
      currentUser: n,
      tenant: a,
      activeRole: s,
      canViewClinicAdmin: l,
      canViewSuperAdmin: c,
      onSwitchRole: i,
      isOnline: I,
      offlineQueueCount: p,
      onSyncOffline: C,
      onOpenProfileModal: g,
      onOpenInstallModal: F,
      onLogout: k,
      theme: H,
      onToggleTheme: D,
      quickSearchItems: v[0].items.map((E) => ({ label: E.label, group: "Reception", onRun: () => _(E.id) })),
      children: [
        /* @__PURE__ */ e("div", { className: "dn12-page-head", children: /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { className: "dn12-page-title", children: z?.label || "Reception desk" }),
          /* @__PURE__ */ e("p", { className: "dn12-page-sub", children: "Patient check-in, MRN registration, OPD token queue, and billing collection." })
        ] }) }),
        d
      ]
    }
  );
}
function Sr(a) {
  const { tenant: n, activeRole: s } = a, l = Ft(n);
  return String(s || "STAFF").toUpperCase() === "STAFF" ? l === "RESTAURANT" ? /* @__PURE__ */ e(fa, { ...a }) : l === "PHARMACY" ? /* @__PURE__ */ e(ai, { ...a }) : l === "CLINIC_HMS" ? /* @__PURE__ */ e(wr, { ...a }) : /* @__PURE__ */ e(ti, { ...a }) : l === "RESTAURANT" ? /* @__PURE__ */ e(vr, { ...a }) : l === "PHARMACY" ? /* @__PURE__ */ e(Nr, { ...a }) : l === "CLINIC_HMS" ? /* @__PURE__ */ e(kr, { ...a }) : /* @__PURE__ */ e(xr, { ...a });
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
  isAdminRoute: c = !1
}) {
  const [i, m] = r(() => {
    try {
      return new URLSearchParams(window.location.search).get("mode") === "register" ? "REGISTER" : "LOGIN";
    } catch {
      return "LOGIN";
    }
  }), [b, o] = r(""), [A, y] = r(""), [M, f] = r(!1), [N, x] = r(""), [I, p] = r(!1), [C, g] = r(() => {
    let T = "Retail Mart / General Store";
    try {
      const G = (new URLSearchParams(window.location.search).get("sector") || localStorage.getItem("digitalsnova_active_sector") || "").toUpperCase();
      G.includes("REST") ? T = "Restaurants, Cafes & Food Outlets" : G.includes("PHARM") ? T = "Pharmacy & Medical Store" : G.includes("CLIN") && (T = "Clinic / Hospital");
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
      businessType: T
    };
  }), [F, k] = r(null), [H, D] = r(!1), [Q, u] = r(null), [_, O] = r("REQUEST"), [re, K] = r(""), [U, R] = r(""), [q, w] = r(""), [se, te] = r("");
  Se(() => {
    try {
      const G = new URLSearchParams(window.location.search).get("verify_email");
      if (!G) return;
      fetch(`/api/sync.php?action=verify_email&token=${encodeURIComponent(G)}`).then((ie) => ie.json()).then((ie) => {
        if (ie?.success) {
          u({ ok: !0, msg: `Email verified (${ie.email}). You can sign in to your workspace below.` });
          const ee = new URL(window.location.href);
          ee.searchParams.delete("verify_email"), window.history.replaceState({}, "", ee.toString());
        } else
          u({ ok: !1, msg: ie?.error || "Verification link expired or invalid." });
      }).catch(() => {
      });
    } catch {
    }
  }, []);
  const X = async (T) => {
    T.preventDefault(), x(""), p(!0);
    try {
      await a(b, A);
    } catch (G) {
      x(G?.message || "Unable to sign in. Check username and password.");
    } finally {
      p(!1);
    }
  }, h = async (T) => {
    T.preventDefault(), x(""), p(!0);
    try {
      const G = (C.clinicName || "store").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 22) || "store", ie = {
        ...C,
        subdomain: G,
        adminUsername: C.adminUsername.trim() || `admin.${G}`
      }, ee = await n(ie);
      k({
        store: C.clinicName,
        username: ee?.user?.username || ie.adminUsername,
        email: C.email,
        subdomain: ee?.tenant?.subdomain || G,
        message: ee?.message || "Workspace provisioned!"
      });
    } catch (G) {
      x(G?.message || "Registration failed.");
    } finally {
      p(!1);
    }
  }, j = async () => {
    if (!(!F?.email && !F?.subdomain)) {
      D(!0);
      try {
        await fetch("/api/sync.php?action=resend_verification", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: F.email, subdomain: F.subdomain })
        }), u({ ok: !0, msg: `Verification email re-sent to ${F.email}.` });
      } catch {
      }
      D(!1);
    }
  }, ne = async (T) => {
    T.preventDefault(), x(""), p(!0);
    try {
      const G = await fetch("/api/sync.php?action=forgot_password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: re.trim() })
      }), ie = await G.json();
      !G.ok || ie?.success === !1 ? (s && await s({ username: re.trim() }), te("If your account matches, a recovery request or 6-digit code was sent.")) : (te(ie?.message || "6-digit verification code sent."), O("VERIFY"));
    } catch {
      x("Could not request recovery code.");
    } finally {
      p(!1);
    }
  }, P = async (T) => {
    T.preventDefault(), x(""), p(!0);
    try {
      const G = await fetch("/api/sync.php?action=verify_recovery_otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: re.trim(), otp: U.trim(), newPassword: q })
      }), ie = await G.json();
      if (!G.ok || !ie?.success) throw new Error(ie?.error || "Invalid or expired code.");
      m("LOGIN"), O("REQUEST"), u({ ok: !0, msg: "Password updated cleanly. Sign in with your new password." });
    } catch (G) {
      x(G?.message || "Verification failed.");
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
          /* @__PURE__ */ e("div", { style: { fontSize: 11.5, color: "#64748b" }, children: c ? "Platform Owner & Super Admin" : "Multi-Tenant POS & HMS Portal" })
        ] })
      ] }),
      l && /* @__PURE__ */ t("button", { type: "button", onClick: l, className: "dn12-btn dn12-btn-sm", children: [
        /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5" }),
        /* @__PURE__ */ e("span", { children: "Install App" })
      ] })
    ] }),
    Q && /* @__PURE__ */ e("div", { className: "dn12-alert dn12-alert-info", style: { padding: "11px 14px", borderColor: Q.ok ? "#86efac" : "#fecaca", background: Q.ok ? "#f0fdf4" : "#fef2f2", color: Q.ok ? "#166534" : "#991b1b" }, children: /* @__PURE__ */ e("span", { style: { fontSize: 13, fontWeight: 600 }, children: Q.msg }) }),
    /* @__PURE__ */ t("div", { className: "dn12-card", style: { padding: 26 }, children: [
      i !== "FORGOT" && /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, padding: 4, borderRadius: 10, background: "#f1f5f9", marginBottom: 20 }, children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => {
              m("LOGIN"), x("");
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
              m("REGISTER"), x(""), k(null);
            },
            className: "dn12-btn dn12-btn-sm",
            style: { border: "none", background: i === "REGISTER" ? "#ffffff" : "transparent", color: i === "REGISTER" ? "#111b2e" : "#64748b", boxShadow: i === "REGISTER" ? "0 1px 3px rgba(15,23,42,0.08)" : "none" },
            children: "Create Business Account"
          }
        )
      ] }),
      N && /* @__PURE__ */ t("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 9, background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b", fontSize: 12.5, fontWeight: 600, marginBottom: 14 }, children: [
        /* @__PURE__ */ e(Na, { className: "w-4 h-4 shrink-0" }),
        /* @__PURE__ */ e("span", { children: N })
      ] }),
      i === "LOGIN" && /* @__PURE__ */ t("form", { onSubmit: X, style: { display: "flex", flexDirection: "column", gap: 13 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { style: { margin: 0, fontSize: 20, fontWeight: 700, color: "#111b2e" }, children: c ? "Super Admin Sign In" : "Sign in to your workspace" }),
          /* @__PURE__ */ e("p", { style: { margin: "4px 0 0 0", fontSize: 12.5, color: "#64748b" }, children: "Enter your store username, staff username (e.g. cash.mystore), phone, or email." })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 5 }, children: "Username, Email, or Phone" }),
          /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
            /* @__PURE__ */ e(Li, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "#64748b" } }),
            /* @__PURE__ */ e("input", { required: !0, value: b, onChange: (T) => o(T.target.value), placeholder: "e.g. admin.mystore", className: "dn12-input", style: { paddingLeft: 34 } })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 5 }, children: "Password" }),
          /* @__PURE__ */ t("div", { style: { position: "relative" }, children: [
            /* @__PURE__ */ e(zt, { className: "w-4 h-4", style: { position: "absolute", left: 11, top: 10, color: "#64748b" } }),
            /* @__PURE__ */ e("input", { required: !0, type: M ? "text" : "password", value: A, onChange: (T) => y(T.target.value), placeholder: "Enter password", className: "dn12-input", style: { paddingLeft: 34, paddingRight: 36 } }),
            /* @__PURE__ */ e("button", { type: "button", onClick: () => f((T) => !T), style: { position: "absolute", right: 8, top: 7, background: "none", border: "none", cursor: "pointer", color: "#64748b" }, children: M ? /* @__PURE__ */ e(Si, { className: "w-4 h-4" }) : /* @__PURE__ */ e(Sa, { className: "w-4 h-4" }) })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: I, className: "dn12-btn dn12-btn-primary", style: { height: 42, fontSize: 14, marginTop: 4 }, children: I ? "Signing in..." : "Sign In" }),
        /* @__PURE__ */ t("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, paddingTop: 4 }, children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            m("FORGOT"), x("");
          }, style: { background: "none", border: "none", padding: 0, color: "#435ac2", fontWeight: 600, cursor: "pointer" }, children: "Forgot password?" }),
          /* @__PURE__ */ e("a", { href: "https://digitalsnova.com/contact/", style: { color: "#64748b", textDecoration: "none" }, children: "Support: 0349-2116670" })
        ] })
      ] }),
      i === "REGISTER" && !F && /* @__PURE__ */ t("form", { onSubmit: h, style: { display: "flex", flexDirection: "column", gap: 13 }, children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h1", { style: { margin: 0, fontSize: 20, fontWeight: 700, color: "#111b2e" }, children: "Start your 3-Day Free Cloud POS Trial" }),
          /* @__PURE__ */ e("p", { style: { margin: "4px 0 0 0", fontSize: 12.5, color: "#64748b" }, children: "Select your software suite and receive instant access + email verification." })
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: 8 }, children: Cr.map((T) => /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => g({ ...C, businessType: T.id }),
            className: `dn12-table-tile ${C.businessType === T.id ? "dn12-table-active" : ""}`,
            style: { padding: 10 },
            children: [
              /* @__PURE__ */ e("div", { style: { fontWeight: 700, fontSize: 12.5, color: "#111b2e" }, children: T.label }),
              /* @__PURE__ */ e("div", { style: { fontSize: 11, color: "#64748b", marginTop: 2 }, children: T.sub }),
              /* @__PURE__ */ e("div", { style: { fontSize: 11, fontWeight: 700, color: "#435ac2", marginTop: 5 }, children: T.fee })
            ]
          },
          T.id
        )) }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Business Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: C.clinicName, onChange: (T) => g({ ...C, clinicName: T.target.value }), placeholder: "e.g. Crescent Mart", className: "dn12-input" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Owner Full Name *" }),
            /* @__PURE__ */ e("input", { required: !0, value: C.adminName, onChange: (T) => g({ ...C, adminName: T.target.value }), placeholder: "Your name", className: "dn12-input" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Email Address *" }),
            /* @__PURE__ */ e("input", { required: !0, type: "email", value: C.email, onChange: (T) => g({ ...C, email: T.target.value }), placeholder: "owner@business.com", className: "dn12-input" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Phone / WhatsApp *" }),
            /* @__PURE__ */ e("input", { required: !0, value: C.phone, onChange: (T) => g({ ...C, phone: T.target.value }), placeholder: "0300-0000000", className: "dn12-input" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Preferred Username (optional)" }),
            /* @__PURE__ */ e("input", { value: C.adminUsername, onChange: (T) => g({ ...C, adminUsername: T.target.value }), placeholder: "Auto-generated if blank", className: "dn12-input" })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Password *" }),
            /* @__PURE__ */ e("input", { required: !0, type: "password", value: C.adminPassword, onChange: (T) => g({ ...C, adminPassword: T.target.value }), placeholder: "Min 6 characters", className: "dn12-input" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Plan" }),
            /* @__PURE__ */ t("select", { value: C.planType, onChange: (T) => g({ ...C, planType: T.target.value }), className: "dn12-select", children: [
              /* @__PURE__ */ e("option", { value: "TRIAL_3_DAYS", children: "3-Day Free Trial" }),
              /* @__PURE__ */ e("option", { value: "MONTHLY", children: "Monthly Standard" }),
              /* @__PURE__ */ e("option", { value: "YEARLY", children: "Annual License" }),
              /* @__PURE__ */ e("option", { value: "3_YEARS", children: "3-Year Enterprise" })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { style: { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 }, children: "Activation Key (if any)" }),
            /* @__PURE__ */ e("input", { value: C.activationKey, onChange: (T) => g({ ...C, activationKey: T.target.value }), placeholder: "Optional license key", className: "dn12-input" })
          ] })
        ] }),
        /* @__PURE__ */ e("button", { type: "submit", disabled: I, className: "dn12-btn dn12-btn-primary", style: { height: 42, fontSize: 14 }, children: I ? "Provisioning Workspace..." : "Create My Business Portal" })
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
            o(F.username), m("LOGIN");
          }, className: "dn12-btn dn12-btn-primary", style: { flex: 1 }, children: "Continue to Sign In" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: j, disabled: H, className: "dn12-btn", children: H ? "Sending..." : "Resend Email" })
        ] })
      ] }),
      i === "FORGOT" && /* @__PURE__ */ t("div", { style: { display: "flex", flexDirection: "column", gap: 13 }, children: [
        /* @__PURE__ */ t("button", { type: "button", onClick: () => m("LOGIN"), style: { display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: "none", padding: 0, color: "#435ac2", fontWeight: 600, fontSize: 12.5, cursor: "pointer", width: "fit-content" }, children: [
          /* @__PURE__ */ e(yi, { className: "w-3.5 h-3.5" }),
          " Back to Sign In"
        ] }),
        /* @__PURE__ */ e("h2", { style: { margin: 0, fontSize: 18, fontWeight: 700 }, children: "Recover Password" }),
        se && /* @__PURE__ */ e("div", { className: "dn12-pill dn12-pill-accent", style: { padding: "8px 12px", borderRadius: 8 }, children: se }),
        _ === "REQUEST" ? /* @__PURE__ */ t("form", { onSubmit: ne, style: { display: "flex", flexDirection: "column", gap: 11 }, children: [
          /* @__PURE__ */ e("input", { required: !0, value: re, onChange: (T) => K(T.target.value), placeholder: "Registered username, store ID, or email", className: "dn12-input" }),
          /* @__PURE__ */ e("button", { type: "submit", disabled: I, className: "dn12-btn dn12-btn-primary", children: I ? "Sending..." : "Send 6-Digit Recovery Code" })
        ] }) : /* @__PURE__ */ t("form", { onSubmit: P, style: { display: "flex", flexDirection: "column", gap: 11 }, children: [
          /* @__PURE__ */ e("input", { required: !0, value: U, onChange: (T) => R(T.target.value), placeholder: "6-digit verification code", className: "dn12-input" }),
          /* @__PURE__ */ e("input", { required: !0, type: "password", value: q, onChange: (T) => w(T.target.value), placeholder: "New password", className: "dn12-input" }),
          /* @__PURE__ */ e("button", { type: "submit", disabled: I, className: "dn12-btn dn12-btn-primary", children: I ? "Updating..." : "Reset Password" })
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
  getBreadcrumbForPage: Ta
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
  Ta as getBreadcrumbForPage,
  Rt as resolveLegacyNavigationEvent,
  qt as resolveSuperAdminPath
};
