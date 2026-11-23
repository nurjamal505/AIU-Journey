"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars, Text } from "@react-three/drei";
import { useMemo, useState } from "react";
import * as THREE from "three";
import type { Milestone } from "@/data/demo";

function Avatar({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.72, 0]} castShadow>
        <capsuleGeometry args={[0.28, 0.55, 5, 10]} />
        <meshStandardMaterial color="#7ce0c2" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <sphereGeometry args={[0.25, 24, 24]} />
        <meshStandardMaterial color="#d9a27c" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.39, 0.2]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color="#111827" />
      </mesh>
      <mesh position={[0.1, 1.39, 0.2]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color="#111827" />
      </mesh>
      <mesh position={[0, 1.62, 0]}>
        <sphereGeometry args={[0.27, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
        <meshStandardMaterial color="#263957" />
      </mesh>
    </group>
  );
}

function MilestoneNode({ item, selected, onClick }: { item: Milestone; selected: boolean; onClick: () => void }) {
  const color = item.status === "completed" ? "#78e0c0" : item.status === "current" ? "#f5c66b" : "#52627b";
  return (
    <group position={[item.x, 0.18, item.z]} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.47, 0.47, 0.12, 32]} />
        <meshStandardMaterial color={selected ? "#ffffff" : color} emissive={color} emissiveIntensity={selected ? 0.55 : 0.15} />
      </mesh>
      <Float speed={1.4} floatIntensity={0.15}>
        <mesh position={[0, 0.55, 0]}>
          <icosahedronGeometry args={[0.22, 1]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
        </mesh>
      </Float>
      <Text position={[0, 1.05, 0]} fontSize={0.22} color="#e7eefb" anchorX="center" maxWidth={2.4} textAlign="center">
        {item.title}
      </Text>
    </group>
  );
}

function Scene({ milestones, selectedId, onSelect }: { milestones: Milestone[]; selectedId: string; onSelect: (id: string) => void }) {
  const selected = milestones.find((m) => m.id === selectedId) ?? milestones[0];
  const curve = useMemo(() => new THREE.CatmullRomCurve3(milestones.map((m) => new THREE.Vector3(m.x, 0.05, m.z))), [milestones]);
  const points = curve.getPoints(100);
  const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
  const avatarPosition: [number, number, number] = [selected.x, 0, selected.z];
  return (
    <>
      <color attach="background" args={["#0b1424"]} />
      <fog attach="fog" args={["#0b1424", 12, 28]} />
      <ambientLight intensity={1.25} />
      <directionalLight position={[5, 9, 5]} intensity={2.2} castShadow />
      <Stars radius={45} depth={18} count={650} factor={2} fade />
      <gridHelper args={[30, 30, "#23354c", "#17263a"]} position={[0, -0.04, 0]} />
      <mesh geometry={lineGeometry}>
        <meshBasicMaterial color="#4b9f91" />
      </mesh>
      {milestones.map((m) => <MilestoneNode key={m.id} item={m} selected={m.id === selectedId} onClick={() => onSelect(m.id)} />)}
      <Avatar position={avatarPosition} />
      <OrbitControls enablePan={false} minDistance={7} maxDistance={15} maxPolarAngle={Math.PI / 2.05} />
    </>
  );
}

export default function JourneyScene({ milestones, selectedId, onSelect }: { milestones: Milestone[]; selectedId: string; onSelect: (id: string) => void }) {
  return (
    <div className="scene-wrap">
      <Canvas camera={{ position: [0, 9, 11], fov: 43 }} shadows dpr={[1, 1.7]}>
        <Scene milestones={milestones} selectedId={selectedId} onSelect={onSelect} />
      </Canvas>
      <div className="scene-hint">Drag to explore · Select a glowing milestone</div>
    </div>
  );
}
