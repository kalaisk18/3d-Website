import { useState } from 'react'
import type { FormEvent } from 'react'
import { PROFILE } from '../../data/portfolio'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error')
      return
    }
    // No backend configured: open a mailto with prefilled content.
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  return (
    <div>
      <p className="label-tag" style={{ marginBottom: 12 }}>05 / Contact</p>
      <h2 className="section-title" style={{ marginBottom: 10 }}>
        Let's <span className="accent">connect</span>.
      </h2>
      <p style={{ color: '#AEBBD2', fontSize: 15, lineHeight: 1.8, marginBottom: 26, maxWidth: 560 }}>
        Have an opportunity, collaboration, or just want to say hi? My inbox is open.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 24 }}>
        <ContactCard
          label="Email"
          value={PROFILE.email}
          href={`mailto:${PROFILE.email}`}
          icon={<MailIcon />}
        />
        <ContactCard
          label="GitHub"
          value="github.com/your-username"
          href={PROFILE.github}
          icon={<GitHubIcon />}
        />
        <ContactCard
          label="LinkedIn"
          value="linkedin.com/in/your-username"
          href={PROFILE.linkedin}
          icon={<LinkedInIcon />}
        />
      </div>

      <div style={{ padding: 24, borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#34D399', boxShadow: '0 0 10px rgba(52,211,153,0.8)' }} />
          <p className="mono" style={{ fontSize: 11, color: '#9AE6C8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Holographic terminal / message</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <label style={{ display: 'block' }}>
            <span style={{ display: 'block', fontSize: 13, color: '#C9D7EA', marginBottom: 8 }}>Name</span>
            <input className="input-field" type="text" name="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <label style={{ display: 'block' }}>
            <span style={{ display: 'block', fontSize: 13, color: '#C9D7EA', marginBottom: 8 }}>Email</span>
            <input className="input-field" type="email" name="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </label>
          <label style={{ display: 'block' }}>
            <span style={{ display: 'block', fontSize: 13, color: '#C9D7EA', marginBottom: 8 }}>Message</span>
            <textarea className="input-field" name="message" placeholder="Tell me about your idea..." value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>

          {status === 'error' && (
            <p style={{ color: '#FCA5A5', fontSize: 13, margin: 0 }}>Please fill in all fields.</p>
          )}
          {status === 'sent' && (
            <p style={{ color: '#86EFAC', fontSize: 13, margin: 0, lineHeight: 1.7 }}>
              Your email client should open with the message prefilled. If it didn't, email me directly at <a href={`mailto:${PROFILE.email}`} style={{ color: '#9EDDFF', textDecoration: 'underline' }}>{PROFILE.email}</a>.
            </p>
          )}

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginTop: 4 }}>
            <button type="submit" className="btn-primary">
              Send Message
              <SendIcon />
            </button>
            <span className="mono" style={{ fontSize: 11, color: '#7f8fb0' }}>Opens your mail app (no backend needed).</span>
          </div>
        </form>
      </div>

      <p className="mono" style={{ marginTop: 18, fontSize: 11, color: '#7f8fb0', lineHeight: 1.7 }}>
        Update your real contact details in <span style={{ color: '#A9BEDA' }}>src/data/portfolio.ts</span>.
      </p>
    </div>
  )
}

function ContactCard({ label, value, href, icon }: { label: string; value: string; href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
      style={{
        display: 'flex',
        gap: 14,
        padding: 16,
        borderRadius: 12,
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        textDecoration: 'none',
        alignItems: 'flex-start',
        transition: 'border-color 180ms ease, transform 180ms ease',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(110,168,255,0.35)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <span style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(110,168,255,0.1)', border: '1px solid rgba(110,168,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8CB9FF', flexShrink: 0 }}>
        {icon}
      </span>
      <div style={{ minWidth: 0 }}>
        <p className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: '#7f93b2', textTransform: 'uppercase', marginBottom: 6 }}>{label}</p>
        <p style={{ fontSize: 13, color: '#DCE8F8', margin: 0, wordBreak: 'break-word', lineHeight: 1.5 }}>{value}</p>
      </div>
    </a>
  )
}

function MailIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16v16H4z" fill="none" stroke="none"/><path d="M4 6h16v12H4z"/><path d="m22 6-10 7L2 6"/></svg>)
}
function GitHubIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.03-2.753-.103-.26-.447-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.717 1.028 1.633 1.028 2.753 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.817 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z"/></svg>)
}
function LinkedInIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>)
}
function SendIcon() {
  return (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>)
}
