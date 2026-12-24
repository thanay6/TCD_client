import ConsultantContact from './ConsultantContact.jsx'

export default function ProfilePage({ consultant, navigate }) {
  return (
    <div className="page-background">
      <div className="profile-page section">
        <button className="back-link" type="button" onClick={() => navigate('directory')}>← Back to consultants</button>
        <div className="profile-layout">
          <div className="profile-main">
            <section className="profile-identity">
              <div className={`profile-large-avatar avatar-${consultant.color}`}>{consultant.initials}</div>
              <div className="profile-identity-copy"><span className={`tier-badge tier-${consultant.tier.toLowerCase().replaceAll(' ', '-')}`}>{consultant.tier}</span><h1>{consultant.name}</h1><p>{consultant.role} <span>·</span> {consultant.location}</p><div className="profile-rating">★ {consultant.rating} <span>{consultant.reviews ? `${consultant.reviews} client reviews` : 'New to the directory'}</span></div></div>
            </section>
            <section className="profile-section"><h2>About</h2><p>{consultant.description} I work with teams to make clear, practical technical decisions that support their business goals.</p></section>
            <section className="profile-section"><h2>Areas of expertise</h2><div className="profile-skills">{consultant.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>
            <section className="profile-section"><h2>Experience & availability</h2><div className="profile-facts"><div><small>Completed projects</small><strong>{consultant.projects}</strong></div><div><small>Languages</small><strong>{consultant.languages.join(', ')}</strong></div><div><small>Availability</small><strong>{consultant.availability}</strong></div><div><small>Consultation rate</small><strong>${consultant.rate} / hour</strong></div></div></section>
            <section className="profile-section portfolio-section"><div><h2>Selected work</h2><p>Portfolio case studies and verified client reviews will appear here.</p></div><span className="portfolio-placeholder">PORTFOLIO</span></section>
          </div>
          <aside className="profile-contact-card"><span className="eyebrow">WORK WITH {consultant.name.split(' ')[0].toUpperCase()}</span><h2>Start with a conversation.</h2><p>Book a focused consultation to discuss your goals, get expert input, and decide on next steps.</p><div className="rate-panel"><span>Consultation rate</span><strong>${consultant.rate}<small> / hour</small></strong></div><button className="button button-primary button-full" type="button" onClick={() => navigate('booking')}>Book a consultation <span>→</span></button><button className="button button-outline button-full" type="button" onClick={() => navigate('post-project')}>Discuss a project</button><ConsultantContact key={consultant.id} consultant={consultant} /><div className="profile-response"><span>✓</span> Your project details are only shared when you choose to connect.</div></aside>
        </div>
      </div>
    </div>
  )
}
