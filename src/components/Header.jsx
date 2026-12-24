export default function Header({ page, navigate, mobileMenuOpen, setMobileMenuOpen }) {
  const links = [
    { label: 'Home', page: 'home' },
    { label: 'Find consultants', page: 'directory' },
    { label: 'Membership plans', page: 'plans' },
    { label: 'Post a project', page: 'post-project' },
  ]

  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="brand" type="button" onClick={() => navigate('home')} aria-label="Technical Consultant Directory home">
          <span className="brand-mark"><span /></span>
          <span className="brand-copy"><strong>expertly</strong><small>TECHNICAL CONSULTANT DIRECTORY</small></span>
        </button>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span /><span /><span />
        </button>
        <nav className={`main-nav${mobileMenuOpen ? ' main-nav-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <button
              className={`nav-link${page === link.page ? ' nav-link-active' : ''}`}
              key={link.page}
              type="button"
              onClick={() => navigate(link.page)}
            >
              {link.label}
            </button>
          ))}
          <button className="nav-contact-mobile" type="button" onClick={() => navigate('contact')}>Contact us</button>
          <div className="mobile-nav-actions">
            <button className="button button-quiet" type="button" onClick={() => navigate('signin')}>Sign in</button>
          </div>
        </nav>
        <div className="header-actions">
          <button className="contact-link" type="button" onClick={() => navigate('contact')}>Contact us</button>
          <button className="button button-quiet" type="button" onClick={() => navigate('signin')}>Sign in</button>
        </div>
      </div>
    </header>
  )
}
