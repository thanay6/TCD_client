import { consultants, categories, clientProjects } from '../data/directoryData.js'
import SearchBar from './SearchBar.jsx'
import ConsultantShowcase from './ConsultantShowcase.jsx'
export default function HomePage({ runSearch, openProfile, navigate, setChatOpen }) {
  const newestConsultants = consultants.filter((consultant) => consultant.new)
  const featuredConsultants = consultants.filter((consultant) => consultant.featured)

  return (
    <>
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> BUSINESSLABS TECHNICAL CONSULTANT DIRECTORY</div>
            <h1>Find the right<br />technical <span>expert.</span></h1>
            <p className="hero-description">
              Get practical technology advice from experienced consultants, fractional CTOs, and senior developers.
            </p>
            <SearchBar onSearch={(query) => runSearch(query)} />
            <div className="hero-proof">
              <div className="proof-avatars" aria-hidden="true">
                {consultants.slice(0, 4).map((consultant) => <span className={`mini-avatar avatar-${consultant.color}`} key={consultant.id}>{consultant.initials.slice(0, 1)}</span>)}
              </div>
              <p><strong>Independent expertise, made easier to find.</strong><span>Explore consultants across skills, budgets, and locations.</span></p>
            </div>
          </div>
          <div className="hero-art" aria-label="Consultant profile preview">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-grid" />
            <div className="floating-note note-top"><span className="note-icon">✓</span><span><strong>Verified experts</strong><small>Experience you can review</small></span></div>
            <div className="floating-note note-bottom"><span className="note-icon note-icon-blue">↗</span><span><strong>Clear project fit</strong><small>Skills, rates & availability</small></span></div>
          </div>
        </div>
        <div className="hero-bottom-line"><span>TECHNICAL GUIDANCE FOR YOUR NEXT MOVE</span><span>01 — 06</span></div>
      </section>

      <section className="section categories-section">
        <div className="section-heading">
          <div><div className="eyebrow">EXPLORE EXPERTISE</div><h2>Start with what you need.</h2></div>
          <button className="text-link" type="button" onClick={() => runSearch('')}>Browse all consultants <span>→</span></button>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <button className="category-card" type="button" key={category.name} onClick={() => runSearch('', category.filter)}>
              <span className={`category-icon category-icon-${index}`}>{category.icon}</span>
              <span className="category-info"><strong>{category.name}</strong><small>{category.detail}</small>              <em>Browse consultants</em></span>
              <span className="category-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section client-projects-section">
        <div className="section-heading">
          <div><div className="eyebrow">CLIENT PROJECTS</div><h2>Opportunities to solve real challenges.</h2></div>
          <button className="text-link" type="button" onClick={() => navigate('post-project')}>Post a project <span>→</span></button>
        </div>
        <div className="project-grid">
          {clientProjects.map((project) => (
            <article
              className="client-project-card"
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`View ${project.title} project`}
              onClick={() => navigate('post-project')}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  navigate('post-project')
                }
              }}
            >
              <div className="project-card-head"><span>{project.company.slice(0, 2).toUpperCase()}</span><small>{project.posted}</small></div>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <div className="project-card-meta"><span>{project.budget}</span><span>{project.location}</span></div>
            </article>
          ))}
        </div>
      </section>

      <ConsultantShowcase
        eyebrow="JUST JOINED"
        title="New consultants"
        description="Meet professionals who have recently joined the directory."
        consultants={newestConsultants}
        openProfile={openProfile}
        linkLabel="See all consultants"
        onSeeAll={() => runSearch('')}
      />
      <ConsultantShowcase
        eyebrow="SELECTED EXPERTISE"
        title="Featured consultants"
        description="Discover Exclusive Partners and experts featured in the directory."
        consultants={featuredConsultants}
        openProfile={openProfile}
        linkLabel="Explore the directory"
        onSeeAll={() => runSearch('')}
        featured
      />

      <section className="how-section">
        <div className="how-inner">
          <div className="how-copy">
            <div className="eyebrow">A CLEARER WAY TO GET EXPERT ADVICE</div>
            <h2>Good technical decisions start with the right conversation.</h2>
            <p>Compare experience, working style, availability, and budget before you decide who to work with.</p>
            <button className="button button-dark" type="button" onClick={() => setChatOpen(true)}>Get help finding an expert <span>→</span></button>
          </div>
          <div className="how-steps">
            <div className="how-step"><span>01</span><div><strong>Tell us what you need</strong><p>Search a skill or share a few details about your project.</p></div></div>
            <div className="how-step"><span>02</span><div><strong>Compare your options</strong><p>Review expertise, rates, availability, and verified work.</p></div></div>
            <div className="how-step"><span>03</span><div><strong>Start a conversation</strong><p>Book a consultation or connect about a project.</p></div></div>
          </div>
        </div>
      </section>

      <section className="join-cta-section">
        <div className="join-cta">
          <div><div className="eyebrow">FOR TECHNICAL PROFESSIONALS</div><h2>Make your expertise easier to discover.</h2><p>Create a profile, show what you do, and connect with businesses looking for your experience.</p></div>
          <button className="button button-white" type="button" onClick={() => navigate('join')}>Join as a consultant <span>→</span></button>
        </div>
        <div className="project-cta">
          <span className="project-cta-icon">↗</span><div><strong>Hiring for a project?</strong><p>Tell us what you’re working on and connect with the right experts.</p></div>
          <button className="text-link" type="button" onClick={() => navigate('post-project')}>Post a project <span>→</span></button>
        </div>
      </section>
    </>
  )
}
