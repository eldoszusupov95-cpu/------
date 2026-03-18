import { useState, useEffect, useRef } from 'react'
import { PARKS, TARIFFS, DRIVER_NAMES, DRIVER_PHOTOS, rnd, pick } from '../data/constants.js'

// ─── helpers ───────────────────────────────────────────────────────────────
const STATUSES = { free:'Бош', busy:'Жолдо', offline:'Офлайн' }
const STATUS_COLOR = { free:'var(--g)', busy:'var(--y)', offline:'var(--t3)' }
const TARIFF_NAMES = { ec:'Эконом', co:'Комфорт', bz:'Бизнес' }
const CAR_MODELS = {
  ec: ['Дэу Матиз','Хёндай Акцент','Киа Рио','ВАЗ 2114','Дэу Нексия'],
  co: ['Тойота Камри','Хёндай Соната','VW Поло','Шевролет Малибу'],
  bz: ['BMW 5 Series','Мерседес E 220','Лексус ES','Тойота Прадо'],
}
const FROM_LIST = ['Чүй пр.','Байтик баатыр','Манас даңг.','Ибраимова к.','Токтогул к.','Жибек жолу','Горького к.']
const TO_LIST   = ['Аэропорт','Ош базары','Дордой','Дружба','ЦУМ','Хан-Тенир','АУЦА','Бишкек Парк']

function makeCars() {
  let id = 1
  const cars = []
  PARKS.forEach((pk, pi) => {
    const count = rnd(4, 8)
    for (let i = 0; i < count; i++) {
      const tariff = ['ec','ec','co','bz'][rnd(0,3)]
      cars.push({
        id: 'C' + String(id++).padStart(3,'0'),
        name: pick(CAR_MODELS[tariff]),
        plate: `${pick(['A','B','C'])} ${rnd(100,999)} ${pick(['AA','BB','CC','KG'])}`,
        driver: pick(DRIVER_NAMES),
        photo: DRIVER_PHOTOS[rnd(0, DRIVER_PHOTOS.length-1)],
        tariff,
        status: i < pk.free ? 'free' : i === count-1 && pk.free === 0 ? 'offline' : 'busy',
        parkIdx: pi,
        trips: rnd(120, 900),
        rating: (4 + Math.random()*.9).toFixed(1),
        img: TARIFFS.find(t=>t.id===tariff).img,
        lat: pk.lat + (Math.random()-.5)*.025,
        lng: pk.lng + (Math.random()-.5)*.03,
      })
    }
  })
  return cars
}

function makeOrders(cars) {
  return Array.from({ length: rnd(6,10) }, (_, i) => {
    const tariff = ['ec','ec','co','bz'][rnd(0,3)]
    const km = rnd(2, 20)
    const t = TARIFFS.find(x=>x.id===tariff)
    const freeCar = cars.find(c => c.status==='free' && c.tariff===tariff)
    return {
      id: 'ORD-' + String(i+1).padStart(3,'0'),
      tariff, km, price: t.base + km*t.per,
      from: pick(FROM_LIST), to: pick(TO_LIST),
      car: freeCar ? freeCar.id : null,
      time: new Date(Date.now() - rnd(0,3600)*1000).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'}),
    }
  })
}

// ─── Sub-components ─────────────────────────────────────────────────────────
function KpiCard({ label, value, color, icon }) {
  return (
    <div style={{ background:'#fff', borderRadius:16, padding:'14px 16px', border:'1.5px solid var(--brd)', boxShadow:'var(--sh)', display:'flex', alignItems:'center', gap:12 }}>
      <div style={{ width:44, height:44, borderRadius:12, background:`${color}18`, display:'grid', placeItems:'center', fontSize:22, flexShrink:0 }}>{icon}</div>
      <div>
        <div style={{ fontSize:22, fontWeight:900, color, letterSpacing:'-.4px' }}>{value}</div>
        <div style={{ fontSize:11, color:'var(--t2)', marginTop:1 }}>{label}</div>
      </div>
    </div>
  )
}

