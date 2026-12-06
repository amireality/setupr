"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import { buildHairlineTokens } from "@/components/ui/hairline";
import { cn } from "@/lib/utils";

/**
 * Custom Hairline isometric figure adopted from Setupr's 3-tile geometric mark
 * (`setupr-icon.svg`), built with rounded prisms, pointer-responsive 700ms lift
 * curves, static rest-pose hit testing, and zero interior text rules.
 */

type Vec2 = [number, number];
type Sample = { u: number; v: number; nu: number; nv: number };

const RAW_BLOCKS = [
  { id: 1, name: "unit 01 · core", cx: 130, cy: 47, deg: -51.05, restZ: 10 },
  { id: 2, name: "unit 02 · stack", cx: 78, cy: 127, deg: -13.46, restZ: 18 },
  { id: 3, name: "unit 03 · edge", cx: 36, cy: 44, deg: -2.64, restZ: 6 },
];

const SIDE = 60;
const HALF = SIDE / 2;
const RAD = 10;
const INSET = 1.6;
const TK = 14;
const DROP = 4;
const LIFT_MS = 700;

const rad = (deg: number) => (deg * Math.PI) / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

const poly = (pts: readonly Vec2[]) =>
  "M" + pts.map((p) => r2(p[0]) + " " + r2(p[1])).join("L") + "Z";
const openPath = (pts: readonly Vec2[]) =>
  pts.length < 2 ? "" : "M" + pts.map((p) => r2(p[0]) + " " + r2(p[1])).join("L");
const seg = (a: Vec2, b: Vec2) => `M${r2(a[0])} ${r2(a[1])}L${r2(b[0])} ${r2(b[1])}`;

function rrect(u0: number, v0: number, u1: number, v1: number, r: number, n = 6): Sample[] {
  const cr = Math.max(0, Math.min(r, (u1 - u0) / 2, (v1 - v0) / 2));
  const out: Sample[] = [];
  const corners: [number, number, number][] = [
    [u1 - cr, v1 - cr, 0],
    [u0 + cr, v1 - cr, 90],
    [u0 + cr, v0 + cr, 180],
    [u1 - cr, v0 + cr, 270],
  ];
  for (const [cu, cv, a0] of corners) {
    for (let k = 0; k <= n; k++) {
      const a = rad(a0 + (90 * k) / n);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      out.push({ u: cu + cr * ca, v: cv + cr * sa, nu: ca, nv: sa });
    }
  }
  return out;
}

function hull(pts: Vec2[]): Vec2[] {
  const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Vec2, a: Vec2, b: Vec2) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Vec2[] = [];
  for (const p of s) {
    while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop();
    lo.push(p);
  }
  const hi: Vec2[] = [];
  for (let i = s.length - 1; i >= 0; i--) {
    const p = s[i];
    while (hi.length >= 2 && cross(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop();
    hi.push(p);
  }
  lo.pop();
  hi.pop();
  return lo.concat(hi);
}

function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const S = (a: number, b: number, t: number) =>
    (((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t + 3 * a) * t;
  const D = (a: number, b: number, t: number) =>
    (3 * (1 - 3 * b + 3 * a) * t + 2 * (3 * b - 6 * a)) * t + 3 * a;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const e = S(x1, x2, t) - x;
      const d = D(x1, x2, t);
      if (Math.abs(e) < 1e-4 || Math.abs(d) < 1e-5) break;
      t = clamp(t - e / d, 0, 1);
    }
    return S(y1, y2, t);
  };
}

const EASE_LIFT = cubicBezier(0.32, 0.72, 0, 1);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface SetuprBlocksProps {
  className?: string;
  intensity?: number;
  play?: boolean;
  plateColor?: string;
  highlightColor?: string;
  onRead?: (text: string) => void;
  style?: CSSProperties;
}

