import React, { useId } from 'react';
import type { FlowerGeometryType } from '../../types/bouquet';

interface FlowerIllustrationProps {
  type: FlowerGeometryType;
  color: string;
  className?: string;
}

export const FlowerIllustration: React.FC<FlowerIllustrationProps> = ({
  type,
  color,
  className = 'w-14 h-14',
}) => {
  const uid = useId().replace(/:/g, '');
  const ink = '#49352F';

  const watercolorFilter = (
    <defs>
      <filter id={`wc-${uid}`} x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <radialGradient id={`rg-${uid}`} cx="42%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.65" />
        <stop offset="48%" stopColor={color} stopOpacity="0.88" />
        <stop offset="100%" stopColor={color} stopOpacity="1" />
      </radialGradient>
      <linearGradient id={`lg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.55" />
        <stop offset="55%" stopColor={color} stopOpacity="0.9" />
        <stop offset="100%" stopColor={ink} stopOpacity="0.25" />
      </linearGradient>
    </defs>
  );

  switch (type) {
    case 'rose':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            {[0, 52, 104, 156, 208, 260, 312].map((deg, idx) => (
              <path
                key={deg}
                d="M48 12 C62 11, 72 26, 62 42 C54 52, 42 52, 34 42 C24 26, 34 11, 48 12 Z"
                fill={`url(#rg-${uid})`}
                fillOpacity={0.78 + (idx % 2) * 0.14}
                stroke={ink}
                strokeOpacity="0.18"
                strokeWidth="0.7"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
            {[18, 90, 162, 234, 306].map((deg) => (
              <path
                key={`in-${deg}`}
                d="M48 22 C56 22, 61 32, 55 43 C50 49, 46 49, 41 43 C35 32, 40 22, 48 22 Z"
                fill={color}
                fillOpacity="0.9"
                stroke={ink}
                strokeOpacity="0.2"
                strokeWidth="0.65"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
            <path
              d="M40 46 C42 38, 54 38, 55 47 C56 54, 46 57, 42 51 C40 48, 44 43, 48 44"
              stroke="#FFFDF9"
              strokeOpacity="0.65"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 'peony':
    case 'carnation':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, idx) => (
              <path
                key={deg}
                d="M48 8 C56 9, 63 17, 58 29 C54 38, 42 38, 38 29 C33 17, 40 9, 48 8 Z"
                fill={`url(#rg-${uid})`}
                fillOpacity={0.75 + (idx % 2) * 0.15}
                stroke={ink}
                strokeOpacity="0.16"
                strokeWidth="0.65"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
            {[18, 63, 108, 153, 198, 243, 288, 333].map((deg) => (
              <path
                key={`mid-${deg}`}
                d="M48 18 C54 19, 59 26, 54 36 C50 42, 46 42, 42 36 C37 26, 42 19, 48 18 Z"
                fill={color}
                fillOpacity="0.88"
                stroke="#FFFDF9"
                strokeOpacity="0.45"
                strokeWidth="0.8"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
            <circle cx="48" cy="48" r="7" fill="#E8B84B" fillOpacity="0.85" />
            <circle cx="48" cy="48" r="3.5" fill="#9E6F24" fillOpacity="0.6" />
          </g>
        </svg>
      );

    case 'ranunculus':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            {[32, 26, 20, 14, 8].map((r, i) => (
              <circle
                key={r}
                cx="48"
                cy="48"
                r={r}
                fill={color}
                fillOpacity={0.32 + i * 0.15}
                stroke={ink}
                strokeOpacity={0.18}
                strokeWidth="0.7"
              />
            ))}
            <circle cx="48" cy="48" r="3.5" fill="#526B59" fillOpacity="0.8" />
          </g>
        </svg>
      );

    case 'anemone':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
              <path
                key={deg}
                d="M48 10 C59 12, 64 28, 54 42 C51 47, 45 47, 42 42 C32 28, 37 12, 48 10 Z"
                fill={`url(#rg-${uid})`}
                fillOpacity={0.82 + (idx % 2) * 0.12}
                stroke={ink}
                strokeOpacity="0.2"
                strokeWidth="0.7"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
            <circle cx="48" cy="48" r="11.5" fill="#2A2036" />
            <circle cx="48" cy="48" r="7" fill="#181221" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <circle
                key={`st-${deg}`}
                cx="48"
                cy="37"
                r="1.15"
                fill="#E8D9C5"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
          </g>
        </svg>
      );

    case 'tulip':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            <path
              d="M26 26 C26 55, 34 74, 48 74 C62 74, 70 55, 70 26 C62 34, 55 34, 48 24 C41 34, 34 34, 26 26 Z"
              fill={`url(#lg-${uid})`}
              stroke={ink}
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
            <path
              d="M37 28 C39 43, 43 59, 48 72 C53 59, 57 43, 59 28"
              stroke="#FFFDF9"
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
          </g>
        </svg>
      );

    case 'sunflower':
    case 'daisy':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            {Array.from({ length: 18 }).map((_, i) => (
              <ellipse
                key={i}
                cx="48"
                cy="18"
                rx="4.5"
                ry="16"
                fill={`url(#rg-${uid})`}
                stroke={ink}
                strokeOpacity="0.16"
                strokeWidth="0.6"
                transform={`rotate(${i * 20} 48 48)`}
              />
            ))}
            <circle
              cx="48"
              cy="48"
              r="13.5"
              fill={type === 'sunflower' ? '#49352F' : '#E8B84B'}
              stroke={ink}
              strokeOpacity="0.25"
              strokeWidth="0.8"
            />
            <circle
              cx="48"
              cy="48"
              r="8.5"
              fill={type === 'sunflower' ? '#2E201C' : '#D99E2B'}
              opacity="0.7"
            />
          </g>
        </svg>
      );

    case 'lily':
    case 'orchid':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M48 12 C56 22, 56 38, 48 47 C40 38, 40 22, 48 12 Z"
                fill={`url(#rg-${uid})`}
                stroke={ink}
                strokeOpacity="0.2"
                strokeWidth="0.75"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
            <circle cx="48" cy="48" r="5" fill="#C3A46B" />
          </g>
        </svg>
      );

    case 'lavender':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            <line x1="48" y1="82" x2="48" y2="18" stroke="#526B59" strokeWidth="2" />
            {[18, 27, 36, 45, 54].map((y, idx) => (
              <g key={y}>
                <ellipse cx={42 - (idx % 2)} cy={y} rx="5" ry="3.5" fill={color} opacity="0.9" />
                <ellipse cx={54 + (idx % 2)} cy={y + 2} rx="5" ry="3.5" fill={color} opacity="0.9" />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'babys-breath':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          <path d="M48 78V40M48 52L28 30M48 46L68 28" stroke="#6D8B74" strokeWidth="1.5" />
          {[
            [28, 30],
            [38, 21],
            [48, 38],
            [68, 28],
            [58, 20],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="5"
              fill="#FFFFFF"
              stroke="#D9C3A3"
              strokeWidth="1"
            />
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none">
          {watercolorFilter}
          <g filter={`url(#wc-${uid})`}>
            <path d="M48 82V16" stroke={color} strokeWidth="2" />
            {[26, 40, 54].map((y) => (
              <g key={y}>
                <ellipse cx="35" cy={y} rx="11" ry="4.5" fill={color} opacity="0.9" transform={`rotate(-25 35 ${y})`} />
                <ellipse cx="61" cy={y - 3} rx="11" ry="4.5" fill={color} opacity="0.9" transform={`rotate(25 61 ${y - 3})`} />
              </g>
            ))}
          </g>
        </svg>
      );
  }
};

export const WrapIllustration: React.FC<{ color: string; accent: string }> = ({
  color,
  accent,
}) => (
  <svg viewBox="0 0 80 64" className="w-16 h-14 mx-auto" fill="none">
    <path
      d="M14 22 L28 10 L40 16 L52 10 L66 22 L46 54 L34 54 Z"
      fill={color}
      stroke={accent}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M28 10 L40 48 L52 10" stroke={accent} strokeWidth="1.2" opacity="0.7" />
  </svg>
);
