import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Policy() {
  const { pathname } = useLocation()
  const isPrivacy = pathname === '/privacy'
  const title = isPrivacy ? 'Privacy policy' : 'Terms & conditions'
  return <section className="policy-page page-shell"><Link to="/" className="text-link"><ArrowLeft size={15} /> Back to home</Link><span className="eyebrow"><i /> {title}</span><h1>{title} <em>content pending.</em></h1><p>School-approved {title.toLowerCase()} content has not been provided. This page is a placeholder and should be completed by ST. JR PUBLIC SCHOOL before publication.</p><Link className="button button--nav" to="/contact">Contact the school</Link></section>
}
