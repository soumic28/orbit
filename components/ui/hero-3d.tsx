"use client";
import React, { useMemo, useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Environment, Stars, Sparkles, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Layers, MessageSquare, CheckSquare, Layout, Slack as SlackIcon } from "lucide-react";

// Company Data with Icons
const COMPANIES = [
    { name: "Jira", color: "#0052CC", icon: Layout, position: [2.5, 2, 2] },
    { name: "ClickUp", color: "#7B68EE", icon: CheckSquare, position: [-2.5, 3, 1.5] },
    { name: "Teams", color: "#6264A7", icon: MessageSquare, position: [1.5, 4, -1.5] },
    { name: "Slack", color: "#E01E5A", icon: SlackIcon, position: [-2, 1.5, 2.5] },
    { name: "Notion", color: "#000000", icon: Layers, position: [3, 3.5, 0] },
];

const HangingTag = ({ position, name, color, Icon, delay }: { position: THREE.Vector3, name: string, color: string, Icon: any, delay: number }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <group position={position}>
            {/* String - Hanging DOWN from the branch */}
            <mesh position={[0, -1.5, 0]}>
                <cylinderGeometry args={[0.005, 0.005, 3, 4]} />
                <meshBasicMaterial color="#ffffff" opacity={0.2} transparent />
            </mesh>
            {/* Interactive Tag - At the bottom of the string */}
            <Html position={[0, -3, 0]} center transform sprite>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                        opacity: 1,
                        y: [0, -5, 0],
                        rotate: [0, 2, -2, 0]
                    }}
                    transition={{
                        y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay },
                        rotate: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay }
                    }}
                    whileHover={{ scale: 1.1 }}
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    className="cursor-pointer group relative"
                >
                    <div
                        className="flex flex-col items-center justify-center w-16 h-16 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] transition-all duration-300 group-hover:bg-black/60 group-hover:border-white/30"
                        style={{ boxShadow: hovered ? `0 0 20px ${color}60` : 'none' }}
                    >
                        <div className="p-2 rounded-xl bg-white/10 mb-1">
                            <Icon size={20} color={color} />
                        </div>
                        <span className="text-[10px] font-medium text-white/80">{name}</span>
                    </div>
                </motion.div>
            </Html>
        </group>
    );
};

