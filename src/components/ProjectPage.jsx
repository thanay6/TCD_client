import { categories, budgets } from '../data/directoryData.js'
import FormField from './FormField.jsx'
export default function ProjectPage({ formMessage, submitForm }) {
  return (
    <div className="page-background">
      <section className="simple-form-layout section"><div className="simple-form-copy"><div className="eyebrow">FOR CLIENTS & BUSINESSES</div><h1>Tell us about<br />your <span>project.</span></h1><p>Share what you’re trying to accomplish. A clear brief helps you find consultants with the right experience.</p><div className="project-brief-steps"><span>01 <b>Describe the challenge</b></span><span>02 <b>Set your budget</b></span><span>03 <b>Connect with experts</b></span></div></div>
        <form className="form-card" onSubmit={(event) => submitForm(event, 'Your project brief is ready. Create an account and connect a backend to share it with consultants.')}>
          <div className="form-card-heading"><h2>Project details</h2><p>Start with the essentials. You can add detail later.</p></div>{formMessage && <div className="form-success" role="status">{formMessage}</div>}
          <FormField label="Project title *"><input required placeholder="Enter project title" /></FormField>
          <FormField label="What do you need help with? *"><textarea required rows="5" placeholder="Describe the goal, current challenge, and what a good outcome looks like." /></FormField>
          <div className="form-two-col"><FormField label="Area of expertise *"><select required defaultValue=""><option value="" disabled>Select an area</option>{categories.map((category) => <option key={category.name}>{category.name}</option>)}</select></FormField><FormField label="Hourly budget *"><select required defaultValue=""><option value="" disabled>Select a range</option>{budgets.slice(1).map((budget) => <option key={budget.value}>{budget.label}</option>)}</select></FormField></div>
          <div className="form-two-col"><FormField label="Your name *"><input required placeholder="Full name" /></FormField><FormField label="Work email *"><input required type="email" placeholder="Enter email address" /></FormField></div>
          <FormField label="Company name"><input placeholder="Your company" /></FormField>
          <button className="button button-primary button-full" type="submit">Continue to project posting <span>→</span></button><p className="form-privacy">You’ll be asked to create an account before your project is shared.</p>
        </form>
      </section>
    </div>
  )
}
