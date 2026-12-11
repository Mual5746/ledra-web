import React from "react";
import * as THREE from "three";
import { useRef, useEffect, useMemo, Suspense } from "react";
import { Canvas, useLoader, useFrame, useThree } from "@react-three/fiber";
import { Center, Text3D, type FontData } from "@react-three/drei";
import { Bloom, EffectComposer, LUT } from "@react-three/postprocessing";
import { LUTCubeLoader, type LookupTexture } from "postprocessing";
import { Beam } from "./components/Beam";
import { Flare } from "./components/Flare";
import { type ReflectApi, type ReflectEvent } from "./components/Reflect";

import lutTex from "./lut/F-6800-STD.cube?url";
// Manrope (SIL OFL 1.1) converted to three.js typeface JSON – same typeface as the Ledra wordmark.
import manropeBold from "./fonts/manrope_800.typeface.json";
import manropeSemi from "./fonts/manrope_600.typeface.json";

/*
 * Intro choreography (seconds):
 *   0.00–0.30  beam fades in from the top-left corner
 *   0.15–2.05  the beam's hit point sweeps left → right across the words,
 *              lighting every letter as it passes
 *   2.05–2.50  beam slides off to the right and fades; text stays lit
 *   App.jsx keeps the lit title on screen for 2 s after the sweep, then fades.
 */
export const SWEEP_START = 0.15;
export const SWEEP_DURATION = 1.9;
const BEAM_FADE_OUT = 0.45;
const TITLE = "ledra";
const SUBTITLE = "Innovativa IT-lösningar";

useLoader.preload(LUTCubeLoader, lutTex);

export default function App({ onReady, onProgress }) {
  return (
    <Canvas orthographic gl={{ antialias: false }} camera={{ position: [0, 0, 100], zoom: 70 }}>
      <color attach="background" args={["#07080d"]} />
      <Suspense fallback={null}>
        <Scene onReady={onReady} onProgress={onProgress} />
      </Suspense>
      <Suspense fallback={null}>
        <ColorGrade />
      </Suspense>
    </Canvas>
  );
}

function ColorGrade() {
  const texture = useLoader(LUTCubeLoader, lutTex) as LookupTexture;
  return (
    <EffectComposer>
      <Bloom mipmapBlur levels={9} intensity={1.5} luminanceThreshold={1} luminanceSmoothing={1} />
      <LUT lut={texture} />
    </EffectComposer>
  );
}

const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** A standard material whose glow is revealed left → right up to `reveal` (world x). */
function useRevealMaterial(color: string, emissive: string, glow: number, reveal: { value: number }) {
  return useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive,
      emissiveIntensity: glow,
      roughness: 0.55,
      metalness: 0.1,
      toneMapped: false,
    });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uReveal = reveal;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying float vWorldX;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWorldX = (modelMatrix * vec4(transformed, 1.0)).x;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vWorldX;\nuniform float uReveal;")
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
           float lit = smoothstep(uReveal + 0.25, uReveal - 0.35, vWorldX);
           float edge = exp(-abs(vWorldX - uReveal) * 5.0);
           totalEmissiveRadiance = totalEmissiveRadiance * lit + emissive * edge * 1.6;`,
        );
    };
    return mat;
  }, [color, emissive, glow, reveal]);
}

function Scene({ onReady, onProgress }) {
  const { viewport } = useThree();
  const beam = useRef<ReflectApi>(null!);
  const flare = useRef<THREE.Group>(null!);
  const textGroup = useRef<THREE.Group>(null!);
  const beamIntensity = useRef(0);
  const clock = useRef(0);
  const bounds = useRef<THREE.Box3 | null>(null);
  const reveal = useMemo(() => ({ value: -100 }), []);
  const progressCallback = useRef(onProgress);
  progressCallback.current = onProgress;

  const titleMaterial = useRevealMaterial("#30323d", "#ffffff", 3, reveal);
  const subMaterial = useRevealMaterial("#262836", "#c9cbff", 2.2, reveal);

  useEffect(() => { onReady?.(); }, []);

  // Fit the words to the screen (the camera is orthographic: 1 unit = 70 px).
  const scale = Math.min(1, (viewport.width * 0.84) / 8.6);
  const titleY = 0.75 * scale;

  // The beam stops where it meets this invisible line through the title.
  const stopAtText = (e: ReflectEvent) => e.stopPropagation();

  useFrame((state, delta) => {
    // Real time, but never jump more than 0.1 s (e.g. after a tab switch).
    clock.current += Math.min(delta, 0.1);
    const t = clock.current;
    const W = state.viewport.width;
    const H = state.viewport.height;

    if (!bounds.current && textGroup.current) {
      const box = new THREE.Box3().setFromObject(textGroup.current);
      if (isFinite(box.min.x) && box.max.x > box.min.x) bounds.current = box;
    }
    const left = bounds.current ? bounds.current.min.x : -4.3 * scale;
    const right = bounds.current ? bounds.current.max.x : 4.3 * scale;

    const sweep = THREE.MathUtils.clamp((t - SWEEP_START) / SWEEP_DURATION, 0, 1);
    const after = Math.max(0, t - SWEEP_START - SWEEP_DURATION);
    // Hit point: from just before the first letter to just past the last one,
    // then keep travelling right while the beam fades out.
    const hitX =
      THREE.MathUtils.lerp(left - 0.6, right + 0.6, easeInOut(sweep)) + after * 6;

    beamIntensity.current =
      Math.min(1, t / 0.3) * (1 - Math.min(1, after / BEAM_FADE_OUT));
    beam.current.setRay([-W / 2 - 0.6, H / 2 + 0.6], [hitX, titleY, 0]);

    reveal.value = sweep >= 1 ? 100 : hitX;
    progressCallback.current?.(sweep);

    // Lens flare rides on the hit point.
    if (flare.current) {
      flare.current.position.set(hitX, titleY, -0.5);
      const dir = Math.atan2(titleY - (H / 2 + 0.6), hitX - (-W / 2 - 0.6));
      flare.current.rotation.set(0, 0, dir - Math.PI / 2);
      flare.current.scale.setScalar(1.1 * beamIntensity.current + 0.0001);
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[0, 6, 4]} intensity={0.4 * Math.PI} decay={0} />

      <group ref={textGroup} scale={scale}>
        <Center position={[0, 0.75, 0]}>
          <Text3D size={2.1} letterSpacing={-0.09} height={0.08} curveSegments={10} font={manropeBold as unknown as FontData} material={titleMaterial}>
            {TITLE}
          </Text3D>
        </Center>
        <Center position={[0, -0.85, 0]}>
          <Text3D size={0.52} letterSpacing={-0.01} height={0.04} curveSegments={8} font={manropeSemi as unknown as FontData} material={subMaterial}>
            {SUBTITLE}
          </Text3D>
        </Center>
      </group>

      <Beam ref={beam} bounce={2} far={30} intensity={beamIntensity}>
        <mesh position={[0, titleY, 0]} visible={false} onRayOver={stopAtText} onRayMove={stopAtText}>
          <boxGeometry args={[60, 0.06, 2]} />
        </mesh>
      </Beam>

      <Flare ref={flare} visible renderOrder={10} scale={1.1} streak={[10, 18, 1]} />
    </>
  );
}
