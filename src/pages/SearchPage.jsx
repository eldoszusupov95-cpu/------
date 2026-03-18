import { useEffect, useRef } from 'react'
import { TARIFFS, DRIVER_PHOTOS, DRIVER_NAMES, rnd, pick } from '../data/constants.js'

export default function SearchPage({ order, setOrder, setUser, go, showToast }) {
  const timerRef = useRef(null)

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      driverFound()
    }, rnd(3500, 6000))
    return () => clearTimeout(timerRef.current)
  }, [])

  const driverFound = () => {
    const tr = TARIFFS.find(x => x.id === order.tariff) || TARIFFS[1]
    const km = order.km || rnd(5, 15)
    const price = tr.base + Math.round(km) * tr.per
    const driver = {
      name:   pick(DRIVER_NAMES),
      photo:  pick(DRIVER_PHOTOS),
      rating: (4 + Math.random() * .95).toFixed(1),
      reviews: rnd(80, 600),
      model:  pick(tr.models),
      color:  pick(tr.colors),
      plate:  `${pick(['A','B','C'])} ${rnd(100,999)} ${pick(['AA','BB','KG'])}`,
      img:    tr.img,
      eta:    rnd(2, 7),
      price,
    }
    setOrder(o => ({ ...o, driver, price }))
    setUser(u => ({ ...u, totalTrips: u.totalTrips+1, totalSpent: u.totalSpent+price }))
    go('driver')
    showToast('🎉', 'Жүргүзүүчү табылды!')
  }

  const cancel = () => {
    clearTimeout(timerRef.current)
    go('home')
  }

  const dotStyle = (delay) => ({
    width:6, height:6, borderRadius:'50%',
    background: delay===0?'rgba(255,208,0,.35)':delay===1?'rgba(255,208,0,.6)':'var(--y)',
    animation:`dotPulse 1.4s ${delay*.2}s infinite`,
  })

  return (
    <div style={{ position:'fixed', inset:0, background:'linear-gradient(155deg,#09091a,#141826,#0c0e1e)', display:'flex', alignItems:'center', justifyContent:'center', padding:28 }}>
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', width:'100%', maxWidth:360 }}>
        {/* Radar */}
        <div style={{ position:'relative', width:170, height:170, marginBottom:30 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ position:'absolute', inset:0, borderRadius:'50%', border:'2px solid rgba(255,208,0,.14)', animation:`radarExp 2.4s ${i*.8}s ease-out infinite` }}/>
          ))}
          <div style={{ position:'absolute', inset:28, borderRadius:'50%', background:'rgba(255,208,0,.06)', border:'2px solid rgba(255,208,0,.25)' }}/>
          <div style={{ position:'absolute', inset:28, borderRadius:'50%', border:'3px solid transparent', borderTopColor:'var(--y)', animation:'spin 1.2s linear infinite' }}/>
          <div style={{ position:'absolute', width:46, height:46, borderRadius:'50%', background:'var(--y)', display:'grid', placeItems:'center', fontSize:23, boxShadow:'0 4px 22px rgba(255,208,0,.55)', top:'50%', left:'50%', animation:'carOrbit 3s linear infinite' }}>🚗</div>
        </div>

        {/* Dots */}
        <div style={{ display:'flex', gap:5, marginBottom:14 }}>
          {[0,1,2].map(i => <div key={i} style={dotStyle(i)}/>)}
        </div>

        <div style={{ fontSize:22, fontWeight:900, textAlign:'center', color:'#fff', letterSpacing:'-.4px', marginBottom:7 }}>Такси издеп жатабыз...</div>
        <div style={{ fontSize:13, color:'rgba(255,255,255,.44)', textAlign:'center', lineHeight:1.65, marginBottom:20 }}>Жакын аракетте эркин жүргүзүүчүлөрдөн сурап жатабыз</div>

        {/* Route */}
        <div style={{ background:'rgba(255,255,255,.07)', border:'1px solid rgba(255,255,255,.1)', borderRadius:16, padding:'14px 16px', width:'100%', marginBottom:22 }}>
          <div style={{ display:'flex', alignItems:'center', gap:9, fontSize:12, color:'rgba(255,255,255,.84)', fontWeight:500 }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--g)', flexShrink:0 }}/>
            <span>{order.from || 'Учурдагы жер'}</span>
          </div>
          <div style={{ width:1, height:12, background:'rgba(255,255,255,.12)', margin:'4px 0 4px 3.5px' }}/>
          <div style={{ display:'flex', alignItems:'center', gap:9, fontSize:12, color:'rgba(255,255,255,.84)', fontWeight:500 }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--y)', flexShrink:0 }}/>
            <span>{order.to || '—'}</span>
          </div>
        </div>

        <button onClick={cancel} style={{ padding:'13px 28px', borderRadius:13, border:'1px solid rgba(255,255,255,.15)', background:'rgba(255,255,255,.07)', color:'rgba(255,255,255,.6)', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>
          Жокко чыгаруу
        </button>
      </div>
    </div>
  )
}
