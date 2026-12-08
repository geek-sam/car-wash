import { motion, type Variants } from "framer-motion";
import { MapPin, Phone, Mail, Camera } from "lucide-react";

const footerContainer: Variants = {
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
    y: 25,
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

const fadeIn: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Wash Menu", href: "#wash-menu" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy Policy", href: "#privacy-policy" },
];

const contactLinks = [
  {
    label: "123 Industrial Parkway, Motor City, MC 90210",
    icon: MapPin,
    href: "https://maps.google.com/?q=123+Industrial+Parkway",
  },
  {
    label: "(555) 123-4567",
    icon: Phone,
    href: "tel:+15551234567",
  },
  {
    label: "booking@abccarwash.com",
    icon: Mail,
    href: "mailto:booking@abccarwash.com",
  },
];

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[25px] w-[25px]"
      aria-hidden="true"
    >
      <path d="M18 3h3l-7.2 8.2L22 21h-6.2l-4.9-6.4L5.3 21H2l7.7-8.8L2 3h6.4l4.4 5.9L18 3Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#06111D] px-6 pb-10 pt-20 text-white md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1620px]">
        {/* Main Footer Content */}
        <motion.div
          variants={footerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-14 md:grid-cols-[1.15fr_1fr_1.3fr] md:gap-12 lg:gap-20"
        >
          {/* Brand Column */}
          <motion.div variants={fadeUp} className="flex flex-col items-start">
            <a href="#home" aria-label="ABC Car Wash Home">
              {/* <img
                src="/images/abc-logo-white.svg"
                alt="ABC Car Wash"
                className="w-[95px] object-contain"
              /> */}
              <h2 className="text-2xl font-bold font-display text-white">
                ABC CAR Wash
              </h2>
            </a>

            <p className="mt-11 max-w-[390px] text-[15px] leading-[1.9] text-[#8392A5] md:text-[18px]">
              Premium detailing for the rugged luxury lifestyle. Never stop
              playing in mud.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp} className="flex flex-col items-start">
            <h3 className="mb-8 text-[17px] font-bold text-white md:text-[19px]">
              Quick Links
            </h3>

            <nav className="flex flex-col gap-4">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[15px] text-[#8392A5] transition-colors duration-300 hover:translate-x-1 hover:text-white md:text-[18px]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Visit Us */}
          <motion.div variants={fadeUp} className="flex flex-col items-start">
            <h3 className="mb-8 text-[17px] font-bold text-white md:text-[19px]">
              Visit Us
            </h3>

            <div className="flex flex-col gap-5">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.icon === MapPin ? "_blank" : undefined}
                    rel={item.icon === MapPin ? "noreferrer" : undefined}
                    className="group flex items-start gap-4 text-[#8392A5] transition-colors duration-300 hover:text-white"
                  >
                    <Icon
                      size={26}
                      strokeWidth={2}
                      className="mt-0.5 shrink-0 text-white"
                    />

                    <span className="text-[14px] leading-relaxed md:text-[17px]">
                      {item.label}
                    </span>
                  </a>
                );
              })}

              {/* Instagram */}
              <a
                href="https://instagram.com/abccarwash"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 text-[#8392A5] transition-colors hover:text-white"
              >
                <Camera size={27} strokeWidth={2} className="text-white" />
                <span className="text-[15px] md:text-[17px]">@abccarwash</span>
              </a>

              {/* X */}
              <a
                href="https://x.com/abccarwash"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 text-[#8392A5] transition-colors hover:text-white"
              >
                <span className="text-white">
                  <XIcon />
                </span>
                <span className="text-[15px] md:text-[17px]">@abccarwash</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Divider */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mt-28 border-t border-[#293746] pt-10 md:mt-44 md:pt-11"
        >
          <div className="text-center text-[13px] leading-[1.8] text-[#8392A5] md:text-[16px]">
            <p>
              © {new Date().getFullYear()} ABC Car Wash. All rights reserved.
            </p>

            <p>
              designed by{" "}
              <a
                href="#"
                className="font-semibold text-[#A4B0BF] transition-colors hover:text-white"
              >
                automatewithanugrah
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
