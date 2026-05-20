import { Link } from 'react-router-dom'

function Register() {
  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-copy">
          <p className="eyebrow">Join our talent network</p>
          <h2>Create your account</h2>
          <p>Register to discover new roles, receive personalized alerts, and connect with employers.</p>
        </div>

        <form className="auth-form">
          <label>
            Full name
            <input type="text" placeholder="Your full name" />
          </label>
          <label>
            Email address
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="Create a password" />
          </label>
          <label>
            Confirm password
            <input type="password" placeholder="Repeat your password" />
          </label>
          <button type="button" className="button-primary">
            Create account
          </button>
          <p className="auth-footer">
            Already have an account?{' '}
            <Link to="/login" className="link-button">
              Login
            </Link>
          </p>
        </form>
      </section>
    </main>
  )
}

export default Register
