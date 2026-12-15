import { PROJECTS } from '../../data/portfolio'

export function ProjectsSection() {
  return (
    <div>
      <p className="label-tag" style={{ marginBottom: 12 }}>02 / Projects</p>
      <h2 className="section-title" style={{ marginBottom: 10 }}>
        Things I've <span className="accent">built</span>.
      </h2>
      <p style={{ color: '#AEBBD2', fontSize: 15, lineHeight: 1.8, marginBottom: 26, maxWidth: 560 }}>
        A selection of projects that reflect my interests in AI, machine learning, and building useful, human-friendly applications.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            style={{
              borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.03)',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', height: 180, background: `linear-gradient(135deg, ${project.accent}22, rgba(10,14,24,0.2))`, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
              />
              <div style={{ position: 'absolute', top: 14, left: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: project.accent, background: 'rgba(7,10,18,0.72)', padding: '6px 10px', borderRadius: 999, border: `1px solid ${project.accent}55` }}>
                  PROJECT 0{index + 1}
                </span>
              </div>
            </div>

            <div style={{ padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div>
                  <p style={{ color: project.accent, fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{project.tagline}</p>
                  <h3 style={{ margin: 0, fontSize: 24, color: '#EDF2FF', letterSpacing: '-0.01em' }}>{project.title}</h3>
                </div>
              </div>

              <p style={{ marginTop: 14, color: '#B9C8DD', fontSize: 14, lineHeight: 1.8 }}>
                {project.description}
              </p>

              <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      padding: '7px 10px',
                      fontSize: 11,
                      color: '#D5E2F7',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: 6,
                      fontFamily: "'IBM Plex Mono', monospace",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a
                  className="btn-primary"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  style={{ padding: '12px 18px', fontSize: 13 }}
                >
                  <GitHubIcon />
                  View Code
                </a>
                <a
                  className="btn-ghost"
                  href={project.demo === '#' ? undefined : project.demo}
                  target={project.demo === '#' ? undefined : '_blank'}
                  rel={project.demo === '#' ? undefined : 'noreferrer noopener'}
                  onClick={(e) => { if (project.demo === '#') e.preventDefault() }}
                  aria-disabled={project.demo === '#'}
                  style={{
                    padding: '12px 18px',
                    opacity: project.demo === '#' ? 0.55 : 1,
                    cursor: project.demo === '#' ? 'default' : 'pointer',
                  }}
                  title={project.demo === '#' ? 'Add a live demo link in src/data/portfolio.ts' : 'Open live demo'}
                >
                  <ExternalIcon />
                  {project.demo === '#' ? 'Demo link: add yours' : 'Live Demo'}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mono" style={{ marginTop: 20, fontSize: 11, color: '#7f8fb0', lineHeight: 1.7 }}>
        Tip: Update project links and details in <span style={{ color: '#A9BEDA' }}>src/data/portfolio.ts</span>.
      </p>
    </div>
  )
}

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.03-2.753-.103-.26-.447-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.717 1.028 1.633 1.028 2.753 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.817 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  )
}
function ExternalIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  )
}
