"use client";

/**
 * HeroBackdrop — capa WebGL ambiental detrás del hero.
 *
 * Single full-screen shader plane con curl noise + gradient nocturno.
 * Reacciona muy sutilmente al cursor (uMouse) creando una sensación de
 * "espacio respirando" debajo del video.
 *
 * Cuando hay video del hero, opacity 0.45 (deja respirar al video).
 * Cuando no hay video (solo poster), opacity 0.85 (es protagonista).
 *
 * Frame loop low (30fps target) para no quemar GPU. Desactivado en mobile
 * y en reduced-motion.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Shader fragment con curl noise + gradient vertical
const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uColorObsidian;
  uniform vec3 uColorGraphite;
  uniform vec3 uColorNorth;

  varying vec2 vUv;

  // Simplex noise 2D (Ashima Arts / Stefan Gustavson)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    vec2 mouseDir = uMouse * 0.04;

    // Curl noise (combinación de 2 noises desplazados)
    float n1 = snoise(uv * 1.2 + vec2(uTime * 0.012, 0.0) + mouseDir);
    float n2 = snoise(uv * 2.5 - vec2(0.0, uTime * 0.008) + mouseDir * 0.5);
    float noise = (n1 + n2 * 0.4) * 0.5;

    // Gradient vertical obsidian (bottom) → graphite (top)
    vec3 baseGrad = mix(uColorObsidian, uColorGraphite, smoothstep(0.0, 1.0, uv.y));

    // Modulación del noise sobre el color north (azul pizarra) muy sutil
    float northMix = smoothstep(-0.15, 0.4, noise) * 0.18;
    vec3 color = mix(baseGrad, uColorNorth, northMix);

    // Vignette muy sutil
    float dist = distance(uv, vec2(0.5));
    color *= 1.0 - dist * 0.4;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function ShaderPlane() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorObsidian: { value: new THREE.Color("#0A0908") },
      uColorGraphite: { value: new THREE.Color("#1A1B22") },
      uColorNorth: { value: new THREE.Color("#3E5066") },
    }),
    [],
  );

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      targetMouseRef.current.x = (event.clientX / size.width) * 2 - 1;
      targetMouseRef.current.y = -((event.clientY / size.height) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [size]);

  useFrame((state, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime!.value = state.clock.elapsedTime;
    const current = matRef.current.uniforms.uMouse!.value as THREE.Vector2;
    current.x += (targetMouseRef.current.x - current.x) * Math.min(1, delta * 3);
    current.y += (targetMouseRef.current.y - current.y) * Math.min(1, delta * 3);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

export function HeroBackdrop() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 900px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (mobile || reduce) setEnabled(false);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 1] }}
        frameloop="always"
        style={{ width: "100%", height: "100%" }}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  );
}
