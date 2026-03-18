import { useState, useEffect, useRef } from 'react'
import { PLACES, rnd } from '../data/constants.js'

export default function AddressPage({ order, setOrder, go }) {
  const [fromVal, setFromVal] = useState(order.from || '')
  const [toVal,   setToVal]   = useState(order.to   || '')
  const [active,  setActive]  = useState('to')
  const [results, setResults] = useState(PLACES)
  const toRef = useRef(null)

  useEffect(() => {
    // Quick dest from HomePage
    if (window.__taxoQuickDest) {
      const q = window.__taxoQuickDest
      window.__taxoQuickDest = null
      setFromVal('Учурдагы жер')
      setToVal(q.name)
      setOrder(o => ({
        ...o,
        from: 'Учурдагы жер', fromCoords: { lat: 42.8726, lng: 74.5924 },
        to: q.name, toCoords: { lat: q.lat, lng: q.lng },
      }))
      setTimeout(() => go('tariff'), 100)
      return
    }
    toRef.current?.focus()
  }, [])

  const search = (q, field) => {
    setActive(field)
    const ql = q.toLowerCase()
    setResults(q ? PLACES.filter(p => p.name.toLowerCase().includes(ql) || p.addr.toLowerCase().includes(ql)) : PLACES)
  }

  const pick = (place) => {
    const isFrom = active === 'from'
    if (isFrom) {
      setFromVal(place.name)
      setOrder(o => ({ ...o, from: place.name, fromCoords: { lat: place.lat, lng: place.lng } }))
      const newTo = toVal || order.to
      if (newTo) go('tariff')
      else { setActive('to'); setResults(PLACES); toRef.current?.focus() }
    } else {
      setToVal(place.name)
      setOrder(o => ({ ...o, to: place.name, toCoords: { lat: place.lat, lng: place.lng } }))
      const newFrom = fromVal || order.from
      if (newFrom) go('tariff')
      else {
        setFromVal('Учурдагы жер')
        setOrder(o2 => ({ ...o2, from: 'Учурдагы жер', fromCoords: { lat: 42.8726, lng: 74.5924 } }))
        go('tariff')
      }
    }
  }

  const fieldSt = (on) => ({
    display:'flex', alignItems:'center', gap:9, padding:'11px 12px',
    background: on ? '#fff' : 'var(--bg)', borderRadius:13,
    border: `1.5px solid ${on ? 'var(--y)' : 'transparent'}`,
    boxShadow: on ? '0 0 0 3px rgba(255,208,0,.12)' : 'none', transition:'.15s',
  })

  return (
    <div style={{ position:'fixed', inset:0, background:'#fff', display:'flex', flexDirection:'column', zIndex:50 }}>
      {/* Top */}
      <div style={{ padding:'10px 13px', borderBottom:'1px solid var(--brd)', flexShrink:0 }}>
        <button onClick={() => go('home')} style={{ display:'flex', alignItems:'center', gap:5, background:'transparent', border:'none', color:'var(--t2)', fontSize:13, cursor:'pointer', marginBottom:10, fontFamily:"'Outfit',sans-serif" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          Артка
        </button>
        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          <div style={fieldSt(active==='from')} onClick={() => { setActive('from'); search(fromVal,'from') }}>
            <div style={{ width:10, height:10, borderRadius:'50%', background:'var(--g)', flexShrink:0 }}/>
            <input style={{ flex:1, background:'transparent', border:'none', outline:'none', fontSize:14, color:'var(--t1)', fontFamily:"'Outfit',sans-serif", fontWeight:500 }}
              placeholder="Каяктан кетесиз?" value={fromVal}
              onChange={e => { setFromVal(e.target.value); search(e.target.value,'from') }}
              autoComplete="off"
            />
            {fromVal && <button onClick={e => { e.stopPropagation(); setFromVal(''); setResults(PLACES) }} style={{ width:22, height:22, borderRadius:'50%', background:'var(--brd)', border:'none', cursor:'pointer', display:'grid', placeItems:'center', fontSize:11, color:'var(--t2)' }}>✕</button>}
          </div>
          <div style={{ marginLeft:4 }}><div style={{ width:1, height:8, background:'var(--brd)' }}/></div>
          <div style={fieldSt(active==='to')} onClick={() => { setActive('to'); search(toVal,'to') }}>
            <div style={{ width:10, height:10, borderRadius:'50%', background:'var(--y)', flexShrink:0 }}/>
            <input ref={toRef} style={{ flex:1, background:'transparent', border:'none', outline:'none', fontSize:14, color:'var(--t1)', fontFamily:"'Outfit',sans-serif", fontWeight:500 }}
              placeholder="Кайда барасыз?" value={toVal}
              onChange={e => { setToVal(e.target.value); search(e.target.value,'to') }}
              autoComplete="off"
            />
            {toVal && <button onClick={e => { e.stopPropagation(); setToVal(''); setResults(PLACES) }} style={{ width:22, height:22, borderRadius:'50%', background:'var(--brd)', border:'none', cursor:'pointer', display:'grid', placeItems:'center', fontSize:11, color:'var(--t2)' }}>✕</button>}
          </div>
        </div>
      </div>

      {/* Results */}
      <div style={{ flex:1, overflowY:'auto' }}>
        <div style={{ padding:'10px 14px 3px', fontSize:10, fontWeight:600, color:'var(--t2)', textTransform:'uppercase', letterSpacing:'.7px' }}>
          {(active==='from' ? fromVal : toVal) ? 'Издөө натыйжалары' : 'Популярдуу жерлер'}
        </div>
        {results.map((p, i) => (
          <div key={i} onClick={() => pick(p)}
            style={{ display:'flex', alignItems:'center', gap:10, padding:'11px 14px', cursor:'pointer', borderBottom:'1px solid rgba(226,229,240,.6)', transition:'.15s' }}
            onMouseEnter={e => e.currentTarget.style.background='var(--bg)'}
            onMouseLeave={e => e.currentTarget.style.background='transparent'}
          >
            <div style={{ width:36, height:36, borderRadius:10, background:'var(--bg)', display:'grid', placeItems:'center', fontSize:16, flexShrink:0, border:'1px solid var(--brd)' }}>{p.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600 }}>{p.name}</div>
              <div style={{ fontSize:10, color:'var(--t2)', marginTop:1 }}>{p.addr}</div>
            </div>
            <div style={{ fontSize:11, color:'var(--t3)', fontFamily:"'JetBrains Mono',monospace" }}>{rnd(1,18)} км</div>
          </div>
        ))}
      </div>
    </div>
  )
}
