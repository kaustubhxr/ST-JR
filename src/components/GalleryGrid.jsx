import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { galleryCategories, galleryItems } from '../data/schoolData'

export default function GalleryGrid() {
  const [category, setCategory] = useState('All')
  const [activeId, setActiveId] = useState(null)
  const items = galleryItems.filter((item) => category === 'All' || item.category === category)
  const activeIndex = items.findIndex((item) => item.id === activeId)
  const active = activeIndex >= 0 ? items[activeIndex] : null

  const move = useCallback((direction) => {
    if (!items.length) return
    setActiveId(items[(activeIndex + direction + items.length) % items.length].id)
  }, [activeIndex, items])

  useEffect(() => {
    if (!active) return undefined
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveId(null)
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeId, active, items, move])

  return (
    <>
      <div className="gallery-filter" role="group" aria-label="Filter gallery images">
        {galleryCategories.map((item) => <button key={item} type="button" className={category === item ? 'gallery-filter__active' : ''} aria-pressed={category === item} onClick={() => { setCategory(item); setActiveId(null); }}>{item}</button>)}
      </div>
      <div className="gallery-grid">
        {items.map((item, index) => <button type="button" className={`gallery-tile gallery-tile--${index % 4}`} key={item.id} onClick={() => setActiveId(item.id)} aria-label={`View ${item.title}, placeholder image`}><img src={item.image} alt={item.alt} loading="lazy" /><span className="gallery-tile__caption"><small>{item.category}</small><b>{item.title}</b></span><span className="gallery-tile__zoom" aria-hidden="true">↗</span></button>)}
      </div>
      <p className="gallery-note">These representative images are placeholders and are not photographs of ST. JR PUBLIC SCHOOL.</p>
      {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Gallery image: ${active.title}`} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveId(null); }}><button className="lightbox__close" type="button" aria-label="Close image" onClick={() => setActiveId(null)}><X size={23} /></button><button className="lightbox__arrow lightbox__arrow--left" type="button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={21} /></button><figure><img src={active.image} alt={active.alt} /><figcaption><span>{active.category}</span><b>{active.title}</b><small>{activeIndex + 1} / {items.length} · placeholder image</small></figcaption></figure><button className="lightbox__arrow lightbox__arrow--right" type="button" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={21} /></button></div>}
    </>
  )
}
