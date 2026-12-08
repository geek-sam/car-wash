import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

export interface UseWipeCanvasOptions {
  /** Muddy image drawn on the canvas, then erased by the cursor. */
  dirtySrc: string;
  /** Clean image. Only used to work out where the dirt actually is. */
  cleanSrc: string;
  /** Brush radius in CSS pixels. */
  brushRadius?: number;
  /** 0 = very soft edge, 1 = hard edge. */
  hardness?: number;
  /** Share of the dirt (0–1) that must be wiped before the rest fades away. */
  revealThreshold?: number;
  onProgress?: (progress: number) => void;
}

interface Point {
  x: number;
  y: number;
}

const ANALYSIS_WIDTH = 64; // coarse grid used to measure how much dirt is left
const DIRT_DIFF_THRESHOLD = 28; // per-cell colour difference that counts as "dirt"
const MAX_DPR = 2;

/** Draw an image with `object-fit: cover; object-position: center`. */
function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function useWipeCanvas({
  dirtySrc,
  cleanSrc,
  brushRadius = 56,
  hardness = 0.65,
  revealThreshold = 0.9,
  onProgress,
}: UseWipeCanvasOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskRef = useRef<HTMLCanvasElement | null>(null); // remembers every wipe (survives resize)
  const dirtyImgRef = useRef<HTMLImageElement | null>(null);
  const spriteRef = useRef<HTMLCanvasElement | null>(null);
  const dirtCellsRef = useRef<Uint8Array | null>(null); // 1 where dirty differs from clean
  const gridRef = useRef({ w: ANALYSIS_WIDTH, h: 1 });
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const lastPointRef = useRef<Point | null>(null);
  const sampleTimerRef = useRef<number | null>(null);
  const doneRef = useRef(false);
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  /* ---------- painting ---------- */

  const paintDirty = useCallback(() => {
    const canvas = canvasRef.current;
    const img = dirtyImgRef.current;
    const mask = maskRef.current;
    if (!canvas || !img || !mask) return;
    const { w, h, dpr } = sizeRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCover(ctx, img, w, h);

    // Re-apply everything wiped so far.
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = "source-over";
  }, []);

  const getSprite = useCallback(() => {
    const { dpr } = sizeRef.current;
    const px = Math.ceil(brushRadius * 2 * dpr);
    let sprite = spriteRef.current;
    if (!sprite || sprite.width !== px) {
      sprite = document.createElement("canvas");
      sprite.width = sprite.height = px;
      const sctx = sprite.getContext("2d")!;
      const c = px / 2;
      const g = sctx.createRadialGradient(c, c, c * hardness, c, c, c);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, px, px);
      spriteRef.current = sprite;
    }
    return sprite;
  }, [brushRadius, hardness]);

  // Rebuild the brush if its settings change.
  useEffect(() => {
    spriteRef.current = null;
  }, [brushRadius, hardness]);

  /* ---------- progress ---------- */

  const sample = useCallback(() => {
    sampleTimerRef.current = null;
    const mask = maskRef.current;
    const dirt = dirtCellsRef.current;
    if (!mask || doneRef.current) return;

    const { w: gw, h: gh } = gridRef.current;
    const probe = document.createElement("canvas");
    probe.width = gw;
    probe.height = gh;
    const pctx = probe.getContext("2d", { willReadFrequently: true })!;
    pctx.drawImage(mask, 0, 0, gw, gh);
    const data = pctx.getImageData(0, 0, gw, gh).data;

    let wiped = 0;
    let total = 0;
    for (let i = 0; i < gw * gh; i++) {
      if (dirt && !dirt[i]) continue; // ignore clean background cells
      total++;
      if (data[i * 4 + 3] > 110) wiped++;
    }
    const p = total ? wiped / total : 0;
    setProgress(p);
    onProgressRef.current?.(p);
    if (p >= revealThreshold) {
      doneRef.current = true;
      setDone(true);
    }
  }, [revealThreshold]);

  const scheduleSample = useCallback(() => {
    if (sampleTimerRef.current == null) {
      sampleTimerRef.current = window.setTimeout(sample, 180);
    }
  }, [sample]);

  /* ---------- load images + analyse where the dirt is ---------- */

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setDone(false);
    setProgress(0);
    doneRef.current = false;

    (async () => {
      const [dirty, clean] = await Promise.all([loadImage(dirtySrc), loadImage(cleanSrc)]);
      if (cancelled) return;
      dirtyImgRef.current = dirty;

      // Diff the two images on a coarse grid → which cells actually contain dirt.
      try {
        const gw = ANALYSIS_WIDTH;
        const gh = Math.max(1, Math.round((gw * dirty.naturalHeight) / dirty.naturalWidth));
        gridRef.current = { w: gw, h: gh };
        const read = (img: HTMLImageElement) => {
          const c = document.createElement("canvas");
          c.width = gw;
          c.height = gh;
          const x = c.getContext("2d", { willReadFrequently: true })!;
          drawCover(x, img, gw, gh);
          return x.getImageData(0, 0, gw, gh).data;
        };
        const a = read(dirty);
        const b = read(clean);
        const cells = new Uint8Array(gw * gh);
        for (let i = 0; i < gw * gh; i++) {
          const d =
            (Math.abs(a[i * 4] - b[i * 4]) +
              Math.abs(a[i * 4 + 1] - b[i * 4 + 1]) +
              Math.abs(a[i * 4 + 2] - b[i * 4 + 2])) / 3;
          cells[i] = d > DIRT_DIFF_THRESHOLD ? 1 : 0;
        }
        dirtCellsRef.current = cells;
      } catch {
        dirtCellsRef.current = null; // tainted canvas → measure the whole area instead
      }

      setReady(true);
    })().catch(() => {
      /* image failed to load – leave the clean image visible */
    });

    return () => {
      cancelled = true;
    };
  }, [dirtySrc, cleanSrc]);

  /* ---------- size the canvas (and keep wipes on resize) ---------- */

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !ready) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const pw = Math.round(rect.width * dpr);
      const ph = Math.round(rect.height * dpr);

      const oldMask = maskRef.current;
      const newMask = document.createElement("canvas");
      newMask.width = pw;
      newMask.height = ph;
      if (oldMask && oldMask.width && oldMask.height) {
        newMask.getContext("2d")!.drawImage(oldMask, 0, 0, pw, ph);
      }
      maskRef.current = newMask;

      canvas.width = pw;
      canvas.height = ph;
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      spriteRef.current = null;
      paintDirty();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [ready, paintDirty]);

  useEffect(
    () => () => {
      if (sampleTimerRef.current != null) clearTimeout(sampleTimerRef.current);
    },
    []
  );

  /* ---------- wiping ---------- */

  const wipeSegment = useCallback(
    (from: Point, to: Point) => {
      const canvas = canvasRef.current;
      const mask = maskRef.current;
      if (!canvas || !mask) return;
      const ctx = canvas.getContext("2d");
      const mctx = mask.getContext("2d");
      if (!ctx || !mctx) return;

      const { dpr } = sizeRef.current;
      const r = brushRadius;
      const sprite = getSprite();
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const step = Math.max(2, r * 0.18);
      const n = Math.max(1, Math.ceil(dist / step));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        const x = from.x + (to.x - from.x) * t - r;
        const y = from.y + (to.y - from.y) * t - r;
        ctx.drawImage(sprite, x, y, r * 2, r * 2);
        mctx.drawImage(sprite, x, y, r * 2, r * 2);
      }
      ctx.globalCompositeOperation = "source-over";
    },
    [brushRadius, getSprite]
  );

  const wipeAt = useCallback(
    (e: ReactPointerEvent<HTMLElement>) => {
      if (!ready || doneRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const events =
        (e.nativeEvent.getCoalescedEvents?.() as PointerEvent[] | undefined)?.length
          ? (e.nativeEvent.getCoalescedEvents() as PointerEvent[])
          : [e.nativeEvent];

      for (const ev of events) {
        const p = { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
        wipeSegment(lastPointRef.current ?? p, p);
        lastPointRef.current = p;
      }
      scheduleSample();
    },
    [ready, wipeSegment, scheduleSample]
  );

  const endStroke = useCallback(() => {
    lastPointRef.current = null;
  }, []);

  /* ---------- public controls ---------- */

  const reveal = useCallback(() => {
    doneRef.current = true;
    setProgress(1);
    setDone(true);
  }, []);

  const reset = useCallback(() => {
    const mask = maskRef.current;
    if (mask) mask.getContext("2d")!.clearRect(0, 0, mask.width, mask.height);
    doneRef.current = false;
    setDone(false);
    setProgress(0);
    paintDirty();
  }, [paintDirty]);

  return {
    canvasRef,
    ready,
    done,
    progress,
    reveal,
    reset,
    handlers: {
      onPointerMove: wipeAt,
      onPointerDown: wipeAt,
      onPointerLeave: endStroke,
      onPointerUp: endStroke,
      onPointerCancel: endStroke,
    },
  };
}