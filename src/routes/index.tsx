import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useCallback } from 'react'

type Comment = { id: number; content: string; createdAt: string }

const texts = {
  cs: { title: 'GTA 6 HUB', news: 'Novinky', trailers: 'Trailery', map: 'Mapa Vice City', fans: 'Fan komentáře', placeholder: 'Napiš svůj komentář...', send: 'Odeslat', countdown: (d: number, h: number, m: number, s: number) => `${d} dní ${h} h ${m} min ${s} s do vydání` },
  sk: { title: 'GTA 6 HUB', news: 'Novinky', trailers: 'Trailery', map: 'Mapa Vice City', fans: 'Fan komentáre', placeholder: 'Napíš svoj komentár...', send: 'Odoslať', countdown: (d: number, h: number, m: number, s: number) => `${d} dní ${h} h ${m} min ${s} s do vydania` },
  pl: { title: 'GTA 6 HUB', news: 'Aktualności', trailers: 'Zwiastuny', map: 'Mapa Vice City', fans: 'Komentarze fanów', placeholder: 'Napisz swój komentarz...', send: 'Wyślij', countdown: (d: number, h: number, m: number, s: number) => `${d} dni ${h} h ${m} min ${s} s do premiery` },
  en: { title: 'GTA 6 HUB', news: 'News', trailers: 'Trailers', map: 'Vice City Map', fans: 'Fan Comments', placeholder: 'Write your comment...', send: 'Send', countdown: (d: number, h: number, m: number, s: number) => `${d} days ${h} h ${m} min ${s} s until release` },
  de: { title: 'GTA 6 HUB', news: 'Neuigkeiten', trailers: 'Trailer', map: 'Vice City Karte', fans: 'Fan Kommentare', placeholder: 'Schreib deinen Kommentar...', send: 'Senden', countdown: (d: number, h: number, m: number, s: number) => `${d} Tage ${h} Std. ${m} Min. ${s} Sek. bis zur Veröffentlichung` },
  ru: { title: 'GTA 6 HUB', news: 'Новости', trailers: 'Трейлеры', map: 'Карта Vice City', fans: 'Комментарии фанатов', placeholder: 'Напишите комментарий...', send: 'Отправить', countdown: (d: number, h: number, m: number, s: number) => `${d} дн. ${h} ч. ${m} мин. ${s} сек. до выхода` },
}

