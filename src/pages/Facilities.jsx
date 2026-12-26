import { ArrowUpRight, BookOpen, Dumbbell, FlaskConical, HeartHandshake, Laptop, Monitor, Shapes, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { proposedFacilities } from '../data/schoolData'

const icons = { Monitor, BookOpen, FlaskConical, Laptop, Dumbbell, Shapes, Sparkles, HeartHandshake }

export default function Facilities() {
  return (
    <>
      <section className="page-hero facilities-page-hero page-shell"><span className="eyebrow"><i /> School life</span><h1>Spaces and experiences <em>to explore.</em></h1><p>Explore suggested areas for learning and activities. Facility information is awaiting confirmation from school management.</p><div className="page-hero__line"><span>Learning</span><i /><span>Activities</span><i /><span>Student life</span></div></section>
      <section className="facilities-intro page-shell section-space"><div><SectionHeading eyebrow="A note on these categories" title="A starting point for a fuller picture." description="The sections below are proposed content categories, not confirmed school facilities." /></div><div className="facility-confirm-note"><span>i</span><p>Every category and image is illustrative. Please confirm facility details with the school before relying on them.</p></div></section>
      <section className="facility-list-section page-shell">{proposedFacilities.map((facility, index) => { const Icon = icons[facility.icon]; return <article className={`facility-feature ${index % 2 ? 'facility-feature--reverse' : ''}`} key={facility.title}><div className="facility-feature__image"><img src={facility.image} alt={`Placeholder image representing ${facility.title.toLowerCase()}`} loading="lazy" /><span className="facility-image-label">Illustrative placeholder image</span><span className="facility-image-number">0{index + 1} / 08</span></div><div className="facility-feature__copy"><span className="facility-icon"><Icon size={20} /></span><span className="eyebrow"><i /> Proposed category</span><h2>{facility.title}</h2><p>{facility.text}</p><span className="facility-confirmed"><i /> Awaiting school confirmation</span></div></article> })}</section>
      <section className="facilities-end page-shell section-space"><div><span className="eyebrow"><i /> Find out more</span><h2>Ask the school about its learning environment.</h2><p>The school can share current information about its facilities and activities.</p></div><Link className="button button--nav" to="/contact">Contact the school <ArrowUpRight size={17} /></Link></section>
    </>
  )
}
