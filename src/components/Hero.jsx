import { ArrowDown, ArrowUpRight, BookOpenCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { placeholderImages, school } from '../data/schoolData'

export default function Hero() {
  return (
    <section className="hero" style={{ '--hero-image': `url("${placeholderImages.hero}")` }}>
      <div className="hero__texture" aria-hidden="true" />
      <div className="hero__content page-shell">
        <div className="hero__copy">
          <div className="hero__badge"><span /> Admissions information available</div>
          <span className="hero__overline">A brighter beginning starts here</span>
          <h1>Building bright futures <em>through education.</em></h1>
          <p>At {school.name}, we believe in nurturing young minds through academic excellence, meaningful activities, and holistic development.</p>
          <div className="hero__actions">
            <Link className="button button--gold button--large" to="/admissions#enquiry">Enquire for Admission <ArrowUpRight size={18} /></Link>
            <Link className="button button--glass button--large" to="/about">Explore our school <ArrowDown size={16} /></Link>
          </div>
          <div className="hero__note"><BookOpenCheck size={17} /><span>{school.level}<i />{school.curriculum}</span></div>
        </div>
        <div className="hero__side-note"><span>01 / 07</span><i />Learning with purpose</div>
      </div>
      <div className="hero__bottom page-shell"><span>Curiosity, confidence, character.</span><span className="hero__scroll">Scroll to explore <ArrowDown size={14} /></span></div>
    </section>
  )
}
