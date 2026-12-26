import { ArrowUpRight, BookOpenCheck, Brain, HeartHandshake, Lightbulb, UsersRound } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { school } from '../data/schoolData'

const approach = [
  { icon: BookOpenCheck, title: 'Academic learning', text: 'Supporting students as they build knowledge and a strong foundation across their school years.' },
  { icon: Lightbulb, title: 'Interactive learning', text: 'Encouraging curiosity, questions, and active participation in the learning process.' },
  { icon: UsersRound, title: 'Activities and expression', text: 'Making space for extracurricular activities and opportunities to discover personal interests.' },
  { icon: Brain, title: 'Character and confidence', text: 'Helping students develop responsibility, confidence, and a positive approach to learning.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero page-shell"><span className="eyebrow"><i /> About the school</span><h1>Every child has a story <em>worth nurturing.</em></h1><p>ST. JR PUBLIC SCHOOL is a learning community for children from Playgroup to Class 8th, following the CBSE pattern.</p><div className="page-hero__line"><span>Our story</span><i /><span>Our people</span><i /><span>Our approach</span></div></section>
      <section className="about-intro page-shell section-space"><div className="about-intro__image"><div className="about-image-shape"><span>Growing<br />together</span></div><div className="about-image-caption">A learning community · Playgroup to Class 8th</div></div><div className="about-intro__copy"><SectionHeading eyebrow="Who we are" title="Learning that makes room for the whole child." /><p className="copy-lead">At ST. JR PUBLIC SCHOOL, education brings together academic learning, meaningful activities, and the development of each student.</p><p>Following the CBSE pattern, the school offers a learning journey from Playgroup through Class 8th. The school’s educational focus includes academic excellence, extracurricular activities, interactive learning, holistic student development, and character building.</p><div className="about-pill"><HeartHandshake size={19} /><span>A supportive environment for learning and growth</span></div></div></section>
      <section className="vision-section section-space"><div className="page-shell vision-grid"><article className="vision-card vision-card--navy"><span className="vision-number">01 / VISION</span><span className="vision-mark">↗</span><h2>Looking ahead.</h2><p>“{school.vision}”</p><span className="proposed-copy-label">{school.visionMissionStatus}</span></article><article className="vision-card vision-card--light"><span className="vision-number">02 / MISSION</span><span className="vision-mark">✳</span><h2>How we grow.</h2><p>“{school.mission}”</p><span className="proposed-copy-label">{school.visionMissionStatus}</span></article></div></section>
      <section className="management-section page-shell section-space"><div className="section-row"><SectionHeading eyebrow="The school team" title="Meet the school management." description="The people named by the school to guide its learning community." /><span className="management-aside"><UsersRound size={17} /> School management</span></div><div className="management-grid">{school.management.map((person, index) => <motion.article className="manager-card" key={person.role} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.06 }}><div className="manager-card__photo"><img src={person.image} alt={person.alt} loading="lazy" /><span className="manager-photo-note">Illustrative placeholder</span></div><div className="manager-card__info"><span>{person.role}</span><h3>{person.name}</h3><ArrowUpRight size={17} /></div></motion.article>)}</div></section>
      <section className="approach-section section-space"><div className="page-shell"><div className="section-row"><SectionHeading eyebrow="How we learn" title="An approach built around growth." description="Education reaches beyond lessons. We value academics alongside activities and the skills that help students grow." /><span className="approach-aside">Academic + extracurricular</span></div><div className="approach-grid">{approach.map(({ icon: Icon, title, text }, index) => <article className="approach-card" key={title}><div className="approach-card__top"><Icon size={21} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="about-end page-shell section-space"><div><span className="eyebrow"><i /> From first steps onward</span><h2>A school experience shaped by curiosity and care.</h2></div><Link className="button button--nav" to="/admissions#enquiry">Ask about admissions <ArrowUpRight size={17} /></Link></section>
    </>
  )
}
