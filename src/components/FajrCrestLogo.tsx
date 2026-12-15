import React from 'react';

interface CrestProps {
  className?: string;
  variant?: 'brand' | 'mono-light' | 'mono-dark';
  showText?: boolean;
}

/**
 * Official crest emblem for École Primaire Privée Fajr AlBayan.
 */
export const FajrCrestLogo: React.FC<CrestProps> = ({
  className = 'w-28 h-28',
  variant = 'brand',
  showText = true,
}) => {
  const darkSurface = variant === 'mono-light';

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <img
        src="/images/fajr-logo.png"
        alt="Logo École Primaire Privée Fajr AlBayan — المدرسة الابتدائية الخاصة فجر البيان"
        className={`w-full h-auto aspect-square object-contain rounded-full ${
          darkSurface
            ? 'drop-shadow-[0_6px_18px_rgba(221,160,12,0.28)]'
            : 'drop-shadow-xs'
        }`}
        draggable={false}
      />

      {showText && (
        <div className="mt-2.5 text-center leading-tight">
          <div className="text-[12px] font-extrabold tracking-[0.22em] uppercase text-[#181A1E]">
            FAJR ALBAYAN
          </div>
          <div className="text-[9.5px] font-semibold tracking-[0.12em] uppercase text-[#7F88A4] mt-0.5">
            ÉCOLE PRIMAIRE · KAIROUAN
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
