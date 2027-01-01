'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import type { Mesh } from 'three';

interface AmbientGoldGeometryProps {
  reducedMotion?: boolean;
}

export function AmbientGoldGeometry({ reducedMotion = false }: AmbientGoldGeometryProps) {
  const outerRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.22;
      outerRef.current.rotation.x += delta * 0.08;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.15;
    }
  });

  return (
    <>
      <color attach="background" args={['#080808']} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 4]} intensity={1.8} color="#F1EEE8" />
      <pointLight position={[-4, -3, -2]} intensity={1.2} color="#C5A66A" />

      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.25}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        <group>
          <mesh ref={outerRef}>
            <torusKnotGeometry args={[1.15, 0.26, 160, 24]} />
            <meshStandardMaterial
              color="#C5A66A"
              metalness={0.88}
              roughness={0.24}
            />
          </mesh>
          <mesh ref={innerRef} scale={1.9}>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color="#222222"
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
        </group>
      </Float>

      <Environment preset="studio" />
    </>
  );
}
