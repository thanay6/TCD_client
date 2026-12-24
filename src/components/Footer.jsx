export default function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block"><button className="brand footer-brand" type="button" onClick={() => navigate('home')}><span className="brand-mark"><span /></span><span className="brand-copy"><strong>expertly</strong><small>TECHNICAL CONSULTANT DIRECTORY</small></span></button><p>A directory for businesses and technical professionals to find a better fit for the work ahead.</p><span className="footer-caption">A BUSINESSLABS PROJECT</span></div>
        <div className="footer-links"><div><h3>Explore</h3><button type="button" onClick={() => navigate('directory')}>Find consultants</button><button type="button" onClick={() => navigate('plans')}>Membership plans</button><button type="button" onClick={() => navigate('post-project')}>Post a project</button></div><div><h3>For consultants</h3><button type="button" onClick={() => navigate('join')}>Join the directory</button><button type="button" onClick={() => navigate('dashboard')}>Consultant dashboard</button><button type="button" onClick={() => navigate('signin')}>Sign in</button></div><div><h3>About</h3><button type="button" onClick={() => navigate('contact')}>Contact us</button><button type="button" onClick={() => navigate('contact')}>Help & support</button><button type="button" onClick={() => navigate('home')}>How it works</button></div></div>
        <div className="footer-contact"><span className="eyebrow">HAVE A QUESTION?</span><p>Our team can help you find your way around the directory.</p><button className="footer-contact-link" type="button" onClick={() => navigate('contact')}>Get in touch <span>→</span></button></div>
      </div>
      <div className="footer-bottom"><span>© 2025 BusinessLabs · Technical Consultant Directory</span><span>Designed for clear, confident connections.</span><button type="button" onClick={() => navigate('contact')}>Privacy & terms</button></div>
    </footer>
  )
}
