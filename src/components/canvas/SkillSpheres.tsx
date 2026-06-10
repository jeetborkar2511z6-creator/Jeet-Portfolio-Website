"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Text } from "@react-three/drei";
import { useState, useRef } from "react";
import * as THREE from "three";

const skills = [
  { name: "React", position: [-4, 2, 0], color: "#61dafb" },
  { name: "Next.js", position: [4, 1, 0], color: "#ffffff" },
  { name: "AI", position: [0, 3, -2], color: "#00f3ff" },
  { name: "Python", position: [-3, -2, 1], color: "#ffde57" },
  { name: "Node.js", position: [3, -2, -1], color: "#339933" },
  { name: "Supabase", position: [0, -3, 2], color: "#3ecf8e" },
  { name: "Three.js", position: [-5, 0, -3], color: "#049ef4" },
  { name: "Tailwind", position: [5, 0, 2], color: "#38bdf8" },
];

function SkillSphere({ position, color, name }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[1, 64, 64]}
          onPointerOver={() => setHover(true)}
          onPointerOut={() => setHover(false)}
        >
          <MeshDistortMaterial
            color={hovered ? color : "#1a1a2e"}
            emissive={hovered ? color : "#000000"}
            emissiveIntensity={hovered ? 2 : 0}
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            wireframe={!hovered}
          />
        </Sphere>
        <Text
          position={[0, 0, 1.2]}
          fontSize={0.4}
          color={hovered ? "#ffffff" : color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {name}
        </Text>
      </group>
    </Float>
  );
}

export default function SkillSpheres() {
  return (
    <div className="w-full h-[600px] relative z-20">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#00f3ff" />
        {skills.map((skill, index) => (
          <SkillSphere key={index} {...skill} />
        ))}
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
