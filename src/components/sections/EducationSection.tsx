import { EDUCATION } from '../../data/portfolio'

export function EducationSection() {
  return (
    <div>
      <p className="label-tag" style={{ marginBottom: 12 }}>04 / Education</p>
      <h2 className="section-title" style={{ marginBottom: 10 }}>
        Learning <span className="accent">journey</span>.
      </h2>
      <p style={{ color: '#AEBBD2', fontSize: 15, lineHeight: 1.8, marginBottom: 26, maxWidth: 560 }}>
        My academic foundation in AI and Data Science, supported by continuous hands-on learning.
      </p>

      <div style={{ padding: 24, borderRadius: 16, background: 'linear-gradient(135deg, rgba(110,168,255,0.10), rgba(167,139,250,0.06))', border: '1px solid rgba(110,168,255,0.18)', marginBottom: 26 }}>
        <p className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: '#8CB9FF', textTransform: 'uppercase', marginBottom: 10 }}>Degree</p>
        <h3 style={{ margin: 0, fontSize: 24, color: '#EDF2FF', lineHeight: 1.3 }}>{EDUCATION.degree}</h3>
        <p style={{ marginTop: 10, color: '#C5D3E8', fontSize: 15, lineHeight: 1.7 }}>{EDUCATION.college}</p>
        <p className="mono" style={{ marginTop: 12, fontSize: 12, color: '#9AAAC2' }}>{EDUCATION.period}</p>
      </div>

      <div style={{ marginBottom: 28 }}>
        <h3 style={{ margin: '0 0 14px', fontSize: 15, color: '#E8EEF9' }}>Relevant Coursework</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {EDUCATION.coursework.map((c) => (
            <span key={c} style={{ padding: '9px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 13, color: '#D4E1F5' }}>
              {c}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ margin: '0 0 16px', fontSize: 15, color: '#E8EEF9' }}>Timeline</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {EDUCATION.timeline.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, paddingBottom: i === EDUCATION.timeline.length - 1 ? 0 : 22 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 20, flexShrink: 0 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: i === 0 ? '#6EA8FF' : 'rgba(110,168,255,0.35)', boxShadow: i === 0 ? '0 0 0 4px rgba(110,168,255,0.12)' : 'none', marginTop: 5 }} />
                {i < EDUCATION.timeline.length - 1 && <span style={{ width: 1, flex: 1, background: 'rgba(110,168,255,0.2)', marginTop: 6 }} />}
              </div>
              <div style={{ paddingBottom: 4 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <h4 style={{ margin: 0, fontSize: 15, color: '#EDF2FF', fontWeight: 600 }}>{item.title}</h4>
                  <span className="mono" style={{ fontSize: 10, color: '#7f93b2', letterSpacing: '0.08em' }}>{item.time}</span>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: '#8CB9FF' }}>{item.place}</p>
                <p style={{ margin: '8px 0 0', fontSize: 14, color: '#AEBBD2', lineHeight: 1.75 }}>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
