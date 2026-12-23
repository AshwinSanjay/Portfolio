import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMotionPreference } from '../../context/MotionContext';

const ParticleField = ({ count = 350 }) => {
  const pointsRef = useRef();

  // Generate particle positions, colors, and speeds
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const crimsonBright = new THREE.Color('#FF1F2D');
    const crimsonDeep = new THREE.Color('#8C0A13');
    const whiteSpark = new THREE.Color('#FFF5F5');

    for (let i = 0; i < count; i++) {
      // Spread across a 3D cylinder
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 14;
      pos[i3 + 1] = (Math.random() - 0.5) * 10;
      pos[i3 + 2] = (Math.random() - 0.5) * 8 - 2;

      // Color variation
      const r = Math.random();
      let chosenColor;
      if (r < 0.6) chosenColor = crimsonBright;
      else if (r < 0.9) chosenColor = crimsonDeep;
      else chosenColor = whiteSpark;

      col[i3] = chosenColor.r;
      col[i3 + 1] = chosenColor.g;
      col[i3 + 2] = chosenColor.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    // Gentle drift and cursor interaction
    pointsRef.current.rotation.y += delta * 0.05;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.15,
      0.05
    );
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      state.pointer.x * 0.25,
      0.05
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.065}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export const HeroCanvas3D = () => {
  const { motionEnabled } = useMotionPreference();

  if (!motionEnabled) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden opacity-70" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
      >
        <ParticleField count={260} />
      </Canvas>
    </div>
  );
};
