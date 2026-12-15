import { useRef } from 'react'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import { Room } from './Room'
import { Desk } from './Desk'
import { Chair } from './Chair'
import { Monitor } from './Monitor'
import { Bookshelf } from './Bookshelf'
import { Hologram } from './Hologram'
import { Terminal } from './Terminal'
import { Decorations } from './Decorations'
import { Particles } from './Particles'
import { CameraRig } from './CameraRig'
import { useStore } from '../../store/useStore'
import type { Quality } from '../../store/useStore'

export function Scene({ reducedMotion, quality }: { reducedMotion: boolean; quality: Quality }) {
  const controlsRef = useRef<any>(null)
  const panelOpen = useStore((s) => s.panelOpen)

  const isHigh = quality === 'high'

  return (
    <>
      <color attach="background" args={['#070A12']} />
      <fog attach="fog" args={['#070A12', 12, 28]} />

      <CameraRig controlsRef={controlsRef} reducedMotion={reducedMotion} />

      <ambientLight intensity={0.35} color="#9bb8ff" />
      <directionalLight
        position={[6, 8, 4]}
        intensity={1.1}
        color="#dbe8ff"
        castShadow={isHigh}
        shadow-mapSize-width={isHigh ? 1024 : 512}
        shadow-mapSize-height={isHigh ? 1024 : 512}
        shadow-camera-far={25}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0003}
      />
      {/* Blue accent key */}
      <pointLight position={[-2.5, 3.5, -2]} intensity={18} color="#5B9DFF" distance={12} decay={2} />
      {/* Violet accent */}
      <pointLight position={[3.5, 2.5, 1]} intensity={12} color="#A78BFA" distance={10} decay={2} />
      {/* Warm desk lamp */}
      <pointLight position={[1.8, 2.2, -0.8]} intensity={6} color="#FFD7A8" distance={6} decay={2} />
      {/* Screen glow */}
      <pointLight position={[0, 2.1, -1.2]} intensity={4} color="#7DD3FC" distance={5} decay={2} />

      <group position={[0, 0, 0]}>
        <Room />
        <Desk />
        <Chair />
        <Monitor
          id="about"
          position={[-0.72, 1.62, -1.35]}
          rotation={[0, 0.18, 0]}
          label="ABOUT ME"
          sublabel="Monitor 01"
          accent="#6EA8FF"
          screenType="about"
        />
        <Monitor
          id="projects"
          position={[0.72, 1.62, -1.35]}
          rotation={[0, -0.18, 0]}
          label="PROJECTS"
          sublabel="Monitor 02"
          accent="#A78BFA"
          screenType="projects"
        />
        <Bookshelf position={[-3.1, 0, -1.2]} rotation={[0, Math.PI / 2, 0]} />
        <Hologram position={[0, 1.68, -0.2]} />
        <Terminal position={[1.55, 1.03, -0.55]} rotation={[0, -0.35, 0]} />
        <Decorations />
        <Particles count={isHigh ? 90 : 35} reducedMotion={reducedMotion} />
      </group>

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.45}
        scale={16}
        blur={2.2}
        far={6}
        color="#000510"
      />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 1.3, -0.5]}
        minDistance={3.5}
        maxDistance={11}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.05}
        minAzimuthAngle={-Math.PI / 2.5}
        maxAzimuthAngle={Math.PI / 2.2}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.7}
        zoomSpeed={0.7}
        enabled={!panelOpen}
      />
    </>
  )
}
