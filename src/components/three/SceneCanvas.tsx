'use client';

import dynamic from 'next/dynamic';
import { Suspense, useSyncExternalStore } from 'react';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { WebGLFallback } from '@/components/three/WebGLFallback';

const R3FCanvas = dynamic(
  () => import('@react-three/fiber').then((mod) => mod.Canvas),
  { ssr: false }
);

const AmbientGoldGeometry = dynamic(
  () =>
    import('@/components/three/AmbientGoldGeometry').then(
      (mod) => mod.AmbientGoldGeometry
    ),
  { ssr: false }
);

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface SceneCanvasProps {
  className?: string;
  label?: string;
}

export function SceneCanvas({
  className = 'h-[320px] w-full',
  label = 'ALTIORA 3D Studio Preview',
}: SceneCanvasProps) {
  const reducedMotion = useReducedMotionPref();
  const webglReady = useSyncExternalStore(
    () => () => {},
    () => detectWebGL(),
    () => false
  );

  if (!webglReady) {
    return (
      <div className={className}>
        <WebGLFallback label={label} />
      </div>
    );
  }

  return (
    <div className={`${className} overflow-hidden rounded-2xl border border-[#F1EEE8]/10 bg-[#080808]`}>
      <Suspense fallback={<WebGLFallback label={label} />}>
        <R3FCanvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <AmbientGoldGeometry reducedMotion={reducedMotion} />
        </R3FCanvas>
      </Suspense>
    </div>
  );
}