type Lang = keyof typeof texts

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const [lang, setLang] = useState<Lang>('cs')
  const [countdown, setCountdown] = useState('')
  const [commentInput, setCommentInput] = useState('')
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(false)
  const t = texts[lang]

  useEffect(() => {
    const release = new Date('2026-11-19T00:00:00').getTime()
    const tick = () => {
      const diff = release - Date.now()
      if (diff <= 0) { setCountdown('VYDÁNO!'); return }
      const d = Math.floor(diff / 86400000)
      const h = Math.floor((diff % 86400000) / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      setCountdown(t.countdown(d, h, m, s))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [lang, t])

  const fetchComments = useCallback(async () => {
    try {
      const res = await fetch('/api/comments')
      if (res.ok) setComments(await res.json())
    } catch {}
  }, [])

  useEffect(() => { fetchComments() }, [fetchComments])

  const addComment = async () => {
    if (!commentInput.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: commentInput.trim() }),
      })
      if (res.ok) {
        setCommentInput('')
        await fetchComments()
      }
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) addComment()
  }

  return (
    <div style={{ margin: 0, fontFamily: 'Arial,sans-serif', background: '#0a0a0a', color: 'white', overflowX: 'hidden', minHeight: '100vh' }}>

      {/* Hero */}
      <div style={{
        height: '100vh',
        background: "linear-gradient(rgba(0,0,0,.65),rgba(0,0,0,.65)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat",
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 20px',
      }}>
        <div style={{ fontSize: '0.85rem', letterSpacing: '0.3em', color: '#ff2fa0', textTransform: 'uppercase', marginBottom: 16, opacity: 0.9 }}>
          Rockstar Games · 2026
        </div>
        <h1 style={{ fontSize: 'clamp(3rem,10vw,6rem)', margin: '0 0 8px', color: '#ff2fa0', textShadow: '0 0 30px #ff2fa0, 0 0 60px rgba(255,47,160,.4)', fontWeight: 900, letterSpacing: '-0.02em' }}>
          {t.title}
        </h1>
        <div style={{ width: 80, height: 3, background: 'linear-gradient(90deg,transparent,#ff2fa0,transparent)', marginBottom: 28 }} />
        <div style={{ fontSize: 'clamp(0.9rem,2.5vw,1.3rem)', color: 'rgba(255,255,255,0.85)', minHeight: 32, letterSpacing: '0.02em' }}>
          {countdown}
        </div>

        <div style={{ marginTop: 40, display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {(Object.keys(texts) as Lang[]).map(l => (
            <button key={l} onClick={() => setLang(l)} style={{
              padding: '8px 16px', border: lang === l ? '2px solid #ff2fa0' : '2px solid rgba(255,47,160,0.3)',
              borderRadius: 8, background: lang === l ? '#ff2fa0' : 'rgba(255,47,160,0.1)',
              color: 'white', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              transition: 'all 0.2s',
            }}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 60 }}>
          <div style={{ width: 2, height: 50, background: 'linear-gradient(#ff2fa0,transparent)', margin: '0 auto' }} />
        </div>
      </div>

      {/* News */}
      <Section>
        <SectionTitle>{t.news}</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
          {[
            { icon: '🌆', headline: 'Vice City se vrací!', body: 'Ikonické město znovu ožívá s nespočtem detailů, neonů a slunečných pláží.' },
            { icon: '🚗', headline: 'Nové mise, auta & postavy', body: 'Stovky vozidel, hrdinové s hlubokými příběhy a mise plné nečekaných zvratů.' },
            { icon: '🏆', headline: 'Největší GTA všech dob', body: 'Dvakrát větší mapa, next-gen fyzika a online svět bez limitů.' },
          ].map((c) => (
            <Card key={c.headline}>
              <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{c.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 8, color: '#ff2fa0' }}>{c.headline}</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, fontSize: '0.95rem' }}>{c.body}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Trailers */}
      <Section style={{ background: '#0d0d0d' }}>
        <SectionTitle>{t.trailers}</SectionTitle>
        <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 0 40px rgba(255,47,160,.25)' }}>
          <iframe
            src="https://www.youtube.com/embed/QdBZY2fkU-0"
            allowFullScreen
            style={{ width: '100%', height: 'clamp(280px,45vw,520px)', border: 'none', display: 'block' }}
            title="GTA 6 Trailer"
          />
        </div>
      </Section>

      {/* Map */}
      <Section>
        <SectionTitle>{t.map}</SectionTitle>
        <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 0 40px rgba(255,47,160,.2)' }}>
          <img
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80"
            alt="Vice City Map"
            style={{ width: '100%', display: 'block', maxHeight: 500, objectFit: 'cover' }}
          />
        </div>
      </Section>

      {/* Comments */}
      <Section style={{ background: '#0d0d0d' }}>
        <SectionTitle>{t.fans}</SectionTitle>
        <div style={{ maxWidth: 700 }}>
          <textarea
            value={commentInput}
            onChange={e => setCommentInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder={t.placeholder}
            style={{
              width: '100%', height: 110, borderRadius: 12, padding: '14px 16px', marginTop: 8,
              background: '#1a1a1a', border: '1.5px solid rgba(255,47,160,.3)', color: 'white',
              fontSize: '0.95rem', resize: 'vertical', outline: 'none', boxSizing: 'border-box',
              fontFamily: 'Arial,sans-serif',
            }}
          />
          <button
            onClick={addComment}
            disabled={loading || !commentInput.trim()}
            style={{
              marginTop: 10, padding: '10px 24px', background: loading ? '#882060' : '#ff2fa0',
              border: 'none', borderRadius: 10, color: 'white', cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em', transition: 'background 0.2s',
            }}
          >
            {loading ? '...' : t.send}
          </button>

          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {comments.map(c => (
              <div key={c.id} style={{
                background: '#1a1a1a', padding: '12px 16px', borderRadius: 12,
                borderLeft: '3px solid rgba(255,47,160,.5)',
              }}>
                <div style={{ color: 'rgba(255,255,255,0.9)', lineHeight: 1.5 }}>{c.content}</div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem', marginTop: 4 }}>
                  {new Date(c.createdAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <footer style={{ textAlign: 'center', padding: '30px 20px', color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem', borderTop: '1px solid rgba(255,47,160,.1)' }}>
        GTA 6 HUB — Fan site. Not affiliated with Rockstar Games or Take-Two Interactive.
      </footer>

      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        textarea:focus { border-color: #ff2fa0 !important; }
        button:hover:not(:disabled) { opacity: 0.85; }
      `}</style>
    </div>
  )
}

function Section({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ padding: '70px 20px', ...style }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ fontSize: 'clamp(1.5rem,4vw,2.5rem)', marginTop: 0, marginBottom: 36, color: 'white', fontWeight: 800 }}>
      <span style={{ borderBottom: '3px solid #ff2fa0', paddingBottom: 6 }}>{children}</span>
    </h2>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: '#141414', padding: '28px 24px', borderRadius: 20,
      boxShadow: '0 0 20px rgba(255,47,160,.15)', border: '1px solid rgba(255,47,160,.1)',
    }}>
      {children}
    </div>
  )
}
