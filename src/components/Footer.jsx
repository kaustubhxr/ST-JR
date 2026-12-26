import { ArrowUpRight, MapPin, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand'
import { navigation, school } from '../data/schoolData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-shell">
        <div className="footer-brand-column">
          <Brand footer />
          <p className="footer-intro">A learning community for young minds, from Playgroup to Class 8th, following the CBSE pattern.</p>
          <Link to="/contact" className="footer-location"><MapPin size={15} /> Contact the school <MoveUpRight size={14} /></Link>
        </div>
        <div className="footer-link-column">
          <h3>Explore</h3>
          {navigation.slice(0, 4).map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
        </div>
        <div className="footer-link-column">
          <h3>Discover</h3>
          {navigation.slice(4).map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
        </div>
        <div className="footer-link-column footer-link-column--highlight">
          <span className="footer-eyebrow">Your next step</span>
          <h3>Let’s talk about your child’s future.</h3>
          <Link className="button button--gold" to="/admissions#enquiry">Admission enquiry <ArrowUpRight size={16} /></Link>
          <Link to="/academics#calendar">Academic calendar</Link>
          <Link to="/academics#circulars">Circulars & documents</Link>
          <Link to="/admissions#resources">Prospectus & resources</Link>
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <p>© {CURRENT_YEAR} {school.name}. All rights reserved.</p>
        <div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
      </div>
    </footer>
  )
}
