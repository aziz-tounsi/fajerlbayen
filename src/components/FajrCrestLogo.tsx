import React from 'react';

interface CrestProps {
  className?: string;
  variant?: 'brand' | 'mono-light' | 'mono-dark';
  showText?: boolean;
}

/**
 * Custom vector crest honoring École Primaire Privée Fajr AlBayan's
 * official emblem: rising dawn sun ("Fajr"), open book ("AlBayan"),
 * olive branches, and silhouettes of two students under an arch.
 */
export const FajrCrestLogo: React.FC<CrestProps> = ({
  className = 'w-28 h-28',
  variant = 'brand',
  showText = true,
}) => {
  const navy =
    variant === 'mono-light'
      ? '#FFFFFF'
      : variant === 'mono-dark'
        ? '#181A1E'
        : '#0F2B5B';
  const gold =
    variant === 'mono-light'
      ? 'rgba(255,255,255,0.88)'
      : variant === 'mono-dark'
        ? '#44474F'
        : '#DDA00C';

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="Emblème École Primaire Privée Fajr AlBayan"
      >
        {/* Outer Gold & Inner Rings */}
        <circle cx="110" cy="110" r="104" stroke={gold} strokeWidth="6" />
        <circle cx="110" cy="110" r="95" stroke={gold} strokeWidth="1.5" />

        {/* Left & Right Laurel / Olive Branches */}
        <g fill={navy}>
          <path d="M36 146C28 124 27 104 35 84C37 98 40 118 45 142Z" opacity="0.92" />
          <ellipse cx="27" cy="134" rx="5.5" ry="2.6" transform="rotate(-35 27 134)" />
          <ellipse cx="25" cy="120" rx="6" ry="2.7" transform="rotate(-25 25 120)" />
          <ellipse cx="26" cy="105" rx="6" ry="2.7" transform="rotate(-15 26 105)" />
          <ellipse cx="30" cy="92" rx="5.5" ry="2.5" transform="rotate(5 30 92)" />
          <ellipse cx="39" cy="128" rx="5.5" ry="2.6" transform="rotate(28 39 128)" />
          <ellipse cx="38" cy="114" rx="5.5" ry="2.6" transform="rotate(35 38 114)" />
          <ellipse cx="40" cy="100" rx="5" ry="2.4" transform="rotate(42 40 100)" />
        </g>

        <g fill={gold}>
          <path d="M184 146C192 124 193 104 185 84C183 98 180 118 175 142Z" opacity="0.95" />
          <ellipse cx="193" cy="134" rx="5.5" ry="2.6" transform="rotate(35 193 134)" />
          <ellipse cx="195" cy="120" rx="6" ry="2.7" transform="rotate(25 195 120)" />
          <ellipse cx="194" cy="105" rx="6" ry="2.7" transform="rotate(15 194 105)" />
          <ellipse cx="190" cy="92" rx="5.5" ry="2.5" transform="rotate(-5 190 92)" />
          <ellipse cx="181" cy="128" rx="5.5" ry="2.6" transform="rotate(-28 181 128)" />
          <ellipse cx="182" cy="114" rx="5.5" ry="2.6" transform="rotate(-35 182 114)" />
          <ellipse cx="180" cy="100" rx="5" ry="2.4" transform="rotate(-42 180 100)" />
        </g>

        {/* Decorative Dots */}
        <circle cx="34" cy="64" r="3.5" fill={gold} />
        <circle cx="186" cy="64" r="3.5" fill={gold} />

        {/* Rising Dawn Sun ("Fajr") */}
        <g>
          <path d="M84 96 A26 26 0 0 1 136 96 Z" fill={gold} />
          {/* Sun Rays */}
          <path
            d="M110 50V63M88 55L94 67M132 55L126 67M70 68L82 77M150 68L138 77M59 86L74 90M161 86L146 90"
            stroke={gold}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </g>

        {/* Open Book ("AlBayan") */}
        <path
          d="M54 96C75 94 94 102 110 116C126 102 145 94 166 96L162 113C143 111 125 117 110 128C95 117 77 111 58 113Z"
          fill={navy}
        />
        <path
          d="M49 116C72 111 93 118 110 131C127 118 148 111 171 116L168 124C146 119 127 125 110 137C93 125 74 119 52 124Z"
          fill={gold}
        />

        {/* Protective Archway beneath Open Book */}
        <path
          d="M73 176V146C73 129 90 122 110 129C130 122 147 129 147 146V176"
          stroke={navy}
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* Boy & Girl Student Silhouettes */}
        <g fill={navy}>
          {/* Boy */}
          <circle cx="95" cy="147" r="7.2" />
          <path d="M83 176C83 163 87 157 95 157C103 157 107 163 107 176Z" />
          {/* Girl with pigtails */}
          <circle cx="125" cy="147" r="7" />
          <circle cx="116.5" cy="148.5" r="2.8" />
          <circle cx="133.5" cy="148.5" r="2.8" />
          <path d="M113 176C114 163 118 157 125 157C132 157 136 163 137 176Z" />
        </g>

        {/* Arabic Curved Subtitle inside Crest */}
        <defs>
          <path id="fajrCrestTopArc" d="M 30,110 A 80,80 0 1,1 190,110" />
        </defs>
        <text
          fill={navy}
          fontSize="11"
          fontWeight="700"
          style={{ fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}
        >
          <textPath
            href="#fajrCrestTopArc"
            startOffset="50%"
            textAnchor="middle"
          >
            المدرسة الابتدائية الخاصة فجر البيان
          </textPath>
        </text>
      </svg>

      {showText && (
        <div className="mt-2.5 text-center leading-tight">
          <div className="text-[12px] font-extrabold tracking-[0.22em] uppercase text-[#181A1E]">
            FAJR ALBAYAN
          </div>
          <div className="text-[9.5px] font-semibold tracking-[0.12em] uppercase text-[#7F88A4] mt-0.5">
            PRÉPARATOIRE · PRIMAIRE · KAIROUAN
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Small colored shield emblem for the 6 tilted School Pole cards
 * echoing Sainte-Anne's corner crest seals.
 */
export const PoleShieldEmblem: React.FC<{
  primary: string;
  secondary: string;
  size?: number;
}> = ({ primary, secondary, size = 34 }) => (
  <span
    className="inline-flex items-center justify-center rounded-full shadow-xs"
    style={{
      width: size,
      height: size,
      backgroundColor: secondary,
      color: '#ffffff',
      border: `2px solid ${primary}`,
    }}
  >
    <svg
      width={size * 0.56}
      height={size * 0.56}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2L4 5.5V11.5C4 16.8 7.4 21.4 12 22.8C16.6 21.4 20 16.8 20 11.5V5.5L12 2Z"
        fill={primary}
      />
      <path
        d="M8.5 12.2C9.7 11.4 10.9 11.7 12 12.6C13.1 11.7 14.3 11.4 15.5 12.2V15C14.3 14.3 13.1 14.6 12 15.4C10.9 14.6 9.7 14.3 8.5 15V12.2Z"
        fill="#FFFFFF"
      />
      <circle cx="12" cy="8.7" r="1.7" fill="#DDA00C" />
    </svg>
  </span>
);
