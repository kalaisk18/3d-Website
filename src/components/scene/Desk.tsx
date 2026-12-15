export function Desk() {
  const topColor = '#1a2232'
  const legColor = '#0f1522'
  const metal = '#7f8ea8'

  return (
    <group position={[0, 0, -0.9]}>
      {/* Desktop */}
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 0.1, 1.5]} />
        <meshStandardMaterial color={topColor} roughness={0.35} metalness={0.25} />
      </mesh>
      {/* Desk top edge highlight */}
      <mesh position={[0, 1.0, 0.74]}>
        <boxGeometry args={[3.62, 0.02, 0.02]} />
        <meshStandardMaterial color="#6EA8FF" emissive="#6EA8FF" emissiveIntensity={0.7} />
      </mesh>

      {/* Legs */}
      {[
        [-1.65, 0.5, -0.6],
        [1.65, 0.5, -0.6],
        [-1.65, 0.5, 0.6],
        [1.65, 0.5, 0.6],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <boxGeometry args={[0.1, 1.0, 0.1]} />
          <meshStandardMaterial color={legColor} roughness={0.4} metalness={0.5} />
        </mesh>
      ))}

      {/* Crossbar */}
      <mesh position={[0, 0.25, -0.6]} castShadow>
        <boxGeometry args={[3.2, 0.06, 0.06]} />
        <meshStandardMaterial color={metal} roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Under-desk shelf */}
      <mesh position={[0, 0.35, 0]} receiveShadow>
        <boxGeometry args={[2.2, 0.05, 1.0]} />
        <meshStandardMaterial color="#141c2b" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* PC tower */}
      <group position={[2.2, 0.45, -0.2]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.45, 0.9, 0.85]} />
          <meshStandardMaterial color="#0f1520" roughness={0.35} metalness={0.55} />
        </mesh>
        {/* front panel */}
        <mesh position={[0, 0, 0.43]}>
          <boxGeometry args={[0.38, 0.82, 0.02]} />
          <meshStandardMaterial color="#151c2b" roughness={0.4} metalness={0.4} />
        </mesh>
        {/* RGB strip */}
        <mesh position={[-0.2, 0, 0.44]}>
          <boxGeometry args={[0.02, 0.7, 0.01]} />
          <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={2} />
        </mesh>
        {/* power LED */}
        <mesh position={[0.12, 0.3, 0.445]}>
          <circleGeometry args={[0.015, 16]} />
          <meshBasicMaterial color="#6EA8FF" />
        </mesh>
      </group>

      {/* Desk mat */}
      <mesh position={[-0.1, 1.055, 0.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.4, 0.95]} />
        <meshStandardMaterial color="#0c1220" roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh position={[-0.1, 1.056, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.42, 0.97]} />
        <meshBasicMaterial color="#6EA8FF" transparent opacity={0.06} />
      </mesh>

      {/* Keyboard */}
      <group position={[-0.25, 1.08, 0.2]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.78, 0.04, 0.28]} />
          <meshStandardMaterial color="#1a2130" roughness={0.45} metalness={0.4} />
        </mesh>
        {/* keys area */}
        <mesh position={[0, 0.022, 0]}>
          <boxGeometry args={[0.72, 0.01, 0.22]} />
          <meshStandardMaterial color="#222b3d" roughness={0.7} metalness={0.2} />
        </mesh>
        {/* subtle RGB underglow */}
        <mesh position={[0, -0.01, 0.145]}>
          <boxGeometry args={[0.76, 0.01, 0.01]} />
          <meshStandardMaterial color="#7DD3FC" emissive="#7DD3FC" emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* Mouse */}
      <group position={[0.55, 1.075, 0.22]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.09, 0.035, 0.14]} />
          <meshStandardMaterial color="#1a2130" roughness={0.35} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.018, -0.01]}>
          <boxGeometry args={[0.015, 0.005, 0.04]} />
          <meshStandardMaterial color="#6EA8FF" emissive="#6EA8FF" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Mug */}
      <group position={[1.25, 1.12, 0.1]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.055, 0.05, 0.12, 20]} />
          <meshStandardMaterial color="#1f2a3d" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0.06, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.035, 0.008, 12, 20, Math.PI]} />
          <meshStandardMaterial color="#1f2a3d" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>
    </group>
  )
}
