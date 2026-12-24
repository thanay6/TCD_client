import FormField from './FormField.jsx'
export default function ContactPage({ formMessage, submitForm }) {
  return (
    <div className="page-background">
      <section className="contact-layout section">
        <div className="contact-copy"><div className="eyebrow">CONTACT THE DIRECTORY TEAM</div><h1>How can we<br /><span>help?</span></h1><p>Send a note to our team. Tell us who you are and what you need, and we’ll route your message to the right place.</p><div className="contact-info-card"><span className="contact-info-icon">✉</span><div><strong>Directory support</strong><p>For help with your profile, membership, or project enquiries.</p></div></div></div>
        <form className="form-card" onSubmit={(event) => submitForm(event, 'Thanks for getting in touch. Your enquiry has been recorded.')}>
          <div className="form-card-heading"><h2>Send us a message</h2><p>Fields marked with * are required.</p></div>
          {formMessage && <div className="form-success" role="status">{formMessage}</div>}
          <div className="form-two-col"><FormField label="Your name *"><input required placeholder="Enter name" /></FormField><FormField label="Email address *"><input type="email" required placeholder="Enter email address" /></FormField></div>
          <div className="form-two-col"><FormField label="Company name"><input placeholder="Your company" /></FormField><FormField label="I am a *"><select required defaultValue=""><option value="" disabled>Select one</option><option>Consultant</option><option>Client</option><option>Other</option></select></FormField></div>
          <FormField label="Enquiry type *"><select required defaultValue=""><option value="" disabled>Choose an enquiry type</option><option>Consultant support</option><option>Client support</option><option>Billing</option><option>Partnership</option><option>Other</option></select></FormField>
          <FormField label="Subject *"><input required placeholder="How can we help?" /></FormField>
          <FormField label="Message *"><textarea required rows="5" placeholder="Add a few details so we can direct your enquiry." /></FormField>
          <button className="button button-primary button-full" type="submit">Send message <span>→</span></button><p className="form-privacy">Please don’t include passwords, payment details, or other sensitive information.</p>
        </form>
      </section>
    </div>
  )
}
