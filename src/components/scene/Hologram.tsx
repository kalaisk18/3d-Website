import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

export function Hologram({ position }: { position: [number, number, number] }) {
  const openPanel = useStore((s) => s.openPanel)
  const setHoveredObject = useStore((s) => s.setHoveredObject)
  const hoveredObject = useStore((s) => s.hoveredObject)
  const [hovered, setHovered] = useState(false)
  const groupRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const isHovered = hovered || hoveredObject === 'skills'

  const skillLabels = useMemo(() => ['PY', 'JS', 'ML', 'R', 'SQL', 'GIT'], [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 1.2) * 0.04
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.4
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.6) * 0.1
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.25
      ring2Ref.current.rotation.y = t * 0.3
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.5
      coreRef.current.rotation.x = t * 0.2
      const s = 1 + Math.sin(t * 2) * 0.03 + (isHovered ? 0.08 : 0)
      coreRef.current.scale.setScalar(s)
    }
  })

  return (
    <group position={position}>
      {/* Base projector on desk */}
      <group position={[0, -0.62, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.22, 0.28, 0.06, 24]} />
          <meshStandardMaterial color="#141b2a" roughness={0.25} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.035, 0]}>
          <cylinderGeometry args={[0.16, 0.2, 0.02, 24]} />
          <meshStandardMaterial color="#1e2a42" roughness={0.2} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.01, 24]} />
          <meshStandardMaterial color="#6EA8FF" emissive="#6EA8FF" emissiveIntensity={isHovered ? 2.5 : 1.2} />
        </mesh>
        {/* emitter beam */}
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.02, 0.14, 0.6, 16, 1, true]} />
          <meshBasicMaterial color="#6EA8FF" transparent opacity={isHovered ? 0.12 : 0.06} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      </group>

      {/* Floating hologram group */}
      <group
        ref={groupRef}
        onClick={(e) => { e.stopPropagation(); openPanel('skills') }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); setHoveredObject('skills'); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); setHoveredObject(null); document.body.style.cursor = '' }}
      >
        {/* Core icosahedron */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color="#7DD3FC"
            emissive="#6EA8FF"
            emissiveIntensity={isHovered ? 1.8 : 1.0}
            wireframe={false}
            transparent
            opacity={0.25}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
        {/* Wireframe shell */}
        <mesh scale={1.01}>
          <icosahedronGeometry args={[0.28, 0]} />
          <meshBasicMaterial color="#9EDDFF" wireframe transparent opacity={isHovered ? 0.95 : 0.7} />
        </mesh>

        {/* Ring 1 */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.52, 0.008, 12, 80]} />
          <meshBasicMaterial color="#6EA8FF" transparent opacity={0.85} />
        </mesh>
        {/* Ring 2 */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[0.42, 0.006, 12, 80]} />
          <meshBasicMaterial color="#A78BFA" transparent opacity={0.65} />
        </mesh>

        {/* Orbiting skill tags */}
        {skillLabels.map((label, i) => {
          const a = (i / skillLabels.length) * Math.PI * 2
          const r = 0.72
          return (
            <group key={label} position={[Math.cos(a) * r, Math.sin(a * 0.4) * 0.12, Math.sin(a) * r]}>
              <Text fontSize={0.06} color={i % 2 === 0 ? '#9EDDFF' : '#D0C4FF'} anchorX="center" anchorY="middle">
                {label}
              </Text>
            </group>
          )
        })}

        {/* Label */}
        <Text position={[0, 0.72, 0]} fontSize={0.075} color={isHovered ? '#FFFFFF' : '#9EDDFF'} anchorX="center" anchorY="middle" letterSpacing={0.12}>
          SKILLS
        </Text>
        <Text position={[0, 0.62, 0]} fontSize={0.034} color="#89a4c8" anchorX="center" anchorY="middle" letterSpacing={0.08}>
          HOLOGRAM · CLICK TO OPEN
        </Text>

        {/* point light for glow */}
        <pointLight position={[0, 0, 0]} intensity={isHovered ? 4 : 2} color="#6EA8FF" distance={3} decay={2} />
      </group>
    </group>
  )
}
