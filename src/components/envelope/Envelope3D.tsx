import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type EnvelopeStage =
  | 'waiting'
  | 'anticipation'
  | 'seal-breaking'
  | 'flap-opening'
  | 'letter-emerging'
  | 'unfolding'
  | 'reading';

interface Envelope3DProps {
  stage: EnvelopeStage;
  bodyColor: string;
  flapColor: string;
  innerColor: string;
  sealColor: string;
  interactive?: boolean;
  onClick?: () => void;
}

function createTriangleShape(points: [number, number][]): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();
  return shape;
}

export const Envelope3D: React.FC<Envelope3DProps> = ({
  stage,
  bodyColor,
  flapColor,
  innerColor,
  sealColor,
  interactive = true,
  onClick,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const flapRef = useRef<THREE.Group>(null);
  const sealRef = useRef<THREE.Group>(null);
  const letterRef = useRef<THREE.Group>(null);

  const width = 3.2;
  const height = 2.05;
  const halfW = width / 2;
  const halfH = height / 2;

  const geometries = useMemo(() => {
    const leftFold = new THREE.ShapeGeometry(
      createTriangleShape([
        [-halfW, -halfH],
        [-halfW, halfH],
        [0.08, 0],
      ])
    );
    const rightFold = new THREE.ShapeGeometry(
      createTriangleShape([
        [halfW, -halfH],
        [halfW, halfH],
        [-0.08, 0],
      ])
    );
    const bottomFold = new THREE.ShapeGeometry(
      createTriangleShape([
        [-halfW, -halfH],
        [halfW, -halfH],
        [0, 0.22],
      ])
    );
    // Top flap pivoted at y = 0 (which sits at +halfH)
    const topFlap = new THREE.ShapeGeometry(
      createTriangleShape([
        [-halfW, 0],
        [halfW, 0],
        [0, -1.12],
      ])
    );
    return { leftFold, rightFold, bottomFold, topFlap };
  }, [halfW, halfH]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (rootRef.current) {
      // Gentle float when waiting
      const floatY = stage === 'waiting' ? Math.sin(t * 1.4) * 0.06 : 0;
      const targetY =
        stage === 'anticipation'
          ? -0.05
          : stage === 'letter-emerging' || stage === 'unfolding'
            ? -0.45
            : floatY;

      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        dt * 5
      );

      // Subtle pointer tilt
      const pointerX = interactive ? state.pointer.x * 0.14 : 0;
      const pointerY = interactive ? state.pointer.y * 0.08 : 0;
      const targetRotY = stage === 'waiting' ? pointerX : 0;
      const targetRotX = stage === 'waiting' ? -pointerY + 0.06 : 0.04;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        dt * 4
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        dt * 4
      );
    }

    // Wax seal breaking animation
    if (sealRef.current) {
      const sealBroken =
        stage === 'seal-breaking' ||
        stage === 'flap-opening' ||
        stage === 'letter-emerging' ||
        stage === 'unfolding' ||
        stage === 'reading';

      const targetScale = sealBroken ? 0.001 : stage === 'anticipation' ? 1.12 : 1;
      sealRef.current.scale.setScalar(
        THREE.MathUtils.lerp(sealRef.current.scale.x, targetScale, dt * 8)
      );
      sealRef.current.rotation.z = THREE.MathUtils.lerp(
        sealRef.current.rotation.z,
        sealBroken ? 0.45 : 0,
        dt * 6
      );
    }

    // Top flap hinge rotation
    if (flapRef.current) {
      const flapOpen =
        stage === 'flap-opening' ||
        stage === 'letter-emerging' ||
        stage === 'unfolding' ||
        stage === 'reading';

      const targetFlapRotX = flapOpen ? -Math.PI * 0.92 : 0;
      flapRef.current.rotation.x = THREE.MathUtils.lerp(
        flapRef.current.rotation.x,
        targetFlapRotX,
        dt * 5.5
      );
    }

    // Letter emerging from inside
    if (letterRef.current) {
      const emerging = stage === 'letter-emerging' || stage === 'unfolding' || stage === 'reading';
      const targetLetterY = emerging ? 1.65 : 0.02;
      const targetLetterZ = emerging ? 0.25 : 0.015;
      const targetLetterScale = stage === 'unfolding' ? 1.18 : 1;

      letterRef.current.position.y = THREE.MathUtils.lerp(
        letterRef.current.position.y,
        targetLetterY,
        dt * 4.5
      );
      letterRef.current.position.z = THREE.MathUtils.lerp(
        letterRef.current.position.z,
        targetLetterZ,
        dt * 4.5
      );
      letterRef.current.scale.setScalar(
        THREE.MathUtils.lerp(letterRef.current.scale.x, targetLetterScale, dt * 4)
      );
    }
  });

  return (
    <group
      ref={rootRef}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
      onPointerOver={() => {
        if (interactive) document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Back panel */}
      <mesh position={[0, 0, -0.02]} receiveShadow castShadow>
        <boxGeometry args={[width, height, 0.02]} />
        <meshStandardMaterial color={bodyColor} roughness={0.85} metalness={0.02} />
      </mesh>

      {/* Inner lining */}
      <mesh position={[0, 0, 0.0]}>
        <planeGeometry args={[width - 0.06, height - 0.06]} />
        <meshStandardMaterial color={innerColor} roughness={0.9} />
      </mesh>

      {/* Letter inside */}
      <group ref={letterRef} position={[0, 0.02, 0.015]}>
        <mesh castShadow>
          <boxGeometry args={[width - 0.26, height - 0.24, 0.012]} />
          <meshStandardMaterial color="#FAF6F0" roughness={0.82} />
        </mesh>
        {/* Subtle decorative lines on emerging letter */}
        <mesh position={[0, 0.32, 0.008]}>
          <planeGeometry args={[1.4, 0.025]} />
          <meshBasicMaterial color={sealColor} opacity={0.45} transparent />
        </mesh>
        <mesh position={[0, 0.14, 0.008]}>
          <planeGeometry args={[1.9, 0.018]} />
          <meshBasicMaterial color="#8B8177" opacity={0.35} transparent />
        </mesh>
        <mesh position={[0, -0.02, 0.008]}>
          <planeGeometry args={[1.7, 0.018]} />
          <meshBasicMaterial color="#8B8177" opacity={0.35} transparent />
        </mesh>
      </group>

      {/* Left & Right side folds */}
      <mesh geometry={geometries.leftFold} position={[0, 0, 0.032]} receiveShadow>
        <meshStandardMaterial color={bodyColor} roughness={0.84} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={geometries.rightFold} position={[0, 0, 0.034]} receiveShadow>
        <meshStandardMaterial color={bodyColor} roughness={0.84} side={THREE.DoubleSide} />
      </mesh>

      {/* Bottom fold */}
      <mesh geometry={geometries.bottomFold} position={[0, 0, 0.042]} receiveShadow>
        <meshStandardMaterial color={flapColor} roughness={0.82} side={THREE.DoubleSide} />
      </mesh>

      {/* Small postal stamp */}
      <group position={[halfW - 0.36, -halfH + 0.36, 0.048]}>
        <mesh>
          <planeGeometry args={[0.32, 0.38]} />
          <meshStandardMaterial color="#FAF6F0" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[0.24, 0.3]} />
          <meshStandardMaterial color={sealColor} roughness={0.7} opacity={0.75} transparent />
        </mesh>
      </group>

      {/* Hinged Top Flap */}
      <group ref={flapRef} position={[0, halfH, 0.05]}>
        <mesh geometry={geometries.topFlap} castShadow receiveShadow>
          <meshStandardMaterial color={flapColor} roughness={0.8} side={THREE.DoubleSide} />
        </mesh>

        {/* Embossed Wax Seal */}
        <group ref={sealRef} position={[0, -0.96, 0.028]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.22, 0.24, 0.04, 28]} />
            <meshStandardMaterial color={sealColor} roughness={0.38} metalness={0.12} />
          </mesh>
          <mesh position={[0, 0.022, 0]}>
            <torusGeometry args={[0.14, 0.018, 12, 28]} />
            <meshStandardMaterial color={sealColor} roughness={0.32} metalness={0.18} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
