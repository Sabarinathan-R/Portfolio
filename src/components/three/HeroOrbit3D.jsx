import { Component, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: false };
  }
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    if (this.state.error) return null;
    return this.props.children;
  }
}

const OrbitalRings = () => {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = state.pointer.x * 0.28;
      groupRef.current.rotation.x = -state.pointer.y * 0.18;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.35;
      ring1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.28;
      ring2Ref.current.rotation.y = Math.cos(t * 0.4) * 0.25;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.22;
      ring3Ref.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.55, 0.025, 16, 120]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.3, 0]}>
        <torusGeometry args={[2.85, 0.018, 16, 120]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={1.4}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring3Ref} rotation={[0.45, 0.6, 0]}>
        <torusGeometry args={[3.15, 0.014, 12, 100]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#7c3aed"
          emissiveIntensity={1.1}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
};

const HeroOrbit3D = () => {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: "-14%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      <SceneBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 7.2], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[4, 4, 4]} intensity={2} color="#00f0ff" />
          <pointLight position={[-4, -3, 3]} intensity={1.5} color="#7c3aed" />
          <OrbitalRings />
        </Canvas>
      </SceneBoundary>
    </div>
  );
};

export default HeroOrbit3D;
