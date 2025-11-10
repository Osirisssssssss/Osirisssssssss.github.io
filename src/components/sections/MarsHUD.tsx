"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";
import { Suspense, useRef } from "react";

function MarsModel() {
  const { scene } = useGLTF("/assets/gltf/mars/Mars_1_6792.glb");
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.15;
  });
  return <primitive ref={ref} object={scene} scale={0.012} position={[0, 0, 0]} />;
}

export default function MarsHUD() {
  return (
    <Canvas camera={{ position: [2, 0.8, 2.5], fov: 42 }} dpr={[1, 1.8]}>
      <color attach="background" args={[0, 0, 0]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[2.5, 2, 1]} intensity={1.2} color={new THREE.Color(1, 0.8, 0.6)} />
      <directionalLight position={[-2, -1, -2]} intensity={0.5} color={new THREE.Color(0.6, 0.9, 1)} />
      <Suspense fallback={null}>
        <MarsModel />
        <Environment preset="studio" />
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.35} />
    </Canvas>
  );
}

useGLTF.preload("/assets/gltf/mars/Mars_1_6792.glb");
