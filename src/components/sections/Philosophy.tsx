import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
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

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.08,
    x: 40,
  },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const panelVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -70,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      delay: 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Philosophy() {
  return (
    <section
      id="about"
      className="relative overflow-visible bg-white px-5 py-20 md:px-8 md:py-28"
    >
      {/* Car Image */}
      <motion.div
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        className="absolute right-0 top-0 ml-auto h-[520px] w-full overflow-visible rounded-[30px] md:absolute md:right-0 md:top-1/2 md:h-[620px] md:w-[78%] md:-translate-y-1/2 md:rounded-[40px]"
      >
        <img
          src="/images/philosophy-car.avif"
          alt="Premium automotive detailing and restoration"
          className="h-full w-full object-cover object-center"
          draggable={false}
        />

        {/* Image overlay */}
      </motion.div>
      <div className="relative mx-auto flex min-h-[520px] max-w-[1600px] items-center">
        {/* Glass Content Panel */}
        <motion.div
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 -mt-16 w-full rounded-[30px] border border-white/60 bg-white/15 p-7 shadow-[0_20px_60px_rgba(20,35,50,0.08)] backdrop-blur-xl md:mt-0 md:min-h-[620px] md:w-[50%] md:rounded-[38px] md:p-10 lg:w-[52%] lg:p-14"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex h-full flex-col items-start justify-center"
          >
            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              className="text-[42px] font-extrabold leading-[1.05] tracking-[-0.045em] text-[#420001] md:text-[48px] lg:text-[56px]"
            >
              OUR PHILOSOPHY
            </motion.h2>

            {/* Subheading */}
            <motion.h3
              variants={fadeUp}
              className="mt-7 text-base font-bold text-black md:text-lg"
            >
              Engineered for the Enthusiast
            </motion.h3>

            {/* Paragraph 1 */}
            <motion.p
              variants={fadeUp}
              className="mt-7 text-[14px] leading-[1.85] text-[#383838] md:text-[16px] md:leading-[1.95]"
            >
              At ABC Car Wash, we understand that a vehicle is more than just
              transportation. It's an expression of spirit. Born from a passion
              for classic restorations and off-road adventures, our detailing
              studio bridges the gap between rugged utility and immaculate
              luxury.
            </motion.p>

            {/* Paragraph 2 */}
            <motion.p
              variants={fadeUp}
              className="mt-6 text-[14px] leading-[1.85] text-[#383838] md:text-[16px] md:leading-[1.95]"
            >
              We don't just clean cars; we preserve automotive heritage. Using
              state-of-the-art compounds, ceramic tech, and old-fashioned elbow
              grease, we ensure your machine looks pristine on the boulevard.
            </motion.p>

            {/* CTA */}
            <motion.a
              variants={fadeUp}
              href="#contact"
              className="group mt-8 inline-flex items-center outline-[1px] outline-[#420001] gap-3 rounded-full bg-white px-8 py-5 text-[15px] font-semibold text-[#420001] shadow-[0_5px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:bg-[#420001] hover:text-white"
            >
              Read Our Story
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
