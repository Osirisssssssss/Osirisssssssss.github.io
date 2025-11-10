"use client";
import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

function MarsModel() {
  const { scene } = useGLTF("/assets/gltf/mars/Mars_1_6792.glb");
  const marsRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (marsRef.current) {
      // Slow rotation
      marsRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={marsRef} scale={3} position={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

export default function Mars3D() {
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      camera={{ position: [0, 0, 8], fov: 50 }}
    >
      <Suspense fallback={null}>
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffaa77" />
        <pointLight position={[-5, 0, 5]} intensity={0.5} color="#ff8844" />
        
        <MarsModel />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  );
}
