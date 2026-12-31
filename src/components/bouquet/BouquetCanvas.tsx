import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FLOWER_CATALOG, WRAPPING_STYLES } from '../../data/flowers';
import type { BouquetConfig } from '../../types/bouquet';
import { FlowerIllustration } from './FlowerIllustration';

interface BouquetCanvasProps {
  config: BouquetConfig;
  className?: string;
  letterPulled?: boolean;
  onLetterClick?: () => void;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const BouquetCanvas: React.FC<BouquetCanvasProps> = ({
  config,
  className = 'w-full max-w-[460px] mx-auto',
  letterPulled = false,
  onLetterClick,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const wrap =
    WRAPPING_STYLES.find((w) => w.id === config.wrappingStyle) ?? WRAPPING_STYLES[0];
  const showWrap = wrap.id !== 'none';

  const placed = useMemo(() => {
    const rand = seededRandom(config.seed || 42);
    const expanded: { varietyId: string; color: string }[] = [];

    for (const sel of config.flowers) {
      for (let i = 0; i < sel.quantity; i++) {
        expanded.push({ varietyId: sel.varietyId, color: sel.color });
      }
    }

    // Layering: greenery -> filler -> secondary -> focal (so focal blooms sit in front)
    const order: Record<string, number> = { greenery: 0, filler: 1, secondary: 2, focal: 3 };
    expanded.sort((a, b) => {
      const va = FLOWER_CATALOG.find((f) => f.id === a.varietyId);
      const vb = FLOWER_CATALOG.find((f) => f.id === b.varietyId);
      return (order[va?.category || 'secondary'] ?? 2) - (order[vb?.category || 'secondary'] ?? 2);
    });

    const total = expanded.length;
    if (total === 0) return [];

    const spread =
      config.arrangementStyle === 'minimal-elegant'
        ? 95
        : config.arrangementStyle === 'wildflower'
          ? 128
          : config.arrangementStyle === 'romantic-garden'
            ? 122
            : 112;

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return expanded.map((item, idx) => {
      const variety = FLOWER_CATALOG.find((f) => f.id === item.varietyId) ?? FLOWER_CATALOG[0];
      const t = total === 1 ? 0 : idx / (total - 1);
      const angle = idx * goldenAngle + (rand() - 0.5) * 0.25;
      const radius =
        Math.sqrt(t) * spread * (variety.category === 'greenery' ? 1.15 : 0.92);

      const x = 200 + Math.cos(angle) * radius;
      const y =
        165 +
        Math.sin(angle) * (radius * 0.58) -
        (variety.category === 'greenery' ? 28 : 0) +
        (config.arrangementStyle === 'wildflower' ? (rand() - 0.5) * 26 : (rand() - 0.5) * 10);

      const rot = ((x - 200) / 140) * 22 + (rand() - 0.5) * 10;
      const scale = variety.defaultScale * (0.88 + rand() * 0.22);

      return {
        key: `${variety.id}-${idx}`,
        variety,
        color: item.color || variety.defaultColor,
        x,
        y,
        rot,
        scale,
      };
    });
  }, [config]);

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ perspective: '850px' }}
      onPointerMove={(e) => {
        if (prefersReducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: -ny * 18, y: nx * 22 });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative"
      >
      <svg
        viewBox="0 0 400 420"
        className="w-full h-auto drop-shadow-[0_28px_42px_rgba(51,41,35,0.22)]"
        style={{ transform: 'translateZ(-30px)' }}
        role="img"
        aria-label={`Illustrated bouquet with ${placed.length} stems`}
      >
        {/* Back Rounded Wrapping Collar (only when wrapped) */}
        {showWrap && (
          <path
            d="M104 212 C118 168, 282 168, 296 212 C284 268, 246 318, 230 356 L170 356 C154 318, 116 268, 104 212 Z"
            fill={wrap.color}
            stroke={wrap.accent}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {/* Converging Botanical Stems (only when flowers are selected) */}
        {placed.length > 0 &&
          placed.map((p) => (
            <line
              key={`stem-${p.key}`}
              x1={p.x}
              y1={p.y + 18}
              x2={200 + (p.x - 200) * 0.14}
              y2={398}
              stroke="#4E6B52"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.88"
            />
          ))}

        {/* Tall Radiating Botanical Greenery & Wheat Sprigs (only when flowers are selected) */}
        {placed.length > 0 && (
          <g opacity="0.88">
          {/* Left Olive Branch */}
          <path d="M192 310 Q145 180 105 55" stroke="#4E6B52" strokeWidth="1.8" fill="none" />
          {[
            [168, 225, -35],
            [154, 185, 25],
            [142, 150, -35],
            [128, 115, 25],
            [115, 80, -30],
          ].map(([lx, ly, rot], i) => (
            <ellipse
              key={`ol-${i}`}
              cx={lx}
              cy={ly}
              rx="11"
              ry="4.5"
              fill="#526B59"
              stroke="#3B2E28"
              strokeOpacity="0.2"
              transform={`rotate(${rot} ${lx} ${ly})`}
            />
          ))}

          {/* Center Fern Frond */}
          <path d="M200 310 Q200 170 202 52" stroke="#526B59" strokeWidth="1.6" fill="none" />
          {[90, 110, 130, 150, 170, 190].map((fy) => (
            <g key={`fn-${fy}`}>
              <ellipse cx="191" cy={fy} rx="9" ry="2.6" fill="#6D8B74" transform={`rotate(-28 191 ${fy})`} />
              <ellipse cx="211" cy={fy} rx="9" ry="2.6" fill="#6D8B74" transform={`rotate(28 211 ${fy})`} />
            </g>
          ))}

          {/* Right Golden Wheat Sprig */}
          <path d="M208 305 Q248 165 280 50" stroke="#C3A46B" strokeWidth="1.8" fill="none" />
          {[72, 90, 108, 126, 144, 162].map((wy, i) => (
            <g key={`wh-${wy}`}>
              <ellipse
                cx={272 - i * 4.5}
                cy={wy}
                rx="6"
                ry="2.8"
                fill="#DFC07C"
                stroke="#3B2E28"
                strokeOpacity="0.18"
                transform={`rotate(-35 ${272 - i * 4.5} ${wy})`}
              />
              <ellipse
                cx={280 - i * 4.5}
                cy={wy + 4}
                rx="6"
                ry="2.8"
                fill="#D4B06A"
                stroke="#3B2E28"
                strokeOpacity="0.18"
                transform={`rotate(35 ${280 - i * 4.5} ${wy + 4})`}
              />
            </g>
          ))}
        </g>
        )}
      </svg>

      {/* Layered Botanical Blooms */}
      <div className="absolute inset-0 pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
        {placed.map((p, idx) => {
          const leftPct = (p.x / 400) * 100;
          const topPct = (p.y / 420) * 100;
          const zDepth =
            p.variety.category === 'focal'
              ? 38
              : p.variety.category === 'secondary'
                ? 22
                : 6;
          return (
            <motion.div
              key={p.key}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.75, y: 10 }}
              animate={{ opacity: 1, scale: p.scale, y: 0 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.5),
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                position: 'absolute',
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: `translate(-50%, -50%) translateZ(${zDepth}px) rotate(${p.rot}deg)`,
                filter: 'drop-shadow(0 8px 10px rgba(51,41,35,0.16))',
              }}
            >
              <FlowerIllustration
                type={p.variety.geometryType}
                color={p.color}
                className="w-14 h-14 sm:w-16 sm:h-16"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Front Overlapping Wrapping Folds & Detailed Ribbon Bow */}
      <svg
        viewBox="0 0 400 420"
        className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_14px_18px_rgba(51,41,35,0.18)]"
        style={{ transform: 'translateZ(52px)' }}
      >
        {/* Tucked Letter / Envelope inside the bouquet when a letter is attached */}
        {(config.giftMode === 'full-letter' || config.hasAttachedLetter) && (
          <motion.g
            initial={{ x: 236, y: 222, rotate: 14, scale: 1, opacity: 1 }}
            animate={
              letterPulled && !prefersReducedMotion
                ? {
                    x: [236, 232, 215, 200],
                    y: [222, 208, 120, 45],
                    rotate: [14, 6, -4, 0],
                    scale: [1, 1.06, 1.28, 1.45],
                    opacity: [1, 1, 1, 0],
                  }
                : { x: 236, y: 222, rotate: 14, scale: 1, opacity: 1 }
            }
            transition={{
              duration: 1.45,
              times: [0, 0.25, 0.7, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={onLetterClick}
            className={onLetterClick ? 'cursor-pointer pointer-events-auto' : undefined}
          >
            <rect
              x="0"
              y="0"
              width="52"
              height="36"
              rx="2"
              fill="#FAF6F0"
              stroke="#C3A46B"
              strokeWidth="1.2"
            />
            <path d="M0 0 L26 20 L52 0" fill="none" stroke="#C3A46B" strokeWidth="1.1" />
            <circle cx="26" cy="18" r="4.5" fill="#A64D58" />
          </motion.g>
        )}

        {/* Rounded Front Wrapping Cup (only when wrapped) */}
        {showWrap && (
          <>
            <path
              d="M110 228 Q200 278 290 228 C276 282, 244 324, 230 356 L170 356 C156 324, 124 282, 110 228 Z"
              fill={wrap.color}
              stroke={wrap.accent}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M132 246 Q200 284 268 246"
              fill="none"
              stroke="#3B2E28"
              strokeOpacity="0.12"
              strokeWidth="1.2"
            />
          </>
        )}
        <path
          d="M170 296 Q200 305 230 296 L234 312 Q200 321 166 312 Z"
          fill={config.ribbonColor}
          stroke="#3B2E28"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        {/* Bow Loops */}
        <path
          d="M200 303 C168 278, 140 295, 158 316 C170 328, 192 313, 200 303 Z"
          fill={config.ribbonColor}
          stroke="#3B2E28"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />
        <path
          d="M200 303 C232 278, 260 295, 242 316 C230 328, 208 313, 200 303 Z"
          fill={config.ribbonColor}
          stroke="#3B2E28"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />
        {/* Bow Tails */}
        <path
          d="M195 310 L166 372 L182 364 L199 314 Z"
          fill={config.ribbonColor}
          stroke="#3B2E28"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <path
          d="M205 310 L234 372 L218 364 L201 314 Z"
          fill={config.ribbonColor}
          stroke="#3B2E28"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="305"
          r="7.5"
          fill={config.ribbonColor}
          stroke="#3B2E28"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      </svg>
      </motion.div>
    </div>
  );
};
