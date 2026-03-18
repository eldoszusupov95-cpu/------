import { useState, useRef, useEffect } from 'react'
import { TARIFFS, PARKS } from '../data/constants.js'

export default function AiPage({ user, go }) {
  const [msgs, setMsgs] = useState([
    { role: 'ai', text: 'Саламатсызбы! 🚕 Мен ТаксоПарктын AI диспетчерімин.\n\nТакси, тарифтер, таксопарктар же Бишкектеги маршруттар жөнүндө суроо бериңиз!' }
  ])
  const [input, setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])
  const [error, setError]   = useState('')
  const bottomRef = useRef(null)
  const inputRef  = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, loading])

  const systemPrompt = () =>
    `Сен ТаксоПарк Бишкек компаниясынын AI диспетчерисиң. Кыргызча жооп бер. Кыска, достук жана пайдалуу.

Таксопарктар: ${PARKS.map(p => `${p.name} (⭐${p.rating}, ${p.free} бош машина, ${p.city})`).join('; ')}

Тарифтер:
- Эконом 🚗: ${TARIFFS[0].base}с + ${TARIFFS[0].per}с/км (${TARIFFS[0].models.slice(0,2).join(', ')})
- Комфорт 🚙: ${TARIFFS[1].base}с + ${TARIFFS[1].per}с/км (${TARIFFS[1].models.slice(0,2).join(', ')})
- Бизнес 🚘: ${TARIFFS[2].base}с + ${TARIFFS[2].per}с/км (${TARIFFS[2].models.slice(0,2).join(', ')})

Болжолдуу баалар:
- Аэропорт: Эконом ~530с, Комфорт ~870с, Бизнес ~1560с
- Дордой: Эконом ~355с, Комфорт ~590с
- Бишкек ичинде: 120–400с

Колдонуучу: ${user.name || 'Мейман'}, Жолоолор: ${user.totalTrips}, Жумшалган: ${user.totalSpent}с`

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    setError('')

    const newHistory = [...history, { role: 'user', content: text }]
    setHistory(newHistory)
    setMsgs(m => [...m, { role: 'user', text }])
    setLoading(true)

    try {
      // Vercel serverless route — CORS жок
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory,
          system: systemPrompt(),
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`)
      }

      const reply = data.reply || 'Кечирим, жооп жок.'
      setHistory(h => [...h, { role: 'assistant', content: reply }].slice(-20))
      setMsgs(m => [...m, { role: 'ai', text: reply }])

    } catch (err) {
      const msg = err.message?.includes('API key')
        ? '⚠️ API ачкыч орнотулган эмес. Vercel Dashboard → Settings → Environment Variables → ANTHROPIC_API_KEY кошуңуз.'
        : '⚠️ Ката: ' + err.message
      setError(msg)
      setMsgs(m => [...m, { role: 'ai', text: msg }])
    } finally {
      setLoading(false)
    }
  }

  const qa = (q) => {
    setInput(q)
    setTimeout(() => send(), 50)
  }

  const QUICK = [
    { label: '🚗 Бош машина?',     q: 'Бош машиналар канча?' },
    { label: '✈️ Аэропорт?',       q: 'Аэропортко такси канча турат?' },
    { label: '💰 Арзан тариф?',    q: 'Эң арзан тариф кайсы?' },
    { label: '🎁 Акция барбы?',    q: 'Бүгүн кандай акциялар бар?' },
    { label: '🏢 Таксопарктар?',   q: 'Бишкекте кандай таксопарктар бар?' },
    { label: '📍 Кайда жакын?',    q: 'Менин жаныма жакын такси кайсы?' },
  ]

  const MsgBubble = ({ m, i }) => (
    <div key={i} style={{
      maxWidth: '88%', padding: '10px 14px', borderRadius: 16,
      fontSize: 13, lineHeight: 1.7,
      animation: 'fadeUp .2s ease',
      ...(m.role === 'user'
        ? { background: 'var(--b)', color: '#fff', alignSelf: 'flex-end', borderBottomRightRadius: 4 }
        : { background: '#fff', border: '1.5px solid var(--brd)', color: 'var(--t1)', alignSelf: 'flex-start', borderBottomLeftRadius: 4, boxShadow: 'var(--sh)' })
    }}
      dangerouslySetInnerHTML={{
        __html: m.text
          .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
          .replace(/\n/g, '<br/>')
      }}
    />
  )

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--bg)', display: 'flex', flexDirection: 'column', zIndex: 10 }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(155deg,#09091a,#141826)', padding: '14px 16px', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 80% 50%,rgba(67,97,238,.15),transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
          <button onClick={() => go('home')} style={{ background: 'rgba(255,255,255,.1)', border: 'none', width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: 'pointer', fontSize: 16, color: '#fff', flexShrink: 0 }}>←</button>
          <div style={{ width: 42, height: 42, borderRadius: 13, background: 'linear-gradient(135deg,#4361ee,#7c3aed)', display: 'grid', placeItems: 'center', fontSize: 22, flexShrink: 0, boxShadow: '0 4px 16px rgba(67,97,238,.4)' }}>🤖</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>AI Диспетчер</div>
            <div style={{ fontSize: 10, color: 'rgba(27,196,125,.9)', display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#1bc47d', animation: 'blink 2s infinite' }} />
              Claude Sonnet · Онлайн
            </div>
          </div>
        </div>
      </div>

      {/* Quick buttons */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none', padding: '8px 12px', borderBottom: '1px solid var(--brd)', background: '#fff', flexShrink: 0 }}>
        {QUICK.map(({ label, q }) => (
          <button key={label}
            onClick={() => { setInput(q); setTimeout(send, 80) }}
            style={{ flexShrink: 0, fontSize: 11, padding: '6px 12px', borderRadius: 20, border: '1.5px solid var(--brd)', background: 'transparent', color: 'var(--t2)', cursor: 'pointer', fontFamily: "'Outfit',sans-serif", whiteSpace: 'nowrap', transition: '.15s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--y)'; e.currentTarget.style.color = 'var(--yd)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--brd)'; e.currentTarget.style.color = 'var(--t2)' }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: 10, background: '#f5f6fb' }}>
        {msgs.map((m, i) => <MsgBubble key={i} m={m} i={i} />)}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '10px 14px', background: '#fff', border: '1.5px solid var(--brd)', borderRadius: 16, borderBottomLeftRadius: 4, alignSelf: 'flex-start', boxShadow: 'var(--sh)' }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--t3)', animation: `dotPulse 1.2s ${i * .2}s infinite` }} />
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <div style={{
        padding: '10px 12px',
        paddingBottom: 'calc(10px + env(safe-area-inset-bottom,0px) + 64px)',
        borderTop: '1px solid var(--brd)',
        background: '#fff',
        display: 'flex', gap: 8, flexShrink: 0,
      }}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
          placeholder="Суроо жазыңыз..."
          rows={1}
          style={{
            flex: 1, background: '#f5f6fb', border: '1.5px solid var(--brd)',
            borderRadius: 12, padding: '10px 13px', fontSize: 13,
            color: 'var(--t1)', fontFamily: "'Outfit',sans-serif",
            outline: 'none', resize: 'none', minHeight: 42, maxHeight: 110, lineHeight: 1.5,
            transition: 'border-color .15s',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--b)'}
          onBlur={e => e.target.style.borderColor = 'var(--brd)'}
        />
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          style={{
            width: 42, height: 42, borderRadius: 12,
            background: loading || !input.trim() ? 'var(--brd)' : 'var(--b)',
            border: 'none', cursor: loading || !input.trim() ? 'default' : 'pointer',
            display: 'grid', placeItems: 'center', flexShrink: 0, alignSelf: 'flex-end',
            transition: 'background .2s',
          }}
        >
          {loading
            ? <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,.3)', borderTopColor: '#fff', animation: 'spin 1s linear infinite' }} />
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
          }
        </button>
      </div>
    </div>
  )
}
