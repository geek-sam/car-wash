import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Send, Menu, X } from "lucide-react";
import NavbarShape from "../NavbarShape";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Wash Menu", href: "#wash-menu" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 1,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-x-0 top-0 z-[100] flex items-start justify-between"
    >
      {/* Logo */}
      <a href="#home" className="relative z-10 ml-6 mt-5 md:ml-8 md:mt-6">
        <img
          src="/images/abc-logo.svg"
          alt="ABC Car Wash"
          className="w-[55px] object-contain"
        />
      </a>

      {/* Desktop Navbar */}
      <div className="relative hidden h-[88px] w-[min(686px,65vw)] md:block">
        {/* Custom SVG Background */}
        <NavbarShape />

        {/* Navigation Items */}
        <nav className="absolute right-6 top-[15px] flex h-[55px] items-center gap-1.5 lg:right-6 lg:gap-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActiveLink(link.label)}
              className={`whitespace-nowrap rounded-full px-4 py-3 text-[12px] font-medium transition-all duration-300 ${
                activeLink === link.label
                  ? "bg-[#192a39] text-white"
                  : "text-[#282828] hover:bg-neutral-100"
              }`}
            >
              {link.label}
            </a>
          ))}

          {/* Contact */}
          <a
            href="#contact"
            className="ml-2 flex h-[56px] items-center gap-2 rounded-full bg-black py-1 pl-2 pr-6 text-white transition-all duration-300 hover:bg-[#192a39]"
          >
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white text-black">
              <Send size={17} fill="currentColor" />
            </span>

            <span className="whitespace-nowrap text-[12px] font-medium tracking-[0.2em]">
              CONTACT
            </span>
          </a>
        </nav>
      </div>

      {/* Mobile Navigation */}
      <div className="relative z-20 mr-5 mt-4 md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="absolute right-0 top-16 flex w-[240px] flex-col gap-2 rounded-2xl bg-white p-4 shadow-xl"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.label);
                    setMenuOpen(false);
                  }}
                  className={`rounded-full px-4 py-3 text-sm ${
                    activeLink === link.label
                      ? "bg-[#192a39] text-white"
                      : "text-neutral-800 hover:bg-neutral-100"
                  }`}
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-full bg-black px-4 py-3 text-xs tracking-widest text-white"
              >
                CONTACT
                <ArrowUpRight size={18} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
