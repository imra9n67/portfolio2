import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 38,
  showText = true,
  showSubtitle = false,
}) => {
  return (
    <a
      href="#home"
      id="brand-logo"
      className={`inline-flex items-center gap-3 group transition-all duration-300 ${className}`}
      aria-label="Imran Hossen - Developer Portfolio Home"
    >
      {/* Logo Emblem Icon */}
      <div
        className="relative flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_2px_10px_rgba(245,160,0,0.4)]"
        >
          {/* Background Rounded Squircle / Shield with border */}
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="12"
            fill="#202020"
            stroke="url(#logoBorderGrad)"
            strokeWidth="2"
          />

          {/* Left code bracket < */}
          <path
            d="M16 16L10 24L16 32"
            stroke="#F5A000"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Monogram "I" and "H" */}
          {/* Letter I */}
          <path
            d="M21 17V31"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Letter H */}
          <path
            d="M26 17V31"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M26 24H32"
            stroke="#F5A000"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M32 17V31"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Right code bracket > */}
          <path
            d="M36 16L42 24L36 32"
            stroke="#F5A000"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Accent luminous dot */}
          <circle cx="24" cy="9" r="2" fill="#F5A000" />

          {/* Gradients */}
          <defs>
            <linearGradient
              id="logoBorderGrad"
              x1="0"
              y1="0"
              x2="48"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F5A000" />
              <stop offset="0.5" stopColor="#E09200" />
              <stop offset="1" stopColor="#2E3B4B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <span className="text-white font-serif-heading font-bold text-lg sm:text-xl tracking-tight group-hover:text-[#F5A000] transition-colors">
              Imran
            </span>
            <span className="text-[#F5A000] font-serif-heading font-bold text-lg sm:text-xl">
              Hossen
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5A000] ml-0.5 animate-pulse" />
          </div>
          {showSubtitle ? (
            <span className="text-[10px] uppercase tracking-widest text-[#B8BEC5] font-medium -mt-0.5">
              Web Developer
            </span>
          ) : null}
        </div>
      )}
    </a>
  );
};
