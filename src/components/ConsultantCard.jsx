export default function ConsultantCard({ consultant, onOpen, featured = false }) {
  return (
    <article
      className="consultant-card"
      role="button"
      tabIndex={0}
      aria-label={`Open ${consultant.name}'s profile`}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen()
        }
      }}
    >
      <div className="consultant-card-top">
        <div className={`consultant-cover cover-${consultant.color}`}>
          <span className="consultant-cover-code">{consultant.skills[0].slice(0, 2).toUpperCase()}</span>
          <span className="consultant-cover-category">{consultant.skills[0]}</span>
        </div>
        <button className="save-button" type="button" aria-label={`Save ${consultant.name}`} onClick={(event) => { event.stopPropagation(); event.currentTarget.classList.toggle('saved') }}>♡</button>
      </div>
      <div className="consultant-card-info">
        <div className="consultant-seller-line">
          <div className={`consultant-avatar avatar-${consultant.color}`}>{consultant.initials}</div>
          <div className="consultant-seller-copy">
            <strong>{consultant.name}</strong>
            <span>{consultant.tier}</span>
          </div>
          <span className="consultant-verified" title="Identity and experience verified">✓</span>
        </div>
        <h3 className="consultant-role">{consultant.role}</h3>
        <p className="consultant-bio">{consultant.description}</p>
        <div className="skill-list">{consultant.skills.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}</div>
        <div className="consultant-card-bottom">
          <span className="consultant-rating"><b>★</b> {consultant.rating} <small>({consultant.reviews || 0})</small></span>
          <span className="consultant-rate"><small>Starting at</small><strong>${consultant.rate}</strong></span>
        </div>
      </div>
      {featured && consultant.tier === 'Exclusive Partner' && <span className="featured-ribbon">EXCLUSIVE PARTNER</span>}
    </article>
  )
}
