import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [down, setDown] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    setEnabled(true)

    let mx = 0, my = 0, rx = 0, ry = 0
    let raf = 0
    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px)`
      }
    }
    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const interactive = t.closest('a,button,input,textarea,[role="button"],.interactive')
      setHovering(!!interactive)
    }
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  const ringSize = hovering ? 44 : 30
  return (
    <>
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          borderRadius: '50%',
          border: `1px solid ${hovering ? 'rgba(110,168,255,0.95)' : 'rgba(110,168,255,0.55)'}`,
          background: hovering ? 'rgba(110,168,255,0.08)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'width 180ms ease, height 180ms ease, margin 180ms ease, background 180ms ease, border-color 180ms ease',
          mixBlendMode: 'screen',
          boxShadow: hovering ? '0 0 18px rgba(110,168,255,0.35)' : 'none',
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: down ? 4 : 6,
          height: down ? 4 : 6,
          marginLeft: down ? -2 : -3,
          marginTop: down ? -2 : -3,
          borderRadius: '50%',
          background: '#9EDDFF',
          pointerEvents: 'none',
          zIndex: 10000,
          boxShadow: '0 0 10px rgba(158,221,255,0.9)',
          transition: 'width 100ms, height 100ms, margin 100ms',
        }}
      />
    </>
  )
}
