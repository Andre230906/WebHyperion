"use client";

/**
 * StarConstellation — constelación corporativa 3D con Three.js.
 *
 * Reemplaza el SVG plano del PolarisPage v3 por una escena 3D real:
 *   - 15 nodos corporativos en posiciones espaciales (z varía → profundidad)
 *   - 200 estrellas ambiente al fondo (z lejano)
 *   - Shader Points custom con halo glow para nodos corporativos
 *   - Parallax muy sutil con cursor (uMouse uniform)
 *   - Nodo central "Polaris" pulsa en auctoritas
 *   - Bloom + DepthOfField para profundidad cinematográfica
 *
 * Hover (raycast simulado por proximity 2D del cursor) ilumina el nodo
 * más cercano y dispara callback al padre con su data.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

const COLOR_PAPER = new THREE.Color("#E8E5DE");
const COLOR_NORTH = new THREE.Color("#6B8AA4");
const COLOR_AUCTORITAS = new THREE.Color("#B8924A");

export interface CorporateNode {
  id: string;
  sector: string;
  scale: string;
  /** Posición 3D normalizada. */
  position: [number, number, number];
}

// 15 nodos corporativos anónimos
export const CORPORATE_NODES: CorporateNode[] = [
  { id: "POL-CORE", sector: "Polaris · Core", scale: "Anchor", position: [0, 0.3, 0] },
  { id: "N01", sector: "Banca de inversión", scale: "Cap > USD 50B", position: [-2.4, 1.6, -0.5] },
  { id: "N02", sector: "Energía integrada", scale: "Multi-país", position: [2.2, 1.8, -0.3] },
  { id: "N03", sector: "Manufactura industrial", scale: "Operación nacional", position: [-3.0, 0.2, -0.2] },
  { id: "N04", sector: "Telecomunicaciones", scale: "Multi-país", position: [3.2, 0.4, 0.1] },
  { id: "N05", sector: "Retail continental", scale: "Cap > USD 10B", position: [-2.0, -1.6, 0.3] },
  { id: "N06", sector: "Aseguradora", scale: "Nacional", position: [2.4, -1.7, -0.4] },
  { id: "N07", sector: "Logística regional", scale: "Multi-país", position: [0.2, -2.5, 0.2] },
  { id: "N08", sector: "Banca privada", scale: "Cap > USD 30B", position: [-3.6, 1.0, 0.4] },
  { id: "N09", sector: "Petroquímica", scale: "Cap > USD 15B", position: [3.6, 1.0, 0.5] },
  { id: "N10", sector: "Salud institucional", scale: "Nacional", position: [-2.6, -2.4, -0.3] },
  { id: "N11", sector: "Consumo masivo", scale: "Multi-país", position: [2.6, -2.4, 0.5] },
  { id: "N12", sector: "Servicios financieros", scale: "Cap > USD 20B", position: [0.4, 2.5, 0.2] },
  { id: "N13", sector: "Infraestructura crítica", scale: "Estatal", position: [-1.0, 0.8, -1.2] },
  { id: "N14", sector: "Defensa privada", scale: "Confidencial", position: [1.2, -0.6, -1.0] },
];

interface StarConstellationProps {
  onSelect?: (node: CorporateNode) => void;
}

export function StarConstellation({ onSelect }: StarConstellationProps) {
  // Postprocessing montado tras el primer commit (evita race de contexto WebGL).
  const [fxReady, setFxReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setFxReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
    >
      <color attach="background" args={[0, 0, 0]} />
      <ambientLight intensity={0.1} />
      <Scene onSelect={onSelect} />
      {fxReady && (
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.55}
          luminanceThreshold={0.22}
          luminanceSmoothing={0.75}
          mipmapBlur
        />
        {/* DepthOfField removido: en ciertos drivers generaba glBlitFramebuffer
            (depth-stencil read/write conflict) y stalls. El bloom + aberracion
            dan suficiente profundidad cinematografica sin el costo/glitch. */}
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0006, 0.0006)}
          radialModulation={false}
          modulationOffset={0}
        />
      </EffectComposer>
      )}
    </Canvas>
  );
}

