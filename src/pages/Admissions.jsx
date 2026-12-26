import { ArrowUpRight, Check, CircleHelp, FileText, Landmark, NotebookTabs, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import AdmissionForm from '../components/AdmissionForm'
import SectionHeading from '../components/SectionHeading'
import { school } from '../data/schoolData'

const infoCards = [
  { icon: UsersRound, title: 'Admission process', text: 'Please contact the school for the current admission steps and availability.' },
  { icon: FileText, title: 'Required documents', text: 'The official document checklist has not been supplied. Confirm requirements with the school.' },
  { icon: CircleHelp, title: 'Age eligibility', text: 'Age criteria are not published here. Contact the school for class-specific guidance.' },
  { icon: Landmark, title: 'Important information', text: 'Admission policies and timelines should be confirmed directly with school management.' },
]
const resources = [
  { icon: FileText, title: 'Fee structure', text: 'Official fee information has not been supplied.' },
  { icon: NotebookTabs, title: 'School prospectus', text: 'A downloadable prospectus can be added when the school provides the document.' },
  { icon: CircleHelp, title: 'Frequently asked questions', text: 'Contact the school for answers to current admission questions.' },
  { icon: Landmark, title: 'Fee payment information', text: 'Please confirm payment details directly with the school.' },
]

export default function Admissions() {
  return (
    <>
      <section className="admissions-hero page-shell"><div className="admissions-hero__copy"><span className="eyebrow"><i /> Admissions</span><h1>Start your child’s journey <em>towards excellence.</em></h1><p>Explore a learning journey from Playgroup to Class 8th at ST. JR PUBLIC SCHOOL, following the CBSE pattern.</p><div className="admissions-hero__meta"><span><b>01</b> Share an enquiry</span><span><b>02</b> Speak with the school</span></div><a className="button button--nav button--large" href="#enquiry">Start an enquiry <ArrowUpRight size={17} /></a></div><div className="admissions-hero__art"><div className="admissions-art__frame"><div className="admissions-art__circle"><span>Learn</span><i>✳</i><span>Grow</span></div><span className="admissions-art__caption">A thoughtful beginning</span></div><span className="admissions-art__aside">ST. JR / ADMISSIONS</span></div></section>
      <section id="enquiry" className="enquiry-section page-shell section-space"><div className="enquiry-context"><span className="eyebrow"><i /> Take the first step</span><h2>Let’s begin with a conversation.</h2><p>Share your details and the class you are interested in. This form is currently in demonstration mode and does not deliver enquiries to the school.</p><div className="enquiry-context__note"><span className="enquiry-context__icon">✳</span><div><b>Looking for {school.level}?</b><p>Use the form to prepare an enquiry. Contact details and admission availability should be confirmed with the school.</p></div></div><div className="enquiry-context__contact"><span>Prefer to get in touch directly?</span><Link to="/contact">View contact information <ArrowUpRight size={15} /></Link></div></div><div className="form-panel"><AdmissionForm /></div></section>
      <section className="admission-info-section section-space"><div className="page-shell"><div className="section-row"><SectionHeading eyebrow="What to know" title="Admission information, clearly presented." description="A few helpful starting points. Please confirm current details with the school." /><span className="section-aside">Official policies pending</span></div><div className="admission-info-grid">{infoCards.map(({ icon: Icon, title, text }, index) => <article className="admission-info-card" key={title}><span className="info-number">0{index + 1}</span><span className="info-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p><span className="info-state"><i /> Details to be confirmed</span></article>)}</div></div></section>
      <section id="resources" className="resources-section page-shell section-space"><div className="section-row"><SectionHeading eyebrow="Admission resources" title="The details parents need, in one place." description="School documents can be added here when supplied by management." /><Link to="/contact" className="text-link">Ask the school <ArrowUpRight size={15} /></Link></div><div className="resource-grid">{resources.map(({ icon: Icon, title, text }) => <article className="resource-card" key={title}><span className="resource-icon"><Icon size={20} /></span><div><h3>{title}</h3><p>{text}</p><span className="resource-pending"><i /> Not yet provided</span></div></article>)}</div></section>
      <section className="admission-last page-shell"><div className="admission-last__icon"><Check size={24} /></div><div><span className="eyebrow"><i /> Here to help</span><h2>Have a question before you apply?</h2><p>Visit the contact page to find the school’s supplied location link and see which contact details still need to be confirmed.</p></div><Link className="button button--nav" to="/contact">Contact the school <ArrowUpRight size={17} /></Link></section>
    </>
  )
}
