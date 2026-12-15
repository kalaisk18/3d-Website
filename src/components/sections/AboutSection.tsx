import { PROFILE } from '../../data/portfolio'
import type { SectionId } from '../../data/portfolio'

export function AboutSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  return (
    <div>
      <p className="label-tag" style={{ marginBottom: 12 }}>01 / About</p>
      <h2 className="section-title" style={{ marginBottom: 18 }}>
        Building with <span className="accent">curiosity</span> & purpose.
      </h2>
      <p style={{ color: '#C5D3E8', fontSize: 16, lineHeight: 1.85, marginBottom: 18 }}>
        {PROFILE.intro}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, margin: '26px 0' }}>
        <InfoCard label="Degree" value={PROFILE.degree} />
        <InfoCard label="College" value={PROFILE.college} />
        <InfoCard label="Focus" value="AI, Software Development & Emerging Tech" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 10 }}>
        {PROFILE.about.map((p, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <span style={{ color: '#6EA8FF', fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, marginTop: 4, flexShrink: 0 }}>0{i + 1}</span>
            <p style={{ color: '#B9C8DD', fontSize: 15, lineHeight: 1.8, margin: 0 }}>{p}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 30, padding: 20, borderRadius: 14, background: 'rgba(110,168,255,0.06)', border: '1px solid rgba(110,168,255,0.14)' }}>
        <p className="mono" style={{ fontSize: 11, color: '#8ea0bf', letterSpacing: '0.12em', marginBottom: 10, textTransform: 'uppercase' }}>Currently exploring</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['Machine Learning', 'Full-Stack Development', 'Human-Centered AI', 'Creative Interfaces'].map((t) => (
            <span key={t} style={{ padding: '8px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 12, color: '#D7E3F8' }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="btn-primary" onClick={() => onNavigate('projects')}>See My Projects</button>
        <button className="btn-ghost" onClick={() => onNavigate('contact')}>Get In Touch</button>
      </div>
    </div>
  )
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: 18, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
      <p className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: '#7f93b2', textTransform: 'uppercase', marginBottom: 8 }}>{label}</p>
      <p style={{ fontSize: 14, color: '#E8EEF9', lineHeight: 1.7, margin: 0 }}>{value}</p>
    </div>
  )
}
