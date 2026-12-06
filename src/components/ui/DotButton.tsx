"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type DotButtonVariant = "default" | "light" | "outline";
type DotButtonSize = "md" | "sm" | "sq";

export interface DotButtonProps {
  children: ReactNode;
  variant?: DotButtonVariant;
  size?: DotButtonSize;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
}

const hash2 = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const rnd = (a: number, b: number) => hash2(a * 1.37 + 11.1, b * 2.11 + 3.7);
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export const DotButton = ({
  children,
  variant = "default",
  size = "md",
  to,
  href,
  onClick,
  type = "button",
  className,
  ariaLabel,
}: DotButtonProps) => {
  const btnRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const cv = canvasRef.current;
    if (!btn || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pitch = size === "sm" ? 5 : 6;
    const diag = size === "sq";

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let gx = 0;
    let gy = 0;
    let hover = 0;
    let tgt = 0;
    let dirty = true;
    let rafId = 0;

    const layout = () => {
      const cw = cv.clientWidth;
      const ch = cv.clientHeight;
      if (!cw || !ch) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = cw * dpr;
      cv.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      w = cw;
      h = ch;
      cols = Math.floor(cw / pitch);
      rows = Math.floor(ch / pitch);
      gx = (cw - cols * pitch) / 2;
      gy = (ch - rows * pitch) / 2;
      dirty = true;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(btn).color;
      const R = pitch * 0.46;
      for (let r = 0; r < rows; r++) {
        for (let k = 0; k < cols; k++) {
          const t = diag
            ? ((k + 0.5) / cols + (rows - r - 0.5) / rows) / 2
            : (k + 0.5) / cols;
          const level = t * 1.15 - 0.08 + hover * 0.95;
          const v = clamp((level - rnd(k, r) * 0.85) * 3.2);
          const rad = R * v;
          if (rad < 0.3) continue;
          ctx.beginPath();
          ctx.arc(gx + (k + 0.5) * pitch, gy + (r + 0.5) * pitch, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      if (Math.abs(tgt - hover) > 0.002) {
        hover += (tgt - hover) * (reduce ? 1 : 0.16);
        dirty = true;
      }
      if (dirty) {
        draw();
        dirty = false;
      }
      if (Math.abs(tgt - hover) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    layout();
    draw();

    const onEnter = () => {
      tgt = 1;
      wake();
    };
    const onLeave = () => {
      tgt = 0;
      wake();
      btn.style.setProperty("--mx", "0px");
      btn.style.setProperty("--my", "0px");
    };
    const onMove = (e: PointerEvent) => {
      if (reduce || diag || e.pointerType === "touch") return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--mx", ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + "px");
      btn.style.setProperty("--my", ((e.clientY - r.top - r.height / 2) * 0.22).toFixed(1) + "px");
    };

    const onResize = () => {
      layout();
      wake();
    };

    btn.addEventListener("mouseenter", onEnter);
    btn.addEventListener("mouseleave", onLeave);
    btn.addEventListener("focus", onEnter);
    btn.addEventListener("blur", onLeave);
    btn.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    return () => {
      btn.removeEventListener("mouseenter", onEnter);
      btn.removeEventListener("mouseleave", onLeave);
      btn.removeEventListener("focus", onEnter);
      btn.removeEventListener("blur", onLeave);
      btn.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [size]);

  const baseClasses = cn(
    "relative inline-flex items-stretch font-sans border-0 cursor-pointer no-underline rounded-[4px] overflow-hidden",
    "text-[13px] font-extrabold tracking-[0.14em] uppercase",
    "transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
    "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#262626] focus-visible:outline-offset-[3px]",
    "active:[transform:translate(var(--mx,0px),calc(var(--my,0px)+2px))]",
    "[transform:translate(var(--mx,0px),var(--my,0px))]",
    variant === "default" && "bg-[#262626] text-[#fff7ed]",
    variant === "light" && "bg-[#fff7ed] text-[#262626] border-2 border-[#0D0D0D]",
    variant === "outline" && "bg-transparent text-[#262626] shadow-[inset_0_0_0_2px_#262626]",
    size === "sq" && "w-[52px] h-[52px] justify-center items-center",
    className
  );

  const inner =
    size === "sq" ? (
      <>
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full block" />
        <span className="relative text-[18px] tracking-normal">{children}</span>
      </>
    ) : (
      <>
        <span
          className={cn(
            "flex items-center whitespace-nowrap",
            size === "sm" ? "px-4 py-2.5 text-[12px]" : "px-[22px] py-4"
          )}
        >
          {children}
        </span>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn("block h-auto self-stretch flex-none", size === "sm" ? "w-[44px]" : "w-[68px]")}
        />
      </>
    );

  if (to) {
    return (
      <Link ref={btnRef as any} to={to} className={baseClasses} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={btnRef as any} href={href} className={baseClasses} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={btnRef as any}
      type={type}
      onClick={onClick}
      className={baseClasses}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
};
