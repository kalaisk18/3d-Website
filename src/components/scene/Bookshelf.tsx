import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

export function Bookshelf({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  const openPanel = useStore((s) => s.openPanel)
  const setHoveredObject = useStore((s) => s.setHoveredObject)
  const hoveredObject = useStore((s) => s.hoveredObject)
  const [hovered, setHovered] = useState(false)
  const glowRef = useRef<THREE.Mesh>(null)
  const isHovered = hovered || hoveredObject === 'education'

  useFrame((state) => {
    if (glowRef.current) {
      const t = state.clock.elapsedTime
      ;(glowRef.current.material as THREE.MeshBasicMaterial).opacity = (isHovered ? 0.35 : 0.12) + Math.sin(t * 1.5) * 0.03
    }
  })

  const bookColors = ['#4F7DFF', '#A78BFA', '#34D399', '#F59E8B', '#6EE7CF', '#FCD34D', '#7DD3FC', '#F9A8D4', '#93C5FD', '#C4B5FD']
  const shelfYs = [0.35, 0.95, 1.55, 2.15]

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => { e.stopPropagation(); openPanel('education') }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); setHoveredObject('education'); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(false); setHoveredObject(null); document.body.style.cursor = '' }}
    >
      {/* Frame */}
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 2.6, 0.45]} />
        <meshStandardMaterial color="#141b29" roughness={0.6} metalness={0.25} />
      </mesh>
      {/* Back panel */}
      <mesh position={[0, 1.25, -0.19]}>
        <boxGeometry args={[1.5, 2.5, 0.04]} />
        <meshStandardMaterial color="#0f1624" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Shelves */}
      {shelfYs.map((y, i) => (
        <mesh key={i} position={[0, y, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 0.05, 0.4]} />
          <meshStandardMaterial color="#1c2538" roughness={0.5} metalness={0.3} />
        </mesh>
      ))}
      {/* Side panels */}
      {[-0.75, 0.75].map((x) => (
        <mesh key={x} position={[x, 1.25, 0]} castShadow>
          <boxGeometry args={[0.06, 2.6, 0.45]} />
          <meshStandardMaterial color="#182033" roughness={0.5} metalness={0.3} />
        </mesh>
      ))}
      {/* Top */}
      <mesh position={[0, 2.55, 0]} castShadow>
        <boxGeometry args={[1.6, 0.06, 0.45]} />
        <meshStandardMaterial color="#182033" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Books */}
      {shelfYs.slice(0, 3).map((sy, shelfIdx) => {
        const count = 5 + (shelfIdx % 2)
        let x = -0.6
        return Array.from({ length: count }).map((_, bi) => {
          const w = 0.08 + (bi % 3) * 0.025
          const h = 0.32 + (bi % 4) * 0.06
          const d = 0.26 + (bi % 2) * 0.04
          const px = x + w / 2
          x += w + 0.015
          const color = bookColors[(shelfIdx * 4 + bi) % bookColors.length]
          return (
            <mesh key={`${shelfIdx}-${bi}`} position={[px, sy + h / 2 + 0.03, 0.02]} castShadow>
              <boxGeometry args={[w * 0.9, h, d]} />
              <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
            </mesh>
          )
        })
      })}

      {/* A couple of leaning books on top shelf */}
      <mesh position={[-0.35, 2.15 + 0.2, 0.02]} rotation={[0, 0, 0.18]} castShadow>
        <boxGeometry args={[0.09, 0.36, 0.26]} />
        <meshStandardMaterial color="#A78BFA" roughness={0.7} metalness={0.1} />
      </mesh>
      <mesh position={[-0.2, 2.15 + 0.19, 0.02]} rotation={[0, 0, 0.12]} castShadow>
        <boxGeometry args={[0.07, 0.34, 0.24]} />
        <meshStandardMaterial color="#6EA8FF" roughness={0.7} metalness={0.1} />
      </mesh>
      {/* Small plant on top shelf */}
      <group position={[0.45, 2.2, 0.05]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.06, 0.12, 12]} />
          <meshStandardMaterial color="#2a3444" roughness={0.6} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.14, 0]} castShadow>
          <sphereGeometry args={[0.12, 10, 10]} />
          <meshStandardMaterial color="#4FAF7B" roughness={0.9} />
        </mesh>
        <mesh position={[0.06, 0.2, 0.03]} castShadow>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#5FC48E" roughness={0.9} />
        </mesh>
      </group>

      {/* Glow panel behind */}
      <mesh ref={glowRef} position={[0, 1.3, -0.3]}>
        <planeGeometry args={[1.9, 2.8]} />
        <meshBasicMaterial color="#A78BFA" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <Text position={[0, 2.82, 0.1]} fontSize={0.07} color={isHovered ? '#E9DDFF' : '#C4B5FD'} anchorX="center" anchorY="middle" letterSpacing={0.1}>
        EDUCATION
      </Text>
      <Text position={[0, 2.72, 0.1]} fontSize={0.035} color="#8b93a8" anchorX="center" anchorY="middle" letterSpacing={0.08}>
        BOOKSHELF · CLICK TO OPEN
      </Text>
    </group>
  )
}
