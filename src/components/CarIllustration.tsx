/**
 * Original top-down sports-car illustration (generic coupe, nose up).
 * Used as a fallback when no `carSrc` image is passed to <WhyChooseSection />.
 * Intrinsic ratio is 300 x 1320 so the car reads taller than the viewport.
 */
export default function CarIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 300 1320"
      className={className}
      role="img"
      aria-label="Top-down view of a blue sports car"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="body" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#14213d" />
          <stop offset="0.25" stopColor="#2a416e" />
          <stop offset="0.5" stopColor="#3a5a93" />
          <stop offset="0.75" stopColor="#2a416e" />
          <stop offset="1" stopColor="#14213d" />
        </linearGradient>
        <linearGradient id="carbon" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2c2d31" />
          <stop offset="0.5" stopColor="#4a4b50" />
          <stop offset="1" stopColor="#2c2d31" />
        </linearGradient>
        <linearGradient id="glass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1c1f26" />
          <stop offset="1" stopColor="#3b3f48" />
        </linearGradient>
        <radialGradient id="lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f2f4f8" />
          <stop offset="1" stopColor="#7d8696" />
        </radialGradient>
        <filter id="shadow" x="-30%" y="-5%" width="160%" height="110%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="14"
            floodColor="#0b1220"
            floodOpacity="0.35"
          />
        </filter>

        {/* Left-half details, mirrored for the right side */}
        <g id="half">
          <circle cx="66" cy="98" r="15" fill="url(#lamp)" />
          <circle cx="66" cy="98" r="8" fill="#232834" />
          <rect x="116" y="96" width="22" height="96" rx="8" fill="#0d1017" />
          <ellipse cx="26" cy="486" rx="14" ry="26" fill="#1a2744" />
          <ellipse
            cx="26"
            cy="486"
            rx="9"
            ry="20"
            fill="#0d1017"
            opacity="0.8"
          />
          <rect
            x="36"
            y="620"
            width="8"
            height="190"
            rx="4"
            fill="#0d1017"
            opacity="0.55"
          />
          <path
            d="M50 1000 C 40 1060 44 1130 62 1175"
            stroke="#5e7fb8"
            strokeWidth="3"
            fill="none"
            opacity="0.6"
          />
          <rect x="62" y="1195" width="7" height="48" rx="3" fill="#0d1017" />
        </g>
      </defs>

      <g filter="url(#shadow)">
        {/* Main body */}
        <path
          d="M150 8 C 84 8 44 50 38 140 C 30 300 34 560 30 700 C 28 880 32 1080 40 1190
             C 46 1245 100 1268 150 1268 C 200 1268 254 1245 260 1190
             C 268 1080 272 880 270 700 C 266 560 270 300 262 140 C 256 50 216 8 150 8 Z"
          fill="url(#body)"
        />

        {/* Hood stripe */}
        <path d="M112 22 L188 22 L204 430 L96 430 Z" fill="url(#carbon)" />
        <rect x="146" y="36" width="8" height="10" rx="2" fill="#d9b25f" />

        {/* Windshield */}
        <path
          d="M82 438 C 120 418 180 418 218 438 L204 566 L96 566 Z"
          fill="url(#glass)"
        />
        <path
          d="M96 440 C 130 428 170 428 204 440"
          stroke="#0d1017"
          strokeWidth="6"
          fill="none"
        />

        {/* Roof */}
        <rect
          x="90"
          y="566"
          width="120"
          height="350"
          rx="14"
          fill="url(#carbon)"
        />
        <rect
          x="146"
          y="590"
          width="8"
          height="300"
          rx="4"
          fill="#0d1017"
          opacity="0.25"
        />

        {/* Rear glass */}
        <path d="M92 916 L208 916 L196 1000 L104 1000 Z" fill="url(#glass)" />

        {/* Engine cover */}
        <rect
          x="98"
          y="1006"
          width="104"
          height="170"
          rx="10"
          fill="url(#carbon)"
        />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect
            key={i}
            x="110"
            y={1022 + i * 20}
            width="80"
            height="6"
            rx="3"
            fill="#0d1017"
            opacity="0.7"
          />
        ))}
      </g>

      {/* Mirrored left-side details */}
      <use href="#half" />
      <use href="#half" transform="translate(300 0) scale(-1 1)" />

      {/* Rear wing */}
      <g>
        <rect
          x="46"
          y="1190"
          width="208"
          height="64"
          rx="8"
          fill="url(#carbon)"
        />
        <rect x="38" y="1184" width="14" height="76" rx="5" fill="#14213d" />
        <rect x="248" y="1184" width="14" height="76" rx="5" fill="#14213d" />
        <rect
          x="132"
          y="1196"
          width="36"
          height="14"
          rx="3"
          fill="#0d1017"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}
