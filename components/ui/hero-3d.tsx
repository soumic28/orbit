"use client";
import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Environment, Stars, Sparkles, Html, OrbitControls, Trail, Text, MeshDistortMaterial } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Layers, MessageSquare, CheckSquare, Layout, Slack as SlackIcon } from "lucide-react";

// Company Data with Icons
const COMPANIES = [
    { name: "Jira", color: "#0052CC", icon: Layout, radius: 8, speed: 0.4, size: 0.8 },
    { name: "ClickUp", color: "#7B68EE", icon: CheckSquare, radius: 11, speed: 0.3, size: 0.7 },
    { name: "Teams", color: "#6264A7", icon: MessageSquare, radius: 14, speed: 0.25, size: 0.9 },
    { name: "Slack", color: "#E01E5A", icon: SlackIcon, radius: 17, speed: 0.2, size: 0.75 },
    { name: "Notion", color: "#000000", icon: Layers, radius: 20, speed: 0.15, size: 0.85 },
];

const Planet = ({ company, index }: { company: typeof COMPANIES[0], index: number }) => {
    const planetRef = useRef<THREE.Group>(null);
    const [hovered, setHovered] = useState(false);

    // Random initial angle to spread them out
    const initialAngle = useMemo(() => Math.random() * Math.PI * 2, []);

    useFrame((state) => {
        if (planetRef.current) {
            const t = state.clock.getElapsedTime() * company.speed + initialAngle;
            const x = Math.cos(t) * company.radius;
            const z = Math.sin(t) * company.radius;
            planetRef.current.position.set(x, 0, z);
            planetRef.current.rotation.y += 0.02;
        }
    });

    return (
        <group>
            {/* Orbit Ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[company.radius - 0.02, company.radius + 0.02, 128]} />
                <meshBasicMaterial color="#ffffff" opacity={0.05} transparent side={THREE.DoubleSide} />
            </mesh>

            <group ref={planetRef}>
                <Trail
                    width={2}
                    length={8}
                    color={new THREE.Color(company.color)}
                    attenuation={(t) => t * t}
                >
                    {/* Planet Sphere - Glassy Look */}
                    <mesh
                        onPointerOver={() => setHovered(true)}
                        onPointerOut={() => setHovered(false)}
                    >
                        <sphereGeometry args={[company.size, 32, 32]} />
                        <meshPhysicalMaterial
                            color={company.color}
                            emissive={company.color}
                            emissiveIntensity={hovered ? 2 : 0.5}
                            roughness={0.1}
                            metalness={0.8}
                            clearcoat={1}
                            clearcoatRoughness={0}
                        />
                    </mesh>
                </Trail>

                {/* Floating Label/Icon */}
                <Html position={[0, company.size + 0.8, 0]} center distanceFactor={15}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="pointer-events-none"
                    >
                        <div className={`
                            flex flex-col items-center gap-1 transition-all duration-300
                            ${hovered ? 'scale-110' : 'scale-100 opacity-80'}
                        `}>
                            <div className="p-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                                <company.icon size={16} color={company.color} />
                            </div>
                            <span className="text-[10px] font-bold text-white bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm border border-white/5">
                                {company.name}
                            </span>
                        </div>
                    </motion.div>
                </Html>
            </group>
        </group>
    );
};

const OrbitDeskCore = () => {
    const coreRef = useRef<THREE.Group>(null);
    const ringRef1 = useRef<THREE.Mesh>(null);
    const ringRef2 = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (coreRef.current) {
            coreRef.current.rotation.y += 0.005;
        }
        if (ringRef1.current) {
            ringRef1.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.5;
            ringRef1.current.rotation.y += 0.02;
        }
        if (ringRef2.current) {
            ringRef2.current.rotation.x = Math.cos(state.clock.getElapsedTime() * 0.4) * 0.5;
            ringRef2.current.rotation.y -= 0.015;
        }
    });

    return (
        <group ref={coreRef}>
            {/* Central Shiny Core */}
            <mesh>
                <sphereGeometry args={[2, 64, 64]} />
                <meshPhysicalMaterial
                    color="#7b2dff"
                    emissive="#7b2dff"
                    emissiveIntensity={1}
                    roughness={0.1}
                    metalness={0.8}
                    clearcoat={1}
                    clearcoatRoughness={0}
                    toneMapped={false}
                />
            </mesh>

            {/* Inner Tech Rings */}
            <mesh ref={ringRef1} rotation={[0.5, 0, 0]}>
                <torusGeometry args={[3.5, 0.05, 16, 100]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} toneMapped={false} />
            </mesh>
            <mesh ref={ringRef2} rotation={[-0.5, 0, 0]}>
                <torusGeometry args={[4.2, 0.05, 16, 100]} />
                <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={2} toneMapped={false} />
            </mesh>

            {/* 3D Text Label - True 3D Object */}
            <group rotation={[0, 0, 0]}>
                <Text
                    position={[0, 0, 2.5]}
                    fontSize={1.2}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    fontWeight="bold"
                >
                    OrbitDesk
                    <meshStandardMaterial emissive="white" emissiveIntensity={0.5} toneMapped={false} />
                </Text>
                <Text
                    position={[0, -0.8, 2.5]}
                    fontSize={0.2}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    letterSpacing={0.2}
                >
                    CONTROL CENTER
                    <meshStandardMaterial emissive="white" emissiveIntensity={0.5} toneMapped={false} />
                </Text>
            </group>

            {/* Containment Field Sparkles */}
            <Sparkles count={100} scale={6} size={4} speed={0.4} opacity={0.5} color="#a855f7" />

            {/* Outer Glow Halo */}
            <mesh scale={[1.5, 1.5, 1.5]}>
                <sphereGeometry args={[2, 64, 64]} />
                <meshBasicMaterial
                    color="#7b2dff"
                    transparent
                    opacity={0.1}
                    side={THREE.BackSide}
                />
            </mesh>
            <pointLight intensity={5} distance={50} decay={2} color="#a855f7" />
        </group>
    );
};

const SolarSystem = () => {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            // Slow tilt animation for the whole system
            groupRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
            groupRef.current.rotation.x = Math.PI * 0.1 + Math.cos(state.clock.getElapsedTime() * 0.15) * 0.02;
        }
    });

    return (
        <group ref={groupRef}>
            <OrbitDeskCore />
            {COMPANIES.map((company, i) => (
                <Planet key={company.name} company={company} index={i} />
            ))}
        </group>
    );
};

export const Hero3D = () => {
    return (
        <div className="w-full h-full flex items-center justify-center relative z-10">
            <Canvas gl={{ antialias: false, toneMapping: THREE.ReinhardToneMapping, toneMappingExposure: 1.5 }}>
                <PerspectiveCamera makeDefault position={[0, 15, 35]} fov={45} />
                <Environment preset="city" />

                <ambientLight intensity={0.1} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#fff" />

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    minPolarAngle={Math.PI / 4}
                    maxPolarAngle={Math.PI / 2}
                    autoRotate={true}
                    autoRotateSpeed={0.3}
                />

                <Float speed={1} rotationIntensity={0.1} floatIntensity={0.1}>
                    <SolarSystem />
                </Float>

                <Sparkles count={500} scale={50} size={2} speed={0.2} opacity={0.5} color="#d8b4fe" />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <EffectComposer disableNormalPass>
                    <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} radius={0.4} />
                </EffectComposer>
            </Canvas>
        </div>
    );
};
