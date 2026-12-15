import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

type Service = {
  title: string;
  description: string;
  /** Replace with your own photo, e.g. "/img/engine.jpg". Falls back to a placeholder. */
  image?: string;
  /** Hotspot position on the car (px, inside the 260 x 640 car box) */
  hotspot: { x: number; y: number };
};

const SERVICES: Service[] = [
  {
    title: "Engine Bay Wash",
    description:
      "Safely removes grease, oil, and dirt from your engine compartment, leaving it clean while helping maintain its appearance and performance.",
    image: "/images/engine.avif",
    hotspot: { x: 185, y: 165 },
  },
  {
    title: "Dashboard Cleaning & Polishing",
    description:
      "Removes dust and stains while restoring a clean, natural shine and helping protect your dashboard from fading and cracking.",
    image: "/images/dashboard.avif",
    hotspot: { x: 240, y: 282 },
  },
  {
    title: "Underbody Wash",
    description:
      "Removes mud, salt, and road grime from the underside of your vehicle, helping prevent rust and corrosion while keeping it clean.",
    image: "/images/underbody.avif",
    hotspot: { x: 188, y: 392 },
  },
  {
    title: "Wheel & Tire Cleaning",
    description:
      "Removes brake dust, dirt, and grime to restore a clean, polished finish while protecting your wheels and tires.",
    image: "/images/wheel.avif",
    hotspot: { x: 240, y: 520 },
  },
];

type Feature = { label: string; icon: React.ReactNode };

const iconProps = {
  width: 44,
  height: 44,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
  className: "text-[#420001]",
} as const;

const FEATURES: Feature[] = [
  {
    label: "Eco-Friendly Water Reclamation Systems",
    icon: (
      <svg {...iconProps}>
        <path d="M20 3C10 3 4 8 4 15c0 1.6.4 3 1 4.2C6.5 16 9 13.5 13 12c-3 2.5-5 5.2-6 8.2.9.5 1.9.8 3 .8 7 0 10-6 10-18Z" />
      </svg>
    ),
  },
  {
    label: "Scratch-Free Hand Wash Technology",
    icon: (
      <svg
        {...iconProps}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinejoin="round"
      >
        <path d="M12 3 4.5 6v6c0 4.4 3 7.4 7.5 9 4.5-1.6 7.5-4.6 7.5-9V6L12 3Z" />
      </svg>
    ),
  },
  {
    label: "Fast & Reliable Service",
    icon: (
      <svg
        {...iconProps}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="14" cy="13" r="7" />
        <path d="M14 9.5V13l2.5 1.5M11 3h6M2 9h4M1 13h4M3 17h4" />
      </svg>
    ),
  },
  {
    label: "Ceramic Coating & Paint Sealant Protection",
    icon: (
      <svg {...iconProps}>
        <path
          d="M3 4h18l-9 16L3 4Zm4.2 2.5L12 15l4.8-8.5H7.2Z"
          fillRule="evenodd"
        />
      </svg>
    ),
  },
];

