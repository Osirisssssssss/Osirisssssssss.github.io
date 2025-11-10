"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, Stars } from "@react-three/drei";
import * as THREE from "three";
import { Suspense } from "react";

function JWST() {
  const gltf = useGLTF("/assets/gltf/jwst/scene.gltf");
  return <primitive object={gltf.scene} scale={0.18} rotation={[0.1, Math.PI / 5, 0]} position={[0, 0, 0]} />;
}

export default function Capsule3D() {
  return (
    <Canvas camera={{ position: [2.8, 0.8, 3.2], fov: 40 }} dpr={[1, 1.75]} shadows>
      <color attach="background" args={[0, 0, 0]} />
      <hemisphereLight args={[0xffffff, 0x080820, 0.6]} />
      <directionalLight position={[4, 3, 2.5]} intensity={1.2} castShadow color={new THREE.Color(1, 0.92, 0.85)} />
      <pointLight position={[-3, -2, -1]} intensity={0.7} color={new THREE.Color(0.5, 1, 1)} />
      <Suspense fallback={null}>
        <JWST />
        <Environment preset="city" />
      </Suspense>
      <Stars radius={60} depth={70} count={1400} factor={3.5} saturation={0} fade speed={0.2} />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

useGLTF.preload("/assets/gltf/jwst/scene.gltf");