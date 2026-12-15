import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Decorations() {
  const led1 = useRef<THREE.Mesh>(null)
  const led2 = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (led1.current) {
      const mat = led1.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 1.2 + Math.sin(t * 1.5) * 0.4
    }
    if (led2.current) {
      const mat = led2.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 1.0 + Math.sin(t * 1.2 + 1) * 0.35
    }
  })

  return (
    <group>
      {/* Floor lamp (left side) */}
      <group position={[-4.2, 0, -2.2]}>
        <mesh castShadow position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.22, 0.26, 0.1, 20]} />
          <meshStandardMaterial color="#1a2230" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh castShadow position={[0, 1.1, 0]}>
          <cylinderGeometry args={[0.03, 0.035, 2.1, 12]} />
          <meshStandardMaterial color="#6b7c94" roughness={0.25} metalness={0.85} />
        </mesh>
        <mesh castShadow position={[0, 2.15, 0]}>
          <cylinderGeometry args={[0.22, 0.12, 0.32, 20, 1, true]} />
          <meshStandardMaterial color="#1f2a3a" roughness={0.4} metalness={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 2.05, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#FFE6B8" emissive="#FFD28A" emissiveIntensity={2.5} />
        </mesh>
        <pointLight position={[0, 1.9, 0]} intensity={5} color="#FFD9A6" distance={6} decay={2} />
      </group>

      {/* Wall LED strip left */}
      <mesh ref={led1} position={[-5.35, 2.2, -1.5]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[2.2, 0.04, 0.03]} />
        <meshStandardMaterial color="#6EA8FF" emissive="#6EA8FF" emissiveIntensity={1.4} />
      </mesh>
      {/* Wall LED strip right accent */}
      <mesh ref={led2} position={[5.35, 2.6, -1.5]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[1.8, 0.04, 0.03]} />
        <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={1.2} />
      </mesh>

      {/* Small side table near shelf */}
      <group position={[-3.2, 0, 1.4]}>
        <mesh castShadow receiveShadow position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.04, 24]} />
          <meshStandardMaterial color="#1a2232" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh castShadow position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.04, 0.05, 0.44, 12]} />
          <meshStandardMaterial color="#7a8aa0" roughness={0.25} metalness={0.8} />
        </mesh>
        <mesh castShadow position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.2, 0.24, 0.04, 20]} />
          <meshStandardMaterial color="#1a2232" roughness={0.4} metalness={0.5} />
        </mesh>
        {/* decorative orb */}
        <mesh position={[0, 0.6, 0]} castShadow>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color="#2a3550" roughness={0.15} metalness={0.9} emissive="#6EA8FF" emissiveIntensity={0.15} />
        </mesh>
      </group>

      {/* Wall-mounted headphones hook + headphones */}
      <group position={[1.6, 1.6, -3.3]}>
        <mesh castShadow>
          <boxGeometry args={[0.18, 0.08, 0.12]} />
          <meshStandardMaterial color="#2a3448" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0, -0.12, 0.08]} castShadow>
          <torusGeometry args={[0.16, 0.025, 12, 24, Math.PI]} />
          <meshStandardMaterial color="#2a3448" roughness={0.35} metalness={0.6} />
        </mesh>
        {/* ear cups */}
        <mesh position={[-0.16, -0.28, 0.1]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.05, 16]} />
          <meshStandardMaterial color="#1a2130" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[0.16, -0.28, 0.1]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.05, 16]} />
          <meshStandardMaterial color="#1a2130" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[-0.16, -0.28, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.055, 16]} />
          <meshStandardMaterial color="#1a2130" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[0.16, -0.28, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.055, 16]} />
          <meshStandardMaterial color="#1a2130" roughness={0.4} metalness={0.4} />
        </mesh>
        {/* accent ring */}
        <mesh position={[-0.16, -0.28, 0.13]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.055, 0.008, 10, 24]} />
          <meshStandardMaterial color="#6EA8FF" emissive="#6EA8FF" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Cable hint on desk */}
      <mesh position={[0.9, 1.06, -0.95]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.6, 0.01, 0.01]} />
        <meshStandardMaterial color="#2a3345" roughness={0.8} />
      </mesh>

      {/* Small wall poster/frame */}
      <group position={[-2.8, 3.5, -3.38]}>
        <mesh>
          <boxGeometry args={[1.1, 0.7, 0.05]} />
          <meshStandardMaterial color="#1a2235" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[1.0, 0.6]} />
          <meshStandardMaterial color="#0c1424" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.05, 0.035]}>
          <planeGeometry args={[0.7, 0.015]} />
          <meshBasicMaterial color="#6EA8FF" transparent opacity={0.8} />
        </mesh>
        <mesh position={[-0.1, -0.08, 0.035]}>
          <planeGeometry args={[0.5, 0.015]} />
          <meshBasicMaterial color="#A78BFA" transparent opacity={0.7} />
        </mesh>
        <mesh position={[-0.18, -0.18, 0.035]}>
          <planeGeometry args={[0.34, 0.015]} />
          <meshBasicMaterial color="#7DD3FC" transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  )
}