function Scene({ onSelect }: { onSelect?: (node: CorporateNode) => void }) {
  const { size } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const targetRotRef = useRef({ x: 0, y: 0 });
  const [hovered, setHovered] = useState<string>("POL-CORE");

  // Estrellas ambiente
  const ambientStars = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = -3 - Math.random() * 6;
    }
    return positions;
  }, []);

  // Listener de mouse para parallax
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const nx = (event.clientX / size.width) * 2 - 1;
      const ny = (event.clientY / size.height) * 2 - 1;
      targetRotRef.current.x = ny * 0.08;
      targetRotRef.current.y = nx * 0.12;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [size]);

  useFrame((state) => {
    if (groupRef.current) {
      // Suavizar parallax con lerp
      groupRef.current.rotation.x +=
        (targetRotRef.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y +=
        (targetRotRef.current.y - groupRef.current.rotation.y) * 0.05;
    }
    void state;
  });

  // Notificar selección al padre
  useEffect(() => {
    const node = CORPORATE_NODES.find((n) => n.id === hovered);
    if (node && onSelect) onSelect(node);
  }, [hovered, onSelect]);

  return (
    <group ref={groupRef}>
      {/* Estrellas ambiente */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[ambientStars, 3]}
            count={ambientStars.length / 3}
            array={ambientStars}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={COLOR_PAPER}
          size={0.04}
          transparent
          opacity={0.42}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Edges entre nodo central y vecinos directos */}
      <CoreEdges />

      {/* Nodos corporativos */}
      {CORPORATE_NODES.map((n) => (
        <CorporateNodeMesh
          key={n.id}
          node={n}
          isCore={n.id === "POL-CORE"}
          isHovered={hovered === n.id}
          onHover={() => setHovered(n.id)}
        />
      ))}
    </group>
  );
}

function CoreEdges() {
  const core = CORPORATE_NODES[0]!;
  const connections = CORPORATE_NODES.slice(1, 7); // 6 vecinos directos
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions = new Float32Array(connections.length * 6);
    for (let i = 0; i < connections.length; i++) {
      const n = connections[i]!;
      positions.set(core.position, i * 6);
      positions.set(n.position, i * 6 + 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [connections, core]);
  return (
    <lineSegments geometry={geom}>
      <lineBasicMaterial
        color={COLOR_NORTH}
        transparent
        opacity={0.32}
        depthWrite={false}
      />
    </lineSegments>
  );
}

function CorporateNodeMesh({
  node,
  isCore,
  isHovered,
  onHover,
}: {
  node: CorporateNode;
  isCore: boolean;
  isHovered: boolean;
  onHover: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (isCore && haloRef.current) {
      // Pulso lento del halo del nodo Polaris core
      const pulse = 0.85 + 0.15 * Math.sin(state.clock.elapsedTime * 0.8);
      haloRef.current.scale.setScalar(pulse * 2.4);
    }
  });

  const color = isCore
    ? COLOR_AUCTORITAS
    : isHovered
      ? COLOR_PAPER
      : COLOR_NORTH;
  const size = isCore ? 0.12 : 0.06;

  return (
    <group position={node.position}>
      {/* Halo glow para el nodo core */}
      {isCore && (
        <mesh ref={haloRef}>
          <sphereGeometry args={[size, 16, 16]} />
          <meshBasicMaterial
            color={COLOR_AUCTORITAS}
            transparent
            opacity={0.15}
            depthWrite={false}
          />
        </mesh>
      )}
      {/* Nodo principal */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover();
        }}
      >
        <sphereGeometry args={[size, 20, 20]} />
        <meshBasicMaterial color={color} transparent opacity={1} />
      </mesh>
    </group>
  );
}
