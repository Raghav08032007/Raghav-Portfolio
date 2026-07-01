import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

// The signature object: a "data reel" — a torus (film reel) with an
// orbiting faceted icosahedron core (the engineer's mind / ML model), lit
// like a spotlight pool on a sound stage. Reacts subtly to pointer position.
function FilmReel() {
  const reelRef = useRef();
  const coreRef = useRef();
  const ringRef = useRef();
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (reelRef.current) {
      reelRef.current.rotation.z += delta * 0.18;
      reelRef.current.rotation.x = THREE.MathUtils.lerp(reelRef.current.rotation.x, pointer.y * 0.25, 0.04);
      reelRef.current.rotation.y = THREE.MathUtils.lerp(reelRef.current.rotation.y, pointer.x * 0.3, 0.04);
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.25;
      coreRef.current.rotation.y += delta * 0.32;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.1;
    }
  });

  return (
    <group>
      <group ref={reelRef}>
        <mesh>
          <torusGeometry args={[2.1, 0.06, 16, 100]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.25} emissive="#3A2A0A" emissiveIntensity={0.4} />
        </mesh>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <mesh key={deg} rotation={[0, 0, (deg * Math.PI) / 180]}>
            <boxGeometry args={[1.9, 0.035, 0.035]} />
            <meshStandardMaterial color="#8C8478" metalness={0.7} roughness={0.4} />
          </mesh>
        ))}
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <mesh key={deg} position={[Math.cos(rad) * 1.3, Math.sin(rad) * 1.3, 0]}>
              <torusGeometry args={[0.22, 0.04, 8, 24]} />
              <meshStandardMaterial color="#0B0A08" metalness={0.6} roughness={0.5} />
            </mesh>
          );
        })}
      </group>

      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={coreRef} scale={0.95}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshDistortMaterial
            color="#D4AF37"
            emissive="#5C1818"
            emissiveIntensity={0.3}
            metalness={0.6}
            roughness={0.15}
            distort={0.28}
            speed={1.6}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[3.1, 0.008, 8, 120]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

function Rig() {
  useFrame(({ camera, clock }) => {
    camera.position.x = Math.sin(clock.elapsedTime * 0.08) * 0.4;
    camera.position.y = Math.cos(clock.elapsedTime * 0.06) * 0.2;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

const HeroScene = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={0.25} />
        <spotLight position={[5, 6, 5]} angle={0.35} penumbra={0.7} intensity={3.2} color="#F2C14E" />
        <pointLight position={[-5, -3, -4]} intensity={0.6} color="#5C1818" />
        <Sparkles count={60} scale={[8, 8, 8]} size={2} speed={0.25} opacity={0.4} color="#D4AF37" />
        <FilmReel />
        <Rig />
        <Environment preset="city" environmentIntensity={0.15} />
      </Canvas>
    </div>
  );
};

export default HeroScene;
