import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

export function Terminal({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  const openPanel = useStore((s) => s.openPanel)
  const setHoveredObject = useStore((s) => s.setHoveredObject)
  const hoveredObject = useStore((s) => s.hoveredObject)
  const [hovered, setHovered] = useState(false)
  const screenRef = useRef<THREE.Mesh>(null)
  const isHovered = hovered || hoveredObject === 'contact'

  const screenTex = useMemo(() => {
    const w = 256
    const h = 180
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const g = c.getContext('2d')!
    g.fillStyle = '#07121a'
    g.fillRect(0, 0, w, h)
    // border glow
    g.strokeStyle = '#34D399'
    g.lineWidth = 2
    g.strokeRect(6, 6, w - 12, h - 12)
    g.font = 'bold 16px monospace'
    g.fillStyle = '#7DF9C8'
    g.fillText('> CONTACT', 20, 40)
    g.font = '12px monospace'
    g.fillStyle = '#7fb8a5'
    g.fillText('init comms link...', 20, 68)
    g.fillText('status: READY', 20, 90)
    g.fillText('mail: available', 20, 112)
    g.fillStyle = '#34D399'
    g.fillText('[ OPEN TERMINAL ]', 20, 150)
    // scanlines
    g.fillStyle = 'rgba(0,0,0,0.08)'
    for (let y = 0; y < h; y += 3) g.fillRect(0, y, w, 1)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])

  useFrame((state) => {
    if (screenRef.current) {
      const mat = screenRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.92 + Math.sin(state.clock.elapsedTime * 2.5) * 0.04
    }
  })

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => { e.stopPropagation(); openPanel('contact') }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); setHoveredObject('contact'); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(false); setHoveredObject(null); document.body.style.cursor = '' }}
    >
      {/* Base */}
      <mesh castShadow receiveShadow position={[0, 0.04, 0]}>
        <boxGeometry args={[0.7, 0.08, 0.5]} />
        <meshStandardMaterial color="#141b2a" roughness={0.35} metalness={0.7} />
      </mesh>
      {/* Stand */}
      <mesh castShadow position={[0, 0.22, -0.12]}>
        <boxGeometry args={[0.12, 0.3, 0.08]} />
        <meshStandardMaterial color="#1a2232" roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Screen frame */}
      <mesh castShadow position={[0, 0.48, -0.05]} rotation={[-0.25, 0, 0]}>
        <boxGeometry args={[0.72, 0.5, 0.05]} />
        <meshStandardMaterial color="#121a28" roughness={0.25} metalness={0.75} />
      </mesh>
      {/* Screen */}
      <mesh ref={screenRef} position={[0, 0.48, -0.022]} rotation={[-0.25, 0, 0]}>
        <planeGeometry args={[0.64, 0.42]} />
        <meshBasicMaterial map={screenTex} toneMapped={false} transparent />
      </mesh>
      {/* Glow */}
      <mesh position={[0, 0.48, -0.06]} rotation={[-0.25, 0, 0]}>
        <planeGeometry args={[0.9, 0.68]} />
        <meshBasicMaterial color="#34D399" transparent opacity={isHovered ? 0.18 : 0.08} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <Text position={[0, 0.82, 0.02]} fontSize={0.05} color={isHovered ? '#CFFFEF' : '#7DF9C8'} anchorX="center" anchorY="middle" letterSpacing={0.1}>
        CONTACT
      </Text>
      <Text position={[0, 0.75, 0.02]} fontSize={0.03} color="#6b9a8a" anchorX="center" anchorY="middle" letterSpacing={0.08}>
        TERMINAL · CLICK TO OPEN
      </Text>
    </group>
  )
}
