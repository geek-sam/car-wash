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

// Section heading stagger
const headerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// General fade-up animation
const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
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

// Main cards container
// Center card renders first, followed by side cards.
const cardsContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.1,
    },
  },
};

// Center card animation
const centerCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 55,
    scale: 0.88,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Left card comes from behind the center
const leftCardVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 160,
    scale: 0.82,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Right card comes from behind the center
const rightCardVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -160,
    scale: 0.82,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Card content stagger
const cardContentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

// Individual feature animation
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

// CTA stagger
const ctaVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

function WashCard({ item }: { item: (typeof packages)[number] }) {
  return (
    <motion.article
      variants={cardContentVariants}
      className={`relative flex min-h-[390px] flex-col rounded-[32px] border p-7 md:p-8 ${
        item.popular
          ? "border-[#d8e5f4] bg-[#420001] text-white shadow-[0_15px_45px_rgba(28,45,64,0.12)]"
          : "border-[#e7eaf0] bg-white text-[#420001] shadow-[0_8px_30px_rgba(20,35,50,0.025)]"
      }`}
    >
      {/* Popular badge */}
      {item.popular && (
        <motion.div
          variants={fadeUp}
          className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#e0c3c3] px-5 py-1.5 text-xs font-semibold tracking-wider text-[#19283a]"
        >
          Most Popular
        </motion.div>
      )}

      {/* Package heading and price */}
      <motion.div variants={fadeUp}>
        <h3 className="text-xl font-semibold tracking-tight md:text-[22px]">
          {item.name}
        </h3>

        <p className="mt-3 text-[34px] font-bold leading-none tracking-tight">
          {item.price}
        </p>
      </motion.div>

      {/* Divider */}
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
                item.popular ? "text-[#c8d9ed]" : "text-[#420001]"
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
  return (
    <section
      id="wash-menu"
      className="relative isolate overflow-hidden bg-white px-5 py-24 md:px-10 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1165px]">
        {/* Section heading */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-20 text-center md:mb-24"
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-bold tracking-[-0.045em] text-[#420001] md:text-[58px]"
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

        {/* Pricing Cards */}
        <motion.div
          variants={cardsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid grid-cols-1 items-stretch gap-7 md:grid-cols-3 md:gap-3"
        >
          {/* CENTER CARD - Renders first */}
          <motion.div
            variants={centerCardVariants}
            className="relative z-30 md:col-start-2 md:row-start-1"
          >
            <WashCard item={packages[1]} />
          </motion.div>

          {/* LEFT CARD - Expands from behind center */}
          <motion.div
            variants={leftCardVariants}
            className="relative z-10 md:col-start-1 md:row-start-1"
          >
            <WashCard item={packages[0]} />
          </motion.div>

          {/* RIGHT CARD - Expands from behind center */}
          <motion.div
            variants={rightCardVariants}
            className="relative z-10 md:col-start-3 md:row-start-1"
          >
            <WashCard item={packages[2]} />
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={ctaVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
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
            className="group mx-auto mt-5 inline-flex items-center gap-3 rounded-full bg-[#420001] px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#720001]"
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
