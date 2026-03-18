import { useRef } from 'react'

export default function ProfilePage({ user, setUser, go, showToast }) {
  const fileRef = useRef()

  const handlePhoto = (e) => {
    const file = e.target.files[0]; if (!file) return
    const r = new FileReader()
    r.onload = ev => {
      setUser(u => ({ ...u, photo: ev.target.result }))
      showToast('✅', 'Сүрөт жаңыртылды!')
    }
    r.readAsDataURL(file)
  }

  const logout = () => {
    setUser({ name:'', photo:'', phone:'', totalTrips:0, totalSpent:0, loggedIn:false })
    go('auth')
    showToast('👋', 'Чыктыңыз')
  }

  const menuItem = (icon, iconBg, title, sub, right, onClick) => (
    <div onClick={onClick||(() => showToast('👆',title))} style={{ display:'flex', alignItems:'center', gap:12, padding:14, cursor:'pointer', borderBottom:'1px solid var(--brd)', transition:'.15s' }}
      onMouseEnter={e=>e.currentTarget.style.background='var(--bg)'}
      onMouseLeave={e=>e.currentTarget.style.background='transparent'}
    >
      <div style={{ width:36, height:36, borderRadius:10, background:iconBg, display:'grid', placeItems:'center', fontSize:17, flexShrink:0 }}>{icon}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:13, fontWeight:600 }}>{title}</div>
        {sub && <div style={{ fontSize:10, color:'var(--t2)', marginTop:1 }}>{sub}</div>}
      </div>
      {right}
    </div>
  )

  const tag = (text, color, bg) => (
    <span style={{ fontSize:10, padding:'2px 8px', borderRadius:8, fontWeight:600, background:bg, color }}>{text}</span>
  )

  return (
    <div style={{ position:'fixed', inset:0, background:'var(--bg)', display:'flex', flexDirection:'column' }}>
      {/* Header */}
      <div style={{ background:'linear-gradient(155deg,#09091a,#141826)', padding:'28px 18px 22px', flexShrink:0, position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', width:340, height:340, borderRadius:'50%', background:'radial-gradient(circle,rgba(255,208,0,.06),transparent 70%)', top:-100, right:-60, pointerEvents:'none' }}/>
        <div style={{ position:'absolute', width:220, height:220, borderRadius:'50%', background:'radial-gradient(circle,rgba(67,97,238,.06),transparent 70%)', bottom:-50, left:-40, pointerEvents:'none' }}/>
        <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:18, position:'relative' }}>
          <button onClick={() => go('home')} style={{ background:'rgba(255,255,255,.1)', border:'none', width:34, height:34, borderRadius:'50%', display:'grid', placeItems:'center', cursor:'pointer', fontSize:16, color:'#fff' }}>←</button>
          <span style={{ fontSize:16, fontWeight:800, color:'#fff', marginLeft:6 }}>Профиль</span>
          <button onClick={() => showToast('✏️','Профиль түзөтүү')} style={{ marginLeft:'auto', background:'rgba(255,255,255,.1)', border:'1px solid rgba(255,255,255,.15)', color:'rgba(255,255,255,.8)', fontSize:11, padding:'5px 13px', borderRadius:20, cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>Түзөтүү</button>
        </div>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', position:'relative' }}>
          <div onClick={() => fileRef.current.click()} style={{ width:88, height:88, borderRadius:'50%', border:'3px solid rgba(255,255,255,.22)', overflow:'hidden', display:'grid', placeItems:'center', fontSize:38, background:'linear-gradient(135deg,#FFD000,#ff8c00)', position:'relative', cursor:'pointer', boxShadow:'0 8px 32px rgba(0,0,0,.3)' }}>
            {user.photo
              ? <img src={user.photo} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', borderRadius:'50%' }}/>
              : <span>{user.name?.[0]?.toUpperCase() || '👤'}</span>
            }
            <div style={{ position:'absolute', bottom:0, right:0, width:26, height:26, borderRadius:'50%', background:'var(--y)', display:'grid', placeItems:'center', fontSize:12, border:'2px solid rgba(9,9,26,.8)' }}>📷</div>
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={handlePhoto}/>
          <div style={{ fontSize:20, fontWeight:900, color:'#fff', marginTop:12, letterSpacing:'-.4px', textAlign:'center' }}>{user.name||'Колдонуучу'}</div>
          <div style={{ fontSize:12, color:'rgba(255,255,255,.5)', marginTop:4, fontFamily:"'JetBrains Mono',monospace", textAlign:'center' }}>{user.phone ? `+996 ${user.phone}` : '+996 — — —'}</div>
          <div style={{ display:'flex', gap:7, marginTop:10, justifyContent:'center' }}>
            <span style={{ display:'inline-flex', alignItems:'center', gap:4, borderRadius:20, padding:'5px 13px', fontSize:11, fontWeight:600, background:'rgba(255,208,0,.15)', border:'1px solid rgba(255,208,0,.25)', color:'var(--y)' }}>⭐ 4.9 рейтинг</span>
            <span style={{ display:'inline-flex', alignItems:'center', gap:4, borderRadius:20, padding:'5px 13px', fontSize:11, fontWeight:600, background:'rgba(27,196,125,.13)', border:'1px solid rgba(27,196,125,.22)', color:'var(--g)' }}>✓ Текшерилген</span>
          </div>
        </div>
      </div>

      {/* Scroll content */}
      <div style={{ flex:1, overflowY:'auto', padding:'16px 13px calc(80px)' }}>
        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:16 }}>
          {[[user.totalTrips,'g','Жолоолор'],[user.totalSpent+'с','y','Жумшалган'],['4.9','b','Рейтинг']].map(([v,c,l])=>(
            <div key={l} style={{ background:'#fff', borderRadius:16, padding:'13px 8px', textAlign:'center', border:'1.5px solid var(--brd)', boxShadow:'var(--sh)' }}>
              <div style={{ fontSize:22, fontWeight:900, letterSpacing:'-.4px', color:`var(--${c})` }}>{v}</div>
              <div style={{ fontSize:9, color:'var(--t2)', marginTop:2, fontWeight:500 }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize:10, fontWeight:700, color:'var(--t2)', textTransform:'uppercase', letterSpacing:'.9px', margin:'0 2px 8px' }}>Аккаунт</div>
        <div style={{ background:'#fff', borderRadius:18, border:'1.5px solid var(--brd)', overflow:'hidden', marginBottom:14, boxShadow:'var(--sh)' }}>
          {menuItem('📋','rgba(67,97,238,.1)','Заказдар тарыхы',`${user.totalTrips} жолу жасалды`,<span style={{ color:'var(--t3)', fontSize:16 }}>›</span>)}
          {menuItem('💳','rgba(27,196,125,.1)','Төлөм ыкмасы','Нак акча',<span style={{ color:'var(--t3)', fontSize:16 }}>›</span>)}
          {menuItem('📍','rgba(255,71,87,.1)','Сакталган даректер','Үй, Иш жери',<span style={{ color:'var(--t3)', fontSize:16 }}>›</span>)}
          {menuItem('🎁','rgba(255,208,0,.15)','Промокод','TAXO20 — 20% арзандатуу',tag('Бар','var(--yd)','rgba(255,208,0,.15)'))}
        </div>

        <div style={{ fontSize:10, fontWeight:700, color:'var(--t2)', textTransform:'uppercase', letterSpacing:'.9px', margin:'0 2px 8px' }}>Тарифтер</div>
        <div style={{ background:'#fff', borderRadius:18, border:'1.5px solid var(--brd)', overflow:'hidden', marginBottom:14, boxShadow:'var(--sh)' }}>
          {menuItem('🚗','rgba(27,196,125,.1)','Эконом','80с + 25с/км',tag('Арзан','var(--g)','rgba(27,196,125,.1)'))}
          {menuItem('🚙','rgba(67,97,238,.1)','Комфорт','150с + 40с/км',tag('Популяр','var(--b)','rgba(67,97,238,.1)'))}
          {menuItem('🚘','rgba(255,208,0,.15)','Бизнес','300с + 70с/км',tag('Люкс','var(--yd)','rgba(255,208,0,.15)'))}
        </div>

        <div style={{ fontSize:10, fontWeight:700, color:'var(--t2)', textTransform:'uppercase', letterSpacing:'.9px', margin:'0 2px 8px' }}>Жардам</div>
        <div style={{ background:'#fff', borderRadius:18, border:'1.5px solid var(--brd)', overflow:'hidden', marginBottom:14, boxShadow:'var(--sh)' }}>
          {menuItem('🤖','rgba(67,97,238,.1)','AI Диспетчер','Суроолорго жооп берет',tag('Онлайн','var(--g)','rgba(27,196,125,.1)'),()=>go('ai'))}
          {menuItem('💬','rgba(124,58,237,.1)','Колдоо кызматы','24/7 онлайн',<span style={{ color:'var(--t3)', fontSize:16 }}>›</span>)}
          {menuItem('⭐','rgba(255,208,0,.15)','Колдонмону баалоо','App Store · Google Play',<span style={{ color:'var(--t3)', fontSize:16 }}>›</span>)}
        </div>

        <button onClick={logout} style={{ width:'100%', padding:14, borderRadius:14, background:'rgba(255,71,87,.07)', border:'1.5px solid rgba(255,71,87,.2)', color:'var(--r)', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:"'Outfit',sans-serif", marginTop:4 }}>
          Чыгуу
        </button>
      </div>
    </div>
  )
}
