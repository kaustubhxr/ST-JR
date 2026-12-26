import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, ChevronDown } from 'lucide-react'
import { sampleCalendarEvents } from '../data/schoolData'

const filters = ['All', 'Academic activity', 'Holiday', 'Examination', 'School event']
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const dateKey = (year, month, day) => `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

export default function Calendar() {
  const [month, setMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState('')
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const days = new Date(year, monthIndex + 1, 0).getDate()
  const offset = (new Date(year, monthIndex, 1).getDay() + 6) % 7
  const visibleEvents = useMemo(() => sampleCalendarEvents.filter((event) => {
    const sameMonth = event.date.startsWith(`${year}-${String(monthIndex + 1).padStart(2, '0')}`)
    return sameMonth && (filter === 'All' || event.category === filter) && (!selected || event.date === selected)
  }), [year, monthIndex, filter, selected])

  const changeMonth = (direction) => {
    setMonth(new Date(year, monthIndex + direction, 1))
    setSelected('')
  }

  return (
    <div className="calendar-card">
      <div className="calendar-topline"><div className="calendar-label"><CalendarDays size={17} /><span>School calendar</span></div><span className="sample-label">Sample data · not official</span></div>
      <div className="calendar-controls"><div><h3>{month.toLocaleString('en', { month: 'long', year: 'numeric' })}</h3><p>Explore sample academic dates</p></div><div className="calendar-arrows"><button type="button" aria-label="Previous month" onClick={() => changeMonth(-1)}><ArrowLeft size={17} /></button><button type="button" aria-label="Next month" onClick={() => changeMonth(1)}><ArrowRight size={17} /></button></div></div>
      <div className="calendar-grid" role="grid" aria-label={month.toLocaleString('en', { month: 'long', year: 'numeric' })}>
        {weekdays.map((day) => <div className="calendar-weekday" key={day} role="columnheader">{day}</div>)}
        {Array.from({ length: offset }, (_, index) => <span className="calendar-empty" key={`empty-${index}`} />)}
        {Array.from({ length: days }, (_, index) => {
          const day = index + 1
          const key = dateKey(year, monthIndex, day)
          const items = sampleCalendarEvents.filter((event) => event.date === key)
          const active = selected === key
          return <button key={key} type="button" className={`calendar-day ${items.length ? 'calendar-day--event' : ''} ${active ? 'calendar-day--selected' : ''}`} aria-label={`${month.toLocaleString('en', { month: 'long' })} ${day}${items.length ? `, ${items.length} sample event${items.length > 1 ? 's' : ''}` : ''}`} aria-pressed={active} onClick={() => setSelected(active ? '' : key)}><span>{day}</span>{items.length > 0 && <i />}</button>
        })}
      </div>
      <div className="calendar-bottom">
        <label className="calendar-filter">Filter events <ChevronDown size={14} /><select aria-label="Filter calendar events" value={filter} onChange={(event) => setFilter(event.target.value)}>{filters.map((item) => <option key={item}>{item}</option>)}</select></label>
        <div className="calendar-event-list">{visibleEvents.length ? visibleEvents.map((event) => <div className="calendar-event" key={event.date}><span className={`event-dot event-dot--${event.category.toLowerCase().replaceAll(' ', '-')}`} /><time dateTime={event.date}>{new Date(`${event.date}T12:00:00`).toLocaleDateString('en', { day: 'numeric', month: 'short' })}</time><span>{event.title}</span><small>{event.category}</small></div>) : <p className="empty-inline">{selected ? 'No sample events on this date.' : 'No sample events for this month and filter.'}</p>}</div>
      </div>
      <p className="calendar-disclaimer">Sample entries are for interface demonstration only. Confirm dates with the school before making plans.</p>
    </div>
  )
}
