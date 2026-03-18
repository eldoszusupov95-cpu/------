import { useEffect, useRef, useState } from 'react'
import { TARIFFS, USER_LOC, calcDist } from '../data/constants.js'

export default function TariffPage({ order, setOrder, go }) {
  const mapRef  = useRef(null)
  const mapInst = useRef(null)
  const [sel, setSel] = useState(order.tariff || 'co')

  const km    = calcDist(order.fromCoords, order.toCoords)
  const getPrice = (id) => { const t = TARIFFS.find(x => x.id === id); return t ? t.base + Math.round(km) * t.per : 0 }

  useEffect(() => {
    const tryInit = () => {
      const L = window.L
      if (!L || !mapRef.current || mapInst.current) return
      const f  = order.fromCoords || USER_LOC
      const to = order.toCoords   || { lat: USER_LOC.lat + .022, lng: USER_LOC.lng + .025 }

      const map = L.map(mapRef.current, {
        center: [(f.lat + to.lat) / 2, (f.lng + to.lng) / 2],
        zoom: 13, zoomControl: false, attributionControl: false,
        dragging: false, scrollWheelZoom: false,
      })
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map)
      mapInst.current = map

      const pinFrom = `<div style="width:40px;height:40px;border-radius:50%;background:rgba(67,97,238,.14);border:2px solid rgba(67,97,238,.4);display:grid;place-items:center"><div style="width:14px;height:14px;border-radius:50%;background:#4361ee;border:2.5px solid #fff;box-shadow:0 2px 10px rgba(67,97,238,.6)"></div></div>`
      const pinTo   = `<div style="display:flex;flex-direction:column;align-items:center"><div style="width:28px;height:28px;border-radius:50%;background:#FFD000;border:3px solid #fff;box-shadow:0 3px 12px rgba(255,208,0,.5);display:grid;place-items:center;font-size:14px">📍</div><div style="width:3px;height:10px;background:#FFD000;border-radius:0 0 3px 3px"></div></div>`

      L.marker([f.lat,  f.lng],  { icon: L.divIcon({ html: pinFrom, className: '', iconSize: [40,40], iconAnchor: [20,20] }) }).addTo(map)
      L.marker([to.lat, to.lng], { icon: L.divIcon({ html: pinTo,   className: '', iconSize: [28,38], iconAnchor: [14,38] }) }).addTo(map)
      L.polyline([[f.lat, f.lng], [to.lat, to.lng]], { color: '#FFD000', weight: 5, opacity: .85, dashArray: '10,7' }).addTo(map)
      map.fitBounds([
        [Math.min(f.lat,to.lat) - .008, Math.min(f.lng,to.lng) - .01],
        [Math.max(f.lat,to.lat) + .008, Math.max(f.lng,to.lng) + .01],
      ])
    }

    if (window.L) tryInit()
    else {
      const t = setInterval(() => { if (window.L) { clearInterval(t); tryInit() } }, 100)
      return () => clearInterval(t)
    }
  }, [])

  const startSearch = () => {
    setOrder(o => ({ ...o, tariff: sel, km }))
    go('search')
  }

  // footer height = 80px price row + 56px button + 12+12 padding + safe area
  const FOOTER_H = 'calc(152px + env(safe-area-inset-bottom, 0px))'
  // bottom nav height
  const NAV_H = 'calc(64px + env(safe-area-inset-bottom, 0px))'

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#fff', display: 'flex', flexDirection: 'column' }}>

      {/* Back button */}
      <div style={{ padding: '10px 14px 0', flexShrink: 0 }}>
        <button onClick={() => go('address')} style={{ display:'flex', alignItems:'center', gap:5, background:'transparent', border:'none', color:'var(--t2)', fontSize:13, cursor:'pointer', fontFamily:"'Outfit',sans-serif", padding:0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          Артка
        </button>
      </div>

      {/* Mini map */}
      <div style={{ height: 170, position: 'relative', flexShrink: 0, margin: '8px 14px 0', borderRadius: 16, overflow: 'hidden', border: '1.5px solid var(--brd)' }}>
        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top,rgba(255,255,255,.95) 30%,transparent)', padding: '16px 12px 8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
            <span style={{ color: 'var(--t2)', flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{order.from || 'Учурдагы жер'}</span>
            <span style={{ color: 'var(--t3)', flexShrink: 0 }}>→</span>
            <span style={{ color: 'var(--t1)', fontWeight: 700, flex: 1, textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{order.to || '—'}</span>
          </div>
          <div style={{ fontSize: 10, color: 'var(--t2)', textAlign: 'center', marginTop: 2 }}>~{km} км</div>
        </div>
      </div>

      {/* Tariff list — scroll area, bottom padding accounts for fixed footer + bottom nav */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px', paddingBottom: `calc(160px + env(safe-area-inset-bottom, 0px) + 64px)` }}>
        <div style={{ fontSize: 16, fontWeight: 900, marginBottom: 10, letterSpacing: '-.3px' }}>Тарифти тандаңыз</div>

        {TARIFFS.map(tr => {
          const p  = getPrice(tr.id)
          const on = sel === tr.id
          return (
            <div key={tr.id} onClick={() => setSel(tr.id)} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
              borderRadius: 16, marginBottom: 10, cursor: 'pointer', transition: '.18s',
              position: 'relative', overflow: 'hidden',
              border: `2px solid ${on ? 'var(--y)' : 'var(--brd)'}`,
              background: on ? 'rgba(255,208,0,.04)' : '#fff',
              boxShadow: on ? '0 0 0 1px var(--y)' : 'none',
            }}>
              {/* check circle */}
              <div style={{ position: 'absolute', bottom: 10, left: 10, width: 18, height: 18, borderRadius: '50%', border: `2px solid ${on ? 'var(--y)' : 'var(--brd)'}`, background: on ? 'var(--y)' : 'transparent', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700, color: on ? 'var(--yt)' : 'transparent', transition: '.18s' }}>
                {on ? '✓' : ''}
              </div>

              {tr.popular && (
                <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--y)', fontSize: 8, fontWeight: 800, padding: '3px 10px', borderBottomLeftRadius: 11, color: 'var(--yt)' }}>
                  Популярдуу
                </div>
              )}

              <img src={tr.img} alt={tr.name} loading="lazy" style={{ width: 78, height: 52, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }} />

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '-.2px' }}>{tr.icon} {tr.name}</div>
                <div style={{ fontSize: 10, color: 'var(--t2)', marginTop: 1 }}>{tr.desc}</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 5, flexWrap: 'wrap' }}>
                  {tr.features.map(f => (
                    <span key={f} style={{ fontSize: 9, padding: '2px 7px', borderRadius: 6, background: 'var(--bg)', color: 'var(--t2)', fontWeight: 500, border: '1px solid var(--brd)' }}>{f}</span>
                  ))}
                </div>
              </div>

              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: '-.3px' }}>{p}с</div>
                <div style={{ fontSize: 10, color: 'var(--t2)', marginTop: 2 }}>⏱ {tr.time} мүн</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Fixed footer — sits ABOVE bottom nav */}
      <div style={{
        position: 'fixed',
        bottom: NAV_H,
        left: 0, right: 0,
        padding: '12px 14px 14px',
        background: '#fff',
        borderTop: '1.5px solid var(--brd)',
        boxShadow: '0 -6px 28px rgba(0,0,0,.08)',
        zIndex: 150,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: 'var(--t2)' }}>Болжолдуу баа</span>
          <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-.4px' }}>{getPrice(sel)}с</span>
        </div>
        <button
          onClick={startSearch}
          style={{
            width: '100%', padding: '15px 0', borderRadius: 14,
            background: 'var(--y)', border: 'none',
            color: 'var(--yt)', fontSize: 15, fontWeight: 900,
            cursor: 'pointer', fontFamily: "'Outfit',sans-serif",
            boxShadow: '0 4px 22px rgba(255,208,0,.35)',
            letterSpacing: '-.2px',
          }}>
          🚕 Такси издөө
        </button>
      </div>
    </div>
  )
}
