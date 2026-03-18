
export default function Toast({ visible, icon, msg }) {
  return (
    <div style={{
      position:'fixed', top:14, left:'50%',
      transform:`translateX(-50%) translateY(${visible ? 0 : -20}px)`,
      background:'var(--t1)', color:'#fff',
      padding:'11px 20px', borderRadius:14,
      fontSize:12, fontWeight:600,
      pointerEvents:'none',
      opacity: visible ? 1 : 0,
      transition:'opacity .25s, transform .25s',
      zIndex:9999, whiteSpace:'nowrap',
      display:'flex', alignItems:'center', gap:8,
      boxShadow:'0 6px 28px rgba(0,0,0,.3)',
    }}>
      <span>{icon}</span><span>{msg}</span>
    </div>
  )
}
