import ConsultantCard from './ConsultantCard.jsx'
export default function ConsultantShowcase({ eyebrow, title, description, consultants: people, openProfile, linkLabel, onSeeAll, featured = false }) {
  return (
    <section className={`section showcase-section${featured ? ' showcase-featured' : ''}`}>
      <div className="section-heading">
        <div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2><p className="section-description">{description}</p></div>
        <button className="text-link" type="button" onClick={onSeeAll}>{linkLabel} <span>→</span></button>
      </div>
      <div className="consultant-grid">
        {people.slice(0, featured ? people.length : 30).map((consultant) => (
          <ConsultantCard key={consultant.id} consultant={consultant} onOpen={() => openProfile(consultant)} featured={featured} />
        ))}
      </div>
    </section>
  )
}