function CarCard({ car, onToggle, onSelect }) {
  const st = car.status
  return (
    <div onClick={() => onSelect(car)} style={{ background:'#fff', borderRadius:14, border:'1.5px solid var(--brd)', overflow:'hidden', cursor:'pointer', transition:'border-color .15s, box-shadow .15s', boxShadow:'var(--sh)' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor='var(--y)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(255,208,0,.2)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor='var(--brd)'; e.currentTarget.style.boxShadow='var(--sh)' }}
    >
      <div style={{ position:'relative', height:90 }}>
        <img src={car.img} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} loading="lazy"/>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,.7) 0%,transparent 60%)' }}/>
        <div style={{ position:'absolute', top:7, right:7, fontSize:9, padding:'2px 8px', borderRadius:6, fontWeight:700, background:`${TARIFFS.find(t=>t.id===car.tariff)?.id==='bz'?'rgba(124,58,237,.85)':car.tariff==='co'?'rgba(67,97,238,.85)':'rgba(27,196,125,.85)'}`, color:'#fff' }}>
          {TARIFF_NAMES[car.tariff]}
        </div>
        <div style={{ position:'absolute', bottom:7, left:8, display:'flex', alignItems:'center', gap:5 }}>
          <div style={{ width:7, height:7, borderRadius:'50%', background:STATUS_COLOR[st], boxShadow:`0 0 6px ${STATUS_COLOR[st]}99` }}/>
          <span style={{ fontSize:10, color:'rgba(255,255,255,.85)', fontWeight:600 }}>{STATUSES[st]}</span>
        </div>
      </div>
      <div style={{ padding:'9px 10px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <img src={car.photo} alt="" style={{ width:28, height:28, borderRadius:'50%', objectFit:'cover', border:'2px solid var(--brd)', flexShrink:0 }}/>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:12, fontWeight:700, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{car.name}</div>
            <div style={{ fontSize:10, color:'var(--t2)', fontFamily:"'JetBrains Mono',monospace" }}>{car.plate}</div>
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:8 }}>
          <div style={{ fontSize:10, color:'var(--t2)' }}>⭐ {car.rating} · {car.driver.split(' ')[0]}</div>
          <button onClick={e => { e.stopPropagation(); onToggle(car.id) }}
            style={{ fontSize:9, padding:'3px 9px', borderRadius:8, border:`1px solid ${st==='offline'?'rgba(27,196,125,.4)':'var(--brd)'}`, background:'transparent', color:st==='offline'?'var(--g)':'var(--t3)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", fontWeight:600 }}>
            {st==='offline'?'Онлайн':'Офлайн'}
          </button>
        </div>
      </div>
    </div>
  )
}

function OrderCard({ order, cars, onAssign }) {
  const tc = { ec:'rgba(27,196,125,.1)', co:'rgba(67,97,238,.1)', bz:'rgba(255,208,0,.15)' }
  const tct = { ec:'var(--g)', co:'var(--b)', bz:'var(--yd)' }
  const assigned = order.car ? cars.find(c=>c.id===order.car) : null
  return (
    <div style={{ background:'#fff', borderRadius:14, border:`1.5px solid ${assigned?'rgba(27,196,125,.3)':'var(--brd)'}`, padding:'12px 13px', animation:'slideUp .2s ease', boxShadow:'var(--sh)' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
        <span style={{ fontSize:10, color:'var(--t3)', fontFamily:"'JetBrains Mono',monospace" }}>{order.id}</span>
        <span style={{ fontSize:9, padding:'2px 8px', borderRadius:6, fontWeight:700, background:tc[order.tariff], color:tct[order.tariff] }}>{TARIFF_NAMES[order.tariff]}</span>
      </div>
      <div style={{ marginBottom:9 }}>
        <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:11, color:'var(--t1)', marginBottom:3 }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--g)', flexShrink:0 }}/>{order.from}
        </div>
        <div style={{ width:1, height:8, background:'var(--brd)', marginLeft:3 }}/>
        <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:11, color:'var(--t1)', marginTop:3 }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--y)', flexShrink:0 }}/>{order.to}
        </div>
      </div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:16, fontWeight:900, color:'var(--yd)', fontFamily:"'JetBrains Mono',monospace" }}>{order.price}с</div>
          <div style={{ fontSize:9, color:'var(--t3)' }}>{order.time} · {order.km}км</div>
        </div>
        {assigned
          ? <div style={{ display:'flex', alignItems:'center', gap:5 }}>
              <img src={assigned.photo} alt="" style={{ width:22, height:22, borderRadius:'50%', objectFit:'cover' }}/>
              <span style={{ fontSize:10, color:'var(--g)', fontWeight:700 }}>{assigned.plate}</span>
            </div>
          : <button onClick={() => onAssign(order.id)}
              style={{ fontSize:10, padding:'6px 12px', borderRadius:9, background:'var(--y)', border:'none', color:'var(--yt)', fontWeight:700, cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>
              Дайындоо
            </button>
        }
      </div>
    </div>
  )
}

