"use client";

import { useEffect, useRef } from "react";
import { DotButton } from "@/components/ui/DotButton";

const PILLARS = [
  {
    num: "01",
    title: "Brand identity",
    body: "Logo, palette, typography, and structured assets that establish authority from day one.",
  },
  {
    num: "02",
    title: "Digital presence",
    body: "Production websites, onboarding portals, and fast interfaces that turn traffic into enquiries.",
  },
  {
    num: "03",
    title: "Cloud infrastructure",
    body: "Domains, email authentication, storage, and security configured cleanly and ready to scale.",
  },
  {
    num: "04",
    title: "Business tools",
    body: "CRM routing, billing hooks, and autonomous MCP workflows connected into one system.",
  },
];

const GLYPHS: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  I: ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
  ".": ["00", "00", "00", "00", "00", "11", "11"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

const TEXT = {
  wide: { a: ["FROM INFORMAL", "TO FORMIDABLE."], b: ["BRAND. WEB.", "CLOUD. TOOLS."] },
  portrait: { a: ["FROM", "INFORMAL", "TO", "FORMIDABLE."], b: ["BRAND.", "WEB.", "CLOUD.", "TOOLS."] },
};

const LINE_GAP = 3;
const TIMELINE = {
  copyFade: [0.06, 0.18],
  morph: [0.2, 0.42],
  open: [0.5, 0.94],
  reveal: [0.6, 0.82],
  cards: { start: 0.72, stagger: 0.04, length: 0.12 },
};

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const sm = (t: number) => t * t * (3 - 2 * t);
const vn = (x: number, y: number) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  const u = sm(xf);
  const v = sm(yf);
  return a + (b - a) * u + (c - a) * v * (1 - u) + (d - b) * u * v;
};
const fbm = (x: number, y: number) =>
  vn(x, y) * 0.55 + vn(x * 2.1, y * 2.1) * 0.3 + vn(x * 4.3, y * 4.3) * 0.15;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, v: number) => sm(clamp((v - a) / (b - a)));

const lineWidth = (s: string) =>
  [...s].reduce((w, ch, i) => w + (GLYPHS[ch]?.[0].length ?? 3) + (i ? 1 : 0), 0);
const blockSize = (lines: string[]) => ({
  cols: Math.max(...lines.map(lineWidth)),
  rows: lines.length * 7 + (lines.length - 1) * LINE_GAP,
});

