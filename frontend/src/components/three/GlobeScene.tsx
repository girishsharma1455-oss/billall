'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';

type PointerRef = { current: { x: number; y: number } };

const GLOBE_RADIUS = 1.55;

/** Fibonacci-sphere point cloud — a glowing dotted globe with no texture assets. */
function GlobePoints({ radius, count }: { radius: number; count: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      arr[i * 3] = Math.cos(theta) * r * radius;
      arr[i * 3 + 1] = y * radius;
      arr[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    return arr;
  }, [count, radius]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#7dd3fc" transparent opacity={0.95} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function latLonToVec3(radius: number, lat: number, lon: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

// City-like node coordinates [lat, lon] rendered as glowing "server" points on the globe.
const NODES: Array<[number, number]> = [
  [40.7, -74],
  [51.5, -0.1],
  [35.7, 139.7],
  [1.35, 103.8],
  [-33.9, 151.2],
  [55.8, 37.6],
  [-23.5, -46.6],
  [19.1, 72.9],
  [37.8, -122.4],
  [-26.2, 28],
  [64.1, -21.9],
  [59.3, 18.1],
];

function Globe({ radius }: { radius: number }) {
  const spin = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    spin.current.rotation.y += delta * 0.07;
  });

  const nodeVecs = useMemo(
    () => NODES.map(([lat, lon]) => latLonToVec3(radius * 1.02, lat, lon)),
    [radius],
  );

  const arcs = useMemo(() => {
    const pairs: Array<[number, number]> = [
      [0, 2],
      [1, 5],
      [3, 7],
      [4, 9],
      [6, 10],
      [8, 11],
      [0, 4],
      [2, 7],
    ];
    return pairs.map(([a, b]) => {
      const va = nodeVecs[a];
      const vb = nodeVecs[b];
      const mid = va
        .clone()
        .add(vb)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(radius * 1.28 + va.distanceTo(vb) * 0.16);
      const curve = new THREE.QuadraticBezierCurve3(va, mid, vb);
      return curve.getPoints(40).map((p) => [p.x, p.y, p.z] as [number, number, number]);
    });
  }, [nodeVecs, radius]);

  return (
    <group ref={spin} rotation={[0.35, 0, 0.12]}>
      {/* Inner dark sphere so the point globe reads as a planet, not just dots */}
      <mesh>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshStandardMaterial color="#0a1430" roughness={0.85} metalness={0.15} emissive="#0ea5e9" emissiveIntensity={0.12} />
      </mesh>
      {/* Faint wireframe cage */}
      <mesh>
        <sphereGeometry args={[radius * 1.005, 24, 24]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.1} depthWrite={false} />
      </mesh>
      <GlobePoints radius={radius * 1.02} count={1500} />
      {/* Glowing server nodes */}
      {nodeVecs.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#7dd3fc' : '#a78bfa'} />
        </mesh>
      ))}
      {/* Animated network arcs between nodes */}
      {arcs.map((pts, i) => (
        <Line key={i} points={pts} color={i % 2 === 0 ? '#38bdf8' : '#818cf8'} lineWidth={1} transparent opacity={0.5} />
      ))}
    </group>
  );
}

function OrbitRing({
  radius,
  color,
  speed,
  tilt,
  nodeCount,
}: {
  radius: number;
  color: string;
  speed: number;
  tilt: [number, number, number];
  nodeCount: number;
}) {
  const spin = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    spin.current.rotation.z += delta * speed;
  });

  const nodes = useMemo(
    () =>
      Array.from({ length: nodeCount }, (_, i) => {
        const a = (i / nodeCount) * Math.PI * 2 + i * 0.7;
        return [Math.cos(a) * radius, Math.sin(a) * radius, 0] as [number, number, number];
      }),
    [nodeCount, radius],
  );

  return (
    <group rotation={tilt}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[radius, 0.012, 8, 160]} />
          <meshBasicMaterial color={color} transparent opacity={0.55} depthWrite={false} />
        </mesh>
        {nodes.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function FloatingGeometry() {
  return (
    <>
      <Float speed={1.6} rotationIntensity={0.7} floatIntensity={1.1} floatingRange={[-0.18, 0.18]}>
        <mesh position={[-2.7, 1.35, -0.9]} rotation={[0.4, 0.6, 0.2]}>
          <octahedronGeometry args={[0.22]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#38bdf8" emissiveIntensity={0.55} flatShading roughness={0.25} metalness={0.4} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.9} floatIntensity={0.9} floatingRange={[-0.15, 0.15]}>
        <mesh position={[2.75, -1.5, -0.6]} rotation={[0.2, 0.4, 0.1]}>
          <icosahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#a78bfa" emissiveIntensity={0.4} flatShading wireframe />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1.3} floatingRange={[-0.22, 0.22]}>
        <mesh position={[2.45, 1.7, -1.4]} rotation={[0.5, 0.3, 0.6]}>
          <tetrahedronGeometry args={[0.16]} />
          <meshStandardMaterial color="#22c55e" emissive="#4ade80" emissiveIntensity={0.45} flatShading roughness={0.3} metalness={0.3} />
        </mesh>
      </Float>
    </>
  );
}

function CameraRig({ pointerRef, target }: { pointerRef: PointerRef; target: [number, number, number] }) {
  useFrame((state, delta) => {
    const { x, y } = pointerRef.current;
    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, target[0] + x * 0.7, 2.2, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, target[1] + 0.25 + y * 0.45, 2.2, delta);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, 7.6, 2.2, delta);
    cam.lookAt(target[0], target[1], 0);
  });
  return null;
}

function SceneContents({ pointerRef }: { pointerRef: PointerRef }) {
  const size = useThree((s) => s.size);
  const aspect = size.width / Math.max(size.height, 1);
  const desktop = aspect > 1.05;
  const isSmall = size.width < 640;
  const offset: [number, number, number] = desktop ? [2.25, 0.1, 0] : [0, -2.35, 0];
  const scale = desktop ? 0.95 : 0.68;

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 5, 5]} intensity={1.7} color="#bae6fd" />
      <directionalLight position={[-6, -2, 3]} intensity={0.9} color="#a78bfa" />
      <group position={offset} scale={scale}>
        <Globe radius={GLOBE_RADIUS} />
        <OrbitRing radius={GLOBE_RADIUS * 1.5} color="#38bdf8" speed={0.22} tilt={[1.05, 0, 0.35]} nodeCount={3} />
        <OrbitRing radius={GLOBE_RADIUS * 1.78} color="#a78bfa" speed={-0.14} tilt={[1.35, 0.4, -0.2]} nodeCount={2} />
        <FloatingGeometry />
      </group>
      <Sparkles count={isSmall ? 60 : 130} scale={[15, 8, 6]} size={2.2} speed={0.3} opacity={0.7} color="#7dd3fc" />
      <Sparkles count={isSmall ? 30 : 60} scale={[12, 7, 5]} size={3} speed={0.22} opacity={0.55} color="#a78bfa" />
      <CameraRig pointerRef={pointerRef} target={offset} />
    </>
  );
}

export default function GlobeScene({ pointerRef }: { pointerRef: PointerRef }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.35, 7.6], fov: 42, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <SceneContents pointerRef={pointerRef} />
    </Canvas>
  );
}
