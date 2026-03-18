import { useEffect, useRef, useState } from 'react'
import { TARIFFS, USER_LOC, rnd } from '../data/constants.js'

export default function HomePage({ user, go }) {
  const mapRef   = useRef(null)
  const mapInst  = useRef(null)
  const carData  = useRef([])
  const driftRef = useRef(null)
  const [promo, setPromo] = useState(!sessionStorage.getItem('taxo_promo_closed'))

  const QUICK = [
    { icon:'✈️', label:'Аэропорт', name:'Аэропорт «Манас»', lat:42.8474, lng:74.4776 },
    { icon:'🛒', label:'Ош базар', name:'Ош базары',         lat:42.8683, lng:74.5788 },
    { icon:'🏬', label:'ЦУМ',      name:'ЦУМ Бишкек',        lat:42.8703, lng:74.5952 },
    { icon:'🏪', label:'Дордой',   name:'Дордой базары',     lat:42.9000, lng:74.6200 },
    { icon:'🎓', label:'АУЦА',     name:'АУЦА',              lat:42.8600, lng:74.5900 },
    { icon:'🏢', label:'Хан-Тенир',name:'Хан-Тенир СМ',      lat:42.8750, lng:74.6050 },
  ]

  useEffect(() => {
    const tryInit = () => {
      const L = window.L
      if (!L || !mapRef.current) return false

      if (mapInst.current) {
        setTimeout(() => mapInst.current.invalidateSize(), 150)
        return true
      }

      const map = L.map(mapRef.current, {
        center: [USER_LOC.lat, USER_LOC.lng],
        zoom: 14,
        zoomControl: false,
        attributionControl: false,
        preferCanvas: true,
      })

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        crossOrigin: true,
      }).addTo(map)

      mapInst.current = map

      // User pin
      const userHtml = `<div style="width:40px;height:40px;border-radius:50%;background:rgba(67,97,238,.14);border:2px solid rgba(67,97,238,.4);display:grid;place-items:center"><div style="width:14px;height:14px;border-radius:50%;background:#4361ee;border:2.5px solid #fff;box-shadow:0 2px 10px rgba(67,97,238,.6)"></div></div>`
      L.marker([USER_LOC.lat, USER_LOC.lng], {
        icon: L.divIcon({ html: userHtml, className: '', iconSize: [40, 40], iconAnchor: [20, 20] })
      }).addTo(map)

      // Taxi cars
      TARIFFS.forEach(tr => {
        for (let i = 0; i < rnd(3, 5); i++) {
          const la  = USER_LOC.lat + (Math.random() - .5) * .045
          const lng = USER_LOC.lng + (Math.random() - .5) * .055
          const bc  = tr.id === 'bz' ? '#7c3aed' : tr.id === 'co' ? '#FFD000' : '#1bc47d'
          const html = `<div style="display:flex;flex-direction:column;align-items:center"><div style="width:36px;height:36px;border-radius:50%;border:3px solid ${bc};background:#fff;box-shadow:0 3px 14px rgba(0,0,0,.22);overflow:hidden"><img src="${tr.img}" style="width:100%;height:100%;object-fit:cover" loading="lazy"/></div></div>`
          const mk = L.marker([la, lng], {
            icon: L.divIcon({ html, className: '', iconSize: [36, 36], iconAnchor: [18, 18] })
          }).addTo(map)
          mk.bindPopup(`<div style="font-size:13px;font-weight:800;margin-bottom:4px">${tr.icon} ${tr.name}</div><div style="font-size:10px;color:#616788;margin-bottom:10px">Бош · ${rnd(2,6)} мүнөт</div><button onclick="window.__taxoGoAddr()" style="width:100%;padding:8px;border-radius:10px;background:#FFD000;border:none;color:#0a0b10;font-size:11px;font-weight:800;cursor:pointer;font-family:'Outfit',sans-serif">Заказ кыл</button>`)
          carData.current.push({ mk, lat: la, lng })
        }
      })

      window.__taxoGoAddr = () => { map.closePopup(); go('address') }

      // Drift animation
      driftRef.current = setInterval(() => {
        carData.current.forEach(c => {
          c.lat += (Math.random() - .5) * .0014
          c.lng += (Math.random() - .5) * .0018
          c.mk.setLatLng([c.lat, c.lng])
        })
      }, 2500)

      return true
    }

    if (!tryInit()) {
      const t = setInterval(() => { if (tryInit()) clearInterval(t) }, 120)
      return () => { clearInterval(t); clearInterval(driftRef.current) }
    }
    return () => clearInterval(driftRef.current)
  }, [])

  const goQuick = (q) => {
    window.__taxoQuickDest = q
    go('address')
  }

  const closePromo = () => {
    setPromo(false)
    sessionStorage.setItem('taxo_promo_closed', '1')
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#dde0ea', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

        {/* Map container */}
        <div ref={mapRef} style={{ position: 'absolute', inset: 0 }} />

        {/* Header */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50, padding: '10px 12px 0', background: 'linear-gradient(to bottom,rgba(240,242,248,.97) 55%,transparent)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div onClick={() => go('profile')} style={{ width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0, border: '2.5px solid #fff', boxShadow: 'var(--sh)', cursor: 'pointer', overflow: 'hidden', background: 'linear-gradient(135deg,#FFD000,#ff8c00)' }}>
              {user.photo
                ? <img src={user.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                : <span style={{ color: '#0a0b10', fontWeight: 700, fontSize: 15 }}>{user.name?.[0] || '?'}</span>}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Саламатсызбы, {user.name}! 👋</div>
              <div style={{ fontSize: 10, color: 'var(--t2)', marginTop: 1 }}>📍 Бишкек, Кыргызстан</div>
            </div>
            <button onClick={() => go('ai')} style={{ width: 38, height: 38, borderRadius: '50%', background: '#fff', display: 'grid', placeItems: 'center', boxShadow: 'var(--sh)', border: 'none', cursor: 'pointer', fontSize: 17 }}>🤖</button>
          </div>
        </div>

        {/* Where-to card */}
        <div style={{ position: 'absolute', bottom: 'calc(var(--nav) + 10px)', left: 10, right: 10, zIndex: 50, background: '#fff', borderRadius: 22, padding: '14px 15px', boxShadow: 'var(--shl)' }}>
          {promo && (
            <div style={{ background: 'linear-gradient(135deg,#4361ee,#7c3aed)', borderRadius: 14, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 9, marginBottom: 12 }}>
              <span style={{ fontSize: 18 }}>🎁</span>
              <span style={{ flex: 1, fontSize: 11, color: '#fff', fontWeight: 500 }}>Биринчи заказ <b>20% арзан!</b> Код: TAXO20</span>
              <button onClick={closePromo} style={{ background: 'rgba(255,255,255,.18)', border: 'none', color: '#fff', width: 24, height: 24, borderRadius: '50%', cursor: 'pointer', fontSize: 13, display: 'grid', placeItems: 'center' }}>✕</button>
            </div>
          )}

          <div onClick={() => go('address')} style={{ display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer' }}>
            <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--y)', display: 'grid', placeItems: 'center', flexShrink: 0, boxShadow: '0 4px 14px rgba(255,208,0,.35)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(7,8,15,.85)" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-.2px' }}>Кайда барасыз?</div>
              <div style={{ fontSize: 11, color: 'var(--t2)', marginTop: 1 }}>Дарек же жер жазыңыз</div>
            </div>
            <div style={{ fontSize: 22, color: 'var(--t3)' }}>›</div>
          </div>

          <div style={{ height: 1, background: 'var(--brd)', margin: '11px 0' }} />

          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {QUICK.map(q => (
              <div key={q.name} onClick={() => goQuick(q)} style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 5, padding: '7px 12px', background: 'var(--bg)', borderRadius: 20, cursor: 'pointer', border: '1.5px solid var(--brd)' }}>
                <span style={{ fontSize: 13 }}>{q.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap' }}>{q.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
