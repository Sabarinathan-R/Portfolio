import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const cachedScroll = { y: 0, ratio: 0 };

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

const ParticlePlane = ({
  count,
  spreadX,
  spreadY,
  zMin,
  zMax,
  size,
  opacity,
  scrollFactor,
  pointerFactor,
  spinSpeed,
  circleTexture,
}) => {
  const pointsRef = useRef();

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
      pos[i * 3] = (Math.random() - 0.5) * spreadX;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
      pos[i * 3 + 2] = zMin + Math.random() * (zMax - zMin);

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count, spreadX, spreadY, zMin, zMax]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const scrollY = cachedScroll.y;

    const targetX = state.pointer.x * pointerFactor;
    const targetY = state.pointer.y * pointerFactor * 0.7 + scrollY * scrollFactor;

    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, targetX, 0.06);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, targetY, 0.08);
    pointsRef.current.rotation.y = t * spinSpeed + state.pointer.x * 0.06;
    pointsRef.current.rotation.x = Math.sin(t * 0.14) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        map={circleTexture}
        vertexColors
        transparent
        opacity={opacity}
        alphaTest={0.01}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const FloatingOrb = ({ position, scale = 0.28, speed = 0.6, scrollSpeed = 0.002, color = "#00f0ff" }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    const scrollY = cachedScroll.y;
    const targetY = position[1] + Math.sin(t) * 0.4 + scrollY * scrollSpeed;
    const targetX = position[0] + Math.cos(t * 0.7) * 0.22 + state.pointer.x * 0.55;

    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.07);
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.07);
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 24, 24]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.75}
        roughness={0.15}
        metalness={0.2}
        transparent
        opacity={0.3}
      />
    </mesh>
  );
};

const CameraRig = () => {
  useFrame((state) => {
    const scrollRatio = cachedScroll.ratio;

    const targetX = state.pointer.x * 0.45;
    const targetY = -state.pointer.y * 0.35;
    const targetZ = 9 - scrollRatio * 1.15;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return null;
};

const ThreeSceneContent = ({ isCompact }) => {
  const circleTexture = useMemo(() => createCircleParticleTexture(), []);
  const scale = isCompact ? 0.52 : 1;

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[6, 6, 5]} intensity={1.8} color="#00f0ff" />
      <pointLight position={[-6, -4, 4]} intensity={1.5} color="#2563eb" />
      <CameraRig />

      {/* Deep background star plane (slow parallax) */}
      <ParticlePlane
        count={Math.round(160 * scale)}
        spreadX={34}
        spreadY={34}
        zMin={-9}
        zMax={-4}
        size={0.13}
        opacity={0.62}
        scrollFactor={0.0007}
        pointerFactor={0.25}
        spinSpeed={0.012}
        circleTexture={circleTexture}
      />

      {/* Midground cosmic particle plane */}
      <ParticlePlane
        count={Math.round(140 * scale)}
        spreadX={26}
        spreadY={28}
        zMin={-4}
        zMax={1}
        size={0.19}
        opacity={0.82}
        scrollFactor={0.0018}
        pointerFactor={0.6}
        spinSpeed={0.022}
        circleTexture={circleTexture}
      />

      {/* Foreground fast bokeh plane */}
      <ParticlePlane
        count={Math.round(65 * scale)}
        spreadX={22}
        spreadY={26}
        zMin={1.5}
        zMax={4.5}
        size={0.26}
        opacity={0.65}
        scrollFactor={0.0034}
        pointerFactor={1.1}
        spinSpeed={0.032}
        circleTexture={circleTexture}
      />

      <FloatingOrb position={[-6.2, 2.8, -1.8]} scale={0.26} speed={0.55} scrollSpeed={0.0022} color="#00f0ff" />
      <FloatingOrb position={[6.5, -2.2, -2.6]} scale={0.32} speed={0.45} scrollSpeed={0.0018} color="#3b82f6" />
      {!isCompact && (
        <>
          <FloatingOrb position={[-5.4, -3.6, -1.4]} scale={0.22} speed={0.65} scrollSpeed={0.0026} color="#a855f7" />
          <FloatingOrb position={[5.6, 3.6, -2.8]} scale={0.24} speed={0.5} scrollSpeed={0.0015} color="#38bdf8" />
        </>
      )}
    </>
  );
};

const ThreeBackdrop = () => {
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 900
  );

  useEffect(() => {
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const updateMax = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setIsCompact(window.innerWidth <= 900);
      cachedScroll.y = window.scrollY;
      cachedScroll.ratio = Math.min(1, Math.max(0, cachedScroll.y / maxScroll));
    };

    const onScroll = () => {
      cachedScroll.y = window.scrollY;
      cachedScroll.ratio = Math.min(1, Math.max(0, cachedScroll.y / maxScroll));
    };

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateMax) : null;
    ro?.observe(document.documentElement);
    window.addEventListener("resize", updateMax, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    updateMax();

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", updateMax);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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
          dpr={isCompact ? 1 : [1, 1.5]}
          camera={{ position: [0, 0, 9], fov: 50 }}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <ThreeSceneContent isCompact={isCompact} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default ThreeBackdrop;
