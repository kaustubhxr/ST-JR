import { ArrowRight, ArrowUpRight, BookOpen, Compass, Heart, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import { placeholderImages, school } from '../data/schoolData'

const features = [
  { title: 'Academic excellence', icon: 'academic', text: 'Build a strong foundation with purposeful learning and steady academic growth.' },
  { title: 'Holistic development', icon: 'holistic', text: 'Make room for confidence, character, creativity, and the interests children discover.' },
  { title: 'Activity-based learning', icon: 'activity', text: 'Bring ideas to life through participation, exploration, and meaningful activities.' },
  { title: 'Student-centred education', icon: 'student', text: 'Support each child’s curiosity, progress, and individual development.' },
]
const journey = ['Playgroup', 'Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8']
const lifeCards = [
  { title: 'Learning together', label: 'Classroom activities', image: placeholderImages.learning, icon: BookOpen },
  { title: 'Space to discover', label: 'Creative learning', image: placeholderImages.creative, icon: Sparkles },
  { title: 'Move with confidence', label: 'Sports & activities', image: placeholderImages.sports, icon: Compass },
]

export default function Home() {
  return (
    <>
      <Hero />
      <section className="welcome-section page-shell section-space">
        <div className="welcome-photo-wrap"><div className="welcome-photo"><img src={placeholderImages.learning} alt="Representative placeholder image of a young student learning" loading="lazy" /></div><div className="photo-stamp"><span>Learn</span><i>·</i><span>Grow</span><i>·</i><span>Belong</span></div><span className="image-caption">Representative placeholder image</span></div>
        <div className="welcome-copy"><SectionHeading eyebrow="A place to begin" title="Welcome to ST. JR PUBLIC SCHOOL" description="A thoughtful start to a lifelong love of learning." /><p>ST. JR PUBLIC SCHOOL provides education from Playgroup to Class 8th following the CBSE pattern. We value a strong academic foundation, learning through activities, growing confidence, and attention to each child’s development.</p><div className="welcome-points"><div><span className="welcome-point-icon"><BookOpen size={18} /></span><b>Strong foundations</b><small>Learning built step by step</small></div><div><span className="welcome-point-icon"><Heart size={18} /></span><b>Supportive learning</b><small>Space to participate and grow</small></div></div><Link className="text-link" to="/about">More about our school <ArrowRight size={16} /></Link></div>
      </section>

      <section className="why-section section-space">
        <div className="page-shell"><div className="section-row"><SectionHeading eyebrow="What guides us" title="Learning for every part of life." description="A school experience shaped around academics, activities, and the growth of the whole child." /><span className="section-aside">01 <i /> The ST. JR approach</span></div><div className="feature-grid">{features.map((feature, index) => <motion.div key={feature.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.06 }}><FeatureCard number={`0${index + 1}`} {...feature} /></motion.div>)}</div></div>
      </section>

      <section className="journey-section page-shell section-space">
        <div className="journey-intro"><SectionHeading eyebrow="The learning journey" title="Room to grow, year by year." description="From the first classroom experiences through Class 8th, each stage opens up new skills and possibilities." /><Link className="text-link" to="/academics">Explore academics <ArrowRight size={16} /></Link></div>
        <div className="journey-map"><div className="journey-line" aria-hidden="true" />{journey.map((level, index) => <div className={`journey-item ${index === 0 || index === journey.length - 1 ? 'journey-item--edge' : ''}`} key={level}><span className="journey-dot">{index === 0 ? '✳' : String(index + 1).padStart(2, '0')}</span><b>{level}</b>{index === 0 && <small>First steps</small>}{index === journey.length - 1 && <small>Class 8th</small>}</div>)}</div>
        <div className="journey-footnote"><span>{school.curriculum}</span><i /> Education from {school.level}</div>
      </section>

      <section className="life-section section-space">
        <div className="page-shell"><div className="section-row"><SectionHeading eyebrow="Everyday school life" title="More ways to learn, explore, and grow." description="Activities and experiences can help children connect ideas, express themselves, and build confidence." /><Link className="text-link" to="/gallery">View the gallery <ArrowRight size={16} /></Link></div><div className="life-grid">{lifeCards.map(({ title, label, image, icon: Icon }, index) => <article className={`life-card life-card--${index + 1}`} key={title}><div className="life-card__image"><img src={image} alt={`Representative placeholder image for ${label.toLowerCase()}`} loading="lazy" /><span className="image-caption">Placeholder image</span></div><div className="life-card__meta"><span><Icon size={15} />{label}</span><ArrowUpRight size={18} /></div><h3>{title}</h3></article>)}</div></div>
      </section>

      <section className="admission-cta page-shell section-space"><div className="admission-cta__inner"><div className="cta-sun" aria-hidden="true">✳</div><span className="eyebrow eyebrow--gold"><i /> The next chapter begins here</span><h2>Give your child the foundation for a <em>brighter future.</em></h2><p>Take the first step towards your child’s educational journey with ST. JR PUBLIC SCHOOL.</p><Link className="button button--gold button--large" to="/admissions#enquiry">Submit admission enquiry <ArrowUpRight size={18} /></Link><span className="cta-arc" aria-hidden="true" /></div></section>

      <section className="contact-preview page-shell section-space"><div className="contact-preview__copy"><SectionHeading eyebrow="Let’s connect" title="A conversation can be a good first step." description="Get in touch with ST. JR PUBLIC SCHOOL to ask about admission information." /><Link className="button button--nav" to="/contact">Contact the school <ArrowUpRight size={17} /></Link></div><div className="map-preview"><div className="map-preview__grid" aria-hidden="true" /><div className="map-pin"><span>ST. JR</span><i /></div><div className="map-preview__label"><span>School location</span><b>Location details to be confirmed</b></div><a href="https://share.google/bj4n4ynjlfBzz6s3U" target="_blank" rel="noreferrer" className="map-preview__open">Open location <ArrowUpRight size={15} /></a></div></section>
    </>
  )
}
