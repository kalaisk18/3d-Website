import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'
import type { SectionId } from '../../data/portfolio'

interface MonitorProps {
  id: SectionId
  position: [number, number, number]
  rotation?: [number, number, number]
  label: string
  sublabel: string
  accent: string
  screenType: 'about' | 'projects'
}

export function Monitor({ id, position, rotation = [0, 0, 0], label, sublabel, accent, screenType }: MonitorProps) {
  const openPanel = useStore((s) => s.openPanel)
  const setHoveredObject = useStore((s) => s.setHoveredObject)
  const hoveredObject = useStore((s) => s.hoveredObject)
  const [hovered, setHovered] = useState(false)
  const groupRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  const isHovered = hovered || hoveredObject === id

  const screenTex = useMemo(() => {
    const w = 512
    const h = 320
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const g = c.getContext('2d')!
    // background
    const grad = g.createLinearGradient(0, 0, w, h)
    grad.addColorStop(0, '#0a1222')
    grad.addColorStop(1, '#101a2e')
    g.fillStyle = grad
    g.fillRect(0, 0, w, h)

    // subtle grid
    g.strokeStyle = 'rgba(110,168,255,0.08)'
    g.lineWidth = 1
    for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke() }
    for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke() }

    // header bar
    g.fillStyle = 'rgba(110,168,255,0.10)'
    g.fillRect(0, 0, w, 36)
    g.fillStyle = accent
    g.fillRect(0, 34, w, 2)
    g.font = 'bold 14px monospace'
    g.fillStyle = '#9ec5ff'
    g.fillText(`// ${label}`, 20, 23)

    if (screenType === 'about') {
      // profile block
      g.fillStyle = 'rgba(110,168,255,0.12)'
      g.fillRect(28, 64, 110, 110)
      g.strokeStyle = accent
      g.lineWidth = 2
      g.strokeRect(28, 64, 110, 110)
      g.font = '42px sans-serif'
      g.fillStyle = '#6EA8FF'
      g.fillText('< />', 48, 132)

      g.font = 'bold 22px sans-serif'
      g.fillStyle = '#EDF2FF'
      g.fillText('HELLO, WORLD.', 160, 95)
      g.font = '14px monospace'
      g.fillStyle = '#9AA7C2'
      g.fillText('AI & Data Science Student', 160, 125)
      g.fillText('Developer / Tech Enthusiast', 160, 148)

      g.fillStyle = 'rgba(167,139,250,0.25)'
      g.fillRect(160, 170, 120, 28)
      g.strokeStyle = '#A78BFA'
      g.strokeRect(160, 170, 120, 28)
      g.font = '12px monospace'
      g.fillStyle = '#C4B5FD'
      g.fillText('> OPEN PROFILE', 172, 188)
    } else {
      // project cards
      const cards = [
        { name: 'NEXUS AI', color: '#6EA8FF' },
        { name: 'Gatherly', color: '#A78BFA' },
        { name: 'Student Success', color: '#34D399' },
      ]
      cards.forEach((card, i) => {
        const x = 28 + i * 152
        const y = 70
        g.fillStyle = 'rgba(255,255,255,0.04)'
        g.fillRect(x, y, 136, 150)
        g.strokeStyle = card.color
        g.lineWidth = 1.5
        g.strokeRect(x, y, 136, 150)
        g.fillStyle = card.color
        g.fillRect(x, y, 136, 4)
        g.font = 'bold 13px sans-serif'
        g.fillStyle = '#EDF2FF'
        g.fillText(card.name, x + 12, y + 36)
        g.font = '10px monospace'
        g.fillStyle = '#9AA7C2'
        g.fillText('PROJECT_0' + (i + 1), x + 12, y + 56)
        // mini chart lines
        g.strokeStyle = 'rgba(110,168,255,0.25)'
        for (let l = 0; l < 4; l++) {
          g.beginPath()
          g.moveTo(x + 12, y + 78 + l * 14)
          g.lineTo(x + 124 - l * 10, y + 78 + l * 14)
          g.stroke()
        }
      })
      g.font = '12px monospace'
      g.fillStyle = '#7DD3FC'
      g.fillText('> CLICK TO VIEW PROJECTS', 28, 270)
    }

    // scanline effect
    g.fillStyle = 'rgba(0,0,0,0.06)'
    for (let y = 0; y < h; y += 4) {
      g.fillRect(0, y, w, 1)
    }

    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [label, accent, screenType])

  useFrame((state) => {
    if (glowRef.current) {
      const t = state.clock.elapsedTime
      const base = isHovered ? 0.55 : 0.22
      const pulse = Math.sin(t * 2 + position[0]) * 0.04
      ;(glowRef.current.material as THREE.MeshBasicMaterial).opacity = base + pulse
    }
  })

  const handleClick = (e: any) => {
    e.stopPropagation()
    openPanel(id)
  }
  const handleOver = (e: any) => {
    e.stopPropagation()
    setHovered(true)
    setHoveredObject(id)
    document.body.style.cursor = 'pointer'
  }
  const handleOut = () => {
    setHovered(false)
    setHoveredObject(null)
    document.body.style.cursor = ''
  }

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={handleClick}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
    >
      {/* Monitor frame */}
      <mesh castShadow>
        <boxGeometry args={[1.25, 0.78, 0.06]} />
        <meshStandardMaterial color="#141b2a" roughness={0.25} metalness={0.7} />
      </mesh>
      {/* Bezel inner */}
      <mesh position={[0, 0, 0.031]}>
        <planeGeometry args={[1.16, 0.69]} />
        <meshBasicMaterial color="#050810" />
      </mesh>
      {/* Screen */}
      <mesh position={[0, 0, 0.033]}>
        <planeGeometry args={[1.12, 0.65]} />
        <meshBasicMaterial map={screenTex} toneMapped={false} />
      </mesh>
      {/* Glow halo */}
      <mesh ref={glowRef} position={[0, 0, -0.01]}>
        <planeGeometry args={[1.45, 0.95]} />
        <meshBasicMaterial color={accent} transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Stand neck */}
      <mesh position={[0, -0.52, -0.05]} castShadow>
        <boxGeometry args={[0.1, 0.28, 0.06]} />
        <meshStandardMaterial color="#1a2232" roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Stand base */}
      <mesh position={[0, -0.66, 0]} castShadow>
        <boxGeometry args={[0.45, 0.03, 0.22]} />
        <meshStandardMaterial color="#1a2232" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Label */}
      <Text
        position={[0, -0.82, 0.05]}
        fontSize={0.055}
        color={isHovered ? '#FFFFFF' : '#9ec5ff'}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
      >
        {label}
      </Text>
      <Text
        position={[0, -0.9, 0.05]}
        fontSize={0.032}
        color="#6b7f9e"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        {sublabel} · CLICK TO OPEN
      </Text>

      {/* Hover ring */}
      {isHovered && (
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[1.18, 0.71]} />
          <meshBasicMaterial color={accent} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}
    </group>
  )
}
