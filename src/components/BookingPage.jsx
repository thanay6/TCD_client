import { useState } from 'react'
import FormField from './FormField.jsx'
export default function BookingPage({ consultant, formMessage, submitForm, navigate }) {
  const [duration, setDuration] = useState('30')
  const [paymentCountry, setPaymentCountry] = useState('India')
  const sessionPrice = Math.round((consultant.rate * Number(duration)) / 60)
  const gateway = paymentCountry === 'India' ? 'Razorpay · INR at checkout' : 'Stripe · USD'

  return (
    <div className="page-background">
      <section className="booking-layout section">
        <div className="booking-copy">
          <button className="back-link" type="button" onClick={() => navigate('profile')}>← Back to {consultant.name.split(' ')[0]}’s profile</button>
          <div className="eyebrow">CONSULTATION BOOKING</div>
          <h1>Make time for<br />a <span>conversation.</span></h1>
          <p>Choose a session length and time to meet with {consultant.name}. The consultant’s rate is set per hour; payment is due when you book.</p>
          <div className="booking-consultant">
            <div className={`consultant-avatar avatar-${consultant.color}`}>{consultant.initials}</div>
            <div><strong>{consultant.name}</strong><span>{consultant.role} · ${consultant.rate} / hour</span></div>
          </div>
          <div className="booking-info"><span>✓</span> You’ll see the final amount and payment options before checkout.</div>
        </div>
        <form className="form-card" onSubmit={(event) => submitForm(event, 'Your consultation request is ready.')}>
          <div className="form-card-heading"><h2>Choose your session</h2><p>Select a duration, date, and available time.</p></div>
          {formMessage && <div className="form-success" role="status">{formMessage}</div>}
          <div className="duration-options" role="group" aria-label="Consultation length">
            <button className={duration === '30' ? 'duration-option duration-selected' : 'duration-option'} type="button" onClick={() => setDuration('30')}><span>30 minutes</span><strong>${Math.round(consultant.rate / 2)}</strong></button>
            <button className={duration === '60' ? 'duration-option duration-selected' : 'duration-option'} type="button" onClick={() => setDuration('60')}><span>60 minutes</span><strong>${consultant.rate}</strong></button>
          </div>
          <div className="form-two-col"><FormField label="Choose a date *"><input type="date" min={new Date().toISOString().slice(0, 10)} required /></FormField><FormField label="Your timezone *"><select required defaultValue=""><option value="" disabled>Select timezone</option><option>IST — India Standard Time</option><option>UTC — Coordinated Universal Time</option><option>ET — Eastern Time</option><option>PT — Pacific Time</option><option>GMT — Greenwich Mean Time</option></select></FormField></div>
          <FormField label="Available time *"><select required defaultValue=""><option value="" disabled>Choose an available slot</option><option>09:30</option><option>11:00</option><option>14:00</option><option>16:30</option></select></FormField>
          <FormField label="What would you like to discuss?"><textarea rows="3" placeholder="Share a little context for the consultant." /></FormField>
          <FormField label="Payment country *"><select value={paymentCountry} onChange={(event) => setPaymentCountry(event.target.value)}><option>India</option><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Other</option></select></FormField>
          <div className="booking-total"><span>{duration}-minute consultation · {gateway}</span><strong>{paymentCountry === 'India' ? `₹ amount shown at checkout` : `$${sessionPrice} USD`}</strong></div>
          <button className="button button-primary button-full" type="submit">Continue to secure checkout <span>→</span></button>
          <p className="form-privacy">Please complete the payment to confirm your consultation.</p>
        </form>
      </section>
    </div>
  )
}
