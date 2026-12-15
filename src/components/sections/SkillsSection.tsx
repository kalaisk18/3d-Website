import { SKILLS } from '../../data/portfolio'
import type { Skill } from '../../data/portfolio'

const categories: Skill['category'][] = ['Languages', 'Web & App', 'AI & Data', 'Tools']

export function SkillsSection() {
  return (
    <div>
      <p className="label-tag" style={{ marginBottom: 12 }}>03 / Skills</p>
      <h2 className="section-title" style={{ marginBottom: 10 }}>
        My <span className="accent">toolkit</span>.
      </h2>
      <p style={{ color: '#AEBBD2', fontSize: 15, lineHeight: 1.8, marginBottom: 26, maxWidth: 560 }}>
        Technologies I work with and keep learning. I focus on building strong fundamentals and applying them through real projects.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        {categories.map((cat) => {
          const items = SKILLS.filter((s) => s.category === cat)
          return (
            <div key={cat}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 14, color: '#E8EEF9', fontWeight: 600, letterSpacing: '0.02em' }}>{cat}</h3>
                <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
                {items.map((skill) => (
                  <div
                    key={skill.name}
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      transition: 'transform 180ms ease, border-color 180ms ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)'
                      e.currentTarget.style.borderColor = skill.color + '66'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 3,
                          background: skill.color,
                          boxShadow: `0 0 14px ${skill.color}88`,
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: 15, fontWeight: 600, color: '#EDF2FF' }}>{skill.name}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 12, lineHeight: 1.7, color: '#9AAAC2' }}>{skill.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <p className="mono" style={{ marginTop: 22, fontSize: 11, color: '#7f8fb0', lineHeight: 1.7 }}>
        This list is editable in <span style={{ color: '#A9BEDA' }}>src/data/portfolio.ts</span>. No fake proficiency percentages.
      </p>
    </div>
  )
}
