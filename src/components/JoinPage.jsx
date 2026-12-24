import FormField from './FormField.jsx'
export default function JoinPage({ formMessage, submitForm, navigate }) {
  return (
    <div className="page-background">
      <section className="simple-form-layout section"><div className="simple-form-copy"><div className="eyebrow">JOIN THE CONSULTANT DIRECTORY</div><h1>Put your expertise<br />to <span>work.</span></h1><p>Create a professional profile to help businesses understand what you do, what you’ve built, and how you can help.</p><div className="join-benefit-list"><span>✓ Create a profile that reflects your experience</span><span>✓ Share your skills, rates, and availability</span><span>✓ Connect with businesses looking for expertise</span></div><button className="text-link" type="button" onClick={() => navigate('plans')}>Compare consultant plans <span>→</span></button></div>
        <form className="form-card" onSubmit={(event) => submitForm(event, 'Your consultant profile is started. Connect an account service to complete registration.')}>
          <div className="form-card-heading"><h2>Start your profile</h2><p>Tell us a little about yourself.</p></div>{formMessage && <div className="form-success" role="status">{formMessage}</div>}
          <div className="form-two-col"><FormField label="First name *"><input required placeholder="First name" /></FormField><FormField label="Last name *"><input required placeholder="Last name" /></FormField></div>
          <FormField label="Professional email *"><input type="email" required placeholder="Enter email address" /></FormField>
          <FormField label="What best describes your work? *"><select required defaultValue=""><option value="" disabled>Select your role</option><option>Fractional CTO</option><option>Technical consultant</option><option>Senior developer</option><option>Freelancer</option><option>Other</option></select></FormField>
          <FormField label="Primary technical skills *"><input required placeholder="e.g. Python, AWS, product strategy" /></FormField>
          <div className="form-two-col"><FormField label="Location *"><input required placeholder="City, country" /></FormField><FormField label="Hourly rate (USD) *"><input required type="number" min="1" placeholder="Enter rate" /></FormField></div>
          <FormField label="Completed projects *"><select required defaultValue=""><option value="" disabled>Select your experience</option><option value="0">0 — Standard Member</option><option value="1-5">1–5 — Verified Consultant</option><option value="6-25">6–25 — Premium Consultant</option><option value="26+">26+ — Exclusive Partner</option></select></FormField>
          <button className="button button-primary button-full" type="submit">Continue registration <span>→</span></button><p className="form-privacy">Your membership tier is based on completed projects reviewed by the directory team.</p>
        </form>
      </section>
    </div>
  )
}
