import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Admissions from './pages/Admissions'
import Academics from './pages/Academics'
import Facilities from './pages/Facilities'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Policy from './pages/Policy'
import WhatsAppFloat from './components/WhatsAppFloat'

const titles = {
  '/': 'ST. JR PUBLIC SCHOOL | Building Bright Futures',
  '/about': 'About Us | ST. JR PUBLIC SCHOOL',
  '/admissions': 'Admissions | ST. JR PUBLIC SCHOOL',
  '/academics': 'Academics | ST. JR PUBLIC SCHOOL',
  '/facilities': 'Facilities | ST. JR PUBLIC SCHOOL',
  '/gallery': 'Gallery | ST. JR PUBLIC SCHOOL',
  '/contact': 'Contact Us | ST. JR PUBLIC SCHOOL',
  '/privacy': 'Privacy Policy | ST. JR PUBLIC SCHOOL',
  '/terms': 'Terms & Conditions | ST. JR PUBLIC SCHOOL',
}

function RouteEffects() {
  const location = useLocation()
  useEffect(() => {
    document.title = titles[location.pathname] || 'ST. JR PUBLIC SCHOOL'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = `Learn about ${titles[location.pathname] || 'ST. JR PUBLIC SCHOOL'}. Explore admissions, academics, school life, and contact information.`
    const timeout = window.setTimeout(() => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    }, 30)
    return () => window.clearTimeout(timeout)
  }, [location.pathname, location.hash])
  return null
}

function NotFound() {
  return <section className="policy-page page-shell"><span className="eyebrow"><i /> Page not found</span><h1>Let’s find <em>your way back.</em></h1><p>The page you’re looking for is not available.</p><a className="button button--nav" href="/">Return home <ArrowUpRight size={16} /></a></section>
}

export default function App() {
  return <><RouteEffects /><Navbar /><main><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/admissions" element={<Admissions />} /><Route path="/academics" element={<Academics />} /><Route path="/facilities" element={<Facilities />} /><Route path="/gallery" element={<Gallery />} /><Route path="/contact" element={<Contact />} /><Route path="/privacy" element={<Policy />} /><Route path="/terms" element={<Policy />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /><WhatsAppFloat /></>
}
