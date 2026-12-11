import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls, useGLTF } from '@react-three/drei';
import { assetUrl } from './paths.js';

function Pin({ children, position, color }) {
  return <Html position={position} center distanceFactor={7} occlude>
    <span className="globe-pin" style={{ '--pin-color': color }}>{children}</span>
  </Html>;
}

function Earth() {
  const spin = useRef();
  const { nodes, materials } = useGLTF(assetUrl('assets/earth.gltf'));
  useFrame((_, delta) => { if (spin.current) spin.current.rotation.y += delta * 0.09; });
  return <group ref={spin} rotation={[-Math.PI / 2, 0, Math.PI]} dispose={null}>
    <mesh geometry={nodes['URF-Height_Lampd_Ice_0'].geometry} material={materials.Lampd_Ice}/>
    <mesh geometry={nodes['URF-Height_watr_0'].geometry} material={materials.watr} material-roughness={0}/>
    <mesh geometry={nodes['URF-Height_Lampd_0'].geometry} material={materials.Lampd} material-color="#a8df82">
      <Pin position={[0, 1.3, 0]} color="#d8fb61">UPPSALA</Pin>
      <Pin position={[0, 0, 1.3]} color="#f5a96b">AVAILABLE</Pin>
    </mesh>
  </group>;
}

export default function EarthGlobe() {
  return <div className="earth-canvas">
    <Canvas dpr={[1, 1.5]} camera={{ position: [4.8, 0.2, 0], fov: 43 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.25}/><directionalLight position={[3, 4, 4]} intensity={2.4}/>
      <Suspense fallback={null}><Earth/><ContactShadows frames={1} scale={5} position={[0,-1,0]} far={1} blur={3} opacity={0.35} color="#59a7a0"/></Suspense>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI * .2} maxPolarAngle={Math.PI * .8} autoRotate autoRotateSpeed={.34}/>
    </Canvas>
    <div className="earth-caption"><span>INTERACTIVE GLOBE</span><span>DRAG TO ROTATE&nbsp; ↗</span></div>
    <p className="earth-credit">Low-poly Earth by <a href="https://sketchfab.com/JasperTobias" target="_blank" rel="noreferrer">Jasper Tobias</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a></p>
  </div>;
}