function CarDetail({ car, onClose, onToggle }) {
  const tr = TARIFFS.find(t=>t.id===car.tariff)
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', backdropFilter:'blur(4px)', zIndex:300, display:'flex', alignItems:'flex-end', justifyContent:'center' }}
      onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{ width:'100%', maxWidth:480, background:'#fff', borderRadius:'20px 20px 0 0', padding:'20px 18px calc(20px + env(safe-area-inset-bottom,0px))', animation:'slideUp .25s ease', maxHeight:'88vh', overflowY:'auto' }}>
        <div style={{ width:36, height:4, borderRadius:2, background:'var(--brd)', margin:'0 auto 18px' }}/>
        <div style={{ display:'flex', alignItems:'center', gap:13, marginBottom:18 }}>
          <img src={car.photo} alt="" style={{ width:64, height:64, borderRadius:18, objectFit:'cover', border:'2.5px solid var(--brd)', flexShrink:0 }}/>
          <div>
            <div style={{ fontSize:17, fontWeight:900, letterSpacing:'-.3px' }}>{car.driver}</div>
            <div style={{ fontSize:12, color:'var(--t2)', marginTop:2 }}>⭐ {car.rating} · {car.trips} жолоо</div>
            <div style={{ marginTop:5, display:'inline-flex', alignItems:'center', gap:6, background:'var(--bg)', border:'1.5px solid var(--brd)', borderRadius:8, padding:'3px 10px' }}>
              <span style={{ fontSize:13 }}>🇰🇬</span>
              <span style={{ fontSize:14, fontWeight:800, fontFamily:"'JetBrains Mono',monospace", letterSpacing:1 }}>{car.plate}</span>
            </div>
          </div>
        </div>
        <img src={car.img} alt="" style={{ width:'100%', height:140, objectFit:'cover', borderRadius:14, marginBottom:14 }} loading="lazy"/>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:14 }}>
          {[
            [TARIFF_NAMES[car.tariff],'Тариф'],
            [STATUSES[car.status],'Абал'],
            [PARKS[car.parkIdx]?.name.split(' ')[0]||'—','Парк'],
          ].map(([v,l]) => (
            <div key={l} style={{ background:'var(--bg)', borderRadius:12, padding:'10px 8px', textAlign:'center', border:'1.5px solid var(--brd)' }}>
              <div style={{ fontSize:13, fontWeight:800 }}>{v}</div>
              <div style={{ fontSize:9, color:'var(--t2)', marginTop:2 }}>{l}</div>
            </div>
          ))}
        </div>
        <button onClick={() => { onToggle(car.id); onClose() }}
          style={{ width:'100%', padding:13, borderRadius:13, background: car.status==='offline'?'rgba(27,196,125,.1)':'rgba(255,71,87,.07)', border:`1.5px solid ${car.status==='offline'?'rgba(27,196,125,.4)':'rgba(255,71,87,.25)'}`, color:car.status==='offline'?'var(--g)':'var(--r)', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>
          {car.status==='offline' ? '✓ Онлайнга чыгаруу' : '✗ Офлайнга алуу'}
        </button>
      </div>
    </div>
  )
}

