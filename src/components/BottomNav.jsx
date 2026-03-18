export default function BottomNav({ page, go }) {
  const ni = (active) => ({
    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
    padding: '6px 0 4px', border: 'none', background: 'transparent', cursor: 'pointer',
    color: active ? 'var(--t1)' : 'var(--t3)',
    fontFamily: "'Outfit',sans-serif", transition: '.15s',
  })
  const SAFE = 'env(safe-area-inset-bottom,0px)'

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      height: `calc(64px + ${SAFE})`,
      background: '#fff',
      borderTop: '1.5px solid var(--brd)',
      display: 'flex', alignItems: 'flex-start', paddingTop: 6,
      zIndex: 200,
      boxShadow: '0 -3px 24px rgba(0,0,0,.07)',
      paddingBottom: SAFE,
    }}>

      <button style={ni(page === 'home')} onClick={() => go('home')}>
        <span style={{ fontSize: 22 }}>🗺️</span>
        <span style={{ fontSize: 10, fontWeight: 500 }}>Карта</span>
      </button>

      <button style={ni(page === 'park')} onClick={() => go('park')}>
        <span style={{ fontSize: 22 }}>🏢</span>
        <span style={{ fontSize: 10, fontWeight: 500 }}>Парктар</span>
      </button>

      {/* Center order button */}
      <button
        style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, cursor: 'pointer', border: 'none', background: 'transparent', padding: 0 }}
        onClick={() => go('address')}
      >
        <div style={{
          width: 54, height: 54, borderRadius: '50%',
          background: 'var(--y)', display: 'grid', placeItems: 'center',
          fontSize: 25, boxShadow: '0 5px 24px rgba(255,208,0,.55)',
          marginTop: -22, border: '3px solid #fff', transition: '.15s',
        }}>🚕</div>
        <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--y)', marginTop: 1 }}>Заказ</span>
      </button>

      <button style={ni(page === 'ai')} onClick={() => go('ai')}>
        <span style={{ fontSize: 22, position: 'relative' }}>
          🤖
          <span style={{ position: 'absolute', top: -2, right: -5, width: 15, height: 15, borderRadius: '50%', background: 'var(--r)', fontSize: 8, fontWeight: 700, color: '#fff', display: 'grid', placeItems: 'center' }}>AI</span>
        </span>
        <span style={{ fontSize: 10, fontWeight: 500 }}>AI чат</span>
      </button>

      <button style={ni(page === 'profile')} onClick={() => go('profile')}>
        <span style={{ fontSize: 22 }}>👤</span>
        <span style={{ fontSize: 10, fontWeight: 500 }}>Профиль</span>
      </button>
    </nav>
  )
}
