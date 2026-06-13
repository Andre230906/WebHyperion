"use client";

/**
 * OntologyGraph v2 · Wow Pass
 *
 * Cambios respecto a v3:
 *   - OrbitControls para drag/rotate interactivo (three-stdlib)
 *   - Auto-rotación cuando no hay interacción
 *   - Line-drawing inicial: edges se "dibujan" del centro hacia afuera en 1.8s
 *   - Partículas de datos fluyendo por las edges (shader Points)
 *   - Lens distortion sutil en hover (chromatic aberration intensity boost)
 *   - Paleta v3 mantenida: paper / north / auctoritas
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { OrbitControls } from "three-stdlib";
import * as THREE from "three";

// --- Paleta v3 Auctoritas (sin cinnabar como firma) --------------------
const COLOR_PAPER = new THREE.Color("#E8E5DE");
const COLOR_NORTH = new THREE.Color("#6B8AA4");
const COLOR_AUCTORITAS = new THREE.Color("#B8924A");
const COLOR_DIM = new THREE.Color("#14151A");

// --- Config grafo ------------------------------------------------------
const NODE_COUNT = 64;
const NEIGHBORS_K = 3;
const SPHERE_RADIUS = 1.0;

// --- Distribución Fibonacci sobre la esfera ---------------------------
function fibonacciSphere(n: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius,
      ),
    );
  }
  return points;
}

function computeEdges(
  points: THREE.Vector3[],
  k: number,
): { edges: Array<[number, number]>; adjacency: number[][] } {
  const n = points.length;
  const adjacency: number[][] = Array.from({ length: n }, () => []);
  const edgeSet = new Set<string>();
  for (let i = 0; i < n; i++) {
    const dists: Array<{ j: number; d: number }> = [];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      dists.push({ j, d: points[i]!.distanceTo(points[j]!) });
    }
    dists.sort((a, b) => a.d - b.d);
    const nearest = dists.slice(0, k);
    for (const e of nearest) {
      adjacency[i]!.push(e.j);
      const key = i < e.j ? `${i}-${e.j}` : `${e.j}-${i}`;
      edgeSet.add(key);
    }
  }
  const edges: Array<[number, number]> = [];
  for (const key of edgeSet) {
    const [a, b] = key.split("-").map(Number);
    edges.push([a!, b!]);
  }
  return { edges, adjacency };
}

// --- Shader fresnel-glow para nodos (heredado v3, refinado) -----------
const NODE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const NODE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float facing = max(0.0, dot(vNormal, viewDir));
    float fresnel = pow(1.0 - facing, 2.0);
    float pulse = 0.92 + 0.08 * sin(uTime * 0.6);
    float alpha = uIntensity * (0.35 + fresnel * 0.85) * pulse;
    gl_FragColor = vec4(uColor * (0.5 + fresnel * 0.5), alpha);
  }
`;

// --- Componente principal ---------------------------------------------
export function OntologyGraph() {
  const [isHovering, setIsHovering] = useState(false);
  // Montar el postprocessing tras el primer commit evita el race de contexto
  // WebGL desechado (remount en dev). Defensa extra al reactStrictMode:false.
  const [fxReady, setFxReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setFxReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 3.4], fov: 38 }}
      style={{ width: "100%", height: "100%" }}
      aria-hidden="true"
      onPointerOver={() => setIsHovering(true)}
      onPointerOut={() => setIsHovering(false)}
    >
      <color attach="background" args={[0, 0, 0]} />
      <ambientLight intensity={0.2} />
      <GraphScene />
      <CameraControls />
      {fxReady && (
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.4}
          luminanceThreshold={0.28}
          luminanceSmoothing={0.8}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={
            new THREE.Vector2(
              isHovering ? 0.0018 : 0.0005,
              isHovering ? 0.0018 : 0.0005,
            )
          }
          radialModulation={false}
          modulationOffset={0}
        />
      </EffectComposer>
      )}
    </Canvas>
  );
}

// --- OrbitControls con auto-rotación cuando idle ----------------------
function CameraControls() {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControls | null>(null);
  const idleTimeRef = useRef<number>(0);
  const interactingRef = useRef<boolean>(false);

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.6;
    controls.rotateSpeed = 0.5;
    controls.minPolarAngle = Math.PI / 3;
    controls.maxPolarAngle = (Math.PI * 2) / 3;

    const onStart = () => {
      interactingRef.current = true;
      controls.autoRotate = false;
      idleTimeRef.current = 0;
    };
    const onEnd = () => {
      interactingRef.current = false;
    };

    controls.addEventListener("start", onStart);
    controls.addEventListener("end", onEnd);
    controlsRef.current = controls;

    return () => {
      controls.removeEventListener("start", onStart);
      controls.removeEventListener("end", onEnd);
      controls.dispose();
    };
  }, [camera, gl]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    if (!interactingRef.current) {
      idleTimeRef.current += delta;
      // Después de 2.5s de inactividad, reactiva auto-rotación
      if (idleTimeRef.current > 2.5 && !controls.autoRotate) {
        controls.autoRotate = true;
      }
    }
    controls.update();
  });

  return null;
}

// --- Escena del grafo --------------------------------------------------
function GraphScene() {
  const { points, edges, adjacency } = useMemo(() => {
    const points = fibonacciSphere(NODE_COUNT, SPHERE_RADIUS);
    const { edges, adjacency } = computeEdges(points, NEIGHBORS_K);
    return { points, edges, adjacency };
  }, []);

  const [hovered, setHovered] = useState<number | null>(null);
  const highlightedSet = useMemo(() => {
    if (hovered === null) return null;
    const s = new Set<number>([hovered]);
    for (const j of adjacency[hovered] ?? []) s.add(j);
    return s;
  }, [hovered, adjacency]);

  return (
    <group>
      {/* Nodos con fresnel */}
      {points.map((p, i) => {
        const isHover = hovered === i;
        const isNeighbor = highlightedSet ? highlightedSet.has(i) && !isHover : false;
        const isDimmed = highlightedSet && !highlightedSet.has(i);
        const color = isHover
          ? COLOR_AUCTORITAS
          : isNeighbor
            ? COLOR_NORTH
            : COLOR_PAPER;
        const intensity = isDimmed ? 0.15 : isHover ? 1.3 : isNeighbor ? 1.0 : 0.75;
        return (
          <Node
            key={i}
            position={p}
            color={color}
            intensity={intensity}
            scale={isHover ? 1.6 : 1.0}
            onOver={() => setHovered(i)}
            onOut={() => setHovered((curr) => (curr === i ? null : curr))}
          />
        );
      })}
      {/* Edges con line-drawing */}
      <Edges
        points={points}
        edges={edges}
        hovered={hovered}
        highlightedSet={highlightedSet}
      />
      {/* Partículas fluyendo por edges */}
      <DataParticles points={points} edges={edges} />
    </group>
  );
}

