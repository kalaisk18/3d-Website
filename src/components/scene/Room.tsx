import { useMemo } from 'react'
import * as THREE from 'three'

export function Room() {
  const gridTex = useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#0b0f1a'
    ctx.fillRect(0, 0, size, size)
    ctx.strokeStyle = 'rgba(110, 168, 255, 0.13)'
    ctx.lineWidth = 2
    const step = 32
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, size)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(size, i)
      ctx.stroke()
    }
    // subtle glow nodes
    ctx.fillStyle = 'rgba(125, 211, 252, 0.35)'
    for (let x = 0; x <= size; x += step) {
      for (let y = 0; y <= size; y += step) {
        ctx.fillRect(x - 1, y - 1, 2, 2)
      }
    }
    const tex = new THREE.CanvasTexture(canvas)
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(6, 6)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])

  const windowTex = useMemo(() => {
    const w = 512
    const h = 320
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const g = c.getContext('2d')!
    // sky
    const grad = g.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, '#050814')
    grad.addColorStop(0.5, '#0d1830')
    grad.addColorStop(1, '#1a1030')
    g.fillStyle = grad
    g.fillRect(0, 0, w, h)
    // stars
    for (let i = 0; i < 120; i++) {
      const x = Math.random() * w
      const y = Math.random() * h * 0.7
      const r = Math.random() * 1.6 + 0.2
      g.fillStyle = `rgba(220,235,255,${0.3 + Math.random() * 0.7})`
      g.beginPath()
      g.arc(x, y, r, 0, Math.PI * 2)
      g.fill()
    }
    // distant city silhouette
    g.fillStyle = '#0a0f1e'
    const base = h * 0.72
    for (let i = 0; i < 40; i++) {
      const bw = 8 + Math.random() * 28
      const bh = 30 + Math.random() * 120
      const bx = i * 14 + Math.random() * 10
      g.fillRect(bx, base - bh, bw, bh + 100)
      // windows
      for (let wy = base - bh + 6; wy < base - 10; wy += 10) {
        for (let wx = bx + 3; wx < bx + bw - 3; wx += 8) {
          if (Math.random() > 0.45) {
            const colors = ['#6EA8FF', '#A78BFA', '#7DD3FC', '#FFD28A']
            g.fillStyle = colors[Math.floor(Math.random() * colors.length)]
            g.globalAlpha = 0.25 + Math.random() * 0.5
            g.fillRect(wx, wy, 3, 4)
            g.globalAlpha = 1
          }
        }
      }
    }
    // horizon glow
    const hg = g.createLinearGradient(0, base - 40, 0, base + 40)
    hg.addColorStop(0, 'rgba(110,168,255,0)')
    hg.addColorStop(0.5, 'rgba(110,168,255,0.25)')
    hg.addColorStop(1, 'rgba(167,139,250,0.05)')
    g.fillStyle = hg
    g.fillRect(0, base - 40, w, 100)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 14]} />
        <meshStandardMaterial map={gridTex} color="#aab8d8" roughness={0.35} metalness={0.25} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 2.75, -3.5]} receiveShadow>
        <boxGeometry args={[16, 5.5, 0.2]} />
        <meshStandardMaterial color="#0f1522" roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Left wall */}
      <mesh position={[-5.5, 2.75, 1]} receiveShadow>
        <boxGeometry args={[0.2, 5.5, 9]} />
        <meshStandardMaterial color="#0d1320" roughness={0.9} metalness={0.08} />
      </mesh>

      {/* Right wall (partial, with window) */}
      <mesh position={[5.5, 2.75, 1]} receiveShadow>
        <boxGeometry args={[0.2, 5.5, 9]} />
        <meshStandardMaterial color="#0d1320" roughness={0.9} metalness={0.08} />
      </mesh>

      {/* Baseboard accents */}
      <mesh position={[0, 0.06, -3.38]}>
        <boxGeometry args={[16, 0.12, 0.06]} />
        <meshStandardMaterial color="#6EA8FF" emissive="#6EA8FF" emissiveIntensity={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-5.38, 0.06, 1]}>
        <boxGeometry args={[0.06, 0.12, 9]} />
        <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={0.6} roughness={0.3} />
      </mesh>

      {/* Ceiling light strip */}
      <mesh position={[0, 5.35, -0.5]}>
        <boxGeometry args={[4, 0.06, 0.25]} />
        <meshStandardMaterial color="#cfe3ff" emissive="#9ec5ff" emissiveIntensity={1.8} roughness={0.2} />
      </mesh>

      {/* Futuristic window on back wall */}
      <group position={[2.8, 3.1, -3.38]}>
        {/* frame */}
        <mesh>
          <boxGeometry args={[3.4, 2.1, 0.12]} />
          <meshStandardMaterial color="#1a2235" roughness={0.3} metalness={0.7} />
        </mesh>
        {/* glass / city view */}
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[3.1, 1.8]} />
          <meshBasicMaterial map={windowTex} toneMapped={false} />
        </mesh>
        {/* frame bars */}
        <mesh position={[0, 0, 0.07]}>
          <boxGeometry args={[0.06, 1.9, 0.04]} />
          <meshStandardMaterial color="#2a3550" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <boxGeometry args={[3.2, 0.06, 0.04]} />
          <meshStandardMaterial color="#2a3550" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* window glow */}
        <pointLight position={[0, 0, 0.8]} intensity={6} color="#6EA8FF" distance={8} decay={2} />
      </group>

      {/* Wall panel details */}
      <mesh position={[-2.8, 2.2, -3.39]}>
        <planeGeometry args={[2.2, 2.8]} />
        <meshStandardMaterial color="#121a2a" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[-2.8, 2.2, -3.385]}>
        <planeGeometry args={[2.24, 2.84]} />
        <meshBasicMaterial color="#6EA8FF" transparent opacity={0.06} />
      </mesh>
      {/* vertical accent strip */}
      <mesh position={[-1.6, 2.2, -3.37]}>
        <boxGeometry args={[0.04, 2.8, 0.02]} />
        <meshStandardMaterial color="#6EA8FF" emissive="#6EA8FF" emissiveIntensity={1.2} />
      </mesh>

      {/* Area rug under desk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.015, 0.2]}>
        <planeGeometry args={[4.2, 3]} />
        <meshStandardMaterial color="#10182a" roughness={0.95} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.016, 0.2]}>
        <ringGeometry args={[1.25, 1.28, 64]} />
        <meshBasicMaterial color="#6EA8FF" transparent opacity={0.18} />
      </mesh>
    </group>
  )
}
