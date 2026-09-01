import React from 'react';

interface AlumniCollabLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'full' | 'icon';
  textClassName?: string;
}

export const AlumniCollabLogo: React.FC<AlumniCollabLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  variant = 'full',
  textClassName = '',
}) => {
  // Dimensions for icon size
  const iconDimensions = {
    xs: { width: 22, height: 22, text: 'text-sm' },
    sm: { width: 30, height: 30, text: 'text-base' },
    md: { width: 38, height: 38, text: 'text-xl' },
    lg: { width: 48, height: 48, text: 'text-2xl' },
    xl: { width: 64, height: 64, text: 'text-3xl sm:text-4xl' },
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Precision Vector Emblem matching User's Logo */}
      <svg
        width={iconDimensions.width}
        height={iconDimensions.height}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          {/* Blue Mortarboard Cap Gradient */}
          <linearGradient id="capGradient" x1="50" y1="12" x2="50" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="50%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0F2C59" />
          </linearGradient>

          {/* Golden Tassel Gradient */}
          <linearGradient id="tasselGrad" x1="72" y1="26" x2="72" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Left Orange Figure Gradient */}
          <linearGradient id="orangeFig" x1="30" y1="36" x2="46" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>

          {/* Right Blue Figure Gradient */}
          <linearGradient id="blueFig" x1="54" y1="36" x2="70" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          {/* Bottom Orange Orbit Arc */}
          <linearGradient id="orangeArc" x1="16" y1="40" x2="60" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="60%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>

          {/* Bottom Blue Orbit Arc */}
          <linearGradient id="blueArc" x1="84" y1="40" x2="40" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="40%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0F3B7A" />
          </linearGradient>
        </defs>

        {/* 1. Graduation Mortarboard Cap */}
        <path
          d="M50 15 L82 26 L50 37 L18 26 Z"
          fill="url(#capGradient)"
        />
        {/* Cap Lower Rim & Underlayer */}
        <path
          d="M32 31.5 L50 37.5 L68 31.5 V35.5 C68 40.5 60 44 50 44 C40 44 32 40.5 32 35.5 Z"
          fill="#1E293B"
          opacity="0.85"
        />
        {/* Tassel */}
        <path
          d="M72 26.5 V34 C72 36 74 36.5 74 38.5 V42 C74 43 72.5 43.5 71.5 43.5 C70.5 43.5 69 43 69 42 V38.5 C69 36.5 71 36 71 34 V26.5 Z"
          fill="url(#tasselGrad)"
        />
        <circle cx="50" cy="26" r="2.2" fill="#F59E0B" />

        {/* 2. Left Orange Figure (Head & Body with arms up) */}
        {/* Head */}
        <circle cx="37" cy="48" r="5.2" fill="url(#orangeFig)" />
        {/* Body & Celebrating Arms */}
        <path
          d="M27 46.5 C30 51 32 55 35 56.5 L31 72 L38 74.5 L44 60.5 C46 54 48 48 49 44 C45 48 39 52 35 52 C31 52 28.5 48.5 27 46.5 Z"
          fill="url(#orangeFig)"
        />

        {/* 3. Right Blue Figure (Head & Body with arms up) */}
        {/* Head */}
        <circle cx="63" cy="48" r="5.2" fill="url(#blueFig)" />
        {/* Body & Celebrating Arms */}
        <path
          d="M73 46.5 C70 51 68 55 65 56.5 L69 72 L62 74.5 L56 60.5 C54 54 52 48 51 44 C55 48 61 52 65 52 C69 52 71.5 48.5 73 46.5 Z"
          fill="url(#blueFig)"
        />

        {/* 4. Left Sweeping Orange Crescent Orbit */}
        <path
          d="M17 49 C14 62 25 76 45 77.5 C36 75 27 69 25 59 C24 54 26 48 30 43 C24 45 19 46 17 49 Z"
          fill="url(#orangeArc)"
        />

        {/* 5. Right Sweeping Blue Crescent Orbit */}
        <path
          d="M83 49 C86 63 76 77 52 80 C63 78 74 72 76 61 C77 55 75 49 70 43 C77 45 81 46 83 49 Z"
          fill="url(#blueArc)"
        />
        {/* Bottom Connecting Base Arc */}
        <path
          d="M33 76 C43 81.5 57 82 67 77 C58 79 43 78.5 33 76 Z"
          fill="#1E3A8A"
        />
      </svg>

      {/* Brand Wordmark (matching user logo font & color split) */}
      {showText && variant !== 'icon' && (
        <div className={`flex flex-col ${textClassName}`}>
          <div className="flex items-center leading-none">
            <span className={`font-black tracking-tight ${iconDimensions.text}`}>
              <span className="text-[#F97316] dark:text-[#FB923C]">Alumni</span>
              <span className="text-[#1E3A8A] dark:text-[#60A5FA]">Collab</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
