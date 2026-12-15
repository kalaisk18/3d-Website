import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { NAV_ITEMS, PROFILE } from '../../data/portfolio'
import type { SectionId } from '../../data/portfolio'
import { AboutSection } from '../sections/AboutSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { SkillsSection } from '../sections/SkillsSection'
import { EducationSection } from '../sections/EducationSection'
import { ContactSection } from '../sections/ContactSection'
import { CustomCursor } from './CustomCursor'

const AMBIENT_TRACK = '/audio/nexus-music.mp3'

export function Overlay({ webglSupported }: { webglSupported: boolean }) {
  const activeSection = useStore((s) => s.activeSection)
  const panelOpen = useStore((s) => s.panelOpen)
  const openPanel = useStore((s) => s.openPanel)
  const closePanel = useStore((s) => s.closePanel)
  const goHome = useStore((s) => s.goHome)
  const showTutorial = useStore((s) => s.showTutorial)
  const dismissTutorial = useStore((s) => s.dismissTutorial)
  const soundEnabled = useStore((s) => s.soundEnabled)
  const toggleSound = useStore((s) => s.toggleSound)
  const loaded = useStore((s) => s.loaded)
  const prefersReduced = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Ambient/music: off by default, user-initiated toggle
  useEffect(() => {
    const audio = new Audio(AMBIENT_TRACK)
    audio.loop = true
    audio.volume = 0.35
    audio.preload = 'none'
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (soundEnabled) {
      void audio.play().catch(() => {
        // Autoplay/playback blocked or missing file: keep UI consistent.
        useStore.setState({ soundEnabled: false })
      })
    } else {
      audio.pause()
    }
  }, [soundEnabled])

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // ignore
    }
  }

  const handleNav = (id: SectionId) => {
    setMenuOpen(false)
    if (id === 'home') {
      goHome()
    } else {
      openPanel(id)
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'Escape') {
        if (menuOpen) setMenuOpen(false)
        else if (panelOpen) closePanel()
      }
      if (e.key === '1') handleNav('home')
      if (e.key === '2') handleNav('about')
      if (e.key === '3') handleNav('projects')
      if (e.key === '4') handleNav('skills')
      if (e.key === '5') handleNav('education')
      if (e.key === '6') handleNav('contact')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, panelOpen])

  const panelTitle: Record<SectionId, string> = {
    home: 'Home',
    about: 'About Me',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
  }

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
      <CustomCursor />

      {/* Top bar */}
      <header
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: '18px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          pointerEvents: 'auto',
          background: 'linear-gradient(to bottom, rgba(7,10,18,0.72) 0%, rgba(7,10,18,0.0) 100%)',
        }}
      >
        <button
          onClick={() => handleNav('home')}
          aria-label="Go to home"
          style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', padding: 0 }}
        >
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #4F8DFF, #A78BFA)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 700,
              fontSize: 14,
              boxShadow: '0 6px 18px rgba(79,141,255,0.35)',
            }}
          >
            N
          </span>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.16em', color: '#EDF2FF', lineHeight: 1.1 }}>NEXUS</div>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: '#8ea0bf', marginTop: 3 }}>INTERACTIVE PORTFOLIO</div>
          </div>
        </button>

        <nav id="main-nav" aria-label="Primary navigation" className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                className="nav-link"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                style={{
                  padding: '10px 12px',
                  fontSize: 13,
                  color: active ? '#EDF2FF' : '#9AA7C2',
                  background: active ? 'rgba(110,168,255,0.10)' : 'transparent',
                  border: '1px solid',
                  borderColor: active ? 'rgba(110,168,255,0.28)' : 'transparent',
                  borderRadius: 8,
                  transition: 'all 180ms ease',
                  letterSpacing: '0.01em',
                }}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button className={`icon-btn ${soundEnabled ? 'active' : ''}`} onClick={toggleSound} aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'} title={soundEnabled ? 'Sound on' : 'Sound off'}>
            {soundEnabled ? <SoundOnIcon /> : <SoundOffIcon />}
          </button>
          <button className="icon-btn hide-mobile" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'} title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}>
            {isFullscreen ? <ExitFsIcon /> : <FsIcon />}
          </button>
          <button
            className="icon-btn show-mobile-only"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            className="glass-strong show-mobile-only"
            style={{
              position: 'absolute',
              top: 76,
              right: 16,
              left: 16,
              padding: 14,
              borderRadius: 14,
              zIndex: 30,
              pointerEvents: 'auto',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  style={{
                    padding: '14px 14px',
                    textAlign: 'left',
                    borderRadius: 10,
                    color: activeSection === item.id ? '#EDF2FF' : '#B8C5DB',
                    background: activeSection === item.id ? 'rgba(110,168,255,0.12)' : 'transparent',
                    fontSize: 15,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span>{item.label}</span>
                  <span className="mono" style={{ fontSize: 10, color: '#6f7f99', letterSpacing: '0.08em' }}>{item.hint}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Home hero */}
      <AnimatePresence>
        {loaded && !panelOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: prefersReduced ? 0 : 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            style={{
              position: 'absolute',
              left: 'clamp(18px, 5vw, 72px)',
              bottom: 'clamp(28px, 7vh, 90px)',
              maxWidth: 680,
              pointerEvents: 'auto',
              paddingRight: 24,
            }}
          >
            <p className="label-tag" style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 28, height: 1, background: '#6EA8FF', display: 'inline-block' }} />
              {PROFILE.subtitle}
            </p>
            <h1
              style={{
                fontSize: 'clamp(34px, 6.2vw, 74px)',
                lineHeight: 0.95,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                margin: 0,
                color: '#EDF2FF',
                textShadow: '0 8px 40px rgba(0,0,0,0.5)',
              }}
            >
              <span style={{ display: 'block' }}>BUILDING</span>
              <span style={{ display: 'block', color: '#8CB9FF' }}>INTELLIGENCE.</span>
              <span style={{ display: 'block', marginTop: '0.12em' }}>CREATING</span>
              <span style={{ display: 'block', color: '#C4B5FD' }}>EXPERIENCES.</span>
            </h1>
            <p style={{ marginTop: 22, color: '#B9C7DD', fontSize: 'clamp(14px, 1.8vw, 17px)', lineHeight: 1.7, maxWidth: 540 }}>
              Step inside my interactive workspace. Explore the room, click objects, and discover my work in AI, development, and beyond.
            </p>
            <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => handleNav('projects')}>
                Explore My World
                <ArrowIcon />
              </button>
              <button className="btn-ghost" onClick={() => handleNav('about')}>
                About Me
              </button>
            </div>
            {!webglSupported && (
              <p className="mono" style={{ marginTop: 18, fontSize: 12, color: '#F2C98A', lineHeight: 1.6 }}>
                WebGL is unavailable, so the 3D room is in fallback mode. Use the menu to explore all sections.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interaction hint */}
      <AnimatePresence>
        {loaded && !panelOpen && webglSupported && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: prefersReduced ? 0 : 1, duration: 0.5 }}
            className="hide-mobile"
            style={{
              position: 'absolute',
              right: 24,
              bottom: 28,
              pointerEvents: 'none',
              textAlign: 'right',
            }}
          >
            <div className="glass" style={{ padding: '14px 18px', borderRadius: 12, display: 'inline-block' }}>
              <p className="mono" style={{ fontSize: 10, color: '#8ea0bf', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 8 }}>Explore the room</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#C7D5EA' }}>
                <span><span style={{ color: '#6EA8FF' }}>Drag</span> to rotate</span>
                <span><span style={{ color: '#6EA8FF' }}>Scroll</span> to zoom</span>
                <span><span style={{ color: '#6EA8FF' }}>Click</span> glowing objects</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tutorial */}
      <AnimatePresence>
        {loaded && showTutorial && !panelOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="glass-strong"
            style={{
              position: 'absolute',
              top: 86,
              right: 22,
              width: 'min(340px, calc(100vw - 44px))',
              padding: 20,
              borderRadius: 14,
              pointerEvents: 'auto',
              zIndex: 25,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
              <div>
                <p className="label-tag" style={{ marginBottom: 8 }}>Quick guide</p>
                <h3 style={{ margin: 0, fontSize: 18, color: '#EDF2FF', fontWeight: 600 }}>Welcome to NEXUS</h3>
              </div>
              <button className="icon-btn" onClick={dismissTutorial} aria-label="Dismiss tutorial" style={{ width: 32, height: 32 }}>
                <CloseIcon />
              </button>
            </div>
            <ul style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10, color: '#B9C7DD', fontSize: 13, lineHeight: 1.6 }}>
              <li><span style={{ color: '#6EA8FF' }}>Drag</span> the room to look around. Scroll to zoom.</li>
              <li><span style={{ color: '#A78BFA' }}>Click</span> a monitor, hologram, bookshelf, or terminal to open a section.</li>
              <li><span style={{ color: '#7DD3FC' }}>Use the menu</span> anytime — it works on every device.</li>
            </ul>
            <button className="btn-primary" onClick={dismissTutorial} style={{ marginTop: 16, width: '100%', justifyContent: 'center', padding: '12px 18px' }}>
              Got it
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section panel */}
      <AnimatePresence>
        {panelOpen && activeSection !== 'home' && (
          <motion.aside
            key={activeSection}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            role="dialog"
            aria-label={panelTitle[activeSection]}
            aria-modal="false"
            className="glass-strong panel-scroll"
            style={{
              position: 'absolute',
              top: 84,
              right: 20,
              bottom: 20,
              width: 'min(680px, calc(100vw - 40px))',
              borderRadius: 20,
              pointerEvents: 'auto',
              overflowY: 'auto',
              overflowX: 'hidden',
              zIndex: 20,
            }}
          >
            <div style={{ position: 'sticky', top: 0, zIndex: 5, padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, background: 'rgba(12,17,30,0.82)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button className="btn-ghost" onClick={closePanel} style={{ padding: '10px 14px' }}>
                  <BackIcon />
                  Back to room
                </button>
                <span className="mono hide-mobile" style={{ fontSize: 11, color: '#7f8fb0', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {panelTitle[activeSection]}
                </span>
              </div>
              <button className="icon-btn" onClick={closePanel} aria-label="Close panel">
                <CloseIcon />
              </button>
            </div>

            <div style={{ padding: '28px 24px 36px' }}>
              {activeSection === 'about' && <AboutSection onNavigate={handleNav} />}
              {activeSection === 'projects' && <ProjectsSection />}
              {activeSection === 'skills' && <SkillsSection />}
              {activeSection === 'education' && <EducationSection />}
              {activeSection === 'contact' && <ContactSection />}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile bottom quick bar */}
      {loaded && !panelOpen && (
        <div
          className="show-mobile-only"
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            bottom: 14,
            pointerEvents: 'auto',
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            paddingBottom: 2,
          }}
        >
          {NAV_ITEMS.filter((n) => n.id !== 'home').map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className="glass"
              style={{
                padding: '10px 14px',
                borderRadius: 10,
                fontSize: 12,
                color: '#D7E3F8',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  )
}
function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}
function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}
function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}
function SoundOnIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="M15 9a4 4 0 0 1 0 6" /><path d="M19 6a8 8 0 0 1 0 12" />
    </svg>
  )
}
function SoundOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="m16 9 5 5" /><path d="m21 9-5 5" />
    </svg>
  )
}
function FsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  )
}
function ExitFsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3v3a2 2 0 0 1-2 2H3" /><path d="M21 8h-3a2 2 0 0 1-2-2V3" /><path d="M3 16h3a2 2 0 0 1 2 2v3" /><path d="M16 21v-3a2 2 0 0 1 2-2h3" />
    </svg>
  )
}
