import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Particles({ count = 80, reducedMotion }: { count?: number; reducedMotion: boolean }) {
  const points = useRef<THREE.Points>(null)

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = Math.random() * 5 + 0.2
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8
      spd[i] = 0.15 + Math.random() * 0.35
    }
    return { positions: pos, speeds: spd }
  }, [count])

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [positions])

  useFrame((state, delta) => {
    if (reducedMotion || !points.current) return
    const posAttr = points.current.geometry.getAttribute('position') as THREE.BufferAttribute
    const arr = posAttr.array as Float32Array
    const t = state.clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3 + 1] += delta * speeds[i] * 0.25
      arr[i3] += Math.sin(t * 0.2 + i) * delta * 0.05
      if (arr[i3 + 1] > 5.5) {
        arr[i3 + 1] = 0.2
        arr[i3] = (Math.random() - 0.5) * 10
        arr[i3 + 2] = (Math.random() - 0.5) * 8
      }
    }
    posAttr.needsUpdate = true
  })

  return (
    <points ref={points} geometry={geom}>
      <pointsMaterial
        color="#8ec5ff"
        size={0.035}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
