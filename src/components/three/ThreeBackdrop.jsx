import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const ParticleField = ({ count = 240 }) => {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#00f0ff"),
      new THREE.Color("#3b82f6"),
      new THREE.Color("#7c3aed"),
      new THREE.Color("#38bdf8"),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.025 + state.pointer.x * 0.08;
    pointsRef.current.rotation.x = Math.sin(t * 0.15) * 0.04 + state.pointer.y * 0.05;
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
        size={0.08}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const FloatingCrystal = ({ position, scale = 0.4, speed = 0.6, color = "#00f0ff" }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    meshRef.current.rotation.x = t * 0.5;
    meshRef.current.rotation.y = t * 0.8;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.35;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.45}
        roughness={0.18}
        metalness={0.8}
        transparent
        opacity={0.32}
        wireframe={false}
      />
    </mesh>
  );
};

const ThreeBackdrop = () => {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 9], fov: 50 }}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[6, 6, 5]} intensity={1.8} color="#00f0ff" />
          <pointLight position={[-6, -4, 4]} intensity={1.5} color="#2563eb" />
          <ParticleField count={260} />
          <FloatingCrystal position={[-6.2, 3.2, -2]} scale={0.38} speed={0.55} color="#00f0ff" />
          <FloatingCrystal position={[6.5, -2.5, -3]} scale={0.46} speed={0.45} color="#3b82f6" />
          <FloatingCrystal position={[-5.4, -3.6, -2.5]} scale={0.32} speed={0.65} color="#7c3aed" />
          <FloatingCrystal position={[5.6, 3.8, -3.5]} scale={0.34} speed={0.5} color="#38bdf8" />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default ThreeBackdrop;
