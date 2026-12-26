import { useMemo, useState } from 'react'
import { ArrowUpRight, BookOpenCheck, FileSearch, FileText, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Calendar from '../components/Calendar'
import SectionHeading from '../components/SectionHeading'
import { school } from '../data/schoolData'

const circularCategories = ['All', 'Date Sheets', 'Syllabus']
const publishedCirculars = []

export default function Academics() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const documents = useMemo(() => publishedCirculars.filter((item) => (category === 'All' || item.category === category) && `${item.title} ${item.className} ${item.session}`.toLowerCase().includes(query.toLowerCase())), [category, query])
  return (
    <>
      <section className="page-hero academics-page-hero page-shell"><span className="eyebrow"><i /> Academics</span><h1>Strong foundations for <em>what comes next.</em></h1><p>ST. JR PUBLIC SCHOOL focuses on academic excellence and extracurricular activities through a learning journey from Playgroup to Class 8th.</p><div className="academic-overview-pills"><span><BookOpenCheck size={16} /> CBSE Pattern</span><i /><span>Playgroup to Class 8th</span></div></section>
      <section className="academic-values section-space"><div className="page-shell academic-values__inner"><div className="academic-values__lead"><span className="eyebrow eyebrow--gold"><i /> Our academic focus</span><h2>Learning is a journey made up of many discoveries.</h2></div><div className="academic-values__list">{school.focus.slice(0, 4).map((item, index) => <div key={item}><span>0{index + 1}</span><b>{item}</b><Sparkles size={15} /></div>)}</div></div></section>
      <section className="achievement-section page-shell section-space"><div className="achievement-card"><div className="achievement-card__mark"><ShieldCheck size={26} /></div><div><span className="eyebrow"><i /> Achievements</span><h2>Verified student achievements will be shared here.</h2><p>No topper or examination result information has been supplied for publication. This section will be updated when management confirms relevant achievements and supporting details.</p></div><span className="achievement-card__status">Awaiting verified information</span></div></section>
      <section id="calendar" className="calendar-section section-space"><div className="page-shell"><div className="section-row"><SectionHeading eyebrow="Plan ahead" title="Academic calendar." description="A calendar experience ready for confirmed activities, holidays, examination dates, and school events." /><span className="section-aside">Interactive monthly view</span></div><Calendar /></div></section>
      <section id="circulars" className="circulars-section page-shell section-space"><div className="section-row"><SectionHeading eyebrow="Stay informed" title="Circulars & announcements." description="Official date sheets and syllabus documents will appear here once they are provided by the school." /><span className="circular-docs-count"><FileText size={16} /> {documents.length} documents</span></div><div className="circular-toolbar"><div className="circular-tabs" role="group" aria-label="Filter circular documents">{circularCategories.map((item) => <button key={item} type="button" className={category === item ? 'circular-tab--active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="circular-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search circulars" aria-label="Search circulars" /></label></div>{documents.length ? <div className="circular-list">{documents.map((item) => <article className="circular-card" key={item.id}><FileText size={20} /><div><h3>{item.title}</h3><p>{item.className} · {item.session} · {item.date}</p></div><a href={item.file} download>Download PDF <ArrowUpRight size={15} /></a></article>)}</div> : <div className="circular-empty"><span><FileSearch size={25} /></span><h3>{query ? 'No matching documents' : 'No official documents have been added yet.'}</h3><p>{query ? 'Try another search, or clear the search field.' : 'Date sheets and syllabus PDFs will be listed here with their class, session, and publication date.'}</p><Link to="/contact">Ask the school for current documents <ArrowUpRight size={15} /></Link></div>}</section>
      <section className="academics-contact page-shell"><div><span className="eyebrow"><i /> Keep exploring</span><h2>Learning, activity, and growth go hand in hand.</h2></div><Link className="button button--nav" to="/admissions#enquiry">Enquire for admission <ArrowUpRight size={17} /></Link></section>
    </>
  )
}
