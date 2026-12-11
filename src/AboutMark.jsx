import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/*
 * The Ledra mark ("Vägvisaren") in 3D: an indigo slab, a raised paper-white road and a
 * glowing lime dot. It turns slowly, leans toward the pointer and grows as the
 * About section scrolls into view (read from the wrapper's --progress / position).
 */

// Icon space (48 × 48, y down) → slab space (−1…1, y up)
const toSlab = (x, y) => new THREE.Vector3((x / 48 - .5) * 2, -(y / 48 - .5) * 2, 0);

function Mark({ wrap }) {
  const group = useRef();
  const target = useRef({ x: 0, y: 0 });
  const road = useMemo(() => {
    const curve = new THREE.CubicBezierCurve3(toSlab(12, 37), toSlab(12, 25), toSlab(30, 30), toSlab(30, 17));
    return new THREE.TubeGeometry(curve, 64, .094, 20, false);
  }, []);
  const dot = toSlab(32.5, 12.5);
  const roadEnd = toSlab(12, 37);

  useEffect(() => {
    const onMove = e => {
      target.current.x = (e.clientX / window.innerWidth - .5) * 2;
      target.current.y = (e.clientY / window.innerHeight - .5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g || !wrap.current) return;
    const t = clock.elapsedTime;
    // grow from small to full while the section moves from the bottom to the middle of the screen
    const rect = wrap.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const grow = Math.min(1, Math.max(0, (vh - rect.top) / (vh * .75)));
    const s = .42 + .58 * (1 - Math.pow(1 - grow, 3));
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, s, 6, dt));
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, Math.sin(t * .35) * .7 + target.current.x * .35 + (1 - grow) * 1.2, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, Math.sin(t * .5) * .12 + target.current.y * .22, 3, dt);
    g.position.y = Math.sin(t * .8) * .06;
  });

  return <group ref={group} rotation={[0, .6, 0]}>
    <RoundedBox args={[2, 2, .9]} radius={.38} smoothness={6} castShadow>
      <meshPhysicalMaterial color="#2726EF" metalness={.15} roughness={.22} clearcoat={1} clearcoatRoughness={.12} sheen={.6} sheenColor="#C9CBFF"/>
    </RoundedBox>
    <mesh geometry={road} position={[0, 0, .43]}>
      <meshPhysicalMaterial color="#F4F2EC" roughness={.35} clearcoat={.6}/>
    </mesh>
    <mesh position={[roadEnd.x, roadEnd.y, .43]}><sphereGeometry args={[.094, 20, 20]}/><meshPhysicalMaterial color="#F4F2EC" roughness={.35}/></mesh>
    <mesh position={[dot.x, dot.y, .49]}>
      <sphereGeometry args={[.19, 32, 32]}/>
      <meshStandardMaterial color="#D6FA52" emissive="#D6FA52" emissiveIntensity={1.6} toneMapped={false}/>
    </mesh>
    <pointLight position={[dot.x, dot.y, .95]} color="#D6FA52" intensity={2.2} distance={2.2} decay={2}/>
  </group>;
}

export default function AboutMark() {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px 0px' });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  return <div ref={wrap} className="about-mark-canvas">
    <Canvas
      dpr={window.innerWidth <= 620 ? 1 : [1, 1.75]}
      frameloop={visible ? 'always' : 'never'}
      camera={{ position: [0, 0, 13], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); gl.toneMapping = THREE.ACESFilmicToneMapping; }}
    >
      <ambientLight intensity={.35}/>
      <directionalLight position={[3, 4, 5]} intensity={1.6}/>
      <directionalLight position={[-4, -2, 2]} intensity={.5} color="#C9CBFF"/>
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[3, 3, 4]} scale={[4, 2, 1]} target={[0, 0, 0]}/>
        <Lightformer form="rect" intensity={1.2} color="#C9CBFF" position={[-4, 0, 2]} scale={[2, 4, 1]} target={[0, 0, 0]}/>
        <Lightformer form="ring" intensity={1.4} color="#D6FA52" position={[0, -3, 2]} scale={1.4} target={[0, 0, 0]}/>
      </Environment>
      <Mark wrap={wrap}/>
    </Canvas>
  </div>;
}