export const DotCloudTransition = () => {
  const trackRef = useRef<HTMLElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    const cv = cvRef.current;
    const sub = subRef.current;
    const reveal = revealRef.current;
    const bar = barRef.current;
    if (!track || !cv || !sub || !reveal || !bar) return;

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let SP = 10;
    let cols = 0;
    let rows = 0;
    let gx = 0;
    let dots: {
      x: number;
      y: number;
      d: number;
      a: number;
      b: number;
      t: number;
      ox: number;
      oy: number;
      j: number;
    }[] = [];
    let lastDrawn = -1;
    let target = 0;
    let cur = 0;
    let rafId = 0;

    const stamp = (lines: string[], centerRow: number) => {
      const m = new Uint8Array(cols * rows);
      const top = Math.round(centerRow - blockSize(lines).rows / 2);
      lines.forEach((line, li) => {
        let c = Math.floor((cols - lineWidth(line)) / 2);
        const r0 = top + li * (7 + LINE_GAP);
        for (const ch of line) {
          const g = GLYPHS[ch];
          if (!g) continue;
          for (let r = 0; r < 7; r++) {
            for (let k = 0; k < g[r].length; k++) {
              if (g[r][k] === "1") {
                const rr = r0 + r;
                const cc = c + k;
                if (rr >= 0 && rr < rows && cc >= 0 && cc < cols) m[rr * cols + cc] = 1;
              }
            }
          }
          c += g[0].length + 1;
        }
      });
      return m;
    };

    const draw = (p: number, force = false) => {
      if (!force && Math.abs(p - lastDrawn) < 0.0003) return;
      lastDrawn = p;

      const s = smooth(TIMELINE.morph[0], TIMELINE.morph[1], p);
      const open = smooth(TIMELINE.open[0], TIMELINE.open[1], p) * 1.5;
      const spread = smooth(TIMELINE.open[0], TIMELINE.open[1], p) * 0.9;
      const R = SP * 0.5;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#fff7ed";
      for (const d of dots) {
        const sj = clamp(s * 1.4 - d.j * 0.4);
        const tv = d.a + (d.b - d.a) * sj;
        let r = tv > 0 ? R * (0.18 + 0.8 * tv) : R * d.d * 0.32;
        if (tv > 0 && tv < 1) r = Math.max(r, R * d.d * 0.32);
        r *= 1 - clamp((open - d.t) / 0.38);
        if (r < 0.4) continue;
        const k = 0.3 + d.t;
        ctx.beginPath();
        ctx.arc(d.x + d.ox * spread * k, d.y + d.oy * spread * k, r, 0, Math.PI * 2);
        ctx.fill();
      }

      const sp = clamp((p - TIMELINE.copyFade[0]) / (TIMELINE.copyFade[1] - TIMELINE.copyFade[0]));
      sub.style.opacity = String(1 - sp);
      sub.style.transform = `translateY(${-sp * 28}px)`;
      sub.style.pointerEvents = sp > 0.5 ? "none" : "auto";

      const rp = clamp((p - TIMELINE.reveal[0]) / (TIMELINE.reveal[1] - TIMELINE.reveal[0]));
      reveal.style.opacity = String(rp);
      reveal.style.pointerEvents = rp < 0.6 ? "none" : "auto";

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const cp = clamp(
          (p - TIMELINE.cards.start - i * TIMELINE.cards.stagger) / TIMELINE.cards.length
        );
        card.style.opacity = String(cp);
        card.style.transform = `translateY(${(1 - cp) * 28}px)`;
      });

      bar.style.height = `${p * 100}%`;
    };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      if (!W || !H) return;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const set = W / H < 1 ? TEXT.portrait : TEXT.wide;
      const A = blockSize(set.a);
      const B = blockSize(set.b);
      SP = clamp(
        Math.floor(Math.min((W * 0.9) / Math.max(A.cols, B.cols), (H * 0.54) / Math.max(A.rows, B.rows))),
        5,
        24
      );
      cols = Math.floor(W / SP);
      rows = Math.floor(H / SP);
      gx = (W - cols * SP) / 2;

      const mA = stamp(set.a, rows * 0.42);
      const mB = stamp(set.b, rows * 0.42);
      const cx = W / 2;
      const cy = H / 2;
      const maxD = Math.hypot(cx, cy);
      dots = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = gx + (c + 0.5) * SP;
          const y = (r + 0.5) * SP;
          const a = mA[r * cols + c];
          const b = mB[r * cols + c];
          const dx = (x - cx) / (W * 0.62);
          const dy = (y - cy) / (H * 0.58);
          const d = clamp(1.15 - Math.hypot(dx, dy) * 1.05 + (fbm(x * 0.006, y * 0.006) - 0.5) * 1.1);
          if (d < 0.08 && !a && !b) continue;
          const dd = Math.hypot(x - cx, y - cy) / maxD;
          dots.push({
            x,
            y,
            d,
            a,
            b,
            t: dd * 0.75 + (hash(c * 0.31, r * 0.17) - 0.5) * 0.22,
            ox: x - cx,
            oy: y - cy,
            j: hash(c * 0.7, r * 0.9),
          });
        }
      }
      draw(cur, true);
    };

    const readScroll = () => {
      const r = track.getBoundingClientRect();
      const denom = Math.max(1, track.offsetHeight - window.innerHeight);
      target = clamp(-r.top / denom);
    };

    const tick = () => {
      cur += (target - cur) * (reduce ? 1 : 0.12);
      if (Math.abs(target - cur) < 0.0002) cur = target;
      draw(cur);
      rafId = requestAnimationFrame(tick);
    };

    readScroll();
    cur = target;
    build();
    rafId = requestAnimationFrame(tick);

    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", () => {
      readScroll();
      build();
    });

    return () => {
      window.removeEventListener("scroll", readScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="relative h-[360vh] border-b-2 border-[#0D0D0D] bg-[#e8590c] text-[#431407]"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-[#e8590c]">
        {/* Revealed 4-Pillar Global Platform Layer */}
        <div
          ref={revealRef}
          className="absolute inset-0 flex flex-col justify-center items-center px-6 md:px-12 opacity-0"
        >
          <div className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#fff7ed] mb-3.5">
            What we build
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.05] text-center max-w-[18ch] mb-8 text-[#fff7ed] tracking-tight">
            Everything your business needs to look and run right
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 w-full max-w-[1100px]">
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.num}
                ref={(el) => {
                  cardsRef.current[i] = el;
                }}
                className="bg-[#fff7ed] text-[#431407] border-2 border-[#0D0D0D] rounded-xl p-5 min-h-[150px] opacity-0 shadow-[3px_3px_0_#0D0D0D]"
              >
                <div className="text-xs font-bold tracking-[0.15em] text-[#e8590c] mb-5 font-mono">
                  {pillar.num}
                </div>
                <h3 className="font-display text-lg font-bold mb-1.5 text-[#0D0D0D]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#431407]/85 leading-snug">{pillar.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 justify-center mt-7">
            <DotButton to="/intake" variant="default">
              Start a project
            </DotButton>
            <DotButton to="/services" variant="light">
              Explore services
            </DotButton>
          </div>
        </div>

        {/* Dynamic Dot Cloud & Pixel Typography */}
        <canvas
          ref={cvRef}
          role="img"
          aria-label="From informal to formidable. Brand, web, cloud, tools."
          className="absolute inset-0 w-full h-full block pointer-events-none"
        />

        {/* Foreground Global Positioning Copy */}
        <div
          ref={subRef}
          className="absolute left-0 right-0 bottom-[13vh] text-center px-6"
        >
          <div className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#431407] mb-2.5">
            Global Business &amp; Technology Platform
          </div>
          <p className="text-sm sm:text-base md:text-lg font-semibold max-w-[48ch] mx-auto text-[#431407]">
            Brand, web, cloud, and tools for founders worldwide ready to build with structure.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-5">
            <DotButton to="/intake" variant="default">
              Start a project
            </DotButton>
            <DotButton to="/services" variant="light">
              See what we build
            </DotButton>
          </div>
        </div>

        {/* Scroll Progress Rail */}
        <div className="hidden sm:block absolute right-6 top-1/2 -translate-y-1/2 w-[3px] h-[120px] bg-[#431407]/25 z-10">
          <b ref={barRef} className="block w-full h-0 bg-[#431407]" />
        </div>
      </div>
    </section>
  );
};

export default DotCloudTransition;