interface NodeProps {
  position: THREE.Vector3;
  color: THREE.Color;
  intensity: number;
  scale: number;
  onOver: () => void;
  onOut: () => void;
}

function Node({ position, color, intensity, scale, onOver, onOut }: NodeProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime!.value = state.clock.elapsedTime;
      matRef.current.uniforms.uColor!.value = color;
      const curr = matRef.current.uniforms.uIntensity!.value as number;
      const lerp = curr + (intensity - curr) * 0.12;
      matRef.current.uniforms.uIntensity!.value = lerp;
    }
  });

  return (
    <mesh
      position={position}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        onOver();
      }}
      onPointerOut={onOut}
    >
      <sphereGeometry args={[0.045, 24, 24]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={NODE_VERTEX_SHADER}
        fragmentShader={NODE_FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        uniforms={{
          uColor: { value: color.clone() },
          uTime: { value: 0 },
          uIntensity: { value: intensity },
        }}
      />
    </mesh>
  );
}

interface EdgesProps {
  points: THREE.Vector3[];
  edges: Array<[number, number]>;
  hovered: number | null;
  highlightedSet: Set<number> | null;
}

function Edges({ points, edges, hovered, highlightedSet }: EdgesProps) {
  const mountTimeRef = useRef<number>(0);
  // Geometría con posiciones interpoladas — al inicio cada edge es un solo
  // punto en el centro (0,0,0); con el tiempo se "extiende" a los nodos.
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions = new Float32Array(edges.length * 6);
    const colors = new Float32Array(edges.length * 6);
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i]!;
      const pa = points[a]!;
      const pb = points[b]!;
      positions.set([pa.x, pa.y, pa.z, pb.x, pb.y, pb.z], i * 6);
      colors.set(
        [
          COLOR_NORTH.r,
          COLOR_NORTH.g,
          COLOR_NORTH.b,
          COLOR_NORTH.r,
          COLOR_NORTH.g,
          COLOR_NORTH.b,
        ],
        i * 6,
      );
    }
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [points, edges]);

  const positionsRef = useRef<Float32Array>(geom.getAttribute("position").array as Float32Array);
  const originalPositionsRef = useRef<Float32Array>(positionsRef.current.slice());

  useFrame((state) => {
    if (mountTimeRef.current === 0) mountTimeRef.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - mountTimeRef.current;
    // Line-drawing inicial: del centro hacia afuera en 1.8s
    const drawProgress = Math.min(1, elapsed / 1.8);
    const drawEase = 1 - Math.pow(1 - drawProgress, 3); // ease-out cubic
    const posAttr = geom.getAttribute("position") as THREE.BufferAttribute;
    const original = originalPositionsRef.current;
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i]!;
      const pa = points[a]!;
      const pb = points[b]!;
      // Posición A: interpolada desde centro
      const xa = pa.x * drawEase;
      const ya = pa.y * drawEase;
      const za = pa.z * drawEase;
      // Posición B: interpolada desde centro
      const xb = pb.x * drawEase;
      const yb = pb.y * drawEase;
      const zb = pb.z * drawEase;
      posAttr.array[i * 6] = xa;
      posAttr.array[i * 6 + 1] = ya;
      posAttr.array[i * 6 + 2] = za;
      posAttr.array[i * 6 + 3] = xb;
      posAttr.array[i * 6 + 4] = yb;
      posAttr.array[i * 6 + 5] = zb;
    }
    posAttr.needsUpdate = true;
    void original; // keep ref alive

    // Actualizar colores según hover
    const colAttr = geom.getAttribute("color") as THREE.BufferAttribute;
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i]!;
      let target: THREE.Color;
      if (hovered === null) {
        target = COLOR_NORTH;
      } else if (a === hovered || b === hovered) {
        target = COLOR_AUCTORITAS;
      } else if (highlightedSet && (highlightedSet.has(a) || highlightedSet.has(b))) {
        target = COLOR_NORTH;
      } else {
        target = COLOR_DIM;
      }
      const ra = colAttr.getX(i * 2);
      const ga = colAttr.getY(i * 2);
      const ba = colAttr.getZ(i * 2);
      colAttr.setXYZ(i * 2, lerp(ra, target.r, 0.12), lerp(ga, target.g, 0.12), lerp(ba, target.b, 0.12));
      colAttr.setXYZ(i * 2 + 1, lerp(ra, target.r, 0.12), lerp(ga, target.g, 0.12), lerp(ba, target.b, 0.12));
    }
    colAttr.needsUpdate = true;
  });

  return (
    <lineSegments geometry={geom}>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.6}
        depthWrite={false}
      />
    </lineSegments>
  );
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// --- Partículas fluyendo por edges ----------------------------------
const PARTICLES_PER_EDGE = 2;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute vec3 aStart;
  attribute vec3 aEnd;
  attribute float aOffset;
  attribute float aSpeed;
  varying float vT;
  void main() {
    float t = mod(uTime * aSpeed + aOffset, 1.0);
    vT = t;
    vec3 pos = mix(aStart, aEnd, t);
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uSize * (1.0 - abs(t - 0.5) * 0.6);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  varying float vT;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = (1.0 - d * 2.0) * 0.85;
    // Glow más fuerte en el medio del trayecto
    float midBoost = 1.0 - abs(vT - 0.5) * 1.5;
    gl_FragColor = vec4(uColor, alpha * midBoost);
  }