export const SetuprBlocks = ({
  className,
  intensity = 0.65,
  play = true,
  plateColor = "#B8C8A8",
  highlightColor = "#E96900",
  onRead,
  style,
}: SetuprBlocksProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const readRef = useRef(onRead);
  readRef.current = onRead;

  const liftSpan = 8 + intensity * 26;

  useIsoLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const doc = el.ownerDocument;
    if (!doc.querySelector("style[data-setupr-hairline]")) {
      const styleEl = doc.createElement("style");
      styleEl.setAttribute("data-setupr-hairline", "");
      styleEl.textContent = [
        ':where([data-hairline="setupr-blocks"]>svg){position:absolute;inset:0;width:100%;height:100%;display:block}',
        ':where([data-hairline="setupr-blocks"]>svg) :where(path,polygon,ellipse,line){fill:var(--hairline-plate,#FFFFFF);stroke:var(--hairline-mid,#6E6C65);stroke-width:var(--hairline-stroke,1.15);vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round;transition:stroke 260ms cubic-bezier(0.5,0,0.1,1)}',
        ':where([data-hairline="setupr-blocks"]>svg) :where(.nf){fill:none}',
        ':where([data-hairline="setupr-blocks"]>svg) :where(.sil){stroke:var(--hairline-edge,#0D0D0D)}',
        ':where([data-hairline="setupr-blocks"]>svg) :where(.hi){stroke:var(--hairline-hi,#E96900)}',
        ':where([data-hairline="setupr-blocks"]>svg) :where(.lo){stroke:var(--hairline-lo,#D4D2C9)}',
        ':where([data-hairline="setupr-blocks"]>svg) :where(.dash){stroke-dasharray:1 3}',
        ':where([data-hairline="setupr-blocks"]>svg) :where(.dot){stroke:none;fill:var(--hairline-hi,#E96900);transition:fill 260ms cubic-bezier(0.5,0,0.1,1)}',
        ':where([data-hairline="setupr-blocks"]>svg) :where(.dot.off){fill:var(--hairline-lo,#D4D2C9)}',
      ].join("");
      (doc.head ?? doc.documentElement).appendChild(styleEl);
    }

    const NS = "http://www.w3.org/2000/svg";
    const mk = <K extends keyof SVGElementTagNameMap>(
      tag: K,
      attrs?: Record<string, string | number>,
      parent?: Element
    ) => {
      const node = document.createElementNS(NS, tag);
      if (attrs) {
        for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      }
      if (parent) parent.appendChild(node);
      return node;
    };

    const az = rad(45);
    const k = 0.5;
    const S = 1.38;
    const cosAz = Math.cos(az);
    const sinAz = Math.sin(az);
    const zf = Math.sqrt(1 - k * k);

    const rawProj = (x: number, y: number, z: number, ox = 0, oy = 0): Vec2 => {
      const X = x * cosAz - y * sinAz;
      const Y = x * sinAz + y * cosAz;
      return [ox + S * X, oy + S * (Y * k - z * zf)];
    };

    const toWorld = (sx: number, sy: number): Vec2 => {
      const dx = (sx - 82) * 0.88;
      const dy = (sy - 86) * 0.88;
      return [(dx + dy) * 0.70710678, (dy - dx) * 0.70710678];
    };

    const rotRing = (ring: Sample[], ux: number, uy: number, deg: number): Sample[] => {
      const th = rad(deg);
      const c = Math.cos(th);
      const s = Math.sin(th);
      return ring.map((q) => ({
        u: ux + q.u * c - q.v * s,
        v: uy + q.u * s + q.v * c,
        nu: q.nu * c - q.nv * s,
        nv: q.nu * s + q.nv * c,
      }));
    };

    const base = rrect(-HALF, -HALF, HALF, HALF, RAD, 6);
    const innerBase = rrect(-HALF + INSET, -HALF + INSET, HALF - INSET, HALF - INSET, RAD - INSET, 6);

    const specs = RAW_BLOCKS.map((b) => {
      const [ux, uy] = toWorld(b.cx, b.cy);
      const rot = -b.deg - 45;
      return {
        ...b,
        ux,
        uy,
        ring: rotRing(base, ux, uy, rot),
        inner: rotRing(innerBase, ux, uy, rot),
        pin: rotRing([{ u: -HALF + 11, v: -HALF + 11, nu: 0, nv: 0 }], ux, uy, rot)[0],
      };
    }).sort((a, b) => a.ux + a.uy - (b.ux + b.uy));

    const us = specs.map((s) => s.ux);
    const vs = specs.map((s) => s.uy);
    const bx0 = Math.min(...us) - 42;
    const bx1 = Math.max(...us) + 42;
    const by0 = Math.min(...vs) - 42;
    const by1 = Math.max(...vs) + 42;
    const pr = rrect(bx0, by0, bx1, by1, 10, 6);
    const pi = rrect(bx0 + 2, by0 + 2, bx1 - 2, by1 - 2, 8, 6);

    const boundsPts: [number, number, number][] = [
      [bx0, by0, -5],
      [bx1, by1, -5],
      [bx1, by0, 0],
      [bx0, by1, 0],
      [bx0, by0, 56],
      [bx1, by1, 56],
    ];
    let minX = 1e9,
      maxX = -1e9,
      minY = 1e9,
      maxY = -1e9;
    for (const pt of boundsPts) {
      const q = rawProj(pt[0], pt[1], pt[2]);
      minX = Math.min(minX, q[0]);
      maxX = Math.max(maxX, q[0]);
      minY = Math.min(minY, q[1]);
      maxY = Math.max(maxY, q[1]);
    }
    const ox = 200 - (minX + maxX) / 2;
    const oy = 160 - (minY + maxY) / 2;
    const P = (x: number, y: number, z: number): Vec2 => rawProj(x, y, z, ox, oy);
    const cxView = cosAz * 0 + sinAz * 1;
    const cyView = -sinAz * 0 + cosAz * 1;
    const front = (q: Sample) => q.nu * cxView + q.nv * cyView > 0;

    const runFront = (ring: Sample[]): Sample[] => {
      const n = ring.length;
      let start = -1;
      for (let i = 0; i < n; i++) {
        if (!front(ring[i])) {
          start = i;
          break;
        }
      }
      if (start < 0) return ring.slice();
      const out: Sample[] = [];
      for (let kIdx = 1; kIdx <= n; kIdx++) {
        const cur = ring[(start + kIdx) % n];
        if (front(cur)) out.push(cur);
      }
      return out;
    };

    const prism = (ring: Sample[], inner: Sample[], z0: number, z1: number) => ({
      sil: poly(hull(ring.map((q) => P(q.u, q.v, z0)).concat(ring.map((q) => P(q.u, q.v, z1))))),
      crease: openPath(runFront(inner).map((q) => P(q.u, q.v, z1))),
    });

    const svg = mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, el);
    const g = mk("g", {}, svg);

    const baseGroup = mk("g", {}, g);
    const basePaths = prism(pr, pi, -5, 0);
    mk("path", { d: basePaths.sil, class: "sil" }, baseGroup);
    mk("path", { d: basePaths.crease, class: "nf lo" }, baseGroup);

    const extremes = (ring: Sample[]) => {
      let left = ring[0],
        right = ring[0],
        near = ring[0];
      let lx = 1e9,
        rx = -1e9,
        ny = -1e9;
      for (const q of ring) {
        const pt = P(q.u, q.v, 0);
        if (pt[0] < lx) {
          lx = pt[0];
          left = q;
        }
        if (pt[0] > rx) {
          rx = pt[0];
          right = q;
        }
        if (pt[1] > ny) {
          ny = pt[1];
          near = q;
        }
      }
      return [left, right, near];
    };

    const items = specs.map((s) => {
      const guides = mk("path", { class: "nf dash" }, g);
      const grp = mk("g", {}, g);
      const sil = mk("path", { class: s.id === 2 ? "sil hi" : "sil" }, grp);
      const cr = mk("path", { class: "nf lo" }, grp);
      const dot = mk(
        "ellipse",
        {
          rx: r2(1.6 * S),
          ry: r2(1.6 * S * k),
          class: s.id === 2 ? "dot" : "dot off",
        },
        grp
      );
      return {
        ...s,
        ext: extremes(s.ring),
        guides,
        sil,
        cr,
        dot,
        fromZ: s.restZ,
        toZ: s.restZ,
        t0: 0,
        delay: 0,
        drawn: NaN,
      };
    });

    const hitCenters = items.map((it) => P(it.ux, it.uy, it.restZ + TK * 0.5));
    const pick = (pt: Vec2 | null) => {
      if (!pt) return -1;
      let best = -1;
      let bestD = 46;
      for (let i = 0; i < items.length; i++) {
        const d = Math.hypot(pt[0] - hitCenters[i][0], pt[1] - hitCenters[i][1]);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      return best;
    };

    const valAt = (it: (typeof items)[number], now: number) => {
      const elapsed = now - it.t0 - it.delay;
      if (elapsed <= 0) return it.fromZ;
      if (elapsed >= LIFT_MS) return it.toZ;
      return it.fromZ + (it.toZ - it.fromZ) * EASE_LIFT(elapsed / LIFT_MS);
    };

    const drawItem = (it: (typeof items)[number], zi: number) => {
      if (zi === it.drawn) return;
      it.drawn = zi;
      const pths = prism(it.ring, it.inner, zi, zi + TK);
      it.sil.setAttribute("d", pths.sil);
      it.cr.setAttribute("d", pths.crease);
      const dp = P(it.pin.u, it.pin.v, zi + TK);
      it.dot.setAttribute("cx", String(r2(dp[0])));
      it.dot.setAttribute("cy", String(r2(dp[1])));
      it.guides.setAttribute(
        "d",
        it.ext.map((q) => seg(P(q.u, q.v, 0), P(q.u, q.v, zi))).join("")
      );
    };

    items.forEach((it) => drawItem(it, it.restZ));
    readRef.current?.("rest");

    let rafId = 0;
    let activeIdx = -1;
    let pointerInside = false;

    const tick = () => {
      const now = performance.now();
      let moving = false;
      for (const it of items) {
        const cur = valAt(it, now);
        drawItem(it, cur);
        if (now - it.t0 - it.delay < LIFT_MS) moving = true;
      }
      if (moving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const select = (idx: number) => {
      if (idx === activeIdx) return;
      const now = performance.now();
      const origin = idx >= 0 ? idx : activeIdx;
      activeIdx = idx;
      const litId = idx >= 0 ? items[idx].id : 2;
      items.forEach((it, i) => {
        const current = valAt(it, now);
        it.fromZ = current;
        it.toZ =
          idx < 0
            ? it.restZ
            : i === idx
            ? it.restZ + liftSpan
            : clamp(it.restZ - DROP, 2, 40);
        it.t0 = now;
        it.delay = origin >= 0 ? Math.abs(i - origin) * 45 : 0;
        const isLit = it.id === litId;
        it.sil.classList.toggle("hi", isLit);
        it.dot.setAttribute("class", isLit ? "dot" : "dot off");
      });
      readRef.current?.(idx >= 0 ? items[idx].name : "rest");
      wake();
    };

    const toViewBox = (clientX: number, clientY: number): Vec2 => {
      const r = el.getBoundingClientRect();
      return [((clientX - r.left) / r.width) * 400, ((clientY - r.top) / r.height) * 320];
    };

    const onMove = (e: PointerEvent) => {
      pointerInside = true;
      select(pick(toViewBox(e.clientX, e.clientY)));
    };
    const onLeave = () => {
      pointerInside = false;
      select(-1);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    let tourTimer: number | null = null;
    if (play && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const stops = [0, 1, 2, -1];
      let step = 0;
      tourTimer = window.setInterval(() => {
        if (pointerInside) return;
        select(stops[step % stops.length]);
        step++;
      }, 1500);
    }

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (tourTimer !== null) window.clearInterval(tourTimer);
      if (rafId) cancelAnimationFrame(rafId);
      svg.remove();
    };
  }, [liftSpan, play]);

  const tokens = buildHairlineTokens({ plateColor, highlightColor });

  return (
    <div
      ref={hostRef}
      data-hairline="setupr-blocks"
      role="img"
      aria-label="Three modular isometric blocks adopting Setupr's mark that elevate on pointer hover"
      className={cn("relative w-full select-none", className)}
      style={{ aspectRatio: "5 / 4", ...tokens, ...style }}
    />
  );
};
