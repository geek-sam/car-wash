import { useState, type FormEvent } from "react";
import { motion, type Variants } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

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

const formVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const infoVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const contactDetails = [
  {
    title: "Our Studio",
    icon: MapPin,
    content: ["123 Industrial Parkway", "Motor City, MC 90210"],
  },
  {
    title: "Call Us",
    icon: Phone,
    content: ["(555) 123-4567"],
    href: "tel:+15551234567",
  },
  {
    title: "Email Us",
    icon: Mail,
    content: ["booking@abccarwash.com"],
    href: "mailto:booking@abccarwash.com",
  },
  {
    title: "Business Hours",
    icon: Clock,
    content: ["Mon-Sat: 8am - 7pm", "Sun: 10am - 4pm"],
  },
];

const inputClass =
  "w-full rounded-xl border border-[#e7e7e7] bg-[#f5f5f5] px-3 py-3 text-[14px] text-[#420001] outline-none transition-all duration-300 placeholder:text-[#a0a0a0] focus:border-[#420001] focus:bg-white focus:ring-2 focus:ring-[#420001]/5";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your backend or email service here.
    // This component currently validates the form only.
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white px-5 py-24 md:px-10 md:py-32"
    >
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-[1210px]"
      >
        {/* Section Heading */}
        <motion.div
          variants={sectionVariants}
          className="mb-16 text-center md:mb-20"
        >
          <motion.h2
            variants={fadeUp}
            className="text-[42px] font-bold tracking-[-0.045em] text-[#420001] md:text-[56px]"
          >
            Get in Touch
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-[650px] text-sm leading-relaxed text-[#777777] md:text-base md:leading-[1.9]"
          >
            Reach out for custom quotes, fleet bookings, or any questions about
            our rugged luxury detailing services.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
          {/* Contact Form */}
          <motion.div
            variants={formVariants}
            className="rounded-[30px] border border-[#e9e9e9] bg-white p-6 shadow-[0_3px_8px_rgba(0,0,0,0.025)] md:rounded-[38px] md:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-[12px] font-medium text-[#222222]"
                >
                  Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Smith"
                  required
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-[12px] font-medium text-[#222222]"
                >
                  Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@framer.com"
                  required
                  className={inputClass}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-[12px] font-medium text-[#222222]"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-[12px] font-medium text-[#222222]"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your vehicle"
                  rows={4}
                  required
                  className={`${inputClass} min-h-[100px] resize-y`}
                />
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full rounded-xl bg-[#420001] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#560000]"
              >
                {submitted ? "Message Ready" : "Send Message"}
              </motion.button>

              {submitted && (
                <p role="status" className="text-center text-xs text-[#420001]">
                  Form validated. Connect an email service to deliver your
                  message.
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            variants={sectionVariants}
            className="flex flex-col gap-7 py-5 md:gap-8 md:pl-2"
          >
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={infoVariants}
                  className="flex items-center gap-4"
                >
                  {/* Icon */}
                  <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#420001] text-white md:h-[58px] md:w-[58px]">
                    <Icon size={23} strokeWidth={2} />
                  </div>

                  {/* Details */}
                  <div>
                    <h3 className="text-[17px] font-bold tracking-tight text-[#420001] md:text-[19px]">
                      {item.title}
                    </h3>

                    {item.content.map((line) => (
                      <p
                        key={line}
                        className="mt-0.5 text-[13px] leading-relaxed text-[#777777] md:text-[15px]"
                      >
                        {item.href ? (
                          <a
                            href={item.href}
                            className="transition-colors hover:text-[#420001]"
                          >
                            {line}
                          </a>
                        ) : (
                          line
                        )}
                      </p>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
