import React from 'react';

export const MoonPhaseMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-auto' }) => (
  <svg
    viewBox="0 0 84 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M19 4.5A7.5 7.5 0 1 0 19 19.5A5.8 5.8 0 1 1 19 4.5Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <circle cx="42" cy="12" r="7.5" stroke="#C81E28" strokeWidth="1.25" />
    <circle cx="42" cy="12" r="2.2" fill="#C81E28" opacity="0.85" />
    <path
      d="M65 4.5A7.5 7.5 0 1 1 65 19.5A5.8 5.8 0 1 0 65 4.5Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
  </svg>
);

export const GothicDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#2A2A33] to-[#4A4A56]" />
    <svg viewBox="0 0 44 16" className="h-3.5 w-11 text-[#A3A3AC]" fill="none">
      <path d="M2 8H15M29 8H42" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path
        d="M22 1.5L26.5 8L22 14.5L17.5 8L22 1.5Z"
        stroke="#C81E28"
        strokeWidth="1.2"
        fill="#9E131B"
        fillOpacity="0.22"
      />
      <circle cx="22" cy="8" r="1.4" fill="#EAE6E1" />
    </svg>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#2A2A33] to-[#4A4A56]" />
  </div>
);

export const FiligreeCorner: React.FC<{
  position?: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position = 'tl', className = '' }) => {
  const rotation =
    position === 'tr'
      ? 'scale-x-[-1]'
      : position === 'bl'
        ? 'scale-y-[-1]'
        : position === 'br'
          ? 'scale-[-1]'
          : '';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none h-8 w-8 text-[#A3A3AC]/40 ${rotation} ${className}`}
    >
      <path d="M2 34V6C2 3.8 3.8 2 6 2H34" stroke="currentColor" strokeWidth="1" />
      <path d="M8 22V10C8 8.9 8.9 8 10 8H22" stroke="#9E131B" strokeWidth="1" opacity="0.7" />
      <circle cx="6" cy="6" r="1.5" fill="#EAE6E1" opacity="0.65" />
    </svg>
  );
};

export const ButterflyScalePreview: React.FC<{
  scale: number;
  accentHex?: string;
}> = ({ scale, accentHex }) => {
  const strokeMain = accentHex ?? '#EAE6E1';
  const fillWing = accentHex ? `${accentHex}38` : 'rgba(234, 230, 225, 0.06)';
  const sparkleFill = accentHex ?? '#C81E28';

  return (
    <div
      className="relative flex items-center justify-center transition-transform duration-500 ease-out"
      style={{ transform: `scale(${scale})` }}
    >
      <svg
        viewBox="0 0 120 110"
        className="h-28 w-28 drop-shadow-[0_0_16px_rgba(158,19,27,0.35)]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 4L61.8 11.2L69 13L61.8 14.8L60 22L58.2 14.8L51 13L58.2 11.2L60 4Z"
          stroke={sparkleFill}
          strokeWidth="1"
          fill={sparkleFill}
          fillOpacity="0.7"
        />
        <path
          d="M58 49C45 31 19 25 14 39C10 50 24 63 54 61"
          stroke={strokeMain}
          strokeWidth="1.6"
          fill={fillWing}
        />
        <path
          d="M62 49C75 31 101 25 106 39C110 50 96 63 66 61"
          stroke={strokeMain}
          strokeWidth="1.6"
          fill={fillWing}
        />
        <path
          d="M56 62C36 62 23 73 28 85C32 94 49 90 57 73"
          stroke={strokeMain}
          strokeWidth="1.5"
          fill={fillWing}
        />
        <path
          d="M64 62C84 62 97 73 92 85C88 94 71 90 63 73"
          stroke={strokeMain}
          strokeWidth="1.5"
          fill={fillWing}
        />
        <path
          d="M53 53C38 45 27 42 21 43M67 53C82 45 93 42 99 43M54 67C42 73 36 78 33 82M66 67C78 73 84 78 87 82"
          stroke={strokeMain}
          strokeWidth="0.85"
          strokeDasharray="2 2"
          opacity="0.7"
        />
        <ellipse cx="60" cy="60" rx="2.6" ry="15" fill={strokeMain} />
        <path
          d="M59 45C56 37 51 34 48 33M61 45C64 37 69 34 72 33"
          stroke={strokeMain}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="60" cy="96" r="1.4" fill={sparkleFill} />
        <circle cx="60" cy="103" r="1" fill={sparkleFill} opacity="0.6" />
      </svg>
    </div>
  );
};
