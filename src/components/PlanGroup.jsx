import { useRef, useState } from 'react'

export default function PlanGroup({ title, description, plans, priceFor, billingPeriod, navigate, clients = false }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const tabRefs = useRef([])
  const groupId = clients ? 'client-plan' : 'consultant-plan'
  const plan = plans[selectedIndex]
  const tabId = `${groupId}-tab-${selectedIndex}`

  function handleTabKeyDown(event, index) {
    let nextIndex
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % plans.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + plans.length) % plans.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = plans.length - 1
    else return

    event.preventDefault()
    setSelectedIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section className="plan-group section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">{clients ? 'FOR BUSINESSES & PROJECT OWNERS' : 'FOR TECHNICAL PROFESSIONALS'}</div>
          <h2>{title}</h2>
          <p className="section-description">{description}</p>
        </div>
      </div>
      <div className="plan-picker">
        <div className="plan-tabs" role="tablist" aria-label={`${title} plans`}>
          {plans.map((item, index) => (
            <button
              aria-controls={`${groupId}-panel`}
              aria-selected={selectedIndex === index}
              className={selectedIndex === index ? 'plan-tab plan-tab-active' : 'plan-tab'}
              id={`${groupId}-tab-${index}`}
              key={item.name}
              onClick={() => setSelectedIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              ref={(element) => { tabRefs.current[index] = element }}
              role="tab"
              tabIndex={selectedIndex === index ? 0 : -1}
              type="button"
            >
              {item.badge}
            </button>
          ))}
        </div>
        <article
          aria-labelledby={tabId}
          className="plan-card plan-card-highlight"
          id={`${groupId}-panel`}
          role="tabpanel"
        >
          <span className="plan-badge">{plan.badge}</span>
          <h3>{plan.name}</h3>
          <div className="plan-price">
            ${priceFor(plan)}
            <small> / {billingPeriod === 'yearly' ? 'year' : 'month'}</small>
          </div>
          <p className="plan-copy">{plan.copy}</p>
          <p className="plan-meta">{plan.projects}</p>
          <div className="plan-divider" />
          <ul>
            {plan.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}
          </ul>
          <div className="lead-cost">{plan.lead}</div>
          <button
            className="button button-primary button-full"
            type="button"
            onClick={() => navigate(clients ? 'post-project' : 'join')}
          >
            {plan.price === 0 ? 'Get started' : clients ? 'Choose client plan' : 'Join as a consultant'} <span>→</span>
          </button>
        </article>
      </div>
    </section>
  )
}
