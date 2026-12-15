import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

import { BadgeCheck, UsersRound, DollarSign, Clock } from "lucide-react";

const benefits = [
  {
    title: "Certified Technicians",
    description: "ASE-certified professionals with years of experience.",
    icon: BadgeCheck,
    left: "16%",
    top: "40%",
  },
  {
    title: "Trusted by 1000+",
    description: "Join thousands of satisfied customers.",
    icon: UsersRound,
    right: "16%",
    top: "40%",
  },
  {
    title: "Affordable Pricing",
    description: "Transparent rates with no hidden fees.",
    icon: DollarSign,
    left: "16%",
    top: "70%",
  },
  {
    title: "Quick Services",
    description: "Most work completed within minutes, not hours.",
    icon: Clock,
    right: "16%",
    top: "70%",
  },
];

function BenefitItem({
  item,
  index,
  progress,
  reduceMotion,
}: {
  item: (typeof benefits)[number];
  index: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  // Each benefit enters at a same point.
  const start = 0.16 + index * 0.001;
  const end = start + 0.16;

  const entranceY = useTransform(progress, [start, end], ["100vh", "0vh"]);

  //   const opacity = useTransform(
  //     progress,
  //     [start, start + 0.08, end],
  //     [0, 0.7, 1],
  //   );

  const Icon = item.icon;

  return (
    <motion.div
      style={
        reduceMotion
          ? undefined
          : {
              y: entranceY,
              top: item.top,
              left: item.left,
              right: item.right,
            }
      }
      className="absolute z-20 flex w-[190px] flex-col items-center text-center max-md:!relative max-md:!inset-auto max-md:mx-auto max-md:w-full"
    >
      <div className="mb-3 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#420001] text-white shadow-md">
        <Icon size={25} strokeWidth={2.2} />
      </div>

      <h3 className="text-[13px] font-bold text-[#420001]">{item.title}</h3>

      <p className="mt-2 max-w-[175px] text-[11px] leading-relaxed text-[#858585]">
        {item.description}
      </p>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  const reduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Do not spring the scroll progress.
  // Direct progress keeps all elements synchronized.
  const progress = scrollYProgress;

  // ---------------------------------------
  // PHASE 1 + 2: Heading and car stay fixed
  // ---------------------------------------

  // PHASE 3: Heading scrolls upward.
  const headingY = useTransform(
    progress,
    [0, 0.35, 1],
    ["0vh", "0vh", "-70vh"],
  );

  const headingOpacity = useTransform(progress, [0, 0.4, 0.6], [1, 1, 0]);

  // Car keeps its original size.
  // Only its vertical position changes.
  const carY = useTransform(progress, [0, 0.35, 1], ["0vh", "0vh", "-70vh"]);

  // ---------------------------------------
  // PHASE 4: Benefits leave AFTER the car
  // ---------------------------------------

  const benefitsY = useTransform(
    progress,
    [0, 0.68, 1],
    ["0vh", "-10vh", "-30vh"],
  );

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="relative h-[300vh] bg-white"
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen min-h-[650px] overflow-hidden bg-white">
        {/* -------------------------------- */}
        {/* HEADING */}
        {/* -------------------------------- */}

        <motion.div
          style={
            reduceMotion
              ? undefined
              : {
                  y: headingY,
                  opacity: headingOpacity,
                }
          }
          className="absolute inset-x-0 top-[9%] z-10 px-5 text-center"
        >
          <h2 className="text-[34px] font-bold tracking-[-0.045em] text-[#420001] md:text-[48px] lg:text-[56px]">
            Why Choose ABC Car Wash?
          </h2>

          <p className="mt-4 text-sm text-[#777777] md:text-base">
            Setting the gold standard in automotive restoration and care.
          </p>
        </motion.div>

        {/* -------------------------------- */}
        {/* CAR */}
        {/* -------------------------------- */}

        {/* Outer wrapper handles horizontal centering */}
        <div className="absolute left-1/2 top-[25%] z-10 w-[min(35vw,640px)] -translate-x-1/2 max-md:top-[22%] max-md:w-[55vw]">
          {/* Inner wrapper handles vertical movement only */}
          <motion.div style={reduceMotion ? undefined : { y: carY }}>
            <img
              src="/images/car-top-view.avif"
              alt="Top view of a premium car"
              draggable={false}
              className="block h-auto w-[600px] object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.16)]"
            />
          </motion.div>
        </div>

        {/* -------------------------------- */}
        {/* BENEFITS */}
        {/* -------------------------------- */}

        {/* This group remains stationary until phase 4 */}
        <motion.div
          style={
            reduceMotion
              ? undefined
              : {
                  y: benefitsY,
                }
          }
          className="absolute inset-0 z-20"
        >
          {benefits.map((item, index) => (
            <BenefitItem
              key={item.title}
              item={item}
              index={index}
              progress={progress}
              reduceMotion={reduceMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
