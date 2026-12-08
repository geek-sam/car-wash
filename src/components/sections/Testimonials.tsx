import { motion, type Variants } from "framer-motion";
import { UserRound } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "James R.",
    quote:
      "The attention to detail is unmatched. My Mustang looks better than the day I bought it.",
    rating: 5,
    position: "left",
  },
  {
    id: 2,
    name: "Sarah M.",
    quote:
      "Best ceramic coating in the city. The water just beads right off. Worth every penny for the protection.",
    rating: 5,
    position: "center",
  },
  {
    id: 3,
    name: "Michael K.",
    quote:
      "They handled my vintage restoration with such care. Truly premium service for those who love their cars.",
    rating: 5,
    position: "right",
  },
];

// Heading animation
const headingContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const headingItem: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Center card animation
const centerCard: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.88,
    y: 30,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Side cards emerge from behind the center card
const leftCard: Variants = {
  hidden: {
    opacity: 0,
    x: 180,
    scale: 0.82,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1.05,
      delay: 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const rightCard: Variants = {
  hidden: {
    opacity: 0,
    x: -180,
    scale: 0.82,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1.05,
      delay: 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Content animation inside each card
const contentContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const contentItem: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <motion.article
      variants={contentContainer}
      className="flex h-full min-h-[300px] flex-col rounded-[32px] border border-[#E9EBEF] bg-white p-7 shadow-[0_2px_5px_rgba(0,0,0,0.025)] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(28,45,64,0.07)] md:min-h-[320px] md:p-9"
    >
      {/* Stars */}
      <motion.div
        variants={contentItem}
        className="flex items-center gap-[2px] text-[#101D29]"
        aria-label={`${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <span
            key={index}
            className="text-[27px] leading-none"
            aria-hidden="true"
          >
            ★
          </span>
        ))}
      </motion.div>

      {/* Quote */}
      <motion.p
        variants={contentItem}
        className="mt-8 max-w-[390px] text-[16px] italic leading-[1.85] text-[#303747] md:text-[18px]"
      >
        "{testimonial.quote}"
      </motion.p>

      {/* Customer */}
      <motion.div
        variants={contentItem}
        className="mt-auto flex items-center gap-4 pt-7"
      >
        <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#101D29] text-white">
          <UserRound size={22} strokeWidth={1.8} />
        </div>

        <span className="text-[16px] font-bold text-[#172638]">
          {testimonial.name}
        </span>
      </motion.div>
    </motion.article>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1540px]">
        {/* Heading */}
        <motion.div
          variants={headingContainer}
          initial="hidden"
          animate="visible"
          className="mb-16 text-center md:mb-20"
        >
          <motion.h2
            variants={headingItem}
            className="text-[38px] font-bold tracking-[-0.045em] text-[#1C2D40] md:text-[58px] lg:text-[68px]"
          >
            What Our Enthusiasts Say
          </motion.h2>

          <motion.p
            variants={headingItem}
            className="mt-7 text-sm font-semibold text-black md:text-[17px]"
          >
            Real stories from drivers who trust us with their machines.
          </motion.p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-7">
          {/* Left card */}
          <motion.div
            variants={leftCard}
            initial="hidden"
            animate="visible"
            className="relative z-0"
          >
            <TestimonialCard testimonial={testimonials[0]} />
          </motion.div>

          {/* Center card */}
          <motion.div
            variants={centerCard}
            initial="hidden"
            animate="visible"
            className="relative z-20"
          >
            <TestimonialCard testimonial={testimonials[1]} />
          </motion.div>

          {/* Right card */}
          <motion.div
            variants={rightCard}
            initial="hidden"
            animate="visible"
            className="relative z-0"
          >
            <TestimonialCard testimonial={testimonials[2]} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