`;

interface DataParticlesProps {
  points: THREE.Vector3[];
  edges: Array<[number, number]>;
}

function DataParticles({ points, edges }: DataParticlesProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const startTimeRef = useRef<number>(0);

  const geom = useMemo(() => {
    const total = edges.length * PARTICLES_PER_EDGE;
    const g = new THREE.BufferGeometry();
    const aStart = new Float32Array(total * 3);
    const aEnd = new Float32Array(total * 3);
    const aOffset = new Float32Array(total);
    const aSpeed = new Float32Array(total);
    let idx = 0;
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i]!;
      const pa = points[a]!;
      const pb = points[b]!;
      for (let p = 0; p < PARTICLES_PER_EDGE; p++) {
        // Alternar dirección para que fluyan en ambos sentidos
        const reverse = p % 2 === 1;
        const startVec = reverse ? pb : pa;
        const endVec = reverse ? pa : pb;
        aStart.set([startVec.x, startVec.y, startVec.z], idx * 3);
        aEnd.set([endVec.x, endVec.y, endVec.z], idx * 3);
        aOffset[idx] = (i * 0.37 + p * 0.5) % 1; // distribución pseudo-random
        aSpeed[idx] = 0.05 + ((i * 7) % 5) * 0.012; // velocidades ligeramente distintas
        idx++;
      }
    }
    // Crear posiciones dummy para que THREE las acepte
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(total * 3), 3));
    g.setAttribute("aStart", new THREE.BufferAttribute(aStart, 3));
    g.setAttribute("aEnd", new THREE.BufferAttribute(aEnd, 3));
    g.setAttribute("aOffset", new THREE.BufferAttribute(aOffset, 1));
    g.setAttribute("aSpeed", new THREE.BufferAttribute(aSpeed, 1));
    return g;
  }, [points, edges]);

  useFrame((state) => {
    if (startTimeRef.current === 0) startTimeRef.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - startTimeRef.current;
    // Esperar a que el line-drawing termine antes de mostrar partículas
    if (elapsed < 1.8) return;
    if (matRef.current) {
      matRef.current.uniforms.uTime!.value = state.clock.elapsedTime;
    }
  });

  return (
    <points geometry={geom}>
      <shaderMaterial
        ref={matRef}
        vertexShader={PARTICLE_VERTEX_SHADER}
        fragmentShader={PARTICLE_FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
          uSize: { value: 6 },
          uColor: { value: COLOR_AUCTORITAS.clone() },
        }}
      />
    </points>
  );
}
