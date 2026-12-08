import { motion, type Variants } from "framer-motion";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

const packages = [
  {
    name: "Standard Wash",
    price: "$45",
    popular: false,
    features: ["Hand wash & dry", "Wheel & tire cleaning", "Interior vacuum"],
  },
  {
    name: "Premium Polish",
    price: "$125",
    popular: true,
    features: [
      "Everything in Standard",
      "Clay bar treatment",
      "Machine wax application",
      "Window water spot removal",
    ],
  },
  {
    name: "The Mud-Slayer",
    price: "$295",
    popular: false,
    features: [
      "Everything in Premium",
      "Undercarriage deep clean",
      "Engine bay detailing",
      "Interior steam extraction",
    ],
  },
];

// const containerVariants: Variants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.14,
//     },
//   },
// };

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardContentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const featureVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -12,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

function WashCard({ item }: { item: (typeof packages)[number] }) {
  return (
    <motion.article
      variants={cardContentVariants}
      className={`relative flex min-h-[390px] flex-col rounded-[32px] border p-7 md:p-8 ${
        item.popular
          ? "border-[#d8e5f4] bg-[#1c2d40] text-white shadow-[0_15px_45px_rgba(28,45,64,0.12)]"
          : "border-[#e7eaf0] bg-white text-[#19283a] shadow-[0_8px_30px_rgba(20,35,50,0.025)]"
      }`}
    >
      {/* Popular badge */}
      {item.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#dce9fa] px-5 py-1.5 text-xs font-semibold tracking-wider text-[#19283a]">
          Most Popular
        </div>
      )}

      <motion.div variants={fadeUp}>
        <h3 className="text-xl font-semibold tracking-tight md:text-[22px]">
          {item.name}
        </h3>

        <p className="mt-3 text-[34px] font-bold leading-none tracking-tight">
          {item.price}
        </p>
      </motion.div>

      <div
        className={`my-7 h-px w-full ${
          item.popular ? "bg-white/10" : "bg-[#e8edf2]"
        }`}
      />

      {/* Features */}
      <motion.ul variants={cardContentVariants} className="flex flex-col gap-5">
        {item.features.map((feature) => (
          <motion.li
            key={feature}
            variants={featureVariants}
            className="flex items-start gap-3 text-sm leading-relaxed md:text-[15px]"
          >
            <CheckCircle2
              size={19}
              strokeWidth={2}
              className={`mt-[1px] shrink-0 ${
                item.popular ? "text-[#c8d9ed]" : "text-[#1c2d40]"
              }`}
            />

            <span className={item.popular ? "text-white/95" : "text-[#606060]"}>
              {feature}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.article>
  );
}

export default function SignatureWashes() {
  const headerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.16,
      },
    },
  };

  // Side cards begin behind the center card.
  const sideCardLeft: Variants = {
    hidden: {
      opacity: 0,
      x: 155,
      scale: 0.84,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1.05,
        delay: 0.25,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const sideCardRight: Variants = {
    hidden: {
      opacity: 0,
      x: -155,
      scale: 0.84,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1.05,
        delay: 0.25,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const centerCard: Variants = {
    hidden: {
      opacity: 0,
      y: 45,
      scale: 0.92,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const ctaVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.25,
      },
    },
  };

  return (
    <section
      id="wash-menu"
      className="relative isolate overflow-hidden bg-white px-5 py-24 md:px-10 md:py-32"
    >
      {/* Decorative tire tracks */}

      <div className="relative z-10 mx-auto max-w-[1165px]">
        {/* Section heading */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="mb-20 text-center md:mb-24"
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-bold tracking-[-0.045em] text-[#1c2d40] md:text-[58px]"
          >
            Signature Washes
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 text-sm text-[#777777] md:text-base"
          >
            Our curated packages designed for optimal results at every level of
            care.
          </motion.p>
        </motion.div>

        {/* Pricing cards */}
        <div className="relative grid grid-cols-1 items-stretch gap-7 md:grid-cols-3 md:gap-3">
          {/* Left card */}
          <motion.div
            variants={sideCardLeft}
            initial="hidden"
            animate="visible"
            className="relative z-0"
          >
            <WashCard item={packages[0]} />
          </motion.div>

          {/* Center card */}
          <motion.div
            variants={centerCard}
            initial="hidden"
            animate="visible"
            className="relative z-10 md:z-20"
          >
            <WashCard item={packages[1]} />
          </motion.div>

          {/* Right card */}
          <motion.div
            variants={sideCardRight}
            initial="hidden"
            animate="visible"
            className="relative z-0"
          >
            <WashCard item={packages[2]} />
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={ctaVariants}
          initial="hidden"
          animate="visible"
          className="mt-10 text-center md:mt-10"
        >
          <motion.h3
            variants={fadeUp}
            className="text-2xl font-bold tracking-tight text-black md:text-[28px]"
          >
            Need more options?
          </motion.h3>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-3 max-w-[680px] text-sm leading-relaxed text-[#394452]"
          >
            Beyond our standard tiers, we offer specialized treatments, fleet
            accounts, and custom detailing packages tailored to your vehicle's
            specific needs.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="#contact"
            className="group mx-auto mt-5 inline-flex items-center gap-3 rounded-full bg-[#1c2d40] px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#304b68]"
          >
            View full menu
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
