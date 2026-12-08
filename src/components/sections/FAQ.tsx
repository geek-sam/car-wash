import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "How long does a full detail take?",
    answer:
      "A full detailing service typically takes between 3–5 hours, depending on your vehicle's size, condition, and the level of detailing required.",
  },
  {
    question: "Do I need to book an appointment?",
    answer:
      "We recommend booking an appointment in advance to guarantee your preferred time slot. Walk-ins are welcome, subject to availability.",
  },
  {
    question: "What products do you use?",
    answer:
      "We use premium automotive detailing products, professional-grade cleaning compounds, ceramic coatings, and paint-safe solutions to ensure the best results.",
  },
  {
    question: "Is mobile detailing available?",
    answer:
      "Yes, we offer mobile detailing for selected services and locations. Contact our team to check availability and arrange a convenient appointment.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.1,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="bg-white px-5 py-24 md:px-10 md:py-28">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-[910px]"
      >
        {/* Heading */}
        <motion.div
          variants={containerVariants}
          className="mb-16 text-center md:mb-20"
        >
          <motion.h2
            variants={fadeUp}
            className="text-[42px] font-extrabold tracking-[-0.045em] text-[#1c2d40] md:text-[56px]"
          >
            FAQ
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm text-[#777777] md:text-base"
          >
            Everything you need to know about our services.
          </motion.p>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={faq.question}
                variants={fadeUp}
                className="overflow-hidden rounded-[22px] bg-[#f5f5f5] transition-colors duration-300 hover:bg-[#f1f1f1] md:rounded-[25px]"
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left md:px-7 md:py-[25px]"
                >
                  <span className="text-[16px] font-extrabold tracking-tight text-[#1c2d40] md:text-[19px]">
                    {faq.question}
                  </span>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-black">
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                      }}
                    >
                      <Plus size={25} strokeWidth={2} />
                    </motion.span>
                  </span>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      key="answer"
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        height: {
                          duration: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: {
                          duration: 0.25,
                        },
                      }}
                    >
                      <div className="px-6 pb-7 md:px-7">
                        <div className="h-px w-full bg-[#e3e3e3]" />

                        <p className="pt-5 text-[13px] leading-[1.9] text-[#737373] md:text-[15px]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