const Tree = () => {
    const groupRef = useRef<THREE.Group>(null);
    const leavesRef = useRef<THREE.InstancedMesh>(null);
    const [hangingPoints, setHangingPoints] = useState<{ pos: THREE.Vector3, data: typeof COMPANIES[0] }[]>([]);

    // Procedural generation parameters for "Huge Blossom"
    const depth = 6;
    const branchAngle = 0.55;
    const branchLength = 4.5;
    const branchWidth = 0.8;
    const lengthDecay = 0.75;
    const widthDecay = 0.6;

    const { branchGeometry, leafTransforms, potentialHangingPoints } = useMemo(() => {
        const leafTransforms: THREE.Matrix4[] = [];
        const geometries: THREE.BufferGeometry[] = [];
        const potentialHangingPoints: THREE.Vector3[] = [];

        const generate = (
            start: THREE.Vector3,
            euler: THREE.Euler,
            len: number,
            wid: number,
            lvl: number
        ) => {
            // Create branch geometry
            const geometry = new THREE.CylinderGeometry(wid * widthDecay, wid, len, 8);
            geometry.translate(0, len / 2, 0);

            const quaternion = new THREE.Quaternion().setFromEuler(euler);
            geometry.applyQuaternion(quaternion);
            geometry.translate(start.x, start.y, start.z);

            geometries.push(geometry);

            // Calculate end point
            const direction = new THREE.Vector3(0, 1, 0).applyQuaternion(quaternion);
            const end = start.clone().add(direction.multiplyScalar(len));

            if (lvl > 0) {
                // Branch out
                const numBranches = 2 + (Math.random() > 0.4 ? 1 : 0);
                for (let i = 0; i < numBranches; i++) {
                    const angleOffset = (Math.random() - 0.5) * branchAngle * 2;
                    const rotationOffset = (Math.random() * Math.PI * 2);

                    const droop = lvl < 3 ? 0.3 : -0.1;

                    const newEuler = new THREE.Euler(
                        euler.x + angleOffset + droop,
                        euler.y + rotationOffset,
                        euler.z + angleOffset + droop
                    );

                    generate(
                        end,
                        newEuler,
                        len * lengthDecay,
                        wid * widthDecay,
                        lvl - 1
                    );
                }
            } else {
                // Add dense blossom clusters at tips
                for (let i = 0; i < 12; i++) {
                    const leafMatrix = new THREE.Matrix4();
                    const position = end.clone().add(new THREE.Vector3(
                        (Math.random() - 0.5) * 2.5,
                        (Math.random() - 0.5) * 2.0,
                        (Math.random() - 0.5) * 2.5
                    ));
                    const rotation = new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, 0);
                    const scale = Math.random() * 0.5 + 0.3;

                    leafMatrix.compose(position, new THREE.Quaternion().setFromEuler(rotation), new THREE.Vector3(scale, scale, scale));
                    leafTransforms.push(leafMatrix);
                }
                // Collect potential points for hanging tags
                if (Math.random() > 0.8) {
                    potentialHangingPoints.push(end.clone());
                }
            }
        };

        generate(new THREE.Vector3(0, -8, 0), new THREE.Euler(0, 0, 0), branchLength, branchWidth, depth);

        return { branchGeometry: geometries, leafTransforms, potentialHangingPoints };
    }, []);

    useEffect(() => {
        const points = [];
        const shuffledCompanies = [...COMPANIES].sort(() => 0.5 - Math.random());
        const shuffledPoints = [...potentialHangingPoints].sort(() => 0.5 - Math.random());

        for (let i = 0; i < Math.min(shuffledCompanies.length, shuffledPoints.length); i++) {
            points.push({
                pos: shuffledPoints[i],
                data: shuffledCompanies[i]
            });
        }
        setHangingPoints(points);
    }, [potentialHangingPoints]);

    useEffect(() => {
        if (leavesRef.current) {
            leafTransforms.forEach((matrix, i) => {
                leavesRef.current!.setMatrixAt(i, matrix);
            });
            leavesRef.current.instanceMatrix.needsUpdate = true;
        }
    }, [leafTransforms]);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
        }
    });

    return (
        <group ref={groupRef}>
            {branchGeometry.map((geo, i) => (
                <mesh key={i} geometry={geo}>
                    <meshStandardMaterial color="#111" roughness={0.6} metalness={0.4} />
                </mesh>
            ))}

            <instancedMesh ref={leavesRef} args={[undefined, undefined, leafTransforms.length]}>
                <sphereGeometry args={[0.2, 8, 8]} />
                <meshStandardMaterial color="#a855f7" emissive="#7b2dff" emissiveIntensity={0.6} roughness={0.3} metalness={0.2} />
            </instancedMesh>

            {hangingPoints.map((item, i) => (
                <HangingTag
                    key={i}
                    position={item.pos}
                    name={item.data.name}
                    color={item.data.color}
                    Icon={item.data.icon}
                    delay={i * 0.3}
                />
            ))}
        </group>
    );
};

export const Hero3D = () => {
    return (
        <div className="w-full h-full flex items-center justify-center relative z-10 cursor-move">
            <Canvas>
                {/* Zoomed IN camera (Z=25) for default zoomed view */}
                <PerspectiveCamera makeDefault position={[0, 2, 25]} />
                <Environment preset="city" />

                <ambientLight intensity={0.3} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#fff" />
                <pointLight position={[-10, 5, 10]} intensity={2} color="#d8b4fe" />
                <spotLight position={[0, 25, 0]} angle={0.5} penumbra={1} intensity={2} color="#a855f7" />

                <OrbitControls
                    enableZoom={true}
                    enablePan={false}
                    minPolarAngle={Math.PI / 3}
                    maxPolarAngle={Math.PI / 1.5}
                    autoRotate={true}
                    autoRotateSpeed={0.5}
                    minDistance={15}
                    maxDistance={50}
                />

                <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.1}>
                    <group position={[0, -3, 0]}>
                        <Tree />
                    </group>
                </Float>

                <Sparkles count={300} scale={35} size={4} speed={0.4} opacity={0.5} color="#d8b4fe" />
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
            </Canvas>
        </div>
    );
};
