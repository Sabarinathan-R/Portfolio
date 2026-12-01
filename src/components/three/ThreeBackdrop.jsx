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

function createCircleParticleTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const center = size / 2;
  const grad = ctx.createRadialGradient(center, center, 0, center, center, center);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.28, "rgba(255, 255, 255, 0.88)");
  grad.addColorStop(0.62, "rgba(255, 255, 255, 0.28)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(center, center, center, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

const ParticleField = ({ count = 260 }) => {
  const pointsRef = useRef();

  const circleTexture = useMemo(() => createCircleParticleTexture(), []);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#00f0ff"),
      new THREE.Color("#3b82f6"),
      new THREE.Color("#a855f7"),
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
    const scrollOffset = typeof window !== "undefined" ? window.scrollY * 0.0008 : 0;
    pointsRef.current.rotation.y = t * 0.025 + state.pointer.x * 0.08 + scrollOffset * 0.35;
    pointsRef.current.rotation.x = Math.sin(t * 0.15) * 0.04 + state.pointer.y * 0.05;
    pointsRef.current.position.y = -scrollOffset * 0.8;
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
        size={0.18}
        map={circleTexture}
        vertexColors
        transparent
        opacity={0.85}
        alphaTest={0.01}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const FloatingOrb = ({ position, scale = 0.28, speed = 0.6, color = "#00f0ff" }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.35;
    meshRef.current.position.x = position[0] + Math.cos(t * 0.7) * 0.15;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 24, 24]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.65}
        roughness={0.15}
        metalness={0.2}
        transparent
        opacity={0.28}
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
          <FloatingOrb position={[-6.2, 3.2, -2]} scale={0.26} speed={0.55} color="#00f0ff" />
          <FloatingOrb position={[6.5, -2.5, -3]} scale={0.32} speed={0.45} color="#3b82f6" />
          <FloatingOrb position={[-5.4, -3.6, -2.5]} scale={0.22} speed={0.65} color="#a855f7" />
          <FloatingOrb position={[5.6, 3.8, -3.5]} scale={0.24} speed={0.5} color="#38bdf8" />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default ThreeBackdrop;
