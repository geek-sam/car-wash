import WipeHero from "./WipeHero";
import dirtyCar from "/images/car-dirty.avif";
import cleanCar from "/images/car-clean.avif";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { LuPhone } from "react-icons/lu";

function WheelIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 2v7.5M12 14.5V22M2 12h7.5M14.5 12H22M5 5l5.2 5.2M13.8 13.8L19 19M19 5l-5.2 5.2M10.2 13.8L5 19" />
    </svg>
  );
}

const AVATARS = [
  "https://i.pravatar.cc/80?img=47",
  "https://i.pravatar.cc/80?img=68",
  "https://i.pravatar.cc/80?img=45",
  "https://i.pravatar.cc/80?img=32",
];

type SocialItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

const SOCIALS: SocialItem[] = [
  {
    label: "Instagram",
    href: "#",
    icon: <FaInstagram size={18} />,
  },
  {
    label: "X",
    href: "#",
    icon: <FaXTwitter size={18} />,
  },
  {
    label: "Phone",
    href: "tel:+10000000000",
    icon: <LuPhone size={18} />,
  },
  {
    label: "Email",
    href: "mailto:hello@abccarwash.com",
    icon: <FiMail size={18} />,
  },
];

function SocialIcon({ label, href, icon }: SocialItem) {
  return (
    <a
      href={href}
      aria-label={label}
      className="group relative flex h-8 w-8 items-center justify-center rounded-full text-[#111] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none"
    >
      {icon}
      {/* Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-[#1b2a4a] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {label}
        <span className="absolute left-1/2 top-full -mt-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#1b2a4a]" />
      </span>
    </a>
  );
}

const HeroSection = () => {
  return (
    <>
      <WipeHero dirtySrc={dirtyCar} cleanSrc={cleanCar} brushRadius={60}>
        {/* <p className="absolute left-1/2 top-[20%] -translate-x-1/2 font-muddy text-lg text-[#6b4f2a] sm:text-xl"> */}
        <p className="absolute left-1/2 top-[24%] flex -translate-x-1/2 font-muddy items-center gap-3 text-[20px] text-[#7a5a26] [text-shadow:0_1px_0_#c9a96a,0_2px_3px_rgba(80,55,15,0.35)]">
          Never stop playing in mud. <WheelIcon />
        </p>

        <h1 className="absolute left-[3%] top-[31.5%] w-[34%] text-outline font-script text-[clamp(40px,4.4vw,56px)] font-normal leading-[1.18] text-[#1b2a4a] [text-shadow:2px_3px_6px_rgba(27,42,74,0.35)]">
          Premium Car Wash <br /> &amp; Detailing
        </h1>

        {/* Regular customers pill */}
        <div className="absolute right-[3%] top-[31%] flex h-[40px] items-center gap-4 rounded-full bg-[#dfe5ec]/80 pl-1 pr-6 backdrop-blur-sm">
          <div className="flex -space-x-[2px]">
            {AVATARS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className="h-[34px] w-[34px] rounded-full object-cover ring-0"
                style={{ zIndex: AVATARS.length - i }}
              />
            ))}
          </div>
          <span className="ml-3 text-[14px] text-[#4a5a78]">
            Regular customers
          </span>
          <span className="text-[22px] font-medium">+323</span>
        </div>

        {/* Social icons */}
        <ul className="absolute right-[4%] top-[39.5%] flex items-center gap-[10px]">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <SocialIcon {...s} />
            </li>
          ))}
        </ul>

        {/* Book appointment — bottom right */}
        <div className="fixed bottom-[1.8%] right-[3%] flex items-center gap-3">
          <a
            href="#book"
            className="flex h-[49px] items-center rounded-full bg-white px-[17px] text-[16px] font-semibold text-black shadow-sm transition-shadow hover:shadow-md"
          >
            Book appointment
          </a>
          <a
            href="#book"
            aria-label="Book appointment"
            className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-[#420001] text-white transition-transform hover:scale-110"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </a>
        </div>
      </WipeHero>
    </>
  );
};

export default HeroSection;
