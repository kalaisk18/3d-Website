import { useProgress } from '@react-three/drei'
import { useEffect, useRef, useState } from 'react'
import { useStore } from '../../store/useStore'

export function Loader() {
  const { progress, active } = useProgress()
  const loaded = useStore((s) => s.loaded)
  const setLoaded = useStore((s) => s.setLoaded)
  const setLoadingProgress = useStore((s) => s.setLoadingProgress)
  const [dismissed, setDismissed] = useState(false)
  const [display, setDisplay] = useState(0)
  const raf = useRef<number>(0)

  useEffect(() => {
    setLoadingProgress(progress)
  }, [progress, setLoadingProgress])

  // Smooth the displayed number
  useEffect(() => {
    const tick = () => {
      setDisplay((d) => {
        const target = active ? progress : 100
        const next = d + (target - d) * 0.12
        return Math.abs(target - next) < 0.5 ? target : next
      })
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [progress, active])

  useEffect(() => {
    if (!active && progress >= 100) {
      const t = setTimeout(() => {
        setLoaded(true)
        setTimeout(() => setDismissed(true), 900)
      }, 500)
      return () => clearTimeout(t)
    }
  }, [active, progress, setLoaded])

  // Fallback: if nothing to load (no external assets), dismiss quickly
  useEffect(() => {
    const t = setTimeout(() => {
      if (!loaded) {
        setLoaded(true)
        setTimeout(() => setDismissed(true), 900)
      }
    }, 2200)
    return () => clearTimeout(t)
  }, [loaded, setLoaded])

  if (dismissed) return null

  const pct = Math.round(Math.min(100, display))

  return (
    <div
      aria-hidden={loaded}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 100,
        background: 'radial-gradient(ellipse 70% 60% at 50% 45%, #121a2e 0%, #070A12 70%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        transition: 'opacity 800ms ease, visibility 800ms ease',
        opacity: loaded ? 0 : 1,
        visibility: loaded ? 'hidden' : 'visible',
        pointerEvents: loaded ? 'none' : 'auto',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(110,168,255,0.16) 0%, transparent 70%)', filter: 'blur(20px)' }} />
      </div>

      <div style={{ textAlign: 'center', padding: 24 }}>
        <p className="mono" style={{ fontSize: 12, letterSpacing: '0.35em', color: '#6EA8FF', marginBottom: 18, textTransform: 'uppercase' }}>
          Initializing Environment
        </p>
        <h1 style={{ fontSize: 'clamp(36px, 7vw, 72px)', fontWeight: 700, letterSpacing: '0.18em', margin: 0, color: '#EDF2FF', lineHeight: 1 }}>
          NEXUS
        </h1>
        <p style={{ marginTop: 14, color: '#9AA7C2', fontSize: 14, letterSpacing: '0.06em' }}>
          Building Intelligence. Creating Experiences.
        </p>

        <div style={{ margin: '36px auto 0', width: 'min(320px, 80vw)' }}>
          <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden', position: 'relative' }}>
            <div
              style={{
                height: '100%',
                width: `${pct}%`,
                background: 'linear-gradient(90deg, #4F8DFF, #A78BFA)',
                borderRadius: 3,
                transition: 'width 180ms ease-out',
                boxShadow: '0 0 18px rgba(110,168,255,0.8)',
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: '#7f8fb0', letterSpacing: '0.1em' }}>
            <span>LOADING ASSETS</span>
            <span style={{ color: '#9ec5ff' }}>{pct}%</span>
          </div>
        </div>

        <div style={{ marginTop: 36, display: 'flex', gap: 8, justifyContent: 'center' }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#6EA8FF',
                opacity: 0.3,
                animation: `nexusPulse 1.2s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes nexusPulse {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  )
}