// ─── Main page ───────────────────────────────────────────────────────────────
export default function ParkPage({ go, showToast }) {
  const [cars,   setCars]   = useState(() => makeCars())
  const [orders, setOrders] = useState([])
  const [tab,    setTab]    = useState('cars') // cars | orders | parks | stats
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selCar, setSelCar] = useState(null)
  const [revenue, setRevenue] = useState(rnd(42000, 98000))
  const timerRef = useRef(null)

  useEffect(() => {
    setOrders(makeOrders(cars))
    // Auto-complete rides
    timerRef.current = setInterval(() => {
      setCars(prev => prev.map(c => {
        if (c.status==='busy' && Math.random()<.05) {
          const earn = rnd(120, 600)
          setRevenue(r => r + earn)
          return { ...c, status:'free', trips: c.trips+1 }
        }
        return c
      }))
    }, 4000)
    return () => clearInterval(timerRef.current)
  }, [])

  const toggleCar = (id) => {
    setCars(prev => prev.map(c => {
      if (c.id !== id) return c
      const next = c.status==='offline' ? 'free' : 'offline'
      showToast(next==='free'?'✅':'⏸️', c.name + (next==='free'?' онлайнга өттү':' офлайнга өттү'))
      return { ...c, status: next }
    }))
  }

  const assignOrder = (oid) => {
    setOrders(prev => {
      const o = prev.find(x=>x.id===oid); if (!o) return prev
      const pool = cars.filter(c=>c.status==='free' && c.tariff===o.tariff)
      const any  = cars.filter(c=>c.status==='free')
      const chosen = pool.length ? pick(pool) : any.length ? pick(any) : null
      if (!chosen) { showToast('⚠️','Бош машина жок!'); return prev }
      setCars(c2 => c2.map(c => c.id===chosen.id ? {...c,status:'busy'} : c))
      setRevenue(r => r + o.price)
      showToast('✅', `${chosen.plate} → ${o.id}`)
      setTimeout(() => {
        setCars(c2 => c2.map(c => c.id===chosen.id ? {...c,status:'free'} : c))
        setOrders(o2 => o2.filter(x=>x.id!==oid))
        showToast('🏁', `${chosen.plate} жолоону бүтүрдү`)
      }, rnd(8000,16000))
      return prev.map(x => x.id===oid ? {...x,car:chosen.id} : x)
    })
  }

  const addOrder = () => {
    const tariff = pick(['ec','ec','co','bz'])
    const km = rnd(2,20)
    const t = TARIFFS.find(x=>x.id===tariff)
    const o = {
      id: 'ORD-' + String(Date.now()).slice(-3),
      tariff, km, price: t.base+km*t.per,
      from: pick(FROM_LIST), to: pick(TO_LIST),
      car: null,
      time: new Date().toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'}),
    }
    setOrders(prev => [o, ...prev])
    showToast('📲','Жаңы заказ!')
  }

  const free   = cars.filter(c=>c.status==='free').length
  const busy   = cars.filter(c=>c.status==='busy').length
  const unassigned = orders.filter(o=>!o.car).length

  const filteredCars = cars.filter(c => {
    if (filter!=='all' && c.status!==filter) return false
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.plate.toLowerCase().includes(search.toLowerCase()) && !c.driver.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const TAB_STYLE = (on) => ({
    flex:1, padding:'10px 4px', textAlign:'center', fontSize:11, fontWeight: on?700:500,
    borderBottom:`2px solid ${on?'var(--y)':'transparent'}`,
    color: on?'var(--t1)':'var(--t3)', cursor:'pointer',
    background:'transparent', border:'none', borderBottom:`2px solid ${on?'var(--y)':'transparent'}`,
    fontFamily:"'Outfit',sans-serif", transition:'.15s',
  })

  return (
    <div style={{ position:'fixed', inset:0, background:'var(--bg)', display:'flex', flexDirection:'column' }}>
      {/* Header */}
      <div style={{ background:'linear-gradient(155deg,#09091a,#141826)', padding:'14px 16px', flexShrink:0, position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 20% 50%,rgba(255,208,0,.08),transparent 60%)', pointerEvents:'none' }}/>
        <div style={{ display:'flex', alignItems:'center', gap:10, position:'relative' }}>
          <button onClick={() => go('home')} style={{ background:'rgba(255,255,255,.1)', border:'none', width:34, height:34, borderRadius:'50%', display:'grid', placeItems:'center', cursor:'pointer', fontSize:16, color:'#fff' }}>←</button>
          <div style={{ width:34, height:34, borderRadius:10, background:'var(--y)', display:'grid', placeItems:'center', flexShrink:0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(7,8,15,.85)" strokeWidth="2.2" strokeLinecap="round">
              <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1l3-4h8l3 4h1a2 2 0 012 2v6a2 2 0 01-2 2h-2"/>
              <circle cx="8" cy="14" r="1.5" fill="rgba(7,8,15,.85)" stroke="none"/>
              <circle cx="16" cy="14" r="1.5" fill="rgba(7,8,15,.85)" stroke="none"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize:15, fontWeight:800, color:'#fff' }}>ТаксоПарк</div>
            <div style={{ fontSize:10, color:'rgba(255,255,255,.5)' }}>Башкаруу панели · Бишкек</div>
          </div>
          <div style={{ marginLeft:'auto', textAlign:'right' }}>
            <div style={{ fontSize:16, fontWeight:900, color:'var(--y)', fontFamily:"'JetBrains Mono',monospace" }}>{revenue.toLocaleString('ru')}с</div>
            <div style={{ fontSize:9, color:'rgba(255,255,255,.4)' }}>Бүгүнкү киреше</div>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8, padding:'10px 12px', flexShrink:0, background:'#fff', borderBottom:'1px solid var(--brd)' }}>
        {[
          [free,   'Бош',    'var(--g)', '🚗'],
          [busy,   'Жолдо',  'var(--y)', '🛣️'],
          [cars.filter(c=>c.status==='offline').length,'Офлайн','var(--t3)','⏸️'],
          [unassigned,'Заказдар','var(--b)','📋'],
        ].map(([v,l,c,ic]) => (
          <div key={l} style={{ background:'var(--bg)', borderRadius:12, padding:'8px 6px', textAlign:'center', border:'1.5px solid var(--brd)' }}>
            <div style={{ fontSize:8, marginBottom:2 }}>{ic}</div>
            <div style={{ fontSize:20, fontWeight:900, color:c, letterSpacing:'-.3px' }}>{v}</div>
            <div style={{ fontSize:9, color:'var(--t2)', marginTop:1 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', background:'#fff', borderBottom:'1px solid var(--brd)', flexShrink:0 }}>
        {[['cars','🚗 Машиналар'],['orders','📋 Заказдар'],['parks','🏢 Парктар'],['stats','📊 Статистика']].map(([id,lb]) => (
          <button key={id} style={TAB_STYLE(tab===id)} onClick={() => setTab(id)}>{lb}</button>
        ))}
      </div>

      {/* CONTENT */}
      <div style={{ flex:1, overflowY:'auto', padding:'10px 10px calc(80px + env(safe-area-inset-bottom,0px))' }}>

        {/* ── CARS TAB ── */}
        {tab==='cars' && <>
          <div style={{ display:'flex', gap:6, marginBottom:10 }}>
            <div style={{ flex:1, display:'flex', alignItems:'center', gap:7, background:'#fff', border:'1.5px solid var(--brd)', borderRadius:11, padding:'8px 12px' }}>
              <span style={{ fontSize:14, opacity:.5 }}>🔍</span>
              <input placeholder="Машина, жүргүзүүчү, номер..." value={search} onChange={e=>setSearch(e.target.value)}
                style={{ flex:1, border:'none', outline:'none', fontSize:12, fontFamily:"'Outfit',sans-serif", color:'var(--t1)', background:'transparent' }}/>
            </div>
          </div>
          <div style={{ display:'flex', gap:5, marginBottom:10, overflowX:'auto', scrollbarWidth:'none' }}>
            {['all','free','busy','offline'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ flexShrink:0, fontSize:10, fontWeight:600, padding:'5px 12px', borderRadius:20, border:`1.5px solid ${filter===f?'var(--y)':'var(--brd)'}`, background:filter===f?'rgba(255,208,0,.1)':'#fff', color:filter===f?'var(--yd)':'var(--t2)', cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>
                {f==='all'?'Баары':f==='free'?'Бош':f==='busy'?'Жолдо':'Офлайн'}
                {' '}<b>{f==='all'?cars.length:cars.filter(c=>c.status===f).length}</b>
              </button>
            ))}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:8 }}>
            {filteredCars.map(c => <CarCard key={c.id} car={c} onToggle={toggleCar} onSelect={setSelCar}/>)}
          </div>
          {filteredCars.length===0 && <div style={{ textAlign:'center', color:'var(--t3)', padding:32, fontSize:13 }}>Машина табылган жок</div>}
        </>}

        {/* ── ORDERS TAB ── */}
        {tab==='orders' && <>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
            <div style={{ fontSize:13, fontWeight:700, color:'var(--t2)' }}>{orders.length} заказ</div>
            <button onClick={addOrder} style={{ fontSize:11, padding:'7px 14px', borderRadius:10, background:'var(--y)', border:'none', color:'var(--yt)', fontWeight:700, cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>+ Заказ кош</button>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {orders.map(o => <OrderCard key={o.id} order={o} cars={cars} onAssign={assignOrder}/>)}
            {orders.length===0 && <div style={{ textAlign:'center', color:'var(--t3)', padding:32, fontSize:13 }}>Заказ жок</div>}
          </div>
        </>}

        {/* ── PARKS TAB ── */}
        {tab==='parks' && (
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {PARKS.map((pk, i) => {
              const pkCars = cars.filter(c=>c.parkIdx===i)
              const pkFree = pkCars.filter(c=>c.status==='free').length
              const pkBusy = pkCars.filter(c=>c.status==='busy').length
              const pkRev  = pkCars.reduce((s,c)=>s+c.trips*rnd(180,350),0)
              return (
                <div key={i} style={{ background:'#fff', borderRadius:16, overflow:'hidden', border:'1.5px solid var(--brd)', boxShadow:'var(--sh)' }}>
                  <div style={{ position:'relative', height:110 }}>
                    <img src={pk.img} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} loading="lazy"/>
                    <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,.8) 0%,transparent 55%)' }}/>
                    <div style={{ position:'absolute', bottom:10, left:12, right:12 }}>
                      <div style={{ fontSize:15, fontWeight:800, color:'#fff', letterSpacing:'-.2px' }}>{pk.name}</div>
                      <div style={{ fontSize:10, color:'rgba(255,255,255,.65)', marginTop:2 }}>📍 {pk.city} · {pk.addr}</div>
                    </div>
                    <div style={{ position:'absolute', top:9, right:9, background:'rgba(27,196,125,.85)', borderRadius:8, padding:'3px 9px', fontSize:10, fontWeight:700, color:'#fff' }}>Ачык</div>
                  </div>
                  <div style={{ padding:'12px 14px' }}>
                    <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:6, marginBottom:12 }}>
                      {[[pkCars.length,'Жалпы','var(--t1)'],[pkFree,'Бош','var(--g)'],[pkBusy,'Жолдо','var(--y)'],[pkCars.filter(c=>c.status==='offline').length,'Офлайн','var(--t3)']].map(([v,l,c])=>(
                        <div key={l} style={{ background:'var(--bg)', borderRadius:10, padding:'7px 4px', textAlign:'center', border:'1.5px solid var(--brd)' }}>
                          <div style={{ fontSize:18, fontWeight:900, color:c }}>{v}</div>
                          <div style={{ fontSize:9, color:'var(--t2)', marginTop:1 }}>{l}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <div>
                        <div style={{ fontSize:11, color:'var(--t2)' }}>Болжолдуу киреше</div>
                        <div style={{ fontSize:16, fontWeight:900, color:'var(--yd)', fontFamily:"'JetBrains Mono',monospace" }}>{pkRev.toLocaleString('ru')}с</div>
                      </div>
                      <div style={{ display:'flex', gap:3 }}>
                        {'★'.repeat(Math.round(pk.rating)).split('').map((_,si)=><span key={si} style={{ color:'var(--y)', fontSize:13 }}>★</span>)}
                        <span style={{ fontSize:12, fontWeight:700, marginLeft:3, color:'var(--t1)' }}>{pk.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* ── STATS TAB ── */}
        {tab==='stats' && (
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            <div style={{ background:'#fff', borderRadius:16, padding:16, border:'1.5px solid var(--brd)', boxShadow:'var(--sh)' }}>
              <div style={{ fontSize:14, fontWeight:800, marginBottom:14, letterSpacing:'-.2px' }}>📊 Бүгүнкү статистика</div>
              {[
                ['Жалпы машиналар', cars.length, 'var(--t1)'],
                ['Бош машиналар',   free,         'var(--g)'],
                ['Жолдо жүргөндөр',  busy,         'var(--y)'],
                ['Аткарылган заказдар', orders.filter(o=>o.car).length, 'var(--b)'],
                ['Бүгүнкү киреше',  revenue.toLocaleString('ru')+'с', 'var(--yd)'],
              ].map(([l,v,c]) => (
                <div key={l} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid var(--brd)' }}>
                  <span style={{ fontSize:13, color:'var(--t2)' }}>{l}</span>
                  <span style={{ fontSize:14, fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{ background:'#fff', borderRadius:16, padding:16, border:'1.5px solid var(--brd)', boxShadow:'var(--sh)' }}>
              <div style={{ fontSize:14, fontWeight:800, marginBottom:14, letterSpacing:'-.2px' }}>🚗 Тариф боюнча</div>
              {['ec','co','bz'].map(tid => {
                const tc2 = cars.filter(c=>c.tariff===tid)
                const col = tid==='bz'?'var(--p)':tid==='co'?'var(--b)':'var(--g)'
                return (
                  <div key={tid} style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 0', borderBottom:'1px solid var(--brd)' }}>
                    <div style={{ width:10, height:10, borderRadius:'50%', background:col, flexShrink:0 }}/>
                    <span style={{ flex:1, fontSize:13, fontWeight:600 }}>{TARIFF_NAMES[tid]}</span>
                    <span style={{ fontSize:13, fontWeight:700, color:col }}>{tc2.length} машина</span>
                    <div style={{ width:80, height:6, borderRadius:3, background:'var(--brd)', overflow:'hidden' }}>
                      <div style={{ height:'100%', width:`${(tc2.length/cars.length*100).toFixed(0)}%`, background:col, borderRadius:3 }}/>
                    </div>
                  </div>
                )
              })}
            </div>

            <div style={{ background:'#fff', borderRadius:16, padding:16, border:'1.5px solid var(--brd)', boxShadow:'var(--sh)' }}>
              <div style={{ fontSize:14, fontWeight:800, marginBottom:14, letterSpacing:'-.2px' }}>💡 Менин идеяларым</div>
              {[
                ['🎯','Бонус программасы','Туруктуу жолоочуларга 10% арзандатуу кошуу'],
                ['📱','Push-билдирүү','Жолоочуга такси жете тургандан 2 мүнөт мурун кабар жөнөтүү'],
                ['🗺️','Маршрут оптимизациясы','AI менен эң кыска жол тандоо'],
                ['⭐','Жүргүзүүчү рейтинги','Жолоо соңунда автоматтык баалоо'],
                ['🌙','Түнкү тариф','23:00–06:00 +30% тариф колдонуу'],
              ].map(([ic,t,d]) => (
                <div key={t} style={{ display:'flex', alignItems:'flex-start', gap:10, padding:'10px 0', borderBottom:'1px solid var(--brd)' }}>
                  <span style={{ fontSize:18, flexShrink:0 }}>{ic}</span>
                  <div>
                    <div style={{ fontSize:12, fontWeight:700 }}>{t}</div>
                    <div style={{ fontSize:10, color:'var(--t2)', marginTop:2, lineHeight:1.5 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Car detail modal */}
      {selCar && <CarDetail car={selCar} onClose={() => setSelCar(null)} onToggle={(id) => { toggleCar(id); setSelCar(prev => ({...prev, status: prev.status==='offline'?'free':'offline'})) }}/>}
    </div>
  )
}
