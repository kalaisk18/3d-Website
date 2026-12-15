export function Chair() {
  const seatColor = '#1a2232'
  const accent = '#6EA8FF'

  return (
    <group position={[0, 0, 1.1]} rotation={[0, Math.PI, 0]}>
      {/* Seat */}
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.1, 0.68]} />
        <meshStandardMaterial color={seatColor} roughness={0.55} metalness={0.2} />
      </mesh>
      {/* Seat cushion bevel */}
      <mesh position={[0, 0.68, 0]} castShadow>
        <boxGeometry args={[0.66, 0.05, 0.62]} />
        <meshStandardMaterial color="#202a3d" roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Backrest */}
      <mesh position={[0, 1.15, -0.28]} castShadow>
        <boxGeometry args={[0.68, 0.95, 0.1]} />
        <meshStandardMaterial color={seatColor} roughness={0.55} metalness={0.2} />
      </mesh>
      {/* Backrest cushion */}
      <mesh position={[0, 1.18, -0.22]} castShadow>
        <boxGeometry args={[0.56, 0.78, 0.06]} />
        <meshStandardMaterial color="#202a3d" roughness={0.75} metalness={0.1} />
      </mesh>
      {/* Headrest */}
      <mesh position={[0, 1.72, -0.26]} castShadow>
        <boxGeometry args={[0.4, 0.2, 0.1]} />
        <meshStandardMaterial color="#1e2840" roughness={0.6} metalness={0.15} />
      </mesh>

      {/* Accent lines on back */}
      <mesh position={[0, 1.05, -0.225]}>
        <boxGeometry args={[0.02, 0.7, 0.01]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-0.18, 1.05, -0.225]}>
        <boxGeometry args={[0.01, 0.55, 0.01]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.18, 1.05, -0.225]}>
        <boxGeometry args={[0.01, 0.55, 0.01]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.4} />
      </mesh>

      {/* Armrests */}
      {[-0.4, 0.4].map((x) => (
        <group key={x} position={[x, 0.82, -0.02]}>
          <mesh castShadow>
            <boxGeometry args={[0.08, 0.06, 0.5]} />
            <meshStandardMaterial color="#2a3448" roughness={0.35} metalness={0.5} />
          </mesh>
          <mesh position={[0, -0.18, 0.12]} castShadow>
            <boxGeometry args={[0.06, 0.3, 0.06]} />
            <meshStandardMaterial color="#5a6a82" roughness={0.3} metalness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Center pole */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.05, 0.45, 16]} />
        <meshStandardMaterial color="#7a8aa0" roughness={0.25} metalness={0.85} />
      </mesh>

      {/* Base star */}
      {[0, 72, 144, 216, 288].map((deg) => {
        const a = (deg * Math.PI) / 180
        return (
          <group key={deg} rotation={[0, a, 0]}>
            <mesh position={[0.2, 0.12, 0]} castShadow>
              <boxGeometry args={[0.4, 0.04, 0.06]} />
              <meshStandardMaterial color="#6b7c94" roughness={0.3} metalness={0.8} />
            </mesh>
            <mesh position={[0.38, 0.05, 0]} castShadow>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial color="#222a38" roughness={0.5} metalness={0.3} />
            </mesh>
          </group>
        )
      })}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.06, 16]} />
        <meshStandardMaterial color="#7a8aa0" roughness={0.25} metalness={0.85} />
      </mesh>
    </group>
  )
}