function Thumb({
  image,
  active,
  index,
}: {
  image?: string;
  active: boolean;
  index: number;
}) {
  const tints = ["#1d2733", "#161a20", "#e7eaee", "#f1f2f4"];
  return (
    <motion.div
      animate={{ scale: active ? 1.14 : 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-2xl"
      style={{ background: tints[index % tints.length] }}
    >
      {image ? (
        <img src={image} alt="" className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full w-full place-items-center text-xs font-semibold text-white/40">
          {index + 1}
        </div>
      )}
    </motion.div>
  );
}

/** Leader lines from car hotspots to list items. Active line is drawn in dark ink. */
function Leaders({ active }: { active: number }) {
  // Each list row is 160px tall; row centres sit at 80, 240, 400, 560.
  return (
    <svg
      width="150"
      height="640"
      viewBox="0 0 150 640"
      className="absolute left-[220px] top-0 overflow-visible"
      aria-hidden
    >
      {SERVICES.map((s, i) => {
        const y2 = 80 + i * 160;
        const startX = s.hotspot.x - 220;
        const on = i === active;
        return (
          <motion.path
            key={s.title}
            d={`M ${startX} ${s.hotspot.y} L ${startX + 24} ${y2} H 150`}
            fill="none"
            strokeWidth={2}
            animate={{ stroke: on ? "#0f172a" : "#9ca3af" }}
            transition={{ duration: 0.3 }}
          />
        );
      })}
    </svg>
  );
}

function Hotspots({ active }: { active: number }) {
  return (
    <>
      {SERVICES.map((s, i) => (
        <motion.span
          key={s.title}
          className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white/70"
          style={{ left: s.hotspot.x, top: s.hotspot.y }}
          animate={{
            borderColor: i === active ? "#0f172a" : "#9ca3af",
            scale: i === active ? 1.35 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      ))}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Right column: runs on its own timer, independent of scroll                */
/* -------------------------------------------------------------------------- */

function FeatureRotator({ interval = 3200 }: { interval?: number }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const id = window.setInterval(
      () => setI((n) => (n + 1) % FEATURES.length),
      interval,
    );
    return () => window.clearInterval(id);
  }, [interval]);

  const f = FEATURES[i];
  return (
    <div
      className="relative text-[#420001] flex h-56 w-full items-center justify-center"
      aria-live="off"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={
            reduce ? { opacity: 0 } : { opacity: 0, y: 28, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, y: -28, filter: "blur(6px)" }
          }
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-w-[260px] flex-col items-center gap-3 text-center text-slate-900"
        >
          {f.icon}
          <p className="text-[28px] font-extrabold leading-tight tracking-tight text-[#420001]">
            {f.label}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

/** All scroll-driven animation (item highlights + tyre tracks) happens within this much scroll. */
const SCROLL_DISTANCE_VH = 100;

export default function CleaningShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // 0 → 1 while the sticky stage is pinned
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(SERVICES.length - 1, Math.floor(p * SERVICES.length));
    setActive((cur) => (cur === next ? cur : next));
  });

  // Tyre tracks drawn behind the car as the section scrolls
  const tracks = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    // Height = one pinned viewport (100vh) + the scroll distance that drives the animations
    <section
      ref={ref}
      className="relative bg-[#fdfdfd]"
      style={{ height: `${100 + SCROLL_DISTANCE_VH}vh` }}
    >
      <div className="sticky top-0 z-10 flex h-screen items-center justify-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.9fr_1fr]">
          {/* Left: car + leaders + list */}
          <div className="relative mx-auto h-[640px] w-full max-w-[760px]">
            <div className="absolute  left-0 top-0 h-[640px] w-[380px]">
              {/* <Car /> */}
              <img
                src="/images/car-top-view.avif"
                alt=""
                className="absoluteS"
              />
              <Hotspots active={active} />
            </div>

            <Leaders active={active} />

            <ul className="absolute left-[380px] top-0 hidden w-[360px] sm:block md:left-[390px]">
              {SERVICES.map((s, i) => {
                const on = i === active;
                return (
                  <li
                    key={s.title}
                    className="flex h-[160px] items-center gap-4"
                  >
                    <Thumb image={s.image} active={on} index={i} />
                    <div className="min-w-0">
                      <motion.h3
                        className="text-[17px] font-extrabold leading-snug"
                        animate={{ color: on ? "#000000" : "#8a8f98" }}
                        transition={{ duration: 0.3 }}
                      >
                        {s.title}
                      </motion.h3>
                      <motion.p
                        className="mt-1 text-[13.5px] font-bold leading-[1.35]"
                        animate={{
                          color: on ? "#6b7280" : "#c4c8ce",
                          opacity: on ? 1 : 0.85,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {s.description}
                      </motion.p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Mobile: show only the active item */}
            <div className="absolute inset-x-0 bottom-0 sm:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur"
                >
                  <h3 className="font-extrabold">{SERVICES[active].title}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    {SERVICES[active].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: independent, timer-driven */}
          <FeatureRotator />
        </div>
      </div>

      {/* Tyre tracks trailing below the car after the pin releases */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute z-0 bottom-0 hidden origin-top lg:block"
        style={{
          scaleY: tracks,
          left: "max(24px, calc(50% - 600px + 24px))",
          top: "calc(100vh - 12vh)",
          width: 260,
          maskImage: "linear-gradient(to bottom, #000 40%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 40%, transparent)",
          background:
            "repeating-linear-gradient(to bottom, #111 0 6px, transparent 6px 12px) 22% 0 / 18% 100% no-repeat, repeating-linear-gradient(to bottom, #111 0 6px, transparent 6px 12px) 72% 0 / 18% 100% no-repeat",
        }}
      />
    </section>
  );
}
