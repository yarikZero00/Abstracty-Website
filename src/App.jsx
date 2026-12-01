import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import PrivacyPolicy from './pages/PrivacyPolicy'

/* Керує прокруткою при переходах:
   - перехід на іншу сторінку (/privacy) — вгору;
   - перехід на /#about, /#services, /#contacts — плавно до секції;
   - /#top — на самий верх. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const prevPath = useRef(pathname)

  useEffect(() => {
    const pathChanged = prevPath.current !== pathname
    prevPath.current = pathname

    if (hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    if (pathChanged) window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}

function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Contacts />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        {/* Будь-який інший шлях — на головну */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  )
}