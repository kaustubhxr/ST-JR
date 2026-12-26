import { useState } from 'react'
import { Link } from 'react-router-dom'
import { school } from '../data/schoolData'

export default function Brand({ footer = false }) {
  const [logoFailed, setLogoFailed] = useState(false)
  return (
    <Link className={`brand ${footer ? 'brand--footer' : ''}`} to="/" aria-label={`${school.name} home`}>
      {!logoFailed && <img src="/assets/logo-transparent.png" alt={`${school.name} logo`} onError={() => setLogoFailed(true)} />}
      <span className="brand__school-name">ST. JR PUBLIC SCHOOL</span>
    </Link>
  )
}
