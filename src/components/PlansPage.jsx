import { consultantPlans, clientPlans } from '../data/directoryData.js'
import PlanGroup from './PlanGroup.jsx'
export default function PlansPage({ billingPeriod, setBillingPeriod, navigate }) {
  function planPrice(plan) {
    return billingPeriod === 'yearly' ? plan.yearly : plan.price
  }

  return (
    <div className="page-background">
      <section className="plans-intro">
        <div className="eyebrow">MEMBERSHIP PLANS</div><h1>Plans with clear<br />ways to <span>connect.</span></h1>
        <p>Choose the membership that fits your role. Consultant eligibility is based on completed projects.</p>
        <div className="billing-switch" aria-label="Billing period"><button className={billingPeriod === 'monthly' ? 'billing-active' : ''} type="button" onClick={() => setBillingPeriod('monthly')}>Monthly</button><button className={billingPeriod === 'yearly' ? 'billing-active' : ''} type="button" onClick={() => setBillingPeriod('yearly')}>Yearly <span>Save up to 17%</span></button></div>
      </section>
      <PlanGroup title="For consultants" description="Build your profile, share your experience, and receive relevant opportunities." plans={consultantPlans} priceFor={planPrice} billingPeriod={billingPeriod} navigate={navigate} />
      <PlanGroup title="For clients" description="Discover expert support and find the right way to work together." plans={clientPlans} priceFor={planPrice} billingPeriod={billingPeriod} navigate={navigate} clients />
      <section className="feature-add-on section"><div className="add-on-symbol">✳</div><div><span className="eyebrow">OPTIONAL VISIBILITY ADD-ON</span><h2>Keep your profile in the spotlight.</h2><p>Consultants on any plan can continue homepage featuring after their first 30 days for <strong>$50 per month.</strong></p></div><span className="add-on-price">$50 <small>/ month</small></span></section>
      <p className="plans-footnote section">Prices shown in USD. India-based payments use INR through Razorpay; payments elsewhere use USD through Stripe. Payment processing is shown in test mode for this project.</p>
    </div>
  )
}
