import { useCallback, useEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useWipeCanvas } from "../../hooks/useWipeCanvs";
// import { useWipeCanvas } from "../hooks/useWipeCanvas";

interface WipeHeroProps {
  /** Muddy car image (same framing/aspect ratio as `cleanSrc`). */
  dirtySrc: string;
  /** Clean car image. */
  cleanSrc: string;
  /** Hero content (headline, nav, badges…) rendered above the images. */
  children?: ReactNode;
  brushRadius?: number;
  hardness?: number;
  revealThreshold?: number;
  onProgress?: (progress: number) => void;
  className?: string;
}

export default function WipeHero({
  dirtySrc,
  cleanSrc,
  children,
  brushRadius = 56,
  hardness = 0.65,
  revealThreshold = 0.9,
  onProgress,
  className = "",
}: WipeHeroProps) {
  const { canvasRef, ready, done, reveal, reset, handlers } = useWipeCanvas({
    dirtySrc,
    cleanSrc,
    brushRadius,
    hardness,
    revealThreshold,
    onProgress,
  });

  /* ----- custom cursor dot that trails the pointer ----- */
  const containerRef = useRef<HTMLElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const tick = useCallback(() => {
    const k = reducedMotion.current ? 1 : 0.32;
    pos.current.x += (target.current.x - pos.current.x) * k;
    pos.current.y += (target.current.y - pos.current.y) * k;
    const dot = dotRef.current;
    if (dot)
      dot.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
    const settled =
      Math.abs(target.current.x - pos.current.x) < 0.1 &&
      Math.abs(target.current.y - pos.current.y) < 0.1;
    rafRef.current = settled ? null : requestAnimationFrame(tick);
  }, []);

  const moveDot = (e: ReactPointerEvent<HTMLElement>) => {
    const dot = dotRef.current;
    const box = containerRef.current?.getBoundingClientRect();
    if (!dot || !box) return;
    if (e.pointerType === "touch") {
      dot.style.opacity = "0";
      return;
    }
    target.current = { x: e.clientX - box.left, y: e.clientY - box.top };
    if (dot.style.opacity !== "1") {
      pos.current = { ...target.current }; // snap on entry so it doesn't fly in from a corner
      dot.style.opacity = "1";
    }
    if (rafRef.current == null) rafRef.current = requestAnimationFrame(tick);
  };

  const hideDot = () => {
    if (dotRef.current) dotRef.current.style.opacity = "0";
  };

  return (
    <section
      ref={containerRef}
      aria-label="Premium car wash hero"
      className={`relative h-svh min-h-[520px] w-full cursor-none select-none overflow-hidden bg-[#eceeef] ${className}`}
      onPointerMove={(e) => {
        moveDot(e);
        handlers.onPointerMove(e);
      }}
      onPointerDown={handlers.onPointerDown}
      onPointerUp={handlers.onPointerUp}
      onPointerCancel={handlers.onPointerCancel}
      onPointerLeave={() => {
        hideDot();
        handlers.onPointerLeave();
      }}
    >
      {/* 1. clean car (bottom layer) */}
      <img
        src={cleanSrc}
        alt="Freshly washed dark blue classic fastback"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* 2. muddy car – shown as a plain image until the canvas is ready, so there's no flash of clean paint */}
      <img
        src={dirtySrc}
        alt=""
        aria-hidden
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{ opacity: ready ? 0 : 1 }}
      />

      {/* 3. the layer the cursor wipes away */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ease-out [touch-action:pan-y] ${
          done ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      />

      {/* 4. hero content – pointer-events-none so strokes pass through to the section */}
      <div className="pointer-events-none relative z-10 h-full w-full">
        {children}
      </div>

      {/* cursor dot */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 size-6 rounded-full bg-slate-500/90 opacity-0 shadow-[0_0_0_1px_rgba(255,255,255,0.5)] transition-opacity duration-150"
      />

      {/* keyboard / reduced-motion alternative */}
      <div className="absolute bottom-4 left-1/2 z-30 -translate-x-1/2">
        <button
          type="button"
          onClick={done ? reset : reveal}
          className="sr-only rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow focus:not-sr-only focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          {done ? "Make it muddy again" : "Clean the car"}
        </button>
      </div>
    </section>
  );
}
