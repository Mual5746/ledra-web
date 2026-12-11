import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Html, Lightformer, RoundedBox, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { assetUrl } from './paths.js';

const MODEL_URL = assetUrl('models/old-computer-light.glb');
const VIDEO_SOURCES = [
  { src: assetUrl('assets/ledra-intro.webm'), type: 'video/webm' },
  { src: assetUrl('assets/ledra-intro.mp4'), type: 'video/mp4' },
];
const VIDEO_ASPECT = 600 / 560;

// Screen glass measured from the model (metres, model space, monitor faces +X).
const SCREEN = { width: 0.252, height: 0.236, centerY: 0.337, centerZ: 0.1, bulge: 0.0105, front: 0.0022 };

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ---------- video ---------- */

function createVideo() {
  const el = document.createElement('video');
  el.muted = true;
  el.loop = true;
  el.playsInline = true;
  el.autoplay = true;
  el.crossOrigin = 'anonymous';
  el.preload = 'auto';
  VIDEO_SOURCES.forEach(({ src, type }) => {
    if (el.canPlayType(type)) { const s = document.createElement('source'); s.src = src; s.type = type; el.appendChild(s); }
  });
  return el;
}

function useScreenVideo(playing) {
  // useState keeps one element for the component's lifetime (safe under StrictMode).
  const [video] = useState(createVideo);
  const [texture] = useState(() => {
    const t = new THREE.VideoTexture(video);
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    return t;
  });
  useEffect(() => {
    if (import.meta.env.DEV) window.__deskVideo = video;
    if (playing) video.play()?.catch(() => {});
    else video.pause();
  }, [playing, video]);
  useEffect(() => () => video.pause(), [video]);
  return texture;
}

/* ---------- CRT screen ---------- */

const crtVertex = /* glsl */`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const crtFragment = /* glsl */`
  uniform sampler2D map;
  uniform float time;
  uniform float hover;
  uniform vec2 uvScale;
  varying vec2 vUv;
  void main() {
    vec2 c = vUv - 0.5;
    vec2 bent = c * (1.0 + 0.06 * dot(c, c));            // subtle barrel distortion
    vec2 uv = bent * uvScale + 0.5;                        // cover-crop 16:9 video into ~1:1 glass
    vec3 col = texture2D(map, uv).rgb;
    float scan = 0.88 + 0.12 * sin((vUv.y * 320.0) + time * 6.0);
    float vig = smoothstep(0.78, 0.18, length(c * vec2(1.0, 1.08)));
    float flicker = 0.97 + 0.03 * sin(time * 47.0);
    col *= scan * vig * flicker * (1.05 + hover * 0.18);
    col += vec3(0.02, 0.035, 0.02) * vig;                  // faint phosphor glow
    float edge = smoothstep(0.5, 0.47, max(abs(bent.x), abs(bent.y)));
    gl_FragColor = vec4(col * edge, 1.0);
    #include <colorspace_fragment>
  }
