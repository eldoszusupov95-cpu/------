import { useEffect, useRef } from 'react'
import { USER_LOC } from '../data/constants.js'

export default function DriverPage({ order, setOrder, go, showToast }) {
  const mapRef  = useRef(null)
  const mapInst = useRef(null)
  const animRef = useRef(null)

  const drv = order.driver || {}

  useEffect(() => {
    if (mapInst.current) return
    const L = window.L; if (!L) return
    const f  = order.fromCoords || USER_LOC
    const to = order.toCoords   || { lat: USER_LOC.lat+.015, lng: USER_LOC.lng+.02 }
    let dl = f.lat + (Math.random()-.5)*.012
    let dln= f.lng + (Math.random()-.5)*.015

    const map = L.map(mapRef.current, { center:[f.lat,f.lng], zoom:14, zoomControl:false, attributionControl:false })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(map)
    mapInst.current = map

    // Pins
    L.marker([f.lat,f.lng],{icon:L.divIcon({html:'<div style="width:40px;height:40px;border-radius:50%;background:rgba(67,97,238,.12);border:1.5px solid rgba(67,97,238,.25);display:grid;place-items:center"><div style="width:16px;height:16px;border-radius:50%;background:#4361ee;border:3px solid #fff;box-shadow:0 2px 8px rgba(67,97,238,.5)"></div></div>',className:'',iconSize:[40,40],iconAnchor:[20,20]})}).addTo(map)
    L.marker([to.lat,to.lng],{icon:L.divIcon({html:'<div style="display:flex;flex-direction:column;align-items:center"><div style="width:28px;height:28px;border-radius:50%;background:var(--y);border:3px solid #fff;box-shadow:0 3px 12px rgba(255,208,0,.5);display:grid;place-items:center;font-size:14px">📍</div><div style="width:3px;height:10px;background:var(--y);border-radius:0 0 3px 3px"></div></div>',className:'',iconSize:[28,38],iconAnchor:[14,38]})}).addTo(map)

    L.polyline([[f.lat,f.lng],[to.lat,to.lng]],{color:'#FFD000',weight:4,opacity:.7,dashArray:'10,7'}).addTo(map)
    L.polyline([[dl,dln],[f.lat,f.lng]],{color:'#1bc47d',weight:4,opacity:.7,dashArray:'7,5'}).addTo(map)

    // Driver marker
    const drvHtml = `<div style="animation:driverBounce 1.8s ease-in-out infinite"><div style="width:44px;height:44px;border-radius:50%;border:3px solid #1bc47d;background:#fff;box-shadow:0 4px 20px rgba(27,196,125,.35);overflow:hidden"><img src="${drv.img||''}" loading="lazy" style="width:100%;height:100%;object-fit:cover"/></div></div>`
    const drvMk = L.marker([dl,dln],{icon:L.divIcon({html:drvHtml,className:'',iconSize:[44,44],iconAnchor:[22,22]})}).addTo(map)

    // Animate toward pickup
    let step=0; const steps=50
    const dlat=(f.lat-dl)/steps, dlng=(f.lng-dln)/steps
    animRef.current = setInterval(()=>{
      if(step>=steps){
        clearInterval(animRef.current)
        setTimeout(()=>showToast('🚗','Жүргүзүүчү жетти!'),500)
        return
      }
      dl+=dlat; dln+=dlng; drvMk.setLatLng([dl,dln]); step++
    },1200)

    map.fitBounds([[Math.min(f.lat,to.lat,dl)-.007,Math.min(f.lng,to.lng,dln)-.009],[Math.max(f.lat,to.lat,dl)+.007,Math.max(f.lng,to.lng,dln)+.009]])

    return () => clearInterval(animRef.current)
  },[])

  const cancel = () => {
    clearInterval(animRef.current)
    mapInst.current = null
    setOrder(o=>({...o,driver:null}))
    go('home')
    showToast('ℹ️','Заказ жокко чыгарылды')
  }

  const stars = '★'.repeat(Math.round(drv.rating||4))+'☆'.repeat(5-Math.round(drv.rating||4))

  const cardStyle = { background:'#fff', borderRadius:20, padding:15, border:'1.5px solid var(--brd)', marginBottom:10, boxShadow:'var(--sh)' }

  return (
    <div style={{ position:'fixed', inset:0, background:'#fff', display:'flex', flexDirection:'column' }}>
      {/* Map */}
      <div style={{ height:'40vh', position:'relative', flexShrink:0 }}>
        <div ref={mapRef} style={{ width:'100%', height:'100%' }}/>
        <div style={{ position:'absolute', top:12, left:'50%', transform:'translateX(-50%)', background:'#fff', borderRadius:20, padding:'8px 18px', boxShadow:'var(--shl)', display:'flex', alignItems:'center', gap:8, fontSize:13, fontWeight:700, whiteSpace:'nowrap', zIndex:50, border:'1.5px solid var(--brd)' }}>
          <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--g)', boxShadow:'0 0 8px rgba(27,196,125,.6)', animation:'blink 1.5s infinite' }}/>
          <span>{drv.eta} мүнөттөн кийин</span>
        </div>
      </div>

      {/* Sheet */}
      <div style={{ flex:1, overflowY:'auto', padding:'14px 13px calc(80px + env(safe-area-inset-bottom,0px))' }}>
        {/* Found banner */}
        <div style={{ background:'linear-gradient(135deg,#1bc47d,#0da86b)', borderRadius:16, padding:'12px 14px', display:'flex', alignItems:'center', gap:10, marginBottom:12, boxShadow:'0 4px 16px rgba(27,196,125,.3)' }}>
          <div style={{ fontSize:22, animation:'bounce 1s ease infinite' }}>🎉</div>
          <div>
            <div style={{ fontSize:13, fontWeight:800, color:'#fff' }}>Жүргүзүүчү табылды!</div>
            <div style={{ fontSize:10, color:'rgba(255,255,255,.75)', marginTop:1 }}>Жакынкы арадан жөнөп жатат</div>
          </div>
        </div>

        {/* Driver card */}
        <div style={cardStyle}>
          <div style={{ display:'flex', alignItems:'center', gap:13 }}>
            <img src={drv.photo} alt="" style={{ width:64, height:64, borderRadius:18, objectFit:'cover', flexShrink:0, border:'2.5px solid var(--brd)' }}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:17, fontWeight:900, letterSpacing:'-.3px' }}>{drv.name}</div>
              <div style={{ display:'flex', alignItems:'center', gap:4, marginTop:3 }}>
                <span style={{ fontSize:13, color:'var(--y)' }}>{stars}</span>
                <span style={{ fontSize:13, fontWeight:700 }}>{drv.rating}</span>
                <span style={{ fontSize:10, color:'var(--t2)' }}>({drv.reviews} баа)</span>
              </div>
            </div>
          </div>
          <div style={{ display:'flex', gap:7, marginTop:12 }}>
            {[['📞','Чалуу','rgba(27,196,125,.1)','var(--g)'],['💬','Чат','rgba(67,97,238,.1)','var(--b)'],['📤','Бөлүш','rgba(124,58,237,.1)','var(--p)']].map(([ic,lb,bg,cl])=>(
              <button key={lb} onClick={()=>showToast(ic,lb+'...')} style={{ flex:1, padding:10, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', gap:6, fontSize:12, fontWeight:600, cursor:'pointer', border:'none', fontFamily:"'Outfit',sans-serif", background:bg, color:cl, transition:'.15s' }}>
                {ic} {lb}
              </button>
            ))}
          </div>
        </div>

        {/* Car card */}
        <div style={{ background:'linear-gradient(135deg,var(--bg),#e8eaf5)', borderRadius:18, padding:13, display:'flex', alignItems:'center', gap:13, marginBottom:10, border:'1.5px solid var(--brd)' }}>
          <img src={drv.img} alt="" style={{ width:100, height:65, objectFit:'cover', borderRadius:12, flexShrink:0 }}/>
          <div>
            <div style={{ fontSize:15, fontWeight:800, letterSpacing:'-.2px' }}>{drv.model}</div>
            <div style={{ fontSize:11, color:'var(--t2)', marginTop:2 }}>{drv.color} түс</div>
            <div style={{ marginTop:9, display:'inline-flex', alignItems:'center', gap:6, background:'#fff', border:'2px solid var(--brd)', borderRadius:9, padding:'5px 12px', boxShadow:'var(--sh)' }}>
              <span style={{ fontSize:14 }}>🇰🇬</span>
              <span style={{ fontSize:17, fontWeight:900, fontFamily:"'JetBrains Mono',monospace", letterSpacing:2 }}>{drv.plate}</span>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:10 }}>
          {[[order.tariff==='ec'?'Эконом':order.tariff==='bz'?'Бизнес':'Комфорт','Тариф'],[drv.price+'с','Баа'],[(order.km||'—')+'км','Аралык']].map(([v,l])=>(
            <div key={l} style={{ background:'var(--bg)', borderRadius:14, padding:'10px 8px', textAlign:'center', border:'1.5px solid var(--brd)' }}>
              <div style={{ fontSize:16, fontWeight:900, letterSpacing:'-.3px' }}>{v}</div>
              <div style={{ fontSize:9, color:'var(--t2)', marginTop:2, fontWeight:500 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Route */}
        <div style={{ background:'#fff', borderRadius:16, padding:14, border:'1.5px solid var(--brd)', marginBottom:10 }}>
          <div style={{ display:'flex', alignItems:'flex-start', gap:11 }}>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:2, paddingTop:2, flexShrink:0 }}>
              <div style={{ width:10, height:10, borderRadius:'50%', background:'var(--g)' }}/>
              <div style={{ width:2, flex:1, background:'var(--brd)', minHeight:14 }}/>
              <div style={{ width:10, height:10, borderRadius:'50%', background:'var(--y)' }}/>
            </div>
            <div style={{ flex:1, display:'flex', flexDirection:'column', gap:11 }}>
              <div>
                <div style={{ fontSize:13, color:'var(--t1)', fontWeight:600, lineHeight:1.3 }}>{order.from||'Учурдагы жер'}</div>
                <div style={{ fontSize:10, color:'var(--t2)', marginTop:1 }}>Кетүү жери</div>
              </div>
              <div>
                <div style={{ fontSize:13, color:'var(--t1)', fontWeight:600, lineHeight:1.3 }}>{order.to||'—'}</div>
                <div style={{ fontSize:10, color:'var(--t2)', marginTop:1 }}>Жетүү жери</div>
              </div>
            </div>
          </div>
        </div>

        <button onClick={cancel} style={{ width:'100%', padding:14, borderRadius:14, border:'1.5px solid var(--r)', background:'rgba(255,71,87,.06)', color:'var(--r)', fontSize:14, fontWeight:800, cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>
          ✕ Заказды жокко чыгаруу
        </button>
      </div>
    </div>
  )
}
