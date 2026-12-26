import { ArrowUpRight } from 'lucide-react'

const featureIcons = {
  academic: '01', holistic: '02', activity: '03', student: '04',
}

export default function FeatureCard({ number, title, text, icon = 'academic' }) {
  return (
    <article className="feature-card">
      <div className="feature-card__top"><span>{number || featureIcons[icon]}</span><ArrowUpRight size={17} /></div>
      <div className="feature-card__icon" aria-hidden="true">{icon === 'academic' ? 'A+' : icon === 'holistic' ? '✳' : icon === 'activity' ? '↗' : '◎'}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}
