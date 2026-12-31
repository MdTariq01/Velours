import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { TypographyAnimationConfig } from '../../types/letter';

interface AnimatedTextProps {
  text: string;
  config?: TypographyAnimationConfig;
  area: 'heading' | 'greeting' | 'body' | 'signature';
  className?: string;
  style?: React.CSSProperties;
  replayKey?: number;
}

const SPEED_MULTIPLIER: Record<'slow' | 'normal' | 'fast', number> = {
  slow: 1.5,
  normal: 1,
  fast: 0.55,
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  config,
  area,
  className = '',
  style,
  replayKey = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (
    !config ||
    config.preset === 'none' ||
    prefersReducedMotion ||
    (config.scope !== 'all' && config.scope !== area)
  ) {
    return (
      <span className={className} style={style}>
        {text}
      </span>
    );
  }

  const mult = SPEED_MULTIPLIER[config.speed || 'normal'];
  const delaySec = (config.startDelayMs || 0) / 1000;

  if (config.preset === 'char-by-char' || config.preset === 'typewriter') {
    const chars = Array.from(text);
    const step = (config.preset === 'typewriter' ? 0.032 : 0.024) * mult;
    return (
      <span key={replayKey} className={className} style={style}>
        {chars.map((char, idx) => (
          <motion.span
            key={`${idx}-${char}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: config.preset === 'typewriter' ? 0.04 : 0.18 * mult,
              delay: delaySec + idx * step,
            }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    );
  }

  if (config.preset === 'word-by-word' || config.preset === 'handwriting') {
    const words = text.split(/(\s+)/);
    const step = 0.075 * mult;
    return (
      <span key={replayKey} className={className} style={style}>
        {words.map((word, idx) => (
          <motion.span
            key={`${idx}-${word}`}
            initial={{
              opacity: 0,
              y: config.preset === 'handwriting' ? 4 : 0,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.32 * mult,
              delay: delaySec + idx * step,
              ease: 'easeOut',
            }}
            className="inline-block whitespace-pre"
          >
            {word}
          </motion.span>
        ))}
      </span>
    );
  }

  if (config.preset === 'blur-to-clear') {
    return (
      <motion.span
        key={replayKey}
        initial={{ opacity: 0, filter: 'blur(6px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.75 * mult, delay: delaySec, ease: 'easeOut' }}
        className={`inline-block ${className}`}
        style={style}
      >
        {text}
      </motion.span>
    );
  }

  if (config.preset === 'soft-upward' || config.preset === 'line-by-line') {
    return (
      <motion.span
        key={replayKey}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 * mult, delay: delaySec, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${className}`}
        style={style}
      >
        {text}
      </motion.span>
    );
  }

  if (config.preset === 'cinematic') {
    return (
      <motion.span
        key={replayKey}
        initial={{ opacity: 0, letterSpacing: '0.08em' }}
        animate={{ opacity: 1, letterSpacing: 'normal' }}
        transition={{ duration: 0.9 * mult, delay: delaySec, ease: 'easeOut' }}
        className={`inline-block ${className}`}
        style={style}
      >
        {text}
      </motion.span>
    );
  }

  if (config.preset === 'gentle-float') {
    return (
      <motion.span
        key={replayKey}
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3.5 * mult, repeat: Infinity, ease: 'easeInOut' }}
        className={`inline-block ${className}`}
        style={style}
      >
        {text}
      </motion.span>
    );
  }

  if (config.preset === 'highlighted') {
    return (
      <motion.span
        key={replayKey}
        initial={{ backgroundSize: '0% 100%' }}
        animate={{ backgroundSize: '100% 100%' }}
        transition={{ duration: 0.85 * mult, delay: delaySec, ease: 'easeOut' }}
        className={`inline-block bg-gradient-to-r from-[#D99AA5]/25 to-[#D99AA5]/25 bg-no-repeat bg-left-bottom ${className}`}
        style={style}
      >
        {text}
      </motion.span>
    );
  }

  // Default: fade-in
  return (
    <motion.span
      key={replayKey}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.65 * mult, delay: delaySec }}
      className={`inline-block ${className}`}
      style={style}
    >
      {text}
    </motion.span>
  );
};

interface AnimatedSignatureProps {
  signature: string;
  accentColor: string;
  fontFamily: string;
  drawEnabled?: boolean;
  replayKey?: number;
}

export const AnimatedSignature: React.FC<AnimatedSignatureProps> = ({
  signature,
  accentColor,
  fontFamily,
  drawEnabled = true,
  replayKey = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (!drawEnabled || prefersReducedMotion) {
    return (
      <p className="text-3xl sm:text-4xl" style={{ fontFamily, color: accentColor }}>
        {signature}
      </p>
    );
  }

  return (
    <div key={replayKey} className="inline-block">
      <motion.p
        initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="text-3xl sm:text-4xl"
        style={{ fontFamily, color: accentColor }}
      >
        {signature}
      </motion.p>
      <svg
        viewBox="0 0 180 12"
        className="w-36 h-3 mt-1 opacity-60"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M2 8 Q 60 2, 178 7"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
};
