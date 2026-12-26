import SectionHeading from '../components/SectionHeading'
import GalleryGrid from '../components/GalleryGrid'

export default function Gallery() {
  return (
    <>
      <section className="page-hero gallery-page-hero page-shell"><span className="eyebrow"><i /> Gallery</span><h1>A window into <em>school life.</em></h1><p>Browse a gallery layout for campus, classroom activities, sports, celebrations, and more.</p><div className="gallery-intro-note"><span className="gallery-intro-note__icon">✳</span><span>All images shown are representative placeholders, not photographs of ST. JR PUBLIC SCHOOL.</span></div></section>
      <section className="gallery-page-content page-shell section-space"><div className="gallery-section-heading"><SectionHeading eyebrow="Explore the moments" title="School life, in every frame." description="Choose a category, open an image, and move through the gallery." /><span className="gallery-count">08 <i /> Sample images</span></div><GalleryGrid /></section>
    </>
  )
}
