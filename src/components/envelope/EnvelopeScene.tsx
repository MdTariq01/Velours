import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import { Envelope3D, type EnvelopeStage } from './Envelope3D';
import { ENVELOPE_OPTIONS } from '../../data/designPresets';
import type { EnvelopeStyleId } from '../../types/letter';

interface EnvelopeSceneProps {
  envelopeStyle: EnvelopeStyleId;
  sealColor?: string;
  stage?: EnvelopeStage;
  interactive?: boolean;
  onEnvelopeClick?: () => void;
  className?: string;
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export const EnvelopeScene: React.FC<EnvelopeSceneProps> = ({
  envelopeStyle,
  sealColor,
  stage = 'waiting',
  interactive = true,
  onEnvelopeClick,
  className = 'h-[360px] w-full',
}) => {
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebGLSupported(checkWebGLSupport());
    setIsMobile(/iPhone|iPad|Android/i.test(navigator.userAgent));
  }, []);

  const option =
    ENVELOPE_OPTIONS.find((e) => e.id === envelopeStyle) ?? ENVELOPE_OPTIONS[0];
  const activeSeal = sealColor || option.defaultSeal;

  if (!webGLSupported) {
    return (
      <div
        onClick={onEnvelopeClick}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        onKeyDown={(e) => {
          if (interactive && onEnvelopeClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onEnvelopeClick();
          }
        }}
        className={`${className} flex items-center justify-center cursor-pointer`}
      >
        <div
          className="relative w-72 h-44 rounded-sm shadow-xl border border-[#49352F]/10 flex items-center justify-center transition-transform duration-500 hover:-translate-y-1"
          style={{ backgroundColor: option.bodyColor }}
        >
          <div
            className="w-12 h-12 rounded-full shadow-md flex items-center justify-center text-white text-xs tracking-widest"
            style={{ backgroundColor: activeSeal }}
          >
            V
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.25, 4.7], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.15}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-3, 2, 3]} intensity={0.4} color="#FFF3E0" />
        <Suspense fallback={null}>
          <Envelope3D
            stage={stage}
            bodyColor={option.bodyColor}
            flapColor={option.flapColor}
            innerColor={option.innerColor}
            sealColor={activeSeal}
            interactive={interactive}
            onClick={onEnvelopeClick}
          />
          <ContactShadows
            position={[0, -1.35, 0]}
            opacity={0.28}
            scale={7}
            blur={2.4}
            far={3}
          />
          <Environment preset="apartment" />
        </Suspense>
      </Canvas>
    </div>
  );
};
