import { useState, useEffect } from 'react'
import AuthPage    from './pages/AuthPage.jsx'
import HomePage    from './pages/HomePage.jsx'
import AddressPage from './pages/AddressPage.jsx'
import TariffPage  from './pages/TariffPage.jsx'
import SearchPage  from './pages/SearchPage.jsx'
import DriverPage  from './pages/DriverPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import AiPage      from './pages/AiPage.jsx'
import ParkPage    from './pages/ParkPage.jsx'
import BottomNav   from './components/BottomNav.jsx'
import Toast       from './components/Toast.jsx'

const SAVED_USER = () => {
  try { return JSON.parse(localStorage.getItem('taxo_user') || 'null') } catch { return null }
}
const SAVED_PAGE = () => localStorage.getItem('taxo_page') || 'auth'

export default function App() {
  const saved = SAVED_USER()
  const [page, setPage] = useState(saved?.loggedIn ? (SAVED_PAGE() === 'auth' ? 'home' : SAVED_PAGE()) : 'auth')
  const [toast, setToast] = useState({ visible:false, icon:'', msg:'' })
  const [user, setUser] = useState(saved || {
    name:'', photo:'', phone:'', totalTrips:0, totalSpent:0, loggedIn:false
  })
  const [order, setOrder] = useState({
    from:'', to:'', fromCoords:null, toCoords:null, tariff:'co', km:0
  })

  // Сakta user & page
  useEffect(() => {
    localStorage.setItem('taxo_user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    if (!['search','driver'].includes(page))
      localStorage.setItem('taxo_page', page)
  }, [page])

  const showToast = (icon, msg) => {
    setToast({ visible:true, icon, msg })
    setTimeout(() => setToast(t => ({ ...t, visible:false })), 2700)
  }

  const go = (p) => setPage(p)
  const ctx = { user, setUser, order, setOrder, go, showToast }

  const noNav = ['auth','search','driver']

  return (
    <div style={{ position:'relative', height:'100%', overflow:'hidden' }}>
      {page === 'auth'    && <AuthPage    {...ctx} />}
      {page === 'home'    && <HomePage    {...ctx} />}
      {page === 'address' && <AddressPage {...ctx} />}
      {page === 'tariff'  && <TariffPage  {...ctx} />}
      {page === 'search'  && <SearchPage  {...ctx} />}
      {page === 'driver'  && <DriverPage  {...ctx} />}
      {page === 'profile' && <ProfilePage {...ctx} />}
      {page === 'ai'      && <AiPage      {...ctx} />}
      {page === 'park'    && <ParkPage    {...ctx} />}
      {user.loggedIn && !noNav.includes(page) && (
        <BottomNav page={page} go={go} />
      )}
      <Toast {...toast} />
    </div>
  )
}
