"use client";
import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Environment, Stars, Sparkles } from "@react-three/drei";
import * as THREE from "three";

// Procedural Tree Generation
const Tree = () => {
    const groupRef = useRef<THREE.Group>(null);

    // Generate tree geometry data
    const { lines, leaves } = useMemo(() => {
        const lines: any[] = [];
        const leaves: any[] = [];

        const generateBranch = (
            start: THREE.Vector3,
            angle: number,
            length: number,
            width: number,
            depth: number
        ) => {
            if (depth === 0) {
                // Add leaf cluster at the end
                for (let i = 0; i < 3; i++) {
                    leaves.push(start.clone().add(new THREE.Vector3(
                        (Math.random() - 0.5) * 0.5,
                        (Math.random() - 0.5) * 0.5,
                        (Math.random() - 0.5) * 0.5
                    )));
                }
                return;
            }

            const end = new THREE.Vector3(
                start.x + Math.sin(angle) * length,
                start.y + Math.cos(angle) * length,
                start.z + Math.sin(angle) * length * 0.5
            );

            // Add gravity effect for "hanging" branches
            if (depth < 4) {
                end.y -= length * 0.8; // More droop
            }

            lines.push({ start, end, width });

            // Branching
            const numBranches = 2;
            for (let i = 0; i < numBranches; i++) {
                const newAngle = angle + (Math.random() - 0.5) * 2.0; // Wider spread
                const newLength = length * 0.85;
                const newWidth = width * 0.7;
                generateBranch(end, newAngle, newLength, newWidth, depth - 1);
            }
        };

        // Start trunk
        generateBranch(new THREE.Vector3(0, -6, 0), 0, 3.5, 0.6, 6);

        return { lines, leaves };
    }, []);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05; // Slow rotation
        }
    });

    return (
        <group ref={groupRef}>
            {/* Branches - Shiny Black */}
            {lines.map((line, i) => {
                const curve = new THREE.LineCurve3(line.start, line.end);
                return (
                    <mesh key={i}>
                        <tubeGeometry args={[curve, 1, line.width, 8, false]} />
                        <meshStandardMaterial
                            color="#050505"
                            roughness={0.1}
                            metalness={0.9}
                            emissive="#1a1a1a"
                            emissiveIntensity={0.2}
                        />
                    </mesh>
                );
            })}

            {/* Leaves (Particles) - Purple */}
            <points>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={leaves.length}
                        args={[new Float32Array(leaves.flatMap((v) => [v.x, v.y, v.z])), 3]}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.25}
                    color="#7b2dff"
                    sizeAttenuation
                    transparent
                    opacity={0.9}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </points>
        </group>
    );
};

export const Hero3D = () => {
    return (
        <div className="w-full h-full flex items-center justify-center relative z-10">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 14]} />
                <Environment preset="night" />

                {/* Lighting for Shiny Effect */}
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
                <pointLight position={[-10, 5, 10]} intensity={2} color="#7b2dff" />
                <spotLight position={[0, 10, 0]} intensity={1} angle={0.5} penumbra={1} />

                <Float
                    speed={1}
                    rotationIntensity={0.2}
                    floatIntensity={0.2}
                >
                    <Tree />
                </Float>

                {/* Creative "Digital" Atmosphere */}
                <Sparkles count={100} scale={12} size={4} speed={0.4} opacity={0.5} color="#7b2dff" />
                <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
            </Canvas>
        </div>
    );
};
