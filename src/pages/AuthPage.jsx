import { useState, useRef } from 'react'

const inp = {
  width:'100%', background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.11)',
  borderRadius:14, padding:'14px 15px', fontSize:15, color:'#fff',
  fontFamily:"'Outfit',sans-serif", outline:'none',
}
const btn = {
  width:'100%', padding:16, borderRadius:14, background:'var(--y)', border:'none',
  color:'var(--yt)', fontSize:15, fontWeight:800, cursor:'pointer',
  fontFamily:"'Outfit',sans-serif", boxShadow:'0 4px 22px rgba(255,208,0,.32)',
}
const sec = {
  ...inp, padding:13, fontSize:13, textAlign:'center', cursor:'pointer',
  color:'rgba(255,255,255,.65)',
}

export default function AuthPage({ setUser, go, showToast }) {
  const [step, setStep] = useState('phone') // phone | code | name
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState(['','','',''])
  const [name, setName] = useState('')
  const [photoData, setPhotoData] = useState('')
  const fileRef = useRef()
  const codeRefs = [useRef(), useRef(), useRef(), useRef()]

  const toCode = () => {
    if (phone.length < 9) { showToast('⚠️','9 цифра жазыңыз'); return }
    setStep('code')
    setTimeout(() => codeRefs[0].current?.focus(), 100)
  }

  const handleCode = (val, i) => {
    const v = val.replace(/\D/g,'').slice(0,1)
    const next = [...code]; next[i] = v; setCode(next)
    if (v && i < 3) codeRefs[i+1].current?.focus()
    if (next.join('').length === 4) setTimeout(() => verifyCode(next), 300)
  }

  const verifyCode = (c) => {
    const s = (c || code).join('')
    if (s.length < 4) { showToast('⚠️','4 цифра жазыңыз'); return }
    if (['700123456','555987654'].includes(phone)) {
      enterApp('Айбек','')
    } else {
      setStep('name')
    }
  }

  const handlePhoto = (e) => {
    const file = e.target.files[0]; if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => { setPhotoData(ev.target.result); showToast('✅','Сүрөт тандалды') }
    reader.readAsDataURL(file)
  }

  const enterApp = (nm, photo) => {
    const n = nm || name.trim() || 'Жолоочу'
    setUser(u => ({ ...u, name: n, photo: photo || photoData, phone, loggedIn: true }))
    go('home')
    showToast('🎉','Кош келиңиз, ' + n + '!')
  }

  return (
    <div style={{ position:'fixed', inset:0, background:'linear-gradient(155deg,#09091a,#141826,#0c0e1e)', display:'flex', alignItems:'center', justifyContent:'center', padding:28, overflow:'auto' }}>
      {/* bg circles */}
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(255,208,0,.07),transparent 70%)', top:-120, left:-100, pointerEvents:'none' }}/>
      <div style={{ position:'absolute', width:350, height:350, borderRadius:'50%', background:'radial-gradient(circle,rgba(67,97,238,.07),transparent 70%)', bottom:-60, right:-70, pointerEvents:'none' }}/>

      <div style={{ width:'100%', maxWidth:360, display:'flex', flexDirection:'column', alignItems:'center', position:'relative' }}>
        {/* Logo */}
        <div style={{ position:'relative', marginBottom:22 }}>
          <div style={{ position:'absolute', width:110, height:110, borderRadius:'50%', border:'1.5px solid rgba(255,208,0,.18)', top:-17, left:-17, animation:'ringPulse 3s infinite' }}/>
          <div style={{ width:76, height:76, borderRadius:24, background:'var(--y)', display:'grid', placeItems:'center', boxShadow:'0 12px 40px rgba(255,208,0,.4),0 0 0 14px rgba(255,208,0,.07)' }}>
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="rgba(7,8,15,.85)" strokeWidth="2.2" strokeLinecap="round">
              <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1l3-4h8l3 4h1a2 2 0 012 2v6a2 2 0 01-2 2h-2"/>
              <circle cx="8" cy="14" r="1.5" fill="rgba(7,8,15,.85)" stroke="none"/>
              <circle cx="16" cy="14" r="1.5" fill="rgba(7,8,15,.85)" stroke="none"/>
            </svg>
          </div>
        </div>

        <div style={{ fontSize:30, fontWeight:900, letterSpacing:'-.6px', textAlign:'center', marginBottom:7, background:'linear-gradient(135deg,#fff,rgba(255,255,255,.72))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>ТаксоПарк</div>
        <div style={{ fontSize:13, color:'rgba(255,255,255,.44)', textAlign:'center', lineHeight:1.65, marginBottom:34, maxWidth:280 }}>Бишкектеги эң ишенимдүү такси кызматы. Тез, арзан, коопсуз.</div>

        <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:12 }}>
          {/* PHONE */}
          {step === 'phone' && <>
            <div>
              <div style={{ fontSize:10, fontWeight:600, color:'rgba(255,255,255,.4)', textTransform:'uppercase', letterSpacing:'.9px', marginBottom:6 }}>Телефон номериңиз</div>
              <div style={{ position:'relative' }}>
                <span style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', fontSize:13, color:'rgba(255,255,255,.5)', pointerEvents:'none' }}>🇰🇬 +996</span>
                <input style={{ ...inp, paddingLeft:88 }} type="tel" placeholder="700 000 000" maxLength={9}
                  value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g,'').slice(0,9))}
                  onKeyDown={e => e.key==='Enter' && toCode()}
                />
              </div>
            </div>
            <button style={btn} onClick={toCode}>Улантуу →</button>
            <div style={{ textAlign:'center', fontSize:11, color:'rgba(255,255,255,.24)' }}>же</div>
            <button style={sec} onClick={() => enterApp('Мейман','')}>👤 Мейман катары кирүү</button>
            <div style={{ fontSize:10, color:'rgba(255,255,255,.25)', textAlign:'center', lineHeight:1.7, marginTop:8 }}>
              Улантуу менен сиз <b style={{ color:'rgba(255,208,0,.65)' }}>Колдонуу шарттарын</b> жана <b style={{ color:'rgba(255,208,0,.65)' }}>Купуялык саясатты</b> кабыл алдыңыз
            </div>
          </>}

          {/* CODE */}
          {step === 'code' && <>
            <div style={{ fontSize:12, color:'rgba(255,255,255,.38)', textAlign:'center', lineHeight:1.6 }}>
              +996 <b style={{ color:'rgba(255,255,255,.7)' }}>{phone}</b> номерине SMS жөнөтүлдү<br/>
              <small style={{ color:'rgba(255,255,255,.25)' }}>Тест: каалаган 4 цифра</small>
            </div>
            <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
              {code.map((c, i) => (
                <input key={i} ref={codeRefs[i]} style={{ width:54, height:56, background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.13)', borderRadius:13, textAlign:'center', fontSize:22, fontWeight:700, color:'#fff', fontFamily:"'JetBrains Mono',monospace", outline:'none' }}
                  maxLength={1} type="tel" value={c}
                  onChange={e => handleCode(e.target.value, i)}
                />
              ))}
            </div>
            <button style={btn} onClick={() => verifyCode()}>Тастыктоо</button>
            <button style={sec} onClick={() => setStep('phone')}>← Артка</button>
          </>}

          {/* NAME */}
          {step === 'name' && <>
            <div>
              <div style={{ fontSize:10, fontWeight:600, color:'rgba(255,255,255,.4)', textTransform:'uppercase', letterSpacing:'.9px', marginBottom:6 }}>Атыңыз</div>
              <input style={inp} type="text" placeholder="Атыңызды жазыңыз..."
                value={name} onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key==='Enter' && enterApp()}
              />
            </div>
            <div>
              <div style={{ fontSize:10, fontWeight:600, color:'rgba(255,255,255,.4)', textTransform:'uppercase', letterSpacing:'.9px', marginBottom:6 }}>Профиль сүрөтү (милдеттүү эмес)</div>
              <button style={sec} onClick={() => fileRef.current.click()}>📷 Сүрөт тандоо</button>
              <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={handlePhoto}/>
            </div>
            <button style={btn} onClick={() => enterApp()}>Баштоо 🚕</button>
          </>}
        </div>
      </div>
    </div>
  )
}
