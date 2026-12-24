import FormField from './FormField.jsx'
export default function SignInPage({ formMessage, submitForm, navigate }) {
  return (
    <div className="page-background signin-background"><section className="signin-card form-card"><div className="eyebrow">WELCOME BACK</div><h1>Sign in to your<br /><span>directory.</span></h1><p>Manage your consultant profile or client projects.</p>{formMessage && <div className="form-success" role="status">{formMessage}</div>}<form onSubmit={(event) => submitForm(event, 'Account access will be available after authentication is connected.')}><FormField label="Email address"><input required type="email" placeholder="Enter email address" /></FormField><FormField label="Password"><input required type="password" placeholder="Enter password" /></FormField><button className="button button-primary button-full" type="submit">Sign in <span>→</span></button></form><p className="signin-create">New to the directory? <button type="button" onClick={() => navigate('join')}>Create a consultant profile</button></p></section></div>
  )
}
