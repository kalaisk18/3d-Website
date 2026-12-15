import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Scene } from './components/scene/Scene'
import { Overlay } from './components/ui/Overlay'
import { Loader } from './components/ui/Loader'
import { useStore, initTutorialSeen } from './store/useStore'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

function detectWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export default function App() {
  const setWebglSupported = useStore((s) => s.setWebglSupported)
  const setQuality = useStore((s) => s.setQuality)
  const webglSupported = useStore((s) => s.webglSupported)
  const quality = useStore((s) => s.quality)
  const reduced = usePrefersReducedMotion()
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5])

  useEffect(() => {
    initTutorialSeen()
    const supported = detectWebGL()
    setWebglSupported(supported)

    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const lowCores = navigator.hardwareConcurrency ? navigator.hardwareConcurrency <= 4 : false
    const lowMem = (navigator as any).deviceMemory ? (navigator as any).deviceMemory <= 4 : false
    const low = isMobile || lowCores || lowMem
    setQuality(low ? 'low' : 'high')
    setDpr(low ? [1, 1.25] : [1, 1.5])

    // custom cursor on fine pointer
    const fine = window.matchMedia('(pointer: fine)').matches
    if (fine) document.body.classList.add('custom-cursor-active')
    return () => document.body.classList.remove('custom-cursor-active')
  }, [setWebglSupported, setQuality])

  // Pause rendering when tab hidden to save resources
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <div className="app-root" style={{ width: '100%', height: '100%', position: 'relative', background: '#070A12' }}>
      <a className="skip-link" href="#main-nav">
        Skip to navigation
      </a>

      {webglSupported ? (
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <Canvas
            shadows={quality === 'high'}
            dpr={dpr}
            frameloop={visible ? 'always' : 'never'}
            camera={{ position: [6.5, 4.2, 7.5], fov: 48, near: 0.1, far: 100 }}
            gl={{ antialias: quality === 'high', alpha: false, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              gl.setClearColor('#070A12')
            }}
          >
            <Suspense fallback={null}>
              <Scene reducedMotion={reduced} quality={quality} />
            </Suspense>
          </Canvas>
        </div>
      ) : (
        <FallbackBackground />
      )}

      <Loader />
      <Overlay webglSupported={webglSupported} />
    </div>
  )
}

function FallbackBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        background:
          'radial-gradient(ellipse 80% 60% at 60% 40%, #182544 0%, #0a1020 40%, #05070e 100%)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(110,168,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(110,168,255,0.07) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: 'perspective(600px) rotateX(55deg) translateY(20%)',
          transformOrigin: 'center bottom',
          opacity: 0.6,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '15%',
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(110,168,255,0.22) 0%, transparent 70%)',
          filter: 'blur(10px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: 360,
          height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167,139,250,0.20) 0%, transparent 70%)',
          filter: 'blur(10px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          color: '#9AA7C2',
          fontSize: 13,
          fontFamily: "'IBM Plex Mono', monospace",
          letterSpacing: '0.08em',
          background: 'rgba(10,14,24,0.7)',
          padding: '10px 18px',
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.08)',
          whiteSpace: 'nowrap',
        }}
      >
        3D view unavailable — use the menu to explore.
      </div>
    </div>
  )
}