`;

function CrtScreen({ texture, hovered, onOpen, setHovered }) {
  const material = useRef();
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(SCREEN.width, SCREEN.height, 32, 32);
    const p = g.attributes.position;
    const hw = SCREEN.width / 2, hh = SCREEN.height / 2;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / hw, y = p.getY(i) / hh;
      p.setZ(i, SCREEN.front + SCREEN.bulge * (1 - 0.92 * (x * x * 0.5 + y * y * 0.5)));
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const uniforms = useMemo(() => ({
    map: { value: texture },
    time: { value: 0 },
    hover: { value: 0 },
    uvScale: { value: new THREE.Vector2((SCREEN.width / SCREEN.height) / VIDEO_ASPECT, 1) },
  }), [texture]);
  useFrame((_, dt) => {
    if (!material.current) return;
    const u = material.current.uniforms;
    u.time.value += dt;
    u.hover.value = THREE.MathUtils.damp(u.hover.value, hovered ? 1 : 0, 8, dt);
  });
  return (
    <mesh
      geometry={geometry}
      position={[0, SCREEN.centerY, SCREEN.centerZ]}
      rotation={[0, Math.PI / 2, 0]}
      onClick={e => { e.stopPropagation(); onOpen(); }}
      onPointerOver={e => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'zoom-in'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
    >
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={crtVertex} fragmentShader={crtFragment} toneMapped={false} />
    </mesh>
  );
}

/* ---------- computer ---------- */

function Computer({ playing, onOpen }) {
  const { scene } = useGLTF(MODEL_URL);
  const [hovered, setHovered] = useState(false);
  const texture = useScreenVideo(playing);
  const glow = useRef();
  useEffect(() => { scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); }, [scene]);
  useFrame(({ clock }) => {
    if (glow.current) glow.current.intensity = (hovered ? 0.55 : 0.38) + Math.sin(clock.elapsedTime * 9) * 0.02;
  });
  return (
    // Model faces +X; turn it toward the camera and centre the screen on x = 0.
    <group rotation={[0, -Math.PI / 2, 0]} position={[0.1, 0, 0]}>
      <primitive object={scene} />
      <CrtScreen texture={texture} hovered={hovered} setHovered={setHovered} onOpen={onOpen} />
      {/* expand hint in the screen's lower-right corner (viewer's right = smaller model z) */}
      <Html position={[0.03, SCREEN.centerY - SCREEN.height / 2 + 0.035, SCREEN.centerZ - SCREEN.width / 2 + 0.035]} center zIndexRange={[4, 0]} pointerEvents="none">
        <span className={`screen-expand ${hovered ? 'is-visible' : ''}`} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
          </svg>
        </span>
      </Html>
      <pointLight ref={glow} position={[0.16, SCREEN.centerY, SCREEN.centerZ]} color="#cfdcd6" distance={0.9} decay={2} />
    </group>
  );
}

/* ---------- desk & props (built in code, no extra downloads) ---------- */

function Desk({ light }) {
  const wood = useMemo(() => new THREE.MeshStandardMaterial({ color: light ? '#d9c3a5' : '#3a2a1f', roughness: 0.62, metalness: 0.05 }), [light]);
  const edge = useMemo(() => new THREE.MeshStandardMaterial({ color: light ? '#c4aa88' : '#2a1e16', roughness: 0.7 }), [light]);
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ color: light ? '#e6e4de' : '#1b1c1e', roughness: 0.45, metalness: light ? 0.3 : 0.7 }), [light]);
  const legs = [[-0.86, -0.36], [0.86, -0.36], [-0.86, 0.36], [0.86, 0.36]];
  return (
    <group>
      <RoundedBox args={[1.9, 0.045, 0.86]} radius={0.012} smoothness={3} position={[0, -0.0225, 0]} material={wood} receiveShadow castShadow />
      <mesh position={[0, -0.06, 0.4]} material={edge}><boxGeometry args={[1.86, 0.03, 0.02]} /></mesh>
      {legs.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, -0.42, z]} material={metal} castShadow><boxGeometry args={[0.045, 0.75, 0.045]} /></mesh>
      ))}
    </group>
  );
}

function Mug({ light }) {
  const body = light ? '#2726EF' : '#d6fa52';
  return (
    <group position={[-0.5, 0, 0.14]} rotation={[0, 0.6, 0]}>
      <mesh position={[0, 0.048, 0]} castShadow>
        <cylinderGeometry args={[0.036, 0.032, 0.096, 32, 1, true]} />
        <meshStandardMaterial color={body} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.002, 0]}><cylinderGeometry args={[0.032, 0.032, 0.004, 32]} /><meshStandardMaterial color={body} /></mesh>
      <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.033, 32]} /><meshStandardMaterial color="#1d120b" roughness={0.2} /></mesh>
      <mesh position={[0.042, 0.05, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.022, 0.006, 12, 24, Math.PI]} />
        <meshStandardMaterial color={body} roughness={0.35} />
      </mesh>
    </group>
  );
}

function Floppies() {
  const colors = ['#1f2023', '#2d5bd7', '#d8473f'];
  return (
    <group position={[0.44, 0, 0.2]} rotation={[0, -0.35, 0]}>
      {colors.map((c, i) => (
        <group key={c} position={[i * 0.006, 0.0018 + i * 0.0036, i * -0.004]} rotation={[0, i * 0.18, 0]}>
          <mesh castShadow receiveShadow><boxGeometry args={[0.09, 0.0034, 0.094]} /><meshStandardMaterial color={c} roughness={0.5} /></mesh>
          <mesh position={[0, 0.0019, -0.03]}><boxGeometry args={[0.05, 0.0004, 0.028]} /><meshStandardMaterial color="#a9abae" metalness={0.8} roughness={0.3} /></mesh>
          <mesh position={[0, 0.0019, 0.018]}><boxGeometry args={[0.07, 0.0004, 0.045]} /><meshStandardMaterial color="#efeee6" roughness={0.8} /></mesh>
        </group>
      ))}
    </group>
  );
}

function Lamp({ light }) {
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ color: light ? '#e9e7e1' : '#3a3c40', roughness: 0.35, metalness: light ? 0.25 : 0.75 }), [light]);
  const target = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0.28, 0, 0.2); return o; }, []);
  // base at desk, lower arm leaning back, upper arm reaching forward, shade pointing down at the desk
  const elbow = new THREE.Vector3(-0.06, 0.36, -0.04);
  const head = new THREE.Vector3(0.16, 0.42, 0.08);
  const arm = (a, b) => {
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const len = a.distanceTo(b);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    return <mesh position={mid} quaternion={q} material={metal} castShadow><cylinderGeometry args={[0.0075, 0.0075, len, 12]} /></mesh>;
  };
  const base = new THREE.Vector3(0, 0.016, 0);
  return (
    <group position={[-0.6, 0, -0.22]} rotation={[0, 0.35, 0]}>
      <mesh position={[0, 0.008, 0]} material={metal} castShadow><cylinderGeometry args={[0.065, 0.075, 0.016, 32]} /></mesh>
      {arm(base, elbow)}
      {arm(elbow, head)}
      <mesh position={elbow} material={metal}><sphereGeometry args={[0.014, 16, 16]} /></mesh>
      <group position={head} rotation={[0, 0, -0.5]}>
        <mesh position={[0, -0.035, 0]} castShadow>
          <coneGeometry args={[0.06, 0.09, 32, 1, true]} />
          <meshStandardMaterial color={light ? '#2726EF' : '#d6fa52'} roughness={0.45} metalness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.055, 0]}><sphereGeometry args={[0.02, 16, 16]} /><meshBasicMaterial color="#fff1d6" toneMapped={false} /></mesh>
      </group>
      <primitive object={target} />
      <spotLight position={[head.x, head.y - 0.06, head.z]} target={target} angle={0.8} penumbra={0.85} intensity={light ? 0.9 : 2.4} distance={2} decay={1.6} color="#ffd9a1" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
    </group>
  );
}

function StickyNotes({ light }) {
  return (
    <group>
      <mesh position={[0.5, 0.0006, -0.1]} rotation={[-Math.PI / 2, 0, 0.3]} receiveShadow>
        <planeGeometry args={[0.07, 0.07]} /><meshStandardMaterial color="#d6fa52" roughness={0.9} />
      </mesh>
      <mesh position={[0.55, 0.0008, -0.06]} rotation={[-Math.PI / 2, 0, -0.2]} receiveShadow>
        <planeGeometry args={[0.07, 0.07]} /><meshStandardMaterial color={light ? '#C9CBFF' : '#f08ab0'} roughness={0.9} />
      </mesh>
    </group>
  );
}

/* ---------- camera rig ---------- */

function CameraRig({ interactive }) {
  const { camera, size, pointer } = useThree();
  const base = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(0, 0.2, 0.02), []);
  useEffect(() => {
    const aspect = size.width / size.height;
    const fit = Math.max(1, 1.25 / aspect);           // pull back on narrow screens
    base.set(0.14, 0.6, 1.78 * fit);
  }, [size, base]);
  useFrame((_, dt) => {
    const tx = base.x + (interactive ? pointer.x * 0.14 : 0);
    const ty = base.y + (interactive ? pointer.y * 0.06 : 0);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 3, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 3, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, base.z, 3, dt);
    camera.lookAt(look);
  });
  return null;
}

/* ---------- scene ---------- */

function Scene({ playing, onOpen, interactive, bg, light }) {
  return (
    <>
      <fog attach="fog" args={[bg, light ? 2.4 : 1.9, light ? 5 : 4.2]} />
      <ambientLight intensity={light ? 0.75 : 0.18} />
      <directionalLight position={[1.4, 2.2, 1.6]} intensity={light ? 1.5 : 0.6} color="#e8ecff" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003}
        shadow-camera-left={-1.2} shadow-camera-right={1.2} shadow-camera-top={1.2} shadow-camera-bottom={-1.2} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={1.0} color="#ffffff" position={[2, 2, 3]} scale={[3, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.25} color="#d6fa52" position={[-3, 1, -1]} scale={[2, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={0.8} color="#ffd9a1" position={[-1, 2, 1]} scale={1.2} target={[0, 0, 0]} />
      </Environment>
      <Suspense fallback={null}>
        <Computer playing={playing} onOpen={onOpen} />
      </Suspense>
      <Desk light={light} />
      <Mug light={light} />
      <Floppies />
      <Lamp light={light} />
      <StickyNotes light={light} />
      <ContactShadows position={[0, 0.0012, 0]} scale={[1.9, 0.86]} far={0.6} blur={2.4} opacity={light ? 0.4 : 0.55} resolution={512} frames={1} />
      <CameraRig interactive={interactive} />
    </>
  );
}

function readHeroBg(el) {
  const raw = el && getComputedStyle(el).getPropertyValue('--hero-bg').trim();
  const color = new THREE.Color(raw || '#0a0b0d');
  const hsl = {}; color.getHSL(hsl);
  return { bg: `#${color.getHexString()}`, light: hsl.l > 0.5 };
}

export default function DeskScene({ onOpen, paused = false }) {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);
  const [docVisible, setDocVisible] = useState(true);
  const reduced = useMemo(prefersReducedMotion, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    if (wrap.current) io.observe(wrap.current);
    const onVis = () => setDocVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  const [theme, setTheme] = useState({ bg: '#0a0b0d', light: false });
  useEffect(() => { setTheme(readHeroBg(wrap.current)); }, []);
  const active = visible && docVisible && !paused;
  return (
    <div ref={wrap} className="desk-canvas">
      <Canvas
        shadows
        dpr={window.innerWidth <= 620 ? 1 : [1, 1.75]}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [0.14, 0.6, 1.78], fov: 32, near: 0.05, far: 10 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 0.95; }}
      >
        <Scene playing={active} onOpen={onOpen} interactive={!reduced} bg={theme.bg} light={theme.light} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
